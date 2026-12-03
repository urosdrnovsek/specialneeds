(()=>{var La={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Aa=e=>String(e??"").replace(/[&<>"']/g,t=>La[t]),pe=class{constructor(t){this.text=t}toString(){return this.text}},b=e=>new pe(String(e));function dt(e){return e==null||e===!1?"":e instanceof pe?e.text:Array.isArray(e)?e.map(dt).join(""):Aa(e)}function s(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=dt(t[r])+e[r+1];return new pe(a)}var he=(e,t=document)=>[...t.querySelectorAll(e)];var Te=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],J="satpinmdgockeurhbfljvwxyz".split(""),Me={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},se={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},fe={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},ue={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},ge={in:"in",on:"on",under:"under",next:"next to"};var me=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"}],D=e=>({choices:3,trials:3,...e}),re=[D({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","chair"]}),D({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),D({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),D({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:fe}),D({id:"in-on-under",area:"words",template:"place",title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",targets:Object.keys(ge)}),D({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),D({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More blocks",why:"Uses “more” to keep a game going, one of the most useful early words.",how:"Pause the game and wait. Model “more” on the board while you say it.",away:"At snack time, give a little and wait for “more”.",targets:["building-block","ball","apple","balloon"],choices:3}),D({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",targets:Object.keys(se),routines:se}),D({id:"spy-clues",area:"think",template:"spy",title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",targets:Object.keys(ue),clues:ue}),D({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",targets:null,letters:J}),D({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",targets:null,words:Te}),D({id:"remember-plan",area:"focus",template:"sequence",variant:"memory",title:"Remembers a short plan",activity:"Remember",why:"Holds a short picture plan in mind and follows it (working memory and planning).",how:"Look at the plan together and say it. It hides when the child starts; “peek” is always allowed.",away:"Give a two-step job with a picture plan: “Shoes, then coat.”",targets:["2","3"],pool:["cup","ball","book","apple","shoe","hat","spoon","teddy-bear","sock","banana"]}),D({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",targets:["flower"],trials:1}),D({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big.",how:"Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",targets:["choose"],trials:1})],T=e=>re.find(t=>t.id===e),be=["know-things","sort-groups","ask-want","routines"];function z(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="build-words"?e.words.filter(o=>[...o].every(i=>a.taught.includes(i))):e.targets}var Le="spotmatch-next-v1",Ve="spotmatch-next-media-v1",qe=3e3;function za(){return{name:"",age:"",access:"touch",voice:!0,sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function pt(){return{version:1,child:za(),goals:be.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var We=()=>globalThis.AppStorage;function ht(e){var t;try{let a=(t=We())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function xe(e,t){var a;try{(a=We())==null||a.setItem(e,JSON.stringify(t))}catch{}}function ft(e){var a;let t=pt();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{}},goals:Array.isArray(e.goals)?e.goals.filter(r=>r&&typeof r.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-qe):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var Q=ft(ht(Le)),le=ht(Ve)||{},Fe=new Set,Qe=!1,A=()=>Q,q=()=>le;function C(e){e(Q),Q.trials.length>qe&&(Q.trials=Q.trials.slice(-qe)),Qe||(Qe=!0,queueMicrotask(()=>{Qe=!1,xe(Le,Q);for(let t of Fe)t(Q)}))}function we(e,t){t?le[e]=t:delete le[e],xe(Ve,le)}function ut(){Q=pt(),le={},xe(Le,Q),xe(Ve,le);for(let e of Fe)e(Q)}function gt(){var e,t;return((t=(e=We())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var mt=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:Q},null,2);function bt(e){let t=JSON.parse(e),a=ft(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");Q=a,xe(Le,Q);for(let r of Fe)r(Q)}var H=null,$=null;function xt(e){H=e,H.addEventListener("click",Ha),H.addEventListener("pointerdown",Ca),document.addEventListener("keydown",Ra,!0),H.addEventListener("change",ja),H.addEventListener("pointerover",Na),H.addEventListener("pointerout",Ba)}function Z(e){var t;(t=$==null?void 0:$.unmount)==null||t.call($),vt(),$=e,x(!0)}function x(e=!1){var r,o,i,n;if(!$||!H)return;let t=document.activeElement,a=!e&&t&&H.contains(t)?Ea(t):null;H.innerHTML=String($.render()),$.title&&(document.title=$.title+" · Spot & Match"),a?(r=H.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=H.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(n=$.mounted)==null||n.call($,H),Pa()}function Ea(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var ze=!1;function Ha(e){var r;if(ze){ze=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!H.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=$==null?void 0:$.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function ja(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!H.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=$==null?void 0:$.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var k=null;function Ca(e){var a;let t=e.target.closest("[data-drag]");!t||!($!=null&&$.drop)||t.disabled||e.button>0||(k={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",wt),t.addEventListener("pointerup",Ia,{once:!0}),t.addEventListener("pointercancel",kt,{once:!0}))}function wt(e){if(!k)return;let t=e.clientX-k.x,a=e.clientY-k.y;if(!k.ghost&&Math.hypot(t,a)<10)return;if(!k.ghost){let o=k.el.getBoundingClientRect();k.ghost=k.el.cloneNode(!0),k.ghost.classList.add("drag-ghost"),k.ghost.removeAttribute("data-act"),Object.assign(k.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(k.ghost),k.el.classList.add("drag-source"),k.offset={x:k.x-o.left,y:k.y-o.top}}k.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=yt(e.clientX,e.clientY);he("[data-drop].drop-over",H).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function yt(e,t){var r;k!=null&&k.ghost&&(k.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return k!=null&&k.ghost&&(k.ghost.style.visibility=""),a&&H.contains(a)?a:null}function Ia(e){var o;if(!k)return;let t=!!k.ghost,a=t?yt(e.clientX,e.clientY):null,r=k.el.dataset.drag;kt(),t&&(ze=!0,setTimeout(()=>ze=!1,0),a&&((o=$==null?void 0:$.drop)==null||o.call($,r,a.dataset.drop,a)))}function kt(){var e;k&&(k.el.removeEventListener("pointermove",wt),k.el.classList.remove("drag-source"),(e=k.ghost)==null||e.remove(),he(".drop-over",H).forEach(t=>t.classList.remove("drop-over")),k=null)}var Ee=null,Ae=-1,Oa=()=>he(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",H).filter(e=>e.offsetParent!==null);function Pa(){if(vt(),A().child.access!=="switch"||!H.querySelector(".scan-zone"))return;Ae=-1;let e=()=>{let t=Oa();he(".scan-on",H).forEach(a=>a.classList.remove("scan-on")),t.length&&(Ae=(Ae+1)%t.length,t[Ae].classList.add("scan-on"))};e(),Ee=setInterval(e,1800)}function vt(){clearInterval(Ee),Ee=null}function Ra(e){if(!Ee||![" ","Enter"].includes(e.key))return;let t=H.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var Ue=null;function Na(e){if(A().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Ue),t.classList.add("dwell-on"),Ue=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function Ba(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Ue)}var O=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",course:{title:"Where is it?",goals:["in-on-under","sort-groups"]},offer:"Let’s hide my toy, then tidy up!"},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",course:{title:"Talk with me",goals:["ask-want","ask-more"]},offer:"Let’s ask Teddy with my talker!"},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",course:{title:"Quiet and calm",goals:["calm-breathe","calm-choose"]},offer:"Let’s take slow, quiet breaths together."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",course:{title:"Look closely",goals:["spy-clues","know-things"]},offer:"Let’s look closely and play I spy!"},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",course:{title:"First, next, last",goals:["routines","remember-plan"]},offer:"What comes next? Let’s find out!"},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",course:{title:"Sort it out",goals:["sort-groups","know-food"]},offer:"Let’s tidy up together!"},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",course:{title:"Shopping trip",goals:["know-things","know-animals"]},offer:"Let’s go shopping for Teddy!"},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",course:{title:"Letters and words",goals:["letters","build-words"]},offer:"Let’s find letters and build words!"}],M="#2e3a3f";function Da(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}function $t(e){return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${M}" stroke-width="2.5"/>${Da(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="3.6" fill="${M}"/><circle cx="81" cy="58" r="3.6" fill="${M}"/></g><circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/><path class="kid-smile" d="M61 70Q70 78 79 70" fill="none" stroke="${M}" stroke-width="2.6" stroke-linecap="round"/>`}function St(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var Tt=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${M}" stroke-width="2.5" stroke-linejoin="round"/>`,Qa=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${M}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${M}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${M}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${M}"/>`;function Ye(e,t,a=""){return`${Qa(e)}${Tt(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${$t(e)}${St(e,t)}${a}`}function He(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${M}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${M}"/></g><circle cx="112" cy="186" r="6" fill="${M}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${M}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${M}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${M}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${M}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${M}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${M}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${M}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${M}"/><circle cx="122" cy="187" r="5" fill="${M}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${M}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${M}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${M}"/></g>`;default:return""}}function ee(e){let t;return e.extra==="wheelchair"?t=`${He(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${M}"/>${Tt(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${$t(e)}${St(e)}`:e.extra==="aac"?t=Ye(e,"hold",He(e)):e.extra==="walker"?t=`${Ye(e,"wave")}${He(e)}`:t=`${Ye(e,"wave")}${He(e)}`,`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${t}</svg>`}var ye=null,At=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),te=At;function Ce(){var e;try{ye==null||ye.pause()}catch{}ye=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function P(e,{force:t=!1}={}){let a=A().child;if(!e||!a.voice&&!t)return Promise.resolve();Ce();let r=q()[At(e)];if(r)return new Promise(i=>{let n=new Audio(r);ye=n,n.onended=n.onerror=()=>i(),n.play().catch(()=>i())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let n=new SpeechSynthesisUtterance(String(e)),l=zt();l&&(n.voice=l),n.lang=(l==null?void 0:l.lang)||"en-GB",n.rate=a.rate||.85,n.pitch=.95,n.volume=.9,n.onend=n.onerror=()=>i();try{o.speak(n)}catch{i()}setTimeout(i,9e3)})}var qa=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,Va=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,Wa=/natural|neural|enhanced|premium|online|wavenet|siri/i,Fa=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function Ge(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!Fa.test(t.name))}catch{return[]}}function Mt(e){let t=0;return qa.test(e.name)&&(t+=40),Va.test(e.name)&&(t-=60),Wa.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var ce=null;function zt(e=A().child.voiceName){let t=Ge();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return ce&&t.includes(ce)||(ce=[...t].sort((a,r)=>Mt(r)-Mt(a))[0]),ce}var Et=()=>{var e;return((e=zt(""))==null?void 0:e.name)||""},je,Lt;try{(Lt=(je=globalThis.speechSynthesis)==null?void 0:je.addEventListener)==null||Lt.call(je,"voiceschanged",()=>ce=null)}catch{}var Ht=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function jt(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=n=>a.push(n.data);let o=new Promise(n=>r.onstop=n);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(n=>n.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(n=>{let l=new FileReader;l.onload=()=>n(l.result),l.readAsDataURL(i)})}var oe=null;function ie(e,{dur:t=.14,gap:a=.08,type:r="sine",gain:o=.12}={}){if(A().child.sounds)try{oe||(oe=new(globalThis.AudioContext||globalThis.webkitAudioContext)),oe.state==="suspended"&&oe.resume(),e.forEach((i,n)=>{let l=oe.createOscillator(),c=oe.createGain(),h=oe.currentTime+n*a;l.type=r,l.frequency.value=i,c.gain.setValueAtTime(1e-4,h),c.gain.exponentialRampToValueAtTime(o,h+.02),c.gain.exponentialRampToValueAtTime(1e-4,h+t),l.connect(c).connect(oe.destination),l.start(h),l.stop(h+t+.03)})}catch{}}var Ct=[262,294,330,392,440,523,587,659,784,880],R={tap:()=>ie([660],{dur:.05,gain:.05,type:"triangle"}),right:()=>ie([523,659,784],{dur:.16,gap:.07}),again:()=>ie([392,349],{dur:.14,gap:.1,gain:.07,type:"triangle"}),token:()=>ie([784,1047],{dur:.12,gap:.06}),finish:()=>ie([523,659,784,1047,1319],{dur:.22,gap:.09}),pop:()=>ie([900+Math.random()*300],{dur:.06,gain:.08,type:"triangle"}),note:e=>ie([Ct[e%Ct.length]],{dur:.35,gain:.1,type:"triangle"})};var It=e=>new Promise(t=>setTimeout(t,e)),X=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function j(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let n=Math.floor(a()*(i+1));[o[i],o[n]]=[o[n],o[i]]}return o}}}var Ze=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var Ot=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},Ua=null,Ke=()=>Ua||(Ua=new Map(Ot().objects.map(e=>[e.id,e]))),_e=e=>Ke().has(e),m=e=>{var t;return(((t=Ke().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},ke=e=>"photo:"+e,ve=e=>!!q()[ke(e)];function v(e,{photo:t=!1,cls:a=""}={}){let r=t&&q()[ke(e)];if(r)return s`<img class="pic photo ${a}" src="${r}" alt="${m(e)}" draggable="false" />`;let o=Ke().get(e);return o?s`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${m(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:s`<span class="pic missing ${a}">${m(e)}</span>`}function Pt(e,t=40){let a=e.trim().toLowerCase();return a?Ot().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var Ya=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function Xe(e){let t=e.goals.filter(a=>a.on&&T(a.id));return t.length||(t=be.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>z(T(a.id),a,e.child).length>0),t.map(a=>({e:a,last:Ya(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function Rt(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Xe(e).map((a,r)=>({goalId:a.id,trials:T(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function Nt(e,t,a=Date.now()){let r=t.filter(i=>{let n=T(i),l=e.goals.find(c=>c.id===i);return n&&z(n,l,e.child).length>0}),o=r.length?r:be.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,n)=>({goalId:i,trials:T(i).trials,done:0,bag:[],seed:a+n*101}))}}function Bt(e,t=Date.now()){let a=T(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function K(e,t,a,r,o,i=[]){let n=z(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(g=>n.includes(g)),c=n.filter(g=>!l.includes(g)),h=j(o+r*7),d=g=>e.trials.filter(y=>y.g===a.id&&y.x===g).length,p=r%3===2&&l.length?l:c.length?c:n;return h.shuffle(p.filter(g=>!i.includes(g))).sort((g,y)=>d(g)-d(y))[0]??h.pick(n)}var N="#2e3a3f";function de({holding:e=""}={}){let t="#c98f5e",a="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${N}" opacity=".12"/><circle cx="40" cy="30" r="15" fill="${t}" stroke="${N}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${t}" stroke="${N}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${a}"/><circle cx="100" cy="30" r="7" fill="${a}"/><rect x="48" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${N}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${N}" stroke-width="2.5"/><path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${N}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${N}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${t}" stroke="${N}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${a}"/><circle cx="58" cy="54" r="4" fill="${N}"/><circle cx="82" cy="54" r="4" fill="${N}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${N}"/><path d="M62 74Q70 80 78 74" fill="none" stroke="${N}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${t}" stroke-width="13" stroke-linecap="round"/>${e}</svg>`}var Dt=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`;var Qt=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${N}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${N}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,qt='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',Je=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],Vt=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${N}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${N}" stroke-width="2"/></svg>`,et=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,U=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,E={find:U('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:U('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:U('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:U('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:U('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:U('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:U('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:U('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:U('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:U('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),done:U('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Wt={id:"find",icon:E.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=K(t,a,e,r,o,i.bag),l=j(o+r*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),h=l.shuffle(z(e,a,t.child).filter(d=>d!==n)).slice(0,c-1);return{target:n,items:l.shuffle([n,...h]),letter:e.variant==="letter",photoTurn:r%2===1}},say:e=>e.letter?`Find the letter ${e.target}. ${e.target}, like ${Me[e.target]}.`:`Can you find the ${m(e.target)}?`,model:e=>e.letter?`Here is the letter ${e.target}.`:`Here is the ${m(e.target)}.`,cue:e=>`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?s`<span class="letter-card">${i}</span>`:v(i,{photo:e.photoTurn}),o=e.letter?s`<b class="bubble-letter">${e.target}</b>`:t.level>=3?v(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return s`<div class="shop">
      <div class="shop-shelf">
        ${b(Vt)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,n)=>s`<div class="shop-row row-${n}">
              ${i.map(l=>s`<button
                    class="thing ${t.wrongId===l?"nope":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:m(l)}"
                  >
                    ${r(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.letter?"Letter":s`<span class="speech-word">${m(e.target)}</span>`} ${o}
        </div>
        <div class="teddy-wrap">${b(de())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${b(Dt)}
          <div class="basket-items">
            ${a.bag.map(i=>s`<span class="in-basket"
                  >${e.letter?s`<span class="letter-card small">${i}</span>`:v(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){return a!==e.target?(t.wrongId=a,"wrong"):(r.bag.push(a),"right")}},drop(e,t,a,r,o){return r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${m(e.target)} goes in the basket.`};var Ft={id:"sort",icon:E.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=z(e,a,t.child);i.pair||(i.pair=n[Math.floor(o/101)%n.length]||"food|toys");let[l,c]=i.pair.split("|"),h=j(o+r*17),d=r%2?c:l,p=i.bins?Object.values(i.bins).flat():[],f=h.pick(e.groups[d].members.filter(g=>!p.includes(g)));return i.bins||(i.bins={[l]:[],[c]:[]}),{groups:[l,c],item:f,answer:d,answerName:e.groups[d].name.toLowerCase(),target:i.pair}},say:e=>`Where does the ${m(e.item)} go?`,model:e=>`The ${m(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return s`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${m(e.item)}: tap a home for it"
        >
          ${v(e.item)}
        </button>
        <span class="thing-name">${m(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return s`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${v(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(n=>s`<span class="in-home">${v(n)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r){return a!==e.answer?(t.wrongId=a,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o){return this.act.bin(e,t,r,o)},praise:e=>`Yes! ${m(e.item)} goes there.`};var Ga=["First","Next","Then","Last"],tt=(e,t)=>e===0?"First":e===t-1?"Last":Ga[e]||"Then",Ut={id:"sequence",icon:E.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var d;let n=K(t,a,e,r,o,i.bag);i.bag.push(n);let l=j(o+r*23),c;if(e.variant==="memory"){let p=Number(n)||2;c=l.shuffle(e.pool).slice(0,p).map(f=>[f,m(f)])}else c=(e.routines[n]||Object.values(e.routines)[0]).steps;let h=c.map((p,f)=>f);for(let p=0;p<6&&h.every((f,g)=>f===g);p++)h=l.shuffle(h);return{target:n,memory:e.variant==="memory",name:e.variant==="memory"?"the plan":((d=e.routines[n])==null?void 0:d.name)||"",steps:c,order:h,placed:[],looking:e.variant==="memory"}},say:e=>e.memory?e.looking?`Look at the plan: ${e.steps.map(t=>t[1]).join(", then ")}. Tap “I’m ready” when you remember it.`:"What was first?":`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${tt(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>e.looking?'[data-act="ready"]':`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;if(e.looking)return s`<div class="seq">
        <p class="seq-title">Remember the plan</p>
        <ol class="seq-slots plan">
          ${e.steps.map(([o,i],n)=>s`<li class="slot filled">
                <span class="slot-word">${tt(n,a)}</span>${v(o)}<span class="card-words"
                  >${i}</span
                >
              </li>`)}
        </ol>
        <button class="big-btn go" data-act="ready">I’m ready</button>
      </div>`;let r=t.peek;return s`<div class="seq">
      ${e.name&&!e.memory?s`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,i],n)=>{let l=e.placed.includes(n),c=n===e.placed.length;return s`<li
            class="slot ${l?"filled":""} ${c?"next":""}"
            ${c?s`data-drop="slot"`:""}
          >
            <span class="slot-word">${tt(n,a)}</span>
            ${l?s`${v(o)}<span class="card-words">${i}</span>`:r?s`<span class="ghost-card">${v(o)}</span>`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.filter(o=>!e.placed.includes(o)).map(o=>s`<button
                class="seq-card ${t.wrongId===String(o)?"nope":""}"
                data-act="card"
                data-arg="${o}"
                data-drag="${o}"
                aria-label="${e.steps[o][1]}"
              >
                ${v(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span>
              </button>`)}
      </div>
      ${e.memory?s`<button class="soft-btn peek" data-act="peek" aria-pressed="${String(!!t.peek)}">
            👀 Peek at the plan
          </button>`:""}
    </div>`},act:{ready(e){return e.looking=!1,"say"},peek(e,t){return t.peek=!t.peek,t.peek&&(t.level=Math.max(t.level,1)),"step"},card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,"wrong"):(e.placed.push(r),t.peek=!1,e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map(t=>t[1]).join(", then ")}.`};var Yt={id:"build",icon:E.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=K(t,a,e,r,o,i.bag);i.bag.push(n);let l=j(o+r*29),c=[...n],h=t.child.calm?[]:l.shuffle(t.child.taught.filter(p=>!c.includes(p)&&J.includes(p))).slice(0,1),d=l.shuffle([...c.map((p,f)=>({l:p,i:f})),...h.map(p=>({l:p,i:-1}))]).map((p,f)=>({...p,k:f}));return{target:n,letters:c,tiles:d,placed:[],spoken:z(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return s`<div class="build">
      <div class="build-pic">${v(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,r)=>{let o=r<e.placed.length,i=r===e.placed.length;return s`<span
            class="lslot ${o?"filled":""} ${i?"next":""}"
            ${i?s`data-drop="slot"`:""}
            >${o?a:t.level>=3&&i?s`<i class="hint">${a}</i>`:""}</span
          >`})}
      </div>
      <div class="build-tiles">
        ${e.tiles.map(a=>e.placed.includes(a.k)?s`<span class="tile used" aria-hidden="true"></span>`:s`<button
                class="tile ${t.wrongId===String(a.k)?"nope":""}"
                data-act="tile"
                data-arg="${a.k}"
                data-drag="${a.k}"
                aria-label="Letter ${a.l}"
              >
                ${a.l}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var _={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Za='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Ka=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Gt={id:"place",icon:E.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=K(t,a,e,r,o),l=j(o+r*31),c=z(e,a,t.child).filter(h=>_[h]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(Ka)),{target:n,spots:c,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${m(e.toy)} ${_[e.target].words}.`,model:e=>`${_[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=s`<span class="toy-pic">${v(e.toy)}</span>`;return s`<div class="place">
      <div class="place-scene">
        ${b(Qt)}
        ${e.at?s`<span
              class="placed"
              style="left:${_[e.at].toy[0]-_[e.at].toy[2]/2}%;bottom:${100-_[e.at].toy[1]}%;width:${_[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${b(Za)}
        ${e.spots.map(r=>{let[o,i,n,l]=_[r].box;return s`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${n}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${_[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":s`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${m(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${m(e.toy)} is ${_[e.target].words}.`};var Zt={id:"spy",icon:E.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=K(t,a,e,r,o,i.bag);i.bag.push(n);let l=j(o+r*37),c=t.child.calm?3:5,h=l.shuffle([n,...l.shuffle(z(e,a,t.child).filter(p=>p!==n&&e.clues[p])).slice(0,c-1)]),d=l.shuffle(Je.map((p,f)=>f)).slice(0,h.length);return{target:n,clue:e.clues[n]||"is here",things:h.map((p,f)=>({id:p,spot:Je[d[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${m(e.target)}. The ${m(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return s`<div class="spy">
      <div class="spy-clue">
        <span class="spy-glass" aria-hidden="true">🔍</span> I spy something that <b>${e.clue}</b>.
        ${t.level>=3?s`<span class="clue-pic">${v(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${b(qt)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return s`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            aria-label="${m(a)}"
          >
            ${v(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${m(a)}.`,"wrong"):(e.found=!0,"right")}},praise:e=>`Yes! The ${m(e.target)} ${e.clue}.`};var Kt=e=>e?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',_t={id:"ask",icon:E.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=e.variant==="more",l=z(e,a,t.child),c=j(o+r*41);if(n)return i.thing||(i.thing=l[Math.floor(o/7)%l.length]),{more:n,target:i.thing,things:[i.thing],strip:[]};let h=t.child.calm?Math.min(2,e.choices):e.choices;return{more:n,target:null,things:c.shuffle(l).slice(0,h),strip:[]}},say:e=>e.more?`Teddy stopped. Ask for more ${m(e.target)}s!`:"What do you want? Tell Teddy with the board.",model:e=>e.more?"More. I want more.":`I want … ${m(e.things[0])}.`,cue(e){return e.strip.some(a=>a.core)?!e.more&&!e.strip.some(a=>!a.core)?'[data-act="thing"]':'[data-act="speak"]':'[data-act="core"]'},view(e,t,a){let r=e.more?"more":"I want",o=e.more?a.bag:[];return s`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${t.giving?"giving":""}">${b(de())}</div>
        ${e.more?s`<div class="tower" role="group" aria-label="${o.length} in the tower">
              ${o.map((i,n)=>s`<span class="tower-block" style="--i:${n}">${v(i)}</span>`)}
            </div>`:s`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${a.bag.map(i=>s`<span class="my-thing">${v(i)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${e.strip.length?e.strip.map(i=>s`<span class="strip-card ${i.core?"core":""}"
                    >${i.core?b(Kt(e.more)):v(i.id)}<b
                      >${i.core?r:m(i.id)}</b
                    ></span
                  >`):s`<span class="strip-empty">Tap the cards to make a sentence</span>`}
          <button
            class="speak"
            data-act="speak"
            aria-label="Speak the sentence"
            ${e.strip.length?"":"disabled"}
          >
            🔊
          </button>
          ${e.strip.length?s`<button class="clear" data-act="clear" aria-label="Clear the sentence">✕</button>`:""}
        </div>
        <div class="board">
          <button class="aac core" data-act="core" data-drag="core">
            ${b(Kt(e.more))}<b>${r}</b>
          </button>
          ${e.more?"":e.things.map(i=>s`<button class="aac" data-act="thing" data-arg="${i}" data-drag="${i}">
                    ${v(i)}<b>${m(i)}</b>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{core(e,t){return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){return e.strip=[],"step"},speak(e,t){var i;let a=e.strip.some(n=>n.core),r=(i=e.strip.find(n=>!n.core))==null?void 0:i.id,o=[a?e.more?"more":"I want":"",r?m(r):""].filter(Boolean).join(" ");return t.sayNow=o,(e.more?a:a&&r)?(e.more||(e.target=r),t.giving=!0,"right"):(t.level=Math.max(t.level,1),"step")}},drop(e,t,a,r){if(r==="strip")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a)},after(e,t,a){a.bag.push(e.target)},praise:e=>e.more?`More ${m(e.target)}! Here you are.`:`You want the ${m(e.target)}. Here you are!`};var _a=["blanket","headphones","teddy-bear","water-bottle","book","swing","pillow","tent"],at=3,Xa=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,Ja=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Xt={id:"calm",icon:E.calm,make({goal:e}){return e.variant==="choose"?{choose:!0,target:"choose",picked:null,given:!1,things:_a}:{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.picked?`Give the ${m(e.picked)} card to Teddy.`:"When feelings are big, what helps you?":e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.picked?"Give the card to Teddy.":"Choose one.":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return s`<div class="calm-choose">
        ${e.picked?s`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${m(e.picked)} card to Teddy"
                >
                  ${v(e.picked)}<b>${m(e.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${b(`<div class="teddy-wrap ${e.given?"giving":""}">${de()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`:s`<div class="calm-grid">
              ${e.things.map(r=>s`<button class="calm-card" data-act="calm" data-arg="${r}">
                    ${v(r)}<b>${m(r)}</b>
                  </button>`)}
            </div>`}
      </div>`;let a=e.phase==="out";return s`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${at} breaths">
        ${Array.from({length:at},(r,o)=>s`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${b(Xa(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${b(Ja(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=at?"right":"step"},calm(e,t,a){return e.picked=a,"step"},unpick(e){return e.picked=null,"step"},give(e){if(e.picked)return e.given=!0,e.target=e.picked,"right"}},drop(e,t,a,r){return r==="teddy"?this.act.give(e):void 0},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`The ${m(e.picked)} helps you feel calm. Teddy will tell your grown-up.`:"Three slow breaths. Well done."};var Y={find:Wt,sort:Ft,sequence:Ut,build:Yt,place:Gt,spy:Zt,ask:_t,calm:Xt};var er=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function tr(e){let t=e.course.goals.map(T);return s`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${b(ee(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p><b>${e.name}’s course:</b> ${e.course.title}</p>
      <ul class="offer-steps" aria-label="In ${e.name}’s course">
        ${t.map(a=>s`<li>
              <span class="offer-icon" aria-hidden="true">${b(Y[a.template].icon)}</span
              >${a.activity}
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">▶ Play with ${e.name}</button>
  </div>`}var ar='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function rt(){let e=new Set,t=null,a=O[Math.floor(Math.random()*O.length)].id,r=null,o=null;function i(d){let p=d.closest(".ring").getBoundingClientRect(),f=d.getBoundingClientRect();return{x:f.left-p.left+f.width/2,y:f.top-p.top+f.height*.6}}function n(d,p){d.style.left=p.x+"px",d.style.top=p.y+"px"}function l(d,p){return d.querySelector(`.ring-kid[data-arg="${p}"]`)}function c(d,p){let f=d.closest(".ring"),g=f.querySelector(".ball"),y=l(f,a),L=d.dataset.arg;if(!g||!y)return p();r==null||r.finish();let V=i(y),B=i(d),ae=Math.max(40,Math.hypot(B.x-V.x,B.y-V.y)*.45);if(a=L,X()||y===d)return n(g,B),y===d&&!X()&&g.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),p();let ne={x:(V.x+B.x)/2,y:Math.min(V.y,B.y)-ae};r=g.animate([{left:V.x+"px",top:V.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:ne.x+"px",top:ne.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:B.x+"px",top:B.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(g,B),r.onfinish=()=>{r=null,R.pop(),p()}}function h(d,p){if(X())return;let f=0,g=()=>{if(!d.isConnected||f++>=O.length)return;let y=l(d,O[(p+f)%O.length].id);c(y,()=>setTimeout(g,60))};g()}return{title:"Welcome",render(){let{child:d}=A(),p=d.name?`Hi, ${d.name}!`:"Hello, friend!";return s`<section class="entrance">
        ${b(er)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="grown-btn ${d.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> ${d.setUp?"Grown-ups":"Grown-ups: set up"}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${p}</h1>
          <p class="motto">We are all different — and we all play together.</p>
          <div class="ring" role="group" aria-label="Friends in the circle">
            <svg class="ring-path" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#fff"
                stroke-width="1.2"
                stroke-dasharray="1.5 3"
                opacity=".8"
              />
            </svg>
            ${O.map((f,g)=>s`<button
                  class="ring-kid"
                  style="--i:${g}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="Say hello to ${f.name}"
                >
                  ${b(ee(f))}<span class="kid-name">${f.name}</span>
                </button>`)}
            <button class="play-btn" data-act="play" aria-label="Play">
              <span class="play-glow" aria-hidden="true"></span>
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M38 28L74 50L38 72Z"
                  fill="#fff"
                  stroke="#fff"
                  stroke-width="6"
                  stroke-linejoin="round"
                />
              </svg>
              <b>Play</b>
            </button>
            <span class="ball" aria-hidden="true">${b(ar)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their course. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(d,p){let f=O.find(y=>y.id===d),g=O.indexOf(f);if(e.add(d),p.closest(".circle-wrap").querySelector(".entrance-offer").innerHTML=String(tr(f)),c(p,()=>{R.note(g+1),p.classList.remove("hello-anim"),p.offsetWidth,p.classList.add("hello-anim","met")}),e.size===O.length){e.clear();let y=p.closest(".ring"),L=y.querySelector(".kid-bubble");L.textContent="Everyone is here! We are all different, and we all play together!",L.hidden=!1,clearTimeout(t),t=setTimeout(()=>L.hidden=!0,5200),setTimeout(()=>{y.isConnected&&(y.classList.add("party"),R.finish(),h(y,g))},800),setTimeout(()=>y.classList.remove("party"),5200),P("Everyone is here! We are all different, and we all play together!")}else P(`${f.hello} ${f.offer}`)},play(){R.right(),location.hash="#/play"},withKid(d){R.right(),location.hash="#/with/"+d},grown(){location.hash=A().child.setUp?"#/grown/today":"#/setup"}},mounted(d){let p=d.querySelector(".ring"),f=p==null?void 0:p.querySelector(".ball");if(!f)return;let g=()=>n(f,i(l(p,a)));g(),o=new ResizeObserver(g),o.observe(p)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var $e=["On their own","Glow","Point","Show"];function Jt(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function ea(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),n=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=n.left-i.left+n.width/2+"px",l.style.top=n.top-i.top+n.height*.6+"px",e.append(l)}}var ta=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function aa(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${ta[t%ta.length]}"><span></span></button>`}var I={bubbles:{id:"bubbles",name:"Bubbles",icon:E.bubbles,intro:"Pop the bubbles!",view(){let e=j(Date.now());return s`<div
        class="reward bubbles ${X()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${b(Array.from({length:12},(t,a)=>aa(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,R.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=j(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=aa(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:E.music,intro:"Tap your friends to make music!",view(){return s`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${O.map((e,t)=>s`<button
                class="ring-kid"
                style="--i:${t}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} sings a note"
              >
                ${b(ee(e))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`)}
          <div class="ring-centre"><span class="music-icon">${b(E.music)}</span></div>
        </div>
      </div>`},note(e){let t=Number(e.dataset.arg);R.note(t+2),e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}}};var ot=e=>location.hash=e;function ra(e,t){let a=q();return t&&a[te(t)]?P(t):P(e)}function Se({tryGoal:e=null,kid:t=null}={}){let a=A(),r=!e&&t&&O.find(u=>u.id===t)||null,o=e?Bt(e):r?Nt(a,r.course.goals):Rt(a),i=(a.child.rewards||[]).filter(u=>I[u]),n=e||!i.length||i.length===1?"task":"choose";!e&&i.length===1&&(o.reward=i[0]);let l=null,c=null,h=!1,d=!1,p=!0,f=null,g=()=>o.activities[o.index],y=()=>T(g().goalId),L=()=>Y[y().template],V=()=>A().goals.find(u=>u.id===g().goalId)||{id:g().goalId,targets:null,learned:[]};function B(){let u=g(),w=y();l=L().make({goal:w,state:A(),entry:V(),round:u.done,seed:u.seed,activity:u});let S=Jt(A(),w.id,l.target);c={level:S,used:S,wrong:0,wrongId:null,wrongSay:"",done:!1},h=!1}function ae(){!l||d||ra(L().say(l,c),L().id==="find"&&!l.letter?l.target:null)}function ne(){n="task",B(),x(!0),ae()}function ma(u){if(e)return;let w=y();C(S=>{S.trials.push({t:Date.now(),g:w.id,x:String(l.target??""),ok:u,p:c.used,w:c.wrong})})}async function lt(u){var S,W,G;if(!u||!c||c.done)return;let w=L();if(u==="say"){x(),ae();return}if(u==="step"){R.tap(),c.wrongId=null,x();let F=c.sayNow||((S=w.stepSay)==null?void 0:S.call(w,l,c));c.sayNow=null,F&&P(F);return}if(u==="wrong"){c.wrong++,R.again(),c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),x();let F=c.wrongSay||"Not that one.";c.wrongSay="",await P(c.level>=3?`${F} ${w.model(l,c)}`:`${F} ${w.say(l,c)}`);return}if(u==="right"){c.done=!0,c.wrongId=null,h=!0,(W=w.after)==null||W.call(w,l,c,g()),ma(!0),g().done++,R.right(),x(),(G=f==null?void 0:f.querySelector(".stage"))==null||G.classList.add("cheer");let F=c.sayNow;if(c.sayNow=null,F&&await P(F),await ra(w.praise(l),q()[te("well done")]?"well done":null),await It(X()?300:700),!p)return;ba()}}function ba(){let u=g();if(u.done<u.trials){B(),x(),ae();return}if(R.token(),o.index++,o.index<o.activities.length){n="between",x(!0),P(`Next: ${y().activity}.`),setTimeout(()=>p&&n==="between"&&!d&&ne(),X()?1200:2200);return}xa()}function xa(){if(e||!o.reward)return ct();n="reward",x(!0),R.finish(),P(`All done! Now it’s time for ${I[o.reward].name.toLowerCase()}. ${I[o.reward].intro}`)}function ct(){n="end",e||C(w=>{w.sessions.push({t:Date.now(),n:o.activities.filter(S=>S.done>=S.trials).length,of:o.activities.length,r:o.reward,...r?{k:r.id}:{}})}),x(!0),R.finish();let u=A().child.name;P(e?"Finished.":`You did it${u?", "+u:""}! Well done!${r?` Thank you for playing with ${r.name}.`:""}`)}function wa(){let u=o.activities.slice(0,o.index+1);!e&&u.some(w=>w.done)&&C(w=>{w.sessions.push({t:Date.now(),n:o.activities.filter(S=>S.done>=S.trials).length,of:o.activities.length,r:null,stopped:!0})}),ot(e?"#/grown/library":"#/")}function De(){let u=o.activities.map((w,S)=>{let W=T(w.goalId),G=S<o.index?"done":S===o.index&&n!=="reward"&&n!=="end"?"now":"later";return s`<li
        class="sched ${G}"
        aria-label="${W.activity}${G==="done"?", done":G==="now"?", now":""}"
      >
        <span class="sched-icon">${b(G==="done"?E.done:Y[W.template].icon)}</span
        ><span class="sched-name">${W.activity}</span>
      </li>`});return o.reward&&u.push(s`<li
          class="sched reward-step ${n==="reward"?"now":"later"}"
          aria-label="Then: ${I[o.reward].name}"
        >
          <span class="sched-icon">${b(I[o.reward].icon)}</span
          ><span class="sched-name">${I[o.reward].name}</span>
        </li>`),s`<ol class="schedule" aria-label="Today’s plan">
      ${u}
    </ol>`}function ya(){let u=g();return u?s`<div class="tokens" role="img" aria-label="${u.done} of ${u.trials} stars">
      ${Array.from({length:u.trials},(w,S)=>s`<span class="token ${S<u.done?"got":""} ${S===u.done-1&&(c!=null&&c.done)?"new":""}"
            >${b(et(S<u.done))}</span
          >`)}
    </div>`:""}function ka(){return s`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play, then…</h1>
      <p class="lead">Choose your treat for the end.</p>
      <div class="reward-choices">
        ${i.map(u=>s`<button class="reward-choice" data-act="reward" data-arg="${u}">
              ${b(I[u].icon)}<b>${I[u].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function va(){let u=y();return s`<section class="play between scan-zone">
      ${De()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${b(Y[u.template].icon)}</span>
        <h1 tabindex="-1">${u.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function $a(){let u=y(),w=L();return s`<section class="play task scan-zone" data-template="${w.id}">
      <header class="play-top">
        ${r?s`<span class="buddy ${c.done?"cheer":""}" aria-label="Playing with ${r.name}"
              >${b(ee(r))}<b>${r.name}</b></span
            >`:""}
        ${e?s`<p class="trying">Trying: <b>${u.activity}</b> (not saved to progress)</p>`:De()}${ya()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${u.activity}</h1>
      <div class="stage ${c.done?"cheer":""}" data-help="${c.level}">
        ${w.view(l,c,g(),u)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${c.level>=3||c.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again"><span aria-hidden="true">🔊</span> Say again</button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${c.level?s`<span class="help-level" aria-live="polite">Help: ${$e[c.level]}</span>`:""}
      </footer>
      ${d?Sa():""}
    </section>`}function Sa(){return s`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function Ta(){return s`<section class="play reward-screen scan-zone">
      ${De()}
      <h1 tabindex="-1">${I[o.reward].intro}</h1>
      ${I[o.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function Ma(){let u=A().child.name,w=o.activities.reduce((S,W)=>S+W.done,0);return s`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${O.map((S,W)=>s`<span class="end-kid" style="--i:${W}">${b(ee(S))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${u?", "+u:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${w} stars">
        ${Array.from({length:Math.min(w,12)},()=>b(et(!0)))}
      </p>
      <div class="end-actions">
        ${e?s`<button class="big-btn go" data-act="library">Back to the library</button>`:s`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return n==="task"?y().activity:"Play"},render(){return n==="choose"?ka():n==="between"?va():n==="reward"?Ta():n==="end"?Ma():(l||B(),$a())},mounted(u){f=u,n==="task"&&c&&!c.done&&ea(u.querySelector(".stage"),L().cue(l,c),c.level)},unmount(){p=!1,Ce()},on:new Proxy({reward(u){o.reward=u,R.tap(),P(`${I[u].name} at the end. Let’s play!`),ne()},startNext(){ne()},help(){!c||c.done||(c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),x(),c.level>=3&&P(L().model(l,c)))},again(){ae()},pause(){d=!0,Ce(),x()},resume(){d=!1,x(),ae()},stop(){wa()},pop(u,w){I.bubbles.pop(w,f)},note(u,w){I.music.note(w)},allDone(){ct()},home(){ot("#/")},library(){ot("#/grown/library")},"again-session"(){Z(Se({kid:t}))}},{get(u,w){return w in u?u[w]:(S,W)=>{var F;if(n!=="task"||h||d||!l)return;let G=(F=L().act)==null?void 0:F[w];G&&lt(G.call(L().act,l,c,S,g(),y()))}}}),drop(u,w){n!=="task"||h||d||!l||!L().drop||lt(L().drop(l,c,u,w,g(),y()))}}}var oa=e=>e.ok&&e.p===0&&e.w===0;function Ie(e,t){let a=T(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:z(a,t,e.child)).map(i=>{var f;let n=r.filter(g=>g.x===i),l=n.slice(-5),c=l.filter(oa).length,h=n.slice(-3),d=(f=t.learned)==null?void 0:f.includes(i),p=!d&&h.length===3&&h.every(oa);return{target:i,tries:n.length,lastFive:l.length,ownOfLastFive:c,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:d?"learned":p?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function ia(e,t=14,a=null){let r=[],o=new Date;for(let n=t-1;n>=0;n--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-n);r.push({day:Ze(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let l=new Date(n.t),c=Ze(l.getTime()-l.getTimezoneOffset()*6e4),h=i.get(c);h&&h.levels[Math.max(0,Math.min(3,n.p|0))]++}return r}function na(e){let t=[];for(let a of e.goals.filter(r=>r.on&&T(r.id))){let r=T(a.id),i=Ie(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let n=e.trials.filter(l=>l.g===a.id).slice(-9);n.length>=9&&n.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var sa=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],ca=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],da=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],pa=["On their own","With a glow","With pointing","Shown the answer"],Re=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",it=(e,t)=>e.goals.find(a=>a.id===t),rr=e=>me.find(t=>t.id===e.area);function or(e){switch(e.template){case"sort":return Object.keys(fe).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(ge);case"spy":return Object.keys(ue);case"build":return Te;case"calm":return[];case"sequence":return e.variant==="memory"?["2","3","4"]:Object.keys(se);case"find":return e.variant==="letter"?J:null;default:return null}}function Be(e,t){var a;return e.template==="sort"?t.split("|").map(r=>{var o;return((o=fe[r])==null?void 0:o.name)||r}).join(" / "):e.template==="place"?ge[t]||t:e.template==="sequence"?e.variant==="memory"?`${t} pictures`:((a=se[t])==null?void 0:a.name)||t:e.variant==="letter"?`${t} (${Me[t]})`:e.template==="build"?t:m(t)}var Pe=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function Ne(e="today"){sa.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=A();return s`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?s` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${sa.map(([o,i])=>s`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?s`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${ir()} ${t.message?s`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${sr[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...ha(t),field(r,o){let i=o.dataset.key;C(n=>{n.child[i]=o.type==="range"||i==="activities"?Number(r):r}),x()},check(r,o){C(i=>{i.child[o.dataset.key]=!!r}),x()},progressGoal(r){t.progressGoal=r||null,x()},query(r){t.query=r,x()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{bt(i),t.message="Practice file restored."}catch(n){t.message=n.message||"That file could not be read."}x()})},photo(r,o){let i=r==null?void 0:r[0];i&&nr(i).then(n=>{we(ke(o.dataset.target),n),t.message="Photo saved on this device.",x()})}}}}function ir(){var t;let e=gt();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":s`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function ha(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(n=>n.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){C(o=>{let i=a(o,r);i.on=!i.on}),x()},openTarget(r){e.open=e.open===r?null:r,x()},addTarget(r){let[o,i]=r.split("::");C(n=>{var d;let l=a(n,o),c=T(o),h=(d=l.targets)!=null&&d.length?l.targets:[...z(c,null,n.child)];h.includes(i)||h.push(i),l.targets=h}),e.query="",x()},removeTarget(r){let[o,i]=r.split("::");C(n=>{var d;let l=a(n,o),c=T(o),h=((d=l.targets)!=null&&d.length?l.targets:[...z(c,null,n.child)]).filter(p=>p!==i);l.targets=h.length?h:null}),e.open=null,x()},resetTargets(r){C(o=>{a(o,r).targets=null}),x()},learned(r){let[o,i]=r.split("::");C(n=>{let l=a(n,o);l.learned=t(l.learned||[],i)}),x()},real(r){C(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),x()},removePhoto(r){we(ke(r),null),x()},async rec(r){e.recording=r,x();try{let o=await jt(3);we(te(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,x()},listen(r){P(r,{force:!0})},unrecord(r){we(te(r),null),x()},access(r){C(o=>{o.child.access=r}),x()},helpStyle(r){C(o=>{o.child.help=r}),x()},reward(r){C(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),x()},letter(r){C(o=>{o.child.taught=J.filter(i=>t(o.child.taught,r).includes(i))}),x()},exportFile(){let r=new Blob([mt()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",x()},askReset(){e.confirmReset=!e.confirmReset,x()},reset(){ut(),e.confirmReset=!1,e.message="Everything was cleared from this device.",x()},print(){window.print()},tryVoice(){P("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function nr(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),n=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-n)/2,(o.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var sr={today(e){let t=Xe(e),a=e.sessions.slice(-1)[0],r=na(e),o=e.trials.filter(n=>n.g==="calm-choose").slice(-1)[0],i=e.trials.filter(n=>new Date(n.t).toDateString()===new Date().toDateString()).length;return s` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(n=>{var l;return(l=I[n])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(n=>{let l=T(n.id);return s`<li>
              <span class="plan-icon">${b(Y[l.template].icon)}</span
              ><span><b>${l.activity}</b><small>${l.title}</small></span>
            </li>`})}
        </ol>
        <a class="big-btn go" href="#/play">▶ Start the session</a>
        <p class="small">
          Sit with your child. Say each instruction once, then wait. The Help button gives more help step by
          step.
        </p>
      </div>
      <div class="grid2">
        <div class="card">
          <h2>So far</h2>
          <p>
            ${i?`${i} turns today.`:"No turns yet today."}
            ${a?`Last session: ${Re(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?s`<p class="calm-note">
                ${v(o.x)} Last calm choice: <b>${m(o.x)}</b> (${Re(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(n=>s`<li><b>${T(n.id).activity}:</b> ${T(n.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?s`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(n=>s`<li class="tip-${n.kind}">${n.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=q(),o=["well done","try again","lets play"];return s` <div class="card">
        <h2>About your child</h2>
        <div class="fields">
          <label class="field"
            >Name (shown on the circle)<input
              id="f-name"
              data-change="field"
              data-key="name"
              value="${a.name}"
              maxlength="30"
              autocomplete="off"
          /></label>
          <label class="field"
            >Age<input
              id="f-age"
              data-change="field"
              data-key="age"
              value="${a.age}"
              maxlength="10"
              inputmode="numeric"
              autocomplete="off"
          /></label>
        </div>
      </div>
      <div class="card">
        <h2>How your child uses the screen</h2>
        <div class="options">
          ${ca.map(([i,n,l])=>s`<button
                class="option ${a.access===i?"on":""}"
                data-act="access"
                data-arg="${i}"
                aria-pressed="${String(a.access===i)}"
              >
                <b>${n}</b><small>${l}</small>
              </button>`)}
        </div>
      </div>
      <div class="card">
        <h2>Help and session</h2>
        <div class="options two">
          <button
            class="option ${a.help==="least"?"on":""}"
            data-act="helpStyle"
            data-arg="least"
            aria-pressed="${String(a.help==="least")}"
          >
            <b>Try first, then help</b
            ><small
              >No help at first. Each try that does not fit, or a press of Help, adds a little more.</small
            >
          </button>
          <button
            class="option ${a.help==="errorless"?"on":""}"
            data-act="helpStyle"
            data-arg="errorless"
            aria-pressed="${String(a.help==="errorless")}"
          >
            <b>Show first, then fade</b
            ><small
              >Help is shown straight away, and fades as your child succeeds. Good for new skills and for
              children who find mistakes upsetting.</small
            >
          </button>
        </div>
        <div class="fields">
          <label class="field"
            >Activities before the treat
            <select id="f-acts" data-change="field" data-key="activities">
              ${[1,2,3,4,5].map(i=>s`<option value="${i}" ${a.activities===i?"selected":""}>${i}</option>`)}
            </select></label
          >
          <label class="check"
            ><input
              type="checkbox"
              id="f-calm"
              data-change="check"
              data-key="calm"
              ${a.calm?"checked":""}
            />
            Calm mode: fewer choices and a plainer screen</label
          >
        </div>
        <p class="label">Treats to choose from at the end</p>
        <div class="chips">
          ${Object.values(I).map(i=>s`<button
                class="chip ${a.rewards.includes(i.id)?"on":""}"
                data-act="reward"
                data-arg="${i.id}"
                aria-pressed="${String(!!a.rewards.includes(i.id))}"
              >
                ${i.name}
              </button>`)}
        </div>
      </div>
      <div class="card">
        <h2>Voice and sound</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-voice"
            data-change="check"
            data-key="voice"
            ${a.voice?"checked":""}
          />
          Speak instructions and words</label
        >
        <label class="check"
          ><input
            type="checkbox"
            id="f-sounds"
            data-change="check"
            data-key="sounds"
            ${a.sounds?"checked":""}
          />
          Soft sounds</label
        >
        <label class="field"
          >Speaking speed
          <input
            id="f-rate"
            type="range"
            min="0.6"
            max="1.1"
            step="0.05"
            value="${a.rate}"
            data-change="field"
            data-key="rate"
        /></label>
        ${lr(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Ht()?"":s`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>fa(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${J.map(i=>s`<button
                class="chip letter ${a.taught.includes(i)?"on":""}"
                data-act="letter"
                data-arg="${i}"
                aria-pressed="${String(!!a.taught.includes(i))}"
              >
                ${i}
              </button>`)}
        </div>
      </div>
      <div class="card">
        <h2>Grown-ups lock</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-lock"
            data-change="check"
            data-key="lock"
            ${a.lock?"checked":""}
          />
          Ask a grown-up question (a small sum) before opening this area</label
        >
      </div>
      <div class="card">
        <h2>Your data</h2>
        <p class="small">Everything stays in this browser on this device. Nothing is sent anywhere.</p>
        <div class="row">
          <button class="soft-btn" data-act="exportFile">⬇ Save a copy</button>
          <label class="soft-btn file-btn"
            >⬆ Restore a copy<input
              type="file"
              accept="application/json,.json"
              data-change="importFile"
              class="visually-hidden"
          /></label>
          <button class="soft-btn danger" data-act="askReset">Clear everything…</button>
        </div>
        ${t.confirmReset?s`<p class="notice warn">
              This removes the profile, goals, practice, photos and recordings from this device.
              <button class="soft-btn danger" data-act="reset">Yes, clear everything</button>
            </p>`:""}
      </div>`},goals(e,t){return s` <p class="intro">
        Choose what to practise. Each session picks the goals practised least recently. Tap a target to see
        its numbers, add a photo or record the word.
      </p>
      ${me.map(a=>{let r=re.filter(o=>o.area===a.id);return s`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>cr(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=ia(e,14,a),o=e.goals.filter(i=>T(i.id)&&e.trials.some(n=>n.g===i.id));return s` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${re.map(i=>s`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${hr(r)}
        <p class="legend">
          ${pa.map((i,n)=>s`<span><i style="background:${da[n]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>fr(e,i)):s`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return s` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${me.map(t=>s`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${re.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=it(e,a.id))==null?void 0:o.on;return s`<article class="lib-card">
                  <span class="lib-icon">${b(Y[a.template].icon)}</span>
                  <h3>${a.activity}</h3>
                  <p>${a.title}</p>
                  <div class="row">
                    <a class="soft-btn" href="#/try/${a.id}">▶ Try</a>
                    <button
                      class="soft-btn ${r?"on":""}"
                      data-act="goalOn"
                      data-arg="${a.id}"
                      aria-pressed="${String(!!r)}"
                    >
                      ${r?"✓ In the plan":"+ Add to plan"}
                    </button>
                  </div>
                </article>`})}
            </div>
          </section>`)}
      <div class="card classic-card">
        <h2>The classic library</h2>
        <p>
          All the earlier games, courses, reading adventures and the research notes are still here, unchanged.
        </p>
        <a class="soft-btn" href="classic.html">Open the classic library →</a>
      </div>`},help(){return s`<div class="card prose">
      <h2>How a session works</h2>
      <p>
        Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each
        turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need,
        and use <b>Break</b> whenever it helps.
      </p>
      <h2>The help button</h2>
      <p>
        Help comes in the same steps everywhere:
        ${$e.map((e,t)=>s`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
        <b>Try first, then help</b>, a try that does not fit adds a step. With <b>Show first, then fade</b>,
        help starts high and fades as your child succeeds. The most help used is saved with every turn, so
        progress shows what your child did on their own and what they did with help.
      </p>
      <h2>Ways to play</h2>
      <p>
        Everything works with a tap. Things that can be dragged can also be tapped: tap the thing, then tap
        where it goes (or just tap where it goes). Keyboards work with Tab and Enter. For a single switch,
        choose <b>One switch</b> in Child settings; choices light up in turn and the switch (Space or Enter)
        chooses. <b>Look or rest to choose</b> suits eye-gaze and head pointers.
      </p>
      <h2>Your photos and your voice</h2>
      <p>
        Children often understand their own cup better than a drawing of a cup. In Goals, tap a target to add
        a photo; the shop then shows your photo every other turn. Record a word in your own voice and it is
        used instead of the computer voice.
      </p>
      <h2>What this app is, and what it is not</h2>
      <p>
        It is a practice tool for a grown-up and child to use together, built around everyday words, routines,
        asking, letters and calm. It does not diagnose, and the numbers do not prove that a skill is learned
        or that the practice helps. Talk to your child’s speech and language therapist, teacher or other
        professionals about goals; they can set the targets here.
      </p>
      <h2>Privacy</h2>
      <p>
        No account and no tracking. The profile, practice, photos and recordings are kept in this browser
        only. Use <b>Save a copy</b> in Child settings to keep a backup or move to another device.
      </p>
      <p>
        <a href="classic.html">The classic library</a> has the earlier games and the research notes behind
        them.
      </p>
    </div>`}};function lr(e){let t=Ge();if(!t.length)return"";let a=Et();return s`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(r=>s`<option value="${r.name}" ${e.voiceName===r.name?"selected":""}>
              ${r.name} (${r.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var Oe,la;try{(la=(Oe=globalThis.speechSynthesis)==null?void 0:Oe.addEventListener)==null||la.call(Oe,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&x()})}catch{}function fa(e,t,a){let r=!!t[te(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return s`<li class="rec-row">
    <span>“${o}”</span> ${a.recording===e?s`<span class="recording" role="status">● Recording… speak now</span>`:s`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${r?"Record again":"Record"}
        </button>`}
    ${r?s`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${o}"
          >
            ✕
          </button>`:""}
  </li>`}function cr(e,t,a){var d,p;let r=it(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((d=r.targets)!=null&&d.length),i=z(a,r,e.child),n=new Map(Ie(e,r).map(f=>[f.target,f])),l=or(a),c=q(),h=(p=t.open)!=null&&p.startsWith(a.id+"::")?t.open.split("::")[1]:null;return s`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${b(Y[a.template].icon)}</span>
      <div>
        <h3>${a.title}</h3>
        <p class="small">${a.activity} · ${a.why}</p>
      </div>
      <button
        class="switch ${r.on?"on":""}"
        role="switch"
        aria-checked="${String(!!r.on)}"
        data-act="goalOn"
        data-arg="${a.id}"
        aria-label="Practise “${a.title}”"
      >
        <span></span>
      </button>
    </header>
    <details class="goal-more">
      <summary>How to teach it</summary>
      <p>${a.how}</p>
      <p><b>At home:</b> ${a.away}</p>
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!o?s`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:s`<div class="targets">
            <p class="label">
              Targets
              ${o?s`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:s`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${i.map(f=>{var L;let g=n.get(f),y=(L=r.learned)==null?void 0:L.includes(f);return s`<button
                  class="chip target ${y?"learned":""} ${(g==null?void 0:g.status)==="ready"?"ready":""} ${h===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(h===f)}"
                >
                  ${y?"★ ":""}${Be(a,f)}${ve(f)&&Pe(a)?" 📷":""}${c[te(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${h?dr(e,t,a,r,h,n.get(h)):""}
            ${pr(t,a,i,l)}
          </div>`}
  </article>`}function dr(e,t,a,r,o,i){var h;let n=(h=r.learned)==null?void 0:h.includes(o),l=`${a.id}::${o}`,c=q();return s`<div class="target-panel">
    ${Pe(a)&&_e(o)?s`<div class="tp-pics">${v(o)}${ve(o)?v(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${Be(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${Re(i.lastTime)}.`:"Not practised yet."}
      </p>
      ${(i==null?void 0:i.status)==="ready"?s`<p class="small ready-note">
            Went well 3 times in a row on the screen. Does your child know it in real life too?
          </p>`:""}
      <div class="row">
        <button
          class="soft-btn ${n?"on":""}"
          data-act="learned"
          data-arg="${l}"
          aria-pressed="${String(!!n)}"
        >
          ${n?"★ Learned (tap to undo)":"☆ Mark as learned"}
        </button>
        ${Pe(a)&&_e(o)?s`<label class="soft-btn file-btn"
                >📷 ${ve(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${ve(o)?s`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${Pe(a)?fa(o,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function pr(e,t,a,r){if(r){let i=r.filter(n=>!a.includes(n));return i.length?s`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(n=>s`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${Be(t,n)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?Pt(e.query,18).filter(i=>!a.includes(i)):[];return s`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
    <summary data-act="openTarget" data-arg="search:${t.id}">+ Add from 1,100 pictures</summary>
    <label class="field"
      >Search<input
        id="q-${t.id}"
        type="search"
        data-change="query"
        value="${e.open===`search:${t.id}`?e.query:""}"
        placeholder="e.g. cup, dog, slide"
        autocomplete="off"
    /></label>
    <div class="pick-grid">
      ${o.map(i=>s`<button class="pick" data-act="addTarget" data-arg="${t.id}::${i}">
            ${v(i)}<span>${m(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?s`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function hr(e){let o=Math.max(4,...e.map(h=>h.levels.reduce((d,p)=>d+p,0))),i=(640-28*2)/e.length,n=e.map((h,d)=>{let p=172,f=28+d*i+i*.18,g=h.levels.map((L,V)=>{if(!L)return"";let B=L/o*(200-28*2);return p-=B,`<rect x="${f.toFixed(1)}" y="${p.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${B.toFixed(1)}" fill="${da[V]}"><title>${h.date.toLocaleDateString()}: ${L} ${pa[V].toLowerCase()}</title></rect>`}).join(""),y=d%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${h.date.getDate()}</text>`:"";return g+y}).join(""),l=e.reduce((h,d)=>h+d.levels.reduce((p,f)=>p+f,0),0),c=e.reduce((h,d)=>h+d.levels[0],0);return s`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${b(n)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function fr(e,t){let a=T(t.id),r=Ie(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return s`<div class="card progress-goal" style="--area:${rr(a).colour}">
    <h2>${a.title} <small>${a.activity}</small></h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Target</th>
            <th scope="col">Turns</th>
            <th scope="col">On their own (last 5)</th>
            <th scope="col">Help last time</th>
            <th scope="col">Status</th>
            <th scope="col">Seen in real life</th>
          </tr>
        </thead>
        <tbody>
          ${r.map(i=>s`<tr>
                <th scope="row">${Be(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":$e[i.lastHelp]}</td>
                <td class="status-${i.status}">
                  ${a.template==="ask"||a.template==="calm"?"Chosen":o[i.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${i.target}"
                      ${i.real?"checked":""}
                    />
                    ${i.real?Re(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?s`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function ua(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=A(),o=r.child,i=[()=>s`<p>This helps the app talk to your child. It stays on this device.</p>
            <div class="fields">
              <label class="field"
                >Your child’s name (optional)<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${o.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >Age (optional)<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${o.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,()=>s`<div class="options">
              ${ca.map(([n,l,c])=>s`<button
                    class="option ${o.access===n?"on":""}"
                    data-act="access"
                    data-arg="${n}"
                    aria-pressed="${String(o.access===n)}"
                  >
                    <b>${l}</b><small>${c}</small>
                  </button>`)}
            </div>
            <label class="check"
              ><input
                type="checkbox"
                id="s-voice"
                data-change="check"
                data-key="voice"
                ${o.voice?"checked":""}
              />
              Speak the instructions out loud</label
            >
            <label class="check"
              ><input
                type="checkbox"
                id="s-calm"
                data-change="check"
                data-key="calm"
                ${o.calm?"checked":""}
              />
              Calm mode: fewer choices, plainer screen</label
            >`,()=>s`<p>
              Pick two to four to start. You can change these any time in Goals, and a therapist or teacher
              can help you choose.
            </p>
            ${me.map(n=>s`<fieldset class="area-pick" style="--area:${n.colour}">
                  <legend>${n.name}</legend>
                  ${re.filter(l=>l.area===n.id).map(l=>{var h;let c=!!((h=it(r,l.id))!=null&&h.on);return s`<button
                      class="pick-goal ${c?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!c)}"
                    >
                      <span class="pg-icon">${b(Y[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>s`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(I).map(n=>s`<button
                    class="reward-choice ${o.rewards.includes(n.id)?"on":""}"
                    data-act="reward"
                    data-arg="${n.id}"
                    aria-pressed="${String(!!o.rewards.includes(n.id))}"
                  >
                    ${b(n.icon)}<b>${n.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >Activities before the treat
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(n=>s`<option value="${n}" ${o.activities===n?"selected":""}>${n}</option>`)}
              </select></label
            >`][e];return s`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">Set up for your child</h1>
        </header>
        <ol class="steps" aria-label="Steps">
          ${t.map((n,l)=>s`<li
                class="${l===e?"on":l<e?"done":""}"
                ${l===e?s`aria-current="step"`:""}
              >
                ${n}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${t[e]}</h2>
          ${i()}
          <div class="row wizard-nav">
            ${e?s`<button class="soft-btn" data-act="back">← Back</button>`:""}
            ${e<t.length-1?s`<button class="big-btn go" data-act="next">Next →</button>`:s`<button class="big-btn go" data-act="finish">Finish</button>`}
          </div>
        </div>
      </section>`},on:{...ha({}),field:Ne().on.field,check:Ne().on.check,next(){e++,x(!0)},back(){e--,x(!0)},finish(){C(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function ga(e){let t=j(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(s`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(d=>s`<button class="gate-answer" data-n="${d}">${d}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var d;n.remove(),document.removeEventListener("keydown",h,!0),(d=l==null?void 0:l.focus)==null||d.call(l)},h=d=>d.key==="Escape"&&c();n.addEventListener("click",d=>{let p=d.target.closest("button");if(!p&&d.target===n)return c();if(p){if(p.classList.contains("gate-cancel"))return c();Number(p.dataset.n)===o?(c(),e()):(p.classList.add("nope"),p.disabled=!0)}}),document.addEventListener("keydown",h,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}function ur(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var nt=!1;function st(){if(ur())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=A().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!nt){Z(rt()),history.replaceState(null,"","#/"),ga(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),nt=!0,st()});return}if(e==="play")return Z(Se());if(e==="with"&&O.some(o=>o.id===t))return Z(Se({kid:t}));if(e==="try"&&T(t))return Z(Se({tryGoal:t}));if(e==="grown")return nt=!0,Z(Ne(t||"today"));if(e==="setup")return Z(ua());Z(rt())}document.documentElement.dataset.access=A().child.access;xt(document.getElementById("root"));addEventListener("hashchange",st);st();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
