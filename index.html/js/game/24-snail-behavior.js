'use strict';
/* ---------- УЛИТКА: ПОВЕДЕНИЕ ---------- */
let wTimer=0;
function moveTo(x){return new Promise(res=>{const b=$('#snailbox'),w=$('#terr').clientWidth||400,dx=Math.abs(x-SS.x)/100*w,sec=Math.max(.3,dx/(w*.075*spdMul()));b.classList.toggle('left',x<SS.x);b.style.transition='left '+sec+'s ease-in-out';b.style.left=x+'%';SS.x=x;SS.crawl=true;render();setTimeout(()=>{SS.crawl=false;render();res()},sec*1000)})}
function wanderOld(){clearTimeout(wTimer);const p=P();if(SS.busy||p.sleep||!$('#modal').hidden&&false){wTimer=setTimeout(wander,2500);return}
 const r=Math.random();
 if(r<.16){SS.hide=true;render();wTimer=setTimeout(()=>{SS.hide=false;render();wander()},rnd(2500,5000));return}
 if(r<.3){wTimer=setTimeout(wander,rnd(2500,5000));return}
 moveTo(rnd(14,86)).then(()=>{wTimer=setTimeout(wander,rnd(1500,4500)/Math.sqrt(spdMul()))})}
function poke(){const p=P();A.init();if(p.sleep){say('Zzz… не буди меня 😴');return}
 const n=Date.now();SS.pokes=SS.pokes.filter(t=>n-t<3000);SS.pokes.push(n);
 if(SS.pokes.length>=4){SS.hide=true;SS.pokes=[];render();say('Ой, я спрячусь! 🙈');setTimeout(()=>{SS.hide=false;render()},4500);return}
 SS.happy=n+1800;p.mood=clamp(p.mood+.8);A.sfx('pop');floatText(pick(['💚','✨','💕']),SS.x,52);
 say(pick(p.hunger<30?['Хочу кушать 🍃','Животик урчит…']:['Привет! 💚','Ты рядом, как хорошо!','Хи-хи, щекотно!',TR[p.trait].e+' '+TR[p.trait].n+', между прочим']),1800);render()}
function idleSay(){const p=P();if(p.sleep||SS.busy)return;const w=weatherAt(new Date());let t=null;
 if(p.sick)t='Мне нехорошо… 🤒';else if(p.hunger<30)t='Хочу есть 🍃';else if(p.hum<30)t='Сухо… мне бы капельку воды 💧';else if(p.clean<30)t='Тут стало грязно 🧽';else if(p.energy<25)t='Так хочется спать… 😴';
 else if(w==='rain')t='Люблю дождик! 🌧️';else if(p.mood>85)t='Мне так хорошо! 💚';else if(Math.random()<.5)t=pick(['Интересно, что там за листиком?','Ползу-ползу…','Хорошо тут у нас 🌿']);if(t)say(t,3000)}
/* ---------- ЭФФЕКТЫ (canvas) ---------- */
const FX={c:null,x:null,drops:[],fl:[],w:0,h:0};
function fxInit(){const c=FX.c=$('#fxc'),r=$('#terr');const sz=()=>{const k=Math.min(2,window.devicePixelRatio||1);FX.w=r.clientWidth;FX.h=r.clientHeight;c.width=FX.w*k;c.height=FX.h*k;FX.x=c.getContext('2d');FX.x.setTransform(k,0,0,k,0,0)};sz();addEventListener('resize',sz);
 for(let i=0;i<70;i++)FX.drops.push({x:Math.random(),y:Math.random(),v:.6+Math.random()*.6});for(let i=0;i<12;i++)FX.fl.push({x:Math.random(),y:.3+Math.random()*.5,a:Math.random()*6,s:.2+Math.random()*.4});
 (function f(t){requestAnimationFrame(f);if(!S||!FX.x)return;const x=FX.x,W=FX.w,Hh=FX.h;x.clearRect(0,0,W,Hh);const now=new Date(),w=weatherAt(now),tod=todOf(now.getHours()),p=P();
  if(w==='rain'){x.strokeStyle='rgba(120,170,230,.7)';x.lineWidth=1.4;x.beginPath();FX.drops.forEach(d=>{d.y+=d.v*.012;d.x-=.002;if(d.y>.88){d.y=-.05;d.x=Math.random()}x.moveTo(d.x*W,d.y*Hh);x.lineTo(d.x*W-3,d.y*Hh+11)});x.stroke()}
  if(tod==='night'||p.sleep||terrBase(S.terr)==='night'||terrBase(S.terr)==='magic'){FX.fl.forEach(f=>{f.a+=.012*f.s*3;const px=(f.x+Math.sin(f.a)*.05)*W,py=(f.y+Math.cos(f.a*.8)*.05)*Hh,o=.5+.5*Math.sin(f.a*3);const g=x.createRadialGradient(px,py,0,px,py,9);g.addColorStop(0,S.terr==='magic'?`rgba(255,160,240,${o})`:`rgba(255,250,150,${o})`);g.addColorStop(1,'rgba(255,250,150,0)');x.fillStyle=g;x.fillRect(px-9,py-9,18,18)})}
 })()}
/* ---------- КОРМЛЕНИЕ ---------- */
const DIFF=[['Лёгкий','😊',3,6,1],['Средний','🙂',4,8,1.5],['Сложный','😤',5,9,2]];
function cls(sp,id){return sp.love.includes(id)?'love':sp.ok.includes(id)?'ok':(sp.bad.includes(id)||(FOODS[id]&&FOODS[id].c==='bad'))?'bad':'meh'}
function inv(id){return S.inv[id]||0}
function feedPanel(){const p=P(),sp=SP[p.sp];
 if(p.sleep){toast('Тсс, улитка спит 😴');return}
 const specials=Object.keys(FOODS).filter(k=>FOODS[k].sp&&inv(k)>0);
 modal(`<h2>🍃 Чем покормить ${p.name}?</h2><p class="sub">Подсказок нет: угадай, что ей по вкусу. Смотри на реакцию улитки после каждого раунда и запоминай. Есть и вредная еда!</p>
 <div class="tabs" id="dfT">${DIFF.map((d,i)=>`<button class="tab ${i===({easy:0,medium:1,hard:2}[S.diff])?'on':''}" data-d="${i}">${d[1]} ${d[0]}</button>`).join('')}</div>
 <p class="sub" id="dfI"></p>
 <div class="row"><button class="btn" id="fgo">🍽️ Начать кормление</button></div>
 ${specials.length?`<div class="hd">Особые корма из запасов</div><div class="row">${specials.map(k=>`<button class="btn ghost sm" data-sp="${k}">${FOODS[k].e} ${FOODS[k].n} ×${inv(k)}</button>`).join('')}</div>`:''}
 <div class="hd">Что в запасах</div><div class="row">${Object.keys(S.inv).filter(k=>inv(k)>0&&!FOODS[k].sp).map(k=>`<span class="pill">${FD(k)} ${FOODS[k].n} ×${inv(k)}</span>`).join('')||'<span class="sub">Пусто. Свежие продукты можно купить в магазине: за них награда вдвое больше.</span>'}</div>`);
 const upd=()=>{const i=({easy:0,medium:1,hard:2}[S.diff]);$$('#dfT .tab').forEach((b,j)=>b.classList.toggle('on',i===j));$('#dfI').textContent=['3 раунда по 6 вариантов, среди них есть вредное. Подсказок нет, после раунда видны реакции. Награда ×1. За вредное падает настроение.','4 раунда по 8 вариантов, 2 из них вредные (может заболеть живот). Награда ×1,5.','5 раундов по 9 вариантов, 12 секунд на раунд, три вредных варианта. За вредное улитка точно заболеет. Награда ×2.'][i]};upd();
 $$('#dfT .tab').forEach(b=>b.onclick=()=>{S.diff=['easy','medium','hard'][b.dataset.d];upd()});
 $('#fgo').onclick=()=>{if(p.hunger>93){toast('Я совсем не голодна 😊');return}feedGame()};
 $$('[data-sp]').forEach(b=>b.onclick=()=>useSpecial(b.dataset.sp))}
function useSpecial(id){const p=P(),f=FOODS[id];if(p.hunger>93&&id!=='calcium'){toast('Я совсем не голодна 😊');return}S.inv[id]--;
 const own=f.for===p.sp;p.hunger=clamp(p.hunger+(id==='mix'?30:25)*(own?1.4:1));if(id==='calcium')p.hp=clamp(p.hp+12);if(id==='nectar'||id==='dust')p.mood=clamp(p.mood+(own?25:10));
 S.stats.feeds++;logToday().feeds++;track('feed');hist('Особый корм: '+f.n);addXP(3);closeModal();eatAnim([f.e])}
function genRound(sp,di){const nOpt=DIFF[di][3],nL=di===0?2:ri(2,3),L=shuffle(sp.love).slice(0,nL),nB=di===0?1:di===1?2:3;
 const badPool=shuffle([...new Set([...sp.bad,...Object.keys(FOODS).filter(k=>FOODS[k].c==='bad')])]);
 const pool=shuffle([...sp.ok,...Object.keys(FOODS).filter(k=>FOODS[k].c!=='special'&&FOODS[k].c!=='bad'&&!sp.love.includes(k)&&!sp.ok.includes(k)&&!sp.bad.includes(k))]);
 const o=[...L];for(let i=0;i<nB&&badPool.length;i++)o.push(badPool.shift());while(o.length<nOpt){const k=pool.shift();if(!o.includes(k))o.push(k)}return shuffle(o)}
async function feedGame(){const p=P(),sp=SP[p.sp],tr=TR[p.trait],di=({easy:0,medium:1,hard:2}[S.diff]),R=DIFF[di][2],mult=DIFF[di][4];
 let hg=0,cg=0,md=0,upset=false,used=[],perfect=0,stop=false;gameStop=()=>{stop=true};
 for(let r=0;r<R&&!stop;r++){const opts=genRound(sp,di),sel=new Set();let done=false,tm=null,tleft=12;
  const hint='';
  modal(`<h2>Раунд ${r+1} из ${R}</h2><p class="sub">Выбери то, что понравится ${p.name}. Осторожно: среди вариантов есть вредное! Потом нажми «Готово».</p>${hint}${di===2?'<div class="timer"><b id="tb"></b></div>':''}
  <div class="grid" id="opts">${opts.map(k=>`<button class="it" data-k="${k}"><span class="e">${FD(k)}</span>${FOODS[k].n}${inv(k)>0?`<span class="badge">📦 ${inv(k)}</span>`:''}</button>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn" id="ok">Готово</button></div>`);
  $$('#opts .it').forEach(b=>b.onclick=()=>{if(done)return;A.sfx('tap');b.classList.toggle('sel');sel.has(b.dataset.k)?sel.delete(b.dataset.k):sel.add(b.dataset.k)});
  if($('#hint'))$('#hint').onclick=()=>{$('#hintT').textContent='Любимое: '+sp.love.map(k=>FOODS[k].e).join(' ');S.q&&0};
  await new Promise(res=>{const fin=()=>{if(done)return;done=true;clearInterval(tm);res()};$('#ok').onclick=fin;
   if(di===2){const t0=Date.now();tm=setInterval(()=>{const l=1-(Date.now()-t0)/12000;const tb=$('#tb');if(tb)tb.style.width=Math.max(0,l*100)+'%';if(l<=0)fin()},100)}
   const prev=gameStop;gameStop=()=>{stop=true;fin()}});
  if(stop)return;
  let rh=0,rc=0,good=true;
  $$('#opts .it').forEach(b=>{const k=b.dataset.k,c=cls(sp,k),s=sel.has(k);b.classList.remove('sel');b.insertAdjacentHTML('beforeend','<span class="rx">'+({love:'❤️ любит',ok:'🙂 можно',bad:'☠️ вредно',meh:'🙁 не любит'}[c])+'</span>');(S.know=S.know||{});(S.know[p.sp]=S.know[p.sp]||{})[k]=c;
   if(s){if(c==='love'){let h=11*mult,cc=3*mult;if(tr.pick)h*=1.3;if(inv(k)>0){S.inv[k]--;h*=1.6;cc*=2;used.push(k);}rh+=h;rc+=cc;md+=3;b.classList.add('ok')}
    else if(c==='ok'){rh+=4;b.classList.add('meh');good=false}
    else if(c==='bad'){good=false;md-=14;if(di===2||(di===1&&Math.random()<.5)){upset=true}b.classList.add('no')}
    else{md-=tr.pick?10:5;good=false;b.classList.add('meh')}}
   else if(c==='love'){good=false;b.classList.add('miss')}
   if(s&&c==='bad')b.classList.add('no')});
  if(good&&sel.size){rh+=3;rc+=2;perfect++;A.sfx('win')}else A.sfx(upset?'bad':'tap');
  hg+=rh;cg+=rc;await wait(1500)}
 if(stop)return;gameStop=null;const p2=P();
 p2.hunger=clamp(p2.hunger+hg);p2.mood=clamp(p2.mood+md);const coins=Math.round(cg);gain(coins,false);addXP(Math.round(6*mult+perfect*2));
 if(hg>0){S.stats.feeds++;logToday().feeds++;track('feed');hist(`Покормлена (${DIFF[di][0].toLowerCase()}): +${Math.round(hg)} к сытости`)}
 if(upset)setSick(p2,'upset',2);
 closeModal();toast(upset?'Ой! Живот болит… нужен ветеринар 🤢':`Вкусно! Сытость +${Math.round(hg)}, монет +${coins} 🪙`,upset?'bad':'');
 if(hg>0)eatAnim(used.length?used.map(k=>FOODS[k].e):[pick(sp.love.map(k=>FOODS[k].e))])}
async function eatAnim(em){const p=P();climbReset();SS.busy=true;clearTimeout(wTimer);SS.hide=false;await moveTo(50);SS.eat=true;SS.sig='';render();
 for(let i=0;i<4;i++){floatText(pick(em),SS.x+(P().sp==='achatina'?10:14),58);A.sfx('munch');await wait(900)}
 SS.eat=false;SS.happy=Date.now()+3000;SS.sig='';SS.busy=false;render();say('Ням-ням! Спасибо! 💚');wander()}
