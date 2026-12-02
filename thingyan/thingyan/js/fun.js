/* fun.js — optional fun extras: chickens, fish, flowers, thanaka, chinlone and the oozi drum. */
"use strict";
function yardSpot(){return {x:YARDPX.x0+Math.random()*(YARDPX.x1-YARDPX.x0),y:YARDPX.y0+Math.random()*(YARDPX.y1-YARDPX.y0)}}
function updChickens(dt){for(const c of chickens){c.anim+=dt;
  if(c.inYard){c.wait-=dt;if(c.wait<=0){c.wait=1+rnd()*3;const p=yardSpot();c.tx=p.x;c.ty=p.y}const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d>1){const st=Math.min(d,12*dt),nx=c.x+dx/d*st,ny=c.y+dy/d*st;if(!blocked(nx,ny)){c.x=nx;c.y=ny}else{c.tx=c.x;c.ty=c.y}c.dir=dx<0?-1:1}continue}
  const px=player.x-c.x,py=player.y-c.y,pd=Math.hypot(px,py);
  if(pd<(CH.id==='zaw'?15:10)){c.inYard=true;const p=yardSpot();c.x=p.x;c.y=p.y;c.tx=c.x;c.ty=c.y;caught++;say(player,L('ဖမ်းမိပြီ! ','Got one! ')+N(caught,0)+'/'+N(5,0),1.4);blip(1200,.06,'square',.05);blip(900,.1,'triangle',.1,.05);hud();
    if(caught>=5)toast(L('ကြက် ၅ ကောင်လုံး ဖမ်းမိပြီ! ဒေါ်အေးဆီ ပြန်သွားပါ။','All 5 chickens caught! Go back to Daw Aye.'));continue}
  let sp=18;
  if(pd<64){sp=CH.id==='zaw'?52:62;let a=Math.atan2(-py,-px)+Math.sin(time*3+c.x)*.7;for(let k=0;k<7;k++){if(!blocked(c.x+Math.cos(a)*14,c.y+Math.sin(a)*14))break;a+=(k%2?1:-1)*(k+1)*.55}c.tx=c.x+Math.cos(a)*40;c.ty=c.y+Math.sin(a)*40}
  else{c.wait-=dt;if(c.wait<=0){c.wait=.8+rnd()*2.4;c.tx=c.x+ri(-30,30);c.ty=c.y+ri(-24,24)}}
  const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d>1){const st=Math.min(d,sp*dt),nx=c.x+dx/d*st,ny=c.y+dy/d*st;if(!blocked(nx,ny)&&!inYard(nx,ny)){c.x=nx;c.y=ny}else{c.tx=c.x;c.ty=c.y}c.dir=dx<0?-1:1}}}
function openCoop(){openModal({title:L('ဒေါ်အေး ရဲ့ ကြက်ခြံ','Daw Aye’s chicken yard')});
  if(chickQuest===0){body(`<p class="say"><b>${L('ဒေါ်အေး','Daw Aye')}:</b> “${L(`အမလေး ${LL(CH.you)}! ခြံတံခါး ဖွင့်ထားမိလို့ ကြက် ၅ ကောင် ထွက်ပြေးကုန်ပြီ။ ဖမ်းပေးပါလား။ ကြက်တွေ နားကို ပြေးတိုးလိုက်ရင် ဖမ်းမိမယ်။`,`Oh no, ${LL(CH.you)}! I left the gate open and five chickens ran off. Could you catch them? Run right into a chicken to grab it.`)}”</p>`);
    btns([{txt:L('ဖမ်းပေးမယ်','I’ll catch them'),fn:()=>{chickQuest=1;let n=0;for(const c of chickens){if(n>=5)break;c.inYard=false;n++;for(let k=0;k<60;k++){const x=YARDPX.cx+ri(-260,260),y=YARDPX.cy+ri(-170,190);if(!blocked(x,y)&&!inYard(x,y)){c.x=x;c.y=y;c.tx=x;c.ty=y;break}}}closeModal();toast(L('ကြက်တွေ ခြံအပြင်ဘက် ပြန့်ကျဲကုန်ပြီ! လိုက်ဖမ်းပါ။','The chickens have scattered outside the yard! Chase them down.'))}}])}
  else{body(`<p class="say"><b>${L('ဒေါ်အေး','Daw Aye')}:</b> “${L('ကျေးဇူး အများကြီးပဲ။ စတုဒိသာ အတွက် ၁၀,၀၀၀ ကျပ် လှူမယ်။ ကြက်ဥလည်း ထည့်ပေးလိုက်မယ်။','Thank you so much. I’ll give 10,000 kyat to the satuditha, and some eggs too.')}”</p>`);
    chickQuest=2;money+=10000;donated+=10000;addMerit(2,COOP.x,COOP.y-40);sGood();funDone('chicken');btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false)}}
function releaseFish(it){if(fishCD>0)return toast(L('ခဏ စောင့်ပါ။','Wait a moment.'),1.2);fishCD=1.4;fishN++;addMerit(1,it.x,it.y-20);
  for(let i=0;i<3;i++)fishes.push({x:it.x-6+i*6,y:it.y,t:-i*.15,vx:(rnd()-.5)*20});sPour();
  say(player,L('ငါးလေးရေ၊ လွတ်လွတ်လပ်လပ် နေပါ','Swim free, little fish'),1.6);if(fishN>=3)funDone('fish');hud()}
function openFlowers(){openModal({title:L('ဘုရား ပန်းကပ်','Offering at the pagoda')});
  const FL=[['စံပယ်ပန်း','Jasmine'],['ကြာပန်း','Lotus'],['သဇင်ပန်း','Thazin orchids']];
  body(`<p>${L('ဘုရားကို ဘယ်ပန်း ကပ်မလဲ။','Which flowers will you offer?')}</p><div class="choices" id="ch">${FL.map((f,i)=>`<button class="choice" data-i="${i}">${esc(L(...f))}</button>`).join('')}</div>`);btns([],true);
  $('ch').addEventListener('click',e=>{const b=e.target.closest('.choice');if(!b)return;blip(880,.1);step2(FL[+b.dataset.i])});
  function step2(fl){let n=0;body(`<p>${L(fl[0]+' ကပ်ပြီးပြီ။ ဆီမီး ထွန်းပြီး ရှိခိုး သုံးကြိမ် ကန်တော့ပါ။',fl[1]+' offered. Light the oil lamp, then bow three times.')}</p><div class="bigcall" id="bc"></div>`);
    btns([{txt:L('ဆီမီး ထွန်းမယ်','Light the lamp'),fn:()=>{blip(1400,.25,'sine',.06);$('bc').textContent=L('ဆီမီး လင်းပြီ','The lamp is lit');
      btns([{txt:L('ကန်တော့','Bow'),fn:()=>{n++;blip(660+n*110,.4,'sine',.08);$('bc').textContent=L('ကန်တော့ ','Bow ')+N(n,0)+'/'+N(3,0);
        if(n>=3){$('bc').textContent=L('သာဓု သာဓု သာဓု','Sadhu, sadhu, sadhu');addMerit(player.lotus?3:2,47*16,12*16-40);if(player.lotus){player.lotus=false;toast(L('ကြာပန်းလည်း ကပ်လိုက်တယ်။','You offer your lotus too.'),2)}funDone('flowers');btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}}}],true)}}],true)}}
function openThanaka(){openModal({title:L('သနပ်ခါး သွေးခြင်း','Grinding thanaka')});
  const need=(CH.id==='myat'?3.5:6)*Math.PI*2;let acc=0,last=null,done=false,lastKey=null,ang=0;
  body(`<p>${L('သနပ်ခါးတုံးကို ကျောက်ပျဉ်ပေါ်မှာ ဝိုင်းဝိုင်း လှည့်သွေးပါ။ ကျောက်ပျဉ်ပေါ်မှာ စက်ဝိုင်းပုံ ဖိဆွဲပါ (သို့) ← → ကို အလှည့်ကျ နှိပ်ပါ။','Rub the thanaka log round and round on the stone slab. Drag in circles on the slab, or press ← and → in turn.')}</p><canvas id="tc" class="rcv" width="240" height="150" style="max-width:320px"></canvas><div class="track thin"><div class="fill" id="tp"></div></div><div class="feedback" id="fb"></div>`);
  const cv2=$('tc'),g=cv2.getContext('2d');
  const draw=()=>{const k=Math.min(1,acc/need);g.clearRect(0,0,240,150);g.fillStyle='#7d7770';g.beginPath();g.ellipse(120,92,96,48,0,0,6.283);g.fill();g.fillStyle='#a8a29a';g.beginPath();g.ellipse(120,86,92,44,0,0,6.283);g.fill();
    g.fillStyle=`rgba(243,226,168,${.3+k*.7})`;g.beginPath();g.ellipse(120,86,18+50*k,9+25*k,0,0,6.283);g.fill();
    const lx=120+Math.cos(ang)*34,ly=86+Math.sin(ang)*16;g.fillStyle='#c9a26b';g.fillRect(lx-11,ly-50,22,50);g.fillStyle='#8b5a2b';g.fillRect(lx-11,ly-50,4,50);g.fillStyle='#e8cf9a';g.beginPath();g.ellipse(lx,ly,11,5,0,0,6.283);g.fill()};draw();
  const add=d=>{if(done)return;acc+=Math.abs(d);ang+=d;$('tp').style.width=Math.min(1,acc/need)*100+'%';draw();if(Math.random()<.25)noise(.05,700,.08);if(acc>=need)fin()};
  const pos=e=>{const r=cv2.getBoundingClientRect();return Math.atan2(((e.clientY-r.top)/r.height*150-86)*2,(e.clientX-r.left)/r.width*240-120)};
  cv2.addEventListener('pointerdown',e=>{last=pos(e);try{cv2.setPointerCapture(e.pointerId)}catch(_){}});
  cv2.addEventListener('pointermove',e=>{if(last===null)return;const a=pos(e);let d=a-last;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;last=a;if(Math.abs(d)<1.2)add(d)});
  const up=()=>{last=null};cv2.addEventListener('pointerup',up);cv2.addEventListener('pointercancel',up);
  modal.key=k=>{if(k==='arrowleft'||k==='arrowright'){if(k!==lastKey){lastKey=k;add(1.1)}return true}return false};
  btns([],true);
  function fin(){done=true;sGood();fb(L('သနပ်ခါး ချောချောလေး ရပြီ! ဘယ်ပုံ လိမ်းမလဲ။','Smooth thanaka paste! Which style will you wear?'));
    const ST=[['round','ပါးကွက် အဝိုင်း','Round cheek circles'],['leaf','သစ်ရွက်ပုံ','Leaf shapes'],['stripe','မျဉ်းကြောင်း','Stripes']];
    btns(ST.map(([id,m,e])=>({txt:L(m,e),fn:()=>{player.tstyle=id;player.thanaka=true;if(!FUN.thanaka)addMerit(1);funDone('thanaka');
      body(`<p>${L('လှလိုက်တာ! ဧည့်သည်တွေက သင့်ကို ကြည့်ပြီး ပြုံးကြလိမ့်မယ်။ (ဧည့်သည်တွေ ပိုစောင့်နိုင်မယ်)','Looking lovely! Guests will smile at you (and wait a little longer).')}</p>`);btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}})),false)}}
function openChinlone(){openModal({title:L('ခြင်းလုံး','Chinlone')});
  const PARTS=[['ခြေထောက်','Foot'],['ဒူး','Knee'],['ခေါင်း','Head']];const Z=CH.id==='thura'?[.64,.96]:[.74,.93];
  let pos=0,sp=.5,streak=0,need=0,over=false,lock=0;
  body(`<p>${L('ခြင်းလုံး မကျအောင် ကန်ပါ။ ဘောလုံး အစိမ်းရောင်ထဲ ရောက်ရင် ပြထားတဲ့ ကိုယ်အစိတ်အပိုင်းကို နှိပ်ပါ။','Keep the cane ball in the air. When it reaches the green, press the body part shown.')}</p><div class="bigcall" id="cp"></div><div class="track"><div class="zone" style="left:${Z[0]*100}%;width:${(Z[1]-Z[0])*100}%"></div><div class="marker" id="cb" style="width:16px;margin-left:-8px;border-radius:50%;background:#c9a26b"></div></div><div class="feedback" id="fb"></div>`);
  const np=()=>{need=Math.floor(Math.random()*3);$('cp').textContent=L(...PARTS[need])+'!'};np();
  const hit=i=>{if(over||lock>0)return;const inZ=pos>=Z[0]&&pos<=Z[1];
    if(inZ&&i===need){streak++;lock=.12;pos=0;sp=Math.min(1.5,sp*1.07);blip(500+Math.min(streak,20)*30,.08);noise(.04,900,.15);fb(L('ဆက်တိုက် ','Streak ')+N(streak,0));np();
      if(streak>clBest)clBest=streak;const tier=Math.min(5,Math.floor(streak/3));if(tier>clRewarded){addMerit(tier-clRewarded,CL.x,CL.y-30);clRewarded=tier}if(streak===5)funDone('chinlone')}
    else fail(inZ?L('ကိုယ်အစိတ်အပိုင်း မှားသွားတယ်။','Wrong body part.'):L('စောလွန်းတယ်။','Too early.'))};
  function fail(why){over=true;sBad();$('cp').textContent=L('ဘောလုံး ကျသွားပြီ','The ball dropped');
    fb(why+' '+L('ဆက်တိုက် ','Streak ')+N(streak,0)+' · '+L('အကောင်းဆုံး ','Best ')+N(clBest,0));btns([{txt:L('ထပ်ကစားမယ်','Play again'),fn:openChinlone}],true)}
  const fine=matchMedia('(pointer:fine)').matches;
  btns(PARTS.map((p,i)=>({txt:L(...p)+(fine?` (${i+1})`:''),tap:()=>hit(i)})),true);
  modal.key=k=>{const m={'1':0,'2':1,'3':2}[k];if(m===undefined)return false;hit(m);return true};
  modal.tick=dt=>{if(over)return;if(lock>0)lock-=dt;pos+=sp*dt*(.55+pos);$('cb').style.left=Math.min(1,pos)*100+'%';if(pos>1)fail(L('နောက်ကျသွားတယ်။','Too late.'))}}
function openDrum(){openModal({title:L('အိုးစည်ဝိုင်း','The oozi drum band')});if(musicOn){drumMusic=true;setMusic(false)}modal.onClose=()=>{if(drumMusic){drumMusic=false;setMusic(true)}};
  const W=480,H=120,HX=70,SPD=170,WIN=.16*(CH.id==='zaw'?1.4:1);let t=-1.6;
  const pat=[0,1,0,0,1,0,1,1,0,0,1,0,0,1,0,1,0,1,0,1,0,0,1,1];const notes=pat.map((ln,i)=>({t:i*.5,ln,st:0}));for(const i of [6,13,21])notes.push({t:i*.5+.25,ln:0,st:0});notes.sort((a,b)=>a.t-b.t);
  let perf=0,good=0,miss=0,wrong=0,combo=0,done=false;const flash=[0,0];
  body(`<p>${L('အိုးစည် နဲ့ လင်းကွင်းကို စည်းချက်မှန်မှန် တီးပါ။ အဝိုင်းလေးတွေ မျဉ်းပေါ် ရောက်ရင် နှိပ်ပါ။','Play the oozi drum and the cymbals in time. Hit when a note reaches the line.')}</p><canvas id="rc" class="rcv" width="${W}" height="${H}"></canvas><div class="feedback" id="fb"></div>`);
  const g=$('rc').getContext('2d');
  const draw=()=>{g.fillStyle='#f3e3bd';g.fillRect(0,0,W,H);g.font='700 13px Padauk, "Noto Sans Myanmar", sans-serif';g.textBaseline='middle';
    for(let ln=0;ln<2;ln++){const y=32+ln*56;g.fillStyle=ln?'#f0dc98':'#e6c99a';g.fillRect(0,y-20,W,40);g.fillStyle=flash[ln]>0?'#d9a52b':'#7a1f2b';g.fillRect(HX-3,y-22,6,44);g.fillStyle='#7a1f2b';g.textAlign='right';g.fillText(ln?L('လင်းကွင်း','Cymbal'):L('အိုးစည်','Drum'),HX-8,y)}
    for(const n of notes){if(n.st===1||n.st===2)continue;const x=HX+(n.t-t)*SPD;if(x<-20||x>W+20)continue;const y=32+n.ln*56;
      g.fillStyle=n.st===3?'#c9b89a':n.ln?'#d4a017':'#6b3e1f';g.beginPath();g.arc(x,y,13,0,6.283);g.fill();g.fillStyle=n.st===3?'#ddd0b8':n.ln?'#fff0a8':'#a0522d';g.beginPath();g.arc(x,y,6,0,6.283);g.fill()}};draw();
  const hit=ln=>{if(done)return;flash[ln]=.12;if(ln===0){blip(90,.25,'sine',.35);noise(.06,300,.25)}else noise(.18,7000,.12,.4);
    let best=null,bd=9;for(const n of notes)if(!n.st&&n.ln===ln){const d=Math.abs(n.t-t);if(d<bd){bd=d;best=n}}
    if(best&&bd<=WIN){best.st=bd<=WIN*.45?1:2;best.st===1?perf++:good++;combo++;fb((best.st===1?L('အရမ်းကောင်း!','Perfect!'):L('ကောင်းတယ်','Good'))+'  ×'+N(combo,0))}else{combo=0;wrong++;fb(L('စည်းချက် လွဲသွားတယ်','Off the beat'))}};
  btns([{txt:L('အိုးစည် (←)','Drum (←)'),tap:()=>hit(0)},{txt:L('လင်းကွင်း (→)','Cymbal (→)'),tap:()=>hit(1)}],true);
  modal.key=k=>{if(k==='arrowleft'||k==='f'){hit(0);return true}if(k==='arrowright'||k==='j'){hit(1);return true}return false};
  modal.tick=dt=>{if(done)return;t+=dt;for(const n of notes)if(!n.st&&t-n.t>WIN){n.st=3;miss++;combo=0}flash[0]=Math.max(0,flash[0]-dt);flash[1]=Math.max(0,flash[1]-dt);draw();if(t>notes[notes.length-1].t+1)fin()};
  function fin(){done=true;const sc=Math.max(0,(perf+good*.6-wrong*.5)/notes.length),m=sc>=.85?4:sc>=.6?3:sc>=.4?2:1;if(m>drumBest){addMerit(m-drumBest,BAND.x,BAND.y-30);drumBest=m}if(sc>=.6)funDone('drum');
    for(const n of npcs)if(Math.hypot(n.x-BAND.x,n.y-BAND.y)<220)n.happy=3;
    fb(L(`ရလဒ် ${N(Math.round(sc*100),0)}% — အရမ်းကောင်း ${N(perf,0)}၊ ကောင်း ${N(good,0)}၊ လွဲ ${N(miss,0)}`,`Score ${Math.round(sc*100)}%: ${perf} perfect, ${good} good, ${miss} missed`));
    btns([{txt:L('ထပ်တီးမယ်','Play again'),fn:openDrum}],true)}}
