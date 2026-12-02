/* render.js — draws the world each frame: ground, shadows, sprites, people, labels, minimap and lighting effects. */
"use strict";
function drawPerson(c,g=ctx){const x=Math.round(c.x),y=Math.round(c.y);
  const b=c.moving?Math.floor(c.anim*8)%2:0;const monk=c.kind==='monk',nun=c.kind==='nun',robed=monk||nun,ch=c.kind==='child'||c.kid;
  const f=(xx,yy,w,h,col)=>{g.fillStyle=col;g.fillRect(x+xx,y+yy,w,h)};
  g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x-5,y-1,10,2);
  const hair=ht=>{if(robed)return;f(-3,ht-1,6,2,c.hair);if(c.dir==='up')f(-3,ht,6,5,c.hair);else if(!c.short){f(-3,ht,1,3,c.hair);f(2,ht,1,3,c.hair)}
    if(c.bun&&!c.short)f(-1,ht-3,3,2,c.hair);if(c.hat){f(-4,ht-2,8,3,'#f5f0e1');f(-4,ht-2,8,1,'#d9d2bf');f(c.dir==='left'?-6:3,ht-1,3,2,'#f5f0e1')}};
  const cheek=(cx,ht)=>{const T='#f3e2a8',st=c.tstyle;if(st==='round')f(cx,ht+3,2,2,T);else if(st==='leaf'){f(cx,ht+3,2,1,T);f(cx+(cx<0?0:1),ht+4,1,1,T)}else if(st==='stripe'){f(cx,ht+3,2,1,T);f(cx,ht+5,2,1,T)}else f(cx+(cx<0?1:0),ht+4,1,1,T)};
  if(c.seated){f(-6,-4,12,4,c.longyi);f(-4,-10,8,6,c.shirt);if(monk)f(-4,-10,3,6,'#a33a2a');if(nun)f(-4,-10,8,2,'#c46a2b');
    f(-3,-16,6,6,c.skin);hair(-16);if(c.dir!=='up'){f(-2,-14,1,1,'#2a1a10');f(1,-14,1,1,'#2a1a10');if(c.thanaka)f(0,-12,2,1,'#f3e2a8')}
    if(c.rally&&c.rally.mode==='kneel'){f(-1,-12,2,3,c.skin)}else f(2,-9+(c.eating?Math.floor(c.anim*4)%2:0),3,1,c.skin);if(c.flower)f(-4,-18,2,2,'#f5c518');c.headY=-16;return}
  const hL=ch?5:8,hS=ch?5:6,lt=-1-hL,st=lt-hS-b,ht=st-6;c.headY=ht;
  if(c.moving){f(-3,-1-b,2,1,'#3a2a1f');f(1,-2+b,2,1,'#3a2a1f')}else{f(-3,-1,2,1,'#3a2a1f');f(1,-1,2,1,'#3a2a1f')}
  f(-4,lt,8,hL,c.longyi);if(!robed){f(-4,lt+3,8,1,'rgba(0,0,0,.18)');f(-4,lt+hL-2,8,1,'rgba(255,255,255,.15)')}
  f(-4,st,8,hS,c.shirt);if(monk)f(-4,st,3,hS,'#a33a2a');if(nun){f(-4,st,8,2,'#c46a2b');f(2,st,2,hS,'#c46a2b')}
  const isP=c===player,carry=isP&&(hands.length||dirtyHeld);
  if(c.offering){f(-5,st+1,1,3,c.skin);f(4,st+1,1,3,c.skin);f(-3,st+2,6,2,'#d4a017');f(-2,st,4,2,'#f6a5c0');f(-1,st-1,2,1,'#f5c518');f(-2,st+1,1,1,'#3e7d3a')}
  else if(carry||c.happy>1||c.dance||c.cheer||(isP&&onStage)){const w=(c.dance||c.cheer)?Math.floor(time*4+c.x)%2*2:0;f(-6,st-4+w,2,6,robed?c.shirt:c.skin);f(4,st-4-w+2,2,6,robed?c.shirt:c.skin)}else{f(-5,st+1,1,hS-1,c.skin);f(4,st+1,1,hS-1,c.skin)}
  f(-3,ht,6,6,c.skin);hair(ht);
  if(c.dir!=='up'){if(c.dir==='down'){f(-2,ht+2,1,1,'#2a1a10');f(1,ht+2,1,1,'#2a1a10');if(c.thanaka){cheek(-3,ht);cheek(1,ht)}}
    else{const ex=c.dir==='left'?-2:1;f(ex,ht+2,1,1,'#2a1a10');if(c.thanaka)cheek(c.dir==='left'?-3:1,ht)}}
  if(c.flower)f(2,ht-2,2,2,'#f5c518');
  if(c.garland){for(let i=-3;i<=3;i+=2)f(i,st+(Math.abs(i)<2?1:0),2,1,i%4?'#ffffff':'#f5e7a0')}
  const side=c.dir==='left'?-8:c.dir==='right'?5:-2;
  if(isP&&!carry&&!onStage&&c.dir!=='up'){const gun=owned.has('soaker')?'soaker':owned.has('pistol')?'pistol':null;
    if(gun){f(side,st+2,5,2,gun==='soaker'?'#2f7d4a':'#ff6f61');f(side+1,st+1,2,1,'#f5c518');f(c.dir==='left'?side-1:side+5,st+2,1,1,'#45aaf2')}
    else{f(side,st+2,4,2,'#cfd8dc');f(side,st+1,4,1,water>0?'#45aaf2':'#90a4ae')}}
  if(!isP&&c.dir!=='up'&&!c.offering){if(c.basket){f(c.dir==='left'?-7:4,st+3,4,3,'#b58a4e');f(c.dir==='left'?-7:4,st+2,4,1,'#7cb342')}
    else if(c.gun)f(side,st+2,4,2,'#ff6f61');else if(c.bowl){f(side,st+2,4,2,'#cfd8dc');f(side,st+1,4,1,'#45aaf2')}}
  if(c.wet>0){g.fillStyle='rgba(120,190,255,.33)';g.fillRect(x-4,y+ht,8,-ht-1);if(Math.floor(time*6+x)%3===0){f(-5,-8,1,2,'#bfe6ff');f(4,-12,1,2,'#bfe6ff')}}
  if(c.happy>0){f(-1,ht-8,2,2,'#ff6f91');f(1,ht-9,2,2,'#ff6f91');f(-3,ht-9,2,2,'#ff6f91');f(-2,ht-6,4,1,'#ff6f91');f(-1,ht-5,2,1,'#ff6f91')}
}
const FONT=()=>LANG==='my'?'700 8px Padauk, "Noto Sans Myanmar", sans-serif':'600 7px "Pixelify Sans", monospace';
function label(s,x,y,col='#fff7e3'){ctx.font=FONT();ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.lineWidth=2.5;ctx.strokeStyle='#3d1a12';ctx.lineJoin='round';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y)}
function bubble(text,x,y){ctx.font=FONT();const w=Math.ceil(ctx.measureText(text).width)+8,h=LANG==='my'?14:11;const bx=Math.round(x-w/2),by=Math.round(y-h);
  ctx.fillStyle='#fbf1d9';ctx.fillRect(bx,by,w,h);ctx.fillStyle='#7a1f2b';ctx.fillRect(bx,by-1,w,1);ctx.fillRect(bx,by+h,w,1);ctx.fillRect(bx-1,by,1,h);ctx.fillRect(bx+w,by,1,h);
  ctx.fillStyle='#fbf1d9';ctx.fillRect(Math.round(x)-1,by+h,3,2);ctx.fillStyle='#7a1f2b';ctx.fillRect(Math.round(x),by+h+2,1,1);
  ctx.fillStyle='#3d1a12';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,by+h/2+(LANG==='my'?1:.5));ctx.textBaseline='alphabetic'}
function goodsOnCounter(o,ids,y,n=4){const list=ids.slice(0,n);list.forEach((id,i)=>ctx.drawImage(ICON[id],o.x-list.length*5+i*10,y,10,10))}
function drawStation(o){
  if(o.t==='stove'){ctx.drawImage(S_stove,o.x-16,o.y-26);if(woodIn>0&&phase<8){for(let i=0;i<4;i++){const fx=o.x-4+((time*13+i*7+o.x)%8|0),fy=o.y-6-((time*20+i*5)%5|0);ctx.fillStyle=i%2?'#ffb02e':'#ff6a1a';ctx.fillRect(fx,fy,2,2)}}
    const sd=STOVEDISH[stoves.indexOf(o)];if(sd&&cooked[sd]&&phase<8){ctx.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<3;i++){const t=(time*.7+i/3)%1;ctx.fillRect(o.x-2+Math.sin(t*6+i)*3,o.y-26-t*16,2,2)}}
    if(sd&&cooked[sd]&&phase<8){ctx.fillStyle=DISH[sd].col;ctx.fillRect(o.x-10,o.y-23,20,2)}}
  else if(o.t==='teastand')ctx.drawImage(S_tea,o.x-13,o.y-24);
  else if(o.t==='jar')ctx.drawImage(S_jar,o.x-12,o.y-30);
  else if(o.t==='tub'){ctx.drawImage(S_tub,o.x-10,o.y-18);for(let i=0;i<Math.min(cleanBowls,10);i++){ctx.fillStyle=i%2?'#f4f1ea':'#e3ddd0';ctx.fillRect(o.x+16,o.y-12-i*2,8,2)}}
  else if(o.t==='speaker')ctx.drawImage(S_speaker,o.x-7,o.y-44);
  else if(o.t==='post')ctx.drawImage(S_post,o.x-3,o.y-42);
  else if(o.t==='tray'){const v=o.shop?{herbs:0,flowertray:1,frittertray:2,montlin:3}[o.shop.id]:o.deco;ctx.drawImage(S_tray[v%7],o.x-15,o.y-12);if(o.shop)goodsOnCounter(o,o.shop.goods,o.y-14,3)}
  else if(o.t==='umbrella'){const bh=player.y<o.y-2&&player.y>o.y-40&&Math.abs(player.x-o.x)<22;if(bh)ctx.globalAlpha=.5;ctx.drawImage(S_umbrella[o.v],o.x-22,o.y-46);ctx.globalAlpha=1}
  else if(o.t==='shophouse'){if(player.y<o.y-4&&player.y>o.y-58&&Math.abs(player.x-o.x)<30)ctx.globalAlpha=.5;ctx.drawImage(S_shophouse[o.v],o.x-32,o.y-62);ctx.globalAlpha=1;goodsOnCounter(o,o.shop.goods.length?o.shop.goods:['iceblk','iceblk'],o.y-20,3)}
  else if(o.t==='fence')ctx.drawImage(o.h?S_fenceH:S_fenceV,o.x-8,o.h?o.y-14:o.y-20);
  else if(o.t==='coop')ctx.drawImage(S_coop,o.x-18,o.y-32);
  else if(o.t==='hay')ctx.drawImage(S_hay,o.x-8,o.y-12);
  else if(o.t==='trough')ctx.drawImage(S_trough,o.x-24,o.y-10);
  else if(o.t==='clutter')ctx.drawImage(S_clutter[o.k],o.x-7,o.y-11)}

/* ---------- lighting and effects ---------- */
const sunT=()=>Math.max(-1,Math.min(1,(clock/60-12)/6));
function glowSprite(col){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return c}
const GLOW=glowSprite('rgba(255,180,90,.9)'),CLOUD=glowSprite('rgba(20,40,60,1)');
const clouds=Array.from({length:5},(_,i)=>({x:Math.random()*MW*16,y:Math.random()*MH*16,w:260+Math.random()*220,h:150+Math.random()*90,s:6+Math.random()*5}));
let vignette=null;
function makeVignette(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');
  const gr=g.createRadialGradient(c.width/2,c.height/2,Math.min(c.width,c.height)*.35,c.width/2,c.height/2,Math.hypot(c.width,c.height)*.6);gr.addColorStop(0,'rgba(40,10,0,0)');gr.addColorStop(1,'rgba(40,10,0,.32)');g.fillStyle=gr;g.fillRect(0,0,c.width,c.height);vignette=c}
function drawShadows(list){const t=sunT(),dx=t*9,len=1+Math.abs(t)*1.4;ctx.fillStyle='rgba(20,45,15,.2)';ctx.beginPath();
  for(const o of list){let rx=0,ry=0,oy=0;
    if(o.t==='tree'){rx=10*len;ry=4}else if(o.t==='house'||o.t==='shophouse'){rx=30*len;ry=7;oy=-2}else if(o.t==='stall'){rx=24*len;ry=5}else if(o.t==='mandat'){rx=46*len;ry=8}else if(o.t==='umbrella'){rx=18*len;ry=6;oy=-4}else if(o.t==='coop'){rx=16*len;ry=5}else if(!o.t&&!o.seated){rx=5*len;ry=2}else continue;
    ctx.moveTo(o.x+dx*(rx/10)+rx,o.y+oy);ctx.ellipse(o.x+dx*(rx/10),o.y+oy,rx,ry,0,0,6.283)}
  ctx.fill()}
function drawClouds(dt){ctx.globalAlpha=.11;for(const c of clouds){c.x+=c.s*dt;if(c.x-c.w>MW*16)c.x=-c.w;if(c.x+c.w<camX||c.x-c.w>camX+vw||c.y+c.h<camY||c.y-c.h>camY+vh)continue;ctx.drawImage(CLOUD,c.x-c.w,c.y-c.h,c.w*2,c.h*2)}ctx.globalAlpha=1}
function grade(){const h=clock/60;let col=null;
  if(h<7.5){const k=Math.max(0,(7.5-h)/2);col=`rgb(255,${Math.round(255-k*45)},${Math.round(255-k*30)})`}
  else if(h>14.5){const k=Math.min(1,(h-14.5)/3);col=`rgb(255,${Math.round(255-k*60)},${Math.round(255-k*110)})`}
  if(col){ctx.globalCompositeOperation='multiply';ctx.fillStyle=col;ctx.fillRect(0,0,cv.width,cv.height);ctx.globalCompositeOperation='source-over'}
  if(h>16.2){const k=Math.min(1,(h-16.2)/1.5);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55*k;
    const pts=[...objs.filter(o=>o.t==='post'||o.t==='mandat'||o.t==='stall'||o.t==='shophouse'||o.t==='umbrella')];
    for(const o of pts){const X=(o.x-camX)*S,Y=(o.y-28-camY)*S;if(X<-200||Y<-200||X>cv.width+200||Y>cv.height+200)continue;const r=(o.t==='mandat'?90:50)*S;ctx.drawImage(GLOW,X-r,Y-r,r*2,r*2)}
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
  if(vignette)ctx.drawImage(vignette,0,0)}
function render(dt=0){
  camX=Math.max(0,Math.min(MW*16-vw,player.x-vw/2));camY=Math.max(0,Math.min(MH*16-vh,player.y-12-vh/2));
  camX=Math.round(camX*S)/S;camY=Math.round(camY*S)/S;
  ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.fillStyle='#3f7d34';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.setTransform(S,0,0,S,-camX*S,-camY*S);ctx.imageSmoothingEnabled=false;
  const sx=Math.floor(camX),sy=Math.floor(camY),sw=Math.ceil(vw)+2,sh=Math.ceil(vh)+2;
  ctx.drawImage(ground,sx,sy,sw,sh,sx,sy,sw,sh);
  const tx0=sx>>4,ty0=sy>>4,tx1=Math.min(MW-1,(sx+sw)>>4),ty1=Math.min(MH-1,(sy+sh)>>4);ctx.fillStyle='rgba(255,255,255,.45)';
  for(let ty=ty0;ty<=ty1;ty++)for(let tx=tx0;tx<=tx1;tx++)if(map[idx(tx,ty)]===W){const o=(time*10+tx*5+ty*11)%16;ctx.fillRect(tx*16+o|0,ty*16+((tx*7+ty*3)%12)+2,3,1)}
  for(const p of puddles){if(p.x<camX-10||p.x>camX+vw+10||p.y<camY-10||p.y>camY+vh+10)continue;const a=Math.min(1,p.life/3);ctx.fillStyle=`rgba(60,130,190,${.2*a})`;ctx.beginPath();ctx.ellipse(p.x,p.y,p.r*1.6,p.r*.7,0,0,6.283);ctx.fill();ctx.fillStyle=`rgba(225,242,255,${.45*a})`;ctx.fillRect(p.x-p.r*.6,p.y-1,2,1)}
  // mats lie flat on the floor
  for(const s of seats){if(s.mat)ctx.drawImage(S_mat,s.mx-18,s.my-12);else{ctx.fillStyle='#c9a556';ctx.fillRect(s.mx-14,s.my+2,28,4);ctx.fillStyle='#a8843e';ctx.fillRect(s.mx-14,s.my+5,28,1)}
    for(let i=0;i<s.dirty;i++)ctx.drawImage(ICON.dirty,s.mx+i*4,s.my-12)}
  const L0=camX-70,R0=camX+vw+70,T0=camY-20,B0=camY+vh+140;const list=[];
  for(const o of objs)if(o.x>L0&&o.x<R0&&o.y>T0&&o.y<B0)list.push(o);
  for(const n of npcs)if(n.x>L0&&n.x<R0&&n.y>T0&&n.y<B0)list.push(n);
  for(const n of statics)if(n.x>L0&&n.x<R0&&n.y>T0&&n.y<B0)list.push(n);
  for(const g of guests)list.push(g);
  for(const c of chickens)if(c.x>L0&&c.x<R0&&c.y>T0&&c.y<B0)list.push(c);
  for(const v of vehicles)if(v.wait<=0&&v.x>L0-40&&v.x<R0+40&&v.y>T0&&v.y<B0)list.push(v);
  for(const m of procession)if(m.x>L0&&m.x<R0&&m.y>T0&&m.y<B0)list.push(m);
  for(const sp of specials)list.push(sp);
  for(const s of queueShops)for(const n of s.queue)if(n!==player)list.push(n);
  for(const m of shinbyu)if(m.x>L0-40&&m.x<R0+40&&m.y>T0&&m.y<B0)list.push(m);
  drawShadows(list);
  const behind=(o,h,w)=>player.y<o.y-4&&player.y>o.y-h&&Math.abs(player.x-o.x)<w;
  list.push(player);
  const sy0=o=>o===player&&onStage?onStage.y+20:o.y;list.sort((a,b)=>sy0(a)-sy0(b));
  for(const o of list){
    if(o.t==='tree'){if(behind(o,44,13))ctx.globalAlpha=.45;ctx.drawImage(S_tree[o.v],o.x-16,o.y-46);ctx.globalAlpha=1}
    else if(o.t==='house'){if(behind(o,58,30))ctx.globalAlpha=.5;ctx.drawImage(S_house[o.v],o.x-32,o.y-62);ctx.globalAlpha=1;
      if(o.pot){const px=o.x+14,py=o.y+2;ctx.fillStyle='#3e7d3a';ctx.fillRect(px-3,py-12,2,6);ctx.fillRect(px+2,py-11,2,5);ctx.fillRect(px,py-13,1,7);ctx.fillStyle='#f5c518';ctx.fillRect(px-2,py-13,2,2);ctx.fillRect(px+2,py-12,2,2);ctx.fillStyle='#b5652d';ctx.fillRect(px-3,py-6,7,5);ctx.fillStyle='#9c5223';ctx.fillRect(px-3,py-6,7,1)}
      if(o.donor&&!o.donor.visited&&phase<=0){ctx.fillStyle='#5b3a22';ctx.fillRect(o.x+26,o.y-82,1,20);const wv=Math.floor(time*4)%2;ctx.fillStyle='#8c1d2c';ctx.fillRect(o.x+27,o.y-82,8,5-wv);ctx.fillStyle='#d9a52b';ctx.fillRect(o.x+27,o.y-82,8,1);ctx.fillRect(o.x+29,o.y-80,2,1)}}
    else if(o.t==='pagoda'){ctx.drawImage(S_pagoda,o.x-48,o.y-128);if(Math.floor(time*2)%2){ctx.fillStyle='#fff';ctx.fillRect(o.x-1,o.y-127,2,2)}}
    else if(o.t==='monastery')ctx.drawImage(S_mon,o.x-60,o.y-80);
    else if(o.t==='stall'){ctx.drawImage(S_stall[o.v],o.x-24,o.y-40);if(o.shop)goodsOnCounter(o,o.shop.goods,o.y-22)}
    else if(o.t==='well')ctx.drawImage(S_well,o.x-14,o.y-28);
    else if(o.t==='wood')ctx.drawImage(S_wood,o.x-18,o.y-22);
    else if(o.t==='gong')ctx.drawImage(S_gong,o.x-14,o.y-34);
    else if(o.t==='veh')drawVeh(o);
    else if(o.t==='pony')drawPony(o);
    else if(o.t==='shrine')ctx.drawImage(S_shrine,o.x-16,o.y-34);
    else if(o.t==='mandat')ctx.drawImage(S_mandat[o.spr],o.x-48,o.y-70);
    else if(o.t==='barrel')ctx.drawImage(S_barrel,o.x-8,o.y-20);
        else if(o.t==='drum'){const k=Math.floor(time*4)%2;ctx.drawImage(S_drum,o.x-20,o.y-20+k*0)}
    else if(o.t==='chick'){const x=Math.round(o.x),y=Math.round(o.y),h=o.inCoop?Math.floor(o.anim*2)%2:Math.floor(o.anim*10)%2,d=o.dir>0;const F=(a,b2,w,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b2,w,hh)};
      F(-3,-1,6,1,'rgba(0,0,0,.2)');F(-3,-6,6,4,o.c);const hx=d?2:-4,hy=o.inCoop&&h?-6:-9;F(hx,hy,2,3,o.c);F(hx,hy-1,2,1,'#d33');F(d?hx+2:hx-1,hy+1,1,1,'#f5c518');F(d?-4:3,-7,1,2,o.c==='#f5f0e1'?'#d9d2bf':'#7a3b0f');F(-1,-2,1,2,'#d9a066');F(1,-2+h,1,2,'#d9a066')}
    else if(o.t)drawStation(o);
    else{drawPerson(o);
      if(o.tray){ctx.fillStyle='#d4a017';ctx.fillRect(o.x-5,o.y+o.headY-3,10,2);ctx.fillStyle='#b3242c';ctx.fillRect(o.x-3,o.y+o.headY-6,6,3);ctx.fillStyle='#f5c518';ctx.fillRect(o.x-1,o.y+o.headY-8,2,2)}
      if(o===player){const items=dirtyHeld?Array(Math.min(dirtyHeld,4)).fill('dirty'):hands;items.forEach((k,i)=>ctx.drawImage(ICON[k],o.x-8+(items.length>1&&!dirtyHeld?(i?5:-5):0),o.y+o.headY-15-(dirtyHeld?i*3:0)))}
      if(o.state==='wait'){const n=o.needs.length,bx=o.x-n*7-2,by=o.y-36;ctx.fillStyle='#fbf1d9';ctx.fillRect(bx,by,n*14+4,16);ctx.fillStyle='#7a1f2b';ctx.fillRect(bx,by-1,n*14+4,1);ctx.fillRect(bx,by+16,n*14+4,1);
        o.needs.forEach((k,i)=>ctx.drawImage(ICON[k],bx+2+i*14,by,14,14));const r=o.pat/o.maxPat;ctx.fillStyle='#3d1a12';ctx.fillRect(bx,by+18,n*14+4,3);ctx.fillStyle=r>.5?'#2f7d4a':r>.25?'#d9a52b':'#b3242c';ctx.fillRect(bx,by+18,(n*14+4)*r,3);
        if(o.kind==='elder'){ctx.fillStyle='#d9a52b';ctx.fillRect(bx-4,by+4,3,3)}}}}
  // bunting + banner over the pavilion
  for(const yy of [PY0-34,PY1-36]){const x0=PX0+4,x1=PX1-4;const cols=['#b3242c','#d9a52b','#2f7d4a','#2c4a7a','#f5f0e1'];
    ctx.fillStyle='#5b3a22';for(let x=x0;x<x1;x+=2){const t=(x-x0)/(x1-x0);ctx.fillRect(x,yy+Math.sin(t*Math.PI)*8|0,2,1)}
    for(let x=x0+6,i=0;x<x1-4;x+=9,i++){const t=(x-x0)/(x1-x0),fy=yy+(Math.sin(t*Math.PI)*8|0)+1;ctx.fillStyle=cols[i%5];const sw2=Math.sin(time*3+i)>.6?1:0;ctx.fillRect(x+sw2,fy,6,2);ctx.fillRect(x+1+sw2,fy+2,4,2);ctx.fillRect(x+2+sw2,fy+4,2,2)}}
  {const bx=(PX0+PX1)/2,by=PY0-52;ctx.fillStyle='#7a1f2b';ctx.fillRect(bx-38,by,76,18);ctx.fillStyle='#d9a52b';ctx.fillRect(bx-38,by,76,1);ctx.fillRect(bx-38,by+17,76,1);ctx.fillRect(bx-38,by,1,18);ctx.fillRect(bx+37,by,1,18);
    ctx.font='700 11px Padauk, "Noto Sans Myanmar", sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f2cf5b';ctx.fillText('စတုဒိသာ',bx,by+10);ctx.textBaseline='alphabetic'}
  for(const p of parts){ctx.fillStyle=p.c;ctx.fillRect(p.x-1,p.y-p.z-1,2,2)}
  // chinlone ball passing between the four players
  if(Math.abs(CL.x-player.x)<vw&&Math.abs(CL.y-player.y)<vh){const T=time/.75,i=Math.floor(T)%4,fr=T%1,[ax,ay]=clPlayers[i],[bx,by]=clPlayers[(i+1)%4];const bxp=ax+(bx-ax)*fr,byp=ay+(by-ay)*fr-14-Math.sin(fr*Math.PI)*22;
    ctx.fillStyle='#c9a26b';ctx.fillRect(bxp-2,byp-2,5,5);ctx.fillStyle='#8b5a2b';ctx.fillRect(bxp-1,byp-1,1,1);ctx.fillRect(bxp+1,byp+1,1,1);ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(bxp-2,ay+(by-ay)*fr-1,5,1)}
  for(const f of fishes){if(f.t<0)continue;const k=f.t/1.1;const x=f.x+f.vx*k,y=f.y+k*22,z=Math.sin(k*Math.PI)*16;ctx.fillStyle='#ff9a3c';ctx.fillRect(x-3,y-z,6,3);ctx.fillRect(x+3,y-z-1,2,5);ctx.fillStyle='#fff';ctx.fillRect(x-2,y-z,1,1)}
  drawQuestWorld();
  drawClouds(dt);
  // stars over fun extras not done yet
  for(const it of inter)if(it.fun&&!FUN[it.fun]&&Math.abs(it.x-player.x)<vw&&Math.abs(it.y-player.y)<vh){const sx2=it.x,sy2=it.y-44+Math.sin(time*3+it.x)*2;ctx.fillStyle='#7a1f2b';ctx.fillRect(sx2-3,sy2-1,7,3);ctx.fillRect(sx2-1,sy2-3,3,7);ctx.fillStyle='#f2cf5b';ctx.fillRect(sx2-2,sy2,5,1);ctx.fillRect(sx2,sy2-2,1,5);ctx.fillRect(sx2-1,sy2-1,3,3)}
  // place names
  const nearP=(x,y,r=170)=>Math.abs(x-player.x)<r&&Math.abs(y-player.y)<r;
  if(nearP(47*16,10*16))label(L('ရွှေစေတီ','Golden Pagoda'),47*16,12*16-132,'#f2cf5b');
  if(nearP(mon.x,mon.y))label(L('ဘုန်းကြီးကျောင်း','Monastery'),mon.x,mon.y-84,'#f2cf5b');
  if(nearP(well.x,well.y))label(L('ရေတွင်း','Well'),well.x,well.y-32);
  if(nearP(wood.x,wood.y))label(L('ထင်းပုံ','Woodpile'),wood.x,wood.y-26);
  for(const m of mandats)if(nearP(m.x,m.y,200))label(L(m.my,m.en),m.x,m.y-74,'#f2cf5b');
  for(const [e,open,x,y,t] of [[EV.thagya,!thagyaRead,speaker.x,speaker.y-56,L('သင်္ကြန်စာ','Proclamation')],[EV.buddha,!shrineDone,shrine.x,shrine.y-42,L('ရေသပ္ပာယ်ပွဲ','Image bathing')],[EV.monlone,!monloneDone,monStall.x,monStall.y-50,L('မုန့်လုံးရေပေါ်','Rice balls')],[EV.elders,!eldersDone,mon.x,mon.y+12,L('ကန်တော့ပွဲ','Respect elders')]])
    if(e.state===1&&open&&nearP(x,y,220)&&!(near&&near.x!==undefined&&Math.hypot(near.x-x,near.y-y)<70))label(t,x,y+Math.sin(time*4)*2,'#f2cf5b');
  if(potsHeld>0)for(const o of potHouses)if(!o.pot&&nearP(o.x,o.y,240)){const sy2=o.y-74+Math.sin(time*4)*2;ctx.fillStyle='#7a1f2b';ctx.fillRect(o.x-4,sy2-1,9,3);ctx.fillRect(o.x-1,sy2-4,3,9);ctx.fillStyle='#f2cf5b';ctx.fillRect(o.x-3,sy2,7,1);ctx.fillRect(o.x,sy2-3,1,7);ctx.fillRect(o.x-1,sy2-1,3,3)}
  if(lost.state===1){const k=lost.kid,bob=Math.sin(time*5)*2;label('!',k.x,k.y-30+bob,'#f2cf5b')}
  if(EV.dance.state===1&&!danceDone&&near?.kind!=='dance'&&nearP(DANCE.x,DANCE.y,220))label(L('အကပြိုင်ပွဲ','Dance contest'),DANCE.x,DANCE.y-40+Math.sin(time*4)*2,'#f2cf5b');
  if(nearP(CL.x,CL.y))label(L('ခြင်းလုံးကွင်း','Chinlone field'),CL.x,CL.y-52,'#f2cf5b');
  if(nearP(BAND.x,BAND.y))label(L('အိုးစည်ဝိုင်း','Oozi band'),BAND.x,BAND.y-34,'#f2cf5b');
  if(nearP(YARDPX.cx,YARDPX.cy,220))label(L('ဒေါ်အေး ရဲ့ ကြက်ခြံ','Daw Aye’s chicken yard'),YARDPX.cx,YARD.y0*16-6);
  for(const s of SHOPS)if(near?.shop!==s&&Math.abs(s.ix-player.x)<110&&Math.abs(s.iy-player.y)<80)label(shopName(s),s.ix,s.obj.y-(s.kind==='shop'?66:s.kind==='tray'?40:44),'#fff7e3');
  if(nearP(MARKET.cx,MARKET.cy,260))label(L('ရွာ့ဈေး','Village market'),MARKET.cx,MARKET.y0-6,'#f2cf5b');
  if(nearP(PIER.x,PIER.y))label(L('မြစ်ဆိပ်','River pier'),PIER.x,PIER.y-30);
  if(nearP(24.5*16,50*16,90))label(L('သနပ်ခါးဆိုင်','Thanaka stall'),24.5*16,50*16-46);
  drawQuestMarks();
  if(phase===7&&nearP(gong.x,gong.y))label(L('ကြေးစည်','Gong'),gong.x,gong.y-38,'#f2cf5b');
  if(near&&near.x!==undefined&&near.kind!=='greet'){const bob=Math.sin(time*5)*1.5;label(near.label,near.x,near.y-34+bob,'#f2cf5b')}
  for(const bb of bubbles){const e=bb.ent;const hy=e.headY!==undefined?e.headY:-24;bubble(bb.text,e.x,e.y+(e===speaker?-48:hy-6))}
  for(const f of floats){ctx.globalAlpha=Math.min(1,f.life*2);label(f.s,f.x,f.y,f.c);ctx.globalAlpha=1}
  // objective pointer
  const ob=started&&!modal?objective():null;
  if(ob){const onScr=ob.x>camX+12&&ob.x<camX+vw-12&&ob.y>camY+24&&ob.y<camY+vh-12;
    if(onScr){const by=ob.y-44+Math.sin(time*5)*3;ctx.fillStyle='#d9a52b';ctx.fillRect(ob.x-4,by,8,3);ctx.fillRect(ob.x-3,by+3,6,2);ctx.fillRect(ob.x-2,by+5,4,2);ctx.fillRect(ob.x-1,by+7,2,2);ctx.fillStyle='#7a1f2b';ctx.fillRect(ob.x-5,by-1,10,1)}
    else{const cx=camX+vw/2,cy=camY+vh/2,dx=ob.x-cx,dy=ob.y-cy,a=Math.atan2(dy,dx);const k=Math.min((vw/2-22)/Math.abs(Math.cos(a)||1e-6),(vh/2-22)/Math.abs(Math.sin(a)||1e-6));
      const ax=cx+Math.cos(a)*k,ay=cy+Math.sin(a)*k;ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle='#7a1f2b';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-7,-8);ctx.lineTo(-3,0);ctx.lineTo(-7,8);ctx.closePath();ctx.fill();
      ctx.fillStyle='#f2cf5b';ctx.beginPath();ctx.moveTo(7,0);ctx.lineTo(-5,-5);ctx.lineTo(-2,0);ctx.lineTo(-5,5);ctx.closePath();ctx.fill();ctx.restore()}}
  // screen-space: light of the day
  ctx.setTransform(1,0,0,1,0,0);
  grade();
  if(!RM)for(const p of petals){p.y+=.0006*p.s+.0002;p.x+=Math.sin(time+p.ph)*.0004;if(p.y>1.05){p.y=-.05;p.x=Math.random()}ctx.fillStyle='rgba(245,197,24,.85)';const sz=Math.max(2,Math.round(S*.8));ctx.fillRect(p.x*cv.width,p.y*cv.height,sz,sz)}
  if(joy){ctx.globalAlpha=.35;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(joy.sx*dpr,joy.sy*dpr,44*dpr,0,6.283);ctx.fill();ctx.globalAlpha=.7;
    const dx=joy.x-joy.sx,dy=joy.y-joy.sy,d=Math.hypot(dx,dy),k=d>44?44/d:1;ctx.beginPath();ctx.arc((joy.sx+dx*k)*dpr,(joy.sy+dy*k)*dpr,20*dpr,0,6.283);ctx.fill();ctx.globalAlpha=1}
}
const petals=[];for(let i=0;i<24;i++)petals.push({x:Math.random(),y:Math.random(),s:.3+Math.random()*.7,ph:Math.random()*6});const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let frame=0;
function drawMini(){if(mini.hidden)return;mctx.imageSmoothingEnabled=false;mctx.drawImage(miniBase,0,0);
  mctx.fillStyle='#b3242c';for(const m of mandats)mctx.fillRect(m.x/16-3,m.y/16-3,6,3);
  if(Math.floor(time*3)%2){mctx.fillStyle='#45aaf2';if(procession[0])mctx.fillRect(procession[0].x/16-1.5,procession[0].y/16-2,3,3);if(lost.state===1||lost.state===2)mctx.fillRect(lost.kid.x/16-1.5,lost.kid.y/16-2,3,3);if(EV.dance.state===1&&!danceDone)mctx.fillRect(DANCE.x/16-1.5,DANCE.y/16-2,3,3);for(const [e,o,x,y] of [[EV.thagya,!thagyaRead,speaker.x,speaker.y],[EV.buddha,!shrineDone,shrine.x,shrine.y],[EV.monlone,!monloneDone,monStall.x,monStall.y],[EV.elders,!eldersDone,mon.x,mon.y+30]])if(e.state===1&&o)mctx.fillRect(x/16-1.5,y/16-2,3,3);if(potsHeld>0)for(const h of potHouses)if(!h.pot)mctx.fillRect(h.x/16-1.5,h.y/16-2,3,3);if(shinbyu[0])mctx.fillRect(shinbyu[0].x/16-1.5,shinbyu[0].y/16-2,3,3);for(const v of vehicles)if(v.event)mctx.fillRect(v.x/16-1.5,v.y/16-2,3,3)}
  mctx.fillStyle='#f2cf5b';for(const q of QUESTS)if(q.state===0&&statics.includes(q.g))mctx.fillRect(q.g.x/16-1,q.g.y/16-2,2,2);
  mctx.fillStyle='#2f7d4a';for(const it of inter)if(it.fun&&!FUN[it.fun])mctx.fillRect(it.x/16-1,it.y/16-2,2,2);
  if(phase===0){mctx.fillStyle='#8c1d2c';for(const d of DONORS)if(!d.visited)mctx.fillRect(d.house.x/16-1.5,d.house.y/16-3,3,3)}
  const ob=objective();if(ob&&Math.floor(time*3)%2){mctx.fillStyle='#f2cf5b';mctx.fillRect(ob.x/16-2,ob.y/16-2,4,4)}
  mctx.strokeStyle='#fff7e3';mctx.lineWidth=1;mctx.strokeRect(camX/16+.5,camY/16+.5,vw/16,vh/16);
  mctx.fillStyle=Math.floor(time*3)%2?'#fff':'#8c1d2c';mctx.fillRect(player.x/16-1.5,player.y/16-2,3,3)}
