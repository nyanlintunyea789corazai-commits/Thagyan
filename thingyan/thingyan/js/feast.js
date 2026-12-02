/* feast.js — the main satuditha storyline: phases, interactions, donors, cooking, alms, guests, washing, the gong and the ending. */
"use strict";

/* ---------- phases ---------- */
function setPhase(p){phase=p;toast(L(...PHASE_MSG[p]),4.5);if(p>0){blip(659,.15);blip(880,.2,'triangle',.12,.12);blip(1175,.25,'triangle',.1,.24)}
  if(p===5){spawnT=1.5;sDing();say(speaker,L('စတုဒိသာ ကျွေးနေပါပြီ — လာကြပါ!','The satuditha feast is open — everyone welcome!'),5);rally(49.5*16,61*16,10,40,'cheer',40)}
  if(p===7)addMerit(3);
  near=null;actLabel();hud()}
function listDone(){if(!MENU)return false;return [...new Set(MENU.flatMap(d=>DISH[d].items))].every(i=>bag.has(i))}
function checkPhase(){
  if(phase===0&&donorsDone>=6)setPhase(1);
  else if(phase===1&&bought&&!modal)setPhase(2);
  else if(phase===2&&woodIn>=3&&waterIn>=3)setPhase(3);
  else if(phase===5&&spawned>=GUESTS&&guests.length===0)setPhase(6);
  else if(phase===6&&dirtyHeld===0&&seats.every(s=>!s.mat&&s.dirty===0))setPhase(7);
}
function objective(){
  if(phase===0){let b=null,bd=1e9;for(const d of DONORS)if(!d.visited){const dd=Math.hypot(d.house.x-player.x,d.house.y-player.y);if(dd<bd){bd=dd;b=d}}return b?{x:b.house.x,y:b.house.y+10}:null}
  if(phase===1){let cand=SHOPS.filter(s=>s.goods.some(g=>!ITEM[g].pocket));
    if(MENU){const need=new Set(MENU.flatMap(d=>DISH[d].items).filter(i=>!bag.has(i)));cand=cand.filter(s=>s.goods.some(g=>need.has(g)))}
    let b=null,bd=1e9;for(const s of cand){const d=Math.hypot(s.ix-player.x,s.iy-player.y);if(d<bd){bd=d;b=s}}return b?{x:b.ix,y:b.iy}:null}
  if(phase===2){if(hands.length&&(hands[0]==='wood'||hands[0]==='waterpot'))return {x:41.5*16,y:45*16};return woodIn<3&&(waterIn>=3||Math.hypot(wood.x-player.x,wood.y-player.y)<Math.hypot(well.x-player.x,well.y-player.y))?{x:wood.x,y:wood.y+10}:{x:well.x,y:well.y+10}}
  if(phase===3){let b=null,bd=1e9;stoves.forEach((st,i)=>{const d=STOVEDISH[i];if(d&&!cooked[d]){const dd=Math.hypot(st.x-player.x,st.y-player.y);if(dd<bd){bd=dd;b=st}}});return b?{x:b.x,y:b.y+18}:null}
  if(phase===4)return hands[0]==='tray'?{x:mon.x,y:mon.y+16}:{x:41.5*16,y:45*16};
  if(phase===5)return inPavilion(player.x,player.y)?null:{x:49.5*16,y:50*16};
  if(phase===6){if(dirtyHeld)return {x:55*16,y:45*16};const s=seats.find(s=>s.dirty)||seats.find(s=>s.mat);return s?{x:s.x,y:s.y}:null}
  if(phase===7)return {x:gong.x,y:gong.y+10};
  return null}
function guideHint(){const H=[
  ['လမ်းညွှန်မြှားကို လိုက်ပြီး အလံရှိတဲ့ အိမ်တွေကို သွားပါ။ လက်ချည်းဆိုရင် ခလုတ်က ရေပက်တယ်။','Follow the gold arrow to the houses with flags. With empty hands, the button splashes water.'],
  ['ဆိုင်တစ်ဆိုင်စီက မတူတဲ့ပစ္စည်း ရောင်းတယ်။ “ဟင်းလျာ” tab မှာ ဘယ်ဆိုင်မှာ ဘာဝယ်ရမလဲ ကြည့်ပါ။ လူတန်းရှိရင် တန်းစီပါ။','Each stall sells different things. The Menu tab shows what to buy where. If there’s a line, wait your turn.'],
  ['တစ်ခါမှာ တစ်ခုပဲ သယ်နိုင်တယ်။ ထင်းပုံ (အနောက်တောင်) နဲ့ ရေတွင်း (တောင်ဘက်)။','You can carry one load at a time. Woodpile is south-west, the well is south.'],
  ['မီးဖို ၃ လုံး သွားပါ: အလယ်က မုန့်ဟင်းခါး၊ ဘယ်နဲ့ညာက တခြား ဟင်းလျာ။','Go to the 3 stoves: mohinga in the middle, your other dishes left and right.'],
  ['ဆွမ်းဗန်းကို ဘုန်းကြီးကျောင်း (မြောက်ဘက်) ကို ယူသွားပါ။ နေ့လည် ၁၂ နာရီ မတိုင်ခင်!','Take the tray to the monastery (north). Before noon!'],
  ['ဧည့်သည် ခေါင်းပေါ်က ပုံကို ကြည့်ပါ။ ဟင်းလျာတွေကို မီးဖိုမှာ၊ ရေနွေးကြမ်းနဲ့ ရေကို ရေနွေးကရား၊ ရေအိုးစင်မှာ ယူပြီး ကျွေးပါ။ ညစ်ပတ်ပန်းကန်တွေကို ဆေးကန်မှာ ဆေးပါ။','Check the picture above each guest. Dishes are at the stoves, tea at the teapot, water at the jar. Wash dirty bowls at the tub.'],
  ['ဖျာပေါ်က ပန်းကန်တွေ သိမ်းပြီး ဆေးကန်မှာ ဆေးပါ။ ပြီးရင် ဖျာ တစ်ချပ်ချင်း လိပ်ပါ။','Pick up bowls from the mats, wash them, then roll up each mat.'],
  ['စေတီ (မြောက်ဘက်) နားက ကြေးစည်ကို သွားပါ။','Go to the gong next to the pagoda (north).'],
 ][phase];if(H)toast(L(...H),4.5)}

/* ---------- interactions ---------- */
let near=null;
function labelFor(it){const k=it.kind;if(it.labelFn)return it.labelFn();
  if(k==='barrel')return water<MAXW?L('ရေဖြည့်မယ်','Refill bowl'):null;
  if(k==='shop')return shopLabel(it.shop);
  if(k==='mandat')return L('မဏ္ဍပ်ပေါ် တက်မယ်','Climb the stage');
  if(k==='donor')return phase===0&&!it.d.visited?L('အလှူခံမယ်','Ask for donation'):null;
  if(k==='wood')return phase===2&&woodIn<3&&!hands.length?L('ထင်းထမ်းမယ်','Pick up firewood'):null;
  if(k==='well')return phase===2&&waterIn<3&&!hands.length?L('ရေခပ်မယ်','Draw water'):null;
  if(k==='pot'){if(phase===2&&hands[0]==='wood')return L('ထင်းထည့်မယ်','Add firewood');if(phase===2&&hands[0]==='waterpot')return L('ရေလောင်းမယ်','Pour in water');
    if(phase===3)return cooked.mohinga?null:L('မုန့်ဟင်းခါး ချက်မယ်','Cook mohinga');if(phase===4&&!hands.length)return L('ဆွမ်းဗန်း ယူမယ်','Take alms tray');
    if(phase===5)return L('မုန့်ဟင်းခါး ခပ်မယ်','Ladle mohinga');return null}
  if(k==='stove'){const d=STOVEDISH[it.i];if(phase===2&&hands[0]==='wood')return L('ထင်းထည့်မယ်','Add firewood');if(phase===2&&hands[0]==='waterpot')return L('ရေလောင်းမယ်','Pour in water');if(!d)return null;
    if(phase===3)return cooked[d]?null:L(DISH[d].my+' ချက်မယ်','Cook '+DISH[d].en);if(phase===5)return L(DISH[d].my+' ခပ်မယ်','Serve '+DISH[d].en);return null}
  if(k==='tea')return phase===5?L('ရေနွေးကြမ်း ငှဲ့မယ်','Pour tea'):null;
  if(k==='jar')return phase===5?L('ရေ ခပ်မယ်','Get water'):null;
  if(k==='tub')return (phase===5||phase===6)&&dirtyHeld>0?L('ပန်းကန် ဆေးမယ်','Wash bowls'):null;
  if(k==='monastery')return phase===4&&hands[0]==='tray'?L('ဆွမ်းကပ်မယ်','Offer alms'):null;
  if(k==='gong')return phase===7?L('ကြေးစည် တီးမယ်','Strike gong'):null;
  if(k==='seat'){const s=it.s,g=s.guest;
    if(g&&g.state==='wait'&&g.needs.some(n=>hands.includes(n)))return L('ကျွေးမယ်','Serve');
    if(!g&&s.dirty>0)return L('ပန်းကန် သိမ်းမယ်','Collect bowl');
    if(phase===6&&!g&&s.mat&&!s.dirty)return L('ဖျာ လိပ်မယ်','Roll up mat');return null}
  if(k==='chinlone')return L('ခြင်းလုံး ခတ်မယ်','Play chinlone');
  if(k==='drum')return L('အိုးစည် တီးမယ်','Play the drum');
  if(k==='thanaka')return L('သနပ်ခါး သွေးမယ်','Grind thanaka');
  if(k==='coop')return chickQuest===0?L('ဒေါ်အေးနဲ့ စကားပြော','Talk to Daw Aye'):chickQuest===1&&caught>=5?L('ကြက်တွေ အပ်မယ်','Hand back chickens'):null;
  if(k==='pier')return fishN<3?L('ငါး လွှတ်မယ်','Release a fish'):null;
  if(k==='flowers')return !FUN.flowers?L('ပန်း ကပ်မယ်','Offer flowers'):null;
  if(k==='greet')return L('နှုတ်ဆက်မယ်','Greet');
  return null}
function findNear(){if(onStage||queueing)return null;let best=null,bd=1e9;
  const test=it=>{const d=Math.hypot(it.x-player.x,it.y-player.y);if(d<it.r&&d<bd){const lb=labelFor(it);if(lb){bd=d;best=it;it.label=lb}}};
  for(const it of inter)test(it);
  if(phase>=5)for(const s of seats)test({kind:'seat',x:s.x,y:s.y,r:22,s});
  eventNear(test);questNear(test);
  if(best)return best;
  if(water<MAXW){const tx=Math.floor(player.x/16),ty=Math.floor((player.y-4)/16);for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(tget(tx+i,ty+j)===W)return {kind:'river',label:L('ရေဖြည့်မယ်','Refill bowl')}}
  let bn=null;bd=22;for(const n of npcs){if(n.path)continue;const d=Math.hypot(n.x-player.x,n.y-player.y);if(d<bd){bd=d;bn=n}}
  if(bn)return {kind:'greet',x:bn.x,y:bn.y,r:22,n:bn,label:labelFor({kind:'greet'})};return null}
function actLabel(){const b=$('act');const t=queueing?L('တန်းစီနေတယ်','In line…'):near?near.label:onStage?L('ပက်!','Spray!'):(hands.length||dirtyHeld)?L('လမ်းညွှန်','Guide'):L('ရေပက်','Splash');if(b.textContent!==t)b.textContent=t;b.classList.toggle('alt',!!near)}

function action(){if(modal||!started)return;initAudio();
  if(queueing){toast(L('တန်းစီနေတယ်။ အလှည့်ရောက်ရင် ဆိုင်ဖွင့်မယ်။ လမ်းလျှောက်ရင် တန်းကထွက်မယ်။','You’re in line. The stall opens when it’s your turn. Walk away to leave the line.'),2.5);return}
  if(onStage)return splash();
  if(!near)return (hands.length||dirtyHeld)?guideHint():splash();
  if(near.act)return near.act();
  const k=near.kind;
  if(k==='barrel'||k==='river'){water=MAXW;sfxSplash(.2);blip(660,.12);toast(L('ရေဖလား ပြည့်ပြီ။','Your bowl is full of cool water.'),1.6);return hud()}
  if(k==='shop')return visitShop(near.shop);
  if(k==='mandat')return climb(near.m);
  if(k==='donor')return openDonor(near.d);
  if(k==='wood'){hands=CH.id==='thura'&&woodIn<2?['wood','wood']:['wood'];sThud();say(player,L('ထင်း ရပြီ','Got firewood'),1.4);return hud()}
  if(k==='well'){hands=CH.id==='thura'&&waterIn<2?['waterpot','waterpot']:['waterpot'];sPour();say(player,L('ရေ ခပ်ပြီးပြီ','Water drawn'),1.4);return hud()}
  if(k==='pot'){
    if(phase===2){if(hands[0]==='wood'){woodIn=Math.min(3,woodIn+hands.length);sThud();sparkle(stoves[1].x,stoves[1].y-6,8,'#ff9a3c')}else{waterIn=Math.min(3,waterIn+hands.length);sPour()}hands=[];say(player,N(woodIn+waterIn,0)+'/'+N(6,0),1.2);return hud()}
    if(phase===3)return cooked.mohinga?null:openCook();
    if(phase===4){hands=['tray'];blip(660,.12);toast(L('ဆွမ်းဗန်း ရပြီ။ ဘုန်းကြီးကျောင်းကို သွားပါ။','You have the alms tray. Head to the monastery.'));return hud()}
    if(phase===5)return fetchItem('mohinga')}
  if(k==='stove'){const d=STOVEDISH[near.i];
    if(phase===2&&hands.length){if(hands[0]==='wood'){woodIn=Math.min(3,woodIn+hands.length);sThud();sparkle(stoves[near.i].x,stoves[near.i].y-6,8,'#ff9a3c')}else{waterIn=Math.min(3,waterIn+hands.length);sPour()}hands=[];say(player,N(woodIn+waterIn,0)+'/'+N(6,0),1.2);return hud()}
    if(phase===3&&d&&!cooked[d])return openDishCook(d);if(phase===5&&d)return fetchItem(d);return}
  if(k==='tea')return fetchItem('tea');
  if(k==='jar')return fetchItem('water');
  if(k==='tub')return openWash();
  if(k==='monastery')return openOffer();
  if(k==='gong')return openGong();
  if(k==='seat')return seatAction(near.s);
  if(k==='chinlone')return openChinlone();
  if(k==='drum')return openDrum();
  if(k==='thanaka')return openThanaka();
  if(k==='coop')return openCoop();
  if(k==='pier')return releaseFish(near);
  if(k==='flowers')return openFlowers();
  if(k==='greet')return greet(near.n);
}
function fetchItem(kind){
  if(dirtyHeld){toast(L('ညစ်ပတ်ပန်းကန်တွေ ကိုင်ထားတယ်။ ဆေးကန်မှာ အရင် ဆေးပါ။','Your hands are full of dirty bowls. Wash them at the tub first.'));return sBad()}
  if(hands.includes('iceblk')){toast(L('ရေခဲတုံး ကိုင်ထားတယ်။ အရင် ပို့ပါ။','You’re carrying the ice block. Deliver it first.'));return sBad()}
  if(hands.length>=2){const i=hands.indexOf(kind);if(i>=0){hands.splice(i,1);toast(L('ပြန်ထားလိုက်တယ်။','Put it back.'),1.5);return hud()}toast(L('လက်နှစ်ဖက်လုံး ပြည့်နေပြီ။','Both hands are full.'),1.8);return sBad()}
  if(DISH[kind]){if(cleanBowls<=0){toast(L('ပန်းကန်သန့် ကုန်ပြီ! ဖျာပေါ်က ပန်းကန်တွေ သိမ်းပြီး ဆေးပါ။','No clean bowls left! Collect bowls from the mats and wash them.'),3.5);return sBad()}cleanBowls--}
  hands.push(kind);blip(DISH[kind]?520:kind==='tea'?700:880,.1);if(!DISH[kind])sPour();hud()}
function seatAction(s){const g=s.guest;
  if(g&&g.state==='wait'){let gave=0;for(const n of [...g.needs]){const i=hands.indexOf(n);if(i>=0){hands.splice(i,1);g.needs.splice(g.needs.indexOf(n),1);gave++}}
    if(gave){blip(660,.1);if(!g.needs.length)finishServe(g);hud()}return}
  if(!g&&s.dirty>0){if(hands.length){toast(L('ပန်းကန်သိမ်းဖို့ လက်ထဲက ပစ္စည်းတွေ အရင် ချပါ။','Put down what you are carrying before collecting bowls.'));return sBad()}
    if(dirtyHeld>=6){toast(L('ပန်းကန် ၆ လုံးထက် မသယ်နိုင်ဘူး။ သွားဆေးပါ။','You can stack 6 bowls at most. Go wash them.'));return sBad()}
    dirtyHeld+=s.dirty;s.dirty=0;blip(500,.08);blip(600,.08,'triangle',.1,.06);return hud()}
  if(phase===6&&s.mat){s.mat=false;noise(.25,600,.2);say(player,L('ဖျာ လိပ်ပြီးပြီ','Mat rolled up'),1.2);hud()}}
function greet(n){setFace(n,player.x-n.x,player.y-n.y);n.wait=Math.max(n.wait,2);n.happy=1.5;
  if(n.kind==='monk'){say(player,L('မင်္ဂလာပါ ဘုရား','Mingalaba, venerable sir'));setTimeout(()=>say(n,L('ကျန်းမာချမ်းသာပါစေ','May you be well and happy')),600)}
  else if(n.kind==='nun'){say(player,L('မင်္ဂလာပါ ဆရာလေး','Mingalaba, sayalay'));setTimeout(()=>say(n,L('ကျန်းမာချမ်းသာပါစေ','May you be well and happy')),600)}
  else if(n.kind==='pilgrim'){say(player,L('ဘုရားသွားမလို့လား','Off to the pagoda?'));setTimeout(()=>say(n,L('ဟုတ်တယ် ကလေး၊ ကုသိုလ်ရပါစေ','Yes, dear. May you gain merit')),600)}
  else{say(player,L('မင်္ဂလာပါ','Mingalaba!'));const r=pick(VREPLY);setTimeout(()=>say(n,L(...r)),600)}
  blip(880,.08);if(!n.greeted){n.greeted=true;greetings++;if(greetings<=10)addMerit(CH.id==='myat'?2:1,n.x,n.y-30);if(greetings===10)toast(L('လူ ၁၀ ယောက် နှုတ်ဆက်ပြီးပြီ — ဖော်ရွေတဲ့ ရွာသား!','10 people greeted: a friendly villager!'))}}

/* ---------- donors: each character asks in their own voice, and each donor answers each character differently ---------- */
function openDonor(d){openModal({title:L(d.my+' ရဲ့ အိမ်','At '+d.en+'’s house')});
  const a=LL(d.hon[CH.id]),V=CH.voice,amt=d.amt+(d.aff[CH.id]||0),dn=L(d.my,d.en),me=L(CH.my,CH.en);
  const intro=`<p class="say"><b>${esc(me)}:</b> “${esc(fill(LL(V.ask),{a}))}”</p><p class="say"><b>${esc(dn)}:</b> “${esc(LL(d.hi[CH.id]))}”</p>`;
  if(d.quiz)quiz();else give();
  function quiz(){let first=true;const opts=shuffle(d.quiz.a.slice());
    body(intro+`<p><b>${esc(LL(d.quiz.q))}</b></p><div class="choices" id="ch">${opts.map((o,i)=>`<button class="choice" data-i="${i}">${esc(L(o[0],o[1]))}</button>`).join('')}</div><div class="feedback" id="fb"></div>`);btns([],false);
    $('ch').addEventListener('click',e=>{const b=e.target.closest('.choice');if(!b||b.disabled)return;
      if(!opts[+b.dataset.i][2]){first=false;b.classList.add('no');b.disabled=true;sBad();fb(dn+': “'+LL(d.quiz.why)+'”');return}
      b.classList.add('ok');sGood();if(first){quizOK++;addMerit(1,d.house.x,d.house.y-40)}for(const x of $('ch').querySelectorAll('button'))x.disabled=true;
      fb(dn+': “'+L('မှန်တယ်။','That’s right.')+' '+LL(d.quiz.why)+'”');btns([{txt:L('ရှေ့ဆက်','Next'),fn:give}],false)})}
  function give(){let first=true;
    const opts=shuffle([[fill(LL(V.polite),{a}),1],[fill(LL(V.rude),{a}),0],[fill(LL(V.curt),{a}),0]]);
    body((d.quiz?'':intro)+`<p class="say"><b>${esc(dn)}:</b> “${esc(fill(LL(d.give),{K:N(amt)}))}”</p><p>${L('ဘယ်လို ပြန်ပြောမလဲ။','How do you reply?')}</p><div class="choices" id="ch">${opts.map(([t],i)=>`<button class="choice" data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="feedback" id="fb"></div>`);
    btns([],false);
    $('ch').addEventListener('click',e=>{const b=e.target.closest('.choice');if(!b||d.visited)return;const ok=opts[+b.dataset.i][1];
      if(!ok){first=false;b.classList.add('no');sBad();fb(L(`${d.my}: “ဟင်... ယဉ်ယဉ်ကျေးကျေး ပြောပါဦး။”`,`${d.en}: “Hmm... try saying that more politely.”`));return}
      b.classList.add('ok');d.visited=true;donorsDone++;let got=amt;
      if(first){const bon=CH.id==='myat'?8000:4000;got+=bon;polite++;fb(L(`${d.my}: “ယဉ်ကျေးလိုက်တာ။ နောက်ထပ် ${N(bon)} ကျပ် ထပ်လှူမယ်။”`,`${d.en}: “So polite! I’ll add another ${bon.toLocaleString('en-US')} kyat.”`))}
      else fb(L(`${d.my}: “ကောင်းပြီ။ ကုသိုလ်ရပါစေ။”`,`${d.en}: “Alright. May you gain merit.”`));
      money+=got;donated+=got;addMerit(first?2:1,d.house.x,d.house.y-40);sGood();
      $('mBody').insertAdjacentHTML('beforeend',`<p><b>+${N(got)} ${L('ကျပ်','kyat')}</b></p>`);
      btns([{txt:L('ဆက်သွားမယ်','Continue'),fn:()=>{closeModal();checkPhase()}}],false)})}}

/* ---------- guests ---------- */
const EXITX=[49.5*16-320,49.5*16+320];
function spawnGuest(){const free=seats.filter(s=>!s.guest&&!s.dirty&&s.mat);if(!free.length)return false;const s=pick(free);
  const r=rnd(),type=r<.22?'elder':r<.38?'child':'npc';const g=person(0,0,type);g.rev=false;g.bowl=g.gun=false;
  const side=rnd()<.5?0:1;g.x=EXITX[side];g.y=60.6*16;g.side=side;
  g.path=[{x:49.5*16,y:60.6*16},{x:49.5*16,y:PY1-6},{x:s.x,y:s.y}];
  const r2=rnd(),main=type==='child'&&MENU.includes('kyaukkyaw')&&rnd()<.5?'kyaukkyaw':rnd()<.4?'mohinga':pick(MENU);g.dish=main;g.needs=[main];if(type==='child'){if(r2<.6)g.needs.push('water')}else if(type==='elder'){g.needs.push('tea')}else if(r2<.45)g.needs.push('tea');else if(r2<.7)g.needs.push('water');
  g.state='walk';g.seat=s;g.maxPat=(type==='child'?50:type==='elder'?55:60)*(CH.id==='khin'?1.25:1)*(player.tstyle?1.1:1)*(player.garland?1.1:1);g.pat=g.maxPat;s.guest=g;guests.push(g);spawned++;return true}
function finishServe(g){g.state='eat';g.eatT=6;g.eating=true;served++;
  const ratio=g.pat/g.maxPat;const ds=dishStars[g.dish]||taste;happiness+=1+(ratio>.5?1:0)+(ds>=3?1:0);
  let m=1;if(g.kind==='elder'){m++;eldersServed++}addMerit(m,g.x,g.y-30);
  say(g,g.kind==='elder'?L('သားသမီး ကုသိုလ်ရပါစေ','Bless you, child'):ds>=3?L(DISH[g.dish].my+' အရသာ ရှိလိုက်တာ!','This '+DISH[g.dish].en.toLowerCase()+' is delicious!'):L(...pick(GREPLY)),2.4);sGood()}
function updateGuests(dt){
  if(phase===5&&spawned<GUESTS){spawnT-=dt;if(spawnT<=0){spawnT=spawnGuest()?3+rnd()*2.6:1}}
  for(let i=guests.length-1;i>=0;i--){const g=guests[i];
    if(g.state==='walk'||g.state==='leave'){const p=g.path[0];if(!p){if(g.state==='walk'){g.state='wait';g.seated=true;g.moving=false;g.dir='right'}else guests.splice(i,1);continue}
      const dx=p.x-g.x,dy=p.y-g.y,d=Math.hypot(dx,dy),sp=(g.kind==='elder'?24:36)*dt;
      if(d<=sp){g.x=p.x;g.y=p.y;g.path.shift()}else{g.x+=dx/d*sp;g.y+=dy/d*sp;setFace(g,dx,dy)}g.moving=true;g.anim+=dt;continue}
    if(g.state==='wait'){g.pat-=dt;if(g.pat<=0){missed++;say(g,L('ကြာလိုက်တာ...','Took too long...'),2.2);leave(g);sBad()}}
    else if(g.state==='eat'){g.eatT-=dt;g.anim+=dt;if(g.eatT<=0){g.seat.dirty++;leave(g)}}}}
function leave(g){g.state='leave';g.seated=false;g.eating=false;g.seat.guest=null;g.path=[{x:49.5*16,y:PY1-6},{x:49.5*16,y:60.6*16},{x:EXITX[g.side],y:60.6*16}];hud()}

/* ---------- cooking ---------- */
function afterCook(){hud();if(MENU.every(d=>cooked[d]))setPhase(4);else toast(L('ကျန်တဲ့ ဟင်းလျာကို တခြား မီးဖိုမှာ ချက်ပါ။','Cook the remaining dishes on the other stoves.'),3)}
function openDishCook(id){const D=DISH[id];openModal({title:L(D.my+' ချက်ခြင်း','Cooking '+D.en)});const Rr=D.rec.map(r=>({my:r[0],en:r[1],bm:r[2],be:r[3]}));const sc=[];
  const hdr=st=>`<div class="stages">${[['၁ ချက်နည်း','1 Recipe'],['၂ အဆုံးသတ်','2 Finish']].map((n,i)=>`<span class="${i<st?'ok':i===st?'on':''}">${L(...n)}</span>`).join('')}</div>`;
  body(hdr(0)+`<p class="say">${esc(L(D.dm,D.de))}</p><p>${L('ချက်နည်းကို ဖတ်ပြီး အစဉ်ကို မှတ်ထားပါ။','Read the recipe and remember the order.')}</p><ol class="recipe">${Rr.map(x=>`<li>${esc(L(x.my,x.en))}</li>`).join('')}</ol>`);
  btns([{txt:L('မှတ်ပြီးပြီ — စချက်မယ်','Got it, start cooking'),fn:play}]);
  function play(){let i=0,mist=0,peek=0;const order=shuffle(Rr.map((x,k)=>k));
    body(hdr(0)+`<p>${L('အဆင့်တွေကို အစဉ်လိုက် နှိပ်ပါ။','Tap the steps in the right order.')}</p><div class="done" id="od"></div><div class="grid" id="og">${order.map(k=>`<button class="chip" data-k="${k}">${esc(L(Rr[k].bm,Rr[k].be))}</button>`).join('')}</div><div class="feedback" id="fb"></div>`);
    $('og').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;const k=+b.dataset.k;
      if(k===i){b.disabled=true;b.classList.add('ok');i++;blip(600+i*60,.1);$('od').textContent=L('ပြီးပြီ: ','Done: ')+N(i,0)+'/'+N(Rr.length,0);fb('');
        if(i===Rr.length){const e2=Math.max(0,mist+peek-(CH.id==='khin'?1:0));sc.push(e2===0?3:e2<=2?2:1);sGood();fb(L('အစဉ် မှန်တယ်!','Right order!'));btns([{txt:L('ရှေ့ဆက်','Next'),fn:finish}])}}
      else{mist++;sBad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');fb(L('အဲဒါ အခု မဟုတ်သေးဘူး။','Not yet: something else comes first.'))}});
    btns([{txt:L('ချက်နည်း ကြည့်','Peek at recipe'),sec:true,fn:()=>{if(i>=Rr.length)return;peek++;fb(L('နောက်တစ်ဆင့်: ','Next step: ')+L(Rr[i].my,Rr[i].en))}}])}
  function finish(){let pos=0,dir=1,sp=.9,round=0,ok=0,lock=0,zone=[0,0];
    body(hdr(1)+`<p>${L('အချိန်ကိုက် အဆုံးသတ်ပါ။ အမှတ် အစိမ်းထဲ ရောက်မှ နှိပ်ပါ။ (၃ ကြိမ်)','Finish it with good timing. Tap when the marker is in the green. (3 times)')}</p><div class="track"><div class="zone" id="sz"></div><div class="marker" id="sm"></div></div><div class="feedback" id="fb"></div>`);
    const nz=()=>{const w=Math.max(.1,.26+CH.stir-round*.04),c=.15+rnd()*.7;zone=[Math.max(0,c-w/2),Math.min(1,c+w/2)];$('sz').style.left=zone[0]*100+'%';$('sz').style.width=(zone[1]-zone[0])*100+'%'};nz();
    const tap=()=>{if(round>=3||lock>0)return;const hit=pos>=zone[0]&&pos<=zone[1];round++;lock=.3;sp+=.25;if(hit){ok++;sGood()}else sBad();fb((hit?L('ကောင်းတယ်!','Nice!'):L('လွဲသွားတယ်။','Missed.'))+'  '+N(ok,0)+'/'+N(round,0));if(round<3)nz();else done()};
    btns([{txt:L('အခု!','Now!'),tap}]);modal.space=d=>{if(d)tap()};
    modal.tick=dt=>{if(lock>0)lock-=dt;if(round>=3)return;pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}$('sm').style.left=pos*100+'%'};
    function done(){modal.tick=null;modal.space=null;sc.push(ok>=3?3:ok>=2?2:1);const st=Math.max(1,Math.min(3,Math.round(sc.reduce((a,b)=>a+b,0)/sc.length+(CH.id==='khin'?.5:0))));dishStars[id]=st;cooked[id]=true;addMerit(st,41.5*16,44*16-30);
      body(hdr(2)+`<p>${L(D.my+' အဆင်သင့် ဖြစ်ပါပြီ!',D.en+' is ready!')}</p><div class="stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div>`);btns([{txt:L('ပြီးပါပြီ','Done'),fn:()=>{closeModal();afterCook()}}],false)}}}
function openCook(){openModal({title:L('မုန့်ဟင်းခါး ချက်ခြင်း','Cooking the mohinga')});cookScores=[];
  const SN=[['၁ ထောင်း','1 Pound'],['၂ အစဉ်','2 Order'],['၃ မီးထိန်း','3 Fire'],['၄ မွှေ','4 Stir']];
  const hdr=s=>`<div class="stages">${SN.map((n,i)=>`<span class="${i<s?'ok':i===s?'on':''}">${L(...n)}</span>`).join('')}</div>`;
  const next=fn=>btns([{txt:L('ရှေ့ဆက်','Next'),fn}]);
  const clr=()=>{modal.tick=null;modal.space=null};
  sPound();
  function sPound(){clr();let v=0,t=0,done=false;
    body(hdr(0)+`<p>${L('စပါးလင်၊ ချင်း၊ ကြက်သွန်နီ၊ နနွင်းကို ဆုံထဲမှာ ထောင်းပါ။ ခလုတ်ကို မြန်မြန် နှိပ်ပါ။','Pound the lemongrass, ginger, shallots and turmeric in the mortar. Tap the button fast.')}</p><div class="track"><div class="fill" id="cf"></div></div><div class="feedback" id="fb"></div>`);
    const tap=()=>{if(done)return;v=Math.min(1,v+CH.pound);sThud();if(v>=1)fin()};
    btns([{txt:L('ထောင်း!','Pound!'),tap}]);modal.space=d=>{if(d)tap()};
    modal.tick=dt=>{if(done)return;t+=dt;v=Math.max(0,v-dt*.1);$('cf').style.width=v*100+'%';if(t>9)fin()};
    function fin(){done=true;$('cf').style.width=v*100+'%';const s=v>=1?(t<=5?3:2):1;cookScores.push(s);s>1?sGood():sBad();
      fb(s===3?L('အနှစ် ချောမွေ့သွားပြီ!','A smooth paste!'):s===2?L('ကောင်းပါတယ်။','Good.'):L('နည်းနည်း ကြမ်းနေသေးတယ်။','Still a bit coarse.'));next(sOrder)}}
  function sOrder(){clr();let i=0,mist=0,peek=0;
    body(hdr(1)+`<p>${L('ချက်နည်းကို ဖတ်ပြီး အစဉ်ကို မှတ်ထားပါ။','Read the recipe and remember the order.')}</p><ol class="recipe">${RECIPE.map(s=>`<li>${esc(L(s.my,s.en))}</li>`).join('')}</ol>`);
    btns([{txt:L('မှတ်ပြီးပြီ — စချက်မယ်','Got it, start cooking'),fn:play}]);
    function play(){const order=shuffle(RECIPE.map((s,k)=>k));
      body(hdr(1)+`<p>${L('အဆင့်တွေကို အစဉ်လိုက် နှိပ်ပါ။','Tap the steps in the right order.')}</p><div class="done" id="od"></div><div class="grid" id="og">${order.map(k=>`<button class="chip" data-k="${k}">${esc(L(RECIPE[k].bm,RECIPE[k].be))}</button>`).join('')}</div><div class="feedback" id="fb"></div>`);
      $('og').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b||b.disabled)return;const k=+b.dataset.k;
        if(k===i){b.disabled=true;b.classList.add('ok');i++;blip(600+i*60,.1);$('od').textContent=L('ပြီးပြီ: ','Done: ')+N(i,0)+'/'+N(RECIPE.length,0);fb('');if(i===RECIPE.length)fin()}
        else{mist++;sBad();b.classList.remove('no');void b.offsetWidth;b.classList.add('no');fb(L('အဲဒါ အခု မဟုတ်သေးဘူး။','Not yet: something else comes first.'))}});
      btns([{txt:L('ချက်နည်း ကြည့်','Peek at recipe'),sec:true,fn:()=>{if(i>=RECIPE.length)return;peek++;fb(L('နောက်တစ်ဆင့်: ','Next step: ')+L(RECIPE[i].my,RECIPE[i].en))}}])}
    function fin(){const e=Math.max(0,mist+peek-(CH.id==='khin'?1:0));const s=e===0?3:e<=2?2:1;cookScores.push(s);sGood();fb(s===3?L('အစဉ် အမှန်ပဲ!','Perfect order!'):L('ချက်ပြီးပြီ။','Done.'));next(sFire)}}
  function sFire(){clr();let heat=.25,hold=false,inZ=0,t=0,done=false;const z=CH.id==='khin'?[.5,.86]:[.55,.8];
    body(hdr(2)+`<p>${L('ဟင်းအိုး ဖြည်းဖြည်း ဆူနေအောင် မီးကို ထိန်းပါ။ “ယပ်ခတ်” ကို ဖိထားရင် မီးတောက်တယ်၊ လွှတ်ရင် မီးငြိမ်းတယ်။ အစိမ်းရောင်ထဲမှာ ထားပါ။','Keep the pot at a gentle boil. Hold “Fan” to make the fire hotter, let go to cool it. Stay in the green.')}</p>
      <div class="track"><div class="zone" style="left:${z[0]*100}%;width:${(z[1]-z[0])*100}%"></div><div class="marker" id="hm"></div></div><div class="track thin"><div class="fill" id="hp"></div></div><div class="feedback" id="fb"></div>`);
    btns([{txt:L('ယပ်ခတ် (ဖိထား)','Fan (hold)'),hold:d=>{hold=d}}]);modal.space=d=>{hold=d};
    modal.tick=dt=>{if(done)return;t+=dt;heat=Math.max(0,Math.min(1,heat+(hold?.42:-.26)*dt));if(heat>=z[0]&&heat<=z[1])inZ+=dt;
      $('hm').style.left=heat*100+'%';$('hp').style.width=Math.min(1,inZ/6)*100+'%';
      fb(heat>.95?L('မီးကြီးလွန်းတယ်! အိုးကပ်တော့မယ်။','Too hot! It will burn.'):heat<.3?L('မီး ငြိမ်းတော့မယ်။','The fire is dying.'):'');
      if(inZ>=6||t>=16){done=true;hold=false;const s=inZ>=6?(t<=9?3:2):1;cookScores.push(s);s>1?sGood():sBad();fb(s>1?L('ဟင်းရည် ကြည်ပြီး မွှေးလာပြီ။','The broth smells wonderful.'):L('မီး မမှန်ခဲ့ဘူး။','The heat was uneven.'));next(sStir)}}}
  function sStir(){clr();let pos=0,dir=1,sp=.8,round=0,ok=0,lock=0,zone=[0,0];
    body(hdr(3)+`<p>${L('အိုးကပ်မသွားအောင် မွှေပါ။ အမှတ်က အစိမ်းရောင်ထဲ ရောက်မှ နှိပ်ပါ။ (၄ ကြိမ်)','Stir so nothing sticks. Tap when the marker is in the green. (4 times)')}</p><div class="track" id="st"><div class="zone" id="sz"></div><div class="marker" id="sm"></div></div><div class="feedback" id="fb"></div>`);
    const nz=()=>{const w=Math.max(.08,.24+CH.stir-round*.04),c=.15+rnd()*.7;zone=[Math.max(0,c-w/2),Math.min(1,c+w/2)];$('sz').style.left=zone[0]*100+'%';$('sz').style.width=(zone[1]-zone[0])*100+'%'};nz();
    const tap=()=>{if(round>=4||lock>0)return;const hit=pos>=zone[0]&&pos<=zone[1];round++;lock=.3;sp+=.25;if(hit){ok++;sGood()}else sBad();
      fb((hit?L('ကောင်းတယ်!','Nice stir!'):L('လွဲသွားတယ်။','Missed.'))+'  '+N(ok,0)+'/'+N(round,0));if(round<4)nz();else fin()};
    btns([{txt:L('မွှေ!','Stir!'),tap}]);modal.space=d=>{if(d)tap()};
    modal.tick=dt=>{if(lock>0)lock-=dt;if(round>=4)return;pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}$('sm').style.left=pos*100+'%'};
    function fin(){cookScores.push(ok>=4?3:ok>=2?2:1);finalCook()}}
  function finalCook(){clr();const avg=cookScores.reduce((a,b)=>a+b,0)/cookScores.length;taste=Math.max(1,Math.min(3,Math.round(avg+(extras>=2?.5:0)+(CH.id==='khin'?.5:0))));
    addMerit(taste*2,41.5*16,44*16-30);
    body(hdr(4)+`<p>${L('မုန့်ဟင်းခါး ကျက်ပါပြီ!','The mohinga is ready!')}</p><div class="stars" aria-label="${taste}/3">${'★'.repeat(taste)}${'☆'.repeat(3-taste)}</div><p>${taste===3?L('ရွာတစ်ရွာလုံး အနံ့ ရနေပြီ။ အရမ်း အရသာ ရှိတယ်!','The whole village can smell it. Delicious!'):taste===2?L('အရသာ ကောင်းပါတယ်။','It tastes good.'):L('စားလို့ရပါတယ်။ နောက်တစ်ခါ ပိုကောင်းအောင် လုပ်ကြတာပေါ့။','It’s edible. Next time will be better.')}${extras>=2?L(' ဘဲဥ၊ သံပုရာ၊ နံနံပင်တွေကြောင့် ပိုမွှေးတယ်။',' The extras make it even better.'):''}</p>`);
    btns([{txt:L('ပြီးပါပြီ','Done'),fn:()=>{closeModal();cooked.mohinga=true;dishStars.mohinga=taste;afterCook()}}],false)}}

/* ---------- alms offering, washing, gong ---------- */
function openOffer(){const late=clock>=720;openModal({title:L('ဘုန်းကြီးကျောင်း — ဆွမ်းကပ်','Monastery: offering alms')});
  const Q=[
   {q:L('ဘုန်းကြီးကို ဆွမ်း ဘယ်လို ကပ်မလဲ။','How do you offer food to a monk?'),a:[[L('ဒူးထောက်ပြီး လက်နှစ်ဖက်နဲ့ ရိုရိုသေသေ ကပ်မယ်','Kneel and offer it respectfully with both hands'),1],[L('မတ်တပ်ရပ်ပြီး လက်တစ်ဖက်နဲ့ ကမ်းပေးမယ်','Stand and pass it over with one hand'),0],[L('စားပွဲပေါ် ချထားခဲ့ပြီး ပြန်မယ်','Leave it on a table and walk off'),0]],
    why:L('ဘုန်းကြီးကို ဒူးထောက်ပြီး လက်နှစ်ဖက်နဲ့ ရိုသေစွာ ကပ်ရပါတယ်။','Alms are offered kneeling, with both hands, as a sign of respect.')},
   {q:L('ဆွမ်းကပ်တဲ့အခါ ဘာ လျှောက်မလဲ။','What do you say as you offer it?'),a:[[L('“ဆွမ်း ဘုဉ်းပေးပါ ဘုရား”','“Hsun pon-pay-ba paya” (please accept this food, venerable sir)'),1],[L('“စားလိုက်တော့”','“Just eat it”'),0],[L('“ဟေး၊ ထမင်းစားကြ”','“Hey, food’s here”'),0]],
    why:L('ဘုန်းကြီးကို စကားပြောရင် အဆုံးမှာ “ဘုရား” ထည့်ပြီး လျှောက်ရပါတယ်။','When speaking to a monk, people end with “paya” as a respectful address.')}];
  let qi=0;ask();
  function ask(){const q=Q[qi];let first=true;const opts=shuffle(q.a.slice());
    body(`<p class="say">${L('ဆရာတော်နဲ့ ကိုရင်တွေ စောင့်နေကြတယ်။','The abbot and novices are waiting.')}</p><p><b>${esc(q.q)}</b></p><div class="choices" id="ch">${opts.map(([t],i)=>`<button class="choice" data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="feedback" id="fb"></div>`);btns([],true);
    $('ch').addEventListener('click',e=>{const b=e.target.closest('.choice');if(!b||b.disabled)return;
      if(!opts[+b.dataset.i][1]){first=false;b.classList.add('no');b.disabled=true;sBad();fb(q.why);return}
      b.classList.add('ok');if(first){quizFirst++;addMerit(1,mon.x,mon.y-60)}sGood();fb(q.why);
      for(const x of $('ch').querySelectorAll('button'))x.disabled=true;
      btns([{txt:L('ရှေ့ဆက်','Next'),fn:()=>{qi++;qi<Q.length?ask():result()}}],false)})}
  function result(){hands=[];offerOnTime=!late;
    if(!late){addMerit(5,mon.x,mon.y-60);sGong();
      body(`<p class="say"><b>${L('ဆရာတော်','The abbot')}:</b> “${L('သာဓု သာဓု သာဓု။ ဒကာ ဒကာမတို့ ကျန်းမာချမ်းသာ ကြပါစေ။','Sadhu, sadhu, sadhu. May all of you be healthy and happy.')}”</p><p>${L('နေ့လည် ၁၂ နာရီ မတိုင်ခင် ဆွမ်းကပ်နိုင်ခဲ့တယ်။ ဘုန်းကြီးတွေ မွန်းလွဲရင် အစာ မဘုဉ်းပေးကြပါဘူး။','You offered before noon. Monks do not eat solid food after midday.')}</p>`)}
    else{addMerit(2,mon.x,mon.y-60);
      body(`<p class="say"><b>${L('ဆရာတော်','The abbot')}:</b> “${L('ဒကာ၊ မွန်းလွဲသွားပြီ။ ဘုန်းကြီးတွေ ဝိကာလမှာ အစာ မဘုဉ်းပေးကြဘူး။ ဖျော်ရည်ပဲ ကပ်ပါ။','It’s past noon. Monks don’t eat in the afternoon (wikala). Please offer a drink instead.')}”</p><p>${L('ဖျော်ရည် ကပ်ခဲ့တယ်။ နောက်တစ်ခါ စောစော လာပါ။','You offered juice instead. Come earlier next time.')}</p>`)}
    btns([{txt:L('ဧည့်ခံဖို့ ပြန်မယ်','Back to the feast'),fn:()=>{closeModal();setPhase(5)}}],false)}}

/* washing */
function openWash(){openModal({title:L('ပန်းကန် ဆေးခြင်း','Washing bowls')});const need=4+dirtyHeld*2;let v=0,done=false;
  body(`<p>${L('ဆပ်ပြာနဲ့ ပွတ်တိုက်ပါ။ ခလုတ်ကို ထပ်ခါထပ်ခါ နှိပ်ပါ။','Scrub with soap. Tap the button again and again.')} (${N(dirtyHeld,0)} ${L('လုံး','bowls')})</p><div class="track"><div class="fill" id="wf" style="background:#7cc3f0"></div></div><div class="feedback" id="fb"></div>`);
  const tap=()=>{if(done)return;v++;noise(.07,1500+Math.random()*900,.18);$('wf').style.width=v/need*100+'%';
    if(v>=need){done=true;cleanBowls+=dirtyHeld;dirtyHeld=0;sGood();fb(L('ပန်းကန်တွေ ပြောင်လက်သွားပြီ!','Sparkling clean!'));btns([{txt:L('ပြီးပြီ','Done'),fn:()=>{closeModal();checkPhase()}}],false)}};
  btns([{txt:L('ပွတ်တိုက်!','Scrub!'),tap}]);modal.space=d=>{if(d)tap()}}

/* gong: share merit */
function openGong(){openModal({title:L('အမျှဝေခြင်း','Sharing the merit')});let t=0,hits=0,lock=0,pos=.5;const W=[.2,.14,.1];
  body(`<p>${L('ကြေးစည်ကို သုံးချက် တီးပါ။ အမှတ်က အလယ် အစိမ်းရောင်ထဲ ရောက်မှ တီးပါ။','Strike the gong three times. Hit when the marker swings through the green centre.')}</p><div class="track"><div class="zone" id="gz"></div><div class="marker" id="gm"></div></div><div class="feedback" id="fb"></div>`);
  const sz=()=>{const w=W[Math.min(hits,2)];$('gz').style.left=(50-w*50)+'%';$('gz').style.width=w*100+'%'};sz();
  const tap=()=>{if(hits>=3||lock>0)return;lock=.35;if(Math.abs(pos-.5)<=W[hits]/2){hits++;sGong();fb(L('သာဓု!','Sadhu!')+' '+N(hits,0)+'/'+N(3,0));if(hits<3)sz();else fin()}else{gongMiss++;sThud();fb(L('လွဲသွားတယ်။ ထပ်တီးပါ။','Missed. Try again.'))}};
  btns([{txt:L('တီး!','Strike!'),tap}]);modal.space=d=>{if(d)tap()};
  modal.tick=dt=>{if(lock>0)lock-=dt;if(hits>=3)return;t+=dt;pos=.5+.5*Math.sin(t*(2.2+hits*.6));$('gm').style.left=pos*100+'%'};
  function fin(){modal.tick=null;addMerit(3+Math.max(0,3-gongMiss),gong.x,gong.y-40);
    npcs.filter(n=>Math.hypot(n.x-player.x,n.y-player.y)<300).sort((a,b)=>Math.hypot(a.x-player.x,a.y-player.y)-Math.hypot(b.x-player.x,b.y-player.y)).forEach((n,i)=>{n.happy=3;if(i<4)say(n,L('သာဓု','Sadhu!'),4)})
    body(`<p class="say" style="font-size:18px"><b>“${L('အမျှ အမျှ အမျှ ယူတော်မူကြပါကုန်လော့','Amya, amya, amya: may all beings share in this merit')}”</b></p><p>${L('ရွာသူရွာသားတွေ “သာဓု သာဓု သာဓု” လို့ ပြန်ဆိုကြတယ်။','The villagers answer: “Sadhu, sadhu, sadhu.”')}</p>`);
    btns([{txt:L('ပွဲ ရလဒ် ကြည့်မယ်','See the results'),fn:showEnd}],false)}}

/* ---------- ending ---------- */
function showEnd(){ended=true;phase=8;hud();
  const stars=merit>=100?3:merit>=60?2:1;const funN=Object.values(FUN).filter(Boolean).length,qN=QUESTS.filter(q=>q.state===2).length;let best=0;try{best=+localStorage.getItem('sat_best')||0;if(merit>best){localStorage.setItem('sat_best',merit);best=merit}}catch(e){}
  openModal({title:L('စတုဒိသာ ပြီးဆုံးပါပြီ','The feast is complete')});
  const rows=[
   [L('ဇာတ်ကောင်','Character'),L(CH.my,CH.en)],
   [L('အလှူငွေ','Donations'),N(donated)+L(' ကျပ်',' K')],
   [L('ယဉ်ကျေးစွာ ပြန်ပြော','Polite replies'),N(polite,0)+'/'+N(6,0)],
   [L('ဈေးဝယ် အမှား','Shopping mistakes'),N(shopMistakes,0)],
   ...(MENU||[]).map(d=>[L(DISH[d].my,DISH[d].en),'★'.repeat(dishStars[d]||0)+'☆'.repeat(3-(dishStars[d]||0))]),
   [L('ဆွမ်းကပ်','Alms offering'),offerOnTime?L('အချိန်မီ','On time'):L('မွန်းလွဲ (ဖျော်ရည်)','After noon (juice)')],
   [L('ဧည့်သည် ကျွေးပြီး','Guests served'),N(served,0)+'/'+N(GUESTS,0)],
   [L('သက်ကြီးဝါကြီး ကျွေး','Elders served'),N(eldersServed,0)],
   [L('ရွာသားတွေကို ကူညီခဲ့','Side quests done'),N(qN,0)+'/'+N(QUESTS.length,0)],
   [L('နှုတ်ဆက်ခဲ့','People greeted'),N(greetings,0)],
   [L('ပျော်စရာ','Fun extras'),N(funN,0)+'/'+N(8,0)],
   [L('ရေပက်ခဲ့','People splashed'),N(splashed,0)],
   [L('ရေမပက်ရတဲ့သူကို ပက်မိ','Splashed someone you shouldn’t'),N(ruleBreaks,0)],
   [L('ပွဲစဉ် ပါဝင်','Events joined'),N(EVENTS.filter(e=>e.ok).length,0)+'/'+N(EVENTS.length,0)],
   [L('ကုသိုလ် စုစုပေါင်း','Total merit'),N(merit,0)],
   [L('အမြင့်ဆုံး','Best'),N(best,0)]];
  body(`<div class="stars" style="text-align:center;font-size:40px">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p style="text-align:center"><b>${stars===3?L('ရွာ့ ကုသိုလ်ရှင် ကြီး!','A true merit-maker of the village!'):stars===2?L('ကောင်းမွန်တဲ့ စတုဒိသာ တာဝန်ခံ!','A fine feast organiser!'):L('ပထမဆုံး စတုဒိသာ အောင်မြင်ပါတယ်!','Your first satuditha is done!')}</b></p>
    <table class="stats">${rows.map(([a,b])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>`);
  btns([{txt:L('ပြန်ကစားမယ်','Play again'),fn:()=>{try{location.reload()}catch(e){}}},{txt:L('ရွာထဲ လမ်းလျှောက်မယ်','Keep walking'),sec:true,fn:closeModal}],false)}
