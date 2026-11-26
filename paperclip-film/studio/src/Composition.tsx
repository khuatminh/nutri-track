import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {Audio} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import {loadFont} from '@remotion/fonts';
loadFont({family:'Be Vietnam Pro',url:staticFile('fonts/BeVietnamPro-Regular.ttf'),weight:'400'});
loadFont({family:'Be Vietnam Pro',url:staticFile('fonts/BeVietnamPro-Bold.ttf'),weight:'700'});
const ink='#101411', paper='#F2F4EF', lime='#C3F85C', muted='#A3ADA4';
const ease=Easing.bezier(.16,1,.3,1), inOut=Easing.bezier(.65,0,.35,1);
const val=(f:number,a:number,b:number,x=0,y=1)=>interpolate(f,[a,b],[x,y],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
const label:React.CSSProperties={fontSize:22,letterSpacing:3,fontWeight:700,textTransform:'uppercase'};
const WordLine=({text,start=0,size=108,color=ink}:{text:string;start?:number;size?:number;color?:string})=>{
 const f=useCurrentFrame();
 return <div aria-label={text} style={{fontWeight:700,fontSize:size,lineHeight:1.2,letterSpacing:-size*.045,color,whiteSpace:'nowrap'}}>{text.split(' ').map((w,i)=><span key={i} style={{display:'inline-block',overflow:'hidden',verticalAlign:'top',paddingBottom:12,marginRight:size*.24}}><span aria-hidden style={{display:'inline-block',translate:`0 ${val(f,start+i*2,start+i*2+18,115,0)}%`}}>{w}</span></span>)}</div>;
};
const Tag=({children,dark=false}:{children:React.ReactNode;dark?:boolean})=><div style={{...label,color:dark?muted:'#52604D',display:'flex',alignItems:'center',gap:16}}><span style={{width:32,height:3,background:dark?lime:ink}}/>{children}</div>;
const Footer=({index,dark=false}:{index:string;dark?:boolean})=><div style={{position:'absolute',left:96,right:96,bottom:45,display:'flex',justifyContent:'space-between',fontSize:17,letterSpacing:2,color:dark?muted:'#5F685D'}}><span>QLDA AGENT CO. / PRODUCT FILM</span><span>{index} / 08</span></div>;
const Screen=({src,x,y,w=1440,h=780,zoom=1,ox=0,oy=0,focus}:{src:string;x:number;y:number;w?:number;h?:number;zoom?:number;ox?:number;oy?:number;focus?:[number,number,number,number]})=>{ const f=useCurrentFrame(); const z=focus?val(f,focus[0],focus[0]+22,zoom,focus[1]):zoom; const xx=focus?val(f,focus[0],focus[0]+22,ox,focus[2]):ox; const yy=focus?val(f,focus[0],focus[0]+22,oy,focus[3]):oy; return <div style={{position:'absolute',left:x,top:y,width:w,height:h,borderRadius:18,overflow:'hidden',boxShadow:'0 28px 80px #0003',background:'white',border:'1px solid #D5DAD1'}}><div style={{height:38,background:'#E7EBE2',display:'flex',alignItems:'center',paddingLeft:18,gap:7,borderBottom:'1px solid #D7DDD1'}}>{[0,1,2].map(i=><i key={i} style={{width:8,height:8,borderRadius:9,background:'#A1AA9B'}}/>)}<span style={{fontSize:13,letterSpacing:1,color:'#5D6659',marginLeft:18}}>PAPERCLIP / QLDA AGENT CO.</span></div><div style={{position:'relative',height:h-38,overflow:'hidden'}}><Img src={staticFile(`screenshots/${src}.png`)} style={{position:'absolute',width:1600*z,height:1000*z,left:xx,top:yy,maxWidth:'none'}}/></div></div>;};
const Hook=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:ink,color:paper,padding:'106px 96px'}}>
  <Tag dark>TỪ Ý TƯỞNG ĐẾN PHỐI HỢP</Tag>
  <div style={{marginTop:88}}><WordLine text="Một ý tưởng." start={-24} size={140} color={paper}/><WordLine text="Cả đội ngũ AI." start={21} size={140} color={lime}/></div>
  <div style={{position:'absolute',left:100,top:624,fontSize:35,color:'#CBD2C6',opacity:val(f,50,66)}}>Điều phối công việc trong một không gian chung.</div>
  <div style={{position:'absolute',left:100,top:765,display:'flex',gap:18}}>{['PRODUCT','DESIGN','ENGINEERING','QA'].map((t,i)=><div key={t} style={{border:'1px solid #46503E',padding:'20px 30px',borderRadius:50,fontSize:23,color:i===0?ink:paper,background:i===0?lime:'transparent',opacity:val(f,64+i*5,80+i*5),translate:`${val(f,64+i*5,84+i*5,60,0)}px 0`}}>{t}</div>)}</div>
  <div style={{position:'absolute',right:90,top:92,fontSize:22,color:muted}}>01 — THE IDEA</div><Footer index="01" dark/>
 </AbsoluteFill>;
};
const Reveal=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:paper,color:ink}}>
  <div style={{position:'absolute',left:96,top:75}}><Tag>KHÔNG GIAN ĐIỀU PHỐI AI</Tag></div>
  <div style={{position:'absolute',left:96,top:135}}><WordLine text="Paperclip" size={150}/></div>
  <div style={{position:'absolute',right:100,top:166,width:650,fontSize:33,lineHeight:1.55,opacity:val(f,15,33)}}>Tổ chức agent theo vai trò.<br/>Kết nối mục tiêu, công việc và kết quả.</div>
  <div style={{translate:`0 ${val(f,12,45,170,0)}px`,opacity:val(f,12,35)}}><Screen src="dashboard" x={96} y={380} w={1728} h={550} zoom={1.08} focus={[110,1.6,-380,-170]}/></div><Footer index="02"/>
 </AbsoluteFill>;
};
const people:[string,string,number,number][]=[['CEO','Định hướng',960,287],['CPO','Sản phẩm',430,490],['CTO','Kỹ thuật',960,490],['CMO','Marketing',1490,490],['Business Analyst','Yêu cầu',250,716],['UI/UX Designer','Thiết kế',610,716],['Project Manager','Tiến độ',970,716],['QA Lead','Chất lượng',1330,716],['Developers','Triển khai',1690,716]];
const Organization=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:ink,color:paper}}>
  <div style={{position:'absolute',left:96,top:78}}><Tag dark>VAI TRÒ RÕ RÀNG</Tag><div style={{marginTop:25}}><WordLine text="Cùng một mục tiêu" size={88} color={paper}/></div></div>
  <svg width="1920" height="1080" style={{position:'absolute'}}>{[[960,337,430,490],[960,337,960,490],[960,337,1490,490],[430,540,250,716],[430,540,610,716],[960,540,970,716],[960,540,1330,716],[1490,540,1690,716]].map(([a,b,c,d],i)=><path key={i} d={`M ${a} ${b} V ${(b+d)/2} H ${c} V ${d}`} fill="none" stroke={i<3?lime:'#4C6041'} strokeWidth="2" pathLength={1} strokeDasharray={1} strokeDashoffset={1-val(f,25+i*3,60+i*3)}/>)}</svg>
  <svg width="1920" height="1080" style={{position:'absolute'}}>{[[430,490],[960,490],[1490,490]].map(([x,y],i)=>{const t=val(f,95+i*13,142+i*13);return <circle key={i} r={7} fill={lime} cx={interpolate(t,[0,.3,.7,1],[960,960,x,x])} cy={interpolate(t,[0,.3,.7,1],[403,440,440,y])} opacity={f>94+i*13&&f<149+i*13?1:0}/>;})}</svg>
  {people.map(([name,sub,x,y],i)=><div key={name} style={{position:'absolute',left:x-142,top:y,width:284,height:116,borderRadius:14,border:`1px solid ${i===0?lime:'#46533E'}`,background:i===0?lime:'#192118',color:i===0?ink:paper,padding:'20px 12px',textAlign:'center',opacity:val(f,18+i*4,33+i*4),scale:val(f,18+i*4,42+i*4,.9,1)}}><div style={{fontSize:i>3?24:34,fontWeight:700}}>{name}</div><div style={{fontSize:20,marginTop:5,color:i===0?'#3A4C25':muted}}>{sub}</div></div>)}
  <div style={{position:'absolute',left:96,bottom:130,display:'flex',gap:30,alignItems:'baseline',opacity:val(f,95,115)}}><span style={{fontSize:78,color:lime,fontWeight:700}}>19</span><span style={{fontSize:29}}>agent đã được cấu hình</span><span style={{fontSize:18,color:muted,marginLeft:25}}>Sơ đồ vai trò minh họa • tên vai trò từ workspace thật</span></div><Footer index="03" dark/>
 </AbsoluteFill>;
};
const Tasks=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:paper,color:ink}}>
  <div style={{position:'absolute',left:96,top:75}}><Tag>TỪ MỤC TIÊU THÀNH CÔNG VIỆC</Tag><div style={{marginTop:25}}><WordLine text="Ai làm gì. Rõ từ đầu." size={86}/></div></div>
  <div style={{position:'absolute',left:96,top:292,width:360}}><div style={{fontSize:104,fontWeight:700,lineHeight:1.05}}>17</div><div style={{fontSize:29,marginTop:20,lineHeight:1.5}}>task trong dự án<br/>QLDA_PM</div><div style={{marginTop:80,fontSize:26,color:'#56604F',lineHeight:1.6}}>Người phụ trách.<br/>Trạng thái.<br/>Việc cần tháo gỡ.</div></div>
  <div style={{translate:`${val(f,8,33,200,0)}px 0`,opacity:val(f,8,24)}}><Screen src="project" x={530} y={290} w={1294} h={630} zoom={1.02} ox={-244} oy={-60} focus={[110,1.55,-373,-176]}/></div>
  <div style={{position:'absolute',left:550,top:932,fontSize:18,color:'#62705B'}}>Ảnh chụp thật / Projects → QLDA_PM</div><Footer index="04"/>
 </AbsoluteFill>;
};
const Outputs=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:lime,color:ink}}>
  <div style={{position:'absolute',left:96,top:76}}><Tag>KẾT QUẢ CÓ THỂ KIỂM TRA</Tag></div>
  <div style={{position:'absolute',left:96,top:150}}><WordLine text="Từ trao đổi" size={94}/><WordLine text="đến tài liệu thật" size={94} start={9}/></div>
  <div style={{position:'absolute',left:100,top:450,fontSize:34,lineHeight:1.55,width:730,opacity:val(f,28,46)}}>NutriTrack đã có PRD, design spec,<br/>backlog và ghi nhận duyệt Product.</div>
  <div style={{position:'absolute',left:100,top:664,display:'flex',gap:80}}>{[['3','persona'],['26','user stories']].map(([n,s],i)=><div key={n} style={{opacity:val(f,55+i*12,78+i*12)}}><div style={{fontSize:112,fontWeight:700,lineHeight:1.1}}>{n}</div><div style={{fontSize:27,marginTop:16}}>{s}</div></div>)}</div>
  <div style={{translate:`0 ${val(f,14,40,140,0)}px`,opacity:val(f,14,30)}}><Screen src="prd" x={1010} y={116} w={814} h={812} zoom={1.55} ox={-1785} oy={-55} focus={[122,1.55,-1785,-440]}/></div>
  <div style={{position:'absolute',left:1020,top:948,fontSize:17}}>Ảnh chụp thật / PRD — NutriTrack MVP • rev 1</div><Footer index="05"/>
 </AbsoluteFill>;
};
const Visibility=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:paper,color:ink}}>
  <div style={{position:'absolute',left:96,top:75}}><Tag>NHÌN THẤY TIẾN ĐỘ</Tag><div style={{marginTop:25}}><WordLine text="Biết việc đang ở đâu" size={88}/></div></div>
  <div style={{translate:`0 ${val(f,8,32,100,0)}px`,opacity:val(f,8,25)}}><Screen src="dashboard" x={96} y={290} w={1170} h={640} zoom={1.04} ox={-249} oy={-60} focus={[110,1.55,-390,-265]}/></div>
  <div style={{position:'absolute',left:1350,top:340,width:450}}>{['Lịch sử thực thi','Task hoàn thành','Điểm đang bị chặn'].map((s,i)=><div key={s} style={{padding:'23px 0',borderBottom:'1px solid #BFC8B5',fontSize:32,opacity:val(f,30+i*25,46+i*25),translate:`${val(f,30+i*25,50+i*25,30,0)}px 0`}}><span style={{fontSize:19,marginRight:20}}>0{i+1}</span>{s}</div>)}<div style={{fontSize:21,color:'#5C6852',marginTop:55,lineHeight:1.6,opacity:val(f,110,130)}}>Tại thời điểm ghi hình,<br/>toàn bộ 19 agent đang tạm dừng.</div></div><Footer index="06"/>
 </AbsoluteFill>;
};
const Control=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:ink,color:paper}}>
  <div style={{position:'absolute',left:96,top:75}}><Tag dark>CON NGƯỜI GIỮ QUYỀN ĐIỀU PHỐI</Tag></div>
  <div style={{position:'absolute',left:96,top:145}}><WordLine text="Bạn giữ quyền" size={96} color={paper}/><WordLine text="quyết định" start={10} size={120} color={lime}/></div>
  <div style={{position:'absolute',left:100,top:500,fontSize:32,lineHeight:1.65,width:620,opacity:val(f,30,50)}}>Duyệt yêu cầu.<br/>Đặt giới hạn ngân sách.<br/>Tạm dừng khi cần.</div>
  <div style={{position:'absolute',left:100,top:790,fontSize:20,color:muted,width:650,lineHeight:1.6,opacity:val(f,85,103)}}>Cảnh báo và trạng thái được giữ nguyên<br/>từ hệ thống thật.</div>
  <div style={{opacity:val(f,15,35),translate:`${val(f,15,43,170,0)}px 0`}}><Screen src="budgets" x={870} y={250} w={954} h={676} zoom={1.05} ox={-254} oy={-101} focus={[120,1.32,-320,-287]}/></div><Footer index="07" dark/>
 </AbsoluteFill>;
};
const Closing=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:lime,color:ink}}>
  <div style={{position:'absolute',left:96,top:92}}><Tag>QLDA AGENT CO.</Tag></div>
  <div style={{position:'absolute',left:96,top:200}}><WordLine text="Bạn định hướng." size={112}/><WordLine text="AI cùng triển khai." size={112} start={12}/></div>
  <div style={{position:'absolute',left:102,top:580,display:'flex',alignItems:'center',gap:27,clipPath:`inset(0 ${val(f,33,63,100,0)}% 0 0)`}}><Img src={staticFile('paperclip.svg')} style={{width:100,height:100}}/><span style={{fontSize:112,fontWeight:700,letterSpacing:-7}}>Paperclip</span></div>
  <div style={{position:'absolute',left:107,top:745,fontSize:29,opacity:val(f,55,73)}}>Mục tiêu → Phân công → Kết quả → Kiểm soát</div>
  <div style={{position:'absolute',left:100,right:100,bottom:80,borderTop:'1px solid #7FA43B',paddingTop:20,fontSize:15,lineHeight:1.7,opacity:val(f,65,83)}}>Giao diện thật từ workspace QLDA Agent Co. • Ghi hình 04.11.2026<br/>Music: “Cipher” — Kevin MacLeod (incompetech.com) • CC BY 4.0 • creativecommons.org/licenses/by/4.0/ • Edited excerpt</div>
 </AbsoluteFill>;
};
const Seam=({at,type=0}:{at:number;type?:number})=>{
 const f=useCurrentFrame()-at;
 if(f < -9 || f > 12) return null;
 const k=interpolate(f,[-9,0,12],[0,1,2],{easing:inOut});
 return <AbsoluteFill style={{background:type===1?paper:lime,zIndex:99,translate:`${(k-1)*1920}px 0`}}/>;
};
export const Film=()=> <AbsoluteFill style={{fontFamily:'Be Vietnam Pro',fontWeight:400}}>
 <TransitionSeries>
  <TransitionSeries.Sequence name="01 — Một ý tưởng" durationInFrames={168}><Hook/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="02 — Paperclip" durationInFrames={192}><Reveal/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="03 — Đội ngũ AI" durationInFrames={240}><Organization/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="04 — Phân công" durationInFrames={240}><Tasks/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="05 — Kết quả thật" durationInFrames={288}><Outputs/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="06 — Tiến độ" durationInFrames={240}><Visibility/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="07 — Kiểm soát" durationInFrames={240}><Control/></TransitionSeries.Sequence>
  <TransitionSeries.Sequence name="08 — Bạn định hướng" durationInFrames={192}><Closing/></TransitionSeries.Sequence>
 </TransitionSeries>
 <Seam at={168}/><Seam at={360} type={1}/><Seam at={600}/><Seam at={840}/><Seam at={1128} type={1}/><Seam at={1368}/><Seam at={1608}/>
 <Audio name="Cipher — Kevin MacLeod / CC BY 4.0" src={staticFile('audio/cipher-master.wav')} durationInFrames={1800} volume={f=>interpolate(f,[0,18,1720,1800],[1,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}/>
 <Sequence from={158} durationInFrames={30} name="Reveal whoosh"><Audio src={staticFile('audio/whoosh.wav')} volume={.3}/></Sequence>
 <Sequence from={590} durationInFrames={30} name="Task whip"><Audio src={staticFile('audio/whip.wav')} volume={.2}/></Sequence>
 <Sequence from={830} durationInFrames={30} name="Output whoosh"><Audio src={staticFile('audio/whoosh.wav')} volume={.3}/></Sequence>
 <Sequence from={1598} durationInFrames={30} name="Closing whoosh"><Audio src={staticFile('audio/whoosh.wav')} volume={.28}/></Sequence>
</AbsoluteFill>;
