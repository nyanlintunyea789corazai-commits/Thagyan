/* ui.js — game state, HUD, language switching, toasts, speech bubbles and the dialog (modal) framework. */
"use strict";

/* ---------- game state ---------- */
let phase=-1,clock=330,money=0,pocket=0,merit=0,donorsDone=0,polite=0,donated=0,quizOK=0;
let MENU=null,STOVEDISH=[],bought=false,shopMistakes=0,extras=0;const bag=new Set(),cooked={},dishStars={},owned=new Set(),shopVisited=new Set();
let woodIn=0,waterIn=0,taste=0,cookScores=[],offerOnTime=null,quizFirst=0;
let hands=[],dirtyHeld=0,cleanBowls=8,served=0,missed=0,eldersServed=0,spawned=0,spawnT=0,happiness=0,greetings=0,gongMiss=0,ended=false,started=false;
const guests=[],bubbles=[],floats=[],parts=[];
const FUN={chinlone:false,drum:false,thanaka:false,chicken:false,flowers:false,fish:false,splash:false,hose:false};
let MAXW=8,splashRange=48,water=8,splashed=0,hoseT=0,onStage=null,sprayAcc=0,monkCD=0,backCD=0,penCD=0,energyT=0,ruleBreaks=0;
const puddles=[];function puddle(x,y,r){if(puddles.length>220)puddles.shift();puddles.push({x,y,r,life:3+rnd()*4})}
let chickQuest=0,caught=0,fishN=0,fishCD=0,clBest=0,clRewarded=0,drumBest=0,drumMusic=false;
const needOf=id=>{if(!MENU)return 0;for(const d of MENU)if(DISH[d].items.includes(id))return 1;if(DISH.mohinga.extras.includes(id))return 2;return 0};
const dishCost=id=>DISH[id].items.reduce((a,i)=>a+ITEM[i].price,0);
const nm=k=>NEEDN[k]?L(NEEDN[k][0],NEEDN[k][1]):LL([ITEM[k].my,ITEM[k].en]);
const itemName=id=>L(ITEM[id].my,ITEM[id].en);
const shopName=s=>L(s.my,s.en);
function shopsSelling(id){return SHOPS.filter(s=>s.goods.includes(id))}

/* ---------- toast, bubbles, merit ---------- */
let toastT=0;function toast(s,t=3){const el=$('toast');el.textContent=s;el.style.opacity=1;toastT=t}
function say(ent,text,dur=2.6){for(let i=bubbles.length-1;i>=0;i--)if(bubbles[i].ent===ent)bubbles.splice(i,1);bubbles.push({ent,text,life:dur})}
function sparkle(x,y,n=10,c='#f2cf5b'){for(let i=0;i<n;i++){const a=rnd()*6.28,sp=20+rnd()*40;parts.push({x,y,z:14,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.5,vz:30+rnd()*40,c})}}
function addMerit(n,x=player.x,y=player.y-30){if(!n)return;merit+=n;floats.push({x,y,s:L('ကုသိုလ် +','Merit +')+N(n,0),life:1.4,c:'#f2cf5b'});sparkle(x,y+20,8)}
function loseMerit(n,x=player.x,y=player.y-30){merit=Math.max(0,merit-n);floats.push({x,y,s:L('ကုသိုလ် −','Merit −')+N(n,0),life:1.4,c:'#ff8a8a'})}
function funDone(id){if(FUN[id])return;FUN[id]=true;const f=FUNL.find(x=>x[0]===id);toast(L('ပျော်စရာ ပြီးပြီ: ','Fun extra done: ')+L(f[1],f[2]),3);blip(988,.1);blip(1318,.2,'triangle',.12,.1);hud()}

/* ---------- HUD ---------- */
function clockStr(){const m=Math.floor(clock)%1440,h=Math.floor(m/60),mi=m%60;
  const pre=h<12?L('နံနက်','am'):h<16?L('နေ့လည်','pm'):L('ညနေ','pm');const h12=((h+11)%12)+1;
  const s=h12+':'+String(mi).padStart(2,'0');return LANG==='my'?pre+' '+s.replace(/\d/g,d=>MMD[d]):s+' '+pre}
function fmtT(m){const h=Math.floor(m/60)%24,mi=Math.floor(m)%60,h12=((h+11)%12)+1,t=h12+':'+String(mi).padStart(2,'0');return LANG==='my'?(h<12?'နံနက် ':h<16?'နေ့လည် ':'ညနေ ')+t.replace(/\d/g,d=>MMD[d]):t+(h<12?' am':' pm')}
function handsStr(){const a=[];if(potsHeld>0)a.push(L('ပန်းအိုး ×','Flower pots ×')+N(potsHeld,0));if(dirtyHeld)a.push(L('ညစ်ပတ်ပန်းကန် ×','Dirty bowls ×')+N(dirtyHeld,0));if(hands.length)a.push(hands.map(nm).join(L('၊ ',', ')));
  for(const q of qitemsList())a.push(q);return a.length?a.join(L('၊ ',', ')):L('ဘာမှ မရှိ','nothing')}
let hudT=0;
function shopListHTML(){if(!MENU)return '';let h='';const has=i=>bag.has(i);
  for(const d of MENU){const D=DISH[d];h+=`<div class="sdish"><b>${esc(L(D.my,D.en))}${cooked[d]?' '+'★'.repeat(dishStars[d]||1):''}</b><ul>${D.items.map(i=>`<li class="${has(i)?'got':''}">${has(i)?'✓':'○'} ${esc(itemName(i))} <small>· ${esc(shopsSelling(i).map(shopName).join(', '))}</small></li>`).join('')}</ul></div>`}
  h+=`<div class="sdish opt"><b>${L('အပို (ရွေးချင်ရင်)','Optional extras')}</b><ul>${DISH.mohinga.extras.map(i=>`<li class="${has(i)?'got':''}">${has(i)?'✓':'+'} ${esc(itemName(i))} <small>· ${esc(shopsSelling(i).map(shopName).join(', '))}</small></li>`).join('')}</ul></div>`;return h}
function hud(){
  $('hTime').textContent=clockStr();$('hMoney').textContent=N(money)+L(' ကျပ်',' K');$('hPocket').textContent=N(pocket)+L(' ကျပ်',' K');$('hMerit').textContent=N(merit,0);
  {const hs=handsStr();$('hHands').textContent=hs;$('hHandsP').hidden=hs===L('ဘာမှ မရှိ','nothing')}
  $('hServeP').hidden=phase<5;$('hServe').textContent=N(served,0)+'/'+N(GUESTS,0);$('hBowls').textContent=N(cleanBowls,0);
  $('pips').innerHTML=Array.from({length:MAXW},(_,i)=>`<i class="${hoseT>0||i<water?'on':''}"></i>`).join('');$('hSplash').textContent=N(splashed,0);$('hHose').hidden=!(hoseT>0);if(hoseT>0)$('hHose').textContent=L('ရေပိုက် ','Hose ')+N(Math.ceil(hoseT),0);
  $('evl').innerHTML=EVENTS.map(e=>`<li class="${e.state===2?'done':e.state===1?'now':''}"><span>${e.state===2?(e.ok?'✓':'–'):e.state===1?'●':'○'}</span><span><b>${fmtT(e.t)}</b> ${esc(L(e.my,e.en))}</span></li>`).join('');
  $('ql').innerHTML=QUESTS.map(q=>`<li class="${q.state===2?'done':q.state===1?'now':''}"><span>${q.state===2?'✓':q.state===1?'●':'!'}</span><span><b>${esc(LL(q.title))}</b><small>${esc(q.state===0?LL(q.where):q.state===1?q.hint(q):L('ပြီးပါပြီ','Done'))}</small></span></li>`).join('');
  actLabel();
  $('menuP').innerHTML=MENU?`<b class="sh">${L('ယနေ့ ဟင်းလျာ နဲ့ ဈေးဝယ်စာရင်း','Today’s menu and shopping list')}</b>`+shopListHTML():`<b class="sh">${L('ဟင်းလျာ မရွေးရသေးပါ','No menu yet')}</b><p style="margin:4px 0">${L('ဈေးဆိုင် တစ်ဆိုင်ဆိုင်မှာ မုန့်ဟင်းခါး အပြင် ၂ မျိုး ရွေးရမယ်:','At any market stall, pick 2 dishes besides mohinga:')}</p><ul>${DISHES.slice(1).map(d=>`<li>${esc(L(d.my,d.en))} · ${N(dishCost(d.id))} ${L('ကျပ်','K')}</li>`).join('')}</ul>`;
  {const on=started&&phase>=0&&phase<8&&!ended;$('obj').hidden=!on;if(on){const st=STEPS[phase];$('obN').textContent=N(phase+1,0);$('obT').textContent=L(st.my,st.en)+stepProg(phase);
    const ob=objective();const a=$('obA');a.hidden=!ob;if(ob)a.style.transform=`rotate(${Math.atan2(ob.y-player.y,ob.x-player.x)}rad)`}}
  $('fun').innerHTML=FUNL.map(([id,m,e])=>`<li class="${FUN[id]?'done':''}"><span>${FUN[id]?'✓':'☆'}</span><span>${esc(L(m,e))}${id==='chicken'&&chickQuest===1?' ('+N(caught,0)+'/'+N(5,0)+')':''}${id==='fish'&&!FUN.fish&&fishN?' ('+N(fishN,0)+'/'+N(3,0)+')':''}</span></li>`).join('');
  $('steps').innerHTML=STEPS.map((s,i)=>`<li class="${i<phase?'done':i===phase?'now':''}"><span class="n">${N(i+1,0)}</span><span>${esc(L(s.my,s.en))}${i===phase?stepProg(i):''}</span></li>`).join('');
}
function stepProg(i){const need=MENU?[...new Set(MENU.flatMap(d=>DISH[d].items))]:[];
  return [()=>N(donorsDone,0)+'/'+N(6,0),()=>MENU?N(need.filter(x=>bag.has(x)).length,0)+'/'+N(need.length,0):'',()=>N(woodIn,0)+'+'+N(waterIn,0)+'/'+N(6,0),()=>N(Object.keys(cooked).length,0)+'/'+N(3,0),null,()=>N(served+missed,0)+'/'+N(GUESTS,0),null,null].map(f=>f&&f()?' ('+f()+')':'')[i]||''}
function applyLang(){document.body.classList.toggle('my',LANG==='my');document.documentElement.lang=LANG;
  for(const el of document.querySelectorAll('[data-my]'))el.textContent=el.dataset[LANG];
  $('bLang').textContent=LANG==='my'?'EN':'မြန်မာ';$('lang2').textContent=LANG==='my'?'English':'မြန်မာ';
  $('hint').textContent=matchMedia('(pointer:fine)').matches?L('မြှားခလုတ် (သို့) WASD နဲ့ လျှောက်ပါ။ Space နှိပ်ပါ။','Arrow keys or WASD to walk. Space to act.'):L('ဖိဆွဲပြီး လျှောက်ပါ။ အဝိုင်းခလုတ် နှိပ်ပါ။','Drag to walk. Tap the round button.');
  let best=0;try{best=+localStorage.getItem('sat_best')||0}catch(e){}
  $('best').textContent=best?L('အမြင့်ဆုံး ကုသိုလ်: ','Best merit: ')+N(best,0):'';
  if(!$('choose').hidden)buildChoose();near=null;actLabel();hud()}
function setLang(l){LANG=l;try{localStorage.setItem('sat_lang',l)}catch(e){}applyLang()}

/* ---------- dialogs ---------- */
let modal=null;const mEl=$('modal');
function openModal(o){modal=o;mEl.hidden=false;mEl.querySelector('.dlg').classList.toggle('wide',!!o.wide);joy=null;$('mTitle').textContent=o.title;$('mBody').innerHTML='';$('mBtns').innerHTML=''}
function closeModal(){if(!modal)return;const cb=modal.onClose;modal=null;mEl.hidden=true;near=null;actLabel();hud();cb&&cb()}
const body=h=>{$('mBody').innerHTML=h};
function btns(list,closable=true){const el=$('mBtns');el.innerHTML='';
  for(const b of list){const e=document.createElement('button');e.className='big'+(b.sec?' sec':'')+(b.gold?' gold':'');e.textContent=b.txt;if(b.id)e.id=b.id;
    if(b.hold){e.addEventListener('pointerdown',ev=>{ev.preventDefault();b.hold(true)});for(const t of ['pointerup','pointerleave','pointercancel'])e.addEventListener(t,()=>b.hold(false))}
    else if(b.tap){e.addEventListener('pointerdown',ev=>{ev.preventDefault();b.tap()});e.addEventListener('click',ev=>{if(ev.detail===0)b.tap()})}
    else e.addEventListener('click',b.fn);el.appendChild(e)}
  if(closable){const c=document.createElement('button');c.className='big sec';c.textContent=L('ထွက်မယ်','Leave');c.addEventListener('click',closeModal);el.appendChild(c)}
  const first=el.querySelector('button');if(first&&matchMedia('(pointer:fine)').matches)first.focus({preventScroll:true})}
const fb=s=>{const e=$('fb');if(e)e.textContent=s};
/* small portrait of a person on a canvas (used in shops and calls) */
function portrait(p,w=24,h=32){const c=document.createElement('canvas');c.width=w;c.height=h;drawPerson(Object.assign({kind:'npc',dir:'down',face:{x:0,y:1},anim:0,moving:false,happy:0},p,{x:w/2,y:h-2,seated:false,wet:0}),c.getContext('2d'));return c}
