'use strict';
/* ---------- СЦЕНА ТЕРРАРИУМА ---------- */
function sceneSVG(id){const R=(i)=>hashN(i*7919+13);let g='',s='';
 const T={forest:{g1:'#8ecf7a',g2:'#5aa258',dirt:'#8b6a45'},tropic:{g1:'#6fd06b',g2:'#2f9a56',dirt:'#7d5a38'},flower:{g1:'#a8e08a',g2:'#6fba68',dirt:'#9a7650'},magic:{g1:'#a58bd8',g2:'#6b53b0',dirt:'#4d3a7a'},night:{g1:'#3e7d6a',g2:'#1f4f4a',dirt:'#3a3a52'},sakura:{g1:'#b9e08a',g2:'#86bd6c',dirt:'#8a5a4a'},beach:{g1:'#f1dca0',g2:'#e3c680',dirt:'#b99a5c'},snow:{g1:'#f4f9ff',g2:'#d6e8f7',dirt:'#9fb8d0'},cave:{g1:'#6a5ab8',g2:'#443a8a',dirt:'#241c48'},track:{g1:'#4a4d58',g2:'#2c2e36',dirt:'#14151a'},autumn:{g1:'#c9822a',g2:'#8a5a1e',dirt:'#5a3a1e'},desert:{g1:'#ecd196',g2:'#d4b070',dirt:'#a98550'},swamp:{g1:'#6a8a4a',g2:'#3e5a2e',dirt:'#2a2a16'},volcano:{g1:'#4a3a38',g2:'#2c201e',dirt:'#140c0a'}}[id];
 s+=`<defs><linearGradient id="gr${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.g1}"/><stop offset=".35" stop-color="${T.g2}"/><stop offset="1" stop-color="${T.dirt}"/></linearGradient></defs>`;
 if(id==='forest'){for(let i=0;i<7;i++){const x=20+i*58+R(i)*20,h=70+R(i+9)*60;s+=`<rect x="${x}" y="${215-h}" width="${10+R(i)*6}" height="${h}" fill="#6e4f33" opacity=".55"/><circle cx="${x+6}" cy="${215-h}" r="${26+R(i+3)*14}" fill="#4f9a55" opacity=".6"/><circle cx="${x-12}" cy="${230-h}" r="${18+R(i+4)*10}" fill="#5eaa5a" opacity=".6"/>`}}
 if(id==='tropic'){for(let i=0;i<5;i++){const x=i*95+10;s+=`<path d="M${x} 215 Q${x+20} 120 ${x+60} 90 Q${x+40} 150 ${x+30} 215Z" fill="#1f8a4c" opacity=".55"/><path d="M${x+20} 215 Q${x-10} 140 ${x-40} 120 Q${x} 160 ${x+8} 215Z" fill="#35a85f" opacity=".6"/>`}for(let i=0;i<5;i++)s+=`<circle cx="${40+i*80+R(i)*20}" cy="${190-R(i+2)*30}" r="9" fill="#ff6fa0"/><circle cx="${40+i*80+R(i)*20}" cy="${190-R(i+2)*30}" r="4" fill="#ffd93d"/>`}
 if(id==='flower'){for(let i=0;i<16;i++){const x=12+i*25+R(i)*8,y=165+R(i+5)*40,c=['#ff8fb1','#ffd93d','#fff','#c59bff','#ff9a6a'][i%5];s+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+35}" stroke="#4f9a55" stroke-width="3"/>`+[0,1,2,3,4].map(k=>`<circle cx="${x+Math.cos(k*1.256)*6}" cy="${y+Math.sin(k*1.256)*6}" r="5" fill="${c}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.5" fill="#ffb347"/>`}}
 if(id==='magic'){for(let i=0;i<7;i++){const x=30+i*55+R(i)*14,h=28+R(i+3)*30;s+=`<rect x="${x}" y="${215-h}" width="8" height="${h}" fill="#e8dcff" opacity=".8"/><ellipse cx="${x+4}" cy="${215-h}" rx="${16+R(i)*8}" ry="${11+R(i)*5}" fill="${['#ff7ad9','#7ae6ff','#b19cff','#8affc1'][i%4]}"><animate attributeName="opacity" values=".7;1;.7" dur="${2+i%3}s" repeatCount="indefinite"/></ellipse>`}for(let i=0;i<22;i++)s+=`<circle cx="${R(i+40)*400}" cy="${R(i+80)*200}" r="${1+R(i)*2}" fill="#fff"><animate attributeName="opacity" values=".1;1;.1" dur="${2+R(i)*3}s" repeatCount="indefinite"/></circle>`}
 if(id==='sakura'){for(let i=0;i<5;i++){const x=24+i*84+R(i)*18,h=80+R(i+9)*40;s+=`<rect x="${x}" y="${215-h}" width="9" height="${h}" fill="#5a3a2e" opacity=".7"/><circle cx="${x+4}" cy="${215-h}" r="${30+R(i)*14}" fill="#ffb7d0" opacity=".85"/><circle cx="${x-14}" cy="${228-h}" r="20" fill="#ff9ec0" opacity=".8"/>`}for(let i=0;i<26;i++)s+=`<circle cx="${R(i+30)*400}" cy="${R(i+70)*210}" r="2.2" fill="#ffd3e3"><animate attributeName="cy" values="${R(i+70)*210};${R(i+70)*210+30}" dur="${4+R(i)*4}s" repeatCount="indefinite"/></circle>`}
 if(id==='beach'){s+=`<rect x="0" y="150" width="400" height="65" fill="#3ab5d6" opacity=".75"/><path d="M0 168 Q50 158 100 168 T200 168 T300 168 T400 168" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`;for(let i=0;i<3;i++){const x=60+i*130;s+=`<path d="M${x} 215 Q${x+10} 150 ${x+4} 110" stroke="#7a5a36" stroke-width="7" fill="none"/><path d="M${x+4} 110 q-34 -6 -50 14 M${x+4} 110 q34 -6 50 14 M${x+4} 110 q-16 -24 -42 -16 M${x+4} 110 q16 -24 42 -16" stroke="#2f9a56" stroke-width="6" fill="none" stroke-linecap="round"/>`}}
 if(id==='snow'){for(let i=0;i<6;i++){const x=10+i*70+R(i)*20,h=50+R(i+9)*50;s+=`<path d="M${x} 215 L${x+22} ${215-h} L${x+44} 215Z" fill="#2f6a5a" opacity=".75"/><path d="M${x+8} ${215-h*.7} L${x+22} ${215-h} L${x+36} ${215-h*.7}Z" fill="#fff"/>`}for(let i=0;i<40;i++)s+=`<circle cx="${R(i+30)*400}" cy="${R(i+70)*215}" r="${1.5+R(i)*1.8}" fill="#fff" opacity=".9"><animate attributeName="cy" values="${R(i+70)*215};${R(i+70)*215+40}" dur="${3+R(i)*4}s" repeatCount="indefinite"/></circle>`}
 if(id==='cave'){for(let i=0;i<9;i++){const x=R(i+5)*400,h=30+R(i+9)*70,col=['#8fb4ff','#c59bff','#7ae6ff'][i%3];s+=`<path d="M${x} 215 L${x+10} ${215-h} L${x+20} 215Z" fill="${col}" opacity=".8"><animate attributeName="opacity" values=".55;.95;.55" dur="${2+i%3}s" repeatCount="indefinite"/></path>`}for(let i=0;i<7;i++){const x=R(i+50)*400,h=20+R(i+60)*50;s+=`<path d="M${x} 0 L${x+9} ${h} L${x+18} 0Z" fill="#9a86e8" opacity=".7"/>`}}
 if(id==='night'){for(let i=0;i<5;i++){const x=20+i*85+R(i)*20,h=60+R(i+9)*50;s+=`<rect x="${x}" y="${215-h}" width="9" height="${h}" fill="#1a2c3a" opacity=".8"/><circle cx="${x+4}" cy="${215-h}" r="${22+R(i)*12}" fill="#1f4f4a" opacity=".85"/>`}}
 s+=`<path d="M-5 215 Q60 205 120 214 T250 212 T405 214 L405 305 L-5 305Z" fill="url(#gr${id})"/>`;
 for(let i=0;i<46;i++){const x=R(i)*400,y=225+R(i+60)*70;s+=`<ellipse cx="${x}" cy="${y}" rx="${2+R(i+9)*4}" ry="${1.5+R(i+4)*2}" fill="${T.dirt}" opacity=".5"/>`}
 for(let i=0;i<26;i++){const x=R(i+200)*400;s+=`<path d="M${x} 217 q-3 -${8+R(i)*8} -6 -${12+R(i)*8} M${x} 217 q1 -${10+R(i)*6} 3 -${14+R(i)*6}" stroke="${T.g1}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}
 s+=`<rect x="0" y="278" width="400" height="22" fill="#00000010"/>`;return s}
function skySVG(tod,w,id){const h=window.__hf!=null?window.__hf:new Date().getHours()+new Date().getMinutes()/60;const night=tod==='night'||id==='night';let s='';
 if(night){for(let i=0;i<34;i++)s+=`<circle cx="${hashN(i+5)*400}" cy="${hashN(i+99)*160}" r="${.7+hashN(i)*1.4}" fill="#fff" opacity="${.5+hashN(i+3)*.5}"/>`;s+=`<g><circle cx="320" cy="55" r="22" fill="#fff6c8"/><circle cx="330" cy="49" r="20" fill="#16224a" opacity=".35"/></g>`}
 else{const k=clamp((h-6)/14,0,1);const x=40+k*320,y=130-Math.sin(k*Math.PI)*100;s+=`<circle cx="${x}" cy="${y}" r="34" fill="#fff3a0" opacity=".45"/><circle cx="${x}" cy="${y}" r="20" fill="#ffd93d"/>`}
 if(w!=='sun')[[60,40,1],[190,60,1.3],[300,30,.9],[130,110,.8]].forEach((c,i)=>s+=`<g transform="translate(${c[0]} ${c[1]}) scale(${c[2]})" fill="${night?'#9aa6c8':w==='rain'?'#a5b1c2':'#fff'}" opacity=".92"><ellipse cx="0" cy="0" rx="34" ry="12"/><ellipse cx="-14" cy="-8" rx="18" ry="12"/><ellipse cx="12" cy="-10" rx="20" ry="13"/><animateTransform attributeName="transform" type="translate" values="${c[0]} ${c[1]};${c[0]+22} ${c[1]};${c[0]} ${c[1]}" dur="${30+i*7}s" repeatCount="indefinite" additive="replace"/></g>`);
 return s}
const SKYG={morning:'linear-gradient(#ffd9b0,#cfeeff)',day:'linear-gradient(#8fd6ff,#e6f7ff)',evening:'linear-gradient(#ff9d7a,#c9a0dc 70%,#7b6fb5)',night:'linear-gradient(#0e1838,#2d3b78)'};
/* ---------- ИНТЕРФЕЙС: ОБЩЕЕ ---------- */
const SS={x:50,hide:false,eat:false,crawl:false,play:false,busy:false,happy:0,sig:'',skey:'',lastSleep:null,pokes:[]};
let closeCb=null,gameStop=null;
function toast(t,cls){const e=document.createElement('div');e.className='toast '+(cls||'');e.textContent=t;$('#toasts').appendChild(e);setTimeout(()=>e.remove(),3700)}
function floatText(t,x,y){const e=document.createElement('div');e.className='fl';e.textContent=t;e.style.left=x+'%';e.style.top=y+'%';$('#fl').appendChild(e);setTimeout(()=>e.remove(),1700)}
function modal(html,cb){closeCb=cb||null;$('#sheetBody').innerHTML=html;$('#modal').hidden=false;$('#modal .sheet').scrollTop=0}
function closeModal(){if(gameStop){try{gameStop()}catch(e){}gameStop=null}$('#modal').hidden=true;$('#sheetBody').innerHTML='';if(closeCb){const f=closeCb;closeCb=null;f()}save();render()}
const FD=(id,big)=>{const f=FOODS[id];return `<span style="${f.fx?'filter:'+f.fx:''}">${f.e}</span>`};
function say(t,ms){const b=$('#bubble');b.textContent=t;b.classList.add('on');clearTimeout(say.t);say.t=setTimeout(()=>b.classList.remove('on'),ms||2600)}
/* ---------- ШКАЛЫ ---------- */
const STATS=[['hp','❤️','Здоровье','#ff7a8a'],['hunger','🍃','Голод','#7cc47f'],['mood','😊','Настроение','#ffc94d'],['energy','⚡','Энергия','#7bb8ff'],['hum','💧','Влажность','#58c8e8'],['clean','🧼','Чистота','#6fd1b1']];
function buildStats(){const mk=s=>`<div class="stat" id="st-${s[0]}" title="${s[2]}"><div class="t"><span>${s[1]} ${s[2]}</span><span>0%</span></div><div class="bar" style="--c:${s[3]}"><b></b></div></div>`;
 const _nc=document.getElementById('nyClock');$('#statsL').innerHTML=STATS.slice(0,3).map(mk).join('');if(_nc)$('#statsL').prepend(_nc);$('#statsR').innerHTML=STATS.slice(3).map(mk).join('')}
function hungerWord(v){return v>80?'сыта':v>50?'не голодна':v>25?'хочет есть':'очень голодна'}
/* ---------- ГЛАВНЫЙ РЕНДЕР ---------- */
function faceNow(){const p=P();if(p.sleep)return'sleep';if(SS.eat)return'eat';if(p.sick)return'sick';if(Date.now()<(SS.sadUntil||0))return'sad';if(Date.now()<SS.happy)return'happy';if(p.mood<35||p.hunger<20)return'sad';if(p.mood>82)return'happy';return'normal'}
function render(){if(!S)return;const p=P(),now=new Date(),h=now.getHours()+now.getMinutes()/60,tod=todOf(h),w=weatherAt(now),st=stage(p);
 $('#petName').textContent=p.name+' · '+SP[p.sp].n;stuntInfo(p);$('#petAge').innerHTML='Возраст: '+ageStr(p)+' <span class="wtp">⚖️ '+wtOf(p)+' г</span> · '+' · '+st.n+' · '+TR[p.trait].e+' '+TR[p.trait].n;
 $('#coins').textContent='🪙 '+S.coins;$('#lvl').textContent='Ур. '+S.lvl;$('#xpbar').style.width=(S.xp/need(S.lvl)*100)+'%';
 $('#clock').textContent=now.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
 $('#dayInfo').textContent=now.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'})+' · '+({morning:'🌅',day:'☀️',evening:'🌇',night:'🌙'}[tod])+' '+TODN[tod]+' · '+({rain:'🌧️',cloud:'⛅',sun:'🌤️'}[w]);
 STATS.forEach(s=>{const v=Math.round(p[s[0]]),e=$('#st-'+s[0]);e.querySelector('.bar b').style.width=v+'%';e.querySelector('.t span:last-child').textContent=(s[0]==='hunger'?hungerWord(v)+' · ':'')+v+'%';e.classList.toggle('low',v<25)});
 $('#alert').hidden=!p.sick;
 const nk=[S.terr,tod,w,S.placed.join(),S.leaves>25,S.water<25,S.leaves>60].join('|');if(nk!==SS.skey){SS.skey=nk;buildScene(tod,w)}
 const night=terrBase(S.terr)==='night'||tod==='night';$('#dark').style.opacity=p.sleep?.58:terrBase(S.terr)==='night'?.2:tod==='night'?.3:tod==='evening'?.1:0;
 $('#sky').style.filter=w==='rain'?'saturate(.55) brightness(.88)':w==='cloud'?'saturate(.8)':'none';
 const face=faceNow(),sig=[p.sp,face,JSON.stringify(p.acc),st.s].join('|');const box=$('#snailbox');
 if(sig!==SS.sig){SS.sig=sig;RS.mount(p,face);box.style.width=(40*st.s*(SP[p.sp].sz||1))+'%'}
 box.classList.toggle('crawl',SS.crawl);box.classList.toggle('hide',SS.hide);box.classList.toggle('munch',SS.eat);box.classList.toggle('sleepy',p.sleep);
 const sv=$('#snailHost').firstElementChild;if(sv)sv.classList.toggle('bounce',SS.play);
 if(SS.lastSleep!==p.sleep){const first=SS.lastSleep===null;SS.lastSleep=p.sleep;if(!first){if(p.sleep){SS.hide=false;climbReset();if(!SS.busy)moveTo(18);A.sfx('sleep')}}A.setAmb(w,tod,p.sleep)}
 const zk=p.sleep+'|'+Math.round(SS.x);if(zk!==SS.zk){SS.zk=zk;$$('.zzz').forEach(z=>z.remove());if(p.sleep){for(let i=0;i<3;i++){const z=document.createElement('div');z.className='zzz';z.textContent='Z';z.style.left=(SS.x+4)+'%';z.style.top='52%';z.style.animationDelay=i+'s';$('#terr').appendChild(z)}}}
 const sb=$('#btnSleep');if(sb){sb.innerHTML=p.sleep?'<span>☀️</span>Разбудить':'<span>🌙</span>Уложить спать'}
 TS.upd(p);try{WASTE.draw(p)}catch(e){}try{DIRT.sync(p)}catch(e){}const dot=$('#dotVet');if(dot)dot.hidden=!p.sick;updQuestDot()}
function updQuestDot(){const d=$('#dotQ');if(!d||!S.q)return;const n=S.q.list.filter(q=>q.have>=q.need&&!q.claimed).length;d.hidden=!n;d.textContent=n}
function buildScene(tod,w){TS.draw(tod,w);const T=terrBase(S.terr),night=T==='night'||tod==='night';
 $('#sky').style.background=SKYG[T==='night'?'night':tod];$('#skyIn').innerHTML=skySVG(tod,w,T);$('#scene').innerHTML=sceneSVG(T);
 let d='';S.placed.forEach((id,i)=>{const it=DECOR[id],x=8+i*12.2,sc=it[4]||1,wilt=it[5]&&S.water<25;d+=`<div class="dc ${wilt?'wilt':''}" style="left:${x}%;bottom:${13+(i%2)*4}%;font-size:${(8.5*sc).toFixed(1)}cqw">${it[1]}</div>`});
 if(S.leaves>25)d+=`<div class="dc" style="left:34%;bottom:12%;font-size:6cqw;opacity:${.5+S.leaves/200}">🍃</div>`+(S.leaves>60?`<div class="dc" style="left:67%;bottom:11%;font-size:5.5cqw">🥬</div>`:'');
 $('#decor').innerHTML=d}
