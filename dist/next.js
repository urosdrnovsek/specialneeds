(()=>{var Va={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ua=e=>String(e??"").replace(/[&<>"']/g,t=>Va[t]),he=class{constructor(t){this.text=t}toString(){return this.text}},g=e=>new he(String(e));function gt(e){return e==null||e===!1?"":e instanceof he?e.text:Array.isArray(e)?e.map(gt).join(""):Ua(e)}function s(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=gt(t[r])+e[r+1];return new he(a)}var fe=(e,t=document)=>[...t.querySelectorAll(e)];var ze=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],ee="satpinmdgockeurhbfljvwxyz".split(""),Ce={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},le={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},ue={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},ge={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},me={in:"in",on:"on",under:"under",next:"next to"};var be=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],I=e=>({choices:3,trials:3,...e}),te=[I({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","chair"]}),I({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),I({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),I({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:ue}),I({id:"in-on-under",area:"words",template:"place",title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",targets:Object.keys(me)}),I({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),I({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More blocks",why:"Uses “more” to keep a game going, one of the most useful early words.",how:"Pause the game and wait. Model “more” on the board while you say it.",away:"At snack time, give a little and wait for “more”.",targets:["building-block","ball","apple","balloon"],choices:3}),I({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",targets:Object.keys(le),routines:le}),I({id:"spy-clues",area:"think",template:"spy",title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",targets:Object.keys(ge),clues:ge}),I({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",targets:null,letters:ee}),I({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",targets:null,words:ze}),I({id:"remember-plan",area:"focus",template:"sequence",variant:"memory",title:"Remembers a short plan",activity:"Remember",why:"Holds a short picture plan in mind and follows it (working memory and planning).",how:"Look at the plan together and say it. It hides when the child starts; “peek” is always allowed.",away:"Give a two-step job with a picture plan: “Shoes, then coat.”",targets:["2","3"],pool:["cup","ball","book","apple","shoe","hat","spoon","teddy-bear","sock","banana"]}),I({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",targets:["flower"],trials:1}),I({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big.",how:"Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",targets:["choose"],trials:1})];te.push(I({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",targets:["1","2","3","4","5"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),I({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count for Teddy",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",targets:["6","7","8","9","10"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),I({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",targets:["AB","AAB","ABB","ABC"]}),I({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",targets:["2","3","4","6"],pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),I({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",targets:["happy","sad","angry","scared","surprised"]}),I({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),I({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch!",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));var M=e=>te.find(t=>t.id===e),we=["know-things","sort-groups","ask-want","routines"];function E(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="build-words"?e.words.filter(o=>[...o].every(i=>a.taught.includes(i))):e.targets}var Ee="spotmatch-next-v1",Ue="spotmatch-next-media-v1",Ve=3e3;function Ya(){return{name:"",age:"",access:"touch",voice:!0,sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function mt(){return{version:1,child:Ya(),goals:we.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var Ye=()=>globalThis.AppStorage;function bt(e){var t;try{let a=(t=Ye())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function xe(e,t){var a;try{(a=Ye())==null||a.setItem(e,JSON.stringify(t))}catch{}}function wt(e){var a;let t=mt();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{}},goals:Array.isArray(e.goals)?e.goals.filter(r=>r&&typeof r.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-Ve):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var F=wt(bt(Ee)),ce=bt(Ue)||{},Ze=new Set,Fe=!1,j=()=>F,V=()=>ce;function B(e){e(F),F.trials.length>Ve&&(F.trials=F.trials.slice(-Ve)),Fe||(Fe=!0,queueMicrotask(()=>{Fe=!1,xe(Ee,F);for(let t of Ze)t(F)}))}function ye(e,t){t?ce[e]=t:delete ce[e],xe(Ue,ce)}function xt(){F=mt(),ce={},xe(Ee,F),xe(Ue,ce);for(let e of Ze)e(F)}function yt(){var e,t;return((t=(e=Ye())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var kt=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:F},null,2);function vt(e){let t=JSON.parse(e),a=wt(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");F=a,xe(Ee,F);for(let r of Ze)r(F)}var H=null,L=null;function $t(e){H=e,H.addEventListener("click",Ga),H.addEventListener("pointerdown",_a),document.addEventListener("keydown",tr,!0),H.addEventListener("change",Ka),H.addEventListener("pointerover",ar),H.addEventListener("pointerout",rr)}function _(e){var t;(t=L==null?void 0:L.unmount)==null||t.call(L),Lt(),L=e,y(!0)}function y(e=!1){var r,o,i,n;if(!L||!H)return;let t=document.activeElement,a=!e&&t&&H.contains(t)?Za(t):null;H.innerHTML=String(L.render()),L.title&&(document.title=L.title+" · Spot & Match"),a?(r=H.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=H.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(n=L.mounted)==null||n.call(L,H),er()}function Za(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var Ie=!1;function Ga(e){var r;if(Ie){Ie=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!H.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=L==null?void 0:L.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function Ka(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!H.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=L==null?void 0:L.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var $=null;function _a(e){var a;let t=e.target.closest("[data-drag]");!t||!(L!=null&&L.drop)||t.disabled||e.button>0||($={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",St),t.addEventListener("pointerup",Xa,{once:!0}),t.addEventListener("pointercancel",Mt,{once:!0}))}function St(e){if(!$)return;let t=e.clientX-$.x,a=e.clientY-$.y;if(!$.ghost&&Math.hypot(t,a)<10)return;if(!$.ghost){let o=$.el.getBoundingClientRect();$.ghost=$.el.cloneNode(!0),$.ghost.classList.add("drag-ghost"),$.ghost.removeAttribute("data-act"),Object.assign($.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append($.ghost),$.el.classList.add("drag-source"),$.offset={x:$.x-o.left,y:$.y-o.top}}$.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=Tt(e.clientX,e.clientY);fe("[data-drop].drop-over",H).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function Tt(e,t){var r;$!=null&&$.ghost&&($.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return $!=null&&$.ghost&&($.ghost.style.visibility=""),a&&H.contains(a)?a:null}function Xa(e){var o;if(!$)return;let t=!!$.ghost,a=t?Tt(e.clientX,e.clientY):null,r=$.el.dataset.drag;Mt(),t&&(Ie=!0,setTimeout(()=>Ie=!1,0),a&&((o=L==null?void 0:L.drop)==null||o.call(L,r,a.dataset.drop,a)))}function Mt(){var e;$&&($.el.removeEventListener("pointermove",St),$.el.classList.remove("drag-source"),(e=$.ghost)==null||e.remove(),fe(".drop-over",H).forEach(t=>t.classList.remove("drop-over")),$=null)}var He=null,je=-1,Ja=()=>fe(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",H).filter(e=>e.offsetParent!==null);function er(){if(Lt(),j().child.access!=="switch"||!H.querySelector(".scan-zone"))return;je=-1;let e=()=>{let t=Ja();fe(".scan-on",H).forEach(a=>a.classList.remove("scan-on")),t.length&&(je=(je+1)%t.length,t[je].classList.add("scan-on"))};e(),He=setInterval(e,1800)}function Lt(){clearInterval(He),He=null}function tr(e){if(!He||![" ","Enter"].includes(e.key))return;let t=H.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var Ge=null;function ar(e){if(j().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Ge),t.classList.add("dwell-on"),Ge=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function rr(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Ge)}var z=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",course:{title:"Where is it?",goals:["in-on-under","sort-groups","catch-clues"]},offer:"Let’s hide my toy, tidy up and play catch!"},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",course:{title:"Talk and play",goals:["ask-want","feelings","catch-names"]},offer:"Let’s talk, find feelings and play catch!"},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",course:{title:"Quiet and calm",goals:["calm-breathe","feelings","calm-choose"]},offer:"Let’s take slow, quiet breaths together."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",course:{title:"Look closely",goals:["spy-clues","pairs","know-things"]},offer:"Let’s look closely and play I spy!"},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",course:{title:"What comes next?",goals:["routines","patterns","remember-plan"]},offer:"What comes next? Let’s find out!"},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",course:{title:"Sort and count",goals:["sort-groups","count-5","know-food"]},offer:"Let’s sort and count together!"},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",course:{title:"Shopping trip",goals:["know-things","count-5","know-animals"]},offer:"Let’s go shopping for Teddy!"},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",course:{title:"Letters and words",goals:["letters","build-words"]},offer:"Let’s find letters and build words!"}],A="#2e3a3f";function or(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var _e={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},ke=Object.keys(_e);function zt(e,t="happy"){let a=_e[t]||_e.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${A}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${A}" stroke-width="2.5"/>${or(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${A}"/><circle cx="81" cy="58" r="${r}" fill="${A}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${A}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function Ct(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var Et=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${A}" stroke-width="2.5" stroke-linejoin="round"/>`,ir=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${A}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${A}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${A}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${A}"/>`;function At(e,t,a="",r){return`${ir(e)}${Et(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${zt(e,r)}${Ct(e,t)}${a}`}function Ke(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${A}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${A}"/></g><circle cx="112" cy="186" r="6" fill="${A}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${A}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${A}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${A}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${A}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${A}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${A}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${A}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${A}"/><circle cx="122" cy="187" r="5" fill="${A}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${A}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${A}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${A}"/></g>`;default:return""}}function U(e,t="happy"){let a;return e.extra==="wheelchair"?a=`${Ke(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${A}"/>${Et(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${zt(e,t)}${Ct(e)}`:e.extra==="aac"?a=At(e,"hold",Ke(e),t):a=`${At(e,"wave","",t)}${Ke(e)}`,`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${a}</svg>`}var ve=null,Ht=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),ae=Ht;function Ne(){var e;try{ve==null||ve.pause()}catch{}ve=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function P(e,{force:t=!1}={}){let a=j().child;if(!e||!a.voice&&!t)return Promise.resolve();Ne();let r=V()[Ht(e)];if(r)return new Promise(i=>{let n=new Audio(r);ve=n,n.onended=n.onerror=()=>i(),n.play().catch(()=>i())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let n=new SpeechSynthesisUtterance(String(e)),l=Ot();l&&(n.voice=l),n.lang=(l==null?void 0:l.lang)||"en-GB",n.rate=a.rate||.85,n.pitch=.95,n.volume=.9,n.onend=n.onerror=()=>i();try{o.speak(n)}catch{i()}setTimeout(i,9e3)})}var nr=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,sr=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,lr=/natural|neural|enhanced|premium|online|wavenet|siri/i,cr=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function Xe(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!cr.test(t.name))}catch{return[]}}function jt(e){let t=0;return nr.test(e.name)&&(t+=40),sr.test(e.name)&&(t-=60),lr.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var de=null;function Ot(e=j().child.voiceName){let t=Xe();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return de&&t.includes(de)||(de=[...t].sort((a,r)=>jt(r)-jt(a))[0]),de}var Nt=()=>{var e;return((e=Ot(""))==null?void 0:e.name)||""},Oe,It;try{(It=(Oe=globalThis.speechSynthesis)==null?void 0:Oe.addEventListener)==null||It.call(Oe,"voiceschanged",()=>de=null)}catch{}var Bt=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function Pt(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=n=>a.push(n.data);let o=new Promise(n=>r.onstop=n);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(n=>n.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(n=>{let l=new FileReader;l.onload=()=>n(l.result),l.readAsDataURL(i)})}var ie=null;function ne(e,{dur:t=.14,gap:a=.08,type:r="sine",gain:o=.12}={}){if(j().child.sounds)try{ie||(ie=new(globalThis.AudioContext||globalThis.webkitAudioContext)),ie.state==="suspended"&&ie.resume(),e.forEach((i,n)=>{let l=ie.createOscillator(),c=ie.createGain(),p=ie.currentTime+n*a;l.type=r,l.frequency.value=i,c.gain.setValueAtTime(1e-4,p),c.gain.exponentialRampToValueAtTime(o,p+.02),c.gain.exponentialRampToValueAtTime(1e-4,p+t),l.connect(c).connect(ie.destination),l.start(p),l.stop(p+t+.03)})}catch{}}var Qt=[262,294,330,392,440,523,587,659,784,880],Q={tap:()=>ne([660],{dur:.05,gain:.05,type:"triangle"}),right:()=>ne([523,659,784],{dur:.16,gap:.07}),again:()=>ne([392,349],{dur:.14,gap:.1,gain:.07,type:"triangle"}),token:()=>ne([784,1047],{dur:.12,gap:.06}),finish:()=>ne([523,659,784,1047,1319],{dur:.22,gap:.09}),pop:()=>ne([900+Math.random()*300],{dur:.06,gain:.08,type:"triangle"}),note:e=>ne([Qt[e%Qt.length]],{dur:.35,gain:.1,type:"triangle"})};var Rt=e=>new Promise(t=>setTimeout(t,e)),J=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function T(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let n=Math.floor(a()*(i+1));[o[i],o[n]]=[o[n],o[i]]}return o}}}var Je=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var qt=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},dr=null,et=()=>dr||(dr=new Map(qt().objects.map(e=>[e.id,e]))),tt=e=>et().has(e),m=e=>{var t;return(((t=et().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},$e=e=>"photo:"+e,Se=e=>!!V()[$e(e)];function k(e,{photo:t=!1,cls:a=""}={}){let r=t&&V()[$e(e)];if(r)return s`<img class="pic photo ${a}" src="${r}" alt="${m(e)}" draggable="false" />`;let o=et().get(e);return o?s`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${m(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:s`<span class="pic missing ${a}">${m(e)}</span>`}function Dt(e,t=40){let a=e.trim().toLowerCase();return a?qt().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var pr=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function at(e){let t=e.goals.filter(a=>a.on&&M(a.id));return t.length||(t=we.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>E(M(a.id),a,e.child).length>0),t.map(a=>({e:a,last:pr(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function Wt(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:at(e).map((a,r)=>({goalId:a.id,trials:M(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function Ft(e,t,a=Date.now()){let r=t.filter(i=>{let n=M(i),l=e.goals.find(c=>c.id===i);return n&&E(n,l,e.child).length>0}),o=r.length?r:we.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,n)=>({goalId:i,trials:M(i).trials,done:0,bag:[],seed:a+n*101}))}}function Vt(e,t=Date.now()){let a=M(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function O(e,t,a,r,o,i=[]){let n=E(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(b=>n.includes(b)),c=n.filter(b=>!l.includes(b)),p=T(o+r*7),d=b=>e.trials.filter(x=>x.g===a.id&&x.x===b).length,h=r%3===2&&l.length?l:c.length?c:n;return p.shuffle(h.filter(b=>!i.includes(b))).sort((b,x)=>d(b)-d(x))[0]??p.pick(n)}var q="#2e3a3f";function re({holding:e=""}={}){let t="#c98f5e",a="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${q}" opacity=".12"/><circle cx="40" cy="30" r="15" fill="${t}" stroke="${q}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${t}" stroke="${q}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${a}"/><circle cx="100" cy="30" r="7" fill="${a}"/><rect x="48" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${q}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${q}" stroke-width="2.5"/><path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${q}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${q}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${t}" stroke="${q}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${a}"/><circle cx="58" cy="54" r="4" fill="${q}"/><circle cx="82" cy="54" r="4" fill="${q}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${q}"/><path d="M62 74Q70 80 78 74" fill="none" stroke="${q}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${t}" stroke-width="13" stroke-linecap="round"/>${e}</svg>`}var Ut=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${q}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`;var Yt=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${q}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${q}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,Zt='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',rt=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],Gt=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${q}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${q}" stroke-width="2"/></svg>`,ot=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,D=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,S={find:D('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:D('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:D('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:D('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:D('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:D('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:D('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:D('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:D('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:D('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:D('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:D('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:D('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:D('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:D('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),done:D('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Kt={id:"find",icon:S.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag),l=T(o+r*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),p=l.shuffle(E(e,a,t.child).filter(d=>d!==n)).slice(0,c-1);return{target:n,items:l.shuffle([n,...p]),letter:e.variant==="letter",photoTurn:r%2===1}},say:e=>e.letter?`Find the letter ${e.target}. ${e.target}, like ${Ce[e.target]}.`:`Can you find the ${m(e.target)}?`,model:e=>e.letter?`Here is the letter ${e.target}.`:`Here is the ${m(e.target)}.`,cue:e=>`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?s`<span class="letter-card">${i}</span>`:k(i,{photo:e.photoTurn}),o=e.letter?s`<b class="bubble-letter">${e.target}</b>`:t.level>=3?k(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return s`<div class="shop">
      <div class="shop-shelf">
        ${g(Gt)}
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
        <div class="teddy-wrap">${g(re())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${g(Ut)}
          <div class="basket-items">
            ${a.bag.map(i=>s`<span class="in-basket"
                  >${e.letter?s`<span class="letter-card small">${i}</span>`:k(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){return a!==e.target?(t.wrongId=a,"wrong"):(r.bag.push(a),"right")}},drop(e,t,a,r,o){return r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${m(e.target)} goes in the basket.`};var _t={id:"sort",icon:S.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=E(e,a,t.child);i.pair||(i.pair=n[Math.floor(o/101)%n.length]||"food|toys");let[l,c]=i.pair.split("|"),p=T(o+r*17),d=r%2?c:l,h=i.bins?Object.values(i.bins).flat():[],f=p.pick(e.groups[d].members.filter(b=>!h.includes(b)));return i.bins||(i.bins={[l]:[],[c]:[]}),{groups:[l,c],item:f,answer:d,answerName:e.groups[d].name.toLowerCase(),target:i.pair}},say:e=>`Where does the ${m(e.item)} go?`,model:e=>`The ${m(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return s`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${m(e.item)}: tap a home for it"
        >
          ${k(e.item)}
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
            <span class="home-pic">${k(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(n=>s`<span class="in-home">${k(n)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r){return a!==e.answer?(t.wrongId=a,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o){return this.act.bin(e,t,r,o)},praise:e=>`Yes! ${m(e.item)} goes there.`};var hr=["First","Next","Then","Last"],it=(e,t)=>e===0?"First":e===t-1?"Last":hr[e]||"Then",Xt={id:"sequence",icon:S.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var d;let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*23),c;if(e.variant==="memory"){let h=Number(n)||2;c=l.shuffle(e.pool).slice(0,h).map(f=>[f,m(f)])}else c=(e.routines[n]||Object.values(e.routines)[0]).steps;let p=c.map((h,f)=>f);for(let h=0;h<6&&p.every((f,b)=>f===b);h++)p=l.shuffle(p);return{target:n,memory:e.variant==="memory",name:e.variant==="memory"?"the plan":((d=e.routines[n])==null?void 0:d.name)||"",steps:c,order:p,placed:[],looking:e.variant==="memory"}},say:e=>e.memory?e.looking?`Look at the plan: ${e.steps.map(t=>t[1]).join(", then ")}. Tap “I’m ready” when you remember it.`:"What was first?":`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${it(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>e.looking?'[data-act="ready"]':`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;if(e.looking)return s`<div class="seq">
        <p class="seq-title">Remember the plan</p>
        <ol class="seq-slots plan">
          ${e.steps.map(([o,i],n)=>s`<li class="slot filled">
                <span class="slot-word">${it(n,a)}</span>${k(o)}<span class="card-words"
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
            <span class="slot-word">${it(n,a)}</span>
            ${l?s`${k(o)}<span class="card-words">${i}</span>`:r?s`<span class="ghost-card">${k(o)}</span>`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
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
                ${k(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span>
              </button>`)}
      </div>
      ${e.memory?s`<button class="soft-btn peek" data-act="peek" aria-pressed="${String(!!t.peek)}">
            👀 Peek at the plan
          </button>`:""}
    </div>`},act:{ready(e){return e.looking=!1,"say"},peek(e,t){return t.peek=!t.peek,t.peek&&(t.level=Math.max(t.level,1)),"step"},card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,"wrong"):(e.placed.push(r),t.peek=!1,e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map(t=>t[1]).join(", then ")}.`};var Jt={id:"build",icon:S.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*29),c=[...n],p=t.child.calm?[]:l.shuffle(t.child.taught.filter(h=>!c.includes(h)&&ee.includes(h))).slice(0,1),d=l.shuffle([...c.map((h,f)=>({l:h,i:f})),...p.map(h=>({l:h,i:-1}))]).map((h,f)=>({...h,k:f}));return{target:n,letters:c,tiles:d,placed:[],spoken:E(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return s`<div class="build">
      <div class="build-pic">${k(e.target)}</div>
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
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var X={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},fr='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',ur=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],ea={id:"place",icon:S.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o),l=T(o+r*31),c=E(e,a,t.child).filter(p=>X[p]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(ur)),{target:n,spots:c,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${m(e.toy)} ${X[e.target].words}.`,model:e=>`${X[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=s`<span class="toy-pic">${k(e.toy)}</span>`;return s`<div class="place">
      <div class="place-scene">
        ${g(Yt)}
        ${e.at?s`<span
              class="placed"
              style="left:${X[e.at].toy[0]-X[e.at].toy[2]/2}%;bottom:${100-X[e.at].toy[1]}%;width:${X[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${g(fr)}
        ${e.spots.map(r=>{let[o,i,n,l]=X[r].box;return s`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${n}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${X[r].words}"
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
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${m(e.toy)} is ${X[e.target].words}.`};var ta={id:"spy",icon:S.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*37),c=t.child.calm?3:5,p=l.shuffle([n,...l.shuffle(E(e,a,t.child).filter(h=>h!==n&&e.clues[h])).slice(0,c-1)]),d=l.shuffle(rt.map((h,f)=>f)).slice(0,p.length);return{target:n,clue:e.clues[n]||"is here",things:p.map((h,f)=>({id:h,spot:rt[d[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${m(e.target)}. The ${m(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return s`<div class="spy">
      <div class="spy-clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?s`<span class="clue-pic">${k(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${g(Zt)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return s`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            aria-label="${m(a)}"
          >
            ${k(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${m(a)}.`,"wrong"):(e.found=!0,"right")}},praise:e=>`Yes! The ${m(e.target)} ${e.clue}.`};var aa=e=>e?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',ra={id:"ask",icon:S.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=e.variant==="more",l=E(e,a,t.child),c=T(o+r*41);if(n)return i.thing||(i.thing=l[Math.floor(o/7)%l.length]),{more:n,target:i.thing,things:[i.thing],strip:[]};let p=t.child.calm?Math.min(2,e.choices):e.choices;return{more:n,target:null,things:c.shuffle(l).slice(0,p),strip:[]}},say:e=>e.more?`Teddy stopped. Ask for more ${m(e.target)}s!`:"What do you want? Tell Teddy with the board.",model:e=>e.more?"More. I want more.":`I want … ${m(e.things[0])}.`,cue(e){return e.strip.some(a=>a.core)?!e.more&&!e.strip.some(a=>!a.core)?'[data-act="thing"]':'[data-act="speak"]':'[data-act="core"]'},view(e,t,a){let r=e.more?"more":"I want",o=e.more?a.bag:[];return s`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${t.giving?"giving":""}">${g(re())}</div>
        ${e.more?s`<div class="tower" role="group" aria-label="${o.length} in the tower">
              ${o.map((i,n)=>s`<span class="tower-block" style="--i:${n}">${k(i)}</span>`)}
            </div>`:s`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${a.bag.map(i=>s`<span class="my-thing">${k(i)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${e.strip.length?e.strip.map(i=>s`<span class="strip-card ${i.core?"core":""}"
                    >${i.core?g(aa(e.more)):k(i.id)}<b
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
            ${g(aa(e.more))}<b>${r}</b>
          </button>
          ${e.more?"":e.things.map(i=>s`<button class="aac" data-act="thing" data-arg="${i}" data-drag="${i}">
                    ${k(i)}<b>${m(i)}</b>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{core(e,t){return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){return e.strip=[],"step"},speak(e,t){var i;let a=e.strip.some(n=>n.core),r=(i=e.strip.find(n=>!n.core))==null?void 0:i.id,o=[a?e.more?"more":"I want":"",r?m(r):""].filter(Boolean).join(" ");return t.sayNow=o,(e.more?a:a&&r)?(e.more||(e.target=r),t.giving=!0,"right"):(t.level=Math.max(t.level,1),"step")}},drop(e,t,a,r){if(r==="strip")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a)},after(e,t,a){a.bag.push(e.target)},praise:e=>e.more?`More ${m(e.target)}! Here you are.`:`You want the ${m(e.target)}. Here you are!`};var gr=["blanket","headphones","teddy-bear","water-bottle","book","swing","pillow","tent"],nt=3,mr=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,br=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,oa={id:"calm",icon:S.calm,make({goal:e}){return e.variant==="choose"?{choose:!0,target:"choose",picked:null,given:!1,things:gr}:{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.picked?`Give the ${m(e.picked)} card to Teddy.`:"When feelings are big, what helps you?":e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.picked?"Give the card to Teddy.":"Choose one.":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return s`<div class="calm-choose">
        ${e.picked?s`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${m(e.picked)} card to Teddy"
                >
                  ${k(e.picked)}<b>${m(e.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${g(`<div class="teddy-wrap ${e.given?"giving":""}">${re()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`:s`<div class="calm-grid">
              ${e.things.map(r=>s`<button class="calm-card" data-act="calm" data-arg="${r}">
                    ${k(r)}<b>${m(r)}</b>
                  </button>`)}
            </div>`}
      </div>`;let a=e.phase==="out";return s`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${nt} breaths">
        ${Array.from({length:nt},(r,o)=>s`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${g(mr(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${g(br(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=nt?"right":"step"},calm(e,t,a){return e.picked=a,"step"},unpick(e){return e.picked=null,"step"},give(e){if(e.picked)return e.given=!0,e.target=e.picked,"right"}},drop(e,t,a,r){return r==="teddy"?this.act.give(e):void 0},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`The ${m(e.picked)} helps you feel calm. Teddy will tell your grown-up.`:"Three slow breaths. Well done."};var ia=(e,t)=>`${e} ${m(t)}${e===1||m(t).endsWith("s")?"":"s"}`,wr=e=>s`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>s`<i></i>`)}</span>`,na={id:"count",icon:S.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*43),c=Math.max(1,Math.min(10,Number(n)||3));return{target:n,n:c,thing:l.pick(e.things),pile:Math.min(12,Math.max(3,c+2+l.int(2))),moved:[]}},say:e=>`Teddy wants ${ia(e.n,e.thing)}. Put them on the plate, then ring the bell.`,model:e=>e.moved.length<e.n?`One more. Count with me: ${e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.n?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.n?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return s`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${g(re())}</div>
        <div class="speech count-speech">
          <b class="count-num">${e.n}</b> ${k(e.thing,{cls:"speech-thing"})}
          ${t.level>=3?wr(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?s`<span class="pile-gap" aria-hidden="true"></span>`:s`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${m(e.thing)}: put on the plate"
                >
                  ${k(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.moved.length}"
          >
            ${e.moved.map((a,r)=>s`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${m(e.thing)} ${r+1}: take it back"
                >
                  ${k(e.thing)}<span class="count-tag">${r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.moved.length),"step"},done(e,t){return e.moved.length===e.n?"right":(t.wrongId="plate",t.wrongSay=`That is ${e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},praise:e=>`${Array.from({length:e.n},(t,a)=>a+1).join(", ")}. Yes! ${ia(e.n,e.thing)} for Teddy. Thank you!`};var sa={id:"pairs",icon:S.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*47),c=Math.max(2,Math.min(8,Number(n)||3)),p=l.shuffle(e.pool).slice(0,c);return{target:n,cards:l.shuffle([...p,...p]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${m(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return s`<div class="pairs" style="--cols:${t}">
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return s`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?m(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${k(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=m(o),"step";let[i,n]=e.open;return e.cards[i]===e.cards[n]?(e.matched.push(i,n),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${m(o)}. A pair!`,"step")):(t.sayNow=`${m(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var ca={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function la(e){let t=ca[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var da={id:"pattern",icon:S.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=O(t,a,e,r,o),n=T(o+r*53),l=n.shuffle(Object.keys(ca)),c=[...new Set(i)],p=[...i].map(x=>l[c.indexOf(x)]),d=p.length===2?8:9,h=Array.from({length:d},(x,C)=>p[C%p.length]),f=[...new Set(p)],b=n.shuffle(t.child.calm?f:[...f,l.find(x=>!f.includes(x))]);return{target:i,beads:h,shown:d-2,options:b}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return s`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>s`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?s`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?g(la(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>s`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(la(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var pa={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},ha={happy:"Happy feels good. Let’s smile together!",sad:"When we are sad, a hug and a kind word help.",angry:"When we are angry, slow breaths help. Smell the flower, blow the candle.",scared:"When we are scared, holding a grown-up’s hand helps.",surprised:"Wow! A surprise can make us jump."};function xr(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var fa={id:"feel",icon:S.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*59),c=l.pick(z),[p,d]=l.pick(pa[n]||pa.happy),h=E(e,a,t.child).filter(x=>ke.includes(x)),f=(h.length>=3?h:ke).filter(x=>x!==n),b=l.shuffle([n,...l.shuffle(f).slice(0,t.child.calm?1:2)]);return{target:n,friend:c,prop:p,story:d.replace("{n}",c.name),choices:b,answered:!1}},say:e=>`${e.story} How does ${e.friend.name} feel?`,model:e=>`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return s`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid">${g(U(e.friend,e.target))}</span>
        <span class="feel-prop">${k(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      <p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
      <div class="feel-choices">
        ${e.choices.map(a=>s`<button
              class="feel-choice ${t.wrongId===a?"nope":""} ${e.answered&&a===e.target?"chosen":""}"
              data-act="feeling"
              data-arg="${a}"
            >
              ${g(xr(a))}<b>${a}</b>
            </button>`)}
      </div>
      ${e.answered?s`<p class="feel-help" role="status">${ha[e.target]}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,"right")}},praise:e=>`Yes. ${e.friend.name} feels ${e.target}. ${ha[e.target]}`};var Te={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},ua={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},ga='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',pe=e=>{var t;return((t=z.find(a=>a.id===e))==null?void 0:t.name)||e},ma={id:"catch",icon:S.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=O(t,a,e,r,o,i.bag);i.bag.push(n);let l=T(o+r*61),c=t.child.calm?l.shuffle([n,...l.shuffle(z.map(p=>p.id).filter(p=>p!==n)).slice(0,3)]):z.map(p=>p.id);return{target:n,clue:e.variant==="clue",friends:c,caught:null}},say:e=>e.clue?`Throw the ball to the friend ${Te[e.target]}.`:`Throw the ball to ${pe(e.target)}.`,model:e=>`Here is ${pe(e.target)}. ${e.clue?pe(e.target)+" "+Te[e.target].replace("who ","")+".":""}`,cue:e=>`[data-act="throw"][data-arg="${e.target}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught);return s`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${e.clue?s`Throw the ball to the friend <b>${Te[e.target]}</b>.`:s`Throw the ball to <b>${pe(e.target)}</b>.`}
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((o,i)=>{let n=z.find(l=>l.id===o);return s`<button
            class="ring-kid ${t.wrongId===o?"nope":""} ${e.caught===o?"caught":""}"
            style="--i:${i}"
            data-act="throw"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${n.name}"
          >
            ${g(U(n))}<span class="kid-name">${n.name}</span>
          </button>`})}
        ${e.caught?s`<span class="catch-ball flown" style="--i:${r}" aria-hidden="true">${g(ga)}</span>`:s`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${g(ga)}
            </button>`}
      </div>
      ${e.caught?s`<p class="feel-help" role="status">${ua[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){if(!e.caught)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${pe(a)}.`,"wrong"):(e.caught=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${pe(e.target)} caught it! ${ua[e.target]}`};var Y={find:Kt,sort:_t,sequence:Xt,build:Jt,place:ea,spy:ta,ask:ra,calm:oa,count:na,pairs:sa,pattern:da,feel:fa,catch:ma};var yr=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function kr(e){let t=e.course.goals.map(M);return s`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${g(U(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p><b>${e.name}’s course:</b> ${e.course.title}</p>
      <ul class="offer-steps" aria-label="In ${e.name}’s course">
        ${t.map(a=>s`<li>
              <span class="offer-icon" aria-hidden="true">${g(Y[a.template].icon)}</span
              >${a.activity}
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">▶ Play with ${e.name}</button>
  </div>`}var vr='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function st(){let e=new Set,t=null,a=z[Math.floor(Math.random()*z.length)].id,r=null,o=null;function i(d){let h=d.closest(".ring").getBoundingClientRect(),f=d.getBoundingClientRect();return{x:f.left-h.left+f.width/2,y:f.top-h.top+f.height*.6}}function n(d,h){d.style.left=h.x+"px",d.style.top=h.y+"px"}function l(d,h){return d.querySelector(`.ring-kid[data-arg="${h}"]`)}function c(d,h){let f=d.closest(".ring"),b=f.querySelector(".ball"),x=l(f,a),C=d.dataset.arg;if(!b||!x)return h();r==null||r.finish();let Z=i(x),W=i(d),oe=Math.max(40,Math.hypot(W.x-Z.x,W.y-Z.y)*.45);if(a=C,J()||x===d)return n(b,W),x===d&&!J()&&b.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),h();let se={x:(Z.x+W.x)/2,y:Math.min(Z.y,W.y)-oe};r=b.animate([{left:Z.x+"px",top:Z.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:se.x+"px",top:se.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:W.x+"px",top:W.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(b,W),r.onfinish=()=>{r=null,Q.pop(),h()}}function p(d,h){if(J())return;let f=0,b=()=>{if(!d.isConnected||f++>=z.length)return;let x=l(d,z[(h+f)%z.length].id);c(x,()=>setTimeout(b,60))};b()}return{title:"Welcome",render(){let{child:d}=j(),h=d.name?`Hi, ${d.name}!`:"Hello, friend!";return s`<section class="entrance">
        ${g(yr)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="grown-btn ${d.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> ${d.setUp?"Grown-ups":"Grown-ups: set up"}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${h}</h1>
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
            ${z.map((f,b)=>s`<button
                  class="ring-kid"
                  style="--i:${b}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="Say hello to ${f.name}"
                >
                  ${g(U(f))}<span class="kid-name">${f.name}</span>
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
            <span class="ball" aria-hidden="true">${g(vr)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their course. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(d,h){let f=z.find(x=>x.id===d),b=z.indexOf(f);if(e.add(d),h.closest(".circle-wrap").querySelector(".entrance-offer").innerHTML=String(kr(f)),c(h,()=>{Q.note(b+1),h.classList.remove("hello-anim"),h.offsetWidth,h.classList.add("hello-anim","met")}),e.size===z.length){e.clear();let x=h.closest(".ring"),C=x.querySelector(".kid-bubble");C.textContent="Everyone is here! We are all different, and we all play together!",C.hidden=!1,clearTimeout(t),t=setTimeout(()=>C.hidden=!0,5200),setTimeout(()=>{x.isConnected&&(x.classList.add("party"),Q.finish(),p(x,b))},800),setTimeout(()=>x.classList.remove("party"),5200),P("Everyone is here! We are all different, and we all play together!")}else P(`${f.hello} ${f.offer}`)},play(){Q.right(),location.hash="#/play"},withKid(d){Q.right(),location.hash="#/with/"+d},grown(){location.hash=j().child.setUp?"#/grown/today":"#/setup"}},mounted(d){let h=d.querySelector(".ring"),f=h==null?void 0:h.querySelector(".ball");if(!f)return;let b=()=>n(f,i(l(h,a)));b(),o=new ResizeObserver(b),o.observe(h)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var Me=["On their own","Glow","Point","Show"];function ba(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function wa(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),n=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=n.left-i.left+n.width/2+"px",l.style.top=n.top-i.top+n.height*.6+"px",e.append(l)}}var xa=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function ya(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${xa[t%xa.length]}"><span></span></button>`}var R={bubbles:{id:"bubbles",name:"Bubbles",icon:S.bubbles,intro:"Pop the bubbles!",view(){let e=T(Date.now());return s`<div
        class="reward bubbles ${J()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${g(Array.from({length:12},(t,a)=>ya(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,Q.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=T(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=ya(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:S.music,intro:"Tap your friends to make music!",view(){return s`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${z.map((e,t)=>s`<button
                class="ring-kid"
                style="--i:${t}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} sings a note"
              >
                ${g(U(e))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`)}
          <div class="ring-centre"><span class="music-icon">${g(S.music)}</span></div>
        </div>
      </div>`},note(e){let t=Number(e.dataset.arg);Q.note(t+2),e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}}};var lt=e=>location.hash=e;function ka(e,t){let a=V();return t&&a[ae(t)]?P(t):P(e)}function Le({tryGoal:e=null,kid:t=null}={}){let a=j(),r=!e&&t&&z.find(u=>u.id===t)||null,o=e?Vt(e):r?Ft(a,r.course.goals):Wt(a),i=(a.child.rewards||[]).filter(u=>R[u]),n=e||r||i.length<2?"task":"choose";!e&&i.length&&n==="task"&&(o.reward=i[(o.seed??Date.now())%i.length]||i[0]);let l=null,c=null,p=!1,d=!1,h=!0,f=null,b=()=>o.activities[o.index],x=()=>M(b().goalId),C=()=>Y[x().template],Z=()=>j().goals.find(u=>u.id===b().goalId)||{id:b().goalId,targets:null,learned:[]};function W(){let u=b(),w=x();l=C().make({goal:w,state:j(),entry:Z(),round:u.done,seed:u.seed,activity:u});let v=ba(j(),w.id,l.target);c={level:v,used:v,wrong:0,wrongId:null,wrongSay:"",done:!1},p=!1}function oe(){!l||d||ka(C().say(l,c),C().id==="find"&&!l.letter?l.target:null)}function se(){n="task",W(),y(!0),oe()}function Ha(u){if(e)return;let w=x();B(v=>{v.trials.push({t:Date.now(),g:w.id,x:String(l.target??""),ok:u,p:c.used,w:c.wrong})})}let ht=null;function Ae(u){let w=f==null?void 0:f.querySelector(".stage");if(!w||!u)return;let v=w.querySelector(".say-caption");v||(v=document.createElement("p"),v.className="say-caption",v.setAttribute("aria-hidden","true"),w.append(v)),v.textContent=u,v.classList.remove("gone"),clearTimeout(ht),ht=setTimeout(()=>v.classList.add("gone"),4500)}async function ft(u){var v,G,K;if(!u||!c||c.done)return;let w=C();if(u==="say"){y(),oe();return}if(u==="step"){Q.tap(),c.wrongId=null,y();let N=c.sayNow||((v=w.stepSay)==null?void 0:v.call(w,l,c));c.sayNow=null,N&&(Ae(N),P(N));return}if(u==="miss"){c.wrong++,Q.again(),y();let N=c.sayNow;c.sayNow=null,N&&(Ae(N),P(N));return}if(u==="wrong"){c.wrong++,Q.again(),c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),y();let N=c.wrongSay||"Not that one.";c.wrongSay="",Ae(N),await P(c.level>=3?`${N} ${w.model(l,c)}`:`${N} ${w.say(l,c)}`);return}if(u==="right"){c.done=!0,c.wrongId=null,p=!0,(G=w.after)==null||G.call(w,l,c,b()),Ha(!0),b().done++,Q.right(),y(),(K=f==null?void 0:f.querySelector(".stage"))==null||K.classList.add("cheer");let N=c.sayNow;if(c.sayNow=null,Ae(N?`${N} ${w.praise(l)}`:w.praise(l)),N&&await P(N),await ka(w.praise(l),V()[ae("well done")]?"well done":null),await Rt(J()?300:700),!h)return;Oa()}}function Oa(){let u=b();if(u.done<u.trials){W(),y(),oe();return}if(Q.token(),o.index++,o.index<o.activities.length){n="between",y(!0),P(`Next: ${x().activity}.`),setTimeout(()=>h&&n==="between"&&!d&&se(),J()?1200:2200);return}Na()}function Na(){if(e||!o.reward)return ut();n="reward",y(!0),Q.finish(),P(`All done! Now it’s time for ${R[o.reward].name.toLowerCase()}. ${R[o.reward].intro}`)}function ut(){n="end",e||B(w=>{w.sessions.push({t:Date.now(),n:o.activities.filter(v=>v.done>=v.trials).length,of:o.activities.length,r:o.reward,...r?{k:r.id}:{}})}),y(!0),Q.finish();let u=j().child.name;P(e?"Finished.":`You did it${u?", "+u:""}! Well done!${r?` Thank you for playing with ${r.name}.`:""}`)}function Ba(){let u=o.activities.slice(0,o.index+1);!e&&u.some(w=>w.done)&&B(w=>{w.sessions.push({t:Date.now(),n:o.activities.filter(v=>v.done>=v.trials).length,of:o.activities.length,r:null,stopped:!0})}),lt(e?"#/grown/library":"#/")}function We(){let u=o.activities.map((w,v)=>{let G=M(w.goalId),K=v<o.index?"done":v===o.index&&n!=="reward"&&n!=="end"?"now":"later";return s`<li
        class="sched ${K}"
        aria-label="${G.activity}${K==="done"?", done":K==="now"?", now":""}"
      >
        <span class="sched-icon">${g(K==="done"?S.done:Y[G.template].icon)}</span
        ><span class="sched-name">${G.activity}</span>
      </li>`});return o.reward&&u.push(s`<li
          class="sched reward-step ${n==="reward"?"now":"later"}"
          aria-label="Then: ${R[o.reward].name}"
        >
          <span class="sched-icon">${g(R[o.reward].icon)}</span
          ><span class="sched-name">${R[o.reward].name}</span>
        </li>`),s`<ol class="schedule" aria-label="Today’s plan">
      ${u}
    </ol>`}function Pa(){let u=b();return u?s`<div class="tokens" role="img" aria-label="${u.done} of ${u.trials} stars">
      ${Array.from({length:u.trials},(w,v)=>s`<span class="token ${v<u.done?"got":""} ${v===u.done-1&&(c!=null&&c.done)?"new":""}"
            >${g(ot(v<u.done))}</span
          >`)}
    </div>`:""}function Qa(){return s`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${o.activities.map(u=>{let w=M(u.goalId);return s`<li>
            <span class="choose-game-icon" aria-hidden="true">${g(Y[w.template].icon)}</span
            >${w.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${i.map(u=>s`<button class="reward-choice" data-act="reward" data-arg="${u}">
              ${g(R[u].icon)}<b>${R[u].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function Ra(){let u=x();return s`<section class="play between scan-zone">
      ${We()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${g(Y[u.template].icon)}</span>
        <h1 tabindex="-1">${u.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function qa(){let u=x(),w=C();return s`<section class="play task scan-zone" data-template="${w.id}">
      <header class="play-top">
        ${r?s`<span class="buddy ${c.done?"cheer":""}" aria-label="Playing with ${r.name}"
              >${g(U(r))}<b>${r.name}</b></span
            >`:""}
        ${e?s`<p class="trying">Trying: <b>${u.activity}</b> (not saved to progress)</p>`:We()}${Pa()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${u.activity}</h1>
      <div class="stage ${c.done?"cheer":""}" data-help="${c.level}">
        ${w.view(l,c,b(),u)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${c.level>=3||c.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again"><span aria-hidden="true">🔊</span> Say again</button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${c.level?s`<span class="help-level" aria-live="polite">Help: ${Me[c.level]}</span>`:""}
      </footer>
      ${d?Da():""}
    </section>`}function Da(){return s`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function Wa(){return s`<section class="play reward-screen scan-zone">
      ${We()}
      <h1 tabindex="-1">${R[o.reward].intro}</h1>
      ${R[o.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function Fa(){let u=j().child.name,w=o.activities.reduce((v,G)=>v+G.done,0);return s`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${z.map((v,G)=>s`<span class="end-kid" style="--i:${G}">${g(U(v))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${u?", "+u:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${w} stars">
        ${Array.from({length:Math.min(w,12)},()=>g(ot(!0)))}
      </p>
      <div class="end-actions">
        ${e?s`<button class="big-btn go" data-act="library">Back to the library</button>`:s`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return n==="task"?x().activity:"Play"},render(){return n==="choose"?Qa():n==="between"?Ra():n==="reward"?Wa():n==="end"?Fa():(l||W(),qa())},mounted(u){f=u,n==="task"&&c&&!c.done&&wa(u.querySelector(".stage"),C().cue(l,c),c.level)},unmount(){h=!1,Ne()},on:new Proxy({reward(u){o.reward=u,Q.tap(),P(`${R[u].name} at the end. Let’s play!`),se()},startNext(){se()},help(){!c||c.done||(c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),y(),c.level>=3&&P(C().model(l,c)))},again(){oe()},pause(){d=!0,Ne(),y()},resume(){d=!1,y(),oe()},stop(){Ba()},pop(u,w){R.bubbles.pop(w,f)},note(u,w){R.music.note(w)},allDone(){ut()},home(){lt("#/")},library(){lt("#/grown/library")},"again-session"(){_(Le({kid:t}))}},{get(u,w){return w in u?u[w]:(v,G)=>{var N;if(n!=="task"||p||d||!l)return;let K=(N=C().act)==null?void 0:N[w];K&&ft(K.call(C().act,l,c,v,b(),x()))}}}),drop(u,w){n!=="task"||p||d||!l||!C().drop||ft(C().drop(l,c,u,w,b(),x()))}}}var va=e=>e.ok&&e.p===0&&e.w===0;function Be(e,t){let a=M(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:E(a,t,e.child)).map(i=>{var f;let n=r.filter(b=>b.x===i),l=n.slice(-5),c=l.filter(va).length,p=n.slice(-3),d=(f=t.learned)==null?void 0:f.includes(i),h=!d&&p.length===3&&p.every(va);return{target:i,tries:n.length,lastFive:l.length,ownOfLastFive:c,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:d?"learned":h?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function $a(e,t=14,a=null){let r=[],o=new Date;for(let n=t-1;n>=0;n--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-n);r.push({day:Je(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let l=new Date(n.t),c=Je(l.getTime()-l.getTimezoneOffset()*6e4),p=i.get(c);p&&p.levels[Math.max(0,Math.min(3,n.p|0))]++}return r}function Sa(e){let t=[];for(let a of e.goals.filter(r=>r.on&&M(r.id))){let r=M(a.id),i=Be(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let n=e.trials.filter(l=>l.g===a.id).slice(-9);n.length>=9&&n.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Ta=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],La=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Aa=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],za=["On their own","With a glow","With pointing","Shown the answer"],Re=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",ct=(e,t)=>e.goals.find(a=>a.id===t),$r=e=>be.find(t=>t.id===e.area);function Sr(e){switch(e.template){case"sort":return Object.keys(ue).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(me);case"spy":return Object.keys(ge);case"build":return ze;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return ke;case"catch":return z.map(t=>t.id);case"sequence":return e.variant==="memory"?["2","3","4"]:Object.keys(le);case"find":return e.variant==="letter"?ee:null;default:return null}}function De(e,t){var a;if(e.template==="sort")return t.split("|").map(r=>{var o;return((o=ue[r])==null?void 0:o.name)||r}).join(" / ");if(e.template==="place")return me[t]||t;if(e.template==="sequence")return e.variant==="memory"?`${t} pictures`:((a=le[t])==null?void 0:a.name)||t;if(e.variant==="letter")return`${t} (${Ce[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let r=z.find(o=>o.id===t);return e.variant==="clue"?`${(r==null?void 0:r.name)||t} (${Te[t]})`:(r==null?void 0:r.name)||t}return m(t)}var Qe=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function qe(e="today"){Ta.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=j();return s`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?s` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Ta.map(([o,i])=>s`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?s`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${Tr()} ${t.message?s`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Lr[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...Ca(t),field(r,o){let i=o.dataset.key;B(n=>{n.child[i]=o.type==="range"||i==="activities"?Number(r):r}),y()},check(r,o){B(i=>{i.child[o.dataset.key]=!!r}),y()},progressGoal(r){t.progressGoal=r||null,y()},query(r){t.query=r,y()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{vt(i),t.message="Practice file restored."}catch(n){t.message=n.message||"That file could not be read."}y()})},photo(r,o){let i=r==null?void 0:r[0];i&&Mr(i).then(n=>{ye($e(o.dataset.target),n),t.message="Photo saved on this device.",y()})}}}}function Tr(){var t;let e=yt();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":s`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function Ca(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(n=>n.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){B(o=>{let i=a(o,r);i.on=!i.on}),y()},openTarget(r){e.open=e.open===r?null:r,y()},addTarget(r){let[o,i]=r.split("::");B(n=>{var d;let l=a(n,o),c=M(o),p=(d=l.targets)!=null&&d.length?l.targets:[...E(c,null,n.child)];p.includes(i)||p.push(i),l.targets=p}),e.query="",y()},removeTarget(r){let[o,i]=r.split("::");B(n=>{var d;let l=a(n,o),c=M(o),p=((d=l.targets)!=null&&d.length?l.targets:[...E(c,null,n.child)]).filter(h=>h!==i);l.targets=p.length?p:null}),e.open=null,y()},resetTargets(r){B(o=>{a(o,r).targets=null}),y()},learned(r){let[o,i]=r.split("::");B(n=>{let l=a(n,o);l.learned=t(l.learned||[],i)}),y()},real(r){B(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),y()},removePhoto(r){ye($e(r),null),y()},async rec(r){e.recording=r,y();try{let o=await Pt(3);ye(ae(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,y()},listen(r){P(r,{force:!0})},unrecord(r){ye(ae(r),null),y()},access(r){B(o=>{o.child.access=r}),y()},helpStyle(r){B(o=>{o.child.help=r}),y()},reward(r){B(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),y()},letter(r){B(o=>{o.child.taught=ee.filter(i=>t(o.child.taught,r).includes(i))}),y()},exportFile(){let r=new Blob([kt()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",y()},askReset(){e.confirmReset=!e.confirmReset,y()},reset(){xt(),e.confirmReset=!1,e.message="Everything was cleared from this device.",y()},print(){window.print()},tryVoice(){P("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function Mr(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),n=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-n)/2,(o.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var Lr={today(e){let t=at(e),a=e.sessions.slice(-1)[0],r=Sa(e),o=e.trials.filter(n=>n.g==="calm-choose").slice(-1)[0],i=e.trials.filter(n=>new Date(n.t).toDateString()===new Date().toDateString()).length;return s` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(n=>{var l;return(l=R[n])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(n=>{let l=M(n.id);return s`<li>
              <span class="plan-icon">${g(Y[l.template].icon)}</span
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
                ${k(o.x)} Last calm choice: <b>${m(o.x)}</b> (${Re(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(n=>s`<li><b>${M(n.id).activity}:</b> ${M(n.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?s`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(n=>s`<li class="tip-${n.kind}">${n.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=V(),o=["well done","try again","lets play"];return s` <div class="card">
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
          ${La.map(([i,n,l])=>s`<button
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
          ${Object.values(R).map(i=>s`<button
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
        ${Ar(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Bt()?"":s`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>Ea(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${ee.map(i=>s`<button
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
      ${be.map(a=>{let r=te.filter(o=>o.area===a.id);return s`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>zr(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=$a(e,14,a),o=e.goals.filter(i=>M(i.id)&&e.trials.some(n=>n.g===i.id));return s` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${te.map(i=>s`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${jr(r)}
        <p class="legend">
          ${za.map((i,n)=>s`<span><i style="background:${Aa[n]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>Ir(e,i)):s`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return s` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${be.map(t=>s`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${te.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=ct(e,a.id))==null?void 0:o.on;return s`<article class="lib-card">
                  <span class="lib-icon">${g(Y[a.template].icon)}</span>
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
        ${Me.map((e,t)=>s`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function Ar(e){let t=Xe();if(!t.length)return"";let a=Nt();return s`<label class="field"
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
    </p>`}var Pe,Ma;try{(Ma=(Pe=globalThis.speechSynthesis)==null?void 0:Pe.addEventListener)==null||Ma.call(Pe,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&y()})}catch{}function Ea(e,t,a){let r=!!t[ae(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return s`<li class="rec-row">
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
  </li>`}function zr(e,t,a){var d,h;let r=ct(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((d=r.targets)!=null&&d.length),i=E(a,r,e.child),n=new Map(Be(e,r).map(f=>[f.target,f])),l=Sr(a),c=V(),p=(h=t.open)!=null&&h.startsWith(a.id+"::")?t.open.split("::")[1]:null;return s`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${g(Y[a.template].icon)}</span>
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
              ${i.map(f=>{var C;let b=n.get(f),x=(C=r.learned)==null?void 0:C.includes(f);return s`<button
                  class="chip target ${x?"learned":""} ${(b==null?void 0:b.status)==="ready"?"ready":""} ${p===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(p===f)}"
                >
                  ${x?"★ ":""}${De(a,f)}${Se(f)&&Qe(a)?" 📷":""}${c[ae(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${p?Cr(e,t,a,r,p,n.get(p)):""}
            ${Er(t,a,i,l)}
          </div>`}
  </article>`}function Cr(e,t,a,r,o,i){var p;let n=(p=r.learned)==null?void 0:p.includes(o),l=`${a.id}::${o}`,c=V();return s`<div class="target-panel">
    ${Qe(a)&&tt(o)?s`<div class="tp-pics">${k(o)}${Se(o)?k(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${De(a,o)}</h4>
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
        ${Qe(a)&&tt(o)?s`<label class="soft-btn file-btn"
                >📷 ${Se(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${Se(o)?s`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${Qe(a)?Ea(o,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Er(e,t,a,r){if(r){let i=r.filter(n=>!a.includes(n));return i.length?s`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(n=>s`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${De(t,n)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?Dt(e.query,18).filter(i=>!a.includes(i)):[];return s`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
            ${k(i)}<span>${m(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?s`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function jr(e){let o=Math.max(4,...e.map(p=>p.levels.reduce((d,h)=>d+h,0))),i=(640-28*2)/e.length,n=e.map((p,d)=>{let h=172,f=28+d*i+i*.18,b=p.levels.map((C,Z)=>{if(!C)return"";let W=C/o*(200-28*2);return h-=W,`<rect x="${f.toFixed(1)}" y="${h.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${W.toFixed(1)}" fill="${Aa[Z]}"><title>${p.date.toLocaleDateString()}: ${C} ${za[Z].toLowerCase()}</title></rect>`}).join(""),x=d%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${p.date.getDate()}</text>`:"";return b+x}).join(""),l=e.reduce((p,d)=>p+d.levels.reduce((h,f)=>h+f,0),0),c=e.reduce((p,d)=>p+d.levels[0],0);return s`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${g(n)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Ir(e,t){let a=M(t.id),r=Be(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return s`<div class="card progress-goal" style="--area:${$r(a).colour}">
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
                <th scope="row">${De(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":Me[i.lastHelp]}</td>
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
  </div>`}function ja(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=j(),o=r.child,i=[()=>s`<p>This helps the app talk to your child. It stays on this device.</p>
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
              ${La.map(([n,l,c])=>s`<button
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
            ${be.map(n=>s`<fieldset class="area-pick" style="--area:${n.colour}">
                  <legend>${n.name}</legend>
                  ${te.filter(l=>l.area===n.id).map(l=>{var p;let c=!!((p=ct(r,l.id))!=null&&p.on);return s`<button
                      class="pick-goal ${c?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!c)}"
                    >
                      <span class="pg-icon">${g(Y[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>s`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(R).map(n=>s`<button
                    class="reward-choice ${o.rewards.includes(n.id)?"on":""}"
                    data-act="reward"
                    data-arg="${n.id}"
                    aria-pressed="${String(!!o.rewards.includes(n.id))}"
                  >
                    ${g(n.icon)}<b>${n.name}</b>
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
      </section>`},on:{...Ca({}),field:qe().on.field,check:qe().on.check,next(){e++,y(!0)},back(){e--,y(!0)},finish(){B(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function Ia(e){let t=T(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(s`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(d=>s`<button class="gate-answer" data-n="${d}">${d}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var d;n.remove(),document.removeEventListener("keydown",p,!0),(d=l==null?void 0:l.focus)==null||d.call(l)},p=d=>d.key==="Escape"&&c();n.addEventListener("click",d=>{let h=d.target.closest("button");if(!h&&d.target===n)return c();if(h){if(h.classList.contains("gate-cancel"))return c();Number(h.dataset.n)===o?(c(),e()):(h.classList.add("nope"),h.disabled=!0)}}),document.addEventListener("keydown",p,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}function Hr(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var dt=!1;function pt(){if(Hr())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=j().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!dt){_(st()),history.replaceState(null,"","#/"),Ia(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),dt=!0,pt()});return}if(e==="play")return _(Le());if(e==="with"&&z.some(o=>o.id===t))return _(Le({kid:t}));if(e==="try"&&M(t))return _(Le({tryGoal:t}));if(e==="grown")return dt=!0,_(qe(t||"today"));if(e==="setup")return _(ja());_(st())}document.documentElement.dataset.access=j().child.access;$t(document.getElementById("root"));addEventListener("hashchange",pt);pt();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
