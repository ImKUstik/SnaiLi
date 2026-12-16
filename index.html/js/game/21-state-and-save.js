'use strict';
/* ---------- СОСТОЯНИЕ ---------- */
Object.assign(GAMES,NEWGAMES);const KEY=(window.SNL&&SNL.localKey)||'snail-tamagotchi-v1';let S=null,memSave=null;
function newPet(sp,name){const t=pick(SP[sp].tr);return{sp,name,born:Date.now(),hp:100,hunger:65,mood:75,energy:85,hum:75,clean:90,trait:t,sick:null,sleep:false,auto:false,nightKey:dkey(new Date(Date.now()-6*H)),acc:{hat:null,jew:null,shl:null},last:Date.now(),wakeDay:'',wakes:0}}
function newGame(sp,name){return{v:1,active:sp,pets:{[sp]:newPet(sp,name)},coins:30,xp:0,lvl:1,inv:{},decor:{},terrs:['forest'],terr:'forest',placed:[],accs:{},leaves:50,water:70,stats:{feeds:0,wins:0,plays:0,cleans:0,cures:0,pats:0,sprays:0},days:[],diary:[],hist:[],log:null,q:null,ach:{},sound:true,vol:.6,diff:'easy',gift:'',everPlaced:{},sessions:0}}
function save(){try{if(!S||window.__reset)return;S.pets[S.active].last=Date.now();const s=JSON.stringify(S);memSave=s;localStorage.setItem(KEY,s);if(window.SNL&&SNL.queuePush)SNL.queuePush(s)}catch(e){}}
function load(){let s=null;try{s=localStorage.getItem(KEY)}catch(e){}if(!s)s=memSave;if(!s)return null;try{const o=JSON.parse(s);if(o&&o.v===1&&o.pets){if(!(window.SNL&&SNL.isAdmin)){delete o.adm;delete o.inf}if(o.pets.rainbow){delete o.pets.rainbow;if(o.active==='rainbow')o.active=Object.keys(o.pets)[0]}if(o.pets[o.active])return o}}catch(e){}return null}
const P=()=>S.pets[S.active];
function hist(t){S.hist.unshift({t:Date.now(),x:t});if(S.hist.length>80)S.hist.length=80}
/* ---------- ВРЕМЯ, ПОГОДА ---------- */
function hashN(n){n=Math.imul(n^n>>>15,2246822507);n=Math.imul(n^n>>>13,3266489909);return((n^n>>>16)>>>0)/4294967296}
function weatherAt(d){const doy=Math.floor((d-new Date(d.getFullYear(),0,0))/D);const r=hashN(d.getFullYear()*997+doy*31+Math.floor(d.getHours()/3));return r<.3?'cloud':'sun'}
const todOf=h=>window.__tf?window.__tf:h>=6&&h<11?'morning':h>=11&&h<18?'day':h>=18&&h<22?'evening':'night';
const TODN={morning:'утро',day:'день',evening:'вечер',night:'ночь'};
const WN={rain:'дождик',cloud:'облачно',sun:'солнечно'};
const isNight=h=>h>=22||h<6;
function ageStr(p){const ms=Date.now()-p.born,d=Math.floor(ms/D),h=Math.floor(ms%D/H),m=Math.floor(ms%H/60000);return d>0?d+' д '+h+' ч':h>0?h+' ч '+m+' мин':m+' мин'}
function stage(p){const d=(Date.now()-p.born)/D;return d<2?{n:'малыш',s:.8}:d<8?{n:'подросток',s:.92}:{n:'взрослая',s:1.05}}
/* ---------- СИМУЛЯЦИЯ ---------- */
function cozy(){return clamp(35+S.placed.length*9+(S.terr!=='forest'?8:0)+(S.leaves>40?5:0),0,100)}
function tick(p,m,d,off){
 const sf=p.sp==='stunt'?.4:1,sp=SP[p.sp],tr=TR[p.trait],h=d.getHours()+d.getMinutes()/60,hr=m/60,f=off?.55:1,w=weatherAt(d),nk=dkey(new Date(d-6*H));
 if(!p.sleep&&isNight(h)&&p.nightKey!==nk){p.sleep=true;p.auto=true;p.nightKey=nk}
 if(p.sleep){if(p.auto){if(h>=6&&h<22&&(p.energy>=88||h>=9)){p.sleep=false;p.auto=false}}else if(p.energy>=100){p.sleep=false}}
 if(p.sleep){p.energy+=16*hr*tr.eSleep;p.hunger-=2.2*hr*sp.rate*f;p.hum-=2*hr*f*sf}
 else{p.energy-=3*hr*tr.eDecay*f*(sf<1?.6:1);p.hunger-=6*hr*sp.rate*f*(sf<1?.6:1);p.hum-=(sp.hum>60?5:3.5)*hr*f*sf}
 if(w==='rain')p.hum+=11*hr;
 p.clean-=(2.2+(p.hum>90?3:0))*hr*f*sf;S.leaves-=5*hr*f;S.water-=4*hr*f;
 const fl=off?[8,18,18,0]:[0,0,0,0];
 p.energy=clamp(p.energy);p.hunger=clamp(p.hunger,fl[0]);p.hum=clamp(p.hum,fl[1]);p.clean=clamp(p.clean,fl[2]);S.leaves=clamp(S.leaves);S.water=clamp(S.water);
 const need=sp.hum;let tgt=p.hunger*.28+p.energy*.14+p.clean*.14+clamp(p.hum/need*100)*.16+p.hp*.14+cozy()*.14;
 if(p.sp==='stunt')tgt+=12;if(p.sick)tgt-=18;if(p.sleep)tgt=Math.max(tgt,55);if(w==='rain'&&p.sp!=='crystal')tgt+=4;
 const k=1-Math.exp(-m/tr.tau);p.mood=clamp(p.mood+(tgt-p.mood)*k);
 const bad=p.hunger<15||p.hum<20||p.clean<18;
 if(bad)p.hp=Math.max(off?40:10,p.hp-3*hr*f*sf);else if(p.hp<100)p.hp=Math.min(100,p.hp+(p.sick?1.2:5)*hr);
 if(!off&&!p.sick){const c=m*.03;if(p.clean<12&&Math.random()<c)setSick(p,'mold');else if(p.hum<12&&Math.random()<c)setSick(p,'dry');else if(p.energy<4&&!p.sleep&&Math.random()<c)setSick(p,'tired')}
 if(p.sick){p.sick.t-=m;if(p.sick.t<=0){p.sick=null;hist('Улитка поправилась сама');if(p===P())toast('Улитка поправилась сама! 💚')}}
}
function setSick(p,id,sev){sev=sev||ri(1,3);p.sick={id,sev,t:360*sev,seen:false,since:Date.now()};p.mood=Math.max(10,p.mood-12);p.hp=Math.max(25,p.hp-10*sev);hist('Заболела: '+ILL[id].n);if(p===P()){toast('Кажется, моей улитке нужна помощь! 🩺','bad');A.sfx('bad')}}
function advance(p,ms,off){if(ms<=0)return;if(ms>36*H){p.last+=ms-36*H;ms=36*H}const step=5*60000;let t=p.last;const end=t+ms;let n=0;
 while(t<end&&n<500){const dt=Math.min(step,end-t);t+=dt;tick(p,dt/60000,new Date(t),off);n++}p.last=end}
/* ---------- ОПЫТ, МОНЕТЫ, ЗАДАНИЯ ---------- */
const need=l=>50+l*35;
function addXP(n){n=n*xpMul();S.xp+=n;while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;S.coins+=20*S.lvl>200?200:20*S.lvl;toast('🎉 Новый уровень: '+S.lvl+'! Бонус монет','gold');A.sfx('win');checkAch()}}
function gain(n,x){if(!window.__nomul){n=n*coinMul();if(n>0)n=n*luckMul()}n=Math.round(n);if(n<=0)return;S.coins+=n;try{if(S.q)track('earn',n)}catch(e){}A.sfx('coin');if(x!==false)floatText('+'+n+' 🪙',50,30)}
function spend(n){if(S.coins<n){toast('Не хватает монет 🪙','bad');A.sfx('bad');return false}S.coins-=n;A.sfx('tap');return true}
function logToday(){const k=dkey();if(!S.log||S.log.day!==k)S.log={day:k,feeds:0,plays:0,wins:0,cleans:0,sleeps:0,sick:0,pats:0,cures:0,buys:0,spr:0,w:weatherAt(new Date())};return S.log}
function dayRoll(){const k=dkey(),p=P();
 if(S.log&&S.log.day!==k){S.diary.unshift({day:S.log.day,text:genDiary(p,S.log)});
  let d=new Date(S.log.day+'T12:00:00'),n=0;while(n<6){d=new Date(+d+D);if(dkey(d)>=k)break;S.diary.unshift({day:dkey(d),text:genDiary(p,{day:dkey(d),feeds:0,plays:0,wins:0,cleans:0,sleeps:0,sick:0,pats:0,cures:0,buys:0,spr:0,w:'cloud'})});n++}
  if(S.diary.length>40)S.diary.length=40;S.log=null}
 logToday();
 if(!S.q||S.q.day!==k){S.q={day:k,list:[...QPOOL,...QPICK(k)].map(q=>({id:q[0],t:q[1],need:q[2],have:0,rw:q[3],claimed:false})),bonus:false}}
 if(p.wakeDay!==k){p.wakeDay=k;p.wakes=0}}
function track(kind,n){n=n||1;dayRoll();S.q.list.forEach(q=>{if(q.id===kind&&q.have<q.need)q.have=Math.min(q.need,q.have+n)});
 const k=dkey();if(!S.days.includes(k)){S.days.push(k);if(S.days.length>400)S.days.shift()}checkAch();updQuestDot()}
function genDiary(p,L){const sp=SP[p.sp],tr=TR[p.trait],a=[];
 a.push(L.w==='rain'?'Сегодня шёл дождик, и я слушала капельки.':L.w==='sun'?'Сегодня было солнечно, листики блестели.':'Сегодня небо было в облаках, но мне было тепло.');
 if(L.feeds)a.push('Меня кормили '+L.feeds+' раз(а). Больше всего я люблю '+FOODS[pick(sp.love)].n.toLowerCase()+'!');else a.push('Сегодня я осталась без нормального обеда, и животик бурчал.');
 if(L.plays)a.push('Мы играли '+L.plays+' раз(а)'+(L.wins?', и мы выиграли '+L.wins:'')+'. Это было весело!');
 if(L.cleans)a.push('В террариуме стало чисто, теперь он пахнет мятой.');
 if(L.spr)a.push('Мои растения сбрызнули водичкой.');
 if(L.pats)a.push('Меня погладили. Я чуть не замурлыкала.');
 if(L.sick)a.push('Я немного болела, но обо мне позаботились'+(L.cures?' и вылечили':'')+'.');
 if(L.sleeps)a.push('Я славно поспала в своём уголке.');
 if(!L.feeds&&!L.plays&&!L.cleans&&!L.pats)a.push('День прошёл тихо. Я немного скучала и ждала тебя.');
 a.push({sleepy:'Хочу ещё немножко поспать…',curious:'Завтра хочу исследовать каждый уголок!',playful:'Завтра хочу играть, играть и играть!',calm:'Тихий день. Мне нравится.',picky:'Завтра надеюсь на что-нибудь повкуснее.'}[p.trait]);
 return a.join(' ')}
