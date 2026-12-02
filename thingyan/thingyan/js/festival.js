/* festival.js — water splashing and its rules, mandat stages, traffic and the 12 Thingyan events. */
"use strict";
const RULEMSG={monk:['ဘုန်းကြီးတွေကို ရေမပက်ရပါ။ သင်္ကြန်မှာ ဘုန်းကြီးတွေကို ရေမစိုအောင် ရှောင်ပေးရတယ်။','Never splash monks. During Thingyan, monks are kept dry.'],
 nun:['သီလရှင်တွေကိုလည်း ရေမပက်ရပါ။ ဘုန်းကြီးတွေလိုပဲ ရေမစိုအောင် ရှောင်ပေးရတယ်။','Never splash the nuns (thilashin) either. Like monks, they are kept dry.'],
 pilgrim:['ဘုရားသွားမယ့် သက်ကြီးကို ရေမပက်ရပါ။ ပန်းနဲ့ ဆွမ်း ကိုင်ထားတယ်။','Don’t splash elders on their way to the pagoda. They’re carrying offerings.']};
function splash(){const hose=hoseT>0;
  if(!hose){if(water<=0){toast(L('ရေဖလား ကုန်ပြီ။ အပြာရောင် ရေစည် (သို့) မြစ်မှာ ပြန်ဖြည့်ပါ။','Your bowl is empty. Refill it at a blue water barrel or the river.'));sBad();return}water--}
  sfxSplash(hose?.22:.4);const f=player.face,Rr=hose?88:splashRange,a0=Math.atan2(f.y,f.x);
  for(let i=0;i<(hose?8:18);i++){const a=a0+(rnd()-.5)*(hose?.5:1),sp=hose?120+rnd()*60:55+rnd()*80;parts.push({x:player.x+f.x*6,y:player.y-1+f.y*3,z:hose?16:10,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,vz:hose?10+rnd()*20:30+rnd()*40,c:rnd()<.5?'#8fd0f5':'#e0f4ff',w:1})}
  const cone=(ox,oy)=>{const vx=ox-player.x,vy=oy-player.y,d=Math.hypot(vx,vy);return d<=Rr&&d>=1&&(vx*f.x+vy*f.y)/d>=(hose?.55:.3)};
  let hits=0;
  for(const n of npcs.concat(procession,specials)){if(!cone(n.x,n.y))continue;
    if(isProtected(n)){if(monkCD<=0){toast(L(...RULEMSG[n.kind]),3.6);loseMerit(1,n.x,n.y-30);ruleBreaks++;monkCD=3;sBad();say(n,L(...pick([['ဟယ်...','Oh dear...'],['ရေမပက်ပါနဲ့ ကလေးရယ်','Please don’t splash, dear']])),1.8)}continue}
    if(n.seated&&n.rally&&n.rally.mode==='kneel')continue;
    if(n.ambush&&!n.soaked)ambushHit(n);
    if(!(n.wet>0)){splashed++;hits++;floats.push({x:n.x,y:n.y-26,s:'+1',life:1,c:'#fff7e3'})}
    n.wet=5;n.happy=1.6;n.wait=Math.max(n.wait||0,.6);if(!hose&&rnd()<.3&&!(n.back>0))n.back=.45+rnd()*.4}
  for(const g of guests){if(!cone(g.x,g.y)||g.state==='walk'||g.state==='leave')continue;if(penCD<=0){penCD=3;toast(L('စားနေတဲ့ ဧည့်သည်ကို ရေမပက်ပါနဲ့!','Don’t splash guests while they’re eating!'),2.5);merit=Math.max(0,merit-1);sBad()}g.pat=Math.max(1,g.pat-8)}
  for(const v of vehicles){if(v.kind==='cart'||v.kind==='wtruck'||v.wait>0||v.splashCD>0||!cone(v.x,v.y-8))continue;v.splashCD=3;const n=v.kind==='truck'?4:v.kind==='trishaw'?2:1;splashed+=n;hits+=n;v.cheer=2;floats.push({x:v.x,y:v.y-44,s:'+'+N(n,0),life:1,c:'#fff7e3'});if(v.event&&!v.bonus){v.bonus=true;addMerit(1,v.x,v.y-54)}}
  if(hits>=3)toast(N(hits,0)+L(' ယောက် တပြိုင်နက် ရေစိုသွားပြီ!',' people splashed at once!'),1.6);
  if(splashed>=20)funDone('splash');hud()}
function splashBack(n){const dx=player.x-n.x,dy=player.y-n.y,d=Math.hypot(dx,dy);if(d>90||onStage)return;setFace(n,dx,dy);
  for(let i=0;i<12;i++){const a=Math.atan2(dy,dx)+(rnd()-.5)*.8,sp=60+rnd()*70;parts.push({x:n.x,y:n.y-1,z:10,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,vz:30+rnd()*30,c:'#bfe6ff',w:1})}
  sfxSplash(.18);if(d<60){player.wet=2.5;if(backCD<=0){toast(L(...pick([['ပြန်ပက်ခံရပြီ! မင်္ဂလာ သင်္ကြန်ပါ!','Splashed back! Happy Thingyan!'],['ရေတွေ စိုရွှဲကုန်ပြီ!','You got soaked!'],['သူငယ်ချင်းက ပြန်ပက်လိုက်တယ်!','A friend splashed you back!']])),1.6);backCD=4}}}
function climb(m){if(m.cd>0){toast(L(`${m.my} ရဲ့ ရေပိုက် ရေပြန်ဖြည့်နေတယ်။ ${N(Math.ceil(m.cd),0)} စက္ကန့် စောင့်ပါ။`,`The hose on ${m.en} is refilling. Try again in ${Math.ceil(m.cd)}s.`));return}
  if(hands.length||dirtyHeld){toast(L('လက်ထဲက ပစ္စည်းတွေ အရင် ချထားပါ။','Put down what you are carrying first.'));return}
  onStage=m;hoseT=9;player.x=m.x;player.y=m.y-12;setFace(player,0,1);m.cd=25;funDone('hose');
  toast(L(`${m.my} ပေါ် တက်ပြီးပြီ။ အောက်က လူတွေကို ရေပိုက်နဲ့ ပက်ပါ!`,`You climbed the ${m.en}. Spray the crowd below!`),2.4);blip(523,.15);blip(784,.2,'triangle',.15,.12);near=null;actLabel();hud()}
function leaveStage(){if(!onStage)return;player.x=onStage.x;player.y=onStage.y+18;onStage=null;hoseT=0;near=null;actLabel();hud()}

/* ---------- traffic ---------- */
const LANES=[];
for(const ry of [18,38,60]){LANES.push({h:1,dir:1,y:(ry+1)*16+13,road:ry});LANES.push({h:1,dir:-1,y:ry*16+12,road:ry})}
for(const rx of [12,34,66,96]){LANES.push({h:0,dir:-1,x:(rx+1)*16+8,road:rx});LANES.push({h:0,dir:1,x:rx*16+8,road:rx})}
const VK={truck:{len:62,sp:34,hy:-40},wtruck:{len:62,sp:24,hy:-40},moto:{len:24,sp:56,hy:-28},bike:{len:22,sp:28,hy:-28},trishaw:{len:32,sp:22,hy:-30},cart:{len:58,sp:13,hy:-34}};
const vehicles=[];
function addVeh(kind,lane,pos,ev){const v={t:'veh',kind,lane,dir:lane.dir,len:VK[kind].len,base:VK[kind].sp*(.85+rnd()*.3),sp:0,x:lane.h?pos:lane.x,y:lane.h?lane.y:pos,var:ri(0,3),wait:0,splashCD:0,cheer:0,stopT:0,honkCD:0,event:ev||null,anim:rnd()*9,headY:VK[kind].hy};v.sp=v.base;vehicles.push(v);return v}
for(const ln of LANES){const n=ln.h?3:1;for(let i=0;i<n;i++)addVeh(ln.h?pick(['truck','moto','moto','bike','trishaw','cart','truck','moto']):'moto',ln,ln.h?ri(0,MW*16):ri(0,MH*16))}
function sHonk(k){if(k==='cart'){blip(180,.2,'sawtooth',.04);return}const f0=k==='truck'||k==='wtruck'?330:k==='moto'?520:880;blip(f0,.12,'square',.05);blip(f0*1.25,.14,'square',.05,.15)}
function updVehicles(dt){const WW=MW*16,HH=MH*16;
  for(let i=vehicles.length-1;i>=0;i--){const v=vehicles[i];v.splashCD-=dt;v.cheer=Math.max(0,v.cheer-dt);v.honkCD-=dt;
    if(v.wait>0){v.wait-=dt;continue}
    const ln=v.lane;
    const ahead=(ox,oy,gap)=>{if(ln.h){const d=(ox-v.x)*v.dir;return d>0&&d<v.len/2+gap&&Math.abs(oy-v.y)<12}const d=(oy-v.y)*v.dir;return d>-4&&d<v.len/2+gap&&Math.abs(ox-v.x)<10};
    let stop=false,byP=false;
    if(!onStage&&ahead(player.x,player.y,14)){stop=true;byP=true}
    if(!stop)for(const p of procession)if(ahead(p.x,p.y,16)){stop=true;break}
    if(!stop)for(const p of shinbyu)if(ahead(p.x,p.y,16)){stop=true;break}
    if(!stop)for(const g of guests)if((g.state==='walk'||g.state==='leave')&&ahead(g.x,g.y,10)){stop=true;break}
    if(!stop)for(const o of vehicles)if(o!==v&&o.lane===ln&&o.wait<=0){const d=ln.h?(o.x-v.x)*v.dir:(o.y-v.y)*v.dir;if(d>0&&d<(v.len+o.len)/2+8){stop=true;break}}
    v.sp+=((stop?0:v.base)-v.sp)*Math.min(1,dt*(stop?8:2));
    if(byP){v.stopT+=dt;if(v.stopT>1&&v.honkCD<=0&&Math.abs(v.x-player.x)<vw){v.honkCD=3.5;sHonk(v.kind);say(v,v.kind==='cart'?L('ဟဲ့... ဖယ်ပါဦး','Hey... make way'):L('ဘီဘီ!','Beep beep!'),1.4)}}else v.stopT=0;
    if(ln.h)v.x+=v.sp*v.dir*dt;else v.y+=v.sp*v.dir*dt;v.anim+=v.sp*dt;
    if(v.kind==='truck'&&v.sp>5&&rnd()<dt*1.5&&Math.abs(v.x-player.x)<vw){for(let k=0;k<6;k++)parts.push({x:v.x-v.dir*14,y:v.y-12,z:18,vx:(rnd()-.5)*50,vy:(rnd()<.5?-1:1)*(20+rnd()*40),vz:10+rnd()*20,c:'#bfe6ff',w:1});if(!onStage&&Math.hypot(player.x-v.x,player.y-v.y)<44)player.wet=2}
    const out=ln.h?(v.x<-90||v.x>WW+90):(v.y<-60||v.y>HH+60);
    if(out){if(v.event){v.event.left=(v.event.left||0)+1;vehicles.splice(i,1);continue}
      v.wait=1+rnd()*7;if(ln.h)v.x=v.dir>0?-70:WW+70;else v.y=v.dir>0?-40:HH+40;v.var=ri(0,3)}}}
function drawVeh(v){const fr=Math.floor(v.anim/4)%2,x=Math.round(v.x),y=Math.round(v.y);
  if(!v.lane.h){ctx.drawImage(S_motoV[v.var][v.dir>0?0:1],x-7,y-26);return}
  const spr=v.kind==='truck'?S_truck[v.var][fr]:v.kind==='wtruck'?S_wtruck[fr]:v.kind==='moto'?S_moto[v.var][fr]:v.kind==='bike'?S_bike[v.var][fr]:v.kind==='trishaw'?S_trishaw[fr]:S_cart[fr];
  ctx.save();ctx.translate(x,0);if(v.dir<0)ctx.scale(-1,1);ctx.drawImage(spr,-(spr.width>>1),y-spr.height+2);
  if(v.kind==='truck'){const by=y-20;for(let k=0;k<4;k++){const px=-27+k*9,up=Math.floor(time*4+k)%2===0||v.cheer>0,col=['#ffffff','#f28ab2','#7ec8e3','#f6d365'][(k+v.var)%4],sk=['#e8b98a','#c68a5a','#d9a06f'][k%3];
      ctx.fillStyle=col;ctx.fillRect(px,by-8,4,6);ctx.fillStyle=sk;ctx.fillRect(px,by-13,4,4);ctx.fillStyle='#1d1b1a';ctx.fillRect(px,by-14,4,2);ctx.fillStyle=sk;
      if(up){ctx.fillRect(px-1,by-17,1,6);ctx.fillRect(px+4,by-17,1,6)}else{ctx.fillRect(px-1,by-8,1,4);ctx.fillRect(px+4,by-8,1,4)}}
    if(v.event&&Math.floor(time*3)%2){ctx.fillStyle='#f5c518';ctx.fillRect(-30,by-22,2,2);ctx.fillRect(-4,by-24,2,2)}}
  ctx.restore()}

/* ---------- festival events ---------- */
const procession=[],specials=[];
let almsGiven=0,ambushT=0,ambushLeft=0,danceDone=false,thagyaRead=false,potsHeld=0,potHouses=[],shrineDone=false,monloneDone=false,eldersDone=false,shinCheered=false;const shinbyu=[];const lost={state:0,kid:null,mom:null,moms:[]};
const DANCE={x:mandats[1].x+46,y:mandats[1].y+16};
function pingTab(){const b=document.querySelector('.tab[data-tab="evl"]');if(b){b.classList.remove('ping');void b.offsetWidth;b.classList.add('ping')}}
function evStart(e){e.state=1;sDing();toast(L('ပွဲစဉ် စပြီ: ','Event starting: ')+L(e.my,e.en),4);pingTab();
  const lane=(road,dir)=>LANES.find(l=>l.h&&l.road===road&&l.dir===dir);
  if(e.id==='alms'){for(let i=0;i<9;i++){const m=person((MW-4)*16+i*20,lane(38,-1).y-2,i>=7?'nun':'monk');m.kid=i===5||i===6;m.offered=false;m.dir='left';m.rev=false;procession.push(m)}
    for(const x of [24,46,62,86])rally(x*16,37*16+12,4,150,'kneel',26)}
  if(e.id==='thagya')rally(speaker.x,speaker.y+40,8,150,'watch',40);
  if(e.id==='buddha')rally(shrine.x+24,shrine.y+30,6,120,'watch',30);
  if(e.id==='parade')for(const x of [20,44,70,90])rally(x*16,37*16+12,4,110,'cheer',30);
  if(e.id==='parade2'||e.id==='wtruck')for(const x of [20,44,70,90])rally(x*16,59*16+12,4,110,'cheer',30);
  if(e.id==='shinbyu')for(const x of [20,44,70])rally(x*16,17*16+12,4,110,'cheer',30);
  if(e.id==='dance')rally(DANCE.x,DANCE.y+26,10,150,'cheer',44);
  if(e.id==='monlone')rally(monStall.x,monStall.y+22,5,120,'watch',26);
  if(e.id==='elders')rally(mon.x,mon.y+56,6,160,'kneel',34);
  if(e.id==='lost'){const k=person(14*16,55*16,'child');k.rev=false;k.bowl=k.gun=false;lost.kid=k;lost.moms=[];
    for(const [x,y,sh,fl,real] of [[52,13,'#f28ab2',true,true],[56,10,'#f28ab2',false,false],[57,14,'#f6d365',true,false],[41,15,'#ffffff',true,false]]){const mo=person(x*16,y*16,'npc');mo.rev=false;mo.bowl=mo.gun=false;mo.bun=true;mo.shirt=sh;mo.flower=fl;mo.dir='down';mo.real=real;if(real)lost.mom=mo;lost.moms.push(mo);specials.push(mo)}
    specials.push(k);lost.state=1;say(k,L('အမေ... အမေ...','Mum... Mum...'),4)}
  if(e.id==='parade'||e.id==='parade2'){const ln=e.id==='parade'?lane(38,1):lane(60,1);e.left=0;e.n=4;for(let i=0;i<4;i++){const v=addVeh('truck',ln,-80-i*110,e);v.var=i%4;v.base=30}}
  if(e.id==='wtruck'){e.left=0;e.n=1;addVeh('wtruck',lane(60,-1),MW*16+80,e)}
  if(e.id==='ambush'){ambushT=45;ambushLeft=0;for(let i=0;i<5;i++)for(let k=0;k<40;k++){const a=rnd()*6.283,x=player.x+Math.cos(a)*130,y=player.y+Math.sin(a)*90;if(!blocked(x,y)){const n=person(x,y,'child');n.ambush=true;n.soaked=false;n.shootT=1+rnd()*2;n.shirt=pick(['#ff6f61','#9be29b','#c9a7ff']);npcs.push(n);ambushLeft++;break}}
    say(player,L('ဟာ! ရေပိုက်သေနတ်နဲ့ ကလေးတွေ!','Uh oh! Kids with water pistols!'),2.5)}
  if(e.id==='dance')for(let i=0;i<6;i++){const sd=person(DANCE.x-36+i*13,DANCE.y+ri(-2,8),'npc');sd.dance=true;sd.evDance=true;statics.push(sd)}
  if(e.id==='thagya'){potHouses=objs.filter(o=>o.t==='house'&&!o.donor).sort((a,b)=>Math.hypot(a.x-50*16,a.y-49*16)-Math.hypot(b.x-50*16,b.y-49*16)).slice(0,3);for(const o of potHouses)o.potTarget=true;say(speaker,L('သင်္ကြန်စာ ဖတ်ကြားပါမည်... လာကြပါ!','The Thingyan proclamation will be read... come and listen!'),5)}
  if(e.id==='shinbyu'){const y=lane(18,1).y-2,x0=-20;const add=(off,kind,o)=>{const q=Object.assign(person(x0+off,y,kind),o||{});q.off=off;q.dir='right';shinbyu.push(q)};
    add(0,'npc',{shirt:'#ffffff',hat:true,short:true,bun:false,dance:true});add(-14,'npc',{shirt:'#ffffff',hat:true,short:true,bun:false,dance:true});
    shinbyu.push({t:'pony',x:x0-38,y,off:-38,anim:0,dir:'right'});
    add(-62,'npc',{tray:true,bun:true,flower:true});add(-76,'npc',{tray:true,bun:true,flower:true});add(-92,'elder',{shirt:'#ffffff'})}
  if(e.id==='elders')for(let i=0;i<3;i++){const el=person(mon.x-30+i*30,mon.y+38,'elder');el.seated=true;el.evElder=true;el.bun=i!==1;el.dir='down';statics.push(el)}
  hud()}
function evEnd(e,ok){if(e.state===2)return;e.state=2;e.ok=e.ok||!!ok;if(e.id==='dance')for(let i=statics.length-1;i>=0;i--)if(statics[i].evDance)statics.splice(i,1);hud()}
function updEvents(dt){
  for(const e of EVENTS)if(e.state===0&&clock>=e.t&&phase>=0&&!ended)evStart(e);
  for(let i=procession.length-1;i>=0;i--){const m=procession[i];if(m.pause>0){m.pause-=dt;m.moving=false;continue}m.x-=15*dt;m.moving=true;m.anim+=dt;if(m.x<-20)procession.splice(i,1)}
  if(EV.alms.state===1&&!procession.length)evEnd(EV.alms,almsGiven>=3);
  if(lost.state===1&&!bubbles.some(b=>b.ent===lost.kid)&&Math.floor(time)%4===0)say(lost.kid,L('အမေ... အမေ...','Mum... Mum...'),2);
  if(lost.state===2){const k=lost.kid,dx=player.x-k.x,dy=player.y-k.y,d=Math.hypot(dx,dy);if(d>150){k.x=player.x-12;k.y=player.y}else if(d>22){const sp=Math.min(d-20,95*dt);move(k,dx/d*sp,dy/d*sp);k.moving=true;k.anim+=dt;setFace(k,dx,dy)}else k.moving=false;
    if(Math.hypot(lost.mom.x-k.x,lost.mom.y-k.y)<44&&!modal)reunite();
    else for(const mo of lost.moms)if(!mo.real&&Math.hypot(mo.x-k.x,mo.y-k.y)<44&&!bubbles.some(b=>b.ent===k)){say(k,L('ဒါ ကျွန်တော့် အမေ မဟုတ်ဘူး...','That’s not my mum...'),2);say(mo,L('အို၊ ငါ့သား မဟုတ်ဘူး ကလေးရယ်','Oh, I’m not your mum, dear'),2.2)}}
  if((lost.state===1||lost.state===2)&&!bubbles.some(b=>b.ent===lost.mom)&&Math.floor(time)%6===0)say(lost.mom,L('ကျွန်မ သား ဘယ်ရောက်သွားလဲ...','Where has my son gone...'),2.5);
  for(const id of ['parade','parade2','wtruck']){const e=EV[id];if(e.state===1&&e.left>=e.n)evEnd(e,id!=='wtruck'?vehicles.every(v=>v.event!==e)&&e.ok:e.ok)}
  for(const v of vehicles){if(v.event&&v.bonus&&v.event.id!=='wtruck')v.event.ok=true;
    if(v.kind==='wtruck'&&v.wait<=0){if(rnd()<dt*25)parts.push({x:v.x-v.dir*30,y:v.y-16,z:24,vx:(rnd()-.5)*90,vy:(rnd()-.5)*70,vz:20+rnd()*30,c:'#bfe6ff',w:1});
      for(const n of npcs)if(Math.abs(n.x-v.x)<70&&Math.abs(n.y-v.y)<50){n.wet=4;n.happy=1.5}
      if(Math.abs(player.x-v.x)<70&&Math.abs(player.y-v.y)<50){player.wet=3;if(water<MAXW){water=MAXW;toast(L('ရေကားက ရေဖလားကို ဖြည့်ပေးလိုက်တယ်!','The water truck filled your bowl!'),2);hud()}if(!v.bonus){v.bonus=true;addMerit(1,player.x,player.y-30);EV.wtruck.ok=true}}}}
  if(EV.ambush.state===1){ambushT-=dt;if(ambushLeft<=0){addMerit(3);toast(L('ကလေးတွေနဲ့ ရေပက်ပွဲမှာ အနိုင်ရပြီ!','You won the water fight against the kids!'),3);evEnd(EV.ambush,true)}
    else if(ambushT<=0){for(const n of npcs)if(n.ambush){n.ambush=false;n.soaked=true;say(n,L('နောက်မှ ပြန်လာမယ်!','We’ll be back!'),2)}toast(L('ကလေးတွေ ပြေးသွားပြီ။','The kids ran off.'),2.5);evEnd(EV.ambush,false)}}
  if(EV.dance.state===1&&clock>EV.dance.t+150&&!danceDone)evEnd(EV.dance,false);
  for(const e of EVENTS)if(e.state===1&&e.dur&&clock>e.t+e.dur)evEnd(e,false);
  if(EV.thagya.state===1&&!thagyaRead&&!bubbles.some(b=>b.ent===speaker)&&Math.floor(time)%6===0)say(speaker,L('သင်္ကြန်စာ လာနားထောင်ကြပါ!','Come and hear the Thingyan proclamation!'),3);
  if(shinbyu.length){const lead=shinbyu[0];const blockedP=!onStage&&player.x>lead.x&&player.x-lead.x<18&&Math.abs(player.y-lead.y)<12;
    for(const m of shinbyu){if(!blockedP){m.x+=13*dt;m.anim+=dt}m.moving=!blockedP}
    if(shinbyu[shinbyu.length-1].x>MW*16+40){shinbyu.length=0;evEnd(EV.shinbyu,shinCheered)}}}
function placePot(o){o.pot=true;potsHeld--;addMerit(1,o.x,o.y-50);blip(880,.1);say(player,L('သိကြားမင်း ကြွပါ','Welcome, Thagya Min'),1.5);
  if(potsHeld<=0){toast(L('ပန်းအိုး ၃ အိုးလုံး တင်ပြီးပြီ။ သိကြားမင်းကို ကြိုဆိုပြီးပြီ!','All 3 flower pots are out. Thagya Min is welcomed!'),3);evEnd(EV.thagya,true)}hud()}
function openCrier(){thagyaRead=true;potsHeld=3;openModal({title:L('သင်္ကြန်စာ','The Thingyan proclamation')});
  body(`<p class="say">“${L('ယခုနှစ် သိကြားမင်းသည် ဆင်ဖြူတော်ကို စီး၍ ရေအိုးကို ကိုင်ဆောင်လျက် လူ့ပြည်သို့ ဆင်းသက်တော်မူမည်။ ရေအိုး ကိုင်ဆောင်သဖြင့် မိုးရေ ပေါများ၍ ကောက်ပဲသီးနှံ ဖြစ်ထွန်းမည်။','This year Thagya Min descends to the human world riding a white elephant and holding a water pot. Because he carries water, the rains will be plentiful and the harvest good.')}”</p>
    <p>${L('သိကြားမင်းကို ကြိုဆိုဖို့ သပြေခက်နဲ့ ပိတောက်ပန်း ထိုးထားတဲ့ ပန်းအိုး ၃ အိုးကို ကြယ်ပြထားတဲ့ အိမ် ၃ အိမ်ရှေ့မှာ တင်ပေးပါ။','To welcome Thagya Min, put these 3 pots of thabyay sprigs and padauk flowers in front of the 3 houses marked with a star.')}</p>`);
  btns([{txt:L('ပန်းအိုး ယူမယ်','Take the pots'),fn:closeModal}],false);hud()}
function cheerShin(){shinCheered=true;EV.shinbyu.ok=true;addMerit(2,player.x,player.y-30);sGood();const par=shinbyu.find(m=>m.tray);if(par)say(par,L('သာဓု သာဓု သာဓု','Sadhu, sadhu, sadhu'),2.5);
  toast(L('ရှင်လောင်းလေးကို ပန်းကုံး စွပ်ပေးလိုက်တယ်။ ရှင်ပြုပွဲ အောင်မြင်ပါစေ!','You put a garland on the young novice-to-be. May his shinbyu go well!'),3)}
function pourGame(cfg){let fill=0,hold=false,done=0,spill=0;
  body(`<p>${cfg.intro}</p><div class="track"><div class="zone" style="left:${cfg.zone[0]*100}%;width:${(cfg.zone[1]-cfg.zone[0])*100}%"></div><div class="fill" id="pf" style="background:#7cc3f0"></div></div><div class="feedback" id="fb"></div>`);
  const release=()=>{if(!hold)return;hold=false;if(fill>=cfg.zone[0]&&fill<=cfg.zone[1]){done++;sPour();fb(L('ဖြည်းဖြည်းလေး၊ ကောင်းတယ်! ','Gently, well done! ')+N(done,0)+'/'+N(cfg.rounds,0));fill=0;if(done>=cfg.rounds){modal.tick=null;modal.space=null;cfg.onWin(spill)}}else if(fill<cfg.zone[0])fb(L('နည်းနည်း ထပ်လောင်းပါ။','A little more. Hold again.'))};
  btns([{txt:L('လောင်း (ဖိထား)','Pour (hold)'),hold:d=>{if(d)hold=true;else release()}}],true);
  modal.space=d=>{if(d)hold=true;else release()};
  modal.tick=dt=>{if(hold){fill+=dt*.42;if(fill>1){hold=false;fill=0;spill++;sBad();fb(L('ရေတွေ လျှံကျသွားပြီ! ဖြည်းဖြည်း။','It overflowed! Gently.'))}}const el=$('pf');if(el)el.style.width=Math.min(1,fill)*100+'%'}}
function openShrine(){openModal({title:L('ဗုဒ္ဓဆင်းတုတော် ရေသပ္ပာယ်','Bathing the Buddha image')});
  pourGame({intro:L('ရေမွှေး ရောထားတဲ့ ရေကို ဆင်းတုတော်ပေါ် ဖြည်းဖြည်း လောင်းပါ။ “လောင်း” ကို ဖိထားပြီး အစိမ်းရောင် ရောက်ရင် လွှတ်ပါ။ (၃ ကြိမ်)','Pour scented water gently over the Buddha image. Hold “Pour” and let go in the green. (3 times)'),zone:[.55,.8],rounds:3,
    onWin:()=>{shrineDone=true;addMerit(3,shrine.x,shrine.y-40);evEnd(EV.buddha,true);body(`<p class="say">${L('ဆင်းတုတော်ကို ရေသပ္ပာယ်ပြီး နှစ်သစ်အတွက် ဆုတောင်းလိုက်တယ်။ သာဓု သာဓု သာဓု။','You bathed the image and made a wish for the new year. Sadhu, sadhu, sadhu.')}</p>`);btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}})}
function openElders(){openModal({title:L('သက်ကြီးဝါကြီး ကန်တော့ပွဲ','Paying respect to the elders')});let n=0;const me=modal;
  body(`<p>${L('နှစ်သစ်မှာ သက်ကြီးဝါကြီးတွေကို ကန်တော့ပြီး ခေါင်းလျှော်ပေးကြတယ်။ အရင်ဆုံး ရှိခိုး ၃ ကြိမ် ကန်တော့ပါ။','At the new year, people pay respect to their elders and wash their hair. First, bow three times.')}</p><div class="bigcall" id="bc"></div>`);
  btns([{txt:L('ကန်တော့','Bow'),fn:()=>{if(n>=3)return;n++;blip(660+n*110,.4,'sine',.08);$('bc').textContent=L('ကန်တော့ ','Bow ')+N(n,0)+'/'+N(3,0);if(n>=3)setTimeout(wash,500)}}],true);
  function wash(){if(modal!==me)return;pourGame({intro:L('ကင်ပွန်းရည်နဲ့ အဘွားတွေရဲ့ ဆံပင်ကို ဖြည်းဖြည်း လျှော်ပေးပါ။ (၂ ကြိမ်)','Wash the grandmothers’ hair gently with kinpun soap-pod water. (2 times)'),zone:[.6,.84],rounds:2,
    onWin:()=>{eldersDone=true;addMerit(3,mon.x,mon.y);evEnd(EV.elders,true);for(const el of statics)if(el.evElder)el.happy=3;
      body(`<p class="say"><b>${L('အဘွား','Grandmother')}:</b> “${L('ကျန်းမာ ချမ်းသာ ပါစေ ကလေးရယ်။ နှစ်သစ်မှာ ကံကောင်းပါစေ။','May you be healthy and happy, dear. Good luck in the new year.')}”</p>`);btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false)}})}}
function openMonlone(){openModal({title:L('မုန့်လုံးရေပေါ်','Mont lone yay paw')});let round=0,ok=0,pos=0,dir=1,sp=.9,lock=0,zone=[0,0];
  body(`<p>${L('ကောက်ညှင်းမုန့်ထဲမှာ ထန်းလျက်ခဲလေး ထည့်ပြီး လုံးပါ။ အမှတ် အစိမ်းထဲ ရောက်မှ “လုံး” ကို နှိပ်ပါ။ (၅ လုံး)','Wrap a lump of jaggery inside the sticky-rice dough. Press “Roll” when the marker is in the green. (5 balls)')}</p><div class="track"><div class="zone" id="rz"></div><div class="marker" id="rm"></div></div><div class="feedback" id="fb"></div>`);
  const nz=()=>{const w=Math.max(.1,.26-round*.035),c=.15+rnd()*.7;zone=[Math.max(0,c-w/2),Math.min(1,c+w/2)];$('rz').style.left=zone[0]*100+'%';$('rz').style.width=(zone[1]-zone[0])*100+'%'};nz();
  const tap=()=>{if(round>=5||lock>0)return;const hit=pos>=zone[0]&&pos<=zone[1];round++;lock=.3;sp+=.2;if(hit){ok++;sGood()}else sBad();
    fb((hit?L('လုံးလုံးလေး ရပြီ!','Nice and round!'):L('ထန်းလျက် ထွက်ကျသွားပြီ။','The jaggery leaked out.'))+'  '+N(ok,0)+'/'+N(round,0));if(round<5)nz();else fin()};
  btns([{txt:L('လုံး!','Roll!'),tap}]);modal.space=d=>{if(d)tap()};
  modal.tick=dt=>{if(lock>0)lock-=dt;if(round>=5)return;pos+=dir*sp*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}$('rm').style.left=pos*100+'%'};
  function fin(){modal.tick=null;modal.space=null;monloneDone=true;addMerit(Math.min(3,Math.max(1,ok-1)),monStall.x,monStall.y-40);evEnd(EV.monlone,ok>=3);
    body(`<p>${L(`မုန့်လုံး ${N(ok,0)} လုံးကို ရေနွေးအိုးထဲ ထည့်ပြုတ်လိုက်တယ်။ ရေပေါ် ပေါ်လာရင် ကျက်ပြီ!`,`You dropped ${ok} rice balls into the boiling water. When they float, they’re done!`)}</p><p class="say">${L('တစ်လုံးထဲမှာ ငရုတ်သီး ထည့်ထားတယ်... သူငယ်ချင်း တစ်ယောက် စားမိပြီး ပါးစပ် ပူသွားလို့ အားလုံး ဝိုင်းရယ်ကြတယ်။ သင်္ကြန် နောက်ပြောင်မှုလေးပေါ့!','One ball had a chili hidden inside... a friend bit into it and everyone burst out laughing. A classic Thingyan prank!')}</p>`);btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}}
function drawPony(o){const x=Math.round(o.x),y=Math.round(o.y),b=Math.floor(o.anim*6)%2;const F=(a,c,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x+a,y+c,w,h)};
  F(-10,-1,22,2,'rgba(0,0,0,.2)');F(-9,-14,16,7,'#f0ebe2');F(5,-20,5,8,'#f0ebe2');F(8,-18,4,3,'#f0ebe2');F(9,-17,1,1,'#222');F(5,-21,2,2,'#e0d8c8');F(4,-20,1,6,'#d9d2c4');
  F(-8,-7,2,6-b*2,'#d9d2c4');F(-3,-7,2,4+b*2,'#d9d2c4');F(2,-7,2,6-b*2,'#d9d2c4');F(5,-7,2,4+b*2,'#d9d2c4');F(-11,-13,2,6,'#d9d2c4');
  F(-6,-15,10,6,'#b3242c');F(-6,-15,10,1,'#f2cf5b');F(-6,-10,10,1,'#f2cf5b');
  F(-3,-24,6,9,'#f2cf5b');F(-3,-16,6,3,'#b3242c');F(-2,-30,5,6,'#e8b98a');F(-2,-31,5,1,'#f2cf5b');F(-1,-34,3,3,'#f2cf5b');F(0,-36,1,2,'#fff0a8');F(-1,-28,1,1,'#2a1a10');F(2,-28,1,1,'#2a1a10');F(-2,-26,1,1,'#f3e2a8');F(2,-26,1,1,'#f3e2a8');
  F(6,-46,1,30,'#6b3e1f');for(let r=0;r<5;r++)F(-6+r,-48+r,24-r*2,1,r%2?'#f2cf5b':'#d4a017');F(-6,-44,24,1,'#b8860b');for(let i=0;i<6;i++)F(-6+i*4,-43,1,2,'#f2cf5b')}
function ambushMove(n,dt){const dx=player.x-n.x,dy=player.y-n.y,d=Math.hypot(dx,dy);setFace(n,dx,dy);if(d>40){const sp=40*dt;move(n,dx/d*sp,dy/d*sp);n.moving=true;n.anim+=dt}else n.moving=false;
  n.shootT-=dt;if(n.shootT<=0&&d<90&&!onStage){n.shootT=1.4+rnd()*1.2;for(let i=0;i<6;i++){const a=Math.atan2(dy,dx)+(rnd()-.5)*.25,sp=110+rnd()*40;parts.push({x:n.x,y:n.y-6,z:8,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,vz:12+rnd()*10,c:'#9fd5ff',w:1})}noise(.12,2200,.08);player.wet=2.5}}
function ambushHit(n){n.soaked=true;n.ambush=false;ambushLeft--;say(n,L('ရှုံးပြီ ရှုံးပြီ!','You got me!'),1.8);n.happy=2;n.hx=n.x;n.hy=n.y;retarget(n);hud()}
function offerAlms(m){m.offered=true;m.pause=1.2;almsGiven++;addMerit(1,m.x,m.y-30);blip(660,.12,'sine',.1);say(player,L('ဆွမ်းလောင်းပါတယ် ဘုရား','Please accept this rice, venerable sir'),1.6);setTimeout(()=>say(m,L('ကျန်းမာပါစေ','May you be well'),1.6),500);if(almsGiven>=3)EV.alms.ok=true;hud()}
function helpKid(){openModal({title:L('ငိုနေတဲ့ ကလေး','A crying child')});
  const kc=CH.id==='khin'?L('အို၊ မနှင်းရဲ့ သားလေးပဲ။ ','Oh, you’re Ma Hnin’s boy! '):CH.id==='zaw'?L('ငါလည်း ကလေးပဲ၊ မကြောက်နဲ့။ ','I’m a kid too, don’t be scared. '):'';
  body(`<p class="say"><b>${L('ကလေး','The child')}:</b> “${L('အမေ့ကို ရှာမတွေ့ဘူး... အမေက ဘုရားမှာ ပန်း ဝယ်မယ်လို့ ပြောတယ်။ အမေက ပန်းရောင် အင်္ကျီ ဝတ်ထားပြီး ခေါင်းမှာ ပိတောက်ပန်း ပန်ထားတယ်။','I can’t find my mum... She said she was buying flowers at the pagoda. She’s wearing a pink blouse and a yellow padauk flower in her hair.')}”</p>${kc?`<p class="say"><b>${esc(L(CH.my,CH.en))}:</b> “${esc(kc)}”</p>`:''}<p>${L('ကလေးကို စေတီဆီ ခေါ်သွားပြီး အမေ အမှန်ကို ရှာပေးပါ။ ပန်းရောင် အင်္ကျီ ဝတ်တဲ့သူ တစ်ယောက်ထက် ပိုရှိတယ်နော်!','Take him to the pagoda and find the right mother. More than one woman there is wearing pink!')}</p>`);
  btns([{txt:L('လိုက်ခဲ့နော်','Come with me'),fn:()=>{lost.state=2;closeModal();say(lost.kid,L('ဟုတ်ကဲ့','Okay'),1.5)}}],false)}
function reunite(){lost.state=3;const k=lost.kid,mo=lost.mom;openModal({title:L('အမေနဲ့ ပြန်တွေ့ပြီ','Back with Mum')});
  body(`<p class="say"><b>${L('အမေ','His mother')}:</b> “${L('ကျေးဇူး အများကြီးပဲ! စတုဒိသာ အတွက် ၈,၀၀၀ ကျပ် လှူမယ်။','Thank you so much! I’ll give 8,000 kyat to the satuditha.')}”</p>`);money+=8000;donated+=8000;addMerit(3,mo.x,mo.y-30);sGood();
  btns([{txt:L('သာဓု','Sadhu'),fn:()=>{closeModal();for(const pp of [k,...lost.moms]){const i=specials.indexOf(pp);if(i>=0)specials.splice(i,1);pp.hx=pp.x;pp.hy=pp.y;pp.rad=60;pp.happy=pp===k||pp===mo?3:0;npcs.push(pp)}evEnd(EV.lost,true)}}],false)}
function openDance(){openModal({title:L('သင်္ကြန် အက ပြိုင်ပွဲ','Thingyan dance contest')});
  const MV=[['←','ဘယ်','Left'],['↑','လက်မြှောက်','Hands up'],['→','ညာ','Right'],['↓','ထိုင်','Crouch']],KEY={arrowleft:0,arrowup:1,arrowright:2,arrowdown:3};
  let round=0,seq=[],inp=0,showing=true,score=0;const me=modal;
  body(`<p>${L('အကဆရာ ကပြတဲ့ အကအကွက်တွေကို မှတ်ပြီး အစဉ်လိုက် ပြန်ကပါ။ အဆင့် ၄ ဆင့်။','Watch the dance teacher’s moves, then repeat them in order. Four rounds.')}</p><div class="bigcall" id="dc" style="font-size:34px"></div><div class="feedback" id="fb"></div>`);
  const press=i=>{if(showing||round>=4||modal!==me)return;blip(440+i*110,.1);$('dc').textContent=MV[i][0];
    if(i===seq[inp]){inp++;if(inp===seq.length){score++;sGood();fb(L('မှန်တယ်!','Correct!'));round++;showing=true;setTimeout(next,700)}}
    else{sBad();fb(L('အကွက် မှားသွားတယ်။','Wrong move.'));round++;showing=true;setTimeout(next,900)}};
  function next(){if(modal!==me)return;if(round>=4)return fin();seq=Array.from({length:3+round},()=>Math.floor(Math.random()*4));inp=0;showing=true;fb(L('အဆင့် ','Round ')+N(round+1,0)+' · '+L('ကြည့်ထားပါ...','watch...'));
    seq.forEach((m,i)=>{setTimeout(()=>{if(modal!==me)return;$('dc').textContent=MV[m][0]+' '+L(MV[m][1],MV[m][2]);blip(330+m*110,.15,'triangle',.08)},i*700+300);setTimeout(()=>{if(modal===me)$('dc').textContent=''},i*700+800)});
    setTimeout(()=>{if(modal!==me)return;showing=false;fb(L('အခု သင့်အလှည့်!','Your turn!'))},seq.length*700+400)}
  btns(MV.map((m,i)=>({txt:m[0]+' '+L(m[1],m[2]),tap:()=>press(i)})),true);
  modal.key=k=>{if(k in KEY){press(KEY[k]);return true}return false};
  function fin(){danceDone=true;const prize=score===4;addMerit(prize?4:Math.max(1,score),DANCE.x,DANCE.y-40);if(prize){money+=10000;donated+=10000}
    body(`<p class="bigcall">${prize?L('ပထမဆု!','First prize!'):N(score,0)+'/'+N(4,0)}</p><p>${prize?L('ဒိုင်လူကြီးတွေက ပထမဆု ၁၀,၀၀၀ ကျပ် ပေးတယ်။ စတုဒိသာ အတွက် လှူလိုက်တယ်။','The judges award first prize: 10,000 kyat, which you donate to the satuditha.'):L('ပရိသတ်တွေ လက်ခုပ်တီးကြတယ်!','The crowd applauds!')}</p>`);
    for(const sd of statics)if(sd.evDance)sd.happy=3;evEnd(EV.dance,score>=3);btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}
  setTimeout(next,600)}
function eventNear(test){
  for(const m of procession)if(!m.offered)test({kind:'alms',x:m.x,y:m.y,r:24,m,act:()=>offerAlms(m),labelFn:()=>L('ဆွမ်းလောင်းမယ်','Offer rice')});
  if(EV.thagya.state===1&&!thagyaRead)test({kind:'crier',x:speaker.x,y:speaker.y+14,r:28,act:openCrier,labelFn:()=>L('သင်္ကြန်စာ ဖတ်မယ်','Read the proclamation')});
  if(potsHeld>0)for(const o of potHouses)if(!o.pot)test({kind:'fpot',x:o.x,y:o.y+12,r:30,o,act:()=>placePot(o),labelFn:()=>L('ပန်းအိုး တင်မယ်','Place flower pot')});
  if(EV.buddha.state===1&&!shrineDone)test({kind:'shrine',x:shrine.x,y:shrine.y+12,r:26,act:openShrine,labelFn:()=>L('ရေသပ္ပာယ်မယ်','Bathe the image')});
  if(EV.monlone.state===1&&!monloneDone)test({kind:'monlone',x:monStall.x,y:monStall.y+8,r:26,act:openMonlone,labelFn:()=>L('မုန့်လုံး လုပ်မယ်','Make rice balls')});
  if(EV.elders.state===1&&!eldersDone)test({kind:'elders',x:mon.x,y:mon.y+30,r:36,act:openElders,labelFn:()=>L('ကန်တော့မယ်','Pay respect')});
  if(!shinCheered)for(const m of shinbyu)test({kind:'shin',x:m.x,y:m.y,r:26,act:cheerShin,labelFn:()=>L('ပန်းကုံး ပေးမယ်','Give a garland')});
  if(lost.state===1)test({kind:'kid',x:lost.kid.x,y:lost.kid.y,r:22,act:helpKid,labelFn:()=>L('ကလေးကို ကူမယ်','Help the child')});
  if(EV.dance.state===1&&!danceDone)test({kind:'dance',x:DANCE.x,y:DANCE.y,r:30,act:openDance,labelFn:()=>L('အကပြိုင်ပွဲ ဝင်မယ်','Join the dance contest')});
}
