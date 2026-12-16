'use strict';
/* ---------- ДОСТИЖЕНИЯ ---------- */
function checkAch(){if(!S)return;const st=S.stats,t={day1:1,feed10:st.feeds>=10,clean:st.cleans>=1,win5:st.wins>=5,rare:SPK.some(k=>SP[k].unlock&&S.pets[k]),days7:S.days.length>=7,rich:S.coins>=500,decor5:S.placed.length>=5,cure:st.cures>=1,lvl5:S.lvl>=5,play20:st.plays>=20,pat20:st.pats>=20};
 for(const k in t)if(t[k]&&!S.ach[k]){S.ach[k]=Date.now();S.coins+=25;toast('🏅 Достижение: '+ACHS[k][0]+' (+25 🪙)','gold');A.sfx('win')}}
const achCount=()=>Object.keys(S.ach).length;
/* ---------- ЗВУК (WebAudio, всё синтезируется) ---------- */
const A={ctx:null,m:null,rain:null,wind:null,on:true,vol:.6,nb:null,amb:{w:'sun',t:'day',sl:false},
init(){if(this.ctx){if(this.ctx.state==='suspended')this.ctx.resume();return}try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ctx=new C();this.m=c.createGain();this.m.gain.value=this.on?this.vol:0;this.m.connect(c.destination);{const dl=c.createDelay(.5),fb=c.createGain(),wet=c.createGain();dl.delayTime.value=.13;fb.gain.value=.28;wet.gain.value=.16;this.m.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(c.destination)}
 const len=c.sampleRate*2,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.nb=b;
 const mk=(type,f,q)=>{const s=c.createBufferSource();s.buffer=b;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||.7;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(this.m);s.start();return g};
 this.rain=mk('highpass',1800);this.wind=mk('lowpass',420);this.setAmb(this.amb.w,this.amb.t,this.amb.sl);
 setInterval(()=>this.birds(),1700)}catch(e){}},
set(on,v){this.on=on;if(v!=null)this.vol=v;if(this.m)this.m.gain.setTargetAtTime(on?this.vol:0,this.ctx.currentTime,.1)},
setAmb(w,t,sl){this.amb={w,t,sl};if(!this.ctx)return;const T=this.ctx.currentTime;this.rain.gain.setTargetAtTime(w==='rain'?.2:0,T,.8);this.wind.gain.setTargetAtTime(sl?.015:.04,T,.8)},
tone(f,t0,dur,type,g,f2){const c=this.ctx;if(!c||!this.on)return;const o=c.createOscillator(),e=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,c.currentTime+t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,c.currentTime+t0+dur);e.gain.setValueAtTime(0,c.currentTime+t0);e.gain.linearRampToValueAtTime(g||.2,c.currentTime+t0+.01);e.gain.exponentialRampToValueAtTime(.001,c.currentTime+t0+dur);o.connect(e);e.connect(this.m);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+dur+.05)},
noise(t0,dur,f,g){const c=this.ctx;if(!c||!this.on)return;const s=c.createBufferSource();s.buffer=this.nb;const fl=c.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;fl.Q.value=2;const e=c.createGain();e.gain.setValueAtTime(g||.3,c.currentTime+t0);e.gain.exponentialRampToValueAtTime(.001,c.currentTime+t0+dur);s.connect(fl);fl.connect(e);e.connect(this.m);s.start(c.currentTime+t0,Math.random());s.stop(c.currentTime+t0+dur+.02)},
birds(){const a=this.amb;if(!this.ctx||!this.on||a.sl||a.w==='rain')return;if(a.t==='night'){if(Math.random()<.7){const n=ri(2,4);for(let i=0;i<n;i++)this.tone(4300,i*.14,.07,'sine',.025)}}else if(Math.random()<.5){const f=rnd(2200,3600);this.tone(f,0,.12,'sine',.05,f*1.4);this.tone(f*1.3,.16,.1,'sine',.04,f*.9)}},
sfx(n){if(!this.ctx||!this.on)return;switch(n){
 case'coin':this.tone(1319,0,.22,'sine',.1);this.tone(1976,.06,.34,'sine',.08);this.tone(2637,.06,.18,'triangle',.02);break;
 case'tap':this.tone(480,0,.07,'triangle',.1,320);this.noise(0,.03,2500,.05);break;
 case'pop':this.tone(330,0,.1,'sine',.16,660);this.tone(990,.03,.08,'sine',.03);break;
 case'munch':for(let i=0;i<5;i++)this.noise(i*.22,.1,900+i*80,.35);break;
 case'win':[523,659,784,1047].forEach((f,i)=>{this.tone(f,i*.11,.5,'sine',.13);this.tone(f*2,i*.11,.3,'triangle',.03)});break;
 case'bad':this.tone(196,0,.28,'triangle',.12,150);this.tone(147,.13,.32,'triangle',.1,110);break;
 case'sleep':[392,330,262].forEach((f,i)=>this.tone(f,i*.35,.7,'sine',.1));break;
 case'spray':this.noise(0,.5,3500,.25);break;
 case'sparkle':[1568,2093,2637].forEach((f,i)=>this.tone(f,i*.06,.15,'sine',.06));break;
 case'flip':this.tone(700,0,.05,'triangle',.08);break;case'notify':this.tone(880,0,.25,'sine',.13);this.tone(1319,.14,.5,'sine',.13);this.tone(1760,.14,.3,'triangle',.03);break;case'swish':this.noise(0,.35,2200,.16);break}}};
/* ---------- УЛИТКА (SVG) ---------- */
let UID=0;
function spiral(cx,cy,turns,k,a0){let d='';const st=Math.PI*2/26,n=Math.floor(turns*26);for(let i=0;i<=n;i++){const th=i*st+a0,r=3+i*st*k;d+=(i?'L':'M')+(cx+Math.cos(th)*r).toFixed(1)+' '+(cy+Math.sin(th)*r).toFixed(1)}return d}
function snailSVGold(spId,o){o=o||{};const c=SP[spId].col,u='u'+(++UID),face=o.face||'normal',acc=o.acc||{};
 const stroke=(w,col,d)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 let shell='';
 if(c.t==='cone'){const E=[[66,26,12,10],[78,54,22,18],[92,86,34,28],[108,118,48,36]];
  shell=`<g transform="rotate(-14 110 130)">`+E.map((e,i)=>`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${e[2]}" ry="${e[3]}" fill="url(#${u}g)" stroke="${c.s2}" stroke-width="3"/>`).join('')+`<path d="M62 122 Q110 80 156 118 M72 90 Q92 66 114 86 M72 56 Q82 40 98 52" fill="none" stroke="${c.s2}" stroke-width="3.5" opacity=".7"/></g>`}
 else{const cx=106,cy=104,sp=spiral(cx,cy,4.4,1.75,0.3);
  let ink;if(c.t==='rainbow'){const cols=['#ff6b6b','#ffb347','#ffe066','#7bd88f','#5bc0ff','#a98bff'];const pts=sp.split(/(?=[ML])/);ink='';const seg=Math.ceil(pts.length/cols.length);cols.forEach((cl,i)=>{const sl=pts.slice(Math.max(0,i*seg-1),(i+1)*seg+1);if(sl.length>1){let d=sl.join('').replace(/^L/,'M');ink+=stroke(7,cl,d)}})}else ink=stroke(6,c.s2,sp);
  shell=`<g transform="rotate(-6 106 104)"><circle cx="${cx}" cy="${cy}" r="54" fill="url(#${u}g)" stroke="${c.s2}" stroke-width="3"/>${ink}`;
  if(c.t==='spots')shell+=[[80,80,6],[130,90,5],[100,130,7],[140,126,4],[72,112,4]].map(s=>`<circle cx="${s[0]}" cy="${s[1]}" r="${s[2]}" fill="#8a5a1e" opacity=".8"/>`).join('');
  if(c.t==='crystal')shell+=`<path d="M106 50 L146 80 L132 130 L80 134 L66 84Z M106 50 L106 104 M146 80 L106 104 M132 130 L106 104 M80 134 L106 104 M66 84 L106 104" fill="#fff3" stroke="#fff" stroke-width="2" opacity=".75"/>`+[[70,70],[140,120],[124,64]].map((s,i)=>`<path class="sparkle" style="animation-delay:${i*.5}s" d="M${s[0]} ${s[1]-7}L${s[0]+2} ${s[1]-2}L${s[0]+7} ${s[1]}L${s[0]+2} ${s[1]+2}L${s[0]} ${s[1]+7}L${s[0]-2} ${s[1]+2}L${s[0]-7} ${s[1]}L${s[0]-2} ${s[1]-2}Z" fill="#fff"/>`).join('');
  if(c.t==='gold')shell+=[[72,76],[138,128],[130,70],[90,132]].map((s,i)=>`<path class="sparkle" style="animation-delay:${i*.4}s" d="M${s[0]} ${s[1]-7}L${s[0]+2} ${s[1]-2}L${s[0]+7} ${s[1]}L${s[0]+2} ${s[1]+2}L${s[0]} ${s[1]+7}L${s[0]-2} ${s[1]+2}L${s[0]-7} ${s[1]}L${s[0]-2} ${s[1]-2}Z" fill="#fff6b0"/>`).join('');
  shell+=`<ellipse cx="82" cy="72" rx="14" ry="8" fill="#fff" opacity=".35" transform="rotate(-35 82 72)"/></g>`}
 const sh=acc.shl;let shd='';
 if(sh==='stars')shd=[[84,82],[132,112],[110,70]].map(s=>`<path d="M${s[0]} ${s[1]-8}l2.4 5.6 6 .6-4.6 4 1.4 6-5.2-3.2-5.2 3.2 1.4-6-4.6-4 6-.6z" fill="#ffd93d" stroke="#e0a800" stroke-width="1"/>`).join('');
 if(sh==='garland')shd=[[60,90],[66,68],[84,52],[110,48],[134,58],[148,80]].map((s,i)=>`<circle cx="${s[0]}" cy="${s[1]}" r="6" fill="${['#ff8fb1','#ffd1dc','#fff'][i%3]}" stroke="#7bc47f" stroke-width="2"/>`).join('');
 if(sh==='gem')shd=`<path d="M106 88l14 12-14 20-14-20z" fill="#7be0ff" stroke="#2a9fd0" stroke-width="2"/><path d="M92 100h28M106 88l-5 12 5 20 5-20z" stroke="#fff" fill="none" stroke-width="1.4"/>`;
 if(sh==='ribbon')shd=`<path d="M52 108 Q106 70 158 100" fill="none" stroke="#ff7aa8" stroke-width="8" stroke-linecap="round"/><path d="M150 100l14-8-4 16z" fill="#ff7aa8"/>`;
 let eyes='',mouth='';const ex=[183,202],ey=102;
 if(face==='sleep'){eyes=ex.map(x=>`<path d="M${x-6} ${ey} Q${x} ${ey+5} ${x+6} ${ey}" fill="none" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/>`).join('');mouth=`<path d="M187 118 Q193 121 199 118" fill="none" stroke="#3b2a20" stroke-width="2.4" stroke-linecap="round"/>`}
 else if(face==='happy'){eyes=ex.map(x=>`<path d="M${x-6} ${ey+3} Q${x} ${ey-6} ${x+6} ${ey+3}" fill="none" stroke="#3b2a20" stroke-width="3" stroke-linecap="round"/>`).join('');mouth=`<path d="M184 115 Q193 128 202 115 Z" fill="#c9566f" stroke="#3b2a20" stroke-width="2" stroke-linejoin="round"/>`}
 else{const sad=face==='sad',sick=face==='sick';
  eyes=ex.map((x,i)=>sick?`<circle cx="${x}" cy="${ey}" r="7" fill="#fff" stroke="#3b2a20" stroke-width="1.6"/><path d="M${x-4} ${ey-1}a4 4 0 1 1 4 4a2.5 2.5 0 1 1-2.5-2.5" fill="none" stroke="#3b2a20" stroke-width="1.6"/>`:`<circle cx="${x}" cy="${ey}" r="7.5" fill="#fff" stroke="#3b2a20" stroke-width="1.6"/><circle cx="${x+1.5}" cy="${ey+(sad?2:0)}" r="${face==='eat'?3.4:4.4}" fill="#2b1d16"/><circle cx="${x+3}" cy="${ey-2+(sad?2:0)}" r="1.5" fill="#fff"/>`).join('');
  if(sad)eyes+=`<path d="M175 90 L188 94 M209 90 L196 94" stroke="#3b2a20" stroke-width="2.4" stroke-linecap="round"/>`;
  mouth=face==='eat'?`<ellipse cx="193" cy="118" rx="5" ry="${4}" fill="#c9566f" stroke="#3b2a20" stroke-width="2"><animate attributeName="ry" values="2;5;2" dur=".35s" repeatCount="indefinite"/></ellipse>`:sad||sick?`<path d="M186 120 Q193 113 200 120" fill="none" stroke="#3b2a20" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M186 115 Q193 122 200 115" fill="none" stroke="#3b2a20" stroke-width="2.4" stroke-linecap="round"/>`}
 let hat='';const h=acc.hat;
 if(h==='straw')hat=`<ellipse cx="193" cy="80" rx="31" ry="7" fill="#e8c26a"/><path d="M174 80 Q176 56 193 56 Q210 56 212 80Z" fill="#f3d98c"/><rect x="175" y="71" width="36" height="5" fill="#e87fa0"/>`;
 if(h==='party')hat=`<path d="M176 82 L193 36 L210 82Z" fill="#7bc8ff" stroke="#3a8fd0" stroke-width="2"/><circle cx="188" cy="64" r="3" fill="#ffd93d"/><circle cx="198" cy="72" r="3" fill="#ff7aa8"/><circle cx="193" cy="34" r="5" fill="#ff7aa8"/>`;
 if(h==='crown')hat=`<path d="M174 82 L174 56 L184 68 L193 50 L202 68 L212 56 L212 82Z" fill="#ffd93d" stroke="#c99a00" stroke-width="2.4" stroke-linejoin="round"/><circle cx="193" cy="72" r="3" fill="#ff5a7a"/>`;
 if(h==='mushhat')hat=`<path d="M170 82 Q172 52 193 52 Q214 52 216 82Z" fill="#e9494e"/><circle cx="182" cy="66" r="4" fill="#fff"/><circle cx="198" cy="62" r="5" fill="#fff"/><circle cx="208" cy="74" r="3" fill="#fff"/>`;
 if(h==='top')hat=`<rect x="177" y="40" width="32" height="40" fill="#2f2a3a"/><ellipse cx="193" cy="80" rx="26" ry="6" fill="#2f2a3a"/><rect x="177" y="68" width="32" height="6" fill="#e87fa0"/>`;
 let jw='';const j=acc.jew;
 if(j==='bow')jw=`<path d="M170 134 l-14 -9 v18z M170 134 l14 -9 v18z" fill="#ff7aa8" stroke="#c4467a" stroke-width="1.6"/><circle cx="170" cy="134" r="4" fill="#c4467a"/>`;
 if(j==='bandana')jw=`<path d="M158 128 Q186 140 214 128 L190 154Z" fill="#e5586b" stroke="#b03040" stroke-width="2"/><circle cx="188" cy="138" r="2" fill="#fff"/><circle cx="196" cy="136" r="2" fill="#fff"/>`;
 if(j==='flowerj')jw=[0,1,2,3,4].map(i=>`<circle cx="${178+Math.cos(i*1.256)*7}" cy="${86+Math.sin(i*1.256)*7}" r="4.5" fill="#ff8fb1"/>`).join('')+`<circle cx="178" cy="86" r="3.5" fill="#ffd93d"/>`;
 if(j==='glasses')jw=`<circle cx="183" cy="102" r="10" fill="#bfeaff55" stroke="#3b2a20" stroke-width="2.2"/><circle cx="202" cy="102" r="10" fill="#bfeaff55" stroke="#3b2a20" stroke-width="2.2"/><path d="M193 102h-1" stroke="#3b2a20" stroke-width="2.2"/>`;
 if(j==='pearls')jw=[0,1,2,3,4,5,6].map(i=>`<circle cx="${160+i*9}" cy="${134+Math.sin(i/6*Math.PI)*12}" r="4" fill="#fff" stroke="#cfc3d8" stroke-width="1.2"/>`).join('');
 const sick=face==='sick'?`<path d="M214 78 q5 8 0 12 q-5-4 0-12z" fill="#7bd0ff" stroke="#3a9ad0"/>`:'';
 return `<svg class="sn" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${u}g" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${c.t==='gold'?'#fff2a8':c.s1}"/><stop offset="1" stop-color="${c.t==='gold'?'#e0a000':c.t==='crystal'?'#8fd2f5':c.s1}"/></radialGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.body}"/><stop offset="1" stop-color="${c.belly}"/></linearGradient></defs>
 <ellipse cx="116" cy="168" rx="104" ry="7" fill="#0002"/>
 <g class="foot"><path d="M6 164 Q8 148 44 144 L196 140 Q226 142 226 156 Q226 168 208 168 L24 168 Q4 170 6 164Z" fill="url(#${u}b)" stroke="${c.s2}" stroke-width="2.6" stroke-linejoin="round" opacity="1"/></g>
 <g class="shell">${shell}${shd}</g>
 <g class="head"><circle cx="194" cy="108" r="31" fill="url(#${u}b)" stroke="${c.s2}" stroke-width="2.6"/><rect x="160" y="124" width="46" height="20" fill="${c.belly}" opacity=".0"/>
  <g class="ant"><path d="M184 82 Q176 62 172 48" fill="none" stroke="${c.s2}" stroke-width="3.6" stroke-linecap="round"/><circle cx="172" cy="46" r="6" fill="${c.body}" stroke="${c.s2}" stroke-width="2.4"/><path d="M204 82 Q212 62 216 50" fill="none" stroke="${c.s2}" stroke-width="3.6" stroke-linecap="round"/><circle cx="216" cy="48" r="6" fill="${c.body}" stroke="${c.s2}" stroke-width="2.4"/></g>
  <circle cx="177" cy="114" r="5.5" fill="#ff9ab6" opacity=".6"/><circle cx="209" cy="114" r="5.5" fill="#ff9ab6" opacity=".6"/>
  <g class="eyes">${eyes}</g>${mouth}${jw}${hat}${sick}</g></svg>`}
