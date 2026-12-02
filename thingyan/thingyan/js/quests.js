/* quests.js — side quests: villagers who need help. Givers show “!” when they have a request and “?” when you can finish it. */
"use strict";
const qinv={};   // quest items you're carrying (balm, petrol, glasses, garlands...)
function qitemsList(){const a=[];for(const [k,v] of Object.entries(qinv))if(v>0){const n=k==='glasses'?L('မျက်မှန်','Glasses'):k==='garlands'?L('ပန်းကုံး','Garlands'):ITEM[k]?itemName(k):k;a.push(v>1?n+' ×'+N(v,0):n)}return a}
function giver(x,y,look){const p=person(x,y,look.kind||'npc');p.rev=false;p.bowl=p.gun=false;Object.assign(p,look);statics.push(p);return p}
const you=()=>LL(CH.you),me=()=>L(CH.my,CH.en);
const sayHTML=(who,txt)=>`<p class="say"><b>${esc(who)}:</b> “${esc(txt)}”</p>`;
function questDone(q,meritN,extra){q.state=2;addMerit(meritN,q.g.x,q.g.y-30);sGood();q.g.happy=3;toast(L('ကူညီပြီးပြီ: ','Quest complete: ')+LL(q.title)+(extra?' · '+extra:''),3.5);hud()}

/* ---------- the quests ---------- */
const QUESTS=[
 {id:'glasses',title:['ဦးတင် ရဲ့ မျက်မှန်','U Tin’s glasses'],where:['လက်ဖက်ရည်ဆိုင်','Tea shop'],
  g:giver(SHOP.tea.ix-34,SHOP.tea.iy+6,{kind:'elder',shirt:'#ffffff',longyi:'#3b5d2a',hat:false,short:true,bun:false,flower:false,seated:true}),
  hint(){return qinv.glasses?L('မျက်မှန်ကို ဦးတင်ဆီ ပြန်ပေးပါ။','Bring the glasses back to U Tin.'):L('ဦးတင်က မနက်က ရေတွင်း၊ မြစ်ဆိပ်၊ အိုးစည်ဝိုင်း နဲ့ ခြင်းလုံးကွင်းဘက် လမ်းလျှောက်ခဲ့တယ်။ မြေပေါ်မှာ တလက်လက် ဖြစ်နေတာကို ရှာပါ။','U Tin walked past the well, the pier, the oozi band and the chinlone field this morning. Look for something glinting on the ground.')},
  ready(){return !!qinv.glasses},
  talk(q){if(q.state===0){openModal({title:L('ဦးတင်','U Tin')});
      body(sayHTML(L('ဦးတင်','U Tin'),L(`အမယ်လေး ${you()}၊ ဦးလေး မျက်မှန် ပျောက်သွားပြီ။ မမြင်ရလို့ သတင်းစာတောင် မဖတ်နိုင်ဘူး။ ရှာပေးပါလား။`,`Oh dear, ${you()}, I’ve lost my glasses. I can’t even read the paper. Could you find them?`))+(CH.id==='zaw'?sayHTML(me(),L('ကျွန်တော် မျက်စိ အရမ်း ကောင်းတယ် အဘိုး!','I have really sharp eyes, Grandpa!')):''));
      btns([{txt:L('ရှာပေးမယ်','I’ll find them'),fn:()=>{q.state=1;const spots=[[well.x+34,well.y+22],[PIER.x+26,PIER.y-30],[BAND.x-50,BAND.y+34],[CL.x-70,CL.y+46]];
        for(const [x,y] of shuffle(spots))if(!blocked(x,y)){q.spot={x,y};break}if(!q.spot)q.spot={x:well.x+20,y:well.y+30};closeModal();hud()}}])}
    else if(q.ready()){qinv.glasses=0;openModal({title:L('ဦးတင်','U Tin')});pocket+=2000;
      body(sayHTML(L('ဦးတင်','U Tin'),L(`ဟာ၊ ပြန်မြင်ရပြီ! ကျေးဇူးပဲ ${you()}။ ဒီ ၂,၀၀၀ နဲ့ လက်ဖက်ရည် သောက်ပါ။`,`Ah, I can see again! Thank you, ${you()}. Here’s 2,000 kyat for a cup of tea.`))+`<p><b>${L('မုန့်ဖိုး','Pocket')} +${N(2000)}</b></p>`);btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false);questDone(q,2)}
    else{say(q.g,L('မျက်မှန် တွေ့ပြီလား...','Found my glasses yet...?'),2)}},
  near(q,test){if(q.state===1&&!qinv.glasses&&q.spot)test({kind:'qpick',x:q.spot.x,y:q.spot.y,r:20,act:()=>{qinv.glasses=1;q.spot=null;blip(1200,.08);blip(1500,.12,'triangle',.1,.06);toast(L('မျက်မှန် တွေ့ပြီ!','Found the glasses!'),2);hud()},labelFn:()=>L('ကောက်မယ်','Pick up')})},
  draw(q){if(q.state===1&&q.spot){const d=Math.hypot(player.x-q.spot.x,player.y-q.spot.y),see=CH.id==='zaw'?140:70;if(d<see){ctx.drawImage(ICON.glasses,q.spot.x-8,q.spot.y-12);if(Math.floor(time*4)%2){ctx.fillStyle='#fff';ctx.fillRect(q.spot.x+4,q.spot.y-12,2,2)}}}}},

 {id:'ice',title:['မဏ္ဍပ်အတွက် ရေခဲ','Ice for the mandat'],where:['ရွှေမဏ္ဍပ်','Shwe Mandat'],
  g:giver(mandats[0].x-58,mandats[0].y+16,{shirt:'#f28ab2',longyi:'#7a3b69',bun:true,flower:true}),
  hint(q){return hands.includes('iceblk')?L(`ရေခဲ အရည်ပျော်ခင် ဒေါ်သီတာဆီ ပို့ပါ! (${N(Math.ceil(q.melt),0)} စက္ကန့်)`,`Get the ice to Daw Thida before it melts! (${Math.ceil(q.melt)}s)`):L('အရှေ့ဘက် ဆိုင်တန်းက ရေခဲဆိုင်မှာ ရေခဲတုံး ယူပါ။','Pick up an ice block at the ice shop on the east shop row.')},
  ready(){return hands.includes('iceblk')},
  talk(q){if(q.state===0){openModal({title:L('ဒေါ်သီတာ','Daw Thida')});
      body(sayHTML(L('ဒေါ်သီတာ','Daw Thida'),L(`${you()}၊ မဏ္ဍပ်က ကချေသည်တွေ အပူလွန်ပြီး ရေငတ်နေကြပြီ။ ရေခဲဆိုင်က ရေခဲတုံး တစ်တုံး မြန်မြန် သယ်လာပေးပါ။ ပိုက်ဆံ ပေးပြီးသားပါ။`,`${you()}, the dancers on the mandat are overheating. Please rush an ice block here from the ice shop. It’s already paid for.`))+(CH.id==='thura'?sayHTML(me(),L('ရေခဲတုံး လေးလည်း ကျွန်တော် မြန်မြန် သယ်နိုင်ပါတယ်။','Heavy or not, I can carry it fast.')):''));
      btns([{txt:L('သွားယူမယ်','On my way'),fn:()=>{q.state=1;closeModal();hud()}}])}
    else if(q.ready()){hands.splice(hands.indexOf('iceblk'),1);money+=5000;donated+=5000;openModal({title:L('ဒေါ်သီတာ','Daw Thida')});
      body(sayHTML(L('ဒေါ်သီတာ','Daw Thida'),L('အေးလိုက်တာ! ကချေသည်တွေ ပြန်အားရှိသွားပြီ။ စတုဒိသာ အတွက် ၅,၀၀၀ ကျပ် လှူမယ်။','Lovely and cold! The dancers are revived. I’ll give 5,000 kyat to the satuditha.'))+`<p><b>${L('အလှူငွေ','Feast fund')} +${N(5000)}</b></p>`);btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false);questDone(q,3);rally(mandats[0].x,mandats[0].y+20,6,30,'cheer',30)}
    else say(q.g,L('ရေခဲ မြန်မြန်နော်!','Hurry with the ice!'),2)},
  update(q,dt){if(hands.includes('iceblk')){q.melt-=dt;if(Math.random()<dt*4)puddle(player.x+(Math.random()-.5)*6,player.y,1.5);if(q.melt<=0){hands.splice(hands.indexOf('iceblk'),1);toast(L('ရေခဲ အရည်ပျော်သွားပြီ! ရေခဲဆိုင်မှာ နောက်တစ်တုံး ယူပါ။','The ice melted! Get another block from the ice shop.'),3);sBad();hud()}}}},

 {id:'garlands',title:['လွင့်သွားတဲ့ ပန်းကုံးများ','The blown-away garlands'],where:['စေတီ ရင်ပြင်','Pagoda plaza'],
  g:giver(52*16,16*16+10,{kind:'elder',shirt:'#ffffff',longyi:'#8a4b2a',bun:true,flower:true,seated:true}),
  hint(q){return q.items&&q.items.length?L(`ပန်းကုံး ${N(6-q.items.length,0)}/${N(6,0)} — စေတီ ပတ်ပတ်လည်မှာ ရှာပါ။`,`Garlands ${6-q.items.length}/6: search around the pagoda.`):L('ဒေါ်အုန်းဆီ ပန်းကုံးတွေ ပြန်ပေးပါ။','Bring the garlands back to Daw Ohn.')},
  ready(q){return q.items&&!q.items.length},
  talk(q){if(q.state===0){openModal({title:L('ဒေါ်အုန်း','Daw Ohn')});
      body(sayHTML(L('ဒေါ်အုန်း','Daw Ohn'),L(`လေတိုက်လို့ ဘုရားကပ်ဖို့ သီထားတဲ့ စံပယ်ပန်းကုံး ၆ ကုံး လွင့်ကုန်ပြီ ${you()}။ ကောက်ပေးပါလား။`,`The wind blew away the 6 jasmine garlands I threaded for the pagoda, ${you()}. Could you gather them?`)));
      btns([{txt:L('ကောက်ပေးမယ်','I’ll gather them'),fn:()=>{q.state=1;q.items=[];let t=0;while(q.items.length<6&&t++<400){const a=Math.random()*6.283,r=60+Math.random()*190,x=47*16+Math.cos(a)*r,y=13*16+Math.sin(a)*r*.7;if(!blocked(x,y)&&y>4*16)q.items.push({x,y,b:Math.random()*6})}closeModal();hud()}}])}
    else if(q.ready(q)){q.items=null;qinv.garlands=0;openModal({title:L('ဒေါ်အုန်း','Daw Ohn')});player.garland=true;player.flower=true;
      body(sayHTML(L('ဒေါ်အုန်း','Daw Ohn'),L(`ကျေးဇူး ${you()}။ ဒီ ပန်းကုံး တစ်ကုံး ယူသွား။ ဧည့်ခံတဲ့အခါ ဆွဲထားနော်။`,`Thank you, ${you()}. Take this garland and wear it while you serve the guests.`)));btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false);questDone(q,2)}
    else say(q.g,L('ပန်းကုံး ကျန်သေးတယ်...','There are still more...'),2)},
  update(q){if(q.state===1&&q.items)for(let i=q.items.length-1;i>=0;i--){const it=q.items[i];if(Math.hypot(it.x-player.x,it.y-player.y)<16){q.items.splice(i,1);qinv.garlands=6-q.items.length;blip(1100,.08);say(player,N(6-q.items.length,0)+'/'+N(6,0),1);hud()}}},
  draw(q){if(q.state===1&&q.items)for(const it of q.items){const bob=Math.sin(time*3+it.b)*1.5;ctx.drawImage(ICON.garland,it.x-8,it.y-14+bob)}}},

 {id:'slippers',title:['ဒေါ်ကြည် ရဲ့ ဖိနပ်','Daw Kyi’s slippers'],where:['စေတီ အဝင်','Pagoda entrance'],
  g:giver(41*16,15*16+8,{kind:'elder',shirt:'#f5f0e1',longyi:'#5a2d82',bun:true,flower:false}),
  hint(){return L('ဒေါ်ကြည်နဲ့ စကားပြောပြီး ဖိနပ် အမှန်ကို ရွေးပေးပါ။','Talk to Daw Kyi and pick out the right slippers.')},ready(){return false},
  talk(q){openModal({title:L('ဒေါ်ကြည်','Daw Kyi')});q.state=Math.max(q.state,1);hud();let wrong=0;const order=shuffle([0,1,2,3,4,5]);
    body(sayHTML(L('ဒေါ်ကြည်','Daw Kyi'),L(`ဘုရားပေါ် တက်တော့ ဖိနပ် ချွတ်ခဲ့တာ ${you()}။ ပြန်လာတော့ ဖိနပ်တွေ ရောနေပြီ။ ကျွန်မ ဖိနပ်က ကတ္တီပါ အနီရောင်၊ အောက်ခံ ရွှေရောင်။`,`I took my slippers off before going up to the pagoda, ${you()}, and now they’re all mixed up. Mine are red velvet with a gold sole.`))
      +`<p>${L('ဘုရားပေါ် ဖိနပ် မစီးရလို့ အောက်မှာ ချွတ်ခဲ့ကြတယ်။ ဘယ်ဖိနပ်လဲ။','Footwear isn’t worn on pagoda grounds, so everyone leaves theirs at the steps. Which pair is hers?')}</p><div class="grid" id="sl">${order.map(i=>`<button class="chip slip" data-i="${i}"><img alt="" src="${S_slip[i].toDataURL()}"></button>`).join('')}</div><div class="feedback" id="fb"></div>`);
    btns([],true);
    $('sl').addEventListener('click',e=>{const b=e.target.closest('.slip');if(!b||b.disabled)return;const i=+b.dataset.i;
      if(i===0){b.classList.add('ok');for(const x of $('sl').querySelectorAll('button'))x.disabled=true;fb(L('ဒေါ်ကြည်: “ဟုတ်တယ်၊ ဒါပဲ! ကုသိုလ်ရပါစေ။”','Daw Kyi: “Yes, those are mine! May you gain merit.”'));questDone(q,wrong?1:2);btns([{txt:L('ပြီးပြီ','Done'),fn:closeModal}],false)}
      else{wrong++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');b.disabled=true;sBad();const S=SLIPPERS[i];
        fb(L('ဒေါ်ကြည်: “','Daw Kyi: “')+(S[0]!=='#b3242c'?L('အနီရောင် မဟုတ်ဘူးလေ။','Those aren’t red.'):S[1]!=='#d9a52b'?L('အောက်ခံက ရွှေရောင်။','The sole is gold.'):L('ကျွန်မ ဟာက ကတ္တီပါ။','Mine are velvet.'))+'”')}})}},

 {id:'phone',title:['ဘန်ကောက်က ဖုန်း','A call from Bangkok'],where:['ဖုန်းဆိုင်','Phone shop'],
  g:giver(SHOP.phone.ix-30,SHOP.phone.iy+12,{shirt:'#c9a7ff',longyi:'#1f6b75',bun:true}),
  hint(q){return q.follow?L('ဒေါ်စုကို ဖုန်းဆိုင်အထိ ဖြည်းဖြည်း ခေါ်လာပါ။','Walk Daw Su slowly to the phone shop.'):L('ဒေါ်စု အိမ်က မြစ်ဘေး အရှေ့ဘက်မှာ။ သူ့ကို ခေါ်လာပါ။','Daw Su lives by the river in the east. Bring her here.')},
  ready(){return false},
  talk(q){if(q.state===0){openModal({title:L('မဖြူ','Ma Phyu')});
      body(sayHTML(L('မဖြူ','Ma Phyu'),L(`${you()}၊ ဒေါ်စု ရဲ့ သား ကိုနိုင်က ဘန်ကောက်မှာ အလုပ်လုပ်နေတယ်။ သင်္ကြန်မို့ ဗီဒီယိုကော် ခေါ်ချင်တယ်တဲ့။ ဒေါ်စုမှာ ဖုန်းမရှိဘူး။ မြစ်ဘေးက သူ့အိမ်ကနေ ခေါ်လာပေးပါလား။`,`${you()}, Daw Su’s son Ko Naing works in Bangkok. He wants to video call her for Thingyan, but she has no phone. Could you bring her from her house by the river?`)));
      btns([{txt:L('ခေါ်လာမယ်','I’ll bring her'),fn:()=>{q.state=1;closeModal();hud()}}])}
    else say(q.g,L('ဒေါ်စု ရောက်ပြီလား။','Is Daw Su here yet?'),2)},
  su:null,
  near(q,test){if(q.state===1&&!q.follow)test({kind:'qsu',x:q.su.x,y:q.su.y,r:24,labelFn:()=>L('ဒေါ်စုကို ခေါ်မယ်','Fetch Daw Su'),act:()=>{openModal({title:L('ဒေါ်စု','Daw Su')});
      body(sayHTML(L('ဒေါ်စု','Daw Su'),CH.id==='khin'?L('ခင်ညို၊ နင်ကိုယ်တိုင် လာခေါ်တာလား။ သားလေး ဖုန်းဆက်တယ်ဟုတ်လား။ သွားကြရအောင်!','Khin Nyo, you came yourself? My boy is calling? Let’s go!'):L(`သားလေး ဖုန်းဆက်တယ်ဟုတ်လား ${you()}။ အဒေါ် ခြေထောက် မကောင်းလို့ ဖြည်းဖြည်း သွားရအောင်နော်။`,`My boy is calling, ${you()}? My legs aren’t good, so let’s walk slowly.`)));
      btns([{txt:L('လိုက်ခဲ့ပါ','Come with me'),fn:()=>{q.follow=true;q.su.seated=false;closeModal();hud()}}],false)}})},
  update(q,dt){if(!q.follow||q.state===2)return;const k=q.su,dx=player.x-k.x,dy=player.y-k.y,d=Math.hypot(dx,dy);
    if(d>170){k.x=player.x-14;k.y=player.y}else if(d>24){const sp=Math.min(d-22,44*dt);move(k,dx/d*sp,dy/d*sp);k.moving=true;k.anim+=dt;setFace(k,dx,dy)}else k.moving=false;
    if(Math.hypot(SHOP.phone.ix-k.x,SHOP.phone.iy-k.y)<56&&!modal)phoneCall(q)}},

 {id:'petrol',title:['ဓာတ်ဆီကုန်တဲ့ ဆိုင်ကယ်','Out of petrol'],where:['မဏ္ဍပ် အနောက်မြောက် လမ်းဘေး','Roadside, north-west of the mandats'],
  g:giver(BIKESPOT.x+14,BIKESPOT.y+2,{shirt:'#2c3e50',longyi:'#7a7f85',short:true,hat:false}),
  hint(){return qinv.petrol?L('ဓာတ်ဆီကို ကိုနောင်ဆီ ယူသွားပါ။','Take the petrol to Ko Naung.'):L('ဆိုင်တန်းက ဓာတ်ဆီဆိုင်မှာ ဓာတ်ဆီ တစ်ပုလင်း ဝယ်ပါ (မုန့်ဖိုး)။','Buy a bottle of petrol at the petrol stall on the shop row (pocket money).')},
  ready(){return qinv.petrol>0},
  talk(q){if(q.state===0){openModal({title:L('ကိုနောင်','Ko Naung')});
      body(sayHTML(L('ကိုနောင်','Ko Naung'),L(`${you()}၊ ဆိုင်ကယ် ဓာတ်ဆီ ကုန်သွားလို့ ဒီမှာ ပိတ်မိနေတယ်။ ဓာတ်ဆီဆိုင်က တစ်ပုလင်း ဝယ်လာပေးလို့ ရမလား။ ပိုက်ဆံ ပြန်ပေးမယ်။`,`${you()}, my motorbike ran out of petrol and I’m stuck. Could you buy me a bottle from the petrol stall? I’ll pay you back.`)));
      btns([{txt:L('ဝယ်လာမယ်','I’ll get some'),fn:()=>{q.state=1;closeModal();hud()}}])}
    else if(q.ready()){qinv.petrol--;pocket+=4000;openModal({title:L('ကိုနောင်','Ko Naung')});questDone(q,1,L('မုန့်ဖိုး +၄,၀၀၀','Pocket +4,000'));
      body(sayHTML(L('ကိုနောင်','Ko Naung'),L(`ကျေးဇူးပဲ ${you()}! ပိုက်ဆံ ပြန်ပေးမယ်၊ အပိုလည်း ထည့်ထားတယ်။ ဘယ်ကို လိုက်ပို့ပေးရမလဲ။`,`Thanks, ${you()}! Here’s your money back plus a little extra. Can I give you a lift somewhere?`)));
      const ride=(x,y)=>()=>{closeModal();player.x=x;player.y=y;q.gone=true;q.g.hx=-999;const i=statics.indexOf(q.g);if(i>=0)statics.splice(i,1);sHonk('moto');toast(L('ဆိုင်ကယ်နဲ့ လိုက်ပို့ပေးလိုက်တယ်!','He gives you a ride on the motorbike!'),2)};
      btns([{txt:L('စတုဒိသာ မဏ္ဍပ်','Feast pavilion'),fn:ride(49.5*16,60.6*16)},{txt:L('ဈေး','Market'),fn:ride(17*16,51*16)},{txt:L('ဘုရား','Pagoda'),fn:ride(47.5*16,18*16)},{txt:L('ရပါတယ်','No thanks'),sec:true,fn:closeModal}],false)}
    else say(q.g,L('ဓာတ်ဆီ ရပြီလား။','Got the petrol?'),2)},
  draw(q){if(q.gone)return;const x=BIKESPOT.x-6,y=BIKESPOT.y;const F=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};
    F(-12,-1,24,2,'rgba(0,0,0,.2)');F(-10,-8,6,6,'#1e1e22');F(5,-8,6,6,'#1e1e22');F(-9,-7,4,4,'#5a5a62');F(6,-7,4,4,'#5a5a62');F(-6,-12,13,4,'#c0392b');F(-4,-14,8,2,'#222');F(6,-17,2,7,'#555');F(5,-18,4,1,'#333');F(9,-12,2,2,'#ffe066')}},

 {id:'balm',title:['ခေါင်းကိုက်နေတဲ့ ဒေါ်ပု','Daw Pu’s headache'],where:['အိုးစည်ဝိုင်း','Oozi band'],
  g:giver(BAND.x+62,BAND.y+18,{kind:'elder',shirt:'#f6d365',longyi:'#2c4a7a',bun:true,seated:true}),
  hint(){return qinv.balm?L('ဆေးလိမ်းကို ဒေါ်ပုဆီ ယူသွားပါ။','Take the balm to Daw Pu.'):L('ဆိုင်တန်းက ဆေးဆိုင်မှာ ခေါင်းကိုက် ဆေးလိမ်း ဝယ်ပါ (မုန့်ဖိုး)။','Buy headache balm at the pharmacy on the shop row (pocket money).')},
  ready(){return qinv.balm>0},
  talk(q){if(q.state===0){openModal({title:L('ဒေါ်ပု','Daw Pu')});
      body(sayHTML(L('ဒေါ်ပု','Daw Pu'),L(`အိုးစည်သံ ကျယ်လွန်းလို့ ခေါင်းကိုက်နေပြီ ${you()}။ ဆေးဆိုင်က ဆေးလိမ်း ဝယ်ပေးနိုင်မလား။`,`The drums are so loud my head is pounding, ${you()}. Could you buy me some balm from the pharmacy?`)));
      btns([{txt:L('ဝယ်ပေးမယ်','I’ll buy some'),fn:()=>{q.state=1;closeModal();hud()}}])}
    else if(q.ready()){qinv.balm--;openModal({title:L('ဒေါ်ပု','Daw Pu')});
      body(sayHTML(L('ဒေါ်ပု','Daw Pu'),CH.id==='khin'?L('ခင်ညိုရယ်၊ နင်က အမြဲ လူတိုင်းကို ဂရုစိုက်တာပဲ။ ကျန်းမာပါစေ။','Khin Nyo, you always look after everyone. Be well.'):L(`အေးမြသွားပြီ။ ကျန်းမာ ချမ်းသာပါစေ ${you()}။`,`Ahh, that’s soothing. May you be healthy and happy, ${you()}.`)));btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false);questDone(q,2)}
    else say(q.g,L('ခေါင်းကိုက်လိုက်တာ...','Oh, my head...'),2)}},

 {id:'pistol',title:['အောင်အောင် ရဲ့ ရေသေနတ်','Aung Aung’s water pistol'],where:['ကစားစရာဆိုင် (ဈေး)','Toy shop (market)'],
  g:giver(SHOP.toy.ix+24,SHOP.toy.iy+10,{kind:'child',shirt:'#9be29b',longyi:'#2c4a7a',short:true,bun:false,flower:false,thanaka:true}),
  hint(){return L('ကစားစရာဆိုင်မှာ ရေပိုက်သေနတ် ဝယ်ပြီး အောင်အောင်ကို ပေးပါ။ ကိုယ့်ဟာ ပေးလည်း ရတယ်။','Buy a water pistol at the toy shop and give it to Aung Aung, or give him your own.')},
  ready(){return owned.has('pistol')||qinv.pistol>0},
  talk(q){if(q.state===0){openModal({title:L('အောင်အောင်','Aung Aung')});
      body(sayHTML(L('အောင်အောင်','Aung Aung'),L('ကျွန်တော့် ရေသေနတ် ကျိုးသွားပြီ... ကလေးကြီးတွေက ကျွန်တော့်ကို ပက်ပြီး ရယ်နေကြတယ်။ ငိုချင်လာပြီ။','My water pistol broke... the big kids keep splashing me and laughing. I want to cry.')));
      btns([{txt:L('ကူညီမယ်','I’ll help'),fn:()=>{q.state=1;closeModal();hud()}}])}
    else if(q.ready()){if(qinv.pistol>0)qinv.pistol--;else{owned.delete('pistol');if(!owned.has('soaker')){MAXW=8;water=Math.min(water,MAXW)}}
      openModal({title:L('အောင်အောင်','Aung Aung')});q.squadT=75;q.g.splCD=0;q.g.x=player.x-12;q.g.y=player.y;q.g.seated=false;q.g.gun=true;q.g.rev=false;
      body(sayHTML(L('အောင်အောင်','Aung Aung'),L(`ဝေး! ကျေးဇူး ${CH.id==='zaw'?'သူငယ်ချင်း':you()}! ကျွန်တော် နောက်က လိုက်ပြီး ကူပက်ပေးမယ်!`,`Yay! Thank you, ${CH.id==='zaw'?'friend':you()}! I’ll follow you and help splash!`)));btns([{txt:L('သွားကြစို့!','Let’s go!'),fn:closeModal}],false);questDone(q,2);hud()}
    else say(q.g,L('ရေသေနတ် လိုချင်တယ်...','I want a water pistol...'),2)},
  update(q,dt){if(!(q.squadT>0))return;q.squadT-=dt;const k=q.g,dx=player.x-k.x,dy=player.y-k.y,d=Math.hypot(dx,dy);
    if(d>160){k.x=player.x-14;k.y=player.y}else if(d>26){const sp=Math.min(d-24,90*dt);move(k,dx/d*sp,dy/d*sp);k.moving=true;k.anim+=dt;setFace(k,dx,dy)}else k.moving=false;
    k.splCD=(k.splCD||0)-dt;if(k.splCD<=0){k.splCD=1.6;let t=null,bd=56;for(const n of npcs){if(isProtected(n)||n.wet>0)continue;const dd=Math.hypot(n.x-k.x,n.y-k.y);if(dd<bd){bd=dd;t=n}}
      if(t){setFace(k,t.x-k.x,t.y-k.y);waterBurst(k,t,10);t.wet=5;t.happy=1.6;splashed++;floats.push({x:t.x,y:t.y-26,s:'+1',life:1,c:'#fff7e3'});if(splashed>=20)funDone('splash');hud()}}
    if(q.squadT<=0){say(k,L('အမေ ခေါ်နေပြီ၊ သွားပြီနော်!','Mum’s calling, bye!'),2);k.hx=SHOP.toy.ix;k.hy=SHOP.toy.iy;const i=statics.indexOf(k);if(i>=0)statics.splice(i,1);k.rev=true;k.bowl=false;npcs.push(k)}}},
];
/* Daw Su waits at home by the river */
{const q=QUESTS.find(q=>q.id==='phone');q.su=giver(SUHOUSE.x+4,SUHOUSE.y+16,{kind:'elder',shirt:'#ffffff',longyi:'#7a3b69',bun:true,seated:true})}
for(const q of QUESTS){q.state=0;q.g.qg=q}
function phoneCall(q){q.follow=false;q.state=2;money+=20000;donated+=20000;
  openModal({title:L('ဗီဒီယိုကော်','Video call')});
  body(`<div class="call"><canvas id="cv1" width="24" height="32"></canvas><div><b>${L('ကိုနိုင် (ဘန်ကောက်)','Ko Naing (Bangkok)')}</b><br>“${esc(L('အမေ! မင်္ဂလာ သင်္ကြန်ပါ။ ဒီနှစ် ပြန်မလာနိုင်ပေမယ့် ရွာ စတုဒိသာ အတွက် ငွေ ၂၀,၀၀၀ ကျပ် ပို့လိုက်တယ်။ အမေ ကျန်းမာပါစေ။','Mum! Happy Thingyan. I can’t come home this year, but I sent 20,000 kyat for the village satuditha. Stay healthy, Mum.'))}”</div></div>`
    +sayHTML(L('ဒေါ်စု','Daw Su'),L('သားရယ်... အမေ ဝမ်းသာလိုက်တာ။ ကုသိုလ်ရပါစေ။','My son... I’m so happy. May you gain merit.'))+`<p><b>${L('အလှူငွေ','Feast fund')} +${N(20000)}</b></p>`);
  const c=$('cv1');if(c)c.getContext('2d').drawImage(portrait({shirt:'#2c4a7a',longyi:'#1e1e24',skin:'#c68a5a',hair:'#1d1b1a',short:true}),0,0);
  btns([{txt:L('သာဓု','Sadhu'),fn:closeModal}],false);q.su.happy=4;q.su.seated=true;questDone(q,3)}

/* ice shop counter (part of the ice quest) */
function iceShopLabel(){const q=QUESTS.find(q=>q.id==='ice');return q.state===1&&!hands.includes('iceblk')?L('ရေခဲတုံး ယူမယ်','Pick up ice'):L('ရေခဲဆိုင်','Ice shop')}
function iceShop(){const q=QUESTS.find(q=>q.id==='ice');
  if(q.state===1&&!hands.includes('iceblk')){if(hands.length||dirtyHeld){toast(L('လက်ထဲက ပစ္စည်းတွေ အရင် ချပါ။','Put down what you’re carrying first.'));return sBad()}
    hands=['iceblk'];q.melt=CH.id==='thura'?60:45;blip(500,.1);toast(L('ရေခဲတုံး ရပြီ! အရည်မပျော်ခင် မြန်မြန် ပို့ပါ။','Got the ice! Deliver it before it melts.'),2.6);return hud()}
  openModal({title:L('ရေခဲဆိုင်','Ice shop')});body(sayHTML(LL(SHOP.iceshop.keeper),fill(LL(SHOP.iceshop.greet),{you:you()})));btns([],true)}

/* hooks used by the rest of the game */
function questNear(test){for(const q of QUESTS){if(q.state<2||q.id==='slippers'&&q.state<2){const g=q.g;if(statics.includes(g))test({kind:'quest',x:g.x,y:g.y+4,r:24,act:()=>q.talk(q),labelFn:()=>q.state===0?L('ကူညီမလား','Offer help'):q.ready(q)?L('အပ်မယ်','Hand over'):L('စကားပြော','Talk')})}
  if(q.near)q.near(q,test)}}
function updQuests(dt){for(const q of QUESTS)if(q.update)q.update(q,dt)}
function drawQuestWorld(){for(const q of QUESTS)if(q.draw)q.draw(q)}
function drawQuestMarks(){for(const q of QUESTS){const g=q.g;if(q.state===2||!statics.includes(g)||Math.abs(g.x-player.x)>vw||Math.abs(g.y-player.y)>vh)continue;
  const ready=q.state===1&&q.ready(q);if(q.state===1&&!ready)continue;const y=g.y+(g.headY||-20)-12+Math.sin(time*4+g.x)*2;label(ready?'?':'!',g.x,y,ready?'#9be29b':'#f2cf5b')}
  const q=QUESTS.find(q=>q.id==='phone');if(q.state===1&&!q.follow&&Math.abs(q.su.x-player.x)<vw)label('!',q.su.x,q.su.y+(q.su.headY||-16)-12+Math.sin(time*4)*2,'#f2cf5b')}
