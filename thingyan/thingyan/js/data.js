/* data.js — all game content: items, dishes, characters, donor dialogue, shops, events.
   Text is [Burmese, English]. Edit here to change wording without touching game logic. */
"use strict";

/* ---------- items ---------- */
/* fund items are bought with the feast fund and must be on the shopping list.
   pocket items are bought with your own pocket money. */
const ITEMS=[
 {id:'fish',my:'ငါးခူ',en:'Catfish',price:15000},{id:'lemon',my:'စပါးလင်',en:'Lemongrass',price:2000},{id:'onion',my:'ကြက်သွန်နီ',en:'Shallots',price:4000},{id:'banana',my:'ငှက်ပျောအူ',en:'Banana stem',price:3000},
 {id:'pea',my:'ပဲမှုန့်',en:'Chickpea flour',price:4000},{id:'rice',my:'ဆန်လှော်မှုန့်',en:'Toasted rice powder',price:3000},{id:'noodle',my:'မုန့်ဖတ်',en:'Rice noodles',price:15000},{id:'fritter',my:'ပဲကြော်',en:'Bean fritters',price:6000},
 {id:'egg',my:'ဘဲဥပြုတ်',en:'Boiled duck eggs',price:6000},{id:'lime',my:'သံပုရာသီး',en:'Limes',price:1000},{id:'cori',my:'နံနံပင်',en:'Coriander',price:1000},
 {id:'jrice',my:'ဆန်',en:'Rice',price:10000},{id:'jasmine',my:'စံပယ်ပန်း',en:'Jasmine flowers',price:2000},{id:'dfish',my:'ငါးခြောက်',en:'Dried fish',price:10000},{id:'mango',my:'သရက်သီးစိမ်း',en:'Green mangoes',price:4000},
 {id:'snoodle',my:'ဆန်ခေါက်ဆွဲ',en:'Flat rice noodles',price:12000},{id:'chicken',my:'ကြက်သား',en:'Chicken',price:18000},{id:'tomato',my:'ခရမ်းချဉ်သီး',en:'Tomatoes',price:4000},{id:'peanut',my:'မြေပဲ',en:'Peanuts',price:3000},{id:'mustard',my:'မုန်ညင်းချဉ်',en:'Pickled mustard greens',price:3000},
 {id:'sticky',my:'ကောက်ညှင်း',en:'Sticky rice',price:12000},{id:'turmeric',my:'နနွင်း',en:'Turmeric',price:2000},{id:'oil',my:'ဆီ',en:'Cooking oil',price:6000},{id:'sesame',my:'နှမ်း',en:'Sesame seeds',price:3000},
 {id:'agar',my:'ကျောက်ကျောမှုန့်',en:'Agar powder',price:5000},{id:'coconut',my:'အုန်းနို့',en:'Coconut milk',price:10000},{id:'sugar',my:'သကြား',en:'Sugar',price:4000},
 // pocket-money items
 {id:'choc',my:'ချောကလက်',en:'Chocolate',price:1500,pocket:true,energy:40},{id:'bread',my:'ပေါင်မုန့်',en:'Bread',price:1000,pocket:true,energy:30},{id:'ice',my:'ရေခဲမုန့်',en:'Ice cream',price:1500,pocket:true,energy:60},{id:'coffee',my:'ကော်ဖီ',en:'Coffee',price:1000,pocket:true,energy:50},
 {id:'juice',my:'ကြံရည်',en:'Sugarcane juice',price:1000,pocket:true,energy:60},{id:'montlin',my:'မုန့်လင်မယား',en:'Mont lin ma yar',price:1000,pocket:true,energy:45},{id:'jaggery',my:'ထန်းလျက်',en:'Jaggery',price:500,pocket:true,energy:25},
 {id:'samosa',my:'လက်ဖက်ရည် + စမူဆာ',en:'Milk tea + samosa',price:1500,pocket:true,energy:70},
 {id:'pistol',my:'ရေပိုက်သေနတ်',en:'Water pistol',price:4000,pocket:true,once:true},{id:'soaker',my:'ရေသေနတ်ကြီး',en:'Super soaker',price:9000,pocket:true,once:true},
 {id:'garland',my:'ပန်းကုံး',en:'Flower garland',price:1500,pocket:true},{id:'lotus',my:'ကြာပန်း',en:'Lotus offering',price:1000,pocket:true},
 {id:'shirtR',my:'ပိတောက်ရောင် အင်္ကျီ',en:'Padauk-yellow outfit',price:5000,pocket:true,once:true,outfit:['#f5c518','#7a1f2b']},
 {id:'shirtB',my:'မိုးပြာရောင် အင်္ကျီ',en:'Sky-blue outfit',price:5000,pocket:true,once:true,outfit:['#9fd5ff','#2c4a7a']},
 {id:'shirtG',my:'ပန်းရောင် အင်္ကျီ',en:'Rose-pink outfit',price:5000,pocket:true,once:true,outfit:['#ffb3cf','#5a2d82']},
 {id:'balm',my:'ခေါင်းကိုက် ဆေးလိမ်း',en:'Headache balm',price:1500,pocket:true},
 {id:'petrol',my:'ဓာတ်ဆီ တစ်ပုလင်း',en:'Bottle of petrol',price:3000,pocket:true},
 {id:'credit',my:'ဖုန်းငွေဖြည့်ကတ်',en:'Phone top-up',price:1000,pocket:true},
 {id:'iceblk',my:'ရေခဲတုံး',en:'Ice block',price:0,pocket:true},
];
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));

const DISHES=[
 {id:'mohinga',my:'မုန့်ဟင်းခါး',en:'Mohinga',dm:'ငါးဟင်းရည်နဲ့ မုန့်ဖတ်။ မြန်မာတွေ အကြိုက်ဆုံး မနက်စာ။',de:'Rice noodles in a lemongrass fish broth: Myanmar’s favourite breakfast.',items:['fish','lemon','onion','banana','pea','rice','noodle','fritter'],extras:['egg','lime','cori'],col:'#d98c3a'},
 {id:'yaysein',my:'ရေစိမ်ထမင်း',en:'Thingyan rice',dm:'စံပယ်ရနံ့ ရေအေးထဲ စိမ်ထားတဲ့ ထမင်း၊ ငါးခြောက်ကြော်၊ သရက်သီးသုပ်။ သင်္ကြန်မှာမှ စားတဲ့ ထမင်း။',de:'Rice in cool jasmine-scented water with fried dried fish and green mango salad, eaten at Thingyan.',items:['jrice','jasmine','dfish','mango'],col:'#e8f4ff',
  rec:[['ထမင်းချက်ပြီး ရေအေးနဲ့ ဆေးပါ','Cook the rice and rinse it in cold water','ထမင်း ဆေး','Rinse rice'],['စံပယ်ပန်း စိမ်ထားတဲ့ ရေအေးထဲ ထည့်ပါ','Put it in cool jasmine water','စံပယ်ရေ စိမ်','Jasmine water'],['ငါးခြောက်ကို ကြွပ်ကြွပ် ကြော်ပါ','Fry the dried fish until crisp','ငါးခြောက် ကြော်','Fry dried fish'],['သရက်သီးစိမ်းကို ဖတ်ပြီး သုပ်ပါ','Shred the green mango into a salad','သရက်သီး သုပ်','Mango salad']]},
 {id:'shan',my:'ရှမ်းခေါက်ဆွဲ',en:'Shan noodles',dm:'ကြက်သား ခရမ်းချဉ်သီး အနှစ်နဲ့ ဆန်ခေါက်ဆွဲ။',de:'Flat rice noodles with a chicken and tomato sauce.',items:['snoodle','chicken','tomato','peanut','mustard'],col:'#d9552b',
  rec:[['ကြက်သားကို ခရမ်းချဉ်သီးနဲ့ နှပ်ပါ','Stew the chicken with tomatoes','ကြက်သား နှပ်','Stew chicken'],['ခေါက်ဆွဲကို ပြုတ်ပါ','Boil the noodles','ခေါက်ဆွဲ ပြုတ်','Boil noodles'],['ခေါက်ဆွဲပေါ် ဟင်းအနှစ် လောင်းပါ','Pour the sauce over the noodles','အနှစ် လောင်း','Add sauce'],['မြေပဲနဲ့ မုန်ညင်းချဉ် ဖြူးပါ','Top with peanuts and pickled mustard','မြေပဲ ဖြူး','Add toppings']]},
 {id:'seehtamin',my:'ဆီထမင်း',en:'Golden sticky rice',dm:'နနွင်းနဲ့ ဆီ ရောပြီး ပေါင်းထားတဲ့ ကောက်ညှင်း၊ နှမ်းလှော် ဖြူး။',de:'Sticky rice steamed with turmeric and oil, sprinkled with toasted sesame.',items:['sticky','turmeric','oil','sesame'],col:'#f2c230',
  rec:[['ကောက်ညှင်းကို ရေစိမ်ထားပါ','Soak the sticky rice','ကောက်ညှင်း စိမ်','Soak rice'],['နနွင်းနဲ့ ဆီ ရောပါ','Mix in turmeric and oil','နနွင်း၊ ဆီ ရော','Mix turmeric'],['ပေါင်းအိုးမှာ ပေါင်းပါ','Steam it in the steamer','ပေါင်း','Steam'],['နှမ်းလှော် ဖြူးပါ','Sprinkle toasted sesame','နှမ်း ဖြူး','Add sesame']]},
 {id:'kyaukkyaw',my:'ကျောက်ကျော',en:'Coconut agar jelly',dm:'အုန်းနို့ ကျောက်ကျော။ နေပူပူမှာ အေးအေးလေး စားရတဲ့ အချိုပွဲ။',de:'A cool coconut-milk jelly dessert for a hot April day.',items:['agar','coconut','sugar'],col:'#f4f1ea',
  rec:[['ကျောက်ကျောမှုန့်ကို ရေနဲ့ ကျိုပါ','Boil the agar powder in water','ကျောက်ကျော ကျို','Boil agar'],['သကြား ထည့်ပါ','Add the sugar','သကြား ထည့်','Add sugar'],['အုန်းနို့ ရောပါ','Stir in the coconut milk','အုန်းနို့ ရော','Add coconut'],['ဗန်းထဲ လောင်းပြီး အေးအောင် ထားပါ','Pour into a tray and let it set','ဗန်းထဲ လောင်း','Pour to set']]},
];
const DISH=Object.fromEntries(DISHES.map(d=>[d.id,d]));
const RECIPE=[
 {my:'ငါးကို စပါးလင်နဲ့ ပြုတ်ပါ',en:'Boil the fish with lemongrass',bm:'ငါး + စပါးလင် ပြုတ်',be:'Boil fish + lemongrass'},
 {my:'ဆီထဲမှာ ကြက်သွန်၊ ချင်း၊ နနွင်း အနှစ်ကို ဆီသတ်ပါ',en:'Fry the shallot, ginger and turmeric paste in oil',bm:'အနှစ် ဆီသတ်',be:'Fry the paste'},
 {my:'ငါးသားကို ဖဲ့ထည့်ပြီး ကြော်ပါ',en:'Flake in the fish and fry it',bm:'ငါးသား ထည့်',be:'Add flaked fish'},
 {my:'ငါးပြုတ်ရည် လောင်းထည့်ပါ',en:'Pour in the fish broth',bm:'ငါးပြုတ်ရည် လောင်း',be:'Pour in broth'},
 {my:'ငှက်ပျောအူ ထည့်ပါ',en:'Add the banana stem',bm:'ငှက်ပျောအူ ထည့်',be:'Add banana stem'},
 {my:'ပဲမှုန့်နဲ့ ဆန်လှော်မှုန့် ထည့်ပြီး ပျစ်အောင် လုပ်ပါ',en:'Thicken with chickpea flour and toasted rice powder',bm:'မှုန့်များ ထည့်',be:'Thicken with flours'},
 {my:'ငံပြာရည်နဲ့ အရသာ ညှိပါ',en:'Season with fish sauce',bm:'ငံပြာရည် ညှိ',be:'Season with fish sauce'},
];

/* ---------- playable characters ---------- */
/* you: how villagers address this character. voice: how this character talks when asking for donations ({a} = honorific). */
const CHARS=[
 {id:'myat',my:'မမြတ်',en:'Ma Myat',age:19,rm:'တက္ကသိုလ် ကျောင်းသူ',re:'University student',qm:'ဧည့်သည်တိုင်းကို ပြုံးပြုံးလေး ကြိုမယ်။',qe:'I’ll welcome every guest with a smile.',
  look:{shirt:'#ffffff',longyi:'#8c1d2c',skin:'#e8b98a',hair:'#1d1b1a',flower:true,thanaka:true,bun:true},st:[2,3,2,5],speed:76,heavy:50,pound:.07,stir:0,pocket:6000,
  you:['သမီး','dear'],
  pm:'ယဉ်ကျေးသူ: ယဉ်ယဉ်ကျေးကျေး ပြန်ပြောရင် အလှူရှင်တွေက ၈,၀၀၀ ကျပ် ပိုလှူတယ်။ ဆိုင်တိုင်းမှာ ပထမဆုံး ဝယ်ရင် ၁,၀၀၀ ကျပ် လျှော့ပေးတယ်။',pe:'Charming: polite replies earn 8,000 extra kyat, and every stall knocks 1,000 off her first purchase.',
  wm:'ထင်း၊ ရေအိုး သယ်ရင် အရမ်း နှေးတယ်။',we:'Very slow when carrying firewood or water.',
  voice:{ask:['{a}ရှင်၊ ရွာ စတုဒိသာ အတွက် အလှူခံ လာပါတယ်ရှင်။','{a}, I’m collecting donations for the village satuditha.'],
   polite:['သာဓုပါ {a}ရှင်။ ကျေးဇူး အများကြီး တင်ပါတယ်ရှင်။','Sadhu, {a}. Thank you so much.'],rude:['ဒါလေးပဲလား {a}။ နည်းလိုက်တာ။','Is that all, {a}? That’s not much.'],curt:['အင်း၊ ပေးလိုက်။','Mm, hand it over.']}},
 {id:'thura',my:'ကိုသူရ',en:'Ko Thura',age:24,rm:'လယ်သမား၊ ခြင်းလုံး ကစားသမား',re:'Rice farmer and chinlone player',qm:'ထင်းတွေ ကျွန်တော့်ကို ထားခဲ့။',qe:'Leave the firewood to me.',
  look:{shirt:'#f5f0e1',longyi:'#2f6f4f',skin:'#c68a5a',hair:'#1d1b1a',hat:true,short:true},st:[5,3,2,3],speed:78,heavy:78,pound:.06,stir:-.03,pocket:8000,
  you:['မောင်လေး','young man'],
  pm:'သန်မာသူ: ထင်း၊ ရေ တစ်ခေါက်မှာ နှစ်ခု သယ်နိုင်ပြီး မနှေးဘူး။ ကုန်ခြောက်ဆိုင်နဲ့ ကြက်သားဆိုင်မှာ အိတ်တွေ ကူသယ်လို့ ဈေးလျှော့ရတယ်။',pe:'Strong: carries two loads per trip at full speed. Helps unload sacks at the dry-goods and chicken stalls for a discount.',
  wm:'မီးဖိုချောင်မှာ လက်မဖြောင့်ဘူး။',we:'Clumsy in the kitchen.',
  voice:{ask:['{a}ခင်ဗျာ၊ စတုဒိသာ အလှူခံ လာပါတယ် ခင်ဗျာ။','{a}, I’ve come to ask for donations for the satuditha.'],
   polite:['သာဓု {a}ခင်ဗျာ။ တစ်ပြားမှ မဖြုန်းဘဲ သုံးပါ့မယ်။','Sadhu, {a}. I won’t waste a single kyat.'],rude:['ဒီလောက်ပဲလားဗျ။','That’s it?'],curt:['ဟုတ်ပြီ၊ ယူမယ်။','Right, I’ll take it.']}},
 {id:'khin',my:'ဒေါ်ခင်ညို',en:'Daw Khin Nyo',age:52,rm:'ရွာ့ မုန့်ဟင်းခါးဆိုင် ပိုင်ရှင်',re:'Owner of the village mohinga shop',qm:'ကျွန်မ မုန့်ဟင်းခါး မစားဖူးရင် ဒီရွာသား မဟုတ်ဘူး။',qe:'If you haven’t tried my mohinga, you’re not from this village.',
  look:{shirt:'#f6d365',longyi:'#2c4a7a',skin:'#d9a06f',hair:'#77736e',bun:true,thanaka:true},st:[3,2,5,3],speed:64,heavy:54,pound:.1,stir:.06,pocket:12000,
  you:['ဒေါ်ခင်ညို','Daw Khin Nyo'],
  pm:'စားဖိုမှူး: ချက်ပြုတ်ရတာ လွယ်ပြီး အရသာ ပိုကောင်းတယ်။ ဈေးသည်တိုင်းက သူ့ရဲ့ ဖောက်သည်ဟောင်းမို့ ဈေး ၁၀% လျှော့ပေးတယ်။',pe:'Master cook: easier, tastier cooking. Every market seller knows her as a regular and gives 10% off.',
  wm:'လမ်းလျှောက် နှေးတယ်။',we:'Walks slowly.',
  voice:{ask:['{a}ရေ၊ ဒီနှစ် စတုဒိသာ ကျွန်မ တာဝန်ယူထားတယ်။ ကုသိုလ် ပါချင်ရင် လှူပါဦး။','{a}, I’m running this year’s satuditha. If you’d like a share of the merit, please give.'],
   polite:['သာဓု {a}ရယ်။ မုန့်ဟင်းခါး လာစားနော်။','Sadhu, {a}. Come and have some mohinga.'],rude:['ဒီလောက်နဲ့တော့ ငါးတစ်ကောင်တောင် မရဘူး။','That won’t even buy one fish.'],curt:['ကဲ ကဲ၊ ပေး ပေး။','Fine, fine, give it here.']}},
 {id:'zaw',my:'မောင်ဇော်',en:'Maung Zaw',age:11,rm:'ဒေါ်ခင်ညို ရဲ့ မြေး',re:'Daw Khin Nyo’s grandson',qm:'ရွာမှာ ကျွန်တော် အမြန်ဆုံး ပြေးနိုင်တယ်!',qe:'I’m the fastest runner in the village!',
  look:{kid:true,shirt:'#7ec8e3',longyi:'#5a2d82',skin:'#e8b98a',hair:'#1d1b1a',short:true,thanaka:true},st:[1,5,1,4],speed:98,heavy:48,pound:.065,stir:0,pocket:4000,
  you:['သားလေး','little one'],
  pm:'အမြန်ပြေးသူ: အရမ်း မြန်ပြီး မျက်စိ စူးတယ်။ ပျောက်နေတဲ့ ပစ္စည်းတွေကို အဝေးကနေ မြင်တယ်။ ကစားစရာနဲ့ မုန့်ဆိုင်မှာ ကလေးဈေး ရတယ်။',pe:'Speedy with sharp eyes: spots lost things from far away, catches chickens easily, and gets kids’ prices at the toy and snack shops.',
  wm:'ထင်း၊ ရေအိုး လေးလို့ သယ်ရင် အရမ်း နှေးတယ်။ မုန့်ဖိုး နည်းတယ်။',we:'Firewood and water are heavy for him, and he has little pocket money.',
  voice:{ask:['{a}ခင်ဗျာ၊ အဖွားနဲ့ စတုဒိသာ ကျွေးမလို့ အလှူခံ လာတာပါ။','{a}, Grandma and I are holding a satuditha. Would you like to donate?'],
   polite:['ကျေးဇူးတင်ပါတယ် {a}ခင်ဗျာ။ သာဓု သာဓု!','Thank you, {a}! Sadhu, sadhu!'],rude:['ဟာ၊ မုန့်ဖိုးလောက်ပဲ။','Huh, that’s just pocket money.'],curt:['ယူပြီနော်။','Got it, bye.']}},
];
const STATN=[['ခွန်အား','Strength'],['အမြန်','Speed'],['ချက်ပြုတ်','Cooking'],['ယဉ်ကျေးမှု','Charm']];

/* ---------- donors ----------
   hon: what each character calls this donor. hi: what the donor says to each character.
   aff: extra kyat for characters they're close to. quiz: a question before they give. */
const DONORS=[
 {pos:[20,8],my:'ဒေါ်လှ',en:'Daw Hla',amt:20000,aff:{zaw:5000},
  hon:{myat:['ဒေါ်ဒေါ်','Aunty'],thura:['ဒေါ်ဒေါ်','Aunty'],khin:['မမလှ','Sister Hla'],zaw:['အဖွား','Grandma']},
  hi:{myat:['အို၊ မြတ်လေး! ကျောင်းပိတ်လို့ ပြန်လာတာလား။ စတုဒိသာ အတွက်ဆိုရင် ဒေါ်ဒေါ် ဝမ်းသာပါတယ်။','Oh, little Myat! Home for the university break? For the satuditha, I’m happy to help.'],
   thura:['သူရ၊ မနေ့က လယ်ထဲမှာ တွေ့သေးတယ်။ ဒီနေ့တော့ ကုသိုလ်ရှင် ဖြစ်နေပြီပေါ့။','Thura! I saw you in the paddy yesterday, and today you’re a merit-maker.'],
   khin:['ခင်ညိုရေ၊ နင့် မုန့်ဟင်းခါးဆိုင် ပိတ်ပြီး အလှူလုပ်တာ တကယ် စိတ်ဓာတ်ကောင်းတယ်။','Khin Nyo, closing your own shop to cook for everyone. What a good heart.'],
   zaw:['မြေးလေး ဇော်! အဖွားကို ကူနေတာလား။ လာ၊ ဒီနေ့ ပိုလှူမယ်။','Little Zaw! Helping your grandma? Come here, I’ll give a little extra today.']},
  give:['ငွေ {K} ကျပ် လှူပါတယ်။ သာဓု!','I’ll give {K} kyat. Sadhu!']},
 {pos:[70,22],my:'ဦးဘ',en:'U Ba',amt:12000,aff:{},
  hon:{myat:['အဘ','Grandpa'],thura:['အဘ','Grandpa'],khin:['ဦးလေး','Uncle'],zaw:['အဘိုး','Grandpa']},
  hi:{myat:['ဟင်... ကျောင်းသူလေးတွေ ငွေတောင်းလာကြပြန်ပြီ။ ဘာအတွက်လဲ အရင် ပြောစမ်း။','Hmm... students asking for money again. First tell me what it’s for.'],
   thura:['မောင်သူရ၊ မင်းရဲ့ ကျွဲ ငါ့ ခြံထဲ ဝင်တုန်းက မမေ့သေးဘူးနော်။ ဒါပေမဲ့ ကုသိုလ်ဆိုတော့... ပြောကြည့်။','Thura, I haven’t forgotten when your buffalo got into my garden. But for merit... go on.'],
   khin:['ခင်ညို၊ မနှစ်က မုန့်ဟင်းခါး ငံလွန်းတယ်။ ဒီနှစ် ဘာကွာမလဲ။','Khin Nyo, last year’s mohinga was too salty. What’s different this year?'],
   zaw:['ဟဲ့ ကောင်လေး၊ ငါ့ သရက်ပင်က သရက်သီး ခိုးခူးတာ မင်းလား။ ... အေး၊ ပြောစမ်းပါဦး။','Hey boy, was it you stealing mangoes from my tree? ...Fine, tell me.']},
  quiz:{q:['စတုဒိသာ ဘာကြောင့် ကျွေးတာလဲ။','Why do we hold a satuditha?'],
   a:[['လာသမျှ လူတိုင်းကို အခမဲ့ ကျွေးပြီး ကုသိုလ် အတူ ယူဖို့ပါ','To feed everyone who comes, for free, and share the merit',1],['မုန့်ဟင်းခါး ရောင်းပြီး ငွေရှာဖို့','To sell mohinga and make money',0],['ကိုယ့် မိသားစုပဲ စားဖို့','Just to feed our own family',0]],
   why:['စတုဒိသာ ဆိုတာ ဘာမှ ပြန်မယူဘဲ လူတိုင်းကို ကျွေးတာပဲ။','A satuditha feeds everyone and asks nothing back.']},
  give:['အေး... ဒါဆိုရင် {K} ကျပ် ယူသွား။ အလဟဿ မဖြုန်းနဲ့နော်။','Well... then take {K} kyat. Don’t waste it.']},
 {pos:[84,24],my:'ဒေါ်မြ',en:'Daw Mya',amt:30000,aff:{khin:10000},
  hon:{myat:['ဒေါ်ဒေါ်','Aunty'],thura:['ဒေါ်ဒေါ်','Aunty'],khin:['မမြ','Ma Mya'],zaw:['ဒေါ်ဒေါ်','Aunty']},
  hi:{myat:['မြတ်လေး၊ အရပ် ရှည်လာလိုက်တာ! မေမေ ဂုဏ်ယူမှာပဲ။ အလှူအတွက်လား၊ လှူမှာပေါ့။','Myat! You’ve grown so tall! Your mother must be proud. For the feast? Of course.'],
   thura:['သူရ၊ မနေ့က ခြင်းလုံးပွဲမှာ နိုင်တယ်ဆို။ တစ်ရွာလုံး ပြောနေကြတယ်။','Thura, I heard you won at chinlone yesterday. The whole village is talking.'],
   khin:['ခင်ညို! နင့် မုန့်ဟင်းခါး စားရမယ်ဆိုရင် ငါ ဘာမဆို လှူမယ်။','Khin Nyo! For a bowl of your mohinga, I’d give anything.'],
   zaw:['ဇော်လေး၊ မနေ့က ဈေးထဲ ပြေးလွှားနေတာ မြင်တယ်နော်။ ဒီနေ့တော့ အလုပ်ကြိုးစားနေပြီပေါ့။','Zaw! I saw you racing through the market yesterday. Working hard today, I see.']},
  give:['ငွေ {K} ကျပ် လှူမယ်။ မုန့်ဟင်းခါး တစ်ပွဲ ငါ့အတွက် ချန်ထားနော်။','Here’s {K} kyat. Save me a bowl of mohinga.']},
 {pos:[102,30],my:'ဦးအောင်',en:'U Aung',amt:15000,aff:{thura:5000},
  hon:{myat:['ဦးဦး','Uncle'],thura:['ဦးလေး','Uncle'],khin:['မောင်အောင်','Aung'],zaw:['ဦးလေး','Uncle']},
  hi:{myat:['သမီး၊ စာကျက်ရမယ့်အချိန်မှာ ရွာအလုပ် ကူနေတာ ချီးကျူးပါတယ်။','Studying matters, dear, but so does helping the village. Well done.'],
   thura:['သူရ! လယ်သမားချင်း မင်းကို ငါ ယုံတယ်။ စပါး ရောင်းရတဲ့ ငွေထဲက လှူမယ်။','Thura! I trust a fellow farmer. I’ll give from my rice harvest money.'],
   khin:['ဒေါ်ခင်ညို၊ ညနေကျရင် ကျွန်တော့ သားကို ပန်းကန် ဆေးဖို့ လွှတ်ပေးမယ်။','Daw Khin Nyo, I’ll send my son to help wash bowls this evening.'],
   zaw:['ဟေ့ ဇော်၊ ငါ့ သားနဲ့ အမြဲ ကစားနေကျ ကောင်လေးပဲ။ အဖွားကို ကူတာ တော်တယ်။','Hey Zaw, you’re the one who always plays with my son. Good boy for helping your grandma.']},
  give:['ငွေ {K} ကျပ် ယူသွားကွာ။','Take {K} kyat.']},
 {pos:[74,46],my:'မခင်',en:'Ma Khin',amt:25000,aff:{zaw:5000},
  hon:{myat:['ဆရာမ','Teacher'],thura:['မမ','Sister'],khin:['သမီး','dear'],zaw:['ဆရာမ','Teacher']},
  hi:{myat:['မြတ်၊ ဆရာမ ကျောင်းသူဟောင်းလေး! တက္ကသိုလ်မှာ ဘာ ယူထားလဲ။ ကဲ၊ ဆရာမ တစ်ခု မေးမယ်။','Myat, my former student! What are you studying at university? Alright, one question first.'],
   thura:['ကိုသူရ၊ ကျောင်းကလေးတွေကို ခြင်းလုံး သင်ပေးဖို့ အချိန်ရရင် ပြောနော်။ ဒါနဲ့ မေးစရာ ရှိတယ်။','Ko Thura, let me know if you have time to teach the school kids chinlone. But first, a question.'],
   khin:['ဒေါ်ခင်ညို၊ ကျွန်မ ကျောင်းသားတွေကို ဒီနေ့ ကူခိုင်းထားပါတယ်။ သူတို့ကို မေးမယ့် မေးခွန်း ဖြေကြည့်ပါဦး။','Daw Khin Nyo, I’ve asked my students to help you today. Try the question I’m giving them.'],
   zaw:['မောင်ဇော်! ဆရာမ ပေးထားတဲ့ အိမ်စာ ပြီးပြီလား။ (ပြုံး) ကဲ၊ ဆရာမ မေးမယ်။','Maung Zaw! Did you finish your homework? (smiles) Alright, a question for you.']},
  quiz:{q:['“စတုဒိသာ” ဆိုတဲ့ စကားလုံးရဲ့ အဓိပ္ပာယ်က ဘာလဲ။','What does the word “satuditha” mean?'],
   a:[['အရပ်လေးမျက်နှာ — လေးဘက်လေးတန်က လာသူတိုင်း','The four directions: everyone who comes from every side',1],['ခေါက်ဆွဲ အမျိုးအစား တစ်ခု','A kind of noodle',0],['ရေပက်ပွဲ ကစားနည်း တစ်ခု','A water-throwing game',0]],
   why:['ပါဠိ “စတု-ဒိသာ” ဆိုတာ အရပ် လေး မျက်နှာ ပါ။','Pali catu-disā means “the four directions”.']},
  give:['ငွေ {K} ကျပ် လှူပါတယ်။ ကျောင်းသားတွေနဲ့ ပန်းကန် လာဆေးပေးမယ်။','I’m giving {K} kyat, and my students and I will come and wash bowls.']},
 {pos:[88,52],my:'ကိုထက်',en:'Ko Htet',amt:18000,aff:{thura:7000},
  hon:{myat:['ကိုထက်','Ko Htet'],thura:['ကိုထက်','Ko Htet'],khin:['မောင်ထက်','Htet'],zaw:['ကိုကို','Big brother']},
  hi:{myat:['ဟို... မမြတ်၊ အဲ... ဆိုင်က စက်ဆီတွေ လက်မှာ ပေနေလို့ ဆောရီးနော်။','Uh... Myat, sorry, my hands are all oily from the workshop.'],
   thura:['သူရ ငါ့ညီ! ညနေ ခြင်းလုံး ကန်မယ်နော်။ အလှူအတွက်ဆိုရင် မင်းအတွက် ပိုပေးမယ်။','Thura, my brother! Chinlone this evening, yeah? For you I’ll give extra.'],
   khin:['ဒေါ်ခင်ညို၊ ဆိုင်မှာ အလုပ်များလို့ ပဲကြော် လာမကြော်ပေးနိုင်ဘူး။ ငွေပဲ လှူမယ်။','Daw Khin Nyo, the workshop is too busy for me to fry fritters. I’ll give money instead.'],
   zaw:['ဇော်၊ မင်း စက်ဘီး ဘီးပေါက်တာ ပြင်ပြီးပြီနော်။ ညနေ လာယူ။','Zaw, I fixed your bike’s flat tyre. Come and get it this evening.']},
  give:['ငွေ {K} ကျပ် လှူမယ်။ အလုပ်ပြန်လုပ်ရဦးမယ်!','Here’s {K} kyat. Back to work!']},
];

/* ---------- shops ----------
   kind: stall (3×2 market stall), tray (vendor sitting on the ground with a big tray), shop (shophouse on the shop row).
   at: top-left tile. q: busy stall with a queue. */
const SHOPS=[
 {id:'fish',kind:'stall',at:[3,42],v:2,q:true,my:'ငါးဆိုင်',en:'Fishmonger',keeper:['ဒေါ်နု','Daw Nu'],goods:['fish','dfish'],
  greet:['ငါး လတ်လတ်ဆတ်ဆတ်လေးတွေ ရှိတယ် {you}! ဒီမနက်မှ ဖမ်းလာတာ။','Fresh fish, {you}! Caught this morning.']},
 {id:'poultry',kind:'stall',at:[7,42],v:4,my:'ကြက်သားဆိုင်',en:'Chicken & eggs',keeper:['ကိုမောင်','Ko Maung'],goods:['chicken','egg'],
  greet:['ကြက်သား ဝယ်မလား {you}။ ဘဲဥပြုတ်လည်း ရှိတယ်။','Chicken, {you}? I’ve got boiled duck eggs too.']},
 {id:'dry',kind:'stall',at:[15,42],v:3,my:'ကုန်ခြောက်ဆိုင်',en:'Dry goods',keeper:['ဦးစိန်','U Sein'],goods:['pea','rice','jrice','sticky','sugar','oil','sesame','agar','peanut','coconut'],
  greet:['ဆန်၊ ဆီ၊ မှုန့် အကုန် ရှိတယ် {you}။ ဘာလိုလဲ။','Rice, oil, flour, I have it all, {you}. What do you need?']},
 {id:'noodle',kind:'stall',at:[19,42],v:1,q:true,my:'မုန့်ဖတ်ဆိုင်',en:'Noodle maker',keeper:['မစန်း','Ma San'],goods:['noodle','snoodle'],
  greet:['မုန့်ဖတ် ပူပူနွေးနွေး {you}! စတုဒိသာ အတွက်လား။','Warm fresh noodles, {you}! For the satuditha?']},
 {id:'snack',kind:'stall',at:[23,42],v:5,my:'မုန့်ဆိုင်',en:'Snack shop',keeper:['ဒေါ်ဝင်း','Daw Win'],goods:['ice','choc','bread','coffee'],kid:true,
  greet:['ရေခဲမုန့် အေးအေးလေး စားမလား {you}။ ကိုယ့် မုန့်ဖိုးနဲ့ ဝယ်ရမယ်နော်။','Cold ice cream, {you}? That’s from your own pocket money, mind.']},
 {id:'toy',kind:'stall',at:[27,42],v:0,my:'ကစားစရာဆိုင်',en:'Toy shop',keeper:['ကိုဖိုးလ','Ko Pho La'],goods:['pistol','soaker'],kid:true,
  greet:['ရေသေနတ် ရှိပါတယ် {you}! ရေ ပိုဆံ့ပြီး ပိုဝေးဝေး ပက်လို့ရတယ်။','Water pistols, {you}! They hold more water and shoot further.']},
 {id:'veg',kind:'stall',at:[3,48],v:1,my:'ဟင်းသီးဟင်းရွက်ဆိုင်',en:'Vegetable stall',keeper:['ဒေါ်သန်း','Daw Than'],goods:['lemon','onion','banana','tomato','turmeric','mustard'],
  greet:['စပါးလင်၊ ကြက်သွန်၊ ငှက်ပျောအူ... ခြံထဲက ခူးလာတာ {you}။','Lemongrass, shallots, banana stem... all from my garden, {you}.']},
 {id:'clothes',kind:'stall',at:[7,48],v:3,my:'အထည်ဆိုင်',en:'Clothes stall',keeper:['မမော်','Ma Maw'],goods:['shirtR','shirtB','shirtG'],
  greet:['သင်္ကြန် အင်္ကျီသစ် ဝတ်မလား {you}။ ရေစိုလည်း လှနေမှာပဲ။','A new Thingyan outfit, {you}? It looks good even soaking wet.']},
 {id:'juice',kind:'stall',at:[19,48],v:4,my:'ကြံရည်ဆိုင်',en:'Sugarcane juice',keeper:['ကိုစိုး','Ko Soe'],goods:['juice'],
  greet:['ကြံရည် အေးအေး တစ်ခွက် {you}။ နေပူထဲ အားပြန်ရမယ်။','An ice-cold sugarcane juice, {you}. You’ll feel the energy.']},
 {id:'herbs',kind:'tray',at:[5,54],my:'ဗန်းဈေးသည် (အရွက်)',en:'Herb tray seller',keeper:['ဒေါ်မိ','Daw Mi'],goods:['lime','cori','mango'],
  greet:['ဆိုင်ခန်း မရှိလို့ မြေကြီးပေါ် ဗန်းနဲ့ ရောင်းနေတာ {you}။ သံပုရာ၊ နံနံ၊ သရက်သီး!','No stall for me, {you}, I sell from my tray on the ground. Limes, coriander, mangoes!']},
 {id:'flowertray',kind:'tray',at:[9,55],my:'ပန်းဗန်း',en:'Flower tray',keeper:['မမြင့်','Ma Myint'],goods:['jasmine','garland'],
  greet:['စံပယ်ပန်း မွှေးမွှေးလေး {you}။ ပန်းကုံးလည်း သီထားတယ်။','Sweet jasmine, {you}. I’ve threaded garlands too.']},
 {id:'frittertray',kind:'tray',at:[16,54],my:'ပဲကြော်ဗန်း',en:'Fritter tray',keeper:['ဒေါ်ချို','Daw Cho'],goods:['fritter'],
  greet:['ပဲကြော် ကြွပ်ကြွပ်လေး {you}! မုန့်ဟင်းခါးနဲ့ အကောင်းဆုံးပဲ။','Crispy fritters, {you}! Perfect with mohinga.']},
 {id:'montlin',kind:'tray',at:[22,54],my:'မုန့်လင်မယားဗန်း',en:'Snack tray',keeper:['အဒေါ်ကြည်','Aunty Kyi'],goods:['montlin','jaggery'],kid:true,
  greet:['မုန့်လင်မယား ပူပူလေး {you}။ ထန်းလျက်လည်း ရှိတယ်။','Hot mont lin ma yar, {you}. Jaggery too.']},
 {id:'tea',kind:'shop',at:[69,40],v:0,my:'လက်ဖက်ရည်ဆိုင်',en:'Tea shop',keeper:['ကိုဘိုး','Ko Bo'],goods:['samosa'],
  greet:['ထိုင်ပါဦး {you}! လက်ဖက်ရည် ချိုချိုနဲ့ စမူဆာ။','Sit down, {you}! Sweet milk tea and a samosa.']},
 {id:'iceshop',kind:'shop',at:[74,40],v:1,my:'ရေခဲဆိုင်',en:'Ice shop',keeper:['ဦးမြင့်','U Myint'],goods:[],
  greet:['ရေခဲတုံး လိုချင်လား {you}။ မြန်မြန် သယ်နော်၊ နေပူရင် အရည်ပျော်မယ်။','Need ice, {you}? Carry it fast, it melts in the sun.']},
 {id:'pharmacy',kind:'shop',at:[79,40],v:2,my:'ဆေးဆိုင်',en:'Pharmacy',keeper:['ဒေါက်တာ မေ','Dr May'],goods:['balm'],
  greet:['ခေါင်းကိုက်လား {you}။ ဆေးလိမ်း ရှိတယ်။ ရေများများ သောက်နော်။','Headache, {you}? I have balm. And drink plenty of water.']},
 {id:'phone',kind:'shop',at:[84,40],v:3,my:'ဖုန်းဆိုင်',en:'Phone shop',keeper:['ကိုမင်း','Ko Min'],goods:['credit'],
  greet:['ဖုန်းငွေဖြည့်မလား {you}။ ပြည်ပက ဆွေမျိုးတွေကို ဗီဒီယိုကော် ခေါ်လို့ရတယ်။','Top up your phone, {you}? You can video call family working abroad.']},
 {id:'petrol',kind:'shop',at:[89,40],v:4,my:'ဓာတ်ဆီဆိုင်',en:'Petrol stall',keeper:['ဦးတင့်','U Tint'],goods:['petrol'],
  greet:['ဓာတ်ဆီ ပုလင်းနဲ့ ရောင်းတယ် {you}။ ဆိုင်ကယ် ဓာတ်ဆီ ကုန်လို့လား။','Petrol by the bottle, {you}. Has someone’s motorbike run dry?']},
 {id:'flowerstall',kind:'stall',at:[59,12],v:5,my:'ပန်းဆိုင် (ဘုရား)',en:'Pagoda flower stall',keeper:['မအိ','Ma Ei'],goods:['lotus','garland','jasmine'],
  greet:['ဘုရား ပန်း ကပ်မလား {you}။ ကြာပန်း လှလှလေး ရှိတယ်။','Flowers for the pagoda, {you}? I have lovely lotus.']},
];
const SHOP=Object.fromEntries(SHOPS.map(s=>[s.id,s]));

/* ---------- feast steps ---------- */
const NEEDN={tea:['ရေနွေးကြမ်း','Green tea'],water:['ရေ','Water'],wood:['ထင်း','Firewood'],waterpot:['ရေအိုး','Water pot'],tray:['ဆွမ်းဗန်း','Alms tray'],iceblk:['ရေခဲတုံး','Ice block']};
for(const d of DISHES)NEEDN[d.id]=[d.my,d.en];
const GUESTS=16;
const STEPS=[
 {my:'အလှူခံ — အလံစိုက်ထားတဲ့ အိမ် ၆ အိမ်',en:'Collect donations: the 6 houses with flags'},
 {my:'ဟင်းလျာ ရွေးပြီး ဈေးဆိုင်တွေမှာ ဝယ်',en:'Choose the menu and shop at the stalls'},
 {my:'ထင်း ၃ စည်း၊ ရေ ၃ အိုး သယ်',en:'Carry 3 firewood, 3 water'},
 {my:'ဟင်းလျာ ၃ မျိုး ချက်',en:'Cook the 3 dishes'},
 {my:'ဘုန်းကြီးကျောင်း ဆွမ်းကပ် (နေ့လည် ၁၂ နာရီ မတိုင်ခင်)',en:'Offer alms to the monks (before noon)'},
 {my:'ဧည့်သည် ၁၆ ယောက် ကျွေး',en:'Serve 16 guests'},
 {my:'ပန်းကန်ဆေး၊ ဖျာလိပ်',en:'Wash bowls, roll up mats'},
 {my:'ကြေးစည်တီး၍ အမျှဝေ',en:'Strike the gong, share merit'},
];
const PHASE_MSG=[
 ['အလံစိုက်ထားတဲ့ အိမ်တွေကို သွားပြီး အလှူခံပါ။','Visit the houses with flags and ask for donations.'],
 ['အလှူငွေ စုပြီးပြီ! အနောက်ဘက် ဈေးကို သွားပြီး ဟင်းလျာ ရွေးပါ။ ပစ္စည်းတွေက ဆိုင်အမျိုးမျိုးမှာ ရှိတယ်။','Donations collected! Go to the market in the west and choose your menu. Ingredients are spread across different stalls.'],
 ['ဈေးဝယ်ပြီးပြီ။ ထင်းပုံက ထင်း၊ ရေတွင်းက ရေကို မဏ္ဍပ်ထဲက မီးဖိုဆီ သယ်ပါ။','Shopping done. Carry firewood and well water to the stoves in the pavilion.'],
 ['မီးဖို အသင့်ဖြစ်ပြီ။ မီးဖို ၃ လုံးမှာ ဟင်းလျာ တစ်မျိုးစီ ချက်ပါ။','The stoves are ready. Cook one dish on each of the 3 stoves.'],
 ['ဟင်းလျာတွေ အကုန် ကျက်ပြီ! ဆွမ်းဗန်းယူပြီး ဘုန်းကြီးကျောင်းမှာ အရင် ဆွမ်းကပ်ပါ။','All the food is ready! Take the alms tray to the monastery first.'],
 ['ဧည့်သည်တွေ လာနေပြီ! သူတို့ လိုချင်တာကို ယူပြီး ကျွေးပါ။','Guests are arriving! Bring each one what they ask for.'],
 ['လူတိုင်း စားပြီးပြီ။ ပန်းကန်တွေ သိမ်းဆေးပြီး ဖျာတွေ လိပ်ပါ။','Everyone has eaten. Collect and wash the bowls, then roll up the mats.'],
 ['သန့်ရှင်းပြီးပြီ။ စေတီနားက ကြေးစည်ကို တီးပြီး အမျှဝေပါ။','All clean. Strike the gong beside the pagoda to share the merit.'],
];

/* ---------- fun extras ---------- */
const FUNL=[['chinlone','ခြင်းလုံး ခတ် (အရှေ့ဘက် ကွင်း)','Play chinlone (east field)'],['drum','အိုးစည် တီး (မဏ္ဍပ် မြောက်ဘက်)','Play the oozi drum (north of the pavilion)'],['thanaka','သနပ်ခါး သွေးပြီး လိမ်း (ဈေး)','Grind and wear thanaka (market)'],['chicken','ဒေါ်အေး ရဲ့ ကြက် ၅ ကောင် ဖမ်း (ကြက်ခြံ)','Catch Daw Aye’s 5 runaway chickens (chicken yard)'],['flowers','စေတီမှာ ပန်း၊ ဆီမီး ကပ်','Offer flowers and a lamp at the pagoda'],['fish','မြစ်ဆိပ်မှာ ငါး ၃ ကောင် လွှတ်','Release 3 fish at the river pier'],['splash','လူ ၂၀ ကို ရေပက်','Splash 20 people'],['hose','မဏ္ဍပ်ပေါ် တက်ပြီး ရေပိုက်နဲ့ ပက်','Climb a mandat and use the hose']];

/* ---------- festival events (clock in minutes after midnight) ---------- */
const EVENTS=[
 {id:'thagya',t:340,dur:220,my:'သိကြားမင်း ကြိုဆို — သင်္ကြန်စာ (မဏ္ဍပ် အသံချဲ့စက်)',en:'Welcome Thagya Min: the Thingyan proclamation (feast loudspeaker)'},
 {id:'alms',t:360,my:'ဘုန်းကြီး၊ သီလရှင်များ ဆွမ်းခံကြွ (မဏ္ဍပ်ရှေ့ လမ်းမ)',en:'Monks’ and nuns’ alms round (road by the mandats)'},
 {id:'buddha',t:420,dur:160,my:'ဗုဒ္ဓဆင်းတုတော် ရေသပ္ပာယ် (စေတီ)',en:'Bathing the Buddha image (pagoda)'},
 {id:'lost',t:450,my:'အမေ ပျောက်နေတဲ့ ကလေး (ဈေး)',en:'A child who lost his mum (market)'},
 {id:'parade',t:510,my:'သင်္ကြန် ကားပွဲ (မဏ္ဍပ်ရှေ့ လမ်းမ)',en:'Thingyan truck parade (road by the mandats)'},
 {id:'shinbyu',t:540,my:'ရှင်ပြု လှည့်လည်ပွဲ (မြောက်ဘက် လမ်း)',en:'Shinbyu novitiation procession (north road)'},
 {id:'ambush',t:570,my:'ကလေးတွေ ရေပက် တိုက်ခိုက်',en:'Kids’ water ambush'},
 {id:'dance',t:630,my:'သင်္ကြန် အက ပြိုင်ပွဲ (ပိတောက်မဏ္ဍပ်)',en:'Thingyan dance contest (Padauk Mandat)'},
 {id:'monlone',t:660,dur:160,my:'မုန့်လုံးရေပေါ် လုပ်ပွဲ (မြစ်နား ဆိုင်)',en:'Making mont lone yay paw (stall by the river)'},
 {id:'wtruck',t:720,my:'ရေကား လာပြီ (တောင်ဘက် လမ်း)',en:'The water truck (south road)'},
 {id:'elders',t:780,dur:220,my:'သက်ကြီးဝါကြီး ကန်တော့ပွဲ (ဘုန်းကြီးကျောင်း)',en:'Paying respect to the elders (monastery)'},
 {id:'parade2',t:840,my:'ညနေ ကားပွဲ (တောင်ဘက် လမ်း)',en:'Afternoon truck parade (south road)'}];
for(const e of EVENTS){e.state=0;e.ok=false}
const EV=Object.fromEntries(EVENTS.map(e=>[e.id,e]));

/* villager chatter */
const VREPLY=[['မင်္ဂလာပါ','Mingalaba!'],['စတုဒိသာ လာစားမယ်နော်','I’ll come to the feast!'],['သာဓု သာဓု','Sadhu, sadhu!'],['နေကောင်းလား','How are you?'],['ကုသိုလ်ရပါစေ','May you gain merit!'],['မင်္ဂလာ သင်္ကြန်ပါ','Happy Thingyan!']];
const CHEERS=[['ဝေး!','Woo!'],['ရေပက်မယ်!','Splash!'],['မင်္ဂလာ သင်္ကြန်!','Happy Thingyan!'],['အေးလိုက်တာ!','So cool!'],['ပြန်ပက်မယ်!','Payback!'],['ဟားဟား','Haha!']];
const GREPLY=[['ကျေးဇူးပဲနော်','Thank you!'],['သာဓု သာဓု','Sadhu, sadhu!'],['စားကောင်းလိုက်တာ','So delicious!'],['ကုသိုလ်ရပါစေ','May you gain merit!']];
