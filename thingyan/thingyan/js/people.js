/* people.js — villagers, the player, chickens, market queues and how NPCs join the festival. */
"use strict";
const shirts=['#ffffff','#f6d365','#7ec8e3','#f28ab2','#9be29b','#ffb36b','#c9a7ff','#ff6f61'];
const longyis=['#2f6f4f','#7a3b69','#2c4a7a','#8a4b2a','#5a2d82','#1f6b75','#a83a3a','#3b5d2a'];
const skins=['#e8b98a','#d9a06f','#c68a5a','#f0c9a0'];
const ROBE={monk:['#8b2a2a','#8b2a2a'],nun:['#f2a7b8','#e88aa6']};
function person(x,y,kind,home){const robed=kind==='monk'||kind==='nun',old=kind==='elder'||kind==='pilgrim';
  const p={x,y,hx:home?home.x:x,hy:home?home.y:y,rad:home?home.r:110,tx:x,ty:y,wait:rnd()*2,kind,
  shirt:robed?ROBE[kind][0]:kind==='pilgrim'?'#f5f0e1':pick(shirts),longyi:robed?ROBE[kind][1]:pick(longyis),skin:pick(skins),hair:old?'#e6e6e6':'#1d1b1a',
  flower:!robed&&rnd()<.4,thanaka:!robed&&rnd()<.6,bun:!robed&&rnd()<.35,dir:'down',face:{x:0,y:1},anim:rnd()*9,moving:false,happy:0,greeted:false,splCD:2+rnd()*6};
  if(kind==='npc'||kind==='child'){p.rev=rnd()<.75;if(p.rev){if(rnd()<.35)p.gun=true;else p.bowl=true}}
  if(kind==='pilgrim')p.offering=true;
  return p}
const isProtected=n=>n.kind==='monk'||n.kind==='nun'||n.kind==='pilgrim';
function move(c,dx,dy){let hit=false;if(dx){if(!blocked(c.x+dx,c.y))c.x+=dx;else hit=true}if(dy){if(!blocked(c.x,c.y+dy))c.y+=dy;else hit=true}return hit}
function setFace(c,dx,dy){const d=Math.hypot(dx,dy);if(d<.001)return;c.face={x:dx/d,y:dy/d};c.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}

/* ---------- player ---------- */
let CH=CHARS[0];
const player={x:49*16,y:47*16,kind:'player',dir:'down',face:{x:0,y:1},anim:0,moving:false,happy:0};
function setChar(c){CH=c;for(const k of ['flower','thanaka','bun','hat','short','kid','tstyle'])player[k]=undefined;Object.assign(player,c.look)}
setChar(CHARS[0]);

/* ---------- fixed villagers ---------- */
for(const s of SHOPS){const k=person(s.seller[0],s.seller[1],'npc');k.rev=false;k.bowl=k.gun=false;k.keeper=s;if(s.sit)k.seated=true;if(s.kind==='shop')k.dir='down';statics.push(k);s.keeperP=k}
for(const [x,y,sit] of sellerAt){const s=person(x,y,rnd()<.3?'elder':'npc');s.rev=false;s.bowl=s.gun=false;if(sit)s.seated=true;statics.push(s)}
for(const [x,y] of clPlayers){const s=person(x,y,'npc');s.rev=false;s.bowl=s.gun=false;s.shirt=pick(['#f5f0e1','#ffffff','#f6d365']);s.hat=rnd()<.5;s.short=true;s.bun=false;s.flower=false;s.dir=x<CL.x?'right':'left';statics.push(s)}
for(const dx of [-26,0,26]){const s=person(BAND.x+dx,BAND.y+(dx?10:6),'npc');s.rev=false;s.bowl=s.gun=false;s.dance=!!dx;s.shirt=dx?'#f28ab2':'#ffffff';statics.push(s)}
const dawAye=person(COOP.x-34,COOP.y-2,'elder');dawAye.bun=true;dawAye.dir='right';statics.push(dawAye);
const fisher=person(PIER.x-26,PIER.y-10,'npc');fisher.hat=true;fisher.short=true;fisher.rev=false;fisher.bowl=false;fisher.gun=false;statics.push(fisher);

/* chickens: 12 live in the big yard */
const chickens=[];for(let i=0;i<12;i++){const x=YARDPX.x0+rnd()*(YARDPX.x1-YARDPX.x0),y=YARDPX.y0+rnd()*(YARDPX.y1-YARDPX.y0);
  chickens.push({t:'chick',x,y,tx:x,ty:y,wait:rnd()*2,inYard:true,c:pick(['#f5f0e1','#b5651d','#f5f0e1','#2a2420','#d9a066']),dir:1,anim:rnd()*5})}
const fishes=[];

/* ---------- wandering villagers ---------- */
const npcs=[];
for(let i=0;i<5;i++){const x=mon.x+ri(-50,50),y=mon.y+ri(20,34);if(!blocked(x,y))npcs.push(person(x,y,'monk',{x:mon.x,y:mon.y+28,r:46}))}
for(let i=0;i<4;i++){const x=40*16+ri(-30,30),y=20*16+ri(0,30);if(!blocked(x,y))npcs.push(person(x,y,'nun',{x:44*16,y:21*16,r:120}))}
/* market shoppers: the market is meant to be packed */
for(let i=0;i<34;i++){for(let k=0;k<20;k++){const x=ri(MARKET.x0+8,MARKET.x1-8),y=ri(MARKET.y0+40,MARKET.y1-8);if(blocked(x,y))continue;
  const n=person(x,y,rnd()<.2?'elder':rnd()<.15?'child':'npc',{x:MARKET.cx,y:MARKET.cy,r:200});n.shopper=true;n.basket=rnd()<.55;if(n.basket){n.bowl=n.gun=false}npcs.push(n);break}}
let tries=0;while(npcs.length<120&&tries++<4000){const [tx,ty]=pick(roadTiles);const x=tx*16+8,y=ty*16+10;if(blocked(x,y)||inMarket(x,y))continue;npcs.push(person(x,y,rnd()<.14?'elder':(rnd()<.14?'child':'npc')))}
function retarget(n){
  if(n.rally){const a=rnd()*6.283,r=n.rally.r*Math.sqrt(rnd());const x=n.rally.x+Math.cos(a)*r,y=n.rally.y+Math.sin(a)*r*.6;if(!blocked(x,y)){n.tx=x;n.ty=y;return}}
  if(n.shopper&&rnd()<.6){const s=pick(SHOPS.filter(s=>s.ix<MARKET.x1&&s.iy<MARKET.y1&&(s.kind!=='shop')));const x=s.ix+ri(-14,14),y=s.iy+ri(2,10);if(!blocked(x,y)){n.tx=x;n.ty=y;n.browse=true;return}}
  for(let i=0;i<6;i++){const x=n.hx+(rnd()*2-1)*n.rad,y=n.hy+(rnd()*2-1)*n.rad;if(!blocked(x,y)&&!inPavilion(x,y)&&!inYard(x,y)){n.tx=x;n.ty=y;return}}n.tx=n.x;n.ty=n.y}

/* ---------- pilgrims: elders walking to the pagoda with offerings (never splash them) ---------- */
function spawnPilgrim(){const north=rnd()<.35;const y=north?18*16+6:38*16+6;let x=ri(6,100)*16;if(Math.abs(x-47.5*16)<60)x+=200;
  const p=person(x,y,'pilgrim');p.path=north?[{x:47.5*16,y},{x:PAGODA_DOOR.x,y:PAGODA_DOOR.y}]:[{x:47.5*16,y},{x:47.5*16,y:16*16},{x:PAGODA_DOOR.x,y:PAGODA_DOOR.y}];
  p.bun=true;p.flower=false;npcs.push(p);return p}
for(let i=0;i<6;i++){const p=spawnPilgrim();const k=rnd();p.x+=(p.path[0].x-p.x)*k}
let pilgrimT=4;

/* ---------- market queues ---------- */
let queueing=null;
function qPos(s,i){return {x:s.ix+(i%2?3:-3),y:s.iy+6+i*12}}
for(const s of queueShops){s.queue=[];s.qT=5+rnd()*4;for(let i=0;i<3;i++){const p=qPos(s,i);const n=person(p.x,p.y,rnd()<.3?'elder':'npc');n.inQ=s;n.dir='up';n.basket=true;n.bowl=n.gun=false;n.rev=false;s.queue.push(n)}}
function updQueues(dt){
  for(const s of queueShops){s.qT-=dt*(queueing&&queueing.s===s?3:1);
    if(s.qT<=0){s.qT=queueing&&queueing.s===s?7:6+rnd()*5;const f=s.queue[0];
      if(f===player){openShopNow(s);continue}
      if(f){s.queue.shift();f.inQ=null;f.shopper=true;f.hx=MARKET.cx;f.hy=MARKET.cy;f.rad=200;f.happy=1;retarget(f);npcs.push(f);if(nearCam(f))say(f,L(...pick([['ရပြီ၊ ကျေးဇူးပဲ','Got it, thanks'],['နောက်တစ်ယောက်','Next!']])),1.4)}
      if(s.queue.length<3&&!(queueing&&queueing.s===s)&&rnd()<.8){let b=null,bd=1e9;for(const n of npcs)if(n.shopper&&!n.rally){const d=Math.hypot(n.x-s.ix,n.y-s.iy);if(d<bd){bd=d;b=n}}
        if(b){npcs.splice(npcs.indexOf(b),1);b.inQ=s;b.moving=false;s.queue.push(b)}}}
    s.queue.forEach((n,i)=>{const p=qPos(s,i);if(n===player)return;const dx=p.x-n.x,dy=p.y-n.y,d=Math.hypot(dx,dy);if(d>1){const sp=Math.min(d,30*dt);n.x+=dx/d*sp;n.y+=dy/d*sp;n.moving=true;n.anim+=dt}else{n.moving=false;n.dir='up'}})}
  if(queueing){const s=queueing.s,i=s.queue.indexOf(player);if(i<0){queueing=null;return}const p=qPos(s,i);const dx=p.x-player.x,dy=p.y-player.y,d=Math.hypot(dx,dy);
    if(d>1){const sp=Math.min(d,40*dt);player.x+=dx/d*sp;player.y+=dy/d*sp;player.moving=true;player.anim+=dt}else{player.moving=false;player.dir='up'}}}
function leaveQueue(msg){if(!queueing)return;const s=queueing.s,i=s.queue.indexOf(player);if(i>=0)s.queue.splice(i,1);queueing=null;if(msg)toast(L('တန်းစီထားတာကနေ ထွက်လိုက်တယ်။','You left the line.'),1.6)}

/* ---------- festival behaviour ---------- */
const nearCam=o=>Math.abs(o.x-player.x)<vw*.6&&Math.abs(o.y-player.y)<vh*.6;
function waterBurst(from,to,n=10,col='#bfe6ff'){const a0=Math.atan2(to.y-from.y,to.x-from.x);for(let i=0;i<n;i++){const a=a0+(rnd()-.5)*.6,sp=60+rnd()*60;parts.push({x:from.x,y:from.y-2,z:10,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,vz:25+rnd()*30,c:col,w:1})}}
function nearProcession(x,y){for(const m of procession)if(Math.abs(m.x-x)<90&&Math.abs(m.y-y)<50)return true;return false}
/* a reveller looks for a friend nearby to splash; monks, nuns, temple-going elders and eating guests are off limits */
function npcFestive(n,dt){if(!n.rev||n.inQ||n.seated)return;n.splCD-=dt;if(n.splCD>0)return;n.splCD=3+rnd()*7;
  if(nearProcession(n.x,n.y)||(n.rally&&n.rally.mode==='kneel'))return;
  if(!onStage&&!queueing&&Math.hypot(player.x-n.x,player.y-n.y)<46&&rnd()<.35){setFace(n,player.x-n.x,player.y-n.y);waterBurst(n,player,10);player.wet=2.5;noise(.2,1100,.12);if(backCD<=0&&rnd()<.5){say(n,L(...pick(CHEERS)),1.4);backCD=3}return}
  let tgt=null,bd=48;for(const o of npcs){if(o===n||isProtected(o)||o.inQ)continue;const d=Math.abs(o.x-n.x)+Math.abs(o.y-n.y);if(d<bd){bd=d;tgt=o}}
  if(!tgt)return;setFace(n,tgt.x-n.x,tgt.y-n.y);n.wait=Math.max(n.wait,.5);
  if(nearCam(n)){waterBurst(n,tgt,8);if(rnd()<.25)noise(.15,1300,.06);if(rnd()<.2)say(n,L(...pick(CHEERS)),1.3)}
  tgt.wet=4;tgt.happy=1.4;if(tgt.rev&&rnd()<.5)tgt.back=.5+rnd()*.6}
/* send a crowd to an event */
function rally(x,y,n,dur,mode='cheer',r=46){const pool=npcs.filter(o=>!isProtected(o)&&!o.ambush&&!o.inQ&&!o.rally&&!o.shopper&&!o.path).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)).slice(0,n);
  for(const o of pool){o.rally={x,y,t:dur,mode,r,home:[o.hx,o.hy,o.rad]};o.wait=rnd()*1.5;retarget(o)}return pool}
function endRally(o){if(!o.rally)return;const [hx,hy,r]=o.rally.home;o.hx=hx;o.hy=hy;o.rad=r;o.rally=null;o.seated=false;o.cheer=false;retarget(o)}
function updNPCs(dt){
  pilgrimT-=dt;if(pilgrimT<=0){pilgrimT=5+rnd()*6;if(npcs.filter(n=>n.kind==='pilgrim').length<7)spawnPilgrim()}
  for(let i=npcs.length-1;i>=0;i--){const n=npcs[i];n.happy=Math.max(0,n.happy-dt);n.wet=Math.max(0,(n.wet||0)-dt);if(n.back>0){n.back-=dt;if(n.back<=0)splashBack(n)}
    if(n.path){const p=n.path[0];if(!p){npcs.splice(i,1);continue}const dx=p.x-n.x,dy=p.y-n.y,d=Math.hypot(dx,dy),sp=11*dt;if(d<=sp){n.x=p.x;n.y=p.y;n.path.shift()}else{n.x+=dx/d*sp;n.y+=dy/d*sp;setFace(n,dx,dy)}n.moving=true;n.anim+=dt;continue}
    if(n.ambush&&!n.soaked){ambushMove(n,dt);continue}
    if(n.rally){n.rally.t-=dt;if(n.rally.t<=0)endRally(n)}
    npcFestive(n,dt);
    if(n.wait>0){n.wait-=dt;n.moving=false;n.anim+=dt;if(n.rally&&Math.hypot(n.x-n.rally.x,n.y-n.rally.y)<n.rally.r*1.4){if(n.rally.mode==='kneel'){n.seated=true;n.dir='up'}else if(n.rally.mode==='cheer')n.cheer=true;else setFace(n,n.rally.x-n.x,n.rally.y-n.y)}continue}
    const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d<2){n.wait=n.rally?1+rnd()*3:n.browse?2+rnd()*4:.6+rnd()*3;n.browse=false;if(n.shopper&&n.wait>2)n.dir='up';retarget(n);continue}
    n.seated=false;n.cheer=false;
    const sp=(n.kind==='monk'||n.kind==='nun'?13:n.kind==='elder'?12:n.kind==='child'?24:20)*(n.rally?1.6:1)*(n.shopper?.7:1)*dt;if(move(n,dx/d*sp,dy/d*sp)){retarget(n);n.wait=.3}
    n.moving=true;n.anim+=dt;setFace(n,dx,dy)}}
