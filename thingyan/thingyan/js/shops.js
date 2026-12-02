/* shops.js — every stall, tray vendor and shophouse: queues, prices, character discounts and buying. */
"use strict";
function shopLabel(s){if(s.id==='iceshop')return iceShopLabel();
  const n=s.queue&&s.queue.length?' ('+L('လူတန်း ','line ')+N(s.queue.length,0)+')':'';return shopName(s)+n}
function priceOf(id,s){const it=ITEM[id];let p=it.price;
  if(CH.id==='khin'&&s.kind!=='shop')p*=.9;
  if(CH.id==='zaw'&&s.kid)p*=.7;
  if(CH.id==='thura'&&(s.id==='dry'||s.id==='poultry')&&!it.pocket)p-=1000;
  if(CH.id==='myat'&&!shopVisited.has(s.id))p-=1000;
  return Math.max(0,Math.round(p/500)*500)}
function perkLine(s){
  if(CH.id==='khin'&&s.kind!=='shop')return L('ဒေါ်ခင်ညိုက အမြဲ ဝယ်နေကျ ဖောက်သည်ဆိုတော့ ၁၀% လျှော့ပေးမယ်။','You’re my regular, Daw Khin Nyo: 10% off for you.');
  if(CH.id==='zaw'&&s.kid)return L('ကလေးဈေးနဲ့ ပေးမယ် သားလေး။','Kids’ price for you, little one.');
  if(CH.id==='thura'&&(s.id==='dry'||s.id==='poultry'))return L('အိတ်တွေ ကူသယ်ပေးလို့ ကျေးဇူး၊ တစ်ခုချင်း ၁,၀၀၀ လျှော့ပေးမယ်။','Thanks for hauling those sacks: 1,000 off each item.');
  if(CH.id==='myat'&&!shopVisited.has(s.id))return L('ပြုံးပြုံးလေး ဝယ်တဲ့အတွက် ပထမ တစ်ခု ၁,၀၀၀ လျှော့ပေးမယ်။','Such a lovely smile: 1,000 off your first item.');
  return ''}
function visitShop(s){if(s.id==='iceshop')return iceShop();
  if(s.queue&&s.queue.length&&!(queueing&&queueing.s===s)){openModal({title:shopName(s)});
    body(`<p class="say">${L(`ဆိုင်ရှေ့မှာ လူ ${N(s.queue.length,0)} ယောက် တန်းစီနေတယ်။`,`${s.queue.length} people are lined up at the stall.`)}</p><p>${L('ဘာလုပ်မလဲ။','What will you do?')}</p>`);
    btns([{txt:L('တန်းစီ စောင့်မယ်','Wait in line'),fn:()=>{closeModal();s.queue.push(player);queueing={s};s.qT=Math.min(s.qT,2);toast(L('တန်းစီလိုက်ပြီ။ ခဏ စောင့်ပါ။','You joined the line. Wait your turn.'),2);actLabel()}},
      {txt:L('ရှေ့ဆုံးကို တိုးဝင်မယ်','Push to the front'),sec:true,fn:()=>{loseMerit(2);sBad();const f=s.queue[0];if(f)say(f,L('ဟေ့! တန်းစီပါဦး!','Hey! Wait your turn!'),2.2);
        toast(L('တန်းကို ကျော်တိုးတာ မယဉ်ကျေးဘူး။ လူတွေ မကျေမနပ် ဖြစ်ကုန်ပြီ။','Cutting the line is rude. People are annoyed.'),3);closeModal();openShopNow(s)}}]);return}
  openShopNow(s)}
function openShopNow(s){if(queueing&&queueing.s===s){const i=s.queue.indexOf(player);if(i>=0)s.queue.splice(i,1);queueing=null;actLabel()}
  const fundShop=s.goods.some(g=>!ITEM[g].pocket);
  if(fundShop&&phase===1&&!MENU)return chooseMenu(s);
  shopModal(s)}
function chooseMenu(s){openModal({title:L('ဟင်းလျာ ရွေးမယ်','Choose the menu'),wide:true});const sel=new Set();
  body(`<p>${L('မုန့်ဟင်းခါး အပြင် နောက်ထပ် ဟင်းလျာ ၂ မျိုး ရွေးပါ။ မီးဖို ၃ လုံး ရှိတယ်။ ငွေ လောက်မလောက် စဉ်းစားပါ။','Besides mohinga, choose 2 more dishes, one for each of your 3 stoves. Think about what your money can cover.')}</p>
    <div class="menu" id="mn">${DISHES.map(d=>`<button class="dish" data-id="${d.id}" aria-pressed="${d.id==='mohinga'}" ${d.id==='mohinga'?'disabled':''}><img alt="" src="${iconSrc(d.id)}"><span><b>${esc(L(d.my,d.en))}</b>${d.id==='mohinga'?' · '+L('မဖြစ်မနေ','required'):''}<small>${esc(L(d.dm,d.de))}</small><small>${L('ပစ္စည်း ','Ingredients: ')}${N(d.items.length,0)} · ${L('ခန့်မှန်း ','about ')}${N(dishCost(d.id))} ${L('ကျပ်','K')}</small></span></button>`).join('')}</div>
    <div class="sum"><span id="mc"></span><span>${L('အလှူငွေ: ','Feast fund: ')}${N(money)} ${L('ကျပ်','K')}</span></div><div class="feedback" id="fb"></div>`);
  const upd=()=>{let c=dishCost('mohinga');for(const d of sel)c+=dishCost(d);$('mc').textContent=L('ဟင်းလျာ ကုန်ကျစရိတ်: ','Menu cost: ')+N(c)+L(' ကျပ်',' K');$('mc').style.color=c>money?'#b3242c':''};upd();
  $('mn').addEventListener('click',e=>{const b=e.target.closest('.dish');if(!b||b.disabled)return;const id=b.dataset.id;
    if(sel.has(id))sel.delete(id);else{if(sel.size>=2){fb(L('၂ မျိုးပဲ ရွေးလို့ ရတယ်။ တစ်ခု အရင် ဖြုတ်ပါ။','You can pick only 2. Unselect one first.'));return sBad()}sel.add(id)}
    b.setAttribute('aria-pressed',sel.has(id));blip(700,.06);fb('');upd()});
  btns([{txt:L('ဒီဟင်းလျာ ရွေးမယ်','Choose this menu'),fn:()=>{if(sel.size<2){sBad();return fb(L('ဟင်းလျာ ၂ မျိုး ရွေးပါ။','Pick 2 dishes.'))}
    let c=dishCost('mohinga');for(const d of sel)c+=dishCost(d);if(c>money+6000){sBad();return fb(L('ဒီဟင်းလျာက အလှူငွေထက် များနေတယ်။ ဈေးသက်သာတာ ရွေးပါ။','This menu costs more than the fund. Pick something cheaper.'))}
    MENU=['mohinga',...sel];STOVEDISH=[MENU[1],'mohinga',MENU[2]];sGood();hud();
    toast(L('ဟင်းလျာ ရွေးပြီးပြီ! “ဟင်းလျာ” tab မှာ ဘယ်ဆိုင်က ဘာဝယ်ရမလဲ ကြည့်ပါ။','Menu chosen! The Menu tab shows what to buy at which stall.'),4);shopModal(s)}}])}
function shopModal(s){openModal({title:shopName(s),wide:true});
  const you=LL(CH.you),perk=perkLine(s);
  const render=msg=>{
    const cells=s.goods.map(id=>{const it=ITEM[id],p=priceOf(id,s),need=!it.pocket&&needOf(id)>0,got=it.pocket?(it.once&&owned.has(id)):bag.has(id);
      let tag='';if(got)tag=L('ဝယ်ပြီး','bought');else if(need)tag=needOf(id)===1?L('စာရင်းထဲ','on list'):L('အပို','extra');else if(it.pocket)tag=L('မုန့်ဖိုး','pocket');
      return `<button class="item ${got?'got':need?'need':''}" data-id="${id}" ${got?'disabled':''}><img alt="" src="${iconSrc(id)}"><span>${esc(itemName(id))}</span><small>${p<it.price?`<s>${N(it.price)}</s> `:''}${N(p)} ${L('ကျပ်','K')}</small><span class="tag">${esc(tag)}</span></button>`}).join('');
    body(`<div class="shophd"><canvas id="kp" width="24" height="32"></canvas><div><p class="say" style="margin:0"><b>${esc(LL(s.keeper))}:</b> “${esc(fill(LL(s.greet),{you}))}”${perk?`<br><i>${esc(perk)}</i>`:''}</p></div></div>
      <div class="items" id="mi">${cells||`<p>${L('ဒီမှာ ဘာမှ မရောင်းဘူး။','Nothing for sale here.')}</p>`}</div>
      <div class="wallet"><span>${L('အလှူငွေ','Feast fund')}: ${N(money)} ${L('ကျပ်','K')}</span><span>${L('မုန့်ဖိုး','Pocket')}: ${N(pocket)} ${L('ကျပ်','K')}</span></div>
      ${MENU&&s.goods.some(g=>!ITEM[g].pocket)?`<div class="slist" style="margin-top:8px"><b class="sh">${L('ဈေးဝယ်စာရင်း','Shopping list')}</b>${shopListHTML()}</div>`:''}<div class="feedback" id="fb">${msg||''}</div>`);
    const kp=$('kp');if(kp&&s.keeperP)kp.getContext('2d').drawImage(portrait(Object.assign({},s.keeperP,{seated:false})),0,0);
    $('mi').addEventListener('click',e=>{const b=e.target.closest('.item');if(!b||b.disabled)return;buy(b.dataset.id)})};
  const buy=id=>{const it=ITEM[id],p=priceOf(id,s);
    if(!it.pocket){
      if(phase<1)return(sBad(),fb(L('အလှူငွေ မရသေးဘူး။ အရင် အလှူခံပါ။','You haven’t collected donations yet.')));
      if(phase>1)return(sBad(),fb(L('ဈေးဝယ်ပြီးသွားပြီ။','The shopping is already done.')));
      const n=needOf(id);if(!n){shopMistakes++;sBad();const b=document.querySelector(`.item[data-id="${id}"]`);if(b){b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}
        return fb(L(`${LL(s.keeper)}: “${itemName(id)} က စာရင်းထဲ မပါဘူးလေ ${you}။”`,`${LL(s.keeper)}: “${itemName(id)} isn’t on your list, ${you}.”`))}
      if(p>money)return(sBad(),fb(L('အလှူငွေ မလောက်တော့ဘူး။','Not enough left in the feast fund.')));
      money-=p;bag.add(id);if(n===2)extras++;}
    else{if(p>pocket)return(sBad(),fb(L('မုန့်ဖိုး မလောက်ဘူး။ အလှူငွေကို ကိုယ့်အတွက် မသုံးရဘူးနော်။','Not enough pocket money. The feast fund isn’t for yourself!')));
      pocket-=p;usePocketItem(id)}
    shopVisited.add(s.id);blip(760,.08);blip(980,.1,'triangle',.1,.06);hud();
    let msg=L(`${itemName(id)} ဝယ်ပြီးပြီ။`,`Bought ${itemName(id)}.`);
    if(!it.pocket&&!bought&&listDone()){bought=true;const m=shopMistakes===0?3:shopMistakes<=2?2:1;addMerit(m);sGood();
      msg=L('ဈေးဝယ်စာရင်း ပြည့်ပြီ! ပစ္စည်းတွေကို မဏ္ဍပ်ကို ပို့ထားပေးမယ်။','Your shopping list is complete! The stallholders will send everything to the pavilion.')}
    render(msg)};
  render('');
  btns([],true)}
function usePocketItem(id){const it=ITEM[id];if(it.once)owned.add(id);
  if(it.energy){energyT=Math.max(energyT,it.energy);toast(L('အားပြည့်လာပြီ! ခဏ ပိုမြန်မြန် လျှောက်နိုင်မယ်။','Energy boost! You’ll walk faster for a while.'),2.2)}
  if(it.outfit){player.shirt=it.outfit[0];player.longyi=it.outfit[1];player.happy=2;toast(L('အင်္ကျီသစ် လှလိုက်တာ!','Looking sharp in your new outfit!'),2)}
  if(id==='pistol'){MAXW=Math.max(MAXW,12);water=MAXW;toast(L('ရေပိုက်သေနတ် ရပြီ! ရေ ပိုဆံ့တယ်။','Water pistol! Your bowl now holds more.'),2.2)}
  if(id==='soaker'){MAXW=18;splashRange=66;water=MAXW;toast(L('ရေသေနတ်ကြီး! ရေ အများကြီး ဆံ့ပြီး ပိုဝေးဝေး ပက်နိုင်ပြီ။','Super soaker! Huge tank and longer range.'),2.4)}
  if(id==='garland'){if(!player.garland){player.garland=true;player.flower=true;toast(L('ပန်းကုံး ဆွဲထားတော့ ဧည့်သည်တွေ ပိုပြီး စိတ်ရှည်ကြမယ်။','Wearing a garland: guests will be a little more patient.'),2.6)}else qinv.garland=(qinv.garland||0)+1}
  if(id==='lotus'){player.lotus=true;toast(L('ကြာပန်း ရပြီ။ စေတီမှာ ကပ်ရင် ကုသိုလ် ပိုရမယ်။','A lotus! Offer it at the pagoda for extra merit.'),2.4)}
  if(id==='credit'){toast(L('အိမ်ကို ဖုန်းဆက်လိုက်တယ်: “မင်္ဂလာ သင်္ကြန်ပါ!”','You call home: “Happy Thingyan!”'),2.4);player.happy=2.5}
  if(id==='balm'||id==='petrol')qinv[id]=(qinv[id]||0)+1;
  hud()}
