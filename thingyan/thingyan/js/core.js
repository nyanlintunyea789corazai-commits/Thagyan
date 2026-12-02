/* core.js — shared helpers, language, random numbers and the tile map arrays.
   All game files are plain scripts that share one global scope, loaded in the order set in index.html. */
"use strict";
const $=id=>document.getElementById(id);
let LANG='my';try{const l=localStorage.getItem('sat_lang');if(l==='en'||l==='my')LANG=l}catch(e){}
const MMD='၀၁၂၃၄၅၆၇၈၉';
const N=(v,comma=true)=>{const s=comma?Math.round(v).toLocaleString('en-US'):String(v);return LANG==='my'?s.replace(/\d/g,d=>MMD[d]):s};
const L=(my,en)=>LANG==='my'?my:en;
const LL=a=>a?L(a[0],a[1]):'';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]!==undefined?o[k]:m);

/* seeded random (map + sprites stay the same every game) */
const TILE=16,MW=110,MH=80;
let seed=20261124;
const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(rnd()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

/* tiles: grass, road, water, bridge, sand, paving */
const G=0,R=1,W=2,B=3,SA=4,P=5;
const map=new Uint8Array(MW*MH),solid=new Uint8Array(MW*MH),occ=new Uint8Array(MW*MH);
const idx=(x,y)=>y*MW+x,inb=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH;
const tget=(x,y)=>inb(x,y)?map[idx(x,y)]:-1;
const tset=(x,y,t)=>{if(inb(x,y))map[idx(x,y)]=t};
const fillT=(x0,y0,x1,y1,t)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)tset(x,y,t)};
const mark=(x,y,w,h,s=true)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(inb(i,j)){occ[idx(i,j)]=1;if(s)solid[idx(i,j)]=1}};
const canPlace=(x,y,w,h,m)=>{for(let j=y-m;j<y+h+m;j++)for(let i=x-m;i<x+w+m;i++){if(i<2||j<2||i>=MW-2||j>=MH-2)return false;const k=idx(i,j);if(map[k]!==G||occ[k])return false}return true};
function blocked(px,py){for(const [x,y] of [[px-4,py-4],[px+4,py-4],[px-4,py],[px+4,py]]){const tx=Math.floor(x/16),ty=Math.floor(y/16);
  if(tx<2||ty<2||tx>=MW-2||ty>=MH-2)return true;const k=idx(tx,ty);if(map[k]===W||solid[k])return true}return false}
