/* world.js — builds the village: terrain, roads, buildings, market, shops and interaction spots. */
"use strict";
const objs=[],inter=[],statics=[],sellerAt=[];

/* river, roads, plazas */
const riverY=[];
for(let x=0;x<MW;x++){const cy=Math.round(70+Math.sin(x/14)*2.2+Math.sin(x/5)*.8);riverY[x]=cy;for(let dy=-4;dy<=4;dy++)tset(x,cy+dy,Math.abs(dy)<=2?W:SA)}
const road=(x,y)=>{const t=tget(x,y);if(t===W)tset(x,y,B);else if(t!==B&&t>=0)tset(x,y,R)};
for(const y of [18,38,60])for(let x=2;x<MW-2;x++)for(let k=0;k<2;k++)road(x,y+k);
for(const x0 of [12,34,66,96])for(let y=2;y<MH-2;y++)for(let k=0;k<2;k++)road(x0+k,y);
fillT(36,3,58,15,P);fillT(46,16,48,17,R);          // pagoda plaza
fillT(47,20,48,37,R);                              // pagoda footpath from the main road
fillT(70,3,88,15,P);fillT(78,16,80,17,R);          // monastery yard
fillT(37,41,62,57,P);fillT(48,58,50,59,R);fillT(48,40,50,40,R); // feast pavilion
fillT(3,41,30,57,R);                               // market ground

/* pagoda + gong */
objs.push({t:'pagoda',x:47*16,y:12*16});mark(44,7,6,5);
const gong={t:'gong',x:54.5*16,y:13*16};objs.push(gong);mark(54,12,1,1);
inter.push({kind:'gong',x:gong.x,y:gong.y+10,r:26});
const PAGODA_DOOR={x:47.5*16,y:13*16+6};
/* monastery */
const mon={t:'monastery',x:79*16,y:13*16};objs.push(mon);mark(75,8,8,5);
inter.push({kind:'monastery',x:mon.x,y:mon.y+16,r:34});
/* feast pavilion */
const PX0=37*16,PX1=63*16,PY0=41*16,PY1=58*16;
const inPavilion=(x,y)=>x>PX0-8&&x<PX1+8&&y>PY0-8&&y<PY1+8;
for(const [px,py] of [[PX0+4,PY0+8],[PX1-4,PY0+8],[PX0+4,PY1-2],[PX1-4,PY1-2]])objs.push({t:'post',x:px,y:py});
const stoves=[39,41,43].map(tx=>{const o={t:'stove',x:(tx+.5)*16,y:44*16};objs.push(o);mark(tx,43,1,1);return o});
inter.push({kind:'pot',x:41.5*16,y:45*16+2,r:20});inter.push({kind:'stove',i:0,x:39.5*16,y:45*16+2,r:20});inter.push({kind:'stove',i:2,x:43.5*16,y:45*16+2,r:20});
objs.push({t:'teastand',x:47.5*16,y:44*16});mark(47,43,1,1);inter.push({kind:'tea',x:47.5*16,y:45*16+2,r:20});
objs.push({t:'jar',x:50.5*16,y:44*16});mark(50,43,1,1);inter.push({kind:'jar',x:50.5*16,y:45*16+2,r:20});
objs.push({t:'tub',x:54.5*16,y:44*16});mark(54,43,2,1);inter.push({kind:'tub',x:55*16,y:45*16+2,r:22});
const speaker={t:'speaker',x:60.5*16,y:44*16};objs.push(speaker);mark(60,43,1,1);
const seats=[];
for(const ty of [49,54])for(const tx of [40,46,52,58]){const mx=(tx+1)*16,my=ty*16;seats.push({mx,my,x:mx-9,y:my+6,guest:null,dirty:0,mat:true})}

/* ---------- shops ---------- */
const stallCols=[['#c2365a','#fff7e3'],['#2f7d4a','#fff2a8'],['#2c4a7a','#ffe0ef'],['#d9a52b','#7a1f2b'],['#8c1d2c','#f2cf5b'],['#f3e3bd','#6b3e1f']];
const queueShops=[];
for(const s of SHOPS){const [sx,sy]=s.at;
  if(s.kind==='stall'){if(map[idx(sx,sy)]===G)fillT(sx,sy-1,sx+3,sy+3,G);
    const o={t:'stall',x:(sx+1.5)*16,y:(sy+2)*16,v:s.v,shop:s};objs.push(o);mark(sx,sy,3,2);mark(sx,sy-1,4,5,false);
    s.ix=o.x;s.iy=o.y+8;s.seller=[o.x,o.y-9];s.obj=o}
  else if(s.kind==='tray'){const o={t:'tray',x:(sx+.5)*16,y:(sy+1)*16-2,shop:s};objs.push(o);mark(sx,sy,1,1);
    objs.push({t:'umbrella',x:o.x,y:o.y+2,v:SHOPS.indexOf(s)%4});
    s.ix=o.x;s.iy=o.y+12;s.seller=[o.x+1,o.y-9];s.sit=true;s.obj=o}
  else{const o={t:'shophouse',x:(sx+2)*16,y:(sy+2)*16,v:s.v,shop:s};objs.push(o);mark(sx,sy,4,2);
    s.ix=o.x;s.iy=o.y+12;s.seller=[o.x+20,o.y+4];s.obj=o}
  inter.push({kind:'shop',x:s.ix,y:s.iy,r:s.kind==='shop'?28:24,shop:s});
  if(s.q)queueShops.push(s)}
/* thanaka stall (fun extra) */
{const s={t:'stall',x:(23+1.5)*16,y:(48+2)*16,v:5,thanaka:true};objs.push(s);mark(23,48,3,2);inter.push({kind:'thanaka',x:s.x,y:s.y+8,r:26,fun:'thanaka'});sellerAt.push([s.x,s.y-9])}
/* decorative ground vendors and market clutter (the market is meant to feel packed) */
const decoTrays=[[27,54,0],[25,56,1],[10,52,2],[29,51,3],[4,57,4],[18,56,5],[14,50,6]];
for(const [tx,ty,v] of decoTrays){if(occ[idx(tx,ty)])continue;const o={t:'tray',x:(tx+.5)*16,y:(ty+1)*16-2,deco:v};objs.push(o);mark(tx,ty,1,1);sellerAt.push([o.x+1,o.y-9,true]);if(v%2===0)objs.push({t:'umbrella',x:o.x,y:o.y+2,v:v%4})}
for(const [tx,ty,k] of [[6,46,'basket'],[10,46,'sack'],[18,46,'crate'],[22,46,'basket'],[26,46,'sack'],[30,44,'crate'],[2,52,'crate'],[30,56,'basket'],[11,57,'sack'],[20,52,'basket'],[16,57,'crate'],[27,57,'basket']]){
  if(occ[idx(tx,ty)])continue;objs.push({t:'clutter',k,x:tx*16+8,y:ty*16+12});mark(tx,ty,1,1)}
const MARKET={x0:3*16,y0:41*16,x1:31*16,y1:58*16,cx:17*16,cy:50*16};
const inMarket=(x,y)=>x>MARKET.x0&&x<MARKET.x1&&y>MARKET.y0&&y<MARKET.y1;

/* well + woodpile */
const well={t:'well',x:28.5*16,y:64*16};objs.push(well);mark(28,63,1,1);inter.push({kind:'well',x:well.x,y:well.y+10,r:24});
const wood={t:'wood',x:7*16,y:64*16};objs.push(wood);mark(6,63,2,1);inter.push({kind:'wood',x:wood.x,y:wood.y+10,r:26});
mark(26,62,5,4,false);mark(4,62,6,4,false);

/* Thingyan mandat stages facing the main road */
const mandatDefs=[['ရွှေမဏ္ဍပ်','Shwe Mandat','#c8962a','#b3242c','#f2e2b0'],['ပိတောက်မဏ္ဍပ်','Padauk Mandat','#e0b028','#2f7d4a','#fff2a8']];
const mandats=[],barrels=[];
function addBarrel(tx,ty){const b={t:'barrel',x:(tx+.5)*16,y:(ty+1)*16-1};objs.push(b);barrels.push(b);mark(tx,ty,1,1);inter.push({kind:'barrel',x:b.x,y:b.y+10,r:22})}
[[38,33],[76,33]].forEach(([mx,my],i)=>{fillT(mx-1,my-1,mx+8,my+4,G);mark(mx-1,my-1,10,6,false);mark(mx,my,6,3);
  const m={t:'mandat',x:(mx+3)*16,y:(my+3)*16,spr:i,cd:0,my:mandatDefs[i][0],en:mandatDefs[i][1]};objs.push(m);mandats.push(m);
  inter.push({kind:'mandat',x:m.x,y:m.y+10,r:34,m});addBarrel(mx+7,my+2)});
addBarrel(45,59);addBarrel(31,47);addBarrel(98,47);addBarrel(64,20);addBarrel(33,58);addBarrel(60,24);
const shrine={t:'shrine',x:39*16,y:10*16};objs.push(shrine);mark(38,8,2,2);
fillT(39,62,43,64,G);mark(39,62,5,3,false);const monStall={t:'stall',x:41.5*16,y:64*16,v:2};objs.push(monStall);mark(40,62,3,2);sellerAt.push([monStall.x,monStall.y-9]);

/* fun spots */
fillT(99,42,106,50,R);mark(99,42,8,9,false);
const CL={x:102.5*16,y:46*16},clPlayers=[];
for(let i=0;i<4;i++){const a=i/4*6.283+.4;clPlayers.push([CL.x+Math.cos(a)*34,CL.y+Math.sin(a)*22])}
inter.push({kind:'chinlone',x:CL.x,y:CL.y+34,r:30,fun:'chinlone'});
const BAND={x:55*16,y:35*16};fillT(51,33,59,36,G);mark(51,33,9,4,false);mark(54,34,3,1);objs.push({t:'drum',x:BAND.x,y:BAND.y});
inter.push({kind:'drum',x:BAND.x,y:BAND.y+26,r:30,fun:'drum'});

/* chicken yard: a big fenced yard with two coops and a gate on the south side */
const YARD={x0:15,y0:22,x1:31,y1:36};
const YARDPX={x0:(YARD.x0+1)*16+4,y0:(YARD.y0+1)*16+6,x1:YARD.x1*16-4,y1:YARD.y1*16-2,cx:23.5*16,cy:30*16};
const inYard=(x,y)=>x>YARD.x0*16&&x<(YARD.x1+1)*16&&y>YARD.y0*16&&y<(YARD.y1+1)*16;
fillT(YARD.x0-1,YARD.y0-1,YARD.x1+1,YARD.y1+1,G);mark(YARD.x0-1,YARD.y0-1,YARD.x1-YARD.x0+3,YARD.y1-YARD.y0+3,false);
for(let x=YARD.x0;x<=YARD.x1;x++)for(const y of [YARD.y0,YARD.y1]){if(y===YARD.y1&&x>=22&&x<=24)continue;mark(x,y,1,1);objs.push({t:'fence',h:1,x:x*16+8,y:y*16+12})}
for(let y=YARD.y0+1;y<YARD.y1;y++)for(const x of [YARD.x0,YARD.x1]){mark(x,y,1,1);objs.push({t:'fence',h:0,x:x*16+8,y:y*16+12})}
for(const [cx,cy] of [[18,24],[27,24]]){objs.push({t:'coop',x:(cx+1)*16,y:(cy+2)*16});mark(cx,cy,2,2)}
for(const [hx,hy] of [[17,33],[29,33],[23,24]]){objs.push({t:'hay',x:hx*16+8,y:hy*16+12});mark(hx,hy,1,1)}
objs.push({t:'trough',x:23*16+8,y:30*16+10});mark(22,30,3,1);
const COOP={x:23.5*16,y:37*16+10};
inter.push({kind:'coop',x:COOP.x-24,y:COOP.y+4,r:30,fun:'chicken'});

const pierX=40,pcy=riverY[40];for(let y=pcy-4;y<=pcy-1;y++){tset(pierX,y,B);tset(pierX+1,y,B)}
const PIER={x:(pierX+1)*16,y:(pcy-1)*16+8};inter.push({kind:'pier',x:PIER.x,y:PIER.y,r:24,fun:'fish'});mark(pierX-1,pcy-5,4,1,false);
inter.push({kind:'flowers',x:47*16,y:13*16+8,r:24,fun:'flowers'});

/* donor houses */
for(const d of DONORS){const [x,y]=d.pos;fillT(x-1,y-1,x+4,y+3,G);mark(x,y,4,2);mark(x,y+2,4,1,false);
  const o={t:'house',x:(x+2)*16,y:(y+2)*16,v:ri(0,5),donor:d};objs.push(o);d.house=o;d.visited=false;
  inter.push({kind:'donor',x:o.x,y:o.y+10,r:26,d})}
/* side-quest places */
const SUHOUSE=(()=>{const x=100,y=62;fillT(x-1,y-1,x+4,y+2,G);mark(x,y,4,2);mark(x-1,y-1,6,4,false);const o={t:'house',x:(x+2)*16,y:(y+2)*16,v:2};objs.push(o);return o})();
fillT(36,24,38,27,G);mark(36,24,3,4,false);
const BIKESPOT={x:37*16,y:26*16+8};

/* filler houses and trees */
for(let a=0;a<700;a++){const x=ri(3,MW-6),y=ri(3,MH-5);if(!canPlace(x,y,4,2,1))continue;mark(x,y,4,2);objs.push({t:'house',x:(x+2)*16,y:(y+2)*16,v:ri(0,5)})}
for(let a=0;a<1300;a++){const x=ri(2,MW-3),y=ri(2,MH-3);if(!canPlace(x,y,1,1,1))continue;mark(x,y,1,1);objs.push({t:'tree',x:(x+.5)*16,y:(y+1)*16-2,v:pick([0,0,1,2,2,2,3,3,4,5])})}
const roadTiles=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[idx(x,y)]===R&&!inPavilion(x*16,y*16))roadTiles.push([x,y]);
