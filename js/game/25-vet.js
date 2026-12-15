'use strict';
/* ---------- ВЕТЕРИНАР ---------- */
function vetPanel(){const p=P(),k=p.sick;let body='';
 const price=t=>{const base={chamomile:30,bath:25,antifung:40,rest:20,calcium:25}[t];return Math.round(base*(.8+.3*(k?k.sev:1)))};
 if(!k){const tips=[];if(p.hunger<35)tips.push('Покорми улитку');if(p.hum<35)tips.push('Опрысни террариум');if(p.clean<35)tips.push('Пора убраться');if(p.energy<30)tips.push('Пусть отдохнёт');
  body=`<div class="li"><div><b>🌟 Улитка здорова!</b><div class="sub" style="margin:0">${tips.length?'Совет врача: '+tips.join(', ')+'.':'Всё в порядке. Так держать!'}</div></div></div>
  <div class="hd">Состояние</div>${STATS.map(s=>`<div class="stat" style="margin-bottom:6px"><div class="t"><span>${s[1]} ${s[2]}</span><span>${Math.round(p[s[0]])}%</span></div><div class="bar" style="--c:${s[3]}"><b style="width:${p[s[0]]}%"></b></div></div>`).join('')}
  <p class="sub">Если улитка заболеет, здесь появится лечение. Болезнь никогда не бывает окончательной: здоровье всегда можно восстановить.</p>`}
 else{const I=ILL[k.id];
  body=`<div class="li"><div><b style="font-size:18px">${I.e} ${I.n}</b><div class="sub" style="margin:2px 0 0">Тяжесть: ${'🔴'.repeat(k.sev)}${'⚪'.repeat(3-k.sev)} · Здоровье ${Math.round(p.hp)}%</div></div>
  ${k.seen?'':'<button class="btn rose sm" id="exam">🔍 Провести осмотр</button>'}</div>
  ${k.seen?`<div class="li done"><div><b>Результат осмотра</b><div class="sub" style="margin:2px 0 0">${I.why} Врач советует: <b>${TREAT[I.cure].e} ${TREAT[I.cure].n}</b>.</div></div></div>`:'<p class="sub">Осмотр бесплатный. Он покажет, что случилось и какое лечение подойдёт.</p>'}
  <div class="hd">Выбери лечение</div><div class="grid">${Object.keys(TREAT).map(t=>`<button class="it" data-t="${t}"><span class="e">${TREAT[t].e}</span>${TREAT[t].n}<span class="p">${TREAT[t].d}</span><span class="pill">🪙 ${price(t)}</span></button>`).join('')}</div>
  <div class="hd">Нет монет?</div><div class="row"><button class="btn ghost sm" id="home">💚 Домашний уход (бесплатно)</button><span class="sub" style="margin:0">+8 здоровья, раз в 2 минуты. Монеты можно заработать в играх и заданиях. Улитка и сама поправится со временем.</span></div>`}
 modal(`<h2>🩺 Ветеринар</h2>${body}`);
 if($('#exam'))$('#exam').onclick=()=>{k.seen=true;A.sfx('sparkle');hist('Осмотр у ветеринара');vetPanel()};
 $$('[data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t,right=t===ILL[k.id].cure,c=right?price(t):Math.round(price(t)/2);if(!spend(c))return;
  if(right){p.sick=null;p.hp=clamp(Math.max(p.hp+25,55));p.mood=clamp(p.mood+12);S.stats.cures++;logToday().cures++;addXP(10);track('cure');hist('Вылечена: '+TREAT[t].n);toast('Улитка вылечена! Здоровье будет расти понемногу 💚');A.sfx('win');SS.happy=Date.now()+3500;closeModal()}
  else{p.hp=clamp(p.hp+5);toast('Это лечение не подошло. Проведи осмотр 🔍','bad');vetPanel()}render()});
 if($('#home'))$('#home').onclick=()=>{const n=Date.now();if(S.homeCare&&n-S.homeCare<120000){toast('Подожди пару минут, улитке нужен покой');return}S.homeCare=n;p.hp=clamp(p.hp+8);p.mood=clamp(p.mood+5);k.t-=30;A.sfx('sparkle');floatText('💚',SS.x,45);toast('Улитке немного лучше 💚');vetPanel();render()}}
/* ---------- СОН ---------- */
function toggleSleep(){const p=P();A.init();if(p.sleep){p.sleep=false;p.auto=false;if(p.energy<70){p.wakes++;p.mood=clamp(p.mood-(6+3*p.wakes));toast(p.wakes>2?'Меня будят слишком часто… настроение падает 😠':'Ой! Я хотела ещё поспать… 😴','bad')}else toast('Доброе утро! ☀️');hist('Разбудили');SS.happy=0}
 else{if(p.energy>92){toast('Я совсем не устала 😊');return}if(p.sick&&false)return;p.sleep=true;p.auto=false;SS.hide=false;logToday().sleeps++;track('sleep');hist('Уложена спать');toast('Спокойной ночи 🌙 Энергия восстанавливается')}
 save();render()}
/* ---------- УХОД ---------- */
function carePanel(){const p=P(),n=Date.now();
 const rows=[['clean','🧽','Убрать террариум',`Чистота ${Math.round(p.clean)}%`],['spray','💧','Опрыскать растения',SPRAY.sub(p)],['leaf','🍃','Положить свежие листья',`Свежесть ${Math.round(S.leaves)}%`],['plant','🪴','Посадить растения','Растения и цветы'],['decor','🪨','Добавить декорации','Камушки, мох, цветы'],['house','🏡','Обустроить домик','Домики и террариумы'],['pat','💚','Погладить улитку',TR[p.trait].n+(p.trait==='calm'?': любит ласку':p.trait==='picky'?': может отказаться':'')],['wear','🎀','Гардероб','Шляпки и украшения']];
 modal(`<h2>🧼 Уход</h2><p class="sub">Чистота и влажность влияют на здоровье и настроение. Награда выдаётся, когда уход действительно нужен.</p><div class="list">${rows.map(r=>`<button class="li" data-c="${r[0]}"><div style="text-align:left"><b style="font-size:17px">${r[1]} ${r[2]}</b><div class="sub" style="margin:0">${r[3]}</div></div><span class="pill">выбрать</span></button>`).join('')}</div>`);
 $$('[data-c]').forEach(b=>b.onclick=()=>careDo(b.dataset.c))}
function careDo(a){const p=P();
 if(a==='clean'){closeModal();if(DIRT.n(p)===0){toast('Здесь и так чисто ✨');return}toast('Три грязные пятна мышкой или пальцем 🧽');return}if(false){if(p.clean>90){return}const r=Math.round((100-p.clean)/6)+2;const was=p.clean;p.clean=100;S.stats.cleans++;logToday().cleans++;gain(r,false);addXP(5);track('clean');hist('Уборка террариума');A.sfx('sparkle');closeModal();toast('Террариум сияет! +'+r+' 🪙');for(let i=0;i<6;i++)floatText('✨',rnd(15,85),rnd(40,80));if(was<30&&p.sick&&p.sick.id==='mold'){}}
 else if(a==='spray'){climbReset();SPRAY.start();return}else if(false){const need=p.hum<85||S.water<70;p.hum=clamp(p.hum+35);S.water=100;A.sfx('spray');logToday().spr++;S.stats.sprays++;closeModal();for(let i=0;i<8;i++)floatText('💧',rnd(15,85),rnd(20,60));if(need){gain(4,false);addXP(3);track('spray');toast('Растения освежились! +4 🪙')}else toast('Всё и так влажное 💦')}
 else if(a==='leaf'){const need=S.leaves<50;S.leaves=100;p.hunger=clamp(p.hunger+4);p.mood=clamp(p.mood+2);A.sfx('pop');closeModal();if(need){gain(3,false);addXP(2);toast('Свежие листочки! +3 🪙')}else toast('Листьев и так хватает 🍃')}
 else if(a==='pat'){pat()}
 else manager(a==='plant'?'plants':a==='decor'?'decor':a==='house'?'terr':'wear')}
function pat(){const p=P(),n=Date.now();if(p.sleep){toast('Улитка спит 😴');return}if(S.patT&&n-S.patT<20000){toast('Дай улитке немного отдохнуть от ласки');return}S.patT=n;
 const tr=p.trait;let ok=true;if(tr==='picky'&&Math.random()<.45)ok=false;if(tr==='sleepy'&&p.energy<30)ok=false;
 closeModal();if(!ok){SS.hide=true;render();say('Не сейчас! 🙈');setTimeout(()=>{SS.hide=false;render()},3000);p.mood=clamp(p.mood-2);return}
 const g=6*(TR[tr].pat||1);p.mood=clamp(p.mood+g);SS.happy=n+3500;A.sfx('pop');for(let i=0;i<4;i++)setTimeout(()=>floatText('💚',SS.x+rnd(-8,8),48),i*200);
 S.stats.pats++;logToday().pats++;if(p.mood<95){gain(2,false);addXP(1)}track('pat');checkAch();say('Мур-мур! Приятно 💚')}
/* ---------- МЕНЕДЖЕР УКРАШЕНИЙ ---------- */
function manager(tab){tab=tab||'plants';
 const owned=Object.keys(S.decor).filter(k=>S.decor[k]);
 const tabs=[['terr','🏡 Террариум'],['plants','🪴 Растения'],['decor','🪨 Декор'],['wear','🎀 Наряды']];
 let body='';
 if(tab==='terr')body=`<p class="sub">Выбери террариум. Домики ставятся на вкладке «Декор».</p><div class="grid">${S.terrs.map(t=>`<button class="it ${S.terr===t?'sel':''}" data-tt="${t}"><span class="e">${TERR[t][1]}</span>${TERR[t][0]}</button>`).join('')}</div>`;
 else if(tab==='wear'){const p=P(),owa=Object.keys(S.accs);body=`<p class="sub">Нажми на предмет, чтобы надеть или снять.</p>`+(owa.length?['hat','jew','shl'].map(sl=>{const l=owa.filter(k=>ACC[k][3]===sl);return l.length?`<div class="hd">${ACC[l[0]][4]}</div><div class="grid">${l.map(k=>`<button class="it ${p.acc[sl]===k?'sel':''}" data-aa="${k}"><span class="e">${ACC[k][1]}</span>${ACC[k][0]}</button>`).join('')}</div>`:''}).join(''):'<p class="sub">Пока ничего нет. Загляни в магазин, раздел «Аксессуары».</p>')}
 else{const list=owned.filter(k=>tab==='plants'?DECOR[k][5]:!DECOR[k][5]);body=`<p class="sub">Размещено ${S.placed.length} из 8. Нажми, чтобы поставить или убрать.${tab==='plants'?' Растения вянут без опрыскивания.':''}</p>`+(list.length?`<div class="grid">${list.map(k=>`<button class="it ${S.placed.includes(k)?'sel':''}" data-dd="${k}"><span class="e">${DECOR[k][1]}</span>${DECOR[k][0]}</button>`).join('')}</div>`:'<p class="sub">Здесь пусто. Купи предметы в магазине или выиграй редкие в играх.</p>')}
 modal(`<h2>🏡 Мой террариум</h2><div class="tabs">${tabs.map(t=>`<button class="tab ${t[0]===tab?'on':''}" data-mt="${t[0]}">${t[1]}</button>`).join('')}</div>${body}`);
 $$('[data-mt]').forEach(b=>b.onclick=()=>manager(b.dataset.mt));
 $$('[data-tt]').forEach(b=>b.onclick=()=>{S.terr=b.dataset.tt;A.sfx('sparkle');SS.skey='';render();manager('terr')});
 $$('[data-aa]').forEach(b=>b.onclick=()=>{const k=b.dataset.aa,sl=ACC[k][3],p=P();p.acc[sl]=p.acc[sl]===k?null:k;A.sfx('pop');SS.sig='';render();manager('wear')});
 $$('[data-dd]').forEach(b=>b.onclick=()=>{const k=b.dataset.dd,i=S.placed.indexOf(k);if(i>=0)S.placed.splice(i,1);else{if(S.placed.length>=8){toast('Места больше нет: сначала убери что-нибудь','bad');return}S.placed.push(k);if(!S.everPlaced[k]){S.everPlaced[k]=1;gain(2,false);addXP(2)}A.sfx('pop')}checkAch();render();manager(tab)})}
/* ---------- МАГАЗИН ---------- */
function shopPanel(tab){tab=tab||'food';try{track('shop')}catch(e){}const T=[['food','🥕 Еда'],['decor','🪴 Декор'],['terr','🏡 Террариумы'],['acc','🎀 Аксессуары']];let b='';
 if(tab==='food'){const G=[['veg','Овощи'],['fruit','Фрукты'],['leaf','Листья'],['special','Специальные безопасные корма']];b=G.map(g=>`<div class="hd">${g[1]}</div><div class="grid">${Object.keys(FOODS).filter(k=>FOODS[k].c===g[0]).map(k=>`<button class="it" data-bf="${k}"><span class="e">${FD(k)}</span>${FOODS[k].n}<span class="p">${FOODS[k].for?'для '+SP[FOODS[k].for].n.split(' ')[0].toLowerCase()+' · ':''}в запасе: ${inv(k)}</span><span class="pill">🪙 ${FOODS[k].p}</span></button>`).join('')}</div>`).join('')+'<p class="sub">Купленная еда сохраняется в запасах. Если выбрать её в кормлении, награда будет больше.</p>'}
 if(tab==='decor'){const subs=[...new Set(Object.keys(DECOR).filter(k=>DECOR[k][2]>0).map(k=>DECOR[k][3]))];b=subs.map(s=>`<div class="hd">${s}</div><div class="grid">${Object.keys(DECOR).filter(k=>DECOR[k][3]===s&&DECOR[k][2]>0).map(k=>`<button class="it ${S.decor[k]?'sel':''}" data-bd="${k}"><span class="e">${DECOR[k][1]}</span>${DECOR[k][0]}<span class="pill">${S.decor[k]?'куплено ✓':'🪙 '+DECOR[k][2]}</span></button>`).join('')}</div>`).join('')}
 if(tab==='terr')b=`<div class="grid">${Object.keys(TERR).map(k=>`<button class="it ${S.terr===k?'sel':''}" data-bt="${k}"><span class="e">${TERR[k][1]}</span>${TERR[k][0]}<span class="pill">${S.terrs.includes(k)?(S.terr===k?'сейчас':'выбрать'):TERR[k][2]<0?'🎁 Награда':'🪙 '+TERR[k][2]}</span></button>`).join('')}</div>`;
 if(tab==='acc'){const p=P(),subs=['Шляпки','Украшения','Декор раковины'];b=subs.map(s=>`<div class="hd">${s}</div><div class="grid">${Object.keys(ACC).filter(k=>ACC[k][4]===s&&(!ACC[k][5]||S.accs[k])).map(k=>`<button class="it ${p.acc[ACC[k][3]]===k?'sel':''}" data-ba="${k}"><span class="e">${ACC[k][1]}</span>${ACC[k][0]}<span class="pill">${S.accs[k]?(p.acc[ACC[k][3]]===k?'надето':'надеть'):'🪙 '+ACC[k][2]}</span></button>`).join('')}</div>`).join('')}
 modal(`<h2>🛒 Магазин</h2><div class="row"><span class="chip">🪙 ${S.coins}</span></div><div class="tabs">${T.map(t=>`<button class="tab ${t[0]===tab?'on':''}" data-st="${t[0]}">${t[1]}</button>`).join('')}</div>${b}`);
 const keep=$('#modal .sheet'),sc=keep.scrollTop;
 $$('[data-st]').forEach(x=>x.onclick=()=>shopPanel(x.dataset.st));
 const re=()=>{shopPanel(tab);$('#modal .sheet').scrollTop=sc;render()};
 $$('[data-bf]').forEach(x=>x.onclick=()=>{const k=x.dataset.bf;if(!spend(FOODS[k].p))return;S.inv[k]=inv(k)+1;logToday().buys++;hist('Куплено: '+FOODS[k].n);re()});
 $$('[data-bd]').forEach(x=>x.onclick=()=>{const k=x.dataset.bd;if(S.decor[k]){toast('Уже куплено. Расставить можно в «Уходе» 🪴');return}if(!spend(DECOR[k][2]))return;S.decor[k]=1;if(S.placed.length<8){S.placed.push(k);S.everPlaced[k]=1}toast(DECOR[k][0]+' теперь в террариуме!');addXP(3);checkAch();re()});
 $$('[data-bt]').forEach(x=>x.onclick=()=>{const k=x.dataset.bt;if(S.terrs.includes(k)){S.terr=k;SS.skey='';re();return}if(TERR[k][2]<0){toast('Эта карта выдаётся за ежедневные награды 🎁');return}if(!spend(TERR[k][2]))return;S.terrs.push(k);S.terr=k;SS.skey='';addXP(8);toast('Новый террариум: '+TERR[k][0]+' ✨','gold');re()});
 $$('[data-ba]').forEach(x=>x.onclick=()=>{const k=x.dataset.ba,p=P(),sl=ACC[k][3];if(!S.accs[k]){if(!spend(ACC[k][2]))return;S.accs[k]=1;addXP(3)}p.acc[sl]=p.acc[sl]===k?null:k;SS.sig='';re()})}
