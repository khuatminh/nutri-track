#!/usr/bin/env python3
"""Generate the v3 voice-over with ElevenLabs and write timing.json + captions.json.

Each act is one file. `spoken` is what the model reads (pronunciation respellings);
`shown` is the canonical line for captions. Both must have the same sentence count.
A cached act is only re-synthesised when its spoken text changes (credits cost money).
"""
import base64, hashlib, json, os, pathlib, re, subprocess

ROOT = pathlib.Path(__file__).resolve().parents[1]
VO = ROOT / "assets/vo"
VOICE, MODEL, TEMPO = "pGapy9MNHCukzJtjavF0", "eleven_v4", 1.1
# The measured VO is 131 s with the v2 gap of 1.3 s; the approved film runs ~2:30 and bgm-a is 150 s.
# Longer rests give the "nhịp nghỉ" budgeted in the script. Each act start snaps to the nearest beat of bgm-a.
# 19/11/2026: Board thấy nghỉ quá lâu; rút nghỉ giữa hồi từ 3,0 s xuống 0,9 s, giữ màn kết 3,5 s.
GAP, END_HOLD, BEAT, PHASE = 0.9, 3.5, 0.5358, 0.52

ACTS = [
 ("00-mo", "Dự án này là một công ty phần mềm, nhân viên toàn là agent AI. Có đủ yêu cầu, thiết kế, code, kiểm thử và marketing. Tất cả chạy trên một nền tảng.", None),
 ("01-paperclip", "Đây là Paperclip. Nơi bạn dựng cả công ty với nhân viên là agent AI. Có phòng ban, ngân sách, lịch làm việc. Còn bạn ngồi ghế hội đồng quản trị.", None),
 ("02-doi-ngu", "Hai mươi mốt agent. Năm khối. CEO nhận mục tiêu, chia cho từng trưởng phòng. Phòng Sản phẩm viết yêu cầu, thiết kế từng màn hình. Phòng Kỹ thuật viết code, review. QA kiểm thử và có quyền chặn phát hành. Marketing chuẩn bị ra mắt, chờ bạn duyệt. Video Scriptwriter viết, Video Producer dựng chính phim này. Mỗi vị trí dùng model phù hợp, qua Codex, Claude và OpenCode.", None),
 ("03-heartbeat", "Agent có lịch năm phút nhận việc, làm tiếp, ghi kết quả. Mỗi lượt có chi phí, mỗi agent có hạn mức. Tuyển thêm phải được bạn duyệt.", None),
 ("04-nutritrack", "NutriTrack, ứng dụng đếm calo cho người Việt, bắt đầu từ QLD-1. CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình. PRD có ba chân dung, hai mươi sáu user story. Có design system, mockup, hơn hai trăm món Việt.",
  "NutriTrack, ứng dụng đếm calo cho người Việt, bắt đầu từ quy e-lờ đê một. CEO chia việc cho từng phòng. Các trưởng phòng chia tiếp cho đội của mình. PRD có ba chân dung, hai mươi sáu user story. Có design system, mockup, hơn hai trăm món Việt."),
 ("05-no-go", "QA phát hiện sáu lỗi. Kết luận: No-Go. CEO điều phối sửa lỗi, thu gọn phạm vi về đúng bản MVP. QA kiểm lại; phần hoãn được ghi rõ trước khi đóng.", None),
 ("06-3d", "Cả công ty, trong một văn phòng 3D. Dữ liệu từ Paperclip. Agent làm ở bàn, rảnh ra cà phê. Sáng tối theo giờ thật. Kéo task để giao việc. Phát lại để xem lịch sử.",
  "Cả công ty, trong một văn phòng ba đê. Dữ liệu từ Paperclip. Agent làm ở bàn, rảnh ra cà phê. Sáng tối theo giờ thật. Kéo task để giao việc. Phát lại để xem lịch sử."),
 ("07-telegram", "Khi bạn rời máy tính, công ty vẫn liên lạc được với bạn. Telegram báo task bị chặn, agent lỗi, việc chờ duyệt. Link dẫn tới trang duyệt khi bạn truy cập được máy chủ.", None),
 ("08-sync", "Việc cũng không bị khoá trong Paperclip. Một plugin đồng bộ hai chiều với Plane và Jira: tiêu đề, trạng thái, độ ưu tiên, bình luận. Gắn nhãn agent:ceo trên Jira hay Plane, task tự đến đúng agent.",
  "Việc cũng không bị khoá trong Paperclip. Một plugin đồng bộ hai chiều với Plane và Jira: tiêu đề, trạng thái, độ ưu tiên, bình luận. Gắn nhãn agent CEO trên Jira hay Plane, task tự đến đúng agent."),
 ("09-ket", "Năm mươi chín task. Bốn mươi hoàn thành. Từ PRD, thiết kế, code, kiểm thử đến nội dung, SEO. NutriTrack đang trên đường lên server. Paperclip. Một ý tưởng, cả một công ty AI.", None),
]

def api_key():
    k = os.environ.get("ELEVENLABS_API_KEY") or ""
    f = pathlib.Path.home()/".config/elevenlabs/api-key"
    if not k and f.exists(): k = f.read_text().strip()
    if not k: raise SystemExit("Thiếu ElevenLabs key: đặt ELEVENLABS_API_KEY hoặc ~/.config/elevenlabs/api-key")
    return k

def probe(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(p)]).strip())

def synth(name, text):
    align = VO/"alignment"/f"{name}.json"
    h = hashlib.sha256(f"{MODEL}|{VOICE}|{text}".encode()).hexdigest()
    if align.exists() and json.loads(align.read_text()).get("hash") == h:
        return json.loads(align.read_text())
    print("synth", name, len(text), "chars", flush=True)
    body = json.dumps({"text": text, "model_id": MODEL, "voice_settings": {"stability":0.5,"similarity_boost":0.8,"style":0.2}}).encode()
    # curl uses the system CA store; the key goes through a stdin config so it never appears in argv.
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128"
    tmp = VO/"alignment"/f".{name}.req.json"
    tmp.write_bytes(body)
    cfg = f'header = "xi-api-key: {api_key()}"\nheader = "Content-Type: application/json"\n'
    r = subprocess.run(["curl","-sS","--fail-with-body","-m","180","-K","-","-X","POST",url,"--data-binary",f"@{tmp}"],
                       input=cfg.encode(), capture_output=True)
    tmp.unlink()
    if r.returncode:
        raise SystemExit(f"ElevenLabs error for {name}: {r.stdout[:500]!r} {r.stderr[:300]!r}")
    d = json.loads(r.stdout)
    (VO/"original"/f"{name}.mp3").write_bytes(base64.b64decode(d["audio_base64"]))
    a = d.get("normalized_alignment") or d["alignment"]
    out = {"hash":h,"text":text,"chars":a["characters"],"starts":a["character_start_times_seconds"],"ends":a["character_end_times_seconds"]}
    align.write_text(json.dumps(out, ensure_ascii=False))
    return out

def sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.])\s+", text.strip())]

def main():
    acts, caps, cursor = [], [], 0.0
    for i,(name, shown, spoken) in enumerate(ACTS):
        a = synth(name, spoken or shown)
        src, dst = VO/"original"/f"{name}.mp3", VO/f"{name}.mp3"
        if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
            subprocess.check_call(["ffmpeg","-y","-loglevel","error","-i",str(src),"-filter:a",f"atempo={TEMPO}","-b:a","192k",str(dst)])
        dur = probe(dst)
        vo = 1.0 if i==0 else cursor+0.5
        if i==len(ACTS)-1: end = vo+dur+END_HOLD
        else: end = PHASE+round((vo+dur+GAP-PHASE)/BEAT)*BEAT
        # sentence marks: walk the alignment by characters, divide by the tempo.
        spoken_s, shown_s = sentences(spoken or shown), sentences(shown)
        assert len(spoken_s)==len(shown_s), name
        joined = "".join(a["chars"]); pos=0; marks=[]
        for sp, sh in zip(spoken_s, shown_s):
            at = joined.find(sp, pos)
            if at<0: raise SystemExit(f"alignment mismatch {name}: {sp}")
            stop = at+len(sp)
            marks.append({"text":sh,"t0":round(a["starts"][at]/TEMPO,3),"t1":round(a["ends"][stop-1]/TEMPO,3)})
            pos = stop
        acts.append({"file":name,"start":round(cursor,3),"vo":round(vo,3),"end":round(end,3),"dur":round(dur,3),"sentences":marks})
        cursor = end
    (VO/"timing.json").write_text(json.dumps({"total":round(cursor,3),"voice":VOICE,"model":MODEL,"tempo":TEMPO,"acts":acts}, ensure_ascii=False, indent=1))
    for a in acts:
        print(f"{a['file']:15} start {a['start']:7.2f} vo {a['vo']:7.2f} dur {a['dur']:6.2f} end {a['end']:7.2f}")
        for s in a["sentences"]: print(f"    {a['vo']+s['t0']:7.2f}-{a['vo']+s['t1']:7.2f}  {s['text']}")
    print("total", round(cursor,2))
main()
