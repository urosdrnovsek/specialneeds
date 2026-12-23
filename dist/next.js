(()=>{var j={sl:"40584a6176",de:"ba2fd4623d",fr:"44cf00a572",es:"98f62cc6db",ro:"d18483cec1",sk:"c36ca51b34",hr:"b7e1ebde23"};var Sm={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ca=e=>String(e??"").replace(/[&<>"']/g,t=>Sm[t]),_t=class{constructor(t){this.text=t}toString(){return this.text}},b=e=>new _t(String(e));function Qr(e){return e==null||e===!1?"":e instanceof _t?e.text:Array.isArray(e)?e.map(Qr).join(""):ca(e)}function l(e,...t){let a=e[0];for(let o=0;o<t.length;o++)a+=Qr(t[o])+e[o+1];return new _t(a)}var qr=(e,t=document)=>[...t.querySelectorAll(e)];var jp={...typeof j<"u"?j:{},...globalThis.__testLocales||{}},Wn=[{code:"sl",name:"Slovenščina",voice:"sl-SI",tts:!1},{code:"en",name:"English",voice:"en-GB"},{code:"de",name:"Deutsch",voice:"de-DE"},{code:"fr",name:"Français",voice:"fr-FR"},{code:"es",name:"Español",voice:"es-ES"},{code:"ro",name:"Română",voice:"ro-RO",tts:!1},{code:"sk",name:"Slovenčina",voice:"sk-SK",tts:!1},{code:"hr",name:"Hrvatski",voice:"hr-HR",tts:!1}],qo=Wn.filter(e=>e.code==="en"||jp[e.code]),Ro=e=>qo.some(t=>t.code===e),ot="en",Qo={},Ap={},Ip={},Ki={},Pn=null,Bn=null,En=new Set,De=()=>ot,Dr=(e=ot)=>Wn.find(t=>t.code===e)||Wn[1],Ba=(e=ot)=>Dr(e).tts!==!1,Yr=()=>"privacy.html?lang="+ot,ve=()=>ot==="en";function Np(e){var i,s,n,d,p,c;let t=(s=/[?&]lang=([a-z]{2})\b/.exec(((i=globalThis.location)==null?void 0:i.search)||""))==null?void 0:s[1];if(t&&Ro(t))return t;if(e&&Ro(e))return e;let a=(d=(n=globalThis.document)==null?void 0:n.documentElement)==null?void 0:d.lang;if(a&&a!=="en"&&Ro(a))return a;let o=((p=globalThis.navigator)==null?void 0:p.languages)||[((c=globalThis.navigator)==null?void 0:c.language)||""];for(let h of o){let g=String(h).slice(0,2).toLowerCase();if(Ro(g))return g}return"en"}function Fr(e,t){if(!t)return e;let a=!1,i=String(e).split(/\{(\w+)\}/).map((s,n)=>{if(n%2===0)return s;let d=t[s];return d===void 0?"{"+s+"}":((d instanceof _t||Array.isArray(d))&&(a=!0),d)});return a?new _t(i.map((s,n)=>n%2===0?ca(s):Qr(s)).join("")):i.map((s,n)=>n%2&&(s===null||s===!1)?"":s).join("")}var Mm=/^((?:\s*<[^>]*>)*\s*)([^<>]*?)((?:\s*<\/\w+>)*\s*)$/;function zm(e,t){let a=Mm.exec(e instanceof _t?Qr(e):String(e??""));if(!a)return null;let o=a[2].replace(/\u00ad/g,""),i=Ki[o]||Ki[o.toLowerCase()]||Ki[o.slice(0,1).toLowerCase()+o.slice(1)],s=t==="Word"?o:i==null?void 0:i[t[0].toLowerCase()+t.slice(1)];return s?(t[0]!==t[0].toLowerCase()&&(s=s[0].toUpperCase()+s.slice(1)),e instanceof _t?new _t(a[1]+ca(s)+a[3]):a[1]+s+a[3]):null}function Lp(e,t){let a=Ip[e];if(!a)return null;let o={...t},i=!0,s=a.replace(/\{(\w+):(\w+)\}/g,(n,d,p)=>{let c=zm(o[d],p);return c===null&&(i=!1,Pn==null||Pn(e,p,o[d])),o[d+"_"+p]=c,"{"+d+"_"+p+"}"});return i?Fr(s,o):null}function r(e,t){if(Array.isArray(e)&&e.raw){let o=e,i=[...arguments].slice(1),s=o.reduce((n,d,p)=>n+d+(p<i.length?"{"+p+"}":""),"");return Lp(s,i)??Fr(Qo[s]??s,Object.assign({},i))}let a=Qo[e];return Lp(e,t)??Fr(typeof a=="string"?a:e,t)}var Eo=null;function Cp(e){if(ot==="en"||typeof e!="string")return e;if(!Eo){Eo=new Map;for(let[t,a]of Object.entries(Qo))typeof a=="string"&&!Eo.has(a)&&Eo.set(a,t)}return Eo.get(e)??e}var Ye=e=>!e||ot==="de"?e||"":e[0].toLowerCase()+e.slice(1),z=e=>e;function E(e,t,a,o={}){let i={n:e,...o},s=Qo[a];if(s&&typeof s=="object"){Bn||(Bn=new Intl.PluralRules(ot));let n=Bn.select(e);return Fr(s[n]??s.other,i)}return Fr(e===1?t:a,i)}var ao=(e,t)=>Ap[e]||t,Lm=e=>typeof e=="string"&&new RegExp("\\p{L}{2}","u").test(e)&&!/[<>=\\]|^\s*[.#\[]|^M[\d.-]|https?:/.test(e)&&!/[{}]/.test(e.replace(/\{\w+\}/g,""))&&!/^[a-z]+[A-Z]\w*$/.test(e)&&(!/^[a-z0-9][a-z0-9-]*(\s[a-z0-9][a-z0-9-]*)*$/.test(e.trim())||/\s/.test(e.trim())&&(jm.test(e)||/^[a-z]+( [a-z]+)+$/.test(e.trim()))),jm=new RegExp("(?<![\\w-])(the|a|an|to|of|in|on|under|behind|next|and|or|is|are|it|my|your|his|her|their|with|for|at|up|out|into|from|by|not|no|me|you|we|they|this|that|some|more|one|two|three)(?![\\w-])"),Am=["name","one","many","title","label","word","text","the","noun"],Op=[];function Pp(e){let{table:t,fields:a,originals:o,skip:i}=e;if(i===!0)return;let s=(d,p)=>{if(Array.isArray(d))d.forEach((c,h)=>n(d,h,c,p));else if(d&&typeof d=="object"){if(typeof i=="function"&&i(d))return;for(let c of Object.keys(d))n(d,c,d[c],p)}},n=(d,p,c,h)=>{var u;let g=typeof p=="number"?h:p,f=((u=o.get(d))==null?void 0:u[p])??c;if(typeof f=="string"){if(a==="*"?!Lm(f)&&!Am.includes(g):!a.includes(g)&&!(typeof p=="number"&&a.includes("#"+p)))return;o.has(d)||o.set(d,{});let m=o.get(d);p in m||(m[p]=f);let w=m[p],v=Qo[w];d[p]=typeof v=="string"?v:w}else f&&typeof f=="object"&&s(f,g)};s(t,"")}function y(e,t,{skip:a}={}){let o={table:e,fields:t,skip:a,originals:new WeakMap};return typeof __I18N_EXTRACT__<"u"&&(o.stack=new Error().stack),Op.push(o),ot!=="en"&&Pp(o),e}function Xi(e){return En.add(e),()=>En.delete(e)}function Hn(e,t={}){ot=Ro(e)?e:"en",Qo=ot==="en"?{}:t.texts||{},Ap=ot==="en"?{}:t.words||{},Ip=ot==="en"?{}:t.natural||{},Ki=ot==="en"?{}:t.forms||{},Bn=null,Eo=null;for(let a of Op)Pp(a);try{document.documentElement.lang=ot}catch{}for(let a of En)a(ot)}async function Ji(e){if(!Ro(e)||e==="en")return Hn("en"),!0;try{let t=jp[e],a=await fetch(`locales/${e}.json${t?"?v="+t:""}`);if(!a.ok)throw Error(a.status);return Hn(e,await a.json()),!0}catch{return Hn("en"),!1}}var $a=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"Explorer games with their own look, plus harder versions of the others"},{id:"8-12",name:"8–12",about:"Mission lab games with their own look, plus harder versions of the others"}];function se(e={}){if($a.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var R=e=>$a.findIndex(t=>t.id===se(e));y($a,["about"]);var Hp=(e,t)=>({choices:3,trials:3,band:e,...t}),Ea=e=>Hp("5-8",e),Ra=e=>Hp("8-12",e),es=[Ea({id:"backpack-hunt",area:"focus",template:"scout",title:"Looks carefully for shapes (5–8)",activity:"Explorer’s backpack",why:"Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.",how:"Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”",away:"Hide three things in a room and give a list of drawn outlines to find them.",evidence:"Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.",targets:["camp","beach","jungle","attic"]}),Ea({id:"build-plan",area:"focus",template:"raft",title:"Follows a picture plan (5–8)",activity:"Build it, step by step",why:"Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.",how:"Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.",away:"Use a picture plan for a real job: making a sandwich, building a model, getting dressed.",evidence:"Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.",targets:["raft","treehouse","kart"]}),Ea({id:"worry-jars",area:"calm",template:"worries",title:"Sorts worries: act or let go (5–8)",activity:"Worry jars",why:"Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.",how:"Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.",away:"Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”",evidence:"Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["homework","rain","jumper","bus","test","dino","laces"]}),Ea({id:"comic-chat",area:"feel",template:"comic",title:"Stays on topic in a chat (5–8)",activity:"Comic chat",why:"Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.",how:"Read the comic aloud together and act it out. Ask: “How does the friend feel now?”",away:"Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.",evidence:"Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).",targets:["puppy","seaside","match","dragon","tooth"],trials:2}),Ea({id:"market-stall",area:"talk",template:"stall",title:"Asks with describing words (5–8)",activity:"Market stall",why:"Builds a request with size, colour and later number words, and gets exactly what the words say from the stall keeper. In My choice the child asks for the one they want and checks what Teddy brought; in Match the order they ask for what a friend wants.",how:"Offer two real objects. Wait for the child to point, sign, speak or use their communication device. Give them the one they chose. In the game, read the finished request aloud together; the child can answer with their usual way of communicating, and a grown-up may tap the tiles for them.",away:"Play shop with real things that differ in size and colour. Hand over exactly what is asked for, however it is asked (pointing, signing, a device or speech), and let the child change their mind.",evidence:"Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.",targets:["apple","ball","gift"]}),Ea({id:"coin-shop",area:"numbers",template:"coins",title:"Pays exact amounts up to 20 (5–8)",activity:"Coin shop",why:"Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.",how:"Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”",away:"Use real coins to pay for small things, or play shop at home with price tags.",evidence:"Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.",targets:["7","9","12","13","15","18","20"]}),Ea({id:"treasure-map",area:"words",template:"map",title:"Understands left, right, above, below, between (5–8)",activity:"Treasure map",why:"Follows a position clue on a map to dig up the treasure; wrong squares show just sand.",how:"Point to the landmark first, then talk through the clue: “The hut… left of the hut.”",away:"Hide a treat and give a clue: “It’s between the two cushions.”",evidence:"Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.",targets:["between","left","right","above","below"]}),Ea({id:"sound-bridge",area:"read",template:"bridge",title:"Spells words with sh, ch, ck, ng and blends (5–8)",activity:"Sound bridge",why:"Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.",how:"Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.",away:"Write the words on paper with a line for each sound; read them back together.",evidence:"Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.",targets:["ship","shell","chest","chips","flag","drum","tent","swing","duck","clock","brick","sled","bench","sock"]}),Ra({id:"signal-scan",area:"focus",template:"scanner",title:"Scans by a rule and checks (8–12)",activity:"Signal scanner",why:"Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.",how:"Ask the child to say the rule before starting, and to check before pressing the button.",away:"Use the same habit for homework: do it, then check it against the rule or the instructions.",evidence:"Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).",targets:["amber-triangle-up","teal-circle","pink-diamond","teal-triangle-down","amber-square","pink-triangle-up"]}),Ra({id:"day-planner",area:"focus",template:"planner",title:"Plans an afternoon (8–12)",activity:"Afternoon planner",why:"Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.",how:"Talk about which task is hardest to fit and place it first. Use real times from the child’s week.",away:"Plan a real afternoon on paper with the child, then check together how it went.",evidence:"Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.",targets:["football","swim","party","library"],trials:2}),Ra({id:"thought-detective",area:"calm",template:"detective",title:"Checks the evidence for a worried thought (8–12)",activity:"Thought detective",why:"Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.",how:"Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.",away:"When a worried thought comes up, ask: “What are the clues? Is there another explanation?”",evidence:"Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["wave","quiz","team","reply","frown"],trials:2}),Ra({id:"group-chat",area:"feel",template:"chat",title:"Replies kindly and includes others online (8–12)",activity:"Group chat",why:"Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.",how:"Talk about how messages can be read differently from how they were meant.",away:"If the child uses group chats, read some together and talk about replies that help.",evidence:"Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.",targets:["match","project","film","newkid"],trials:2}),Ra({id:"lost-desk",area:"talk",template:"lostdesk",title:"Describes precisely so a listener can find it (8–12)",activity:"Lost property desk",why:"Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.",how:"Ask: “Could anything else fit what you said?” Praise adding a detail.",away:"Play a describing game: describe one thing in a room until the other person can find it.",evidence:"Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).",targets:["bottle","backpack","cap"]}),Ra({id:"party-budget",area:"numbers",template:"budget",title:"Plans a party within a budget (8–12)",activity:"Party budget",why:"Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.",how:"Ask the child to estimate before adding up, then check with the till.",away:"Give a small real budget for a snack or a gift and plan it together.",evidence:"Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.",targets:["10","12","18"]}),Ra({id:"word-files",area:"words",template:"wordcase",title:"Works out new words from context (8–12)",activity:"Word detective files",why:"Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.",how:"Ask the child to point to the clue before choosing. Use the word again later in the day.",away:"When reading together, stop at a new word and look for clues in the sentence.",evidence:"Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.",targets:["narrow","exhausted","fragile","ancient","reluctant","soggy","furious","vanish"]}),Ra({id:"word-lab",area:"read",template:"wordlab",title:"Builds words with prefixes and suffixes (8–12)",activity:"Word lab",why:"Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.",how:"Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.",away:"Collect words with un-, re- or -less from books and sort them.",evidence:"Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.",targets:["unhappy","hopeless","careful","refill","preheat","misspell","disagree","kindness","fearless","reread","player","unhelpful"]})],ts={"5-8":es.filter(e=>e.band==="5-8").map(e=>e.id),"8-12":es.filter(e=>e.band==="8-12").map(e=>e.id)};var as=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],Bt="satpinmdgockeurhbfljvwxyz".split(""),os={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},ha={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},io={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},Fo={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},oo={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},ro={in:"in",on:"on",under:"under",next:"next to"},xt={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};y(io,["name","#1"]);y(Fo,["name"]);y(oo,Object.keys(oo));y(ro,Object.keys(ro));var Et=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],B=e=>({choices:3,trials:3,...e}),qe=[B({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),B({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),B({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),B({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:Fo}),B({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(ro)}),B({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),B({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),B({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(io),routines:io}),B({id:"change-of-plan",area:"think",template:"changeplan",title:"Understands a change of plan: what changed, what stays the same, what to choose",activity:"Change of Plan",why:"For a child who uses a picture schedule. The usual plan sits beside the teacher’s board for today. The child finds what changed (the library is closed, it is raining, music is cancelled…), sees that everything else stays the same, and changes their own plan to match: an activity that moved goes to its new room (it is kept, not lost), one that swapped places swaps, and one that is cancelled goes into “Not today” while the child chooses what to do instead. At any time the child can ask “Where do I go?” or say “I need a minute”.",how:"In Goals, choose the change that is really happening today (for example Library closed), and play it with the child shortly before the change, then use their real schedule. Point to the two rows that differ and say “Different.” Point to the others and say “Same.” Answer “Where do I go?” every time it is asked, and honour “I need a minute”.",away:"When something changes at home or school, show it on the real picture schedule: cross out or move the card, keep what stays the same, and offer a choice where there is one. Do it before the change, not during it.",evidence:"Visual supports, including picture schedules, are an established evidence-based practice for autistic children and young people (Hume et al., 2021, the NCAEP review). Preparing for a change with the schedule is a common use of them. We know of no trial of this game, and the app cannot tell how a child copes with a real change: it keeps which change was practised.",targets:["library","rain","show","picnic","swap","music"],trials:2}),B({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(oo),clues:oo}),B({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:Bt}),B({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:as}),B({id:"word-detective",area:"read",template:"worddetective",trials:3,title:"Builds a word from its sounds, reads it, and shows what it means",activity:"Word Detective",why:"For an early reader who needs clear practice linking sounds to letters and blending them. Teddy’s clue is in code: a picture for each sound (🍎 for “a”). The child builds the word with letter tiles, touches each letter to say its sound and slides along the arrow to blend it, then uses the word: Teddy is stuck, and the child gives him the thing the word names (a map, to find the way), from things whose words differ by one sound. On the next turn one sound changes (map → mat → hat), so the child changes just that letter.",how:"In Settings, tick only the letters your child has already been taught: only those are used, in the words and the spare tiles. Say each sound as a letter goes in, and blend with them as they slide. The grown-up page shows two things apart: built the word without a wrong letter, and chose what it means first time. They are different achievements.",away:"Make the same words with magnetic letters, then change one letter: “map … now make it mat.” Read the word, then use the real thing: find the map, put on the hat.",evidence:"Teaching children to link sounds with letters, to blend them, and to read words in use is recommended with strong evidence in the What Works Clearinghouse foundational reading guide (Foorman et al., 2016). Building words that change one sound at a time is a common way to practise this. We know of no trial of this game, and taps on a screen are not a reading test: the app keeps what happened, and the grown-up judges the reading.",targets:["map","net","cap","pen","fan","log","rug","box","pot","bed","jam","tub","lid","bus","nest","lamp","tent","drum","flag","frog","crab"]}),B({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),B({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),B({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];qe.push(B({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),B({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),B({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),B({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),B({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),B({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),B({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));qe.push(B({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),B({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),B({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),B({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),B({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin, move on and say the numbers on the squares (number order and size). Ages 3–5 race to 5 or 10 with a 1 or 2 spinner. Ages 5–8 race from 10 to 20 or 20 to 30 with a 1 to 3 spinner. Ages 8–12 race across zero (minus 5 to 5) or along tenths (0 to 1).",how:"Say the numbers on the squares as the counter moves (“5, 6”, or “minus 1, 0, 1”, or “0.4, 0.5”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a track with chalk and hop along it: 1 to 10, 10 to 20, minus 5 to 5, or 0 to 1 in tenths.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing. The older tracks (teens, across zero, tenths) use the same design for older numbers; they have not been tested in their own trials.",targets:["5","10"],bands:{"5-8":["20","30"],"8-12":["zero","tenths"]},trials:1}),B({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),B({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),B({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),B({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),B({id:"ask-clarify",area:"talk",template:"clarify",title:"Notices when a message is unclear and asks (say it again, which one, what is that)",activity:"I didn’t understand",why:"Teddy is cooking and asks the child to pass him things. Sometimes he mumbles, sometimes there are two of what he asks for, and sometimes he uses a word the child may not know. The child notices, asks (“Say it again”, “Which one?”, “What is that?”) and then passes the right thing. When Teddy is clear, the child just passes it.",how:"Before playing, practise the three questions with real objects: mumble a word on purpose, ask for “the cup” when there are two, or use a new word. Praise the question itself, not only the right answer.",away:"In everyday talk, now and then give an unclear message on purpose (too quiet, “which one?”, a new word) and wait. When your child asks, answer warmly and straight away. In class, agree with the teacher a simple way for the child to ask (a card or a word) and that asking is always welcome.",evidence:"Children with language difficulties often do not notice when they have not understood, or do not ask. Teaching them to spot unclear messages and ask for clarification has been shown to work in small studies (Dollaghan & Kaston, 1986), and it is a common part of speech and language therapy. The evidence base is small: watch whether your child asks in real situations.",targets:["pancakes","salad","cookies"],trials:2}),B({id:"ask-break",area:"talk",template:"breakcard",title:"Asks for a break instead of getting upset, then comes back",activity:"I need a break",why:"Something gets too much for Teddy (loud music, a long puzzle, a noisy lunch hall). The child gives Teddy the “Break please” card, takes him to the quiet corner, chooses what helps him rest and breathes with him until he is calm. Then the break is over: the child brings Teddy back and they finish what he was doing.",how:"Have a real “break” card or sign ready too, and a quiet place the child knows. Agree what a break looks like (where, what helps, how they know it is over) and practise it when the child is calm, not only when things are already too much.",away:"When you see signs that something is getting too much, show the break card and wait a moment for the child to use it. Honour every request: give the break straight away, keep it short and calm, then come back together to a small, easy part of the task.",evidence:"Teaching a quick, easy way to ask for a break instead of becoming upset, and honouring it every time, is functional communication training, one of the best-supported practices for autistic children and children with behaviour that challenges (NCAEP review, Hume et al., 2021; Tiger, Hanley & Bruzek, 2008). Coming back to the task after the break matters as much as the asking.",targets:["music","puzzle","lunch","writing","shop"],trials:2}),B({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),B({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),B({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),B({id:"tell-my-day",area:"talk",template:"myday",title:"Tells someone about something that really happened",activity:"Tell Me About My Day",why:"A personal story. The child chooses something that really happened today (the playground, lunch, a bus ride…) and builds the story with picture cards in a story strip: who was there, what happened and, from age 5, how it ended. Then they tell the whole story, pointing to each picture in turn. A friend who was not there asks one follow-up question, and the child answers with a card or in their own way: speech, signing, pointing or their communication aid. Every story is the child’s own, so no answer is wrong.",how:"Tell a short story of your own first with the same three cards (“I was at the shop with Grandma. I dropped the eggs. In the end, we laughed.”). Choose an event your child really did today; you can add a photo of the real place to each event in Goals. While they tell, wait and point to the next picture rather than telling it for them. The listener should be someone who missed it.",away:"At home time or tea time, ask someone who was not there to listen. Let your child show two or three photos or drawings from the day and tell who was there, what happened and how it ended. The listener asks one question.",evidence:"For school-age pupils who can name things but find it hard to tell a connected account, narrative intervention with adult modelling, a visual story structure and chances to tell whole stories has the best support (reviews of school-age narrative intervention, e.g. Favot, Carter & Stephenson, 2021). Personal stories are a common target in these programmes. We know of no trial of this game. The app cannot hear the story; it keeps which event was told, not how well.",targets:["slide","sandwich","bus","cake","paint","book","bicycle","bucket"],trials:2}),B({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),B({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),B({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),B({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));qe.push(B({id:"kind-cafe",area:"feel",template:"kindcafe",title:"Notices what a friend needs and helps",activity:"The Kindness Café",why:"Friends come into the café and say what happened (cold, hungry, a birthday, a scary storm). The child works out what each one needs and gives it; a friend’s face changes only when the help fits. Little children see a clear picture with each sentence; older ones read hints instead of plain statements.",how:"Read what each friend says together and ask: “How does Mia feel? What would help?” Praise the noticing, not only the right answer.",away:"When someone in a story, on TV or at home looks upset, stop and wonder together what they need.",evidence:"Teaching social skills directly, with practice and real situations, is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game practises noticing needs; it cannot tell how a child responds to real people.",targets:["cold","icecream","thirsty","hurt","crying","rain","hungry","lonely","birthday","thunder"]}),B({id:"robo-chef",area:"talk",template:"robochef",title:"Builds a clear request from word cards",activity:"Robo-Chef’s kitchen",why:"The child tells Robo-Chef what a friend ordered by building a message from word cards (“I want 2 apples”). Robo-Chef cooks exactly what the message says, so a missing or wrong word shows up on the plate. Ages 3–5 use “I want” and a food, 5–8 add how many, 8–12 order two things with “and”.",how:"Point to each card as the message is read out. If the plate is wrong, ask: “What did the message say?” Then use the same words at snack time.",away:"At snack time, wait for a full request (with a talker, signs, cards or words) and give exactly what was asked, in a playful way.",evidence:"Aided language (AAC) interventions, where a partner models core words and the child builds requests, have good support (Biggs, Carter & Gilson, 2018). Real requests to real people matter most; the app only practises building the message.",targets:["apple","banana","pizza","cookie","egg","toast","carrot","juice","strawberry","cheese"]}),B({id:"body-clues",area:"calm",template:"bodyclues",title:"Notices body clues of a big feeling",activity:"Body clues",why:"Something happens to Sam (losing a race, a loud fire alarm). The child puts each body clue where Sam feels it (a hot face, tight fists, a fast heartbeat), then helps each clue cool down: slow breaths for the heart, stretching the fingers for tight fists. Sam’s body turns from red to cool blue.",how:"Ask: “Where do you feel it when you are cross?” Try each calming idea together for real, slowly. The pairs in the game are examples; let the child find what helps them.",away:"Make a body outline on paper and mark where the child feels big feelings. Practise one calming idea when the child is already calm.",evidence:"Learning to notice body signs of anger or worry is part of CBT programmes with good support for older children (Sukhodolsky et al., 2013). Body-awareness teaching for young children has little controlled research. The game is pretend and never measures how calm a child is.",targets:["race","alarm","test","line","party"]}),B({id:"fair-share",area:"numbers",template:"fairshare",title:"Shares things out fairly",activity:"Fair share picnic",older:"Fair share café",why:"Treats in a basket are dealt onto friends’ plates until everyone has the same, then the bell rings to eat. A friend with fewer says so. Ages 3–5 share between two, 5–8 between up to three, and 8–12 also meet leftovers, which go to the birds.",how:"Deal out loud: “One for you, one for you…” Count each plate together before ringing the bell.",away:"Share real snacks, toys or cards fairly between family members and count them.",evidence:"Number skills grow with clear teaching and lots of practice with real things (Building Blocks, What Works Clearinghouse). Sharing out by dealing is an early way into division.",targets:["2","4","6"],bands:{"5-8":["6","8","9","10","12"],"8-12":["7","9","10","11","13","14"]}}),B({id:"monster-maker",area:"words",template:"monster",title:"Follows describing words",activity:"Monster workshop",why:"An order card describes a monster (“a green monster with three eyes and no horns”). The child builds it from parts and wakes it up; the monster checks itself and says which part does not match the order. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, including “no”.",how:"Read the order together and point to each word as the part goes on. Let the child make up an order for you, too.",away:"Play “draw what I say” with paper and pens, or build a toy from a spoken description.",evidence:"Teaching word meanings directly and using them in play helps vocabulary (Marulis & Neuman, 2010). Following describing words is part of everyday language understanding.",targets:["colour","eyes","legs","horns","mouth","hat"]}),B({id:"rhyme-pond",area:"read",template:"frogs",title:"Hears and finds rhyming words",activity:"Rhyme pond",older:"Rhyme lyrics",why:"Frogs whose words rhyme with the big lily pad’s word hop on; a frog that does not rhyme stays on the bank, and the game says why. Ages 3–5 hear and see pictures, 5–8 see a word family in print (cat, hat, mat), and 8–12 meet rhymes spelled differently (bear, chair, hair) and look-alikes that do not rhyme (bear, ear). At 8–12 the game is a friend’s song (Rhyme lyrics): rhyming word cards become the next lines, and the friend sings the finished verse.",how:"Say the words aloud slowly and stretch the ends: “c-at, h-at”. With voice off, read each frog’s word aloud.",away:"Play rhyming games in the car or at bedtime: “I spy something that rhymes with hat.”",evidence:"Phonological awareness, including rhyme, supports early reading when it is taught clearly and linked to letters (National Reading Panel). The app records taps, not reading skill.",targets:["cat","star","cake","goat","frog","bee"],bands:{"5-8":["hat","sun","sock","ring","moon","bed"],"8-12":["bear","kite","shoe","toast","house","tree"]}}),B({id:"garden-robot",area:"think",template:"robot",title:"Plans a sequence of steps",activity:"Garden robot",why:"The child plans the robot’s way to a thirsty plant with arrow cards, then presses Go. The robot follows the plan exactly and leaves a trail, so a wrong arrow shows where the plan went wrong. Ages 3–5 plan a straight line, 5–8 turn a corner, 8–12 go round rocks.",how:"Before pressing Go, trace the plan together with a finger: “Up, up, right…” After a bump, ask which arrow went wrong.",away:"Play “robot” at home: the child gives step-by-step directions to a grown-up who follows them exactly.",evidence:"Planning step by step and checking a plan are parts of executive function. Programming toys are popular in classrooms, but there is little controlled research on them for children with additional needs, so use this as a fun way to talk about plans.",targets:["a","b","c","d"],bands:{"5-8":["e","f","g","h"],"8-12":["i","j","k","l"]}}),B({id:"window-mosaic",area:"focus",template:"mosaic",title:"Copies a pattern carefully",activity:"Window mosaic",why:"The child copies a small coloured card into a big window, square by square, then lets the sun in: squares that do not match are marked. Every colour also has its own shape. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, and 8–12 4 × 4.",how:"Encourage checking row by row: “Look at the card, then the window.” Praise careful checking more than speed; there is no timer.",away:"Copy simple bead, block or sticker patterns from a picture.",evidence:"Copying and checking a pattern practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015).",targets:["stripes","checks","diagonal","frame","cross"]}));qe.push(B({id:"snail-race",area:"numbers",template:"snail",title:"Counts on along a number line",activity:"Snail race",trials:2,why:"A snail races along a straight, numbered track to the lettuce. The child spins, then moves the snail square by square while counting on (or taps where it lands). Ages 3–5 race to 10, 5–8 to 20. Ages 8–12 race along an empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of one, then stops where the snail lands.",how:"Count out loud together as the snail moves: “4… 5, 6!” For older children ask: “How many tens in 34? And ones?”",away:"Play a simple board game with numbered squares in a line, and say the numbers as the counter moves.",evidence:"Playing a straight, numbered board game improved young children’s number sense, counting and number reading in randomised trials (Siegler & Ramani, 2009; rated by the What Works Clearinghouse), though not every outcome improved in every study. The empty number line is a well-tested model for adding and subtracting to 100 (Klein, Beishuizen & Treffers, 1998).",targets:["a","b","c"]}),B({id:"word-chain",area:"read",template:"wordchain",title:"Changes one sound to make a new word",activity:"Wizard word chain",why:"The wizard turns one thing into another by changing one sound: cat → hat → mat. The child sees the next picture, finds which sound changes and puts the new letter in its place; only then does the picture change. Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add or take away a magic e and change vowel spellings (ai, oa).",how:"Say both words slowly together: “c-a-t… h-a-t. Which sound changed?” Point to each letter as you say it.",away:"Make word chains with magnetic letters on the fridge: change one letter and read the new word.",evidence:"Changing one letter at a time and reading the new word is the heart of Word Building, which improved decoding for children with poor reading skills in a randomised trial (McCandliss et al., 2003). Systematic phonics teaching is well supported (National Reading Panel). A game is practice; it does not replace teaching.",targets:["cat","pan","hen","pin"],bands:{"5-8":["bus","pen","ship","log","net"],"8-12":["tap","cub","not","pail","coat"]}}),B({id:"puppet-show",area:"talk",template:"puppets",title:"Builds sentences that say who did what",activity:"Puppet show",why:"A picture shows what happened (the dog chases the cat). The child builds the sentence from cards in coloured places: orange for who does it, green for the doing word, blue for who it happens to. Then the puppets act out exactly that sentence, so swapping the animals makes the cat chase the dog. Ages 3–5 build “who + doing”, 5–8 “who + doing + who”, and 8–12 also passives (“The cat is chased by the dog”).",how:"Point to each colour as you read the sentence. If the puppets do the wrong thing, ask: “Who is chasing in the picture? Which place is for the one who does it?”",away:"Act out sentences with toys: “The bear tickles the duck.” Then swap: “The duck tickles the bear!”",evidence:"Colour-and-shape coding of sentence parts has helped children with developmental language disorder understand and use sentences, including passives, in small trials, mostly by the approach’s developers (reviewed by Balthazar, Ebbels & Zwitserlood, 2020). This game borrows the visual idea; it is not that therapy.",targets:["sleeps","jumps","dances","sings"],bands:{"5-8":["chases","pushes","tickles","hugs","splashes","washes"],"8-12":["chases","pushes","tickles","hugs","splashes","washes"]}}),B({id:"teddy-look",area:"feel",template:"teddylook",title:"Works out what someone else knows and thinks",activity:"Where will Teddy look?",older:"Where will they look?",why:"Teddy put his toy in a box and went out. The child moves the toy, then puts Teddy’s thought bubble where Teddy will look first. Teddy looks where HE thinks it is: if he did not see the move, he looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the window, and then he knows. At 8–12 the toy moves twice and Teddy sees only the first move.",how:"Ask: “Did Teddy see? What does Teddy think?” Point to the thought bubble: “This is what is in Teddy’s head.”",away:"Play hide-and-seek with a toy: “Daddy was not here when we moved it. Where will he look?”",evidence:"Drawing thoughts as thought bubbles helped autistic children pass false-belief tasks in small studies (Wellman et al., 2002). A Cochrane review found that theory-of-mind skills can be taught, but there is little evidence that they carry over to everyday life, so use the same words in real situations.",targets:["away","peek"],bands:{"5-8":["away","peek"],"8-12":["twice","away","peek"]}}),B({id:"brave-steps",area:"calm",template:"brave",title:"Plans small brave steps to face a fear",activity:"Brave steps",why:"A friend is scared of something (dogs, the dark, the loud hand dryer…). The child builds a brave ladder from the smallest step at the bottom to the biggest at the top. Then the friend climbs: on each rung the child helps them stay and breathe until the worry meter goes down, then moves them up. Ages 3–5 build three rungs, 5–8 four, 8–12 five.",how:"Talk about how the worry gets smaller when we stay a little while. Ask: “What would a small first step be for you?” Never push a child up their own ladder: they choose the pace.",away:"If a child has a fear, make a ladder together on paper, with the child choosing the steps. For strong fears, ask a professional for help.",evidence:"Facing a fear in small planned steps (graded exposure) is the active part of CBT for anxiety; in programmes adapted for autistic children, such as Facing Your Fears, more exposure work went with bigger reductions in anxiety. This game only models the idea with a story; it is not treatment.",targets:["dog","dark","water","food"],bands:{"5-8":["dog","dark","dryer","water","food"],"8-12":["dryer","class","dog","dark","food"]}}),B({id:"switch-sort",area:"think",template:"sorter",title:"Switches rules when the sign changes",activity:"Post office switch",why:"Parcels have a colour and a shape. The sign says how to sort them into the mail bags: by colour or by shape. When the bell rings the sign changes, and the child has to switch rules (a red moon goes to the red bag by colour, but to the moon bag by shape). Ages 3–5 switch once, 5–8 twice; 8–12 follow two rules at once: gold-bordered parcels by shape, the others by colour.",how:"When the sign changes, pause and say the new rule out loud together before posting.",away:"Sort socks or toys one way, then say “Now let’s sort them a different way!”",evidence:"This is the Dimensional Change Card Sort, a classic task for flexible thinking (Zelazo, 2006). Reviews found that practising thinking skills with steadily growing challenge helps, but gains in one game may not carry over to other tasks (Diamond & Lee, 2011).",targets:["colour","shape"]}),B({id:"word-web",area:"words",template:"wordweb",title:"Knows what words mean: group, place, use, parts",activity:"Spider’s word web",why:"A word sits in the middle of a spider’s web. On each thread the child puts what we know about it: its group, what you do with it, where you find it, what it has. A card that does not fit is explained (“Can you ride in a banana? Not really!”). When the web is done, the spider says everything the child found. Ages 3–5 fill two threads, 5–8 three, 8–12 four, including the first sound.",how:"When the web is done, say the whole description together. Then try it with a real object in the room.",away:"Play “What do we know about…?” with things at home: group, where it lives, what we do with it, what it has.",evidence:"Building webs of meaning around words (semantic features and categories) helped children and young people with word-finding difficulties in a randomised trial (Ebbels et al., 2012) and a group study (Best et al., 2021); gains were on the practised words and did not always spread to everyday talk.",targets:["apple","car","duck","ball","bed"],bands:{"5-8":["banana","coat","chair","bus","spoon"],"8-12":["shoe","spoon","duck","chair","car"]}}),B({id:"light-toys",area:"focus",template:"lights",title:"Stops and checks before acting",activity:"Traffic light toys",older:"Traffic light workshop",why:"Teddy asks for a toy to be tidied away (“Put the car on the top shelf”). A traffic light says what to do: green means do it, red means stop and keep still, and for 8–12 purple means do the opposite (top ↔ bottom, box ↔ mat). There is no clock: the skill is stopping to check the light before moving.",how:"Before each move, ask: “What colour is the light?” Praise stopping on red as much as moving on green.",away:"Play Red light, green light (and purple light: do the opposite!) when walking or tidying up.",evidence:"Red Light, Purple Light circle-time games, with rules that change and get harder, improved preschool children’s self-regulation in a randomised trial (Tominey & McClelland, 2011); a later trial found gains in the same direction that were not statistically significant (McClelland et al., 2019). Results in a game may not show in class.",targets:["a","b","c"]}),B({id:"barrier-build",area:"talk",template:"barrier",title:"Tells and listens so we build the same thing",activity:"Barrier Builders",why:"A barrier game for one phone and a handful of real blocks. The child sees a model of 2–4 blocks that the grown-up cannot see, and tells them how to build it: by pointing to the pictures, using the talking board or their own communication device, signing or speaking. Then they compare, and swap: the grown-up builds a second model behind the barrier and tells, and the child builds it on the screen. The child is the expert, so a building that does not match is a real reason to say more (“the red one goes on top”), not a mistake. Ages 3–5 use two blocks, 5–8 three, 8–12 up to four. The second turn is “Which one did you mean?”: Teddy, behind the barrier, has two red blocks, a long one and a short one, so “red” is not enough. He asks “The long one or the short one?”, the child adds the detail in their usual way (the board, pointing at one, dragging it, saying or signing it), and Teddy builds exactly what he understood. The turn ends when the two towers match.",how:"Stand a book or box lid between you, both with the same blocks. Build exactly what you understood, even if you can guess what was meant, then compare together. If they differ, ask “What is different?” and let the child tell you what to change. When it is your turn to tell, use the same few words: the colour, “on top”, “next to”. In the “Which one did you mean?” turn you can be Teddy’s voice: ask “The long one or the short one?” and wait. If your child says or signs the answer, tap the word for them.",away:"Play it anywhere with two sets of the same things: blocks, cups, pasta shapes or toy cars. Take turns being the one who tells.",evidence:"Barrier games are a long-standing speech and language therapy activity for practising describing and asking for more information (referential communication). We know of no strong trial evidence for barrier games on their own, and a description that works in the game may not carry over to everyday talk. The app only sees taps: whether the child’s message was clear is for the grown-up to judge. The “Which one did you mean?” turn practises adding a detail when a listener asks. Conversation and repair work like this is part of broader social communication interventions, which have some trial evidence (the Social Communication Intervention Project, Adams et al., 2012, with mixed results). The evidence for this exact game is indirect.",targets:["tower","row","mixed","which"],trials:3}),B({id:"something-missing",area:"talk",template:"missing",title:"Solves a problem: asks for it, finds another way, asks for help or says “finished”",activity:"Something’s Missing",why:"Everything is ready to paint, but the brush is missing (or the watering can, when the plants need water). The child decides what to do: ask for it (“Brush, please”), find another way (the sponge on the table, or a cup), or ask for help (Teddy comes and they look for it together). They can also say they are finished, and that is respected. Then they paint the picture or water the plants with what they chose, and the picture shows it: a brush makes strokes and a sponge makes prints. Every answer is a good one. Ages 3–5 have two parts to paint or water, older children three.",how:"Let the child choose, and wait before helping. Asking, finding another way and asking for help all count. Afterwards, name what they did: “You asked for the brush!” or “You found another way!” If they say “finished”, accept it: saying no is communicating too. You can see which way they chose in Progress.",away:"Then offer the same chance with real art materials: paint and paper with the brush left out, and a sponge nearby. Wait. Asking for the brush, using the sponge, asking for help or saying “finished” all count. The same works at snack time: a yoghurt without a spoon.",evidence:"Setting up a small, friendly problem, such as a missing item, is a common way for speech and language therapists and AAC practitioners to give a child a reason to communicate. It is often called a communication temptation. We know of no trial of this game. The app does not judge which answer is better. It records which way the child chose, not whether they understood or would do the same in real life.",targets:["paint","water"],trials:2}),B({id:"enough-for-everyone",area:"numbers",template:"enough",title:"Gives one to each person (one-to-one)",activity:"Make Enough for Everyone",why:"Snack time. Teddy shows first: one cup for each person at his table. Then the child sets the next table, one cup for each person sitting there (an empty chair gets none), and checks: “Does everyone have one?” Anyone still without one says so. Only then does another person sit down, and they need one too. Each turn uses a new thing: cups, then plates, then spoons. Ages 3–5 start with two people, 5–8 with three, 8–12 with four; ages 8–12 count first and take that many from the cupboard. This is an early, simpler step before Fair share picnic.",how:"Show it first with real cups: “One for you, one for you.” Point to each person as the cup goes down. Then let the child do the next table, and ask: “Does everyone have one?” Repeat with real cups at lunch.",away:"At lunch or snack, let the child give out the cups (or plates, or spoons): one for each person at the table. When someone new sits down, ask: “Does everyone have one?”",evidence:"One-to-one correspondence (matching one thing to each person) is an early number skill. For pupils who find maths hard, reviews support explicit teaching: the adult models first, then small steps with real objects, then a new example after practice (What Works Clearinghouse practice guide on assisting students struggling with mathematics). We know of no trial of this game. The app records taps and checks; it cannot tell whether the child can do this at a real table.",targets:["cup","plate","spoon"],trials:3}));qe.push(...es);var Im=["word-files"],Wp=e=>(e==null?void 0:e.id)==="read"||(e==null?void 0:e.area)==="read"||Im.includes(e==null?void 0:e.id),Ve=e=>ve()||!Wp(e);y(Et,["name"]);y(qe,["title","activity","older","why","how","away","evidence"],{skip:e=>e.template&&Wp(e)});var X=e=>qe.find(t=>t.id===e),Lt=(e,t)=>e!=null&&e.older&&se(t)==="8-12"?e.older:(e==null?void 0:e.activity)||"",Do=["know-things","sort-groups","ask-want","routines"];function rs(e,t){let a=(t==null?void 0:t.taught)||[],o=i=>[...String(i)].every(s=>a.includes(s));return e.id==="letters"||e.id==="first-sounds"?i=>a.includes(i):e.id==="sound-boxes"?i=>xt[i]?o(xt[i].join("")):o(i):e.id==="build-words"||e.id==="word-detective"?o:null}function is(e,t,a){var i;let o=rs(e,a);return o&&((i=t==null?void 0:t.targets)!=null&&i.length)?t.targets.filter(s=>!o(s)):[]}function ce(e,t,a){var o,i;if(!Ve(e))return[];if((o=t==null?void 0:t.targets)!=null&&o.length){let s=rs(e,a);return s?t.targets.filter(s):t.targets}return(i=e.bands)!=null&&i[se(a)]?e.bands[se(a)]:e.id==="letters"?e.letters.filter(s=>a.taught.includes(s)):e.id==="first-sounds"?Object.keys(ha).filter(s=>a.taught.includes(s)):e.id==="sound-boxes"?Object.keys(xt).filter(s=>xt[s].join("").split("").every(n=>a.taught.includes(n))):e.id==="build-words"?e.words.filter(s=>[...s].every(n=>a.taught.includes(n))):e.id==="word-detective"?e.targets.filter(s=>[...s].every(n=>a.taught.includes(n))&&(s.length===3||se(a)==="8-12")):e.targets}var ss="spotmatch-next-v1",ns="spotmatch-next-media-v1",Qn=3e3;function Nm(){return{name:"",age:"",band:"",access:"touch",voice:!1,voiceChosen:!1,rate:.95,talk:"short",sounds:!0,voiceName:"",calm:!1,big:!1,slow:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,lang:"",setUp:!1}}function Bp(){return{version:1,child:Nm(),goals:Do.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{},home:{saved:[],done:{}}}}var Vr=()=>globalThis.AppStorage;function Ep(e){var t;try{let a=(t=Vr())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function ls(e,t){var a;try{(a=Vr())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Rp(e){var a,o,i,s,n;let t=Bp();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...[.85,.9].includes((a=e.child)==null?void 0:a.rate)?{rate:.95}:{},...(o=e.child)!=null&&o.voiceChosen?{}:{voice:!1},...String((i=e.child)==null?void 0:i.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(d=>d&&typeof d.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-Qn):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{},home:{saved:Array.isArray((s=e.home)==null?void 0:s.saved)?e.home.saved.filter(d=>typeof d=="string"):[],done:(n=e.home)!=null&&n.done&&typeof e.home.done=="object"?e.home.done:{}}}}var jt=Rp(Ep(ss)),va=Ep(ns)||{},qn=new Set,Rn=!1,W=()=>jt,At=()=>va;function ne(e){e(jt),jt.trials.length>Qn&&(jt.trials=jt.trials.slice(-Qn)),Rn||(Rn=!0,queueMicrotask(()=>{Rn=!1,ls(ss,jt);for(let t of qn)t(jt)}))}function Zr(e,t){t?va[e]=t:delete va[e],ls(ns,va)}function Qp(){var t,a;jt=Bp(),va={};let e=!1;try{e=((a=(t=Vr())==null?void 0:t.clearAll)==null?void 0:a.call(t))??!1}catch{}for(let o of qn)o(jt);return e}function qp(){var e,t;return((t=(e=Vr())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var Fp=()=>JSON.stringify({app:"spot-and-match-next",version:2,exported:new Date().toISOString(),state:jt,media:va},null,2);function Dp(e){var c,h;let t;try{t=JSON.parse(e)}catch{throw Error(r("This file is not a Spot & Match practice file."))}let a=t==null?void 0:t.state,o=t==null?void 0:t.media,i=(t==null?void 0:t.app)==="spot-and-match"&&(t==null?void 0:t.schemaVersion)===1;if(i){let g=(c=t.data)==null?void 0:c["spotmatch-next-v1"];if(typeof g!="string")throw Error(r("This device backup has no practice from the play app. Restore it in the classic library: My practice → Keep your practice safe."));try{a=JSON.parse(g);let f=t.data["spotmatch-next-media-v1"];o=typeof f=="string"?JSON.parse(f):null}catch{throw Error(r("This file is not a Spot & Match practice file."))}}else if((t==null?void 0:t.app)!=="spot-and-match-next")throw Error(r("This file is not a Spot & Match practice file."));let s=Rp(a);if(!a||s.version!==1)throw Error(r("This file is not a Spot & Match practice file."));let n=(h=Vr())==null?void 0:h.valid;if(n&&!n(ss,JSON.stringify(s)))throw Error(r("This practice file could not be read."));let d=0,p=!1;if(o&&typeof o=="object"&&!Array.isArray(o)){let g={...va,...o};!n||n(ns,JSON.stringify(g))?(d=Object.keys(o).length,va=g,ls(ns,va)):p=!0}jt=s,ls(ss,jt);for(let g of qn)g(jt);return{media:d,mediaSkipped:p,device:i}}var ge=null,oe=null;function Zp(e){ge=e,Kt=document.getElementById("live"),Kt||(Kt=document.createElement("div"),Kt.id="live",Kt.className="visually-hidden",Kt.setAttribute("aria-live","polite"),Kt.setAttribute("aria-atomic","true"),ge.after(Kt)),ge.addEventListener("click",Em),ge.addEventListener("pointerdown",qm),document.addEventListener("keydown",Um,!0),ge.addEventListener("change",Rm),ge.addEventListener("pointerover",_m),ge.addEventListener("pointerout",Km),document.addEventListener("pointerdown",()=>_n=!0,!0),document.addEventListener("pointerup",Vp,!0),document.addEventListener("pointercancel",Vp,!0)}function Rt(e){var t;(t=oe==null?void 0:oe.unmount)==null||t.call(oe),ec(),oe=e,H(!0)}function H(e=!1){var n,d,p,c,h,g;if(!oe||!ge)return;if(Vn&&!e)return Qm();Zn++;let t=document.activeElement,a=!e&&t&&ge.contains(t)?Bm(t):null,o=e?null:(n=ge.querySelector(".stage"))==null?void 0:n.scrollTop,i=e?null:Hm(),s=e?null:Cm();if(ge.innerHTML=String(oe.render()),Wm(i),s&&Om(s),o){let f=ge.querySelector(".stage");f&&(f.scrollTop=o)}if(Xm(),oe.title&&(document.title=oe.title+" · Spot & Match"),a){let f=(d=oe.focusPrefer)==null?void 0:d.call(oe),u=f&&Fn(ge,f)||Fn(ge,a)||Fn(ge,(p=oe.focusLost)==null?void 0:p.call(oe));u==null||u.focus({preventScroll:!0})}else e&&(window.scrollTo(0,0),(h=(c=ge.querySelector("[autofocus], h1"))==null?void 0:c.focus)==null||h.call(c,{preventScroll:!0}));(g=oe.mounted)==null||g.call(oe,ge),Ym()}var Kt=null,Gr=[],Yp=0,Gp='[aria-live]:not([aria-live="off"]), [role="status"], [role="alert"], [data-quiet]';function Up(e){let t="",a=o=>{for(let i of o.childNodes)if(i.nodeType===3)t+=i.nodeValue;else if(i.nodeType===1&&i.getAttribute("aria-hidden")!=="true"){let s=i.getAttribute("aria-label")??(i.matches("img")?i.alt:null);s!=null?t+=" "+s+" ":a(i)}};return a(e),t.replace(/\s+/g," ").trim()}function Cm(){let e=new Map;for(let t of ge.querySelectorAll(Gp)){if(t.closest('[hidden], [aria-hidden="true"]'))continue;let a=(t.classList[0]||t.tagName)+"|"+(t.getAttribute("role")||"");e.set(a,[...e.get(a)||[],Up(t)])}return e}function Om(e){var a;let t=new Map;for(let o of ge.querySelectorAll(Gp)){if(o.closest('[hidden], [aria-hidden="true"]'))continue;let i=(o.classList[0]||o.tagName)+"|"+(o.getAttribute("role")||""),s=t.get(i)||0,n=Up(o);if(t.set(i,s+1),!n||((a=e.get(i))==null?void 0:a[s])===n)continue;ds(n,!!o.closest("footer"));let d=o.getAttribute("aria-live");o.setAttribute("aria-live","off"),o.dataset.quiet="",setTimeout(()=>{d?o.setAttribute("aria-live",d):o.removeAttribute("aria-live"),delete o.dataset.quiet},1e3)}}function ds(e,t=!1){e=String(e||"").replace(/\s+/g," ").trim(),!(!e||!Kt)&&(Gr.some(a=>a.text===e)||Gr.push({text:e,last:t}),clearTimeout(Yp),Kt.textContent="",Yp=setTimeout(()=>{let a=[...Gr.filter(i=>!i.last),...Gr.filter(i=>i.last)].map(i=>i.text),o=a.map(i=>i.toLowerCase());Kt.textContent=a.filter((i,s)=>!o.some((n,d)=>d!==s&&n.includes(o[s]))).join(" "),Gr=[]},150))}var Pm=/^(nope|splash|wobble|help-wobble|drum-hit|music-jump|note-up|burst|spin|rh-|halo|ripple|t-|pup-)/,Yn=[];function _p(e){var i;let t=(i=e.effect)==null?void 0:i.target;if(!t||!ge.contains(t))return null;let a="";for(let s=t;s&&s!==ge;s=s.parentElement){let n=0;for(let d=s.previousElementSibling;d;d=d.previousElementSibling)n++;a=n+">"+a}let o=t.getAttribute("data-arg")??t.getAttribute("aria-label")??"";return[a,t.getAttribute("class"),e.effect.pseudoElement||"",e.animationName,o].join("|")}function Hm(){let e=new Map;for(let t of Yn){let a=_p(t);a&&t.currentTime!==null&&e.set(a,t.currentTime)}return e}function Wm(e){if(Yn=ge.getAnimations?ge.getAnimations({subtree:!0}).filter(t=>t.animationName&&!Pm.test(t.animationName)):[],!!(e!=null&&e.size))for(let t of Yn){let a=e.get(_p(t));a!==void 0&&(t.currentTime=a)}}function Fn(e,t){return t&&[...e.querySelectorAll(t)].find(a=>a.tabIndex>=0&&!a.disabled)||null}function Bm(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var Yo=null;function Em(e){var o;if(Yo!==null){let i=e.detail>0&&e.timeStamp-Yo<400;if(Yo=null,i){e.preventDefault();return}}let t=e.target.closest("[data-act]");if(!t||!ge.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(o=oe==null?void 0:oe.on)==null?void 0:o[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function Rm(e){var i,s,n,d;let t=e.target.closest("[data-change]");if(!t||!ge.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;if(!(t.tagName==="TEXTAREA"||t.tagName==="INPUT"&&!/^(checkbox|radio|file|range)$/.test(t.type)))return(s=(i=oe==null?void 0:oe.on)==null?void 0:i[t.dataset.change])==null?void 0:s.call(i,a,t,e);Vn=!0;try{(d=(n=oe==null?void 0:oe.on)==null?void 0:n[t.dataset.change])==null||d.call(n,a,t,e)}finally{Vn=!1}}var Vn=!1,Dn=!1,_n=!1,Zn=0;function Qm(){if(Dn)return;Dn=!0;let e=Zn,t=()=>{Dn=!1,Zn===e&&H()};_n?Gn=()=>setTimeout(t,0):setTimeout(t,0)}var Gn=null,Vp=()=>{_n=!1;let e=Gn;Gn=null,e==null||e()},le=null;function qm(e){var a;let t=e.target.closest("[data-drag]");!t||!(oe!=null&&oe.drop)||t.disabled||e.button>0||(le={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",Kp),t.addEventListener("pointerup",Fm,{once:!0}),t.addEventListener("pointercancel",Jp,{once:!0}))}function Kp(e){if(!le)return;let t=e.clientX-le.x,a=e.clientY-le.y;if(!le.ghost&&Math.hypot(t,a)<10)return;if(!le.ghost){let i=le.el.getBoundingClientRect();le.ghost=le.el.cloneNode(!0),le.ghost.classList.add("drag-ghost"),le.ghost.removeAttribute("data-act"),Object.assign(le.ghost.style,{width:i.width+"px",height:i.height+"px",left:i.left+"px",top:i.top+"px"}),document.body.append(le.ghost),le.el.classList.add("drag-source"),le.offset={x:le.x-i.left,y:le.y-i.top}}le.ghost.style.transform=`translate(${t}px, ${a}px)`;let o=Xp(e.clientX,e.clientY);qr("[data-drop].drop-over",ge).forEach(i=>i!==o&&i.classList.remove("drop-over")),o==null||o.classList.add("drop-over")}function Xp(e,t){var o;le!=null&&le.ghost&&(le.ghost.style.visibility="hidden");let a=(o=document.elementFromPoint(e,t))==null?void 0:o.closest("[data-drop]");return le!=null&&le.ghost&&(le.ghost.style.visibility=""),a&&ge.contains(a)?a:null}function Fm(e){var i;if(!le)return;let t=!!le.ghost,a=t?Xp(e.clientX,e.clientY):null,o=le.el.dataset.drag;if(Jp(),t){let s=Yo=e.timeStamp;setTimeout(()=>Yo===s&&(Yo=null),0),a&&((i=oe==null?void 0:oe.drop)==null||i.call(oe,o,a.dataset.drop,a))}}function Jp(){var e;le&&(le.el.removeEventListener("pointermove",Kp),le.el.classList.remove("drag-source"),(e=le.ghost)==null||e.remove(),qr(".drop-over",ge).forEach(t=>t.classList.remove("drop-over")),le=null)}var Vo=null,Ur=-1,Dm=()=>qr(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",ge).filter(e=>e.offsetParent!==null);function Ym(){if(ec(),W().child.access!=="switch"||!ge.querySelector(".scan-zone"))return;Ur=-1;let e=()=>{var a,o;let t=Dm();qr(".scan-on",ge).forEach(i=>i.classList.remove("scan-on")),t.length&&(Ur=(Ur+1)%t.length,t[Ur].classList.add("scan-on"),(o=(a=t[Ur]).scrollIntoView)==null||o.call(a,{block:"nearest",inline:"nearest"}))};e(),Vo=setInterval(e,W().child.slow?3e3:1800)}function ec(){clearInterval(Vo),Vo=null}var tc={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]},Vm='button:not([disabled]), [tabindex]:not([tabindex="-1"]), a[href]';function Zm(e,t,a){let[o,i]=tc[t],s=c=>({x:c.left+c.width/2,y:c.top+c.height/2}),n=s(e.getBoundingClientRect()),d=null,p=1/0;for(let c of a.querySelectorAll(Vm)){if(c===e||c.contains(e)||c.closest('[inert], [aria-hidden="true"]'))continue;let h=c.getBoundingClientRect();if(!h.width||!h.height)continue;let g=s(h),f=(g.x-n.x)*o+(g.y-n.y)*i;if(f<=2)continue;let u=Math.abs((g.x-n.x)*i)+Math.abs((g.y-n.y)*o),m=f+2*u;m<p&&(d=c,p=m)}return d}function Gm(e){var i;if(!tc[e.key]||Vo||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return!1;let t=document.activeElement,a=(i=t==null?void 0:t.closest)==null?void 0:i.call(t,".stage");if(!a||t.matches('input, textarea, select, [role="slider"]'))return!1;let o=Zm(t,e.key,a);return o?(e.preventDefault(),o.focus(),!0):!1}function Um(e){var o,i;if(Gm(e)||![" ","Enter"].includes(e.key))return;let t=(i=(o=e.target).closest)==null?void 0:i.call(o,'[role="button"][data-act]:not(button)');if(!Vo&&t&&!e.repeat&&!e.target.matches("input, textarea, select")){e.preventDefault(),t.click();return}if(!Vo)return;let a=ge.querySelector(".scan-on");a&&(e.preventDefault(),e.stopPropagation(),a.click())}var Un=null;function _m(e){if(W().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Un),t.classList.add("dwell-on"),Un=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},W().child.slow?2200:1300))}function Km(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Un)}function Xm(){let e=W().child,t=document.documentElement.dataset;t.access!==e.access&&(t.access=e.access),e.big?t.big="on":delete t.big}var I=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","kind-cafe","teddy-look","take-turns","catch-names","feelings","catch-clues","body-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","robo-chef","puppet-show","barrier-build","something-missing","ask-help","ask-more","know-food","know-things","kind-cafe"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","body-clues","brave-steps","ask-break","change-of-plan","calm-breathe","feelings","calm-choose","window-mosaic"]},offer:"These games help me notice how big my feelings are, calm my body, get ready when a plan changes and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","enough-for-everyone","snail-race","fair-share","number-track","count-5","patterns","count-10","garden-robot"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","monster-maker","word-web","ask-clarify","story-retell","tell-my-day","in-on-under","spy-clues","know-animals","robo-chef"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","rhyme-pond","word-chain","sound-boxes","letters","build-words","word-detective","monster-maker"]},offer:"These games help me hear each sound in a word, match it to letters, and read and use the word."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","garden-robot","switch-sort","watch-do","pack-bag","routines","enough-for-everyone","fair-share"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","window-mosaic","light-toys","spot-diff","remember-plan","star-grid","pairs","rhyme-pond"]},offer:"These games help me look carefully, listen and check my work."}],ae="#2e3a3f";function Jm(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,o])=>`<circle cx="${a}" cy="${o}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var Xn={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},eb={"5-8":{leo:["comic-chat","kind-cafe","teddy-look","market-stall","worry-jars","body-clues"],mia:["market-stall","robo-chef","puppet-show","barrier-build","something-missing","comic-chat","coin-shop","kind-cafe"],sam:["worry-jars","body-clues","brave-steps","ask-break","change-of-plan","comic-chat","build-plan","window-mosaic"],ava:["coin-shop","enough-for-everyone","snail-race","fair-share","treasure-map","build-plan","garden-robot"],noah:["treasure-map","monster-maker","word-web","ask-clarify","sound-bridge","tell-my-day","backpack-hunt","robo-chef"],zara:["sound-bridge","rhyme-pond","word-chain","word-detective","treasure-map","market-stall","monster-maker"],ben:["build-plan","garden-robot","switch-sort","backpack-hunt","coin-shop","enough-for-everyone","fair-share"],lily:["backpack-hunt","window-mosaic","light-toys","build-plan","treasure-map","rhyme-pond"]},"8-12":{leo:["group-chat","kind-cafe","teddy-look","lost-desk","thought-detective","body-clues"],mia:["lost-desk","robo-chef","puppet-show","barrier-build","something-missing","group-chat","party-budget","kind-cafe"],sam:["thought-detective","body-clues","brave-steps","change-of-plan","group-chat","day-planner","window-mosaic"],ava:["party-budget","fair-share","snail-race","day-planner","signal-scan","garden-robot"],noah:["word-files","monster-maker","word-web","word-lab","tell-my-day","lost-desk","robo-chef"],zara:["word-lab","rhyme-pond","word-chain","word-detective","word-files","signal-scan","monster-maker"],ben:["day-planner","garden-robot","switch-sort","signal-scan","party-budget","fair-share"],lily:["signal-scan","window-mosaic","light-toys","day-planner","word-lab","rhyme-pond"]}};y(I,["hello","gain","problem","offer","title"]);function _r(e,t){var o;let a=(o=eb[se(t)])==null?void 0:o[e.id];return a?{title:e.course.title,goals:a}:e.course}var Kr=Object.keys(Xn);function cs(e,t="happy"){let a=Xn[t]||Xn.happy,o=a.eyes||3.6,i=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${ae}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${ae}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${ae}" stroke-width="2.5"/>${Jm(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${o}" fill="${ae}"/><circle cx="81" cy="58" r="${o}" fill="${ae}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${ae}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${i}${a.extra||""}`}function ps(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var hs=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${ae}" stroke-width="2.5" stroke-linejoin="round"/>`,tb=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${ae}"/>`;function Kn(e,t,a="",o){return`${tb(e)}${hs(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${cs(e,o)}${ps(e,t)}${a}`}function Qt(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${ae}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${ae}"/></g><circle cx="112" cy="186" r="6" fill="${ae}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${ae}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${ae}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${ae}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${ae}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${ae}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${ae}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${ae}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${ae}"/><circle cx="122" cy="187" r="5" fill="${ae}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${ae}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${ae}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${ae}"/></g>`;default:return""}}var gs={"3-5":{lift:0,head:1,size:.8},"5-8":{lift:12,head:.91,size:.9},"8-12":{lift:26,head:.82,size:1}},ab=(e,t)=>t===1?e:`<g class="kid-head" transform="translate(70 90) scale(${t}) translate(-70 -90)">${e}</g>`;function q(e,t="happy",a="",o=""){let i=gs[o];if(i)return ob(e,t,a,i,o);let s;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let n=e.extra==="spinner"?"":e.extra==="cane"?Qt(e).slice(Qt(e).indexOf("<g fill")):Qt(e);s=`${Kn(e,"hold","",t)}${n}`}else e.extra==="wheelchair"?s=`${Qt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${ae}"/>${hs(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${cs(e,t)}${ps(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?s=Kn(e,"hold",Qt(e),t):s=`${Kn(e,"wave","",t)}${Qt(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${s}</svg>`}function ob(e,t,a,{lift:o,head:i,size:s},n){let d=a==="hold"&&e.extra!=="wheelchair",p=f=>ab(cs(e,t)+f,i),c=`<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>`,h;if(e.extra==="wheelchair"){let f=Math.round(o*.5);h=`${Qt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${ae}"/><path d="M46 ${96-f}Q70 ${86-f} 94 ${96-f}L98 140H42Z" fill="${e.shirt}" stroke="${ae}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-f})">${c}${p("")}${ps(e,a==="hold"?"hold":"wave")}</g>`}else{let f=`<rect x="50" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${ae}"/>`,u=["ear","glasses","hearing"].includes(e.extra)?Qt(e):e.extra==="cane"?Qt(e).slice(Qt(e).indexOf("<g fill")):"",m=!d&&e.extra==="spinner"?Qt(e):"",w=e.extra==="aac"?Qt(e):"",v=d||e.extra==="aac"?"hold":"wave",A="";!d&&e.extra==="walker"&&(A=`<path d="M18 ${124-o}V184M122 ${124-o}V184M18 ${124-o}H122M18 ${150-o/2}H32M108 ${150-o/2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${ae}"/><circle cx="122" cy="187" r="5" fill="${ae}"/>`),!d&&e.extra==="cane"&&(A=`<path class="kid-cane" d="M124 ${128-o}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128-o}L134 190" fill="none" stroke="${ae}" stroke-width="1" opacity=".35"/>`),h=`${f}<g class="kid-upper" transform="translate(0 ${-o})">${hs(e)}${c}${p(u)}${ps(e,v)}${w}${m}</g>${A}`}let g=s===1?h:`<g transform="translate(70 190) scale(${s}) translate(-70 -190)">${h}</g>`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t} kid-age-${n}"><ellipse cx="70" cy="194" rx="${Math.round(46*s)}" ry="5" fill="#2e3a3f" opacity=".12"/>${g}</svg>`}function Xr(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',o=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${ae}" stroke-width="2"/>`,i=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${ae}"/>`,s=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${hs(e)}${o}${i}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${cs(e,t)}${s}</g></svg>`}function Qa(e,t="",a="kid-head-pic",o="happy"){let i=gs[t]||{lift:0,size:1},s=190-(190-(58-i.lift))*i.size;return q(e,o,"",t).replace(/<svg viewBox="0 0 140 200" aria-hidden="true" class="/,`<svg viewBox="28 ${(s-38).toFixed(1)} 84 84" aria-hidden="true" class="${a} `)}var Jr=null,Jn=0,rb=e=>String(e).replace(/\u00ad/g,""),rc=e=>De()==="en"?"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim():"voice:"+De()+":"+String(e).toLowerCase().replace(/[^\p{L}\p{N} ]/gu,"").trim(),qa=rc;function Ta(){var e;Jn++;try{Jr==null||Jr.pause()}catch{}Jr=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function Ce(e,{force:t=!1}={}){let a=W().child;if(e&&(e=rb(e)),!e||!a.voice&&!t)return Promise.resolve();Ta();let o=At()[rc(e)];if(o)return new Promise(n=>{let d=new Audio(o);Jr=d,d.onended=d.onerror=()=>n(),d.play().catch(()=>n())});let i=globalThis.speechSynthesis;if(!i||typeof SpeechSynthesisUtterance!="function")return Promise.resolve();let s=Jn;return ib().then(()=>new Promise(n=>{if(s!==Jn)return n();let d=ic();if(!d)return n();let p=new SpeechSynthesisUtterance(String(e));p.voice=d,p.lang=d.lang,p.rate=a.rate||.95,p.pitch=1,p.volume=.9,p.onend=p.onerror=()=>n();try{i.speak(p)}catch{n()}setTimeout(n,9e3)}))}function ib(){return us().length?Promise.resolve():new Promise(e=>{var o,i;let t=()=>{var s,n;clearTimeout(a),(n=(s=globalThis.speechSynthesis)==null?void 0:s.removeEventListener)==null||n.call(s,"voiceschanged",t),e()},a=setTimeout(t,1500);try{(i=(o=globalThis.speechSynthesis)==null?void 0:o.addEventListener)==null||i.call(o,"voiceschanged",t)}catch{}})}var sb=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,nb=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,lb=/natural|neural|enhanced|premium|siri/i,db=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function us(){var t;if(!Ba())return[];let e=new RegExp("^"+De()+"([-_]|$)","i");try{return(((t=globalThis.speechSynthesis)==null?void 0:t.getVoices())||[]).filter(a=>a.localService===!0&&e.test(a.lang)&&!db.test(a.name))}catch{return[]}}function ac(e){let t=0;return sb.test(e.name)&&(t+=40),nb.test(e.name)&&(t-=100),lb.test(e.name)&&(t+=30),e.lang.replace("_","-").toLowerCase()===Dr().voice.toLowerCase()?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var so=null;function ic(e=W().child.voiceName){let t=us();if(!t.length)return null;if(e){let a=t.find(o=>o.name===e);if(a)return a}return so&&t.includes(so)||(so=[...t].sort((a,o)=>ac(o)-ac(a))[0]),so}var sc=()=>{var e;return((e=ic(""))==null?void 0:e.name)||""},fs,oc;try{(oc=(fs=globalThis.speechSynthesis)==null?void 0:fs.addEventListener)==null||oc.call(fs,"voiceschanged",()=>so=null)}catch{}Xi(()=>so=null);var pb=()=>{let e=De()==="en"?/^voice:(?![a-z]{2}:)/:new RegExp("^voice:"+De()+":");return Object.keys(At()).some(t=>e.test(t))},ms=()=>Ba()||pb(),el=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function nc(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],o=new MediaRecorder(t);o.ondataavailable=n=>a.push(n.data);let i=new Promise(n=>o.onstop=n);o.start(),setTimeout(()=>o.stop(),e*1e3),await i,t.getTracks().forEach(n=>n.stop());let s=new Blob(a,{type:o.mimeType||"audio/webm"});return new Promise(n=>{let d=new FileReader;d.onload=()=>n(d.result),d.readAsDataURL(s)})}var Xt=null,ei=null;function lc(){if(Xt)return Xt.state==="suspended"&&Xt.resume().catch(()=>{}),Xt;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Xt=new e;let t=Xt.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,ei=Xt.createGain(),ei.gain.value=.9,ei.connect(t).connect(Xt.destination),Xt.state==="suspended"&&Xt.resume().catch(()=>{}),Xt}function cb(){let e=lc();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{cb(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var tl=()=>!!W().child.sounds;function ga(e,t,a,{type:o="sine",gain:i=.3,dur:s=.5,partials:n=[],sweep:d=0}){let p=e.createGain();p.gain.setValueAtTime(1e-4,a),p.gain.exponentialRampToValueAtTime(i,a+.012),p.gain.exponentialRampToValueAtTime(1e-4,a+s),p.connect(ei),[[1,1],...n].forEach(([c,h])=>{let g=e.createOscillator(),f=e.createGain();g.type=o,g.frequency.setValueAtTime(t*c,a),d&&g.frequency.exponentialRampToValueAtTime(Math.max(30,t*c*d),a+s),f.gain.value=h,g.connect(f).connect(p),g.start(a),g.stop(a+s+.05)})}function hb(e,t,{dur:a=.12,gain:o=.25,freq:i=1800}={}){let s=Math.floor(e.sampleRate*a),n=e.createBuffer(1,s,e.sampleRate),d=n.getChannelData(0);for(let g=0;g<s;g++)d[g]=(Math.random()*2-1)*(1-g/s);let p=e.createBufferSource(),c=e.createBiquadFilter(),h=e.createGain();p.buffer=n,c.type="bandpass",c.frequency.value=i,h.gain.value=o,p.connect(c).connect(h).connect(ei),p.start(t)}var gb={marimba:(e,t,a)=>ga(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>ga(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>ga(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>ga(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>ga(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>ga(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>ga(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>ga(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{ga(e,160,a,{gain:.7,dur:.35,sweep:.35}),hb(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>ga(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function Fa(e,t="marimba",a=.09){if(!tl())return;let o=lc();if(o)try{e.forEach((i,s)=>gb[t](o,i,o.currentTime+.02+s*a))}catch{}}var Zo=[262,294,330,392,440,523,587,659,784,880],$e={tap:()=>Fa([880],"flute"),right:()=>Fa([523,659,784],"marimba",.08),again:()=>Fa([392,330],"guitar",.12),token:()=>Fa([784,1047],"bell",.08),finish:()=>Fa([523,659,784,1047,1319],"marimba",.1),pop:()=>Fa([700+Math.random()*500],"flute"),note:(e,t="marimba")=>Fa([Zo[(e%Zo.length+Zo.length)%Zo.length]],t),instrument:(e,t)=>Fa([t],e)};var al=e=>new Promise(t=>setTimeout(t,e)),no=e=>al(e*(typeof window<"u"&&window.__pace>0&&window.__pace<1?window.__pace:1)),qt=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function T(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:o=>Math.floor(a()*o),pick:o=>o[Math.floor(a()*o.length)],shuffle(o){let i=[...o];for(let s=i.length-1;s>0;s--){let n=Math.floor(a()*(s+1));[i[s],i[n]]=[i[n],i[s]]}return i}}}var ol=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var dc=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},fb=null,bs=()=>fb||(fb=new Map(dc().objects.map(e=>[e.id,e]))),Go=e=>bs().has(e),k=e=>{var t;return ao(e,(((t=bs().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," "))},ti=e=>"photo:"+e,lo=e=>!!At()[ti(e)];function S(e,{photo:t=!1,cls:a=""}={}){let o=t&&At()[ti(e)];if(o)return l`<img class="pic photo ${a}" src="${o}" alt="${k(e)}" draggable="false" />`;let i=bs().get(e);return i?l`<img
    class="pic ${a}"
    src="${i.image}?v=${i.revision||1}"
    alt="${k(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:l`<span class="pic missing ${a}">${k(e)}</span>`}function fa(e){let t=bs().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function pc(e,t=40){let a=e.trim().toLowerCase();return a?dc().objects.filter(o=>{var i;return o.label.toLowerCase().includes(a)||k(o.id).replace(/\u00ad/g,"").toLowerCase().includes(a)||((i=o.aliases)==null?void 0:i.some(s=>s.toLowerCase().includes(a)))}).slice(0,t).map(o=>o.id):[]}var ub=(e,t)=>e.trials.reduce((a,o)=>o.g===t&&o.t>a?o.t:a,0);function rl(e){let t=e.child.todayAdd;return t&&t.d===new Date().toDateString()&&Array.isArray(t.ids)?t.ids.filter(a=>X(a)):[]}function ai(e){let t=se(e.child);return e.goals.filter(a=>a.on&&X(a.id)&&(t==="3-5"||!Do.includes(a.id)||a.picked))}function il(e){let t=se(e.child),a=Math.max(1,e.child.activities||3),o=n=>ce(X(n.id),n,e.child).length>0,i=n=>n.map(d=>({e:d,last:ub(e,d.id)})).sort((d,p)=>d.last-p.last).map(d=>d.e),s=ai(e).filter(o);if(!s.length){let n=[];if(t!=="3-5"){let d=new Set(e.goals.filter(p=>!p.on).map(p=>p.id));n=ts[t].filter(p=>!d.has(p)).map(p=>e.goals.find(c=>c.id===p)||{id:p,on:!0,targets:null,learned:[]})}n.length||(n=Do.map(d=>({id:d,on:!0,targets:null,learned:[]}))),s=n.filter(o)}s=i(s).slice(0,a);for(let n of rl(e))if(!s.some(d=>d.id===n)){let d=e.goals.find(p=>p.id===n)||{id:n,on:!1,targets:null,learned:[]};o(d)&&s.push(d)}return s}function cc(e,t,a){return Ve(e)?ce(e,t,a).length?null:rs(e,a)?z("needs more taught letters"):z("has nothing to practise yet"):z("is only in English for now")}function oi(e){return ai(e).map(t=>({id:t.id,why:cc(X(t.id),t,e.child)})).filter(t=>t.why)}function mb(e,t,a){let o=(a==null?void 0:a.taught)||[],i=e.id==="sound-boxes"&&xt[t]?xt[t].join(""):String(t);return[...new Set([...i].filter(s=>!o.includes(s)))]}function hc(e,t){let a=X(t);if(!a)return{id:t,why:z("is not in this app")};let o=e.goals.find(d=>d.id===t),i=cc(a,o,e.child);if(!i)return null;if(!Ve(a))return{id:t,why:i,own:[],library:[]};let s=is(a,o,e.child).map(d=>({w:d,need:mb(a,d,e.child)})),n=s.length?ce(a,{...o,targets:null},e.child):[];return{id:t,why:i,own:s,library:n}}var bb=Bt;function gc(e,t){return{...e,child:{...e.child,taught:[...bb]},goals:e.goals.map(a=>a.id===t?{...a,targets:null}:a)}}function Uo(e){let t=ai(e);return t.length>0&&oi(e).length===t.length}function fc(e,t){let a=X(t),o=se(e.child),i=s=>s.id!==t&&(!s.band||s.band===o)&&ce(s,e.goals.find(n=>n.id===s.id),e.child).length>0;return qe.find(s=>s.area===a.area&&i(s))||null}function uc(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:il(e).map((a,o)=>({goalId:a.id,trials:X(a.id).trials,done:0,bag:[],seed:t+o*101}))}}function sl(e,t,a=Date.now()){let o=t.filter(s=>{let n=X(s),d=e.goals.find(p=>p.id===s);return n&&ce(n,d,e.child).length>0}),i=o.length?o:Do.slice(0,2);return{seed:a,index:0,reward:null,activities:i.map((s,n)=>({goalId:s,trials:X(s).trials,done:0,bag:[],seed:a+n*101}))}}function mc(e,t=Date.now()){let a=X(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function L(e,t,a,o,i,s=[]){let n=ce(a,t,e.child),d=((t==null?void 0:t.learned)||[]).filter(u=>n.includes(u)),p=n.filter(u=>!d.includes(u)),c=T(i+o*7),h=u=>e.trials.filter(m=>m.g===a.id&&m.x===u).length,g=o%3===2&&d.length?d:p.length?p:n;return c.shuffle(g.filter(u=>!s.includes(u))).sort((u,m)=>h(u)-h(m))[0]??c.pick(n)}var Be="#2e3a3f",yt="#c98f5e";function we({holding:e="",mood:t="happy",arms:a,legs:o,behind:i="",wear:s=""}={}){let n="#c98f5e",d="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${Be}" opacity=".12"/>${i}<circle cx="40" cy="30" r="15" fill="${n}" stroke="${Be}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${n}" stroke="${Be}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${d}"/><circle cx="100" cy="30" r="7" fill="${d}"/>${o??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${Be}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${Be}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${Be}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${Be}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${n}" stroke="${Be}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${d}"/><circle cx="58" cy="54" r="4" fill="${Be}"/><circle cx="82" cy="54" r="4" fill="${Be}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${Be}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`}${s}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${n}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var ri=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${Be}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,bc=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${Be}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${Be}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${Be}" stroke-width="3"/></svg>`,wc=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${Be}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${Be}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,xc='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',ws=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],yc=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${Be}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${Be}" stroke-width="2"/></svg>`,_o=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,de=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,O={find:de('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:de('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:de('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:de('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:de('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:de('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:de('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:de('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:de('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:de('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:de('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:de('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:de('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:de('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:de('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:de('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:de('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:de('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:de('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:de('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:de('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:de('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:de('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:de('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:de('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:de('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:de('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:de('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:de('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:de('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:de('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:de('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:de('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:de('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var wb=ri.replace('class="basket-art"','class="basket-art basket-back"'),kc={id:"find",icon:O.find,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag),d=T(i+o*13),p=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(o>1&&!t.child.calm?1:0)+R(t.child)),c=d.shuffle(ce(e,a,t.child).filter(h=>h!==n)).slice(0,p-1);return{target:n,items:d.shuffle([n,...c]),letter:e.variant==="letter",photoTurn:o%2===1,last:o>=(s.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?r("Everything is in the basket. Take the basket to the till to pay."):e.letter?r`Find the letter ${e.target}. ${e.target}, like ${os[e.target]}.`:r`Can you find the ${k(e.target)}?`,model:e=>e.phase==="pay"?r("Move the basket to the till."):e.letter?r`Here is the letter ${e.target}.`:r`Here is the ${k(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let o=n=>e.letter?l`<span class="letter-card">${n}</span>`:S(n,{photo:e.photoTurn}),i=e.letter?l`<b class="bubble-letter">${e.target}</b>`:t.level>=3?S(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"",s=n=>n===e.target&&(e.phase!=="find"||t.done);return l`<div class="shop">
      <div class="shop-shelf">
        ${b(yc)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((n,d)=>l`<div class="shop-row row-${d}">
              ${n.map(p=>l`<button
                    class="thing ${t.wrongId===p?"nope":""} ${s(p)?"bought":""}"
                    ${s(p)?"disabled":""}
                    data-act="pick"
                    data-arg="${p}"
                    data-drag="${p}"
                    aria-label="${e.letter?r("Letter ")+p:k(p)}"
                  >
                    ${o(p)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.phase==="pay"?l`<span class="speech-word">${r`Time to pay!`}</span>`:l`${e.letter?r("Letter"):l`<span class="speech-word">${k(e.target)}</span>`}
              ${i}`}
        </div>
        <div class="teddy-wrap">${b(we())}</div>
        ${e.phase==="pay"?l`<button class="till" data-act="pay" data-drop="till" aria-label="${r`The till: pay here`}">
              ${S("cash-register")}<b>${r`Till`}</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?b('data-drag="basket"'):""}
          aria-label="${r`Teddy's basket: ${a.bag.length} things`}"
        >
          ${b(wb)}${b(ri)}
          <div class="basket-items">
            ${a.bag.map(n=>l`<span class="in-basket"
                  >${e.letter?l`<span class="letter-card small">${n}</span>`:S(n)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,o){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?r`That is the letter ${a}. Find the letter ${e.target}.`:r`That is the ${k(a)}. Find the ${k(e.target)}.`,"wrong"):(o.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?r`Yes! The letter ${e.target}. That is everything!`:r`Yes! The ${k(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,o){if(e.phase==="pay")return e.phase="paid",t.sayNow=r`Beep! Teddy pays for ${o.bag.length} things.`,"right"}},drop(e,t,a,o,i){return a==="basket"?o==="till"?this.act.pay(e,t,null,i):void 0:o==="basket"?this.act.pick(e,t,a,i):void 0},praise:e=>e.phase==="paid"?r("Shopping done! Teddy says thank you for helping."):e.letter?r`Yes! The letter ${e.target}.`:r`Yes! The ${k(e.target)} goes in the basket.`};var nl={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"};y(nl,Object.keys(nl));var $c=(e,t)=>{var a;return nl[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},vc={id:"sort",icon:O.sort,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=ce(e,a,t.child);s.pair||(s.pair=n[Math.floor(i/101)%n.length]||"food|toys");let[d,p]=s.pair.split("|"),c=T(i+o*17),h=o%2?p:d,g=s.bins?Object.values(s.bins).flat():[],f=c.pick(e.groups[h].members.filter(u=>!g.includes(u)));return s.bins||(s.bins={[d]:[],[p]:[]}),{groups:[d,p],item:f,answer:h,answerName:$c(e,h),target:s.pair}},say:e=>r`Where does the ${k(e.item)} go?`,model:e=>r`The ${k(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,o){return l`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""} ${t.done?"bought":""}"
          ${t.done?"disabled":""}
          data-drag="item"
          data-act="hear"
          aria-label="${r`${k(e.item)}: tap a home for it`}"
        >
          ${S(e.item)}
        </button>
        <span class="thing-name">${k(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(i=>{let s=o.groups[i];return l`<button
            class="home"
            data-act="bin"
            data-arg="${i}"
            data-drop="${i}"
            aria-label="${r`Put it with ${s.name}`}"
          >
            <span class="home-pic">${S(s.home)}</span><b>${s.name}</b>
            <span class="home-items"
              >${(a.bins[i]||[]).map((n,d,p)=>l`<span
                    class="in-home ${t.done&&i===e.answer&&d===p.length-1?"new":""}"
                    >${S(n)}</span
                  >`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,o,i){return a!==e.answer?(t.wrongId=a,t.wrongSay=r`The ${k(e.item)} does not go with the ${$c(i,a)}. Where does it go?`,"wrong"):(o.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,o,i,s){return this.act.bin(e,t,o,i,s)},praise:e=>r`Yes! The ${k(e.item)} goes with the ${e.answerName}.`};var fe=(e,t="card")=>e?t==="gap"?l`disabled aria-hidden="true" data-kept="gap"`:l`disabled data-kept="card"`:"",Te=e=>e?l`<i class="kept-tick" aria-hidden="true">✓</i>`:"";var Sc=["First","Next","Then","Last"];y(Sc,"*");var Tc=(e,t)=>e===0?r("First"):e===t-1?r("Last"):Sc[e]||r("Then"),Mc={id:"sequence",icon:O.sequence,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*23),p=e.routines[n]||Object.values(e.routines)[0],c=p.steps,h=c.map((g,f)=>f);for(let g=0;g<6&&h.every((f,u)=>f===u);g++)h=d.shuffle(h);return{target:n,name:p.name||"",steps:c,order:h,placed:[]}},say:e=>r`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Tc(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return l`<div class="seq">
      ${e.name?l`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,i],s)=>{let n=e.placed.includes(s),d=s===e.placed.length;return l`<li
            class="slot ${n?"filled":""} ${d?"next":""}"
            ${d?l`data-drop="slot"`:""}
          >
            <span class="slot-word">${Tc(s,a)}</span>
            ${n?l`${S(o)}<span class="card-words">${i}</span>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.map(o=>l`<button
              ${fe(e.placed.includes(o),"card")}
              class="seq-card ${t.wrongId===String(o)?"nope":""}"
              data-act="card"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${e.steps[o][1]}"
            >
              ${S(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span> ${Te(e.placed.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let o=Number(a);return o!==e.placed.length?(t.wrongId=a,t.wrongSay=e.placed.length?r`${e.steps[o][1]} comes later. What comes next?`:r`${e.steps[o][1]} comes later. What comes first?`,"wrong"):(e.placed.push(o),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>r`Yes! ${e.steps.map((t,a)=>a?Ye(t[1]):t[1]).join(r(", then "))}.`};var zc={id:"build",icon:O.build,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*29),p=[...n],c=t.child.calm?[]:d.shuffle(t.child.taught.filter(g=>!p.includes(g)&&Bt.includes(g))).slice(0,1),h=d.shuffle([...p.map((g,f)=>({l:g,i:f})),...c.map(g=>({l:g,i:-1}))]).map((g,f)=>({...g,k:f}));return{target:n,letters:p,tiles:h,placed:[],spoken:ce(e,a,t.child).length}},say:e=>e.placed.length?r`Next sound in ${e.target}?`:r`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?r`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return l`<div class="build">
      <div class="build-pic">${S(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,o)=>{let i=o<e.placed.length,s=o===e.placed.length;return l`<span
            class="lslot ${i?"filled":""} ${s?"next":""}"
            ${s?l`data-drop="slot"`:""}
            >${i?a:t.level>=3&&s?l`<i class="hint">${a}</i>`:""}</span
          >`})}
      </div>
      <div class="build-tiles">
        ${e.tiles.map(a=>e.placed.includes(a.k)?l`<span class="tile used" aria-hidden="true"></span>`:l`<button
                class="tile ${t.wrongId===String(a.k)?"nope":""}"
                data-act="tile"
                data-arg="${a.k}"
                data-drag="${a.k}"
                aria-label="${r`Letter ${a.l}`}"
              >
                ${a.l}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){let o=e.tiles[Number(a)];if(o)return o.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=r`That says /${o.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(o.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>r`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var It={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}};y(It,"*");var xb='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',yb=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Lc={id:"place",icon:O.place,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i),d=T(i+o*31),p=ce(e,a,t.child).filter(c=>It[c]);return p.length<2&&(p=[...new Set([...p,"on","in"])].slice(0,2)),s.toys||(s.toys=d.shuffle(yb)),{target:n,spots:p,toy:s.toys[o%s.toys.length],at:null}},say:e=>r`Put the ${k(e.toy)} ${It[e.target].words}.`,model:e=>r`${It[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=l`<span class="toy-pic">${S(e.toy)}</span>`;return l`<div class="place">
      <div class="place-scene">
        ${b(wc)}
        ${e.at?l`<span
              class="placed"
              style="left:${It[e.at].toy[0]-It[e.at].toy[2]/2}%;bottom:${100-It[e.at].toy[1]}%;width:${It[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${b(xb)}
        ${e.spots.map(o=>{let[i,s,n,d]=It[o].box;return l`<button
            class="spot spot-${o} ${t.wrongId===o?"nope":""}"
            style="left:${i}%;top:${s}%;width:${n}%;height:${d}%"
            data-act="spot"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${It[o].words}"
          ></button>`})}
      </div>
      ${e.at?"":l`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${r`${k(e.toy)}: tap where it goes`}"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=r`That is ${It[a].words}. Put the ${k(e.toy)} ${It[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.spot(e,t,o)},praise:e=>r`Yes! The ${k(e.toy)} is ${It[e.target].words}.`};var jc={id:"spy",icon:O.spy,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*37),p=t.child.calm?3:Math.min(ws.length,5+R(t.child)),c=d.shuffle([n,...d.shuffle(ce(e,a,t.child).filter(g=>g!==n&&e.clues[g])).slice(0,p-1)]),h=d.shuffle(ws.map((g,f)=>f)).slice(0,c.length);return{target:n,clue:e.clues[n]||r("is here"),things:c.map((g,f)=>({id:g,spot:ws[h[f]]})),found:!1}},say:e=>r`I spy something that ${e.clue}.`,model:e=>r`It is the ${k(e.target)}. The ${k(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return l`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>${r`I spy something that ${l`<b>${e.clue}</b>`}`}.</span>
        ${t.level>=3&&!e.found?l`<span class="clue-pic">${S(e.target)}</span>`:""}
        ${e.found?l`<span class="spy-answer"
              ><span class="clue-pic">${S(e.target)}</span><b>${k(e.target)}</b></span
            >`:""}
      </div>
      <div class="spy-room">
        ${b(xc)}
        ${e.things.map(({id:a,spot:o})=>{let i=o.w*1.3/600*100;return l`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${o.x/600*100-i/2}%;bottom:${100-o.y/380*100}%;width:${i}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${k(a)}"
          >
            ${S(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=r`That is the ${k(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,o){return o==="clue"?this.act.spy(e,t,a):void 0},praise:e=>r`Yes! The ${k(e.target)} is something that ${e.clue}.`};var ii=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',Oe={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}};y(Oe,"*");var Da={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"};y(Da,Object.keys(Da));var ua={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",again:"Teddy stopped. Ask for more blocks!",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",again:"Teddy stopped. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",again:"Teddy stopped. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}};y(ua,"*");var Nc={id:"ask",icon:O.ask,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=t.child.calm,d=ce(e,a,t.child),p=T(i+o*41);if(e.variant==="more"){let u=d.filter(v=>ua[v]),m=u.length?u:Object.keys(ua);return{more:!0,target:m[(Math.floor(i/7)+o)%m.length],phase:"ask",count:0,need:n?3:5,strip:[]}}s.played||(s.played=[]);let c=d.filter(u=>Oe[u]),h=c.filter(u=>!s.played.includes(u)),g=n?Math.min(2,e.choices):e.choices,f=p.shuffle(h.length>=2?h:c).slice(0,g);return{more:!1,target:null,things:f,strip:[],phase:"ask",mixup:o===1&&!n&&f.length>1,room:[...s.played],last:o>=(s.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?ua[e.target].end:e.count?ua[e.target].again:ua[e.target].start:e.phase==="check"?r`Teddy gave you the ${k(e.given)}. Is that what you wanted?`:e.phase==="play"?Oe[e.target].go:r("Which toy do you want to play with? Ask Teddy with the board.")},model(e){return e.more?e.phase==="end"?`${ua[e.target].endTap}.`:r("More. I want more."):e.phase==="check"?r`If you wanted the ${k(e.asked)}, tap “No”.`:e.phase==="play"?Oe[e.target].taps?r`Tap the ${k(e.target)}.`:r`Move the ${k(e.target)} to the ${Da[Oe[e.target].spot]}.`:r`I want … ${k(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?Oe[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${Oe[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?Sb(e):kb(e,t)},undo:e=>e.phase==="ask"&&e.strip.length?["clear"]:null,other:e=>!e.more&&e.phase==="ask"?["askOther"]:null,act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(o=>o.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},askOther(e,t){if(e.more||e.phase!=="ask")return;let a=Object.keys(Oe),o=a.filter(s=>!e.things.includes(s)),i=(e.others=(e.others||0)+1)*e.things.length;return e.things=e.things.map((s,n)=>o[(i+n)%o.length]),e.strip=e.strip.filter(s=>s.core),t.sayNow=r("Something else? Teddy brings other toys."),"step"},speak(e,t){var n;if(e.phase!=="ask")return;let a=e.strip.some(d=>d.core),o=(n=e.strip.find(d=>!d.core))==null?void 0:n.id,i=a&&o&&!e.more?r`I want ${k(o)}`:[a?e.more?r("more"):r("I want"):"",o?k(o):""].filter(Boolean).join(" "),s=i?`${i[0].toUpperCase()}${i.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${s} ${ua[e.target].end}`):t.sayNow=r`${s} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&o?(e.asked=o,e.mixup?(e.given=e.things.find(d=>d!==o),e.phase="check",t.sayNow=r`${s} Teddy gives you … the ${k(e.given)}?`,"step"):ll(e,t,o,r`${s} Here you are!`)):(t.sayNow=a?r`${s} … What do you want?`:r`${s} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,ll(e,t,e.asked,r`No, I want the ${k(e.asked)}. Oops! Sorry, here is the ${k(e.asked)}.`)},yes(e,t){if(e.phase==="check")return ll(e,t,e.given,r`Yes, the ${k(e.given)} is fine too. Here you are!`)},pickToy(e,t){if(!(e.phase!=="play"||Oe[e.target].taps))return e.held=!0,t.sayNow=r`Now tap the ${Da[Oe[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let o=Oe[e.target].spot;if(o)return a!==o?(t.sayNow=r`The ${k(e.target)} goes to the ${Da[o]}.`,"miss"):(e.phase="done",t.sayNow=Oe[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!Oe[e.target].taps))return e.beats++,e.beats>=Oe[e.target].taps?(e.phase="done",t.sayNow=Oe[e.target].done,"right"):(t.sayNow=r("Boom!"),"step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=ua[e.target].done,"right"}},drop(e,t,a,o){if(o==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&o!=="strip")return this.act.playAt(e,t,o)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return r`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?r`You told Teddy “No” and asked again. That fixed it!`:r`You asked for the ${k(e.target)}, and you played with it.`;return e.last?r`${t} Look at your playroom!`:t}};function ll(e,t,a,o){return e.target=a,e.phase="play",t.sayNow=`${o} ${Oe[a].go}`,"step"}function Ac(e,t,a){let o=e.phase==="play"&&Oe[e.target].spot===t,i=l`${t==="teddy"?l`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${b(we())}</span>`:S(t)}${a.map(s=>l`<span class="room-toy ${s===e.target?"new":""} at-${t}">${S(s)}</span>`)}`;return o?l`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${Da[t]}"
      >
        ${i}
      </button>`:l`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${Da[t]}"
        >${i}</span
      >`}function kb(e,t){let a=e.phase==="done",o=[...e.room,...a?[e.target]:[]],i=new Set(o.map(d=>Oe[d].spot).filter(Boolean));e.phase==="play"&&Oe[e.target].spot&&i.add(Oe[e.target].spot),i.delete("teddy");let s=o.filter(d=>Oe[d].taps),n=e.things.filter(d=>d!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return l`<div class="ask want">
    <div class="ask-room" aria-label="${r`Playroom`}">
      <div class="ask-shelf" role="img" aria-label="${r`Teddy’s shelf: ${n.map(k).join(", ")}`}">
        ${n.map(d=>l`<span class="shelf-toy">${S(d)}</span>`)}
      </div>
      <div class="ask-floor">
        ${Ac(e,"teddy",o.filter(d=>Oe[d].spot==="teddy"))}
        ${[...i].map(d=>Ac(e,d,o.filter(p=>Oe[p].spot===d)))}
        ${s.length?l`<span class="room-spot spot-drum">${S("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${$b(e,t)}</div>
  </div>`}function $b(e,t){if(e.phase==="check")return l`<div class="ask-given">
        <span class="given-toy" aria-label="${r`Teddy gave you the ${k(e.given)}`}"
          >${S(e.given)}</span
        >
        <p>
          ${r`Teddy gave you the ${l`<b>${k(e.given)}</b>`}. You asked for the ${l`<b>${k(e.asked)}</b>`}.`}
        </p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${b(ii("no"))}<b>${r`No, I want ${k(e.asked)}`}</b>
        </button>
        <button class="aac core yes" data-act="yes">
          ${b(ii("yes"))}<b>${r`Yes, that is fine`}</b>
        </button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=Oe[e.target];return l`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?l`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="${r`Tap the drum`}"
              >
                ${S(e.target)}
              </button>
              <span class="beats" aria-label="${r`${e.beats} of ${a.taps}`}">
                ${Array.from({length:a.taps},(o,i)=>l`<span class="${i<e.beats?"on":""}"></span>`)}
              </span>`:l`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="pickToy"
              data-drag="${e.target}"
              aria-pressed="${e.held?"true":"false"}"
              aria-label="${r`${k(e.target)}: pick it up, then tap the ${Da[a.spot]}`}"
            >
              ${S(e.target)}
            </button>`}
    </div>`}return l`${Cc(e,r("I want"))}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">
        ${b(ii("want"))}<b>${r`I want`}</b>
      </button>
      ${e.things.map(a=>l`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${S(a)}<b>${k(a)}</b>
          </button>`)}
    </div>`}function Cc(e,t){return l`<div class="strip" role="group" data-drop="strip" aria-label="${r`Your sentence`}">
    <span class="strip-words" aria-live="polite">
      ${e.strip.length?e.strip.map(a=>l`<span class="strip-card ${a.core?"core":""}"
                ><span class="strip-pic" aria-hidden="true"
                  >${a.core?b(ii(e.more?"more":"want")):S(a.id)}</span
                ><b>${a.core?t:k(a.id)}</b>
              </span>`):l`<span class="strip-empty">${r`Tap the cards to make a sentence`}</span>`}
    </span>
    <button
      class="speak"
      data-act="speak"
      aria-label="${r`Speak the sentence`}"
      ${e.strip.length?"":"disabled"}
    >
      🔊
    </button>
    ${e.strip.length?l`<button class="clear" data-act="clear" aria-label="${r`Clear the sentence`}">✕</button>`:""}
  </div>`}var Ko=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],vb=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],Tb=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Ic(e,t){if(t==="tower")return l`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(o,i)=>l`<span class="blk" style="--i:${i};--c:${Ko[i%Ko.length]}"></span>`)}</span
    >`;if(t==="bunch"){let o=vb.slice(0,e.count);return b(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true"><g>${o.map(([i,s])=>`<path d="M${i} ${s+22}Q${(i+40)/2+6} ${(s+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}</g>${o.map(([i,s],n)=>`<g class="bln" style="--i:${n}"><ellipse cx="${i}" cy="${s}" rx="16" ry="20" fill="${Ko[n%Ko.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${i-3} ${s+20}L${i} ${s+25}L${i+3} ${s+20}Z" fill="${Ko[n%Ko.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${i-6}" cy="${s-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=Tb.slice(0,e.count);return b(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([o,i])=>`<g><circle cx="${o}" cy="${i}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${o} ${i-11}L${o+1} ${i-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o+1} ${i-15}Q${o+7} ${i-19} ${o+9} ${i-14}Q${o+4} ${i-12} ${o+1} ${i-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function Sb(e){let t=ua[e.target],a=e.phase==="end",o=e.phase==="done",i=l`<span class="more-teddy"
      ><span class="teddy-wrap">${b(we())}</span>${t.kind==="bunch"?Ic(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Ic(e,t.kind)}`;return l`<div class="ask more k-${t.kind} ${o?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${r`${e.count} of ${e.need}`}"
        ><b>${e.count}</b> ${r`of ${e.need}`}</span
      >
      ${a?l`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${i}
          </button>`:l`<div class="more-play">${i}</div>`}
    </div>
    <div class="ask-board">
      ${a||o?l`<p class="hand-label">${o?t.done:t.end}</p>`:l`${Cc(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${b(ii("more"))}<b>${r`more`}</b>
              </button>
            </div>`}
    </div>
  </div>`}var Xo={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}};y(Xo,"*");var pl=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]];y(pl,"*");var Mb=["happy","ok","upset","upset"],zb='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',dl=3,Lb=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,jb=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Oc={id:"calm",icon:O.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[o,i]=pl[(a+t)%pl.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:o,worry:i}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?r("Breathe slowly with Teddy: tap the breath bubble."):e.picked?r`Give the ${k(e.picked)} to Teddy.`:r`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?r("Tap the flower and smell it. Breathe in slowly."):r("Now tap the candle and blow it out. Breathe out slowly."),model:e=>e.choose?e.given?r("In … and out. Tap the bubble for each slow breath."):e.picked?r`Move the ${k(e.picked)} to Teddy.`:r("Choose any one. What helps you?"):e.phase==="in"?r("Smell the flower."):r("Blow out the candle."),cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Ab(e,t);let a=e.phase==="out";return l`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${r`${e.breath} of ${dl} breaths`}">
        ${Array.from({length:dl},(o,i)=>l`<span class="dot ${i<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="${r`Smell the flower`}"
          ${e.phase==="in"?"":"disabled"}
        >
          ${b(Lb(a))}<b>${r`Smell`}</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="${r`Blow out the candle`}"
          ${e.phase==="out"?"":"disabled"}
        >
          ${b(jb(e.phase==="out"))}<b>${r`Blow`}</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=dl?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!Xo[a]))return e.picked=a,e.held=!0,t.sayNow=r`The ${k(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=r`${Xo[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?r("In … and out. A bit calmer."):r("In … and out. Nearly calm."),"step"):"right"}},drop(e,t,a,o){if(!(!e.choose||o!=="teddy")&&Xo[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?r("Breathe in… smell the flower."):r("Breathe out… whoosh."),praise:e=>e.choose?r`Teddy is calm again. The ${k(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:r("Three slow breaths. Well done.")};function Ab(e,t){let a=e.given?Xo[e.picked]:null,o=l`<div class="calm-meter" role="img" aria-label="${r`Teddy’s feelings: ${e.level} of 3`}">
    ${[3,2,1].map(s=>l`<span class="${s<=e.level?`on l${s}`:""}"></span>`)}
    <b
      >${e.level>=3?r("Big"):e.level===2?r("Smaller"):e.level===1?r("Small"):r("Calm")}</b
    >
  </div>`,i=l`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${b(we({mood:Mb[e.level],holding:(a==null?void 0:a.at)==="wrap"?zb:""}))}
    ${a&&a.at!=="wrap"?l`<span class="calm-used">${S(e.picked)}</span>`:""}
  </span>`;return l`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${S(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?i:l`<button
              class="calm-target ${e.picked?"ready":""}"
              data-act="give"
              data-drop="teddy"
              aria-label="${r`Teddy`}"
              ${e.picked?"":"disabled"}
            >
              ${i}
            </button>`}
        ${o}
      </div>
    </div>
    ${e.given?l`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>${r`Slow breath`}</b>
          </button>
          <p>${a.use}</p>
        </div>`:l`<div class="calm-grid">
          ${Object.keys(Xo).map(s=>l`<button
                class="calm-card ${e.picked===s?"chosen":""}"
                data-act="calm"
                data-arg="${s}"
                data-drag="${s}"
              >
                ${S(s)}<b>${k(s)}</b>
              </button>`)}
        </div>`}
  </div>`}var F="#2e3a3f",Nt=(e,t,a,o,i="")=>`<image class="${i}" href="${fa(e)}" x="${t}" y="${a}" width="${o}" height="${o}"/>`,xs=(e,t)=>e==="r"?t:-t;function Jo(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],i=o+xs(e,t)*Math.PI/180;return[a+34.5*Math.cos(i),104+34.5*Math.sin(i)]}function Y(e,t=0,{hold:a="",motion:o="",sleeve:i="",size:s=38,from:n=0}={}){let[d,p,c]=e==="r"?[100,116,106]:[40,24,34],h=xs(e,t),g=a&&!a.startsWith("<")?Nt(a,c-s/2,138-s/2,s,"t-held"):a,f=g?`<g class="t-hold" style="transform-origin:${c}px 138px">${g}</g>`:"";return`<g class="t-arm t-arm-${e} ${h?o:""}" style="--rot:${h}deg;--back:${-h}deg;--from:${xs(e,n)}deg;--from-back:${-xs(e,n)}deg"><path d="M${d} 104Q${p} 122 ${c} 138" fill="none" stroke="${i||yt}" stroke-width="13" stroke-linecap="round"/>${i?`<circle cx="${c}" cy="138" r="6.5" fill="${yt}"/>`:""}${f}</g>`}function er({lift:e=0,close:t=0}={}){let a=(o,i,s)=>`<g class="t-leg ${i}" style="--rot:${s}deg;transform-origin:${o+9}px 152px"><rect x="${o}" y="150" width="18" height="40" rx="8" fill="${yt}" stroke="${F}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function Ft({arms:e,legs:t,wear:a="",behind:o="",holding:i="",back:s="",front:n="",cls:d="",mood:p,box:c="-10 -14 250 214"}){let h=we({arms:e,legs:t,wear:a,behind:o,holding:i,...p?{mood:p}:{}}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${d}" viewBox="${c}" aria-hidden="true">${s}<g class="actor-bear">${h}</g>${n}</svg>`}var Hc={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","Splash! The ducks swim in the pond. Quack!"],egg:["cook","Crack, crack! Teddy cracks each egg into the bowl and makes pancakes."]};y(Hc,"*");var cl=e=>Hc[e]||["eat",r("Munch, munch! Teddy takes a bite of each one.")],Pc=(e,t)=>ve()?`${e} ${k(t)}${e===1||k(t).endsWith("s")?"":"s"}`:`${e} × ${k(t)}`,Ib=e=>l`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>l`<i></i>`)}</span>`,Wc={id:"count",icon:O.count,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*43),[p,c]=String(n).split("+").map(Number),h=c?p:0,g=Math.max(1,Math.min(10,c||p||3)),f=h+g;return{target:n,n:f,have:h,add:g,sum:h>0&&se(t.child)==="8-12",thing:d.pick(e.things),pile:Math.min(12,Math.max(3,g+2+d.int(2))),moved:[]}},say:e=>e.sum?r`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?r`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:r`Teddy wants ${Pc(e.n,e.thing)}. ${e.n===1?r("Put it"):r("Put them")} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?r`One more. Count with me: ${e.have+e.moved.length+1}.`:r`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,o)=>o).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?Nb(e):l`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${b(we())}</div>
        <div class="speech count-speech">
          ${e.sum?l`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:l`<b class="count-num">${e.n}</b>`}
          ${S(e.thing,{cls:"speech-thing"})} ${t.level>=3?Ib(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="${r`Things to count`}">
          ${Array.from({length:e.pile},(a,o)=>e.moved.includes(o)?l`<span class="pile-gap" aria-hidden="true"></span>`:l`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${o}"
                  data-drag="${o}"
                  aria-label="${r`${k(e.thing)}: put on the plate`}"
                >
                  ${S(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="${r`Teddy’s plate: ${e.have+e.moved.length}`}"
          >
            ${e.have?l`<span
                  class="count-bag"
                  role="img"
                  aria-label="${r`A bag of ${e.have} ${k(e.thing)}`}"
                  >${S(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,o)=>l`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${r`${k(e.thing)} ${o+1}: take it back`}"
                >
                  ${S(e.thing)}<span class="count-tag">${e.have+o+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="${r`Ring the bell: the plate is ready`}">
            ${r`🔔 Ready`}
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let o=Number(a);if(!(e.moved.includes(o)||o>=e.pile))return e.moved.push(o),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(o=>o!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=r`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,o){return o==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>r`${e.sum?r`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${Pc(e.n,e.thing)}. ${cl(e.thing)[1]}`};function Nb(e){let[t]=cl(e.thing),a=Array.from({length:e.n},(i,s)=>s),o=b(Ft({arms:t==="eat"?Y("l")+Y("r",152,{hold:e.thing,motion:"rub",size:30}):Y("l",-36)+Y("r",-36),box:"-10 -14 160 214"}));return l`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${o}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${cl(e.thing)[1]}">
      ${t==="cook"?l`<span class="use-row"
              >${a.map(i=>l`<span class="use-thing" style="--k:${i}">${S(e.thing)}</span>`)}</span
            >
            <span class="use-bowl"
              >${S("bowl")}<span class="use-made">${S("pancake")}</span></span
            >`:a.map(i=>l`<span class="use-thing" style="--k:${i}">${S(e.thing)}</span>`)}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var Bc={id:"pairs",icon:O.pairs,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*47),p=Math.max(2,Math.min(8,Number(n)||3)),c=d.shuffle(e.pool).slice(0,p);return{target:n,cards:d.shuffle([...c,...c]),open:[],matched:[]}},say:e=>e.matched.length?r("Find another pair."):r("Turn over two cards. Can you find a pair that matches?"),model:e=>e.open.length===1?r`Where is the other ${k(e.cards[e.open[0]])}? Here.`:r("Try this card."),cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((o,i)=>i!==t&&o===e.cards[t]):e.cards.findIndex((o,i)=>!e.matched.includes(i)&&!e.open.includes(i))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return l`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,o)=>{let i=e.open.includes(o)||e.matched.includes(o);return l`<button
          class="pair-card ${i?"up":""} ${e.matched.includes(o)?"matched":""}"
          data-act="flip"
          data-arg="${o}"
          aria-label="${i?k(a):r("Card ")+(o+1)+r(", face down")}"
          ${e.matched.includes(o)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${S(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let o=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(o)||e.open.includes(o))return"step";e.open.push(o);let i=e.cards[o];if(e.open.length===1)return t.sayNow=k(i),"step";let[s,n]=e.open;return e.cards[s]===e.cards[n]?(e.matched.push(s,n),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=r`${k(i)}. A pair!`,"step")):(t.sayNow=r`${k(i)}. Not the same. Look again.`,"miss")}},praise:e=>r`You found all ${e.cards.length/2} pairs!`};var M=e=>e==null?"":r(String(e)),P2=[z("red"),z("blue"),z("green"),z("yellow"),z("purple"),z("orange"),z("pink"),z("teal"),z("amber"),z("grey"),z("white"),z("brown"),z("black"),z("star"),z("moon"),z("heart"),z("ball"),z("circle"),z("square"),z("triangle"),z("diamond"),z("stripes"),z("dots"),z("empty"),z("circles"),z("squares"),z("triangles"),z("diamonds"),z("big"),z("small"),z("long"),z("short"),z("left"),z("right"),z("up"),z("down"),z("happy"),z("sad"),z("angry"),z("scared"),z("surprised"),z("calm"),z("worried"),z("tired"),z("legs"),z("face"),z("chest"),z("tummy"),z("hands"),z("eyes"),z("mouth"),z("horns"),z("smile"),z("teeth"),z("hat"),z("food"),z("drink"),z("decoration"),z("game"),z("bottle"),z("backpack"),z("cap"),z("stars"),z("block"),z("carriage"),z("on top"),z("next to"),z("yes"),z("change it"),z("ball"),z("car"),z("cookie"),z("basket"),z("box"),z("headphones"),z("water bottle"),z("sketchbook"),z("chases"),z("pushes"),z("tickles"),z("hugs"),z("splashes"),z("washes"),z("twice")];var Rc={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function Ec(e){let t=Rc[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Qc={id:"pattern",icon:O.pattern,make({goal:e,state:t,entry:a,round:o,seed:i}){let s=L(t,a,e,o,i),n=T(i+o*53),d=n.shuffle(Object.keys(Rc)),p=[...new Set(s)],c=[...s].map(m=>d[p.indexOf(m)]),h=c.length===2?8:Math.max(9,c.length*2+2),g=Array.from({length:h},(m,w)=>c[w%c.length]),f=[...new Set(c)],u=n.shuffle(t.child.calm?f:[...f,d.find(m=>!f.includes(m))]);return{target:s,beads:g,shown:h-2,options:u}},say:e=>r`${e.beads.slice(0,e.shown).map(M).join(", ")}. What comes next?`,model:e=>r`Next comes ${M(e.beads[e.shown])}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return l`<div class="pattern">
      <div class="string" role="list" aria-label="${r`The bead string`}">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,o)=>l`<span
              class="string-bead ${o>=e.shown?"empty":""} ${o===e.shown?"next":""} ${o===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${o===e.shown?l`data-drop="string"`:""}
              aria-label="${o<e.shown?M(a):M("empty")}"
            >
              ${o<e.shown?b(Ec(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>l`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${b(Ec(a))}<b>${M(a)}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=r`Not ${M(a)}. Say the pattern: ${e.beads.slice(0,e.shown).map(M).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,o){return o==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>M(e.beads[e.shown-1]),praise:e=>r`${e.beads.map(M).join(", ")}. You finished the pattern!`};var hl={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]};y(hl,"*");var po={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}};y(po,"*");var si=(e,t)=>e.replaceAll("{n}",t.friend.name);function qc(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Fc={id:"feel",icon:O.feel,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*59),p=d.pick(I),[c,h]=d.pick(hl[n]||hl.happy),g=ce(e,a,t.child).filter(w=>Kr.includes(w)),f=(g.length>=3?g:Kr).filter(w=>w!==n),u=d.shuffle([n,...d.shuffle(f).slice(0,t.child.calm?1:2+R(t.child))]),m=d.shuffle(["good","bad"]);return{target:n,friend:p,prop:c,story:h.replace("{n}",p.name),choices:u,kind:m,answered:!1}},say:e=>e.answered?r`${e.friend.name} feels ${M(e.target)}. What could you do? Give ${e.friend.name} a kind card.`:r`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?r`Kind: ${si(po[e.target].good[1],e).toLowerCase()}.`:r`${e.friend.name} feels ${M(e.target)}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return l`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${b(q(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${S(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?l`<p class="feel-question">
              <span class="feel-named">${b(qc(e.target))}</span> ${r`${e.friend.name} feels`}
              ${r`${l`<b>${M(e.target)}</b>`} . What could you do?`}
            </p>
            <div class="feel-kinds" role="group" aria-label="${r`What could you do?`}">
              ${e.kind.map(a=>{let[o,i]=po[e.target][a];return l`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${o}</span><b>${si(i,e)}</b>
                </button>`})}
            </div>`:l`<p class="feel-question">${r`How does ${l`<b>${e.friend.name}</b>`} feel?`}</p>
            <div class="feel-choices">
              ${e.choices.map(a=>l`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${b(qc(a))}<b>${M(a)}</b>
                  </button>`)}
            </div>`}
      ${e.helped?l`<p class="feel-help" role="status">${si(po[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=r`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=r`Yes, ${e.friend.name} feels ${M(e.target)}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!po[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=r`${si(po[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,o){if(o==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>r`${si(po[e.target].good[2],e)} You were a good friend.`};var co={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"};y(co,"*");var fl={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."};y(fl,"*");var Dc='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',gt=e=>{var t;return((t=I.find(a=>a.id===e))==null?void 0:t.name)||e},Yc={id:"catch",icon:O.catch,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*61),p=t.child.calm?d.shuffle([n,...d.shuffle(I.map(f=>f.id).filter(f=>f!==n)).slice(0,3)]):I.map(f=>f.id),c=e.variant==="clue",h=(c||t.child.calm?2:3)+(t.child.calm?0:R(t.child)),g=[n];for(;g.length<h;){let f=d.pick(p.filter(u=>u!==g.at(-1)&&!g.includes(u)));g.push(f)}return{target:n,clue:c,friends:p,chain:g,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?r`${gt(e.caught)} has the ball!`:gl(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return e.clue?r`Here is ${gt(t)}, the friend ${co[t]}.`:r`Here is ${gt(t)}.`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,o=e.friends.indexOf(e.caught),i=e.friends.indexOf(e.from),s=e.chain[e.k],n=e.k>=e.chain.length;return l`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${n?l`${r`${l`<b>${gt(e.caught)}</b>`} has the ball!`}`:e.clue?l`${r`${e.caught?l`${r`${l`<b>${gt(e.caught)}</b>`} has it.`} `:""}Throw to the friend`}
                <b>${co[s]}</b>.`:l`${r`${e.caught?l`${r`${l`<b>${gt(e.caught)}</b>`} has it.`} `:""}Throw to`}
                <b>${gt(s)}</b>.`}
        <span
          class="catch-dots"
          aria-label="${r`${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches`}"
          >${e.chain.map((d,p)=>l`<i class="${p<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((d,p)=>{let c=I.find(h=>h.id===d);return l`<button
            class="ring-kid ${t.wrongId===d?"nope":""} ${e.caught===d?"caught":""}"
            style="--i:${p}"
            data-act="throw"
            data-arg="${d}"
            data-drop="${d}"
            aria-label="${c.name}"
          >
            ${b(q(c,"happy",e.caught===d?"hold":""))}<span class="kid-name">${c.name}</span>
          </button>`})}
        ${e.caught?l`<button
              class="catch-ball flown ${i>=0?"pass":""} ${n?"":"held"}"
              style="--i:${o};--f:${i}"
              ${n?"disabled":l`data-drag="ball" data-act="hear"`}
              aria-label="${r`${gt(e.caught)} has the ball`}"
            >
              ${b(Dc)}
            </button>`:l`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="${r`The ball: tap a friend to throw it`}"
            >
              ${b(Dc)}
            </button>`}
      </div>
      ${e.caught?l`<p class="feel-help" role="status">${fl[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let o=e.chain[e.k];if(!(!o||!a||a==="ball"))return a===e.caught?(t.sayNow=r`${gt(a)} has the ball now. ${gl(e,o)}`,"say"):a!==o?(t.wrongId=a,t.wrongSay=e.clue?r`That is ${gt(a)}. Find the friend ${co[o]}.`:r`That is ${gt(a)}. Where is ${gt(o)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=r`${gt(a)} caught it! ${gl(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.throw(e,t,o)},praise:e=>r`${gt(e.caught)} caught it! ${fl[e.caught]}`};function gl(e,t){return e.clue?r`Throw the ball to the friend ${co[t]}.`:r`Throw the ball to ${gt(t)}.`}var ml={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Vc={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var Cb=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],ul=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Vc[e]}" fill="${ml[t][0]}" stroke="${ml[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,ho=(e,t)=>`${M(e)} ${M(t==="circle"?"ball":t)}`,Zc={id:"hunt",icon:O.hunt,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i),d=T(i+o*43),p=Number(n)||12;t.child.calm?p=Math.min(p,9):p=Math.min(20,p+4*R(t.child));let c=p<=9?3:p<=16?4:5,h=Math.max(2,Math.round(p/3));s.look||(s.look=d.shuffle(Cb));let[g,f]=s.look[o%s.look.length],u=Object.keys(ml).filter(A=>A!==g),m=Object.keys(Vc).filter(A=>A!==f),w=[];for(let A=0;w.length<p-h;A++)w.push(A%2?{shape:f,colour:d.pick(u)}:{shape:d.pick(m),colour:A%4?g:d.pick(u)});let v=d.shuffle([...Array.from({length:h},()=>({shape:f,colour:g,hit:!0})),...w]).map((A,be)=>({...A,i:be,found:!1}));return{target:String(p),size:p,cols:c,colour:g,shape:f,items:v,want:h,check:null}},say:e=>e.check!==null?r("Let’s check this row, one picture at a time."):r`Find every ${ho(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?r`Here is a ${ho(e.colour,e.shape)}.`:r("You found them all. Tap “I’ve looked everywhere”."),cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(o=>o.found).length;return l`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${b(ul(e.shape,e.colour))}</span>
        <span>${r`Find every ${l`<b>${ho(e.colour,e.shape)}</b>`}`}</span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((o,i)=>{let s=Math.floor(i/e.cols);return l`<button
            class="hunt-item ${o.found?"found":""} ${t.wrongId===String(o.i)?"nope":""} ${e.check===s?"checking":""}"
            data-act="pick"
            data-arg="${o.i}"
            ${o.found?"":l`data-drag="${o.i}"`}
            aria-label="${ho(o.colour,o.shape)}${o.found?r(", found"):""}"
          >
            ${b(ul(o.shape,o.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${r`${a} found`}">
          <span class="jar-items"
            >${e.items.filter(o=>o.found).map(o=>l`<span class="jar-item">${b(ul(o.shape,o.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">${r`✔ I’ve looked everywhere`}</button>
      </div>
    </div>`},act:{pick(e,t,a){let o=e.items[Number(a)];if(!(!o||o.found)){if(!o.hit)return t.wrongId=a,t.wrongSay=r`That is a ${ho(o.colour,o.shape)}. We are looking for ${ho(e.colour,e.shape)+(ve()?"s":"")}.`,"wrong";if(o.found=!0,e.check!==null){let i=e.items.findIndex(s=>s.hit&&!s.found);e.check=i<0?null:Math.floor(i/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(o=>o.hit&&!o.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=r("One is still hiding. Let’s check, row by row. Look at this row."),"step")}},drop(e,t,a,o){return o==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>r`You found all of them (${e.want}: ${ho(e.colour,e.shape)}), and you checked. Great looking!`};var Ob=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],Ya={box:{words:"into the box",verb:"Put"},basket:{words:"into the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}};y(Ya,"*");var ni=e=>r`${Ya[e.place].verb} the ${k(e.thing)} ${Ya[e.place].words}`,bl=e=>e.map((t,a)=>a?Ye(t):t).join(r(", then ")),Gc={id:"follow",icon:O.follow,make({goal:e,state:t,entry:a,round:o,seed:i}){let s=L(t,a,e,o,i),n=T(i+o*47),d=Math.max(1,Math.min(3,Number(s)||2))+R(t.child),p=n.shuffle(Ob).slice(0,d+(t.child.calm?1:2)),c=p.slice(0,d).map(h=>({thing:h,place:n.pick(Object.keys(Ya))}));for(let h=1;h<c.length;h++)c[h].place===c[h-1].place&&(c[h].place=n.pick(Object.keys(Ya).filter(g=>g!==c[h-1].place)));return{target:String(d),steps:c,mat:n.shuffle(p),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?r`Teddy said: ${bl(e.steps.map(ni))}. What’s next?`:r`Listen. Teddy says: ${bl(e.steps.map(ni))}.`,model:e=>{let t=e.steps[e.done];return t?r`${ni(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=o=>o.map(i=>l`<span class="in-it">${S(i)}</span>`);return l`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?l`<ol class="follow-steps">
              ${e.steps.map((o,i)=>l`<li class="${i<e.done?"did":i===e.done?"now":""}">
                    ${S(o.thing)}<span>${ni(o)}</span>
                  </li>`)}
            </ol>`:l`<b>${r`Teddy says… do it in order.`}</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(Ya).map(([o,i])=>l`<button
              class="follow-place place-${o} ${t.wrongId===o?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${o}"
              data-drop="${o}"
              aria-label="${o==="teddy"?r("Teddy"):r("the {place}",{place:M(o)})}${e.at[o].length?r(", has {things}",{things:e.at[o].map(k).join(" "+r("and")+" ")}):""}"
            >
              ${o==="teddy"?l`<span class="follow-teddy"
                    >${b(we())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:l`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[o])}</span>${b(o==="box"?bc("#7cc4a4"):ri)}</span
                  >`}
              <b>${o==="teddy"?r("Teddy"):M(o)}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="${r`Things on the mat`}">
        ${e.mat.filter(o=>!Object.values(e.at).flat().includes(o)).map(o=>l`<button
                class="thing follow-thing ${e.held===o?"held":""} ${t.wrongId===o?"nope":""}"
                data-act="thing"
                data-arg="${o}"
                data-drag="${o}"
                aria-pressed="${String(e.held===o)}"
                aria-label="${k(o)}"
              >
                ${S(o)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?k(a):null,"step"},place(e,t,a){let o=e.steps[e.done];if(!e.held)return t.sayNow=r("First pick up a thing."),"step";if(o){if(e.held!==o.thing||a!==o.place){t.wrongId=e.held!==o.thing?e.held:a;let i=e.steps.findIndex(s=>s.thing===e.held);return t.wrongSay=i>e.done?r`Nearly! The ${k(e.held)} comes later.`:i===e.done?r`The ${k(e.held)} goes somewhere else.`:r("Listen again."),e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${Ya[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,o){if(Ya[o])return e.held=a,this.act.place(e,t,o)},stepSay:e=>e.said,praise:e=>r`You did it all, in order: ${bl(e.steps.map(ni))}.`};var $l={20:{start:10,n:10,name:"track from 10 to 20"},30:{start:20,n:10,name:"track from 20 to 30"},zero:{start:-5,n:10,name:"track from minus 5 to 5 (across zero)"},tenths:{start:0,n:10,tenths:!0,name:"track from 0 to 1 in tenths"}};y($l,"*");var Uc=e=>{var t;return((t=$l[e])==null?void 0:t.name)||r`track to ${e}`},Pb=e=>$l[e]||{start:0,n:Number(e)||10},li=(e,t)=>e.tenths?(e.start*10+t)/10:e.start+t,vl=e=>ve()?e.toFixed(1):e.toFixed(1).replace(".",","),yl=e=>Number.isInteger(e)?String(Math.abs(e)):vl(Math.abs(e)),ys=(e,t)=>(li(e,t)<0?"−":"")+yl(li(e,t)),Ct=(e,t)=>li(e,t)<0?r`minus ${yl(li(e,t))}`:yl(li(e,t)),ks=(e,t)=>e.tenths?`${vl(t/10)} (${E(t,"{n} tenth","{n} tenths")})`:String(t),wl=(e,t,a)=>{let o=[];for(let i=t+1;i<=a;i++)o.push(Ct(e,i));return o.join(", ")},kl='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',xl=kl.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),Hb={1:[[30,30]],2:[[19,30],[41,30]],3:[[17,42],[30,18],[43,42]]},Wb=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${Hb[e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,_c={id:"track",icon:O.track,make({goal:e,state:t,entry:a,round:o,seed:i}){let s=L(t,a,e,o,i),n=T(i+o*53),{start:d,n:p,tenths:c=!1}=Pb(s),h=R(t.child)===0||t.child.calm?2:3,g=Array.from({length:p},()=>1+n.int(h)),f=Array.from({length:p},()=>1+n.int(h));return{target:String(s),start:d,tenths:c,end:p,most:h,pos:0,spins:g,tedSpins:f,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?E(e.roll,"You spun {amount}. Move {n} square. Count the numbers as you go.","You spun {amount}. Move {n} squares. Count the numbers as you go.",{amount:ks(e,e.roll)}):e.pos?r`${e.tedRoll?r`Teddy spun ${ks(e,e.tedRoll)}, to ${Ct(e,e.ted)}. `:""}Your turn: spin!`:r`${e.start||e.tenths?r`Start at ${Ct(e,0)}. `:""}Get your counter to ${Ct(e,e.end)}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);return e.roll?r`${wl(e,e.pos,t)}. Put the counter on ${Ct(e,t)}.`:r("Tap the spinner.")},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=e.pos>=e.end,o=Array.from({length:e.end},(i,s)=>s+1);return l`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll||a?"spun":""}"
          data-act="spin"
          aria-label="${a?r("Finished"):e.roll?r`You spun ${ks(e,e.roll)}`:r("Spin the spinner")}"
          ${e.roll||a?"disabled":""}
        >
          <span class="spin-face"
            >${a?l`<span aria-hidden="true">🏁</span>`:e.roll?b(Wb(e.roll)):l`<b>?</b>`}</span
          >
          <b>${a?r("Home"):e.roll?e.tenths?vl(e.roll/10):e.roll:r("Spin")}</b>
        </button>
        <p class="track-goal">
          ${r`Get to ${l`<b>${ys(e,e.end)}</b>`}`}! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${b(xl)}</span
            >${r`Teddy: ${e.ted?ys(e,e.ted):r("Start")}`}</span
          >
        </p>
      </div>
      <ol
        class="track-board"
        style="--n:${e.end}"
        aria-label="${r`Number track${e.start||e.tenths?r`, ${Ct(e,0)} to ${Ct(e,e.end)}`:""}`}"
      >
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?l`<span
                class="track-me"
                data-drag="me"
                aria-label="${r`Your counter, at the start${e.start||e.tenths?`, ${Ct(e,0)}`:""}`}"
                >${b(kl)}</span
              >`:""}
          ${e.ted===0?l`<span class="track-ted" aria-hidden="true">${b(xl)}</span>`:""}
          <b>${r`Start`}</b>${e.start||e.tenths?l` <b class="track-start-num">${ys(e,0)}</b>`:""}
        </li>
        ${o.map(i=>l`<li class="track-cell">
              <button
                class="track-sq ${i<=e.pos?"past":""} ${i===e.pos?"here":""} ${t.wrongId===String(i)?"nope":""} ${i===e.end?"last":""}"
                data-act="square"
                data-arg="${i}"
                data-drop="${i}"
                aria-label="${Ct(e,i)}${i===e.pos?r(", your counter is here"):""}"
              >
                <b>${ys(e,i)}</b>
                ${i===e.pos?l`<span class="track-me" data-drag="me" aria-hidden="true">${b(kl)}</span>`:""}
                ${i===e.ted?l`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${b(xl)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!(e.roll||e.pos>=e.end))return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let o=Number(a);if(!e.roll)return t.sayNow=r("Spin the spinner first."),"step";let i=Math.min(e.end,e.pos+e.left);if(o===e.pos)return;if(o===e.pos+1&&o<i)return e.pos=o,e.left--,t.sayNow=Ct(e,o),"step";if(o!==i){t.wrongId=a;let n=e.pos||e.start||e.tenths?Ct(e,e.pos):r("the start");return t.wrongSay=r`Count on from ${n}: ${wl(e,e.pos,i)}.`,"wrong"}let s=wl(e,e.pos,i);return e.pos=i,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=s+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${s}. ${e.ted>=e.end?r("Teddy got to the end! Now you finish too."):r`Teddy spins ${ks(e,e.tedRoll)}, to ${Ct(e,e.ted)}. Your turn!`}`):(e.tedRoll=0,t.sayNow=r`${s}. Spin again!`),"step")}},drop(e,t,a,o){return a==="me"?this.act.square(e,t,o):void 0},praise:e=>r`You got to ${Ct(e,e.end)}! Well played. Teddy says “Good game!”`};var Bb={c:"k",k:"c"},Tl=e=>e.charAt(0).toUpperCase()+e.slice(1),Kc={id:"sounds",icon:O.sounds,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*61),p=ha[n]||ha.s,c=p[0],h=t.child.calm,g=Math.min(o,2),f=d.shuffle(p.slice(1)).slice(0,h?2:2+g),u=Object.keys(ha).filter(w=>w!==n&&Bb[n]!==w),m=d.shuffle(u).slice(0,h?2:3+g).map(w=>d.pick(ha[w]));return{target:n,anchor:c,answers:f,choices:d.shuffle([...f,...m]),found:[]}},say:e=>e.found.length?r`${e.answers.length-e.found.length} more!`:r`${e.target}, like ${k(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return r`${Tl(k(e.anchor))}, ${k(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return l`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="${r`Letter ${e.target}, like ${k(e.anchor)}. ${e.found.length} of ${e.answers.length} found.`}"
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${S(e.anchor)}<i>${k(e.anchor)}</i></span>
          ${e.answers.map((a,o)=>e.found[o]?l`<span class="sound-pic new">${S(e.found[o])}<i>${k(e.found[o])}</i></span>`:l`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.map(a=>l`<button
              ${fe(e.found.includes(a),"card")}
              class="thing sound-choice ${t.wrongId===a?"nope":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${k(a)}"
            >
              ${S(a)}<b>${k(a)}</b> ${Te(e.found.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${Tl(k(a))}!`,"step")):(t.wrongId=a,t.wrongSay=r`${Tl(k(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,o){return o==="letter"?this.act.pick(e,t,a):void 0},praise:e=>r`You found them all! ${[e.anchor,...e.answers].map(k).join(", ")}: they all start with ${e.target}.`};var go={school:{name:"School day",for:"a school day",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming lessons",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}};y(go,"*");var Eb=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Rb='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Qb=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,Xc={id:"pack",icon:O.pack,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*67),p=go[n]||go.school,c=[...Eb,...Object.values(go).flatMap(g=>g.need).filter(g=>!p.need.includes(g))].filter((g,f,u)=>u.indexOf(g)===f),h=d.shuffle(c).slice(0,t.child.calm?1:3+R(t.child));return{target:n,name:p.name,for:p.for,need:p.need,shelf:d.shuffle([...p.need,...h]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?r`Look at your list. What else do we need for ${e.for}?`:r`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?r`The list says ${k(t)}. Put the ${k(t)} in the bag.`:r("Everything is in. Close the bag.")},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return l`<div class="pack">
      <div class="pack-list" role="list" aria-label="${r`My list for ${e.name}`}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>l`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${k(a)}${e.packed.includes(a)?r(", packed"):""}"
              >${S(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="${r`Things to pack`}">
          ${e.shelf.map(a=>l`<button
                ${fe(e.packed.includes(a),"gap")}
                class="thing pack-thing ${t.wrongId===a?"nope":""}"
                data-act="pack"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${k(a)}"
              >
                ${S(a)} ${Te(e.packed.includes(a))}
              </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="${r`The bag${e.packed.length?r(", with ")+e.packed.map(k).join(", "):r(", empty")}`}"
        >
          ${b(Rb)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>l`<span class="bag-item">${S(a)}</span>`)}</span
          >
          ${b(Qb(e.closed))}
        </div>
      </div>
      ${e.closed?"":l`<button class="big-btn go pack-close" data-act="close">${r`🎒 Close the bag`}</button>`}
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(o=>!e.packed.includes(o))||null),t.sayNow=r`The ${k(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=r`The ${k(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(o=>!e.packed.includes(o));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=r`Let’s check the list. Is the ${k(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,o){return o==="bag"?this.act.pack(e,t,a):void 0},praise:e=>r`The bag is ready for ${e.for}. You checked your list!`};var Z=96,xe="#2e3a3f",G=34,V=126,ea=.36,Ts=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),D=(e,t,a,o="",i=ea)=>`<g transform="translate(${a-70*i} ${Z-194*i}) scale(${i})">${Ts(q(e,t,o))}</g>`,kt=(e,t,a=ea,o=17)=>je(e,t,Z-62*a-1,o),he=(e=ea)=>Z-172*e,je=(e,t,a,o,i=0)=>`<image href="${fa(e)}" x="${t-o/2}" y="${a-o/2}" width="${o}" height="${o}"${i?` transform="rotate(${i} ${t} ${a})"`:""}/>`;function Me(e,t,a,{to:o=[e,t+16],w:i=a.length*6.4+12,shout:s=!1}={}){e=Math.min(160-i/2-2,Math.max(i/2+2,e));let n=17,d=e-i/2,p=t-n/2,c=`<path d="M${e-4} ${t+n/2-1}L${o[0]} ${o[1]}L${e+5} ${t+n/2-1}Z" fill="#fff" stroke="${xe}" stroke-width="1.6" stroke-linejoin="round"/>`,h=s?`<path d="${qb(d,p,i,n)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${d}" y="${p}" width="${i}" height="${n}" rx="8" fill="#fff" stroke="${xe}" stroke-width="1.6"/>`;return`${c}${h}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${s?"#c03a3a":xe}">${ca(a)}</text>`}function qb(e,t,a,o){let i=[],s=Math.max(4,Math.round(a/9));for(let n=0;n<=s;n++)i.push([e+a*n/s,n%2?t-4:t]);i.push([e+a+4,t+o/2]);for(let n=s;n>=0;n--)i.push([e+a*n/s,n%2?t+o+4:t+o]);return i.push([e-4,t+o/2]),"M"+i.map(n=>n.map(d=>d.toFixed(1)).join(" ")).join("L")+"Z"}var ma=(e,t,a=1,o="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${o}" stroke="${xe}" stroke-width="1"/>`,ta=(e,t,a=4,o="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${o}" stroke="${xe}" stroke-width=".8"/>`,Ze=(e,t,a=1,o=10)=>[-5,0,5].map((i,s)=>`<path d="M${e-a*(3+s*2)} ${t+i}H${e-a*(3+s*2+o)}" stroke="${xe}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),Ll=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,o,i])=>`<circle cx="${e+a}" cy="${t+o}" r="${i}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),di=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,jl=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,uo=(e,t,a="#7cc4e8")=>[0,6,12].map((o,i)=>`<path d="M${e+o} ${t+i%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${xe}" stroke-width=".6"/>`).join(""),ar=(e,t,a,o=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${xe}" stroke-width="1.4"${o?` transform="rotate(${o} ${e} ${t})"`:""}/>`,mo=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],Jc=(e,t=3)=>Array.from({length:t},(a,o)=>ar(e+(o%2?1:0),Z-6-o*12,mo[o])).join(""),Sl=e=>`<ellipse cx="${e}" cy="${Z-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${xe}" stroke-width="1.2"/>${je("cup",e-12,Z-6,13,-90)}`,Ml=e=>`<circle cx="${e-3.9}" cy="${Z-29*ea}" r="2.2" fill="#e2675b" stroke="${xe}" stroke-width=".6"/>`,Fb=e=>`<path d="M${e-30} ${Z}L${e-24} ${Z-76}H${e+24}L${e+30} ${Z}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${Z-76})"><path d="M${e-15} ${Z-76}V${Z-22}M${e+15} ${Z-76}V${Z-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${Z-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${xe}" stroke-width="1"/></g>${Ze(e+22,Z-26,-1,7)}`,eh=(e,t,a)=>`<g transform="translate(${a-70*.34} ${Z-204*.34}) scale(${.34})">${Ts(Xr(e,t))}</g>`,Db={join:[(e,t)=>`${Jc(80)}${D(e,"happy",G)}${D(t,"happy",V,"hold")}${kt("building-block",V)}${Me(G+6,12,r("Can I play?"),{to:[G+2,he()-2]})}${ma(80,38,.9)}`,(e,t)=>`${ar(64,Z-6,mo[0],20)}${ar(92,Z-5,mo[1],-35)}${ar(76,30,mo[2],50)}${ar(100,42,mo[3],-20)}${Ze(76,30,1,6)}${Ze(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${xe}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${D(e,"surprised",G)}${D(t,"angry",V)}${di(V,he()-6)}`,(e,t)=>`${Jc(92,2)}${D(e,"scared",24,"",.3)}${Me(26,22,r("…"),{to:[24,he(.3)-2],w:22})}${D(t,"happy",V,"hold")}${kt("building-block",V)}${jl(108,26)}`],turn:[(e,t)=>`${eh(t,"happy",V)}${D(e,"happy",G)}${Me(G+10,12,r("Me next?"),{to:[G+3,he()-2]})}${ma(84,40,.8)}`,(e,t)=>`${eh(t,"angry",V)}${D(e,"angry",G)}${Me(G+12,12,r("MINE!"),{to:[G+4,he()-2],shout:!0})}${di(V,14)}`,(e,t)=>`${Fb(V)}${Ll(86,Z-4)}${D(t,"scared",86)}${uo(62,40)}${D(e,"angry",G,"hold")}${Ze(G+30,74,-1,8)}`],fall:[(e,t)=>`${je("ball",82,Z-7,14)}${D(t,"sad",V)}${Ml(V)}${D(e,"happy",58,"hold")}${kt("first-aid-kit",58,ea,18)}${Ze(34,76,1,9)}${Me(62,12,r("Are you OK?"),{to:[60,he()-2]})}`,(e,t)=>`${je("ball",82,Z-7,14)}${D(e,"happy",G)}${Me(G+6,12,r("HA HA!"),{to:[G+2,he()-2],shout:!0})}${D(t,"sad",V)}${Ml(V)}${uo(V-18,46)}`,(e,t)=>`${je("ball",10,52,14)}${Ze(10,52,-1,10)}${D(e,"happy",46)}${Ze(72,70,-1,8)}${D(t,"sad",V)}${Ml(V)}<text x="${V}" y="${he()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${D(t,"happy",V,"hold")}${kt("picture",V,ea,19)}${D(e,"happy",G)}${Me(G+10,12,r("I like it!"),{to:[G+3,he()-2]})}${ma(80,36)}${ma(92,24,.7)}${ta(70,28)}`,(e,t)=>`${D(e,"angry",G)}${Me(G+6,12,r("Ugly!"),{to:[G+2,he()-2],shout:!0})}${D(t,"sad",V)}${je("picture",98,Z-4,15,80)}`,(e,t)=>`${D(e,"happy",20,"",.3)}${jl(30,30)}${Ze(44,70,-1,8)}${D(t,"sad",V,"hold")}${kt("picture",V,ea,19)}<text x="${V-22}" y="${he()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${Sl(90)}${D(t,"happy",V)}${D(e,"happy",62,"hold")}${kt("sponge",62)}${Ze(74,77,-1,6)}${ta(98,74,3)}${ta(84,82,2.5)}${Me(64,12,r("Sorry!"),{to:[62,he()-2]})}`,(e,t)=>`${Sl(88)}${D(t,"angry",V)}${uo(V-6,72,"#f5a83a")}${D(e,"happy",G)}<ellipse cx="${G}" cy="${he()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${Me(G+30,20,r("Not me!"),{to:[G+10,he()+8]})}`,(e,t)=>`${Sl(96)}${D(t,"angry",V)}${uo(V-6,72,"#f5a83a")}${di(V,he()-6)}${D(e,"scared",26)}${Ze(50,66,-1,12)}${Ll(60,Z-5)}`],lose:[(e,t)=>`${je("game-board",80,Z-8,26)}${D(e,"happy",G)}${D(t,"happy",V)}${Me(G+10,12,r("Good game!"),{to:[G+3,he()-2]})}${ma(80,40,.9)}${ta(92,30,3)}`,(e,t)=>`${je("game-board",80,34,26,35)}${Ze(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,o,i])=>`<circle cx="${a}" cy="${o}" r="3.2" fill="${i}" stroke="${xe}" stroke-width="1"/>`).join("")}${rt(80,14,r("CRASH!"),"#e2675b",14,-8)}${D(e,"angry",G)}${D(t,"surprised",V)}`,(e,t)=>`${je("game-board",80,Z-8,26)}${D(e,"angry",G)}${Me(G+10,12,r("CHEAT!"),{to:[G+3,he()-2],shout:!0})}${D(t,"angry",V)}${di(V,he()-6)}`],rules:[(e,t)=>`${je("ball",80,Z-7,14)}${D(e,"happy",G)}${D(t,"happy",V)}${Me(G+14,12,r("Yours first!"),{to:[G+3,he()-2]})}${ma(80,46,.9)}`,(e,t)=>`${je("ball",80,Z-7,14)}${D(e,"angry",G)}${Me(G+16,12,r("MY GAME!"),{to:[G+4,he()-2],shout:!0})}${D(t,"angry",V)}${di(V,he()-6)}`,(e,t)=>`${D(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${xe}" stroke-width="1"><circle cx="18" cy="${he(.3)-10}" r="6"/><circle cx="26" cy="${he(.3)-12}" r="7"/><circle cx="33" cy="${he(.3)-9}" r="5"/></g>${uo(17,he(.3)-3)}${Ze(42,70,-1,8)}${je("ball",104,Z-7,14)}${D(t,"sad",V)}`],newkid:[(e,t)=>`${D(t,"happy",V,"hold")}${kt("lunchbox",V,ea,17)}${D(e,"happy",G)}${Me(G+18,12,r("Sit with us?"),{to:[G+3,he()-2]})}${ma(84,44,.9)}`,(e,t)=>`${D(e,"happy",G)}${Me(G+4,14,r("psst…"),{to:[G+2,he()-2]})}${D(t,"sad",V,"hold")}${kt("lunchbox",V,ea,17)}${uo(V-22,44)}`,(e,t)=>`${D(e,"happy",30)}${Ze(54,70,-1,10)}${D(t,"sad",V,"hold")}${kt("lunchbox",V,ea,17)}<text x="${V}" y="${he()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${je("notebook",80,Z-9,20)}${D(e,"happy",G)}${D(t,"happy",V)}${zl(G+20,he()+4)}${zl(V-20,he()+4)}${Me(80,12,r("Try both!"),{to:[70,24]})}`,(e,t)=>`${je("notebook",80,Z-9,20)}${D(e,"angry",G)}${Me(G+14,12,r("Bad idea!"),{to:[G+3,he()-2],shout:!0})}${D(t,"sad",V)}${zl(V-20,he()+4,!0)}`,(e,t)=>`${D(e,"happy",G,"hold")}${kt("notebook",G,ea,17)}${D(t,"angry",V)}${Me(V-10,12,r("Mine too!"),{to:[V-3,he()-2]})}`]};function zl(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${xe}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${xe}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function ah(e,t,a,o){var s;let i=(s=Db[e])==null?void 0:s[t];return i?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${Z-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${i(a,o)}</svg>`:""}var bo=.42,fo=(e,t,a,o=bo)=>[e-70*o+t*o,Z-194*o+a*o],Yb={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function Ot(e,t,a,o,i=bo){let s=Ts(q(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),n=p=>`<path d="${p}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,d;if(o==="ears")d=n("M46 102Q24 94 38 64")+n("M94 102Q116 94 102 64");else if(o==="shakeL")d=n("M46 102Q24 104 6 110")+n("M94 102Q110 116 122 130");else{let p=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";d=n(p)+n(Yb[o]),o==="fist"&&(d+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${xe}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*i} ${Z-194*i}) scale(${i})">${s}${d}</g>`}var Jt=(e,t,a,o="")=>D(e,t,a,o,bo),$s=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${Z-196*t}) scale(${t})">${Ts(we({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,rt=(e,t,a,o="#6b5bd2",i=11,s=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${i}" font-weight="900" fill="${o}"${s?` transform="rotate(${s} ${e} ${t})"`:""}>${ca(a)}</text>`,th=(e,t,a,o="#ffd34d")=>`<path d="M${Array.from({length:16},(s,n)=>{let d=Math.PI*2*n/16,p=n%2?a*.55:a;return`${(e+Math.cos(d)*p).toFixed(1)} ${(t+Math.sin(d)*p).toFixed(1)}`}).join("L")}Z" fill="${o}" stroke="${xe}" stroke-width="1.4" stroke-linejoin="round"/>`,vs=e=>I[(I.indexOf(e)+3)%I.length],Vb={breathe:e=>{let[t,a]=fo(46,70,74),[o,i]=fo(46,124,128);return`${Jt(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${o} ${i}Q100 70 116 56" fill="none" stroke="${xe}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${xe}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${xe}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${rt(112,72,r("in… out…"),"#3a7cc2",10)}`},ask:e=>{let[t,a]=fo(46,112,50);return`${Ot(e,"happy",46,"raise")}${ta(t+8,a-6,4)}${ta(t-2,a-12,3)}${$s(128)}${Me(108,12,r("Help, please!"),{to:[64,24]})}`},corner:e=>`${je("sofa",116,Z-24,58)}${Jt(e,"happy",50,"hold")}${kt("pillow",50,bo,22)}${ma(118,26,1.1)}${rt(92,22,r("ahh…"),"#3a7cc2",11)}`,squeeze:e=>{let[t,a]=fo(46,70,132);return`${Jt(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${xe}" stroke-width="1.4"/>${Ze(t-16,a,-1,6)}${Ze(t+16,a,1,6)}${rt(112,46,r("squish!"),"#c0559a",15,-8)}${rt(122,70,r("and let go"),"#3a7cc2",10)}`},tell:e=>`${Jt(e,"sad",44)}${$s(124,.4)}${Me(52,12,r("I feel upset."),{to:[48,22]})}${ma(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,o)=>{let i=Math.PI*(1.05-o/9*1.1);return rt(112+Math.cos(i)*40,64-Math.sin(i)*46,o+1,mo[o%4],12)}).join("");return`${Ot(e,"happy",40,"raise")}${t}`},hit:e=>{let t=vs(e),[a,o]=fo(52,130,93);return`${Jt(t,"sad",128)}${uo(108,40)}${Ot(e,"angry",52,"fist")}${th(a+10,o,15)}${rt(a+10,o+4,r("POW!"),"#d64545",9)}`},shout:e=>{let t=vs(e);return`${Ot(t,"scared",130,"ears")}${Jt(e,"angry",40)}${Me(70,14,r("AAARGH!"),{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${Jt(e,"scared",34)}${Ze(58,60,-1,14)}${Ll(62,Z-5)}${$s(126,.38,"sad")}${Me(126,12,r("Where?"),{to:[126,22]})}`,throw:e=>`${Ot(e,"angry",40,"throw")}${ar(92,26,mo[1],30)}${Ze(92,26,1,8)}${je("cup",118,46,18,60)}${Ze(118,46,1,8)}${th(140,78,16,"#ffb3a7")}${rt(140,82,r("CRASH!"),"#d64545",8)}`,alarm:e=>`${je("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${rt(22,52,r("RING!"),"#d64545",10)}${je("door",138,Z-26,52)}${Ot(e,"happy",86,"ears")}${Ze(66,66,1,10)}`,lost:e=>{let[t,a]=fo(44,70,132);return`${je("teddy-bear",124,Z-34,30)}${je("box",124,Z-16,36)}${ta(142,52,4)}${Jt(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${xe}" stroke-width="2"/>${rt(100,26,r("Look!"),"#3a7cc2",12)}`},no:e=>{let[t,a]=fo(44,112,50);return`${je("ball",12,Z-6,13)}${Ot(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${xe}" stroke-width="1"/>${je("kite",132,20,30,-15)}${jl(96,70)}`},spill:e=>`<ellipse cx="128" cy="${Z-1}" rx="14" ry="3" fill="#f5a83a" stroke="${xe}" stroke-width="1"/><path d="M120 ${Z-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${xe}" stroke-width="1.2" stroke-linejoin="round"/>${Jt(e,"happy",50,"hold")}${kt("paper",50,bo,24)}${ta(70,56,4)}${ta(30,50,3)}${rt(118,40,r("Again!"),"#3a7cc2",12)}`,new:e=>`<path d="M104 ${Z}L112 56M148 ${Z}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${xe}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${je(t,102+a*22,32,18)}${rt(102+a*22,52,a+1,xe,8)}`).join("")}${Ot(e,"happy",44,"point")}`,lose:e=>`${je("game-board",80,Z-7,24)}${Ot(e,"happy",50,"shake")}${Ot(vs(e),"happy",104,"shakeL")}${ta(77,50,4)}${Me(80,12,r("Good game!"),{to:[56,22]})}`,left:e=>{let t=vs(e),a=I[(I.indexOf(e)+5)%I.length];return`${Ot(e,"happy",36,"raise")}${Me(36,12,r("Next game?"),{to:[30,22]})}${D(t,"happy",104,"",.32)}${D(a,"happy",140,"",.32)}${je("ball",122,Z-6,12)}`},test:e=>`${Jt(e,"happy",44,"hold")}${kt("notebook",44,bo,22)}${rt(96,40,r("A B C ✓"),"#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${xe}" stroke-width="1.2"/>${ta(118,16,3)}${rt(132,66,r("z z z"),"#6b5bd2",12)}`,chat:e=>`${Jt(e,"sad",44,"hold")}${e.extra==="aac"?"":kt("tablet",44,bo,20)}${$s(124,.4)}${Me(70,12,r("Look at this."),{to:[50,22]})}${ma(126,6,1)}`,mistake:e=>`<path d="M104 ${Z}L112 56M148 ${Z}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${xe}" stroke-width="2"/>${[0,1,2].map(t=>`${rt(104,26+t*12,t+1+".",xe,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?rt(146,27+t*12,r("✓"),"#2f8a57",11):""}`).join("")}${Ot(e,"happy",44,"point")}`,wait:e=>`${je("slide",124,Z-30,62)}${Ot(e,"happy",42,"raise")}${Me(88,14,r("1, 2, 3…"),{to:[70,26]})}`};function oh(e,t){let a=Vb[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${Z-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var or={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}};y(or,"*");var Al={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}};y(Al,"*");var Ge=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),rh={id:"social",icon:O.social,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*71),[p,c]=d.shuffle(I),h=or[n]||or.join,g=d.shuffle(h.choices.map((f,u)=>({i:u,words:f[0],mood:f[1],then:f[2]})));return{target:n,a:p,b:c,scene:h,choices:g,chosen:null,good:!1,did:0,task:Al[n]||Al.join}},say:e=>e.good?Ge(e.task.say,e):r`${Ge(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?Ge(e.task.say,e):r`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return Zb(e);let a=e.chosen===null?null:e.choices.find(o=>o.i===e.chosen);return l`<div class="social">
      <p class="social-story">${Ge(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?l`<span class="social-said">${Ge(a.words,e)}</span>`:""}
          ${b(q(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${S(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?r(", feels ")+a.mood:""}"
        >
          ${a?l`<span class="social-then ${e.good?"good":""}">${Ge(a.then,e)}</span>`:""}
          ${b(q(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?l`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${Ge(a.words,e)} → ${Ge(a.then,e)}
          </p>`:""}
      <p class="social-q">${r`What could ${l`<b>${e.a.name}</b>`} say or do?`}</p>
      <div class="social-choices">
        ${e.choices.map(o=>l`<button
              class="social-choice ${t.wrongId===String(o.i)?"nope":""} ${e.good&&o.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${o.i}"
              data-drag="${o.i}"
            >
              <span class="social-words">${Ge(o.words,e)}</span>
              ${b(ah(e.target,o.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let o=Number(a),i=e.choices.find(s=>s.i===o);if(i)return e.chosen=o,o!==0?(t.wrongId=a,t.wrongSay=r`${Ge(i.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${Ge(i.then,e).replace(/[“”]/g,"")} ${Ge(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=Ge(e.task.done,e),"right")}},drop(e,t,a,o){if(o==="say")return this.act.choose(e,t,a);if(o==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>r`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function Zb(e){let{need:t,tool:a}=e.task,o=e.did,i=o>=t,s=e.target,n=l`<b>${e.a.name}</b>`,d="",p=b(q(e.b,i||s!=="fall"?"happy":"sad")),c=!1;if(s==="join"){let g=[0,1,...Array.from({length:o*2},(f,u)=>u+2)];d=l`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="${r`Tower, ${g.length} blocks`}"
    >
      ${g.map(f=>l`<span
            class="tb ${f>1?f%2?"theirs":"mine":""} ${f>=o*2&&f>1?"new":""}"
          ></span>`)}
    </div>`}else if(s==="turn")d=l`<div class="social-count" aria-live="polite"><b>${Math.min(o,5)}</b> / 5</div>`,p="";else if(s==="fall")c=!0,d=S("ball");else if(s==="drawing")d=l`<div
      class="social-wall ${i?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${r`Hang the picture here`}"
    >
      ${i?S("picture"):l`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(s==="bump"){let g=t-o;d=l`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${r`Spilled juice`}"
    >
      <span class="social-cup">${S("cup")}</span>
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <ellipse
          class="puddle"
          cx="60"
          cy="28"
          rx="${8+g*16}"
          ry="${4+g*6}"
          fill="#f2a33a"
          opacity="${g?.85:0}"
        />
        ${g?"":'<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`}else if(!d){let g={lose:["⚀","⚃","⚅"],group:[r("Idea 1"),r("Idea 2")]}[s]||[];d=l`<div
      class="social-generic ${i?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${Ge(e.task.say,e)}"
    >
      ${S(e.scene.prop)}${i&&!g.length?l`<span class="social-placed">${S(a)}</span>`:""}
      ${g.length?l`<span class="social-marks">${g.slice(0,o).map(f=>l`<b>${f}</b>`)}</span>`:""}
    </div>`}let h=e.choices.find(g=>g.i===0);return l`<div class="social doing social-${s}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${Ge(h.words,e)} → ${Ge(h.then,e)}</p>
    <p class="social-story">${Ge(e.task.say,e)}</p>
    <div class="social-scene">
      ${s==="turn"&&i?l`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${b(q(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${r`${e.a.name} on the swing`}">
              ${b(Xr(e.a,"happy"))}${n}
            </div>`:l`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${b(q(e.a,"happy"))}${n}
          </div>`}
      ${s==="turn"&&!i?l`<button
            class="social-swing ${o?"push"+o%2:""}"
            data-act="doit"
            aria-label="${r`Push ${e.b.name} on the swing`}"
          >
            ${b(Xr(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${s==="turn"?"":l`<span class="social-prop">${d}</span>`}
      ${p?l`<div
            class="social-kid them"
            ${c?l`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${p}${s==="fall"&&i?l`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:d}
    </div>
    ${i?l`<p class="social-result good" role="status">${Ge(e.task.done,e)}</p>`:""}
    ${a&&!i?l`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${Ge(e.task.say,e)}">
          ${S(a)}
        </button>`:""}
  </div>`}var rr={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}};y(rr,"*");var Il=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,ih=(e,[t,a],[o,i],s,n=40)=>`<g class="t-fly" style="--dx:${Math.round(t-o)}px;--dy:${Math.round(a-i)}px;--lift:${-n}px">${Nt(e,o-s/2,i-s/2,s)}</g>`,Gb=`<path d="M180 156H224L221 141H184Z" fill="#c08850" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156L171 145L161 152Z" fill="#c08850" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156H224L214 164Z" fill="#6e4a2a" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M214 164L224 156V188L214 196Z" fill="#c08850" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>`,Ub=`<rect x="170" y="164" width="44" height="32" fill="#d9a066" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><path d="M192 166V194" stroke="#b37a3e" stroke-width="2"/>`,Ss='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',Sa="#3f8f5f",Nl=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${Sa}" stroke="${F}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${Sa}" stroke="${F}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${Sa}" stroke="${F}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,sh={throw:[()=>({arms:Y("l")+Y("r",0,{hold:"beanbag",size:30}),back:Il(196,160)}),()=>({arms:Y("l")+Y("r",-160,{hold:"beanbag",size:30})}),()=>({arms:Y("l")+Y("r",-78,{from:-160}),back:ih("beanbag",Jo("r",-160),[194,163],26,60)})],balance:[()=>({arms:Y("l")+Y("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+Il(206,42)}),()=>({arms:Y("l",-80)+Y("r",-80)}),()=>({arms:Y("l",-80)+Y("r",-80),legs:er({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:Y("l")+Y("r"),legs:er({close:4}),back:Ss}),()=>({arms:Y("l",-35)+Y("r",-35),legs:er({close:4}),back:Ss,cls:"crouch"}),()=>({arms:Y("l",-125)+Y("r",-125),legs:er({close:4}),back:Ss,cls:"jump"}),()=>({arms:Y("l",-35)+Y("r",-35),legs:er({close:4}),back:Ss,cls:"landed"})],catch:[()=>({arms:Y("l",45)+Y("r",45)}),()=>({arms:Y("l",45)+Y("r",45),back:Il(206,64),front:ih("ball",[224,40],[70,112],30,30)}),()=>({arms:Y("l",59)+Y("r",59),holding:Nt("ball",54,104,32)})],coat:[()=>({arms:Y("l",0,{sleeve:Sa})+Y("r",0,{sleeve:Sa}),wear:Nl(!0)}),()=>({arms:Y("l",59,{sleeve:Sa})+Y("r",59,{sleeve:Sa}),wear:Nl(!1)}),()=>({arms:Y("l",59,{sleeve:Sa})+Y("r",125,{sleeve:Sa,from:59}),wear:Nl(!1,!0)})]};function _b(e,t){let a=sh[e]||sh.throw,o=t<0?{arms:Y("l")+Y("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),i=e==="throw";return Ft({...o,back:(i?Gb:"")+(o.back||""),front:(o.front||"")+(i?Ub:""),cls:o.cls||""})}var lh={id:"move",icon:O.move,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*73),p=rr[n]||rr.throw,c=p.steps.map((h,g)=>g);for(let h=0;h<6&&c.every((g,f)=>g===f);h++)c=d.shuffle(c);return{target:n,m:p,order:c,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?r("What comes next in the plan?"):r`${e.m.goal} What do we do first?`:e.phase==="do"?r`Your turn: ${pi(e)[e.doing]}.`:e.phase==="check"?r("Did it work?"):r("What could make it easier?")},model(e){var t,a;return e.phase==="plan"?r`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?r`${pi(e)[e.doing]}. Then tap Done.`:e.phase==="check"?r("Tap how it went."):r`Try this: ${((a=e.m.tips.find(o=>!e.tips.includes(o[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=pi(e,!0);return l`<div class="move">
      <div class="move-goal ${e.reached?"reached":""}">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${nh(e)}-${e.tries}"
          >${b(_b(e.target,nh(e)))}</span
        >
        <p><b>${r`Goal:`}</b> ${e.m.goal}</p>
        ${e.reached?l`<span class="move-stamp">${r`✓ I did it!`}</span>`:""}
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="${r`Goal, plan, do, check`}">
          ${[r("Goal"),r("Plan"),r("Do"),r("Check")].map((o,i)=>l`<b
                class="${!e.reached&&i==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${e.reached||i<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${o}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?l`data-drop="plan"`:""} aria-label="${r`My plan`}">
          ${e.phase==="plan"?e.m.steps.map(([o,i],s)=>l`<li
                    class="move-slot ${s<e.plan.length?"filled":""} ${s===e.plan.length?"next":""}"
                    ${s===e.plan.length?l`data-drop="slot"`:""}
                  >
                    <span class="move-num">${s+1}</span>
                    ${s<e.plan.length?l`<span class="move-icon" aria-hidden="true">${o}</span>${i}`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([o,i,s],n)=>l`<li
                    class="move-slot filled ${s?"tip":""} ${e.phase==="do"&&n===e.doing?"doing":""} ${e.phase==="do"&&n<e.doing?"did":""}"
                  >
                    <span class="move-num">${n+1}</span
                    ><span class="move-icon" aria-hidden="true">${o}</span>${i}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.map(o=>l`<button
                  ${fe(e.plan.includes(o),"card")}
                  class="move-card ${t.wrongId===String(o)?"nope":""}"
                  data-act="card"
                  data-arg="${o}"
                  data-drag="${o}"
                >
                  <span class="move-icon" aria-hidden="true">${e.m.steps[o][0]}</span>${e.m.steps[o][1]}
                  ${Te(e.plan.includes(o))}
                </button>`):e.phase==="do"?l`<p class="move-now">
                  ${r`Get up and do step ${e.doing+1}:`}
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">${r`✔ Done`}</button>`:e.phase==="check"?l`<p class="move-now">${r`Did you reach the goal?`}</p>
                  <button
                    class="big-btn go ${e.reached?"chosen":""}"
                    data-act="worked"
                    aria-pressed="${e.reached?"true":"false"}"
                    ${e.reached?"disabled":""}
                  >
                    ${r`😀 Yes, I did it!`}
                  </button>
                  <button class="soft-btn move-tricky" data-act="tricky" ${e.reached?"disabled":""}>
                    ${r`🤔 Not yet, it was tricky`}
                  </button>`:e.m.tips.map((o,i)=>[o,i]).filter(([o])=>!e.tips.includes(o[1])).map(([[o,i],s])=>l`<button class="move-card tip" data-act="tip" data-arg="${s}" data-drag="${s}">
                        <span class="move-icon" aria-hidden="true">${o}</span>${i}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let o=Number(a);return o!==e.plan.length?(t.wrongId=a,t.wrongSay=r`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(o),t.sayNow=e.m.steps[o][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=r`Your turn: ${pi(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=pi(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow=r("Did it work?"),"step")},worked(e){if(!(e.phase!=="check"||e.reached))return e.reached=!0,"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow=r("Good trying. Practise this plan again another day."),e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow=r("That’s OK. What could make it easier?"),"step")},tip(e,t,a){if(e.phase!=="tip")return;let o=e.m.tips[Number(a)];if(!(!o||e.tips.includes(o[1])))return e.tips.push(o[1]),e.phase="do",e.doing=0,t.sayNow=r`New plan: ${o[1]}.`,"step"}},drop(e,t,a,o){if(o==="slot")return this.act.card(e,t,a);if(o==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?r("You made a plan, tried it and checked it. That is how moves get easier."):r`Goal, plan, do, check: you did it! ${e.m.name}!`};function nh(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function pi(e,t=!1){let a=[...e.tips.map(o=>[e.m.tips.find(s=>s[1]===o)[0],o,!0]),...e.m.steps.map(([o,i])=>[o,i,!1])];return t?a:a.map(o=>o[1])}var sr={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}};y(sr,"*");var ir={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};y(ir,"*");function Kb(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?Ft({arms:Y("l",59)+Y("r",59),holding:Nt(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?Ft({arms:Y("l")+Y("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${F}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${Nt(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):Ft({arms:Y("l",59,{motion:"rub"})+Y("r",59,{motion:"rub"}),holding:Nt(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||r("Pop!")}</text>`,box:"-10 -14 160 214"})}function Xb(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,o=S(t);return a&&t==="plate"&&(o=l`${S("plate")}<span class="on-plate">${S(e.s.prize)}</span>`),a&&t==="cup"&&(o=l`<span class="pour">${S(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${S("cup")}`),a&&t==="paper"&&(o=l`${S("paper")}${b('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),l`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${o}
  </div>`}var dh={id:"help",icon:O.help,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*79),p=sr[n]||sr.jar,c=["help",...d.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:n,s:p,words:d.shuffle(c),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?r`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:r("Give Teddy the “Help please” card."),cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return l`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a&&!e.used?l`data-drop="use" data-act="give" role="button" tabindex="0" aria-label="${e.s.use[1]}"`:l`role="img" aria-label="${r`Teddy`}"`}
          >
            ${b(Kb(e))}
          </div>
          ${Xb(e)}
        </div>
        ${e.used?"":l`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${S(e.s.prize)}<b>${r`Your ${k(e.s.prize)}`}</b>
            </button>`}
      </div>`}return l`<div class="help-game">
      ${e.helped?"":l`<p class="help-want">
            <span class="help-want-pic">${S(e.s.prize)}</span
            >${r`You want: ${l`<b>${r`the ${k(e.s.prize)}`}</b>`}`}
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${S(e.s.thing)} ${e.tried&&!e.helped?l`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="${r`Teddy`}">${b(we())}</div>
      </div>
      <div class="help-board" role="group" aria-label="${r`Talking board`}">
        ${e.words.map(a=>l`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${ir[a][0]}</span><b>${ir[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!ir[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?ir[a][2].replace("{t}",k(e.s.thing)).replace("{stuck}",e.s.stuck):r`${ir[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=r`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,o){if(o==="teddy")return this.act.word(e,t,a);if(o==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>r("You asked for help, and it worked!")};var nr={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};y(nr,"*");function Jb(e){return typeof e=="string"?l`<span class="story-thing">${S(e)}</span>`:e.fly?l`<span class="story-thing flying">${S(e.id)}</span>`:e.in?l`<span class="story-thing big combo"
      >${S(e.in)}<span class="story-in">${S(e.id)}</span></span
    >`:l`<span class="story-thing combo"
    >${S(e.id)}<span class="story-cover">${S(e.under)}</span></span
  >`}var ph={id:"story",icon:O.story,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*83),p=nr[n]||nr.rain,c=p.pages.map(h=>h.prompt[2]?d.shuffle(h.prompt[2]):[]);return{target:n,book:p,kid:I.find(h=>h.id===p.kid)||I[0],page:0,answered:!1,order:c}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?r("That is the end of the story. Tap “The end”."):t.prompt[0]==="guess"?t.more:r`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?r("Tap “The end”."):r("Turn the page."):t.prompt[0]==="pick"?r`It is the ${k(t.prompt[3])}.`:t.prompt[0]==="guess"?r("Any guess is fine. Choose one."):r("Talk about it together, then tap “We talked about it”.")},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[o,i]=a.prompt,s=e.page===e.book.pages.length-1;return l`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head">
            <b>${e.book.title}</b> ${r`· page ${e.page+1} of ${e.book.pages.length}`}
          </p>
          <div class="story-pic">
            <span class="story-kid">${b(q(e.kid,a.mood))}</span>
            ${a.show.map(Jb)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?l`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${i}</b></p>
        ${e.answered?l`<button class="big-btn go" data-act="turn">
              ${s?r("✔ The end"):r("▶ Turn the page")}
            </button>`:o==="talk"?l`<button class="big-btn go" data-act="talked">${r`💬 We talked about it`}</button>`:l`<div class="story-choices">
                ${e.order[e.page].map(n=>l`<button
                      class="thing story-choice ${t.wrongId===n?"nope":""}"
                      data-act="answer"
                      data-arg="${n}"
                      data-drag="${n}"
                      aria-label="${k(n)}"
                    >
                      ${S(n)}<b>${k(n)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let o=e.book.pages[e.page];if(!(e.answered||o.prompt[0]==="talk"))return o.prompt[0]==="pick"&&a!==o.prompt[3]?(t.wrongId=a,t.wrongSay=r`That is the ${k(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=o.prompt[0]==="guess"?r`The ${k(a)}? ${o.more}`:o.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,o){return o==="page"?this.act.answer(e,t,a):void 0},praise:e=>r`The end of “${e.book.title}”. Thank you for reading together!`};var Ms="#2e3a3f",lr=e=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="action-pic">${e}</svg>`,zs={help:{word:"Help",pic:lr(`<path d="M11 29C8 27.5 7 25.5 5.6 22.4L3.7 18.6C3.1 17.3 4.5 15.9 5.8 16.7L9 19V8.6C9 6.7 12 6.7 12 8.6V15V5.6C12 3.7 15 3.7 15 5.6V15V6.6C15 4.7 18 4.7 18 6.6V15.5V9.2C18 7.3 21 7.3 21 9.2V20C21 25 18.6 29 15 29Z" fill="#f6d3b3" stroke="${Ms}" stroke-width="2" stroke-linejoin="round"/>`)},again:{word:"Again",pic:lr('<path d="M25.5 16.5A9.5 9.5 0 1 1 22 8.8" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round"/><path d="M24.6 3.6L23.6 10.2L17.2 9.4" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},break:{word:"Break",pic:lr(`<path d="M8.5 25H24A5.2 5.2 0 0 0 24.4 14.6A7.4 7.4 0 0 0 10.4 12.6A6.2 6.2 0 0 0 8.5 25Z" fill="#fff" stroke="${Ms}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 20H20" stroke="#9ec9e8" stroke-width="2" stroke-linecap="round"/>`)},change:{word:"Change my answer",pic:lr('<path d="M9 13H20A7 7 0 0 1 20 27H13" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round"/><path d="M14 7L8 13L14 19" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},else:{word:"Something else",pic:lr(`<path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H23.5A3.5 3.5 0 0 1 27 7.5V18.5A3.5 3.5 0 0 1 23.5 22H14L8 27.5V22H8.5A3.5 3.5 0 0 1 5 18.5Z" fill="#e9e2fb" stroke="${Ms}" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="2" fill="#6a4fb5"/><circle cx="16" cy="13" r="2" fill="#6a4fb5"/><circle cx="21.5" cy="13" r="2" fill="#6a4fb5"/>`)},finished:{word:"Finished",pic:lr(`<circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${Ms}" stroke-width="2"/><path d="M9.5 16.5L14 21L22.5 11.8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`)}},ba=e=>b(zs[e].pic),$t=e=>l`${b(zs[e].pic)}<span>${zs[e].word}</span>`;y(zs,["word"]);var pr={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}};y(pr,"*");var ci={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},ew={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},tw={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},dr=150,ch="#d9534f",hi={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${F}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${F}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${ch}" stroke="${F}" stroke-width="2.5"/><path d="M70 92V160" stroke="${F}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${F}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${F}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${F}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${F}" stroke-width="2.5"/>`};function aw(e,t){let a=ew[e]||[],o=a[t]||{},i=a.slice(0,t+1),s=new Set(i.map(u=>u.wear).filter(Boolean)),n=u=>o.wear===u?"t-new":"",d="";s.has("shoes")&&(d+=`<g class="${n("shoes")}">${hi.shoes}</g>`),s.has("coat")&&(d+=`<g class="${n("coat")}">${hi.coat}</g>`),s.has("bag")&&(d+=`<g class="${n("bag")}">${hi.bagStraps}</g>`),s.has("hat")&&(d+=`<g class="t-hat ${n("hat")}">${hi.hat}</g>`);let p=s.has("coat")?ch:"",c="";if(o.tap){let[u,m]=Jo("r",ci.tap);c+=`<path d="M${u+22} ${m-44}H${u+2}Q${u-6} ${m-44} ${u-6} ${m-36}V${m-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${u+10}" y="${m-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${u+22}" y="${m-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,c+=[0,1,2].map(w=>`<ellipse class="t-drop" style="--i:${w}" cx="${u-6+(w-1)*3}" cy="${m-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(o.bubbles){let[u,m]=o.tap?Jo("r",ci.tap):[70,126];c+=[0,1,2,3].map(w=>`<circle class="t-bubble" style="--i:${w}" cx="${u-12+w*8}" cy="${m-2+w%2*6}" r="${4+w%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let h=Y("l",ci[o.l]||0,{hold:o.hl,motion:o.motion,sleeve:p})+Y("r",ci[o.r]||0,{hold:o.hr,motion:o.motion,sleeve:p}),g=s.has("bag")?`<g class="${n("bag")}">${hi.bagBack}</g>`:"",f="";if(e==="table"){let u=i.map(m=>m.lay).filter(Boolean);f=`<path d="M136 ${dr+4}V196M220 ${dr+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${dr}" width="112" height="8" rx="3" fill="#b8865a" stroke="${F}" stroke-width="2"/>`+u.map(m=>{let[w,v]=tw[m];if(m!==o.lay)return Nt(m,w-v/2,dr-v+2,v);let[A,be]=Jo("r",ci.table);return`<g class="t-new t-laid" style="--dx:${Math.round(A-w)}px;--dy:${Math.round(be-(dr-v/2))}px">${Nt(m,w-v/2,dr-v+2,v)}</g>`}).join("")}return Ft({arms:h,wear:d,behind:g,holding:c,front:f,cls:o.hop?"hop":""})}var hh={id:"model",icon:O.model,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*89),p=pr[n]||pr.wash,c=p.steps.map((h,g)=>g);for(let h=0;h<6&&c.every((g,f)=>g===f);h++)c=d.shuffle(c);return{target:n,show:p,phase:"watch",seen:0,done:[],order:c}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?r("What did you do next? Do it, then put the card in the Done row."):r`Now you do it for real! Do the first step, then put its card in the Done row.`},model:e=>{var t;return e.phase==="watch"?r("Tap “Next step” to watch the next one."):r`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[o,i]=a[e.seen];return l`<div class="model">
        <p class="model-title">${r`${l`<b>${e.show.name}</b>`} · Teddy shows you`}</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${b(aw(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">${r`Step ${e.seen+1} of ${a.length}`}</span>
            <span class="model-pic">${S(o)}</span>
            <b>${i}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((s,n)=>l`<span class="${n<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay" aria-label="${r`Again: watch Teddy again`}">
            ${$t("again")}
          </button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?r("▶ Next step"):r("✔ Now my turn")}
          </button>
        </div>
      </div>`}return l`<div class="model">
      <p class="model-title">${r`${l`<b>${e.show.name}</b>`} · Your turn: do it for real`}</p>
      <ol class="model-done" data-drop="done" aria-label="${r`Done`}">
        ${a.map(([o,i],s)=>l`<li class="${s<e.done.length?"filled":""} ${s===e.done.length?"next":""}">
              <span class="move-num">${s+1}</span>
              ${s<e.done.length?l`${S(o)}<span>${i}</span><i aria-hidden="true">✔</i>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.map(o=>l`<button
              ${fe(e.done.includes(o),"card")}
              class="model-card ${t.wrongId===String(o)?"nope":""}"
              data-act="did"
              data-arg="${o}"
              data-drag="${o}"
            >
              ${S(a[o][0])}<span>${a[o][1]}</span> ${Te(e.done.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let o=Number(a);return o!==e.done.length?(t.wrongId=a,t.wrongSay=r`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(o),e.done.length===e.show.steps.length?"right":(t.sayNow=r`Done: ${e.show.steps[o][1]}.`,"step"))}},drop(e,t,a,o){return o==="done"?this.act.did(e,t,a):void 0},praise:e=>r`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var Cl=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}];y(Cl,["box","a","b"]);var gh={id:"tenframe",icon:O.tenframe,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){var c;let n=L(t,a,e,o,i,(s==null?void 0:s.bag)||[]);(c=s==null?void 0:s.bag)==null||c.push(n);let d=Math.max(1,Math.min(9,Number(n)||7)),p=Cl[(o+i%3)%Cl.length];return{target:String(d),n:d,th:p,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:o}=e.th;return e.phase==="red"?r`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?r`Fill the empty spaces with ${o[1]}, to make 10.`:r`How many ${o[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?r`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?r`Put a ${e.th.b[0]} in every empty space.`:r`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(n,d)=>d<e.red?"red":d<e.red+e.blue?"blue":""),{a:o,b:i,box:s}=e.th;return l`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${r("{box}: {a}: {na}, {b}: {nb}, empty: {ne}",{box:s,a:o[2],b:i[2],na:e.red,nb:e.blue,ne:10-e.red-e.blue})}"
        >
          ${a.map((n,d)=>n==="red"&&e.phase==="red"?l`<button class="tf-cell" data-act="takeRed" aria-label="${r`Take a ${o[0]} out`}">
                  <span class="tf-counter red"></span>
                </button>`:l`<span class="tf-cell ${!n&&e.phase==="blue"?"empty-glow":""}"
                  >${n?l`<span class="tf-counter ${n}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?l`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:l`<p class="tf-count">
              ${e.phase==="red"?l`${o[2]}: <b>${e.red}</b> ${r`· Asked for: ${l`<b>${e.n}</b>`}`}`:l`${i[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?l`<button
                class="tf-pot red"
                data-act="addRed"
                data-drag="red"
                aria-label="${r`Add a ${o[0]}`}"
              >
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${o[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">${r`✔ Check`}</button>`:e.phase==="blue"?l`<button
                class="tf-pot blue"
                data-act="addBlue"
                data-drag="blue"
                aria-label="${r`Add a ${i[0]}`}"
              >
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${i[2]}</b>
              </button>`:l`<div class="tf-many" role="group" aria-label="${r`How many ${i[1]}?`}">
                ${[1,2,3,4,5,6,7,8,9].map(n=>l`<button
                      class="tf-num ${t.wrongId===String(n)?"nope":""}"
                      data-act="many"
                      data-arg="${n}"
                    >
                      ${n}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=r`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=r`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=r`That is ${e.red}. We need ${e.n}. ${e.red<e.n?r("Put more in."):r("Take some off.")}`,"wrong"):(e.phase="blue",t.sayNow=r`Yes, ${e.n}! ${e.n>5?r`A full row is 5, and ${e.n-5} more. `:e.n===5?r("One full row is 5. "):""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=r`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=r`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,o){if(o==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>r`${e.n} and ${10-e.n} make 10!`};var Xe=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]];y(Xe,"*");var hr={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}};y(hr,"*");var fh={id:"retell",icon:O.retell,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*101),p=hr[n]||hr.kite,c=Xe.map((h,g)=>g);for(let h=0;h<6&&c.every((g,f)=>g===f);h++)c=d.shuffle(c);return{target:n,tale:p,kid:I.find(h=>h.id===p.kid)||I[0],phase:"listen",heard:0,placed:0,order:c}},say(e){return e.phase==="listen"?e.heard?cr(e,Xe[e.heard][0]):r`Listen: “${e.tale.title}”. ${cr(e,"who")}`:e.phase==="build"?r`Build the story map. ${Xe[e.placed][3]} Find that card.`:r("Now tell the whole story to your grown-up. Use the cards to help you.")},model(e){return e.phase==="listen"?r("Listen, then tap “Next”."):e.phase==="build"?`${Xe[e.placed][2]}: ${cr(e,Xe[e.placed][0])}`:r`Start with: “${cr(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,o]=Xe[e.heard];return l`<div class="retell">
        <p class="retell-title">${r`${l`<b>${e.tale.title}</b>`} · listen`}</p>
        <div class="retell-big">${Ol(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${Xe.map((i,s)=>l`<span class="${s<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="${r`Next (${o})`}" data-part="${a}">
          ${e.heard<Xe.length-1?r("▶ Next"):r("✔ Build the story")}
        </button>
      </div>`}return l`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="${r`Story map`}">
        ${Xe.map(([,a,o],i)=>l`<li
              class="${i<e.placed?"filled":""} ${e.phase==="build"&&i===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${o}</span>
              ${i<e.placed||e.phase==="tell"?Ol(e,i):l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?l`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>l`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${Ol(e,a)}
                  </button>`)}
          </div>`:l`<button class="big-btn go" data-act="told">${r`✔ I told the story`}</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<Xe.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let o=Number(a);if(o>=e.placed&&o<Xe.length)return o!==e.placed?(t.wrongId=a,t.wrongSay=r`That card is the ${Xe[o][2].toLowerCase()}. ${Xe[e.placed][3]}`,"wrong"):(e.placed++,e.placed===Xe.length?(e.phase="tell",t.sayNow=r("The story map is ready! Now tell the whole story to your grown-up.")):t.sayNow=`${Xe[o][2]}: ${cr(e,Xe[o][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,o){return o==="map"?this.act.place(e,t,a):void 0},praise:e=>r`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function cr(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function Ol(e,t,a=!1){let o=Xe[t][0],i=o==="who"?l`<span class="retell-kid">${b(q(e.kid,"happy"))}</span>`:S(e.tale[o][0]);return l`<span class="retell-face ${a?"big":""}"
    >${i}<span class="retell-words">${cr(e,o)}</span></span
  >`}var Ls=e=>e.map(t=>`/${t}/`).join(" … "),uh={id:"soundbox",icon:O.soundbox,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){var g;let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*97),p=xt[n]||xt.sun,c=(g=t.child.taught)!=null&&g.length?t.child.taught:Bt.slice(0,12),h=d.shuffle(c.filter(f=>!p.includes(f))).slice(0,t.child.calm?1:2);return{target:n,sounds:p,phase:"push",filled:0,tiles:d.shuffle([...p,...h]),used:[]}},say(e){let t=k(e.target);return e.phase==="push"?e.filled?r`Next sound. Push a counter into the next box. (${Ls(e.sounds)})`:r`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${Ls(e.sounds)}.`:r`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?r`Say it slowly: ${Ls(e.sounds)}. One counter for each sound.`:r`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((o,i)=>o===t&&!e.used.includes(i))}"]`},view(e,t){let a=e.sounds.length;return l`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${S(e.target)}</span>
        <b>${k(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${r`${a} sound boxes`}">
        ${e.sounds.map((o,i)=>l`<span
              class="sb-box ${e.phase==="push"&&i===e.filled?"next":""} ${e.phase==="letters"&&i===e.used.length?"next":""}"
            >
              ${e.phase==="push"?i<e.filled?l`<span class="sb-counter" aria-label="${r`counter`}"></span>`:"":i<e.used.length?l`<b class="sb-letter">${o}</b>`:l`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?l`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="${r`Push a counter`}">
            ${Array.from({length:a-e.filled},()=>l`<span class="sb-counter"></span>`)}
          </button>`:l`<div class="sb-tiles">
            ${e.tiles.map((o,i)=>e.used.includes(i)?l`<span class="sb-tile gone" aria-hidden="true"></span>`:l`<button
                    class="sb-tile ${t.wrongId===String(i)?"nope":""}"
                    data-act="tile"
                    data-arg="${i}"
                    data-drag="${i}"
                  >
                    ${o}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=r`/${a}/. ${e.sounds.length} sounds in “${k(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let o=Number(a),i=e.tiles[o];if(!(i===void 0||e.used.includes(o)))return i!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=r`That says /${i}/. Listen: ${Ls(e.sounds)}.`,"wrong"):(e.used.push(o),e.used.length===e.sounds.length?"right":(t.sayNow=`/${i}/`,"step"))}},drop(e,t,a,o){if(o==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=k(e.target),a=e.sounds.filter(i=>i.length>1).map(i=>`“${i}”`),o=a.length?r` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?r("are one sound each"):r("is one sound")}.`:"";return`${e.sounds.join(" – ")}: ${t}!${o}`}};var js=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function N(e,t=""){if(!e)return"";let a=/^[a-z][a-z0-9-]*$/.test(e)&&Go(e)?`<img src="${js(fa(e))}" alt="" draggable="false"/>`:`<span class="tok-emoji">${js(e)}</span>`;return`<span class="tok ${js(t)}" aria-hidden="true">${a}</span>`}var ow=[[/walks? (away|off)|turns away/i,"🚶"],[/grabs/i,"✋"],[/reading a book/i,"book"],[/\bLOL\b|haha|lol\b/i,"😂"],[/whatever|everyone knows/i,"🙄"],[/boring/i,"🥱"],[/silly|aren’t real/i,"🙄"],[/gross/i,"🤢"],[/who added/i,"🤨"],[/for babies/i,"🍼"],[/only for us|don’t come|doing everything myself/i,"🚫"],[/hates me|doesn’t like me|nobody (will|wants)/i,"💔"],[/loves me/i,"🌍"],[/fights to have me/i,"🥇"],[/best at maths/i,"🏆"],[/angry|ignoring/i,"😠"],[/terrible|in trouble/i,"😰"],[/perfect/i,"💯"],[/fail school/i,"🏫"],[/never playing|never get anything/i,"🚫"],[/maths/i,"➗"],[/concentrat/i,"🤔"],[/frown/i,"🙁"],[/good effort/i,"⭐"],[/didn’t say anything/i,"💬"],[/improving/i,"📈"],[/questions right|more right/i,"✅"],[/questions wrong/i,"❌"],[/new work/i,"workbook"],[/picked second/i,"🥈"],[/picked their best friends/i,"👫"],[/lots of people/i,"🤝"],[/picked last/i,"🙋"],[/asked me to play|play with (me|you)|lots of people/i,"🤝"],[/might not have seen|seen me|can i see/i,"👀"],[/glasses/i,"eyeglasses"],[/pile of books|library book|read a chapter/i,"book"],[/wave|say hi/i,"👋"],[/hasn’t replied|two hours|what time/i,"clock"],[/battery/i,"battery"],[/long message/i,"📜"],[/swim/i,"🏊"],[/fun day/i,"🎡"],[/played really hard|unlucky/i,"💪"],[/score|football|match/i,"soccer-ball"],[/tuesday/i,"📅"],[/film|cinema/i,"🎬"],[/volcano|erupt/i,"🌋"],[/play games/i,"🎮"],[/drawing|draw one/i,"🎨"],[/sit next to me/i,"💺"],[/lunch/i,"🍽️"],[/classroom door/i,"door"],[/🍕|pizza/i,"🍕"],[/its name/i,"🏷️"],[/meet him/i,"🐶"],[/shoes/i,"shoe"],[/sea\b|seaside/i,"🌊"],[/shells/i,"shell"],[/pencil/i,"pencil"],[/hungry/i,"😋"],[/\bcat\b|scaredy/i,"🐱"],[/trains/i,"train"],[/did it hurt/i,"🩹"],[/swings/i,"swing"],[/pillow/i,"pillow"],[/car\b/i,"🚗"],[/snack/i,"apple"],[/homework/i,"workbook"],[/shower/i,"shower"],[/pack bag/i,"backpack"],[/wrap the present/i,"present"],[/make a card/i,"card"],[/tidy/i,"broom"],[/walk the dog/i,"🐕"],[/piano/i,"piano"],[/grandma/i,"👵"],[/birthday party/i,"cake"],[/library/i,"📚"],[/dinner/i,"🍽️"]];function ft(e){let t=Cp(e);for(let[a,o]of ow)if(a.test(t))return o;return""}var Ma=(e,t="",a="0 0 40 40")=>`<span class="tok ${js(t)}" aria-hidden="true"><svg viewBox="${a}">${e}</svg></span>`,rw="#9aa6b2",As="#2e3a3f",gr=(e,t="")=>Ma(Array.from({length:e},(a,o)=>`<circle cx="${20+(o-(e-1)/2)*11}" cy="20" r="4.5" fill="${rw}" stroke="${As}" stroke-width="1.5"/>`).join(""),t);var fr=(e,t="")=>Ma(`<circle cx="20" cy="20" r="13" fill="${e}" stroke="${As}" stroke-width="2"/>`,t);function mh(e,t=""){let a="";return e==="stripes"&&(a=[14,20,26].map(o=>`<path d="M9 ${o}H31" stroke="#fff" stroke-width="3"/>`).join("")),e==="dots"&&(a=[[14,14],[26,14],[14,26],[26,26]].map(([o,i])=>`<circle cx="${o}" cy="${i}" r="3" fill="#fff"/>`).join("")),e==="stars"&&(a=[[15,15],[25,26]].map(([o,i])=>`<path d="M${o} ${i-5}L${o+1.6} ${i-1.5}L${o+5} ${i-1.2}L${o+2.4} ${i+1.2}L${o+3.2} ${i+5}L${o} ${i+3}L${o-3.2} ${i+5}L${o-2.4} ${i+1.2}L${o-5} ${i-1.2}L${o-1.6} ${i-1.5}Z" fill="#ffe27a" stroke="${As}" stroke-width=".8"/>`).join("")),Ma(`<rect x="6" y="6" width="28" height="28" rx="5" fill="#6f7f8f" stroke="${As}" stroke-width="2"/>${a}`,t)}var Is=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]];y(Is,"*");var wo={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]};y(wo,"*");var gi={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]};y(gi,"*");var ur={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}};y(ur,"*");var Pl={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]};y(Pl,"*");var fi=e=>Pl[e.chosen==="own"?e.target:e.chosen]||Pl.breathe,wh=["1 2 3","4 5 6","7 8 9 10"],iw=["bed","box","basket"],Hl=["kite","puzzle","toy-car"],Wl=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]];y(Wl,"*");var bh=e=>Is[e-1][1].toLowerCase(),sw={1:"😌",2:"😕",3:"😟",4:"😣",5:"😫"},xh={id:"thermo",icon:O.thermo,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*103),p=ur[n]||ur.alarm,c=d.shuffle(Object.keys(wo).filter(f=>wo[f][1]!==p.own[1])).slice(0,2),h=d.pick(Object.keys(gi)),g=d.shuffle(["own",...c,h]);return{target:n,w:p,kid:I.find(f=>f.id===p.kid)||I[0],level:0,calmed:0,cards:g}},say(e){return e.doing?`${fi(e)[2]}.`:e.level?r`${e.level===1?r("Calm, even so"):`${Is[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:r`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?r`Something that helps: ${e.w.own[1].toLowerCase()}.`:r("Any number is fine. Choose how big it would feel for you."),cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return l`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${b(q(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${S(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="${r`Feelings thermometer`}">
        ${[...Is].reverse().map(([o,i,s])=>l`<button
                class="thermo-step ${a&&o<=a?"lit":""} ${a===o?"here":""}"
                style="--c:${s}"
                data-act="rate"
                data-arg="${o}"
                data-drop="level-${o}"
                aria-pressed="${a===o?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${o}</b>${b(N(sw[o],"sm"))}<span>${i}</span>
              </button>`)}
        ${e.level?"":l`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?nw(e):""}
      ${e.level&&!e.doing?l`<div class="thermo-cards" role="group" aria-label="${r`What could help?`}">
            ${e.cards.map(o=>{let[i,s]=o==="own"?e.w.own:wo[o]||gi[o];return l`<button
                class="thermo-card ${t.wrongId===o?"nope":""} ${e.calmed&&o===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${o}"
                data-drag="${o}"
              >
                ${b(oh(o==="own"?e.target:o,e.kid)||`<span aria-hidden="true">${i}</span>`)}<b>${s}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let o=Math.max(1,Math.min(5,Number(a)||3));return e.level=o,t.sayNow=o>=4?r`${o}: ${bh(o)}. That is a big feeling. Lots of people would feel like that.`:o===1?r("1: calm. Some people stay calm. Others would feel bigger."):r`${o}: ${bh(o)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(gi[a])return t.wrongId=a,t.wrongSay=r`${gi[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!wo[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${fi(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[o,i]=fi(e);return o==="pick"&&e.did===0&&(e.toy=Hl[Number(a)]||Hl[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/i)),e.did<i?(t.sayNow=o==="pick"?r`The ${k(e.toy)}! Play with it.`:o==="plan"?Wl[e.did-1][1]+".":o==="count"?wh[e.did-1]:o==="search"?r("Not here."):o==="breathe"?r("In… and out."):"","step"):(e.calmed=1,"right")}},drop(e,t,a,o){return e.doing?o==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&o.startsWith("level-")?this.act.rate(e,t,o.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:wo[e.chosen],o=(e.chosen==="own"?{test:r("Practised! "),mistake:r("All fixed! "),lose:r("Good game! ")}:{})[e.target]||{search:r("Found it! "),draw:r("A new picture! "),plan:r("Now I know what comes next. ")}[fi(e)[0]]||"";return r`${o}${t}. That helps! ${e.kid.name} feels calm again.`}};function nw(e){let[t,a,o,i]=fi(e),s=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),n=e.did,d=n>=a,p=l`<span class="th-dots" aria-label="${r`${n} of ${a}`}"
    >${Array.from({length:a},(f,u)=>l`<i class="${u<n?"on":""}"></i>`)}</span
  >`,c="";t==="breathe"?c=l`<span class="th-balloon ${n?"b"+n%2:""}" aria-hidden="true"></span>`:t==="squeeze"?c=l`<span class="th-hands ${n?"s"+n%2:""}" aria-hidden="true">🤲</span>`:t==="count"?c=l`<span class="th-count">${wh.slice(0,n).join(" ")||"…"}</span>`:t==="walk"?c=l`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${n/a*70}%"
        >${b(q(e.kid,d?"happy":e.w.mood))}</span
      ><span class="th-dest">${i}</span></span
    >`:t==="search"?c=l`<span class="th-search"
      >${iw.map((f,u)=>l`<button
            class="th-spot ${u<n?"looked":""}"
            ${u<n?"disabled":l`data-act="calm" data-drop="calm"`}
            aria-label="${r`Look by the ${k(f)}`}"
          >
            ${S(f)}${u<n?u===a-1?l`<span class="th-found">${S(e.w.pic)}</span>`:l`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?c=n?l`<span class="th-play ${d?"did":""}"
          ><span class="th-walker-still">${b(q(e.kid,d?"happy":"sad"))}</span
          ><span class="th-toy">${S(e.toy)}</span></span
        >`:l`<span class="th-search"
          >${Hl.map((f,u)=>l`<button class="th-spot" data-act="calm" data-arg="${u}" aria-label="${k(f)}">
                ${S(f)}
              </button>`)}</span
        >`:t==="draw"?c=l`<span
      class="th-paper"
      role="img"
      aria-label="${s?r`${n} lines written`:r`New paper, ${n} lines drawn`}"
      >${S("paper")}${b(`<svg viewBox="0 0 100 100" aria-hidden="true">${(s?[0,1,2].map(f=>`<path d="M22 ${34+f*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+f*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,n).join("")}</svg>`)}</span
    >`:t==="plan"?c=l`<span class="th-plan"
      >${Wl.map(([f,u],m)=>l`<span class="th-step ${m<n?"seen":""} ${m===n-1?"now":""}"
            >${m<n?S(f):l`<b>?</b>`}<small>${m<n?u:""}</small></span
          >`)}</span
    >`:c=l`<span class="th-once ${d?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[h,g]=e.chosen==="own"?e.w.own:wo[e.chosen];return l`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${h}</span> ${g}</p>
    <div class="th-show">${c}</div>
    ${d||t==="search"||t==="pick"&&!n?"":l`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?r("Play"):o}"
        >
          ${b(N(h,"sm"))}${t==="pick"?r("Play"):o}
        </button>`}
    ${a>1?p:""}
  </div>`}var Bl={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},El={child:"You",adult:"Grown-up"};y(El,"*");var mr={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}};y(mr,["name","piece","where"]);var yh={id:"turns",icon:O.turns,make({goal:e,state:t,entry:a,round:o,seed:i}){let s=L(t,a,e,o,i),n=mr[s]?s:"tower";return{target:n,b:mr[n],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?r`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?r("Now pass the turn star to your grown-up."):r("Grown-up: pass the turn star back to the child."):e.turn==="child"?e.pieces.length?r`Your turn! Choose a ${t} and put it ${e.b.where}.`:r`Your turn! Choose a ${t} and put it down.`:e.pieces.length?r`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.b.where}.`:r`Grown-up’s turn. Grown-up: choose a ${t} and put it down.`},model(e){return e.phase==="look"?r`Point to the ${M(e.pieces.at(-1).colour)} ${e.b.piece}, the last one.`:e.phase==="pass"?r("Give the star to the other player."):r`${e.turn==="child"?r("You"):r("The grown-up")} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=o=>l`<div
        class="turns-tray ${o} ${e.turn===o?"now":""}"
        data-drop="${o}"
        role="group"
        aria-label="${El[o]}"
      >
        <b class="turns-who">${El[o]}</b>
        ${e.turn===o&&e.phase!=="look"?l`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="${r`Turn star`}"
              >⭐</span
            >`:l`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Bl).map(([i,s])=>l`<button
                class="turns-piece ${e.target}"
                style="--c:${s}"
                data-act="add"
                data-arg="${o}:${i}"
                data-drag="${o}:${i}"
                aria-label="${M(i)} ${M(e.b.piece)}"
                ${e.turn===o&&e.phase==="place"?"":"disabled"}
              ></button>`)}
        </div>
      </div>`;return l`<div class="turns">
      ${a("child")}
      <div
        class="turns-build ${e.target}"
        data-drop="build"
        aria-label="${r`${e.b.name}: ${e.pieces.length} of ${e.size}`}"
      >
        <span class="turns-count">${r`${e.pieces.length} of ${e.size}`}</span>
        <div class="turns-stack">
          ${e.pieces.map((o,i)=>l`<button
                class="turns-piece stacked ${e.target} ${o.by} ${e.phase==="look"&&i===e.pieces.length-1?"fresh":""} ${t.wrongId===String(i)?"nope":""}"
                style="--c:${Bl[o.colour]}"
                data-act="look"
                data-arg="${i}"
                aria-label="${r`${M(o.colour)} ${e.b.piece}, added by ${o.by==="child"?r("you"):r("the grown-up")}`}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?l`<button
            class="big-btn go turns-pass to-${e.turn==="child"?"adult":"child"}"
            data-act="pass"
          >
            ${r`⭐ Pass the star to ${e.turn==="child"?r("the grown‑up"):r("the child")}`}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[o,i]=String(a).split(":");if(!(e.phase!=="place"||!Bl[i]))return o!==e.turn?(t.sayNow=e.turn==="child"?r("Wait: it is your turn. The star shows whose turn it is."):r("Wait: it is the grown-up’s turn. The star shows whose turn it is."),"miss"):(e.pieces.push({by:o,colour:i}),e.pieces.length>=e.size?"right":o==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=r`A ${M(i)} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let o=Number(a);return o!==e.pieces.length-1?(t.wrongId=a,t.sayNow=r`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=r`Yes! The grown-up added a ${M(e.pieces[o].colour)} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,o){if(a==="star")return o!==e.turn&&(o==="child"||o==="adult")?this.act.pass(e):void 0;if(o==="build")return this.act.add(e,t,a)},praise:e=>r`You built ${e.b.name} together, taking turns: ${e.size} × ${e.b.piece}!`};var kh="#2e3a3f",lw=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${kh}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${kh}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Ns=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),dw=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],$h=e=>e<4?r("top shelf"):r("bottom shelf"),vh={id:"spot",icon:O.spot,make({goal:e,state:t,entry:a,round:o,seed:i}){L(t,a,e,o,i);let s=T(i+o*97),n=t.child.calm?2:Math.min(4,2+Math.min(o,2)+R(t.child)),d=s.shuffle(dw),p=d.slice(0,Ns.length),c=d.slice(Ns.length),h=s.shuffle(Ns.map((f,u)=>u)).slice(0,n),g=p.slice();return h.forEach((f,u)=>g[f]=u%3===1?"":c[u]),{target:String(n),left:p,right:g,diffs:h,found:[]}},say:e=>e.found.length?r`${e.diffs.length-e.found.length} more!`:r`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return r`Look at the ${$h(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(o,i)=>l`<div
        class="spot-pic spot-${i}"
        role="group"
        aria-label="${i==="left"?r("First picture"):r("Second picture")}"
      >
        ${b(lw)}
        ${Ns.map(({x:s,y:n},d)=>{let p=o[d];return l`<button
            class="spot-place ${e.found.includes(d)?"circled":""} ${t.wrongId===String(d)?"nope":""}"
            style="left:${(s-44)/400*100}%;top:${(n-80)/250*100}%"
            data-act="look"
            data-arg="${d}"
            aria-label="${r`${$h(d)}, place ${d%4+1}: ${p?k(p):r("nothing")}`}"
          >
            ${p?S(p):""}
          </button>`})}
      </div>`;return l`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((o,i)=>l`<span class="spot-dot ${i<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${r`${e.found.length} of ${e.diffs.length} found`}</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(o=>!e.found.includes(o))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let o=Number(a);if(!(e.found.includes(o)||e.found.length===e.diffs.length))return e.diffs.includes(o)?(e.found.push(o),e.found.length===e.diffs.length?"right":(t.sayNow=r`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(o),t.wrongSay=r("Those look the same. Look again."),"wrong")}},praise:e=>r`You found all ${e.diffs.length}! Careful looking.`};var Th={id:"grid",icon:O.grid,make({goal:e,state:t,entry:a,round:o,seed:i}){L(t,a,e,o,i);let s=T(i+o*53),n=t.child.calm?3:3+Math.min(o,2)+R(t.child),d=n<=4?3:4,p=s.shuffle(Array.from({length:d*d},(c,h)=>h)).slice(0,n).sort((c,h)=>c-h);return{target:String(n),size:d,cells:p,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?r("Look again. Tap Hide when you remember."):r`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?r("Some are in the wrong place."):r("Put the stars back."),model:e=>e.phase==="recall"?r("Say where they were: “top corner, middle…”. Then tap that square."):r("Say where the stars are: “top corner, middle…”. Then tap Hide."),cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return l`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?l`${r`${l`<b>${r`${e.cells.length} stars`}</b>`} · look carefully`}`:l`${r`${l`<b>${r`${e.placed.length} of ${e.cells.length}`}</b>`} stars back`}`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="${r`Grid`}">
        ${Array.from({length:t},(o,i)=>{let s=a?e.cells.includes(i):e.placed.includes(i),n=e.phase==="check"?e.placed.includes(i)&&!e.cells.includes(i)?"wrong":e.placed.includes(i)?"good":"":"";return l`<button
            class="grid-cell ${s?"on":""} ${n}"
            data-act="cell"
            data-arg="${i}"
            aria-label="${r`Row ${Math.floor(i/e.size)+1}, square ${i%e.size+1}${s?r(": star"):""}`}"
            aria-pressed="${s?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${s?b(_o(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?l`<button class="big-btn go" data-act="hide">${r`🙈 I remember! Hide them`}</button>`:e.phase==="check"?l`<button
              class="big-btn go"
              data-act="lookAgain"
              aria-label="${r`Again: show the stars again`}"
            >
              ${$t("again")}
            </button>`:l`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>b(_o(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let o=Number(a);return e.placed.includes(o)?(e.placed=e.placed.filter(i=>i!==o),"step"):(e.placed.push(o),e.placed.length<e.cells.length?"step":e.placed.every(i=>e.cells.includes(i))?"right":(e.phase="check",t.wrongSay=r("Some are in the wrong place. Look again."),"wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>r`All ${e.cells.length} stars in the right place!`};var Rl={jungle:{name:"the jungle",things:["navigation-compass","flashlight","map","rope","water-bottle","sun-hat","camera","headlamp","shovel","banana","feather","pinecone"]},beach:{name:"the beach",things:["shell","bucket","shovel","sunglasses","beach-ball","flip-flop","sand-mold","sun-hat","kite","tiny-crab-shell","umbrella","water-bottle"]},camp:{name:"the camp",things:["lantern","sleeping-bag","pinecone","marshmallow","flashlight","kettle","map","acorn","log","mug","navigation-compass","rope"]},attic:{name:"the attic",things:["teddy-bear","clock","book","lamp","photo-album","suitcase","hat","key","candle","drum","doll","puzzle-box"]}};y(Rl,"*");var pw={jungle:"leaf",beach:"rock",camp:"leaf",attic:"cloth"},Sh='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>',cw='<svg viewBox="0 0 120 120" aria-hidden="true" class="scout-bag-art"><path d="M42 26Q42 8 60 8Q78 8 78 26" fill="none" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/><path d="M24 40Q24 24 42 22H78Q96 24 96 40V104Q96 114 86 114H34Q24 114 24 104Z" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 52Q60 62 96 52" fill="none" stroke="#b86a28" stroke-width="3"/><rect x="36" y="68" width="48" height="34" rx="9" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><path d="M36 80H84" stroke="#2b2118" stroke-width="2.5"/><circle cx="60" cy="80" r="3.5" fill="#2b2118"/><circle cx="96" cy="96" r="6" fill="none" stroke="#8a6a3a" stroke-width="3"/></svg>',hw=(e,t)=>{let a=t?' transform="scale(-1 1) translate(-60 0)"':"";return e==="rock"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`:e==="cloth"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${a} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`:`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${a} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`},Mh={id:"scout",icon:Sh,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=Rl[n]||Rl.camp,p=T(i+o*41),c=p.shuffle(d.things),h=c.slice(0,3),g=p.shuffle(c.slice(0,10)).map((f,u)=>({id:f,tilt:p.int(31)-15,lift:p.int(3),cover:u%3===1?p.int(2)?"l":"r":""}));return{target:n,name:d.name,cover:pw[n]||"leaf",need:h,spread:g,found:[]}},say:e=>e.found.length?r`${3-e.found.length} more to find. Look at the shapes on the list.`:r`Explorer, we lost three things at ${e.name}! Find the shapes on the list and put them in the backpack.`,model(e){let t=e.need.find(a=>!e.found.includes(a));return r`Find the ${k(t)}. Put it in the backpack.`},cue(e){return`[data-act="scout"][data-arg="${e.need.find(a=>!e.found.includes(a))}"]`},view(e,t){return l`<div class="scout scene-${e.target}">
      <div class="scout-scene" role="group" aria-label="${r`Things at ${e.name}`}">
        ${e.spread.map(a=>l`<span class="scout-spot lift-${a.lift}" style="--tilt:${a.tilt}deg"
              >${e.found.includes(a.id)?l`<span class="scout-gone" aria-hidden="true"></span>`:l`<button
                      class="thing scout-thing ${t.wrongId===a.id?"nope":""}"
                      data-act="scout"
                      data-arg="${a.id}"
                      data-drag="${a.id}"
                      aria-label="${k(a.id)}"
                    >
                      ${S(a.id)}</button
                    >${a.cover?l`<span class="scout-over ${a.cover}"
                          >${b(hw(e.cover,a.cover==="r"))}</span
                        >`:""}`}</span
            >`)}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="${r`The backpack list: ${e.need.map(a=>e.found.includes(a)?r("{thing}: found",{thing:k(a)}):k(a)).join(", ")}`}"
      >
        <span class="scout-bag" aria-hidden="true">${b(cw)}</span>
        <span class="scout-tag">
          <span class="scout-hole" aria-hidden="true"></span>
          <b>${r`Backpack list`}</b>
          <span class="scout-list">
            ${e.need.map(a=>{var s;let o=e.found.includes(a),i=((s=e.spread.find(n=>n.id===a))==null?void 0:s.tilt)||0;return l`<span class="scout-need ${o?"got":""}" style="--tilt:${i}deg"
                ><span class="scout-shape">${S(a,{cls:"shape-only"})}</span>${o?l`<span class="scout-fill">${S(a)}</span><i aria-hidden="true">✔</i>`:""}</span
              >`})}
          </span>
        </span>
      </div>
    </div>`},act:{scout(e,t,a){if(!e.found.includes(a))return e.need.includes(a)?(e.found.push(a),e.found.length===e.need.length?"right":(t.sayNow=r`The ${k(a)}! Into the backpack.`,"step")):(t.wrongId=a,t.wrongSay=r`The ${k(a)} is not on the list. Look at the shapes.`,"wrong")}},drop(e,t,a,o){return o==="pack"?this.act.scout(e,t,a):void 0},doneSay:e=>r`All three are packed: the ${k(e.need[0])}, the ${k(e.need[1])} and the ${k(e.need[2])}.`,donePic:()=>Sh,praise:e=>r`All three found at ${e.name}. Great looking, explorer!`};var ze="#2b2118",Ql={raft:{name:"raft",end:"Off it sails!",steps:[{part:"log",words:"Lay the logs"},{part:"rope",words:"Tie them together",needs:"The rope needs logs to tie together."},{part:"stick",words:"Stand up the mast",needs:"The mast needs a raft that is tied together."},{part:"sail",words:"Hang the sail",needs:"The sail needs the mast to hang on."}]},treehouse:{name:"tree house",end:"The tree house is ready. Lights on!",steps:[{part:"wooden-board",words:"Put in the floor"},{part:"wall",words:"Build the walls",needs:"The walls need a floor to stand on."},{part:"toy-roof",words:"Put on the roof",needs:"The roof needs walls to sit on."},{part:"ladder",words:"Lean the ladder",needs:"Finish the house first, then lean the ladder up to it."}]},kart:{name:"go-kart",end:"Down the hill it rolls!",steps:[{part:"wooden-board",words:"Lay the base"},{part:"wheel",words:"Fix the wheels",needs:"The wheels go under the base."},{part:"seat",words:"Add the seat",needs:"The kart needs wheels before the seat."},{part:"steering-wheel",words:"Add the steering",needs:"The steering goes on last, in front of the seat."}]}};y(Ql,"*");var gw=["hammer","paintbrush","bucket","kite","pillow","umbrella"],fw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${ze}" stroke-width="3"/><path d="M30 38V8" stroke="${ze}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${ze}" stroke-width="3" stroke-linejoin="round"/></svg>`;function uw(e,t,a){let o="";if(e==="raft"){o+='<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>';let i="";t===0&&(i+='<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>'),t>=1&&(i+=`<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${ze}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`),t>=2&&(i+=[100,160,220].map(s=>`<path d="M${s} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${s} 110V134" stroke="${ze}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")),t>=3&&(i+=`<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${ze}" stroke-width="2.5"/>`),t>=4&&(i+=`<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${ze}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${ze}" stroke-width="2"/>`),o+=`<g class="${a?"build-go":""}">${i}</g>`}else if(e==="treehouse")o+=`<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${ze}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${ze}" stroke-width="3"/>`,t===0&&(o+=`<rect x="96" y="104" width="128" height="10" fill="none" stroke="${ze}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(o+=`<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${ze}" stroke-width="3"/>`),t>=2&&(o+=`<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${ze}" stroke-width="3"/><rect x="120" y="74" width="24" height="20" fill="${a?"#ffe27a":"#9ccbe6"}" stroke="${ze}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${ze}" stroke-width="2.5"/>`),t>=3&&(o+=`<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${ze}" stroke-width="3" stroke-linejoin="round"/>`),t>=4&&(o+=`<g stroke="${ze}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`);else{o+=`<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${ze}" stroke-width="2.5"/>`;let i="";t<2&&(i+=`<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ze}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ze}" stroke-width="2.5"/>`);let s="";t===0&&(s+=`<rect x="80" y="126" width="150" height="10" fill="none" stroke="${ze}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(s+=`<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${ze}" stroke-width="3"/>`),t>=2&&(s+=`<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${ze}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${ze}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`),t>=3&&(s+=`<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${ze}" stroke-width="3"/>`),t>=4&&(s+=`<path d="M118 126L132 102" stroke="${ze}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${ze}" stroke-width="4" transform="rotate(30 134 99)"/>`),i+=`<g transform="translate(0 ${t<2?11:0})"><g class="${a?"build-roll":""}">${s}</g></g>`,i=`<g transform="rotate(4.6 160 150)">${i}</g>`,o+=i}return`<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${o}</svg>`}var zh={id:"raft",icon:fw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=Ql[n]||Ql.raft,p=T(i+o*29),c=d.steps.map(g=>g.part),h=p.shuffle(gw.filter(g=>!c.includes(g))).slice(0,2);return{target:n,name:d.name,end:d.end,steps:d.steps,tray:p.shuffle([...c,...h]),n:0}},say:e=>e.n?r`Step ${e.n+1}: what does the plan say now?`:r`Let’s build a ${e.name}! Follow the plan: step 1, 2, 3, 4.`,model:e=>r`Step ${e.n+1}: ${e.steps[e.n].words}. Use the ${k(e.steps[e.n].part)}.`,cue:e=>{var t;return`[data-act="part"][data-arg="${(t=e.steps[e.n])==null?void 0:t.part}"]`},view(e,t){let a=e.n>=e.steps.length;return l`<div class="raft">
      <ol class="raft-plan" aria-label="${r`The plan`}">
        ${e.steps.map((o,i)=>l`<li class="${i<e.n?"done":""} ${i===e.n?"now":""}">
              <b class="raft-num">${i<e.n?"✔":i+1}</b>${S(o.part)}<span>${o.words}</span>
            </li>`)}
      </ol>
      <div
        class="raft-build ${a?"finished":""}"
        data-drop="build"
        role="img"
        aria-label="${r`The ${e.name}, ${e.n} of ${e.steps.length} steps done`}"
      >
        ${b(uw(e.target,e.n,a))}
      </div>
      <div class="raft-tray" role="group" aria-label="${r`Parts`}">
        ${e.tray.filter(o=>!e.steps.slice(0,e.n).some(i=>i.part===o)).map(o=>l`<button
                class="thing raft-part ${t.wrongId===o?"nope":""}"
                data-act="part"
                data-arg="${o}"
                data-drag="${o}"
                ${a?"disabled":""}
                aria-label="${k(o)}"
              >
                ${S(o)}
              </button>`)}
      </div>
    </div>`},act:{part(e,t,a){if(e.n>=e.steps.length)return;let o=e.steps[e.n];if(a!==o.part){t.wrongId=a;let i=e.steps.find(s=>s.part===a);return t.wrongSay=i?i.needs||r("Not yet."):r`We don’t need the ${k(a)} for the ${e.name}.`,"wrong"}return e.n++,e.n===e.steps.length?(t.sayNow=e.end,"right"):(t.sayNow=r`${o.words}: done!`,"step")}},drop(e,t,a,o){return o==="build"?this.act.part(e,t,a):void 0},praise:e=>r`You followed the plan and built the ${e.name}.`,linger:()=>1400};var vt="#2b2118",ql={homework:{pic:"notebook",text:"I forgot my homework at home.",kind:"do",plans:[{text:"Tell my teacher and bring it tomorrow",ok:!0,pic:"backpack"},{text:"Hide under the desk all day",why:"Hiding keeps the worry. Telling helps fix it.",pic:"desk"}]},rain:{pic:"umbrella",text:"What if it rains on sports day?",kind:"float",why:"Nobody can stop the rain."},jumper:{pic:"sweater",text:"I can’t find my jumper.",kind:"do",plans:[{text:"Look in lost property",ok:!0,pic:"box"},{text:"Never look for it again",why:"Then it stays lost. Looking can fix it.",pic:"eyeglasses"}]},bus:{pic:"bus",text:"What if the bus is a bit late?",kind:"float",why:"We can’t make the bus come faster."},test:{pic:"pencil",text:"There is a spelling test tomorrow.",kind:"do",plans:[{text:"Practise my words tonight",ok:!0,pic:"notebook"},{text:"Stay awake all night worrying",why:"Worrying all night makes you tired. Practising helps.",pic:"pillow"}]},dino:{pic:"dinosaur",text:"What if a dinosaur comes to school?",kind:"float",why:"That can’t really happen, so there is nothing to do."},laces:{pic:"shoelace",text:"My shoelace keeps coming undone.",kind:"do",plans:[{text:"Ask someone to show me a double knot",ok:!0,pic:"shoe"},{text:"Never wear shoes again",why:"That would hurt your feet! Learning a knot fixes it.",pic:"sock"}]}};y(ql,"*");var mw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${vt}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${vt}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${vt}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${vt}"/><circle cx="35" cy="41" r="1.8" fill="${vt}"/></svg>`,bw=(e,t)=>{let a=e==="do"?`<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${vt}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${vt}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${vt}" stroke-width="2"/>`,o=Array.from({length:Math.min(t,4)},(i,s)=>`<rect x="${26+s%2*22}" y="${84-Math.floor(s/2)*16}" width="18" height="12" rx="2" fill="#fff" stroke="${vt}" stroke-width="2"/>`).join("");return`<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${vt}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${vt}" stroke-width="3"/>${o}${a}</svg>`},ww=`<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${vt}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${vt}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${vt}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`,Lh={id:"worries",icon:mw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=ql[n]||ql.homework;s.jars||(s.jars={do:0,float:0});let p=T(i+o*31);return{target:n,...d,plans:d.plans?p.shuffle(d.plans):null,phase:"sort",puffs:0,size:3}},say(e){return e.phase==="plan"?r("What could you do? Choose the plan that helps."):e.phase==="float"?r("Let it float away: tap the balloon and breathe out slowly."):r`“${e.text}” Can you do something about it, or let it float away?`},model(e){return e.phase==="plan"?r`This plan helps: ${e.plans.find(t=>t.ok).text}.`:e.phase==="float"?r("Tap the balloon. Breathe out slowly, like blowing it up into the sky."):e.kind==="do"?r("You can do something about this one."):r`${e.why} Let it float away.`},cue(e){return e.phase==="plan"?`[data-act="plan"][data-arg="${e.plans.findIndex(t=>t.ok)}"]`:e.phase==="float"?'[data-act="puff"]':`[data-act="jar"][data-arg="${e.kind}"]`},view(e,t,a){let o=l`<div
      class="worry-card ${e.phase!=="sort"?"sorted":""} ${t.wrongId==="card"?"nope":""}"
      ${e.phase==="sort"?l`data-drag="worry"`:""}
    >
      ${S(e.pic)}<span>${e.text}</span>
    </div>`;return l`<div class="worries phase-${e.phase}">
      <div class="worry-meter" role="img" aria-label="${r`Worry size: ${e.size} of 3`}">
        <b>${r`Worry size`}</b>
        <span class="worry-bars"
          >${[3,2,1].map(i=>l`<i class="${e.size>=i?"on":""}"></i>`)}</span
        >
      </div>
      <div
        class="worry-middle puff-${e.puffs} ${e.phase==="float"&&t.done?"away":""}"
        data-drop="sky"
      >
        ${e.phase==="float"?l`<button
              class="worry-balloon"
              data-act="puff"
              data-drag="balloon"
              aria-label="${r`The balloon: tap and breathe out slowly`}"
            >
              ${b(ww)}
            </button>`:""}
        ${o}
      </div>
      ${e.phase==="plan"?l`<div class="worry-plans" role="group" aria-label="${r`Plans`}">
            ${e.plans.map((i,s)=>l`<button
                  class="worry-plan ${t.wrongId==="p"+s?"nope":""} ${t.done&&i.ok?"chosen":""}"
                  data-act="plan"
                  data-arg="${s}"
                  data-drag="plan-${s}"
                >
                  ${S(i.pic)}<span>${i.text}</span>
                </button>`)}
          </div>`:l`<div class="worry-jars">
            ${["do","float"].map(i=>l`<button
                  class="worry-jar ${t.wrongId===i?"nope":""}"
                  data-act="jar"
                  data-arg="${i}"
                  data-drop="${i}"
                  ${e.phase!=="sort"?"disabled":""}
                >
                  ${b(bw(i,a.jars[i]))}<b
                    >${i==="do"?r("I can do something"):r("I can’t change it: let it float away")}</b
                  >
                </button>`)}
          </div>`}
    </div>`},act:{jar(e,t,a,o){if(e.phase==="sort")return a!==e.kind?(t.wrongId=a,t.wrongSay=e.kind==="do"?r("Hmm, you can do something about this one."):r`${e.why} This one can float away.`,"wrong"):(o.jars[a]++,e.size=2,e.phase=e.kind==="do"?"plan":"float",t.sayNow=e.kind==="do"?r("Yes, you can do something. What could you do?"):r("Yes. Tap the balloon and breathe out slowly."),"step")},plan(e,t,a){if(e.phase!=="plan"||t.done)return;let o=e.plans[+a];if(o)return o.ok?(e.size=0,t.sayNow=r`Good plan: ${o.text}.`,"right"):(t.wrongId="p"+a,t.wrongSay=o.why,"wrong")},puff(e,t){if(!(e.phase!=="float"||t.done))return e.puffs++,e.size=Math.max(0,2-e.puffs),e.puffs>=2?(t.sayNow=r("Whoosh. Bye-bye, worry."),"right"):(t.sayNow=r("Breathe out slowly… once more."),"step")}},drop(e,t,a,o,i){if(a==="worry"&&(o==="do"||o==="float"))return this.act.jar(e,t,o,i);if(a.startsWith("plan-"))return this.act.plan(e,t,a.slice(5));if(a==="balloon"&&o==="sky")return this.act.puff(e,t)},praise:e=>e.kind==="do"?r("You made a plan. The worry got smaller."):r("You let the worry float away."),linger:()=>900};var aa=1,br=2,ui=3,Fl={puppy:{open:"I got a new puppy!",about:"my puppy",one:[["Wow! What’s its name?"],["I like pizza.",aa],["Puppies are boring.",br]],reply:"Biscuit! He chews my socks.",two:[["Ha! Can I meet him one day?"],["Look at my shoes.",aa],["(walks away)",ui]]},seaside:{open:"We went to the seaside!",about:"the seaside",one:[["Cool! Did you swim in the sea?"],["My pencil is blue.",aa],["The seaside is silly.",br]],reply:"Yes! The water was so cold!",two:[["Brrr! Did you find any shells?"],["I’m hungry.",aa],["(starts reading a book)",ui]]},match:{open:"We won our football match!",about:"our football match",one:[["Well done! Did you score?"],["I have a cat.",aa],["Football is silly.",br]],reply:"I scored one goal!",two:[["Wow! Can I play with you at break?"],["Do you like trains?",aa],["(turns away)",ui]]},dragon:{open:"I drew a dragon!",about:"my dragon",one:[["Can I see it?"],["It’s Tuesday.",aa],["Dragons aren’t real, so it’s bad.",br]],reply:"Here it is! It breathes fire.",two:[["It’s awesome! Shall we draw one together?"],["What’s for lunch?",aa],["(grabs the paper)",ui]]},tooth:{open:"My tooth fell out!",about:"my tooth",one:[["Whoa! Did it hurt?"],["I like swings.",aa],["Ew, gross!",br]],reply:"No, it was wobbly for ages.",two:[["Will you put it under your pillow?"],["My dad has a car.",aa],["(walks off)",ui]]}};y(Fl,"*");var xw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>';function jh(e,t){return e===aa?{mood:"surprised",text:r`Um… I was talking about ${t}.`}:e===br?{mood:"sad",text:r("Oh. That makes me sad.")}:{mood:"sad",text:r("Hey, where are you going?")}}var Ah={id:"comic",icon:xw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=Fl[n]||Fl.puppy,p=T(i+o*23),c=I.filter(f=>f.id!=="leo"),h=c[(i+o)%c.length],g=f=>p.shuffle(f.map(([u,m],w)=>({text:u,kind:m||"ok",i:w})));return{target:n,...d,friend:h.id,one:g(d.one),two:g(d.two),beat:0,said:[],oops:null}},say(e){let t=I.find(a=>a.id===e.friend).name;return e.beat===0?r`${t} says: “${e.open}” Help Leo answer. Which bubble keeps the chat going?`:r`${t} says: “${e.reply}” What could Leo say next?`},model:e=>r`This one stays on the topic: “${(e.beat?e.two:e.one).find(t=>t.kind==="ok").text}”`,cue:e=>`[data-act="bubble"][data-arg="${(e.beat?e.two:e.one).find(t=>t.kind==="ok").i}"]`,view(e,t){let a=I.find(f=>f.id==="leo"),o=I.find(f=>f.id===e.friend),i=e.beat?e.two:e.one,s=()=>l`<span class="comic-bubble me empty" data-drop="say" aria-label="${r`Leo’s empty speech bubble`}"
        >…</span
      >`,n=(f,u,m,w="")=>l`<div class="comic-panel ${w}">
        ${m}<span class="comic-kid">${b(q(f,u))}</span>
      </div>`,d=f=>l`<span class="comic-bubble">${f}</span>`,p=f=>l`<span class="comic-bubble me">${f}</span>`,c=e.oops?jh(e.oops,e.about):null,h=e.beat===0&&c?n(o,c.mood,d(c.text),"oops"):e.beat>=1?n(o,"happy",d(e.reply)):n(o,"happy",l`<span class="comic-bubble wait">?</span>`,"later"),g=e.beat===0?n(a,"happy",l`<span class="comic-bubble wait">?</span>`,"later"):e.said[1]?n(a,"happy",p(e.said[1]),"said"):n(a,"happy",s(),"turn");return l`<div class="comic">
      <div class="comic-strip" role="group" aria-label="${r`The comic`}">
        ${n(o,"happy",d(e.open))}
        ${e.said[0]?n(a,"happy",p(e.said[0]),"said"):n(a,"happy",s(),"turn")} ${h}
        ${g}
        ${e.beat===1&&c?l`<p class="comic-oops" role="status">${o.name}: “${c.text}”</p>`:""}
      </div>
      <div class="comic-options" role="group" aria-label="${r`Speech bubbles for Leo`}">
        ${t.done?"":i.map(f=>l`<button
                  class="comic-option ${t.wrongId==="o"+f.i?"nope":""}"
                  data-act="bubble"
                  data-arg="${f.i}"
                  data-drag="o${f.i}"
                >
                  ${b(N(ft(f.text)))}<span>${f.text}</span>
                </button>`)}
      </div>
    </div>`},act:{bubble(e,t,a){if(t.done)return;let o=(e.beat?e.two:e.one).find(i=>i.i===+a);if(o)return o.kind!=="ok"?(e.oops=o.kind,t.wrongId="o"+o.i,t.wrongSay=jh(o.kind,e.about).text+r(" Try another bubble."),"wrong"):(e.oops=null,e.said[e.beat]=o.text,e.beat++,e.beat===2?"right":(t.sayNow=e.reply,"step"))}},drop(e,t,a,o){return o==="say"&&a[0]==="o"?this.act.bubble(e,t,a.slice(1)):void 0},praise:()=>r("You kept the chat going. Your friend had fun talking!")};var Ih={en:{order:["n","size","colour","noun"],num:["one","two","three"],apple:{noun:["apple","apples"],big:["big"],small:["small"],red:["red"],green:["green"]},ball:{noun:["ball","balls"],big:["big"],small:["small"],yellow:["yellow"],blue:["blue"]},gift:{noun:["present","presents"],big:["big"],small:["small"],purple:["purple"],orange:["orange"]}},sl:{order:["n","size","colour","noun"],num:["eno","dve","tri"],apple:{noun:["jabolko","jabolki","jabolka"],big:["veliko","veliki","velika"],small:["malo","mali","mala"],red:["rdeče","rdeči","rdeča"],green:["zeleno","zeleni","zelena"]},ball:{noun:["žogo","žogi","žoge"],big:["veliko","veliki","velike"],small:["malo","mali","male"],yellow:["rumeno","rumeni","rumene"],blue:["modro","modri","modre"]},gift:{noun:["darilo","darili","darila"],big:["veliko","veliki","velika"],small:["malo","mali","mala"],purple:["vijolično","vijolični","vijolična"],orange:["oranžno","oranžni","oranžna"]}},de:{order:["n","size","colour","noun"],article:!0,num:["einen","zwei","drei"],apple:{noun:["Apfel","Äpfel"],big:["großen","große"],small:["kleinen","kleine"],red:["roten","rote"],green:["grünen","grüne"]},ball:{noun:["Ball","Bälle"],big:["großen","große"],small:["kleinen","kleine"],yellow:["gelben","gelbe"],blue:["blauen","blaue"]},gift:{num:["ein","zwei","drei"],noun:["Geschenk","Geschenke"],big:["großes","große"],small:["kleines","kleine"],purple:["lila"],orange:["oranges","orange"]}},fr:{order:["n","size","noun","colour"],article:!0,num:["un","deux","trois"],apple:{num:["une","deux","trois"],noun:["pomme","pommes"],big:["grosse","grosses"],small:["petite","petites"],red:["rouge","rouges"],green:["verte","vertes"]},ball:{noun:["ballon","ballons"],big:["gros"],small:["petit","petits"],yellow:["jaune","jaunes"],blue:["bleu","bleus"]},gift:{noun:["cadeau","cadeaux"],big:["gros"],small:["petit","petits"],purple:["violet","violets"],orange:["orange"]}},es:{order:["n","noun","colour","size"],article:!0,num:["una","dos","tres"],apple:{noun:["manzana","manzanas"],big:["grande","grandes"],small:["pequeña","pequeñas"],red:["roja","rojas"],green:["verde","verdes"]},ball:{noun:["pelota","pelotas"],big:["grande","grandes"],small:["pequeña","pequeñas"],yellow:["amarilla","amarillas"],blue:["azul","azules"]},gift:{num:["un","dos","tres"],noun:["regalo","regalos"],big:["grande","grandes"],small:["pequeño","pequeños"],purple:["morado","morados"],orange:["naranja"]}},ro:{order:["n","noun","colour","size"],article:!0,num:["un","două","trei"],apple:{noun:["măr","mere"],big:["mare","mari"],small:["mic","mici"],red:["roșu","roșii"],green:["verde","verzi"]},ball:{num:["o","două","trei"],noun:["minge","mingi"],big:["mare","mari"],small:["mică","mici"],yellow:["galbenă","galbene"],blue:["albastră","albastre"]},gift:{noun:["cadou","cadouri"],big:["mare","mari"],small:["mic","mici"],purple:["mov"],orange:["portocaliu","portocalii"]}},sk:{order:["n","size","colour","noun"],num:["jedno","dve","tri"],apple:{noun:["jablko","jablká"],big:["veľké"],small:["malé"],red:["červené"],green:["zelené"]},ball:{num:["jednu","dve","tri"],noun:["loptu","lopty"],big:["veľkú","veľké"],small:["malú","malé"],yellow:["žltú","žlté"],blue:["modrú","modré"]},gift:{num:["jeden","dva","tri"],noun:["darček","darčeky"],big:["veľký","veľké"],small:["malý","malé"],purple:["fialový","fialové"],orange:["oranžový","oranžové"]}},hr:{order:["n","size","colour","noun"],num:["jednu","dvije","tri"],apple:{noun:["jabuku","jabuke"],big:["veliku","velike"],small:["malu","male"],red:["crvenu","crvene"],green:["zelenu","zelene"]},ball:{noun:["loptu","lopte"],big:["veliku","velike"],small:["malu","male"],yellow:["žutu","žute"],blue:["plavu","plave"]},gift:{num:["jedan","dva","tri"],noun:["poklon","poklona"],big:["veliki","velika"],small:["mali","mala"],purple:["ljubičasti","ljubičasta"],orange:["narančasti","narančasta"]}}},Nh={hr:{gift:"poklone"}},Cs=["getter","is","verb","by","doer"],Dl=["getter","verb","doer"],Ch={en:{turned:Cs,fixed:{is:"is",by:"by"},animals:{dog:["dog"],cat:["cat"],cow:["cow"],duck:["duck"],pig:["pig"],frog:["frog"],bear:["bear"],mouse:["mouse"]},verbs:{sleeps:["sleeps"],jumps:["jumps"],dances:["dances"],sings:["sings"],chases:["chases","chased"],pushes:["pushes","pushed"],tickles:["tickles","tickled"],hugs:["hugs","hugged"],splashes:["splashes","splashed"],washes:["washes","washed"]}},sl:{turned:Dl,animals:{dog:["pes","psa"],cat:["mačka","mačko"],cow:["krava","kravo"],duck:["raca","raco"],pig:["prašič","prašiča"],frog:["žaba","žabo"],bear:["medved","medveda"],mouse:["miš"]},verbs:{sleeps:["spi"],jumps:["skače"],dances:["pleše"],sings:["poje"],chases:["lovi"],pushes:["poriva"],tickles:["žgečka"],hugs:["objema"],splashes:["škropi"],washes:["umiva"]}},de:{turned:["getter","is","doer","verb"],fixed:{is:"wird"},animals:{dog:["der Hund","den Hund","vom Hund"],cat:["die Katze","die Katze","von der Katze"],cow:["die Kuh","die Kuh","von der Kuh"],duck:["die Ente","die Ente","von der Ente"],pig:["das Schwein","das Schwein","vom Schwein"],frog:["der Frosch","den Frosch","vom Frosch"],bear:["der Bär","den Bären","vom Bären"],mouse:["die Maus","die Maus","von der Maus"]},verbs:{sleeps:["schläft"],jumps:["springt"],dances:["tanzt"],sings:["singt"],chases:["jagt","gejagt"],pushes:["schubst","geschubst"],tickles:["kitzelt","gekitzelt"],hugs:["umarmt","umarmt"],splashes:["bespritzt","bespritzt"],washes:["wäscht","gewaschen"]}},fr:{turned:Cs,fixed:{is:"est",by:"par"},feminine:["cow","frog","mouse"],animals:{dog:["le chien"],cat:["le chat"],cow:["la vache"],duck:["le canard"],pig:["le cochon"],frog:["la grenouille"],bear:["l’ours"],mouse:["la souris"]},verbs:{sleeps:["dort"],jumps:["saute"],dances:["danse"],sings:["chante"],chases:["poursuit","poursuivi","poursuivie"],pushes:["pousse","poussé","poussée"],tickles:["chatouille","chatouillé","chatouillée"],hugs:["câline","câliné","câlinée"],splashes:["éclabousse","éclaboussé","éclaboussée"],washes:["lave","lavé","lavée"]}},es:{turned:Cs,fixed:{is:"es",by:"por"},feminine:["cow","frog"],animals:{dog:["el perro","al perro"],cat:["el gato","al gato"],cow:["la vaca","a la vaca"],duck:["el pato","al pato"],pig:["el cerdo","al cerdo"],frog:["la rana","a la rana"],bear:["el oso","al oso"],mouse:["el ratón","al ratón"]},verbs:{sleeps:["duerme"],jumps:["salta"],dances:["baila"],sings:["canta"],chases:["persigue","perseguido","perseguida"],pushes:["empuja","empujado","empujada"],tickles:["acaricia","acariciado","acariciada"],hugs:["abraza","abrazado","abrazada"],splashes:["salpica","salpicado","salpicada"],washes:["lava","lavado","lavada"]}},ro:{turned:Cs,fixed:{is:"este",by:"de"},feminine:["cat","cow","duck","frog"],animals:{dog:["câinele","câinele","câine"],cat:["pisica","pisica","pisică"],cow:["vaca","vaca","vacă"],duck:["rața","rața","rață"],pig:["porcul","porcul","porc"],frog:["broasca","broasca","broască"],bear:["ursul","ursul","urs"],mouse:["șoarecele","șoarecele","șoarece"]},verbs:{sleeps:["doarme"],jumps:["sare"],dances:["dansează"],sings:["cântă"],chases:["fugărește","fugărit","fugărită"],pushes:["împinge","împins","împinsă"],tickles:["gâdilă","gâdilat","gâdilată"],hugs:["îmbrățișează","îmbrățișat","îmbrățișată"],splashes:["stropește","stropit","stropită"],washes:["spală","spălat","spălată"]}},sk:{turned:Dl,animals:{dog:["pes","psa"],cat:["mačka","mačku"],cow:["krava","kravu"],duck:["kačka","kačku"],pig:["prasiatko"],frog:["žaba","žabu"],bear:["medveď","medveďa"],mouse:["myška","myšku"]},verbs:{sleeps:["spí"],jumps:["skáče"],dances:["tancuje"],sings:["spieva"],chases:["naháňa"],pushes:["strká"],tickles:["šteklí"],hugs:["objíma"],splashes:["ostriekava"],washes:["umýva"]}},hr:{turned:Dl,animals:{dog:["pas","psa"],cat:["mačka","mačku"],cow:["krava","kravu"],duck:["patka","patku"],pig:["svinja","svinju"],frog:["žaba","žabu"],bear:["medvjed","medvjeda"],mouse:["miš","miša"]},verbs:{sleeps:["spava"],jumps:["skače"],dances:["pleše"],sings:["pjeva"],chases:["lovi"],pushes:["gura"],tickles:["škaklja"],hugs:["grli"],splashes:["prska"],washes:["pere"]}}};var za=e=>globalThis.__testWords?globalThis.__testWords(e):e,yw=(e,t)=>e[Math.min(t,e.length)-1],Yl=()=>Ih[De()]||Ih.en,Vl=()=>Ch[De()]||Ch.en,Os=()=>Yl().order;function xo(e,t,a,o=1){let i=Yl();return za(t==="n"?(i[e].num||i.num)[a-1]:yw(i[e][t==="noun"?"noun":a],o))}var Ph=e=>Yl().article?xo(e,"n",1):"",Zl=e=>{var t;return(t=Nh[De()])!=null&&t[e]?za(Nh[De()][e]):xo(e,"noun","",3)},Hh=(e,t)=>Os().map(a=>xo(e,a,a==="n"?t.n:t[a],t.n)).join(" "),Oh={en:"“”",sl:"»«",de:"„“",fr:["« "," »"],es:"«»",ro:"„”",sk:"„“",hr:"„”"},Gl=e=>Oh[De()][0]+e+Oh[De()][1],Wh=(e,t)=>e?["doer","verb"]:t?Vl().turned:["doer","verb","getter"],Bh=e=>za(Vl().fixed[e]),mi=e=>e==="is"||e==="by";function La(e,{place:t="",turned:a=!1,getter:o=""}={}){var d;let i=Vl(),s=i.animals[e];if(s){let p=!i.turned.includes("is");return za(t==="getter"?a&&!p?s[0]:s[1]||s[0]:t==="doer"&&a&&s[2]||s[0])}let n=i.verbs[e];return!a||!n[1]?za(n[0]):za(((d=i.feminine)==null?void 0:d.includes(o))&&n[2]||n[1])}var Pe="#2b2118",yo={apple:{colours:["red","green"]},ball:{colours:["yellow","blue"]},gift:{colours:["purple","orange"]}},Yh={red:"#e0483b",green:"#79b84a",yellow:"#f4c430",blue:"#3f86d6",purple:"#9061c2",orange:"#f08a2c"},Eh=e=>Os().filter(t=>t!=="noun"&&(e||t!=="n")),Rh=(e,t,a,o="")=>t==="n"?gr(+a,o):t==="size"?Ma(`<path d="M3 37.5H37" stroke="#2e3a3f" stroke-width="1.5"/>${Xl(e.thing,a,"#9aa6b2",20,37)}`,o):fr(Yh[a],o),kw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${Pe}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${Pe}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${Pe}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${Pe}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${Pe}" stroke-width="2.5"/></svg>`;function Xl(e,t,a,o,i,s=1){return`<g class="stall-thing" data-size="${t}" data-colour="${a}">${$w(e,t,a,o,i,s)}</g>`}function $w(e,t,a,o,i,s){let n=t==="big",d=Yh[a]||a,p=s>1.4?3:2.5;if(e==="apple"){let u=(n?15:9)*s,m=i-.92*u,w=m-.75*u,v=(be,_)=>`${(o+be*u).toFixed(1)} ${(m+_*u).toFixed(1)}`,A=`M${v(0,-.75)}C${v(.5,-1.1)} ${v(1.05,-.8)} ${v(1,-.05)}C${v(.95,.7)} ${v(.45,1)} ${v(0,.88)}C${v(-.45,1)} ${v(-.95,.7)} ${v(-1,-.05)}C${v(-1.05,-.8)} ${v(-.5,-1.1)} ${v(0,-.75)}Z`;return`<path d="M${o} ${w+2}Q${o+.05*u} ${w-.3*u} ${o+.18*u} ${w-.48*u}" fill="none" stroke="#6b4423" stroke-width="${Math.max(2.5,.2*u)}" stroke-linecap="round"/><path d="${A}" fill="${d}" stroke="${Pe}" stroke-width="${p}" stroke-linejoin="round"/><path d="M${o+.08*u} ${w-.22*u}Q${o+.5*u} ${w-.7*u} ${o+.75*u} ${w-.3*u}Q${o+.4*u} ${w-.05*u} ${o+.08*u} ${w-.22*u}Z" fill="#5a9a3a" stroke="${Pe}" stroke-width="${p*.6}" stroke-linejoin="round"/><ellipse cx="${o-.45*u}" cy="${m-.3*u}" rx="${.16*u}" ry="${.26*u}" fill="#fff" opacity=".45"/>`}if(e==="ball"){let u=(n?15:9)*s,m=i-u;return`<circle cx="${o}" cy="${m}" r="${u}" fill="${d}" stroke="${Pe}" stroke-width="${p}"/><path d="M${o-u} ${m}Q${o} ${m+u*.55} ${o+u} ${m}" fill="none" stroke="#fff" stroke-width="${Math.max(2.5,.16*u)}"/><path d="M${o-u*.25} ${m-u*.97}Q${o+u*.2} ${m-u*.3} ${o-u*.1} ${m+u*.27}" fill="none" stroke="#fff" stroke-width="${Math.max(2,.12*u)}" opacity=".8"/><ellipse cx="${o-.45*u}" cy="${m-.45*u}" rx="${.14*u}" ry="${.2*u}" fill="#fff" opacity=".5"/>`}let c=(n?28:18)*s,h=c*.82,g=c*.2,f=i-h-g;return`<rect x="${o-c/2}" y="${i-h}" width="${c}" height="${h}" fill="${d}" stroke="${Pe}" stroke-width="${p}"/><rect x="${o-c*.56}" y="${f}" width="${c*1.12}" height="${g}" fill="${d}" stroke="${Pe}" stroke-width="${p}"/><path d="M${o} ${f}V${i-p/2}" stroke="#fff" stroke-width="${Math.max(3,c*.14)}"/><path d="M${o} ${f}C${o-c*.12} ${f-c*.26} ${o-c*.42} ${f-c*.2} ${o-c*.3} ${f}ZM${o} ${f}C${o+c*.12} ${f-c*.26} ${o+c*.42} ${f-c*.2} ${o+c*.3} ${f}Z" fill="#fff" stroke="${Pe}" stroke-width="${p*.7}" stroke-linejoin="round"/>`}var xi=(e,t,a=1)=>(e==="gift"?1.12*(t==="big"?28:18):t==="big"?30:18)*a;function Jl(e,t,a,o,i,s,n=1,d=8){let p=xi(e,t,n),c=o*p+(o-1)*d;return Array.from({length:o},(h,g)=>Xl(e,t,a,i-c/2+p/2+g*(p+d),s,n)).join("")}var wr=1.8,ko=400,Ps=310,ja=92,bi=258,Ul=236,_l=yt,yr=1.1,Vh=ko/2-70*yr,Zh=86.5,Qh=(e,t)=>[+(Vh+e*yr).toFixed(1),+(Zh+t*yr).toFixed(1)],Kl=13*yr,qh=([e,t],[a,o],[i,s])=>`<path class="stall-arm" d="M${e} ${t}Q${a} ${o} ${i} ${s}" fill="none" stroke="${_l}" stroke-width="${Kl}" stroke-linecap="round"/>`;function vw(e,t){let a=yo[e.thing],o=14,i=44,s=["big","small"].map(u=>xi(e.thing,u,wr)),n=2*(s[0]+s[1]+o)+i,d=ko/2-n/2,p=`<g class="stall-shelf">${a.colours.map((u,m)=>["big","small"].map((w,v)=>{let A=d+s[v]/2;return d+=s[v]+(v===0?o:m===0?i:0),Xl(e.thing,w,u,A,ja,wr)}).join("")).join("")}</g>`,c=we({mood:e.puzzled?"ok":"happy",legs:"",...t?{arms:""}:{}}).replace('<svg viewBox="0 0 140 200"',`<svg x="${Vh}" y="${Zh}" width="${140*yr}" height="${200*yr}" viewBox="0 0 140 200"`),h="";if(t){let u=xi(e.thing,t.size,wr),m=Math.max(112,t.n*u+(t.n-1)*8+24),w=Ul+6;h=`<g class="stall-held">${qh(Qh(40,104),[148,222],[156,w])}${qh(Qh(100,104),[252,222],[244,w])}<rect class="stall-tray" x="${ko/2-m/2}" y="${Ul}" width="${m}" height="8" rx="3" fill="#b98552" stroke="${Pe}" stroke-width="2.5"/>${Jl(e.thing,t.size,t.colour,t.n,ko/2,Ul,wr)}<circle class="stall-paw" cx="156" cy="${w}" r="${Kl/2}" fill="${_l}"/><circle class="stall-paw" cx="244" cy="${w}" r="${Kl/2}" fill="${_l}"/></g>`}let g=e.puzzled?`<g class="stall-wonder"><circle cx="276" cy="116" r="17" fill="#fff" stroke="${Pe}" stroke-width="2.5"/><circle cx="258" cy="140" r="5" fill="#fff" stroke="${Pe}" stroke-width="2"/><text x="276" y="125" text-anchor="middle" font-size="26" font-weight="900" fill="${Pe}">?</text></g>`:"",f=Array.from({length:10},(u,m)=>{let w=m%2?"#fff6e8":"#ec8f7c",v=m*40;return`<rect x="${v}" width="40" height="12" fill="${w}"/><ellipse cx="${v+20}" cy="12" rx="20" ry="8" fill="${w}"/>`}).join("");return`<svg viewBox="0 0 ${ko} ${Ps}" class="stall-art" aria-hidden="true"><rect width="${ko}" height="${Ps}" fill="#fbefd6"/>${f}<rect class="stall-board" x="20" y="${ja}" width="360" height="9" rx="3" fill="#cf9f68"/><path d="M20 ${ja+9}H380" stroke="#b07f4b" stroke-width="2"/><path d="M52 ${ja+9}V${ja+26}L72 ${ja+9}ZM348 ${ja+9}V${ja+26}L328 ${ja+9}Z" fill="#c4935c"/>${p}${c}${g}${h}<rect class="stall-counter" x="22" y="${bi}" width="356" height="12" rx="4" fill="#f2dbb0"/><rect x="30" y="${bi+12}" width="340" height="${Ps-bi-12}" fill="#a8cfae"/><path d="M30 ${bi+12}H370" stroke="#8dbb95" stroke-width="3"/>${[1,2,3,4,5].map(u=>`<path d="M${30+u*56.7} ${bi+16}V${Ps}" stroke="#94c09b" stroke-width="2"/>`).join("")}</svg>`}function Tw(e,t,a){let o=e.want,i=gs[a]||{lift:0,size:1},s=190-(190-(58-i.lift))*i.size,n=q(t,"happy","",a).replace(/<svg viewBox="0 0 140 200"/,`<svg x="0" y="2" width="92" height="92" viewBox="28 ${(s-38).toFixed(1)} 84 84"`),d=o.n,p=d*xi(e.thing,o.size,wr)+(d-1)*8,c=Math.max(170,p+48),h=250-c/2;return`<svg viewBox="0 0 ${ko} 96" class="stall-want-art" aria-hidden="true">${n}<path d="M${h+16} 4H${h+c-16}Q${h+c} 4 ${h+c} 20V76Q${h+c} 92 ${h+c-16} 92H${h+16}Q${h} 92 ${h} 76V60L${h-22} 50L${h} 42V20Q${h} 4 ${h+16} 4Z" fill="#fff" stroke="${Pe}" stroke-width="2.5" stroke-linejoin="round"/>${Jl(e.thing,o.size,o.colour,d,250,84,wr)}</svg>`}var Sw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${Pe}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${Pe}"/><circle cx="16" cy="14" r="2" fill="${Pe}"/><circle cx="22" cy="14" r="2" fill="${Pe}"/></svg>`,Mw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${Pe}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,zw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${Pe}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${Pe}" stroke-width="2"/><path d="M19 8L24 13" stroke="${Pe}" stroke-width="2.5"/></svg>`,Gh=[["choice","My choice","The child asks for the one they want; Teddy brings it and they check."],["match","Match the order","A friend’s bubble shows what they want; the child asks for exactly that."]];y(Gh,"*");var xr=(e,t)=>Hh(e.thing,t),Fh=e=>ve()?xr(e,e.given).replace(/^one /,""):xr(e,e.given),Lw=e=>e.put.n??(e.kinds.includes("n")?2:1),Hs=(e,t,a)=>xo(e.thing,t,a,Lw(e)),Dh=e=>e.kinds.every(t=>e.put[t]!==void 0),Uh=e=>I.find(t=>t.id===e.kid)||I.find(t=>t.id==="mia"),wi=e=>e.friend||Uh(e).name,_h={id:"stall",icon:kw,modes:Gh,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){let d=I.find(m=>m.name===n)||I.find(m=>m.id==="mia"),p=L(t,a,e,o,i,s.bag);s.bag.push(p);let c=yo[p]?p:"apple",h=T(i+o*37),g=(a==null?void 0:a.mode)==="match"?"match":"choice",f={n:o?1+h.int(3):1,size:h.pick(["big","small"]),colour:h.pick(yo[c].colours)},u=[...o?[1,2,3].map(m=>({kind:"n",v:m})):[],...Eh(0).flatMap(m=>(m==="size"?["big","small"]:yo[c].colours).map(w=>({kind:m,v:w})))];return{target:p,thing:c,mode:g,friend:n||"",kid:d.id,age:se(t==null?void 0:t.child),want:g==="match"?f:null,kinds:Eh(o),tiles:u,put:{},order:[],given:null,puzzled:!1,changes:0}},say(e){return e.mode==="choice"?e.given?r`Teddy brought ${xr(e,e.given)}. Is that the one you wanted?`:Dh(e)?e.changes?r("Change a word if you like, then ask Teddy."):r("Now ask Teddy."):e.changes?r("Change the words, then ask Teddy again."):r("What would you like from Teddy’s stall? Choose the words, then ask Teddy."):e.given?r`Is that what ${wi(e)} wanted? Change a word and ask again.`:r`${wi(e)} wants this one. Can you ask Teddy?`},doneSay:e=>e.mode==="choice"?r`Teddy brought the ${Fh(e)} you asked for.`:r`Teddy brought ${wi(e)}’s ${Fh(e)}.`,donePic(e){let t=e.given,a=t.n*xi(e.thing,"big")+(t.n-1)*8+8;return`<svg viewBox="0 0 ${a} 40" aria-hidden="true">${Jl(e.thing,t.size,t.colour,t.n,a/2,38)}</svg>`},undo(e){if(e.mode==="choice"&&e.given)return["change"];let t=(e.order||[]).at(-1);return t?["clear",t]:null},other:e=>e.mode==="choice"&&!e.given?["stallOther"]:null,focus(e){let t=e.kinds.find(a=>e.put[a]===void 0);return e.mode==="choice"&&e.given?'[data-act="keep"]':e.given||e.justChanged?".stall-tile:not(.on)":t?`[data-act="tile"][data-arg^="${t}:"]`:".stall-ask"},model(e){if(e.mode==="choice"){if(e.given)return r("Is it the one you wanted? Tap “Yes, that one” or “Change my words”.");let a=e.kinds.find(o=>e.put[o]===void 0);return a?a==="n"?r("Choose how many."):a==="size"?r("Choose big or small."):r("Choose a colour."):r("Now ask Teddy: tap “Ask Teddy”.")}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?r`Put “${xo(e.thing,t,e.want[t],e.want.n)}” in the gap.`:r("Now ask Teddy: tap “Ask Teddy”.")},cue(e){if(e.mode==="choice"){if(e.given)return'[data-act="keep"]';let a=e.kinds.find(o=>e.put[o]===void 0);return a?`[data-act="tile"][data-arg^="${a}:"]`:'[data-act="ask"].stall-ask'}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`[data-act="tile"][data-arg="${t}:${e.want[t]}"]`:'[data-act="ask"].stall-ask'},view(e,t){let a=d=>e.put[d]!==void 0?l`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${d}"
            data-drop="slot-${d}"
            aria-label="${r`${Hs(e,d,e.put[d])}: tap to take it out`}"
          >
            ${b(Rh(e,d,e.put[d],"sm"))}${Hs(e,d,e.put[d])}
          </button>`:l`<span class="stall-slot" data-drop="slot-${d}" aria-label="${r`An empty gap`}">?</span>`,o=yo[e.thing].colours.map(d=>xo(e.thing,"colour",d,3)).join(ve()?" and ":", "),i=e.kinds.includes("n")?"":Ph(e.thing),s=Os().map(d=>d==="noun"?l` ${Hs(e,"noun")}`:e.kinds.includes(d)?a(d):""),n=e.mode==="match"?l`<div class="stall-want" role="img" aria-label="${r`${wi(e)} wants ${xr(e,e.want)}`}">
            ${b(Tw(e,Uh(e),e.age))}
          </div>`:"";return l`<div class="stall stall-${e.mode} ${e.given?"given":""}">
      <div class="stall-main">
        ${n}
        <div class="stall-scene ${t.wrongId==="ask"?"nope":""}">
          <p class="visually-hidden">
            ${r`Teddy’s shelf has big and small ${Zl(e.thing)}: ${o}. ${e.given?r`Teddy holds out ${xr(e,e.given)}.`:""}`}
          </p>
          <div class="stall-tap" data-act="ask" aria-hidden="true">${b(vw(e,e.given))}</div>
          ${Dh(e)&&!e.given?l`<button class="stall-ask" data-act="ask">${r`${b(Sw)} Ask Teddy`}</button>`:""}
        </div>
      </div>
      ${e.mode==="choice"&&e.given&&!t.done?l`<div class="stall-check" role="group" aria-label="${r`Is that the one you wanted?`}">
            <button class="stall-yes" data-act="keep">${r`${b(Mw)} Yes, that one`}</button>
            <button class="stall-change" data-act="change">${r`${b(zw)} Change my words`}</button>
          </div>`:""}
      <p class="stall-sentence">
        ${r`Can I have ${l`${i?i+" ":""}${s}`}, please?`}
      </p>
      ${e.mode==="choice"&&e.given?"":l`<div class="stall-tiles" role="group" aria-label="${r`Word tiles`}">
            ${e.tiles.map(d=>{let p=e.put[d.kind]===d.v;return l`<button
                class="stall-tile k-${d.kind} ${p?"on":""}"
                data-act="tile"
                data-arg="${d.kind}:${d.v}"
                data-drag="${d.kind}:${d.v}"
                aria-pressed="${p}"
              >
                ${b(Rh(e,d.kind,d.v))}<span>${Hs(e,d.kind,d.v)}</span>
                ${p?l`<i class="stall-tick" aria-hidden="true">✓</i>`:""}
              </button>`})}
          </div>`}
    </div>`},act:{tile(e,t,a){if(t.done)return;let[o,i]=a.split(":"),s=o==="n"?+i:i;return e.given&&e.changes++,e.justChanged=!1,e.put[o]===s?(delete e.put[o],e.order=(e.order||[]).filter(n=>n!==o),e.given=null,"step"):(e.put[o]=s,e.order=[...(e.order||[]).filter(n=>n!==o),o],e.given=null,e.puzzled=!1,e.moveFocus=!0,"step")},clear(e,t,a){if(!t.done)return e.given&&e.changes++,delete e.put[a],e.order=(e.order||[]).filter(o=>o!==a),e.given=null,"step"},stallOther(e,t){if(t.done||e.mode!=="choice")return;let a=Object.keys(yo);return e.thing=a[(a.indexOf(e.thing)+1)%a.length],e.tiles=e.tiles.map((o,i,s)=>o.kind!=="colour"?o:{kind:"colour",v:yo[e.thing].colours[s.slice(0,i).filter(d=>d.kind==="colour").length]}),e.put={},e.order=[],e.given=null,t.sayNow=r`Something else? Teddy has ${Zl(e.thing)} too.`,"step"},ask(e,t){if(t.done||e.given)return;let a=e.kinds.find(o=>e.put[o]===void 0);if(a){e.puzzled=!0;let o=a==="n"?r("Teddy asks: “How many?”"):a==="size"?r("Teddy asks: “Big or small?”"):r("Teddy asks: “Which colour?”");return e.mode==="choice"?(t.sayNow=o,"step"):(t.wrongId="ask",t.wrongSay=o,"wrong")}return e.given={n:e.put.n||1,size:e.put.size,colour:e.put.colour},e.puzzled=!1,e.mode==="choice"?"say":e.kinds.every(o=>e.put[o]===e.want[o])?"right":(t.wrongId="ask",t.wrongSay=r`Teddy gives you ${xr(e,e.given)}. Is that what ${wi(e)} wanted?`,"wrong")},keep(e,t){if(!(t.done||!e.given))return"right"},change(e,t){if(!(t.done||!e.given))return e.given=null,e.changes++,e.justChanged=!0,"say"}},drop(e,t,a,o){if(o.startsWith("slot-")&&a.includes(":")){let[i]=a.split(":");return o!=="slot-"+i&&(t.wrongId=null,t.sayNow=i==="n"?r("That is a number word. It goes in the number gap."):i==="size"?r("That word tells the size."):r("That word tells the colour.")),this.act.tile(e,t,a)}},praise:e=>e.mode==="choice"?r("You asked for the one you wanted, and Teddy brought it."):r("You asked clearly, so Teddy brought just what your friend wanted!")};var Va="#2b2118",Ws=[1,2,5,10],jw=["kite","toy-car","book","teddy-bear","drum","toy-train","ball","toy-boat"],Aw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${Va}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${Va}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${Va}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${Va}">2</text></svg>`,ed=e=>{let t={1:15,2:17,5:20,10:23}[e],a=e>=5?"#f4c430":"#d9dde0",o=e>=5?"#c79a10":"#9aa3a8";return`<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${e}"><circle cx="25" cy="25" r="${t}" fill="${a}" stroke="${Va}" stroke-width="2.5"/><circle cx="25" cy="25" r="${t-4}" fill="none" stroke="${o}" stroke-width="2"/><text x="25" y="${25+t*.38}" font-size="${t*1.05}" font-weight="900" text-anchor="middle" fill="${Va}">${e}</text></svg>`},yi=e=>e.reduce((t,a)=>t+a,0),Kh={id:"coins",icon:Aw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*43);return s.toys||(s.toys=d.shuffle(jw)),{target:n,price:+n||12,toy:s.toys[o%s.toys.length],tray:[],sold:!1}},say:e=>e.tray.length?r`The tray has ${yi(e.tray)}. The ${k(e.toy)} costs ${e.price}.`:r`The ${k(e.toy)} costs ${e.price}. Put coins in the tray to make ${e.price}, then tap the till.`,model(e){let t=yi(e.tray);if(t>e.price)return r`That is too much. Take a coin back out of the tray.`;if(t===e.price)return r("That is just right. Tap the till to pay.");let a=[...Ws].reverse().find(o=>o<=e.price-t);return r`You have ${t}. Add a ${a} coin to make ${t+a}.`},cue(e){let t=yi(e.tray);return t>e.price?'[data-act="back"]':t===e.price?'[data-act="pay"]':`[data-act="coin"][data-arg="${[...Ws].reverse().find(o=>o<=e.price-t)}"]`},view(e,t){let a=yi(e.tray);return l`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${e.sold?"sold":""}">
          ${S(e.toy)}
          ${e.sold?l`<span class="price-tag yours" aria-label="${r`Paid: it is yours`}">${r`✓ Yours!`}</span>`:l`<span class="price-tag" aria-label="${r`Price ${e.price}`}">${e.price}</span>`}
        </div>
        <button
          class="coins-till ${t.wrongId==="pay"?"nope":""}"
          data-act="pay"
          data-drop="till"
          aria-label="${r`The till: tap to pay ${a}`}"
        >
          ${b(`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="34" width="100" height="52" rx="6" fill="#e2675b" stroke="${Va}" stroke-width="3"/><rect x="24" y="8" width="72" height="30" rx="4" fill="#2b3a44" stroke="${Va}" stroke-width="3"/><text x="60" y="30" font-size="20" font-weight="900" fill="#7ef0b8" text-anchor="middle">${e.sold?"✔":a}</text><rect x="30" y="50" width="60" height="8" rx="3" fill="#fbd3c4"/><rect x="30" y="64" width="60" height="8" rx="3" fill="#fbd3c4"/></svg>`)}
          ${e.sold?l`<span class="till-drawer" aria-label="${r`In the till: ${e.price}`}"
                >${e.tray.map((o,i)=>l`<span class="till-coin" style="--k:${i}">${b(ed(o))}</span>`)}</span
              >`:""}
          <b>${e.sold?r("Paid"):r("Pay")}</b>
        </button>
      </div>
      <div class="coins-tray" data-drop="tray-zone" aria-label="${r`The tray: ${e.sold?0:a}`}">
        <b>${r`Tray: ${e.sold?0:a}`}</b>
        <span class="coins-in">
          ${e.sold?l`<i class="coins-empty">${r`The coins went into the till.`}</i>`:e.tray.length?e.tray.map((o,i)=>l`<button
                      class="coin-btn in"
                      data-act="back"
                      data-arg="${i}"
                      aria-label="${r`${o} coin in the tray: tap to take it back`}"
                    >
                      ${b(ed(o))}
                    </button>`):l`<i class="coins-empty">${r`empty`}</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="${r`Purse`}">
        ${Ws.map(o=>l`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${r`${o} coin`}"
              ${e.sold?"disabled":""}
            >
              ${b(ed(o))}
            </button>`)}
      </div>
    </div>`},act:{coin(e,t,a){if(!e.sold)return e.tray.push(+a),"step"},back(e,t,a){if(!e.sold)return e.tray.splice(a===void 0||a===""?e.tray.length-1:+a,1),"step"},pay(e,t){if(e.sold)return;let a=yi(e.tray);return a!==e.price?(t.wrongId="pay",t.wrongSay=a<e.price?r`${a} is not enough. The ${k(e.toy)} costs ${e.price}.`:r`${a} is too much, and there is no change today. Take a coin back.`,"wrong"):(e.sold=!0,t.sayNow=r`${e.price}, just right. The ${k(e.toy)} is yours!`,"right")}},drop(e,t,a,o){if(o==="tray-zone")return Ws.includes(+a)?this.act.coin(e,t,a):void 0},praise:e=>r`You paid exactly ${e.price}.`};var it="#2b2118",Bs=5,Es=4,$o={between:"between the two rocks",left:"just to the left of the hut",right:"just to the right of the palm tree",above:"just above the lake",below:"just below the hut"};y($o,"*");var Iw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${it}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`,Nw={hut:`<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${it}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${it}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${it}" stroke-width="2.5"/>`,palm:`<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${it}" stroke-width="2.5" stroke-linejoin="round"/>`,lake:`<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${it}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,rock:`<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${it}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`},Xh={hut:"the hut",palm:"the palm tree",lake:"the lake",rock:"a rock"};y(Xh,"*");var Cw=`<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${it}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`,Ow=`<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${it}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${it}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${it}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`,td=`<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${it}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${it}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${it}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${it}"/><circle cx="35" cy="21" r="1.5" fill="${it}"/></svg>`;function Pw(e,t){for(let a=0;a<200;a++){let o=t.int(Bs),i=t.int(Es),s={},n=(g,f,u)=>{if(f<0||u<0||f>=Bs||u>=Es)return!1;let m=f+","+u;return s[m]||m===o+","+i?!1:(s[m]=g,!0)},d=!0;if(e==="between"&&(d=n("rock",o-1,i)&&n("rock",o+1,i)),e==="left"&&(d=n("hut",o+1,i)),e==="right"&&(d=n("palm",o-1,i)),e==="above"&&(d=n("lake",o,i+1)),e==="below"&&(d=n("hut",o,i-1)),!d)continue;let p=["hut","palm","lake","rock","rock"];for(let g of Object.values(s))p.splice(p.indexOf(g),1);let c=0;for(;p.length&&c++<200;)n(p[0],t.int(Bs),t.int(Es))&&p.shift();if(p.length)continue;let h=!s["0,0"]&&o+","+i!="0,0"?0:!s["0,3"]&&o+","+i!="0,3"?3:-1;if(!(h<0))return{place:s,treasure:o+","+i,me:"0,"+h}}return{place:{"0,1":"rock","2,1":"rock","3,0":"hut","4,3":"palm","2,3":"lake"},treasure:"1,1",me:"0,0",clue:"between"}}var Jh={id:"map",icon:Iw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*53),p=Pw($o[n]?n:"between",d);return{target:p.clue||n,...p,dug:[]}},say:e=>r`The treasure is ${$o[e.target]}. Send the explorer there to dig.`,model:e=>r`Look: the treasure is ${$o[e.target]}. Dig on the glowing square.`,cue:e=>`[data-act="dig"][data-arg="${e.treasure}"]`,view(e,t){let a=[];for(let o=0;o<Es;o++)for(let i=0;i<Bs;i++){let s=i+","+o,n=e.place[s],d=e.dug.includes(s),p=t.done&&s===e.treasure,c=n?Nw[n]:p?Ow:d?Cw:"",h=n?Xh[n]:p?r("the treasure"):d?r("a hole, just sand"):r("sand");a.push(n?l`<span class="map-cell land" role="img" aria-label="${h}"
                >${b(`<svg viewBox="0 0 64 64" aria-hidden="true">${c}</svg>`)}</span
              >`:l`<button
                class="map-cell ${d?"dug":""} ${p?"found":""} ${t.wrongId===s?"nope":""}"
                data-act="dig"
                data-arg="${s}"
                data-drop="${s}"
                aria-label="${r`Row ${o+1}, square ${i+1}: ${h}`}"
              >
                ${c?b(`<svg viewBox="0 0 64 64" aria-hidden="true">${c}</svg>`):""}
                ${e.me===s?l`<span class="map-me" data-drag="me">${b(td)}</span>`:""}
              </button>`)}return l`<div class="map">
      <p class="map-clue"><b>${r`Clue:`}</b> ${r`The treasure is ${$o[e.target]}.`}</p>
      <div class="map-grid" role="group" aria-label="${r`The island map`}">${a}</div>
    </div>`},act:{dig(e,t,a){if(!(t.done||e.place[a]||e.dug.includes(a)))return e.me=a,a!==e.treasure?(e.dug.push(a),t.wrongId=a,t.wrongSay=r`Just sand! Remember: ${$o[e.target]}.`,"wrong"):(t.sayNow=r("Treasure!"),"right")}},drop(e,t,a,o){return a==="me"?this.act.dig(e,t,o):void 0},praise:e=>r`You found it, ${$o[e.target]}!`};var ki="#2b2118",eg={ship:["sh","i","p"],shell:["sh","e","ll"],chest:["ch","e","s","t"],chips:["ch","i","p","s"],flag:["f","l","a","g"],drum:["d","r","u","m"],tent:["t","e","n","t"],swing:["s","w","i","ng"],duck:["d","u","ck"],clock:["c","l","o","ck"],brick:["b","r","i","ck"],sled:["s","l","e","d"],bench:["b","e","n","ch"],sock:["s","o","ck"]},Hw=["sh","ch","ck","th","a","e","i","o","u","b","d","m","n","p","s","t","r","l"],Ww=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${ki}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${ki}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${ki}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${ki}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${ki}">i</text></svg>`,tg={id:"bridge",icon:Ww,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=eg[n]||eg.ship,p=T(i+o*59),c=p.shuffle(Hw.filter(g=>!d.includes(g))).slice(0,2),h=p.shuffle([...d,...c]).map((g,f)=>({s:g,i:f}));return{target:n,sounds:d,stones:h,put:d.map(()=>null),splash:null}},say(e){return e.put.findIndex(a=>a===null)<=0?r`Build the word “${e.target}”. Say it slowly. Which sound comes first?`:r`“${e.target}”: which sound comes next?`},model(e){let t=e.put.findIndex(a=>a===null);return r`“${e.target}”: ${e.sounds.join(" … ")}. Next the letters “${e.sounds[t]}”.`},cue(e){let t=e.put.findIndex(o=>o===null),a=e.stones.find(o=>o.s===e.sounds[t]&&!e.put.includes(o.i));return a?`[data-act="stone"][data-arg="${a.i}"]`:""},view(e,t){let a=e.put.every(o=>o!==null);return l`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="${r`Hear the word ${e.target}`}">
        ${S(e.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${a?"crossed":""}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="${r`The bridge`}">
          ${e.sounds.map((o,i)=>e.put[i]!==null?l`<span class="bridge-plank full" aria-label="${o}">${o}</span>`:l`<span class="bridge-plank" data-drop="gap-${i}" aria-label="${r`An empty gap`}"
                  >?</span
                >`)}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${b(td)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="${r`Letter stones`}">
        ${e.stones.map(o=>l`<button
              ${fe(e.put.includes(o.i),"gap")}
              class="bridge-stone ${t.wrongId==="st"+o.i?"nope splash":""}"
              data-act="stone"
              data-arg="${o.i}"
              data-drag="st${o.i}"
              aria-label="${r`Letters ${o.s.split("").join(" ")}`}"
            >
              ${o.s} ${Te(e.put.includes(o.i))}
            </button>`)}
      </div>
    </div>`},act:{hear:()=>"say",stone(e,t,a,o,i,s){let n=e.stones.find(p=>p.i===+a);if(!n||e.put.includes(n.i))return;let d=s??e.put.findIndex(p=>p===null);if(!(d<0||e.put[d]!==null))return e.sounds[d]!==n.s?(t.wrongId="st"+n.i,t.wrongSay=r`Splash! “${n.s}” does not fit there. Say “${e.target}” slowly.`,"wrong"):(e.put[d]=n.i,e.put.every(p=>p!==null)?(t.sayNow=`${e.sounds.join(", ")}: ${e.target}!`,"right"):"step")}},drop(e,t,a,o,i,s){if(a.startsWith("st")&&o.startsWith("gap-"))return this.act.stone(e,t,a.slice(2),i,s,+o.slice(4))},praise:e=>r`The bridge is whole: ${e.target}. Across we go!`,linger:()=>1500};var ad={teal:"#2ec4b6",amber:"#ffb347",pink:"#ff6fa5"},ag=["triangle","circle","square","diamond"],od={"amber-triangle-up":["amber","triangle","up"],"teal-circle":["teal","circle",""],"pink-diamond":["pink","diamond",""],"teal-triangle-down":["teal","triangle","down"],"amber-square":["amber","square",""],"pink-triangle-up":["pink","triangle","up"]};y(od,"*");var rd={"amber-triangle-up":"amber triangles pointing up","teal-circle":"teal circles","pink-diamond":"pink diamonds","teal-triangle-down":"teal triangles pointing down","amber-square":"amber squares","pink-triangle-up":"pink triangles pointing up"};y(rd,"*");z("teal triangle"),z("teal circle"),z("teal square"),z("teal diamond");z("amber triangle"),z("amber circle"),z("amber square"),z("amber diamond");z("pink triangle"),z("pink circle"),z("pink square"),z("pink diamond");var Bw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>',Ew=(e,t,a)=>{let o=ad[t];return`<svg viewBox="0 0 40 40" aria-hidden="true">${e==="circle"?`<circle cx="20" cy="20" r="12" fill="${o}"/>`:e==="square"?`<rect x="9" y="9" width="22" height="22" rx="2" fill="${o}"/>`:e==="diamond"?`<path d="M20 6L34 20L20 34L6 20Z" fill="${o}"/>`:a==="up"?`<path d="M20 7L33 31H7Z" fill="${o}"/>`:`<path d="M20 33L33 9H7Z" fill="${o}"/>`}</svg>`},og=(e,[t,a,o])=>e.c===t&&e.s===a&&(!o||e.d===o),rg={id:"scanner",icon:Bw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=od[n]||od["teal-circle"],p=T(i+o*61),c=[],h=4+p.int(3);for(let f=0;f<h;f++)c.push({c:d[0],s:d[1],d:d[2]||p.pick(["up","down"])});for(;c.length<24;){let u=c.length<h+10?{c:p.int(2)?d[0]:p.pick(Object.keys(ad)),s:p.int(2)?d[1]:p.pick(ag),d:p.pick(["up","down"])}:{c:p.pick(Object.keys(ad)),s:p.pick(ag),d:p.pick(["up","down"])};og(u,d)||c.push(u)}let g=p.shuffle(c).map((f,u)=>({...f,i:u,yes:og(f,d)}));return{target:n,rule:d,words:rd[n]||rd["teal-circle"],list:g,tags:[],checked:!1}},say:e=>e.checked?r("Check failed. Fix the flashing signals, then run the check again."):r`Mission: tag every ${e.words}. Then run the check.`,model(e){let t=e.list.find(o=>o.yes&&!e.tags.includes(o.i));return e.list.find(o=>!o.yes&&e.tags.includes(o.i))?r("That glowing tag does not fit the rule. Tap it to remove the tag."):t?r`This one is a ${ve()?e.words.replace(/s( |$)/,"$1"):r(e.target)}. Tag it.`:r("All tagged. Run the check.")},cue(e){let t=e.list.find(i=>!i.yes&&e.tags.includes(i.i)),a=e.list.find(i=>i.yes&&!e.tags.includes(i.i)),o=t||a;return o?`[data-act="tag"][data-arg="${o.i}"]`:'[data-act="check"]'},view(e,t){return l`<div class="scanner">
      <div class="lab-brief">
        <span class="lab-chip">${r`Rule`}</span> ${r`Tag every ${l`<b>${e.words}</b>`}`}
      </div>
      <div class="scan-grid" role="group" aria-label="${r`Signals`}">
        ${e.list.map(a=>{let o=e.tags.includes(a.i),i=e.checked&&(a.yes&&!o||!a.yes&&o);return l`<button
            class="scan-sig ${o?"tagged":""} ${i?"flag":""} ${t.done&&a.yes?"ok":""}"
            data-act="tag"
            data-arg="${a.i}"
            aria-pressed="${o?"true":"false"}"
            aria-label="${r(`${a.c} ${a.s}`)}${a.s==="triangle"?" "+r("pointing {d}",{d:M(a.d)}):""}"
          >
            ${b(Ew(a.s,a.c,a.d))}
          </button>`})}
      </div>
      <div class="lab-bar">
        <span class="lab-count">${r`Tagged: ${e.tags.length}`}</span>
        <button
          class="lab-btn ${t.wrongId==="check"?"nope":""}"
          data-act="check"
          ${t.done?"disabled":""}
        >
          ${r`Run check`}
        </button>
      </div>
    </div>`},act:{tag(e,t,a){if(t.done)return;let o=+a;return e.tags=e.tags.includes(o)?e.tags.filter(i=>i!==o):[...e.tags,o],"step"},check(e,t){if(t.done)return;let a=e.list.filter(i=>i.yes&&!e.tags.includes(i.i)).length,o=e.list.filter(i=>!i.yes&&e.tags.includes(i.i)).length;return a||o?(e.checked=!0,t.wrongId="check",t.wrongSay=[a?r`${a} missed`:"",o?E(o,"{n} wrong tag","{n} wrong tags"):""].filter(Boolean).join(", ")+".","wrong"):(t.sayNow=r`Scan complete: all ${e.tags.length} found.`,"right")}},drop(){},praise:()=>r("Clean scan. You kept the rule in mind and checked your work.")};var wa=["3:00","3:30","4:00","4:30","5:00","5:30","6:00","6:30"],Rw=e=>e<wa.length?wa[e]:"7:00",id={football:{fixed:[{name:"Football practice",start:2,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"snack",name:"Snack",len:1,before:2,rule:"before football"},{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"shower",name:"Shower",len:1,after:4,rule:"after football"},{id:"pack",name:"Pack bag for tomorrow",len:1,rule:"any time"}]},swim:{fixed:[{name:"Swimming lesson",start:1,len:2},{name:"Grandma visits",start:5,len:2}],tasks:[{id:"snack",name:"Snack",len:1,before:1,rule:"before swimming"},{id:"homework",name:"Homework",len:2,before:5,rule:"before Grandma comes"},{id:"read",name:"Read a chapter",len:1,after:7,rule:"after Grandma leaves"}]},party:{fixed:[{name:"Birthday party",start:3,len:3}],tasks:[{id:"wrap",name:"Wrap the present",len:1,before:3,rule:"before the party"},{id:"card",name:"Make a card",len:1,before:3,rule:"before the party"},{id:"homework",name:"Homework",len:2,rule:"any time"},{id:"tidy",name:"Tidy room",len:1,rule:"any time"}]},library:{fixed:[{name:"Library",start:0,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"dog",name:"Walk the dog",len:1,before:6,rule:"before dinner (before dark)"},{id:"piano",name:"Piano practice",len:1,rule:"any time"},{id:"book",name:"Read the new library book",len:1,after:2,rule:"after the library"}]}};y(id,"*");var Qw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>',ig=(e,t)=>r`${t.name}, ${wa[t.start]} to ${Rw(t.start+t.len)}`;function ng(e,t,a){if(a+t.len>wa.length)return r`${t.name} takes ${t.len*30} minutes: it would go past 7:00.`;for(let o=a;o<a+t.len;o++){let i=[...e.fixed,...Object.values(e.placed)].find(s=>o>=s.start&&o<s.start+s.len);if(i)return r`${t.name} takes ${t.len*30} minutes and would bump into ${i.name}.`}return t.before!==void 0&&a+t.len>t.before?r`${t.name} has to be ${t.rule}.`:t.after!==void 0&&a<t.after?r`${t.name} has to be ${t.rule}.`:""}function lg(e,t=!0){let a=t?{...e.placed}:{},o=e.tasks.filter(n=>!a[n.id]),i=(n,d)=>{if(!d.length)return n;let[p,...c]=d,h={...e,placed:n};for(let g=0;g<wa.length;g++)if(!ng(h,p,g)){let f=i({...n,[p.id]:{id:p.id,name:p.name,start:g,len:p.len}},c);if(f)return f}return null},s=i(a,o)||(t?lg(e,!1):null);return s&&Object.fromEntries(Object.values(s).map(n=>[n.id,n.start]))}function sg(e){let t=lg(e)||{},a=Object.values(e.placed).find(i=>t[i.id]!==i.start);if(a)return{unplan:a.id};let o=e.tasks.find(i=>!e.placed[i.id]&&i.id===e.sel)||e.tasks.find(i=>!e.placed[i.id]);return o?{task:o,at:t[o.id]}:{}}var dg={id:"planner",icon:Qw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=id[n]||id.football,p=T(i+o*71);return{target:n,fixed:d.fixed,tasks:p.shuffle(d.tasks),placed:{},sel:null}},say(e){let t=e.tasks.filter(a=>!e.placed[a.id]).length;return e.sel?r`${e.tasks.find(a=>a.id===e.sel).name}: now tap a start time.`:t===e.tasks.length?r("Plan the afternoon. Pick a task, then a start time. Check each task’s rule."):E(t,"{n} task left to plan.","{n} tasks left to plan.")},model(e){let t=sg(e);return t.unplan?r`Move ${e.placed[t.unplan].name}: it takes the time another task needs. Tap it.`:t.task?r`${t.task.name} can start at ${wa[t.at]}.`:r("Every task fits.")},cue(e){let t=sg(e);return t.unplan?`[data-act="unplan"][data-arg="${t.unplan}"]`:t.task?e.sel!==t.task.id?`[data-act="pick"][data-arg="${t.task.id}"]`:`[data-act="slot"][data-arg="${t.at}"]`:""},view(e,t){let a=[];for(let o=0;o<wa.length;o++){let i=e.fixed.find(d=>d.start===o),s=Object.values(e.placed).find(d=>d.start===o),n=[...e.fixed,...Object.values(e.placed)].some(d=>o>d.start&&o<d.start+d.len);a.push(l`<span class="plan-time" style="--r:${o+1}">${wa[o]}</span>`),i?a.push(l`<span
            class="plan-block fixed"
            style="--r:${o+1};--n:${i.len}"
            aria-label="${ig(e,i)}"
            >${b(N(ft(i.name),"sm"))}${i.name}</span
          >`):s?a.push(l`<button
            class="plan-block mine"
            style="--r:${o+1};--n:${s.len}"
            data-act="unplan"
            data-arg="${s.id}"
            ${t.done?"disabled":""}
            aria-label="${r`${ig(e,s)}: tap to move it`}"
          >
            ${b(N(ft(s.name),"sm"))}${s.name}
          </button>`):n||a.push(l`<button
            class="plan-slot ${e.sel?"ready":""} ${t.wrongId==="slot"+o?"nope":""}"
            style="--r:${o+1}"
            data-act="slot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="${r`Free at ${wa[o]}`}"
          >
            ${e.sel?r("Start here"):""}
          </button>`)}return l`<div class="planner ${t.done?"run":""}">
      <div class="plan-day" role="group" aria-label="${r`The afternoon`}">
        ${a}<span class="plan-end">7:00</span>
      </div>
      <div class="plan-tray" role="group" aria-label="${r`Tasks to plan`}">
        ${e.tasks.filter(o=>!e.placed[o.id]).map(o=>l`<button
                class="plan-card len-${o.len} ${e.sel===o.id?"sel":""}"
                data-act="pick"
                data-arg="${o.id}"
                data-drag="${o.id}"
                aria-pressed="${e.sel===o.id?"true":"false"}"
              >
                ${b(N(ft(o.name)))}<b>${o.name}</b><span>${r`${o.len*30} min · ${o.rule}`}</span>
              </button>`)}
        ${t.done?l`<p class="plan-done">${r`✔ Every task fits.`}</p>`:""}
      </div>
    </div>`},act:{pick(e,t,a){if(!t.done)return e.sel=e.sel===a?null:a,"step"},unplan(e,t,a){if(!(t.done||!e.placed[a]))return delete e.placed[a],e.sel=a,"step"},slot(e,t,a,o,i,s){if(t.done)return;let n=e.tasks.find(p=>p.id===(s||e.sel));if(!n)return t.sayNow=r("First pick a task card."),"step";let d=ng(e,n,+a);return d?(t.wrongId="slot"+a,t.wrongSay=d,"wrong"):(e.placed[n.id]={id:n.id,name:n.name,start:+a,len:n.len},e.sel=null,e.tasks.every(p=>e.placed[p.id])?(t.sayNow=r("Every task fits. Here is your afternoon!"),"right"):(t.sayNow=r`${n.name} at ${wa[+a]}.`,"step"))}},drop(e,t,a,o,i,s){if(o.startsWith("slot-"))return this.act.slot(e,t,o.slice(5),i,s,a)},praise:()=>r("A plan that works: every task fits its time and its rule."),linger:()=>1600};var sd={wave:{what:"Your friend Maya walked past you and didn’t wave back.",hot:"Maya doesn’t like me any more.",yes:["She didn’t wave this morning."],no:["She was carrying a huge pile of books.","She sat with me at lunch yesterday.","She wasn’t wearing her glasses."],calm:"Maya might not have seen me. I can say hi at break.",hotter:["Nobody will ever like me.","Everyone in the world loves me, always."]},quiz:{what:"You got 6 out of 10 in a maths quiz.",hot:"I’m useless at maths.",yes:["I got 4 questions wrong."],no:["I got 6 questions right.","Last week I got 5, so I’m improving.","The quiz had new work we only started yesterday."],calm:"I got more right than wrong, and I’m improving. I’ll practise the new work.",hotter:["I’ll never get anything right.","I’m the best at maths in the whole world."]},team:{what:"You were picked last for a team in PE.",hot:"Nobody wants me on their team.",yes:["I was picked last today."],no:["Sam asked me to play at break yesterday.","The captains picked their best friends first.","Last week I was picked second."],calm:"Today I was picked last, but lots of people do play with me.",hotter:["I’m never playing anything again.","Everyone always fights to have me first."]},reply:{what:"Your friend hasn’t answered your message for two hours.",hot:"He’s ignoring me because he’s angry with me.",yes:["He hasn’t replied for two hours."],no:["He said he has swimming tonight.","We had a fun day today, with no argument.","His phone often runs out of battery."],calm:"He’s probably busy at swimming. I can wait, or ask him tomorrow.",hotter:["He hates me and so does everyone.","He must be writing me a very long message."]},frown:{what:"Your teacher frowned while reading your work.",hot:"My work is terrible and I’m in trouble.",yes:["Mr Lee frowned at my page."],no:["He frowns when he concentrates.","He wrote “Good effort” on my last piece.","He didn’t say anything was wrong."],calm:"He might just be concentrating. I can ask him if I want to know.",hotter:["I’m going to fail school.","My work is perfect and can’t be improved."]}};y(sd,"*");var qw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>',pg={id:"detective",icon:qw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=sd[n]||sd.wave,p=T(i+o*73),c=p.shuffle([...d.yes.map(g=>({text:g,side:"yes"})),...d.no.map(g=>({text:g,side:"no"}))]).map((g,f)=>({...g,i:f})),h=p.shuffle([{text:d.calm,ok:!0},...d.hotter.map(g=>({text:g}))]).map((g,f)=>({...g,i:f}));return{target:n,what:d.what,hot:d.hot,clues:c,thoughts:h,sorted:{},chosen:null}},say(e){let t=e.clues.filter(a=>!e.sorted[a.i]).length;return t?t===e.clues.length?r`Case: ${e.what} Hot thought: “${e.hot}” Does the clue support it? Put it in a column.`:r("Next clue: does it support the hot thought?"):r("All clues sorted. Choose a balanced thought that fits all the clues.")},model(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?t.side==="yes"?r`“${t.text}” This clue supports the thought.`:r`“${t.text}” This clue does not support the thought.`:r`This one fits all the clues: “${e.thoughts.find(a=>a.ok).text}”`},cue(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?`[data-act="side"][data-arg="${t.side}"]`:`[data-act="think"][data-arg="${e.thoughts.find(a=>a.ok).i}"]`},view(e,t){let a=e.clues.filter(n=>e.sorted[n.i]==="no").length,o=e.clues.every(n=>e.sorted[n.i]),i=Math.max(20,95-a*18-(t.done?25:0)),s=n=>l`<div class="case-col ${n} ${t.wrongId===n?"nope":""}" data-drop="${n}">
        <button class="case-col-btn" data-act="side" data-arg="${n}" ${o?"disabled":""}>
          ${b(N(n==="yes"?"👍":"👎"))}${n==="yes"?r("Supports the thought"):r("Doesn’t support it")}
        </button>
        ${e.clues.filter(d=>e.sorted[d.i]===n).map(d=>l`<span class="case-clue placed">${b(N(ft(d.text),"sm"))}${d.text}</span>`)}
      </div>`;return l`<div class="detective ${o?"sorted":""}">
      <div class="case-file">
        <p class="case-what">
          <span class="lab-chip">${r`Case`}</span> ${b(N(ft(e.what)))}${e.what}
        </p>
        <p class="case-hot">${r`${b(N(ft(e.hot)))}Hot thought:`} <b>“${e.hot}”</b></p>
        <div
          class="case-meter"
          role="img"
          aria-label="${r`How strong the hot thought feels: ${i} percent`}"
        >
          <span style="width:${i}%"></span><i>${i}%</i>
        </div>
      </div>
      ${o?l`<div class="case-thoughts" role="group" aria-label="${r`Balanced thoughts`}">
            <b>${r`Which thought fits all the clues?`}</b>
            ${e.thoughts.map(n=>l`<button
                  class="case-thought ${t.wrongId==="th"+n.i?"nope":""} ${e.chosen===n.i?"chosen":""}"
                  data-act="think"
                  data-arg="${n.i}"
                  ${t.done?"disabled":""}
                >
                  ${b(N(ft(n.text)))}${n.text}
                </button>`)}
          </div>`:l`<div
            class="case-clues"
            role="group"
            aria-label="${r`Clue ${e.clues.filter(n=>e.sorted[n.i]).length+1} of ${e.clues.length}`}"
          >
            <span class="case-count"
              >${r`Clue ${e.clues.filter(n=>e.sorted[n.i]).length+1} of ${e.clues.length}`}</span
            >
            ${e.clues.filter(n=>!e.sorted[n.i]).slice(0,1).map(n=>l`<span class="case-clue now" data-drag="c${n.i}"
                    >${b(N(ft(n.text),"lg"))}${n.text}</span
                  >`)}
          </div>`}
      <div class="case-cols">${s("yes")}${s("no")}</div>
    </div>`},act:{side(e,t,a,o,i,s){if(t.done)return;let n=e.clues.find(d=>s===void 0?!e.sorted[d.i]:d.i===s);if(!(!n||e.sorted[n.i]))return n.side!==a?(t.wrongId=a,t.wrongSay=n.side==="yes"?r("Look again: this clue is the reason for the thought, so it supports it."):r("Look again: does this clue really prove the thought? It gives another explanation."),"wrong"):(e.sorted[n.i]=a,"step")},think(e,t,a){if(t.done||!e.clues.every(i=>e.sorted[i.i]))return;let o=e.thoughts[+a];return o.ok?(e.chosen=o.i,t.sayNow=r("Case closed. The hot thought has cooled down."),"right"):(t.wrongId="th"+o.i,t.wrongSay=r("That thought ignores some of the clues. Which one fits all of them?"),"wrong")}},drop(e,t,a,o,i,s){if(a[0]==="c"&&(o==="yes"||o==="no"))return this.act.side(e,t,o,i,s,+a.slice(1))},praise:()=>r("You checked the evidence and found a fairer thought.")};var nd={match:{one:{from:"ava",text:"We lost the match 3–0 😞"},replies1:[["Unlucky! You all played really hard. Next time!"],["LOL you were so bad","hurt"],["Anyone seen the new film?","off"]],react:{from:"ava",text:"Thanks, that helps 🙂"},two:{from:"zara",text:"Can I come to practice too? I’ve never played."},replies2:[["Yes! Come on Tuesday, we’ll show you how."],["No, it’s only for us.","left"],["Whatever.","hurt"]],end:{from:"zara",text:"Yay, see you Tuesday! ⚽"}},project:{one:{from:"mia",text:"Ideas for our volcano project?"},replies1:[["We could make it erupt with vinegar and baking soda!"],["Projects are boring.","hurt"],["Who wants to play games tonight?","off"]],react:{from:"mia",text:"Great idea! 🌋"},two:{from:"ben",text:"Can I do the poster? I like drawing."},replies2:[["Sure, you’re great at drawing!"],["No, I’m doing everything myself.","left"],["lol no","hurt"]],end:{from:"ben",text:"Thanks! I’ll start tonight 🎨"}},film:{one:{from:"noah",text:"Cinema on Saturday? 🎬"},replies1:[["Yes! What time?"],["Films are for babies.","hurt"],["My cat sneezed today.","off"]],react:{from:"noah",text:"3 o’clock, at the cinema in town."},two:{from:"lily",text:"I’ve never been to the cinema. Is it scary?"},replies2:[["It’s fun! You can sit next to me."],["Haha, scaredy-cat!","hurt"],["Don’t come then.","left"]],end:{from:"lily",text:"OK, I’ll come! 🍿"}},newkid:{one:{from:"sam",text:"Hi everyone, I’m new in class 5B 👋"},replies1:[["Welcome, Sam! Want to sit with us at lunch?"],["Who added you?","hurt"],["🍕🍕🍕🍕🍕🍕","off"]],react:{from:"sam",text:"Yes please! Thanks 😊"},two:{from:"sam",text:"I don’t know where the lunch hall is…"},replies2:[["I’ll meet you at the classroom door and show you."],["Everyone knows that.","hurt"],["Good luck lol","left"]],end:{from:"sam",text:"That’s so kind, thank you!"}}};y(nd,"*");var Fw=e=>{let t=I.find(a=>a.id===e);return t?q(t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'):""},kr={ava:"Ava",zara:"Zara",mia:"Mia",ben:"Ben",noah:"Noah",lily:"Lily",sam:"Sam",leo:"Leo"};y(kr,"*");var Dw={ava:"#ffc77a",zara:"#ff9cc4",mia:"#a8d8ff",ben:"#9ef0c0",noah:"#dcc4ff",lily:"#ffe08a",sam:"#9ae8f4"},Yw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>',Rs=e=>e.replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim();function Vw(e,t){let a=kr[t];return e==="hurt"?r`Think first: ${a} might feel hurt by that. 😟`:e==="left"?r`Think first: ${a} would feel left out. 😔`:r`Think first: that’s not about what ${a} said. They might feel ignored. 😕`}var cg={id:"chat",icon:Yw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=nd[n]||nd.match,p=T(i+o*79),c=h=>p.shuffle(h.map(([g,f],u)=>({text:g,kind:f||"ok",i:u})));return{target:n,...d,replies1:c(d.replies1),replies2:c(d.replies2),log:[d.one],beat:0,draft:null,held:null}},say(e){let t=e.beat?e.two:e.one;return e.draft!==null?r("Check your message, then send it."):r`${kr[t.from]}: “${Rs(t.text)}” Choose a reply.`},model(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return r`A kind reply on the topic: “${t.text}”`},cue(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return e.draft===t.i?'[data-act="send"]':`[data-act="draft"][data-arg="${t.i}"]`},view(e,t){let a=e.beat?e.replies2:e.replies1,o=a.find(i=>i.i===e.draft);return l`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>${r`Class 5B`}</b><span>${r`8 members`}</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="${r`Messages`}">
          ${e.log.map(i=>i.from==="me"?l`<p class="msg me"><span>${i.text}</span></p>`:l`<p class="msg">
                  <span class="msg-face" aria-hidden="true">${b(Fw(i.from))}</span>
                  <b style="color:${Dw[i.from]}">${kr[i.from]}</b><span>${i.text}</span>
                </p>`)}
          ${e.held?l`<p class="msg-check" role="status">${e.held}</p>`:""}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${o?"":"empty"}"
            >${o?b(N(ft(o.text),"sm")):""}${o?o.text:r("Message…")}</span
          >
          <button
            class="phone-send ${t.wrongId==="send"?"nope":""}"
            data-act="send"
            aria-label="${r`Send`}"
            ${o&&!t.done?"":"disabled"}
          >
            ➤
          </button>
        </div>
      </div>
      <div class="chat-replies" role="group" aria-label="${r`Replies`}">
        ${t.done?"":a.map(i=>l`<button
                  class="chat-reply ${e.draft===i.i?"sel":""}"
                  data-act="draft"
                  data-arg="${i.i}"
                  data-drag="r${i.i}"
                  aria-pressed="${e.draft===i.i?"true":"false"}"
                >
                  ${b(N(ft(i.text)))}<span>${i.text}</span>
                </button>`)}
      </div>
    </div>`},act:{draft(e,t,a){if(!t.done)return e.draft=+a,e.held=null,"step"},send(e,t){if(t.done||e.draft===null)return;let o=(e.beat?e.replies2:e.replies1).find(s=>s.i===e.draft),i=(e.beat?e.two:e.one).from;return o.kind!=="ok"?(e.held=Vw(o.kind,i),e.draft=null,t.wrongId="send",t.wrongSay=Rs(e.held)+r(" Choose another reply."),"wrong"):(e.held=null,e.draft=null,e.log.push({from:"me",text:o.text}),e.beat===0?(e.log.push(e.react,e.two),e.beat=1,t.sayNow=`${kr[e.react.from]}: ${Rs(e.react.text)}`,"step"):(e.log.push(e.end),t.sayNow=`${kr[e.end.from]}: ${Rs(e.end.text)}`,"right"))}},drop(e,t,a,o){if(a[0]==="r")return this.act.draft(e,t,a.slice(1)),o==="thread"?this.act.send(e,t):"step"},praise:()=>r("Kind and on topic. Everyone in the chat felt included.")};var ld=["bottle","backpack","cap"],qs={blue:"#3f86d6",red:"#e0483b",green:"#4fae63"},hg={stars:"stars",stripes:"stripes",dots:"dots"},vo=["type","colour","mark"],gg={type:z("thing"),colour:z("colour"),mark:z("pattern")},Zw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>';function Qs({type:e,colour:t,mark:a}){let o=qs[t]||"#b9c4cf",i="#0b1626",s,n;e==="bottle"?(s=`<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${i}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${o}" stroke="${i}" stroke-width="2.5"/>`,n=[20,18,20,34]):e==="backpack"?(s=`<path d="M22 12Q30 2 38 12" fill="none" stroke="${i}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${o}" stroke="${i}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${i}" stroke-width="1.5"/>`,n=[14,16,32,22]):(s=`<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${o}" stroke="${i}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${o}" stroke="${i}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${i}"/>`,n=[16,22,32,16]);let[d,p,c,h]=n,g="";if(a==="stripes")for(let f=1;f<=3;f++)g+=`<path d="M${d} ${p+h*f/4}H${d+c}" stroke="#fff" stroke-width="3"/>`;if(a==="dots")for(let f=0;f<4;f++)g+=`<circle cx="${d+c*(.2+.6*(f%2))}" cy="${p+h*(.25+.5*Math.floor(f/2))}" r="2.8" fill="#fff"/>`;if(a==="stars")for(let[f,u]of[[d+c*.3,p+h*.35],[d+c*.7,p+h*.7]])g+=`<path d="M${f} ${u-5}L${f+1.6} ${u-1.5}L${f+5} ${u-1.2}L${f+2.4} ${u+1.2}L${f+3.2} ${u+5}L${f} ${u+3}L${f-3.2} ${u+5}L${f-2.4} ${u+1.2}L${f-5} ${u-1.2}L${f-1.6} ${u-1.5}Z" fill="#ffe27a"/>`;return`<svg viewBox="0 0 60 60" aria-hidden="true">${s}${g}</svg>`}var fg=(e,t,a="")=>e==="type"?Ma(Qs({type:t,colour:"",mark:""}).replace(/^<svg[^>]*>|<\/svg>$/g,""),a,"0 0 60 60"):e==="colour"?fr(qs[t],a):mh(t,a);z("blue bottle"),z("red bottle"),z("green bottle");z("blue backpack"),z("red backpack"),z("green backpack");z("blue cap"),z("red cap"),z("green cap");var $i=e=>r`${r(`${e.colour} ${e.type}`)} with ${M(e.mark)}`,dd=(e,t)=>vo.every(a=>e[a]===t[a]),ug={id:"lostdesk",icon:Zw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*83),p={type:ld.includes(n)?n:d.pick(ld),colour:d.pick(Object.keys(qs)),mark:d.pick(Object.keys(hg))},c=[],h={type:ld,colour:Object.keys(qs),mark:Object.keys(hg)};for(let u of vo)for(let m of d.shuffle(h[u].filter(w=>w!==p[u])).slice(0,2))c.push({...p,[u]:m});let g=d.shuffle([p,...c]).map((u,m)=>({...u,i:m})),f=d.shuffle(vo.flatMap(u=>h[u].map(m=>({k:u,v:m}))));return{target:n,mine:p,shelf:g,chips:f,form:{},back:null,note:""}},say:e=>e.back?r("That’s not yours. Change the report so it fits only your thing, then ring again."):r("You lost the thing in the picture. Fill in the report, then ring the bell."),model(e){let t=vo.find(a=>e.form[a]!==e.mine[a]);return t?t==="type"?r("Your thing is a {v}. Put “{v}” in the report.",{v:M(e.mine[t])}):t==="colour"?r("Your colour is {v}. Put “{v}” in the report.",{v:M(e.mine[t])}):r("Your pattern is {v}. Put “{v}” in the report.",{v:M(e.mine[t])}):r("The report fits only your thing. Ring the bell.")},cue(e){let t=vo.find(a=>e.form[a]!==e.mine[a]);return t?`[data-act="fill"][data-arg="${t}:${e.mine[t]}"]`:'[data-act="ring"]'},view(e,t){let a=o=>e.form[o]?l`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${o}"
            data-drop="gap-${o}"
            aria-label="${r("{word}: tap to take it out",{word:M(e.form[o])})}"
          >
            ${b(fg(o,e.form[o],"sm"))}${M(e.form[o])}
          </button>`:l`<span
            class="form-gap"
            data-drop="gap-${o}"
            aria-label="${r("Empty gap: {kind}",{kind:r(gg[o])})}"
            >${r(gg[o])}</span
          >`;return l`<div class="lostdesk">
      <div
        class="lost-mine ${t.done?"found":""}"
        role="img"
        aria-label="${t.done?r("Found: {thing}",{thing:$i(e.mine)}):r("What you lost: {thing}",{thing:$i(e.mine)})}"
      >
        <span class="lab-chip">${t.done?r("Found"):r("Lost")}</span>${b(Qs(e.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="${r`The lost property shelf`}">
        ${e.shelf.map(o=>l`<span
              class="lost-item ${e.back&&dd(e.back,o)?"out":""} ${t.done&&dd(o,e.mine)?"out":""}"
              >${b(Qs(o))}</span
            >`)}
      </div>
      <div class="lost-desk">
        <p class="lost-form">
          ${r`I lost my ${a("colour")} ${a("type")} with ${a("mark")}. Could you check, please?`}
        </p>
        <button
          class="lost-bell ${t.wrongId==="ring"?"nope":""}"
          data-act="ring"
          aria-label="${r`Ring the desk bell to hand in the report`}"
        >
          <span class="lost-back" aria-hidden="true"
            >${e.back||t.done?b(Qs(t.done?e.mine:e.back)):"🛎️"}</span
          >
          <b>${t.done?r("Found!"):e.back?r("Is this it?"):r("Ring")}</b>
        </button>
      </div>
      ${e.note?l`<p class="lost-note" role="status">${e.note}</p>`:""}
      <div class="lost-chips" role="group" aria-label="${r`Words for the report`}">
        ${e.chips.filter(o=>e.form[o.k]!==o.v).map(o=>l`<button
                class="lost-chip k-${o.k}"
                data-act="fill"
                data-arg="${o.k}:${o.v}"
                data-drag="${o.k}:${o.v}"
              >
                ${b(fg(o.k,o.v))}<span>${M(o.v)}</span>
              </button>`)}
      </div>
    </div>`},act:{fill(e,t,a){if(t.done)return;let[o,i]=a.split(":");return e.form[o]=i,e.back=null,e.note="","step"},unfill(e,t,a){if(!t.done)return delete e.form[a],e.back=null,"step"},ring(e,t){if(t.done)return;let a=e.shelf.filter(s=>vo.every(n=>!e.form[n]||e.form[n]===s[n]));if(!vo.filter(s=>e.form[s]).length)return e.note=r("The desk says: “What did you lose?”"),t.wrongId="ring",t.wrongSay=e.note,"wrong";if(!a.length)return e.back=null,e.note=r("The desk says: “We have nothing like that.”"),t.wrongId="ring",t.wrongSay=e.note,"wrong";let i=a.find(s=>!dd(s,e.mine));return i?(e.back=i,e.note=a.length>1?r`${a.length} things fit that report. The desk brought a ${$i(i)}.`:r`The desk brought a ${$i(i)}.`,t.wrongId="ring",t.wrongSay=e.note+r(" Is that yours?"),"wrong"):(e.back=null,e.note="",t.sayNow=r`Here is your ${$i(e.mine)}!`,"right")}},drop(e,t,a,o){if(o.startsWith("gap-")&&a.includes(":"))return this.act.fill(e,t,a)},praise:()=>r("Your report had every detail, so the desk found the right one.")};var Ti={food:[["cake","Cake",9],["sandwich","Sandwiches",5],["cupcake","Cupcakes",4],["popcorn","Popcorn",3]],drink:[["smoothie","Smoothies",6],["milkshake","Milkshakes",5],["lemonade","Lemonade",4],["juice","Juice",3]],decoration:[["string-lights","Fairy lights",7],["party-banner","Banner",5],["confetti","Confetti",3],["balloon","Balloons",2]],game:[["piata","Piñata",6],["ring-toss","Ring toss",4],["bingo-card","Bingo",3]]};y(Ti,"*");var mg={12:["food","drink","decoration"],10:["food","drink","decoration"],18:["food","drink","decoration","game"]},vi=e=>Object.values(e.basket).reduce((t,a)=>t+a.price,0),Gw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>',bg={id:"budget",icon:Gw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=mg[n]?+n:12,p=T(i+o*89),c=mg[d],h=c.flatMap(g=>Ti[g].map(([f,u,m])=>({id:f,name:u,price:m,cat:g})));return{target:String(d),limit:d,need:c,shelf:p.shuffle(h),basket:{},paid:!1}},say(e){let t=vi(e);return Object.keys(e.basket).length?r`Total ${t}. Budget ${e.limit}.`:r`Party plan! Get ${e.need.map(a=>r("one {thing}",{thing:M(a)})).join(", ")}. Spend ${e.limit} or less.`},model(e){if(vi(e)>e.limit){let o=Object.values(e.basket).sort((i,s)=>s.price-i.price)[0];return r`Over budget. Swap the ${Ye(o.name)} for something cheaper.`}let a=e.need.find(o=>!e.basket[o]);return a?r`You still need a ${M(a)}. Try a cheap one.`:r("Everything is in and it fits the budget. Pay at the till.")},cue(e){if(vi(e)>e.limit){let o=Object.values(e.basket).sort((s,n)=>n.price-s.price)[0];return`[data-act="buy"][data-arg="${Ti[o.cat].map(s=>s[0]).reverse()[0]}"]`}let a=e.need.find(o=>!e.basket[o]);return a?`[data-act="buy"][data-arg="${Ti[a][Ti[a].length-1][0]}"]`:'[data-act="pay"]'},view(e,t){let a=vi(e),o=a>e.limit;return l`<div class="budget ${e.paid?"paid":""}">
      <div class="budget-list">
        <span class="lab-chip">${r`Budget ${e.limit}`}</span>
        ${e.need.map(i=>l`<span class="budget-need ${e.basket[i]?"got":""}"
              >${e.basket[i]?"✔":"○"} ${M(i)}</span
            >`)}
      </div>
      <div class="budget-shelf" role="group" aria-label="${r`The party shop`}">
        ${e.shelf.map(i=>{var s;return l`<button
              class="budget-item ${((s=e.basket[i.cat])==null?void 0:s.id)===i.id?"in":""}"
              data-act="buy"
              data-arg="${i.id}"
              data-drag="${i.id}"
              aria-label="${i.name}, ${M(i.cat)}, ${i.price}"
              ${e.paid?"disabled":""}
            >
              ${S(i.id)}<b>${i.name}</b><span class="budget-price">${i.price}</span>
            </button>`})}
      </div>
      <div class="budget-basket" data-drop="basket" aria-label="${r`Basket`}">
        <b>${r`Basket`}</b>
        ${Object.values(e.basket).map(i=>l`<button
              class="budget-in"
              data-act="putback"
              data-arg="${i.cat}"
              aria-label="${r`${i.name}: tap to put it back`}"
            >
              ${S(i.id)}<span>${i.price}</span>
            </button>`)}
      </div>
      <button
        class="budget-till ${o?"over":""} ${t.wrongId==="pay"?"nope":""}"
        data-act="pay"
        ${e.paid?"disabled":""}
      >
        <span class="till-screen"
          >${e.paid?r("PAID ✔"):o?r`OVER BY ${a-e.limit}`:`${a} / ${e.limit}`}</span
        >
        <b>${r`Pay`}</b>
      </button>
    </div>`},act:{buy(e,t,a){var i;if(e.paid)return;let o=e.shelf.find(s=>s.id===a);if(o)return((i=e.basket[o.cat])==null?void 0:i.id)===a?delete e.basket[o.cat]:e.basket[o.cat]=o,"step"},putback(e,t,a){if(!e.paid)return delete e.basket[a],"step"},pay(e,t){if(e.paid)return;let a=vi(e),o=e.need.find(i=>!e.basket[i]);return o||a>e.limit?(t.wrongId="pay",t.wrongSay=o?r`The plan still needs a ${M(o)}.`:r`That’s ${a}: ${a-e.limit} over the budget. Swap something for a cheaper one.`,"wrong"):(e.paid=!0,t.sayNow=r`${a} spent, ${e.limit-a} left over. Party time!`,"right")}},drop(e,t,a,o){var i;if(o==="basket"){let s=e.shelf.find(n=>n.id===a);return!s||((i=e.basket[s.cat])==null?void 0:i.id)===a?void 0:this.act.buy(e,t,a)}},praise:()=>r("A party that fits the budget. Smart shopping!")};var wg={narrow:{text:"The bridge was so narrow that we had to walk across one at a time.",clue:"one at a time",mean:["not wide","very long","made of wood"],use:["The narrow gap was only just big enough for the cat.","The narrow elephant ate a whole field of grass.","We narrow our breakfast every morning."],scene:["bridge","🚶","🚶"],meanPic:["🤏","📏","🪵"],usePic:["🐱","elephant","cereal"]},exhausted:{text:"After the long hike up the mountain, Sam was exhausted and fell asleep in the car.",clue:"fell asleep",mean:["very tired","very hungry","very excited"],use:["I was exhausted after running the race.","The exhausted window was made of glass.","She exhausted a sandwich for lunch."],scene:["⛰️","🥾","🚗"],meanPic:["😴","😋","🤩"],usePic:["🏃","window","sandwich"]},fragile:{text:"Carry the box carefully: the glasses inside are fragile.",clue:"carefully",mean:["easy to break","very heavy","brand new"],use:["Eggs are fragile, so don’t drop them.","My fragile dog barked at the postman.","He fragiled the ball over the fence."],scene:["box","drinking-glass"],meanPic:["💥","🏋️","✨"],usePic:["egg","🐕","⚽"]},ancient:{text:"The museum showed ancient coins that were over two thousand years old.",clue:"over two thousand years old",mean:["very old","very shiny","very small"],use:["We visited an ancient castle built long ago.","I ate an ancient banana I bought today.","Please ancient the door."],scene:["🏛️","coin"],meanPic:["🏺","✨","🐜"],usePic:["castle","banana","door"]},reluctant:{text:"Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.",clue:"stood on the edge for ages",mean:["not wanting to do something","very good at something","in a hurry"],use:["He was reluctant to leave the party because he was having fun.","The reluctant sun was yellow.","She reluctant her homework quickly."],scene:["🏊","🥶"],meanPic:["🙅","🏆","🏃"],usePic:["🎉","☀️","book"]},soggy:{text:"My sandwich fell in a puddle and turned soggy.",clue:"fell in a puddle",mean:["wet and soft","dry and crunchy","hot and spicy"],use:["The cereal went soggy in the milk.","The soggy desert had no water at all.","We soggy the car on Saturdays."],scene:["sandwich","💧"],meanPic:["🧽","🥨","🌶️"],usePic:["cereal","🏜️","🚗"]},furious:{text:"When his brother broke his model, Ben was furious and stamped his feet.",clue:"stamped his feet",mean:["very angry","very calm","very sleepy"],use:["The coach was furious when the team cheated.","The furious kitten slept quietly all day.","I furious my bike to school."],scene:["🛩️","👣"],meanPic:["😠","😌","😴"],usePic:["⚽","🐱","🚲"]},vanish:{text:"The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.",clue:"nobody could see it any more",mean:["disappear","jump high","grow bigger"],use:["The sun vanished behind the clouds.","I vanish my teeth every night.","The vanish was blue."],scene:["🎩","🐇","✨"],meanPic:["💨","🦘","🎈"],usePic:["cloud","🪥","🔵"]}},Uw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>',xg={id:"wordcase",icon:Uw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=wg[n]||wg.narrow,p=T(i+o*97);return{target:n,...d,mean:p.shuffle(d.mean.map((c,h)=>({text:c,ok:h===0,i:h,pic:d.meanPic[h]}))),use:p.shuffle(d.use.map((c,h)=>({text:c,ok:h===0,i:h,pic:d.usePic[h]}))),step:0,filed:null,filedPic:null}},say:e=>e.step===0?r`New file: “${e.target}”. Read the sentence and use the clues. What does “${e.target}” mean?`:r`“${e.target}” means ${e.filed}. Which sentence uses it correctly?`,model:e=>e.step===0?r`The clue is “${e.clue}”. So “${e.target}” means ${e.mean.find(t=>t.ok).text}.`:r`This one makes sense: “${e.use.find(t=>t.ok).text}”`,cue:e=>e.step===0?`[data-act="mean"][data-arg="${e.mean.find(t=>t.ok).i}"]`:`[data-act="use"][data-arg="${e.use.find(t=>t.ok).i}"]`,view(e,t){let o=e.text.split(new RegExp(`(${e.target}\\w*)`,"i")).map((i,s)=>s%2?l`<mark class="case-word">${i}</mark>`:i);return l`<div class="wordcase step-${e.step}">
      <div class="file-card">
        <span class="lab-chip">${r`File: ${e.target}`}</span>
        <div class="file-scene" aria-hidden="true">${b(e.scene.map(i=>N(i,"lg")).join(""))}</div>
        <p class="file-text">${o}</p>
        <div class="file-slot ${e.filed?"full":""}" data-drop="meaning">
          <b>${r`Meaning:`}</b> ${e.filed?b(N(e.filedPic,"sm")):""}${e.filed||l`<i>${r`drop the meaning here`}</i>`}
        </div>
        ${e.step>=1&&e.filed?l`<p class="file-clue">${r`Clue: “${e.clue}”`}</p>`:""}
      </div>
      ${e.step===0?l`<div class="file-options" role="group" aria-label="${r`Meanings`}">
            ${e.mean.map(i=>l`<button
                  class="file-opt ${t.wrongId==="m"+i.i?"nope":""}"
                  data-act="mean"
                  data-arg="${i.i}"
                  data-drag="m${i.i}"
                >
                  ${b(N(i.pic))}<span>${i.text}</span>
                </button>`)}
          </div>`:l`<div class="file-options use" role="group" aria-label="${r`Sentences`}">
            <b>${r`Which sentence uses “${e.target}” correctly?`}</b>
            ${e.use.map(i=>l`<button
                  class="file-opt ${t.wrongId==="u"+i.i?"nope":""} ${t.done&&i.ok?"chosen":""}"
                  data-act="use"
                  data-arg="${i.i}"
                  ${t.done?"disabled":""}
                >
                  ${b(N(i.pic))}<span>${i.text}</span>
                </button>`)}
          </div>`}
      ${t.done?l`<p class="file-stamp" aria-hidden="true">${r`SOLVED`}</p>`:""}
    </div>`},act:{mean(e,t,a){if(e.step!==0)return;let o=e.mean.find(i=>i.i===+a);return o.ok?(e.filed=o.text,e.filedPic=o.pic,e.step=1,t.sayNow=r`Filed: ${e.target} means ${o.text}.`,"step"):(t.wrongId="m"+o.i,t.wrongSay=r`Check the clue: “${e.clue}”. Does “${o.text}” fit?`,"wrong")},use(e,t,a){if(e.step!==1||t.done)return;let o=e.use.find(i=>i.i===+a);return o.ok?"right":(t.wrongId="u"+o.i,t.wrongSay=r`Swap in “${e.filed}”: does the sentence still make sense?`,"wrong")}},drop(e,t,a,o){if(o==="meaning"&&a[0]==="m")return this.act.mean(e,t,a.slice(1))},praise:e=>r`Case solved: you worked out “${e.target}” and used it.`};var kg={un:e=>r`not ${e}`,re:e=>r`${e} again`,pre:e=>r`${e} before`,mis:e=>r`${e} wrongly`,dis:e=>r`not ${e}`},$g={ful:e=>r`full of ${e}`,less:e=>r`without ${e}`,ness:e=>r`being ${e}`,er:e=>r`someone who ${e}s`},yg=["happy","kind","hope","care","help","fill","heat","spell","agree","play","read","fear"],cd={unhappy:["un","happy","","not happy"],hopeless:["","hope","less","without hope"],careful:["","care","ful","full of care"],refill:["re","fill","","fill again"],preheat:["pre","heat","","heat before"],misspell:["mis","spell","","spell wrongly"],disagree:["dis","agree","","not agree"],kindness:["","kind","ness","being kind"],unhelpful:["un","help","ful","not full of help (not helpful)"],fearless:["","fear","less","without fear"],reread:["re","read","","read again"],player:["","play","er","someone who plays"]},_w=new Set([...Object.keys(cd),"happiness","hopeful","careless","helpful","helpless","helper","replay","unkind","fearful","reader","misread","unfill","playful","kindness","reheat","heater","unhappiness","unkindness","carefulness","replayer"]),pd={p:{un:"🚫",re:"🔁",pre:"⏪",mis:"❌",dis:"⛔"},s:{ful:"🍯",less:"🫙",ness:"🧍",er:"🧑"},r:{happy:"😊",kind:"💝",hope:"🌈",care:"🤲",help:"🛟",fill:"🫗",heat:"🔥",spell:"🔤",agree:"👍",play:"🎲",read:"book",fear:"😨"}},Kw=(e,t,a)=>{let o=t;return a&&t==="happy"&&(o="happi"),e+o+a};function Xw(e,t,a){let o=t==="happy"&&!a?"happy":t;return a&&(o=$g[a](t==="happy"?"happy":t)),e&&(o=kg[e](a?`(${o})`:o)),o}var Jw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>',vg={id:"wordlab",icon:Jw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let[d,p,c,h]=cd[n]||cd.unhappy,g=T(i+o*101),f=g.shuffle(Object.keys(kg).filter(v=>v!==d)).slice(0,2),u=g.shuffle(Object.keys($g).filter(v=>v!==c)).slice(0,2),m=g.shuffle(yg.filter(v=>v!==p)).slice(0,2),w=[...g.shuffle([...d?[d]:[],...f]).map(v=>({k:"p",v})),...g.shuffle([p,...m]).map(v=>({k:"r",v})),...g.shuffle([...c?[c]:[],...u]).map(v=>({k:"s",v}))];return{target:n,want:{p:d,r:p,s:c},ask:h,tiles:w,slot:{p:"",r:"",s:""},out:null}},say:e=>e.out?r("Not the order yet. Change a part and run the machine again."):r`Order: a word that means “${e.ask}”. Build it, then run the machine.`,model(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?r`Use “${t==="p"?e.want.p+"-":t==="s"?"-"+e.want.s:e.want.r}”.`:r`Take the ${t==="p"?"prefix":"suffix"} out: this word does not need one.`:r("All parts are right. Run the machine.")},cue(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`[data-act="slot"][data-arg="${t}:${e.want[t]}"]`:`[data-act="unslot"][data-arg="${t}"]`:'[data-act="run"]'},view(e,t){let a=(o,i)=>e.slot[o]?l`<button
            class="lab-slot full k-${o}"
            data-act="unslot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="${r`${i}: ${e.slot[o]}, tap to take it out`}"
          >
            ${b(N(pd[o][e.slot[o]],"sm"))}${o==="p"?e.slot[o]+"-":o==="s"?"-"+e.slot[o]:e.slot[o]}
          </button>`:l`<span class="lab-slot k-${o}" data-drop="slot-${o}" aria-label="${r`Empty ${i} slot`}"
            >${i}</span
          >`;return l`<div class="wordlab">
      <div class="lab-brief">
        <span class="lab-chip">${r`Order`}</span>${r`${b(N(pd.r[e.want.r]))} A word meaning`}
        <b>“${e.ask}”</b>
      </div>
      <div class="lab-machine">
        <div class="lab-slots">
          ${a("p","prefix")}<span class="plus">+</span>${a("r","root")}<span class="plus">+</span>${a("s","suffix")}
        </div>
        <button
          class="lab-btn run ${t.wrongId==="run"?"nope":""}"
          data-act="run"
          ${t.done?"disabled":""}
        >
          ${r`Run machine`}
        </button>
        <div class="lab-out ${e.out?e.out.ok?"ok":"bad":""}" role="status">
          ${e.out?l`<b>${e.out.word}</b><span>${e.out.real?`= ${e.out.mean}`:r("not a real word")}</span>`:l`<span>${r`Output appears here`}</span>`}
        </div>
      </div>
      <div class="lab-tiles" role="group" aria-label="${r`Word parts`}">
        ${e.tiles.filter(o=>e.slot[o.k]!==o.v).map(o=>l`<button
                class="lab-tile k-${o.k}"
                data-act="slot"
                data-arg="${o.k}:${o.v}"
                data-drag="${o.k}:${o.v}"
                aria-label="${o.k==="p"?"prefix":o.k==="s"?"suffix":"root word"} ${o.v}"
              >
                ${b(N(pd[o.k][o.v],"sm"))}<span
                  >${o.k==="p"?o.v+"-":o.k==="s"?"-"+o.v:o.v}</span
                >
              </button>`)}
      </div>
    </div>`},act:{slot(e,t,a){if(t.done)return;let[o,i]=a.split(":");return e.slot[o]=i,e.out=null,"step"},unslot(e,t,a){if(!t.done)return e.slot[a]="",e.out=null,"step"},run(e,t){if(t.done)return;let{p:a,r:o,s:i}=e.slot;if(!o)return t.wrongId="run",t.wrongSay=r("The machine needs a root word in the middle."),"wrong";let s=Kw(a,o,i),n=a===e.want.p&&o===e.want.r&&i===e.want.s;return e.out={word:s,real:_w.has(s)||yg.includes(s),mean:Xw(a,o,i),ok:n},n?(t.sayNow=`${s}: ${e.ask}.`,"right"):(t.wrongId="run",t.wrongSay=e.out.real?r`“${s}” means ${e.out.mean}. The order is “${e.ask}”.`:r`“${s}” is not a real word. The order is “${e.ask}”.`,"wrong")}},drop(e,t,a,o){if(!o.startsWith("slot-")||!a.includes(":"))return;let[i]=a.split(":");return o!=="slot-"+i&&(t.sayNow=i==="p"?r("A prefix goes at the start."):i==="s"?r("A suffix goes at the end."):r("The root goes in the middle.")),this.act.slot(e,t,a)},praise:e=>r`Order complete: “${e.target}”. You built it from its parts.`};var Fs="#2e3a3f",Aa={cold:{mood:"sad",pic:"🥶",help:"blanket",hint:"is cold",says:["I am cold.","Brrr! I forgot my coat and I am freezing.","My fingers feel like ice cubes and I cannot stop shivering."],thanks:"Warm and cosy now. Thank you!"},icecream:{mood:"sad",pic:"🍦",help:"ice-cream",hint:"dropped their ice cream",says:["My ice cream fell down.","Oh no, I dropped my ice cream on the floor!","My cone is on the ground, and I only had one lick."],thanks:"A new ice cream! Thank you!"},thirsty:{mood:"sad",pic:"🥵",help:"water",hint:"is thirsty",says:["I am thirsty.","I ran all the way here. My mouth is so dry!","After that race, my throat feels like sand."],thanks:"Ahh, cool water. Thank you!"},hurt:{mood:"sad",pic:"🤕",help:"plaster",hint:"hurt their knee",says:["I hurt my knee.","I fell over, and my knee is bleeding a little.","I tripped on the step. Look at my knee."],thanks:"A plaster. That feels better. Thank you!"},crying:{mood:"sad",pic:"😢",help:"tissue",hint:"is crying",says:["I am crying.","I feel sad, and my nose is runny.","My eyes are all wet, and I keep sniffing."],thanks:"Thank you for noticing."},rain:{mood:"sad",pic:"🌧️",help:"umbrella",hint:"is getting wet in the rain",says:["It is raining on me.","It started to rain, and I am getting wet!","Drip, drip. It is pouring, and I still have to walk home."],thanks:"Now I stay dry. Thank you!"},hungry:{mood:"sad",pic:"🍽️",help:"sandwich",hint:"is hungry",says:["I am hungry.","I missed lunch, and my tummy is rumbling.","I have not eaten since breakfast. Grrrumble!"],thanks:"Yum, a sandwich. Thank you!"},lonely:{mood:"sad",pic:"🧍",help:"ball",hint:"has nobody to play with",says:["Nobody plays with me.","Everyone is busy, and I have nobody to play with.","I stood by the wall the whole break."],thanks:"Yes! Let us play ball together."},birthday:{mood:"surprised",pic:"🎉",help:"cake",hint:"has a birthday",says:["It is my birthday!","Guess what? I am seven today!","Today I am one year older than yesterday."],thanks:"A birthday cake! Thank you!"},thunder:{mood:"scared",pic:"⛈️",help:"teddy-bear",hint:"is scared of the thunder",says:["The thunder is scary.","BOOM! The thunder is so loud. I am scared.","Every time the sky rumbles, I want to hide."],thanks:"A teddy to hold. I feel braver. Thank you!"}};y(Aa,"*");var oa={blanket:{pic:"blanket",name:"blanket"},"ice-cream":{pic:"ice-cream",name:"ice cream"},water:{pic:"water",name:"glass of water"},plaster:{pic:"🩹",name:"plaster"},tissue:{pic:"tissue",name:"tissue"},umbrella:{pic:"umbrella",name:"umbrella"},sandwich:{pic:"sandwich",name:"sandwich"},ball:{pic:"ball",name:"ball"},cake:{pic:"cake",name:"cake"},"teddy-bear":{pic:"teddy-bear",name:"teddy"}};y(oa,"*");var Si=e=>I.find(t=>t.id===e),e0=(e,t)=>q(Si(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),t0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 30H44V44Q44 54 34 54H24Q14 54 14 44Z" fill="#fff" stroke="${Fs}" stroke-width="3"/><path d="M44 34Q54 34 54 40Q54 46 44 46" fill="none" stroke="${Fs}" stroke-width="3"/><path d="M29 26C29 20 22 18 22 13C22 10 25 8 29 12C33 8 36 10 36 13C36 18 29 20 29 26Z" fill="#e2675b" stroke="${Fs}" stroke-width="2"/><path d="M10 56H48" stroke="${Fs}" stroke-width="3" stroke-linecap="round"/></svg>`,Tg={id:"kindcafe",icon:t0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*59),p=R(t.child),c=t.child.calm?1:p===2?3:2,h=[Aa[n]?n:"cold",...d.shuffle(Object.keys(Aa).filter(m=>m!==n&&!s.bag.includes(m)))].slice(0,c);for(;h.length<c;)h.push(d.pick(Object.keys(Aa).filter(m=>!h.includes(m))));let g=d.shuffle(I.map(m=>m.id)).slice(0,c),f=h.map(m=>Aa[m].help),u=d.shuffle(Object.keys(oa).filter(m=>!f.includes(m))).slice(0,t.child.calm?1:2);return{target:n,step:p,guests:h.map((m,w)=>({need:m,kid:g[w],helped:!1})),counter:d.shuffle([...f,...u]),held:null}},say(e){return e.held?r`Who needs the ${oa[e.held].name}?`:e.guests.some(t=>t.helped)?r("Who else needs help? Give them something that helps."):r("Friends are at the café. What does each friend need? Give it to them.")},model(e){let t=e.guests.find(o=>!o.helped);if(!t)return r("Everyone has what they need.");let a=Aa[t.need];return r`${Si(t.kid).name} ${a.hint}. Give ${Si(t.kid).name} the ${oa[a.help].name}.`},cue(e){let t=e.guests.findIndex(o=>!o.helped);if(t<0)return"";let a=Aa[e.guests[t].need].help;return e.held===a?`[data-act="give"][data-arg="${t}"]`:`[data-act="pick"][data-arg="${a}"]`},view(e,t){return l`<div class="cafe">
      <p class="cafe-sign" aria-hidden="true">${r`☕ Kindness Café`}</p>
      <div class="cafe-guests">
        ${e.guests.map((a,o)=>{let i=Aa[a.need],s=Si(a.kid),n=a.helped?i.thanks:i.says[e.step]||i.says[0];return l`<button
            class="cafe-guest ${a.helped?"helped":""} ${t.wrongId===o?"nope":""} ${e.held&&!a.helped?"ready":""}"
            data-act="give"
            data-arg="${o}"
            data-drop="g${o}"
            aria-label="${r`${s.name} says: ${n}${a.helped?"":e.held?r` Give the ${oa[e.held].name}.`:""}`}"
          >
            <span class="cafe-bubble">${b(N(a.helped?"😊":i.pic,"sm"))}<span>${n}</span></span>
            <span class="cafe-face" aria-hidden="true">${b(e0(a.kid,a.helped?"happy":i.mood))}</span>
            <b class="cafe-name">${s.name}</b>
            <span class="cafe-table" aria-hidden="true"
              >${a.helped?b(N(oa[i.help].pic,"cafe-gift")):""}</span
            >
          </button>`})}
      </div>
      <div class="cafe-counter" role="group" aria-label="${r`The café counter`}">
        ${e.counter.map(a=>l`<button
              class="cafe-item ${e.held===a?"held":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-pressed="${e.held===a?"true":"false"}"
              aria-label="${oa[a].name}"
            >
              ${b(N(oa[a].pic,"lg"))}<span>${oa[a].name}</span>
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(!oa[a]||!e.counter.includes(a)))return e.held=e.held===a?null:a,"say"},give(e,t,a){let o=e.guests[+a];if(!o||o.helped)return;if(!e.held)return t.sayNow=r("First pick something from the counter."),"step";let i=Aa[o.need],s=Si(o.kid).name;return e.held!==i.help?(t.wrongId=+a,t.wrongSay=r`${s} ${i.hint}. A ${oa[e.held].name} does not help with that.`,e.held=null,"wrong"):(o.helped=!0,e.counter=e.counter.filter(n=>n!==e.held),e.held=null,t.sayNow=`${s}: “${i.thanks}”`,e.guests.every(n=>n.helped)?"right":"step")}},drop(e,t,a,o){if(!(!/^g\d$/.test(o)||!e.counter.includes(a)))return e.held=a,this.act.give(e,t,o.slice(1))},praise:()=>r("Everyone at the café feels better. You noticed what each friend needed.")};var et="#2e3a3f",ra={apple:{pic:"apple",one:"apple",many:"apples"},banana:{pic:"banana",one:"banana",many:"bananas"},pizza:{pic:"🍕",one:"pizza",many:"pizzas"},cookie:{pic:"cookie",one:"cookie",many:"cookies"},egg:{pic:"egg",one:"egg",many:"eggs"},toast:{pic:"toast",one:"toast",many:"toasts"},carrot:{pic:"carrot",one:"carrot",many:"carrots"},juice:{pic:"juice",one:"juice",many:"juices"},strawberry:{pic:"strawberry",one:"strawberry",many:"strawberries"},cheese:{pic:"cheese",one:"cheese",many:"cheeses"}};y(ra,["one","many"]);var a0={apple:e=>E(e,"{n} apple","{n} apples"),banana:e=>E(e,"{n} banana","{n} bananas"),pizza:e=>E(e,"{n} pizza","{n} pizzas"),egg:e=>E(e,"{n} egg","{n} eggs"),toast:e=>E(e,"{n} toast","{n} toasts"),carrot:e=>E(e,"{n} carrot","{n} carrots"),juice:e=>E(e,"{n} juice","{n} juices"),cheese:e=>E(e,"{n} cheese","{n} cheeses"),cookie:e=>E(e,"{n} cookie","{n} cookies"),strawberry:e=>E(e,"{n} strawberry","{n} strawberries")},fd={want:{text:"I want",pic:"🙋"},and:{text:"and",pic:"➕"}};y(fd,"*");var Mi=()=>" "+r("and")+" ",Ds=e=>I.find(t=>t.id===e),o0=(e,t)=>q(Ds(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),To=e=>{var t,a;return((t=fd[e])==null?void 0:t.text)||(/^\d$/.test(e)?e:((a=ra[e])==null?void 0:a.one)||e)},Sg=(e,t)=>{var a,o;return/^\d$/.test(e)?gr(+e,t):N(((a=fd[e])==null?void 0:a.pic)||((o=ra[e])==null?void 0:o.pic),t)},r0=e=>{let t=[];for(let a=0;a<e.length;a++){let o=e[a],i=ra[e[a+1]];/^\d$/.test(o)&&i?t.push($r({food:e[++a],n:+o})):o==="want"&&i?t.push(r`I want ${ra[e[++a]].one}`):o==="and"&&i?t.push(r`and ${ra[e[++a]].one}`):t.push(To(o))}return t.join(" ")},$r=({food:e,n:t})=>a0[e](t);function hd(e){if(e[0]!=="want")return null;let t=[],a=null;for(let o of e.slice(1))/^\d$/.test(o)?a=+o:ra[o]&&(t.push({food:o,n:a||1}),a=null);return t}var Mg=(e,t)=>["want",...e.flatMap((a,o)=>[...o?["and"]:[],...t?[String(a.n)]:[],a.food])],gd=(e,t)=>e.length===t.length&&e.every(a=>t.some(o=>o.food===a.food&&o.n===a.n)),i0=`<svg viewBox="0 0 120 130" aria-hidden="true" class="chef-robot"><rect x="57" y="2" width="6" height="14" fill="${et}"/><circle cx="60" cy="4" r="5" fill="#e2675b" stroke="${et}" stroke-width="2"/><rect x="24" y="16" width="72" height="50" rx="14" fill="#cfe3ef" stroke="${et}" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#fff" stroke="${et}" stroke-width="2.5"/><circle cx="74" cy="40" r="8" fill="#fff" stroke="${et}" stroke-width="2.5"/><circle cx="46" cy="41" r="3.5" fill="${et}"/><circle cx="74" cy="41" r="3.5" fill="${et}"/><rect x="46" y="54" width="28" height="5" rx="2.5" fill="${et}"/><path d="M30 18Q34 0 60 4Q86 0 90 18Z" fill="#fff" stroke="${et}" stroke-width="3"/><rect x="30" y="68" width="60" height="56" rx="10" fill="#9cc3dc" stroke="${et}" stroke-width="3"/><circle cx="60" cy="92" r="9" fill="#ffd76a" stroke="${et}" stroke-width="2.5"/></svg>`,s0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q18 8 32 10Q46 8 48 22Z" fill="#fff" stroke="${et}" stroke-width="3"/><rect x="16" y="22" width="32" height="24" rx="8" fill="#cfe3ef" stroke="${et}" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="${et}"/><circle cx="38" cy="33" r="3.5" fill="${et}"/><rect x="26" y="39" width="12" height="3" rx="1.5" fill="${et}"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#ffd76a" stroke="${et}" stroke-width="2.5"/></svg>`,zg={id:"robochef",icon:s0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*61),p=R(t.child),c=ra[n]?n:"apple",h=[c,...d.shuffle(Object.keys(ra).filter(m=>m!==c))],g=p===2&&!t.child.calm?2:1,f=h.slice(0,g).map(m=>({food:m,n:p?1+d.int(3):1})),u=d.shuffle(h.slice(0,g+(t.child.calm?1:2)));return{target:n,step:p,guest:d.pick(I.map(m=>m.id)),order:f,cards:["want",...p?["1","2","3"]:[],...g>1?["and"]:[],...u],msg:[],made:null,served:!1}},say(e){return e.msg.length?r`Your message: “${r0(e.msg)}”. Press Talk when it says the order.`:r`${Ds(e.guest).name} is hungry. Look at the order. Tell Robo-Chef: make the message, then press Talk.`},model(e){if(gd(hd(e.msg)||[],e.order))return r("The message says the order. Press Talk.");let t=Mg(e.order,e.step),a=e.msg.findIndex((o,i)=>o!==t[i]);return a>=0?r`Take out “${To(e.msg[a])}”. Tap it in the message.`:e.msg.length<t.length?r`Add “${To(t[e.msg.length])}”.`:r("The message says the order. Press Talk.")},cue(e){if(e.served)return"";if(gd(hd(e.msg)||[],e.order))return'[data-act="talk"]';let t=Mg(e.order,e.step),a=e.msg.findIndex((o,i)=>o!==t[i]);return a>=0?`[data-act="unsay"][data-arg="${a}"]`:e.msg.length<t.length?`[data-act="card"][data-arg="${t[e.msg.length]}"]`:'[data-act="talk"]'},view(e,t){var o;let a=Ds(e.guest);return l`<div class="chef">
      <div class="chef-counter">
        <div
          class="chef-guest ${e.served?"served":""}"
          role="img"
          aria-label="${r`${a.name}’s order: ${e.order.map($r).join(Mi())}`}"
        >
          <span class="chef-face" aria-hidden="true"
            >${b(o0(e.guest,e.served?"happy":t.wrongId==="talk"?"surprised":"happy"))}</span
          >
          <span class="chef-order" aria-hidden="true">
            ${e.order.map(i=>l`<span class="chef-want"
                  >${Array.from({length:i.n},()=>b(N(ra[i.food].pic,"sm")))}</span
                >`)}
            ${e.served?l`<span class="chef-tick">✓</span>`:""}
          </span>
          <b>${a.name}</b>
        </div>
        <div
          class="chef-plate ${e.served?"served":""} ${(e.made||[]).reduce((i,s)=>i+s.n,0)<=2?"few":""}"
          role="img"
          aria-label="${e.made?r("Robo-Chef made ")+(e.made.length?e.made.map($r).join(Mi()):r("nothing")):r("An empty plate")}"
        >
          ${(o=e.made)==null?void 0:o.map(i=>Array.from({length:i.n},()=>b(N(ra[i.food].pic))))}
        </div>
        <button
          class="chef-talk ${t.wrongId==="talk"?"nope":""}"
          data-act="talk"
          data-drop="robot"
          aria-label="${r`Robo-Chef. Talk: say the message`}"
          ${e.served?"disabled":""}
        >
          ${b(i0)}<span class="chef-talk-btn">${r`🔊 Talk`}</span>
        </button>
      </div>
      <div class="chef-msg" data-drop="msg" aria-label="${r`The message`}">
        ${e.msg.length?e.msg.map((i,s)=>l`<button
                  class="chef-card in"
                  data-act="unsay"
                  data-arg="${s}"
                  aria-label="${r`${To(i)}: tap to take it out`}"
                >
                  ${b(Sg(i,"sm"))}<span>${To(i)}</span>
                </button>`):l`<i class="chef-empty">${r`Message: put word cards here`}</i>`}
      </div>
      <div class="chef-cards" role="group" aria-label="${r`Word cards`}">
        ${e.cards.map(i=>l`<button
              class="chef-card ${/^\d$/.test(i)?"num":""}"
              data-act="card"
              data-arg="${i}"
              data-drag="${i}"
              aria-label="${To(i)}"
              ${e.served||e.msg.length>=8?"disabled":""}
            >
              ${b(Sg(i,"sm"))}<span>${To(i)}</span>
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(!(e.served||!e.cards.includes(a)||e.msg.length>=8))return e.msg.push(a),e.made=null,"say"},unsay(e,t,a){if(!e.served)return e.msg.splice(+a,1),e.made=null,"say"},talk(e,t){if(e.served)return;let a=hd(e.msg),o=Ds(e.guest).name;return a?(e.made=a,gd(a,e.order)?(e.served=!0,t.sayNow=r`Robo-Chef made ${e.order.map($r).join(Mi())}. ${o} says: “Thank you!”`,"right"):(t.wrongId="talk",t.wrongSay=a.length?r`Robo-Chef made ${a.map($r).join(Mi())}. ${o} says: “I wanted ${e.order.map($r).join(Mi())}.”`:r("Beep? Want what? Add a food card."),"wrong")):(e.made=null,t.wrongId="talk",t.wrongSay=e.msg.length?r("Beep? Robo-Chef waits for “I want” at the start."):r("Beep? The message is empty. Add word cards."),"wrong")}},drop(e,t,a,o){if(o==="msg"||o==="robot")return this.act.card(e,t,a)},linger:()=>900,praise:()=>r("Robo-Chef did what your message said. Clear message, happy friend!")};var st="#2e3a3f",Le={face:{place:"face",name:"hot face",pic:"🥵",calm:"😌",tool:"water",toolName:"cool water"},fists:{place:"hands",name:"tight fists",pic:"✊",calm:"🖐️",tool:"stretch",toolName:"stretch fingers"},heart:{place:"chest",name:"fast heartbeat",pic:"💓",calm:"💙",tool:"breathe",toolName:"slow breaths"},tummy:{place:"tummy",name:"butterflies in the tummy",pic:"🦋",calm:"🌸",tool:"hug",toolName:"hug a teddy"},legs:{place:"legs",name:"wobbly legs",pic:"〰️",calm:"🦶",tool:"sit",toolName:"sit down"}};y(Le,"*");var Ys={water:"💧",stretch:"🖐️",breathe:"🌬️",hug:"teddy-bear",sit:"chair"},vr={face:{name:"face",x:50,y:18},chest:{name:"chest",x:50,y:41},tummy:{name:"tummy",x:50,y:57},hands:{name:"hands",x:15,y:60},legs:{name:"legs",x:50,y:84}};y(vr,"*");var Tr={race:{pic:"🏃",tell:["Sam lost the race. Sam feels angry.","Sam lost the race and feels angry. Where does Sam feel it?","Sam lost the race by one step. What is Sam’s body telling Sam?"],clues:["fists","face","heart","legs"]},alarm:{pic:"🚨",tell:["The fire alarm is loud. Sam feels scared.","The fire alarm rings very loudly. Sam feels scared. Where does Sam feel it?","The fire alarm starts ringing in the middle of a lesson. What is Sam’s body telling Sam?"],clues:["heart","legs","tummy","face"]},test:{pic:"📝",tell:["There is a test today. Sam feels worried.","There is a spelling test today. Sam feels worried. Where does Sam feel it?","The teacher hands out the spelling test. What is Sam’s body telling Sam?"],clues:["tummy","heart","legs","fists"]},line:{pic:"🧍",tell:["Someone pushed in the line. Sam feels cross.","Someone pushed in front of Sam in the line. Sam feels cross. Where does Sam feel it?","Someone pushed in front of Sam in the lunch line. What is Sam’s body telling Sam?"],clues:["face","fists","heart","tummy"]},party:{pic:"🎉",tell:["The party is very noisy. Sam feels too much.","The party is noisy and crowded. Sam feels it is all too much. Where does Sam feel it?","Everyone at the party is shouting and the music is loud. What is Sam’s body telling Sam?"],clues:["heart","tummy","face","legs"]}};y(Tr,"*");function n0(e,t){let a=e>0?["#9fd3e8","#f6c08f","#f49a6e","#ec7756","#e2553f"][Math.min(4,e)]:"#9fd3e8",o=e>1?"M86 74Q100 66 114 74":e>0?"M88 72H112":"M86 68Q100 80 114 68";return`<svg viewBox="0 0 200 300" aria-hidden="true" class="bc-svg${t?" calm":""}"><path d="M8 296H192" stroke="${st}" stroke-width="3" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${st}" stroke-width="16" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${a}" stroke-width="10" stroke-linecap="round"/><path d="M70 290H92M108 290H130" stroke="${st}" stroke-width="9" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${st}" stroke-width="16" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${a}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="180" r="11" fill="${a}" stroke="${st}" stroke-width="3"/><circle cx="166" cy="180" r="11" fill="${a}" stroke="${st}" stroke-width="3"/><rect x="62" y="94" width="76" height="110" rx="30" fill="${a}" stroke="${st}" stroke-width="3"/><rect x="92" y="84" width="16" height="14" fill="${a}" stroke="${st}" stroke-width="3"/><circle cx="100" cy="54" r="36" fill="${a}" stroke="${st}" stroke-width="3"/><path d="M66 44Q70 14 100 16Q130 14 134 44Q118 30 100 32Q82 30 66 44Z" fill="#5a3b28" stroke="${st}" stroke-width="2"/><circle cx="87" cy="54" r="4.5" fill="${st}"/><circle cx="113" cy="54" r="4.5" fill="${st}"/><path d="${o}" fill="none" stroke="${st}" stroke-width="3" stroke-linecap="round"/></svg>`}var l0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="32" cy="14" r="9" fill="#f49a6e" stroke="${st}" stroke-width="3"/><rect x="21" y="25" width="22" height="22" rx="8" fill="#9fd3e8" stroke="${st}" stroke-width="3"/><path d="M27 47L26 60M37 47L38 60" stroke="${st}" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 33 28 32 28 30C28 28 30 27 32 29C34 27 36 28 36 30C36 32 32 33 32 36Z" fill="#e2675b"/></svg>`,Lg={id:"bodyclues",icon:l0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*71),p=R(t.child),c=Tr[n]?n:"race",h=Tr[c].clues.slice(0,t.child.calm?2:2+p),g=d.pick(Object.keys(Ys).filter(f=>!h.some(u=>Le[u].tool===f)));return{target:n,step:p,ev:c,clues:h,tray:d.shuffle([...h]),placed:[],calmed:[],tools:d.shuffle([...h.map(f=>Le[f].tool),g]),held:null}},say(e){let t=Tr[e.ev].tell[e.step]||Tr[e.ev].tell[0];return e.placed.length<e.clues.length?e.held?r`Where does Sam feel the ${Le[e.held].name}?`:r`${t} Put each body clue where Sam feels it.`:e.held?r`Which clue does ${ud(e.held)} help?`:r("Now help Sam cool down. Give each clue something that calms it.")},model(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return r`The ${Le[t].name} goes on the ${vr[Le[t].place].name}.`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?r`${Vs(Le[a].toolName)} helps the ${Le[a].name}.`:r("Sam feels calm.")},cue(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return e.held===t?`[data-act="place"][data-arg="${Le[t].place}"]`:`[data-act="clue"][data-arg="${t}"]`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?e.held===Le[a].tool?`[data-act="place"][data-arg="${Le[a].place}"]`:`[data-act="tool"][data-arg="${Le[a].tool}"]`:""},view(e,t){let a=Tr[e.ev],o=e.placed.length-e.calmed.length,i=e.placed.length<e.clues.length,s=n=>e.clues.find(d=>Le[d].place===n&&e.placed.includes(d));return l`<div class="bc">
      <p class="bc-story">${b(N(a.pic,"sm"))}<span>${a.tell[e.step]||a.tell[0]}</span></p>
      <div class="bc-main">
        <div class="bc-body ${e.calmed.length===e.clues.length?"all-calm":""}">
          ${b(n0(o,e.calmed.length===e.clues.length))}
          ${Object.entries(vr).map(([n,d])=>{let p=s(n),c=p&&e.calmed.includes(p);return l`<button
              class="bc-place ${p?"has":""} ${c?"cool":""} ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
              style="left:${d.x}%;top:${d.y}%"
              data-act="place"
              data-arg="${n}"
              data-drop="p-${n}"
              aria-label="${r`Sam’s ${M(d.name)}${p?": "+Le[p].name+(c?r(", calm now"):""):""}`}"
            >
              ${p?b(N(c?Le[p].calm:Le[p].pic,"sm")):l`<span>${M(d.name)}</span>`}
            </button>`})}
        </div>
        <div class="bc-tray" role="group" aria-label="${i?r("Body clues"):r("Calming ideas")}">
          ${i?e.tray.map(n=>l`<button
                    ${fe(e.placed.includes(n),"card")}
                    class="bc-chip ${e.held===n?"held":""}"
                    data-act="clue"
                    data-arg="${n}"
                    data-drag="${n}"
                    aria-pressed="${e.held===n?"true":"false"}"
                  >
                    ${b(N(Le[n].pic))}<span>${Le[n].name}</span> ${Te(e.placed.includes(n))}
                  </button>`):e.tools.map(n=>l`<button
                    class="bc-chip tool ${e.held===n?"held":""}"
                    data-act="tool"
                    data-arg="${n}"
                    data-drag="${n}"
                    aria-pressed="${e.held===n?"true":"false"}"
                  >
                    ${b(N(Ys[n]))}<span>${ud(n)}</span>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{clue(e,t,a){if(!(!e.clues.includes(a)||e.placed.includes(a)))return e.held=e.held===a?null:a,"say"},tool(e,t,a){if(!(e.placed.length<e.clues.length||!Ys[a]))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(!e.held)return t.sayNow=e.placed.length<e.clues.length?r("First pick a body clue."):r("First pick a calming idea."),"step";if(Le[e.held]){let i=Le[e.held];return i.place!==a?(t.wrongId=a,t.wrongSay=r`The ${i.name} is not on the ${M(vr[a].name)}. Where would Sam feel it?`,e.held=null,"wrong"):(e.placed.push(e.held),t.sayNow=r`${Vs(i.name)}: on the ${M(vr[a].name)}.`,e.held=null,"step")}let o=e.clues.find(i=>Le[i].place===a&&e.placed.includes(i)&&!e.calmed.includes(i));return!o||Le[o].tool!==e.held?(t.wrongId=a,t.wrongSay=o?r`${Vs(ud(e.held))} is for another clue. What helps the ${Le[o].name}?`:r`There is no clue on the ${vr[a].name} to calm.`,e.held=null,"wrong"):(e.calmed.push(o),e.held=null,t.sayNow=r`${Vs(Le[o].toolName)}. The ${Le[o].name} calms down.`,e.calmed.length===e.clues.length?"right":"step")}},drop(e,t,a,o){if(o.startsWith("p-")){if(Le[a]&&e.placed.length<e.clues.length&&!e.placed.includes(a))e.held=a;else if(Ys[a]&&e.placed.length===e.clues.length)e.held=a;else return;return this.act.place(e,t,o.slice(2))}},praise:()=>r("Sam’s body feels calm again. You found the clues and helped them cool down.")};function ud(e){var t;return((t=Object.values(Le).find(a=>a.tool===e))==null?void 0:t.toolName)||e}function Vs(e){return e[0].toUpperCase()+e.slice(1)}var Za="#2e3a3f",jg=[["strawberry","strawberry","strawberries"],["cookie","cookie","cookies"],["🍇","grape","grapes"],["apple","apple","apples"],["🧁","cupcake","cupcakes"],["banana","banana","bananas"]];y(jg,["#1","#2"]);var Ag=[["muffin","muffin","muffins"],["cookie","cookie","cookies"],["sandwich","sandwich","sandwiches"],["apple","apple","apples"],["banana","banana","bananas"]];y(Ag,["#1","#2"]);var Ig={picnic:{from:"basket",From:"Basket",in:"in the basket",spare:"the birds",Spare:"Birds",spareTile:"🐦",put:"Give them to the birds."},cafe:{from:"tray",From:"Tray",in:"on the tray",spare:"the save-for-later box",Spare:"For later",spareTile:"lunchbox",put:"Put them in the save-for-later box."}};y(Ig,"*");var tt=e=>Ig[e.place||"picnic"],Ia=e=>I.find(t=>t.id===e),d0=(e,t,a)=>a?Qa(Ia(e),"8-12","kid-head-pic",t):q(Ia(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Ga=e=>e.reduce((t,a)=>t+a,0),p0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="44" rx="28" ry="12" fill="#e2675b" stroke="${Za}" stroke-width="3"/><ellipse cx="18" cy="42" rx="9" ry="4" fill="#fff" stroke="${Za}" stroke-width="2"/><ellipse cx="46" cy="42" rx="9" ry="4" fill="#fff" stroke="${Za}" stroke-width="2"/><circle cx="16" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="21" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="43" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="48" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><path d="M26 10H38L36 24H28Z" fill="#ffd76a" stroke="${Za}" stroke-width="2.5"/></svg>`;function c0(e,t,a,o){let i=[],s=t===0||a?2:t===1?3:4;for(let d=2;d<=s;d++){let p=e%d;(t<2?p===0:p>0)&&i.push(d)}let n=i.length?o.pick(i):2;return t<2&&(e-=e%n),{total:e,people:n,each:Math.floor(e/n),left:e%n}}var Ng={id:"fairshare",icon:p0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*73),p=R(t.child),c=c0(Math.max(2,+n||6),p,t.child.calm,d),h=p===2?Ag:jg,g=h[(o+i%h.length)%h.length];return{target:n,step:p,place:p===2?"cafe":"picnic",...c,treat:g,who:d.shuffle(I.map(f=>f.id)).slice(0,c.people),plates:Array(c.people).fill(0),birds:0,eaten:!1}},say(e){let t=e.total-Ga(e.plates)-e.birds,a=e.treat[2];return Ga(e.plates)?r`${t} left ${tt(e).in}. Then ring the bell to eat.`:e.step===2?r`Share the ${e.total} ${a} fairly: tap a friend to give them one. Any left over go to ${tt(e).spare}. Then ring the bell.`:r`Share the ${e.total} ${a} fairly: tap a friend to give them one. Then ring the bell.`},model(e){let t=e.total-Ga(e.plates)-e.birds,a=e.plates.findIndex(i=>i>e.each);if(a>=0)return r`${Ia(e.who[a]).name} has too many. Put one back.`;let o=e.plates.findIndex(i=>i<e.each);return o>=0&&t>0?r`Give ${Ia(e.who[o]).name} one more.`:t>0?r`Everyone has ${e.each}. The ${t} left over go to ${tt(e).spare}.`:r`Everyone has ${e.each}. Ring the bell!`},cue(e){if(e.eaten)return"";let t=e.total-Ga(e.plates)-e.birds,a=e.plates.findIndex(i=>i>e.each);if(a>=0)return`[data-act="back"][data-arg="${a}"]`;let o=e.plates.reduce((i,s,n)=>s<e.plates[i]?n:i,0);return e.plates[o]<e.each&&t>0?`[data-act="give"][data-arg="${o}"]`:e.birds>e.left?'[data-act="unbird"]':t>0?'[data-act="bird"]':'[data-act="bell"]'},view(e,t){let a=e.total-Ga(e.plates)-e.birds,[o,i,s]=e.treat,n=p=>p===1?i:s,d=e.place==="cafe";return l`<div class="share share-${e.place||"picnic"}">
      <div class="share-top">
        <div
          class="share-basket"
          data-drop="basket"
          role="img"
          aria-label="${tt(e).From}: ${a} ${n(a)}"
        >
          <span class="share-treats">
            ${Array.from({length:a},(p,c)=>b(`<span class="share-treat" data-drag="b${c}">${N(o,"sm")}</span>`))}
          </span>
          <b>${tt(e).From}: ${a}</b>
        </div>
        ${e.step===2?l`<div class="share-birds ${t.wrongId==="birds"?"nope":""}" data-drop="birds">
              <button
                class="share-feed"
                data-act="bird"
                aria-label="${r`${tt(e).Spare}: ${e.birds}. Tap to put one left over there.`}"
                ${e.eaten?"disabled":""}
              >
                ${b(N(tt(e).spareTile,"sm"))}<b>${tt(e).Spare}: ${e.birds}</b>
              </button>
              <span class="share-row">
                ${Array.from({length:e.birds},()=>l`<button
                      class="share-on"
                      data-act="unbird"
                      aria-label="${r`Take one back from ${tt(e).spare}`}"
                    >
                      ${b(N(o,"sm"))}
                    </button>`)}
              </span>
            </div>`:""}
        <button
          class="share-bell ${t.wrongId==="bell"?"nope":""}"
          data-act="bell"
          aria-label="${r`Ring the bell to eat`}"
          ${e.eaten?"disabled":""}
        >
          <span aria-hidden="true">🔔</span><b>${r`Eat!`}</b>
        </button>
      </div>
      <div class="share-blanket">
        ${e.who.map((p,c)=>l`<div class="share-seat ${t.wrongId===c?"nope":""}">
              <button
                class="share-who"
                data-act="give"
                data-arg="${c}"
                aria-label="${r`Give ${Ia(p).name} one more. ${Ia(p).name} has ${e.plates[c]}.`}"
                ${e.eaten?"disabled":""}
              >
                <span class="share-face" aria-hidden="true"
                  >${b(d0(p,e.eaten?"happy":t.wrongId===c?"sad":"happy",d))}</span
                >
                <b>${Ia(p).name}: ${e.plates[c]}</b>
                <span class="share-plus" aria-hidden="true">+1</span>
              </button>
              <div class="share-dish" data-drop="p${c}">
                <span class="share-plate ${e.eaten?"eaten":""}" aria-hidden="true"></span>
                <span class="share-pile">
                  ${e.eaten?Array.from({length:e.plates[c]},()=>l`<span class="share-on bitten">${b(N(o,"sm"))}</span>`):""}
                  ${Array.from({length:e.eaten?0:e.plates[c]},()=>l`<button
                        class="share-on"
                        data-act="back"
                        data-arg="${c}"
                        aria-label="${r`Put one of ${Ia(p).name}’s ${s} back ${tt(e).in}`}"
                      >
                        ${b(N(o,"sm"))}
                      </button>`)}
                </span>
              </div>
            </div>`)}
      </div>
    </div>`},act:{give(e,t,a){if(!(e.eaten||e.plates[+a]===void 0))return e.total-Ga(e.plates)-e.birds<=0?(t.sayNow=r`The ${tt(e).from} is empty.`,"step"):(e.plates[+a]++,"step")},back(e,t,a){if(!(e.eaten||!e.plates[+a]))return e.plates[+a]--,"step"},bird(e,t){if(!(e.eaten||e.step!==2))return e.total-Ga(e.plates)-e.birds<=0?(t.sayNow=r`The ${tt(e).from} is empty.`,"step"):(e.birds++,"step")},unbird(e){if(!(e.eaten||!e.birds))return e.birds--,"step"},bell(e,t){if(e.eaten)return;let a=e.total-Ga(e.plates)-e.birds,o=Math.min(...e.plates),i=Math.max(...e.plates);if(o!==i){let s=e.plates.indexOf(o);return t.wrongId=s,t.wrongSay=r`${Ia(e.who[s]).name} says: “I only have ${o}. That is not fair!”`,"wrong"}return a>=e.people?(t.wrongId="bell",t.wrongSay=r`There are still ${a} ${tt(e).in}. Everyone can have more.`,"wrong"):a>0?(t.wrongId="bell",t.wrongSay=e.step===2?r`${a} left ${tt(e).in}. That is not enough for one more each. ${tt(e).put}`:r`${a} left ${tt(e).in}.`,"wrong"):e.birds>=e.people?(t.wrongId="birds",t.wrongSay=r`${tt(e).Spare}: ${e.birds}. That is enough for one more each. Share them with the friends.`,"wrong"):(e.eaten=!0,t.sayNow=r`${e.each} each${e.birds?r`, and ${e.birds} ${e.place==="cafe"?r("saved for later"):r("for the birds")}`:""}. Fair! Yum!`,"right")}},drop(e,t,a,o){if(/^b\d+$/.test(a)){if(/^p\d$/.test(o))return this.act.give(e,t,o.slice(1));if(o==="birds")return this.act.bird(e,t)}},praise:e=>r`${e.total} ${e.treat[2]} shared by ${e.people}: ${e.each} each${e.left?`, ${e.left} ${e.place==="cafe"?r("saved for later"):r("for the birds")}`:""}.`};var ye="#2e3a3f",md={red:"#e2675b",blue:"#5b8fd9",green:"#6cbf6a",purple:"#9b6bd1",grey:"#b9c2c8"},Pg=["","one","two","three"];y(Pg,[""]);z("one eye"),z("two eyes"),z("three eyes"),z("short legs"),z("long legs");z("a red body"),z("a blue body"),z("a green body"),z("a purple body"),z("a grey body");var nt={colour:{values:["red","blue","green","purple"],say:e=>r(`a ${e} body`)},eyes:{values:["1","2","3"],say:e=>r(["","one eye","two eyes","three eyes"][e])},legs:{values:["short","long"],say:e=>r(`${e} legs`)},horns:{values:["none","horns"],say:e=>e==="none"?r("no horns"):r("horns")},mouth:{values:["smile","teeth"],say:e=>e==="smile"?r("a big smile"):r("sharp teeth")},hat:{values:["none","hat"],say:e=>e==="none"?r("no hat"):r("a hat")}};y(nt,"*");var Zs={colour:"Colour",eyes:"Eyes",legs:"Legs",horns:"Horns",mouth:"Mouth",hat:"Hat"};y(Zs,"*");var Cg=(e,t)=>e==="colour"?M(t):e==="eyes"?Pg[t]:t==="none"||e==="legs"&&!ve()?nt[e].say(t):M(t),h0=(e,t)=>r`Yawn… The order says ${nt[t].say(e[t])}.`;function Og(e){let t=e.colour&&M(e.colour),[a,o,i]=Object.entries(e).filter(([s])=>s!=="colour").map(([s,n])=>nt[s].say(n));return t?o?r`Make a ${t} monster with ${a} and ${o}.`:a?r`Make a ${t} monster with ${a}.`:r`Make a ${t} monster.`:i?r`Make a monster with ${a}, ${o} and ${i}.`:o?r`Make a monster with ${a} and ${o}.`:r`Make a monster with ${a}.`}function g0(e,t=""){let o=184-(e.legs==="long"?52:22)-46,i=md[e.colour]||md.grey,s=+e.eyes||2,n=s===1?[100]:s===2?[82,118]:[72,100,128],d=o-46*.84,p=/\basleep\b/.test(t),c=/\bdrowsy\b/.test(t),h=/\bdance\b/.test(t),g=w=>{let v=o-12;if(p)return`<path d="M${w-10} ${v-1}Q${w} ${v+8} ${w+10} ${v-1}" fill="none" stroke="${ye}" stroke-width="3" stroke-linecap="round"/>`;let A=`<circle cx="${w}" cy="${v}" r="11" fill="#fff" stroke="${ye}" stroke-width="2.5"/>`;return c?`${A}<circle cx="${w+1}" cy="${v+5}" r="4.5" fill="${ye}"/><path d="M${w-11} ${v+1}A11 11 0 0 1 ${w+11} ${v+1}Z" fill="${i}" stroke="${ye}" stroke-width="2.5" stroke-linejoin="round"/>`:`${A}<circle cx="${w+(h?0:2)}" cy="${v+(h?0:2)}" r="${h?6:5}" fill="${ye}"/>`},f=w=>{let v=w==="l"?-1:1,A=100+v*52,be=h?`M${A} ${o-4}Q${100+v*76} ${o-14} ${100+v*74} ${o-40}`:`M${A} ${o+4}Q${100+v*74} ${o+14} ${100+v*70} ${o+34}`;return`<path d="${be}" fill="none" stroke="${ye}" stroke-width="12" stroke-linecap="round"/><path d="${be}" fill="none" stroke="${i}" stroke-width="7" stroke-linecap="round"/>`},u=h?[-1,1].map(w=>[[o+4,o-2],[o+18,o+18],[o+32,o+38]].map(([v,A])=>`<path d="M${100+w*60} ${v}L${100+w*80} ${A}" stroke="#e2675b" stroke-width="3.5" stroke-linecap="round"/>`).join("")).join(""):"",m=p?`<g class="mon-z" fill="#5b6b8a" font-family="inherit" font-weight="800"><text x="158" y="${o-34}" font-size="14">z</text><text x="170" y="${o-50}" font-size="18">z</text><text x="184" y="${o-70}" font-size="22">Z</text></g>`:"";return`<svg viewBox="0 0 200 200" aria-hidden="true" class="monster ${t}"><path d="M10 192H190" stroke="${ye}" stroke-width="3" stroke-linecap="round"/><g class="mon-body">${e.horns==="horns"?`<path d="M64 ${d+8}L58 ${d-26}L80 ${d+2}Z" fill="#f4e3b5" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/><path d="M136 ${d+8}L142 ${d-26}L120 ${d+2}Z" fill="#f4e3b5" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/>`:""}<rect x="76" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${i}" stroke="${ye}" stroke-width="3"/><rect x="108" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${i}" stroke="${ye}" stroke-width="3"/><ellipse cx="80" cy="186" rx="15" ry="6" fill="${i}" stroke="${ye}" stroke-width="3"/><ellipse cx="120" cy="186" rx="15" ry="6" fill="${i}" stroke="${ye}" stroke-width="3"/>${f("l")}${f("r")}<ellipse cx="100" cy="${o}" rx="55" ry="46" fill="${i}" stroke="${ye}" stroke-width="3"/>${n.map(g).join("")}${e.mouth==="teeth"?`<path d="M76 ${o+16}H124L118 ${o+26}H82Z" fill="${ye}"/><path d="M80 ${o+16}L85 ${o+23}L90 ${o+16}L95 ${o+23}L100 ${o+16}L105 ${o+23}L110 ${o+16}L115 ${o+23}L120 ${o+16}Z" fill="#fff"/>`:`<path d="M76 ${o+14}Q100 ${o+34} 124 ${o+14}" fill="#fff" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/>`}${e.hat==="hat"?`<rect x="78" y="${o-52}" width="44" height="8" rx="3" fill="#2b2b3a" stroke="${ye}" stroke-width="2"/><rect x="86" y="${o-80}" width="28" height="30" rx="3" fill="#2b2b3a" stroke="${ye}" stroke-width="2"/><rect x="86" y="${o-60}" width="28" height="6" fill="#e2675b"/>`:""}${u}</g>${m}</svg>`}function f0(e,t){if(e==="colour")return fr(md[t],"sm");if(e==="eyes")return gr(+t,"sm");let a={"legs:short":`<path d="M14 14V30M26 14V30" stroke="${ye}" stroke-width="5" stroke-linecap="round"/>`,"legs:long":`<path d="M14 4V36M26 4V36" stroke="${ye}" stroke-width="5" stroke-linecap="round"/>`,"horns:horns":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2.5" stroke-linejoin="round"/>`,"horns:none":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`,"mouth:smile":`<path d="M8 16Q20 34 32 16Z" fill="#fff" stroke="${ye}" stroke-width="2.5"/>`,"mouth:teeth":`<path d="M6 14H34L30 26H10Z" fill="${ye}"/><path d="M9 14L12 20L15 14L18 20L21 14L24 20L27 14L30 20L33 14Z" fill="#fff"/>`,"hat:hat":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a"/><rect x="12" y="22" width="16" height="4" fill="#e2675b"/>',"hat:none":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a" opacity=".45"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>'};return Ma(a[`${e}:${t}`]||"","sm")}var u0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 20L16 6L26 16ZM46 20L48 6L38 16Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="17" fill="#6cbf6a" stroke="${ye}" stroke-width="3"/><circle cx="24" cy="28" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><circle cx="40" cy="28" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><path d="M24 38Q32 45 40 38" fill="none" stroke="${ye}" stroke-width="2.5"/><path d="M26 48V58M38 48V58" stroke="${ye}" stroke-width="5" stroke-linecap="round"/></svg>`,Hg={id:"monster",icon:u0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*79),p=R(t.child),c=t.child.calm?1:p+1,h=nt[n]?n:"eyes",g=[h,...d.shuffle(Object.keys(nt).filter(w=>w!==h))].slice(0,c);p===2&&c===3&&!g.some(w=>w==="horns"||w==="hat")&&(g[2]=d.pick(["horns","hat"]));let f={},u={};for(let w of Object.keys(nt))u[w]=w==="colour"?"grey":d.pick(nt[w].values);for(let w of g){let v=p===2&&(w==="horns"||w==="hat")?"none":d.pick(nt[w].values.filter(A=>A!==u[w]));f[w]=v,u[w]===v&&(u[w]=nt[w].values.find(A=>A!==v))}let m=d.pick(Object.keys(nt).filter(w=>!g.includes(w)));return{target:n,order:f,monster:u,groups:[...Object.keys(nt).filter(w=>g.includes(w)||w===m)],awake:!1,complaint:""}},say:e=>r`${Og(e.order)} Then wake it up.`,model(e){let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?r`The order says ${nt[t].say(e.order[t])}. Change the ${Ye(Zs[t])}.`:r("It matches the order. Wake it up!")},cue(e){if(e.awake)return"";let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`[data-act="part"][data-arg="${t}:${e.order[t]}"]`:'[data-act="wake"]'},view(e,t){return l`<div class="mon">
      <p class="mon-order"><span class="mon-order-tag" aria-hidden="true">📋</span>${Og(e.order)}</p>
      <div class="mon-main">
        <div
          class="mon-stage ${e.awake?"awake":""} ${t.wrongId==="wake"?"nope":""}"
          data-drop="monster"
        >
          ${b(g0(e.monster,e.awake?"dance":e.complaint?"drowsy":"asleep"))}
          ${e.complaint?l`<p class="mon-says" role="status">${e.complaint}</p>`:""}
          <button class="big-btn go mon-wake" data-act="wake" ${e.awake?"disabled":""}>
            ${r`⚡ Wake up!`}
          </button>
        </div>
        <div class="mon-parts" role="group" aria-label="${r`Monster parts`}">
          ${e.groups.map(a=>l`<div class="mon-group">
                <b>${Zs[a]}</b>
                ${nt[a].values.map(o=>l`<button
                      class="mon-part ${e.monster[a]===o?"on":""}"
                      data-act="part"
                      data-arg="${a}:${o}"
                      data-drag="${a}:${o}"
                      aria-pressed="${e.monster[a]===o?"true":"false"}"
                      aria-label="${Zs[a]}: ${Cg(a,o)}"
                      ${e.awake?"disabled":""}
                    >
                      ${b(f0(a,o))}<span>${Cg(a,o)}</span>
                    </button>`)}
              </div>`)}
        </div>
      </div>
    </div>`},act:{part(e,t,a){var s;let[o,i]=String(a).split(":");if(!(e.awake||!((s=nt[o])!=null&&s.values.includes(i))))return e.monster[o]=i,e.complaint="","step"},wake(e,t){if(e.awake)return;let a=Object.keys(e.order).find(o=>e.monster[o]!==e.order[o]);return a?(t.wrongId="wake",e.complaint=h0(e.order,a),t.wrongSay=r`${e.complaint} I have ${nt[a].say(e.monster[a])}.`,"wrong"):(e.awake=!0,e.complaint=r("ROAR! Just like the order!"),t.sayNow=r("ROAR! Just like the order!"),"right")}},drop(e,t,a,o){if(o==="monster")return this.act.part(e,t,a)},linger:()=>800,praise:()=>r("Your monster matches every word of the order.")};var lt="#2e3a3f",Gs={cat:"🐱",hat:"hat",bat:"🦇",mat:"mat",sun:"sun",bun:"bun",run:"🏃",cup:"cup",star:"star",car:"car",jar:"jar",moon:"moon",tree:"tree",cake:"cake",rake:"rake",snake:"🐍",ball:"ball",sock:"sock",goat:"🐐",boat:"boat",coat:"coat",bee:"🐝",key:"key",frog:"🐸",log:"log",dog:"🐶",rock:"rock",clock:"clock",ring:"ring",king:"👑",sing:"🎤",spoon:"spoon",balloon:"balloon",bed:"🛏️",red:"🟥",sled:"🛷",bear:"🐻",chair:"chair",pear:"pear",hair:"💇",ear:"👂",kite:"kite",light:"💡",night:"🌙",kit:"🧰",shoe:"shoe",two:"2️⃣",glue:"glue",toe:"🦶",toast:"toast",ghost:"👻",post:"📮",house:"🏠",mouse:"🐭",horse:"🐴",sea:"🌊",ten:"🔟",boot:"boot"},Wg={cat:{rhyme:["hat","bat"],other:["sun","cup"]},star:{rhyme:["car","jar"],other:["moon","tree"]},cake:{rhyme:["rake","snake"],other:["ball","sock"]},goat:{rhyme:["boat","coat"],other:["bee","key"]},frog:{rhyme:["log","dog"],other:["hat","sun"]},bee:{rhyme:["tree","key"],other:["car","boat"]},hat:{rhyme:["cat","mat","bat"],other:["sun","cup"]},sun:{rhyme:["bun","run"],other:["sock","bed"]},sock:{rhyme:["rock","clock"],other:["cake","star"]},ring:{rhyme:["king","sing"],other:["sun","boat"]},moon:{rhyme:["spoon","balloon"],other:["bee","cat"]},bed:{rhyme:["red","sled"],other:["cake","log"]},bear:{rhyme:["chair","pear","hair"],other:["ear","bee"],look:"ear"},kite:{rhyme:["light","night"],other:["kit","key"],look:"kit"},shoe:{rhyme:["two","glue"],other:["toe","star"],look:"toe"},toast:{rhyme:["ghost","post"],other:["boot","frog"]},house:{rhyme:["mouse"],other:["horse","cake"],look:"horse"},tree:{rhyme:["key","sea"],other:["bed","ten"]}},m0={bear:"There’s a big sleepy bear",chair:"who sat down on my chair",pear:"and ate my last pear",hair:"with leaves in its hair",kite:"I went out with my kite",light:"in the warm evening light",night:"and flew it all night",shoe:"I lost my left shoe",two:"then I lost number two",glue:"next time I’ll use glue",toast:"I made some hot toast",ghost:"for a very shy ghost",post:"who wrote to me by post",house:"There’s a guest in our house",mouse:"it’s a tiny grey mouse",tree:"There’s a bird in the tree",key:"with a little gold key",sea:"that it found in the sea"},Us=(e,t)=>{let a=m0[e]||(t?r`My song ends with ${e}`:r`and the next line ends with ${e}`);return{lead:a.slice(0,a.lastIndexOf(" ")),w:e}},Bg=`<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${lt}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${lt}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${lt}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${lt}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${lt}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${lt}"/><circle cx="52" cy="21" r="2" fill="${lt}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${lt}" stroke-width="2.5" stroke-linecap="round"/></svg>`,b0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${lt}" stroke-width="3"/><path d="M32 48L52 42" stroke="${lt}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${lt}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${lt}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${lt}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${lt}"/><circle cx="39" cy="21" r="2" fill="${lt}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${lt}" stroke-width="2"/></svg>`;function w0(e,t,a,o){return a===t?r`${e} and ${t} look alike, but they do not sound the same at the end: ${e}… ${t}.`:o?r`${e} and ${t} do not rhyme. Listen to the ends: ${e}… ${t}.`:r`${e}… ${t}. They do not sound the same at the end.`}var Eg={id:"frogs",icon:b0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){let d=L(t,a,e,o,i,s.bag);s.bag.push(d);let p=T(i+o*83),c=Wg[d]?d:"cat",h=Wg[c],g=t.child.calm?h.other.slice(0,1):h.other,f=R(t.child),u=f===2?I.find(m=>m.name===n)||I.find(m=>m.id==="zara"):null;return{target:d,step:f,song:!!u,friend:(u==null?void 0:u.name)||"",kid:(u==null?void 0:u.id)||"",pad:c,rhyme:h.rhyme,look:h.look||"",bank:p.shuffle([...h.rhyme,...g]),on:[],sung:!1}},say(e){return e.song?e.on.length?r`${[e.pad,...e.on].join(", ")}… Any more words that rhyme with ${e.pad}?`:r`${e.friend} is writing a song. The first line ends with “${e.pad}”. Which words rhyme with ${e.pad}? Put them in the song.`:e.on.length?r`${[e.pad,...e.on].join(", ")}… Are there more frogs that rhyme with ${e.pad}?`:r`This pad says “${e.pad}”. Which frogs rhyme with ${e.pad}? Help them hop on.`},model(e){let t=e.rhyme.find(a=>!e.on.includes(a));return e.song?t?r`${e.pad}, ${t}: they rhyme. Put ${t} in the song.`:r("The verse is finished."):t?r`${e.pad}, ${t}: they rhyme. Help the ${t} frog hop on.`:r("All the rhyming frogs are on.")},cue(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`[data-act="hop"][data-arg="${t}"]`:""},view(e,t){return e.song?x0(e,t):l`<div class="pond ${e.sung?"sung":""}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="${r`The big pad: ${e.pad}${e.on.length?". On it: "+e.on.join(", "):""}`}"
        >
          <span class="pond-word">${b(N(Gs[e.pad],"lg"))}<b>${e.pad}</b></span>
          <span class="pond-on">
            ${e.on.map(a=>l`<span class="pond-sitter"
                  >${b(Bg)}<span class="pond-tag">${b(N(Gs[a],"sm"))}${a}</span></span
                >`)}
          </span>
        </div>
      </div>
      <div class="pond-bank" role="group" aria-label="${r`Frogs on the bank`}">
        ${e.bank.map(a=>l`<button
              ${fe(e.on.includes(a),"gap")}
              class="pond-frog ${t.wrongId===a?"nope":""}"
              data-act="hop"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${r`Frog: ${a}`}"
              ${e.sung?"disabled":""}
            >
              <span class="pond-bubble">${b(N(Gs[a],"sm"))}<b>${a}</b></span>
              ${b(Bg)} ${Te(e.on.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{hop(e,t,a){if(!(e.sung||e.on.includes(a)||!e.bank.includes(a)))return e.rhyme.includes(a)?(e.on.push(a),e.rhyme.every(o=>e.on.includes(o))?(e.sung=!0,t.sayNow=`${[e.pad,...e.on].join(", ")}!`,"right"):(t.sayNow=e.song?r`${e.pad}, ${a}. That's the next line!`:r`${e.pad}, ${a}. Hop!`,"step")):(t.wrongId=a,t.wrongSay=w0(e.pad,a,e.look,e.step),"wrong")}},drop(e,t,a,o){if(o==="pad")return this.act.hop(e,t,a)},doneSay(e){if(!e.song)return r`${[e.pad,...e.on].join(", ")}! Ribbit! ${this.praise(e)}`;let t=[Us(e.pad,!0),...e.on.map(a=>Us(a))].map(a=>`${a.lead} ${a.w}`).join(", ");return r`${e.friend} sings: “${t}.” ${this.praise(e)}`},linger:e=>e.song?1200:700,praise:e=>r`${[e.pad,...e.rhyme].join(", ")}: they all rhyme.`};function x0(e,t){let a=I.find(i=>i.id===e.kid),o=[Us(e.pad,!0),...e.on.map(i=>Us(i))];return l`<div class="lyr ${e.sung?"sung":""}">
    <div
      class="lyr-sheet"
      data-drop="pad"
      role="img"
      aria-label="${r`${e.friend}’s song: ${o.map(i=>`${i.lead} ${i.w}`).join(". ")}${e.sung?"":". The next line is empty"}`}"
    >
      <div class="lyr-head">
        ${b(Qa(a,"8-12","lyr-face"))}
        <b>${r`${e.friend}’s song`}</b>
        <span class="lyr-note" aria-hidden="true">♪</span>
      </div>
      <ol class="lyr-lines">
        ${o.map((i,s)=>l`<li class="lyr-line ${s&&s===o.length-1&&!e.sung?"new":""}" style="--i:${s}">
              ${i.lead} <b>${i.w}</b>${e.sung?l`<span class="lyr-sing" aria-hidden="true">♪</span>`:""}
            </li>`)}
        ${e.sung?"":l`<li class="lyr-line lyr-gap" aria-hidden="true">
              ${r`… a word that rhymes with ${e.pad}`}
            </li>`}
      </ol>
    </div>
    <div class="lyr-cards" role="group" aria-label="${r`Word cards`}">
      ${e.bank.map(i=>l`<button
            ${fe(e.on.includes(i))}
            class="lyr-card ${t.wrongId===i?"nope":""}"
            data-act="hop"
            data-arg="${i}"
            data-drag="${i}"
            aria-label="${r`Word card: ${i}`}"
            ${e.sung?"disabled":""}
          >
            ${b(N(Gs[i],"sm"))}<b>${i}</b> ${Te(e.on.includes(i))}
          </button>`)}
    </div>
  </div>`}var Qe="#2e3a3f",Na={U:[0,-1,"up"],D:[0,1,"down"],L:[-1,0,"left"],R:[1,0,"right"]};y(Na,"*");var zi={a:{cols:4,rows:1,start:[0,0],plant:[3,0],rocks:[]},b:{cols:4,rows:1,start:[3,0],plant:[0,0],rocks:[]},c:{cols:1,rows:4,start:[0,3],plant:[0,0],rocks:[]},d:{cols:4,rows:1,start:[0,0],plant:[2,0],rocks:[]},e:{cols:4,rows:4,start:[0,3],plant:[3,0],rocks:[]},f:{cols:4,rows:4,start:[0,0],plant:[2,3],rocks:[[1,1]]},g:{cols:4,rows:4,start:[3,3],plant:[0,1],rocks:[[2,2]]},h:{cols:4,rows:4,start:[1,0],plant:[3,2],rocks:[[2,0]]},i:{cols:5,rows:5,start:[0,4],plant:[4,4],rocks:[[2,4],[2,3]]},j:{cols:5,rows:5,start:[0,0],plant:[4,0],rocks:[[2,0],[2,1]]},k:{cols:5,rows:5,start:[2,4],plant:[2,0],rocks:[[1,2],[2,2],[3,2]]},l:{cols:5,rows:5,start:[0,2],plant:[4,2],rocks:[[2,1],[2,2],[2,3]]}},y0=[5,8,10],at=([e,t])=>`${e},${t}`;function bd(e,t){let[a,o]=e.start,i=[[a,o]];for(let s=0;s<t.length;s++){let[n,d]=Na[t[s]],p=[a+n,o+d];if(p[0]<0||p[1]<0||p[0]>=e.cols||p[1]>=e.rows)return{path:i,bump:s,why:"edge"};if(e.rocks.some(c=>at(c)===at(p)))return{path:i,bump:s,why:"rock"};[a,o]=p,i.push(p)}return{path:i,bump:-1}}function Rg(e,t){let a=new Map([[at(t),[]]]),o=[t];for(;o.length;){let i=o.shift();if(at(i)===at(e.plant))return a.get(at(i));for(let[s,[n,d]]of Object.entries(Na)){let p=[i[0]+n,i[1]+d];p[0]<0||p[1]<0||p[0]>=e.cols||p[1]>=e.rows||e.rocks.some(c=>at(c)===at(p))||a.has(at(p))||(a.set(at(p),[...a.get(at(i)),s]),o.push(p))}}return null}var Qg=(e,t="")=>{let a={U:0,R:90,D:180,L:270}[e];return`<svg viewBox="0 0 40 40" aria-hidden="true" class="bot-arrow ${t}"><g transform="rotate(${a} 20 20)"><path d="M20 5L33 20H25V35H15V20H7Z" fill="#ffd76a" stroke="${Qe}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`},qg=`<g class="bot"><rect x="-.28" y="-.3" width=".56" height=".46" rx=".1" fill="#cfe3ef" stroke="${Qe}" stroke-width=".04"/><circle cx="-.12" cy="-.1" r=".06" fill="${Qe}"/><circle cx=".12" cy="-.1" r=".06" fill="${Qe}"/><path d="M0 -.3V-.42" stroke="${Qe}" stroke-width=".04"/><circle cx="0" cy="-.44" r=".05" fill="#e2675b"/><path d="M.28 -.02H.4V-.16" fill="none" stroke="${Qe}" stroke-width=".05" stroke-linecap="round"/><rect x=".34" y="-.28" width=".14" height=".12" rx=".03" fill="#5b8fd9" stroke="${Qe}" stroke-width=".03"/><circle cx="-.16" cy=".26" r=".1" fill="${Qe}"/><circle cx=".16" cy=".26" r=".1" fill="${Qe}"/><rect x="-.22" y=".14" width=".44" height=".08" fill="#9cc3dc" stroke="${Qe}" stroke-width=".03"/></g>`,k0=(e,t)=>`<path d="M${e+.14} ${t+.84}Q${e+.12} ${t+.42} ${e+.42} ${t+.3}Q${e+.74} ${t+.24} ${e+.86} ${t+.6}L${e+.88} ${t+.84}Z" fill="#9aa6b2" stroke="${Qe}" stroke-width=".04" stroke-linejoin="round"/>`,$0=(e,t,a,o=0)=>`<g class="plant${a?" open":""}" style="animation-delay:${o}s"><path d="M${e+.3} ${t+.66}H${e+.7}L${e+.64} ${t+.9}H${e+.36}Z" fill="#c4613f" stroke="${Qe}" stroke-width=".04"/><path d="M${e+.5} ${t+.66}V${t+.36}" stroke="#4f8a3f" stroke-width=".05"/><path d="M${e+.5} ${t+.54}Q${e+.34} ${t+.44} ${e+.3} ${t+.52}Q${e+.38} ${t+.6} ${e+.5} ${t+.54}Z" fill="#6cbf6a" stroke="${Qe}" stroke-width=".02"/>${a?[0,72,144,216,288].map(i=>{let s=e+.5+.11*Math.cos(i*Math.PI/180),n=t+.28+.11*Math.sin(i*Math.PI/180);return`<circle cx="${s.toFixed(3)}" cy="${n.toFixed(3)}" r=".08" fill="#ffd76a" stroke="${Qe}" stroke-width=".02"/>`}).join("")+`<circle cx="${e+.5}" cy="${t+.28}" r=".07" fill="#e2675b"/>`:`<circle cx="${e+.5}" cy="${t+.32}" r=".06" fill="#6cbf6a" stroke="${Qe}" stroke-width=".02"/>`}</g>`,v0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="6" width="52" height="52" rx="8" fill="#bfe3a8" stroke="${Qe}" stroke-width="3"/><path d="M6 32H58M32 6V58" stroke="#8cc276" stroke-width="2"/><rect x="11" y="38" width="16" height="13" rx="3" fill="#cfe3ef" stroke="${Qe}" stroke-width="2"/><circle cx="16" cy="43" r="1.6" fill="${Qe}"/><circle cx="22" cy="43" r="1.6" fill="${Qe}"/><circle cx="45" cy="18" r="6" fill="#ffd76a" stroke="${Qe}" stroke-width="2"/><circle cx="45" cy="18" r="2.4" fill="#e2675b"/><path d="M27 44H40V26" fill="none" stroke="${Qe}" stroke-width="2.5" stroke-dasharray="3 3"/></svg>`,Fg={id:"robot",icon:v0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=R(t.child),p=zi[n]?n:"a";return{target:n,step:d,garden:p,plan:[],ran:null,watered:!1,max:y0[d]||8}},say(e){return e.plan.length?E(e.plan.length,"Your plan has {n} arrow. Press Go to try it.","Your plan has {n} arrows. Press Go to try it."):r("Plan the robot’s way to the plant with the arrows. Then press Go.")},model(e){let t=zi[e.garden],a=bd(t,e.plan);if(a.bump>=0)return r`Arrow ${a.bump+1} goes into ${a.why==="rock"?r("a rock"):r("the fence")}. Take it out.`;let o=a.path.at(-1);if(at(o)===at(t.plant))return r("The plan reaches the plant. Press Go!");let i=Rg(t,o);return!i||e.plan.length+i.length>e.max?r("Take the last arrow out and try another way."):r`Next, the robot goes ${M(Na[i[0]][2])}. Add that arrow.`},cue(e){if(e.watered)return"";let t=zi[e.garden],a=bd(t,e.plan);if(a.bump>=0)return`[data-act="unplan"][data-arg="${a.bump}"]`;let o=a.path.at(-1);if(at(o)===at(t.plant))return'[data-act="go"]';let i=Rg(t,o);return!i||e.plan.length+i.length>e.max?`[data-act="unplan"][data-arg="${e.plan.length-1}"]`:`[data-act="add"][data-arg="${i[0]}"]`},view(e,t){var f,u;let a=zi[e.garden],o=((f=e.ran)==null?void 0:f.path)||[a.start],i=o.at(-1),s=o.length>1&&!qt(),n=o.map(([m,w])=>`${m+.5} ${w+.5}`),d=Math.max(.4,(o.length-1)*.35),p=e.watered?` ${i[0]+.26} ${i[1]+.5}`:"",c=s?`<g><animateMotion dur="${d}s" fill="freeze" path="M${n.join("L")}${p?"L"+p:""}"/>${qg}</g>`:`<g transform="translate(${p||`${i[0]+.5} ${i[1]+.5}`})">${qg}</g>`,h=$0(a.plant[0],a.plant[1],e.watered,s?d:0),g=Object.keys(Na).filter(m=>e.step||(a.rows===1?"LR":"UD").includes(m));return l`<div class="bot-game">
      <div class="bot-board" style="--cols:${a.cols};--rows:${a.rows}">
        ${b(`<svg viewBox="-.05 -.05 ${a.cols+.1} ${a.rows+.1}" role="img" aria-label="${ca(r`The garden: ${a.cols} by ${a.rows} squares. The robot is at column ${a.start[0]+1}, row ${a.start[1]+1}; the plant at column ${a.plant[0]+1}, row ${a.plant[1]+1}`)}${a.rocks.length?ca(r`; ${a.rocks.length} rocks`):""}.">${Array.from({length:a.cols*a.rows},(m,w)=>`<rect x="${w%a.cols}" y="${Math.floor(w/a.cols)}" width="1" height="1" fill="${(w%a.cols+Math.floor(w/a.cols))%2?"#bfe3a8":"#b2da98"}" stroke="#8cc276" stroke-width=".03"/>`).join("")}${a.rocks.map(([m,w])=>k0(m,w)).join("")}${e.watered?"":h}${o.length>1?`<polyline points="${n.join(" ")}" fill="none" stroke="#7a5a3a" stroke-width=".06" stroke-dasharray=".12 .1" stroke-linecap="round"/>`:""}${((u=e.ran)==null?void 0:u.bump)>=0?`<text x="${i[0]+.5}" y="${i[1]+.16}" font-size=".3" text-anchor="middle">💥</text>`:""}${c}${e.watered?h:""}</svg>`)}
      </div>
      <div class="bot-side">
        <div
          class="bot-plan ${t.wrongId==="go"?"nope":""}"
          data-drop="plan"
          aria-label="${r`The plan`}"
        >
          ${e.plan.length?e.plan.map((m,w)=>{var v;return l`<button
                    class="bot-card in ${((v=e.ran)==null?void 0:v.bump)===w?"bumped":""}"
                    data-act="unplan"
                    data-arg="${w}"
                    aria-label="${r`Arrow ${w+1}: ${M(Na[m][2])}. Tap to take it out.`}"
                  >
                    ${b(Qg(m))}
                  </button>`}):l`<i class="bot-empty">${r`Plan: put arrows here`}</i>`}
        </div>
        <div class="bot-cards" role="group" aria-label="${r`Arrows`}">
          ${g.map(m=>l`<button
                class="bot-card"
                data-act="add"
                data-arg="${m}"
                data-drag="${m}"
                aria-label="${M(Na[m][2])}"
                ${e.watered||e.plan.length>=e.max?"disabled":""}
              >
                ${b(Qg(m))}<span>${M(Na[m][2])}</span>
              </button>`)}
        </div>
        <button class="big-btn go bot-go" data-act="go" ${e.watered?"disabled":""}>${r`▶ Go`}</button>
      </div>
    </div>`},act:{add(e,t,a){if(!(e.watered||!Na[a]||e.plan.length>=e.max))return e.plan.push(a),e.ran=null,"step"},unplan(e,t,a){if(!(e.watered||e.plan[+a]===void 0))return e.plan.splice(+a,1),e.ran=null,"step"},go(e,t){if(e.watered)return;let a=zi[e.garden];if(!e.plan.length)return t.sayNow=r("Put some arrows in the plan first."),"step";let o=bd(a,e.plan);if(e.ran=o,o.bump>=0)return t.wrongId="go",t.wrongSay=r`Bump! Arrow ${o.bump+1} goes into ${o.why==="rock"?r("a rock"):r("the fence")}.`,"wrong";let i=o.path.at(-1);if(at(i)!==at(a.plant)){let s=Math.abs(i[0]-a.plant[0])+Math.abs(i[1]-a.plant[1]);return t.wrongId="go",t.wrongSay=E(s,"The robot stopped {n} square away from the plant. Change the plan.","The robot stopped {n} squares away from the plant. Change the plan."),"wrong"}return e.watered=!0,t.sayNow=r("Splash! The plant flowers."),"right"}},drop(e,t,a,o){if(o==="plan")return this.act.add(e,t,a)},linger:e=>{var t;return Math.round(Math.max(.4,((((t=e.ran)==null?void 0:t.path.length)||1)-1)*.35)*1e3)+300},praise:e=>r`The robot followed your plan of ${e.plan.length} arrows to the plant.`};var Dg="#2e3a3f",Sr={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#5b8fd9",shape:"triangle"},yellow:{fill:"#f4c430",shape:"star"},green:{fill:"#6cbf6a",shape:"square"}},T0={circle:'<circle cx="20" cy="20" r="7" fill="#fff" opacity=".85"/>',triangle:'<path d="M20 11L29 27H11Z" fill="#fff" opacity=".85"/>',star:'<path d="M20 10L22.6 17H30L24 21.4L26.2 29L20 24.6L13.8 29L16 21.4L10 17H17.4Z" fill="#fff" opacity=".85"/>',square:'<rect x="13" y="13" width="14" height="14" fill="#fff" opacity=".85"/>'},wd=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="glass"><rect x="1" y="1" width="38" height="38" fill="${e?Sr[e].fill:"#e9f1f5"}"/>${e?T0[Sr[e].shape]:""}</svg>`;function Yg(e,t,a){let o=a.length,i=(n,d)=>{switch(e){case"stripes":return n%o;case"checks":return(n+d)%Math.min(2,o);case"diagonal":return(d-n+t*o)%o;case"frame":return Math.min(n,d,t-1-n,t-1-d)%o;case"cross":return n===d||n+d===t-1?0:1+(n+d)%Math.max(1,o-1);default:return(n*t+d)%o}},s=Array.from({length:t*t},(n,d)=>a[i(Math.floor(d/t),d%t)%o]);return new Set(s).size>1?s:Yg("checks",t,a)}var S0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M10 58V24Q10 6 32 6Q54 6 54 24V58Z" fill="#fff" stroke="${Dg}" stroke-width="3"/><rect x="14" y="24" width="17" height="15" fill="#e2675b"/><rect x="33" y="24" width="17" height="15" fill="#5b8fd9"/><rect x="14" y="41" width="17" height="15" fill="#f4c430"/><rect x="33" y="41" width="17" height="15" fill="#6cbf6a"/><path d="M32 6V58M10 40H54M10 24H54" stroke="${Dg}" stroke-width="3"/></svg>`,Vg={id:"mosaic",icon:S0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*89),c=(t.child.calm?0:R(t.child))+2,h=d.shuffle(Object.keys(Sr)).slice(0,c===2?2:c===3?3:4),g=Yg(n,c,h);return{target:n,n:c,want:g,pots:d.shuffle([...new Set(g)]),glass:Array(c*c).fill(null),held:null,bad:[],lit:!1}},say(e){return e.held?r`Paint the squares that are ${M(e.held)} on the card.`:e.glass.some(Boolean)?r("Copy the card. When the window matches, let the sun in."):r("Copy the card into the window: pick a paint, then tap a square. Then let the sun in.")},model(e){let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?r("The window matches the card. Let the sun in!"):r`Row ${Math.floor(t/e.n)+1}, square ${t%e.n+1} is ${M(e.want[t])} on the card.`},cue(e){if(e.lit)return"";let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?'[data-act="sun"]':e.held===e.want[t]?`[data-act="paint"][data-arg="${t}"]`:`[data-act="paintpot"][data-arg="${e.want[t]}"]`},view(e,t){return l`<div class="mos ${e.lit?"lit":""}">
      <div class="mos-card" role="img" aria-label="${r`The card: ${e.want.map(M).join(", ")}`}">
        <b>${r`Copy this`}</b>
        <span class="mos-grid small" style="--n:${e.n}">${e.want.map(a=>b(wd(a)))}</span>
      </div>
      <div class="mos-window">
        <span class="mos-grid big" style="--n:${e.n}">
          ${e.glass.map((a,o)=>l`<button
                class="mos-pane ${e.bad.includes(o)?"nope":""}"
                data-act="paint"
                data-arg="${o}"
                data-drop="w${o}"
                aria-label="${r`Row ${Math.floor(o/e.n)+1}, square ${o%e.n+1}: ${a?M(a):r("clear")}`}"
                ${e.lit?"disabled":""}
              >
                ${b(wd(a))}
              </button>`)}
        </span>
        <span class="mos-light" aria-hidden="true">
          ${e.lit?e.glass.map(a=>b(`<i style="background:${Sr[a].fill}"></i>`)):""}
        </span>
      </div>
      <div class="mos-tools">
        <div class="mos-pots" role="group" aria-label="${r`Paint pots`}">
          ${e.pots.map(a=>l`<button
                class="mos-pot ${e.held===a?"held":""}"
                data-act="paintpot"
                data-arg="${a}"
                data-drag="${a}"
                aria-pressed="${e.held===a?"true":"false"}"
                aria-label="${r`${M(a)} paint`}"
                ${e.lit?"disabled":""}
              >
                <span class="tok" aria-hidden="true">${b(wd(a))}</span><span>${M(a)}</span>
              </button>`)}
        </div>
        <button class="big-btn go mos-sun" data-act="sun" ${e.lit?"disabled":""}>
          ${r`☀️ Let the sun in`}
        </button>
      </div>
    </div>`},act:{paintpot(e,t,a){if(!(e.lit||!Sr[a]))return e.held=e.held===a?null:a,"say"},paint(e,t,a){if(!(e.lit||e.glass[+a]===void 0))return e.held?(e.glass[+a]=e.held,e.bad=e.bad.filter(o=>o!==+a),"step"):(t.sayNow=r("First pick a paint pot."),"step")},sun(e,t){if(e.lit)return;let a=e.glass.filter(o=>!o).length;return e.bad=e.want.map((o,i)=>e.glass[i]&&e.glass[i]!==o?i:-1).filter(o=>o>=0),a||e.bad.length?(t.wrongId="sun",t.wrongSay=e.bad.length?E(e.bad.length,"{n} square is not like the card. Look again.","{n} squares are not like the card. Look again."):E(a,"{n} square is still clear.","{n} squares are still clear."),"wrong"):(e.lit=!0,e.held=null,t.sayNow=r("The sun shines through your window!"),"right")}},drop(e,t,a,o){if(!(!/^w\d+$/.test(o)||!Sr[a]))return e.held=a,this.act.paint(e,t,o.slice(1))},linger:()=>700,praise:()=>r("Your window matches the card, square by square.")};var xa="#2e3a3f",_s=`<svg viewBox="0 0 64 44" aria-hidden="true" class="snail-svg"><path d="M4 38Q4 32 12 32H52Q60 32 60 38Q60 42 54 42H10Q4 42 4 38Z" fill="#9ccf7c" stroke="${xa}" stroke-width="2.5"/><circle cx="30" cy="22" r="15" fill="#f4b183" stroke="${xa}" stroke-width="2.5"/><path d="M30 22m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4" fill="none" stroke="${xa}" stroke-width="2"/><path d="M50 33L52 18M56 33L60 20" stroke="${xa}" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="17" r="2.6" fill="${xa}"/><circle cx="60" cy="19" r="2.6" fill="${xa}"/><path d="M52 37Q55 39 58 37" fill="none" stroke="${xa}" stroke-width="1.8" stroke-linecap="round"/></svg>`,Zg="🥬",M0=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="spin-dots">${[[],[[20,20]],[[12,20],[28,20]],[[10,28],[20,12],[30,28]]][e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="6" fill="${xa}"/>`).join("")}</svg>`;function z0(e){let t=5+e.int(30),a=21+e.int(25);return{start:t,cards:[a,100-t-a]}}var L0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="40" width="56" height="14" rx="3" fill="#fff" stroke="${xa}" stroke-width="3"/><path d="M18 40V54M32 40V54M46 40V54" stroke="${xa}" stroke-width="2.5"/><g transform="translate(6 10) scale(.62)">${_s.replace(/<\/?svg[^>]*>/g,"")}</g><text x="52" y="32" font-size="20" text-anchor="middle">🥬</text></svg>`,Gg={id:"snail",icon:L0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*97+String(n).length),p=R(t.child);if(p===2){let f=z0(d);return{target:n,mode:"line",step:p,start:f.start,pos:f.start,cards:f.cards,card:0,trail:[f.start]}}let c=p===0?10:20,h=p===0||t.child.calm?2:3,g=Array.from({length:c},()=>1+d.int(h));return{target:n,mode:"board",step:p,end:c,most:h,pos:0,spins:g,turn:0,spun:0,left:0}},say(e){return e.mode==="line"?r`The card says +${e.cards[e.card]}. From ${e.from??e.start}, jump by tens and step by ones, then stop where the snail lands.`:e.left?E(e.spun,"You spun {n}. Move the snail {n} square: count as you go.","You spun {n}. Move the snail {n} squares: count as you go."):e.pos?r("Spin again!"):r("Spin the spinner to see how far the snail goes.")},model(e){if(e.mode==="line"){let o=e.from??e.start,i=o+e.cards[e.card],s=Math.floor(e.cards[e.card]/10);return r("{from} + {add}: {tens} × 10, then {ones} × 1. The snail lands on {to}.",{from:o,add:e.cards[e.card],tens:s,ones:e.cards[e.card]%10,to:i})}if(!e.left)return r("Tap the spinner.");let t=Math.min(e.end,e.pos+e.left),a=Array.from({length:t-e.pos},(o,i)=>e.pos+i+1).join(", ");return r`The snail is on ${e.pos||r("the start")}. Count on: ${a}. It lands on ${t}.`},cue(e){if(e.mode==="line"){let t=(e.from??e.start)+e.cards[e.card];return e.pos===t?'[data-act="land"]':e.pos>t?'[data-act="hop"][data-arg="-1"]':t-e.pos>=10?'[data-act="hop"][data-arg="10"]':'[data-act="hop"][data-arg="1"]'}return e.left?`[data-act="square"][data-arg="${e.pos+1}"]`:'[data-act="spin"]'},view(e,t){if(e.mode==="line"){let s=e.from??e.start;return l`<div class="snail line ${e.pos===100?"ate":""}">
        <div
          class="snail-card ${t.wrongId==="land"?"nope":""}"
          role="img"
          aria-label="${r`Card: plus ${e.cards[e.card]}`}"
        >
          <span aria-hidden="true">🃏</span><b>+${e.cards[e.card]}</b
          ><small>${r`card ${e.card+1} of 2`}</small>
        </div>
        <div class="nl" role="img" aria-label="${r`Number line from 0 to 100. The snail is on ${e.pos}.`}">
          <span class="nl-bar" aria-hidden="true"></span>
          ${Array.from({length:11},(n,d)=>b(`<span class="nl-tick" style="left:${d*10}%"><i></i><b>${d*10}</b></span>`))}
          <span class="nl-from" style="left:${s}%" aria-hidden="true"></span>
          ${e.trail.slice(1).map((n,d)=>b(`<span class="nl-jump ${Math.abs(n-e.trail[d])>=10?"ten":"one"}" style="left:${Math.min(n,e.trail[d])}%;width:${Math.abs(n-e.trail[d])}%"></span>`))}
          <span class="nl-snail" style="left:${e.pos}%">${b(_s)}<b>${e.pos}</b></span>
          <span class="nl-food" aria-hidden="true">${Zg}</span>
        </div>
        <p class="nl-sum" aria-live="polite">${r`${s} → ${e.pos}: you went +${e.pos-s}`}</p>
        <div class="nl-tools">
          <button class="nl-btn" data-act="hop" data-arg="10" ${e.pos+10>100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">⤼</span></span
            >${r`Jump +10`}
          </button>
          <button class="nl-btn" data-act="hop" data-arg="1" ${e.pos>=100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↷</span></span
            >${r`Step +1`}
          </button>
          <button class="nl-btn back" data-act="hop" data-arg="-1" ${e.pos<=s?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↶</span></span
            >${r`Back −1`}
          </button>
          <button
            class="big-btn go nl-land"
            data-act="land"
            aria-label="${r`Stop here: the snail lands on ${e.pos}`}"
          >
            ${r`${b(N("🛑","sm"))}Stop here`}
          </button>
        </div>
      </div>`}let a=Array.from({length:e.end/10},(s,n)=>Array.from({length:10},(d,p)=>n*10+p+1)),o=e.pos>=e.end,i=s=>e.pos===s?b(`<span class="snail-me" data-drag="snail">${_s}</span>`):"";return l`<div class="snail board">
      <div class="snail-track" role="group" aria-label="${r`Number track from 1 to ${e.end}`}">
        <span class="snail-start" data-drop="s0">
          ${r`Start ${e.pos===0?b(`<span class="snail-me" data-drag="snail">${_s}</span>`):""}`}
        </span>
        ${a.map(s=>l`<div class="snail-row">
              ${s.map(n=>l`<button
                    class="snail-sq ${n<=e.pos?"been":""} ${n===e.end?"lettuce":""} ${n===e.end&&o?"ate":""} ${t.wrongId===n?"nope":""}"
                    data-act="square"
                    data-arg="${n}"
                    data-drop="s${n}"
                    aria-label="${n}${e.pos===n?r(": the snail is here"):""}${n===e.end?o?r(", eating the lettuce"):r(": the lettuce"):""}"
                    ${e.left?"":"disabled"}
                  >
                    <b>${n}</b>${n===e.end?b(`<span class="snail-food" aria-hidden="true">${Zg}</span>`):""}${i(n)}
                  </button>`)}
            </div>`)}
      </div>
      ${o?"":l`<button
            class="snail-spinner ${e.left?"used":""}"
            data-act="spin"
            aria-label="${e.left?r`The spinner shows ${e.spun}`:r("Spin the spinner")}"
            ${e.left?"disabled":""}
          >
            <span class="spin-face" aria-hidden="true">${b(M0(e.spun||0))}<b>${e.spun||"?"}</b></span>
            <span>${e.left?r`Move ${e.left}`:r("Spin")}</span>
          </button>`}
    </div>`},act:{spin(e){if(!(e.mode!=="board"||e.left||e.pos>=e.end))return e.spun=e.spins[e.turn%e.spins.length],e.turn++,e.left=e.spun,"say"},square(e,t,a){if(a=+a,e.mode!=="board"||!e.left)return;let o=Math.min(e.end,e.pos+e.left);if(a===e.pos+1||a===o){let i=a-e.pos;return e.pos=a,e.left-=i,e.pos>=e.end?(e.left=0,t.sayNow=r`${a}! The snail reached the lettuce. Munch!`,"right"):e.left>0?(t.sayNow=`${a}…`,"step"):(e.left=0,t.sayNow=`${a}!`,"step")}return t.wrongId=a,t.wrongSay=a<=e.pos?r("The snail only goes forward."):r`The snail is on ${e.pos||r("the start")} and moves ${e.left}: count on to ${o}, not ${a}.`,"wrong"},hop(e,t,a){if(a=+a,e.mode!=="line")return;let o=e.from??e.start;if(!(e.pos+a>100||e.pos+a<o))return e.pos+=a,a===-1?e.trail.pop():e.trail.push(e.pos),a===-1&&e.trail[e.trail.length-1]!==e.pos&&e.trail.push(e.pos),"step"},land(e,t){if(e.mode!=="line")return;let a=e.from??e.start,o=a+e.cards[e.card];return e.pos!==o?(t.wrongId="land",t.wrongSay=e.pos<o?r`You went +${e.pos-a}. The card says +${e.cards[e.card]}: keep going.`:r`You went +${e.pos-a}. That is too far: the card says +${e.cards[e.card]}.`,"wrong"):e.card===0?(e.card=1,e.from=e.pos,e.trail=[e.pos],t.sayNow=`${a} + ${e.cards[0]} = ${o}. Next card!`,"step"):(t.sayNow=`${a} + ${e.cards[1]} = 100. The snail reached the lettuce!`,"right")}},drop(e,t,a,o){if(!(a!=="snail"||!/^s\d+$/.test(o)))return this.act.square(e,t,o.slice(1))},linger:()=>600,praise:e=>e.mode==="line"?r("Two cards, and the snail landed exactly on 100. Tens first, then ones!"):r`The snail counted all the way to ${e.end}.`};var Ug="#2e3a3f",_g={cat:["c a t","h a t","m a t"],pan:["p a n","f a n","v a n"],hen:["h e n","p e n","t e n"],pin:["p i n","b i n","t i n"],bus:["b u s","b u g","m u g","h u g"],pen:["p i n","p a n","p e n","h e n"],ship:["sh i p","sh o p","ch o p","ch i p"],log:["l o g","d o g","d i g","p i g"],net:["n e t","n u t","h u t","h a t"],tap:["t a p _","t a p e","c a p e","c a p _"],cub:["c u b _","c u b e","t u b e","t u b _"],not:["n o t _","n o t e","n o s e","r o s e"],pail:["p ai l","n ai l","m ai l","s ai l"],coat:["c oa t","b oa t","g oa t","g oa l"]},xd={cat:"🐱",hat:"hat",mat:"mat",pan:"pan",fan:"fan",van:"🚐",hen:"🐔",pen:"pen",ten:"🔟",pin:"📌",bin:"bin",tin:"🥫",bus:"bus",bug:"🐛",mug:"mug",hug:"🫂",ship:"ship",shop:"🏪",chop:"🪓",chip:"🍟",log:"log",dog:"🐶",dig:"⛏️",pig:"🐷",net:"net",nut:"🥜",hut:"🛖",tap:"tap",tape:"tape",cape:"🦸",cap:"🧢",cub:"🐻",cube:"cube",tube:"🧴",tub:"tub",not:"🚫",note:"🎵",nose:"👃",rose:"rose",pail:"🪣",nail:"nail",mail:"✉️",sail:"sail",coat:"coat",boat:"boat",goat:"🐐",goal:"goal"},j0=["b","c","d","f","g","h","l","m","n","p","r","s","t","w","a","e","i","o","u"],A0=e=>e.split(" ").map(t=>t==="_"?"":t),Re=e=>e.join("");function yd(e,t){let a=e.map((o,i)=>o!==t[i]?i:-1).filter(o=>o>=0);return a.length===1?a[0]:-1}var I0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 54L32 8L50 54Z" fill="#7c5cbf" stroke="${Ug}" stroke-width="3"/><circle cx="32" cy="30" r="3" fill="#ffd166"/><circle cx="25" cy="44" r="2.5" fill="#ffd166"/><circle cx="40" cy="42" r="2.5" fill="#ffd166"/><path d="M8 54H56" stroke="${Ug}" stroke-width="3" stroke-linecap="round"/></svg>`,Xg={id:"wordchain",icon:I0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=(_g[n]||_g.cat).map(A0),p=T(i+o*61);return{target:n,chain:d,at:0,now:[...d[0]],held:null,tiles:Kg(d,0,p,t.child.calm),r:i+o}},say(e){let t=Re(e.chain[e.at+1]||[]);return t?e.held?e.held==="✕"?r("Which letter goes away?"):r`Where does “${e.held}” go?`:r`The wizard wants to make: ${t}. Which sound changes? Put the new letter in its place.`:r("The spell is finished!")},model(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=yd(t,a);return t[o]?a[o]?r`${Re(t)} becomes ${Re(a)}: change “${t[o]}” to “${a[o]}”.`:r`${Re(t)} becomes ${Re(a)}: take away the “${t[o]}”.`:r`${Re(t)} becomes ${Re(a)}: add “${a[o]}” at the end.`},cue(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=yd(t,a),i=a[o]||"✕";return e.held===i?`[data-act="slot"][data-arg="${o}"]`:`[data-act="letter"][data-arg="${i}"]`},view(e,t){let a=e.chain[e.at+1],o=!a;return l`<div class="chain">
      <div class="chain-stage">
        <div class="chain-now" role="img" aria-label="${r`Now: ${Re(e.now)}`}">
          <span class="chain-pic ${e.poof?"poof":""}">${b(N(xd[Re(e.now)],"chain-big"))}</span>
          <span class="chain-wizard" aria-hidden="true">🧙</span>
        </div>
        ${o?"":l`<div class="chain-next" role="img" aria-label="${r`Make: ${Re(a)}`}">
              <small>${r`Make`}</small>${b(N(xd[Re(a)],"lg"))}
            </div>`}
      </div>
      <div class="chain-word" role="group" aria-label="${r`The word: ${Re(e.now)}`}">
        ${e.now.map((i,s)=>l`<button
              class="chain-slot ${i?"":"empty"} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              data-act="slot"
              data-arg="${s}"
              data-drop="slot${s}"
              aria-label="${i?r`Letter ${i}`:r("Empty place at the end")}"
              ${o?"disabled":""}
            >
              ${i||"+"}
            </button>`)}
      </div>
      <div class="chain-trail" aria-label="${r`Words so far`}">
        ${e.chain.slice(0,e.at+1).map(i=>l`<span>${b(N(xd[Re(i)],"sm"))}${Re(i)}</span>`)}
      </div>
      <div class="chain-tiles" role="group" aria-label="${r`Letter tiles`}">
        ${e.tiles.map(i=>l`<button
              class="chain-tile ${e.held===i?"held":""} ${i==="✕"?"rub":""}"
              data-act="letter"
              data-arg="${i}"
              data-drag="${i}"
              aria-pressed="${e.held===i?"true":"false"}"
              aria-label="${i==="✕"?r("Rub out a letter"):r("Letter ")+i}"
              ${o?"disabled":""}
            >
              ${i==="✕"?"🧽":i}
            </button>`)}
      </div>
    </div>`},act:{letter(e,t,a){if(e.tiles.includes(a))return e.poof=!1,e.held=e.held===a?null:a,"say"},slot(e,t,a){a=+a;let o=e.chain[e.at],i=e.chain[e.at+1];if(!i||e.now[a]===void 0)return;if(!e.held)return t.sayNow=r("First pick a letter tile."),"step";let s=e.held==="✕"?"":e.held,n=e.now.map((d,p)=>p===a?s:d);if(e.held=null,Re(n)!==Re(i)){t.wrongId=a;let d=n.filter(Boolean).join("-");return t.wrongSay=Re(n)===Re(o)?r("That is the same word. Which sound is different?"):r`That makes “${d}”. The picture is ${Re(i)}: say it slowly.`,"wrong"}return e.at++,e.now=[...i],e.poof=!0,e.chain[e.at+1]?(e.tiles=Kg(e.chain,e.at,T(e.r+e.at*7),!1),t.sayNow=r`Poof! ${Re(i)}!`,"step"):(t.sayNow=r`Poof! ${Re(i)}!`,"right")}},drop(e,t,a,o){if(!(!/^slot\d$/.test(o)||!e.tiles.includes(a)))return e.held=a,this.act.slot(e,t,o.slice(4))},linger:()=>600,praise:e=>r`The spell worked: ${e.chain.map(Re).join(" → ")}.`};function Kg(e,t,a,o){let i=e[t],s=e[t+1],n=yd(i,s),d=s[n]||"✕",p=/^[aeiou]/.test(d)&&d.length<=2,c=a.shuffle(j0.filter(h=>h!==d&&h!==i[n]&&/^[aeiou]$/.test(h)===p)).slice(0,o?1:2);return(d==="✕"||!s[n])&&c.splice(0,1,"e"),d==="e"&&c.splice(0,1,"✕"),a.shuffle([...new Set([d,...c])])}var Ks="#2e3a3f",Ua={dog:"🐶",cat:"🐱",cow:"🐮",duck:"🦆",pig:"🐷",frog:"🐸",bear:"🐻",mouse:"🐭"},Li={sleeps:{pic:"😴",solo:!0},jumps:{pic:"⤴️",solo:!0},dances:{pic:"💃",solo:!0},sings:{pic:"🎵",solo:!0},chases:{pic:"🏃"},pushes:{pic:"👐"},tickles:{pic:"🪶"},hugs:{pic:"🤗"},splashes:{pic:"💦"},washes:{pic:"🧽"}},N0={doer:"animal",verb:"verb",getter:"animal"};function Xs(e,t){let a=La(e.doer,{place:"doer",turned:t}),o=La(e.verb,{place:"verb",turned:t,getter:e.getter});if(!e.getter)return Jg(r`The ${a} ${o}.`);let i=La(e.getter,{place:"getter",turned:t});return Jg(t?r`The ${i} is ${o} by the ${a}.`:r`The ${a} ${o} the ${i}.`)}var Jg=e=>e[0].toUpperCase()+e.slice(1);function C0(e,t){let a={};for(let[o,i]of t.entries()){if(mi(i))continue;let s=e[o];if(!s)return null;if((Ua[s]?"animal":"verb")!==N0[i])return{bad:o};a[i]=s}return a}var O0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10H58V18Q46 24 32 18Q18 24 6 18Z" fill="#c0392b" stroke="${Ks}" stroke-width="3"/><rect x="6" y="40" width="52" height="14" rx="3" fill="#8a5d3b" stroke="${Ks}" stroke-width="3"/><ellipse cx="22" cy="34" rx="9" ry="7" fill="#f4a259" stroke="${Ks}" stroke-width="2.5"/><path d="M36 28L46 28L50 34L46 40L36 40L32 34Z" fill="#6cbf6a" stroke="${Ks}" stroke-width="2.5"/></svg>`,tf={id:"puppets",icon:O0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*43),p=R(t.child),c=p===0,h=Object.keys(Li).filter(ke=>!!Li[ke].solo===c),g=h.includes(n)?n:d.pick(h),[f,u,m]=d.shuffle(Object.keys(Ua)),w=p===2&&o%2===0,v=c?{doer:f,verb:g}:{doer:f,verb:g,getter:u},A=d.pick(h.filter(ke=>ke!==g)),be=c?[f,u,g,A]:[f,u,g,A,...p===2&&!t.child.calm?[m]:[]],_=Wh(c,w);return{target:n,step:p,solo:c,passive:w,want:v,places:_,slots:_.map(()=>null),cards:d.shuffle(be),held:null,played:null}},say(e){return e.held?r`Where does “${Mr(e,e.held)}” go?`:e.passive?r`Make the sentence for the picture. It starts with the ${Mr(e,e.want.getter,"getter")}, the one it happens to. Then press Show.`:r("Put the word cards in the places to tell what is in the picture. Then press Show: the puppets do what your sentence says.")},model(e){return r`The sentence is: “${Xs(e.want,e.passive)}”`},cue(e){let t=e.places.map(o=>mi(o)?null:e.want[o]),a=t.findIndex((o,i)=>o&&e.slots[i]!==o);return a<0?'[data-act="show"]':e.slots[a]&&!e.held?`[data-act="place"][data-arg="${a}"]`:e.held===t[a]?`[data-act="place"][data-arg="${a}"]`:`[data-act="card"][data-arg="${t[a]}"]`},view(e,t){let a=e.played,o=(s,n)=>{let d=a&&a.ok!==void 0?a:null,p=d?d.doer===s?`doer act-${d.verb}`:d.getter===s?`getter act-${d.verb}`:"":"";return b(`<span class="puppet ${p}" aria-hidden="true"><i>${Ua[s]}</i>${d&&d.doer===s?`<b>${Li[d.verb].pic}</b>`:""}</span>`)},i=a&&a.ok!==void 0?[a.doer,a.getter].filter(Boolean):[];return l`<div class="pup">
      <div class="pup-top">
        <div class="pup-picture" role="img" aria-label="${r`The picture: ${Xs(e.want,!1)}`}">
          <small>${r`Picture`}</small>
          <span class="pup-scene"
            ><i>${Ua[e.want.doer]}</i><b>${Li[e.want.verb].pic}</b>${e.want.getter?b(`<span class="pup-arrow">→</span><i>${Ua[e.want.getter]}</i>`):""}</span
          >
        </div>
        <div
          class="pup-theatre ${a!=null&&a.ok?"bravo":""}"
          role="img"
          aria-label="${a?r("The puppets show: ")+a.text:r("The puppet theatre")}"
        >
          <span class="pup-curtain" aria-hidden="true"></span>
          <span class="pup-floor"
            >${i.length?i.map(s=>o(s)):l`<em>${r`Build a sentence, then press Show`}</em>`}</span
          >
          ${a?l`<span class="pup-says">${Gl(a.text)}</span>`:""}
        </div>
      </div>
      <div class="pup-sentence" role="group" aria-label="${r`The sentence`}">
        ${e.places.map((s,n)=>mi(s)?l`<span class="pup-fixed">${Bh(s)}</span>`:l`<button
                class="pup-slot ${s} ${e.slots[n]?"has":""} ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
                data-act="place"
                data-arg="${n}"
                data-drop="w${n}"
                aria-label="${s==="verb"?r("Doing word"):s==="doer"?r("Who does it"):r("Who it happens to")}${e.slots[n]?": "+Mr(e,e.slots[n],s):""}"
              >
                ${e.slots[n]?ef(e,e.slots[n],s):l`<small
                      >${s==="verb"?r("doing"):s==="doer"?r("who does it"):r("who gets it")}</small
                    >`}
              </button>`)}
      </div>
      <div class="pup-cards" role="group" aria-label="${r`Word cards`}">
        ${e.cards.map(s=>l`<button
              ${fe(e.slots.includes(s),"card")}
              class="pup-card ${Ua[s]?"animal":"verb"} ${e.held===s?"held":""}"
              data-act="card"
              data-arg="${s}"
              data-drag="${s}"
              aria-pressed="${e.held===s?"true":"false"}"
            >
              ${ef(e,s)} ${Te(e.slots.includes(s))}
            </button>`)}
        <button class="big-btn go pup-show" data-act="show">${r`▶ Show`}</button>
      </div>
    </div>`},undo(e){if(e.held)return["card",e.held];let t=(e.moves||[]).filter(a=>e.slots[a]).at(-1);return t===void 0?null:["place",t]},act:{card(e,t,a){if(!(!e.cards.includes(a)||e.slots.includes(a)))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(a=+a,!(!e.places[a]||mi(e.places[a])))return e.played=null,e.held?(e.slots[a]=e.held,e.moves=[...(e.moves||[]).filter(o=>o!==a),a],e.held=null,"step"):e.slots[a]?(e.slots[a]=null,e.moves=(e.moves||[]).filter(o=>o!==a),"step"):(t.sayNow=r("First pick a word card."),"step")},show(e,t){let a=C0(e.slots,e.places);if(!a)return t.sayNow=r("Fill every place first."),"step";if(a.bad!==void 0)return t.wrongId=a.bad,t.wrongSay=Ua[e.slots[a.bad]]?r`“${Mr(e,e.slots[a.bad])}” is a who card. The green place needs a doing word.`:r`“${Mr(e,e.slots[a.bad])}” is a doing word: it goes in the green place.`,"wrong";let o=Xs(a,e.passive),i=a.doer===e.want.doer&&a.verb===e.want.verb&&(e.solo||a.getter===e.want.getter);return e.played={...a,ok:i,text:o},i?(t.sayNow=Gl(o),"right"):(t.wrongId="show",t.wrongSay=a.verb!==e.want.verb?r`The puppets did it: ${o} In the picture the ${La(e.want.doer)} ${La(e.want.verb)}.`:r`The puppets did it: ${o} In the picture the ${La(e.want.doer)} is the one who ${La(e.want.verb)}.`,"wrong")}},drop(e,t,a,o){if(!(!/^w\d$/.test(o)||!e.cards.includes(a)))return e.slots=e.slots.map(i=>i===a?null:i),e.held=a,this.act.place(e,t,o.slice(1))},linger:()=>1200,praise:e=>r`The puppets did just what your sentence said: ${Xs(e.want,e.passive)}`};function Mr(e,t,a){let o=a?e.slots[e.places.indexOf("getter")]:"";return La(t,{place:a,turned:e.passive,getter:o})}function ef(e,t,a){return b(`<span class="tok" aria-hidden="true"><span class="tok-emoji">${Ua[t]||Li[t].pic}</span></span><span>${Mr(e,t,a)}</span>`)}var _a="#2e3a3f",ji=[{id:"red",name:"red box",fill:"#e2675b",mark:"circle"},{id:"blue",name:"blue box",fill:"#5b8fd9",mark:"triangle"},{id:"basket",name:"basket",fill:"#c98d4a",mark:"weave"}];y(ji,"*");var af=[["ball","ball"],["toy-car","car"],["cookie","cookie"]],kd={places:{red:"red crate",blue:"blue crate"},things:[["headphones","headphones"],["water-bottle","water bottle"],["sketchbook","sketchbook"]]};y(kd,"*");var P0={circle:'<circle cx="40" cy="58" r="7" fill="#fff" opacity=".9"/>',triangle:'<path d="M40 50L48 64H32Z" fill="#fff" opacity=".9"/>',weave:'<path d="M16 52H64M16 62H64M28 44V72M40 44V72M52 44V72" stroke="#8a5d3b" stroke-width="2.5"/>'},Js=e=>{if(!e.length)return null;let t=e.filter(a=>a.seen);return t.length?t[t.length-1].to:e[0].from},H0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="36" width="22" height="20" fill="#e2675b" stroke="${_a}" stroke-width="3"/><rect x="36" y="36" width="22" height="20" fill="#5b8fd9" stroke="${_a}" stroke-width="3"/><ellipse cx="40" cy="16" rx="18" ry="11" fill="#fff" stroke="${_a}" stroke-width="3"/><circle cx="24" cy="31" r="3" fill="#fff" stroke="${_a}" stroke-width="2"/><rect x="33" y="11" width="12" height="9" fill="#e2675b" stroke="${_a}" stroke-width="2"/></svg>`;function of(e,t,a){return`<svg viewBox="0 0 80 84" aria-hidden="true" class="tl-box-svg"><path d="M12 36H68V78H12Z" fill="${rf(e.fill)}" stroke="${_a}" stroke-width="3"/>${t?`<image class="tl-in" href="${t}" x="18" y="4" width="44" height="44"/>`:""}<path d="M10 40H70V80H10Z" fill="${e.fill}" stroke="${_a}" stroke-width="3"/>${P0[e.mark]}${a?"":`<path d="M8 30H72V40H8Z" fill="${rf(e.fill)}" stroke="${_a}" stroke-width="3"/>`}</svg>`}var rf=e=>e==="#e2675b"?"#b94d43":e==="#5b8fd9"?"#3f6fb6":"#a2703a",nf={id:"teddylook",icon:H0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){let d=L(t,a,e,o,i,s.bag);s.bag.push(d);let p=T(i+o*31),c=R(t.child),h=c===0||t.child.calm?2:3,g=ji.slice(0,h).map(A=>A.id),f=p.pick(g),u=c===2,m=(u?kd.things:af)[(o+i)%af.length],w=I.find(A=>A.name===n)||I.find(A=>A.id==="leo"),v=["away","peek","twice"].includes(d)?d:"away";return{target:d,step:c,room:u?"club":"playroom",kid:u?w.id:"",kind:v==="twice"&&h<3?"away":v,places:g,toy:m,at:f,moves:[],teddy:v==="away"?"out":"window",phase:"move",held:!1,guess:null,looked:null}},say(e){let t=M(e.toy[1]),a=ut(e,e.at),o=Ee(e);if(e.phase==="move"){let i=e.teddy==="window",s=!e.moves.length;if(e.held)return r`Where will you put ${sf(e)} ${t}?`;let n=Dt(e)?r`${o} put the ${t} in the ${a} and went to lunch. `:r`Teddy put his ${t} in the ${a} and went out to play. `;return r`${s?n:""}${i?r`${o} is watching through the window! `:r`${o} cannot see. `}Move the ${t} to another place.`}return e.phase==="think"?r`${o} is back. Where will ${o} look for ${Dt(e)?r("the {toy}",{toy:t}):r("his {toy}",{toy:t})} first? Put the thought bubble on a place.`:e.phase==="help"?r`${o} cannot find ${Dt(e)?r("the {toy}",{toy:t}):r("his {toy}",{toy:t})}. Show ${o} where it is.`:""},model(e){let t=Js(e.moves),a=Ee(e);if(e.phase==="move")return r`Tap the ${ut(e,e.at)} to pick up the ${M(e.toy[1])}, then tap another place.`;let o=e.moves.some(i=>i.seen);return e.phase==="think"?t===e.at?r`${a} saw you put it in the ${ut(e,t)}. ${a} knows it is there.`:r`${a} last saw the ${M(e.toy[1])} in the ${ut(e,t)}${o?"":r`: ${a} did not see you move it`}. ${a} thinks it is still there.`:r`The ${M(e.toy[1])} is in the ${ut(e,e.at)}.`},cue(e){return e.phase==="move"?e.held?`[data-act="spot"][data-arg="${e.places.find(a=>a!==e.at)}"]`:`[data-act="spot"][data-arg="${e.at}"]`:e.phase==="think"?`[data-act="spot"][data-arg="${Js(e.moves)}"]`:e.phase==="help"?`[data-act="spot"][data-arg="${e.at}"]`:""},view(e,t){var c;let a=((c=N(e.toy[0]).match(/src="([^"]+)"/))==null?void 0:c[1])||"",o=e.looked?Js(e.moves):null,i=e.phase==="think"?"room":e.looked&&e.phase!=="found"?"at-"+e.looked:e.phase==="found"?"at-"+e.at:e.teddy,s=e.looked?o:e.guess,n=Dt(e)&&I.find(h=>h.id===e.kid),d=n?q(n,"happy","","8-12").replace('class="kid-art','class="tl-kid kid-art'):N("teddy-bear","tl-bear"),p=n?Qa(n,"8-12","tl-peek-kid"):N("teddy-bear","tl-peek");return l`<div class="tl ${n?"tl-club":""}">
      <div class="tl-room" style="--n:${e.places.length}">
        <div class="tl-wall" aria-hidden="true">
          <span class="tl-window ${e.teddy==="window"&&e.phase==="move"?"watching":""}">
            ${e.teddy==="window"&&e.phase==="move"?b(p):""}
          </span>
          <span class="tl-door ${e.teddy==="out"&&e.phase==="move"?"shut":""}"></span>
        </div>
        <div class="tl-floor">
          ${e.places.map((h,g)=>{let f=ji.find(v=>v.id===h),u=e.at===h,m=e.looked===h||e.phase==="found"&&u,w=u&&e.phase==="move";return l`<button
              class="tl-spot ${t.wrongId===h?"nope":""} ${e.held&&!u?"ready":""} ${w&&e.held?"lifted":""}"
              data-act="spot"
              data-arg="${h}"
              data-drop="p-${h}"
              ${w?b('data-drag="toy"'):""}
              style="--i:${g}"
              aria-label="${ut(e,h)}${w?r`: ${sf(e)} ${M(e.toy[1])} is in it. Tap to pick it up.`:""}"
            >
              ${b(of(f,u&&(m||e.phase==="move")?a:"",m||e.phase==="move"))}
              <span>${ut(e,h)}</span>
            </button>`})}
        </div>
        <span class="tl-teddy ${i}" style="--n:${e.places.length}" aria-hidden="true">
          ${b(d)}
          ${s?b(`<span class="tl-bubble ${e.looked?"his":""}"><i></i>${of(ji.find(h=>h.id===s),"",!1)}</span>`):""}
          ${e.phase==="found"?b('<b class="tl-yay">😊</b>'):e.looked?b('<b class="tl-yay">😮</b>'):""}
        </span>
      </div>
    </div>`},act:{spot(e,t,a){if(e.places.includes(a)){if(e.phase==="move"){if(a===e.at)return e.held=!e.held,"say";if(!e.held)return t.sayNow=r`First pick up the ${M(e.toy[1])}: tap the ${ut(e,e.at)}.`,"step";let o=e.teddy==="window";return e.moves.push({from:e.at,to:a,seen:o}),e.at=a,e.held=!1,e.kind==="twice"&&e.moves.length===1?(e.teddy="out",t.sayNow=Dt(e)?r`${Ee(e)} saw that. Now ${Ee(e)} goes to the lunch hall and cannot see any more. Move the ${M(e.toy[1])} again.`:r`Teddy saw that. Now Teddy goes to the swings: he cannot see any more. Move the ${M(e.toy[1])} again.`,"step"):(e.phase="think",t.sayNow=Dt(e)?o?r`${Ee(e)} saw where you put it. Here comes ${Ee(e)}!`:r`Shh! Here comes ${Ee(e)}.`:o?r("Teddy saw where you put it. Here he comes!"):r("Shh! Here comes Teddy."),"step")}if(e.phase==="think"){let o=Js(e.moves);return e.guess=a,e.looked=o,o===e.at?a===o?(e.phase="found",t.sayNow=Dt(e)?r`Yes! ${Ee(e)} saw you move it, so ${Ee(e)} knows where it is.`:r`Yes! Teddy saw you move it, so he knows where it is.`,"right"):(e.guess=null,e.looked=null,t.wrongId=a,t.wrongSay=Dt(e)?r`${Ee(e)} was watching through the window and saw you put it in the ${ut(e,o)}. Seeing means knowing.`:r`Teddy was watching through the window: he saw you put it in the ${ut(e,o)}. Seeing means knowing.`,"wrong"):(e.phase="help",a===o?(t.sayNow=Dt(e)?r`Yes! ${Ee(e)} thinks it is still in the ${ut(e,o)}: ${Ee(e)} did not see you move it. Now show ${Ee(e)} where it is.`:r`Yes! Teddy thinks it is still in the ${ut(e,o)}: he did not see you move it. Now show him where it is.`,"step"):(t.wrongId=a,t.wrongSay=Dt(e)?r`${Ee(e)} looked in the ${ut(e,o)}, the last place ${Ee(e)} saw it. ${Ee(e)} did not see you move it.`:r`Teddy looked in the ${ut(e,o)}, where he last saw it. He did not see you move it.`,"wrong"))}if(e.phase==="help")return a!==e.at?(t.wrongId=a,t.wrongSay=r`Not there: you put it in the ${ut(e,e.at)}.`,"wrong"):(e.phase="found",t.sayNow=r`There it is! Thank you for showing ${Ee(e)}.`,"right")}}},drop(e,t,a,o){if(!(a!=="toy"||!/^p-/.test(o)||e.phase!=="move"))return e.held=!0,this.act.spot(e,t,o.slice(2))},linger:()=>900,praise:e=>e.moves.some(t=>!t.seen)?r`${Ee(e)} did not see it move, so ${Ee(e)} thought it was still in the old place. You worked out what ${Ee(e)} thought!`:r`${Ee(e)} saw where it went, so ${Ee(e)} knew. Seeing means knowing!`},Dt=e=>e.room==="club",Ee=e=>{var t;return Dt(e)?((t=I.find(a=>a.id===e.kid))==null?void 0:t.name)||"Leo":r("Teddy")},sf=e=>r`${Ee(e)}’s`;function ut(e,t){var a;return Dt(e)&&t!=="basket"?kd.places[t]||t:((a=ji.find(o=>o.id===t))==null?void 0:a.name)||t}var lf="#2e3a3f",ia={dog:{pic:"🐶",fear:"big dogs",goal:"stroke a calm dog",steps:[["🖼️","Look at a dog picture"],["🔭","Watch a dog far away"],["🚶","Walk past a dog on a lead"],["🧍","Stand near a calm dog"],["✋","Stroke a calm dog"]]},dark:{pic:"🌙",fear:"the dark",goal:"sleep with the light off",steps:[["💡","Big light on, door open"],["🚪","Big light off, hall light on"],["🌛","Only the night-light on"],["🔦","Light off, torch in hand"],["🌑","Light off, torch away"]]},dryer:{pic:"🔊",fear:"the loud hand dryer",goal:"use the hand dryer",steps:[["🚪","Watch it from the door"],["👀","Watch a grown-up use it"],["🧍","Stand next to it while it blows"],["🙉","Use it with ears covered"],["💨","Use it with ears open"]]},water:{pic:"🏊",fear:"water on my face",goal:"put my face in the water",steps:[["🦶","Dip my feet in"],["🤲","Splash my hands"],["💧","Pour a cup on my arm"],["😮","Wet my chin and cheeks"],["🤿","Put my face in the water"]]},food:{pic:"🥦",fear:"trying new food",goal:"take a bite of broccoli",steps:[["👀","Have it on the table"],["🍽️","Have it on my plate"],["👃","Smell it"],["👅","Lick it"],["🦷","Take a tiny bite"]]},class:{pic:"🗣️",fear:"talking in class",goal:"read a sentence aloud in class",steps:[["🙂","Say hi to one friend"],["👋","Say hello to the teacher"],["✋","Answer one easy question"],["👥","Talk in a small group"],["📖","Read a sentence to the class"]]}};y(ia,"*");function W0(e,t){let a=ia[e].steps;return t>=a.length?a.map((o,i)=>i):t===3?[0,2,4]:[0,1,3,4]}var So=e=>I.find(t=>t.id===e),df=(e,t)=>q(So(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),B0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 60V6M46 60V6" stroke="${lf}" stroke-width="4" stroke-linecap="round"/><path d="M18 50H46M18 36H46M18 22H46" stroke="#f4a259" stroke-width="5" stroke-linecap="round"/><path d="M32 4L35 10L42 10L36 14L38 21L32 17L26 21L28 14L22 10L29 10Z" fill="#ffd166" stroke="${lf}" stroke-width="2"/></svg>`,pf={id:"brave",icon:B0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*53),p=R(t.child),c=t.child.calm?3:[3,4,5][p],h=ia[n]?n:"dog",g=W0(h,c);return{target:n,fear:h,friend:d.pick(I).id,order:g,rungs:g.map(()=>null),cards:d.shuffle([...g]),held:null,climbing:!1,on:-1,worry:0,calm:!1}},say(e){let t=ia[e.fear],a=So(e.friend).name;return e.climbing?e.on<0?r`Ladder ready! Help ${a} climb onto the first rung.`:e.calm?e.on===e.order.length-1?"":r`The worry went down. Help ${a} up to the next rung.`:r`${a} is on a brave step. Help ${a} stay and breathe until the worry gets smaller.`:e.held!==null?r("Which rung does this step go on? Small steps at the bottom."):r`${a} is scared of ${t.fear} and wants to ${t.goal}. Build a brave ladder: the smallest step at the bottom, the biggest at the top.`},model(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":r`Rung ${t+1} from the bottom: “${ia[e.fear].steps[e.order[t]][1]}”.`}return e.on>=0&&!e.calm?r("Tap “Stay and breathe”."):r`Move ${So(e.friend).name} up one rung.`},cue(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":e.rungs[t]!==null&&e.held===null?`[data-act="rung"][data-arg="${t}"]`:e.held===e.order[t]?`[data-act="rung"][data-arg="${t}"]`:`[data-act="step"][data-arg="${e.order[t]}"]`}return e.on>=0&&!e.calm?'[data-act="breathe"]':'[data-act="climb"]'},view(e,t){let a=ia[e.fear],o=So(e.friend).name,i=e.on===e.order.length-1&&e.calm,s=i?"happy":e.on>=0&&!e.calm?"scared":"happy",n=e.on<0?0:e.calm?1:Math.min(5,2+e.on);return l`<div class="brave">
      <div class="brave-left">
        <div class="brave-goal" role="img" aria-label="${r`${o} wants to ${a.goal}`}">
          ${b(N(a.pic,"sm"))}<span>${r`Goal: ${a.goal}`}</span>
        </div>
        <div
          class="brave-meter"
          role="img"
          aria-label="${r`Worry meter: ${[r("none"),r("tiny"),r("small"),r("medium"),r("big"),r("very big")][n]}`}"
        >
          <span class="brave-fill" style="--lv:${n}"></span><b>${r`Worry`}</b>
        </div>
        ${e.climbing?l`<button
              class="big-btn go brave-breathe"
              data-act="breathe"
              ${e.on<0||e.calm?"disabled":""}
            >
              ${r`${b(N("🌬️","sm"))}Stay and breathe`}
            </button>`:""}
      </div>
      <div class="brave-ladder" role="group" aria-label="${r`The brave ladder, bottom rung first`}">
        ${e.rungs.map((d,p)=>({c:d,i:p})).reverse().map(({c:d,i:p})=>l`<div class="brave-rungrow">
                <button
                  class="brave-rung ${d!==null?"has":""} ${t.wrongId===p?"nope":""} ${e.on===p?"here":""} ${e.on>p?"done":""}"
                  data-act="rung"
                  data-arg="${p}"
                  data-drop="r${p}"
                  aria-label="${r`Rung ${p+1}${d!==null?": "+a.steps[d][1]:r(": empty")}${e.on===p?r`. ${o} is here.`:""}`}"
                  ${e.climbing?"disabled":""}
                >
                  ${d!==null?b(`${N(a.steps[d][0],"sm")}<span>${a.steps[d][1]}</span>`):l`<small>${r`rung ${p+1}`}</small>`}
                </button>
                ${e.on===p?b(`<span class="brave-kid ${e.calm?"calm":""}" data-drag="kid" aria-hidden="true">${df(e.friend,s)}</span>`):""}
              </div>`)}
        <div class="brave-ground">
          ${e.on<0?b(`<span class="brave-kid" data-drag="kid" aria-hidden="true">${df(e.friend,e.climbing?"happy":"sad")}</span>`):""}
          ${e.climbing&&!i?l`<button class="brave-climb" data-act="climb" ${e.on>=0&&!e.calm?"disabled":""}>
                ${b(N("ladder","sm"))}<span
                  >${e.on<0?r`Help ${o} onto rung 1`:r`Move ${o} up`}</span
                >
              </button>`:""}
        </div>
      </div>
      ${e.climbing?"":l`<div class="brave-cards" role="group" aria-label="${r`Brave steps`}">
            ${e.cards.map(d=>l`<button
                  ${fe(e.rungs.includes(d),"card")}
                  class="brave-card ${e.held===d?"held":""}"
                  data-act="step"
                  data-arg="${d}"
                  data-drag="c${d}"
                  aria-pressed="${e.held===d?"true":"false"}"
                >
                  ${b(N(a.steps[d][0],"sm"))}<span>${a.steps[d][1]}</span> ${Te(e.rungs.includes(d))}
                </button>`)}
          </div>`}
    </div>`},act:{step(e,t,a){if(a=+a,!(e.climbing||!e.order.includes(a)||e.rungs.includes(a)))return e.held=e.held===a?null:a,"say"},rung(e,t,a){if(a=+a,e.climbing||e.rungs[a]===void 0)return;if(e.held===null)return e.rungs[a]!==null?(e.rungs[a]=null,"step"):(t.sayNow=r("First pick a step card."),"step");let o=ia[e.fear],i=e.rungs.slice(0,a).filter(p=>p!==null),s=e.rungs.slice(a+1).filter(p=>p!==null),n=i.find(p=>p>e.held),d=s.find(p=>p<e.held);if(n!==void 0||d!==void 0||e.held!==e.order[a]){t.wrongId=a;let p=e.order.indexOf(e.held);return t.wrongSay=p>a?r`“${o.steps[e.held][1]}” is a bigger step. It goes higher up the ladder.`:r`“${o.steps[e.held][1]}” is a smaller step. It goes lower down.`,e.held=null,"wrong"}return e.rungs[a]=e.held,e.held=null,e.rungs.every((p,c)=>p===e.order[c])&&(e.climbing=!0,t.sayNow=r("The brave ladder is ready!")),"step"},climb(e,t){if(!(!e.climbing||e.on>=0&&!e.calm||e.on>=e.order.length-1))return e.on++,e.calm=!1,t.sayNow=r`${So(e.friend).name}: “${ia[e.fear].steps[e.order[e.on]][1]}. I feel worried.”`,"step"},breathe(e,t){return!e.climbing||e.on<0||e.calm?void 0:(e.calm=!0,e.on===e.order.length-1?(t.sayNow=r`${So(e.friend).name} did it: ${ia[e.fear].goal}! The worry went down by staying.`,"right"):(t.sayNow=r("Breathe in… and out. The worry is getting smaller."),"step"))}},drop(e,t,a,o){if(a==="kid")return this.act.climb(e,t);if(!(!/^c\d$/.test(a)||!/^r\d$/.test(o)))return e.held=+a.slice(1),this.act.rung(e,t,o.slice(1))},linger:()=>800,praise:e=>r`Step by step, ${So(e.friend).name} climbed the brave ladder.`};var Mo="#2e3a3f",en=[{colour:"red",shape:"star",fill:"#e2675b"},{colour:"blue",shape:"moon",fill:"#5b8fd9"}],cf={star:"M20 6L24 15L34 16L26.5 22.5L29 32L20 27L11 32L13.5 22.5L6 16L16 15Z",moon:"M26 6A14 14 0 1 0 26 34A11 11 0 1 1 26 6Z"},E0={red:"#e2675b",blue:"#5b8fd9"},$d=(e,t=40)=>`<svg viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="5" fill="#f3e1c2" stroke="${e.gold?"#d4a017":Mo}" stroke-width="${e.gold?5:2.5}"/><path d="${cf[e.shape]}" fill="${E0[e.colour]}" stroke="${Mo}" stroke-width="1.5"/></svg>`;function vd(e,t){let a=t==="border"?e.gold?"shape":"colour":t;return en.findIndex(o=>o[a]===e[a])}function R0(e,t,a){let o=t==="colour"?"shape":"colour";if(e===2)return Array(a).fill("border");if(e===1){let i=Math.ceil(a/3);return Array.from({length:a},(s,n)=>n<i?t:n<2*i?o:t)}return Array.from({length:a},(i,s)=>s<a/2?t:o)}var Q0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="52" height="16" rx="4" fill="#fff8d6" stroke="${Mo}" stroke-width="3"/><path d="M16 12L18 16L22 16.5L19 19L20 23L16 21L12 23L13 19L10 16.5L14 16Z" fill="#e2675b"/><path d="M44 11A5 5 0 1 0 44 21A4 4 0 1 1 44 11Z" fill="#5b8fd9"/><path d="M8 34H28L26 58H10Z" fill="#e2675b" stroke="${Mo}" stroke-width="3"/><path d="M36 34H56L54 58H38Z" fill="#5b8fd9" stroke="${Mo}" stroke-width="3"/></svg>`,hf={id:"sorter",icon:Q0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*67),p=R(t.child),c=t.child.calm?6:[6,9,8][p],h=n==="shape"?"shape":"colour",g=Array.from({length:c},(f,u)=>{let m=d.pick(["red","blue"]),v=u%4===3?m==="red"?"star":"moon":m==="red"?"moon":"star";return{colour:m,shape:v,gold:p===2&&d.int(2)===1}});return p===2&&!g.some(f=>f.gold)&&(g[1].gold=!0),{target:n,step:p,parcels:g,rule:R0(p,h,c),at:0,bags:[[],[]],held:!1,switched:!1}},say(e){if(e.at>=e.parcels.length)return"";let t=e.rule[e.at];if(t==="border")return r("Gold border: sort by SHAPE. No gold border: sort by COLOUR. Post the first parcel.");let a=e.at>0&&e.rule[e.at-1]!==t;return r`${a?r("Ding! The sign changed. "):""}Sort by ${M(t).toUpperCase()}. Post the first parcel in the right bag.`},model(e){let t=e.parcels[e.at];if(!t)return"";let a=e.rule[e.at]==="border"?t.gold?"shape":"colour":e.rule[e.at],o=en[vd(t,e.rule[e.at])];return r`${e.rule[e.at]==="border"?t.gold?r("It has a gold border, so shape. "):r("No gold border, so colour. "):""}${a==="colour"?r("This parcel is {colour}",{colour:M(t.colour)}):r("This parcel is a {shape}",{shape:M(t.shape)})}: ${r("the {colour} {shape} bag.",{colour:M(o.colour),shape:M(o.shape)})}`},cue(e){let t=e.parcels[e.at];return t?e.held?`[data-act="bag"][data-arg="${vd(t,e.rule[e.at])}"]`:'[data-act="parcel"]':""},view(e,t){let a=e.parcels[e.at],o=e.rule[Math.min(e.at,e.rule.length-1)],i=!a;return l`<div class="post ${i?"gone":""}">
      <div
        class="post-sign ${e.flash?"flash":""}"
        role="status"
        aria-label="${r`The sign: ${o==="border"?r("gold border by shape, others by colour"):o==="colour"?r("sort by colour"):r("sort by shape")}`}"
      >
        ${o==="border"?l`<span class="post-rule"><i class="gold-chip"></i>➜ 🔷 ${r("shape")}</span
              ><span class="post-rule"><i class="plain-chip"></i>➜ 🎨 ${r("colour")}</span>`:o==="colour"?l`<span class="post-rule big">${r("🎨 Sort by COLOUR")}</span>`:l`<span class="post-rule big">${r("🔷 Sort by SHAPE")}</span>`}
      </div>
      <div class="post-belt" aria-label="${r`${e.parcels.length-e.at} parcels to post`}">
        ${e.parcels.slice(e.at,e.at+4).map((s,n)=>n===0?l`<button
                  class="post-parcel first ${e.held?"held":""}"
                  data-act="parcel"
                  data-drag="parcel"
                  aria-pressed="${e.held?"true":"false"}"
                  aria-label="${r`Parcel: ${M(s.colour)} ${M(s.shape)}${s.gold?r(", gold border"):""}`}"
                >
                  ${b($d(s,64))}<span>${M(s.colour)} ${M(s.shape)}</span>
                </button>`:b(`<span class="post-parcel wait" aria-hidden="true">${$d(s,34)}</span>`))}
        <span class="post-left">${r`${e.parcels.length-e.at} left`}</span>
      </div>
      <div class="post-bags">
        ${en.map((s,n)=>l`<button
              class="post-bag ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
              data-act="bag"
              data-arg="${n}"
              data-drop="bag${n}"
              aria-label="${r`The ${M(s.colour)} ${M(s.shape)} bag: ${e.bags[n].length} parcels`}"
            >
              <svg viewBox="0 0 80 70" aria-hidden="true" class="post-bag-svg">
                <path d="M10 14H70L64 66H16Z" fill="${s.fill}" stroke="${Mo}" stroke-width="3" />
                <path
                  transform="translate(20 22)"
                  d="${cf[s.shape]}"
                  fill="#fff"
                  stroke="${Mo}"
                  stroke-width="1.5"
                />
              </svg>
              <span class="post-in" aria-hidden="true"
                >${e.bags[n].slice(-4).map(d=>b($d(d,22)))}</span
              >
              <b>${M(s.colour)} · ${M(s.shape)}</b>
            </button>`)}
      </div>
      ${i?b('<span class="post-van" aria-hidden="true">🚚💨</span>'):""}
    </div>`},act:{parcel(e){if(!(e.at>=e.parcels.length))return e.held=!e.held,e.flash=!1,"say"},bag(e,t,a){a=+a;let o=e.parcels[e.at];if(!o||!en[a])return;if(!e.held)return t.sayNow=r("First pick up the parcel."),"step";let i=e.rule[e.at],s=vd(o,i);if(e.held=!1,a!==s){t.wrongId=a;let n=i==="border"?o.gold?"shape":"colour":i;return t.wrongSay=i==="border"?o.gold?r("This parcel has a gold border: sort by shape. Its shape: {shape}.",{shape:M(o.shape)}):r("No gold border: sort by colour. Its colour: {colour}.",{colour:M(o.colour)}):n==="colour"?r("The sign says colour. This parcel is {colour}.",{colour:M(o.colour)}):r("The sign says shape. This parcel has the shape: {shape}.",{shape:M(o.shape)}),"wrong"}return e.bags[a].push(o),e.at++,e.at>=e.parcels.length?(t.sayNow=r("All posted! Off goes the van."),"right"):(e.flash=e.rule[e.at]!==i,e.flash&&(t.sayNow=e.rule[e.at]==="colour"?r("Ding! New sign: sort by COLOUR."):r("Ding! New sign: sort by SHAPE.")),"step")}},drop(e,t,a,o){if(!(a!=="parcel"||!/^bag\d$/.test(o)))return e.held=!0,this.act.bag(e,t,o.slice(3))},linger:()=>900,praise:e=>e.step===2?r("You kept both rules in mind and switched every time."):r("You switched when the sign changed. Flexible thinking!")};var zr="#2e3a3f",zo={group:{label:"It is a…",pic:"🗂️"},where:{label:"You find it…",pic:"📍"},does:{label:"You can…",pic:"✋"},has:{label:"It has…",pic:"🔍"},sound:{label:"It starts with…",pic:"🔤"}};y(zo,"*");var Sd={fruit:["🍇","a fruit"],animal:["🐾","an animal"],clothes:["👕","clothing"],vehicle:["🚦","a vehicle"],furniture:["🛋️","furniture"],toy:["🧸","a toy"],tool:["🧰","a tool"],tree:["🌳","on a tree"],farm:["🚜","on a farm"],wardrobe:["🚪","in a wardrobe"],road:["🛣️","on the road"],bedroom:["🛏️","in a bedroom"],pond:["🌊","on a pond"],kitchen:["🍳","in the kitchen"],park:["🏞️","in the park"],eat:["😋","eat it"],wear:["🧥","wear it"],ride:["🛞","ride in it"],sit:["🪑","sit on it"],sleep:["😴","sleep in it"],kick:["⚽","kick it"],stir:["🥄","stir with it"],feed:["🍞","feed it"],seeds:["🌱","seeds"],peel:["🍌","a peel"],wheels:["⚙️","wheels"],buttons:["🔘","buttons"],legs:["🦵","four legs"],feathers:["🪶","feathers"],pillow:["☁️","a pillow"],laces:["🎀","laces"],handle:["🫳","a handle"]};y(Sd,["#1"]);var Lo={apple:{pic:"apple",group:"fruit",where:"tree",does:"eat",has:"seeds",no:["kitchen","farm","park"]},banana:{pic:"banana",group:"fruit",where:"kitchen",does:"eat",has:"peel",no:["tree","farm","seeds"]},car:{pic:"car",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["handle","sit"]},coat:{pic:"coat",group:"clothes",where:"wardrobe",does:"wear",has:"buttons",no:["bedroom"]},chair:{pic:"chair",group:"furniture",where:"kitchen",does:"sit",has:"legs",no:["bedroom","park"]},bed:{pic:"bed",group:"furniture",where:"bedroom",does:"sleep",has:"pillow",no:["sit","legs"]},duck:{pic:"duck",group:"animal",where:"pond",does:"feed",has:"feathers",no:["farm","park","eat","legs"]},ball:{pic:"ball",group:"toy",where:"park",does:"kick",has:null,no:["bedroom","sit"]},shoe:{pic:"shoe",group:"clothes",where:"wardrobe",does:"wear",has:"laces",no:["bedroom"]},spoon:{pic:"spoon",group:"tool",where:"kitchen",does:"stir",has:"handle",no:["eat"]},bus:{pic:"bus",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["sit","handle"]}};function q0(e,t){let a=Lo[e];return["group","does","where","has","sound"].filter(i=>i==="sound"?ve():a[i]).slice(0,[2,3,4][t])}var F0=(e,t)=>t==="sound"?e.startsWith("sound:"):t==="where"&&e==="farm"||Object.values(Lo).some(a=>a[t]===e),Lr=(e,t)=>t==="sound"?"sound:"+e[0]:Lo[e][t],gf=e=>e.startsWith("sound:")?"🔤":Sd[e][0],Td=e=>e[0].toUpperCase()+e.slice(1),D0=e=>(/^[aeiou]/.test(e)?r("an "):"a ")+e,Ai=e=>ve()?D0(e):ao(e,e),dt=e=>e.startsWith("sound:")?`“${e.slice(6)}”`:Sd[e][1],Y0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M32 4V60M4 32H60M12 12L52 52M52 12L12 52" stroke="${zr}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="none" stroke="${zr}" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="none" stroke="${zr}" stroke-width="2"/><circle cx="32" cy="32" r="27" fill="none" stroke="${zr}" stroke-width="2"/><circle cx="46" cy="18" r="5" fill="${zr}"/></svg>`,uf={id:"wordweb",icon:Y0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*71),p=t.child.calm?0:R(t.child),c=Lo[n]?n:"apple",h=q0(c,p),g=h.flatMap(f=>{let u=Lr(c,f),m=f==="sound"?["b","c","d","s","m","p","t"].filter(w=>w!==c[0]).map(w=>"sound:"+w):[...new Set(Object.values(Lo).map(w=>w[f]))].filter(w=>w&&w!==u&&!Lo[c].no.includes(w));return[u,d.pick(m)]});return{target:n,id:c,spokes:h,cards:d.shuffle([...new Set(g)]),web:h.map(()=>null),held:null}},say(e){return e.held?r`Which thread does “${dt(e.held)}” go on?`:r`Spin a web for the word “${ao(e.id,e.id)}”. Put a card that fits on each thread.`},model(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=e.spokes[t];return`${zo[a].label} ${dt(Lr(e.id,a))}.`},cue(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=Lr(e.id,e.spokes[t]);return e.held===a?`[data-act="thread"][data-arg="${t}"]`:`[data-act="fact"][data-arg="${a}"]`},view(e,t){let a=e.spokes.length,o=e.web.every(Boolean);return l`<div class="web ${o?"done":""}">
      <div class="web-area">
        <svg class="web-svg" viewBox="0 0 200 200" aria-hidden="true">
          ${b([30,55,80].map(i=>`<polygon points="${Array.from({length:8},(s,n)=>{let d=n/8*Math.PI*2;return`${100+i*Math.cos(d)},${100+i*Math.sin(d)}`}).join(" ")}" fill="none" stroke="#b8c4ca" stroke-width="1.2"/>`).join("")+e.spokes.map((i,s)=>{let n=ff(s,a);return`<line x1="100" y1="100" x2="${100+96*Math.cos(n)}" y2="${100+96*Math.sin(n)}" stroke="${e.web[s]?zr:"#b8c4ca"}" stroke-width="${e.web[s]?3:1.5}" ${e.web[s]?"":'stroke-dasharray="4 4"'}/>`}).join(""))}
        </svg>
        <span class="web-word" role="img" aria-label="${ao(e.id,e.id)}"
          >${b(N(Lo[e.id].pic,"lg"))}<b>${ao(e.id,e.id)}</b></span
        >
        ${e.spokes.map((i,s)=>{let n=ff(s,a);return l`<button
            class="web-thread ${e.web[s]?"has":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
            style="left:${50+40*Math.cos(n)}%;top:${50+40*Math.sin(n)}%"
            data-act="thread"
            data-arg="${s}"
            data-drop="t${s}"
            aria-label="${zo[i].label} ${e.web[s]?dt(e.web[s]):r("empty")}"
          >
            <small>${zo[i].label}</small>
            ${e.web[s]?b(`${N(gf(e.web[s]),"sm")}<span>${dt(e.web[s])}</span>`):b(N(zo[i].pic,"sm"))}
          </button>`})}
        <span class="web-spider ${o?"at-home":""}" aria-hidden="true">🕷️</span>
      </div>
      <div class="web-cards" role="group" aria-label="${r`Cards`}">
        ${e.cards.map(i=>l`<button
              ${fe(e.web.includes(i),"card")}
              class="web-card ${e.held===i?"held":""}"
              data-act="fact"
              data-arg="${i}"
              data-drag="${i}"
              aria-pressed="${e.held===i?"true":"false"}"
              ${o?"disabled":""}
            >
              ${b(N(gf(i),"sm"))}<span>${dt(i)}</span> ${Te(e.web.includes(i))}
            </button>`)}
      </div>
    </div>`},act:{fact(e,t,a){if(!(!e.cards.includes(a)||e.web.includes(a)))return e.held=e.held===a?null:a,"say"},thread(e,t,a){a=+a;let o=e.spokes[a];if(!o||e.web[a])return;if(!e.held)return t.sayNow=r("First pick a card."),"step";let i=e.held;e.held=null;let s=Lr(e.id,o);if(i!==s){t.wrongId=a;let n=e.spokes.findIndex(d=>Lr(e.id,d)===i);return t.wrongSay=n>=0?r`“${dt(i)}” is true, but it goes on the thread “${zo[e.spokes[n]].label}”.`:F0(i,o)?o==="sound"?r`“${e.id}” starts with “${e.id[0]}”, not ${dt(i)}.`:o==="group"?r`${Td(Ai(e.id))} is not ${dt(i)}.`:o==="where"?r`You do not usually find ${Ai(e.id)} ${dt(i)}.`:o==="does"?r`Can you ${dt(i).replace(/ it$/,"")} ${Ai(e.id)}? Not really!`:r`${Td(Ai(e.id))} does not have ${dt(i)}.`:r`“${dt(i)}” does not go on the thread “${zo[o].label}”.`,"wrong"}return e.web[a]=i,e.web.every(Boolean)?(t.sayNow=V0(e),"right"):"step"}},drop(e,t,a,o){if(!(!/^t\d$/.test(o)||!e.cards.includes(a)))return e.held=a,this.act.thread(e,t,o.slice(1))},linger:()=>900,praise:()=>r("The web is finished: you know a lot about that word!")};function ff(e,t){return-Math.PI/2+e/t*Math.PI*2+(t===2?Math.PI/2:0)}function V0(e){let t=e.id;return e.spokes.map(a=>{let o=Lr(t,a);return a==="group"?r("{thing} is {group}.",{thing:Td(Ai(t)),group:dt(o)}):a==="where"?r`You find it ${dt(o)}.`:a==="does"?r`You can ${dt(o)}.`:a==="has"?r`It has ${dt(o)}.`:r`“${t}” starts with “${t[0]}”.`}).join(" ")}var Z0="#2e3a3f",Ci={top:{name:"top shelf",say:"on the top shelf",opp:"bottom"},bottom:{name:"bottom shelf",say:"on the bottom shelf",opp:"top"},box:{name:"toy box",say:"in the toy box",opp:"mat"},mat:{name:"mat",say:"on the mat",opp:"box"}};y(Ci,"*");var Ni={ball:{pic:"ball",name:"ball"},car:{pic:"toy-car",name:"car"},teddy:{pic:"teddy-bear",name:"teddy"},duck:{pic:"duck",name:"duck"}};y(Ni,"*");var zd={green:{say:"Green: do it.",fill:"#2fa84f",ink:"#1d6b34"},red:{say:"Red: stop! Keep still.",fill:"#d94b4b",ink:"#a8262a"},purple:{say:"Purple: do the opposite!",fill:"#8e5bd1",ink:"#6a35b0"}};y(zd,"*");var Ld={spots:{top:{name:"top shelf",say:"on the top shelf"},bottom:{name:"bottom shelf",say:"on the bottom shelf"},box:{name:"toolbox",say:"in the toolbox"},mat:{name:"workbench",say:"on the workbench"}},toys:{ball:{pic:"hammer",name:"hammer"},car:{pic:"tape",name:"tape"},teddy:{pic:"paintbrush",name:"paintbrush"},duck:{pic:"screwdriver",name:"screwdriver"}}};y(Ld,"*");var sa=(e,t)=>e.room==="workshop"?Ld.spots[t]:Ci[t],ya=(e,t)=>e.room==="workshop"?Ld.toys[t]:Ni[t],Md=e=>e.room==="workshop"?e.friend:r("Teddy"),Ii=(e,t)=>t==="red"?null:t==="purple"?Ci[e.spot].opp:e.spot;function G0(e,t,a){let o=a?4:[5,6,7][e],i=e===2?t.shuffle(["green","green","red","red","purple","purple","purple"]).slice(0,o):t.shuffle(["green","green","green","red","red","green"]).slice(0,o),s=i.findIndex(h=>h!=="red");s>0&&i.unshift(...i.splice(s,1));let n={ball:"mat",car:"box",teddy:"top",duck:"bottom"},d=Object.keys(Ni).slice(0,e===0?3:4),p={...n};return{asks:i.map(h=>{let g=t.pick(d),f=Object.keys(Ci).filter(w=>Ii({spot:w},h)!==p[g]),u=t.pick(f),m=Ii({spot:u},h);return m&&(p[g]=m),{toy:g,spot:u,light:h}}),at:Object.fromEntries(d.map(h=>[h,n[h]]))}}var U0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="20" y="4" width="24" height="56" rx="8" fill="#3d4a50" stroke="${Z0}" stroke-width="3"/><circle cx="32" cy="16" r="7" fill="#d94b4b"/><circle cx="32" cy="32" r="7" fill="#8e5bd1"/><circle cx="32" cy="48" r="7" fill="#2fa84f"/></svg>`,bf={id:"lights",icon:U0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){let d=L(t,a,e,o,i,s.bag);s.bag.push(d);let p=T(i+o*83+String(d).length),c=R(t.child),h=G0(c,p,t.child.calm),g=c===2?"workshop":"playroom",f=I.find(u=>u.name===n)||I.find(u=>u.id==="lily");return{target:d,step:c,room:g,friend:f.name,kid:f.id,asks:h.asks,at:h.at,now:0,held:null}},say(e){let t=e.asks[e.now];return t?e.held?r`Where does the ${ya(e,e.held).name} go?`:r`${Md(e)} says: “Put the ${ya(e,t.toy).name} ${sa(e,t.spot).say}.” Look at the light!`:""},model(e){let t=e.asks[e.now];if(!t)return"";let a=Ii(t,t.light);return a?t.light==="purple"?r`Purple means the opposite: not ${sa(e,t.spot).say} but ${sa(e,a).say}.`:r`Green means do it: put the ${ya(e,t.toy).name} ${sa(e,a).say}.`:r("The light is red: tap “Stay still” and move nothing.")},cue(e){let t=e.asks[e.now];if(!t)return"";let a=Ii(t,t.light);return a?e.held===t.toy?`[data-act="spot"][data-arg="${a}"]`:`[data-act="toy"][data-arg="${t.toy}"]`:'[data-act="still"]'},view(e,t){let a=e.asks[e.now]||e.asks[e.asks.length-1],o=e.now>=e.asks.length,i=c=>Object.keys(e.at).filter(h=>e.at[h]===c),s=c=>l`<button
        class="lt-toy ${e.held===c?"held":""}"
        data-act="toy"
        data-arg="${c}"
        data-drag="${c}"
        aria-pressed="${e.held===c?"true":"false"}"
        aria-label="${ya(e,c).name}, ${sa(e,e.at[c]).say}"
        ${o?"disabled":""}
      >
        ${b(N(ya(e,c).pic,"lt-pic"))}<span>${ya(e,c).name}</span>
      </button>`,n=(c,h="")=>l`<div
        class="lt-spot lt-${c} ${t.wrongId===c?"nope":""} ${e.held?"ready":""}"
        data-drop="s-${c}"
      >
        <button
          class="lt-target"
          data-act="spot"
          data-arg="${c}"
          aria-label="${sa(e,c).name}"
          ${o?"disabled":""}
        ></button>
        <span class="lt-toys">${i(c).map(s)}</span>
        ${b(h)}
        <small aria-hidden="true">${sa(e,c).name}</small>
      </div>`,d=I.find(c=>c.id===e.kid),p=e.room==="workshop"&&d?Qa(d,"8-12","lt-face"):N("teddy-bear","sm");return l`<div class="lt lt-in-${e.room||"playroom"} ${o?"done":""}">
      <div class="lt-ask">
        <div
          class="lt-light ${a.light} ${t.wrongId==="still"?"nope":""}"
          role="img"
          aria-label="${r`The light is ${M(a.light)}`}"
        >
          ${["red","purple","green"].filter(c=>e.step===2||c!=="purple").map(c=>b(`<i class="${c} ${a.light===c&&!o?"on":""}"></i>`))}
        </div>
        <p class="lt-says">
          ${b(p)}<span
            >${r`“Put the ${ya(e,a.toy).name} ${sa(e,a.spot).say}.”`}<br /><b
              style="color:${zd[a.light].ink}"
              >${zd[a.light].say}</b
            ></span
          >
        </p>
        <button
          class="lt-still ${t.wrongId==="still"?"nope":""}"
          data-act="still"
          ${o?"disabled":""}
        >
          <span class="tok" aria-hidden="true"><span class="tok-emoji">✋</span></span
          >${r`Stay still`}
        </button>
      </div>
      <div class="lt-room">
        <div class="lt-shelves">${n("top")}${n("bottom")}</div>
        <div class="lt-floor">
          ${n("box",'<span class="lt-box-front" aria-hidden="true"></span>')}${n("mat")}
        </div>
      </div>
      <p class="lt-count" aria-live="polite">
        ${r`${Math.min(e.now,e.asks.length)} of ${e.asks.length} done`}
      </p>
    </div>`},act:{toy(e,t,a){if(!(!Ni[a]||!e.at[a]||e.now>=e.asks.length))return e.held=e.held===a?null:a,"say"},spot(e,t,a){let o=e.asks[e.now];if(!o||!Ci[a])return;if(!e.held)return t.sayNow=e.room==="workshop"?r("First pick a tool."):r("First pick a toy."),"step";let i=e.held;e.held=null;let s=Ii(o,o.light);return s?i!==o.toy?(t.wrongId=a,t.wrongSay=r`${Md(e)} asked for the ${ya(e,o.toy).name}, not the ${ya(e,i).name}.`,"wrong"):a!==s?(t.wrongId=a,t.wrongSay=o.light==="purple"?r`The light is purple: do the opposite. Not ${sa(e,o.spot).say}, but ${sa(e,s).say}.`:r`${Md(e)} said ${sa(e,o.spot).say}.`,"wrong"):(e.at[i]=a,mf(e,t,o.light==="purple"?r("The opposite, yes!"):r("Done!"))):(t.wrongId="still",t.wrongSay=r`Stop! The light is red: red means keep still. The ${ya(e,i).name} stays where it was.`,"wrong")},still(e,t){let a=e.asks[e.now];if(a)return e.held=null,a.light!=="red"?(t.wrongId="still",t.wrongSay=a.light==="green"?r`The light is green: green means go. ${e.room==="workshop"?r("Move the tool."):r("Move the toy.")}`:e.room==="workshop"?r("Purple means do the opposite: move the tool."):r("Purple means do the opposite: move the toy."),"wrong"):mf(e,t,r("You stopped. Red means stop!"))}},drop(e,t,a,o){if(!(!Ni[a]||!/^s-/.test(o)))return e.held=a,this.act.spot(e,t,o.slice(2))},linger:()=>600,doneSay:e=>e.room==="workshop"?r("The workshop is tidy! You checked the light before every move."):r("All tidy! You checked the light before every move."),praise:()=>r("You checked the light every time before you moved.")};function mf(e,t,a){if(e.now++,e.now>=e.asks.length)return t.sayNow=r`${a} All tidy!`,"right";let o=e.asks[e.now];return t.sayNow=r`${a} New light: ${M(o.light)}.`,"step"}var jo="#2b2118",Ue={red:"#e0483b",blue:"#3f86d6",yellow:"#f4c430",green:"#4f9e3a"},Od=(e,t,a,o,i)=>`<g class="bb-mark">${_0(e,t,a,o,i)}</g>`;function _0(e,t,a,o,i){let s=t+a/2,n=o+i/2+1;if(e==="blue")return`<path d="M${t+7} ${n}H${t+a-7}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;if(e==="green")return`<circle cx="${s-9}" cy="${n}" r="3.8" fill="#fff" opacity=".85"/><circle cx="${s+9}" cy="${n}" r="3.8" fill="#fff" opacity=".85"/>`;if(e==="red")return`<circle cx="${s}" cy="${n}" r="6.5" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>`;let d=Math.min(16,(a-16)/2);return`<path d="M${s-d} ${n+3}L${s-d/2} ${n-4}L${s} ${n+3}L${s+d/2} ${n-4}L${s+d} ${n+3}" fill="none" stroke="#a87a00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}var Pd=(e,t,a,o)=>`<rect x="${e+3}" y="${a+2.5}" width="${t-6}" height="4" rx="2" fill="#fff" opacity=".4"/><rect x="${e+3}" y="${a+o-5}" width="${t-6}" height="3" rx="1.5" fill="#000" opacity=".14"/>`,jd=Object.keys(Ue),jr=30,K0=92,X0=46;function Hd(e,t,a,o){let i=t?K0:X0,s=a-i/2,n=o-jr,d=Ue[e],p=(t?[8,30,52,72]:[8,26]).map(h=>`<rect x="${s+h}" y="${n-6}" width="12" height="8" rx="2" fill="${d}" stroke="${jo}" stroke-width="2"/>`).join(""),c=Od(e,s,i,n,jr);return`${p}<rect x="${s}" y="${n}" width="${i}" height="${jr}" rx="4" fill="${d}" stroke="${jo}" stroke-width="2.5"/>${Pd(s,i,n,jr)}${c}`}var J0=4;function Ad(e,t="bw-tower-pic"){let a=J0*jr+16,o=e.map((i,s)=>`<g class="bw-block">${Hd(i.c,i.long,60,a-s*jr)}</g>`).join("");return`<svg viewBox="0 0 120 ${a+12}" class="${t}" aria-hidden="true"><rect x="4" y="${a}" width="112" height="9" rx="3" fill="#c8935a" stroke="${jo}" stroke-width="2.5"/>${o}</svg>`}var ex=e=>`<svg viewBox="0 0 100 44" class="bw-block-pic" aria-hidden="true">${Hd(e.c,e.long,50,40)}</svg>`,Ca=e=>e.long?"long":"short",Ar=e=>r("{size} {colour}",{size:M(Ca(e)),colour:M(e.c)}),wf=e=>e.length?[...e].reverse().map(Ar).join(" "+r("on top of")+" "):r("nothing yet"),Id=e=>`<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${e}</svg>`,tx={long:Id(`<rect x="4" y="26" width="56" height="16" rx="3" fill="#c9ced6" stroke="${jo}" stroke-width="2.5"/><path d="M8 14H56M14 9L8 14L14 19M50 9L56 14L50 19" fill="none" stroke="${jo}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),short:Id(`<rect x="18" y="24" width="28" height="20" rx="3" fill="#c9ced6" stroke="${jo}" stroke-width="2.5"/><path d="M20 12H44M26 7L20 12L26 17M38 7L44 12L38 17" fill="none" stroke="${jo}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),"change it":Id('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')},ax=e=>`<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${Hd(e,!1,32,52)}</svg>`,xf=e=>Ue[e]?ax(e):tx[e]||"";function kf({state:e,round:t,seed:a}){let o=T(a+t*41),i=se(e.child),s=e.child.calm,n=i==="8-12"&&!s?["red","blue"]:["red"],d=s||i==="3-5"?2:i==="8-12"?4:3,p=o.shuffle(jd.filter(u=>!n.includes(u))).slice(0,d-n.length),c=o.shuffle([...n,...p]).map(u=>({c:u,long:o.int(2)===1})),h=c.flatMap(u=>n.includes(u.c)?[{c:u.c,long:!0},{c:u.c,long:!1}]:[u]);h.forEach(u=>u.id=`${u.c}-${u.long?"long":"short"}`);let g=i==="5-8"&&!s?jd.filter(u=>!c.some(m=>m.c===u)).slice(0,1):[],f=[...jd.filter(u=>c.some(m=>m.c===u)||g.includes(u)),"long","short"];return{which:!0,target:"which",kind:"which",colours:c.map(u=>u.c),unclear:n,model:c,have:h,words:f,built:[],ask:null,size:null,said:[],asked:0,ahead:0,checked:!1}}var Oi=(e,t)=>e.have.find(a=>a.id===t),yf=e=>e.built.map(t=>Oi(e,t)),ox=(e,t)=>{let a=Oi(e,e.built[t]),o=e.model[t];return a&&o&&a.c===o.c&&a.long===o.long},Cd=e=>{let t=0;for(;t<e.built.length&&ox(e,t);)t++;return t},Nd=(e,t)=>e.have.filter(a=>a.c===t&&!e.built.includes(a.id));function tn(e,t,a){let o=Oi(e,a);return e.built.push(a),e.ask=null,e.size=null,e.checked=!1,t.sayNow=e.built.length>1?r("Teddy puts the {block} block on top.",{block:Ar(o)}):r("Teddy puts the {block} block down.",{block:Ar(o)}),e.built.length<e.model.length?"step":Cd(e)===e.model.length?"right":(e.checked=!0,t.wrongId="tower",t.wrongSay=r("Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again."),"wrong")}var Tt={say(e){return e.ask?r`Teddy has two ${M(e.ask)} blocks. “The long one or the short one?”`:e.checked?r("Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again."):e.built.length?r("What goes on top? Tell Teddy."):r("Teddy can’t see your blocks. Tell him how to build them, from the bottom up.")},doneSay:()=>r("Same! Teddy understood which one you meant."),donePic:e=>Ad(e.model,"bb-done-pic"),model(e){let t=Cd(e);if(t<e.built.length)return r("The top block is not the same. Tap “change it” to take it off.");let a=e.model[t];return a?e.unclear.includes(a.c)?e.ask===a.c?r`Say “${M(Ca(a))}”: the ${Ar(a)} one.`:r`Teddy has two ${M(a.c)} blocks. Say “${M(Ca(a))}” and “${M(a.c)}”.`:r`Say “${M(a.c)}”.`:""},cue(e){let t=Cd(e),a=i=>`[data-act="bwSay"][data-arg="${i}"]`;if(t<e.built.length)return a(r("change it"));let o=e.model[t];return o?e.ask&&e.ask!==o.c?a(o.c):e.ask||e.unclear.includes(o.c)&&e.size!==Ca(o)?a(Ca(o)):a(o.c):null},focus:()=>'[data-act="bwSay"]',undo(e,t){return t.done?null:e.ask||e.size?["bwCancel",""]:e.built.length?["bwSay",r("change it")]:null},how:e=>e.asked?"asked":"ahead",view(e,t){let a=e.ask?Nd(e,e.ask):[],o=[...e.words,r("change it")];return l`<div class="bb bw ${e.checked?"checked":""}">
      <div class="bw-sides">
        <figure class="bw-mine" role="img" aria-label="${r`Your blocks: ${wf(e.model)}`}">
          ${b(Ad(e.model))}
          <figcaption>${r`Your blocks`}</figcaption>
        </figure>
        <div class="bw-wall" aria-hidden="true"></div>
        <div class="bw-his">
          <div class="bw-teddy">${b(we({mood:t.done?"happy":"ok"}))}</div>
          <div
            class="bw-tower ${t.wrongId==="tower"?"nope":""}"
            data-drop="wtower"
            role="img"
            aria-label="${r`Teddy’s tower: ${wf(yf(e))}`}"
          >
            ${b(Ad(yf(e)))}
            <span class="bw-cap">${r`Teddy’s tower`}</span>
          </div>
        </div>
      </div>
      ${e.ask?l`<div class="bw-ask" role="group" aria-label="${r`The long one or the short one?`}">
            <p>${r`“The long one or the short one?”`}</p>
            <div class="bw-opts">
              ${a.map(i=>l`<button
                    class="bw-opt"
                    data-act="bwBlock"
                    data-arg="${i.id}"
                    data-drag="wb:${i.id}"
                    aria-label="${r`This one: the ${Ar(i)} block`}"
                  >
                    ${b(ex(i))}
                  </button>`)}
            </div>
          </div>`:l`<div class="bw-ask bw-listen"><p>${r`Teddy is listening.`}</p></div>`}
      <div class="bb-board bw-board" role="group" aria-label="${r`Talking board`}">
        ${o.map(i=>l`<button
              class="bb-word ${Ue[i]?"is-colour":""} ${i==="change it"?"bw-change":""}"
              data-act="bwSay"
              data-arg="${i}"
            >
              ${b(xf(i))}<span>${M(i)}</span>
            </button>`)}
      </div>
      <div class="bb-strip" role="group" aria-label="${r`What you said`}">
        ${e.said.length?e.said.map(i=>l`<span class="bb-said">${b(xf(i))}<span>${M(i)}</span></span>`):l`<span class="bb-strip-empty">${r`Your words show here`}</span>`}
      </div>
    </div>`},act:{bwSay(e,t,a){if(t.done||!e.which)return;if(a==="change it"){e.said=[...e.said,a].slice(-6),e.ask=null,e.size=null;let s=e.built.pop();return s?(e.checked=!1,t.sayNow=r`Teddy takes the ${Ar(Oi(e,s))} block off.`,"step"):(t.sayNow=r("Teddy has no blocks on his tower yet."),"step")}if(!e.words.includes(a))return;if(e.said=[...e.said,a].slice(-6),e.built.length>=e.model.length)return t.sayNow=r("Teddy’s tower is as tall as yours. Use “change it” to take a block off."),"step";if(a==="long"||a==="short"){if(e.ask){let s=Nd(e,e.ask).find(n=>Ca(n)===a);if(s)return tn(e,t,s.id)}return e.size=a,t.sayNow=r`Teddy: “A ${M(a)} one. Which colour?”`,"step"}let o=Nd(e,a);if(!e.have.some(s=>s.c===a))return t.sayNow=r`Teddy: “I don’t have a ${M(a)} block.”`,e.size=null,"miss";if(!o.length)return t.sayNow=e.unclear.includes(a)?r`Teddy: “I have used my ${M(a)} blocks.”`:r`Teddy: “I have used my ${M(a)} block.”`,e.size=null,"step";if(o.length===1)return tn(e,t,o[0].id);let i=e.size&&o.find(s=>Ca(s)===e.size);return i?(e.ahead++,tn(e,t,i.id)):(e.ask=a,e.asked++,t.sayNow=r`Teddy: “The long one or the short one?”`,"step")},bwBlock(e,t,a){if(t.done||!e.which||!e.ask)return;let o=Oi(e,a);if(!(!o||o.c!==e.ask||e.built.includes(a)))return e.said=[...e.said,Ca(o)].slice(-6),tn(e,t,a)},bwCancel(e,t){if(!(t.done||!e.which))return e.ask=null,e.size=null,"step"}},drop(e,t,a,o){if(a.startsWith("wb:")&&o==="wtower")return Tt.act.bwBlock(e,t,a.slice(3))}};y(Tt,"*");var K="#2b2118";var rx=Object.keys(Ue),Oa=60,Ao=34,an=8,Ir=3,Qd=4,qd=64,zf=12,Pi=10,Wd=Qd*Ao+20,ix=Ir*qd+(Ir-1)*4+16;function Dd(e,t,a){let o=a-Ao,i=Ue[e];return`<g class="bb-block" data-colour="${e}"><rect x="${t+10}" y="${o-6}" width="12" height="8" rx="2" fill="${i}" stroke="${K}" stroke-width="2"/><rect x="${t+Oa-22}" y="${o-6}" width="12" height="8" rx="2" fill="${i}" stroke="${K}" stroke-width="2"/><rect x="${t}" y="${o}" width="${Oa}" height="${Ao}" rx="4" fill="${i}" stroke="${K}" stroke-width="2.5"/>${Pd(t,Oa,o,Ao)}${Od(e,t,Oa,o,Ao)}</g>`}var on=(e,t,a)=>e.map((o,i)=>Dd(o,t,a-i*Ao)).join(""),Ka=e=>e.filter(t=>t.length),Bd=(e,t)=>JSON.stringify(Ka(e))===JSON.stringify(Ka(t)),Yd=(e,t,a)=>`<rect class="bb-plank" x="${e}" y="${t}" width="${a}" height="${Pi}" rx="3" fill="#c8935a"/><path d="M${e+2} ${t+Pi-1.5}H${e+a-2}" stroke="#a8743f" stroke-width="3"/>`,Fd=e=>{let t=Ka(e);return[t.length*Oa+(t.length-1)*an+2*zf,Math.max(2,...t.map(a=>a.length))*Ao+18+Pi]};function $f(e,t="bb-model"){let a=Ka(e),[o,i]=Fd(e),s=i-Pi,n=a.map((d,p)=>on(d,zf+p*(Oa+an),s)).join("");return`<svg viewBox="0 0 ${o} ${i}" class="${t}" style="--w:${o};--h:${i}" aria-hidden="true">${Yd(0,s,o)}${n}</svg>`}function sx(e){return Ka(e).map(t=>t.length===1?M(t[0]):[...t].reverse().map(M).join(" "+r("on top of")+" ")).join(", "+r("next to")+" ")}function Ed(e,t,a){let o=t.length;if(o<2||e==="tower")return[t];if(e==="row"&&o<=Ir)return t.map(n=>[n]);let i=o===2?a.next()<.5?[2]:[1,1]:o===3?a.pick([[2,1],[1,2]]):a.pick([[2,2],[3,1],[1,3],[2,1,1],[1,2,1],[1,1,2]]),s=0;return i.map(n=>t.slice(s,s+=n))}var pt=(e,t="0 0 64 64",a="bb-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,vf=pt(`${Yd(6,112,148)}${on(["red","blue"],50,112)}<path d="M4 76Q18 44 44 26M156 76Q142 44 116 26" stroke="#5b7fbf" stroke-width="14" stroke-linecap="round" fill="none"/>${Dd("yellow",50,32)}<rect x="38" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><rect x="105" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><path d="M49 18H55M49 25H55M49 32H55M111 18H105M111 25H105M111 32H105" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`,"0 -12 160 136","bb-pic bb-hands"),nx=e=>{let t=Ka(e),a=t.length*Oa+(t.length-1)*an,o=14+a+22;return pt(`${Yd(4,112,o+34)}<g transform="translate(14 0)">${t.map((i,s)=>on(i,s*(Oa+an),112)).join("")}</g><path d="M${o} 112V26L${o+14} 18V104Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${o+14} 18L${o+26} 22V108L${o+14} 104Z" fill="#efe6cf" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`,`0 0 ${o+42} 128`,"bb-pic bb-barrier")},lx=pt(`<path d="M18 104V22L34 12V96Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 12L52 18V102L34 96Z" fill="#efe6cf" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 30L48 33M38 42L48 45M38 54L48 57" stroke="#c9bd9e" stroke-width="2.5" stroke-linecap="round"/>`,"0 0 70 110","bb-pic bb-book"),dx=pt(`<path d="M8 12H56Q60 12 60 16V40Q60 44 56 44H26L14 56V44H8Q4 44 4 40V16Q4 12 8 12Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="4" fill="${K}"/><circle cx="32" cy="28" r="4" fill="${K}"/><circle cx="44" cy="28" r="4" fill="${K}"/>`),px=pt(`<circle cx="32" cy="32" r="26" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><path d="M18 30Q23 35 28 30M36 30Q41 35 46 30" fill="none" stroke="${K}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 44Q32 48 40 44" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`),cx=pt(`<circle cx="32" cy="32" r="27" fill="#4f7fd1" stroke="${K}" stroke-width="2.5"/><path d="M24 18L44 32L24 46Z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),hx=pt(`<rect x="20" y="6" width="24" height="44" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="25" y="14" width="14" height="10" fill="${Ue.red}"/><rect x="25" y="24" width="14" height="10" fill="${Ue.blue}"/><path d="M8 40Q8 58 32 58Q50 58 54 46M48 52L54 46L58 53" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),gx=pt(`<path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" fill="${K}"/><path d="M10 54L54 10" stroke="#d1453b" stroke-width="5" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),fx=pt(`<rect x="6" y="6" width="52" height="52" rx="10" fill="#e3f2dc" stroke="${K}" stroke-width="2.5"/><path d="M16 33L28 45L49 20" fill="none" stroke="#3d8a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Lf=pt('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',"0 0 64 64","bb-btn-pic"),ux=pt(`<path d="M10 40L34 16L50 32L30 52H18Z" fill="#f3b6c6" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M22 28L38 44M30 52H54" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),mx=pt(`<rect x="4" y="30" width="22" height="16" rx="2" fill="${Ue.red}" stroke="${K}" stroke-width="2.5"/><rect x="4" y="46" width="22" height="16" rx="2" fill="${Ue.blue}" stroke="${K}" stroke-width="2.5"/><rect x="38" y="30" width="22" height="16" rx="2" fill="${Ue.red}" stroke="${K}" stroke-width="2.5"/><rect x="38" y="46" width="22" height="16" rx="2" fill="${Ue.blue}" stroke="${K}" stroke-width="2.5"/><path d="M26 16H38M30 10L24 16L30 22M34 10L40 16L34 22" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),bx={"on top":pt(`<rect x="4" y="60" width="56" height="3" fill="${K}"/><rect x="16" y="40" width="32" height="20" rx="3" fill="#c9ced6" stroke="${K}" stroke-width="2.5"/><rect x="16" y="20" width="32" height="20" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M32 4V14M27 9L32 14L37 9" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),"next to":pt(`<rect x="2" y="56" width="60" height="3" fill="${K}"/><rect x="4" y="34" width="26" height="22" rx="3" fill="#c9ced6" stroke="${K}" stroke-width="2.5"/><rect x="34" y="34" width="26" height="22" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M20 20H44M38 14L44 20L38 26" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),yes:pt('<path d="M12 33L26 47L52 18" fill="none" stroke="#3d8a3a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),"change it":Lf.replace("bb-btn-pic","bb-pic")},jf=e=>pt(Dd(e,2,58).replace(/<g class="bb-block">/,"<g>"),"0 0 64 64"),Tf=e=>Ue[e]?jf(e):bx[e],Sf=["card1","tell","compare","card2","look","card3","build"],Rd=e=>e.colours.filter(t=>!e.built.some(a=>a.includes(t)));function Mf(e){for(let t=0;t<Ir;t++){let a=e.second[t]||[];if(e.built[t].some((i,s)=>a[s]!==i))return{take:t}}for(let t=0;t<Ir;t++){let a=e.second[t]||[],o=e.built[t];if(o.length<a.length){let i=a[o.length];return e.picked===i?{put:t}:{pick:i}}}return null}var Af={id:"barrier",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="2" y="54" width="60" height="6" rx="2" fill="#c8935a" stroke="${K}" stroke-width="2.5"/><rect x="6" y="38" width="18" height="16" rx="2" fill="${Ue.red}" stroke="${K}" stroke-width="2.5"/><rect x="6" y="22" width="18" height="16" rx="2" fill="${Ue.blue}" stroke="${K}" stroke-width="2.5"/><path d="M30 54V14L36 10V50Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="38" width="18" height="16" rx="2" fill="${Ue.red}" stroke="${K}" stroke-width="2.5"/><rect x="40" y="22" width="18" height="16" rx="2" fill="${Ue.blue}" stroke="${K}" stroke-width="2.5"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=ce(e,a,t.child);if(n.includes("which")&&(o===1||n.every(m=>m==="which")))return s.bag.push("which"),kf({state:t,round:o,seed:i});let d=L(t,a,e,o,i,[...s.bag,"which"]);(!d||d==="which")&&(d=n.find(m=>m!=="which")||"tower"),s.bag.push(d);let p=T(i+o*37),c=se(t.child),h=t.child.calm||c==="3-5"?2:c==="8-12"&&o>0?4:3,g=p.shuffle(rx).slice(0,h),f=Ed(d,g,p),u=f;for(let m=0;m<12&&Bd(u,f);m++)u=Ed(m<6?d:p.pick(["tower","row","mixed"]),p.shuffle(g),p);return Bd(u,f)&&(u=Ed(d==="tower"?"row":"tower",[...g].reverse(),p)),{target:d,kind:d,colours:g,first:f,second:Ka(u),phase:"card1",said:[],retell:0,built:Array.from({length:Ir},()=>[]),picked:null,checked:!1}},say(e,t){if(e.which)return Tt.say(e,t);switch(e.phase){case"card1":return r("Your turn to tell me! You will see some blocks. Tell your grown-up how to build them.");case"tell":return e.retell?r("What is different? Tell me what to change."):r("Tell your grown-up how to build it: point, sign, say it or use the board.");case"compare":return r("Turn the phone round. Is the grown-up’s building the same as the picture?");case"card2":return r("My turn to tell you. Look away while the grown-up looks at the picture.");case"look":return r("Grown-up: build this with your blocks behind the barrier, then hide the picture.");case"card3":return r("Your turn to build! Listen to your grown-up and build it here.");default:return e.checked?r("Not the same yet. Talk about what is different, then change it."):r("Listen and build. Tap a block, then tap where it goes. Then compare.")}},doneSay:e=>e.which?Tt.doneSay(e):r("Same! You told me, I built it. I told you, you built it."),donePic:e=>e.which?Tt.donePic(e):$f(e.second,"bb-done-pic"),how:e=>e.which?Tt.how(e):null,model(e){if(e.which)return Tt.model(e);switch(e.phase){case"card1":case"card2":case"card3":return r("When you are both ready, tap Ready.");case"tell":{let t=Ka(e.first)[0];return r`Start with the bottom block: “${t[0]}”. Then say what goes on top or next to it.`}case"compare":return r("Look at both. If they match, tap Same. If not, tap Not yet and talk about it.");case"look":return r("Grown-up: build it, then tap Hide it.");default:{let t=Mf(e);return t?t.take!==void 0?r("Tap the top block to take it off."):t.pick?r`Find the ${M(t.pick)} block.`:r("Now tap where it goes."):r("Tap Compare.")}}},cue(e){if(e.which)return Tt.cue(e);switch(e.phase){case"card1":case"card2":case"card3":return'[data-act="bbReady"]';case"tell":return'[data-act="bbReveal"]';case"compare":return'[data-act="bbSame"]';case"look":return'[data-act="bbHide"]';default:{let t=Mf(e);return t?t.pick?`[data-act="bbPick"][data-arg="${t.pick}"]`:`[data-act="bbPut"][data-arg="${t.take??t.put}"]`:'[data-act="bbCheck"]'}}},focus(e){return e.which?Tt.focus(e):/^card/.test(e.phase)?'[data-act="bbReady"]':e.phase==="tell"?'[data-act="bbSay"]':e.phase==="compare"?'[data-act="bbSame"]':e.phase==="look"?'[data-act="bbHide"]':e.picked?'[data-act="bbPut"]':Rd(e).length?'[data-act="bbPick"]':'[data-act="bbCheck"]'},view(e,t){if(e.which)return Tt.view(e,t);let a=l`<button class="bb-ready" data-act="bbReady">${r`${b(cx)} Ready`}</button>`,o=(c,h,g,f,u)=>l`<div class="bb bb-card-wrap">
        <div class="bb-card" role="group" aria-label="${c}">
          <p class="bb-card-title">${c}</p>
          <div class="bb-card-pic">${b(h)}</div>
          <p class="bb-card-who">${b(f)}<span>${g}</span></p>
          ${u?l`<p class="bb-card-note">${u}</p>`:""} ${a}
        </div>
      </div>`;if(e.phase==="card1")return o(r("Your turn to tell me"),nx(e.first),r("My turn to build"),vf,r("Grown-up: sit behind a book or box lid with the same blocks."));if(e.phase==="card2")return o(r("My turn to tell you"),px,r("Look away until the next card"),"",r("Grown-up: the next screen is for you."));if(e.phase==="card3")return o(r("Your turn to build"),vf,r("My turn to tell you"),dx,r("Grown-up: look at your blocks and tell. Keep them behind the barrier."));let i=(c,h)=>l`<div class="bb-model-box" role="img" aria-label="${h}: ${sx(c)}">
        ${b($f(c))}
      </div>`,s=c=>{let[h,g]=Fd(c);return`--uw:${h};--uh:${g}`};if(e.phase==="tell"){let c=[...e.colours,"on top","next to","yes","change it"];return l`<div class="bb bb-tell" style="${s(e.first)}">
        ${i(e.first,r("Your blocks"))}
        <div class="bb-board" role="group" aria-label="${r`Talking board`}">
          ${c.map(h=>l`<button class="bb-word ${Ue[h]?"is-colour":""}" data-act="bbSay" data-arg="${h}">
                ${b(Tf(h))}<span>${M(h)}</span>
              </button>`)}
        </div>
        <div class="bb-strip" role="group" aria-label="${r`What you said`}">
          ${e.said.length?e.said.map(h=>l`<span class="bb-said">${b(Tf(h))}<span>${M(h)}</span></span>`):l`<span class="bb-strip-empty">${r`Your words show here`}</span>`}
          ${e.said.length?l`<button class="bb-clear" data-act="bbClear" aria-label="${r`Clear the words`}">
                ${b(ux)}<span>${r`Clear`}</span>
              </button>`:""}
        </div>
        <button class="bb-go" data-act="bbReveal">${r`${b(hx)} Built it? Show the grown-up`}</button>
      </div>`}if(e.phase==="compare")return l`<div class="bb bb-compare" style="${s(e.first)}">
        ${i(e.first,r("The picture"))}
        <p class="bb-note">${r`Grown-up: put your building next to the picture.`}</p>
        <div class="bb-pair" role="group" aria-label="${r`Is it the same?`}">
          <button class="bb-same" data-act="bbSame">${r`${b(fx)} Same`}</button>
          <button class="bb-diff" data-act="bbDiff">${r`${b(Lf)} Not yet`}</button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="bb bb-look" style="${s(e.second)}">
        ${i(e.second,r("Grown-up’s blocks"))}
        <p class="bb-note">${r`Grown-up: build this with your blocks, behind the barrier.`}</p>
        <button class="bb-go" data-act="bbHide">${r`${b(gx)} Hide it`}</button>
      </div>`;let n=Rd(e),d=Math.max(130,Fd(e.second)[0]),p=c=>{let h=e.built[c],g=[r("Left place"),r("Middle place"),r("Right place")][c],f=h.length?r`${g}: ${[...h].reverse().map(M).join(" "+r("on top of")+" ")}.`:r`${g}: empty.`;return e.picked?r`${f} Put the ${M(e.picked)} block here.`:h.length?r`${f} Take the ${M(h[h.length-1])} block off.`:f};return l`<div
      class="bb bb-build ${e.checked?"checked":""}"
      style="--uw:${ix+24+d+12};--uh:${Wd+Pi+12};--tw:${d}"
    >
      <div class="bb-tray" data-drop="tray" role="group" aria-label="${r`Your blocks`}">
        ${(n.length?e.colours:[]).map(c=>l`<button
              ${fe(!n.includes(c),"gap")}
              class="bb-piece ${e.picked===c?"on":""}"
              data-act="bbPick"
              data-arg="${c}"
              data-drag="b:${c}"
              aria-pressed="${e.picked===c}"
              aria-label="${r`${M(c)} block`}"
            >
              ${b(jf(c))}
            </button>`)}
        ${n.length?"":l`<span class="bb-tray-empty">${r`All your blocks are on the table`}</span>`}
      </div>
      <!-- Both buildings stand on the same table line, at the same scale, side by side. Until the
        child compares, the grown-up's side is a closed barrier of the same size. -->
      <div class="bb-table-row">
        <div class="bb-side">
          <b>${r`Your building`}</b>
          <div class="bb-table" role="group" aria-label="${r`Your building`}">
            ${e.built.map((c,h)=>l`<button
                  class="bb-col ${t.wrongId==="c"+h?"nope":""}"
                  data-act="bbPut"
                  data-arg="${h}"
                  data-drop="c${h}"
                  ${c.length?l`data-drag="t${h}"`:""}
                  aria-label="${p(h)}"
                >
                  ${b(`<svg viewBox="0 0 ${qd} ${Wd}" aria-hidden="true">${on(c,(qd-Oa)/2,Wd)}</svg>`)}
                </button>`)}
          </div>
        </div>
        <div class="bb-side bb-theirs">
          <b>${r`Grown-up’s blocks`}</b>
          ${e.checked?l`<div class="bb-reveal">${i(e.second,r("Grown-up’s blocks"))}</div>`:l`<div class="bb-hidden" aria-hidden="true">${b(lx)}</div>`}
        </div>
      </div>
      ${t.done?"":l`<button class="bb-go" data-act="bbCheck">${r`${b(mx)} Compare`}</button>`}
    </div>`},undo(e,t){if(e.which)return Tt.undo(e,t);if(t.done||e.phase!=="build")return null;if(e.picked)return["bbPick",e.picked];let a=(e.moves||[]).filter(o=>{var i;return(i=e.built[o])==null?void 0:i.length}).at(-1);return a===void 0?null:["bbPut",String(a)]},act:{...Tt.act,bbReady(e,t){if(!(t.done||!/^card/.test(e.phase)))return e.phase=Sf[Sf.indexOf(e.phase)+1],"say"},bbSay(e,t,a){if(!(t.done||e.phase!=="tell"))return e.said=[...e.said,a].slice(-8),t.sayNow=a,"step"},bbClear(e,t){if(!(t.done||e.phase!=="tell"))return e.said=[],"step"},bbReveal(e,t){if(!(t.done||e.phase!=="tell"))return e.phase="compare","say"},bbSame(e,t){if(!(t.done||e.phase!=="compare"))return e.phase="card2","say"},bbDiff(e,t){if(!(t.done||e.phase!=="compare"))return e.retell++,e.said=[],e.phase="tell","say"},bbHide(e,t){if(!(t.done||e.phase!=="look"))return e.phase="card3","say"},bbPick(e,t,a){if(!(t.done||e.phase!=="build"||!Rd(e).includes(a)))return e.picked=e.picked===a?null:a,"step"},bbPut(e,t,a){if(t.done||e.phase!=="build")return;let o=e.built[+a];if(o){if(e.picked)return o.length>=Qd?(t.sayNow=r("That tower is tall enough. Try another place."),"step"):(o.push(e.picked),e.moves=[...e.moves||[],+a],e.picked=null,"step");if(o.length){o.pop();let i=(e.moves||[]).lastIndexOf(+a);return i>=0&&e.moves.splice(i,1),"step"}return t.sayNow=r("Tap a block first, then tap here."),"step"}},bbCheck(e,t){if(!(t.done||e.phase!=="build"))return e.checked=!0,Bd(e.built,e.second)?"right":"say"}},drop(e,t,a,o){if(e.which)return t.done?void 0:Tt.drop(e,t,a,o);if(!(t.done||e.phase!=="build")){if(a.startsWith("b:")&&/^c\d$/.test(o))return e.picked=a.slice(2),this.act.bbPut(e,t,o.slice(1));if(/^t\d$/.test(a)){let i=e.built[+a.slice(1)];if(!(i!=null&&i.length))return;if(o==="tray")return i.pop(),e.picked=null,"step";if(/^c\d$/.test(o)&&o.slice(1)!==a.slice(1)){let s=e.built[+o.slice(1)];return s.length>=Qd?void 0:(s.push(i.pop()),"step")}}}},praise:()=>r("Same! You listened and built it.")};var ee="#2b2118",nn=(e,t="0 0 64 64",a="ms-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,sn={brush:`<path d="M14 58L40 22" stroke="#c4874f" stroke-width="7" stroke-linecap="round"/><path d="M38 25L44 17" stroke="#9aa3ad" stroke-width="9"/><path d="M42 19Q48 6 56 4Q56 14 46 22Z" fill="#e0483b" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`,sponge:`<rect x="10" y="30" width="44" height="28" rx="7" fill="#f6d55c" stroke="${ee}" stroke-width="3"/><circle cx="22" cy="40" r="3" fill="#d9b43a"/><circle cx="36" cy="48" r="3.5" fill="#d9b43a"/><circle cx="44" cy="38" r="2.5" fill="#d9b43a"/><circle cx="18" cy="51" r="2" fill="#d9b43a"/>`,can:`<path d="M14 30H42V58H14Z" fill="#4f9e3a" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M42 40L58 24" stroke="#4f9e3a" stroke-width="6" stroke-linecap="round"/><path d="M54 20L62 28" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M18 30Q28 14 38 30" fill="none" stroke="${ee}" stroke-width="3"/>`,cup:`<path d="M18 30H44L41 58H21Z" fill="#fff" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M44 36Q54 38 50 48Q48 52 42 52" fill="none" stroke="${ee}" stroke-width="3"/><path d="M20 38H42" stroke="#7cc4e8" stroke-width="4"/>`},rn=(e,t="ms-pic")=>nn(sn[e],"0 0 64 64",t),Yt={paint:{name:"Painting",missing:"brush",other:"sponge",missingWord:"the brush",otherWord:"the sponge",problem:"Time to paint! But the brush is missing.",ask:"Brush, please",use:"Use the sponge",doing:"paint",parts:[{id:"sun",word:"the sun",colour:"#f4c430"},{id:"house",word:"the house",colour:"#e0483b"},{id:"tree",word:"the tree",colour:"#4f9e3a"}],done:{ask:"You asked for the brush. Look at your brush strokes!",other:"You found another way. Look at your sponge prints!",help:"You asked for help, we found the brush together, and you painted it!",finish:"You said you are finished. That is fine: HELPER puts the paints away."}},water:{name:"Watering the plants",missing:"can",other:"cup",missingWord:"the watering can",otherWord:"a cup",problem:"Time to water the plants! But the watering can is missing.",ask:"Watering can, please",use:"Use a cup",doing:"water",parts:[{id:"red",word:"the first plant",colour:"#e0483b"},{id:"yellow",word:"the middle plant",colour:"#f4c430"},{id:"purple",word:"the last plant",colour:"#9061c2"}],done:{ask:"You asked for the watering can. The plants have flowers!",other:"You found another way: a cup works too. The plants have flowers!",help:"You asked for help, we found the watering can together, and the plants have flowers!",finish:"You said you are finished. That is fine: the plants can wait for later."}}};y(Yt,"*");var Xa={table:{word:"Under the table",pic:`<rect x="6" y="18" width="52" height="7" rx="2" fill="#b8865a" stroke="${ee}" stroke-width="2.5"/><path d="M12 25V58M52 25V58" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/><path d="M20 58H44" stroke="${ee}" stroke-width="2" stroke-dasharray="3 3"/>`},box:{word:"In the box",pic:`<path d="M8 26H56V58H8Z" fill="#d79a55" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M8 26L16 14H48L56 26" fill="#e7b277" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/>`},curtain:{word:"Behind the curtain",pic:`<path d="M8 6H56" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M10 6Q14 32 8 58H30Q26 32 30 6Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 6Q38 32 34 58H56Q50 32 54 6Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`}};y(Xa,"*");function If(e,t,a){let o=t.colour;if(e==="paint"){let c={sun:`<circle cx="50" cy="52" r="30" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/><path d="M50 8V16M50 88V96M6 52H14M86 52H94M19 21L25 27M75 77L81 83M81 21L75 27M25 77L19 83" stroke="${ee}" stroke-width="3" stroke-linecap="round"/>`,house:`<path d="M24 50H76V90H24Z" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/><path d="M18 50L50 18L82 50Z" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="68" width="12" height="22" fill="#fff" stroke="${ee}" stroke-width="2.5"/>`,tree:`<rect x="44" y="62" width="12" height="30" fill="${a?"#8a5a2b55":"#fff"}" stroke="${ee}" stroke-width="3"/><circle cx="50" cy="40" r="26" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/>`}[t.id],h={sun:"M30 42Q50 30 70 42M26 54Q50 42 74 54M30 66Q50 56 70 66",house:"M30 58H70M30 70H42M58 70H70M30 82H42M58 82H70M34 44L50 28L66 44",tree:"M32 32Q50 22 68 32M28 44Q50 34 72 44M34 56Q50 48 66 56"}[t.id],g={sun:[[40,42],[60,42],[50,56],[38,62],[62,62]],house:[[34,60],[66,60],[34,78],[66,78],[50,38]],tree:[[38,32],[60,30],[50,44],[36,50],[64,50]]}[t.id],f=a==="brush"?`<path d="${h}" fill="none" stroke="${o}" stroke-width="7" stroke-linecap="round"/>`:a==="sponge"?g.map(([u,m])=>`<rect x="${u-7}" y="${m-6}" width="14" height="12" rx="3" fill="${o}"/><circle cx="${u-2}" cy="${m-1}" r="1.6" fill="#fff" opacity=".7"/><circle cx="${u+3}" cy="${m+2}" r="1.4" fill="#fff" opacity=".7"/>`).join(""):"";return nn(c+f,"0 0 100 100","ms-part-art")}let i=`<path d="M28 70H72L66 96H34Z" fill="#c4613f" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70H72" stroke="${ee}" stroke-width="3"/><ellipse cx="50" cy="71" rx="20" ry="3" fill="${a?"#3e2a1a":"#7a5236"}"/>`,s=`<path d="M50 70V58" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q40 54 38 60Q44 64 50 62ZM50 60Q60 52 62 58Q56 62 50 60Z" fill="#79b84a" stroke="${ee}" stroke-width="1.5"/>`,n=[0,72,144,216,288].map(c=>{let h=c*Math.PI/180;return`<circle cx="${(50+9*Math.sin(h)).toFixed(1)}" cy="${(26-9*Math.cos(h)).toFixed(1)}" r="7" fill="${t.colour}" stroke="${ee}" stroke-width="1.5"/>`}).join(""),d=`<path d="M50 70V30" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 56Q38 46 34 54Q42 60 50 56ZM50 48Q62 38 66 46Q58 52 50 48Z" fill="#79b84a" stroke="${ee}" stroke-width="1.5"/>${n}<circle cx="50" cy="26" r="5" fill="#f6d55c" stroke="${ee}" stroke-width="1.5"/>`,p=a==="can"?'<path d="M84 8Q70 30 62 68M90 12Q78 34 68 68" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-linecap="round" opacity=".9"/>':a==="cup"?'<path d="M58 54Q60 58 58 60Q56 58 58 54ZM66 48Q68 52 66 54Q64 52 66 48ZM62 62Q64 66 62 68Q60 66 62 62Z" fill="#7cc4e8"/><path d="M54 68Q60 64 66 68" fill="none" stroke="#7cc4e8" stroke-width="2.5"/>':"";return nn(i+(a?d:s)+p,"0 0 100 100","ms-part-art")}function wx(e){let t=Yt[e.scene],a=e.helper&&I.find(g=>g.id===e.helper),o=a?q(a,"happy","","8-12").replace(/<svg viewBox="0 0 140 200" aria-hidden="true"/,'<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'):we({mood:e.how?"happy":"ok"}).replace('<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"','<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'),i=132,s=`<rect x="20" y="${i}" width="230" height="12" rx="4" fill="#b8865a" stroke="${ee}" stroke-width="3"/><path d="M34 144V206M236 144V206" stroke="#8f6a43" stroke-width="10" stroke-linecap="round"/>`,n=(g,f,u=44,m=!1)=>`<svg x="${f}" y="${i-u*58/64}" width="${u}" height="${u}" viewBox="0 0 64 64"${m?' opacity=".8"':""}>${m?sn[g].replace(/stroke="#2b2118"/g,'stroke="#2b2118" stroke-dasharray="4 3"').replace(/fill="[^"]+"/g,'fill="none"'):sn[g]}</svg>`,d;if(e.scene==="paint"){let g=["#f4c430","#e0483b","#4f9e3a"].map((u,m)=>`<path d="M${48+m*30} ${i-18}H${70+m*30}L${68+m*30} ${i}H${50+m*30}Z" fill="#fff" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${59+m*30}" cy="${i-18}" rx="11" ry="3" fill="${u}" stroke="${ee}" stroke-width="2"/>`).join(""),f=`<path d="M154 ${i-34}H180V${i}H154Z" fill="#dff0f7" stroke="${ee}" stroke-width="2.5"/>`;d=`<rect x="56" y="14" width="130" height="92" fill="#fff" stroke="${ee}" stroke-width="3"/><circle cx="62" cy="20" r="3" fill="#d1453b"/><circle cx="180" cy="20" r="3" fill="#d1453b"/>${g}${f}${e.tool?"":`<svg x="148" y="${i-70}" width="40" height="40" viewBox="0 0 64 64" opacity=".6">${sn.brush.replace(/fill="[^"]+"/g,'fill="none"').replace(/stroke="(#[0-9a-f]+)"/g,'stroke="$1" stroke-dasharray="4 3"')}</svg>`}${e.tool==="sponge"?"":n("sponge",196,46)}`}else{let g=Yt.water.parts.map((f,u)=>`<svg x="${30+u*46}" y="${i-59.5}" width="62" height="62" viewBox="0 0 100 100">${If("water",f,null).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`).join("");d=`<path d="M108 34V46Q108 54 116 54" fill="none" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="32" r="3" fill="${ee}"/>${e.tool?"":n("can",94,50,!0).replace(/ y="[^"]+"/,' y="46"')}${g}${e.tool==="cup"?"":n("cup",196,40)}`}let p=`<rect x="212" y="18" width="76" height="70" fill="#cfe6f2" stroke="#a88a63" stroke-width="4"/><path d="M250 18V88M212 53H288" stroke="#a88a63" stroke-width="3"/><path d="M204 12H296" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M206 12Q210 50 204 96H226Q222 50 226 12Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2" stroke-linejoin="round"/><path d="M274 12Q278 50 274 96H294Q290 50 294 12Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2" stroke-linejoin="round"/>`,c=`<path d="M256 176H296V200H256Z" fill="#d79a55" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><path d="M256 176L262 168H290L296 176" fill="#e7b277" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`;return`<svg viewBox="0 0 400 214" class="ms-room" aria-hidden="true"><rect width="400" height="214" fill="${a?"#eceff1":"#f6eedd"}"/><rect y="200" width="400" height="14" fill="#e3caa1"/><path d="M0 200H400" stroke="#cdb185" stroke-width="3"/>${p}${c}${s}${d}${o}</svg>`}var xx={brush:z("brush"),can:z("watering can"),sponge:z("sponge"),cup:z("cup")},Hi=e=>r(xx[e]||e),Wi=e=>{var t;return e.helper&&((t=I.find(a=>a.id===e.helper))==null?void 0:t.name)||r("Teddy")},Nf={id:"missing",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="40" height="32" fill="#fff" stroke="${ee}" stroke-width="3"/><circle cx="20" cy="22" r="7" fill="#f4c430" stroke="${ee}" stroke-width="2"/><path d="M30 40L44 26" stroke="${ee}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="48" cy="46" r="13" fill="#4f7fd1" stroke="${ee}" stroke-width="3"/><path d="M44 42Q44 37 48 37Q53 37 52 42Q51 45 48 46V49M48 53V54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){let d=L(t,a,e,o,i,s.bag),p=Yt[d]?d:"paint";s.bag.push(p);let c=T(i+o*41),h=t.child.calm||se(t.child)==="3-5"?2:3,g=I.find(f=>f.name===n)||I.find(f=>f.id==="mia");return{target:p,scene:p,helper:se(t.child)==="8-12"?g.id:"",parts:Yt[p].parts.slice(0,h).map(f=>f.id),phase:"choose",how:null,tool:null,held:!1,hidden:c.pick(Object.keys(Xa)),looked:[],done:[]}},say(e){let t=Yt[e.scene];if(e.phase==="choose")return r`${t.problem} What will you do?`;if(e.phase==="look")return r`${Wi(e)}: “Let’s look together. Where could it be?”`;let a=t.doing==="paint"?r("Paint the picture"):r("Water the plants"),o=Hi(e.tool);if(e.done.length||e.held)return t.doing==="paint"?r`${a}: tap the next part, or drag the ${o} there.`:r`${a}: tap the next plant, or drag the ${o} there.`;let i=e.how==="ask"?r`${Wi(e)}: “Here you are!” `:e.how==="help"?r("Found it! "):"";return t.doing==="paint"?r`${i}${a} with the ${o}: tap it, then tap a part.`:r`${i}${a} with the ${o}: tap it, then tap a plant.`},doneSay:e=>Yt[e.scene].done[e.how].replace("HELPER",Wi(e)),donePic:e=>e.how==="finish"?ba("finished"):rn(e.tool,"ms-done-pic"),how:e=>e.how,model(e){let t=Yt[e.scene];if(e.phase==="choose")return r`Any of these works: “${t.ask}”, ${t.use.toLowerCase()}, ask for help, or say you are finished.`;if(e.phase==="look")return r`Look ${Xa[e.hidden].word.toLowerCase()}.`;if(!e.held)return r`Tap the ${Hi(e.tool)} to pick it up.`;let a=t.parts.find(o=>e.parts.includes(o.id)&&!e.done.includes(o.id));return a?r`Now tap ${a.word}.`:""},cue(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return`[data-act="msLook"][data-arg="${e.hidden}"]`;if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:null},focus(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return'[data-act="msLook"]:not([disabled])';if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:'[data-act="msTool"]'},view(e){let t=Yt[e.scene],a=l`<div class="ms-room-box">
      <p class="visually-hidden">
        ${r`${t.problem} ${e.scene==="paint"?r("On the table: paint pots, an empty brush jar and a sponge. A blank sheet of paper is on the wall."):r("On the table: three plants in pots and a cup. The hook for the watering can is empty.")} ${Wi(e)} is standing by a box on the floor and a window with curtains.`}
      </p>
      ${b(wx(e))}
    </div>`;if(e.phase==="choose")return l`<div class="ms ms-choose">
        ${a}
        <div class="ms-choices" role="group" aria-label="${r`What will you do?`}">
          <button class="ms-choice ms-ask" data-act="msAsk">
            <span class="ms-bubble">${b(rn(t.missing))}</span><span>${t.ask}</span>
          </button>
          <button class="ms-choice ms-other" data-act="msOther">
            ${b(rn(t.other))}<span>${t.use}</span>
          </button>
          <button class="ms-choice ms-help" data-act="msHelp">
            ${ba("help")}<span>${r`Help, please`}</span>
          </button>
          <button class="ms-choice ms-finish" data-act="msFinish">
            ${ba("finished")}<span>${r`I’m finished`}</span>
          </button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="ms ms-look">
        ${a}
        <div class="ms-spots" role="group" aria-label="${r`Where could it be?`}">
          ${Object.entries(Xa).map(([i,s])=>{let n=e.looked.includes(i);return l`<button
              class="ms-spot ${n?"empty":""}"
              data-act="msLook"
              data-arg="${i}"
              ${n?l`disabled`:""}
            >
              ${b(nn(Xa[i].pic))}<span>${s.word}</span>${n?l`<small>${r`Not here`}</small>`:""}
            </button>`})}
        </div>
      </div>`;let o=Hi(e.tool);return l`<div class="ms ms-use ms-${e.scene}">
      <div class="ms-tray" role="group" aria-label="${r`Your ${o}`}">
        <button
          class="ms-tool ${e.held?"on":""}"
          data-act="msTool"
          data-drag="tool"
          aria-pressed="${e.held}"
          aria-label="${r`The ${o}`}"
        >
          ${b(rn(e.tool))}
        </button>
        ${e.how==="help"?l`<p class="ms-note">
              ${r`Found ${Xa[e.hidden].word.toLowerCase()}, together with ${Wi(e)}.`}
            </p>`:""}
      </div>
      <div
        class="ms-paper"
        role="group"
        aria-label="${t.doing==="paint"?r("The picture"):r("The plants")}"
      >
        ${t.parts.filter(i=>e.parts.includes(i.id)).map(i=>{let s=e.done.includes(i.id);return l`<button
              class="ms-part ${s?"done":""}"
              data-act="msUse"
              data-arg="${i.id}"
              data-drop="p:${i.id}"
              aria-label="${i.word}${s?t.doing==="paint"?r`: painted with the ${Hi(e.tool)}`:r(": watered, it has a flower"):""}"
            >
              ${b(If(e.scene,i,s?e.tool:null))}
            </button>`})}
      </div>
    </div>`},act:{msAsk(e,t){if(!(t.done||e.phase!=="choose"))return e.how="ask",e.tool=Yt[e.scene].missing,e.phase="use","say"},msOther(e,t){if(!(t.done||e.phase!=="choose"))return e.how="other",e.tool=Yt[e.scene].other,e.phase="use","say"},msHelp(e,t){if(!(t.done||e.phase!=="choose"))return e.how="help",e.phase="look","say"},msFinish(e,t,a,o){if(!(t.done||e.phase!=="choose"))return e.how="finish",o&&(o.trials=Math.min(o.trials,o.done+1)),"right"},msLook(e,t,a){if(!(t.done||e.phase!=="look"||!Xa[a]||e.looked.includes(a)))return a!==e.hidden?(e.looked.push(a),t.sayNow=r`Not ${Xa[a].word.toLowerCase()}.`,"step"):(e.tool=Yt[e.scene].missing,e.phase="use","say")},msTool(e,t){if(!(t.done||e.phase!=="use"))return e.held=!e.held,"step"},msUse(e,t,a){if(!(t.done||e.phase!=="use"||!e.parts.includes(a)))return e.held?(e.done.includes(a)||e.done.push(a),e.done.length===e.parts.length?"right":"step"):(t.sayNow=r`Pick up the ${Hi(e.tool)} first.`,"step")}},drop(e,t,a,o){if(!(a!=="tool"||!o.startsWith("p:")||e.phase!=="use"))return e.held=!0,this.act.msUse(e,t,o.slice(2))},praise:()=>r("You solved it!")};var St="#2e3a3f",Io=e=>I.find(t=>t.id===e),_e={cup:{one:"cup",many:"cups",art:`<path d="M-9 -20H9L7 0H-7Z" fill="#7cc4e8" stroke="${St}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -15Q16 -14 14 -8Q13 -5 8 -5" fill="none" stroke="${St}" stroke-width="2"/>`},plate:{one:"plate",many:"plates",art:`<ellipse cx="0" cy="-3" rx="16" ry="4" fill="#fff" stroke="${St}" stroke-width="2"/><ellipse cx="0" cy="-3.6" rx="8" ry="2" fill="none" stroke="#c9d6dc" stroke-width="1.5"/>`},spoon:{one:"spoon",many:"spoons",art:`<path d="M-15 -1.5H4" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><ellipse cx="10" cy="-2" rx="6" ry="2.6" fill="#c3cad1" stroke="${St}" stroke-width="1.5"/>`}};y(_e,["one","many"]);var yx=(e,t="ec-thing-pic")=>`<svg viewBox="-20 -24 40 28" class="${t}" aria-hidden="true"><g>${_e[e].art}</g></svg>`;function kx(e,t){let a=Math.min(t,6),o=Array.from({length:a},(i,s)=>`<g transform="translate(0 ${e==="cup"?-s*5:-s*4})">${_e[e].art}</g>`).join("");return`<svg viewBox="-24 -${a*5+26} 48 ${a*5+30}" class="ec-stack-pic" aria-hidden="true"><path d="M-22 1H22" stroke="${St}" stroke-width="2.5" stroke-linecap="round"/>${o}</svg>`}function Cf(e,t){let a=`<path d="M18 34Q18 22 30 22H70Q82 22 82 34V100H18Z" fill="#c98f5e" stroke="${St}" stroke-width="2.5"/><path d="M26 32H74" stroke="#a86f42" stroke-width="3"/>`,o=e?`<svg x="8" y="10" width="84" height="100" viewBox="14 0 112 133">${q(Io(e),"happy").replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`:"",i=`<rect x="-2" y="96" width="104" height="10" fill="#e9c58f" stroke="${St}" stroke-width="2.5"/><rect x="-2" y="106" width="104" height="24" fill="#d2a46a" stroke="${St}" stroke-width="2.5"/>`,s=t?`<g transform="translate(50 103)">${_e[t].art}</g>`:"";return`<svg viewBox="0 0 100 130" class="ec-seat-pic" aria-hidden="true">${a}${o}${i}${s}</svg>`}var $x=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="38" width="56" height="8" fill="#e9c58f" stroke="${St}" stroke-width="2.5"/><rect x="8" y="46" width="6" height="14" fill="#d2a46a" stroke="${St}" stroke-width="2"/><rect x="50" y="46" width="6" height="14" fill="#d2a46a" stroke="${St}" stroke-width="2"/><g transform="translate(16 40) scale(.7)">${_e.cup.art}</g><g transform="translate(32 40) scale(.7)">${_e.cup.art}</g><g transform="translate(48 40) scale(.7)">${_e.cup.art}</g><circle cx="16" cy="18" r="7" fill="#f2c9a0" stroke="${St}" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#8d5a3b" stroke="${St}" stroke-width="2"/><circle cx="48" cy="18" r="7" fill="#f2c9a0" stroke="${St}" stroke-width="2"/></svg>`,Nr=(e,t)=>{var a;return((a=Io(e.seats[t]))==null?void 0:a.name)||r("Someone")},Bi=e=>e.seats.map((t,a)=>t?a:-1).filter(t=>t>=0),ln=e=>Bi(e).filter(t=>!e.given[t]),vx=e=>e.stack,Of={id:"enough",icon:$x,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=_e[n]?n:"cup",p=T(i+o*59),c=R(t.child),h=(t.child.calm?2:2+c)+(o>1?1:0),g=p.shuffle(I.map(m=>m.id)),f=[...g.slice(0,h),null],u=o===0&&!s.watched;return s.watched=!0,{target:d,thing:d,step:c,seats:f,joiner:g[h],given:f.map(()=>!1),moves:[],demo:u?{seats:g.slice(h+1,h+3),given:[!1,!1]}:null,phase:u?"watch":c>=2?"count":"set",joined:!1,stack:c>=2?0:h+3,taken:0,held:!1,checked:!1}},say(e){let t=_e[e.thing];return e.phase==="watch"?e.demo.given.every(Boolean)?r`Everyone at Teddy’s table has one ${t.one}. Now you set the next table.`:r`Watch Teddy: one ${t.one} for each person.`:e.phase==="count"?r`How many ${t.many} do we need? Count the people, then take that many.`:e.joined&&!e.given[e.seats.length-1]?r`${Nr(e,e.seats.length-1)} sat down. Does everyone still have one?`:r`Give each person one ${t.one}. Then check: does everyone have one?`},doneSay(e){let t=Bi(e).length,a=_e[e.thing];return r`Everyone has one ${a.one}: ${t} people, ${t} ${a.many}.`},donePic:e=>yx(e.thing,"ec-done-pic"),model(e){let t=_e[e.thing];if(e.phase==="watch")return r("Tap “Show me” and watch Teddy.");if(e.phase==="count")return r`Count the people: ${Bi(e).length}. Take ${Bi(e).length} ${t.many}.`;let a=ln(e);return a.length?r`${Nr(e,a[0])} still needs one ${t.one}.`:r("Everyone has one. Tap “Does everyone have one?”.")},cue(e){if(e.phase==="watch")return e.demo.given.every(Boolean)?'[data-act="ecNext"]':'[data-act="ecWatch"]';if(e.phase==="count")return`[data-act="ecCount"][data-arg="${Bi(e).length}"]`;let t=ln(e);return t.length&&!vx(e)?'[data-act="ecMore"]':t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},focus(e){if(e.phase==="watch")return'[data-act="ecWatch"]:not([disabled]), [data-act="ecNext"]';if(e.phase==="count")return'[data-act="ecCount"]';let t=ln(e);return t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},undo(e,t){if(t.done||e.phase!=="set")return null;let a=e.moves.filter(o=>e.given[o]).at(-1);return a===void 0?null:["ecTake",String(a)]},view(e,t){let a=_e[e.thing];if(e.phase==="watch"){let s=e.demo.given.every(Boolean);return l`<div class="ec ec-watch">
        <div class="ec-row">
          <div class="ec-teddy" aria-hidden="true">${b(we({mood:"happy"}))}</div>
          <div class="ec-table ec-demo" role="group" aria-label="${r`Teddy’s table`}">
            ${e.demo.seats.map((n,d)=>l`<div
                  class="ec-seat"
                  role="img"
                  aria-label="${Io(n).name}${e.demo.given[d]?r`: has a ${a.one}`:""}"
                >
                  ${b(Cf(n,e.demo.given[d]?e.thing:null))}<b>${Io(n).name}</b>
                </div>`)}
          </div>
        </div>
        ${s?l`<button class="big-btn go ec-next" data-act="ecNext">${r`Now my table`}</button>`:l`<button class="big-btn ec-show" data-act="ecWatch">${r`▶ Show me`}</button>`}
      </div>`}let o=e.seats.length-1,i=l`<div class="ec-table" role="group" aria-label="${r`The snack table`}">
      ${e.seats.map((s,n)=>{let d=e.given[n],p=s?`${Io(s).name}: ${d?r`has a ${a.one}`:r`no ${a.one} yet`}`:r("Empty chair: nobody is sitting here yet");return l`<button
          class="ec-seat ${s?"":"empty"} ${d?"has":""} ${n===o&&e.joined?"joined":""} ${t.wrongId===String(n)?"nope":""}"
          data-act="ecGive"
          data-arg="${n}"
          data-drop="seat:${n}"
          aria-label="${p}"
          ${e.phase==="count"?l`disabled`:""}
        >
          ${b(Cf(s,d?e.thing:null))}<b>${s?Io(s).name:r("Empty chair")}</b>
        </button>`})}
    </div>`;return e.phase==="count"?l`<div class="ec ec-count">
        ${i}
        <div class="ec-numbers" role="group" aria-label="${r`How many ${a.many} to take?`}">
          ${[2,3,4,5,6,7].map(s=>l`<button class="ec-number" data-act="ecCount" data-arg="${s}">
                <b>${s}</b><span>${s===1?a.one:a.many}</span>
              </button>`)}
        </div>
      </div>`:l`<div class="ec ec-set">
      ${i}
      <div class="ec-side">
        <button
          class="ec-stack ${e.held?"on":""}"
          data-act="ecPick"
          data-drag="thing"
          aria-pressed="${e.held}"
          aria-label="${r`${a.many} in the tray: ${e.stack}`}"
          ${fe(!e.stack,"card")}
        >
          ${b(kx(e.thing,e.stack))}<span
            >${t.done?r`${e.stack} left in the tray`:`${e.stack} ${e.stack===1?a.one:a.many}`}</span
          >
        </button>
        ${e.step>=2&&!t.done?l`<button class="soft-btn ec-more" data-act="ecMore">${r`＋ Get one more`}</button>
              <button class="soft-btn ec-back" data-act="ecBack" ${e.stack?"":l`disabled`}>
                ${r`− Put one back`}
              </button>`:""}
        ${t.done?"":l`<button class="big-btn go ec-check" data-act="ecCheck">
              ${r`✓ Does everyone have one?`}
            </button>`}
      </div>
    </div>`},act:{ecWatch(e,t){if(e.phase!=="watch")return;let a=e.demo.given.indexOf(!1);if(!(a<0))return e.demo.given[a]=!0,t.sayNow=r`Teddy: “One ${_e[e.thing].one} for ${Io(e.demo.seats[a]).name}.”`,"step"},ecNext(e,t){if(!(e.phase!=="watch"||!e.demo.given.every(Boolean)))return e.phase=e.step>=2?"count":"set","say"},ecCount(e,t,a){if(e.phase==="count")return e.stack=+a,e.taken=+a,e.phase="set",t.sayNow=r`You took ${a} ${_e[e.thing].many}.`,"step"},ecPick(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.held=!e.held,"step"},ecGive(e,t,a){if(t.done||e.phase!=="set")return;let o=+a,i=_e[e.thing];if(o in e.seats)return e.held=!1,e.seats[o]?e.given[o]?(t.sayNow=r`${Nr(e,o)} already has a ${i.one}.`,"miss"):e.stack?(e.stack--,e.given[o]=!0,e.moves.push(o),e.checked=!1,t.sayNow=r`One ${i.one} for ${Nr(e,o)}.`,"step"):(t.sayNow=r`The tray is empty.${e.step>=2?r(" Get one more from the cupboard."):""}`,"step"):(t.sayNow=r`Nobody is sitting there yet. A ${i.one} is for a person.`,"miss")},ecTake(e,t,a){if(t.done||e.phase!=="set")return;let o=+a;if(e.given[o])return e.given[o]=!1,e.stack++,e.moves=e.moves.filter(i=>i!==o),t.sayNow=r`The ${_e[e.thing].one} goes back to the tray.`,"step"},ecMore(e,t){if(!(t.done||e.phase!=="set"))return e.stack++,t.sayNow=r`One more ${_e[e.thing].one} from the cupboard.`,"step"},ecBack(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.stack--,e.held=!1,t.sayNow=r`One ${_e[e.thing].one} goes back in the cupboard.`,"step"},ecCheck(e,t){if(t.done||e.phase!=="set")return;let a=_e[e.thing],o=ln(e);if(o.length)return t.wrongId=String(o[0]),t.wrongSay=r`${Nr(e,o[0])}: “I still need a ${a.one}!”`,"wrong";if(!e.joined){let i=e.seats.length-1;return e.joined=!0,e.seats[i]=e.joiner,t.sayNow=r`Everyone has one. Look: ${Nr(e,i)} is coming to sit down!`,"step"}return e.step>=2&&e.stack?(t.sayNow=E(e.stack,"Everyone has one, and {n} {thing} is left in the tray. Put it back in the cupboard.","Everyone has one, and {n} {thing} are left in the tray. Put them back in the cupboard.",{thing:e.stack===1?a.one:a.many}),"step"):"right"}},drop(e,t,a,o){if(!(a!=="thing"||!o.startsWith("seat:")||e.phase!=="set"))return this.act.ecGive(e,t,o.slice(5))},praise:()=>r("Enough for everyone!")};var Vt={slide:{name:"At the playground",at:"at the playground",what:[["slide","went down the slide"],["ball","played ball"],["swing","went on the swing"],["sand","played in the sand"]],best:"What was the best bit?"},sandwich:{name:"Lunch",at:"at lunch",what:[["sandwich","ate a sandwich"],["apple","had an apple"],["ice-cream","had ice cream"],["🥤","spilled my drink"]],best:"What did you eat?"},bus:{name:"A bus ride",at:"on the bus",what:[["bus","waited for the bus"],["🎫","showed my ticket"],["🪟","looked out of the window"],["🔔","pressed the bell"]],best:"Where did you go?"},cake:{name:"A birthday party",at:"at a birthday party",what:[["cake","ate birthday cake"],["balloon","got a balloon"],["present","gave a present"],["🎶","sang Happy Birthday"]],best:"Whose birthday was it?"},paint:{name:"Art time",at:"at art time",what:[["paint","painted a picture"],["✂️","cut out shapes"],["🖍️","drew with crayons"],["🧽","cleaned up"]],best:"What did you make?"},book:{name:"Story time",at:"at story time",what:[["book","listened to a story"],["🐻","liked the bear in it"],["🔤","read some words"],["🙋","answered a question"]],best:"What was the story about?"},bicycle:{name:"A bike ride",at:"on a bike ride",what:[["bicycle","rode my bike"],["scooter","rode a scooter"],["🌳","went to the park"],["duck","saw some ducks"]],best:"Where did you ride?"},bucket:{name:"At the beach",at:"at the beach",what:[["bucket","built a sandcastle"],["shell","found a shell"],["🌊","splashed in the sea"],["ice-cream","had ice cream"]],best:"What did you find?"}};y(Vt,"*");var Bf=[["👩","Mum"],["👨","Dad"],["👵","Grandma"],["👴","Grandad"],["🧑‍🏫","my teacher"],["🧒","my friend"],["👧","my sister"],["👦","my brother"]];y(Bf,"*");var Ef=[["😊","it was fun"],["🥱","I was tired"],["😢","I felt sad"],["🩹","I got a plaster"],["🏠","we went home"],["🤗","we had a hug"]];y(Ef,"*");var No=["who","what","end"],dn={who:"Who was there?",what:"What happened?",end:"How did it end?"};y(dn,"*");var Zd=e=>e[0].toUpperCase()+e.slice(1),Vd=(e,t,a="")=>l`${b(N(e,"lg"))}<span class="md-words ${a}">${Zd(t)}</span>`,Pf=e=>lo(e)?S(e,{photo:!0,cls:"md-photo"}):b(N(e,"lg"));function Cr(e,t){let a=Vt[e.event];return t==="who"?r`I was ${a.at} with ${e.who[1]}.`:t==="what"?ve()?`I ${e.what[1]}.`:`${Zd(e.what[1])}.`:r`In the end, ${e.end[1]}.`}function Hf(e){let t=Vt[e.event];return e.step===0?{text:r("Was it fun?"),answers:[["👍","yes"],["👎","no"],["🤷",r("a bit")]]}:e.step===1?{text:t.best,answers:t.what.map(([a,o])=>[a,o])}:{text:r("Would you do it again?"),answers:[["👍",r("yes, again")],["👎",r("no thanks")],["🤔",r("maybe, with a change")]]}}var Wf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="23.5" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="43" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="12.5" cy="22" r="4" fill="#f2c9a0" stroke="#2e3a3f" stroke-width="1.5"/><path d="M27 32L32 20L37 32Z" fill="#4f9e3a"/><path d="M47 25Q51.5 31 56 25" fill="none" stroke="#2e3a3f" stroke-width="2"/><path d="M12 44H52Q56 44 56 48V54Q56 58 52 58H26L18 62V58H12Q8 58 8 54V48Q8 44 12 44Z" fill="#e9e2fb" stroke="#2e3a3f" stroke-width="2.5"/></svg>',Rf={id:"myday",icon:Wf,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s,friend:n}){var u;let d=T(i+o*67),p=R(t.child),c=L(t,a,e,o,i,s.bag),h=((u=a==null?void 0:a.targets)!=null&&u.length?a.targets:e.targets).filter(m=>Vt[m]);s.bag.push(c);let g=[c,...d.shuffle(h.filter(m=>m!==c))].filter(m=>Vt[m]).slice(0,t.child.calm?2:4),f=d.pick(I.filter(m=>m.id!==(n==null?void 0:n.id)));return{target:null,step:p,events:g,parts:p===0||t.child.calm?["who","what"]:No,phase:"event",event:null,who:null,what:null,end:null,told:0,listener:f.id,answer:null,people:d.shuffle(Bf).slice(0,4),ends:d.shuffle(Ef).slice(0,4)}},say(e){if(e.phase==="event")return r("Tell me about your day! What happened? Choose something real.");if(No.includes(e.phase))return r`${dn[e.phase]} Choose a picture.`;if(e.phase==="tell")return e.told?r("Tell the next part: point to the next picture."):r("Now tell the whole story. Point to each picture as you tell it.");let t=I.find(a=>a.id===e.listener);return r`${t.name} was not there. ${t.name} asks: “${Hf(e).text}”`},doneSay(e){let t=I.find(o=>o.id===e.listener),a=e.answer&&e.answer!=="own"?`${Zd(e.answer)}! `:"";return r`${t.name}: “${a}Thank you for telling me about your day.”`},donePic:()=>Wf,model(e){return e.phase==="event"?r("Choose what happened today, like the playground or lunch."):e.phase==="who"?r`Who was there? For example: “${e.people[0][1]}”.`:e.phase==="what"?r("What happened? Choose one picture."):e.phase==="end"?r("How did it end? Choose one picture."):e.phase==="tell"?r`Point to picture ${e.told+1} and tell it: “${Cr(e,e.parts[e.told])}”`:r("Answer with a picture, or in your own way.")},cue(e){return e.phase==="event"?'[data-act="mdEvent"]':No.includes(e.phase)?'[data-act="mdPick"]':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},focus(e){return e.phase==="event"?'[data-act="mdEvent"]':No.includes(e.phase)?'[data-act="mdPick"]:not([disabled])':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},undo(e,t){return t.done?null:(No.includes(e.phase)||e.phase==="tell")&&e.parts.filter(o=>e[o]).length?["mdBack"]:null},view(e,t){if(e.phase==="event")return l`<div class="md md-event">
        <div class="md-cards" role="group" aria-label="${r`What happened today?`}">
          ${e.events.map(d=>l`<button class="md-card md-event-card" data-act="mdEvent" data-arg="${d}">
                ${Pf(d)}<span class="md-words">${Vt[d].name}</span>
              </button>`)}
        </div>
      </div>`;let a=Vt[e.event],o=l`<ol class="md-strip" aria-label="${r`Your story: ${a.name}`}">
      ${e.parts.map((d,p)=>{let c=e[d],h=e.phase===d,g=e.phase==="tell",f=c?Vd(c[0],d==="who"?r`with ${c[1]}`:c[1]):l`<span class="md-ask">${dn[d]}</span>`;return l`<li
          class="md-slot ${c?"full":""} ${h?"now":""} ${g&&p<e.told?"told":""}"
        >
          <span class="md-num" aria-hidden="true">${p+1}</span>
          ${g?l`<button
                class="md-tell ${t.wrongId===String(p)?"nope":""}"
                data-act="mdTell"
                data-arg="${p}"
                aria-label="${r`Part ${p+1}: ${Cr(e,d)}${p<e.told?r(" (told)"):""}`}"
              >
                ${f}${Te(p<e.told)}
              </button>`:l`<span class="md-slot-in">${f}</span>`}
        </li>`})}
    </ol>`,i=l`<p class="md-where">${Pf(e.event)}<b>${a.name}</b></p>`;if(No.includes(e.phase)){let d=e.phase==="who"?e.people:e.phase==="what"?a.what:e.ends,p=e[e.phase];return l`<div class="md md-build">
        <div class="md-top">${i}${o}</div>
        <div class="md-cards" role="group" aria-label="${dn[e.phase]}">
          ${d.map(([c,h])=>l`<button
                class="md-card"
                data-act="mdPick"
                data-arg="${h}"
                ${fe((p==null?void 0:p[1])===h,"card")}
              >
                ${Vd(c,h)}${Te((p==null?void 0:p[1])===h)}
              </button>`)}
        </div>
      </div>`}if(e.phase==="tell")return l`<div class="md md-telling">
        <div class="md-top">${i}${o}</div>
        ${e.told?l`<p class="md-said" aria-live="polite">
              ${e.parts.slice(0,e.told).map(d=>Cr(e,d)).join(" ")}
            </p>`:""}
      </div>`;let s=I.find(d=>d.id===e.listener),n=Hf(e);return l`<div class="md md-question">
      <div class="md-top">${o}</div>
      <div class="md-listener">
        <span class="md-face" aria-hidden="true">${b(q(s,"surprised"))}</span>
        <p class="md-bubble"><b>${s.name}</b> ${r`wasn’t there. “${n.text}”`}</p>
      </div>
      <div class="md-cards md-answers" role="group" aria-label="${r`Your answer`}">
        ${n.answers.map(([d,p])=>l`<button class="md-card" data-act="mdAnswer" data-arg="${p}">
              ${Vd(d,p)}
            </button>`)}
        <button class="md-card md-own" data-act="mdAnswer" data-arg="own">
          ${b(N("💬","lg"))}<span class="md-words">${r`Answered in my own way`}</span>
        </button>
      </div>
    </div>`},act:{mdEvent(e,t,a){if(!(e.phase!=="event"||!Vt[a]))return e.event=a,e.target=a,e.phase=e.parts[0],"say"},mdPick(e,t,a){if(!No.includes(e.phase))return;let o=e.phase==="who"?e.people:e.phase==="what"?Vt[e.event].what:e.ends,i=o.find(n=>n[1]===a);if(!i)return;e[e.phase]=i;let s=e.parts[e.parts.indexOf(e.phase)+1];return t.sayNow=Cr(e,e.phase),e.phase=s||"tell","step"},mdBack(e,t){let a=e.parts.filter(i=>e[i]),o=a[a.length-1];if(o)return e[o]=null,e.told=0,e.phase=o,"say"},mdTell(e,t,a){if(e.phase==="tell")return a=+a,a<e.told?(t.sayNow=Cr(e,e.parts[a]),"step"):a!==e.told?(t.wrongId=String(a),t.sayNow=e.told?r("Tell the next part first."):r("Start with picture 1."),"miss"):(t.sayNow=Cr(e,e.parts[a]),e.told++,e.told===e.parts.length&&(e.phase="question"),"step")},mdAnswer(e,t,a){if(e.phase==="question")return e.answer=a,"right"}},praise:()=>r("Thank you for telling me!")};var na={hello:{words:"Hello time",pic:"👋",place:"classroom",noun:"hello time"},book:{words:"Choose a book",pic:"book",place:"library",noun:"time to choose a book"},snack:{words:"Snack",pic:"apple",place:"classroom",noun:"snack"},music:{words:"Music",pic:"drum",place:"hall",noun:"music"},pe:{words:"PE",pic:"🤸",place:"hall",noun:"PE"},outside:{words:"Play outside",pic:"ball",place:"playground",noun:"outside play"},lunch:{words:"Lunch",pic:"sandwich",place:"dining",noun:"lunch"},paint:{words:"Painting",pic:"paint",place:"classroom",noun:"painting"},blocks:{words:"Building",pic:"building-block",place:"classroom",noun:"building"},draw:{words:"Drawing",pic:"crayon",place:"classroom",noun:"drawing"},puzzle:{words:"Puzzles",pic:"🧩",place:"classroom",noun:"puzzles"}};y(na,"*");var Gd=["hello","book","snack","music","pe","outside","lunch"],Ri=["paint","blocks","draw","puzzle"],Fe={classroom:{name:"Classroom",the:"the classroom",pic:"🏫"},library:{name:"Library",the:"the library",pic:"📚"},hall:{name:"Hall",the:"the hall",pic:"🏛️"},playground:{name:"Playground",the:"the playground",pic:"slide"},dining:{name:"Dining room",the:"the dining room",pic:"🍽️"}};y(Fe,"*");var Tx=Object.keys(Fe),mt={library:{name:"Library closed",sign:"📚",news:"The library is closed today.",type:"place",acts:["book"],to:"classroom",closed:["library","Closed today"],with:["rain","music","swap","picnic","show"]},rain:{name:"Rainy day",sign:"🌧️",news:"It is raining, so we play in the hall.",type:"place",acts:["outside"],to:"hall",closed:["playground","Too wet today"],with:["library","music","swap"]},show:{name:"Hall ready for a show",sign:"🎭",news:"The hall is ready for the school show, so PE is in the playground.",type:"place",acts:["pe"],to:"playground",closed:["hall","Busy today"],with:["library","picnic"]},picnic:{name:"Picnic lunch outside",sign:"☀️",news:"It is sunny: lunch is a picnic in the playground.",type:"place",acts:["lunch"],to:"playground",closed:null,with:["library","show","music","swap"]},swap:{name:"PE and snack swap",sign:"🔄",news:"PE and snack swap places today.",type:"order",acts:["pe","snack"],with:["library","rain","picnic","music"]},music:{name:"No music today",sign:"🎵",news:"The music teacher is away, so there is no music today.",type:"choice",acts:["music"],with:["library","rain","picnic","swap"]}};y(mt,"*");var He=e=>na[e].words,Pt=e=>na[e].noun,Ff=(e,t)=>e.a===t.a&&e.place===t.place,Qf=e=>Object.fromEntries(e.ids.map(t=>mt[t].closed).filter(Boolean)),pn=(e,t)=>e.today.find(a=>a.a===t),_d=(e,t)=>e.today[t].off?!!e.mine[t].chosen:Ff(e.mine[t],e.today[t]),Df=e=>e.today.map((t,a)=>a).filter(t=>!_d(e,t)),cn=e=>e.mine.findIndex(t=>t.off&&!t.chosen),Sx=e=>Array.from({length:e.nOpts},(t,a)=>Ri[(e.optAt+a)%Ri.length]);function Mx(e,t){let a=e.today[t],o=e.usual[t];return a.off?r`${He(a.a)}: not today.`:a.a!==o.a?r`${He(a.a)} is number ${t+1} today.`:r`${He(a.a)} is in ${Fe[a.place].the} today, not ${Fe[o.place].the}.`}function Ei(e){if(e.phase==="spot"){let s=e.changed.find(n=>!e.found.includes(n));return{sel:`[data-act="cpSpot"][data-arg="${s}"]`,i:s}}let t=Df(e)[0];if(t===void 0)return null;let a=e.today[t];if(a.off)return e.mine[t].off?{sel:'[data-act="cpOpt"]',i:t,say:r`Choose something to do instead of ${Pt(a.a)}.`}:e.held===t?{sel:'[data-act="cpOff"]',i:t,say:r`No ${Pt(a.a)} today: it goes in “Not today”.`}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:r`No ${Pt(a.a)} today: it goes in “Not today”.`};let o=e.mine.findIndex(s=>s.a===a.a);if(o!==t){let s=r`${He(a.a)} is number ${t+1} today.`;return e.held===o?{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:s}:{sel:`[data-act="cpCard"][data-arg="${o}"]`,i:t,say:s}}let i=r`${He(a.a)} is in ${Fe[a.place].the} today.`;return e.held===t?{sel:`[data-act="cpRoom"][data-arg="${a.place}"]`,i:t,say:i,room:a.place}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:i,room:a.place}}function Ud(e,t){return e.held=null,Df(e).length?"step":(e.phase="done","right")}function hn(e){e.history.push(e.mine.map(t=>({...t})))}var qf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="36" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><path d="M11 18H23M11 30H23M11 42H23" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><path d="M41 18H53M41 42H53" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><rect x="39" y="25" width="16" height="10" rx="3" fill="#ffd08a" stroke="#c46a1b" stroke-width="2"/><path d="M27 30H37" stroke="#c46a1b" stroke-width="2.5" stroke-dasharray="3 2"/></svg>',Yf={id:"changeplan",icon:qf,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=T(i+o*71),d=R(t.child),p=t.child.calm,c=L(t,a,e,o,i,s.bag);s.bag.push(c),mt[c]||(c="library");let h=[c];d===2&&!p&&h.push(n.pick(mt[c].with));let g=h.map(_=>{var ke;return(ke=mt[_].closed)==null?void 0:ke[0]}).filter(Boolean),f=[...new Set(h.flatMap(_=>mt[_].acts))],u=Math.max(f.length+1,p?3:[3,4,5][d]),m=n.shuffle(Gd.filter(_=>!f.includes(_)&&!g.includes(na[_].place))),v=[...f,...m.slice(0,u-f.length)].sort((_,ke)=>Gd.indexOf(_)-Gd.indexOf(ke)).map(_=>({a:_,place:na[_].place})),A=v.map(_=>({..._}));for(let _ of h){let ke=mt[_];if(ke.type==="place")pn({today:A},ke.acts[0]).place=ke.to;else if(ke.type==="choice")pn({today:A},ke.acts[0]).off=!0;else{let Ie=A.findIndex(ie=>ie.a===ke.acts[0]),Mt=A.findIndex(ie=>ie.a===ke.acts[1]);[A[Ie],A[Mt]]=[A[Mt],A[Ie]]}}let be=A.map((_,ke)=>_.off||!Ff(_,v[ke])?ke:-1).filter(_=>_>=0);return{target:c,step:d,ids:h,usual:v,today:A,mine:v.map(_=>({..._})),changed:be,found:[],same:[],phase:"spot",held:null,history:[],optAt:n.int(Ri.length),nOpts:d===2?3:2,hint:null}},say(e){if(e.phase==="spot"){let t=e.changed.length-e.found.length;return e.found.length?r`Find what else changed: ${t} more.`:r`Something is different today. Look at your plan and the teacher’s board. Tap what changed.`}return cn(e)>=0?r("What would you like to do instead? Choose one."):r("Change your plan to match today. Move each card that changed.")},doneSay(e){let t=e.ids.map(a=>{let o=mt[a];if(o.type==="place")return r`${He(o.acts[0])} is in ${Fe[o.to].the}.`;if(o.type==="order")return r`${He(o.acts[0])} and ${Pt(o.acts[1])} swapped.`;let i=e.mine.find(s=>s.was===o.acts[0]);return r`You chose ${Pt((i==null?void 0:i.a)||"paint")} instead of ${Pt(o.acts[0])}.`});return r`Your plan matches today. ${t.join(" ")} Everything else is the same.`},donePic:()=>qf,model(e){if(e.phase==="spot"){let a=Ei(e).i;return r`Look at row ${a+1}. Your plan says ${He(e.usual[a].a)} in ${Fe[e.usual[a].place].the}; the teacher’s board is different.`}let t=Ei(e);return t?r`${t.say} Move the card.`:""},cue:e=>{var t;return((t=Ei(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},focus:e=>{var t;return((t=Ei(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},undo(e,t){return t.done||e.phase!=="fix"?null:e.held!==null?["cpCard",String(e.held)]:e.history.length?["cpUndo"]:null},other(e,t){return!t.done&&e.phase==="fix"&&cn(e)>=0?["cpOther"]:null},view(e,t){let a=e.phase!=="spot",o=Qf(e),i=m=>l`${b(N(na[m.a].pic))}<span class="cp-words"
          ><b>${He(m.a)}</b
          ><small>${b(N(Fe[m.place].pic))}<span>${Fe[m.place].name}</span></small></span
        >`,s=l`<div class="cp-news" role="note" aria-label="${r`What is different today`}">
      ${e.ids.map(m=>l`<p>
            ${b(N(mt[m].sign))}<span class="cp-long">${mt[m].news}</span
            ><span class="cp-short">${mt[m].name}</span>
          </p>`)}
    </div>`,n=(m,w)=>{if(m.off&&!m.chosen)return l`<span class="cp-card cp-gap" data-drop="slot:${w}">
          ${b(N("❔"))}<span class="cp-words"
            ><b>${r`Choose instead`}</b><small>${r`Instead of ${Pt(m.a)}`}</small></span
          >
        </span>`;let v=a&&e.changed.includes(w)?_d(e,w)?"cp-ok":"cp-todo":"";return!a||m.chosen?l`<span class="cp-card ${v}">${i(m)}</span>`:l`<button
        class="cp-card ${v} ${e.held===w?"held":""}"
        data-act="cpCard"
        data-arg="${w}"
        data-drag="card:${w}"
        data-drop="slot:${w}"
        aria-pressed="${e.held===w?"true":"false"}"
        aria-label="${r`My plan, ${w+1}: ${He(m.a)}, ${Fe[m.place].name}${v==="cp-todo"?r(" (to change)"):""}`}"
      >
        ${i(m)}
      </button>`},d=(m,w,v,A)=>{let be=m.off?l`${b(N(na[m.a].pic))}<span class="cp-words"
              ><b><s>${He(m.a)}</s></b
              ><small>${r`Not today`}</small></span
            >`:i(m),_=`cp-card ${m.off?"cp-off":""} ${v?"cp-found":""}`;return a?l`<span class="${_}">${be}</span>`:l`<button
        class="${_} ${t.wrongId==="s"+w?"nope":""}"
        data-act="cpSpot"
        data-arg="${w}"
        aria-label="${r`Today, ${w+1}: ${m.off?He(m.a)+r(", not today"):He(m.a)+", "+Fe[m.place].name}${v?r(" (changed)"):A?r(" (same)"):""}`}"
      >
        ${be}
      </button>`},p=l`<div class="cp-boards">
      <div class="cp-heads" aria-hidden="true">
        <b>${a?r("My plan"):r("My plan (usual)")}</b><span></span
        ><b>${r`Today (teacher’s board)`}</b>
      </div>
      <ol class="cp-rows">
        ${e.today.map((m,w)=>{let v=e.found.includes(w)||a&&e.changed.includes(w),A=e.same.includes(w)||a&&!e.changed.includes(w),be=v?a&&_d(e,w)?l`<span class="cp-mark cp-done"><i aria-hidden="true">✓</i>${r`Changed`}</span>`:l`<span class="cp-mark cp-changed"><i aria-hidden="true">≠</i>${r`Changed`}</span>`:A?l`<span class="cp-mark cp-same"><i aria-hidden="true">=</i>${r`Same`}</span>`:l`<span class="cp-mark"><i aria-hidden="true">?</i></span>`;return l`<li class="cp-row">
            ${n(e.mine[w],w)}${be}${d(m,w,v,A)}
          </li>`})}
      </ol>
    </div>`,c=Tx.filter(m=>e.usual.some(w=>w.place===m)||e.today.some(w=>w.place===m)||o[m]),h=cn(e),g=a?l`<div class="cp-places" role="group" aria-label="${r`Places`}">
          ${c.map(m=>l`<button
                class="cp-room ${o[m]?"closed":""} ${e.hint===m?"cp-hint":""} ${t.wrongId==="r"+m?"nope":""}"
                data-act="cpRoom"
                data-arg="${m}"
                data-drop="room:${m}"
                aria-label="${Fe[m].name}${o[m]?": "+o[m]:""}"
              >
                ${b(N(Fe[m].pic))}<span>${Fe[m].name}</span>${o[m]?l`<em class="cp-closed">${o[m]}</em>`:""}
              </button>`)}
          <button
            class="cp-room cp-not ${t.wrongId==="off"?"nope":""}"
            data-act="cpOff"
            data-drop="off"
            aria-label="${r`Not today${e.mine.some(m=>m.off)?": "+e.mine.filter(m=>m.off).map(m=>He(m.was||m.a)).join(", "):""}`}"
          >
            ${b(N("🚫"))}<span>${r`Not today`}</span>${e.mine.filter(m=>m.off).map(m=>l`<em class="cp-gone">${He(m.was||m.a)}</em>`)}
          </button>
        </div>`:"",f=h>=0?l`<div
            class="cp-instead"
            role="group"
            aria-label="${r`Instead of ${Pt(e.mine[h].a)}, choose`}"
          >
            ${Sx(e).map(m=>l`<button class="cp-opt" data-act="cpOpt" data-arg="${m}" data-drag="opt:${m}">
                  ${b(N(na[m].pic))}<span>${He(m)}</span>
                </button>`)}
          </div>`:"",u=l`<div class="cp-talk" role="group" aria-label="${r`Say`}">
      <button class="cp-say" data-act="cpAsk">
        ${b(N("🙋"))}<span>${a?r("Where do I go?"):r("What changed?")}</span>
      </button>
      <button class="cp-say" data-act="pause">
        ${b(ba("break"))}<span>${r`I need a minute`}</span>
      </button>
    </div>`;return l`<div class="cp ${a?"cp-fix":"cp-spot"}">
      <div class="cp-head">${s}${u}</div>
      ${p}${e.phase!=="fix"?"":h>=0?f:g}
    </div>`},act:{cpSpot(e,t,a){if(e.phase==="spot"&&(a=+a,!(e.found.includes(a)||e.same.includes(a))))return e.changed.includes(a)?(e.found.push(a),t.sayNow=Mx(e,a),e.found.length===e.changed.length&&(e.phase="fix",t.sayNow+=r(" Everything else is the same. Now change your plan.")),"step"):(e.same.push(a),t.wrongId="s"+a,t.sayNow=r`${He(e.today[a].a)} is the same as usual.`,"miss")},cpCard(e,t,a){if(e.phase!=="fix")return;a=+a;let o=e.mine[a];if(!o||o.off||o.chosen)return;if(e.held===a)return e.held=null,"say";let i=e.held;return i!==null&&(e.mine[i].a===e.today[a].a||o.a===e.today[i].a)?(hn(e),[e.mine[i],e.mine[a]]=[e.mine[a],e.mine[i]],t.sayNow=r`${He(e.mine[a].a)} is number ${a+1} now.`,Ud(e,t)):(e.held=a,t.sayNow=r`${He(o.a)}: where does it go today?`,"step")},cpRoom(e,t,a){if(e.phase!=="fix"||!Fe[a])return;if(e.held===null)return t.sayNow=r("First choose a card on your plan."),"step";let o=e.mine[e.held],i=pn(e,o.a),s=Qf(e);return t.wrongId="r"+a,!i||i.off?(t.wrongSay=r`No ${Pt(o.a)} today. It goes in “Not today”.`,"wrong"):s[a]?(t.wrongSay=r`${Fe[a].name}: ${s[a].toLowerCase()}. We still have ${Pt(o.a)}, somewhere else.`,"wrong"):a!==i.place?(t.wrongSay=i.place===na[o.a].place?r`${He(o.a)} is the same as usual: in ${Fe[i.place].the}.`:r`Look at the teacher’s board: where does “${He(o.a)}” go today?`,"wrong"):(t.wrongId=null,o.place===a?(t.sayNow=r`${He(o.a)} stays in ${Fe[a].the}: the same as usual.`,e.held=null,"step"):(hn(e),o.place=a,e.hint=null,t.sayNow=r`${He(o.a)} is in ${Fe[a].the} today.`,Ud(e,t)))},cpOff(e,t){if(e.phase!=="fix")return;if(e.held===null)return t.sayNow=r("First choose a card on your plan."),"step";let a=e.mine[e.held],o=pn(e,a.a);return o!=null&&o.off?(hn(e),a.off=!0,e.held=null,t.sayNow=r`No ${Pt(a.a)} today. What would you like to do instead?`,"step"):(t.wrongId="off",t.wrongSay=r`We still have ${Pt(a.a)} today.${o&&o.place!==na[a.a].place?r` It is in ${Fe[o.place].the}.`:""}`,"wrong")},cpOpt(e,t,a){let o=cn(e);if(!(e.phase!=="fix"||o<0||!Ri.includes(a)))return hn(e),e.mine[o]={a,place:na[a].place,chosen:!0,off:!0,was:e.mine[o].a},t.sayNow=r`${He(a)} instead of ${Pt(e.mine[o].was)}.`,Ud(e,t)},cpOther(e){return e.optAt=(e.optAt+e.nOpts)%Ri.length,"say"},cpUndo(e){if(e.history.length)return e.mine=e.history.pop(),e.held=null,"say"},cpAsk(e,t){if(e.phase==="spot")return t.sayNow=e.ids.map(o=>mt[o].news).join(" "),"step";let a=Ei(e);if(a)return e.hint=a.room||null,t.sayNow=a.say,"step"}},drop(e,t,a,o){var s,n;if(e.phase!=="fix")return;if(a.startsWith("opt:"))return o.startsWith("slot:")?this.act.cpOpt(e,t,a.slice(4)):void 0;if(!a.startsWith("card:"))return;let i=+a.slice(5);if(!((s=e.mine[i])!=null&&s.off||(n=e.mine[i])!=null&&n.chosen)){if(o.startsWith("slot:")){let d=+o.slice(5);return d===i?void 0:(e.held=i,this.act.cpCard(e,t,d))}if(e.held=i,o.startsWith("room:"))return this.act.cpRoom(e,t,o.slice(5));if(o==="off")return this.act.cpOff(e,t)}},praise:()=>r("Your plan is ready!")};var P=206,Kf=.9,bt={map:[.08,.15,.92,.85],mat:[.09,.28,.9,.76],hat:[.08,.22,.92,.78],net:[.14,.13,.86,.84],cap:[.16,.15,.92,.71],cup:[.09,.2,.93,.88],pen:[.23,.1,.71,.76],pin:[.15,.15,.84,.89],bin:[.2,.12,.8,.89],fan:[.18,.08,.81,.9],can:[.26,.13,.73,.91],pan:[.09,.3,.94,.81],log:[.12,.18,.88,.82],rug:[.07,.26,.9,.81],mug:[.21,.22,.94,.84],box:[.16,.15,.84,.8],bed:[.09,.24,.9,.92],bus:[.1,.28,.9,.84],tub:[.1,.25,.9,.86],jam:[.25,.18,.74,.84],lid:[.08,.29,.91,.73],pot:[.07,.19,.93,.83],lamp:[.18,.22,.81,.92],tent:[.08,.17,.95,.86],drum:[.08,.2,.8,.86],flag:[.2,.06,.87,.91],puppy:[.21,.17,.85,.92],sailboat:[.1,.12,.91,.81],signpost:[.13,.14,.85,.9],key:[.34,.14,.88,.72],stove:[.08,.23,.89,.86],toast:[.13,.14,.87,.78],cloud:[.08,.17,.94,.76],sun:[.06,.06,.93,.93],moon:[.12,.1,.73,.88],spoon:[.28,.07,.65,.91]},Ht=(e,t,a,o,i="")=>`<image href="${fa(e)}" x="${+t.toFixed(1)}" y="${+a.toFixed(1)}" width="${o}" height="${o}"${i}/>`,ct=(e,t,a,o,i="")=>{let s=bt[e];return Ht(e,t-(s[0]+s[2])/2*o,a-s[3]*o,o,i)},Gt=(e,t,a,o,i="")=>{let s=bt[e];return Ht(e,t-(s[0]+s[2])/2*o,a-(s[1]+s[3])/2*o,o,i)},zx=(e,t,a,o)=>{let i=bt[e],s=t-(1-(i[0]+i[2])/2)*o;return`<g transform="translate(${+(2*s+o).toFixed(1)} 0) scale(-1 1)">${Ht(e,s,a-i[3]*o,o)}</g>`},Zt=(e,t,a,o,i="")=>`<text x="${t}" y="${+(a-o*.1).toFixed(1)}" font-size="${o}" text-anchor="middle"${i}>${e}</text>`;function ue(e,t,a=""){let[o,i,s]=e==="r"?[100,116,106]:[40,24,34],n=e==="r"?t:-t;return`<g transform="rotate(${n} ${o} 104)">${a?`<g transform="rotate(${-n} ${s} 138)">${a}</g>`:""}<path d="M${o} 104Q${i} 122 ${s} 138" fill="none" stroke="${yt}" stroke-width="13" stroke-linecap="round"/></g>`}function Kd(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],i=o+(e==="r"?t:-t)*Math.PI/180;return[a+34.5*Math.cos(i),104+34.5*Math.sin(i)]}function me(e,{lift:t=0,arms:a,holding:o="",wear:i="",legs:s,mood:n="happy",k:d=Kf}={}){let p=P-t-190*d;return{svg:we({mood:n,arms:a,holding:o,wear:i,legs:s}).replace('<svg viewBox="0 0 140 200" class="teddy"',`<svg x="${+e.toFixed(1)}" y="${+p.toFixed(1)}" width="${+(140*d).toFixed(1)}" height="${+(200*d).toFixed(1)}" overflow="visible" viewBox="0 0 140 200" class="teddy"`),p:(h,g)=>[e+h*d,p+g*d]}}var pe=(e="#e4efd9")=>`<rect x="0" y="${P}" width="300" height="${220-P}" fill="${e}"/><path d="M0 ${P}H300" stroke="#c6d9b6" stroke-width="2"/>`,Xd=(e,t,a,o,i=0)=>`<g transform="rotate(${i} ${e+a/2} ${t+o/2})"><rect x="${e}" y="${t}" width="${a}" height="${o}" rx="2" fill="#fff" stroke="${F}" stroke-width="2"/><text x="${e+a/2}" y="${t+o*.68}" font-size="${o*.55}" font-weight="900" text-anchor="middle" fill="#e2675b">?</text></g>`,Pa=(e,t="#8fb7d6")=>e.map(a=>`<path d="${a}" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round"/>`).join(""),gn=(e,t=P+7)=>e.map(a=>`<ellipse cx="${a}" cy="${t}" rx="4" ry="2.4" fill="#8a6a4a" opacity=".55"/>`).join(""),Vf=(e,t)=>`<g fill="#5b6f9a" font-weight="900"><text x="${e}" y="${t}" font-size="16">z</text><text x="${e+12}" y="${t-14}" font-size="20">z</text><text x="${e+26}" y="${t-32}" font-size="24">Z</text></g>`,Zf=(e,t)=>Pa([`M${e-8} ${t}q-5 -8 0 -16t0 -16`,`M${e+4} ${t-2}q-5 -8 0 -16t0 -16`],"#b9c3c9"),Gf=(e,t,a,o)=>{let i=bt.pot,s=e-(i[0]+i[2])/2*a,n=t-i[3]*a,d=n+.36*a;return`<clipPath id="${o}"><rect x="${s}" y="${d}" width="${a}" height="${a}"/></clipPath>${Ht("pot",s,n,a,` clip-path="url(#${o})"`)}`},Jd=(e,t)=>ct("stove",e,P,t),ep=e=>P-(bt.stove[3]-bt.stove[1])*e+3,Lx=`<rect x="45" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${F}" stroke-width="2.5"/><rect x="71" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${F}" stroke-width="2.5"/>`,jx=`<ellipse cx="54" cy="164" rx="14" ry="11" fill="${yt}" stroke="${F}" stroke-width="2.5"/><ellipse cx="86" cy="164" rx="14" ry="11" fill="${yt}" stroke="${F}" stroke-width="2.5"/><ellipse cx="54" cy="166" rx="7" ry="5" fill="#efd2b0"/><ellipse cx="86" cy="166" rx="7" ry="5" fill="#efd2b0"/>`,Uf=Gt("sun",38,36,52),_f=(e,t,a=22)=>{let o=a*.9,i=a/22;return`<circle cx="${e-o}" cy="${t-o}" r="${9*i}" fill="${yt}" stroke="${F}" stroke-width="2"/><circle cx="${e+o}" cy="${t-o}" r="${9*i}" fill="${yt}" stroke="${F}" stroke-width="2"/><circle cx="${e}" cy="${t}" r="${a}" fill="${yt}" stroke="${F}" stroke-width="2"/><ellipse cx="${e}" cy="${t+8*i}" rx="${11*i}" ry="${8*i}" fill="#efd2b0"/><path d="M${e-12*i} ${t-4*i}q${4*i} ${4*i} ${8*i} 0M${e+4*i} ${t-4*i}q${4*i} ${4*i} ${8*i} 0" fill="none" stroke="${F}" stroke-width="2" stroke-linecap="round"/><path d="M${e-3*i} ${t+4*i}h${6*i}l${-3*i} ${3*i}z" fill="${F}"/>`},Xf={map(){let e=me(150,{arms:ue("l",59)+ue("r",59),holding:Gt("map",70,122,56)});return`${pe()}<path d="M40 ${P+8}H140" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M48 ${P+2}l-12 6l12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${ct("signpost",70,P,92)}${e.svg}`},mat(){let e=me(88,{lift:12,wear:Lx});return`${pe("#efe6d6")}${gn([24,44,64,84],P+6).replace(/#8a6a4a/g,"#6b4a2f")}${ct("mat",151,P+6,124)}${e.svg}`},hat(){let e=me(110,{wear:Ht("hat",24,-34,92)});return`${pe()}${Uf}${e.svg}`},hut(){let e=me(160);return`${pe()}${Gt("cloud",238,34,70)}${Gt("sun",210,46,40)}<ellipse cx="40" cy="${P+8}" rx="22" ry="4" fill="#9cc7e6"/><ellipse cx="270" cy="${P+9}" rx="18" ry="3.5" fill="#9cc7e6"/>${Zt("🛖",82,P,118)}${e.svg}`},net(){let[e,t]=[106,138],a=`${Gt("net",e,t-18,66)}${Xd(e-10,t-34,22,28,12)}`,o=me(70,{arms:ue("l",0)+ue("r",-150,a)});return`${pe()}${Pa(["M262 70q-14 -4 -28 0","M268 92q-14 -4 -28 0"],"#b9c3c9")}${o.svg}`},nut(){let e=me(20);return`${pe()}<path d="M232 ${P+8}H292" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M284 ${P+2}l12 6l-12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${Zt("🐿️",196,P,66)}${Zt("🥜",150,P,20)}${e.svg}`},cap(){let e=me(96,{wear:Ht("cap",35,-20,84)});return`${pe()}${Uf}${ct("signpost",252,P,86)}${e.svg}`},cup(){let e=me(110,{arms:ue("l",0)+ue("r",140,Gt("cup",98,134,44,' transform="rotate(-16 98 134)"'))});return`${pe()}${e.svg}`},pup(){let e=me(20);return`${pe()}${gn([150,166,182,198,214])}${ct("puppy",248,P,76)}${Pa(["M214 150q-6 -3 -12 0","M216 160q-6 -3 -12 0"],"#9aa5ab")}${e.svg}`},pen(){let e=`<rect x="44" y="102" width="34" height="42" rx="3" fill="#fff" stroke="${F}" stroke-width="2"/><path d="M50 114H72M50 122H70M50 130H64" stroke="#5b6f9a" stroke-width="2.5" stroke-linecap="round"/>`,t=me(110,{arms:ue("l",59)+ue("r",59),holding:e+Ht("pen",64,106,30,' transform="rotate(10 79 121)"')});return`${pe()}${t.svg}`},pin(){let e=me(62,{arms:ue("l",0)+ue("r",-95)});return`${pe()}<path d="M196 160V${P}M256 160V${P}" stroke="#8f6a43" stroke-width="7" stroke-linecap="round"/><rect x="180" y="86" width="92" height="76" rx="6" fill="#d9a86c" stroke="${F}" stroke-width="2.5"/>${Xd(204,102,40,50,-4)}${Gt("pin",226,104,30,' transform="rotate(-30 226 104)"')}${e.svg}`},bin(){let e=me(94,{arms:ue("l",0)+ue("r",-62)}),[t,a]=e.p(...Kd("r",-62));return`${pe()}${ct("bin",236,P,84)}<circle cx="${t+14}" cy="${a+6}" r="7" fill="#f4f1ea" stroke="${F}" stroke-width="2"/><path d="M${t+9} ${a+3}l6 3M${t+12} ${a+9}l5 -4" stroke="#9aa5ab" stroke-width="1.5"/>${Pa([`M${t+14} ${a+16}v8`,`M${t+20} ${a+14}v6`],"#9aa5ab")}${e.svg}`},fan(){let e=me(48);return`${pe()}${ct("fan",240,P,96)}${Pa(["M206 112q-16 -8 -32 0t-32 0","M206 132q-16 -8 -32 0t-32 0","M206 152q-16 -8 -32 0"])}${e.svg}`},can(){let e=`<ellipse cx="70" cy="107" rx="9" ry="3" fill="#e07a3a" stroke="${F}" stroke-width="1.5"/><circle cx="66" cy="106" r="1.6" fill="#b85a26"/><circle cx="73" cy="107" r="1.6" fill="#b85a26"/><ellipse cx="81" cy="98" rx="9" ry="3" fill="#cfd6da" stroke="${F}" stroke-width="1.5" transform="rotate(-50 81 98)"/>`,t=me(110,{arms:ue("l",59)+ue("r",59),holding:Ht("can",50,100,40)+e});return`${pe()}${t.svg}`},pan(){let t=ep(92),a=me(46,{arms:ue("l",0)+ue("r",-92)}),[o,i]=a.p(...Kd("r",-92)),s=zx("pan",206,t,80),n=d=>`<ellipse cx="${d}" cy="${t-14}" rx="11" ry="5" fill="#fff" stroke="#e6dccb" stroke-width="1.5"/><circle cx="${d}" cy="${t-15}" r="4" fill="#f2b632"/>`;return`${pe()}${Jd(206,92)}${s}${n(204)}${n(226)}${a.svg}<circle cx="${o}" cy="${i}" r="1" fill="none"/>`},van(){let e=me(4);return`${pe("#e3e3de")}<path d="M262 120V${P}" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/>${Xd(244,96,36,44,4)}${Zt("🚐",176,P,110)}${e.svg}`},log(){let o=P-12,i=[150+(.31-.5)*74*2.6,o],s=[150+(.8-.5)*74*2.6,o-(.82-.68)*74],n=Math.atan2(o-s[1],s[0]-i[0]),[d,p]=[150-i[0],-(.82-.24)*74],c=[i[0]+d*Math.cos(n)-p*Math.sin(n),o+d*Math.sin(n)+p*Math.cos(n)],h=me(c[0]-70*.75,{lift:P-c[1],k:.75}),g=+(n*180/Math.PI).toFixed(2),[f,u]=[i[0]+10,s[0]-10].map(w=>+w.toFixed(1)),m=`<path d="M0 ${o}H${f}L${f+5} 220H0Z" fill="#e4efd9"/><path d="M300 ${o}H${u}L${u-5} 220H300Z" fill="#e4efd9"/><path d="M0 ${o}H${f}M300 ${o}H${u}" stroke="#c6d9b6" stroke-width="2"/><path d="M${f} ${o}L${f+5} 220M${u} ${o}L${u-5} 220" stroke="#b9a27a" stroke-width="3"/>`;return`<rect x="0" y="${P-2}" width="300" height="${222-P}" fill="#8fc3e6"/><path d="M${f+18} ${P+6}q7 -4 14 0t14 0t14 0" fill="none" stroke="#fff" stroke-width="2"/>${m}<g transform="rotate(${g} ${i[0].toFixed(1)} ${o}) translate(150 0) scale(${2.6} 1) translate(-150 0)">${ct("log",150,o,74)}</g>${h.svg}`},dog(){let e=me(16);return`${pe()}${gn([150,168,186])}${Zt("🐕",236,P,84)}${Pa(["M196 168q-6 -3 -12 0","M198 178q-6 -3 -12 0"],"#9aa5ab")}${e.svg}`},rug(){let e=me(88,{legs:jx,lift:-6-15*Kf});return`${pe("#efe6d6")}${ct("rug",151,P+8,150)}${e.svg}`},mug(){let e=me(110,{arms:ue("l",0)+ue("r",140,Gt("mug",100,134,44,' transform="rotate(-12 100 134)"'))}),[t,a]=e.p(92,62);return`${pe()}${e.svg}${Zf(t,a)}`},box(){let t=bt.box,a=P-(t[3]-t[1])*84,o=a+.45*(P-a),i=me(70,{arms:ue("l",0)+ue("r",-28,Gt("key",106,138,26))});return`${pe()}${ct("box",232,P,84)}<path d="M224 ${o-4}v-6a8 8 0 0 1 16 0v6" fill="none" stroke="${F}" stroke-width="3"/><rect x="220" y="${o-4}" width="24" height="18" rx="3" fill="#f2c53d" stroke="${F}" stroke-width="2.5"/>${i.svg}`},fox(){let e=(a,o)=>`<path d="M${a} ${P}V${P-70*o}" stroke="#7a5a3a" stroke-width="${12*o}"/><circle cx="${a}" cy="${P-92*o}" r="${34*o}" fill="#4f7d52"/>`,t=me(24);return`<rect width="300" height="220" fill="#dfe8df"/>${pe("#cfdcc8")}${e(180,1)}${e(276,1.2)}${Zt("🦊",206,P-4,48)}${gn([160,176,192])}${t.svg}`},bed(){let t=150-(bt.bed[0]+bt.bed[2])/2*168,a=P+4-bt.bed[3]*168,o=a+.36*168,i=150,s=_f(i,o),n=`<path d="M${t+.12*168} ${o+14}H${t+.87*168}V${o+26}H${t+.12*168}Z" fill="#d7ecf8" stroke="${F}" stroke-width="2"/>`;return`<rect width="300" height="220" fill="#e6e8f3"/>${pe("#d9d3e6")}${Gt("moon",36,34,40)}${Ht("bed",t,a,168)}${s}${n}${Vf(i+30,o-20)}`},bus(){let t=130-(bt.bus[0]+bt.bus[2])/2*170,a=P+4-bt.bus[3]*170,o=t+.18*170,i=a+.33*170,s=.11*170,n=.12*170,d=`<clipPath id="wd-bus-win"><rect x="${o}" y="${i}" width="${s}" height="${n}"/></clipPath><g clip-path="url(#wd-bus-win)"><circle cx="${o+s/2}" cy="${i+n*.7}" r="${s*.42}" fill="${yt}" stroke="${F}" stroke-width="1.5"/><circle cx="${o+s/2-3}" cy="${i+n*.6}" r="1.4" fill="${F}"/><circle cx="${o+s/2+3}" cy="${i+n*.6}" r="1.4" fill="${F}"/></g>`;return`${pe("#e3e3de")}${Pa(["M20 140h30","M10 160h36","M24 180h26"],"#c3c9cc")}${Ht("bus",t,a,170)}${d}`},tub(){let t=`<rect x="96" y="128" width="22" height="15" rx="4" fill="#f6d55c" stroke="${F}" stroke-width="2"/>`,a=me(44,{arms:ue("l",0)+ue("r",-45,t)}),o=[[150,134],[160,126],[214,128],[226,136],[206,120]].map(([i,s])=>`<circle cx="${i}" cy="${s}" r="6" fill="#fff" stroke="#9cc7e6" stroke-width="2"/>`).join("");return`${pe()}${Zt("🐕",190,P-36,74)}${ct("tub",190,P,116)}${o}${a.svg}`},jam(){let e=`${Ht("toast",48,100,44)}<rect x="60" y="110" width="20" height="16" rx="4" fill="#c8384a" opacity=".9"/>`,t=me(104,{arms:ue("l",59)+ue("r",59),holding:e});return`${pe()}${ct("jam",252,P,56)}${t.svg}`},lid(){let t=ep(92),a=78,o=t-(bt.pot[3]-.36)*a,i=me(30);return`${pe()}${Jd(206,92)}${Gf(206,t,a,"wd-pot-lid")}${ct("lid",206,o+3,66)}${i.svg}`},pot(){let t=ep(92),a=78,o=t-(bt.pot[3]-.36)*a,i=me(40,{arms:ue("l",0)+ue("r",-80)}),[s,n]=i.p(...Kd("r",-80));return`${pe()}${Jd(206,92)}${Gf(206,t,a,"wd-pot")}<ellipse cx="206" cy="${o+2}" rx="${.36*a}" ry="5" fill="#e88c3a" stroke="${F}" stroke-width="1.5"/>${Ht("spoon",s-8,n-6,44,` transform="rotate(-60 ${s} ${n})"`)}${Zf(206,o-6)}${i.svg}`},lamp(){let e=me(60);return`<rect width="300" height="220" fill="#4a4540"/><defs><radialGradient id="wd-glow"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="130" r="130" fill="url(#wd-glow)"/>${pe("#6d655b")}<ellipse cx="214" cy="${P-8}" rx="34" ry="16" fill="#8e8a84" stroke="${F}" stroke-width="2"/>${ct("lamp",214,P-22,70)}${e.svg}`},tent(){let t=`<clipPath id="wd-tent-door"><path d="M141 138L115 202H171Z"/></clipPath><g clip-path="url(#wd-tent-door)"><ellipse cx="142" cy="196" rx="20" ry="6" fill="#fff4d8"/>${_f(141,182,13)}<path d="M112 202Q141 190 172 202Z" fill="#e2675b" stroke="${F}" stroke-width="1.5"/></g>`;return`<rect width="300" height="220" fill="#2f3b63"/>${pe("#3e5b45")}${Gt("moon",46,40,46)}<g fill="#fff"><circle cx="110" cy="30" r="2"/><circle cx="190" cy="22" r="2"/><circle cx="250" cy="48" r="2"/><circle cx="150" cy="56" r="1.6"/></g>${ct("tent",150,P+2,160)}${t}${Vf(196,112).replace("#5b6f9a","#fff")}`},drum(){let e=me(40,{arms:ue("l",59)+ue("r",59),holding:Gt("drum",70,124,52)});return`${pe()}<text x="180" y="96" font-size="26" font-weight="900" fill="#e2675b">BOOM!</text>${Zt("🐰",230,P,46)}${Zt("🐥",272,P,34)}${Pa(["M206 150h-14","M210 170h-16","M258 180h-10"],"#9aa5ab")}${e.svg}`},flag(){let e=Ht("flag",90,85.52000000000001,64),t=me(20,{arms:ue("l",0)+ue("r",-150,e)});return`${pe()}<rect x="170" y="${P-2}" width="130" height="${222-P}" fill="#8fc3e6"/>${ct("sailboat",244,P+8,90)}${t.svg}`},nest(){let e=me(40,{arms:ue("l",-150)+ue("r",-150)});return`${pe()}<path d="M250 ${P}V40" stroke="#7a5a3a" stroke-width="16"/><path d="M250 110L176 104" stroke="#7a5a3a" stroke-width="8" stroke-linecap="round"/><circle cx="250" cy="44" r="40" fill="#7fb36a"/>${Zt("🪺",196,106,44)}${e.svg}`},frog(){let e=(a,o=26)=>`<ellipse cx="${a}" cy="${P-2}" rx="${o}" ry="8" fill="#a3a7a8" stroke="${F}" stroke-width="2"/>`,t=me(-4,{lift:6});return`${pe()}<rect x="40" y="${P-8}" width="260" height="${228-P}" fill="#8fc3e6"/>${e(60,36)}${e(150)}${e(212)}${e(268)}${Zt("🐸",268,P-6,40)}${t.svg}`},crab(){let e=me(10);return`${pe()}<path d="M150 ${P-30}Q170 ${P-20} 196 ${P-22}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M216 ${P-24}Q244 ${P-26} 268 ${P-40}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M268 ${P-40}V${P}M150 ${P-30}V${P}" stroke="#8f6a43" stroke-width="7"/>${Zt("🦀",206,P,40)}${Pa(["M196 140l8 8","M216 140l-8 8"],"#e2675b")}${e.svg}`}};function Jf(e,t=""){let a=Xf[e];return a?`<svg class="actor wd-scene" viewBox="0 0 300 220" role="img" aria-label="${t}"><rect width="300" height="220" fill="#f3f7ee"/>${a()}</svg>`:null}var LT=Object.keys(Xf);var Pr={a:["apple","🐜"],b:["bus","bed","🍌"],c:["cup","cap","🐄"],d:["duck","drum","🦕"],e:["egg","🐘"],f:["fan","flag","🐟"],g:["gate","🦍"],h:["hat","🐴","🏠"],i:["ink","🦎"],j:["jam","🧃"],k:["kite","🦘"],l:["lemon","lamp","🦁"],m:["mug","map","🐒"],n:["net","👃","🍜"],o:["🐙","🦦"],p:["pen","pan","🐷"],r:["rug","🌈","🤖"],s:["sun","🧦","🐍"],t:["tent","tub","🐯"],u:["umbrella","🦄"],v:["🚐","🎻"],w:["🕸️","🍉"]},Ax={"🐜":"ant","🐘":"elephant","🦍":"gorilla","🐴":"horse","🦎":"lizard","🧃":"juice","🦘":"kangaroo","👃":"nose","🐙":"octopus","🦦":"otter","🌈":"rainbow","🧦":"sock","🦄":"unicorn","🚐":"van","🎻":"violin","🕸️":"web","🍉":"watermelon","🍌":"banana","🐄":"cow","🦕":"dinosaur","🐟":"fish","🏠":"house","🦁":"lion","🐒":"monkey","🍜":"noodles","🐷":"pig","🤖":"robot","🐍":"snake","🐯":"tiger"},Or=e=>Ax[e]||e,Ut={map:["map","The path splits in two. Which way now?","reads the map and finds the way"],mat:["mat","Muddy boots! We can’t go inside like this.","wipes his boots on the mat"],hat:["hat","The sun is so hot!","puts on the hat and keeps cool"],hut:["🛖","Rain is coming!","shelters in the hut until the rain stops"],net:["net","The clue blew away on the wind!","catches the clue with the net"],nut:["🥜","A squirrel knows the way, but it is hungry.","gives the squirrel a nut, and it shows the way"],cap:["cap","The sun is in my eyes. I can’t read the sign!","puts on the cap and reads the sign"],cup:["cup","I’m so thirsty!","drinks some water from the cup"],pup:["puppy","We lost the trail. Who can sniff it out?","follows the pup, who sniffs out the trail"],pen:["pen","Quick, a clue! I must write it down.","writes the clue down with the pen"],pin:["pin","The clue keeps falling off the board.","pins the clue to the board"],bin:["bin","There is rubbish all over the path.","puts the rubbish in the bin"],fan:["fan","It is too hot to think!","cools down with the fan"],can:["can","I’m hungry. Lunch is in here somewhere.","opens the can of beans for lunch"],pan:["pan","I need to cook these eggs.","cooks the eggs in the pan"],van:["🚐","The next clue is far away.","drives the van to the next clue"],log:["log","A stream is in the way!","walks across the stream on the log"],dog:["🐕","Which way did the thief go?","follows the dog, who sniffs out the way"],rug:["rug","My feet are so cold on the floor.","sits on the warm rug"],mug:["mug","Brr! A hot drink would help.","drinks hot cocoa from the mug"],box:["box","Where can I keep the clues safe?","locks the clues in the box"],fox:["🦊","Who knows the way through the dark wood?","follows the fox through the wood"],bed:["bed","I’m so sleepy after all that.","goes to sleep in the bed"],bus:["bus","The clue is in town, far away.","takes the bus to town"],tub:["tub","The dog is all muddy!","washes the dog in the tub"],jam:["jam","This toast is so dry.","spreads jam on the toast"],lid:["lid","The pot is bubbling over!","puts the lid on the pot"],pot:["pot","Time to make some soup.","makes soup in the pot"],lamp:["lamp","The cave is so dark!","lights up the cave with the lamp"],tent:["tent","It is night. Where can I sleep?","sleeps in the tent"],drum:["drum","My friends are far away. How can they hear me?","bangs the drum, and his friends come"],flag:["flag","A boat is going past. How can they see me?","waves the flag, and the boat stops"],nest:["🪺","An egg fell out of the tree!","puts the egg back in the nest"],frog:["🐸","The pond is too wide to jump.","follows the frog across the stepping stones"],crab:["🦀","The rope is tied in a tight knot.","asks the crab to snip the rope with its claw"]},ou=[["map","mat","hat","hut"],["net","nut","hut"],["cap","cup","pup"],["pen","pin","bin"],["fan","can","pan","van"],["log","dog"],["rug","mug"],["box","fox"],["pot"],["bed"],["jam"],["tub"],["lid"],["bus"]],ru=[["nest"],["lamp"],["tent"],["drum"],["flag"],["frog"],["crab"]],Ix=[...ou,...ru].map(e=>e[0]).filter((e,t,a)=>a.indexOf(e)===t),Nx=(e,t)=>[...t?ru:[],...ou].find(a=>a[0]===e)||[e],tp=(e,t)=>[...e].every(a=>t.includes(a)&&Pr[a]),eu=e=>Object.keys(Ut).filter(t=>t!==e&&t.length===e.length&&[...t].filter((a,o)=>a!==e[o]).length===1);function Cx(e,t){return Pr[e].find(a=>!t.includes(a))||Pr[e][Pr[e].length-1]}var Ox='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="24" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="44" y="34" width="16" height="18" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="26" cy="18" r="11" fill="#e8f4fb" stroke="#2e3a3f" stroke-width="3"/><path d="M34 26L44 34" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M8 58H56" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round" marker-end=""/><path d="M50 54L56 58L50 62" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',iu={id:"worddetective",icon:Ox,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=T(i+o*53),d=R(t.child),p=t.child.taught||[],c=t.child.calm,h=null,g,f=s.case,u=f&&f.list[f.at+1];u&&tp(u,p)?(h=f.list[f.at],g=u,f.at++):(g=L(t,a,e,o,i,s.bag),Ut[g]||(g=Ix.find(ie=>tp(ie,p))||Object.keys(Ut).find(ie=>tp(ie,p))||"map"),s.bag.push(g),s.case={list:Nx(g,d===2),at:0});let m=[...g],w=Object.keys(Ut).filter(ie=>ie!==g&&!eu(g).includes(ie)),v=[g,...n.shuffle(eu(g)),...n.shuffle(w)].slice(0,c?2:3),A=[...v,...v.map(ie=>Ut[ie][0])],be=m.map(ie=>Cx(ie,A)),_=h?m.filter((ie,Se)=>ie!==h[Se]):m,ke=n.shuffle(p.filter(ie=>Pr[ie]&&!m.includes(ie))).slice(0,c?0:[1,2,3][d]),Ie=n.shuffle([..._,...ke]).map((ie,Se)=>({l:ie,k:Se})),Mt=h?[...h].map(ie=>({l:ie,k:null})):m.map(()=>null);return{target:g,step:d,prev:h,letters:m,keys:be,tiles:Ie,slots:Mt,changed:h?m.findIndex((ie,Se)=>ie!==h[Se]):-1,sel:null,placed:[],phase:"build",read:0,things:n.shuffle(v),buildWrong:0,meaningWrong:0,buildHelp:0,useHelp:0,given:null}},say(e){return e.phase==="build"?e.prev?r`New clue! One sound changed. Find the letter that does not match its picture, and change it.`:r`Teddy’s clue is in code. Each picture starts with a sound. Find its letter.`:e.phase==="read"?e.read<e.letters.length?r("Read it: touch each letter and say its sound."):r("Now slide along the arrow and say the word."):r`Teddy says: “${Ut[e.target][1]}” The note says what will help. Give it to Teddy.`},doneSay:e=>r`Teddy ${Ut[e.target][2]}!`,donePic:e=>N(Ut[e.target][0],"lg"),marks:e=>({b:e.buildWrong||e.buildHelp?0:1,m:e.meaningWrong||e.useHelp?0:1}),model(e){if(e.phase==="build"){let t=su(e);return t<0?"":e.slots[t]?r`This picture changed: ${Or(e.keys[t])}. Take out its letter.`:r`${Or(e.keys[t])} starts with ${e.letters[t]}. Find the letter ${e.letters[t]}.`}return e.phase==="read"?e.read<e.letters.length?r`Touch ${e.letters[e.read]} and say its sound.`:r`Slide along the arrow: ${e.letters.join("-")}, ${e.target}.`:r`The note says “${e.target}”. Give Teddy the ${e.target}.`},cue:e=>tu(e),focus:e=>tu(e),undo(e,t){if(t.done||e.phase!=="build"||!e.placed.length)return null;let a=e.placed[e.placed.length-1];return["wdSlot",String(e.slots.findIndex(o=>(o==null?void 0:o.k)===a))]},view(e,t){let a=e.letters.map((s,n)=>{let d=e.slots[n],p=e.step===0&&e.prev&&n===e.changed&&d&&d.l!==s;return e.phase!=="build"?l`<li class="wd-box">
          <span class="wd-key">${b(N(e.keys[n]))}</span>
          ${e.phase==="read"?l`<button
                class="wd-letter ${n<e.read?"said":""} ${t.wrongId==="r"+n?"nope":""}"
                data-act="wdSound"
                data-arg="${n}"
                aria-label="${r`Letter ${s}${n<e.read?r(" (said)"):""}`}"
              >
                ${s}<i class="wd-dot" aria-hidden="true"></i>
              </button>`:l`<span class="wd-letter said">${s}</span>`}
        </li>`:l`<li class="wd-box">
        <span class="wd-key ${p?"wd-new":""}">${b(N(e.keys[n]))}</span>
        <button
          class="wd-slot ${d?"full":""} ${e.sel===n?"sel":""} ${t.wrongId==="s"+n?"nope":""}"
          data-act="wdSlot"
          data-arg="${n}"
          data-drop="slot:${n}"
          aria-label="${r`Sound ${n+1}: the first sound in ${Or(e.keys[n])}${d?r(", letter ")+d.l:r(", empty")}`}"
        >
          ${d?d.l:""}
        </button>
      </li>`}),o=l`<ol class="wd-code" aria-label="${r`The clue`}">
      ${a}
    </ol>`;if(e.phase==="build")return l`<div class="wd wd-build">
        ${o}
        <div class="wd-tiles" role="group" aria-label="${r`Letter tiles`}">
          ${e.tiles.map(s=>l`<button
                class="wd-tile ${t.wrongId==="t"+s.k?"nope":""}"
                data-act="wdTile"
                data-arg="${s.k}"
                data-drag="tile:${s.k}"
                ${fe(e.placed.includes(s.k),"gap")}
                aria-label="${r`Letter ${s.l}`}"
              >
                ${s.l}
              </button>`)}
        </div>
      </div>`;if(e.phase==="read")return l`<div class="wd wd-read">
        ${o}
        <button
          class="wd-blend ${e.read<e.letters.length?"wait":""}"
          data-act="wdBlend"
          aria-label="${r`Blend the sounds into a word`}"
        >
          <span aria-hidden="true">${e.letters.map(()=>"•").join(" ")} ➜</span>
        </button>
      </div>`;let i=t.done?e.target:null;return l`<div class="wd wd-use">
      <div class="wd-case">
        ${i?l`<div class="wd-teddy wd-done" data-drop="teddy">
              ${b(Jf(i,r`Teddy ${Ut[i][2]}`))}
            </div>`:l`<div class="wd-teddy" data-drop="teddy">${b(we({mood:"ok"}))}</div>`}
        <div class="wd-talk">
          <p class="wd-need">“${Ut[e.target][1]}”</p>
          <p class="wd-note" aria-label="${r`The note says ${e.target}`}">${e.target}</p>
        </div>
      </div>
      <div class="wd-things" role="group" aria-label="${r`Things to give Teddy`}">
        ${e.things.map(s=>l`<button
              class="wd-thing ${t.wrongId==="g"+s?"nope":""}"
              data-act="wdGive"
              data-arg="${s}"
              data-drag="thing:${s}"
              ${fe(i===s,"card")}
              aria-label="${s}"
            >
              ${b(N(Ut[s][0],"lg"))}${Te(i===s)}
            </button>`)}
      </div>
    </div>`},act:{wdTile(e,t,a){if(e.phase!=="build")return;let o=e.tiles[+a];if(!o||e.placed.includes(o.k))return;let i=e.sel!==null&&!e.slots[e.sel]?e.sel:e.slots.findIndex(s=>!s);return i<0?(t.sayNow=r("Every box has a letter. Tap the one whose picture changed to take it out."),"step"):au(e,t,o,i)},wdSlot(e,t,a){if(e.phase!=="build")return;a=+a;let o=e.slots[a];return o?o.l===e.letters[a]&&o.k===null?(t.wrongId="s"+a,t.wrongSay=r`${Or(e.keys[a])} starts with ${o.l}: that sound did not change.`,e.buildWrong++,"wrong"):(e.slots[a]=null,o.k!==null&&(e.placed=e.placed.filter(i=>i!==o.k)),e.sel=a,t.sayNow=o.k===null?r`Out comes ${o.l}. Which letter now?`:null,"step"):(e.sel=e.sel===a?null:a,"step")},wdSound(e,t,a){if(e.phase==="read")return a=+a,a<e.read?(t.sayNow=e.letters[a],"step"):a!==e.read?(t.wrongId="r"+a,t.sayNow=r("Start at the left, and go one by one."),"miss"):(e.read++,t.sayNow=e.letters[a],"step")},wdBlend(e,t){if(e.phase==="read")return e.read<e.letters.length?(t.sayNow=r("First touch each letter and say its sound."),"step"):(e.phase="use",t.level=t.start||0,t.sayNow=`${e.letters.join("-")}: ${e.target}!`,"step")},wdGive(e,t,a){if(!(e.phase!=="use"||!Ut[a]))return a!==e.target?(e.meaningWrong++,t.wrongId="g"+a,t.wrongSay=r`That is a ${a}. The note says “${e.target}”.`,"wrong"):(e.given=a,e.useHelp=t.level||0,"right")}},drop(e,t,a,o){if(a.startsWith("tile:")&&o.startsWith("slot:")){if(e.phase!=="build")return;let i=e.tiles[+a.slice(5)],s=+o.slice(5);return!i||e.placed.includes(i.k)?void 0:e.slots[s]?(t.sayNow=r("That box has a letter. Take it out first."),"step"):au(e,t,i,s)}if(a.startsWith("thing:")&&o==="teddy")return this.act.wdGive(e,t,a.slice(6))},praise:()=>r("Case solved!")};function tu(e){var t;if(e.phase==="build"){let a=su(e);return a<0?null:e.slots[a]?`[data-act="wdSlot"][data-arg="${a}"]`:`[data-act="wdTile"][data-arg="${(t=e.tiles.find(i=>i.l===e.letters[a]&&!e.placed.includes(i.k)))==null?void 0:t.k}"]`}return e.phase==="read"?e.read<e.letters.length?`[data-act="wdSound"][data-arg="${e.read}"]`:'[data-act="wdBlend"]':`[data-act="wdGive"][data-arg="${e.target}"]`}function su(e){let t=e.slots.findIndex((a,o)=>a&&a.l!==e.letters[o]);return t>=0?t:e.slots.findIndex(a=>!a)}function au(e,t,a,o){return a.l!==e.letters[o]?(e.buildWrong++,t.wrongId="t"+a.k,t.wrongSay=r`That is ${a.l}, like ${Or(Pr[a.l][0])}. Listen: ${Or(e.keys[o])}.`,"wrong"):(e.slots[o]={l:a.l,k:a.k},e.placed.push(a.k),e.sel=null,e.slots.every((i,s)=>i&&i.l===e.letters[s])&&(e.phase="read",e.buildHelp=t.level||0,t.level=t.start||0,t.sayNow=r("You built the word! Now read it.")),"step")}var ap={music:{name:"Music class",thing:"drum",busy:"Music class is very loud today.",goal:"play the drum",finish:"Play one soft beat on the drum.",finished:"Boom! One soft beat. Teddy played the drum.",act:"Play the drum"},puzzle:{name:"The big puzzle",thing:"jigsaw-puzzle",piece:"puzzle-piece",busy:"The puzzle is long and tricky.",goal:"finish the puzzle",finish:"Put the last piece in the puzzle.",finished:"Click! The last piece is in. Teddy finished the puzzle.",act:"Put in the last piece"},lunch:{name:"The lunch hall",thing:"sandwich",busy:"The lunch hall is noisy and busy.",goal:"eat his lunch",finish:"Give Teddy his sandwich.",finished:"Munch! Teddy eats his sandwich.",act:"Give Teddy the sandwich"},writing:{name:"Writing time",thing:"notebook",busy:"The writing is getting hard.",goal:"finish his writing",finish:"Help Teddy write the last word.",finished:"Done! Teddy wrote the last word.",act:"Write the last word"},shop:{name:"The busy shop",thing:"shopping-cart",piece:"apple",busy:"The shop is busy and bright.",goal:"finish the shopping",finish:"Put the apple in the trolley.",finished:"In it goes! Teddy finished the shopping.",act:"Put the apple in the trolley"}};y(ap,"*");var Qi={"water-cup":["a drink of water","Teddy has a slow drink of water."],book:["a quiet book","Teddy looks at a quiet book."],"plush-ball":["a soft ball to squeeze","Teddy squeezes the soft ball."],blanket:["a soft blanket","Teddy holds the soft blanket."]};y(Qi,"*");var qi={break:["🛑","Break please"],more:["➕","More"],done:["🏁","All done"],help:["✋","Help"]};y(qi,"*");var fn=3;function Px(e){let t=e.phase==="busy"||e.phase==="choose"?3:Math.max(0,fn-e.breaths),a=t>=3?"upset":t?"ok":"happy",o=(n,d)=>`<path d="M${n} 20l${d?-8:8} 6l${d?8:-8} 6l${d?-8:8} 6" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,i=[o(8,!1),o(132,!0),'<path d="M58 -6l6 8l6 -8l6 8" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'].slice(0,t).join(""),s=e.rest&&e.where==="corner";return Ft({mood:a,arms:s?Y("l",59)+Y("r",59):void 0,holding:s?Nt(e.rest,48,102,44):"",front:`<g class="brk-lines">${i}</g>`,box:"-10 -14 160 214"})}function Hx(e){let t=e.b;return e.finished?e.target==="puzzle"?l`<span class="brk-thing done"
      >${S(t.thing)}<span class="brk-in">${S(t.piece)}</span></span
    >`:e.target==="shop"?l`<span class="brk-thing done"
      >${S(t.thing)}<span class="brk-in in-cart">${S(t.piece)}</span></span
    >`:e.target==="writing"?l`<span class="brk-thing done"
      >${S(t.thing)}${b(`<svg class="brk-written" viewBox="0 0 100 40" aria-hidden="true"><path d="M6 26Q14 8 22 26T38 26T54 26" fill="none" stroke="${F}" stroke-width="4" stroke-linecap="round"/><path d="M66 22l8 8l18 -20" fill="none" stroke="#2f8f5b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}</span
    >`:e.target==="music"?l`<span class="brk-thing done"
      >${S(t.thing)}<b class="brk-boom" aria-hidden="true">${r`Boom!`}</b></span
    >`:l`<span class="brk-thing done bitten">${S(t.thing)}</span>`:l`<span class="brk-thing">${S(t.thing)}</span>${t.piece?l`<span class="brk-piece-gap" aria-hidden="true"></span>`:""}`}var nu={id:"breakcard",icon:O.calm,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*83),p=ap[n]||ap.music,c=d.shuffle(["break",...d.shuffle(["more","done","help"]).slice(0,t.child.calm?1:2)]),h=d.shuffle(Object.keys(Qi)).slice(0,t.child.calm?2:3);return{target:n,b:p,words:c,rests:h,phase:"busy",where:"task",rest:null,breaths:0,finished:!1}},say(e){return e.phase==="busy"?r`${e.b.busy} It is too much for Teddy. What can Teddy say?`:e.phase==="choose"?e.where==="corner"?r("What helps Teddy rest? Give him one."):r("Take Teddy to the quiet corner."):e.phase==="rest"?r("Breathe slowly with Teddy: tap Teddy for each breath."):e.phase==="back"?e.where==="corner"?r`Teddy feels calm. Break over: bring Teddy back.`:e.b.finish:e.b.finished},model:e=>e.phase==="busy"?r("Give Teddy the “Break please” card."):null,cue(e){return e.phase==="busy"?'[data-act="word"][data-arg="break"]':e.phase==="choose"?e.where==="corner"?'[data-act="rest"]':'[data-act="corner"]':e.phase==="rest"?'[data-act="breathe"]':e.phase==="back"?e.where==="corner"?'[data-act="back"]':'[data-act="finish"]':null},view(e,t){let a=e.where==="corner",o=e.phase==="choose"&&!a||e.phase==="back"&&a,i=l`<div
      class="brk-teddy actor-wrap ${e.phase==="rest"?"breathing":""}"
      ${o?l`data-drag="teddy"`:""}
      ${e.phase==="rest"?l`data-act="breathe" role="button" tabindex="0"
          aria-label="${r`Breathe with Teddy (${e.breaths} of ${fn})`}"`:l`role="img" aria-label="${r`Teddy`}"`}
      ${e.phase==="busy"?l`data-drop="teddy"`:""}
      ${e.phase==="choose"&&a?l`data-drop="teddy"`:""}
    >
      ${b(Px(e))}
    </div>`,s=e.phase==="rest"||a&&e.phase==="back"?l`<p class="brk-breaths" aria-hidden="true">
            ${Array.from({length:fn},(d,p)=>l`<i class="${p<e.breaths?"on":""}"></i>`)}
          </p>`:"",n=e.phase==="back"&&!a;return l`<div class="brk is-${e.phase}">
      <div class="brk-places">
        <div
          class="brk-place brk-task ${n?"ready":""}"
          ${e.phase==="back"&&a?l`data-drop="task" data-act="back" role="button" tabindex="0"
              aria-label="${r`Back to ${e.b.name.toLowerCase()}`}"`:""}
          ${n?l`data-drop="finish"`:""}
        >
          <b class="brk-name">${e.b.name}</b>
          <div class="brk-task-art">${Hx(e)}</div>
          ${a?"":i}
        </div>
        <div
          class="brk-place brk-corner ${a?"here":""}"
          ${e.phase==="choose"&&!a?l`data-drop="corner" data-act="corner" role="button" tabindex="0"
              aria-label="${r`The quiet corner`}"`:""}
        >
          <b class="brk-name">${r`Quiet corner`}</b>
          <span class="brk-rug" aria-hidden="true"></span>
          ${a?l`${i}${s}`:""}
        </div>
      </div>
      ${e.phase==="busy"?l`<div class="brk-board" role="group" aria-label="${r`Talking board`}">
            ${e.words.map(d=>l`<button
                  class="aac brk-word ${d==="break"?"core":""} ${t.wrongId===d?"nope":""}"
                  data-act="word"
                  data-arg="${d}"
                  data-drag="${d}"
                >
                  <span class="help-icon" aria-hidden="true">${qi[d][0]}</span><b>${qi[d][1]}</b>
                </button>`)}
          </div>`:e.phase==="choose"&&a?l`<div class="brk-rests" role="group" aria-label="${r`What helps Teddy rest`}">
              ${e.rests.map(d=>l`<button class="brk-rest" data-act="rest" data-arg="${d}" data-drag="rest:${d}">
                    ${S(d)}<b>${Qi[d][0]}</b>
                  </button>`)}
            </div>`:n?l`<div class="brk-rests">
                <button
                  class="brk-rest brk-go"
                  data-act="finish"
                  ${e.b.piece?l`data-drag="piece"`:""}
                  aria-label="${e.b.act}"
                >
                  ${S(e.b.piece||e.b.thing)}<b>${e.b.act}</b>
                </button>
              </div>`:""}
    </div>`},act:{word(e,t,a){if(!(e.phase!=="busy"||!qi[a]))return a!=="break"?(t.wrongId=a,t.sayNow=a==="more"?r("More? Teddy does not want more noise and fuss. It is already too much."):a==="done"?r`All done? Teddy still wants to ${e.b.goal}. He only needs a short rest first.`:r`Help? Teddy can do it. It is just too much right now.`,"miss"):(e.phase="choose",t.sayNow=r("“Break please!” Yes, Teddy can have a break. Take him to the quiet corner."),"step")},corner(e,t){if(!(e.phase!=="choose"||e.where==="corner"))return e.where="corner",t.sayNow=r("Teddy is in the quiet corner. What helps him rest?"),"step"},rest(e,t,a){if(!(e.phase!=="choose"||e.where!=="corner"))return Qi[a]||(a=e.rests[0]),e.rest=a,e.phase="rest",t.sayNow=r`${Qi[a][1]} Now breathe slowly with him.`,"step"},breathe(e,t){if(e.phase==="rest")return e.breaths++,e.breaths<fn?(t.sayNow=e.breaths===1?r("Breathe in… and out. Teddy feels a little calmer."):r("In… and out. Nearly calm."),"step"):(e.phase="back",t.sayNow=r("Teddy feels calm. Break over! Bring Teddy back."),"step")},back(e,t){if(!(e.phase!=="back"||e.where!=="corner"))return e.where="task",t.sayNow=r`Teddy is back. ${e.b.finish}`,"step"},finish(e,t){if(!(e.phase!=="back"||e.where!=="task"||e.finished))return e.finished=!0,e.phase="done","right"}},drop(e,t,a,o){if(o==="teddy"&&qi[a])return this.act.word(e,t,a);if(o==="teddy"&&a.startsWith("rest:"))return this.act.rest(e,t,a.slice(5));if(o==="corner"&&a==="teddy")return this.act.corner(e,t);if(o==="task"&&a==="teddy")return this.act.back(e,t);if(o==="finish"&&a==="piece")return this.act.finish(e,t)},doneSay:e=>r`${e.b.finished} A break, then back to it!`,praise:()=>r("You asked for a break, rested, and came back!")};var op={egg:'<ellipse cx="72" cy="128" rx="20" ry="7" fill="#fff" stroke="#e6dccb" stroke-width="2"/><circle cx="72" cy="127" r="7" fill="#f2b632"/>',milk:'<ellipse cx="90" cy="130" rx="50" ry="8" fill="#fbfaf4" stroke="#e6dccb" stroke-width="2"/>',butter:'<rect x="96" y="118" width="26" height="14" rx="3" fill="#f7dc6f" stroke="#d9b94a" stroke-width="2"/>',lettuce:'<path d="M44 132Q52 112 66 128Q74 110 88 128Q98 112 110 130" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/>',tomato:'<circle cx="102" cy="124" r="9" fill="#e2675b" stroke="#b84a40" stroke-width="2"/><circle cx="120" cy="128" r="7" fill="#e2675b" stroke="#b84a40" stroke-width="2"/>',cucumber:'<circle cx="62" cy="126" r="7" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/><circle cx="80" cy="129" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/>',carrot:'<path d="M96 132L120 116M104 134L126 122" stroke="#ef8f3b" stroke-width="6" stroke-linecap="round"/>',cheese:'<path d="M56 132L70 116L80 132Z" fill="#f5c84c" stroke="#d29b2a" stroke-width="2"/>'},Wx={batter:'<ellipse cx="90" cy="130" rx="54" ry="9" fill="#f3d58a" stroke="#d9b45e" stroke-width="2"/>',salad:'<path d="M38 134Q46 104 64 124Q72 100 90 122Q104 100 116 124Q132 106 142 134Z" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/><circle cx="70" cy="122" r="7" fill="#e2675b"/><circle cx="110" cy="120" r="7" fill="#e2675b"/><circle cx="90" cy="126" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="2"/>',dough:'<ellipse cx="90" cy="128" rx="40" ry="11" fill="#ecd3a3" stroke="#c9a46a" stroke-width="2"/>'},Ja={whisk:["wire loops on a handle","A whisk is for mixing. It has wire loops on a handle."],tongs:["two arms that pinch","Tongs pick food up. They have two arms that pinch, like a beak."],"rolling-pin":["a long round roller","A rolling pin makes dough flat. It is a long round roller."],spoon:["a little bowl on a handle"],fork:["points on a handle"],ladle:["a deep cup on a long handle"],spatula:["a flat lifter on a handle"],sieve:["a net bowl with tiny holes"],grater:["a box with sharp holes"]};y(Ja,"*");var rp={pancakes:{name:"pancakes",food:["egg","milk"],tool:"whisk",mixed:"batter",dish:"pancake",done:"Ta-da! The batter is mixed, and here are the pancakes."},salad:{name:"a salad",food:["lettuce","tomato","cucumber"],tool:"tongs",mixed:"salad",dish:null,done:"Ta-da! Teddy mixes the salad with the tongs. Salad for everyone!"},cookies:{name:"cookies",food:["butter","egg"],tool:"rolling-pin",mixed:"dough",dish:"cookie",done:"Ta-da! The dough is rolled flat, and here are the cookies."}};y(rp,"*");var Co={again:["🔁","Say it again"],which:["👆","Which one?"],what:["🤔","What is that?"]};y(Co,"*");var un={quiet:"again",which:"which",word:"what"},Je=e=>k(e),lu=["egg","tomato","cucumber","carrot","lettuce"];function Fi(e){let t=e.steps[e.i];return t?t.kind==="quiet"&&!t.fixed?r("Pass me the mm-mm, please."):t.kind==="which"&&t.fixed?t.size==="big"?r("The big {thing}, please.",{thing:Je(t.id)}):r("The small {thing}, please.",{thing:Je(t.id)}):r`Pass me the ${Je(t.id)}, please.`:""}function Bx(e){let t=e.r,a=e.i>=e.steps.length,o=a?Wx[t.mixed]:e.steps.slice(0,e.i).filter(g=>op[g.id]).map(g=>op[g.id]).join(""),i=(g,f,u,m,w="")=>`<image href="${fa(g)}" x="${f}" y="${u}" width="${m}" height="${m}"${w}/>`,s=a?t.tool==="whisk"?i("whisk",53,66,84,' transform="rotate(195 95 108)"'):t.tool==="tongs"?i("tongs",53,66,84,' transform="rotate(-12 95 108)"'):"":"",n=a&&t.tool==="rolling-pin"?i("rolling-pin",40,62,100):"",d=`<path d="M50 102H90L94 154H46Z" fill="#fff" stroke="${F}" stroke-width="2"/><path d="M58 126H82" stroke="#e2675b" stroke-width="3" stroke-linecap="round"/>`,p=we({mood:e.oops?"ok":"happy",wear:d}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="262" y="18" width="133" height="190" overflow="visible" viewBox="0 0 140 200" class="teddy"'),c=(g,f)=>i("cookie",g-25,f-25,50,` transform="translate(0 ${f}) scale(1 .4) translate(0 ${-f})"`),h=a?t.dish==="pancake"?i("pancake",170,93,84):t.dish==="cookie"?`<ellipse cx="212" cy="158" rx="44" ry="8" fill="#fff" stroke="${F}" stroke-width="2.5"/>${c(206,151)}${c(214,145)}${c(209,139)}`:"":"";return`<svg class="actor clr-art" viewBox="0 0 420 250" role="img" aria-label="${a?t.done:r`Teddy's kitchen. In the bowl: ${e.steps.slice(0,e.i).map(g=>Je(g.id)).join(", ")||r("nothing yet")}.`}"><rect width="420" height="250" rx="22" fill="#fbf3e6"/><rect x="20" y="22" width="120" height="70" rx="10" fill="#e7f1f6"/><path d="M80 22V92M20 57H140" stroke="#d6c4a6" stroke-width="4"/>${p}<rect x="0" y="166" width="420" height="12" fill="#c99a68"/><rect x="0" y="178" width="420" height="72" fill="#e3c39b"/><path d="M140 178V250M280 178V250" stroke="#d1ad80" stroke-width="3"/><ellipse cx="90" cy="130" rx="58" ry="12" fill="#c46f52"/>${o}${s}<path d="M30 130Q34 166 90 166Q146 166 150 130Q120 140 90 140Q60 140 30 130Z" fill="#e88c6a" stroke="${F}" stroke-width="2.5"/>${n}${h}</svg>`}var du={id:"clarify",icon:O.ask,make({goal:e,state:t,entry:a,round:o,seed:i,activity:s}){let n=L(t,a,e,o,i,s.bag);s.bag.push(n);let d=T(i+o*89),p=rp[n]||rp.pancakes,c=d.shuffle(p.food).slice(0,2),h=d.pick(["quiet","which"]),g=d.pick([0,1]);h==="which"&&!lu.includes(c[g])&&(lu.includes(c[1-g])?g=1-g:h="quiet");let f=[0,1].map(A=>A===g?h:"clear"),u=t.child.calm||t.child.band==="3-5",m=Object.keys(op).filter(A=>!c.includes(A)),w=Object.keys(Ja).filter(A=>!Ja[A][1]),v=c.map((A,be)=>{let _=f[be],ke=_==="which"?d.pick(["big","small"]):null,Ie=d.shuffle(m).slice(0,u?1:2),Mt=_==="which"?[`${A}:big`,`${A}:small`,...Ie]:[A,...Ie,...u?[]:[d.pick(m.filter(ie=>!Ie.includes(ie)))]];return{id:A,kind:_,size:ke,fixed:!1,tray:d.shuffle(Mt)}});return v.push({id:p.tool,kind:"word",fixed:!1,tray:d.shuffle([p.tool,...d.shuffle(w).slice(0,u?1:2)])}),{target:n,r:p,steps:v,i:0,oops:!1,asked:0,guessed:0}},say(e){return e.i>=e.steps.length?e.r.done:r`Teddy says: “${Fi(e)}”`},model(e){let t=e.steps[e.i];return!t||t.fixed||t.kind==="clear"?null:r`Tap “${Co[un[t.kind]][1]}”.`},cue(e){let t=e.steps[e.i];return t?t.kind!=="clear"&&!t.fixed?`[data-act="ask"][data-arg="${un[t.kind]}"]`:`[data-act="give"][data-arg="${t.kind==="which"?`${t.id}:${t.size}`:t.id}"]`:null},view(e,t){let a=e.steps[e.i],o=!a,i=(a==null?void 0:a.kind)==="word";return l`<div class="clr ${o?"is-done":""}">
      <div class="clr-scene" data-drop="teddy">
        ${b(Bx(e))}
        ${o?"":l`<p class="clr-bubble" aria-hidden="true">
              ${a.kind==="quiet"&&!a.fixed?r`Pass me the ${l`<span class="clr-mumble">${r`mm-mm`}</span>`}, please.`:Fi(e)}
            </p>`}
      </div>
      ${o?"":l`<div class="clr-tray" role="group" aria-label="${r`Things on the counter`}">
              ${a.tray.map(s=>{let[n,d]=s.split(":"),p=i?Ja[n][0]:d?d==="big"?r("big {thing}",{thing:Je(n)}):r("small {thing}",{thing:Je(n)}):Je(n);return l`<button
                  class="clr-item ${d?"is-"+d:""} ${t.wrongId===s?"nope":""}"
                  data-act="give"
                  data-arg="${s}"
                  data-drag="${s}"
                  aria-label="${p}"
                >
                  <span class="clr-pic">${S(n)}</span><b>${p}</b>
                </button>`})}
            </div>
            <div class="clr-board" role="group" aria-label="${r`Ask Teddy`}">
              ${Object.keys(Co).map(s=>l`<button class="aac clr-ask" data-act="ask" data-arg="${s}">
                    <span class="help-icon" aria-hidden="true">${Co[s][0]}</span><b>${Co[s][1]}</b>
                  </button>`)}
            </div>`}
    </div>`},act:{ask(e,t,a){let o=e.steps[e.i];if(!o||!Co[a])return;e.oops=!1;let i=un[o.kind]===a;return o.kind!=="clear"&&!o.fixed&&i?(o.fixed=!0,e.asked++,t.sayNow=o.kind==="quiet"?r`Sorry, I mumbled! I said: “Pass me the ${Je(o.id)}, please.”`:o.kind==="which"?o.size==="big"?r("Good question! The big {thing}, please.",{thing:Je(o.id)}):r("Good question! The small {thing}, please.",{thing:Je(o.id)}):Ja[o.id][1],"step"):a==="again"?(t.sayNow=r`Of course: “${Fi(e)}”`,"step"):i?(t.sayNow=o.kind==="word"?Ja[o.id][1]:o.size==="big"?r("The big one, like I said."):r("The small one, like I said."),"step"):(a==="which"?t.sayNow=r`There is only one ${Je(o.id)}. ${o.kind==="quiet"&&!o.fixed?r("Did you hear me? You can ask me to say it again."):""}`:t.sayNow=o.kind==="quiet"&&!o.fixed?r("What is what? Oh, you could not hear me. Ask me to say it again."):r`You know a ${Je(o.id)}! It is right there on the counter.`,"miss")},give(e,t,a){let o=e.steps[e.i];if(!o||typeof a!="string")return;let[i,s]=a.split(":");e.oops=!1;let n=o.kind!=="clear"&&!o.fixed;return i===o.id&&(o.kind!=="which"||s===o.size)?(n&&e.guessed++,e.i++,e.i>=e.steps.length?"right":(t.sayNow=n?r`Yes, that one, good guess! Next time you can ask “${Co[un[o.kind]][1]}”.`:r`Thank you! In it goes. ${Fi(e)?r`Now: “${Fi(e)}”`:""}`,"step")):(t.wrongId=a,e.oops=!0,n&&e.guessed++,t.sayNow=o.kind==="quiet"&&!o.fixed?r`A ${Je(i)}? Hmm, that is not what I said. I mumbled: you can ask me to say it again.`:o.kind==="which"&&i===o.id?(s==="big"?r("That {thing} is too big for my bowl.",{thing:Je(i)}):r("That {thing} is too small for my bowl.",{thing:Je(i)}))+(o.fixed?o.size==="big"?r(" I need the big one."):r(" I need the small one."):r(" Which one do you think I meant?")):o.kind==="word"&&!o.fixed?r`That is not a ${Je(o.id)}. If you don't know the word, you can ask me what it is.`:r`That is the ${Ex(i)?Ja[i][0]:Je(i)}. I asked for the ${Je(o.id)}.`,"miss")}},drop(e,t,a,o){if(o==="teddy")return this.act.give(e,t,a)},marks:e=>({ca:e.asked,cg:e.guessed}),doneSay:e=>`${e.r.done} ${e.guessed?r("When something is not clear, you can ask Teddy."):r("You asked when you did not understand.")}`,praise:e=>e.guessed?r("Teddy’s food is ready!"):r("You noticed when you did not understand, and asked!")},Ex=e=>!!Ja[e];var ht={find:kc,sort:vc,sequence:Mc,build:zc,place:Lc,spy:jc,ask:Nc,calm:Oc,count:Wc,pairs:Bc,pattern:Qc,feel:Fc,catch:Yc,hunt:Zc,follow:Gc,track:_c,sounds:Kc,pack:Xc,social:rh,move:lh,spot:vh,grid:Th,help:dh,story:ph,model:hh,tenframe:gh,retell:fh,soundbox:uh,thermo:xh,turns:yh,scout:Mh,raft:zh,worries:Lh,comic:Ah,stall:_h,coins:Kh,map:Jh,bridge:tg,scanner:rg,planner:dg,detective:pg,chat:cg,lostdesk:ug,budget:bg,wordcase:xg,wordlab:vg,kindcafe:Tg,robochef:zg,bodyclues:Lg,fairshare:Ng,monster:Hg,frogs:Eg,robot:Fg,mosaic:Vg,snail:Gg,wordchain:Xg,puppets:tf,teddylook:nf,brave:pf,sorter:hf,wordweb:uf,lights:bf,barrier:Af,missing:Nf,enough:Of,myday:Rf,changeplan:Yf,worddetective:iu,breakcard:nu,clarify:du};var Rx=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`,Qx=e=>$a.map(t=>l`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${t.id}"
        aria-pressed="${e===t.id?"true":"false"}"
        title="${t.about}"
      >
        ${t.name}
      </button>`);function pu(e){let t=se(W().child),a=_r(e,W().child),o=a.goals.map(X).filter(i=>i&&Ve(i));return l`<div class="offer-card ${t!=="3-5"?"band-"+t:""}" data-kid="${e.id}">
    <div
      class="offer-age"
      role="group"
      aria-label="${r("How old is the player? {name}’s games change",{name:e.name})}"
    >
      <span class="offer-age-label">${r("Ages")}</span>${Qx(t)}
    </div>
    <span class="offer-kid" aria-hidden="true">${b(q(e,"happy","",t))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">${r("At school:")}</span> “${e.problem}”</p>
      <p>
        <b>${r("{name}’s games:",{name:e.name})}</b> ${a.title}${t!=="3-5"?l` <span class="offer-band"
              >${t==="5-8"?r("Explorer games"):r("Mission lab")} ·
              ${r("ages {band}",{band:$a.find(i=>i.id===t).name})}</span
            >`:""}
        <small class="offer-tip">${r("Tap a game to play just that one.")}</small>
        ${o.length<a.goals.length?l`<small class="offer-tip"
              >${r("Some of {name}’s games are in English only for now.",{name:e.name})}</small
            >`:""}
      </p>
      <ul class="offer-steps" aria-label="${r("{name}’s games: tap one to play it now",{name:e.name})}">
        ${o.map(i=>l`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${e.id}/${i.id}"
                aria-label="${r("Play {game} with {name}",{game:Lt(i,W().child),name:e.name})}"
              >
                <span class="offer-icon" aria-hidden="true">${b(ht[i.template].icon)}</span
                ><span>${Lt(i,W().child)}</span
                ><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ ${r("Play all with {name}",{name:e.name})}
    </button>
  </div>`}var cu=e=>e?r("Voice on. Turn it off so a grown-up can read aloud"):r("Voice off: a grown-up reads. Turn the voice on"),hu=e=>String(l`<span aria-hidden="true">${e?"🔊":"🔇"}</span
      ><span class="wide-only"> ${e?r("Voice on"):r("Voice off")}</span>`);function qx(e){let t=document.createElement("template");return t.innerHTML=e,t.content.firstElementChild}var Fx='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function ip(){let e=new Set,t=null,a=I[Math.floor(Math.random()*I.length)].id,o=null,i=null;function s(h){let g=h.closest(".ring").getBoundingClientRect(),f=h.getBoundingClientRect();return{x:f.left-g.left+f.width/2,y:f.top-g.top+f.height*.6}}function n(h,g){h.style.left=g.x+"px",h.style.top=g.y+"px"}function d(h,g){return h.querySelector(`.ring-kid[data-arg="${g}"]`)}function p(h,g){let f=h.closest(".ring"),u=f.querySelector(".ball"),m=d(f,a),w=h.dataset.arg;if(!u||!m)return g();o==null||o.finish();let v=s(m),A=s(h),be=Math.max(40,Math.hypot(A.x-v.x,A.y-v.y)*.45);if(a=w,qt()||m===h)return n(u,A),m===h&&!qt()&&u.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),g();let _={x:(v.x+A.x)/2,y:Math.min(v.y,A.y)-be};o=u.animate([{left:v.x+"px",top:v.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:_.x+"px",top:_.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:A.x+"px",top:A.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(u,A),o.onfinish=()=>{o=null,$e.pop(),g()}}function c(h,g){if(qt())return;let f=0,u=()=>{if(!h.isConnected||f++>=I.length)return;let m=d(h,I[(g+f)%I.length].id);p(m,()=>setTimeout(u,60))};u()}return{get title(){return r("Welcome")},render(){let{child:h}=W();return l`<section class="entrance">
        ${b(Rx)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games">
            <span aria-hidden="true">🎲</span> ${r("All games")}
          </button>
          ${ms()?l`<button
                class="games-btn voice-switch ${h.voice?"":"off"}"
                data-act="voiceSwitch"
                aria-pressed="${h.voice?"true":"false"}"
                aria-label="${cu(h.voice)}"
              >
                ${b(hu(h.voice))}
              </button>`:""}
          <button
            class="grown-btn ${h.setUp?"":"first"}"
            data-act="grown"
            aria-label="${r("Grown-ups")}"
          >
            <span aria-hidden="true">🔑</span> ${r("Grown-ups")}${h.setUp?"":l`<span class="wide-only">: ${r("set up")}</span>`}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${r("Circle of friends")}</h1>
          <p class="motto">${r("We are all different — and we all play together.")}</p>
          <div class="ring" role="group" aria-label="${r("Friends in the circle")}">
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
            ${I.map((g,f)=>l`<button
                  class="ring-kid ${f>=1&&f<=3?"side-r":f>=5?"side-l":""}"
                  style="--i:${f}"
                  data-act="kid"
                  data-arg="${g.id}"
                  aria-label="${r("Say hello to {name}.",{name:g.name})} ${g.gain}."
                >
                  ${b(q(g,"happy","",se(h)))}<span class="kid-name">${g.name}</span>
                  <span class="kid-gain" aria-hidden="true"
                    ><b>${r("With {name}:",{name:g.name})}</b> ${g.gain}</span
                  >
                </button>`)}
            <button class="play-btn" data-act="play" aria-label="${r("Play")}">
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
              <b>${r("Play")}</b>
            </button>
            <span class="ball" aria-hidden="true">${b(Fx)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              ${r("Tap a friend: they catch the ball and show you their games. Or press Play!")}
            </p>
          </div>
        </div>
      </section>`},on:{kid(h,g){let f=I.find(w=>w.id===h),u=I.indexOf(f);e.add(h);let m=g.closest(".circle-wrap").querySelector(".entrance-offer");if(m.innerHTML=String(pu(f)),setTimeout(()=>{let w=m.querySelector(".offer-card"),v=w==null?void 0:w.getBoundingClientRect();v&&v.bottom>innerHeight&&w.scrollIntoView({block:"nearest",behavior:qt()?"auto":"smooth"})},900),p(g,()=>{$e.note(u+1),g.classList.remove("hello-anim"),g.offsetWidth,g.classList.add("hello-anim","met")}),e.size===I.length){e.clear();let w=g.closest(".ring"),v=w.querySelector(".kid-bubble");v.textContent=r("Everyone is here! We are all different, and we all play together!"),v.hidden=!1,clearTimeout(t),t=setTimeout(()=>v.hidden=!0,5200),setTimeout(()=>{w.isConnected&&(w.classList.add("party"),$e.finish(),c(w,u))},800),setTimeout(()=>w.classList.remove("party"),5200),Ce(r("Everyone is here! We are all different, and we all play together!"))}else Ce(`${f.hello} ${f.problem} ${f.offer}`)},play(){$e.right(),location.hash="#/play"},voiceSwitch(h,g){let f=!W().child.voice;Ta(),ne(u=>{u.child.voice=f,u.child.voiceChosen=!0}),g.classList.toggle("off",!f),g.setAttribute("aria-pressed",String(f)),g.setAttribute("aria-label",cu(f)),g.innerHTML=hu(f),f&&Ce(r("Voice on."))},ageBand(h,g){var v;ne(A=>A.child.band=h),$e.right();let f=g.closest(".circle-wrap");f==null||f.querySelectorAll(".ring-kid").forEach(A=>{var _;let be=I.find(ke=>ke.id===A.dataset.arg);(_=A.querySelector(".kid-art"))==null||_.replaceWith(qx(q(be,"happy","",h)))});let u=f==null?void 0:f.querySelector(".offer-card"),m=u&&I.find(A=>A.id===u.dataset.kid);if(m){let A=u.contains(document.activeElement);u.outerHTML=String(pu(m)),A&&((v=f.querySelector(`.offer-age .age-btn[data-arg="${h}"]`))==null||v.focus())}f==null||f.querySelectorAll(".age-btn").forEach(A=>A.setAttribute("aria-pressed",String(A.dataset.arg===h)));let w=$a.find(A=>A.id===h);Ce(r("Games for ages {from} to {to}.",{from:w.name.split("–")[0],to:w.name.split("–")[1]}))},games(){$e.right(),location.hash="#/games"},withKid(h){$e.right(),location.hash="#/with/"+h},kidGame(h){$e.right(),location.hash="#/with/"+h},grown(){location.hash=W().child.setUp?"#/grown/today":"#/setup"}},mounted(h){let g=h.querySelector(".ring"),f=g==null?void 0:g.querySelector(".ball");if(!f)return;let u=()=>n(f,s(d(g,a)));u(),i=new ResizeObserver(u),i.observe(g)},unmount(){i==null||i.disconnect(),o==null||o.cancel(),clearTimeout(t)}}}var ka=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],la=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],Ha=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],Hr=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],eo=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],sp=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],Dx=["Foorman et al., 2016 (What Works Clearinghouse foundational reading guide)","https://ies.ed.gov/ncee/wwc/PracticeGuide/21"],Yx=["Adams et al., 2012 (Social Communication Intervention Project)","https://doi.org/10.1111/j.1460-6984.2011.00146.x"],Wr=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],gu={"know-things":[Hr],"know-food":[Hr],"know-animals":[Hr],"spy-clues":[Hr],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[sp],"ask-more":[sp],routines:[ka],letters:[Ha],"build-words":[Ha],"word-detective":[Dx,Ha],"first-sounds":[Ha],"sound-boxes":[Ha],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[ka],"count-5":[eo],"count-10":[eo],patterns:[eo],"spot-diff":[Wr,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Wr],pairs:[Wr,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],Wr],"pack-bag":[ka,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[ka],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[ka,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"ask-clarify":[["Dollaghan & Kaston, 1986","https://doi.org/10.1044/jshd.5103.264"]],"ask-break":[ka,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[ka,la],"ten-frame":[eo,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"change-of-plan":[la,ka],"barrier-build":[Yx],"tell-my-day":[["Favot, Carter & Stephenson, 2021 (oral narrative intervention review; search)","https://scholar.google.com/scholar?q=Favot+Carter+Stephenson+2021+oral+narrative+intervention"]],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[la],"backpack-hunt":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Wr],"build-plan":[ka,la],"worry-jars":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"comic-chat":[la],"market-stall":[la],"coin-shop":[eo],"treasure-map":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"sound-bridge":[Ha],"signal-scan":[la,["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"]],"kind-cafe":[la],"robo-chef":[sp],"body-clues":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"fair-share":[eo],"enough-for-everyone":[["Assisting Students Struggling with Mathematics (What Works Clearinghouse practice guide, 2021)","https://ies.ed.gov/ncee/wwc/PracticeGuide/26"],eo],"monster-maker":[Hr],"rhyme-pond":[Ha],"garden-robot":[],"window-mosaic":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Wr],"snail-race":[["Siegler & Ramani, 2009","https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf"],["What Works Clearinghouse: linear board game trial","https://ies.ed.gov/ncee/WWC/Study/73725"],["Klein, Beishuizen & Treffers, 1998","https://www.fisme.science.uu.nl/publicaties/literatuur/1998_Klein_0-201.pdf"]],"word-chain":[["McCandliss et al., 2003 (Word Building)","https://sites.pitt.edu/~perfetti/PDF/Focusing%20attention%20decoding%20children%20with%20poor%20reading-%20MCandlis%20et%20al..pdf"],Ha],"puppet-show":[["Balthazar, Ebbels & Zwitserlood, 2020","https://pmc.ncbi.nlm.nih.gov/articles/PMC7225018"]],"teddy-look":[["Wellman et al., 2002 (thought bubbles)","https://research-portal.st-andrews.ac.uk/en/publications/thought-bubbles-help-children-with-autism-acquire-an-alternative-/"],["Cochrane review: theory-of-mind interventions","https://www.cochrane.org/evidence/CD008785_review-evidence-use-interventions-people-autism-spectrum-disorder-based-psychological-model-theory"]],"brave-steps":[["Review of exposure in CBT for autistic youth","https://link.springer.com/10.1007/s40489-023-00397-z"],["Facing Your Fears evidence summary","https://researchautism.org/wp-content/uploads/2025/09/Evidence-for-FYF.pdf"]],"switch-sort":[["Diamond & Lee, 2011","https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/"]],"word-web":[["Ebbels et al., 2012 (randomised trial)","https://discovery.ucl.ac.uk/id/eprint/1516139/3/Ebbels_accepted%20WFD%20study%20Ebbels%20et%20al.pdf"],["Best et al., 2021","https://discovery.ucl.ac.uk/10115331/3/Best_Cortex%20Best%20et%20al%20accepted%20version%20Nov%202020.pdf"]],"light-toys":[["Red Light, Purple Light (IES project)","https://ies.ed.gov/use-work/awards/red-light-purple-light-developing-self-regulation-intervention-children-risk-school-difficulty"],["McClelland et al., 2019 trial","https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02365/full"]],"day-planner":[ka,la],"thought-detective":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"group-chat":[la],"lost-desk":[la],"party-budget":[eo],"word-files":[Hr],"word-lab":[Ha]};var Yi=y(["No in-game hint","Glow","Point","Show"],[""]);function uu(e,t,a){if(e.child.help!=="errorless")return 0;let o=e.trials.filter(i=>i.g===t&&i.x===a&&i.ok).slice(-3);return o.length?o.length>=2&&o.slice(-2).every(i=>i.p===0)?0:Math.max(0,o[o.length-1].p-1):2}var Di=null;function fu(e,t,a){let o=e.getBoundingClientRect(),i=t.getBoundingClientRect();a.style.left=i.left-o.left+e.scrollLeft+i.width/2+"px",a.style.display="none";let s=e.scrollHeight;a.style.display="";let n=s-80,d=i.top-o.top+e.scrollTop+i.height*.6,p=d>n&&s<=e.clientHeight+1;a.style.top=p?"":Math.max(0,Math.min(d,n))+"px",a.style.bottom=p?"2px":""}function mu(e,t,a){var i,s;if(Di==null||Di.disconnect(),Di=null,e.querySelectorAll(".help-glow, .help-show").forEach(n=>n.classList.remove("help-glow","help-show")),(i=e.querySelector(".help-hand"))==null||i.remove(),!a||!t)return;let o=e.querySelector(t);if(o&&(o.classList.add("help-glow"),(s=o.scrollIntoView)==null||s.call(o,{block:"nearest",inline:"nearest"}),a>=3&&o.classList.add("help-show"),a>=2)){let n=document.createElement("span");n.className="help-hand",n.setAttribute("aria-hidden","true"),n.textContent="👆",e.append(n),fu(e,o,n);let d=()=>n.isConnected&&o.isConnected&&fu(e,o,n),p=typeof ResizeObserver=="function"?new ResizeObserver(d):null;if(p){p.observe(e);for(let h of e.children)h!==n&&p.observe(h)}e.addEventListener("animationend",d),e.addEventListener("transitionend",d);let c=setTimeout(d,800);Di={disconnect(){p==null||p.disconnect(),e.removeEventListener("animationend",d),e.removeEventListener("transitionend",d),clearTimeout(c)}}}}var bu=e=>e.ok&&e.p===0&&e.w===0&&!e.pa;function Vi(e){return e.pa?"together":(e.p|0)>=3?"shown":(e.p|0)>=1?"hint":e.w?"retry":"own"}var Vx=y([["own","On their own"],["retry","On their own after another try"],["hint","After an in-game hint"],["shown","After the game showed the answer"],["together","Together with a grown-up"]],["#1"]);function wu(e){let t={};for(let a of e)a.ok&&(t[Vi(a)]=(t[Vi(a)]||0)+1);return t}function np(e){return Vx.filter(([t])=>e==null?void 0:e[t]).map(([t,a])=>`${e[t]} ${Ye(a)}`).join(", ")}function xu(e,t,a=14){let o=Date.now()-a*864e5,i=0,s=0,n=0;for(let d of e.sessions)if(d.t>=o&&Array.isArray(d.a))for(let p of d.a)p.g===t&&(i+=p.b|0,n+=p.dn|0,p.at&&s++);return{breaks:i,stopped:s,declined:n}}function mn(e,t){let a=X(t.id),o=e.trials.filter(s=>s.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(o.map(s=>s.x))]:a.template==="worddetective"?[...new Set([...ce(a,t,e.child),...o.map(s=>s.x)])]:ce(a,t,e.child)).map(s=>{var f;let n=o.filter(u=>u.x===s),d=n.slice(-5),p=d.filter(bu).length,c=n.slice(-3),h=(f=t.learned)==null?void 0:f.includes(s),g=!h&&c.length===3&&c.every(bu);return{target:s,tries:n.length,lastFive:d.length,ownOfLastFive:p,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:h?"learned":g?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${s}`]||0}})}function yu(e,t=14,a=null){let o=[],i=new Date;for(let n=t-1;n>=0;n--){let d=new Date(i.getFullYear(),i.getMonth(),i.getDate()-n);o.push({day:ol(d.getTime()-d.getTimezoneOffset()*6e4),date:d,levels:[0,0,0,0]})}let s=new Map(o.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let d=new Date(n.t),p=ol(d.getTime()-d.getTimezoneOffset()*6e4),c=s.get(p);c&&c.levels[Math.max(0,Math.min(3,n.p|0))]++}return o}function ku(e){let t=[];for(let a of e.goals.filter(o=>o.on&&X(o.id))){let o=X(a.id),s=mn(e,a).filter(d=>d.status==="ready");s.length&&o.template!=="calm"&&o.template!=="ask"&&t.push({goal:o,kind:"ready",text:E(s.length,"{n} target in “{goal}” went well on the screen 3 times in a row. Check it in real life before you mark it as learned.","{n} targets in “{goal}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.",{goal:o.title})});let n=e.trials.filter(d=>d.g===a.id).slice(-9);n.length>=9&&n.filter(d=>d.p>=2).length>=6&&t.push({goal:o,kind:"hard",text:tr`“${o.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var $u=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function vu(e,t){let a=9+e.int(9),o=4+e.int(84),i=-(e.next()*9).toFixed(2),s=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="${r("Bubble")}" style="--size:${a}vmin;left:${o}%;--delay:${i}s;--dur:${s}s;--hue:${$u[t%$u.length]}"><span></span></button>`}var Ae={bubbles:{id:"bubbles",name:"Bubbles",icon:O.bubbles,intro:"Pop the bubbles!",view(){let e=T(Date.now());return l`<div
        class="reward bubbles ${qt()?"still":""}"
        role="group"
        aria-label="${r("Bubbles to pop")}"
      >
        <p class="pop-count" aria-live="polite">${r("{count} popped",{count:b("<b>0</b>")})}</p>
        ${b(Array.from({length:12},(t,a)=>vu(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,$e.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let o=T(Date.now()+Number(e.dataset.arg)),i=document.createElement("div");i.innerHTML=vu(o,Number(e.dataset.arg)),e.replaceWith(i.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:O.music,intro:"Tap your friends to make music!",view(){return re={mode:"free",seq:[],pos:0,busy:!1,level:2},l`<div class="reward music" role="group" aria-label="${r("Music circle")}">
        <div class="music-modes" role="group" aria-label="${r("How to play")}">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 ${r("Play together")}
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 ${r("Copy the song")}
          </button>
        </div>
        ${tl()?"":l`<p class="music-off" role="status">
              🔇 ${r("Sounds are turned off. A grown-up can turn them on in Settings.")}
            </p>`}
        <div class="ring small music-ring">
          ${I.map((e,t)=>l`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${r("{name} plays the {instrument}",{name:e.name,instrument:_x[t]})}"
              >
                ${b(q(e))}<span class="band-tag" aria-hidden="true">${Kx[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${b(O.music)}</span>
            <p class="song-status"></p>
            <button
              class="soft-btn song-again"
              data-act="songAgain"
              aria-label="${r("Again: hear the song again")}"
              hidden
            >
              ${$t("again")}
            </button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!re.busy&&(Lu(e,a),!(re.mode!=="song"||!re.seq.length))){if(re.seq[re.pos]!==a){Br(t,r("Oops! Listen again.")),re.pos=0,setTimeout(()=>lp(t),700);return}if(re.pos++,re.pos<re.seq.length){Br(t,r("Your turn: {done} of {n}",{done:re.pos,n:re.seq.length}));return}re.busy=!0,Br(t,r("You copied the song!")+" "+"⭐".repeat(re.seq.length-1)),setTimeout(()=>{$e.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((o,i)=>setTimeout(()=>zu(o),i*60))},350),setTimeout(()=>{re.level=Math.min(6,re.level+1),Mu(t)},2200)}},mode(e,t){var o;re.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(i=>{let s=i.dataset.arg===re.mode;i.classList.toggle("on",s),i.setAttribute("aria-pressed",String(s))}),(o=t.querySelector(".music-ring"))==null||o.classList.toggle("song-mode",re.mode==="song");let a=t.querySelector(".song-again");if(re.mode==="free"){re.seq=[],re.busy=!1,Br(t,""),a&&(a.hidden=!0);return}re.level=2,Mu(t)},replay(e){re.mode==="song"&&!re.busy&&(re.pos=0,lp(e))}},garden:{id:"garden",name:"Flower garden",icon:O.garden,intro:"Plant the seeds and water them!",view(){return Wt={tool:"",stage:[0,0,0,0,0]},l`<div class="reward garden" role="group" aria-label="${r("Flower garden")}">
        <p class="garden-status" aria-live="polite">${r("Take the seeds and plant one in each pot.")}</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${b(Zx)}<b>${r("Seeds")}</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${b(Gx)}<b>${r("Water")}</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0,1,2,3,4].map(e=>l`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${e}"
                data-drop="pot-${e}"
                aria-label="${r("Pot {n}: {state}",{n:e+1,state:"empty"})}"
              >
                ${b(Su(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){Wt.tool=Wt.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let o=a.dataset.arg===Wt.tool;a.classList.toggle("held",o),a.setAttribute("aria-pressed",String(o))}),$e.tap()},pot(e,t,a=Wt.tool){var d;let o=t.querySelector(`.garden-pot[data-arg="${e}"]`),i=p=>{let c=t.querySelector(".garden-status");c&&(c.textContent=p)};if(!o)return;let s=Wt.stage[e];if(s===3)return i(r("That one is in flower!"));if(!a)return i(s?r("Take the water can."):r("Take the seeds first."));if(a==="seeds"&&s>0)return i(r("This pot has a seed. It needs water."));if(a==="water"&&s===0)return i(r("Plant a seed first."));if(Wt.stage[e]=s+1,o.innerHTML=Su(Wt.stage[e],e)+(a==="water"?Ux:""),o.setAttribute("aria-label",r("Pot {n}: {state}",{n:e+1,state:["empty",r("a seed"),r("a shoot"),r("a flower")][Wt.stage[e]]})),a==="water"?$e.note(e+Wt.stage[e]*2,"marimba"):$e.tap(),Wt.stage[e]===3&&$e.right(),!Wt.stage.filter(p=>p<3).length){i(r("Your garden is full of flowers!")+" 🦋"),(d=t.querySelector(".garden"))==null||d.classList.add("bloomed"),$e.finish();return}i(Wt.stage.some(p=>p===0)?a==="seeds"?r("Planted! Plant the next one, or water it."):r("It’s growing! Water it again."):r("Water them until they all flower."))},drop(e,t,a){let o=/^pot-(\d)$/.exec(t||"");o&&(e==="seeds"||e==="water")&&this.pot(Number(o[1]),a,e)}}};y(Ae,["name","intro"]);var Tu=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],Wt={tool:"",stage:[0,0,0,0,0]},Zx='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',Gx='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',Ux='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function Su(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(s=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${Tu[t%Tu.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${s} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var _x=y(["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],[""]),Kx=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],Xx=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],Jx=[2,0,5,3,6,4,1,7],re={mode:"free",seq:[],pos:0,busy:!1,level:2};function zu(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function Lu(e,t){$e.instrument(Xx[t],Zo[Jx[t]]),zu(e)}function Br(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function Mu(e){let t=T(Date.now()),a=[];for(;a.length<re.level;){let o=t.int(I.length);o!==a.at(-1)&&a.push(o)}re.seq=a,re.pos=0,lp(e)}function lp(e){re.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),Br(e,r("Listen and watch…"));let a=e.querySelectorAll(".music-ring .ring-kid"),o=qt()?900:750;re.seq.forEach((i,s)=>setTimeout(()=>{var n;!((n=a[i])!=null&&n.isConnected)||re.mode!=="song"||(a[i].classList.add("lead"),Lu(a[i],i),setTimeout(()=>a[i].classList.remove("lead"),o-150))},400+s*o)),setTimeout(()=>{re.mode==="song"&&(re.busy=!1,Br(e,E(re.seq.length,"Your turn! Play the song: 1 note.","Your turn! Play the song: {n} notes.")),t&&(t.hidden=!1))},400+re.seq.length*o)}var bn=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","Partner-assisted pointing","The child points, looks, signs, says or uses their communication aid; a grown-up taps that choice."]],wn=[["big","Large targets: bigger buttons and pictures, with more space between them"],["slow","Extra time: slower switch scanning, a longer rest to choose, longer pauses between turns"],["calm","Fewer choices at once (often two) and a plainer screen"]],xn=[["touch","Touch or mouse"],["switch","One switch"],["dwell","Look or rest"],["adult","Partner points"]],Oo=[["own","Chose on their own"],["access","Told me their answer and I pressed it"],["guided","Needed some guidance"],["together","We worked through it together"]];y(bn,["#1","#2"]);y(wn,["#1"]);y(xn,["#1"]);y(Oo,["#1"]);var da={"market-stall":{when:"At snack time",aim:"Practise making a choice",need:"Two snacks your child likes and can have now.",steps:"Put two available snacks where your child can see them. Ask once, “Which would you like?” Give them time to respond. They can look, point, sign, speak, or use their communication device. Give them the one they choose. If they change their mind, you can honour that too.",say:"“Which would you like?” (once, then wait)",answer:"A long look at one snack, a reach or point, a sign, a word or sound, or a button on their device. Any of these is a choice.",stuck:"Hold one snack up in each hand and ask once more. If they are not interested today, that is fine: try again another time."},"backpack-hunt":{when:"Getting ready to go out",aim:"Practise packing two things",need:"Their bag, and two real things they need for the trip (for example a water bottle and a hat).",steps:"Put the bag down where you both can reach it. Name the two things once: “We need your water bottle and your hat.” Give them time to find each one and put it in the bag. Then look in the bag together and check: “Water bottle, yes. Hat, yes. All packed.”",say:"“We need your … and your …” Then, when checking: “… yes. … yes. All packed.”",answer:"They fetch, point to or name one of the things, or put it in the bag. One thing at a time is fine, in either order.",stuck:"Point to where the thing is, or hold it up, then let them be the one who puts it in the bag. Next time, try just one thing."},"barrier-build":{when:"Playing at a table",aim:"Practise telling and listening",need:"Two sets of the same few blocks (start with two each), and a book standing up between you.",steps:"Build something small with your blocks behind the book, where your child cannot see it. Tell them how to build the same thing, one block at a time: the colour, then “on top” or “next to”. Lift the book away and compare together. Then swap: your child builds one in secret and tells you. Build exactly what you understood. Once a game, put in two blocks of the same colour, a long one and a short one. When your child says just “red”, ask “The long one or the short one?” and wait for the detail.",say:"“Red at the bottom. Blue on top.” … “The long one or the short one?” Then, when comparing: “Same?” or “What is different?”",answer:"Pointing to a block or a picture, a sign, a word, a button on their device, or showing with their hands. Any of these is telling.",stuck:"Use just two blocks, or let the book be lower so they can peek at the first one. If a building does not match, that is fine: talk about what is different and change it together."},"word-detective":{when:"At the table, or with things around the house",aim:"Practise building, reading and using a short word",need:"Letter tiles or magnetic letters (only the ones your child has been taught), and two or three real things: a map, a hat, a cup.",steps:"Say a word slowly, one sound at a time. Your child finds a letter for each sound. Touch each letter together and say its sound, then slide your finger along and say the word. Then use it: “Give me the map.” Next, change one letter: “Now make it mat.”",say:"“m … a … p. map!” … “Which letter do we change to make mat?”",answer:"Putting the letters in, pointing to each letter while you say the sound, saying or signing the word, or handing over the real thing. Building the word and knowing what it means are two different things: notice each.",stuck:"Show two letters to choose from, not all of them. Say the first sound again and stretch it. If the meaning is the hard part, put the real thing next to its word."},"change-of-plan":{when:"Before a change, such as a closed room, a visitor or a cancelled outing",aim:"Practise understanding a change of plan",need:"Your child’s picture schedule (or quick drawings of today’s activities), and a card or sticky note that says “Not today”.",steps:"Before the change, sit with the schedule. Show what is different: move the card, or put it on “Not today”. Point to the rest and say “Same.” If something is cancelled, offer two choices for instead. Then go through the day with the new plan.",say:"“Different: we choose a book in the classroom today.” … “Same: snack, then play.” … “No music today. Painting or building?”",answer:"Pointing to the card that changed, moving it themselves, signing or saying “different” or “same”, or choosing on their device. Asking “Where do I go?” or “I need a minute” is a good answer too.",stuck:"Show just two cards: the one that changed and one that stays the same. Answer every “Where?” and let them take a minute before the change."},"tell-my-day":{when:"At home time or tea time",aim:"Practise telling someone about the day",need:"Two or three photos from today (or quick drawings), and a listener who was not there.",steps:"Lay the pictures out in order: who was there, what happened, how it ended. Tell one of your own first. Then let your child tell theirs, pointing to each picture. The listener asks one question, such as “What was the best bit?”, and waits for the answer.",say:"“Tell Dad about the playground.” … (point to the next picture and wait) … “What was the best bit?”",answer:"Words, signs, pointing to each picture, or their communication aid. A whole story in any of these counts.",stuck:"Point to the next picture and wait. If needed, start the sentence (“I went down…”) and let them finish it in their own way."},"enough-for-everyone":{when:"At lunch or snack time",aim:"Practise giving one to each person",need:"Real cups (or plates, or spoons), a few more than there are people.",steps:"Set the first places yourself, saying “One for you, one for you.” Then let your child give out the rest: one for each person sitting down. Ask “Does everyone have one?” and let them check by looking or pointing at each person. When someone new sits down, ask again.",say:"“One for you.” … “Does everyone have one?” … “Who still needs one?”",answer:"Putting a cup in front of each person, pointing at each person in turn, saying or signing “one”, or showing on their device who still needs one. Any of these counts.",stuck:"Point to the next person without a cup and wait. If two cups land at one place, ask that person “How many do you have?” and let your child take one back."},"something-missing":{when:"At craft time (or snack time)",aim:"Practise solving a small problem",need:"Real art materials with one thing left out: paint and paper without the brush, and a sponge nearby. (At snack time: a yoghurt without a spoon.)",steps:"Put everything out except the one thing. Say “Here you are” and wait, without hinting. If they ask for it, give it straight away. If they find something else that works, let them use it. If they come to you for help, look for it together. If they say they are finished, accept it and tidy up. Otherwise, enjoy the painting.",say:"“Here you are.” (then wait) Afterwards: “You asked for the brush!” or “You found another way!”",answer:"Looking at you or at the missing thing, reaching, pointing, a sign, a word, their device, fetching something else, pulling you along to help, or showing “finished”. Any of these is an answer.",stuck:"Wait a little longer, then hold up the missing thing and say its name once. Keep it light: the point is a small problem with a happy ending, not a test."},"take-turns":{when:"Playing together",aim:"Practise taking turns",need:"About ten blocks (or cups or boxes to stack), on the floor or a table between you.",steps:"Sit near your child. Put one block down and say “My turn.” Slide the next block towards them and say “Your turn.” Wait. Keep going, one block each, until the tower falls or they have had enough. Knocking it down together can be the fun ending.",say:"“My turn.” … “Your turn.” (then wait)",answer:"They add the block, push it towards the tower, hand it back for you to place, or look at where it should go. Any of these is their turn.",stuck:"Slide the block a little closer, point to the tower and wait again. If they take two turns or want to build alone, that is fine: join in with “My turn” next time. If they lose interest, stop and try another day."}};y(da,["when","aim","need","steps","say","answer","stuck"]);var pa={"market-stall":{title:"Offering a choice at snack time",kid:"mia",items:["apple","banana"],chosen:1,wait:10,answerAt:6,steps:[{scene:"set",caption:"Put two snacks your child can have on the table, where they can see both. Sit or crouch at their level."},{scene:"ask",you:"Which would you like?",caption:"Ask once, then stop talking. Keep your hands still, so the snacks stay where they are."},{scene:"wait",caption:"Wait up to ten seconds. Count slowly in your head and look at your child. It will feel long; the quiet gives them time to look, decide and answer. When they answer, stop counting."},{scene:"answer",caption:"Mia points to the banana. A point is an answer. So is a long look, a reach, a sign, a word or a button on their device. They do not need to say the word first."},{scene:"give",you:"Banana.",caption:"Give them the one they chose straight away, and name it once: “Banana.”"},{scene:"change",you:"Apple, then.",caption:"If they reach for the other one, swap it: “Apple, then.” Changing their mind is allowed. If nothing happens after the wait, hold one snack up on each side and ask once more, or try another time."}]}};y(pa,["title","caption","you"]);var J=null,ju=e=>!!pa[e],kn=()=>!!J&&J.hash===location.hash,Au=e=>I.find(t=>t.id===e.kid)||I[0];function yn(){J!=null&&J.timer&&clearInterval(J.timer),J&&(J.timer=null)}function ey(){yn(),J.t=0,J.timer=setInterval(()=>{if(!kn())return $n(!1);J.t++,J.t>=pa[J.id].answerAt&&yn();let e=document.querySelector(".rh-scene"),t=document.querySelector(".rh-status");e&&(e.innerHTML=String(Nu())),t&&(t.textContent=Iu())},1e3)}function Iu(){let e=pa[J.id],t=Au(e);return J.t>=e.answerAt?r("{name} pointed after {n} seconds. Stop counting and answer the point.",{name:t.name,n:e.answerAt}):J.t?r("{n}… {name} is looking at the snacks.",{n:J.t,name:t.name}):r("Start counting now.")}function Nu(){let e=pa[J.id],t=e.steps[J.step],a=Au(e),o=t.scene,i=o==="answer"||o==="wait"&&J.t>=e.answerAt,s=o==="give"?e.chosen:o==="change"?1-e.chosen:-1;return l`<div class="rh-room">
    <div class="rh-kid">${b(q(a,"happy"))}</div>
    <div class="rh-table"></div>
    ${e.items.map((n,d)=>l`<div
          class="rh-item rh-item-${d} ${d===s?"given":""} ${o==="change"&&d===e.chosen?"back":""} ${i&&d===e.chosen?"chosen":""}"
        >
          ${S(n)}
          ${i&&d===e.chosen?l`<span class="rh-tag"
                ><span aria-hidden="true">👉</span> ${r("{name} points",{name:a.name})}</span
              >`:""}
        </div>`)}
    ${t.you?l`<p class="rh-you"><small>${r("You:")}</small> “${t.you}”</p>`:""}
    ${o==="wait"?l`<div class="rh-clock ${J.t>=e.answerAt?"stopped":""}" style="--p:${J.t/e.wait}">
          <b>${J.t}</b><small>of ${e.wait} s</small>
        </div>`:""}
  </div>`}function Zi(){if(!J)return"";if(!kn())return $n(!1),"";let e=pa[J.id],t=e.steps[J.step],a=J.step===e.steps.length-1;return l`<div class="break rh" role="dialog" aria-modal="true" aria-labelledby="rh-title">
    <div class="break-card rh-card">
      <p class="why-for">${r("For grown-ups · about a minute")}</p>
      <h2 id="rh-title" tabindex="-1">${r("Show me one turn")}</h2>
      <p class="rh-sub">${e.title}</p>
      <div class="rh-scene" aria-hidden="true">${Nu()}</div>
      <p class="rh-step-n">${r("Step {n} of {all}",{n:J.step+1,all:e.steps.length})}</p>
      <p class="rh-caption" aria-live="polite">${t.caption}</p>
      ${t.scene==="wait"?l`<p class="rh-status" role="status">${Iu()}</p>`:""}
      <div class="rh-nav">
        <button class="soft-btn" data-act="rhBack" ${J.step?"":"disabled"}>← ${r("Back")}</button>
        ${t.scene==="wait"?l`<button class="soft-btn" data-act="rhWait">↻ ${r("Watch the wait again")}</button>`:""}
        ${a?l`<button class="big-btn go" data-act="rhClose">✓ ${r("Done")}</button>`:l`<button class="big-btn go" data-act="rhNext">${r("Next")} →</button>`}
      </div>
      ${a?"":l`<button class="soft-btn rh-close" data-act="rhClose">${r("Close")}</button>`}
    </div>
  </div>`}function Cu(e){e.key==="Escape"&&J&&(e.preventDefault(),$n(!0))}function dp(e){var t,a;J.step=e,J.t=0,yn(),H(),pa[J.id].steps[e].scene==="wait"&&ey(),(t=document.activeElement)!=null&&t.closest(".rh-card")||(a=document.querySelector('.rh-card [data-act="rhNext"], .rh-card [data-act="rhClose"]'))==null||a.focus()}function $n(e){var o;if(!J)return;let t=J.from;if(yn(),removeEventListener("keydown",Cu,!0),J=null,!e)return;H();let a=document.querySelector(t);(o=a==null?void 0:a.closest("details"))==null||o.setAttribute("open",""),a==null||a.focus()}var vn={rehearse(e){var t;pa[e]&&(J={id:e,step:0,t:0,timer:null,hash:location.hash,from:`[data-act="rehearse"][data-arg="${e}"]`},addEventListener("keydown",Cu,!0),H(),(t=document.getElementById("rh-title"))==null||t.focus())},rhNext(){J&&dp(Math.min(J.step+1,pa[J.id].steps.length-1))},rhBack(){J&&dp(Math.max(J.step-1,0))},rhWait(){J&&dp(J.step)},rhClose(){$n(!0)}};function Ou(e,t=!0){return pa[e]?l`<p class="rh-open">
    <button class="soft-btn" data-act="rehearse" data-arg="${e}">
      <span aria-hidden="true">▶</span> ${r("Show me one turn")}
    </button>
    ${t?l`<span class="small">
          ${r("A one-minute example: what to say, how long to wait, and what to do when your child points instead of speaking.")}</span
        >`:""}
  </p>`:""}var pp=()=>new Date().toDateString(),Pu=()=>W().home||{saved:[],done:{}},ty=e=>Pu().saved.includes(e),Hu=e=>Pu().done[e]===pp();function Tn(e,t){var s;let a=da[e];if(!a||!Ve(X(e)))return"";let o=Hu(e),i=ty(e);return l`<article class="home-card" id="home-card-${e}" aria-labelledby="home-card-${e}-h">
    <header class="home-card-head">
      <p class="home-when">${a.when}</p>
      <h3 id="home-card-${e}-h">${a.aim}</h3>
    </header>
    <p class="home-steps">${a.steps}</p>
    <dl class="home-facts">
      <div>
        <dt>${r("You need")}</dt>
        <dd>${a.need}</dd>
      </div>
      <div>
        <dt>${r("Words to use")}</dt>
        <dd>${a.say}</dd>
      </div>
      <div>
        <dt>${r("Their answer can be")}</dt>
        <dd>${a.answer}</dd>
      </div>
      <div>
        <dt>${r("If nothing happens yet")}</dt>
        <dd>${a.stuck}</dd>
      </div>
    </dl>
    <p class="home-game small">${r("Goes with the game {game}.",{game:((s=X(e))==null?void 0:s.activity)||""})}</p>
    <div class="home-actions">
      ${ju(e)?l`<button class="soft-btn" data-act="rehearse" data-arg="${e}">
            <span aria-hidden="true">▶</span> ${r("Show me one turn")}
          </button>`:""}
      <button class="soft-btn" data-act="homeSave" data-arg="${e}" aria-pressed="${i}">
        <span aria-hidden="true">${i?"✓":"💾"}</span> ${i?r("Saved"):r("Save")}
      </button>
      <button class="soft-btn" data-act="homePrint" data-arg="${e}">
        <span aria-hidden="true">🖨</span> ${r("Print")}
      </button>
      <button class="soft-btn" data-act="homeDone" data-arg="${e}" aria-pressed="${o}">
        <span aria-hidden="true">✓</span> ${r("Done for today")}
      </button>
    </div>
    <p class="home-status small" role="status">
      ${o?r("Marked done for today."):i?t==="offer"?r("Saved. You can find it again in Grown-ups → Today."):r("Saved on this device."):""}
    </p>
  </article>`}var Wu=e=>e.find(t=>da[t]&&!Hu(t))||null;function Bu(e,t){if(!da[e])return"";let a=da[e];return l`<section class="home-offer" aria-label="${r("Try it at home")}">
    <button
      class="home-offer-btn"
      data-act="homeOpen"
      aria-expanded="${!!t}"
      aria-controls="home-offer-card"
    >
      <span aria-hidden="true">🏡</span>
      <span
        ><b>${r("Try it at home")}</b> <span class="small">${r("(optional, for a grown-up)")}</span
        ><br />${a.when} · ${Ye(a.aim)}</span
      >
    </button>
    <div id="home-offer-card" ${t?"":"hidden"}>${t?Tn(e,"offer"):""}</div>
  </section>`}var Sn={homeSave(e){da[e]&&(ne(t=>{t.home||(t.home={saved:[],done:{}}),t.home.saved=t.home.saved.includes(e)?t.home.saved.filter(a=>a!==e):[...t.home.saved,e]}),H())},homeDone(e){da[e]&&(ne(t=>{t.home||(t.home={saved:[],done:{}}),t.home.done[e]===pp()?delete t.home.done[e]:t.home.done[e]=pp()}),H())},homePrint(e){let t=document.getElementById("home-card-"+e);if(!t)return;document.documentElement.classList.add("printing-card"),t.classList.add("print-me");let a=()=>{document.documentElement.classList.remove("printing-card"),t.classList.remove("print-me"),removeEventListener("afterprint",a)};addEventListener("afterprint",a);try{window.print()}catch{a()}}};var Wa=e=>location.hash=e;function Eu(e,t){let a=At();return t&&a[qa(t)]?Ce(t):Ce(e)}var Ru=e=>e!=null&&e.band?` look look-${e.band==="5-8"?"explorer":"lab"}`:"",Qu=e=>e.length<2?e.join(""):r("{list} and {last}",{list:e.slice(0,-1).join(", "),last:e.at(-1)}),cp=(e,t)=>({...e,goals:e.goals.map(a=>a.id===t?{...a,targets:null}:a)});function ay(e,{tryGoal:t=null,kid:a=null,game:o=null,demo:i=!1,words:s=!1}={}){let n=p=>hc(s?cp(e,p):e,p);if(t)return i?[]:[n(t)].filter(Boolean);if(o)return[n(o)].filter(Boolean);let d=a?I.find(p=>p.id===a):null;if(d){let c=_r(d,e.child).goals.map(n);return c.every(Boolean)?c:[]}return Uo(e)?oi(e).map(p=>n(p.id)):[]}function Er({tryGoal:e=null,kid:t=null,game:a=null,demo:o=!1,words:i=!1}={}){var $p;let s=W(),n=ay(s,{tryGoal:e,kid:t,game:a,demo:o,words:i}),d=!e&&t&&I.find(x=>x.id===t)||null,p=i&&a?cp(s,a):s,c=e?mc(e):d?sl(p,a?[a]:_r(d,s.child).goals):a?sl(p,[a]):uc(s),h=(s.child.rewards||[]).filter(x=>Ae[x]),g=null,f=!1,u=e||d||a||h.length<2?"task":"choose";if(n.length&&(u="blocked"),!e&&h.length&&u==="task"){let x=($p=[...s.sessions].reverse().find($=>$.r))==null?void 0:$p.r;c.reward=h[(h.indexOf(x)+1)%h.length]||h[0]}let m=null,w=null,v=!1,A=!1,be=!1,_=!0,ke=!1,Ie=null,Mt=null,ie=null,Se=()=>c.activities[c.index],zt=()=>X(Se().goalId),We=()=>ht[zt().template],fp=()=>{let x=W().goals.find(C=>C.id===Se().goalId)||{id:Se().goalId,targets:null,learned:[]},$=o||i?{...x,targets:null}:x;return c.mode?{...$,mode:c.mode}:$},up=()=>W().child.name?r("{name}’s settings",{name:W().child.name}):r("this child’s settings"),sm=()=>{let x=W(),$=Se().goalId;return o?gc(x,$):i?cp(x,$):x};function Gi(){let x=Se(),$=zt(),C=x.hold!=null;x.cur=C?x.hold:x.done,m=We().make({goal:$,state:sm(),entry:fp(),round:x.cur,seed:(C?x.seed+(x.done+1)*101:x.seed)+(x.dn||0)*7919,activity:x,friend:(d==null?void 0:d.name)||""}),ke=!0;let Q=uu(W(),$.id,m.target);w={level:Q,start:Q,used:Q,wrong:0,wrongId:null,wrongSay:"",done:!1},v=!1}function Ho(){if(!(!m||A)){if(w!=null&&w.done&&w.doneSay)return Ce(w.doneSay);Eu(We().say(m,w),We().id==="find"&&!m.letter?m.target:null)}}let mp=()=>w!=null&&w.done&&w.doneSay?w.doneSay:We().say(m,w);function Nn(){u="task",Gi(),H(!0),Ho()}function nm(x){var te;let $=Se();$.help=Math.max($.help||0,w.used);let C=Vi({ok:x,p:w.used,w:w.wrong,pa:c.together?1:0});$.kinds={...$.kinds,[C]:(((te=$.kinds)==null?void 0:te[C])||0)+1};let Q=Date.now();if(Mt={a:$,kind:C,orig:Vi({ok:x,p:w.used,w:w.wrong}),g:zt().id,t:e?null:Q},e)return;let U=zt();ne(Ke=>{var Tp,Sp,Mp,zp;let Ne={t:Q,g:U.id,x:String(m.target??""),ok:x,p:w.used,w:w.wrong};c.together&&(Ne.pa=1);let wt=(Sp=(Tp=We()).how)==null?void 0:Sp.call(Tp,m);wt&&(Ne.how=wt);let vp=(zp=(Mp=We()).marks)==null?void 0:zp.call(Mp,m);vp&&Object.assign(Ne,vp),Ke.trials.push(Ne)})}let bp=null,Wo=()=>!!W().child.voice,Bo=()=>Wo()&&Ba(),Ui=()=>W().child.talk==="all",_i=x=>Ui()||String(x).trim().split(/\s+/).length<=4;function to(x,$=!1,C=!1){var Ne;let Q=Ie==null?void 0:Ie.querySelector(".stage");if(!Q||!x)return;let U=Q.querySelector(".say-caption"),te=((Ne=Ie.querySelector(".say-text"))==null?void 0:Ne.textContent)||"";if(!$&&te.includes(x.trim())){U==null||U.classList.add("gone");return}U||(U=document.createElement("p"),U.className="say-caption",U.setAttribute("aria-hidden","true"),Q.append(U)),U.textContent=x,U.classList.remove("gone"),(!C||!Bo())&&ds(x),clearTimeout(bp);let Ke=Bo()?4500:Math.max(6e3,2500+x.length*70);bp=setTimeout(()=>U.classList.add("gone"),Ke)}async function Cn(x){var C,Q,U;if(!x||!w||w.done)return;let $=We();if(x==="say"){H(),Ho();return}if(x==="step"){$e.tap(),w.wrongId=null,H();let te=w.sayNow||((C=$.stepSay)==null?void 0:C.call($,m,w));w.sayNow=null,te&&(to(te,!1,_i(te)),_i(te)&&Ce(te));return}if(x==="miss"){w.wrong++,$e.again(),H();let te=w.sayNow;w.sayNow=null,te&&(to(te,!1,_i(te)),_i(te)&&Ce(te));return}if(x==="wrong"){w.wrong++,$e.again(),w.level=Math.min(3,w.level+1),w.used=Math.max(w.used,w.level),H();let te=w.wrongSay||r("Not that one.");w.wrongSay="";let Ke=(Ne,wt)=>Ne.toLowerCase().includes(wt.trim().toLowerCase())?Ne:`${Ne} ${wt}`;to(w.level>=3?Ke(te,$.model(m,w)):te,!1,Ui()),Ui()?await Ce(w.level>=3?Ke(te,$.model(m,w)):Ke(te,$.say(m,w))):w.level>=3&&await Ce($.model(m,w));return}if(x==="right"){w.done=!0,w.wrongId=null,v=!0,(Q=$.after)==null||Q.call($,m,w,Se()),nm(!0),Se().done++,$e.right();let te=w.sayNow;if(w.sayNow=null,w.doneSay=$.doneSay?$.doneSay(m,w):te?`${te} ${$.praise(m)}`:$.praise(m),H(),(U=Ie==null?void 0:Ie.querySelector(".stage"))==null||U.classList.add("cheer"),await Ce(w.doneSay),At()[qa(r("well done"))]&&await Eu("",r("well done")),Bo()?Ui()||await no(1400):await no(Math.max(1400,Math.min(3e3,w.doneSay.length*35))),await no(700),W().child.slow&&await no(1500),$.linger&&await(qt()?no(Math.min(1200,$.linger(m))):al($.linger(m))),!_)return;wp()}}function wp(){let x=Se();if(x.done<x.trials){Gi(),H(),Ho();return}if($e.token(),c.index++,c.index<c.activities.length){u="between",H(!0),Ce(r("Next: {game}.",{game:Lt(zt(),W().child)})),no(2200+(W().child.slow?2e3:0)).then(()=>_&&u==="between"&&!A&&Nn());return}lm()}function lm(){if(e||!c.reward)return yp();u="reward",H(!0),$e.finish(),Ce(r("All done! Now it’s time for {treat}.",{treat:Ye(Ae[c.reward].name)})+" "+Ae[c.reward].intro)}function xp(x){return c.activities.slice(0,c.index+1).map(($,C)=>{let Q=x&&C===c.index&&$.done<$.trials&&u==="task";return{g:$.goalId,d:$.done,of:$.trials,p:Math.max($.help||0,Q&&w?w.used:0),...$.kinds?{k:$.kinds}:{},...$.breaks?{b:$.breaks}:{},...$.dn?{dn:$.dn}:{},...Q?{at:$.done+1}:{}}})}function yp(){u="end",g=Wu(c.activities.filter($=>$.done>0).map($=>$.goalId)),ie=e?null:Date.now(),e||ne($=>{$.sessions.push({t:ie,n:c.activities.filter(C=>C.done>0&&C.done>=C.trials).length,of:c.activities.length,r:c.reward,a:xp(!1),...d?{k:d.id}:{}})}),H(!0),$e.finish();let x=W().child.name;Ce(e?r("Finished."):(x?r("You did it, {name}! Well done!",{name:x}):r("You did it! Well done!"))+(d?" "+r("Thank you for playing with {friend}.",{friend:d.name}):""))}function kp(x){var U;if(u!=="task"||v||A||!m||w.done)return;let[$,C]=(x==null?void 0:x(m,w))||[],Q=$&&((U=We().act)==null?void 0:U[$]);Q&&Cn(Q.call(We().act,m,w,C,Se(),zt()))}function dm(){let x=c.activities.slice(0,c.index+1);!e&&(x.some($=>$.done)||u==="task"&&w)&&ne($=>{$.sessions.push({t:Date.now(),n:c.activities.filter(C=>C.done>0&&C.done>=C.trials).length,of:c.activities.length,r:null,stopped:!0,a:xp(!0),...d?{k:d.id}:{}})}),Wa(e?"#/grown/library":"#/")}function On(){let x=c.activities.map(($,C)=>{let Q=X($.goalId),U=C<c.index?"done":C===c.index&&u!=="reward"&&u!=="end"?"now":"later";return l`<li
        class="sched ${U}"
        aria-label="${Lt(Q,W().child)}${U==="done"?", done":U==="now"?", now":""}"
      >
        <span class="sched-icon">${b(U==="done"?O.done:ht[Q.template].icon)}</span
        ><span class="sched-name">${Lt(Q,W().child)}</span>
      </li>`});return c.reward&&x.push(l`<li
          class="sched reward-step ${u==="reward"?"now":"later"}"
          aria-label="${r("Then: {treat}",{treat:Ae[c.reward].name})}"
        >
          <span class="sched-icon">${b(Ae[c.reward].icon)}</span
          ><span class="sched-name">${Ae[c.reward].name}</span>
        </li>`),l`<ol class="schedule" aria-label="${r("Today’s plan")}">
      ${x}
    </ol>`}function pm(){let x=Se();return x?l`<div
      class="tokens"
      role="img"
      aria-label="${E(x.trials,"{done} of {n} star","{done} of {n} stars",{done:x.done})}"
    >
      ${Array.from({length:x.trials},($,C)=>l`<span class="token ${C<x.done?"got":""} ${C===x.done-1&&(w!=null&&w.done)?"new":""}"
            >${b(_o(C<x.done))}</span
          >`)}
    </div>`:""}function cm(x,$){var te;let C=X(x.id),Q=W().child.taught||[],U=Q.length?Q.join(", "):r("the letters taught so far (none are marked)");if((te=x.own)!=null&&te.length){let Ke=x.own.slice(0,6),Ne=x.own.length-Ke.length;return l`<div class="blocked-item">
        <p><b>${r("Your word list for {game} needs more taught letters.",{game:C.activity})}</b></p>
        <ul class="blocked-words">
          ${Ke.map(wt=>l`<li>
                ${r("{word} needs {letters}",{word:l`<b>${wt.w}</b>`,letters:Qu(wt.need)})}
              </li>`)}
          ${Ne>0?l`<li>${r("and {n} more",{n:Ne})}</li>`:""}
        </ul>
        ${x.library.length?l`<p>
              ${r("{name} can already practise {words} from the app’s own list, using the letters marked as taught ({letters}).",{name:$,words:l`<b>${Qu(x.library.slice(0,4))}</b>${x.library.length>4?" "+E(x.library.length-4,"and 1 more word","and {n} more words"):""}`,letters:U})}
            </p>`:l`<p>
              ${r("No word in the app’s own list uses only {letters} yet either.",{letters:U})}
            </p>`}
        <p class="small">
          ${r("Your words stay saved and come back by themselves once their letters are taught.")}
        </p>
      </div>`}return x.why==="needs more taught letters"?l`<div class="blocked-item">
        <p><b>${C.activity}</b> ${r("needs more taught letters")}.</p>
        <p>
          ${r("There are no words yet that use only {letters}. You can add taught letters or choose another activity.",{letters:U})}
        </p>
      </div>`:l`<div class="blocked-item">
      <p><b>${C.activity}</b> ${r(x.why)}. ${r("You can choose another activity.")}</p>
    </div>`}function hm(){let x=W(),$=x.child.name||r("Your child"),C=n.some(Ne=>Ne.why==="needs more taught letters"),Q=n.find(Ne=>{var wt;return(wt=Ne.own)==null?void 0:wt.length}),U=n.find(Ne=>{var wt;return(wt=Ne.library)==null?void 0:wt.length}),te=X(n[0].id),Ke=e?null:fc(x,te.id);return l`<section class="play plan-blocked">
      <div class="card">
        <h1 tabindex="-1">${e?r("Before you try this"):r("A grown-up check before playing")}</h1>
        ${e?l`<p class="small">
              ${r("Trying uses {whose}, so you see what they would see.",{whose:up()})}
            </p>`:""}
        ${n.map(Ne=>cm(Ne,$))}
        <div class="plan-blocked-choices">
          ${U?l`<button class="big-btn go" data-act="blockedLibrary" data-arg="${U.id}">
                ${r("Practise the available words")}
              </button>`:""}
          ${Q?l`<button
                class="big-btn ${U?"":"go"}"
                data-act="blockedOwn"
                data-arg="${Q.id}"
              >
                ${r("Edit my word list")}
              </button>`:""}
          ${C?l`<button class="big-btn ${U||Q?"":"go"}" data-act="blockedLetters">
                ${r("Review taught letters")}
              </button>`:""}
          ${e?l`<button class="big-btn" data-act="blockedDemo" data-arg="${e}">
                  ${r("See a demonstration")}
                </button>
                <button class="big-btn" data-act="library">${r("Back to the library")}</button>`:l`<button class="big-btn" data-act="blockedGoals">${r("Choose another activity")}</button>`}
          ${Ke?l`<button class="big-btn" data-act="blockedInstead" data-arg="${Ke.id}">
                ${r("Play {game} instead",{game:Ke.activity})}
              </button>`:""}
        </div>
        <button class="soft-btn home-btn" data-act="home">🏠 ${r("Home")}</button>
      </div>
    </section>`}function gm(){return l`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">${r("First we play")}</h1>
      <ol class="choose-games" aria-label="${r("The games")}">
        ${c.activities.map(x=>{let $=X(x.goalId);return l`<li>
            <span class="choose-game-icon" aria-hidden="true">${b(ht[$.template].icon)}</span
            >${Lt($,W().child)}
          </li>`})}
      </ol>
      <p class="lead">${r("Then a treat. Which one?")}</p>
      <div class="reward-choices small">
        ${h.map(x=>l`<button class="reward-choice" data-act="reward" data-arg="${x}">
              ${b(Ae[x].icon)}<b>${Ae[x].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 ${r("Home")}</button>
    </section>`}function fm(){let x=zt();return l`<section class="play between scan-zone${Ru(x)}">
      ${On()}
      <div class="between-card">
        <p>${r("Next")}</p>
        <span class="between-icon">${b(ht[x.template].icon)}</span>
        <h1 tabindex="-1">${Lt(x,W().child)}</h1>
        <button class="big-btn go" data-act="startNext">${r("Let’s go")}</button>
      </div>
    </section>`}function um(){let x=zt(),$=We();return l`<section class="play task scan-zone${Ru(x)}" data-template="${$.id}">
      <header class="play-top">
        ${d?l`<span
              class="buddy ${w.done?"cheer":""}"
              aria-label="${r("Playing with {friend}",{friend:d.name})}"
              >${b(q(d,"happy","",se(W().child)))}<b>${d.name}</b></span
            >`:""}
        ${e?l`<p class="trying ${o?"is-demo":""}">
              <span class="wide-only">${o?r("Demonstration"):r("Trying")}: </span
              ><b>${Lt(x,W().child)}</b
              ><span class="wide-only"
                >${o?" "+r("(example content, not this child’s settings; not saved)"):" "+r("({whose}; not saved to progress)",{whose:up()})}</span
              >
            </p>`:On()}
        <span class="grown-tools">
          ${ms()?l`<button
                class="top-tool voice-switch ${Wo()?"":"off"}"
                data-act="voiceSwitch"
                aria-pressed="${Wo()?"true":"false"}"
                aria-label="${Wo()?r("Voice on. Turn it off so a grown-up can read aloud"):r("Voice off: a grown-up reads. Turn the voice on")}"
              >
                ${Wo()?l`<span aria-hidden="true">🔊</span><span class="wide-only"> ${r("Voice on")}</span>`:l`<span aria-hidden="true">🔇</span
                      ><span class="wide-only"> ${r("Voice off")}</span>`}
              </button>`:""}
          <button class="top-tool why-btn" data-act="why" aria-label="${r("Grown-up notes and controls")}">
            <span aria-hidden="true">📖</span><span class="wide-only"> ${r("Grown-up")}</span>
          </button>
        </span>
        ${pm()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${Lt(x,W().child)}</h1>
      <p class="say-line" ${Bo()?"":l`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true"
          >${w.done&&w.doneSay?$.donePic?b($.donePic(m,w)):ba("finished"):"💬"}</span
        ><span class="say-text">${mp()}</span>
      </p>
      <div class="stage ${w.done?"cheer":""}" data-help="${w.level}">
        ${$.view(m,w,Se(),x)}
      </div>
      <footer class="play-tools ${$.undo||$.other?"has-choice":""}">
        <button class="tool help-btn" data-act="help" ${w.level>=3||w.done?"disabled":""}>
          ${$t("help")}
        </button>
        <button
          class="tool"
          data-act="again"
          aria-label="${Bo()?r("Again: say the instruction again"):r("Again: show the instruction again")}"
        >
          ${$t("again")}
        </button>
        <button class="tool" data-act="pause">${$t("break")}</button>
        <button class="tool stop" data-act="stop" aria-label="${r("Finished: stop playing for now")}">
          ${$t("finished")}
        </button>
        ${$.undo||$.other?mm($):""}
        ${w.level?l`<span class="help-level" aria-live="polite"
              >${r("Help: {step}",{step:Yi[w.level]})}</span
            >`:""}
      </footer>
      ${A?kn()?Zi():be?bm():ym():""}
    </section>`}function mm(x){let $=C=>!w.done&&!v&&!!(C!=null&&C(m,w));return l`<span class="choice-tools">
      ${x.undo?l`<button class="tool change-btn" data-act="changeAnswer" ${$(x.undo)?"":"disabled"}>
            ${$t("change")}
          </button>`:""}
      ${x.other?l`<button class="tool else-btn" data-act="somethingElse" ${$(x.other)?"":"disabled"}>
            ${$t("else")}
          </button>`:""}
    </span>`}function bm(){let x=zt(),$=gu[x.id]||[];return l`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">${r("For grown-ups")}</p>
        <h2 id="why-title">${r("Why “{game}”?",{game:Lt(x,W().child)})}</h2>
        <section>
          <h3>${r("How to help")}</h3>
          <p>${x.how}</p>
          ${Ou(x.id)}
        </section>
        ${xm()}
        <section>
          <h3>${r("What it practises")}</h3>
          <p>${x.why}</p>
        </section>
        <section>
          <h3>${r("Away from the screen")}</h3>
          <p>${x.away}</p>
        </section>
        <section>
          <h3>${r("What the research says")}</h3>
          <p>${x.evidence}</p>
          ${$.length?l`<ul class="why-sources">
                ${$.map(([C,Q])=>l`<li><a href="${Q}" target="_blank" rel="noopener noreferrer">${C}</a></li>`)}
              </ul>`:""}
        </section>
        <p class="why-limits">
          ${r("The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a game helps them; that is for you and the child’s teacher or therapist to judge.")}
        </p>
        <button class="big-btn go" data-act="resume" autofocus>${r("Back to play")}</button>
      </div>
    </div>`}function wm(){let x=W().child;return l`<fieldset class="why-modes why-answer">
      <legend>${r("How does the child answer?")}</legend>
      ${xn.map(([$,C])=>l`<label class="why-mode ${x.access===$?"on":""}"
            ><input
              type="radio"
              name="answer-way"
              value="${$}"
              data-act="answerWay"
              data-arg="${$}"
              ${x.access===$?"checked":""}
            /><b>${C}</b></label
          >`)}
      ${[["big",r("Large targets")],["slow",r("Extra time")]].map(([$,C])=>l`<label class="why-mode ${x[$]?"on":""}"
            ><input type="checkbox" data-act="answerAid" data-arg="${$}" ${x[$]?"checked":""} /><b
              >${C}</b
            ></label
          >`)}
      <small>${r("Your child keeps the same turn and the same level.")}</small>
    </fieldset>`}function xm(){var Q,U;let x=We(),$=Se(),C=fp().mode||((U=(Q=x.modes)==null?void 0:Q[0])==null?void 0:U[0]);return l`<section class="why-controls">
      <h3>${r("Grown-up controls")}</h3>
      ${wm()}
      ${x.modes?l`<fieldset class="why-modes">
            <legend>${r("How to play")}</legend>
            ${x.modes.map(([te,Ke,Ne])=>l`<label class="why-mode ${C===te?"on":""}"
                  ><input
                    type="radio"
                    name="play-mode"
                    value="${te}"
                    data-act="mode"
                    data-arg="${te}"
                    ${C===te?"checked":""}
                  /><b>${r(Ke)}</b><small>${r(Ne)}</small></label
                >`)}
          </fieldset>`:""}
      <p class="why-level">
        <button class="soft-btn" data-act="hold" aria-pressed="${String($.hold!=null)}">
          <span aria-hidden="true">${$.hold!=null?"✓":"⏸"}</span> ${r("Keep this difficulty")}
        </button>
        <button class="soft-btn" data-act="addTurn">
          <span aria-hidden="true">➕</span> ${r("Add one more turn")}
        </button>
      </p>
      <p class="why-hold-note small">
        ${$.hold!=null?r("Difficulty held: the remaining turns stay like this one, each with a new object."):r("Keep this difficulty: the remaining turns stay like this one, with new objects (the number of turns does not change).")}
        ${r("Add one more turn: one extra turn in this game (now {n} in all).",{n:$.trials})}
      </p>
      <p class="why-level">
        <button class="soft-btn" data-act="together" aria-pressed="${String(!!c.together)}">
          <span aria-hidden="true">${c.together?"✓":"🤝"}</span> ${r("We are doing this together")}
        </button>
      </p>
      <p class="why-hold-note small">
        ${c.together?r("On: the turns from now on are saved as “together with a grown-up”, not as done on their own."):r("Switch this on when you guide the turns yourself (hand over hand, pointing together). It stays on for this session.")}
      </p>
      ${Mt?l`<p class="why-level">
              <button
                class="soft-btn"
                data-act="lastTogether"
                aria-pressed="${String(Mt.kind==="together")}"
              >
                <span aria-hidden="true">${Mt.kind==="together"?"✓":"🤝"}</span> ${r("The last turn was done together")}
              </button>
            </p>
            <p class="why-hold-note small">
              ${Mt.kind==="together"?r("Only the turn finished last changes: it is saved as “together with a grown-up”."):r("Only the turn finished last changes, for example when you helped with that one.")}
            </p>`:""}
    </section>`}function ym(){return l`<div class="break" role="dialog" aria-modal="true" aria-label="${r("Break")}">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">${ba("break")}</div>
        <h2>${r("Break")}</h2>
        <p>${r("Rest for as long as you need.")}</p>
        <button class="big-btn go" data-act="resume" autofocus>${r("Back to play")}</button>
        ${u==="task"&&w&&!w.done?l`<button class="soft-btn decline-btn" data-act="decline">
              <span aria-hidden="true">⏭</span> ${r("Not this one")}
            </button>`:""}
        <button class="soft-btn" data-act="stop">${r("Stop for today")}</button>
      </div>
    </div>`}function km(){return l`<section class="play reward-screen scan-zone">
      ${On()}
      <h1 tabindex="-1">${Ae[c.reward].intro}</h1>
      ${Ae[c.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">${$t("finished")}</button>
    </section>`}function $m(){let x=W().sessions.find(C=>C.t===ie),$=W().child.name;return x?l`<details class="took-part" ${x.part||W().child.access==="adult"?"open":""}>
      <summary>
        ${r("For the grown-up: how did {name} take part today?",{name:$||r("your child")})}
        <small>${r("(optional)")}</small>
      </summary>
      <div
        class="took-part-choices"
        role="group"
        aria-label="${r("How {name} took part",{name:$||r("your child")})}"
      >
        ${Oo.map(([C,Q])=>l`<button
              class="soft-btn ${x.part===C?"on":""}"
              data-act="tookPart"
              data-arg="${C}"
              aria-pressed="${String(x.part===C)}"
            >
              ${x.part===C?"✓ ":""}${Q}
            </button>`)}
      </div>
      <p class="small">
        ${x.part?r("Saved with this session in Progress. Press it again to take it back."):r("It helps tell apart help with reaching the screen and help with the thinking. It does not change the turns.")}
      </p>
    </details>`:""}function vm(){let x=W().child.name,$=c.activities.reduce((C,Q)=>C+Q.done,0);return l`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${I.map((C,Q)=>l`<span class="end-kid" style="--i:${Q}">${b(q(C))}</span>`)}
      </div>
      <h1 tabindex="-1">
        ${ba("finished")}
        ${e?r("Finished"):x?r("Finished! You did it, {name}!",{name:x}):r("Finished! You did it!")}
      </h1>
      <p class="end-stars" role="img" aria-label="${E($,"{n} star","{n} stars")}">
        ${Array.from({length:Math.min($,12)},()=>b(_o(!0)))}
      </p>
      <div class="end-actions">
        ${e?l`<button class="big-btn go" data-act="library">${r("Back to the library")}</button>`:l`<button class="big-btn go" data-act="home">🏠 ${r("Home")}</button
              ><button class="soft-btn" data-act="again-session">${r("Play again")}</button>`}
      </div>
      ${e||!ie?"":$m()} ${g?Bu(g,f):""}
      ${Zi()}
    </section>`}return{get title(){return u==="task"?Lt(zt(),W().child):r("Play")},render(){return u==="blocked"?hm():u==="choose"?gm():u==="between"?fm():u==="reward"?km():u==="end"?vm():(m||Gi(),um())},mounted(x){Ie=x,u==="task"&&w&&!w.done&&mu(x.querySelector(".stage"),We().cue(m,w),w.level)},unmount(){_=!1,Ta()},focusLost(){var x,$;return u!=="task"||!m?null:!w.done&&(($=(x=We()).focus)==null?void 0:$.call(x,m,w))||".stage [data-act]"},focusPrefer(){var x,$;return u!=="task"||!m||!(ke||m.moveFocus)?null:(ke=!1,m.moveFocus=!1,(($=(x=We()).focus)==null?void 0:$.call(x,m,w))||".stage [data-act]")},on:new Proxy({reward(x){c.reward=x,$e.tap(),Ce(r("{treat} at the end. Let’s play!",{treat:Ae[x].name})),Nn()},startNext(){Nn()},help(){!w||w.done||(w.level=Math.min(3,w.level+1),w.used=Math.max(w.used,w.level),H(),w.level>=3&&(to(We().model(m,w),!1,!0),Ce(We().model(m,w))))},again(){!Bo()&&m&&to(mp(),!0),Ho()},voiceSwitch(){let x=!Wo();ne($=>{$.child.voice=x,$.child.voiceChosen=!0}),Ta(),H(),x?Ho():m&&to(r("Voice off. A grown-up can read the words aloud."),!0)},pause(){u==="task"&&Se()&&(Se().breaks=(Se().breaks||0)+1),A=!0,be=!1,Ta(),H()},why(){A=!0,be=!0,Ta(),H()},resume(){A=!1,be=!1,H(),Ho()},changeAnswer(){kp(We().undo)},somethingElse(){kp(We().other)},answerWay(x){xn.some(([$])=>$===x)&&(ne($=>{$.child.access=x}),H())},answerAid(x){x!=="big"&&x!=="slow"||(ne($=>{$.child[x]=!$.child[x]}),H())},mode(x){var Q;if(!((Q=We().modes)!=null&&Q.some(([U])=>U===x)))return;let C=zt().id;e?c.mode=x:ne(U=>{let te=U.goals.find(Ke=>Ke.id===C);te||U.goals.push(te={id:C,on:!1,targets:null,learned:[]}),te.mode=x}),w.done||Gi(),H()},hold(){let x=Se();x.hold=x.hold!=null?null:x.cur??x.done,H()},together(){c.together=!c.together,H()},lastTogether(){let x=Mt;if(!x)return;let $=x.kind==="together"?x.orig:"together";x.a.kinds[x.kind]--,x.a.kinds[x.kind]||delete x.a.kinds[x.kind],x.a.kinds[$]=(x.a.kinds[$]||0)+1,x.kind=$,x.t&&ne(C=>{let Q=C.trials.find(U=>U.t===x.t&&U.g===x.g);Q&&($==="together"?Q.pa=1:delete Q.pa)}),H()},decline(){if(u!=="task"||!w||w.done)return;let x=Se();x.breaks&&x.breaks--,x.dn=(x.dn||0)+1,x.trials--,A=!1,be=!1,Ta(),wp(),u==="task"&&m&&to(r("Not this one. Here is another."),!0)},addTurn(){Se().trials++,H()},stop(){dm()},pop(x,$){Ae.bubbles.pop($,Ie)},note(x,$){Ae.music.note($,Ie)},musicMode(x){Ae.music.mode(x,Ie)},songAgain(){Ae.music.replay(Ie)},gardenTool(x){Ae.garden.tool(x,Ie)},pot(x){Ae.garden.pot(Number(x),Ie)},allDone(){yp()},...Sn,...vn,homeOpen(){f=!f,H()},home(){Wa("#/")},blockedLetters(){Wa("#/grown/child")},blockedGoals(){Wa("#/grown/goals")},blockedInstead(x){Wa("#/game/"+x)},blockedLibrary(x){Wa((e?`#/try/${x}`:d?`#/with/${d.id}/${x}`:`#/game/${x}`)+"/library")},tookPart(x){var $;Oo.some(([C])=>C===x)&&(ne(C=>{let Q=C.sessions.find(U=>U.t===ie);Q&&(Q.part=Q.part===x?void 0:x),Q&&!Q.part&&delete Q.part}),H(),ds(($=W().sessions.find(C=>C.t===ie))!=null&&$.part?r("Saved."):r("Taken back.")))},blockedOwn(x){Wa("#/grown/goals/"+x)},blockedDemo(x){Wa(`#/try/${x}/demo`)},library(){Wa("#/grown/library")},"again-session"(){Rt(Er({kid:t,game:a,words:i}))}},{get(x,$){return $ in x?x[$]:(C,Q)=>{var te;if(u!=="task"||v||A||!m)return;let U=(te=We().act)==null?void 0:te[$];U&&Cn(U.call(We().act,m,w,C,Se(),zt()))}}}),drop(x,$){var C;if(u==="reward"&&((C=Ae[c.reward])!=null&&C.drop))return Ae[c.reward].drop(x,$,Ie);u!=="task"||v||A||!m||!We().drop||Cn(We().drop(m,w,x,$,Se(),zt()))}}}var qu=()=>[["today",r("Today")],["child",r("Child")],["goals",r("Goals")],["progress",r("Progress")],["library",r("Library")],["help",r("Help")]],Du=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Yu=()=>[r("No in-game hint"),r("Glow hint"),r("Pointing hint"),r("Answer shown")],oy=()=>[r("no in-game hint used"),r("glow hint used"),r("pointing hint used"),r("answer shown by the game")];function ry(e,t){return Array.isArray(t.a)?t.a.filter(a=>X(a.g)).map(a=>{let o=X(a.g),i=t.k&&I.some(d=>d.id===t.k)?t.k:null,s=a.k?np(a.k):"",n=[o.activity,E(a.d|0,"{n} turn","{n} turns")+(s?`: ${s}`:""),s?"":oy()[Math.max(0,Math.min(3,a.p|0))],a.b?E(a.b,"asked for {n} break","asked for {n} breaks"):"",a.dn?E(a.dn,"said “not this one” once","said “not this one” {n} times"):"",a.at?r("stopped during round {n}",{n:a.at}):a.d>=a.of?"finished":""].filter(Boolean);return l`<li class="session-line">
        <span>${n.join(" · ")}</span>
        <a class="soft-btn small-btn" href="${i?`#/with/${i}/${o.id}`:`#/game/${o.id}`}"
          ><span aria-hidden="true">🔁</span> ${r("Repeat this activity")}</a
        >
      </li>`}):l`<li>
      ${E(t.of,"{done} of {n} game finished","{done} of {n} games finished",{done:t.n})}${t.stopped?" "+r("(stopped early)"):""}
    </li>`}var Vu=()=>Dr().name;function iy(e){let t=e.sessions.slice(-5).reverse();return t.length?l`<div class="card recent-sessions">
    <h2>${r("Recent sessions")}</h2>
    <ul class="session-list">
      ${t.map(a=>l`<li>
            <b
              >${Rr(a.t)}${a.k&&I.find(o=>o.id===a.k)?" · "+r("with {name}",{name:I.find(o=>o.id===a.k).name}):""}</b
            >
            <ul>
              ${ry(e,a)}
            </ul>
            ${Oo.some(([o])=>o===a.part)?l`<p class="small took-part-note">
                  ${r("You noted: {answer}.",{answer:Ye(Oo.find(([o])=>o===a.part)[1])})}
                </p>`:""}
          </li>`)}
    </ul>
    <p class="small honest">
      ${r("“On their own” and the hints describe the game only; a grown-up may still have helped. “Together with a grown-up” is what you marked in Grown-up controls; “You noted” is your answer at the end of a session. Breaks and stopping early are your child telling you something, not failures.")}
    </p>
  </div>`:""}var Rr=e=>e?new Date(e).toLocaleDateString(De(),{day:"numeric",month:"short"}):"—",Po=(e,t)=>e.goals.find(a=>a.id===t),sy=e=>Et.find(t=>t.id===e.area);function ny(e){switch(e.template){case"sort":return Object.keys(Fo).flatMap((t,a,o)=>o.slice(a+1).map(i=>`${t}|${i}`));case"place":return Object.keys(ro);case"spy":return Object.keys(oo);case"build":return as;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Kr;case"catch":return I.map(t=>t.id);case"sequence":return Object.keys(io);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(ha);case"pack":return Object.keys(go);case"social":return Object.keys(or);case"move":return Object.keys(rr);case"help":return Object.keys(sr);case"story":return Object.keys(nr);case"model":return Object.keys(pr);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(hr);case"soundbox":return Object.keys(xt);case"thermo":return Object.keys(ur);case"turns":return Object.keys(mr);case"barrier":return Object.keys(Zu);case"missing":return Object.keys(Gu);case"enough":return Object.keys(Uu);case"myday":return Object.keys(Vt);case"changeplan":return Object.keys(mt);case"worddetective":return e.targets;case"find":return e.variant==="letter"?Bt:null;default:return null}}var Zu=y({tower:"Towers (on top)",row:"Rows (next to)",mixed:"Both (on top and next to)",which:"Which one did you mean? (long or short)"},["tower","row","mixed","which"]),Gu=y({paint:"Painting: the brush is missing",water:"Watering: the can is missing"},["paint","water"]),Uu=y({cup:"Cups",plate:"Plates",spoon:"Spoons"},["cup","plate","spoon"]);function An(e,t){var a,o,i,s,n,d,p,c,h,g,f,u,m,w;if(e.template==="sort")return t.split("|").map(v=>{var A;return((A=Fo[v])==null?void 0:A.name)||v}).join(" / ");if(e.template==="place")return ro[t]||M(t);if(e.template==="sequence")return((a=io[t])==null?void 0:a.name)||M(t);if(e.template==="follow")return E(+t,"{n} step","{n} steps");if(e.template==="hunt")return E(+t,"{n} picture","{n} pictures");if(e.template==="track")return Uc(t);if(e.template==="sounds")return r("{letter} (like {word})",{letter:t,word:((o=ha[t])==null?void 0:o[0])||""});if(e.template==="pack")return((i=go[t])==null?void 0:i.name)||M(t);if(e.template==="social")return((s=or[t])==null?void 0:s.name)||M(t);if(e.template==="move")return((n=rr[t])==null?void 0:n.name)||M(t);if(e.template==="help")return((d=sr[t])==null?void 0:d.name)||M(t);if(e.template==="story")return((p=nr[t])==null?void 0:p.title)||M(t);if(e.template==="model")return((c=pr[t])==null?void 0:c.name)||M(t);if(e.template==="tenframe")return r("{a} and {b} make 10",{a:t,b:10-t});if(e.template==="retell")return((h=hr[t])==null?void 0:h.title)||M(t);if(e.template==="soundbox")return`${t} (${(xt[t]||[]).join("-")})`;if(e.template==="brave")return((g=ia[t])==null?void 0:g.fear)||M(t);if(e.template==="thermo")return((f=ur[t])==null?void 0:f.text)||M(t);if(e.template==="turns")return r("Build: {thing}",{thing:((u=mr[t])==null?void 0:u.name)||t});if(e.template==="barrier")return Zu[t]||M(t);if(e.template==="missing")return Gu[t]||M(t);if(e.template==="enough")return Uu[t]||M(t);if(e.template==="myday")return((m=Vt[t])==null?void 0:m.name)||M(t);if(e.template==="changeplan")return((w=mt[t])==null?void 0:w.name)||M(t);if(e.template==="worddetective")return t;if(e.variant==="letter")return`${t} (${os[t]})`;if(e.template==="build")return t;if(e.template==="count"&&String(t).includes("+"))return String(t).replace("+"," + ");if(e.template==="count")return E(+t,"{n} thing","{n} things");if(e.template==="pairs")return E(+t,"{n} pair","{n} pairs");if(e.template==="pattern")return r("{pattern} pattern",{pattern:t.split("").join("-")});if(e.template==="feel")return M(t);if(e.template==="catch"){let v=I.find(A=>A.id===t);return e.variant==="clue"?`${(v==null?void 0:v.name)||t} (${co[t]})`:(v==null?void 0:v.name)||M(t)}return Go(t)?k(t):M(t)}var Ln=e=>["find","spy","ask","build","myday"].includes(e.template)&&e.variant!=="letter";function jn(e="today",t=""){qu().some(([i])=>i===e)||(e="today");let a={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{get title(){return r("Grown-ups")},render(){let i=W();return l`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${r("Back to the circle")}</a>
          <a class="privacy-link" href="${Yr()}">${r("Privacy")}</a>
          <h1 tabindex="-1">
            ${r("Grown-ups")}${i.child.name?l` · <span class="child-name">${i.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="${r("Grown-ups sections")}">
          ${qu().map(([s,n])=>l`<a
                href="#/grown/${s}"
                class="tab ${s===e?"on":""}"
                ${s===e?l`aria-current="page"`:""}
                >${n}</a
              >`)}
        </nav>
        ${ly()}
        ${a.message?l`<p class="notice ${a.warn?"warn":"ok"}" role="status">${a.message}</p>`:""}
        <div class="grown-body">${cy[e](i,a)}</div>
        ${Zi()}
      </section>`},mounted(){if(a.message="",a.warn=!1,e==="goals"&&t){let i=document.getElementById("goal-"+t);if(i){i.classList.add("goal-focus"),i.scrollIntoView({block:"start"});let s=i.querySelector("h3");s.tabIndex=-1,s.focus({preventScroll:!0})}t=""}},on:{..._u(a),...Sn,...vn,field(i,s){let n=s.dataset.key;ne(d=>{d.child[n]=s.type==="range"||n==="activities"?Number(i):i}),H()},band(i){ne(s=>{s.child.band=i||""}),H()},check(i,s){ne(n=>{n.child[s.dataset.key]=!!i,s.dataset.key==="voice"&&(n.child.voiceChosen=!0)}),H()},progressGoal(i){a.progressGoal=i||null,H()},query(i){a.query=i,H()},importFile(i){let s=i==null?void 0:i[0];s&&s.text().then(n=>{try{let d=Dp(n);a.message=(d.media?E(d.media,"Practice file restored, with 1 photo or recording.","Practice file restored, with {n} photos and recordings."):r("Practice file restored."))+(d.mediaSkipped?" "+r("Its photos and recordings were too large for this browser and were left out."):"")+(d.device?" "+r("Its course notes are restored separately, in the classic library: My practice → Keep your practice safe."):"")}catch(d){a.message=d.message||r("That file could not be read.")}H()})},photo(i,s){let n=i==null?void 0:i[0];n&&dy(n).then(d=>{Zr(ti(s.dataset.target),d),a.message=r("Photo saved on this device."),H()})}}}}function ly(){var t;let e=qp();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":l`<p class="notice warn" role="status">
    ${e.persistent?r("Some saved practice could not be read and was kept aside safely. New practice is saving normally."):r("This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it.")}
  </p>`}function _u(e){let t=(o,i)=>o.includes(i)?o.filter(s=>s!==i):[...o,i],a=(o,i)=>{let s=o.goals.find(n=>n.id===i);return s||o.goals.push(s={id:i,on:!1,targets:null,learned:[]}),s};return{goalOn(o){ne(i=>{let s=a(i,o);s.on=!s.on,s.on&&(s.picked=Date.now())}),H()},todayAdd(o){X(o)&&(ne(i=>{var d;let s=new Date().toDateString(),n=((d=i.child.todayAdd)==null?void 0:d.d)===s?i.child.todayAdd.ids||[]:[];i.child.todayAdd={d:s,ids:n.includes(o)?n.filter(p=>p!==o):[...n,o]}}),H())},openTarget(o){e.open=e.open===o?null:o,H()},addTarget(o){let[i,s]=o.split("::");ne(n=>{var h;let d=a(n,i),p=X(i),c=(h=d.targets)!=null&&h.length?d.targets:[...ce(p,null,n.child)];c.includes(s)||c.push(s),d.targets=c}),e.query="",H()},removeTarget(o){let[i,s]=o.split("::");ne(n=>{var h;let d=a(n,i),p=X(i),c=((h=d.targets)!=null&&h.length?d.targets:[...ce(p,null,n.child)]).filter(g=>g!==s);d.targets=c.length?c:null}),e.open=null,H()},resetTargets(o){ne(i=>{a(i,o).targets=null}),H()},learned(o){let[i,s]=o.split("::");ne(n=>{let d=a(n,i);d.learned=t(d.learned||[],s)}),H()},real(o){ne(i=>{i.real[o]?delete i.real[o]:i.real[o]=Date.now()}),H()},removePhoto(o){Zr(ti(o),null),H()},async rec(o){e.recording=o,H();try{let i=await nc(3);Zr(qa(o),i),e.message=r("Recorded “{text}”.",{text:o})}catch{e.message=r("The microphone is not available. Check the browser’s permission for this page.")}e.recording=null,H()},listen(o){Ce(o,{force:!0})},unrecord(o){Zr(qa(o),null),H()},access(o){ne(i=>{i.child.access=o}),H()},helpStyle(o){ne(i=>{i.child.help=o}),H()},reward(o){ne(i=>{let s=t(i.child.rewards,o);i.child.rewards=s.length?s:i.child.rewards}),H()},letter(o){ne(i=>{i.child.taught=Bt.filter(s=>t(i.child.taught,o).includes(s))}),H()},exportFile(){let o=new Blob([Fp()],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3),e.message=r("A copy of the practice, with its photos and recordings, was saved to your downloads."),H()},askReset(){e.confirmReset=!e.confirmReset,H()},reset(){let o=Qp();e.confirmReset=!1,e.warn=!o,e.message=o?r("Everything was cleared from this browser: this app and the classic library. Copies you downloaded are not affected; delete those files yourself."):r("This browser would not let the app remove everything. To be sure, clear this site’s data in the browser’s settings."),H()},print(){window.print()},setLanguage(o){qo.some(i=>i.code===o)&&(ne(i=>{i.child.lang=o}),Ji(o))},tryVoice(){Ce(r("Hello. Shall we play together? Can you find the cup?"),{force:!0})}}}function dy(e,t=360){return new Promise((a,o)=>{let i=new Image;i.onload=()=>{let s=document.createElement("canvas"),n=Math.min(i.width,i.height);s.width=s.height=t,s.getContext("2d").drawImage(i,(i.width-n)/2,(i.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(i.src),a(s.toDataURL("image/jpeg",.82))},i.onerror=o,i.src=URL.createObjectURL(e)})}function py(e){var o;let t=(((o=e.home)==null?void 0:o.saved)||[]).filter(i=>da[i]),a=Object.keys(da).filter(i=>!t.includes(i));return l`<div class="card home-section">
    <h2>${r("Try it at home")}</h2>
    <p class="small">
      ${r("Short cards for trying a game’s idea away from the screen, with real things. Read one, put the device down, and try it when it suits you both.")}
    </p>
    ${t.length?t.map(i=>Tn(i,"today")):l`<p>${r("No saved cards yet.")}</p>`}
    ${a.length?l`<details
          class="home-more"
          ${a.some(i=>{var s,n;return((n=(s=e.home)==null?void 0:s.done)==null?void 0:n[i])===new Date().toDateString()})?"open":""}
        >
          <summary>
            ${t.length?r("More home cards"):r("See the home cards")} (${a.length})
          </summary>
          ${a.map(i=>Tn(i,"today"))}
        </details>`:""}
  </div>`}var cy={today(e){let t=Uo(e)?[]:il(e),a=ai(e),o=rl(e),i=se(e.child),s=new Set(t.map(g=>X(g.id).area)),n=[...qe.filter(g=>s.has(g.area)&&(!g.band||g.band===i)),...(ts[i]||[]).map(X)].filter((g,f,u)=>g&&u.indexOf(g)===f&&!t.some(m=>m.id===g.id)).slice(0,4),d=e.sessions.slice(-1)[0],p=ku(e),c=e.trials.filter(g=>g.g==="calm-choose").slice(-1)[0],h=e.trials.filter(g=>new Date(g.t).toDateString()===new Date().toDateString()).length;return l` <div class="card hero-card">
        <h2>${r("Today’s session")}</h2>
        <p ${t.length?"":"hidden"}>
          ${E(t.length,"{n} short activity, then {treats}.","{n} short activities, then {treats}.",{treats:e.child.rewards.map(g=>{var f;return Ye((f=Ae[g])==null?void 0:f.name)}).filter(Boolean).join(" or ")})}
          ${r("About {min}–{max} minutes.",{min:t.length*2,max:t.length*3})}
        </p>
        <ol class="plan-list">
          ${t.map(g=>{let f=X(g.id),u=o.includes(g.id);return l`<li>
              <span class="plan-icon">${b(ht[f.template].icon)}</span
              ><span
                ><b>${f.activity}</b
                ><small>${f.title}${u?" · "+r("added for today"):""}</small></span
              >
              ${u?l`<button class="soft-btn small-btn" data-act="todayAdd" data-arg="${f.id}">
                    ${r("Take out")}
                  </button>`:""}
            </li>`})}
        </ol>
        ${(()=>{let g=oi(e);return g.length?l`<p class="notice warn plan-note" role="status">
            ${Uo(e)?l`<b>${r("None of the planned games can be played now.")}</b> `:""}${r("Not in today’s session:")}
            ${g.map((f,u)=>l`${u?"; ":""}<b>${X(f.id).activity}</b> ${r(f.why)}`)}.
            ${g.some(f=>f.why==="needs more taught letters")?l`<a href="#/grown/child">${r("Review taught letters")}</a>`:""}
            ${Uo(e)?r("Play will ask what to do instead."):""}
          </p>`:""})()}
        ${a.length?"":l`<p class="small">
              ${r("No goals chosen yet, so these are games for your child’s age. Choose goals in {goals} and they will lead every session.",{goals:l`<a href="#/grown/goals">${r("Goals")}</a>`})}
            </p>`}
        ${n.length?l`<details class="today-add">
              <summary>${r("Add a game for today only")}</summary>
              <div class="today-add-list">
                ${n.map(g=>l`<button class="pick-goal" data-act="todayAdd" data-arg="${g.id}">
                      <span class="pg-icon">${b(ht[g.template].icon)}</span
                      ><span><b>+ ${g.activity}</b><small>${g.title}</small></span>
                    </button>`)}
              </div>
            </details>`:""}
        <a class="big-btn go" href="#/play">▶ ${r("Start the session")}</a>
        <p class="small">
          ${r("Sit with your child. Say each instruction once, then wait. The Help button gives more help step by step.")}
        </p>
      </div>
      <div class="grid2">
        <div class="card">
          <h2>${r("So far")}</h2>
          <p>
            ${h?E(h,"{n} turn today.","{n} turns today."):r("No turns yet today.")}
            ${d?d.stopped?r("Last session: {date}, {done} of {n} activities (stopped early, which is fine).",{date:Rr(d.t),done:d.n,n:d.of}):r("Last session: {date}, {done} of {n} activities.",{date:Rr(d.t),done:d.n,n:d.of}):""}
          </p>
          ${c?l`<p class="calm-note">
                ${S(c.x)}
                ${r("Last calm choice: {choice} ({date}). Offer it for real when feelings are big.",{choice:l`<b>${k(c.x)}</b>`,date:Rr(c.t)})}
              </p>`:""}
          <a href="#/grown/progress">${r("See progress →")}</a>
        </div>
        <div class="card">
          <h2>${r("Carry it into the day")}</h2>
          <ul class="away">
            ${t.map(g=>l`<li><b>${X(g.id).activity}:</b> ${X(g.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${py(e)}
      ${p.length?l`<div class="card">
            <h2>${r("Worth a look")}</h2>
            <ul class="tips">
              ${p.map(g=>l`<li class="tip-${g.kind}">${g.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,o=At(),i=[r("well done"),r("try again"),r("lets play")];return l`${qo.length>1?l`<div class="card">${Ju()}</div>`:""}
      <div class="card">
        <h2>${r("About your child")}</h2>

        <div class="fields">
          <label class="field"
            >${r("Name or nickname (shown on the circle)")}<input
              id="f-name"
              data-change="field"
              data-key="name"
              value="${a.name}"
              maxlength="30"
              autocomplete="off"
          /></label>
          <label class="field"
            >${r("Age")}<input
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
      <section class="settings-group" aria-labelledby="g-answer">
        <h2 id="g-answer" class="group-title">
          <span aria-hidden="true">✋</span> ${r("How does the child answer?")}
        </h2>
        <p class="hint">
          ${r("These change the controls, not the game: your child keeps the same activity for their age and the same level. Speech, signing, pointing, looking and a communication aid all count as answers.")}
        </p>
        <div class="card">
          <h3>${r("Way to answer")}</h3>
          <div class="options">
            ${bn.map(([s,n,d])=>l`<button
                  class="option ${a.access===s?"on":""}"
                  data-act="access"
                  data-arg="${s}"
                  aria-pressed="${String(a.access===s)}"
                >
                  <b>${n}</b><small>${d}</small>
                </button>`)}
          </div>
          <h3>${r("Make answering easier")}</h3>

          ${wn.map(([s,n])=>l`<label class="check"
                ><input
                  type="checkbox"
                  id="f-${s}"
                  data-change="check"
                  data-key="${s}"
                  ${a[s]?"checked":""}
                />
                ${n}</label
              >`)}
        </div>
      </section>
      <section class="settings-group" aria-labelledby="g-practise">
        <h2 id="g-practise" class="group-title">
          <span aria-hidden="true">🎯</span> ${r("What are we practising?")}
        </h2>
        <p class="hint">
          ${r("These change the learning: which games, how hard they are and how help is given. Choose the skills themselves in {goals}.",{goals:l`<a href="#/grown/goals">${r("Goals")}</a>`})}
        </p>
        <div class="card">
          <h3>${r("Games for ages")}</h3>
          <p class="hint">
            ${r("Older children get harder versions of the same games (more to find and remember, counting on and adding) and their own stories (losing a game, a new pupil at lunch, a test tomorrow). The child can also choose on the welcome screen.")}
          </p>
          <div class="options">
            ${[["",r("Follow the age"),a.age?r("Now: {band}",{band:se(a).replace("-","–")}):r("Without an age: 3–5")],...$a.map(s=>[s.id,s.name,s.about])].map(([s,n,d])=>l`<button
                  class="option ${(a.band||"")===s?"on":""}"
                  data-act="band"
                  data-arg="${s}"
                  aria-pressed="${String((a.band||"")===s)}"
                >
                  <b>${n}</b><small>${d}</small>
                </button>`)}
          </div>
        </div>
        <div class="card">
          <h3>${r("How help is given")}</h3>
          <div class="options two">
            <button
              class="option ${a.help==="least"?"on":""}"
              data-act="helpStyle"
              data-arg="least"
              aria-pressed="${String(a.help==="least")}"
            >
              <b>${r("Try first, then help")}</b
              ><small
                >${r("No help at first. Each try that does not fit, or a press of Help, adds a little more.")}</small
              >
            </button>
            <button
              class="option ${a.help==="errorless"?"on":""}"
              data-act="helpStyle"
              data-arg="errorless"
              aria-pressed="${String(a.help==="errorless")}"
            >
              <b>${r("Show first, then fade")}</b
              ><small
                >${r("Help is shown straight away, and fades as your child succeeds. Good for new skills and for children who find mistakes upsetting.")}</small
              >
            </button>
          </div>
        </div>
      </section>
      <div class="card">
        <h2>${r("Session and treats")}</h2>
        <div class="fields">
          <label class="field"
            >${r("Activities before the treat")}
            <select id="f-acts" data-change="field" data-key="activities">
              ${[1,2,3,4,5].map(s=>l`<option value="${s}" ${a.activities===s?"selected":""}>${s}</option>`)}
            </select></label
          >
        </div>
        <p class="label">${r("Treats to choose from at the end")}</p>
        <div class="chips">
          ${Object.values(Ae).map(s=>l`<button
                class="chip ${a.rewards.includes(s.id)?"on":""}"
                data-act="reward"
                data-arg="${s.id}"
                aria-pressed="${String(!!a.rewards.includes(s.id))}"
              >
                ${s.name}
              </button>`)}
        </div>
      </div>
      <div class="card">
        <h2>${r("Voice and sound")}</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-voice"
            data-change="check"
            data-key="voice"
            ${a.voice?"checked":""}
          />
          ${r("Speak instructions and words")}</label
        >
        <label class="field"
          >${r("How much the voice says")}
          <select id="f-talk" data-change="field" data-key="talk">
            <option value="short" ${a.talk!=="all"?"selected":""}>
              ${r("Only instructions and short words (recommended)")}
            </option>
            <option value="all" ${a.talk==="all"?"selected":""}>
              ${r("Everything, including feedback")}
            </option>
          </select></label
        >
        <label class="check"
          ><input
            type="checkbox"
            id="f-sounds"
            data-change="check"
            data-key="sounds"
            ${a.sounds?"checked":""}
          />
          ${r("Soft sounds")}</label
        >
        ${Ba()?l`<label class="field"
                >${r("Speaking speed")}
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
              ${hy(a)}
              <button class="soft-btn" data-act="tryVoice">🔊 ${r("Try the voice")}</button>
              ${el()?"":l`<p class="small">
                    ${r("This browser has no built-in voice. Your own recordings still play.")}
                  </p>`}`:l`<p class="small no-computer-voice">
              ${r("In {language} the app does not use a computer voice: the voices that browsers offer for it do not sound good enough yet. The words stay on the screen for a grown-up to read aloud. Words you record in your own voice (below) are played when the voice is on.",{language:Vu()})}
            </p>`}
        <h3>${r("Your own voice")}</h3>
        <p class="small">
          ${r("Record these in your voice; they are used instead of the computer voice. Words for each target can be recorded in Goals.")}
        </p>
        <ul class="rec-list">
          ${i.map(s=>Ku(s,o,t))}
        </ul>
      </div>
      ${ve()?l`<div class="card">
            <h2>${r("Letters taught so far")}</h2>
            <p class="small">
              ${r("Letter and word games only use these letters. Add a letter when it has been taught away from the screen.")}
            </p>
            ${(()=>{let s=qe.map(n=>({g:n,list:Xu(e,n,Po(e,n.id))})).filter(n=>n.list.length);return s.length?l`<p class="notice warn wait-note" role="status">
                    ${r("Some of your own words need letters not taught yet, so they wait:")}
                    ${s.map(({g:n,list:d},p)=>l`${p?"; ":""}${n.activity}: ${d.map(c=>c.w).join(", ")}`)}.
                  </p>`:""})()}
            <div class="chips letters">
              ${Bt.map(s=>l`<button
                    class="chip letter ${a.taught.includes(s)?"on":""}"
                    data-act="letter"
                    data-arg="${s}"
                    aria-pressed="${String(!!a.taught.includes(s))}"
                  >
                    ${s}
                  </button>`)}
            </div>
          </div>`:""}
      <div class="card">
        <h2>${r("Grown-ups lock")}</h2>
        <label class="check"
          ><input
            type="checkbox"
            id="f-lock"
            data-change="check"
            data-key="lock"
            ${a.lock?"checked":""}
          />
          ${r("Ask a grown-up question (a small sum) before opening this area")}</label
        >
      </div>
      <div class="card">
        <h2>${r("Your data")}</h2>
        <p class="small">
          ${r("Everything is saved only in this browser on this device. The app has no accounts and does not send your child’s data anywhere; speech uses only voices that run on this device.")}
          <a href="${Yr()}">${r("Privacy notice")}</a>.
        </p>
        <p class="small">
          ${r("A copy holds the profile, goals, practice records, photos and recordings. Restoring a copy replaces this device’s practice and adds its photos and recordings. The classic library’s device backup (My practice → Keep your practice safe) holds this practice too, together with the classic course notes, and can be restored here or there.")}
        </p>
        <div class="row">
          <button class="soft-btn" data-act="exportFile">⬇ ${r("Save a copy")}</button>
          <label class="soft-btn file-btn"
            >⬆ ${r("Restore a copy")}<input
              type="file"
              accept="application/json,.json"
              data-change="importFile"
              class="visually-hidden"
          /></label>
          <button class="soft-btn danger" data-act="askReset">${r("Clear everything…")}</button>
        </div>
        ${t.confirmReset?l`<p class="notice warn">
              ${r("This removes everything this app saved in this browser: the profile, goals, practice, photos and recordings, and the classic library’s notes, progress and settings. Downloaded copies are not affected.")}
              <button class="soft-btn danger" data-act="reset">${r("Yes, clear everything")}</button>
            </p>`:""}
      </div>`},goals(e,t){return l` <p class="intro">
        ${r("Choose what to practise. Each session picks the goals practised least recently. Tap a target to see its numbers, add a photo or record the word.")}
      </p>
      ${hp()}
      ${Et.filter(a=>Ve(a)).map(a=>{let o=qe.filter(i=>i.area===a.id&&Ve(i));return l`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${o.map(i=>gy(e,t,i))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,o=yu(e,14,a),i=[...new Set(e.trials.map(s=>s.g))].filter(s=>X(s)).map(s=>Po(e,s)||{id:s,on:!1,targets:null,learned:[]});return l`${iy(e)}
      <div class="card">
        <h2>${r("The last two weeks")}</h2>
        <label class="field inline"
          >${r("Show")}
          <select id="f-pg" data-change="progressGoal">
            <option value="">${r("all goals")}</option>
            ${qe.filter(s=>Ve(s)||s.id===a).map(s=>l`<option value="${s.id}" ${a===s.id?"selected":""}>${s.title}</option>`)}
          </select></label
        >
        ${by(o)}
        <p class="legend">
          ${Yu().map((s,n)=>l`<span><i style="background:${Du[n]}"></i>${s}</span>`)}
        </p>
        <p class="small honest">
          ${r("These numbers show what happened on the screen. Only you can tell whether your child uses a word or skill in everyday life, so “learned” is always your decision.")}
        </p>
        <button class="soft-btn" data-act="print">🖨 ${r("Print or save as PDF")}</button>
      </div>
      ${i.length?i.map(s=>xy(e,s)):e.sessions.length?"":l`<div class="card">
              <p>
                ${r("No practice yet. Start a session from {today}.",{today:l`<a href="#/grown/today">${r("Today")}</a>`})}
              </p>
            </div>`}`},library(e){let t=e.child.name?r("{name}’s settings",{name:e.child.name}):r("this child’s settings");return l` <p class="intro">
        ${r("Every activity uses the same help button, the same stars and the same treat at the end. Try one with your child (trying does not change progress), or add it to the plan.")}
        ${r("{try} uses {whose} (taught letters, own words, age and access), so you see what they would see. {demo} shows the game’s example content instead.",{try:l`<b>${r("Try")}</b>`,whose:t,demo:l`<b>${r("Demo")}</b>`})}
      </p>
      ${hp()}
      ${Et.filter(a=>Ve(a)).map(a=>l`<section class="area" style="--area:${a.colour}">
            <h2 class="area-name">${a.name}</h2>
            <div class="lib-grid">
              ${qe.filter(o=>o.area===a.id&&Ve(o)).map(o=>{var s;let i=(s=Po(e,o.id))==null?void 0:s.on;return l`<article class="lib-card">
                  <span class="lib-icon">${b(ht[o.template].icon)}</span>
                  <h3>${o.activity}</h3>
                  <p>${o.title}</p>
                  <div class="row">
                    <a
                      class="soft-btn"
                      href="#/try/${o.id}"
                      aria-label="${r("Try {game} with {whose}",{game:o.activity,whose:t})}"
                      >▶ ${r("Try")}</a
                    >
                    <a
                      class="soft-btn"
                      href="#/try/${o.id}/demo"
                      aria-label="${r("See a demonstration of {game}",{game:o.activity})}"
                      >👁 ${r("Demo")}</a
                    >
                    <button
                      class="soft-btn ${i?"on":""}"
                      data-act="goalOn"
                      data-arg="${o.id}"
                      aria-pressed="${String(!!i)}"
                    >
                      ${i?"✓ "+r("In the plan"):"+ "+r("Add to plan")}
                    </button>
                  </div>
                </article>`})}
            </div>
          </section>`)}
      <div class="card classic-card">
        <h2>${r("The classic library")}</h2>
        <p>
          ${r("All the earlier games, courses, reading adventures and the research notes are still here, unchanged.")}
          ${ve()?"":r("The classic library is in English only for now.")}
        </p>
        <a class="soft-btn" href="classic.html">${r("Open the classic library →")}</a>
      </div>`},help(){return l`<div class="card prose">
      <h2>${r("How a session works")}</h2>
      <p>
        ${r("Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need, and use {break} whenever it helps.",{break:l`<b>${r("Break")}</b>`})}
      </p>
      <h2>${r("The help button")}</h2>
      <p>
        ${r("Help comes in the same steps everywhere:")}
        ${Yi.map((e,t)=>l`<b>${t}. ${e}</b>${t<3?" → ":""}`)}.
        ${r("With {try}, a try that does not fit adds a step. With {show}, help starts high and fades as your child succeeds. The most help used is saved with every turn, so progress shows which turns needed an in-game hint. “No in-game hint” describes the game only: a grown-up may still have tapped or pointed for the child.",{try:l`<b>${r("Try first, then help")}</b>`,show:l`<b>${r("Show first, then fade")}</b>`})}
      </p>
      <h2>${r("Ways to play")}</h2>
      <p>
        ${r("Everything works with a tap. Things that can be dragged can also be tapped: tap the thing, then tap where it goes (or just tap where it goes). Keyboards work with Tab and Enter, and the arrow keys move to the next thing in a game in that direction. For a single switch, choose {switch} in Child settings; choices light up in turn and the switch (Space or Enter) chooses. {look} suits eye-gaze and head pointers.",{switch:l`<b>${r("One switch")}</b>`,look:l`<b>${r("Look or rest to choose")}</b>`})}
      </p>
      <h2>${r("Your photos and your voice")}</h2>
      <p>
        ${r("Children often understand their own cup better than a drawing of a cup. In Goals, tap a target to add a photo; the shop then shows your photo every other turn. Record a word in your own voice and it is used instead of the computer voice.")}
      </p>
      <h2>${r("What this app is, and what it is not")}</h2>
      <p>
        ${r("It is a practice tool for a grown-up and child to use together, built around everyday words, routines, asking, letters and calm. It does not diagnose, and the numbers do not prove that a skill is learned or that the practice helps. Talk to your child’s speech and language therapist, teacher or other professionals about goals; they can set the targets here.")}
      </p>
      <h2>${r("Privacy")}</h2>
      <p>
        ${r("No account and no tracking. The profile, practice, photos and recordings are kept in this browser only. Use {save} in Child settings to keep a backup or move to another device.",{save:l`<b>${r("Save a copy")}</b>`})}
      </p>
      ${ve()?"":l`<h2>${r("Languages")}</h2>
            <p>
              ${r("The translations are new and are still being checked by native speakers.")}
              ${r("The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.")}
            </p>`}
      <p>
        ${r("{classic} has the earlier games and the research notes behind them.",{classic:l`<a href="classic.html">${r("The classic library")}</a>`})}
        ${ve()?"":r("The classic library is in English only for now.")}
      </p>
    </div>`}};function hy(e){let t=us();if(!t.length)return el()?l`<p class="small">
          ${r("This browser shows no {language} voice that runs on this device, so the app stays silent and the words stay on the screen. (Online voices are not used: they would send the words to the voice provider.) Your own recordings still play.",{language:Vu()})}
        </p>`:"";let a=sc();return l`<label class="field"
      >${r("Voice")}
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          ${a?r("Calm woman’s voice (automatic: {name})",{name:a}):r("Calm woman’s voice (automatic)")}
        </option>

        ${t.map(o=>l`<option value="${o.name}" ${e.voiceName===o.name?"selected":""}>
              ${o.name} (${o.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      ${r("Only voices that run on this device are listed and used. Online voices that some browsers offer (for example Google voices in Chrome or “Online (Natural)” voices in Edge) send the words to the voice provider, so the app does not use them. Better voices are often called “Enhanced” or “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content → Voices. For the warmest sound, record your own voice below.")}
    </p>`}var zn,Fu;try{(Fu=(zn=globalThis.speechSynthesis)==null?void 0:zn.addEventListener)==null||Fu.call(zn,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&H()})}catch{}function Ku(e,t,a){let o=!!t[qa(e)],i=e===r("lets play")?r("Let’s play"):e[0].toUpperCase()+e.slice(1);return l`<li class="rec-row">
    <span>“${i}”</span> ${a.recording===e?l`<span class="recording" role="status">● ${r("Recording… speak now")}</span>`:l`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${o?r("Record again"):r("Record")}
        </button>`}
    ${o?l`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ ${r("Play")}</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="${r("Delete the recording of {phrase}",{phrase:i})}"
          >
            ✕
          </button>`:""}
  </li>`}function gy(e,t,a){var h,g;let o=Po(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},i=!!((h=o.targets)!=null&&h.length),s=ce(a,o,e.child),n=new Map(mn(e,o).map(f=>[f.target,f])),d=ny(a),p=At(),c=(g=t.open)!=null&&g.startsWith(a.id+"::")?t.open.split("::")[1]:null;return l`<article class="goal ${o.on?"on":""}" id="goal-${a.id}">
    <header class="goal-head">
      <span class="goal-icon">${b(ht[a.template].icon)}</span>
      <div>
        <h3>${a.title}</h3>
        <p class="small">${a.activity} · ${a.why}</p>
      </div>
      <button
        class="switch ${o.on?"on":""}"
        role="switch"
        aria-checked="${String(!!o.on)}"
        data-act="goalOn"
        data-arg="${a.id}"
        aria-label="${r("Practise “{goal}”",{goal:a.title})}"
      >
        <span></span>
      </button>
    </header>
    <details class="goal-more">
      <summary>${r("How to teach it")}</summary>
      <p>${a.how}</p>
      <p><b>${r("At home:")}</b> ${a.away}</p>
      ${a.evidence?l`<p class="evidence"><b>${r("What the research says:")}</b> ${a.evidence}</p>`:""}
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!i?l`<p class="small">
            ${r("Uses the letters taught so far (Child settings): {letters}.",{letters:e.child.taught.join(" ")})}
          </p>`:l`<div class="targets">
            <p class="label">
              ${r("Targets")}
              ${i?l`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    ${r("use the defaults")}
                  </button>`:l`<span class="small">${r("(defaults)")}</span>`}
            </p>
            <div class="chips">
              ${s.map(f=>{var w;let u=n.get(f),m=(w=o.learned)==null?void 0:w.includes(f);return l`<button
                  class="chip target ${m?"learned":""} ${(u==null?void 0:u.status)==="ready"?"ready":""} ${c===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(c===f)}"
                >
                  ${m?"★ ":""}${An(a,f)}${lo(f)&&Ln(a)?" 📷":""}${p[qa(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${fy(e,a,o)}
            ${c?uy(e,t,a,o,c,n.get(c)):""}
            ${my(t,a,s,d)}
          </div>`}
  </article>`}function Xu(e,t,a){let o=e.child.taught||[];return is(t,a,e.child).map(i=>({w:i,need:[...new Set([...String(i)].filter(s=>!o.includes(s)))]}))}function fy(e,t,a){let o=Xu(e,t,a);if(!o.length)return"";let i=!ce(t,a,e.child).length;return l`<p class="notice warn wait-note" role="status">
    ${i?l`<b>${r("No words can be used yet.")}</b> `:""}${r("Waiting for letters:")}
    ${o.map(({w:s,need:n},d)=>l`${d?", ":""}<b>${s}</b> ${r("(needs {letters})",{letters:n.join(", ")})}`)}.
    ${r("They stay saved and come back by themselves when those letters are marked as taught (Child settings).")}
    ${i?r("Until then this game is not offered in a session."):""}
  </p>`}function uy(e,t,a,o,i,s){var c;let n=(c=o.learned)==null?void 0:c.includes(i),d=`${a.id}::${i}`,p=At();return l`<div class="target-panel">
    ${Ln(a)&&Go(i)?l`<div class="tp-pics">${S(i)}${lo(i)?S(i,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${An(a,i)}</h4>
      <p class="small">
        ${s!=null&&s.tries?E(s.tries,"{n} turn.","{n} turns.")+" "+r("No in-game hint in {own} of the last {of}. Last: {date}.",{own:s.ownOfLastFive,of:s.lastFive,date:Rr(s.lastTime)}):r("Not practised yet.")}
      </p>
      ${(s==null?void 0:s.status)==="ready"?l`<p class="small ready-note">
            ${r("Went well 3 times in a row on the screen. Does your child know it in real life too?")}
          </p>`:""}
      <div class="row">
        <button
          class="soft-btn ${n?"on":""}"
          data-act="learned"
          data-arg="${d}"
          aria-pressed="${String(!!n)}"
        >
          ${n?"★ "+r("Learned (tap to undo)"):"☆ "+r("Mark as learned")}
        </button>
        ${Ln(a)&&Go(i)?l`<label class="soft-btn file-btn"
                >📷 ${lo(i)?r("New photo"):r("Add a photo")}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${i}"
                  class="visually-hidden"
              /></label>
              ${lo(i)?l`<button class="soft-btn danger" data-act="removePhoto" data-arg="${i}">
                    ${r("Remove photo")}
                  </button>`:""}`:""}
        ${Ln(a)?Ku(i,p,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${d}">
          ${r("Remove from the list")}
        </button>
      </div>
    </div>
  </div>`}function my(e,t,a,o){if(o){let s=o.filter(n=>!a.includes(n));return s.length?l`<details class="add">
      <summary>+ ${r("Add targets")}</summary>
      <div class="chips">
        ${s.map(n=>l`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${An(t,n)}
            </button>`)}
      </div>
    </details>`:""}let i=e.query&&e.open===`search:${t.id}`?pc(e.query,18).filter(s=>!a.includes(s)):[];return l`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
    <summary data-act="openTarget" data-arg="search:${t.id}">+ ${r("Add from 1,100 pictures")}</summary>
    <label class="field"
      >${r("Search")}<input
        id="q-${t.id}"
        type="search"
        data-change="query"
        value="${e.open===`search:${t.id}`?e.query:""}"
        placeholder="${r("e.g. cup, dog, slide")}"
        autocomplete="off"
    /></label>
    <div class="pick-grid">
      ${i.map(s=>l`<button class="pick" data-act="addTarget" data-arg="${t.id}::${s}">
            ${S(s)}<span>${k(s)}</span>
          </button>`)}
    </div>
    ${e.query&&!i.length?l`<p class="small">${r("No pictures found for “{query}”.",{query:e.query})}</p>`:""}
  </details>`}function by(e){let i=Math.max(4,...e.map(c=>c.levels.reduce((h,g)=>h+g,0))),s=(640-28*2)/e.length,n=e.map((c,h)=>{let g=172,f=28+h*s+s*.18,u=c.levels.map((w,v)=>{if(!w)return"";let A=w/i*(200-28*2);return g-=A,`<rect x="${f.toFixed(1)}" y="${g.toFixed(1)}" width="${(s*.64).toFixed(1)}" height="${A.toFixed(1)}" fill="${Du[v]}"><title>${c.date.toLocaleDateString(De())}: ${w} × ${Ye(Yu()[v])}</title></rect>`}).join(""),m=h%2===0||e.length<10?`<text x="${(f+s*.32).toFixed(1)}" y="192" text-anchor="middle">${c.date.getDate()}</text>`:"";return u+m}).join(""),d=e.reduce((c,h)=>c+h.levels.reduce((g,f)=>g+f,0),0),p=e.reduce((c,h)=>c+h.levels[0],0);return l`<figure class="chart">
    <svg
      viewBox="0 0 ${640} ${200}"
      role="img"
      aria-label="${E(d,"{n} turn in two weeks, {own} with no in-game hint","{n} turns in two weeks, {own} with no in-game hint",{own:p})}"
    >
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${i}</text>
      ${b(n)}
    </svg>
    <figcaption>
      ${d?E(d,"{n} turn in the last two weeks; {own} with no in-game hint.","{n} turns in the last two weeks; {own} with no in-game hint.",{own:p}):r("No turns in the last two weeks yet.")}
    </figcaption>
  </figure>`}function wy(e,t){let a=e.trials.filter(d=>d.g===t&&d.ok).slice(-10),{breaks:o,stopped:i,declined:s}=xu(e,t);if(!a.length&&!o&&!i&&!s)return"";let n=wu(a);return l`<p class="how-went small">
    ${a.length?l`<b>${E(a.length,"The last turn:","The last {n} turns:")}</b> ${np(n)}.`:""}
    ${o||i||s?l`<span
          >${r("In the last two weeks:")}
          ${[o?E(o,"asked for {n} break","asked for {n} breaks"):"",s?E(s,"said “not this one” to 1 turn","said “not this one” to {n} turns"):"",i?E(i,"stopped once before the end","stopped {n} times before the end"):""].filter(Boolean).join(", ")}.</span
        >`:""}
  </p>`}function xy(e,t){let a=X(t.id),o=mn(e,t).filter(s=>s.tries),i={new:r("New"),learning:r("Practising"),ready:r("Check in real life"),learned:"★ "+r("Learned")};return l`<div class="card progress-goal" style="--area:${sy(a).colour}">
    <h2>${a.title} <small>${a.activity}</small></h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">${r("Target")}</th>
            <th scope="col">${r("Turns")}</th>
            <th scope="col">${r("On their own (last 5)")}</th>
            <th scope="col">${r("Help last time")}</th>
            <th scope="col">${r("Status")}</th>
            <th scope="col">${r("Seen in real life")}</th>
          </tr>
        </thead>
        <tbody>
          ${o.map(s=>l`<tr>
                <th scope="row">${An(a,s.target)}</th>
                <td>${s.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${s.ownOfLastFive/Math.max(1,s.lastFive)*100}%"></i
                  ></span>
                  ${r("{done} of {n}",{done:s.ownOfLastFive,n:s.lastFive})}
                </td>
                <td>${s.lastHelp===null?"—":Yi[s.lastHelp]}</td>
                <td class="status-${s.status}">
                  ${a.template==="ask"||a.template==="calm"?r("Chosen"):a.template==="missing"?r("Solved"):i[s.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${s.target}"
                      ${s.real?"checked":""}
                    />
                    ${s.real?Rr(s.real):r("Not yet")}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${wy(e,t.id)}
    ${a.template==="ask"?l`<p class="small">
          ${r("Any request is right in Ask Teddy, so this shows what your child chose to ask for.")}
        </p>`:""}
    ${a.template==="missing"?yy(e,t.id):""}
    ${a.template==="worddetective"?vy(e,t.id):""}
    ${a.template==="barrier"?ky(e,t.id):""}
    ${a.template==="clarify"?$y(e,t.id):""}
  </div>`}var Mn=y({ask:"Asked for it",other:"Found another way",help:"Asked for help",finish:"Said “finished”"},["ask","other","help","finish"]);function yy(e,t){let a=e.trials.filter(i=>i.g===t&&Mn[i.how]).map(i=>i.how);if(!a.length)return"";let o=i=>a.filter(s=>s===i).length;return l`<p class="small solved-ways">
    ${r("How your child solved it:")}
    ${Object.keys(Mn).filter(i=>i!=="finish"||o(i)).map(i=>`${Mn[i]}: ${o(i)}`).join(" · ")}.
    ${r("Last time: {way}. Every way is a good one.",{way:Ye(Mn[a[a.length-1]])})}
  </p>`}function ky(e,t){let a=e.trials.filter(i=>i.g===t&&i.x==="which"&&i.ok&&i.how);if(!a.length)return"";let o=i=>a.filter(s=>s.how===i).length;return l`<p class="small which-one">
    ${r("“Which one did you mean?” turns finished: {n}. Said which one before Teddy asked: {ahead} · added it when Teddy asked: {asked}.",{n:a.length,ahead:o("ahead"),asked:o("asked")})}
    ${r("Both are good: the second is the repair this turn practises. This is what happened on the screen; whether your child does it in real talk is for you to notice.")}
  </p>`}function $y(e,t){let a=e.trials.filter(i=>i.g===t&&i.ok&&typeof i.ca=="number");if(!a.length)return"";let o=i=>a.reduce((s,n)=>s+(n[i]||0),0);return l`<p class="small asked-guessed">
    ${E(a.length,"When Teddy was not clear (over 1 turn):","When Teddy was not clear (over {n} turns):")}
    ${E(o("ca"),"asked first once","asked first {n} times")} ·
    ${E(o("cg"),"guessed once","guessed {n} times")}.
    ${r("A guess is not a mistake; asking is what this game practises. This is what happened on the screen; notice whether your child asks when they have not understood in real talk.")}
  </p>`}function vy(e,t){let a=e.trials.filter(s=>s.g===t&&s.ok&&(s.b===0||s.b===1));if(!a.length)return"";let o=[...new Set(a.map(s=>s.x))].slice(-8).join(", "),i=s=>a.filter(n=>n[s]===1).length;return l`<div class="small built-meant">
    <p>
      ${E(a.length,"On the screen, over 1 word ({words}):","On the screen, over {n} words ({words}):",{words:o})}
    </p>
    <ul>
      <li>
        ${r("Built the word with no wrong letter and no help: {done} of {n}",{done:i("b"),n:a.length})}
      </li>
      <li>
        ${r("Chose what it means first time, with no help: {done} of {n}",{done:i("m"),n:a.length})}
      </li>
    </ul>
    <p>
      ${r("This is what happened on the screen, not a reading test. Listen to your child read the words to judge their reading.")}
    </p>
  </div>`}function Ju(){if(qo.length<2)return"";let e=De();return l`<div class="lang-pick">
    <p class="label" id="lang-label">${r("Language")}${e==="en"?"":" · Language"}</p>
    <div class="chips" role="group" aria-labelledby="lang-label">
      ${qo.map(t=>l`<button
            class="chip lang-chip ${t.code===e?"on":""}"
            data-act="setLanguage"
            data-arg="${t.code}"
            lang="${t.code}"
            aria-pressed="${String(t.code===e)}"
          >
            ${t.name}
          </button>`)}
    </div>
    ${e==="en"?"":l`<p class="small lang-note">
          ${r("The translations are new and are still being checked by native speakers.")}
        </p>`}
  </div>`}function hp(){return ve()?"":l`<p class="notice english-only">
    ${r("The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.")}
  </p>`}function em(){let e=0,t="",a=!1;W().child.setUp||ne(s=>{s.goals.forEach(n=>n.on=!1)});let o=()=>[r("About your child"),r("How they answer"),r("What to practise"),r("The treat")];return{get title(){return r("Set up")},render(){let s=W(),n=s.child,d=[()=>l`${Ju()}
            <p>
              ${r("This helps the app talk to your child. It is saved only in this browser on this device and is not sent anywhere. A first name or a nickname is enough; at school, use a nickname.")}
              <a href="${Yr()}">${r("Privacy notice")}</a>
            </p>
            <div class="fields">
              <label class="field"
                >${r("Your child’s name or nickname (optional)")}<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${n.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >${r("Age (optional)")}<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${n.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,()=>l`<div class="options">
              ${bn.map(([p,c,h])=>l`<button
                    class="option ${n.access===p?"on":""}"
                    data-act="access"
                    data-arg="${p}"
                    aria-pressed="${String(n.access===p)}"
                  >
                    <b>${c}</b><small>${h}</small>
                  </button>`)}
            </div>
            ${Ba()?l`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-voice"
                    data-change="check"
                    data-key="voice"
                    ${n.voice?"checked":""}
                  />
                  ${r("Speak the instructions out loud")}</label
                >`:""}
            <p class="label">${r("Make answering easier")}</p>
            ${wn.map(([p,c])=>l`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-${p}"
                    data-change="check"
                    data-key="${p}"
                    ${n[p]?"checked":""}
                  />
                  ${c}</label
                >`)}`,()=>{let p=se(n),c=qe.filter(u=>{var m;return((m=Po(s,u.id))==null?void 0:m.on)&&Ve(u)}),h=u=>(!u.band||u.band===p)&&Ve(u),g=t?qe.filter(u=>u.area===t&&h(u)).sort((u,m)=>(m.band===p)-(u.band===p)).slice(0,4):[],f=u=>{var w;let m=!!((w=Po(s,u.id))!=null&&w.on);return l`<button
              class="pick-goal ${m?"on":""}"
              data-act="goalOn"
              data-arg="${u.id}"
              aria-pressed="${String(!!m)}"
            >
              <span class="pg-icon">${b(ht[u.template].icon)}</span
              ><span><b>${u.activity}</b><small>${u.title}</small></span>
            </button>`};return l`<p class="setup-ask"><b>${r("What would you like to practise today?")}</b></p>
            <div class="area-choose" role="group" aria-label="${r("What to practise")}">
              ${Et.filter(u=>Ve(u)).map(u=>l`<button
                    class="area-chip ${t===u.id?"on":""}"
                    style="--area:${u.colour}"
                    data-act="setupArea"
                    data-arg="${u.id}"
                    aria-pressed="${String(t===u.id)}"
                  >
                    ${u.name}
                  </button>`)}
            </div>
            ${t?l`<fieldset class="area-pick" style="--area:${Et.find(u=>u.id===t).colour}">
                  <legend>${r("Games for: {area}",{area:Et.find(u=>u.id===t).name})}</legend>
                  ${g.map(f)}
                </fieldset>`:""}
            <p class="small">
              ${r("In the plan: {games}. You can change this any time in Goals.",{games:c.length?c.map(u=>u.activity).join(", "):r("nothing yet (choose one or two games)")})}
            </p>
            ${hp()}
            <button class="soft-btn" data-act="setupAll" aria-expanded="${String(a)}">
              ${a?r("Hide the full library"):r("Show the full library")}
            </button>
            ${a?Et.filter(u=>Ve(u)).map(u=>l`<fieldset class="area-pick" style="--area:${u.colour}">
                      <legend>${u.name}</legend>
                      ${qe.filter(m=>m.area===u.id&&Ve(m)).map(m=>{var v;let w=!!((v=Po(s,m.id))!=null&&v.on);return l`<button
                          class="pick-goal ${w?"on":""}"
                          data-act="goalOn"
                          data-arg="${m.id}"
                          aria-pressed="${String(!!w)}"
                        >
                          <span class="pg-icon">${b(ht[m.template].icon)}</span
                          ><span><b>${m.title}</b><small>${m.activity}</small></span>
                        </button>`})}
                    </fieldset>`):""}`},()=>l`<p>${r("At the end of each session your child chooses a treat. Pick the ones to offer.")}</p>

            <div class="reward-choices">
              ${Object.values(Ae).map(p=>l`<button
                    class="reward-choice ${n.rewards.includes(p.id)?"on":""}"
                    data-act="reward"
                    data-arg="${p.id}"
                    aria-pressed="${String(!!n.rewards.includes(p.id))}"
                  >
                    ${b(p.icon)}<b>${p.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >${r("Activities before the treat")}
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(p=>l`<option value="${p}" ${n.activities===p?"selected":""}>${p}</option>`)}
              </select></label
            >`][e];return l`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${r("Back to the circle")}</a>
          <a class="privacy-link" href="${Yr()}">${r("Privacy")}</a>
          <h1 tabindex="-1">${r("Set up for your child")}</h1>
        </header>
        <ol class="steps" aria-label="${r("Steps")}">
          ${o().map((p,c)=>l`<li
                class="${c===e?"on":c<e?"done":""}"
                ${c===e?l`aria-current="step"`:""}
              >
                ${p}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${o()[e]}</h2>
          ${d()}
          <div class="row wizard-nav">
            ${e?l`<button class="soft-btn" data-act="back">← ${r("Back")}</button>`:""}
            ${e<o().length-1?l`<button class="big-btn go" data-act="next">${r("Next")} →</button>`:l`<button class="big-btn go" data-act="finish">${r("Finish")}</button>`}
          </div>
        </div>
      </section>`},on:{..._u({}),field:jn().on.field,check:jn().on.check,next(){e++,H(!0)},setupArea(s){t=t===s?"":s,H()},setupAll(){a=!a,H()},back(){e--,H(!0)},finish(){ne(s=>{s.child.setUp=!0,s.goals.some(n=>n.on)||s.goals.forEach(n=>n.on=!0)}),location.hash="#/grown/today"}}}}function tm(e){let t=T(Date.now()),a=4+t.int(6),o=3+t.int(6),i=a+o,s=t.shuffle([i,i+2,i-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(l`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">${r("For grown-ups: what is {a} + {b}?",{a,b:o})}</h2>
      <div class="gate-answers">
        ${s.map(h=>l`<button class="gate-answer" data-n="${h}">${h}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">${r("Cancel")}</button>
    </div>`);let d=document.activeElement,p=()=>{var h;n.remove(),document.removeEventListener("keydown",c,!0),(h=d==null?void 0:d.focus)==null||h.call(d)},c=h=>h.key==="Escape"&&p();n.addEventListener("click",h=>{let g=h.target.closest("button");if(!g&&h.target===n)return p();if(g){if(g.classList.contains("gate-cancel"))return p();Number(g.dataset.n)===i?(p(),e()):(g.classList.add("nope"),g.disabled=!0)}}),document.addEventListener("keydown",c,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}var am=y({"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"},["know-things","know-food","count-5","count-10","catch-names","catch-clues"]);function Ty(e=W()){return qe.filter(t=>ce(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function om(){return{get title(){return r("All games")},render(){let e=Ty(),t=se(W().child),a=i=>l`<button
          class="game-card ${i.band?"band-"+i.band:""}"
          style="--area:${Et.find(s=>s.id===i.area).colour}"
          data-act="game"
          data-arg="${i.id}"
        >
          <span class="game-icon" aria-hidden="true">${b(ht[i.template].icon)}</span>
          <b>${i.activity}</b>${am[i.id]?l`<small>${am[i.id]}</small>`:""}
        </button>`,o=[{id:"5-8",title:r("Explorer games · ages 5–8"),list:e.filter(i=>i.band==="5-8")},{id:"8-12",title:r("Mission lab · ages 8–12"),list:e.filter(i=>i.band==="8-12")},{id:"3-5",title:t==="3-5"?r("Games"):r("Games for everyone"),list:Et.flatMap(i=>e.filter(s=>!s.band&&s.area===i.id))}].sort((i,s)=>(s.id===t)-(i.id===t));return l`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 ${r("Home")}</button>
          <h1 tabindex="-1">${r("Choose a game")}</h1>
        </header>
        ${o.map(i=>l`<section class="games-group group-${i.id}" aria-labelledby="games-${i.id}">
              <h2 id="games-${i.id}">${i.title}</h2>
              <div class="games-grid">${i.list.map(a)}</div>
            </section>`)}
      </section>`},on:{game(e){$e.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){Ce(r("Choose a game."))}}}var rm={about:z("Spot & Match: short, playful practice sessions for children with special needs, with a grown-up alongside. Everyday words, routines, asking, talking and calm."),app:z("Adult-led learning games and guidance for children with special educational needs."),noscript:z("Spot & Match needs JavaScript.")};function Sy(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var gp=!1;function In(){if(Sy())return;let[,e="",t="",a="",o=""]=(location.hash||"#/").split("/"),i=W().child;if((e==="grown"||e==="setup"||e==="try")&&i.lock&&!gp){Rt(ip()),history.replaceState(null,"","#/"),tm(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t,a,o].filter(Boolean).join("/")),gp=!0,In()});return}if(e==="play")return Rt(Er());if(e==="with"&&I.some(n=>n.id===t))return Rt(Er({kid:t,game:X(a)?a:null,words:o==="library"}));if(e==="try"&&X(t))return Rt(Er({tryGoal:t,demo:a==="demo",words:a==="library"}));if(e==="games")return Rt(om());if(e==="game"&&X(t))return Rt(Er({game:t,words:a==="library"}));if(e==="grown")return gp=!0,Rt(jn(t||"today",a));if(e==="setup")return Rt(em());Rt(ip())}addEventListener("error",e=>{let t=e.target;if(!(t instanceof HTMLImageElement)||!t.classList.contains("pic"))return;if(!t.dataset.retried){t.dataset.retried="1";let o=t.getAttribute("src");setTimeout(()=>t.isConnected&&t.setAttribute("src",o+(o.includes("?")?"&":"?")+"again=1"),600);return}let a=document.createElement("span");a.className=t.className+" missing",a.textContent=t.alt,t.replaceWith(a)},!0);function im(){for(let a of document.querySelectorAll('meta[name="description"], meta[property="og:description"]'))a.content=r(rm.about);let e=ve()?"manifest.webmanifest":`manifest.${De()}.webmanifest`,t=document.querySelector('link[rel="manifest"]');t&&t.getAttribute("href")!==e&&t.setAttribute("href",e)}document.documentElement.dataset.access=W().child.access;Zp(document.getElementById("root"));addEventListener("hashchange",In);Ji(Np(W().child.lang)).then(()=>{im(),In(),Xi(()=>{im(),In()})});"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
