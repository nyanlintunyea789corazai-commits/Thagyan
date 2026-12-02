/* audio.js — tiny synthesised sounds and the hsaing-style music loop (no audio files needed). */
"use strict";
let ac=null,master=null,musicOn=false,musicTimer=null,step=0;
function initAudio(){if(ac)return;try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.7;master.connect(ac.destination)}catch(e){ac=null}}
function blip(freq,dur=.12,type='triangle',vol=.15,delay=0){if(!ac)return;const t=ac.currentTime+delay;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(master);o.start(t);o.stop(t+dur+.02)}
function noise(dur=.1,fq=1200,vol=.2,q=.8){if(!ac)return;const len=Math.floor(ac.sampleRate*dur),buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.5);const s=ac.createBufferSource();s.buffer=buf;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.frequency.value=fq;fl.Q.value=q;const g=ac.createGain();g.gain.value=vol;s.connect(fl).connect(g).connect(master);s.start()}
const sGood=()=>{blip(784,.12);blip(1046,.16,'triangle',.12,.08)};
const sBad=()=>blip(196,.18,'square',.05);
const sThud=()=>{blip(110,.12,'sine',.25);noise(.08,500,.25)};
const sPour=()=>noise(.35,900,.22,.6);
function sGong(){if(!ac)return;for(const [fq,v,d] of [[196,.22,3],[412,.1,2.4],[588,.07,2],[831,.05,1.6],[1184,.03,1.1]])blip(fq,d,'sine',v);noise(.05,2500,.15)}
function sDing(){blip(784,.5,'sine',.15);blip(622,.8,'sine',.15,.4)}
// hsaing-style loop: pentatonic melody, si (small bell) and wa (clapper) keep time
const tune=[0,2,4,7,9,7,4,2,4,7,9,12,9,7,4,7, 9,7,4,2,0,2,4,0,-3,0,2,4,2,0,-3,0];
const bass=[0,0,-5,-5,-3,-3,-5,-5];
function musicStep(){if(!ac)return;const base=349;const n=tune[step%tune.length];
  if(step%8!==7)blip(base*Math.pow(2,n/12),.24,'triangle',.06);
  if(step%4===0)blip(base/2*Math.pow(2,bass[(step/4|0)%bass.length]/12),.45,'sine',.08);
  if(step%2===0){blip(3100,.12,'sine',.025);blip(4650,.08,'sine',.012)}else noise(.03,1800,.05,2);
  step++}
function setMusic(on){musicOn=on;$('bSound').setAttribute('aria-pressed',on);clearInterval(musicTimer);if(on&&ac)musicTimer=setInterval(musicStep,230)}
function sfxSplash(v=.45){noise(.35,800+Math.random()*700,v,.7)}
