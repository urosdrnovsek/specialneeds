(()=>{var ga={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ma=e=>String(e??"").replace(/[&<>"']/g,t=>ga[t]),ne=class{constructor(t){this.text=t}toString(){return this.text}},w=e=>new ne(String(e));function ot(e){return e==null||e===!1?"":e instanceof ne?e.text:Array.isArray(e)?e.map(ot).join(""):ma(e)}function n(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=ot(t[r])+e[r+1];return new ne(a)}var le=(e,t=document)=>[...t.querySelectorAll(e)];var ye=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],_="satpinmdgockeurhbfljvwxyz".split(""),ke={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},re={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},ce={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},de={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},pe={in:"in",on:"on",under:"under",next:"next to"};var he=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"}],P=e=>({choices:3,trials:3,...e}),J=[P({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","chair"]}),P({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),P({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),P({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:ce}),P({id:"in-on-under",area:"words",template:"place",title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",targets:Object.keys(pe)}),P({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),P({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More blocks",why:"Uses “more” to keep a game going, one of the most useful early words.",how:"Pause the game and wait. Model “more” on the board while you say it.",away:"At snack time, give a little and wait for “more”.",targets:["building-block","ball","apple","balloon"],choices:3}),P({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",targets:Object.keys(re),routines:re}),P({id:"spy-clues",area:"think",template:"spy",title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",targets:Object.keys(de),clues:de}),P({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",targets:null,letters:_}),P({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",targets:null,words:ye}),P({id:"remember-plan",area:"focus",template:"sequence",variant:"memory",title:"Remembers a short plan",activity:"Remember",why:"Holds a short picture plan in mind and follows it (working memory and planning).",how:"Look at the plan together and say it. It hides when the child starts; “peek” is always allowed.",away:"Give a two-step job with a picture plan: “Shoes, then coat.”",targets:["2","3"],pool:["cup","ball","book","apple","shoe","hat","spoon","teddy-bear","sock","banana"]}),P({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",targets:["flower"],trials:1}),P({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big.",how:"Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",targets:["choose"],trials:1})],M=e=>J.find(t=>t.id===e),ve=["know-things","sort-groups","ask-want","routines"];function E(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="build-words"?e.words.filter(o=>[...o].every(i=>a.taught.includes(i))):e.targets}var $e="spotmatch-next-v1",Be="spotmatch-next-media-v1",Re=3e3;function ba(){return{name:"",age:"",access:"touch",voice:!0,sounds:!0,rate:.9,calm:!1,help:"least",rewards:["bubbles","music"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function it(){return{version:1,child:ba(),goals:ve.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var De=()=>globalThis.AppStorage;function st(e){var t;try{let a=(t=De())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function fe(e,t){var a;try{(a=De())==null||a.setItem(e,JSON.stringify(t))}catch{}}function nt(e){let t=it();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child},goals:Array.isArray(e.goals)?e.goals.filter(a=>a&&typeof a.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-Re):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var R=nt(st($e)),oe=st(Be)||{},Qe=new Set,Pe=!1,T=()=>R,B=()=>oe;function H(e){e(R),R.trials.length>Re&&(R.trials=R.trials.slice(-Re)),Pe||(Pe=!0,queueMicrotask(()=>{Pe=!1,fe($e,R);for(let t of Qe)t(R)}))}function ue(e,t){t?oe[e]=t:delete oe[e],fe(Be,oe)}function lt(){R=it(),oe={},fe($e,R),fe(Be,oe);for(let e of Qe)e(R)}function ct(){var e,t;return((t=(e=De())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var dt=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:R},null,2);function pt(e){let t=JSON.parse(e),a=nt(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");R=a,fe($e,R);for(let r of Qe)r(R)}var A=null,v=null;function ht(e){A=e,A.addEventListener("click",xa),A.addEventListener("pointerdown",ka),document.addEventListener("keydown",Ta,!0),A.addEventListener("change",ya),A.addEventListener("pointerover",Ma),A.addEventListener("pointerout",La)}function Y(e){var t;(t=v==null?void 0:v.unmount)==null||t.call(v),mt(),v=e,m(!0)}function m(e=!1){var r,o,i,s;if(!v||!A)return;let t=document.activeElement,a=!e&&t&&A.contains(t)?wa(t):null;A.innerHTML=String(v.render()),v.title&&(document.title=v.title+" · Spot & Match"),a?(r=A.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=A.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(s=v.mounted)==null||s.call(v,A),Sa()}function wa(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var Te=!1;function xa(e){var r;if(Te){Te=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!A.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=v==null?void 0:v.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function ya(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!A.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=v==null?void 0:v.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var x=null;function ka(e){var a;let t=e.target.closest("[data-drag]");!t||!(v!=null&&v.drop)||t.disabled||e.button>0||(x={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",ft),t.addEventListener("pointerup",va,{once:!0}),t.addEventListener("pointercancel",gt,{once:!0}))}function ft(e){if(!x)return;let t=e.clientX-x.x,a=e.clientY-x.y;if(!x.ghost&&Math.hypot(t,a)<10)return;if(!x.ghost){let o=x.el.getBoundingClientRect();x.ghost=x.el.cloneNode(!0),x.ghost.classList.add("drag-ghost"),x.ghost.removeAttribute("data-act"),Object.assign(x.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(x.ghost),x.el.classList.add("drag-source"),x.offset={x:x.x-o.left,y:x.y-o.top}}x.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=ut(e.clientX,e.clientY);le("[data-drop].drop-over",A).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function ut(e,t){var r;x!=null&&x.ghost&&(x.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return x!=null&&x.ghost&&(x.ghost.style.visibility=""),a&&A.contains(a)?a:null}function va(e){var o;if(!x)return;let t=!!x.ghost,a=t?ut(e.clientX,e.clientY):null,r=x.el.dataset.drag;gt(),t&&(Te=!0,setTimeout(()=>Te=!1,0),a&&((o=v==null?void 0:v.drop)==null||o.call(v,r,a.dataset.drop,a)))}function gt(){var e;x&&(x.el.removeEventListener("pointermove",ft),x.el.classList.remove("drag-source"),(e=x.ghost)==null||e.remove(),le(".drop-over",A).forEach(t=>t.classList.remove("drop-over")),x=null)}var Me=null,Se=-1,$a=()=>le(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",A).filter(e=>e.offsetParent!==null);function Sa(){if(mt(),T().child.access!=="switch"||!A.querySelector(".scan-zone"))return;Se=-1;let e=()=>{let t=$a();le(".scan-on",A).forEach(a=>a.classList.remove("scan-on")),t.length&&(Se=(Se+1)%t.length,t[Se].classList.add("scan-on"))};e(),Me=setInterval(e,1800)}function mt(){clearInterval(Me),Me=null}function Ta(e){if(!Me||![" ","Enter"].includes(e.key))return;let t=A.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var Ne=null;function Ma(e){if(T().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Ne),t.classList.add("dwell-on"),Ne=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function La(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Ne)}var ge=null,bt=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),X=bt;function Le(){var e;try{ge==null||ge.pause()}catch{}ge=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function C(e,{force:t=!1}={}){let a=T().child;if(!e||!a.voice&&!t)return Promise.resolve();Le();let r=B()[bt(e)];if(r)return new Promise(i=>{let s=new Audio(r);ge=s,s.onended=s.onerror=()=>i(),s.play().catch(()=>i())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let s=new SpeechSynthesisUtterance(String(e));s.lang="en-GB",s.rate=a.rate||.9,s.pitch=1.05,s.onend=s.onerror=()=>i();try{o.speak(s)}catch{i()}setTimeout(i,6e3)})}var wt=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function xt(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=s=>a.push(s.data);let o=new Promise(s=>r.onstop=s);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(s=>s.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(s=>{let l=new FileReader;l.onload=()=>s(l.result),l.readAsDataURL(i)})}var ee=null;function te(e,{dur:t=.14,gap:a=.08,type:r="sine",gain:o=.12}={}){if(T().child.sounds)try{ee||(ee=new(globalThis.AudioContext||globalThis.webkitAudioContext)),ee.state==="suspended"&&ee.resume(),e.forEach((i,s)=>{let l=ee.createOscillator(),d=ee.createGain(),c=ee.currentTime+s*a;l.type=r,l.frequency.value=i,d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(o,c+.02),d.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(d).connect(ee.destination),l.start(c),l.stop(c+t+.03)})}catch{}}var yt=[262,294,330,392,440,523,587,659,784,880],I={tap:()=>te([660],{dur:.05,gain:.05,type:"triangle"}),right:()=>te([523,659,784],{dur:.16,gap:.07}),again:()=>te([392,349],{dur:.14,gap:.1,gain:.07,type:"triangle"}),token:()=>te([784,1047],{dur:.12,gap:.06}),finish:()=>te([523,659,784,1047,1319],{dur:.22,gap:.09}),pop:()=>te([900+Math.random()*300],{dur:.06,gain:.08,type:"triangle"}),note:e=>te([yt[e%yt.length]],{dur:.35,gain:.1,type:"triangle"})};var G=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!"},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!"},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!"},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!"}],S="#2e3a3f";function Ea(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}function kt(e){return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${S}" stroke-width="2.5"/>${Ea(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="3.6" fill="${S}"/><circle cx="81" cy="58" r="3.6" fill="${S}"/></g><circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/><path class="kid-smile" d="M61 70Q70 78 79 70" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`}function vt(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var $t=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,Aa=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${S}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${S}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${S}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${S}"/>`;function qe(e,t,a=""){return`${Aa(e)}${$t(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${kt(e)}${vt(e,t)}${a}`}function Ee(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${S}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${S}"/></g><circle cx="112" cy="186" r="6" fill="${S}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${S}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${S}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${S}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${S}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${S}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${S}"/><circle cx="122" cy="187" r="5" fill="${S}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${S}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${S}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${S}"/></g>`;default:return""}}function ie(e){let t;return e.extra==="wheelchair"?t=`${Ee(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${S}"/>${$t(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${kt(e)}${vt(e)}`:e.extra==="aac"?t=qe(e,"hold",Ee(e)):e.extra==="walker"?t=`${qe(e,"wave")}${Ee(e)}`:t=`${qe(e,"wave")}${Ee(e)}`,`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${t}</svg>`}var za=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function Fe(){let e=new Set,t=null;return{title:"Welcome",render(){let{child:a}=T(),r=a.name?`Hi, ${a.name}!`:"Hello, friend!";return n`<section class="entrance">
        ${w(za)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="grown-btn ${a.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> ${a.setUp?"Grown-ups":"Grown-ups: set up"}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${r}</h1>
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
            ${G.map((o,i)=>n`<button
                  class="ring-kid"
                  style="--i:${i}"
                  data-act="kid"
                  data-arg="${o.id}"
                  aria-label="Say hello to ${o.name}"
                >
                  ${w(ie(o))}<span class="kid-name">${o.name}</span>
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
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <p class="entrance-hint">Tap a friend to say hello — then press Play!</p>
        </div>
      </section>`},on:{kid(a,r){let o=G.find(l=>l.id===a),i=G.indexOf(o);I.note(i+1),r.classList.remove("hello-anim"),r.offsetWidth,r.classList.add("hello-anim","met"),e.add(a);let s=r.parentElement.querySelector(".kid-bubble");if(s.textContent=o.hello,s.hidden=!1,s.style.setProperty("--i",i),clearTimeout(t),t=setTimeout(()=>s.hidden=!0,3200),e.size===G.length){let l=r.closest(".ring");l.classList.add("party"),s.textContent="Everyone is here! Let’s play!",I.finish(),C("Everyone is here! Let’s play!"),setTimeout(()=>l.classList.remove("party"),4200),e.clear()}else C(o.hello)},play(){I.right(),location.hash="#/play"},grown(){location.hash=T().child.setUp?"#/grown/today":"#/setup"}},unmount(){clearTimeout(t)}}}var St=e=>new Promise(t=>setTimeout(t,e)),me=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function z(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let s=Math.floor(a()*(i+1));[o[i],o[s]]=[o[s],o[i]]}return o}}}var Ve=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var Ha=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function Ue(e){let t=e.goals.filter(a=>a.on&&M(a.id));return t.length||(t=ve.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>E(M(a.id),a,e.child).length>0),t.map(a=>({e:a,last:Ha(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function Tt(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Ue(e).map((a,r)=>({goalId:a.id,trials:M(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function Mt(e,t=Date.now()){let a=M(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function U(e,t,a,r,o,i=[]){let s=E(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(y=>s.includes(y)),d=s.filter(y=>!l.includes(y)),c=z(o+r*7),f=y=>e.trials.filter(D=>D.g===a.id&&D.x===y).length,h=r%3===2&&l.length?l:d.length?d:s;return c.shuffle(h.filter(y=>!i.includes(y))).sort((y,D)=>f(y)-f(D))[0]??c.pick(s)}var be=["On their own","Glow","Point","Show"];function Lt(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function Et(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),s=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=s.left-i.left+s.width/2+"px",l.style.top=s.top-i.top+s.height*.6+"px",e.append(l)}}var At=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},ja=null,We=()=>ja||(ja=new Map(At().objects.map(e=>[e.id,e]))),Ye=e=>We().has(e),g=e=>{var t;return(((t=We().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},we=e=>"photo:"+e,xe=e=>!!B()[we(e)];function k(e,{photo:t=!1,cls:a=""}={}){let r=t&&B()[we(e)];if(r)return n`<img class="pic photo ${a}" src="${r}" alt="${g(e)}" draggable="false" />`;let o=We().get(e);return o?n`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${g(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:n`<span class="pic missing ${a}">${g(e)}</span>`}function zt(e,t=40){let a=e.trim().toLowerCase();return a?At().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var O="#2e3a3f";function se({holding:e=""}={}){let t="#c98f5e",a="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${O}" opacity=".12"/><circle cx="40" cy="30" r="15" fill="${t}" stroke="${O}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${t}" stroke="${O}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${a}"/><circle cx="100" cy="30" r="7" fill="${a}"/><rect x="48" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${O}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${O}" stroke-width="2.5"/><path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${O}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${O}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${t}" stroke="${O}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${a}"/><circle cx="58" cy="54" r="4" fill="${O}"/><circle cx="82" cy="54" r="4" fill="${O}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${O}"/><path d="M62 74Q70 80 78 74" fill="none" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${t}" stroke-width="13" stroke-linecap="round"/>${e}</svg>`}var Ht=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`;var jt=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${O}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,Ct='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',Ge=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],Ot=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${O}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${O}" stroke-width="2"/></svg>`,Ze=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,q=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,L={find:q('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:q('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:q('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:q('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:q('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:q('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:q('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:q('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:q('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:q('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),done:q('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var It={id:"find",icon:L.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=U(t,a,e,r,o,i.bag),l=z(o+r*13),d=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),c=l.shuffle(E(e,a,t.child).filter(f=>f!==s)).slice(0,d-1);return{target:s,items:l.shuffle([s,...c]),letter:e.variant==="letter",photoTurn:r%2===1}},say:e=>e.letter?`Find the letter ${e.target}. ${e.target}, like ${ke[e.target]}.`:`Can you find the ${g(e.target)}?`,model:e=>e.letter?`Here is the letter ${e.target}.`:`Here is the ${g(e.target)}.`,cue:e=>`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?n`<span class="letter-card">${i}</span>`:k(i,{photo:e.photoTurn}),o=e.letter?n`<b class="bubble-letter">${e.target}</b>`:t.level>=3?k(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return n`<div class="shop">
      <div class="shop-shelf">
        ${w(Ot)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,s)=>n`<div class="shop-row row-${s}">
              ${i.map(l=>n`<button
                    class="thing ${t.wrongId===l?"nope":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:g(l)}"
                  >
                    ${r(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.letter?"Letter":n`<span class="speech-word">${g(e.target)}</span>`} ${o}
        </div>
        <div class="teddy-wrap">${w(se())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${w(Ht)}
          <div class="basket-items">
            ${a.bag.map(i=>n`<span class="in-basket"
                  >${e.letter?n`<span class="letter-card small">${i}</span>`:k(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){return a!==e.target?(t.wrongId=a,"wrong"):(r.bag.push(a),"right")}},drop(e,t,a,r,o){return r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${g(e.target)} goes in the basket.`};var Pt={id:"sort",icon:L.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=E(e,a,t.child);i.pair||(i.pair=s[Math.floor(o/101)%s.length]||"food|toys");let[l,d]=i.pair.split("|"),c=z(o+r*17),f=r%2?d:l,h=i.bins?Object.values(i.bins).flat():[],u=c.pick(e.groups[f].members.filter(y=>!h.includes(y)));return i.bins||(i.bins={[l]:[],[d]:[]}),{groups:[l,d],item:u,answer:f,answerName:e.groups[f].name.toLowerCase(),target:i.pair}},say:e=>`Where does the ${g(e.item)} go?`,model:e=>`The ${g(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return n`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${g(e.item)}: tap a home for it"
        >
          ${k(e.item)}
        </button>
        <span class="thing-name">${g(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return n`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${k(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(s=>n`<span class="in-home">${k(s)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r){return a!==e.answer?(t.wrongId=a,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o){return this.act.bin(e,t,r,o)},praise:e=>`Yes! ${g(e.item)} goes there.`};var Ca=["First","Next","Then","Last"],Ke=(e,t)=>e===0?"First":e===t-1?"Last":Ca[e]||"Then",Rt={id:"sequence",icon:L.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var f;let s=U(t,a,e,r,o,i.bag);i.bag.push(s);let l=z(o+r*23),d;if(e.variant==="memory"){let h=Number(s)||2;d=l.shuffle(e.pool).slice(0,h).map(u=>[u,g(u)])}else d=(e.routines[s]||Object.values(e.routines)[0]).steps;let c=d.map((h,u)=>u);for(let h=0;h<6&&c.every((u,y)=>u===y);h++)c=l.shuffle(c);return{target:s,memory:e.variant==="memory",name:e.variant==="memory"?"the plan":((f=e.routines[s])==null?void 0:f.name)||"",steps:d,order:c,placed:[],looking:e.variant==="memory"}},say:e=>e.memory?e.looking?`Look at the plan: ${e.steps.map(t=>t[1]).join(", then ")}. Tap “I’m ready” when you remember it.`:"What was first?":`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Ke(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>e.looking?'[data-act="ready"]':`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;if(e.looking)return n`<div class="seq">
        <p class="seq-title">Remember the plan</p>
        <ol class="seq-slots plan">
          ${e.steps.map(([o,i],s)=>n`<li class="slot filled">
                <span class="slot-word">${Ke(s,a)}</span>${k(o)}<span class="card-words"
                  >${i}</span
                >
              </li>`)}
        </ol>
        <button class="big-btn go" data-act="ready">I’m ready</button>
      </div>`;let r=t.peek;return n`<div class="seq">
      ${e.name&&!e.memory?n`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,i],s)=>{let l=e.placed.includes(s),d=s===e.placed.length;return n`<li
            class="slot ${l?"filled":""} ${d?"next":""}"
            ${d?n`data-drop="slot"`:""}
          >
            <span class="slot-word">${Ke(s,a)}</span>
            ${l?n`${k(o)}<span class="card-words">${i}</span>`:r?n`<span class="ghost-card">${k(o)}</span>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.filter(o=>!e.placed.includes(o)).map(o=>n`<button
                class="seq-card ${t.wrongId===String(o)?"nope":""}"
                data-act="card"
                data-arg="${o}"
                data-drag="${o}"
                aria-label="${e.steps[o][1]}"
              >
                ${k(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span>
              </button>`)}
      </div>
      ${e.memory?n`<button class="soft-btn peek" data-act="peek" aria-pressed="${String(!!t.peek)}">
            👀 Peek at the plan
          </button>`:""}
    </div>`},act:{ready(e){return e.looking=!1,"say"},peek(e,t){return t.peek=!t.peek,t.peek&&(t.level=Math.max(t.level,1)),"step"},card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,"wrong"):(e.placed.push(r),t.peek=!1,e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map(t=>t[1]).join(", then ")}.`};var Bt={id:"build",icon:L.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=U(t,a,e,r,o,i.bag);i.bag.push(s);let l=z(o+r*29),d=[...s],c=t.child.calm?[]:l.shuffle(t.child.taught.filter(h=>!d.includes(h)&&_.includes(h))).slice(0,1),f=l.shuffle([...d.map((h,u)=>({l:h,i:u})),...c.map(h=>({l:h,i:-1}))]).map((h,u)=>({...h,k:u}));return{target:s,letters:d,tiles:f,placed:[],spoken:E(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return n`<div class="build">
      <div class="build-pic">${k(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,r)=>{let o=r<e.placed.length,i=r===e.placed.length;return n`<span
            class="lslot ${o?"filled":""} ${i?"next":""}"
            ${i?n`data-drop="slot"`:""}
            >${o?a:t.level>=3&&i?n`<i class="hint">${a}</i>`:""}</span
          >`})}
      </div>
      <div class="build-tiles">
        ${e.tiles.map(a=>e.placed.includes(a.k)?n`<span class="tile used" aria-hidden="true"></span>`:n`<button
                class="tile ${t.wrongId===String(a.k)?"nope":""}"
                data-act="tile"
                data-arg="${a.k}"
                data-drag="${a.k}"
                aria-label="Letter ${a.l}"
              >
                ${a.l}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var W={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Oa='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Ia=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Dt={id:"place",icon:L.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=U(t,a,e,r,o),l=z(o+r*31),d=E(e,a,t.child).filter(c=>W[c]);return d.length<2&&(d=[...new Set([...d,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(Ia)),{target:s,spots:d,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${g(e.toy)} ${W[e.target].words}.`,model:e=>`${W[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=n`<span class="toy-pic">${k(e.toy)}</span>`;return n`<div class="place">
      <div class="place-scene">
        ${w(jt)}
        ${e.at?n`<span
              class="placed"
              style="left:${W[e.at].toy[0]-W[e.at].toy[2]/2}%;bottom:${100-W[e.at].toy[1]}%;width:${W[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${w(Oa)}
        ${e.spots.map(r=>{let[o,i,s,l]=W[r].box;return n`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${s}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${W[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":n`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${g(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${g(e.toy)} is ${W[e.target].words}.`};var Qt={id:"spy",icon:L.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=U(t,a,e,r,o,i.bag);i.bag.push(s);let l=z(o+r*37),d=t.child.calm?3:5,c=l.shuffle([s,...l.shuffle(E(e,a,t.child).filter(h=>h!==s&&e.clues[h])).slice(0,d-1)]),f=l.shuffle(Ge.map((h,u)=>u)).slice(0,c.length);return{target:s,clue:e.clues[s]||"is here",things:c.map((h,u)=>({id:h,spot:Ge[f[u]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${g(e.target)}. The ${g(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return n`<div class="spy">
      <div class="spy-clue">
        <span class="spy-glass" aria-hidden="true">🔍</span> I spy something that <b>${e.clue}</b>.
        ${t.level>=3?n`<span class="clue-pic">${k(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${w(Ct)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return n`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            aria-label="${g(a)}"
          >
            ${k(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${g(a)}.`,"wrong"):(e.found=!0,"right")}},praise:e=>`Yes! The ${g(e.target)} ${e.clue}.`};var Nt=e=>e?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',qt={id:"ask",icon:L.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=e.variant==="more",l=E(e,a,t.child),d=z(o+r*41);if(s)return i.thing||(i.thing=l[Math.floor(o/7)%l.length]),{more:s,target:i.thing,things:[i.thing],strip:[]};let c=t.child.calm?Math.min(2,e.choices):e.choices;return{more:s,target:null,things:d.shuffle(l).slice(0,c),strip:[]}},say:e=>e.more?`Teddy stopped. Ask for more ${g(e.target)}s!`:"What do you want? Tell Teddy with the board.",model:e=>e.more?"More. I want more.":`I want … ${g(e.things[0])}.`,cue(e){return e.strip.some(a=>a.core)?!e.more&&!e.strip.some(a=>!a.core)?'[data-act="thing"]':'[data-act="speak"]':'[data-act="core"]'},view(e,t,a){let r=e.more?"more":"I want",o=e.more?a.bag:[];return n`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${t.giving?"giving":""}">${w(se())}</div>
        ${e.more?n`<div class="tower" role="group" aria-label="${o.length} in the tower">
              ${o.map((i,s)=>n`<span class="tower-block" style="--i:${s}">${k(i)}</span>`)}
            </div>`:n`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${a.bag.map(i=>n`<span class="my-thing">${k(i)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${e.strip.length?e.strip.map(i=>n`<span class="strip-card ${i.core?"core":""}"
                    >${i.core?w(Nt(e.more)):k(i.id)}<b
                      >${i.core?r:g(i.id)}</b
                    ></span
                  >`):n`<span class="strip-empty">Tap the cards to make a sentence</span>`}
          <button
            class="speak"
            data-act="speak"
            aria-label="Speak the sentence"
            ${e.strip.length?"":"disabled"}
          >
            🔊
          </button>
          ${e.strip.length?n`<button class="clear" data-act="clear" aria-label="Clear the sentence">✕</button>`:""}
        </div>
        <div class="board">
          <button class="aac core" data-act="core" data-drag="core">
            ${w(Nt(e.more))}<b>${r}</b>
          </button>
          ${e.more?"":e.things.map(i=>n`<button class="aac" data-act="thing" data-arg="${i}" data-drag="${i}">
                    ${k(i)}<b>${g(i)}</b>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{core(e,t){return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){return e.strip=[],"step"},speak(e,t){var i;let a=e.strip.some(s=>s.core),r=(i=e.strip.find(s=>!s.core))==null?void 0:i.id,o=[a?e.more?"more":"I want":"",r?g(r):""].filter(Boolean).join(" ");return t.sayNow=o,(e.more?a:a&&r)?(e.more||(e.target=r),t.giving=!0,"right"):(t.level=Math.max(t.level,1),"step")}},drop(e,t,a,r){if(r==="strip")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a)},after(e,t,a){a.bag.push(e.target)},praise:e=>e.more?`More ${g(e.target)}! Here you are.`:`You want the ${g(e.target)}. Here you are!`};var Pa=["blanket","headphones","teddy-bear","water-bottle","book","swing","pillow","tent"],_e=3,Ra=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,Ba=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Ft={id:"calm",icon:L.calm,make({goal:e}){return e.variant==="choose"?{choose:!0,target:"choose",picked:null,given:!1,things:Pa}:{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.picked?`Give the ${g(e.picked)} card to Teddy.`:"When feelings are big, what helps you?":e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.picked?"Give the card to Teddy.":"Choose one.":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return n`<div class="calm-choose">
        ${e.picked?n`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${g(e.picked)} card to Teddy"
                >
                  ${k(e.picked)}<b>${g(e.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${w(`<div class="teddy-wrap ${e.given?"giving":""}">${se()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`:n`<div class="calm-grid">
              ${e.things.map(r=>n`<button class="calm-card" data-act="calm" data-arg="${r}">
                    ${k(r)}<b>${g(r)}</b>
                  </button>`)}
            </div>`}
      </div>`;let a=e.phase==="out";return n`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${_e} breaths">
        ${Array.from({length:_e},(r,o)=>n`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${w(Ra(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${w(Ba(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=_e?"right":"step"},calm(e,t,a){return e.picked=a,"step"},unpick(e){return e.picked=null,"step"},give(e){if(e.picked)return e.given=!0,e.target=e.picked,"right"}},drop(e,t,a,r){return r==="teddy"?this.act.give(e):void 0},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`The ${g(e.picked)} helps you feel calm. Teddy will tell your grown-up.`:"Three slow breaths. Well done."};var Z={find:It,sort:Pt,sequence:Rt,build:Bt,place:Dt,spy:Qt,ask:qt,calm:Ft};var Vt=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function Ut(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${Vt[t%Vt.length]}"><span></span></button>`}var j={bubbles:{id:"bubbles",name:"Bubbles",icon:L.bubbles,intro:"Pop the bubbles!",view(){let e=z(Date.now());return n`<div
        class="reward bubbles ${me()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${w(Array.from({length:12},(t,a)=>Ut(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,I.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=z(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=Ut(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:L.music,intro:"Tap your friends to make music!",view(){return n`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${G.map((e,t)=>n`<button
                class="ring-kid"
                style="--i:${t}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} sings a note"
              >
                ${w(ie(e))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`)}
          <div class="ring-centre"><span class="music-icon">${w(L.music)}</span></div>
        </div>
      </div>`},note(e){let t=Number(e.dataset.arg);I.note(t+2),e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}}};var Xe=e=>location.hash=e;function Wt(e,t){let a=B();return t&&a[X(t)]?C(t):C(e)}function Ae({tryGoal:e=null}={}){let t=T(),a=e?Mt(e):Tt(t),r=(t.child.rewards||[]).filter(p=>j[p]),o=e||!r.length||r.length===1?"task":"choose";!e&&r.length===1&&(a.reward=r[0]);let i=null,s=null,l=!1,d=!1,c=!0,f=null,h=()=>a.activities[a.index],u=()=>M(h().goalId),y=()=>Z[u().template],D=()=>T().goals.find(p=>p.id===h().goalId)||{id:h().goalId,targets:null,learned:[]};function F(){let p=h(),b=u();i=y().make({goal:b,state:T(),entry:D(),round:p.done,seed:p.seed,activity:p});let $=Lt(T(),b.id,i.target);s={level:$,used:$,wrong:0,wrongId:null,wrongSay:"",done:!1},l=!1}function K(){!i||d||Wt(y().say(i,s),y().id==="find"&&!i.letter?i.target:null)}function ae(){o="task",F(),m(!0),K()}function oa(p){if(e)return;let b=u();H($=>{$.trials.push({t:Date.now(),g:b.id,x:String(i.target??""),ok:p,p:s.used,w:s.wrong})})}async function at(p){var $,Q,V;if(!p||!s||s.done)return;let b=y();if(p==="say"){m(),K();return}if(p==="step"){I.tap(),s.wrongId=null,m();let N=s.sayNow||(($=b.stepSay)==null?void 0:$.call(b,i,s));s.sayNow=null,N&&C(N);return}if(p==="wrong"){s.wrong++,I.again(),s.level=Math.min(3,s.level+1),s.used=Math.max(s.used,s.level),m();let N=s.wrongSay||"Not that one.";s.wrongSay="",await C(s.level>=3?`${N} ${b.model(i,s)}`:`${N} ${b.say(i,s)}`);return}if(p==="right"){s.done=!0,s.wrongId=null,l=!0,(Q=b.after)==null||Q.call(b,i,s,h()),oa(!0),h().done++,I.right(),m(),(V=f==null?void 0:f.querySelector(".stage"))==null||V.classList.add("cheer");let N=s.sayNow;if(s.sayNow=null,N&&await C(N),await Wt(b.praise(i),B()[X("well done")]?"well done":null),await St(me()?300:700),!c)return;ia()}}function ia(){let p=h();if(p.done<p.trials){F(),m(),K();return}if(I.token(),a.index++,a.index<a.activities.length){o="between",m(!0),C(`Next: ${u().activity}.`),setTimeout(()=>c&&o==="between"&&!d&&ae(),me()?1200:2200);return}sa()}function sa(){if(e||!a.reward)return rt();o="reward",m(!0),I.finish(),C(`All done! Now it’s time for ${j[a.reward].name.toLowerCase()}. ${j[a.reward].intro}`)}function rt(){o="end",e||H(b=>{b.sessions.push({t:Date.now(),n:a.activities.filter($=>$.done>=$.trials).length,of:a.activities.length,r:a.reward})}),m(!0),I.finish();let p=T().child.name;C(e?"Finished.":`You did it${p?", "+p:""}! Well done!`)}function na(){let p=a.activities.slice(0,a.index+1);!e&&p.some(b=>b.done)&&H(b=>{b.sessions.push({t:Date.now(),n:a.activities.filter($=>$.done>=$.trials).length,of:a.activities.length,r:null,stopped:!0})}),Xe(e?"#/grown/library":"#/")}function Ie(){let p=a.activities.map((b,$)=>{let Q=M(b.goalId),V=$<a.index?"done":$===a.index&&o!=="reward"&&o!=="end"?"now":"later";return n`<li
        class="sched ${V}"
        aria-label="${Q.activity}${V==="done"?", done":V==="now"?", now":""}"
      >
        <span class="sched-icon">${w(V==="done"?L.done:Z[Q.template].icon)}</span
        ><span class="sched-name">${Q.activity}</span>
      </li>`});return a.reward&&p.push(n`<li
          class="sched reward-step ${o==="reward"?"now":"later"}"
          aria-label="Then: ${j[a.reward].name}"
        >
          <span class="sched-icon">${w(j[a.reward].icon)}</span
          ><span class="sched-name">${j[a.reward].name}</span>
        </li>`),n`<ol class="schedule" aria-label="Today’s plan">
      ${p}
    </ol>`}function la(){let p=h();return p?n`<div class="tokens" role="img" aria-label="${p.done} of ${p.trials} stars">
      ${Array.from({length:p.trials},(b,$)=>n`<span class="token ${$<p.done?"got":""} ${$===p.done-1&&(s!=null&&s.done)?"new":""}"
            >${w(Ze($<p.done))}</span
          >`)}
    </div>`:""}function ca(){return n`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play, then…</h1>
      <p class="lead">Choose your treat for the end.</p>
      <div class="reward-choices">
        ${r.map(p=>n`<button class="reward-choice" data-act="reward" data-arg="${p}">
              ${w(j[p].icon)}<b>${j[p].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function da(){let p=u();return n`<section class="play between scan-zone">
      ${Ie()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${w(Z[p.template].icon)}</span>
        <h1 tabindex="-1">${p.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function pa(){let p=u(),b=y();return n`<section class="play task scan-zone" data-template="${b.id}">
      <header class="play-top">
        ${e?n`<p class="trying">Trying: <b>${p.activity}</b> (not saved to progress)</p>`:Ie()}${la()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${p.activity}</h1>
      <div class="stage ${s.done?"cheer":""}" data-help="${s.level}">
        ${b.view(i,s,h(),p)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${s.level>=3||s.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again"><span aria-hidden="true">🔊</span> Say again</button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${s.level?n`<span class="help-level" aria-live="polite">Help: ${be[s.level]}</span>`:""}
      </footer>
      ${d?ha():""}
    </section>`}function ha(){return n`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function fa(){return n`<section class="play reward-screen scan-zone">
      ${Ie()}
      <h1 tabindex="-1">${j[a.reward].intro}</h1>
      ${j[a.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function ua(){let p=T().child.name,b=a.activities.reduce(($,Q)=>$+Q.done,0);return n`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${G.map(($,Q)=>n`<span class="end-kid" style="--i:${Q}">${w(ie($))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${p?", "+p:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${b} stars">
        ${Array.from({length:Math.min(b,12)},()=>w(Ze(!0)))}
      </p>
      <div class="end-actions">
        ${e?n`<button class="big-btn go" data-act="library">Back to the library</button>`:n`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return o==="task"?u().activity:"Play"},render(){return o==="choose"?ca():o==="between"?da():o==="reward"?fa():o==="end"?ua():(i||F(),pa())},mounted(p){f=p,o==="task"&&s&&!s.done&&Et(p.querySelector(".stage"),y().cue(i,s),s.level)},unmount(){c=!1,Le()},on:new Proxy({reward(p){a.reward=p,I.tap(),C(`${j[p].name} at the end. Let’s play!`),ae()},startNext(){ae()},help(){!s||s.done||(s.level=Math.min(3,s.level+1),s.used=Math.max(s.used,s.level),m(),s.level>=3&&C(y().model(i,s)))},again(){K()},pause(){d=!0,Le(),m()},resume(){d=!1,m(),K()},stop(){na()},pop(p,b){j.bubbles.pop(b,f)},note(p,b){j.music.note(b)},allDone(){rt()},home(){Xe("#/")},library(){Xe("#/grown/library")},"again-session"(){Y(Ae())}},{get(p,b){return b in p?p[b]:($,Q)=>{var N;if(o!=="task"||l||d||!i)return;let V=(N=y().act)==null?void 0:N[b];V&&at(V.call(y().act,i,s,$,h(),u()))}}}),drop(p,b){o!=="task"||l||d||!i||!y().drop||at(y().drop(i,s,p,b,h(),u()))}}}var Yt=e=>e.ok&&e.p===0&&e.w===0;function ze(e,t){let a=M(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:E(a,t,e.child)).map(i=>{var u;let s=r.filter(y=>y.x===i),l=s.slice(-5),d=l.filter(Yt).length,c=s.slice(-3),f=(u=t.learned)==null?void 0:u.includes(i),h=!f&&c.length===3&&c.every(Yt);return{target:i,tries:s.length,lastFive:l.length,ownOfLastFive:d,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:f?"learned":h?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function Gt(e,t=14,a=null){let r=[],o=new Date;for(let s=t-1;s>=0;s--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-s);r.push({day:Ve(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let l=new Date(s.t),d=Ve(l.getTime()-l.getTimezoneOffset()*6e4),c=i.get(d);c&&c.levels[Math.max(0,Math.min(3,s.p|0))]++}return r}function Zt(e){let t=[];for(let a of e.goals.filter(r=>r.on&&M(r.id))){let r=M(a.id),i=ze(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let s=e.trials.filter(l=>l.g===a.id).slice(-9);s.length>=9&&s.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Kt=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],_t=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Xt=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Jt=["On their own","With a glow","With pointing","Shown the answer"],je=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",Je=(e,t)=>e.goals.find(a=>a.id===t),Da=e=>he.find(t=>t.id===e.area);function Qa(e){switch(e.template){case"sort":return Object.keys(ce).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(pe);case"spy":return Object.keys(de);case"build":return ye;case"calm":return[];case"sequence":return e.variant==="memory"?["2","3","4"]:Object.keys(re);case"find":return e.variant==="letter"?_:null;default:return null}}function Oe(e,t){var a;return e.template==="sort"?t.split("|").map(r=>{var o;return((o=ce[r])==null?void 0:o.name)||r}).join(" / "):e.template==="place"?pe[t]||t:e.template==="sequence"?e.variant==="memory"?`${t} pictures`:((a=re[t])==null?void 0:a.name)||t:e.variant==="letter"?`${t} (${ke[t]})`:e.template==="build"?t:g(t)}var He=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function Ce(e="today"){Kt.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=T();return n`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?n` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Kt.map(([o,i])=>n`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?n`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${Na()} ${t.message?n`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Fa[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...ea(t),field(r,o){let i=o.dataset.key;H(s=>{s.child[i]=o.type==="range"||i==="activities"?Number(r):r}),m()},check(r,o){H(i=>{i.child[o.dataset.key]=!!r}),m()},progressGoal(r){t.progressGoal=r||null,m()},query(r){t.query=r,m()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{pt(i),t.message="Practice file restored."}catch(s){t.message=s.message||"That file could not be read."}m()})},photo(r,o){let i=r==null?void 0:r[0];i&&qa(i).then(s=>{ue(we(o.dataset.target),s),t.message="Photo saved on this device.",m()})}}}}function Na(){var t;let e=ct();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":n`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function ea(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(s=>s.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){H(o=>{let i=a(o,r);i.on=!i.on}),m()},openTarget(r){e.open=e.open===r?null:r,m()},addTarget(r){let[o,i]=r.split("::");H(s=>{var f;let l=a(s,o),d=M(o),c=(f=l.targets)!=null&&f.length?l.targets:[...E(d,null,s.child)];c.includes(i)||c.push(i),l.targets=c}),e.query="",m()},removeTarget(r){let[o,i]=r.split("::");H(s=>{var f;let l=a(s,o),d=M(o),c=((f=l.targets)!=null&&f.length?l.targets:[...E(d,null,s.child)]).filter(h=>h!==i);l.targets=c.length?c:null}),e.open=null,m()},resetTargets(r){H(o=>{a(o,r).targets=null}),m()},learned(r){let[o,i]=r.split("::");H(s=>{let l=a(s,o);l.learned=t(l.learned||[],i)}),m()},real(r){H(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),m()},removePhoto(r){ue(we(r),null),m()},async rec(r){e.recording=r,m();try{let o=await xt(3);ue(X(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,m()},listen(r){C(r,{force:!0})},unrecord(r){ue(X(r),null),m()},access(r){H(o=>{o.child.access=r}),m()},helpStyle(r){H(o=>{o.child.help=r}),m()},reward(r){H(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),m()},letter(r){H(o=>{o.child.taught=_.filter(i=>t(o.child.taught,r).includes(i))}),m()},exportFile(){let r=new Blob([dt()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",m()},askReset(){e.confirmReset=!e.confirmReset,m()},reset(){lt(),e.confirmReset=!1,e.message="Everything was cleared from this device.",m()},print(){window.print()},tryVoice(){C("Hello! Can you find the cup?",{force:!0})}}}function qa(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),s=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-s)/2,(o.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var Fa={today(e){let t=Ue(e),a=e.sessions.slice(-1)[0],r=Zt(e),o=e.trials.filter(s=>s.g==="calm-choose").slice(-1)[0],i=e.trials.filter(s=>new Date(s.t).toDateString()===new Date().toDateString()).length;return n` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(s=>{var l;return(l=j[s])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(s=>{let l=M(s.id);return n`<li>
              <span class="plan-icon">${w(Z[l.template].icon)}</span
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
            ${a?`Last session: ${je(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?n`<p class="calm-note">
                ${k(o.x)} Last calm choice: <b>${g(o.x)}</b> (${je(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(s=>n`<li><b>${M(s.id).activity}:</b> ${M(s.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?n`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(s=>n`<li class="tip-${s.kind}">${s.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=B(),o=["well done","try again","lets play"];return n` <div class="card">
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
          ${_t.map(([i,s,l])=>n`<button
                class="option ${a.access===i?"on":""}"
                data-act="access"
                data-arg="${i}"
                aria-pressed="${String(a.access===i)}"
              >
                <b>${s}</b><small>${l}</small>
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
              ${[1,2,3,4,5].map(i=>n`<option value="${i}" ${a.activities===i?"selected":""}>${i}</option>`)}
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
          ${Object.values(j).map(i=>n`<button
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
            max="1.2"
            step="0.1"
            value="${a.rate}"
            data-change="field"
            data-key="rate"
        /></label>
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${wt()?"":n`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>ta(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${_.map(i=>n`<button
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
        ${t.confirmReset?n`<p class="notice warn">
              This removes the profile, goals, practice, photos and recordings from this device.
              <button class="soft-btn danger" data-act="reset">Yes, clear everything</button>
            </p>`:""}
      </div>`},goals(e,t){return n` <p class="intro">
        Choose what to practise. Each session picks the goals practised least recently. Tap a target to see
        its numbers, add a photo or record the word.
      </p>
      ${he.map(a=>{let r=J.filter(o=>o.area===a.id);return n`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>Va(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=Gt(e,14,a),o=e.goals.filter(i=>M(i.id)&&e.trials.some(s=>s.g===i.id));return n` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${J.map(i=>n`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${Ya(r)}
        <p class="legend">
          ${Jt.map((i,s)=>n`<span><i style="background:${Xt[s]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>Ga(e,i)):n`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return n` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${he.map(t=>n`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${J.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=Je(e,a.id))==null?void 0:o.on;return n`<article class="lib-card">
                  <span class="lib-icon">${w(Z[a.template].icon)}</span>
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
      </div>`},help(){return n`<div class="card prose">
      <h2>How a session works</h2>
      <p>
        Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each
        turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need,
        and use <b>Break</b> whenever it helps.
      </p>
      <h2>The help button</h2>
      <p>
        Help comes in the same steps everywhere:
        ${be.map((e,t)=>n`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function ta(e,t,a){let r=!!t[X(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return n`<li class="rec-row">
    <span>“${o}”</span> ${a.recording===e?n`<span class="recording" role="status">● Recording… speak now</span>`:n`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${r?"Record again":"Record"}
        </button>`}
    ${r?n`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${o}"
          >
            ✕
          </button>`:""}
  </li>`}function Va(e,t,a){var f,h;let r=Je(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((f=r.targets)!=null&&f.length),i=E(a,r,e.child),s=new Map(ze(e,r).map(u=>[u.target,u])),l=Qa(a),d=B(),c=(h=t.open)!=null&&h.startsWith(a.id+"::")?t.open.split("::")[1]:null;return n`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${w(Z[a.template].icon)}</span>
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
    ${a.template==="calm"?"":a.variant==="letter"&&!o?n`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:n`<div class="targets">
            <p class="label">
              Targets
              ${o?n`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:n`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${i.map(u=>{var F;let y=s.get(u),D=(F=r.learned)==null?void 0:F.includes(u);return n`<button
                  class="chip target ${D?"learned":""} ${(y==null?void 0:y.status)==="ready"?"ready":""} ${c===u?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${u}"
                  aria-expanded="${String(c===u)}"
                >
                  ${D?"★ ":""}${Oe(a,u)}${xe(u)&&He(a)?" 📷":""}${d[X(u)]?" 🎙":""}
                </button>`})}
            </div>
            ${c?Ua(e,t,a,r,c,s.get(c)):""}
            ${Wa(t,a,i,l)}
          </div>`}
  </article>`}function Ua(e,t,a,r,o,i){var c;let s=(c=r.learned)==null?void 0:c.includes(o),l=`${a.id}::${o}`,d=B();return n`<div class="target-panel">
    ${He(a)&&Ye(o)?n`<div class="tp-pics">${k(o)}${xe(o)?k(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${Oe(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${je(i.lastTime)}.`:"Not practised yet."}
      </p>
      ${(i==null?void 0:i.status)==="ready"?n`<p class="small ready-note">
            Went well 3 times in a row on the screen. Does your child know it in real life too?
          </p>`:""}
      <div class="row">
        <button
          class="soft-btn ${s?"on":""}"
          data-act="learned"
          data-arg="${l}"
          aria-pressed="${String(!!s)}"
        >
          ${s?"★ Learned (tap to undo)":"☆ Mark as learned"}
        </button>
        ${He(a)&&Ye(o)?n`<label class="soft-btn file-btn"
                >📷 ${xe(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${xe(o)?n`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${He(a)?ta(o,d,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Wa(e,t,a,r){if(r){let i=r.filter(s=>!a.includes(s));return i.length?n`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(s=>n`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${Oe(t,s)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?zt(e.query,18).filter(i=>!a.includes(i)):[];return n`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${o.map(i=>n`<button class="pick" data-act="addTarget" data-arg="${t.id}::${i}">
            ${k(i)}<span>${g(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?n`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function Ya(e){let o=Math.max(4,...e.map(c=>c.levels.reduce((f,h)=>f+h,0))),i=(640-28*2)/e.length,s=e.map((c,f)=>{let h=172,u=28+f*i+i*.18,y=c.levels.map((F,K)=>{if(!F)return"";let ae=F/o*(200-28*2);return h-=ae,`<rect x="${u.toFixed(1)}" y="${h.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${ae.toFixed(1)}" fill="${Xt[K]}"><title>${c.date.toLocaleDateString()}: ${F} ${Jt[K].toLowerCase()}</title></rect>`}).join(""),D=f%2===0||e.length<10?`<text x="${(u+i*.32).toFixed(1)}" y="192" text-anchor="middle">${c.date.getDate()}</text>`:"";return y+D}).join(""),l=e.reduce((c,f)=>c+f.levels.reduce((h,u)=>h+u,0),0),d=e.reduce((c,f)=>c+f.levels[0],0);return n`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${d} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${w(s)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${d} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Ga(e,t){let a=M(t.id),r=ze(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return n`<div class="card progress-goal" style="--area:${Da(a).colour}">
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
          ${r.map(i=>n`<tr>
                <th scope="row">${Oe(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":be[i.lastHelp]}</td>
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
                    ${i.real?je(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?n`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function aa(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=T(),o=r.child,i=[()=>n`<p>This helps the app talk to your child. It stays on this device.</p>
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
            </div>`,()=>n`<div class="options">
              ${_t.map(([s,l,d])=>n`<button
                    class="option ${o.access===s?"on":""}"
                    data-act="access"
                    data-arg="${s}"
                    aria-pressed="${String(o.access===s)}"
                  >
                    <b>${l}</b><small>${d}</small>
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
            >`,()=>n`<p>
              Pick two to four to start. You can change these any time in Goals, and a therapist or teacher
              can help you choose.
            </p>
            ${he.map(s=>n`<fieldset class="area-pick" style="--area:${s.colour}">
                  <legend>${s.name}</legend>
                  ${J.filter(l=>l.area===s.id).map(l=>{var c;let d=!!((c=Je(r,l.id))!=null&&c.on);return n`<button
                      class="pick-goal ${d?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!d)}"
                    >
                      <span class="pg-icon">${w(Z[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>n`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(j).map(s=>n`<button
                    class="reward-choice ${o.rewards.includes(s.id)?"on":""}"
                    data-act="reward"
                    data-arg="${s.id}"
                    aria-pressed="${String(!!o.rewards.includes(s.id))}"
                  >
                    ${w(s.icon)}<b>${s.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >Activities before the treat
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(s=>n`<option value="${s}" ${o.activities===s?"selected":""}>${s}</option>`)}
              </select></label
            >`][e];return n`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">Set up for your child</h1>
        </header>
        <ol class="steps" aria-label="Steps">
          ${t.map((s,l)=>n`<li
                class="${l===e?"on":l<e?"done":""}"
                ${l===e?n`aria-current="step"`:""}
              >
                ${s}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${t[e]}</h2>
          ${i()}
          <div class="row wizard-nav">
            ${e?n`<button class="soft-btn" data-act="back">← Back</button>`:""}
            ${e<t.length-1?n`<button class="big-btn go" data-act="next">Next →</button>`:n`<button class="big-btn go" data-act="finish">Finish</button>`}
          </div>
        </div>
      </section>`},on:{...ea({}),field:Ce().on.field,check:Ce().on.check,next(){e++,m(!0)},back(){e--,m(!0)},finish(){H(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function ra(e){let t=z(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(n`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(f=>n`<button class="gate-answer" data-n="${f}">${f}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,d=()=>{var f;s.remove(),document.removeEventListener("keydown",c,!0),(f=l==null?void 0:l.focus)==null||f.call(l)},c=f=>f.key==="Escape"&&d();s.addEventListener("click",f=>{let h=f.target.closest("button");if(!h&&f.target===s)return d();if(h){if(h.classList.contains("gate-cancel"))return d();Number(h.dataset.n)===o?(d(),e()):(h.classList.add("nope"),h.disabled=!0)}}),document.addEventListener("keydown",c,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}function Za(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var et=!1;function tt(){if(Za())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=T().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!et){Y(Fe()),history.replaceState(null,"","#/"),ra(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),et=!0,tt()});return}if(e==="play")return Y(Ae());if(e==="try"&&M(t))return Y(Ae({tryGoal:t}));if(e==="grown")return et=!0,Y(Ce(t||"today"));if(e==="setup")return Y(aa());Y(Fe())}document.documentElement.dataset.access=T().child.access;ht(document.getElementById("root"));addEventListener("hashchange",tt);tt();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
