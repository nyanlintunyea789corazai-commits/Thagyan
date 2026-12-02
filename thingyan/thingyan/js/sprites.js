/* sprites.js — every picture in the game is drawn in code here (pixel art on small canvases). */
"use strict";
function mk(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,(x,y,ww,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,ww,hh)});return c}
function blob(f,cx,cy,r,col){for(let dy=-r;dy<=r;dy++){const w=Math.floor(Math.sqrt(r*r-dy*dy));f(cx-w,cy+dy,w*2+1,1,col)}}
function outline(c,al=150){const w=c.width,h=c.height,d=c.getContext('2d').getImageData(0,0,w,h).data,o=document.createElement('canvas');o.width=w;o.height=h;const og=o.getContext('2d'),id=og.createImageData(w,h),q=id.data;
  const A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>120;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1))){const k=(y*w+x)*4;q[k]=45;q[k+1]=24;q[k+2]=14;q[k+3]=al}
  og.putImageData(id,0,0);og.drawImage(c,0,0);return o}
const S_tree=[0,1,2,3,4,5].map(v=>outline(mk(32,48,(g,f)=>{
  if(v<=2){f(14,28,4,18,'#6b4423');f(15,28,1,18,'#86572f');f(13,44,6,2,'#5a3a1d');
    const P=v===1?['#1f5a2a','#2a6e34','#3a8541']:v===2?['#3f7a32','#4f8f3a','#62a547']:['#2f7d3a','#3c9447','#57b05a'];
    blob(f,16,20,13,P[0]);blob(f,10,23,8,P[1]);blob(f,22,22,8,P[1]);blob(f,16,13,9,P[1]);blob(f,12,12,5,P[2]);blob(f,20,10,4,P[2]);
    for(let i=0;i<28;i++){const a=rnd()*6.28,d=rnd()*12;f(Math.round(16+Math.cos(a)*d),Math.round(19+Math.sin(a)*d*.9),1,1,i%2?P[2]:P[0])}
    if(v===2)for(let i=0;i<36;i++){const a=rnd()*6.28,d=rnd()*12,x=Math.round(16+Math.cos(a)*d),y=Math.round(18+Math.sin(a)*d*.85);f(x,y,2,2,pick(['#f5c518','#ffd84a','#e0a800']));f(x,y,1,1,'#fff09a')}}
  else if(v===3){for(let y=14;y<46;y++)f(15,y,3,1,y%4?'#6b4a2e':'#5a3c22');f(15,14,1,32,'#7d5a38');
    const fr=(a,l,c)=>{for(let i=2;i<l;i++)f(Math.round(16+Math.cos(a)*i),Math.round(12+Math.sin(a)*i*.8),2,1,c)};
    for(let i=0;i<14;i++)fr(-Math.PI+i/13*Math.PI+(rnd()-.5)*.2,11+ri(0,3),i%2?'#3e7d3a':'#5aa04a');
    for(let i=0;i<5;i++)fr(Math.PI*.15+i*.18,8,'#8a6a3a');blob(f,16,12,3,'#2f6a2e');f(14,15,4,3,'#4a3a22')}
  else if(v===4){f(14,26,4,20,'#8bb04a');f(14,26,1,20,'#a6c862');
    const leaf=(a,l)=>{for(let i=0;i<l;i++){const x=Math.round(16+Math.cos(a)*i),y=Math.round(24+Math.sin(a)*i+i*i/40);f(x-1,y-1,3,3,'#6cbf4a');f(x,y,1,1,'#4e9a35')}};
    leaf(-2.6,14);leaf(-.5,14);leaf(-1.6,15);leaf(-2.2,11);leaf(-.9,12);f(18,30,4,5,'#7a9a3a');f(19,35,2,3,'#7a2a4a')}
  else{for(const [x,top] of [[9,6],[13,2],[17,4],[21,8],[24,12]]){for(let y=top;y<46;y++)f(x,y,2,1,y%7===0?'#5a7f32':'#7fae4a');f(x,top,1,46-top,'#9cc666')}
    for(let i=0;i<34;i++)f(ri(4,28),ri(2,26),3,1,i%2?'#4f8f3a':'#6cb04f')}
  f(7,45,18,2,'rgba(0,0,0,.18)');
})));
const HOUSEV=[{roof:'thatch',wall:'bamboo',st:12},{roof:'zinc',wall:'teak',st:10},{roof:'thatch',wall:'teak',st:14},{roof:'tile',wall:'bamboo',st:8},{roof:'zinc',wall:'bamboo',st:12,lean:1},{roof:'thatch',wall:'bamboo',st:6,shop:1}];
const S_house=HOUSEV.map((H,v)=>outline(mk(64,64,(g,f)=>{
  const yb=58-H.st,wt=27;f(4,58,56,4,'rgba(0,0,0,.18)');
  if(H.lean){f(1,40,12,18,'#b99a62');for(let y=41;y<58;y+=2)f(1+((y>>1)%2)*2,y,11,1,'#a5864f');for(let r=0;r<6;r++)f(0,34+r,14,1,r%2?'#8d9aa3':'#a3afb7');f(4,48,5,10,'#3a2416')}
  for(const px of [10,22,40,52]){f(px,yb,3,58-yb,'#4d311c');f(px,yb,1,58-yb,'#6b4423')}f(9,56,4,2,'#7a7066');f(51,56,4,2,'#7a7066');
  if(H.wall==='bamboo'){f(8,wt,48,yb-wt,'#d2ae6e');for(let y=wt;y<yb;y+=2)for(let x=8+((y>>1)%2)*2;x<56;x+=4)f(x,y,2,1,'#bf9655');for(let x=8;x<57;x+=12)f(x,wt,1,yb-wt,'#8a6a3a')}
  else{f(8,wt,48,yb-wt,'#8a5530');for(let x=8;x<56;x+=4){f(x,wt,1,yb-wt,'#6b3e1f');f(x+1,wt,1,yb-wt,'#9c6438')}}
  f(50,wt,6,yb-wt,'rgba(0,0,0,.14)');f(8,wt,48,3,'rgba(0,0,0,.28)');
  const sh=H.wall==='teak'?'#a0663a':'#8a5a30';
  for(const wx of [13,44]){f(wx,32,8,7,'#2a1a10');f(wx+1,33,6,2,'#3d2a1a');f(wx-2,32,2,7,sh);f(wx+8,32,2,7,sh);f(wx-1,39,10,1,'#5a3a1d')}
  f(27,32,10,yb-32,'#3a2416');f(36,32,3,yb-32,'#6e4628');f(26,31,12,1,'#5a3a1d');
  f(6,yb,52,3,'#6e4628');f(6,yb+2,52,1,'#4a2c16');
  for(let i=0;yb+3+i*3<58;i++){f(26-i,yb+3+i*3,12+2*i,2,'#7a4e2c');f(26-i,yb+4+i*3,12+2*i,1,'#5a3a1d')}
  const RT=H.roof;for(let r=0;r<22;r++){const w=Math.round(22+r*1.95),x0=32-(w>>1);
    for(let x=x0;x<x0+w;x++){let c;
      if(RT==='thatch'){const n=(x*7+r*13+v*3)%11;c=n<3?'#a6843f':n<5?'#c9a95e':n<6?'#93733a':'#b8954f';if(r%3===2&&n%3===0)c='#8a6a2f'}
      else if(RT==='zinc'){c=x%3===0?'#7d8a93':x%3===1?'#a9b5bd':'#95a2ab';if((x*31+r*17)%97===0)c='#a0653a'}
      else c=r%3===2?'#8f3f2c':(x+(r/3|0)*2)%5===0?'#9c4630':'#b5533a';
      f(x,5+r,1,1,c)}}
  if(RT==='thatch')for(let x=1;x<63;x++)if((x*5+v)%3)f(x,27,1,1+(x*7)%3,'#a6843f');
  f(22,4,20,2,RT==='zinc'?'#6d7880':RT==='tile'?'#7a3626':'#8a6a2f');
  for(const px of [3,57]){f(px,24,3,3,'#3e7d3a');f(px,23,2,2,'#f5c518');f(px+2,25,2,2,'#ffd84a');f(px+1,26,1,1,'#e0a800')}
  if(v%2===0)for(let i=0;i<9;i++)f(9+i*5,28,3,2,['#b3242c','#f5c518','#2f7d4a','#2c4a7a','#f5f0e1'][i%5]);
  if(H.shop){for(let x=10;x<54;x+=6)f(x,40,6,4,(x/6|0)%2?'#c2365a':'#fff7e3');f(10,44,44,1,'#7a1f2b')}
  if(!H.lean){f(57,46,1,12,'#5b3a22');f(62,46,1,12,'#5b3a22');f(56,45,8,1,'#6b3e1f');blob(f,60,52,3,'#b5652d');f(58,48,4,1,'#9c5223')}
})));
const S_mandat=mandatDefs.map(([,,roof,trim,cloth])=>outline(mk(96,84,(g,f)=>{
  const rd='#7a5420';for(const px of [8,47,86])f(px,22,3,38,trim);
  f(2,58,92,6,'#9a6a3c');f(2,64,92,10,'#6e4628');for(let x=4;x<92;x+=8)f(x,66,6,1,'#5a381f');
  for(const px of [6,30,62,88])f(px,74,3,10,'#4d311c');
  f(36,74,24,3,'#8a5a34');f(38,77,20,3,'#7a4e2c');f(40,80,16,3,'#6e4628');
  const tier=(y,h,x0,x1)=>{for(let r=0;r<h;r++){const inset=Math.round((h-r)*.6);f(x0+inset,y+r,x1-x0-inset*2,1,r===h-1?rd:roof)}};
  tier(14,10,1,95);tier(6,8,16,80);tier(1,6,32,64);
  f(1,23,94,2,trim);f(16,13,64,2,trim);f(32,5,32,2,trim);f(46,1,4,2,'#fff2a8');
  const bc=['#e74c3c','#f5c518','#2ecc71','#3498db','#ff7eb6'];for(let i=0;i<16;i++){const x=2+i*6;f(x,25,5,2,bc[i%5]);f(x+1,27,3,2,bc[i%5]);f(x+2,29,1,1,bc[i%5])}
  f(14,32,68,10,cloth);f(14,32,68,1,trim);f(14,41,68,1,trim);for(let i=0;i<9;i++)f(20+i*7,35,4,4,trim);
  f(3,44,6,14,'#1e1e24');f(4,46,4,4,'#3a3a44');f(87,44,6,14,'#1e1e24');f(88,46,4,4,'#3a3a44');
  for(const nx of [22,40,56,74]){f(nx,42,2,16,'#2a7fc4');f(nx-1,57,4,2,'#9fd5ff')}
})));
const S_barrel=outline(mk(16,22,(g,f)=>{f(2,4,12,17,'#2a6db5');f(2,8,12,1,'#1a4a80');f(2,15,12,1,'#1a4a80');f(3,4,3,17,'#3f86cf');f(2,2,12,3,'#1a4a80');f(3,3,10,1,'#7cc8ff')}));
const S_shrine=outline(mk(32,36,(g,f)=>{f(4,34,24,2,'rgba(0,0,0,.18)');
  f(3,30,26,5,'#e7dcc8');f(3,30,26,1,'#fffaf0');f(5,12,2,18,'#b3242c');f(25,12,2,18,'#b3242c');
  for(let r=0;r<7;r++)f(7-r,5+r,18+r*2,1,r===6?'#7a1f2b':'#b3242c');for(let r=0;r<4;r++)f(13-r,1+r,6+r*2,1,'#b3242c');f(15,0,2,1,'#f2cf5b');f(1,12,30,1,'#f2cf5b');f(4,4,24,1,'#f2cf5b');
  f(10,26,12,4,'#d4a017');f(9,28,14,2,'#b8860b');blob(f,16,23,4,'#e0b028');f(13,18,6,7,'#e0b028');f(14,13,4,5,'#e8c040');f(15,11,2,2,'#e8c040');f(15,15,1,1,'#8a6a1a');f(16,15,1,1,'#8a6a1a');f(13,24,6,1,'#b8860b')}));
/* vehicles (side views face right; flipped when driving left) */
function wheel(f,cx,cy,r,fr){blob(f,cx,cy,r,'#1e1e22');blob(f,cx,cy,r-2,'#5a5a62');f(cx-1,cy-1,2,2,'#c9ced3');if(fr)f(cx-r+2,cy,2*r-4,1,'#8a8a92');else f(cx,cy-r+2,1,2*r-4,'#8a8a92')}
const TRUCKC=[['#2f6fa8','#5b95c9','#1f4f7a'],['#c0392b','#e0645a','#8c2a20'],['#2f7d4a','#55a56d','#1f5a34'],['#e0a800','#ffd34a','#a87e00']];
const S_truck=TRUCKC.map(([c,l,d])=>[0,1].map(fr=>outline(mk(66,40,(g,f)=>{
  f(6,37,56,3,'rgba(0,0,0,.2)');f(4,26,58,4,'#2a2a2e');
  f(2,18,40,9,c);f(2,18,40,1,l);f(2,26,40,1,d);for(let x=4;x<42;x+=6)f(x,14,1,5,'#dcdcdc');f(2,13,40,2,'#e8e8e8');
  f(7,20,30,5,'#fff2a8');for(let x=9;x<36;x+=5)f(x,22,2,2,'#b3242c');
  f(42,10,20,17,c);f(43,8,17,3,l);f(47,12,12,7,'#9fd5ff');f(48,12,3,7,'#d6efff');f(45,13,1,13,d);f(60,18,4,8,'#bfc4c8');f(61,15,3,3,'#ffe066');f(42,25,22,2,d);
  for(let i=0;i<6;i++){f(44+i*3,6,2,2,i%2?'#f5c518':'#ffd84a');f(45+i*3,7,1,1,'#3e7d3a')}
  f(3,1,1,13,'#6b3e1f');f(4,1,8,5,'#b3242c');f(4,1,8,1,'#f5c518');
  wheel(f,14,31,6,fr);wheel(f,51,31,6,fr)}))));
const S_wtruck=[0,1].map(fr=>outline(mk(66,40,(g,f)=>{f(6,37,56,3,'rgba(0,0,0,.2)');f(4,26,58,4,'#2a2a2e');
  f(2,12,40,14,'#c0392b');f(4,11,36,2,'#e0645a');f(2,24,40,2,'#8c2a20');f(6,16,32,3,'#f5f0e1');f(38,8,3,4,'#9aa7b0');
  f(42,10,20,17,'#d9dde0');f(43,8,17,3,'#f0f2f4');f(47,12,12,7,'#9fd5ff');f(60,18,4,8,'#bfc4c8');f(61,15,3,3,'#ffe066');f(42,25,22,2,'#9aa0a6');f(1,20,3,2,'#555');
  wheel(f,14,31,6,fr);wheel(f,51,31,6,fr)})));
const RIDERS=[['#ffffff','#2f6f4f','#c68a5a'],['#f28ab2','#7a3b69','#e8b98a'],['#7ec8e3','#2c4a7a','#d9a06f'],['#f6d365','#8a4b2a','#e8b98a']];
const BIKEC=['#c0392b','#2c3e50','#2f6fa8','#7f8c8d'];
const S_moto=RIDERS.map(([sh,lg,sk],i)=>[0,1].map(fr=>outline(mk(28,28,(g,f)=>{
  f(3,26,22,2,'rgba(0,0,0,.2)');wheel(f,6,22,4,fr);wheel(f,22,22,4,fr);
  f(8,16,13,4,BIKEC[i]);f(9,15,9,1,'#e8e8e8');f(10,13,7,2,'#222');f(20,10,2,7,'#555');f(19,9,4,1,'#333');f(23,15,2,2,'#ffe066');f(5,17,4,2,'#555');
  f(11,9,5,6,sh);f(12,15,6,3,lg);f(16,10,4,1,sk);f(12,3,5,5,sk);f(12,2,5,2,'#1d1b1a');f(12,3,1,3,'#1d1b1a')}))));
const S_motoV=RIDERS.map(([sh,lg,sk],i)=>[0,1].map(back=>outline(mk(14,28,(g,f)=>{
  f(2,26,10,2,'rgba(0,0,0,.2)');f(6,19,2,8,'#1e1e22');f(4,14,6,6,BIKEC[i]);f(1,11,12,1,'#555');
  if(!back)f(6,15,2,2,'#ffe066');else f(5,19,4,1,'#e74c3c');
  f(4,5,6,7,sh);f(3,12,2,4,lg);f(9,12,2,4,lg);f(3,8,1,4,sk);f(10,8,1,4,sk);f(5,1,4,5,sk);f(5,1,4,2,'#1d1b1a');if(back)f(5,1,4,5,'#1d1b1a');else{f(6,3,1,1,'#2a1a10');f(7,3,1,1,'#2a1a10')}}))));
const S_bike=RIDERS.map(([sh,lg,sk],i)=>[0,1].map(fr=>outline(mk(26,28,(g,f)=>{
  f(3,26,20,2,'rgba(0,0,0,.2)');wheel(f,6,22,4,fr);wheel(f,20,22,4,fr);f(6,18,14,1,'#2f7d4a');f(12,15,1,6,'#2f7d4a');f(18,12,1,8,'#2f7d4a');f(17,11,3,1,'#333');f(10,14,5,1,'#222');
  f(10,7,5,7,sh);f(10,14,4,3,lg);f(12,17-fr*2,2,4,lg);f(14,9,4,1,sk);f(10,2,5,5,sk);f(10,1,5,2,'#1d1b1a');
  if(i%2){f(6,1,13,2,'#d9a52b');f(11,3,1,1,'#6b3e1f')}}))));
const S_trishaw=[0,1].map(fr=>outline(mk(36,30,(g,f)=>{
  f(3,28,30,2,'rgba(0,0,0,.2)');
  f(2,14,15,8,'#2c4a7a');f(2,14,15,1,'#4a6fa5');f(3,8,2,7,'#2c4a7a');wheel(f,9,25,3,fr);
  f(7,7,6,7,'#f6d365');f(8,2,5,5,'#d9a06f');f(8,1,5,2,'#77736e');f(7,14,7,4,'#7a3b69');
  wheel(f,20,24,4,fr);wheel(f,31,24,4,fr);f(20,20,12,1,'#7f8c8d');f(26,16,1,6,'#7f8c8d');f(31,13,1,8,'#7f8c8d');f(30,12,3,1,'#333');f(17,19,4,1,'#7f8c8d');
  f(24,9,5,7,'#ffffff');f(24,16,4,3,'#2f6f4f');f(26,19-fr*2,2,4,'#2f6f4f');f(28,11,4,1,'#c68a5a');f(24,3,5,5,'#c68a5a');f(23,2,7,2,'#f5f0e1')})));
const S_cart=[0,1].map(fr=>outline(mk(62,34,(g,f)=>{
  f(4,31,54,3,'rgba(0,0,0,.2)');
  for(const [ox,col,dk] of [[38,'#d9d2c4','#b9b0a0'],[42,'#f0ebe2','#cfc7b8']]){f(ox,13,15,8,col);f(ox,20,15,1,dk);f(ox+13,9,6,7,col);f(ox+17,12,2,3,'#c9a8a0');f(ox+14,7,1,3,'#6b5a4a');f(ox+17,7,1,3,'#6b5a4a');f(ox+15,11,1,1,'#222');f(ox+4,10,4,3,col);
    f(ox+1,21,2,8-((fr+ox)%2)*2,dk);f(ox+11,21,2,6+((fr+ox)%2)*2,dk);f(ox,14,1,6,dk)}
  f(18,12,36,2,'#6b3e1f');
  f(4,10,26,10,'#8b5a2b');for(let x=6;x<30;x+=5)f(x,10,1,10,'#6b3e1f');f(3,5,28,6,'#d9c06a');for(let x=4;x<30;x+=3)f(x,4+(x%2),1,2,'#c9a84f');
  blob(f,14,22,9,'#5b3a22');blob(f,14,22,7,'#8b5a2b');blob(f,14,22,2,'#5b3a22');for(let k=0;k<4;k++){const a=k*Math.PI/4+(fr?Math.PI/8:0);for(let i=2;i<8;i++)f(14+Math.round(Math.cos(a)*i),22+Math.round(Math.sin(a)*i),1,1,'#5b3a22')}
  f(28,5,5,6,'#ffffff');f(28,11,5,3,'#2f6f4f');f(29,1,4,4,'#c68a5a');f(28,1,6,1,'#f5f0e1')})));
const S_pagoda=mk(96,128,(g,f)=>{
  const Lc='#f2cf5b',M='#dcae36',D='#b18626',H='#fff0a8';
  const row=(y,w,h)=>{for(let r=0;r<h;r++){const x0=48-w/2|0,ww=w|0;f(x0,y+r,Math.ceil(ww*.55),1,Lc);f(x0+Math.ceil(ww*.55),y+r,ww-Math.ceil(ww*.55),1,D);f(x0,y+r,1,1,M)}};
  row(112,96,16);f(0,112,96,1,H);row(100,80,12);f(8,100,80,1,H);row(90,64,10);f(16,90,64,1,H);
  for(let y=50;y<90;y++){const t=(y-50)/40;row(y,16+Math.pow(t,.6)*42,1)}
  for(let i=0;i<5;i++)row(40+i*2,14-i*2,2);
  for(let y=26;y<40;y++)row(y,8-(40-y)*.25,1);
  f(42,20,12,2,M);f(44,18,8,2,Lc);f(46,22,4,4,Lc);
  f(47,6,2,12,Lc);f(47,2,2,3,'#ffffff');f(46,4,4,1,H);
  for(let x=4;x<92;x+=8)f(x,116,3,6,D);
  f(42,104,12,8,'#5b3a22');f(44,106,8,6,'#3a2a1f');
});
const S_mon=mk(120,92,(g,f)=>{
  const T='#6b3e1f',Td='#4f2c15',Tl='#86552c',Rf='#5a2a1a',Rd='#3e1c11',gd='#d9a52b';
  for(const px of [8,32,58,84,108])f(px,70,4,22,Td);
  f(2,66,116,5,Tl);f(2,70,116,2,Td);
  f(8,42,104,24,T);for(let x=10;x<112;x+=4)f(x,42,1,24,Td);
  for(const wx of [14,32,78,96]){f(wx,48,10,9,'#2a160b');f(wx,48,10,1,gd);f(wx+4,48,1,9,Td)}
  f(52,46,16,20,'#2a160b');f(52,46,16,1,gd);f(59,46,2,20,'#3a2010');
  f(50,71,20,3,Tl);f(48,75,24,3,T);f(46,79,28,3,Tl);f(44,83,32,3,T);f(42,87,36,3,Tl);
  for(let r=0;r<11;r++){const ww=Math.round(84+r*3.4);f(60-(ww>>1),31+r,ww,1,r===10?Rd:Rf)}
  f(1,42,118,1,gd);f(0,41,3,3,gd);f(117,41,3,3,gd);
  const tier=(y,w,h)=>{for(let r=0;r<h;r++){const ww=Math.round(w*(.6+.4*r/(h-1)));f(60-(ww>>1),y+r,ww,1,r===h-1?Rd:Rf)}f(60-(w>>1),y+h,w,1,gd);f(60-(w>>1)-1,y+h-1,2,2,gd);f(60+(w>>1)-1,y+h-1,2,2,gd)};
  f(44,29,32,2,T);tier(22,56,7);f(48,21,24,1,T);tier(14,40,7);f(52,13,16,1,T);tier(7,28,6);tier(2,16,5);
  f(59,0,2,3,gd);f(58,1,4,1,gd);
});
const S_post=mk(6,44,(g,f)=>{f(1,4,4,40,'#8c1d2c');f(2,4,1,40,'#b3242c');f(0,0,6,4,'#d9a52b');f(1,40,4,4,'#5a1219')});
const S_stove=mk(32,28,(g,f)=>{
  f(5,14,22,14,'#a0522d');f(5,14,22,2,'#b8673a');f(6,27,20,1,'#7a3b1f');f(11,19,10,8,'#2a160b');
  f(4,4,24,10,'#2b2b30');f(2,3,28,2,'#4a4a52');f(0,5,2,3,'#4a4a52');f(30,5,2,3,'#4a4a52');f(6,6,6,1,'#55555e');
});
const S_tea=mk(26,26,(g,f)=>{
  f(2,14,22,3,'#8a5a34');f(3,17,2,9,'#5b3a22');f(21,17,2,9,'#5b3a22');
  f(5,7,10,7,'#e9e2cf');f(15,9,4,2,'#e9e2cf');f(8,5,5,2,'#cfc6ad');f(10,4,1,1,'#7a1f2b');f(5,10,10,1,'#2f7d4a');f(3,8,2,4,'#cfc6ad');
  f(18,11,4,3,'#e9e2cf');f(18,11,4,1,'#7a5a1f');
});
const S_jar=mk(24,32,(g,f)=>{
  f(1,2,22,3,'#6b3e1f');f(0,4,24,1,'#4f2c15');f(2,5,2,25,'#5b3a22');f(20,5,2,25,'#5b3a22');f(2,25,20,2,'#7a4e2c');
  blob(f,12,18,6,'#b5652d');f(9,9,6,3,'#9c5223');f(8,8,8,2,'#6b3e1f');f(9,15,2,4,'#d08a52');f(17,11,3,3,'#d9d4c5');f(18,9,1,2,'#9a8f84');
});
const S_tub=mk(34,20,(g,f)=>{f(2,7,20,10,'#b9c3c9');f(1,5,22,3,'#d7dfe3');f(3,8,18,2,'#8fd0f5');f(4,17,16,2,'#97a3aa');f(24,12,9,7,'#8a5a34');f(25,9,7,3,'#e9e2cf');f(25,6,7,3,'#f4f1ea')});
const S_mat=mk(36,24,(g,f)=>{
  f(0,3,36,19,'#d8b86a');for(let y=4;y<21;y+=2)for(let x=(y%4?0:2);x<36;x+=4)f(x,y,2,1,'#c9a556');
  f(0,3,36,1,'#a8843e');f(0,21,36,1,'#a8843e');f(0,3,1,19,'#a8843e');f(35,3,1,19,'#a8843e');
  blob(f,24,11,6,'#8c1d2c');f(19,10,11,1,'#d9a52b');blob(f,24,10,4,'#b3242c');f(21,16,6,3,'#5a1219');
});
const S_speaker=mk(14,46,(g,f)=>{f(6,8,2,38,'#7a7f85');f(4,44,6,2,'#55595e');f(7,2,6,6,'#c9ced3');f(10,0,4,10,'#e0e4e8');f(6,4,2,2,'#55595e')});
const S_well=mk(28,30,(g,f)=>{f(3,14,22,14,'#9a8f84');for(let y=16;y<28;y+=4)for(let x=3+(y%8?0:3);x<25;x+=6)f(x,y,5,1,'#857a70');f(2,12,24,3,'#b5aa9e');f(5,13,18,1,'#3d6f96');
  f(3,0,2,12,'#6b3e1f');f(23,0,2,12,'#6b3e1f');f(2,0,24,2,'#5b3a22');f(13,2,1,7,'#d9c08a');f(11,9,5,3,'#6b3e1f')});
const S_wood=mk(36,24,(g,f)=>{for(let i=0;i<4;i++){const y=18-i*4,x=2+(i%2)*4;f(x,y,28,4,'#8b5a2b');f(x,y,28,1,'#a06b36');f(x,y,3,4,'#d9a066');f(x+1,y+1,1,2,'#b5803e')}f(30,4,2,18,'#5b3a22');f(4,4,2,18,'#5b3a22')});
const S_gong=mk(28,36,(g,f)=>{f(2,4,3,32,'#6b3e1f');f(23,4,3,32,'#6b3e1f');f(0,2,28,3,'#8c1d2c');f(0,1,3,3,'#d9a52b');f(25,1,3,3,'#d9a52b');f(13,5,1,5,'#d9c08a');
  for(let r=0;r<14;r++){const w=4+Math.round(r*1.3);f(14-(w>>1),10+r,w,1,r%5===4?'#b8860b':'#d4a017')}f(12,12,4,1,'#fff0a8');f(6,30,2,6,'#5b3a22');f(5,28,4,3,'#d9a52b')});
const S_stall=stallCols.map(([a,b])=>mk(48,44,(g,f)=>{
  f(4,14,2,24,'#5b3a22');f(42,14,2,24,'#5b3a22');
  for(let x=0;x<48;x+=6){f(x,4,6,10,(x/6)%2?b:a);f(x+1,14,4,2,(x/6)%2?b:a);f(x+2,16,2,1,(x/6)%2?b:a)}
  f(0,3,48,1,'#3d1a12');f(2,26,44,4,'#9a6a3c');f(4,30,40,8,'#7a4e2c');
  const goods=[['#7f8c8d','#95a5a6'],['#cfe3a6','#7cb342'],['#e6c35c','#c9a66b'],['#9b3b6b','#f5f0e1'],['#fff6d8','#6ab04c']];
  for(let i=0;i<6;i++){const c=goods[(i+Math.floor(a.length))%5];f(5+i*7,22,5,4,c[i%2])}
}));
const S_drum=mk(40,26,(g,f)=>{f(4,20,2,6,'#5b3a22');f(34,20,2,6,'#5b3a22');f(2,18,36,2,'#7a4e2c');
  for(let i=0;i<14;i++){const h=12-Math.abs(i-4)*.9|0;f(4+i*2,10-h/2|0,2,Math.max(4,h),i<4?'#b5652d':'#9c5223')}f(3,5,3,10,'#e9dcc0');f(2,6,1,8,'#cfc0a0');
  f(6,9,26,1,'#d9a52b');f(6,12,26,1,'#d9a52b');for(let i=0;i<6;i++)f(8+i*4,8,1,6,'#7a1f2b')});
/* item icons (16x16) used in the market, HUD and above heads */
function makeIcon(id){return mk(16,16,(g,f)=>{const Bl=(x,y,r,c)=>blob(f,x,y,r,c);
  const sack=(c,d)=>{f(4,5,8,9,c);f(3,8,10,6,c);f(5,3,6,2,d);f(6,2,4,1,'#8a6a3a');f(5,9,6,2,d)};
  switch(id){
  case 'fish':f(2,6,9,5,'#7f8c8d');f(3,5,7,1,'#95a5a6');f(3,11,7,1,'#6b7778');f(11,6,2,5,'#6b7778');f(13,4,2,3,'#6b7778');f(13,10,2,3,'#6b7778');f(4,7,1,1,'#111');f(1,8,2,1,'#5a6566');f(3,4,1,2,'#5a6566');break;
  case 'pea':sack('#e6c35c','#c9a03c');break;
  case 'rice':sack('#c9a66b','#a8844a');break;
  case 'coffee':sack('#5b3a22','#3d2614');break;
  case 'banana':f(5,2,6,12,'#cfe3a6');f(6,2,1,12,'#e6f2c8');f(5,6,6,1,'#a9c47e');f(5,10,6,1,'#a9c47e');f(5,14,6,1,'#8fae64');break;
  case 'lemon':for(const x of [4,7,10]){f(x,2,2,9,'#7cb342');f(x,11,2,4,'#e8e0b0')}f(3,10,10,1,'#b58a5a');break;
  case 'onion':Bl(5,10,3,'#9b3b6b');Bl(11,10,3,'#8a2f5e');f(5,5,1,3,'#7cb342');f(11,5,1,3,'#7cb342');f(4,9,1,1,'#c96a9a');f(10,9,1,1,'#c96a9a');break;
  case 'noodle':f(1,11,14,3,'#e8e8e8');f(2,14,12,1,'#c9c9c9');for(let y=6;y<11;y++)f(3,y,10,1,y%2?'#fff6d8':'#e8d9a8');break;
  case 'fritter':Bl(5,9,4,'#b5651d');Bl(11,8,4,'#c97b2a');f(4,8,1,1,'#e0a050');f(11,7,1,1,'#e0a050');f(6,11,1,1,'#7a3b0f');break;
  case 'egg':Bl(6,9,3,'#f5f0e1');Bl(10,9,3,'#ece5cf');f(5,7,1,1,'#fff');f(10,7,1,1,'#fff');break;
  case 'lime':Bl(6,9,4,'#6ab04c');Bl(11,10,3,'#7bc35a');f(5,7,1,1,'#b8e09a');break;
  case 'cori':f(8,6,1,8,'#4e8f2f');Bl(5,6,2,'#5cb85c');Bl(11,6,2,'#5cb85c');Bl(8,3,2,'#6cc96c');Bl(5,11,2,'#5cb85c');Bl(11,11,2,'#5cb85c');break;
  case 'choc':f(3,3,10,10,'#5a3218');for(let i=5;i<13;i+=3){f(3,i,10,1,'#40220f');f(i,3,1,10,'#40220f')}f(3,10,10,3,'#c0392b');break;
  case 'bread':Bl(8,9,5,'#d9a45b');f(4,6,8,2,'#e8bb72');f(6,8,1,4,'#b8803a');f(9,8,1,4,'#b8803a');break;
  case 'ice':for(let r=0;r<8;r++)f(5+(r>>1),7+r,6-r+(r>>1)*0,1,'#d9a066');Bl(8,5,4,'#f8c8dc');f(6,3,2,1,'#fff');break;
  case 'jrice':sack('#f5f0e1','#d9d2bf');break;
  case 'sticky':sack('#efe8d8','#cfc6ad');f(6,10,4,1,'#e0d8c8');break;
  case 'sugar':sack('#ffffff','#dcdcdc');break;
  case 'jasmine':for(const [x,y] of [[5,6],[10,5],[8,10],[4,11],[11,11]]){Bl(x,y,2,'#ffffff');f(x,y,1,1,'#f5e7a0')}f(7,13,2,2,'#3e7d3a');break;
  case 'dfish':for(const y of [4,10]){f(2,y,10,3,'#a8743a');f(12,y-1,3,5,'#8a5a2a');f(3,y,1,1,'#222')}break;
  case 'mango':Bl(8,9,5,'#7bbf3a');f(5,6,3,2,'#a8d870');f(8,3,1,2,'#6b4423');break;
  case 'snoodle':f(1,11,14,3,'#e8e8e8');for(let y=6;y<11;y++)f(3,y,10,1,y%2?'#f5ecd0':'#e3d6b0');f(4,7,2,1,'#fff');break;
  case 'chicken':Bl(7,9,4,'#e0a070');f(10,10,4,2,'#f0e0c8');f(13,9,2,4,'#fff');f(5,7,2,1,'#f0c090');break;
  case 'tomato':Bl(6,10,3,'#e03c2c');Bl(11,9,3,'#d9302a');f(5,6,2,2,'#3e7d3a');f(10,5,2,2,'#3e7d3a');f(5,9,1,1,'#ff8a7a');break;
  case 'peanut':for(const [x,y] of [[4,7],[9,6],[6,11],[11,11]]){f(x,y,4,2,'#c9a26b');f(x+1,y+1,2,1,'#a8844a')}break;
  case 'mustard':f(4,4,8,11,'#cfe8f0');f(5,7,6,7,'#6b9a3a');f(4,3,8,2,'#b5652d');f(6,9,1,3,'#8ab85a');break;
  case 'turmeric':f(3,8,10,4,'#e08a1a');f(5,6,3,3,'#e08a1a');f(10,11,3,2,'#c06a10');f(6,9,4,1,'#f5b04a');break;
  case 'oil':f(6,2,4,3,'#d9a52b');f(5,5,6,10,'#f2c230');f(6,6,1,8,'#ffe27a');f(5,10,6,2,'#c0392b');break;
  case 'sesame':f(2,10,12,4,'#8b5a2b');f(3,9,10,2,'#f5f0e1');for(let i=0;i<6;i++)f(4+i*1.5|0,8+(i%2),1,1,'#e0d8c0');break;
  case 'agar':f(4,3,8,11,'#e74c3c');f(5,5,6,4,'#ffffff');f(6,10,4,2,'#f5c518');break;
  case 'coconut':Bl(8,9,5,'#6b4423');Bl(8,9,3,'#f5f0e1');f(6,5,2,1,'#8a5a32');break;
  case 'yaysein':f(2,8,12,5,'#e9e2cf');f(3,13,10,1,'#cfc6ad');f(3,7,10,2,'#cfe8fb');f(5,6,3,2,'#ffffff');f(9,6,2,1,'#ffffff');f(11,5,3,2,'#a8743a');f(4,5,2,1,'#7bbf3a');break;
  case 'shan':f(2,8,12,4,'#f4f1ea');f(3,12,10,1,'#d9d4c5');f(3,7,10,2,'#f5ecd0');f(6,6,4,2,'#d9552b');f(4,6,1,1,'#c9a26b');f(11,6,1,1,'#c9a26b');f(9,5,2,1,'#6b9a3a');break;
  case 'seehtamin':f(1,12,14,2,'#e8e8e8');Bl(8,9,4,'#f2c230');f(6,6,4,2,'#f2c230');f(6,7,1,1,'#ffffff');f(9,8,1,1,'#ffffff');f(7,10,1,1,'#ffffff');break;
  case 'kyaukkyaw':f(1,12,14,2,'#e8e8e8');f(3,8,4,4,'#f4f1ea');f(8,8,4,4,'#9be29b');f(5,4,4,4,'#f4f1ea');f(3,8,4,1,'#ffffff');f(8,8,4,1,'#c8f2c8');break;
  case 'mohinga':f(2,8,12,4,'#f4f1ea');f(3,12,10,1,'#d9d4c5');f(5,13,6,1,'#cfc8b6');f(3,7,10,2,'#d98c3a');f(4,7,3,1,'#fff1c9');f(9,7,2,1,'#fff1c9');f(7,6,2,2,'#fff');f(7,6,1,1,'#f5c518');f(11,6,2,1,'#b5651d');f(6,2,1,3,'rgba(255,255,255,.8)');f(9,1,1,3,'rgba(255,255,255,.6)');break;
  case 'tea':f(4,7,8,6,'#e9e2cf');f(4,7,8,2,'#8a6a2a');f(5,13,6,1,'#cfc6ad');f(5,10,6,1,'#2f7d4a');f(7,3,1,3,'rgba(255,255,255,.8)');break;
  case 'water':f(5,4,6,10,'#d6eefc');f(5,7,6,7,'#7cc3f0');f(5,4,6,1,'#fff');f(6,8,1,4,'#bfe6ff');break;
  case 'wood':f(1,9,14,3,'#8b5a2b');f(2,6,12,3,'#9c6633');f(3,3,10,3,'#8b5a2b');f(1,9,2,3,'#d9a066');f(2,6,2,3,'#d9a066');f(3,3,2,3,'#d9a066');break;
  case 'waterpot':Bl(8,9,5,'#b5652d');f(5,3,6,3,'#9c5223');f(6,4,4,1,'#3d8fd6');f(5,8,2,3,'#d08a52');break;
  case 'tray':f(1,11,14,3,'#d9a52b');f(2,14,12,1,'#a87a14');Bl(8,8,5,'#b3242c');f(4,10,9,1,'#d9a52b');f(7,2,2,2,'#d9a52b');f(5,6,2,1,'#e56a74');break;
  case 'dirty':f(3,8,10,4,'#cfcac0');f(4,12,8,1,'#a9a398');f(4,8,5,1,'#8a6a3a');f(9,9,2,1,'#b5803e');break;
  case 'bowl':f(3,8,10,4,'#f4f1ea');f(4,12,8,1,'#d9d4c5');f(3,8,10,1,'#fff');break;
  case 'pistol':f(2,6,10,4,'#ff6f61');f(9,9,3,5,'#ff6f61');f(12,7,3,2,'#45aaf2');f(4,4,4,2,'#f5c518');f(3,7,6,1,'#ff9a8f');break;
  case 'soaker':f(1,6,13,4,'#2f7d4a');f(3,3,6,3,'#f5c518');f(4,10,3,4,'#2f7d4a');f(14,7,2,2,'#45aaf2');f(9,4,3,2,'#7ec8e3');break;
  case 'garland':for(let i=0;i<10;i++){const a=i/10*6.283;Bl(8+Math.round(Math.cos(a)*5),8+Math.round(Math.sin(a)*5),1,i%2?'#ffffff':'#f5e7a0')}f(7,13,2,2,'#c2365a');break;
  case 'samosa':f(3,9,6,4,'#e9e2cf');f(3,9,6,1,'#8a6a2a');for(let r=0;r<5;r++)f(9+r,13-r,7-r*1.4|0,1,'#d9a45b');f(10,12,3,1,'#b8803a');break;
  case 'juice':f(5,3,6,11,'#e9f5d0');f(5,6,6,8,'#c9d96a');f(5,3,6,1,'#fff');f(9,1,1,5,'#c2365a');break;
  case 'montlin':for(const [x,y] of [[4,6],[9,6],[6,10]]){Bl(x+1,y+1,2,'#f2d48a');f(x,y,2,1,'#fff6d0')}break;
  case 'jaggery':for(const [x,y] of [[3,8],[8,6],[6,11]]){f(x,y,5,4,'#8a5a2b');f(x,y,5,1,'#b07a3c')}break;
  case 'balm':Bl(8,10,5,'#e0b028');f(4,7,9,2,'#c0392b');f(6,9,4,2,'#fff6d0');break;
  case 'petrol':f(6,2,4,2,'#c0392b');f(5,4,6,11,'#e8f4ff');f(5,7,6,8,'#f2a33a');f(6,8,1,6,'#ffd28a');break;
  case 'credit':f(4,2,8,13,'#2c3e50');f(5,3,6,9,'#7ec8e3');f(7,13,2,1,'#95a5a6');f(6,6,4,2,'#fff');break;
  case 'shirtR':case 'shirtB':case 'shirtG':{const c=ITEM[id].outfit;f(3,3,10,6,c[0]);f(1,3,3,4,c[0]);f(12,3,3,4,c[0]);f(6,3,4,1,'#fff');f(4,9,8,6,c[1]);break}
  case 'glasses':Bl(5,8,3,'#2c3e50');Bl(11,8,3,'#2c3e50');Bl(5,8,2,'#bfe6ff');Bl(11,8,2,'#bfe6ff');f(7,7,2,1,'#2c3e50');f(1,7,2,1,'#2c3e50');f(13,7,2,1,'#2c3e50');break;
  case 'iceblk':f(3,4,10,9,'#d6f0ff');f(3,4,10,2,'#ffffff');f(11,6,2,7,'#a8d8f5');f(5,8,2,2,'#ffffff');break;
  case 'lotus':Bl(8,10,3,'#f6a5c0');f(7,4,2,6,'#f8c8dc');f(4,7,2,4,'#f8c8dc');f(10,7,2,4,'#f8c8dc');f(7,13,2,3,'#3e7d3a');break;
  case 'slipper':break;
  }})}

const ICON={};
for(const id of [...ITEMS.map(i=>i.id),...DISHES.map(d=>d.id),'tea','water','wood','waterpot','tray','dirty','bowl','glasses'])if(!ICON[id])ICON[id]=makeIcon(id);
const iconURL={};const iconSrc=id=>iconURL[id]||(iconURL[id]=ICON[id].toDataURL());
/* slippers for the pagoda quest: [strap, sole, velvet?] */
const SLIPPERS=[['#b3242c','#d9a52b',1],['#b3242c','#6b3e1f',1],['#2c3e50','#d9a52b',1],['#b3242c','#d9a52b',0],['#2f7d4a','#d9a52b',1],['#7a3b69','#c9c9c9',0]];
const S_slip=SLIPPERS.map(([st,so,vel])=>mk(16,16,(g,f)=>{for(const x of [2,9]){f(x,3,5,11,'#3d2a1a');f(x+1,4,3,9,so);f(x,6,5,3,st);if(vel){f(x,6,5,1,'rgba(255,255,255,.35)')}f(x+2,5,1,1,so)}}));

/* ---------- v2 sprites ---------- */
const S_tray=[0,1,2,3,4,5,6].map(v=>mk(30,16,(g,f)=>{f(2,13,26,3,'rgba(0,0,0,.18)');blob(f,15,8,7,'#8a5a2b');for(let dy=-5;dy<=5;dy++){const w=Math.floor(Math.sqrt(25-dy*dy)*2);f(15-w,8+dy*.5|0,w*2,1,dy%2?'#c9a26b':'#b58a4e')}
  f(1,7,28,2,'#8a5a2b');f(3,6,24,1,'#d9b97a');
  const G2=[['#7cb342','#e8e0b0'],['#ffffff','#f5e7a0'],['#b5651d','#c97b2a'],['#f2d48a','#8a5a2b'],['#e03c2c','#7bbf3a'],['#7f8c8d','#a8743a'],['#6ab04c','#f5c518']][v];
  for(let i=0;i<9;i++){const x=6+(i%5)*4,y=3+((i/5)|0)*3;f(x,y,3,2,G2[i%2]);f(x,y,1,1,'rgba(255,255,255,.4)')}}));
const UMB=[['#c2365a','#fff7e3'],['#2c4a7a','#9fd5ff'],['#2f7d4a','#fff2a8'],['#d9a52b','#7a1f2b']];
const S_umbrella=UMB.map(([a,b])=>mk(44,40,(g,f)=>{f(21,10,2,30,'#5b3a22');
  for(let r=0;r<11;r++){const w=6+r*3.6|0;for(let x=22-w;x<22+w;x++){const seg=Math.floor(((x-22)/(w||1)+1)*3)%2;f(x,1+r,1,1,seg?a:b)}}
  for(let x=2;x<42;x+=4)f(x,12,2,2,a);f(20,0,4,2,'#5b3a22')}));
const SHOPC=[['#7a1f2b','#f2cf5b','#8a5530'],['#2c6fa8','#e8f4ff','#d2ae6e'],['#2f7d4a','#ffffff','#e9e2cf'],['#5a2d82','#f5c518','#8a5530'],['#c0392b','#fff2a8','#b5aa9e']];
const S_shophouse=SHOPC.map(([aw,aw2,wall],v)=>outline(mk(64,64,(g,f)=>{
  f(3,60,58,4,'rgba(0,0,0,.18)');
  f(6,14,52,46,wall);for(let y=16;y<60;y+=4)f(6,y,52,1,'rgba(0,0,0,.08)');
  for(let r=0;r<12;r++){const w=56+r*.4|0;f(32-(w>>1),2+r,w,1,r%3===2?'#6d7880':'#95a2ab')}f(4,13,56,2,'#55595e');
  f(10,17,44,8,'#3d1a12');f(11,18,42,6,aw2);for(const [bx,bw] of [[13,6],[21,4],[27,10],[39,4],[45,6]])f(bx,20,bw,2,aw);
  f(8,40,48,20,'#2a1a10');for(let y=41;y<60;y+=2)f(9,y,46,1,'#3d2a1a');
  for(let x=4;x<60;x+=8){f(x,26,8,6,aw);f(x+4,26,4,6,aw2);f(x,32,8,1,'rgba(0,0,0,.25)')}for(let x=6;x<60;x+=8){f(x,32,4,2,aw);f(x+1,34,2,1,aw)}
  f(10,46,44,4,'#9a6a3c');f(10,50,44,1,'#6b3e1f');f(12,51,2,9,'#6b3e1f');f(50,51,2,9,'#6b3e1f');
  if(v===0){for(const sx of [4,54]){f(sx,54,6,2,'#2a7fc4');f(sx+1,56,1,4,'#2a7fc4');f(sx+4,56,1,4,'#2a7fc4')}f(2,50,10,3,'#c0392b');f(52,50,10,3,'#c0392b')}
  if(v===4)for(let i=0;i<5;i++){f(14+i*8,40,4,6,'#e8f4ff');f(14+i*8,42,4,4,'#f2a33a')}
})));
const S_fenceH=mk(16,16,(g,f)=>{f(0,5,16,2,'#8b5a2b');f(0,10,16,2,'#8b5a2b');f(0,5,16,1,'#a8743a');f(1,2,2,13,'#6b3e1f');f(13,2,2,13,'#6b3e1f');f(1,2,2,1,'#a8743a');f(13,2,2,1,'#a8743a');f(0,15,16,1,'rgba(0,0,0,.15)')});
const S_fenceV=mk(16,22,(g,f)=>{f(7,0,2,22,'#8b5a2b');f(6,0,1,22,'#a8743a');f(5,4,6,3,'#6b3e1f');f(5,14,6,3,'#6b3e1f');f(9,0,1,22,'rgba(0,0,0,.2)')});
const S_coop=outline(mk(36,34,(g,f)=>{f(3,31,30,3,'rgba(0,0,0,.18)');for(const px of [6,28])f(px,22,3,10,'#5b3a22');
  f(4,12,28,12,'#8b5a2b');for(let x=5;x<32;x+=3)f(x,12,1,12,'#6b3e1f');f(14,15,8,9,'#2a1a10');f(18,24,4,8,'#a8743a');for(let y=25;y<32;y+=2)f(18,y,4,1,'#6b3e1f');
  for(let r=0;r<10;r++){const w=10+r*3;f(18-(w>>1),2+r,w,1,r%3===2?'#a8843e':'#c9a556')}f(2,11,32,2,'#a8843e');f(16,1,4,2,'#d9c08a')}));
const S_hay=mk(16,14,(g,f)=>{blob(f,8,8,6,'#d9c06a');for(let i=0;i<14;i++)f(2+i,4+(i*7)%7,1,3,i%2?'#c9a84f':'#f0dc98');f(2,13,12,1,'rgba(0,0,0,.18)')});
const S_trough=mk(48,12,(g,f)=>{f(2,4,44,6,'#8b5a2b');f(3,4,42,2,'#5b9bd5');f(2,10,44,2,'rgba(0,0,0,.18)');f(4,7,40,1,'#6b3e1f')});
const S_clutter={basket:mk(14,12,(g,f)=>{f(1,4,12,7,'#b58a4e');for(let x=1;x<13;x+=2)f(x,4,1,7,'#8a5a2b');f(0,3,14,2,'#d9b97a');f(3,1,8,3,'#7cb342');f(1,11,12,1,'rgba(0,0,0,.18)')}),
  sack:mk(14,14,(g,f)=>{blob(f,7,8,5,'#e6d4a8');f(4,2,6,3,'#d4c090');f(5,1,4,1,'#8a6a3a');f(4,8,6,1,'#c9b07a');f(2,13,10,1,'rgba(0,0,0,.18)')}),
  crate:mk(14,12,(g,f)=>{f(1,2,12,9,'#a8743a');f(1,2,12,1,'#c9955a');f(1,6,12,1,'#7a4e2c');f(3,1,8,2,'#e03c2c');f(1,11,12,1,'rgba(0,0,0,.18)')})};
const S_bikeStall=S_moto[0][0];

/* ---------- ground ---------- */
const ground=document.createElement('canvas');ground.width=MW*TILE;ground.height=MH*TILE;
{const g=ground.getContext('2d');const f=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
for(let ty=0;ty<MH;ty++)for(let tx=0;tx<MW;tx++){const t=map[idx(tx,ty)],X=tx*16,Y=ty*16;
  if(t===G){const edge=tx<2||ty<2||tx>=MW-2||ty>=MH-2;f(X,Y,16,16,edge?'#3f7d34':'#6cae48');
    if(!edge){for(let i=0;i<10;i++)f(X+ri(0,15),Y+ri(0,15),1,1,pick(['#5f9f3e','#79bb52','#64a643','#74b64e']));
      for(let i=0;i<3;i++){const x=X+ri(1,14),y=Y+ri(2,14);f(x,y-2,1,2,'#4f8a33');f(x+1,y-1,1,1,'#8ccc62')}}
    if(rnd()<.05)f(X+ri(2,12),Y+ri(2,12),2,2,pick(['#ff9ec7','#fff7e3','#f5c518']));if(rnd()<.06)f(X+ri(2,13),Y+ri(2,13),1,1,'#f5c518')}
  else if(t===R){f(X,Y,16,16,'#d6b384');for(let i=0;i<7;i++)f(X+ri(0,15),Y+ri(0,15),1,1,pick(['#c7a574','#e6caa0','#bf9d6a','#cfae7c']));
    const hr=[18,19,38,39,60,61].includes(ty),vr=[12,13,34,35,66,67,96,97].includes(tx);
    if(hr&&!vr){f(X,Y+(ty%2?3:11),16,1,'#c09a68');f(X,Y+(ty%2?4:12),16,1,'#e2c69c')}
    if(vr&&!hr){f(X+(tx%2?3:11),Y,1,16,'#c09a68');f(X+(tx%2?4:12),Y,1,16,'#e2c69c')}
    if(tget(tx-1,ty)===G){f(X,Y,1,16,'#b89463');for(let i=0;i<3;i++)f(X,Y+ri(0,14),1,2,'#6aae47')}if(tget(tx+1,ty)===G){f(X+15,Y,1,16,'#b89463');for(let i=0;i<3;i++)f(X+15,Y+ri(0,14),1,2,'#6aae47')}
    if(tget(tx,ty-1)===G){f(X,Y,16,1,'#b89463');for(let i=0;i<3;i++)f(X+ri(0,15),Y,1,2,'#6aae47')}if(tget(tx,ty+1)===G){f(X,Y+15,16,1,'#b89463');for(let i=0;i<3;i++)f(X+ri(0,15),Y+14,1,2,'#6aae47')}}
  else if(t===W){f(X,Y,16,16,'#3d8fd6');if(rnd()<.5)f(X+ri(0,10),Y+ri(2,13),5,1,'#4fa2e4');
    if(tget(tx,ty-1)===SA)f(X,Y,16,2,'#8fd0f5');if(tget(tx,ty+1)===SA)f(X,Y+14,16,2,'#2f78bb')}
  else if(t===B){f(X,Y,16,16,'#9b6b3e');for(let y=3;y<16;y+=4)f(X,Y+y,16,1,'#6e4628');
    if(tget(tx-1,ty)===W||tget(tx-1,ty)===SA)f(X,Y,2,16,'#5b3a22');if(tget(tx+1,ty)===W||tget(tx+1,ty)===SA)f(X+14,Y,2,16,'#5b3a22')}
  else if(t===SA){f(X,Y,16,16,'#e9d29a');for(let i=0;i<4;i++)f(X+ri(0,15),Y+ri(0,15),1,1,'#d6bb7c')}
  else if(t===P){f(X,Y,16,16,'#e7dcc8');f(X,Y,16,1,'#cbbda3');f(X,Y,1,16,'#cbbda3');f(X+8,Y+8,8,1,'#d8ccb4')}
}
// red carpet path to the pagoda and monastery
f(46*16+4,15*16,32,3*16,'#b3242c');f(46*16+6,15*16,28,3*16,'#c8424c');
}
const miniBase=document.createElement('canvas');miniBase.width=MW;miniBase.height=MH;
{const g=miniBase.getContext('2d');const cols=['#5ea43f','#d9b98a','#3d8fd6','#9b6b3e','#e9d29a','#e7dcc8'];
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){g.fillStyle=solid[idx(x,y)]&&map[idx(x,y)]===G?'#3c7a33':cols[map[idx(x,y)]];g.fillRect(x,y,1,1)}
g.fillStyle='#f5c518';g.fillRect(45,6,5,6);g.fillStyle='#6b3e1f';g.fillRect(75,8,8,5);g.fillStyle='#b3242c';g.fillRect(37,41,26,2)}
