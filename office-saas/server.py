#!/usr/bin/env python3
"""Agent Office SaaS — demo multi-tenant shell over one local Paperclip instance.

    python3 office-saas/server.py                       # http://localhost:8800
    python3 office-saas/server.py link EMAIL COMPANY_ID # attach an existing company (e.g. QLDA Co) to an account
    PAPERCLIP=http://127.0.0.1:3100 PORT=8800 HOST=0.0.0.0 python3 office-saas/server.py

Each account owns exactly one Paperclip company. Paperclip stays on loopback
(local_trusted); this server is the only door, so tenant isolation lives here:
every /api call is checked against the caller's company before it is forwarded.
All agents run on this machine's CLI subscriptions (demo choice, see README).
"""
import hashlib
import http.cookies
import json
import os
import re
import secrets
import sqlite3
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
WEB = os.path.join(HERE, "web")
SIM3D = os.path.join(HERE, "..", "sim3d")
PAPERCLIP = os.environ.get("PAPERCLIP", "http://127.0.0.1:3100").rstrip("/")
PORT = int(os.environ.get("PORT", "8800"))
HOST = os.environ.get("HOST", "127.0.0.1")
DB = os.environ.get("SAAS_DB", os.path.join(HERE, "data", "saas.db"))
WORKSPACES = os.environ.get("SAAS_WORKSPACES", os.path.expanduser("~/office-saas-workspaces"))
CLAUDE = os.environ.get("CLAUDE_BIN", "claude")
DESIGN_MODEL = os.environ.get("DESIGN_MODEL", "claude-sonnet-5-5")
MAX_BODY = 64 * 1024
MAX_COMPANIES = int(os.environ.get("MAX_COMPANIES", "10"))  # protects the owner's CLI quota
TEMPLATES = json.load(open(os.path.join(HERE, "templates.json"), encoding="utf-8"))

U = r"[0-9a-fA-F-]{36}"
# Tenant writes = the same four task operations sim3d already allows. (method, regex, allowed keys, owner lookup)
WRITES = [
    ("POST", re.compile(rf"^/api/companies/({U})/issues$"),
     {"title", "description", "projectId", "assigneeAgentId", "priority", "status", "parentId"}, "company"),
    ("PATCH", re.compile(rf"^/api/issues/({U})$"),
     {"title", "description", "status", "priority", "assigneeAgentId", "projectId", "comment", "reopen", "resume"}, "issues"),
    ("POST", re.compile(rf"^/api/issues/({U})/comments$"), {"body"}, "issues"),
    ("POST", re.compile(rf"^/api/agents/({U})/wakeup$"), {"source", "triggerDetail", "reason", "forceFreshSession"}, "agents"),
]
READS = [  # GETs outside /companies/<id>/… that the 3D office needs
    (re.compile(rf"^/api/issues/({U})(/comments)?$"), "issues"),
    (re.compile(rf"^/api/agents/({U})$"), "agents"),
]

# ---------------------------------------------------------------- storage
os.makedirs(os.path.dirname(DB), exist_ok=True)
_db_lock = threading.Lock()
_conn = sqlite3.connect(DB, check_same_thread=False)
_conn.executescript("""
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, salt TEXT NOT NULL,
  pw TEXT NOT NULL, company_id TEXT UNIQUE, created REAL NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created REAL NOT NULL);
CREATE TABLE IF NOT EXISTS offices(company_id TEXT PRIMARY KEY, prompt TEXT, spec TEXT NOT NULL, updated REAL NOT NULL);
""")


def q(sql, args=(), one=False):
    with _db_lock:
        cur = _conn.execute(sql, args)
        _conn.commit()
        rows = cur.fetchall()
    return (rows[0] if rows else None) if one else rows


def hash_pw(pw, salt):
    return hashlib.pbkdf2_hmac("sha256", pw.encode(), bytes.fromhex(salt), 200_000).hex()


# ---------------------------------------------------------------- paperclip client
def pc(method, path, body=None, timeout=20):
    req = urllib.request.Request(PAPERCLIP + "/api" + path, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        t = r.read()
    return json.loads(t) if t else None


_owner_cache = {}


def owner_company(kind, rid):
    """companyId of an issue/agent, cached (ids never move between companies)."""
    key = (kind, rid)
    if key not in _owner_cache:
        try:
            _owner_cache[key] = pc("GET", f"/{kind}/{rid}").get("companyId")
        except Exception:
            return None
    return _owner_cache[key]


def create_company(name, template_key):
    tpl = TEMPLATES[template_key]
    co = pc("POST", "/companies", {"name": name, "description": tpl["description"], "budgetMonthlyCents": 3000})
    cid = co["id"]
    ws = os.path.join(WORKSPACES, cid)  # tenant agents never get the owner's repo as cwd
    os.makedirs(ws, exist_ok=True)
    goal = pc("POST", f"/companies/{cid}/goals",
              {"title": tpl["goal"], "description": tpl["description"], "level": "company", "status": "active"})
    ids = {}
    for a in tpl["agents"]:
        body = {
            "name": a["name"], "role": a["role"], "title": a["title"],
            "reportsTo": ids.get(a.get("reportsTo")), "capabilities": a["capabilities"],
            "adapterType": "claude_local",
            "adapterConfig": {"cwd": ws, "model": DESIGN_MODEL, "engine": "cli", "timeoutSec": 900},
            # demo guard: agents only run when someone assigns work, never on a 5-minute timer
            "runtimeConfig": {"heartbeat": {"enabled": False, "intervalSec": 3600, "maxConcurrentRuns": 1}},
            "instructionsBundle": {"entryFile": "AGENTS.md", "files": {"AGENTS.md": instructions(a, name, tpl)}},
            "budgetMonthlyCents": 1000,
            "metadata": {"department": a["dept"], "orgKey": a["key"]},
        }
        try:
            created = pc("POST", f"/companies/{cid}/agents", body)
        except urllib.error.HTTPError as e:
            if e.code != 409:
                raise
            created = pc("POST", f"/companies/{cid}/agent-hires", body)
            created = created.get("agent", created)
        ids[a["key"]] = created["id"]
    pc("POST", f"/companies/{cid}/projects", {
        "name": tpl["project"], "description": tpl["description"], "goalIds": [goal["id"]], "status": "planned",
        "leadAgentId": ids[tpl["agents"][0]["key"]], "workspace": {"name": "main", "cwd": ws, "isPrimary": True}})
    return cid


def instructions(a, company, tpl):
    return (f"# {a['name']} — {a['title']}\n\nBạn làm việc tại công ty **{company}**. Mục tiêu công ty: {tpl['goal']}.\n\n"
            f"Năng lực: {a['capabilities']}.\n\n- Chỉ làm việc trong thư mục làm việc hiện tại.\n"
            "- Trả lời và viết tài liệu bằng tiếng Việt, ngắn gọn.\n- Khi xong việc, bình luận kết quả vào task và chuyển trạng thái.\n")


# ---------------------------------------------------------------- office designer (LLM → validated JSON spec)
ZONE_IDS = ["exec", "eng", "ops", "qa", "meet", "lobby", "prod", "design", "mkt", "lounge", "cafe"]
COLOR_KEYS = ["ground", "slab", "corridor", "desk", "deskLeg", "chair", "wood", "fabric", "leaf", "pot"]
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")
DESIGN_PROMPT = """Bạn là kiến trúc sư nội thất cho một văn phòng 3D (Three.js). Người dùng mô tả phong cách:
<<<{prompt}>>>
Trả về DUY NHẤT một object JSON (không markdown, không giải thích) theo schema:
{{"name": "tên phong cách ≤40 ký tự",
 "time": "auto|day|night|sunset",
 "particles": "dust|snow|fireflies|none",
 "plants": 0-3 (mật độ cây),
 "city": true|false (thành phố quanh toà nhà),
 "neon": 0-2 (độ rực của đèn neon/bloom, 1 = mặc định),
 "ground": "#rrggbb", "slab": "#rrggbb", "corridor": "#rrggbb", "desk": "#rrggbb", "deskLeg": "#rrggbb",
 "chair": "#rrggbb", "wood": "#rrggbb", "fabric": "#rrggbb", "leaf": "#rrggbb", "pot": "#rrggbb",
 "zones": {{ "<id>": {{"color": "#rrggbb", "name": "tên khu tiếng Việt ≤30 ký tự"}} }} }}
Các id khu: exec (ban điều hành), eng (kỹ thuật), ops (devops/server), qa (kiểm thử), meet (phòng họp), lobby (sảnh),
prod (sản phẩm), design (thiết kế), mkt (marketing), lounge (khu nghỉ), cafe (cafeteria).
Đặt tên khu theo phong cách (ví dụ phong cách vũ trụ: "Buồng lái" cho exec) nhưng vẫn dễ hiểu. Màu phải hài hoà và đủ tương phản."""


def clean_spec(raw):
    """Whitelist the LLM output: anything unknown or malformed is dropped, never trusted."""
    s = {}
    if isinstance(raw.get("name"), str):
        s["name"] = raw["name"][:40]
    if raw.get("time") in ("auto", "day", "night", "sunset"):
        s["time"] = raw["time"]
    if raw.get("particles") in ("dust", "snow", "fireflies", "none"):
        s["particles"] = raw["particles"]
    if isinstance(raw.get("plants"), (int, float)):
        s["plants"] = max(0, min(3, int(raw["plants"])))
    if isinstance(raw.get("city"), bool):
        s["city"] = raw["city"]
    if isinstance(raw.get("neon"), (int, float)):
        s["neon"] = max(0.0, min(2.0, float(raw["neon"])))
    for k in COLOR_KEYS:
        if isinstance(raw.get(k), str) and HEX.match(raw[k]):
            s[k] = raw[k]
    zones = {}
    for zid, z in (raw.get("zones") or {}).items() if isinstance(raw.get("zones"), dict) else []:
        if zid in ZONE_IDS and isinstance(z, dict):
            zz = {}
            if isinstance(z.get("color"), str) and HEX.match(z["color"]):
                zz["color"] = z["color"]
            if isinstance(z.get("name"), str) and z["name"].strip():
                zz["name"] = z["name"].strip()[:30]
            if zz:
                zones[zid] = zz
    if zones:
        s["zones"] = zones
    return s


def design_office(prompt):
    out = subprocess.run([CLAUDE, "-p", DESIGN_PROMPT.format(prompt=prompt), "--model", DESIGN_MODEL,
                          "--output-format", "text"], capture_output=True, text=True, timeout=180,
                         cwd=WORKSPACES)
    text = out.stdout
    i, j = text.find("{"), text.rfind("}")
    if out.returncode != 0 or i < 0 or j < i:
        raise ValueError("LLM không trả về JSON: " + (out.stderr or text)[-300:])
    spec = clean_spec(json.loads(text[i:j + 1]))
    if not spec:
        raise ValueError("LLM trả về JSON nhưng không có trường hợp lệ")
    return spec


# ---------------------------------------------------------------- HTTP
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=WEB, **kw)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *a):
        pass

    def _json(self, code, obj, cookie=None):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if cookie is not None:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if n > MAX_BODY:
            raise ValueError("body too large")
        b = json.loads(self.rfile.read(n) or b"{}")
        if not isinstance(b, dict):
            raise ValueError("invalid json")
        return b

    def _user(self):
        c = http.cookies.SimpleCookie(self.headers.get("Cookie") or "")
        tok = c["sid"].value if "sid" in c else None
        if not tok:
            return None
        return q("SELECT u.id,u.email,u.company_id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?",
                 (tok,), one=True)

    def _same_origin(self):
        # cookie-auth writes: Origin (when sent) must match Host, so other sites cannot post on a user's behalf
        origin = self.headers.get("Origin")
        return not origin or re.sub(r"^https?://", "", origin) == self.headers.get("Host")

    def _session(self, uid):
        tok = secrets.token_urlsafe(32)
        q("INSERT INTO sessions VALUES(?,?,?)", (tok, uid, time.time()))
        return f"sid={tok}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000"

    def _forward(self, method, path, body=None):
        req = urllib.request.Request(PAPERCLIP + path, data=body, method=method,
                                     headers={"Content-Type": "application/json"} if body is not None else {})
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                data, code, ctype = r.read(), r.status, r.headers.get("Content-Type", "application/json")
        except urllib.error.HTTPError as e:
            data, code, ctype = e.read(), e.code, e.headers.get("Content-Type", "application/json")
        except Exception:
            return self._json(502, {"error": "Paperclip không phản hồi"})
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    # ---- GET
    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/office":
            self.send_response(302)
            self.send_header("Location", "/office/")
            return self.end_headers()
        if path.startswith("/office/"):
            if not self._user():
                self.send_response(302)
                self.send_header("Location", "/login.html")
                return self.end_headers()
            self.directory = SIM3D
            self.path = self.path[len("/office"):]
            return super().do_GET()
        if path == "/auth/me":
            u = self._user()
            if not u:
                return self._json(401, {"error": "chưa đăng nhập"})
            name = None
            try:
                name = pc("GET", f"/companies/{u[2]}").get("name") if u[2] else None
            except Exception:
                pass
            return self._json(200, {"email": u[1], "companyId": u[2], "companyName": name})
        if path == "/templates":
            return self._json(200, {k: {"label": t["label"], "description": t["description"],
                                        "agents": [a["title"] for a in t["agents"]]} for k, t in TEMPLATES.items()})
        if path == "/office-spec":
            u = self._user()
            row = u and u[2] and q("SELECT spec,prompt FROM offices WHERE company_id=?", (u[2],), one=True)
            spec = json.loads(row[0]) if row else {}
            if row:
                spec["prompt"] = row[1]
            return self._json(200, spec)
        if path.startswith("/api/"):
            return self._api_get(path)
        return super().do_GET()

    def _api_get(self, path):
        u = self._user()
        if not u or not u[2]:
            return self._json(401, {"error": "chưa đăng nhập"})
        cid = u[2]
        if path == "/api/companies":  # the 3D office takes companies[0] → only ever the caller's
            try:
                return self._json(200, [pc("GET", f"/companies/{cid}")])
            except Exception:
                return self._json(502, {"error": "Paperclip không phản hồi"})
        m = re.match(rf"^/api/companies/({U})(/.*)?$", path)
        if m:
            return self._forward("GET", self.path) if m.group(1) == cid else self._json(403, {"error": "không thuộc công ty của bạn"})
        for rx, kind in READS:
            m = rx.match(path)
            if m:
                return self._forward("GET", self.path) if owner_company(kind, m.group(1)) == cid \
                    else self._json(403, {"error": "không thuộc công ty của bạn"})
        if path.startswith("/api/agent-avatars/"):  # static avatar images, not tenant data
            return self._forward("GET", self.path)
        return self._json(403, {"error": "endpoint không được mở cho tenant"})

    # ---- POST / PATCH
    def do_POST(self):
        path = self.path.split("?")[0]
        if not self._same_origin():
            return self._json(403, {"error": "forbidden origin"})
        try:
            if path == "/auth/signup":
                return self._signup(self._body())
            if path == "/auth/login":
                return self._login(self._body())
            if path == "/auth/logout":
                c = http.cookies.SimpleCookie(self.headers.get("Cookie") or "")
                if "sid" in c:
                    q("DELETE FROM sessions WHERE token=?", (c["sid"].value,))
                return self._json(200, {"ok": True}, cookie="sid=; Path=/; Max-Age=0")
            if path == "/office/design":
                return self._design(self._body())
        except ValueError as e:
            return self._json(400, {"error": str(e)})
        return self._api_write()

    do_PATCH = lambda self: self._api_write() if self._same_origin() else self._json(403, {"error": "forbidden origin"})
    do_PUT = do_DELETE = lambda self: self._json(405, {"error": "method not allowed"})

    def _signup(self, b):
        email = str(b.get("email", "")).strip().lower()
        pw, name, tpl = str(b.get("password", "")), str(b.get("companyName", "")).strip()[:60], b.get("template")
        if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
            raise ValueError("Email không hợp lệ")
        if len(pw) < 8:
            raise ValueError("Mật khẩu tối thiểu 8 ký tự")
        if not name or tpl not in TEMPLATES:
            raise ValueError("Cần tên công ty và mẫu công ty")
        if q("SELECT 1 FROM users WHERE email=?", (email,), one=True):
            raise ValueError("Email đã được đăng ký")
        if q("SELECT COUNT(*) FROM users", one=True)[0] >= MAX_COMPANIES:
            raise ValueError("Bản demo đã đủ số công ty tối đa")
        try:
            cid = create_company(name, tpl)
        except Exception as e:
            print("[signup] create_company failed:", e, flush=True)
            return self._json(502, {"error": "Không tạo được công ty trên Paperclip"})
        salt = secrets.token_hex(16)
        q("INSERT INTO users(email,salt,pw,company_id,created) VALUES(?,?,?,?,?)",
          (email, salt, hash_pw(pw, salt), cid, time.time()))
        uid = q("SELECT id FROM users WHERE email=?", (email,), one=True)[0]
        print(f"[signup] {email} → company {cid} ({tpl})", flush=True)
        return self._json(200, {"ok": True, "companyId": cid}, cookie=self._session(uid))

    def _login(self, b):
        row = q("SELECT id,salt,pw FROM users WHERE email=?", (str(b.get("email", "")).strip().lower(),), one=True)
        if not row or not secrets.compare_digest(row[2], hash_pw(str(b.get("password", "")), row[1])):
            raise ValueError("Sai email hoặc mật khẩu")
        return self._json(200, {"ok": True}, cookie=self._session(row[0]))

    def _design(self, b):
        u = self._user()
        if not u or not u[2]:
            return self._json(401, {"error": "chưa đăng nhập"})
        prompt = str(b.get("prompt", "")).strip()[:500]
        if not prompt:
            raise ValueError("Hãy mô tả phong cách văn phòng")
        try:
            spec = design_office(prompt)
        except Exception as e:
            print("[design] failed:", e, flush=True)
            return self._json(502, {"error": f"Không dựng được văn phòng: {e}"})
        q("INSERT OR REPLACE INTO offices VALUES(?,?,?,?)", (u[2], prompt, json.dumps(spec, ensure_ascii=False), time.time()))
        print(f"[design] {u[1]}: {prompt[:60]!r} → {spec.get('name')}", flush=True)
        return self._json(200, spec)

    def _api_write(self):
        method, path = self.command, self.path.split("?")[0]
        u = self._user()
        if not u or not u[2]:
            return self._json(401, {"error": "chưa đăng nhập"})
        if self.headers.get("X-Sim3D-Confirm") != "1":
            return self._json(403, {"error": "missing confirmation header"})
        rule = next((r for r in WRITES if r[0] == method and r[1].match(path)), None)
        if not rule:
            return self._json(405, {"error": "thao tác không được phép"})
        rid = rule[1].match(path).group(1)
        owner = rid if rule[3] == "company" else owner_company(rule[3], rid)
        if owner != u[2]:
            return self._json(403, {"error": "không thuộc công ty của bạn"})
        try:
            body = self._body()
        except ValueError as e:
            return self._json(400, {"error": str(e)})
        extra = set(body) - rule[2]
        if extra:
            return self._json(400, {"error": "fields not allowed: " + ", ".join(sorted(extra))})
        for k in ("assigneeAgentId",):  # cannot hand work to another tenant's agent
            if body.get(k) and owner_company("agents", body[k]) != u[2]:
                return self._json(403, {"error": "agent không thuộc công ty của bạn"})
        print(f"[write] {u[1]} {method} {path}", flush=True)
        self._forward(method, path, json.dumps(body).encode())


def link(email, company_id, password):
    """Attach an existing Paperclip company to an account (creates the account if needed)."""
    pc("GET", f"/companies/{company_id}")  # must exist
    email = email.lower()
    if q("SELECT 1 FROM users WHERE email=?", (email,), one=True):
        q("UPDATE users SET company_id=? WHERE email=?", (company_id, email))
    else:
        salt = secrets.token_hex(16)
        q("INSERT INTO users(email,salt,pw,company_id,created) VALUES(?,?,?,?,?)",
          (email, salt, hash_pw(password, salt), company_id, time.time()))
    print(f"linked {email} → {company_id}")


if __name__ == "__main__":
    if len(sys.argv) >= 4 and sys.argv[1] == "link":
        import getpass
        link(sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else getpass.getpass("Mật khẩu (nếu tạo tài khoản mới): "))
        sys.exit(0)
    os.makedirs(WORKSPACES, exist_ok=True)
    print(f"Agent Office SaaS → http://{HOST}:{PORT}  (Paperclip {PAPERCLIP}, db {DB})", flush=True)
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
