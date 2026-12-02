/* main.js — input, menus, the game loop and start-up. Loaded last. */
"use strict";
const cv=$('game'),ctx=cv.getContext('2d'),mini=$('mini'),mctx=mini.getContext('2d');
const keys={};let joy=null;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&!(modal&&e.target.closest&&e.target.closest('.dlg')&&k!==' '))e.preventDefault();
  if(e.repeat)return;if(!started)return;
  if(modal&&modal.key&&modal.key(k)){e.preventDefault();return}
  if(k===' '||k==='e'||k==='j'){e.preventDefault();if(modal){modal.space&&modal.space(true)}else action()}
  if(k==='h'&&!modal)guideHint();
  if(k==='p'&&!modal){openPause();return}
  if(k==='escape'&&modal&&$('mBtns').querySelector('.sec:last-child'))closeModal()});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();keys[k]=false;if((k===' '||k==='e'||k==='j')&&modal){e.preventDefault();modal.space&&modal.space(false)}});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joy=null});
cv.addEventListener('pointerdown',e=>{if(!started||modal||joy)return;joy={id:e.pointerId,sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY}});
const endJoy=e=>{if(joy&&e.pointerId===joy.id)joy=null};cv.addEventListener('pointerup',endJoy);cv.addEventListener('pointercancel',endJoy);
$('act').addEventListener('pointerdown',e=>{e.preventDefault();action()});
$('act').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();action()}});
const tog=(btn,el)=>{$(btn).addEventListener('click',()=>{el.hidden=!el.hidden;$(btn).setAttribute('aria-pressed',!el.hidden)})};
tog('bMap',mini);$('bHelp').addEventListener('click',()=>{initAudio();guideHint()});
$('bPause').addEventListener('click',()=>{if(started&&!modal)openPause()});
function openPause(){openModal({title:L('ခဏ ရပ်ထားတယ်','Paused')});
  body(`<p><b>${L('ကစားနည်း','How to play')}</b></p><ul class="howto">
    <li>${L('လမ်းလျှောက်ရန်: မြှားခလုတ် (သို့) WASD၊ ဖုန်းမှာ မျက်နှာပြင်ကို ဖိဆွဲပါ။','Walk with arrow keys or WASD, or drag on a phone.')}</li>
    <li>${L('အဝိုင်းခလုတ် (Space): နားက အရာနဲ့ လုပ်ဆောင်ပါ။ လက်ချည်းဆိုရင် ရေပက်ပါ။','Round button (Space): use whatever is nearby. With empty hands, it splashes water.')}</li>
    <li>${L('အပေါ်က ဘား က လုပ်ရမယ့် အလုပ်နဲ့ ဦးတည်ရာကို ပြတယ်။ ရွှေရောင်မြှားကို လိုက်ပါ။','The bar at the top shows your next task and direction. Follow the gold arrow.')}</li>
    <li>${L('ဘုန်းကြီးတွေနဲ့ စားနေတဲ့ ဧည့်သည်တွေကို ရေမပက်ရ။','Never splash monks or guests who are eating.')}</li>
    <li>${L('“ပွဲစဉ်” tab မှာ သင်္ကြန် ပွဲတွေရဲ့ အချိန်ကို ကြည့်ပါ။ နေ့လည် ၁၂ နာရီ မတိုင်ခင် ဆွမ်းကပ်ဖို့ မမေ့နဲ့။','Check the Events tab for festival times, and remember to offer alms before noon.')}</li>
    <li>${L('“ဟင်းလျာ” tab မှာ ဘယ်ဆိုင်က ဘာဝယ်ရမလဲ ရှိတယ်။ အလှူငွေကို ဟင်းလျာ အတွက်ပဲ သုံးပြီး ကိုယ့်အတွက် မုန့်ဖိုးကို သုံးပါ။','The Menu tab shows what to buy at which stall. The feast fund is only for the feast; use your pocket money for yourself.')}</li><li>${L('ဘုန်းကြီး၊ သီလရှင် (ပန်းရောင် သင်္ကန်း)၊ ပန်းကိုင်ပြီး ဘုရားသွားတဲ့ သက်ကြီးတွေကို ရေမပက်ရ။','Never splash monks, nuns (pink robes) or elders carrying flowers to the pagoda.')}</li><li>${L('“ကူညီရန်” tab မှာ ရွာသားတွေ လိုအပ်တာတွေ ရှိတယ်။ ခေါင်းပေါ်မှာ ! ရှိတဲ့သူကို ရှာပါ။','The Quests tab lists villagers who need help. Look for a ! above someone’s head.')}</li></ul>`);
  btns([{txt:L('ဆက်ကစားမယ်','Resume'),fn:closeModal},{txt:LANG==='my'?'English':'မြန်မာ',sec:true,fn:()=>{setLang(LANG==='my'?'en':'my');openPause()}},{txt:L('အစက ပြန်စမယ်','Restart'),sec:true,fn:()=>{try{location.reload()}catch(e){}}}],false)}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;for(const t of document.querySelectorAll('.tab'))t.classList.toggle('on',t===b);for(const id of ['steps','menuP','fun','evl'])$(id).hidden=id!==b.dataset.tab});tog('bCard',$('card'));
$('bSound').addEventListener('click',()=>{initAudio();setMusic(!musicOn)});
$('bLang').addEventListener('click',()=>setLang(LANG==='my'?'en':'my'));
$('lang2').addEventListener('click',()=>setLang(LANG==='my'?'en':'my'));
$('bFull').addEventListener('click',()=>{const d=document;try{if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen().catch(()=>toast(L('မျက်နှာပြင်အပြည့် မရပါ။','Full screen is not available here.')))}catch(_){toast(L('မျက်နှာပြင်အပြည့် မရပါ။','Full screen is not available here.'))}});
$('start').addEventListener('click',()=>{$('intro').hidden=true;initAudio();buildChoose();$('choose').hidden=false;const b=$('chars').querySelector('button');if(b&&matchMedia('(pointer:fine)').matches)b.focus()});
function buildChoose(){$('chars').innerHTML=CHARS.map((c,i)=>`<button class="ch" data-i="${i}"><canvas width="24" height="32" data-p="${i}"></canvas><div><b>${esc(L(c.my,c.en))}</b> <span class="role">· ${N(c.age,0)} ${L('နှစ်','yrs')}</span></div><div class="role">${esc(L(c.rm,c.re))}</div><div class="q">“${esc(L(c.qm,c.qe))}”</div><div class="stat">${STATN.map((st,k)=>`<span>${esc(L(...st))}</span><span class="pips">${[1,2,3,4,5].map(v=>`<i class="${v<=c.st[k]?'on':''}"></i>`).join('')}</span>`).join('')}</div><div class="perk">+ ${esc(L(c.pm,c.pe))}</div><div class="weak">− ${esc(L(c.wm,c.we))}</div></button>`).join('');
  for(const cvs of $('chars').querySelectorAll('canvas')){const c=CHARS[+cvs.dataset.p];drawPerson(Object.assign({x:12,y:30,kind:'player',dir:'down',face:{x:0,y:1},anim:0,moving:false,happy:0},c.look),cvs.getContext('2d'))}}
$('chars').addEventListener('click',e=>{const b=e.target.closest('.ch');if(!b)return;setChar(CHARS[+b.dataset.i]);pocket=CH.pocket;$('choose').hidden=true;started=true;initAudio();setMusic(true);setPhase(0);setTimeout(()=>say(player,L(CH.qm,CH.qe),3.5),400)});
if(innerWidth<560){$('card').hidden=true;$('bCard').setAttribute('aria-pressed','false')}

/* ---------- zoom (how many screen pixels per art pixel) ---------- */
const ZOOMS=[230,300,390];let zoomI=0;try{zoomI=+localStorage.getItem('sat_zoom')||0}catch(e){}
$('zoomB').addEventListener('click',()=>{zoomI=(zoomI+1)%ZOOMS.length;try{localStorage.setItem('sat_zoom',zoomI)}catch(e){}resize();toast(L('ချဲ့/ချုံ့ ','Zoom ')+N(zoomI+1,0)+'/'+N(ZOOMS.length,0),1.2)});

/* ---------- loop ---------- */
let dpr=1,S=3,vw=0,vh=0,camX=0,camY=0,time=0;
function resize(){dpr=Math.min(window.devicePixelRatio||1,3);cv.width=Math.round(innerWidth*dpr);cv.height=Math.round(innerHeight*dpr);
  S=Math.max(2,Math.floor(Math.min(cv.width,cv.height)/ZOOMS[zoomI]));vw=cv.width/S;vh=cv.height/S;makeVignette()}
addEventListener('resize',resize);resize();

function update(dt){time+=dt;
  if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0}
  for(let i=bubbles.length-1;i>=0;i--){bubbles[i].life-=dt;if(bubbles[i].life<=0)bubbles.splice(i,1)}
  if(modal){modal.tick&&modal.tick(dt);return}
  if(!ended)clock+=dt*.8;
  let mx=0,my=0;if(keys['arrowleft']||keys['a'])mx--;if(keys['arrowright']||keys['d'])mx++;if(keys['arrowup']||keys['w'])my--;if(keys['arrowdown']||keys['s'])my++;
  if(joy){const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy);if(d>6){const k=Math.min(1,d/45);mx+=dx/d*k;my+=dy/d*k}}
  const ml=Math.hypot(mx,my);if(ml>1){mx/=ml;my/=ml}
  energyT=Math.max(0,energyT-dt);
  if(queueing){if(ml>.3)leaveQueue(true)}
  else if(onStage){hoseT-=dt;player.x=Math.max(onStage.x-36,Math.min(onStage.x+36,player.x+mx*50*dt));setFace(player,mx*.8,1);player.moving=Math.abs(mx)>.1;if(player.moving)player.anim+=dt;
    sprayAcc+=dt;if(sprayAcc>.16){sprayAcc=0;splash()}if(hoseT<=0){leaveStage();toast(L('ရေပိုက် ခဏ နားရမယ်။ ကောင်းလိုက်တာ!','Great spraying! The hose needs a rest.'))}}
  else if(ml>.05){const heavy=hands[0]==='wood'||hands[0]==='waterpot'||hands[0]==='iceblk'||dirtyHeld>3;const sp=(heavy?CH.heavy:CH.speed)*(energyT>0?1.25:1)*dt;move(player,mx*sp,my*sp);setFace(player,mx,my);player.moving=true;player.anim+=dt}else player.moving=false;
  player.happy=Math.max(0,player.happy-dt);player.wet=Math.max(0,(player.wet||0)-dt);monkCD-=dt;backCD-=dt;penCD-=dt;
  updNPCs(dt);updQueues(dt);updQuests(dt);
  updateGuests(dt);updChickens(dt);fishCD-=dt;updVehicles(dt);updEvents(dt);
  for(const m of mandats){if(m.cd>0)m.cd-=dt;if(Math.abs(m.x-player.x)>vw||Math.abs(m.y-player.y)>vh)continue;
    if(rnd()<dt*14)for(const nx of [-26,-8,8,26]){if(rnd()<.5)continue;parts.push({x:m.x+nx,y:m.y+2,z:18,vx:(rnd()-.5)*40,vy:40+rnd()*60,vz:10+rnd()*20,c:'#bfe6ff',w:1})}
    for(const n of npcs)if(!isProtected(n)&&Math.abs(n.x-m.x)<50&&n.y>m.y&&n.y<m.y+50&&rnd()<dt*.6){n.wet=Math.max(n.wet||0,2.5);n.happy=1}
    if(!onStage&&Math.abs(player.x-m.x)<48&&player.y>m.y&&player.y<m.y+44&&rnd()<dt*.5)player.wet=2;
    for(const v of vehicles)if(v.kind==='truck'&&Math.abs(v.x-m.x)<50&&Math.abs(v.y-m.y)<60){v.cheer=1;if(rnd()<dt*20)parts.push({x:v.x+(rnd()-.5)*40,y:v.y-6,z:30,vx:(rnd()-.5)*30,vy:(rnd()-.5)*20,vz:-10,c:'#bfe6ff',w:1})}}
  for(const s of statics)if(s.dance){s.anim+=dt;s.moving=Math.floor(time*2+s.x)%2===0}
  for(let i=fishes.length-1;i>=0;i--){const f=fishes[i];f.t+=dt;if(f.t>1.1)fishes.splice(i,1)}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=120*dt;if(p.z<=0){if(p.w&&rnd()<.05)puddle(p.x,p.y,2+rnd()*2.5);parts.splice(i,1)}}
  if(parts.length>800)parts.splice(0,parts.length-800);
  for(let i=puddles.length-1;i>=0;i--){puddles[i].life-=dt;if(puddles[i].life<=0)puddles.splice(i,1)}
  for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.life-=dt;f.y-=14*dt;if(f.life<=0)floats.splice(i,1)}
  const nn=findNear();if(nn?.kind!==near?.kind||nn?.label!==near?.label||nn?.s!==near?.s||nn?.n!==near?.n){near=nn;actLabel()}else near=nn;
  checkPhase();
  hudT-=dt;if(hudT<=0){hudT=.25;hud()}
}
let last=performance.now();
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(started)update(dt);else time+=dt;render(started&&!modal?dt:0);if(frame++%6===0)drawMini();requestAnimationFrame(loop)}
applyLang();
if(document.fonts&&document.fonts.load){document.fonts.load('700 11px Padauk').catch(()=>{})}
requestAnimationFrame(loop);

/* test hook for automated checks */
window.__sat={get:()=>({phase,money,pocket,merit,woodIn,waterIn,taste,served,missed,cleanBowls,dirtyHeld,hands:[...hands],near:near&&near.kind,nearLabel:near&&near.label,clock,guests:guests.length,spawned,modal:!!modal,bought,queueing:!!queueing,ruleBreaks,splashed}),
  tp:(x,y)=>{player.x=x;player.y=y},get MENU(){return MENU},bag,cooked,get STOVEDISH(){return STOVEDISH},vehicles,EVENTS,procession,lost,shinbyu,shrine,monStall,mon,speaker,get potHouses(){return potHouses},npcs,splash:()=>splash(),DANCE,get onStage(){return onStage},FUN,chickens,CHARS,player,act:()=>action(),inter,seats,DONORS,guests,setClock:c=>{clock=c},SHOPS,SHOP,QUESTS,qinv,statics,queueShops,setPocket:v=>{pocket=v},setMoney:v=>{money=v},
  findNear:()=>findNear(),setPhase:p=>setPhase(p)};
