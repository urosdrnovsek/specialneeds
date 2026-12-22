(()=>{var L={sl:"ec570b626b",de:"813d674453",fr:"dbd53edfa7",es:"cc33cc1fe9",ro:"32c3bbf9fe",sk:"e10f85d593",hr:"e060e66b91"};var km={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ya=e=>String(e??"").replace(/[&<>"']/g,t=>km[t]),Wa=class{constructor(t){this.text=t}toString(){return this.text}},b=e=>new Wa(String(e));function Ui(e){return e==null||e===!1?"":e instanceof Wa?e.text:Array.isArray(e)?e.map(Ui).join(""):ya(e)}function l(e,...t){let a=e[0];for(let o=0;o<t.length;o++)a+=Ui(t[o])+e[o+1];return new Wa(a)}var Rr=(e,t=document)=>[...t.querySelectorAll(e)];var zc={...typeof L<"u"?L:{},...globalThis.__testLocales||{}},Os=[{code:"sl",name:"Slovenščina",voice:"sl-SI",tts:!1},{code:"en",name:"English",voice:"en-GB"},{code:"de",name:"Deutsch",voice:"de-DE"},{code:"fr",name:"Français",voice:"fr-FR"},{code:"es",name:"Español",voice:"es-ES"},{code:"ro",name:"Română",voice:"ro-RO",tts:!1},{code:"sk",name:"Slovenčina",voice:"sk-SK",tts:!1},{code:"hr",name:"Hrvatski",voice:"hr-HR",tts:!1}],Ro=Os.filter(e=>e.code==="en"||zc[e.code]),Bo=e=>Ro.some(t=>t.code===e),wt="en",Eo={},Lc={},Hs=null,Ws=new Set,De=()=>wt,Qr=(e=wt)=>Os.find(t=>t.code===e)||Os[1],Ba=(e=wt)=>Qr(e).tts!==!1,qr=()=>"privacy.html?lang="+wt,Le=()=>wt==="en";function jc(e){var i,n,s,d,c,p;let t=(n=/[?&]lang=([a-z]{2})\b/.exec(((i=globalThis.location)==null?void 0:i.search)||""))==null?void 0:n[1];if(t&&Bo(t))return t;if(e&&Bo(e))return e;let a=(d=(s=globalThis.document)==null?void 0:s.documentElement)==null?void 0:d.lang;if(a&&a!=="en"&&Bo(a))return a;let o=((c=globalThis.navigator)==null?void 0:c.languages)||[((p=globalThis.navigator)==null?void 0:p.language)||""];for(let h of o){let f=String(h).slice(0,2).toLowerCase();if(Bo(f))return f}return"en"}function _i(e,t){if(!t)return e;let a=!1,i=String(e).split(/\{(\w+)\}/).map((n,s)=>{if(s%2===0)return n;let d=t[n];return d===void 0?"{"+n+"}":((d instanceof Wa||Array.isArray(d))&&(a=!0),d)});return a?new Wa(i.map((n,s)=>s%2===0?ya(n):Ui(n)).join("")):i.map((n,s)=>s%2&&(n===null||n===!1)?"":n).join("")}function r(e,t){if(Array.isArray(e)&&e.raw){let o=e,i=[...arguments].slice(1),n=o.reduce((s,d,c)=>s+d+(c<i.length?"{"+c+"}":""),"");return _i(Eo[n]??n,Object.assign({},i))}let a=Eo[e];return _i(typeof a=="string"?a:e,t)}var Wo=null;function Ac(e){if(wt==="en"||typeof e!="string")return e;if(!Wo){Wo=new Map;for(let[t,a]of Object.entries(Eo))typeof a=="string"&&!Wo.has(a)&&Wo.set(a,t)}return Wo.get(e)??e}var Je=e=>!e||wt==="de"?e||"":e[0].toLowerCase()+e.slice(1),I=e=>e;function U(e,t,a,o={}){let i={n:e,...o},n=Eo[a];if(n&&typeof n=="object"){Hs||(Hs=new Intl.PluralRules(wt));let s=Hs.select(e);return _i(n[s]??n.other,i)}return _i(e===1?t:a,i)}var ao=(e,t)=>Lc[e]||t,$m=e=>typeof e=="string"&&new RegExp("\\p{L}{2}","u").test(e)&&!/[<>=\\]|^\s*[.#\[]|^M[\d.-]|https?:/.test(e)&&!/[{}]/.test(e.replace(/\{\w+\}/g,""))&&!/^[a-z]+[A-Z]\w*$/.test(e)&&(!/^[a-z0-9][a-z0-9-]*(\s[a-z0-9][a-z0-9-]*)*$/.test(e.trim())||/\s/.test(e.trim())&&(vm.test(e)||/^[a-z]+( [a-z]+)+$/.test(e.trim()))),vm=new RegExp("(?<![\\w-])(the|a|an|to|of|in|on|under|behind|next|and|or|is|are|it|my|your|his|her|their|with|for|at|up|out|into|from|by|not|no|me|you|we|they|this|that|some|more|one|two|three)(?![\\w-])"),Tm=["name","one","many","title","label","word","text","the","noun"],Ic=[];function Nc(e){let{table:t,fields:a,originals:o,skip:i}=e;if(i===!0)return;let n=(d,c)=>{if(Array.isArray(d))d.forEach((p,h)=>s(d,h,p,c));else if(d&&typeof d=="object"){if(typeof i=="function"&&i(d))return;for(let p of Object.keys(d))s(d,p,d[p],c)}},s=(d,c,p,h)=>{let f=typeof c=="number"?h:c;if(typeof p=="string"){if(a==="*"?!$m(p)&&!Tm.includes(f):!a.includes(f)&&!(typeof c=="number"&&a.includes("#"+c)))return;o.has(d)||o.set(d,{});let u=o.get(d);c in u||(u[c]=p);let g=u[c],m=Eo[g];d[c]=typeof m=="string"?m:g}else p&&typeof p=="object"&&n(p,f)};n(t,"")}function y(e,t,{skip:a}={}){let o={table:e,fields:t,skip:a,originals:new WeakMap};return typeof __I18N_EXTRACT__<"u"&&(o.stack=new Error().stack),Ic.push(o),wt!=="en"&&Nc(o),e}function Ki(e){return Ws.add(e),()=>Ws.delete(e)}function Ps(e,t={}){wt=Bo(e)?e:"en",Eo=wt==="en"?{}:t.texts||{},Lc=wt==="en"?{}:t.words||{},Hs=null,Wo=null;for(let a of Ic)Nc(a);try{document.documentElement.lang=wt}catch{}for(let a of Ws)a(wt)}async function Xi(e){if(!Bo(e)||e==="en")return Ps("en"),!0;try{let t=zc[e],a=await fetch(`locales/${e}.json${t?"?v="+t:""}`);if(!a.ok)throw Error(a.status);return Ps(e,await a.json()),!0}catch{return Ps("en"),!1}}var ka=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"Explorer games with their own look, plus harder versions of the others"},{id:"8-12",name:"8–12",about:"Mission lab games with their own look, plus harder versions of the others"}];function ne(e={}){if(ka.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var E=e=>ka.findIndex(t=>t.id===ne(e));y(ka,["about"]);var Cc=(e,t)=>({choices:3,trials:3,band:e,...t}),Ea=e=>Cc("5-8",e),Ra=e=>Cc("8-12",e),Ji=[Ea({id:"backpack-hunt",area:"focus",template:"scout",title:"Looks carefully for shapes (5–8)",activity:"Explorer’s backpack",why:"Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.",how:"Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”",away:"Hide three things in a room and give a list of drawn outlines to find them.",evidence:"Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.",targets:["camp","beach","jungle","attic"]}),Ea({id:"build-plan",area:"focus",template:"raft",title:"Follows a picture plan (5–8)",activity:"Build it, step by step",why:"Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.",how:"Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.",away:"Use a picture plan for a real job: making a sandwich, building a model, getting dressed.",evidence:"Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.",targets:["raft","treehouse","kart"]}),Ea({id:"worry-jars",area:"calm",template:"worries",title:"Sorts worries: act or let go (5–8)",activity:"Worry jars",why:"Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.",how:"Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.",away:"Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”",evidence:"Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["homework","rain","jumper","bus","test","dino","laces"]}),Ea({id:"comic-chat",area:"feel",template:"comic",title:"Stays on topic in a chat (5–8)",activity:"Comic chat",why:"Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.",how:"Read the comic aloud together and act it out. Ask: “How does the friend feel now?”",away:"Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.",evidence:"Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).",targets:["puppy","seaside","match","dragon","tooth"],trials:2}),Ea({id:"market-stall",area:"talk",template:"stall",title:"Asks with describing words (5–8)",activity:"Market stall",why:"Builds a request with size, colour and later number words, and gets exactly what the words say from the stall keeper. In My choice the child asks for the one they want and checks what Teddy brought; in Match the order they ask for what a friend wants.",how:"Offer two real objects. Wait for the child to point, sign, speak or use their communication device. Give them the one they chose. In the game, read the finished request aloud together; the child can answer with their usual way of communicating, and a grown-up may tap the tiles for them.",away:"Play shop with real things that differ in size and colour. Hand over exactly what is asked for, however it is asked (pointing, signing, a device or speech), and let the child change their mind.",evidence:"Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.",targets:["apple","ball","gift"]}),Ea({id:"coin-shop",area:"numbers",template:"coins",title:"Pays exact amounts up to 20 (5–8)",activity:"Coin shop",why:"Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.",how:"Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”",away:"Use real coins to pay for small things, or play shop at home with price tags.",evidence:"Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.",targets:["7","9","12","13","15","18","20"]}),Ea({id:"treasure-map",area:"words",template:"map",title:"Understands left, right, above, below, between (5–8)",activity:"Treasure map",why:"Follows a position clue on a map to dig up the treasure; wrong squares show just sand.",how:"Point to the landmark first, then talk through the clue: “The hut… left of the hut.”",away:"Hide a treat and give a clue: “It’s between the two cushions.”",evidence:"Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.",targets:["between","left","right","above","below"]}),Ea({id:"sound-bridge",area:"read",template:"bridge",title:"Spells words with sh, ch, ck, ng and blends (5–8)",activity:"Sound bridge",why:"Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.",how:"Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.",away:"Write the words on paper with a line for each sound; read them back together.",evidence:"Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.",targets:["ship","shell","chest","chips","flag","drum","tent","swing","duck","clock","brick","sled","bench","sock"]}),Ra({id:"signal-scan",area:"focus",template:"scanner",title:"Scans by a rule and checks (8–12)",activity:"Signal scanner",why:"Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.",how:"Ask the child to say the rule before starting, and to check before pressing the button.",away:"Use the same habit for homework: do it, then check it against the rule or the instructions.",evidence:"Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).",targets:["amber-triangle-up","teal-circle","pink-diamond","teal-triangle-down","amber-square","pink-triangle-up"]}),Ra({id:"day-planner",area:"focus",template:"planner",title:"Plans an afternoon (8–12)",activity:"Afternoon planner",why:"Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.",how:"Talk about which task is hardest to fit and place it first. Use real times from the child’s week.",away:"Plan a real afternoon on paper with the child, then check together how it went.",evidence:"Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.",targets:["football","swim","party","library"],trials:2}),Ra({id:"thought-detective",area:"calm",template:"detective",title:"Checks the evidence for a worried thought (8–12)",activity:"Thought detective",why:"Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.",how:"Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.",away:"When a worried thought comes up, ask: “What are the clues? Is there another explanation?”",evidence:"Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["wave","quiz","team","reply","frown"],trials:2}),Ra({id:"group-chat",area:"feel",template:"chat",title:"Replies kindly and includes others online (8–12)",activity:"Group chat",why:"Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.",how:"Talk about how messages can be read differently from how they were meant.",away:"If the child uses group chats, read some together and talk about replies that help.",evidence:"Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.",targets:["match","project","film","newkid"],trials:2}),Ra({id:"lost-desk",area:"talk",template:"lostdesk",title:"Describes precisely so a listener can find it (8–12)",activity:"Lost property desk",why:"Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.",how:"Ask: “Could anything else fit what you said?” Praise adding a detail.",away:"Play a describing game: describe one thing in a room until the other person can find it.",evidence:"Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).",targets:["bottle","backpack","cap"]}),Ra({id:"party-budget",area:"numbers",template:"budget",title:"Plans a party within a budget (8–12)",activity:"Party budget",why:"Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.",how:"Ask the child to estimate before adding up, then check with the till.",away:"Give a small real budget for a snack or a gift and plan it together.",evidence:"Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.",targets:["10","12","18"]}),Ra({id:"word-files",area:"words",template:"wordcase",title:"Works out new words from context (8–12)",activity:"Word detective files",why:"Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.",how:"Ask the child to point to the clue before choosing. Use the word again later in the day.",away:"When reading together, stop at a new word and look for clues in the sentence.",evidence:"Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.",targets:["narrow","exhausted","fragile","ancient","reluctant","soggy","furious","vanish"]}),Ra({id:"word-lab",area:"read",template:"wordlab",title:"Builds words with prefixes and suffixes (8–12)",activity:"Word lab",why:"Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.",how:"Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.",away:"Collect words with un-, re- or -less from books and sort them.",evidence:"Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.",targets:["unhappy","hopeless","careful","refill","preheat","misspell","disagree","kindness","fearless","reread","player","unhelpful"]})],en={"5-8":Ji.filter(e=>e.band==="5-8").map(e=>e.id),"8-12":Ji.filter(e=>e.band==="8-12").map(e=>e.id)};var tn=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],Bt="satpinmdgockeurhbfljvwxyz".split(""),an={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},ca={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},io={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},Qo={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},oo={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},ro={in:"in",on:"on",under:"under",next:"next to"},xt={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};y(io,["name","#1"]);y(Qo,["name"]);y(oo,Object.keys(oo));y(ro,Object.keys(ro));var Et=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],B=e=>({choices:3,trials:3,...e}),qe=[B({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),B({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),B({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),B({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:Qo}),B({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(ro)}),B({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),B({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),B({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(io),routines:io}),B({id:"change-of-plan",area:"think",template:"changeplan",title:"Understands a change of plan: what changed, what stays the same, what to choose",activity:"Change of Plan",why:"For a child who uses a picture schedule. The usual plan sits beside the teacher’s board for today. The child finds what changed (the library is closed, it is raining, music is cancelled…), sees that everything else stays the same, and changes their own plan to match: an activity that moved goes to its new room (it is kept, not lost), one that swapped places swaps, and one that is cancelled goes into “Not today” while the child chooses what to do instead. At any time the child can ask “Where do I go?” or say “I need a minute”.",how:"In Goals, choose the change that is really happening today (for example Library closed), and play it with the child shortly before the change, then use their real schedule. Point to the two rows that differ and say “Different.” Point to the others and say “Same.” Answer “Where do I go?” every time it is asked, and honour “I need a minute”.",away:"When something changes at home or school, show it on the real picture schedule: cross out or move the card, keep what stays the same, and offer a choice where there is one. Do it before the change, not during it.",evidence:"Visual supports, including picture schedules, are an established evidence-based practice for autistic children and young people (Hume et al., 2021, the NCAEP review). Preparing for a change with the schedule is a common use of them. We know of no trial of this game, and the app cannot tell how a child copes with a real change: it keeps which change was practised.",targets:["library","rain","show","picnic","swap","music"],trials:2}),B({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(oo),clues:oo}),B({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:Bt}),B({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:tn}),B({id:"word-detective",area:"read",template:"worddetective",trials:3,title:"Builds a word from its sounds, reads it, and shows what it means",activity:"Word Detective",why:"For an early reader who needs clear practice linking sounds to letters and blending them. Teddy’s clue is in code: a picture for each sound (🍎 for “a”). The child builds the word with letter tiles, touches each letter to say its sound and slides along the arrow to blend it, then uses the word: Teddy is stuck, and the child gives him the thing the word names (a map, to find the way), from things whose words differ by one sound. On the next turn one sound changes (map → mat → hat), so the child changes just that letter.",how:"In Settings, tick only the letters your child has already been taught: only those are used, in the words and the spare tiles. Say each sound as a letter goes in, and blend with them as they slide. The grown-up page shows two things apart: built the word without a wrong letter, and chose what it means first time. They are different achievements.",away:"Make the same words with magnetic letters, then change one letter: “map … now make it mat.” Read the word, then use the real thing: find the map, put on the hat.",evidence:"Teaching children to link sounds with letters, to blend them, and to read words in use is recommended with strong evidence in the What Works Clearinghouse foundational reading guide (Foorman et al., 2016). Building words that change one sound at a time is a common way to practise this. We know of no trial of this game, and taps on a screen are not a reading test: the app keeps what happened, and the grown-up judges the reading.",targets:["map","net","cap","pen","fan","log","rug","box","pot","bed","jam","tub","lid","bus","nest","lamp","tent","drum","flag","frog","crab"]}),B({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),B({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),B({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];qe.push(B({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),B({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),B({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),B({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),B({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),B({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),B({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));qe.push(B({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),B({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),B({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),B({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),B({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin, move on and say the numbers on the squares (number order and size). Ages 3–5 race to 5 or 10 with a 1 or 2 spinner. Ages 5–8 race from 10 to 20 or 20 to 30 with a 1 to 3 spinner. Ages 8–12 race across zero (minus 5 to 5) or along tenths (0 to 1).",how:"Say the numbers on the squares as the counter moves (“5, 6”, or “minus 1, 0, 1”, or “0.4, 0.5”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a track with chalk and hop along it: 1 to 10, 10 to 20, minus 5 to 5, or 0 to 1 in tenths.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing. The older tracks (teens, across zero, tenths) use the same design for older numbers; they have not been tested in their own trials.",targets:["5","10"],bands:{"5-8":["20","30"],"8-12":["zero","tenths"]},trials:1}),B({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),B({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),B({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),B({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),B({id:"ask-clarify",area:"talk",template:"clarify",title:"Notices when a message is unclear and asks (say it again, which one, what is that)",activity:"I didn’t understand",why:"Teddy is cooking and asks the child to pass him things. Sometimes he mumbles, sometimes there are two of what he asks for, and sometimes he uses a word the child may not know. The child notices, asks (“Say it again”, “Which one?”, “What is that?”) and then passes the right thing. When Teddy is clear, the child just passes it.",how:"Before playing, practise the three questions with real objects: mumble a word on purpose, ask for “the cup” when there are two, or use a new word. Praise the question itself, not only the right answer.",away:"In everyday talk, now and then give an unclear message on purpose (too quiet, “which one?”, a new word) and wait. When your child asks, answer warmly and straight away. In class, agree with the teacher a simple way for the child to ask (a card or a word) and that asking is always welcome.",evidence:"Children with language difficulties often do not notice when they have not understood, or do not ask. Teaching them to spot unclear messages and ask for clarification has been shown to work in small studies (Dollaghan & Kaston, 1986), and it is a common part of speech and language therapy. The evidence base is small: watch whether your child asks in real situations.",targets:["pancakes","salad","cookies"],trials:2}),B({id:"ask-break",area:"talk",template:"breakcard",title:"Asks for a break instead of getting upset, then comes back",activity:"I need a break",why:"Something gets too much for Teddy (loud music, a long puzzle, a noisy lunch hall). The child gives Teddy the “Break please” card, takes him to the quiet corner, chooses what helps him rest and breathes with him until he is calm. Then the break is over: the child brings Teddy back and they finish what he was doing.",how:"Have a real “break” card or sign ready too, and a quiet place the child knows. Agree what a break looks like (where, what helps, how they know it is over) and practise it when the child is calm, not only when things are already too much.",away:"When you see signs that something is getting too much, show the break card and wait a moment for the child to use it. Honour every request: give the break straight away, keep it short and calm, then come back together to a small, easy part of the task.",evidence:"Teaching a quick, easy way to ask for a break instead of becoming upset, and honouring it every time, is functional communication training, one of the best-supported practices for autistic children and children with behaviour that challenges (NCAEP review, Hume et al., 2021; Tiger, Hanley & Bruzek, 2008). Coming back to the task after the break matters as much as the asking.",targets:["music","puzzle","lunch","writing","shop"],trials:2}),B({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),B({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),B({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),B({id:"tell-my-day",area:"talk",template:"myday",title:"Tells someone about something that really happened",activity:"Tell Me About My Day",why:"A personal story. The child chooses something that really happened today (the playground, lunch, a bus ride…) and builds the story with picture cards in a story strip: who was there, what happened and, from age 5, how it ended. Then they tell the whole story, pointing to each picture in turn. A friend who was not there asks one follow-up question, and the child answers with a card or in their own way: speech, signing, pointing or their communication aid. Every story is the child’s own, so no answer is wrong.",how:"Tell a short story of your own first with the same three cards (“I was at the shop with Grandma. I dropped the eggs. In the end, we laughed.”). Choose an event your child really did today; you can add a photo of the real place to each event in Goals. While they tell, wait and point to the next picture rather than telling it for them. The listener should be someone who missed it.",away:"At home time or tea time, ask someone who was not there to listen. Let your child show two or three photos or drawings from the day and tell who was there, what happened and how it ended. The listener asks one question.",evidence:"For school-age pupils who can name things but find it hard to tell a connected account, narrative intervention with adult modelling, a visual story structure and chances to tell whole stories has the best support (reviews of school-age narrative intervention, e.g. Favot, Carter & Stephenson, 2021). Personal stories are a common target in these programmes. We know of no trial of this game. The app cannot hear the story; it keeps which event was told, not how well.",targets:["slide","sandwich","bus","cake","paint","book","bicycle","bucket"],trials:2}),B({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),B({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),B({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),B({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));qe.push(B({id:"kind-cafe",area:"feel",template:"kindcafe",title:"Notices what a friend needs and helps",activity:"The Kindness Café",why:"Friends come into the café and say what happened (cold, hungry, a birthday, a scary storm). The child works out what each one needs and gives it; a friend’s face changes only when the help fits. Little children see a clear picture with each sentence; older ones read hints instead of plain statements.",how:"Read what each friend says together and ask: “How does Mia feel? What would help?” Praise the noticing, not only the right answer.",away:"When someone in a story, on TV or at home looks upset, stop and wonder together what they need.",evidence:"Teaching social skills directly, with practice and real situations, is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game practises noticing needs; it cannot tell how a child responds to real people.",targets:["cold","icecream","thirsty","hurt","crying","rain","hungry","lonely","birthday","thunder"]}),B({id:"robo-chef",area:"talk",template:"robochef",title:"Builds a clear request from word cards",activity:"Robo-Chef’s kitchen",why:"The child tells Robo-Chef what a friend ordered by building a message from word cards (“I want 2 apples”). Robo-Chef cooks exactly what the message says, so a missing or wrong word shows up on the plate. Ages 3–5 use “I want” and a food, 5–8 add how many, 8–12 order two things with “and”.",how:"Point to each card as the message is read out. If the plate is wrong, ask: “What did the message say?” Then use the same words at snack time.",away:"At snack time, wait for a full request (with a talker, signs, cards or words) and give exactly what was asked, in a playful way.",evidence:"Aided language (AAC) interventions, where a partner models core words and the child builds requests, have good support (Biggs, Carter & Gilson, 2018). Real requests to real people matter most; the app only practises building the message.",targets:["apple","banana","pizza","cookie","egg","toast","carrot","juice","strawberry","cheese"]}),B({id:"body-clues",area:"calm",template:"bodyclues",title:"Notices body clues of a big feeling",activity:"Body clues",why:"Something happens to Sam (losing a race, a loud fire alarm). The child puts each body clue where Sam feels it (a hot face, tight fists, a fast heartbeat), then helps each clue cool down: slow breaths for the heart, stretching the fingers for tight fists. Sam’s body turns from red to cool blue.",how:"Ask: “Where do you feel it when you are cross?” Try each calming idea together for real, slowly. The pairs in the game are examples; let the child find what helps them.",away:"Make a body outline on paper and mark where the child feels big feelings. Practise one calming idea when the child is already calm.",evidence:"Learning to notice body signs of anger or worry is part of CBT programmes with good support for older children (Sukhodolsky et al., 2013). Body-awareness teaching for young children has little controlled research. The game is pretend and never measures how calm a child is.",targets:["race","alarm","test","line","party"]}),B({id:"fair-share",area:"numbers",template:"fairshare",title:"Shares things out fairly",activity:"Fair share picnic",older:"Fair share café",why:"Treats in a basket are dealt onto friends’ plates until everyone has the same, then the bell rings to eat. A friend with fewer says so. Ages 3–5 share between two, 5–8 between up to three, and 8–12 also meet leftovers, which go to the birds.",how:"Deal out loud: “One for you, one for you…” Count each plate together before ringing the bell.",away:"Share real snacks, toys or cards fairly between family members and count them.",evidence:"Number skills grow with clear teaching and lots of practice with real things (Building Blocks, What Works Clearinghouse). Sharing out by dealing is an early way into division.",targets:["2","4","6"],bands:{"5-8":["6","8","9","10","12"],"8-12":["7","9","10","11","13","14"]}}),B({id:"monster-maker",area:"words",template:"monster",title:"Follows describing words",activity:"Monster workshop",why:"An order card describes a monster (“a green monster with three eyes and no horns”). The child builds it from parts and wakes it up; the monster checks itself and says which part does not match the order. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, including “no”.",how:"Read the order together and point to each word as the part goes on. Let the child make up an order for you, too.",away:"Play “draw what I say” with paper and pens, or build a toy from a spoken description.",evidence:"Teaching word meanings directly and using them in play helps vocabulary (Marulis & Neuman, 2010). Following describing words is part of everyday language understanding.",targets:["colour","eyes","legs","horns","mouth","hat"]}),B({id:"rhyme-pond",area:"read",template:"frogs",title:"Hears and finds rhyming words",activity:"Rhyme pond",older:"Rhyme lyrics",why:"Frogs whose words rhyme with the big lily pad’s word hop on; a frog that does not rhyme stays on the bank, and the game says why. Ages 3–5 hear and see pictures, 5–8 see a word family in print (cat, hat, mat), and 8–12 meet rhymes spelled differently (bear, chair, hair) and look-alikes that do not rhyme (bear, ear). At 8–12 the game is a friend’s song (Rhyme lyrics): rhyming word cards become the next lines, and the friend sings the finished verse.",how:"Say the words aloud slowly and stretch the ends: “c-at, h-at”. With voice off, read each frog’s word aloud.",away:"Play rhyming games in the car or at bedtime: “I spy something that rhymes with hat.”",evidence:"Phonological awareness, including rhyme, supports early reading when it is taught clearly and linked to letters (National Reading Panel). The app records taps, not reading skill.",targets:["cat","star","cake","goat","frog","bee"],bands:{"5-8":["hat","sun","sock","ring","moon","bed"],"8-12":["bear","kite","shoe","toast","house","tree"]}}),B({id:"garden-robot",area:"think",template:"robot",title:"Plans a sequence of steps",activity:"Garden robot",why:"The child plans the robot’s way to a thirsty plant with arrow cards, then presses Go. The robot follows the plan exactly and leaves a trail, so a wrong arrow shows where the plan went wrong. Ages 3–5 plan a straight line, 5–8 turn a corner, 8–12 go round rocks.",how:"Before pressing Go, trace the plan together with a finger: “Up, up, right…” After a bump, ask which arrow went wrong.",away:"Play “robot” at home: the child gives step-by-step directions to a grown-up who follows them exactly.",evidence:"Planning step by step and checking a plan are parts of executive function. Programming toys are popular in classrooms, but there is little controlled research on them for children with additional needs, so use this as a fun way to talk about plans.",targets:["a","b","c","d"],bands:{"5-8":["e","f","g","h"],"8-12":["i","j","k","l"]}}),B({id:"window-mosaic",area:"focus",template:"mosaic",title:"Copies a pattern carefully",activity:"Window mosaic",why:"The child copies a small coloured card into a big window, square by square, then lets the sun in: squares that do not match are marked. Every colour also has its own shape. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, and 8–12 4 × 4.",how:"Encourage checking row by row: “Look at the card, then the window.” Praise careful checking more than speed; there is no timer.",away:"Copy simple bead, block or sticker patterns from a picture.",evidence:"Copying and checking a pattern practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015).",targets:["stripes","checks","diagonal","frame","cross"]}));qe.push(B({id:"snail-race",area:"numbers",template:"snail",title:"Counts on along a number line",activity:"Snail race",trials:2,why:"A snail races along a straight, numbered track to the lettuce. The child spins, then moves the snail square by square while counting on (or taps where it lands). Ages 3–5 race to 10, 5–8 to 20. Ages 8–12 race along an empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of one, then stops where the snail lands.",how:"Count out loud together as the snail moves: “4… 5, 6!” For older children ask: “How many tens in 34? And ones?”",away:"Play a simple board game with numbered squares in a line, and say the numbers as the counter moves.",evidence:"Playing a straight, numbered board game improved young children’s number sense, counting and number reading in randomised trials (Siegler & Ramani, 2009; rated by the What Works Clearinghouse), though not every outcome improved in every study. The empty number line is a well-tested model for adding and subtracting to 100 (Klein, Beishuizen & Treffers, 1998).",targets:["a","b","c"]}),B({id:"word-chain",area:"read",template:"wordchain",title:"Changes one sound to make a new word",activity:"Wizard word chain",why:"The wizard turns one thing into another by changing one sound: cat → hat → mat. The child sees the next picture, finds which sound changes and puts the new letter in its place; only then does the picture change. Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add or take away a magic e and change vowel spellings (ai, oa).",how:"Say both words slowly together: “c-a-t… h-a-t. Which sound changed?” Point to each letter as you say it.",away:"Make word chains with magnetic letters on the fridge: change one letter and read the new word.",evidence:"Changing one letter at a time and reading the new word is the heart of Word Building, which improved decoding for children with poor reading skills in a randomised trial (McCandliss et al., 2003). Systematic phonics teaching is well supported (National Reading Panel). A game is practice; it does not replace teaching.",targets:["cat","pan","hen","pin"],bands:{"5-8":["bus","pen","ship","log","net"],"8-12":["tap","cub","not","pail","coat"]}}),B({id:"puppet-show",area:"talk",template:"puppets",title:"Builds sentences that say who did what",activity:"Puppet show",why:"A picture shows what happened (the dog chases the cat). The child builds the sentence from cards in coloured places: orange for who does it, green for the doing word, blue for who it happens to. Then the puppets act out exactly that sentence, so swapping the animals makes the cat chase the dog. Ages 3–5 build “who + doing”, 5–8 “who + doing + who”, and 8–12 also passives (“The cat is chased by the dog”).",how:"Point to each colour as you read the sentence. If the puppets do the wrong thing, ask: “Who is chasing in the picture? Which place is for the one who does it?”",away:"Act out sentences with toys: “The bear tickles the duck.” Then swap: “The duck tickles the bear!”",evidence:"Colour-and-shape coding of sentence parts has helped children with developmental language disorder understand and use sentences, including passives, in small trials, mostly by the approach’s developers (reviewed by Balthazar, Ebbels & Zwitserlood, 2020). This game borrows the visual idea; it is not that therapy.",targets:["sleeps","jumps","dances","sings"],bands:{"5-8":["chases","pushes","tickles","hugs","splashes","washes"],"8-12":["chases","pushes","tickles","hugs","splashes","washes"]}}),B({id:"teddy-look",area:"feel",template:"teddylook",title:"Works out what someone else knows and thinks",activity:"Where will Teddy look?",older:"Where will they look?",why:"Teddy put his toy in a box and went out. The child moves the toy, then puts Teddy’s thought bubble where Teddy will look first. Teddy looks where HE thinks it is: if he did not see the move, he looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the window, and then he knows. At 8–12 the toy moves twice and Teddy sees only the first move.",how:"Ask: “Did Teddy see? What does Teddy think?” Point to the thought bubble: “This is what is in Teddy’s head.”",away:"Play hide-and-seek with a toy: “Daddy was not here when we moved it. Where will he look?”",evidence:"Drawing thoughts as thought bubbles helped autistic children pass false-belief tasks in small studies (Wellman et al., 2002). A Cochrane review found that theory-of-mind skills can be taught, but there is little evidence that they carry over to everyday life, so use the same words in real situations.",targets:["away","peek"],bands:{"5-8":["away","peek"],"8-12":["twice","away","peek"]}}),B({id:"brave-steps",area:"calm",template:"brave",title:"Plans small brave steps to face a fear",activity:"Brave steps",why:"A friend is scared of something (dogs, the dark, the loud hand dryer…). The child builds a brave ladder from the smallest step at the bottom to the biggest at the top. Then the friend climbs: on each rung the child helps them stay and breathe until the worry meter goes down, then moves them up. Ages 3–5 build three rungs, 5–8 four, 8–12 five.",how:"Talk about how the worry gets smaller when we stay a little while. Ask: “What would a small first step be for you?” Never push a child up their own ladder: they choose the pace.",away:"If a child has a fear, make a ladder together on paper, with the child choosing the steps. For strong fears, ask a professional for help.",evidence:"Facing a fear in small planned steps (graded exposure) is the active part of CBT for anxiety; in programmes adapted for autistic children, such as Facing Your Fears, more exposure work went with bigger reductions in anxiety. This game only models the idea with a story; it is not treatment.",targets:["dog","dark","water","food"],bands:{"5-8":["dog","dark","dryer","water","food"],"8-12":["dryer","class","dog","dark","food"]}}),B({id:"switch-sort",area:"think",template:"sorter",title:"Switches rules when the sign changes",activity:"Post office switch",why:"Parcels have a colour and a shape. The sign says how to sort them into the mail bags: by colour or by shape. When the bell rings the sign changes, and the child has to switch rules (a red moon goes to the red bag by colour, but to the moon bag by shape). Ages 3–5 switch once, 5–8 twice; 8–12 follow two rules at once: gold-bordered parcels by shape, the others by colour.",how:"When the sign changes, pause and say the new rule out loud together before posting.",away:"Sort socks or toys one way, then say “Now let’s sort them a different way!”",evidence:"This is the Dimensional Change Card Sort, a classic task for flexible thinking (Zelazo, 2006). Reviews found that practising thinking skills with steadily growing challenge helps, but gains in one game may not carry over to other tasks (Diamond & Lee, 2011).",targets:["colour","shape"]}),B({id:"word-web",area:"words",template:"wordweb",title:"Knows what words mean: group, place, use, parts",activity:"Spider’s word web",why:"A word sits in the middle of a spider’s web. On each thread the child puts what we know about it: its group, what you do with it, where you find it, what it has. A card that does not fit is explained (“Can you ride in a banana? Not really!”). When the web is done, the spider says everything the child found. Ages 3–5 fill two threads, 5–8 three, 8–12 four, including the first sound.",how:"When the web is done, say the whole description together. Then try it with a real object in the room.",away:"Play “What do we know about…?” with things at home: group, where it lives, what we do with it, what it has.",evidence:"Building webs of meaning around words (semantic features and categories) helped children and young people with word-finding difficulties in a randomised trial (Ebbels et al., 2012) and a group study (Best et al., 2021); gains were on the practised words and did not always spread to everyday talk.",targets:["apple","car","duck","ball","bed"],bands:{"5-8":["banana","coat","chair","bus","spoon"],"8-12":["shoe","spoon","duck","chair","car"]}}),B({id:"light-toys",area:"focus",template:"lights",title:"Stops and checks before acting",activity:"Traffic light toys",older:"Traffic light workshop",why:"Teddy asks for a toy to be tidied away (“Put the car on the top shelf”). A traffic light says what to do: green means do it, red means stop and keep still, and for 8–12 purple means do the opposite (top ↔ bottom, box ↔ mat). There is no clock: the skill is stopping to check the light before moving.",how:"Before each move, ask: “What colour is the light?” Praise stopping on red as much as moving on green.",away:"Play Red light, green light (and purple light: do the opposite!) when walking or tidying up.",evidence:"Red Light, Purple Light circle-time games, with rules that change and get harder, improved preschool children’s self-regulation in a randomised trial (Tominey & McClelland, 2011); a later trial found gains in the same direction that were not statistically significant (McClelland et al., 2019). Results in a game may not show in class.",targets:["a","b","c"]}),B({id:"barrier-build",area:"talk",template:"barrier",title:"Tells and listens so we build the same thing",activity:"Barrier Builders",why:"A barrier game for one phone and a handful of real blocks. The child sees a model of 2–4 blocks that the grown-up cannot see, and tells them how to build it: by pointing to the pictures, using the talking board or their own communication device, signing or speaking. Then they compare, and swap: the grown-up builds a second model behind the barrier and tells, and the child builds it on the screen. The child is the expert, so a building that does not match is a real reason to say more (“the red one goes on top”), not a mistake. Ages 3–5 use two blocks, 5–8 three, 8–12 up to four. The second turn is “Which one did you mean?”: Teddy, behind the barrier, has two red blocks, a long one and a short one, so “red” is not enough. He asks “The long one or the short one?”, the child adds the detail in their usual way (the board, pointing at one, dragging it, saying or signing it), and Teddy builds exactly what he understood. The turn ends when the two towers match.",how:"Stand a book or box lid between you, both with the same blocks. Build exactly what you understood, even if you can guess what was meant, then compare together. If they differ, ask “What is different?” and let the child tell you what to change. When it is your turn to tell, use the same few words: the colour, “on top”, “next to”. In the “Which one did you mean?” turn you can be Teddy’s voice: ask “The long one or the short one?” and wait. If your child says or signs the answer, tap the word for them.",away:"Play it anywhere with two sets of the same things: blocks, cups, pasta shapes or toy cars. Take turns being the one who tells.",evidence:"Barrier games are a long-standing speech and language therapy activity for practising describing and asking for more information (referential communication). We know of no strong trial evidence for barrier games on their own, and a description that works in the game may not carry over to everyday talk. The app only sees taps: whether the child’s message was clear is for the grown-up to judge. The “Which one did you mean?” turn practises adding a detail when a listener asks. Conversation and repair work like this is part of broader social communication interventions, which have some trial evidence (the Social Communication Intervention Project, Adams et al., 2012, with mixed results). The evidence for this exact game is indirect.",targets:["tower","row","mixed","which"],trials:3}),B({id:"something-missing",area:"talk",template:"missing",title:"Solves a problem: asks for it, finds another way, asks for help or says “finished”",activity:"Something’s Missing",why:"Everything is ready to paint, but the brush is missing (or the watering can, when the plants need water). The child decides what to do: ask for it (“Brush, please”), find another way (the sponge on the table, or a cup), or ask for help (Teddy comes and they look for it together). They can also say they are finished, and that is respected. Then they paint the picture or water the plants with what they chose, and the picture shows it: a brush makes strokes and a sponge makes prints. Every answer is a good one. Ages 3–5 have two parts to paint or water, older children three.",how:"Let the child choose, and wait before helping. Asking, finding another way and asking for help all count. Afterwards, name what they did: “You asked for the brush!” or “You found another way!” If they say “finished”, accept it: saying no is communicating too. You can see which way they chose in Progress.",away:"Then offer the same chance with real art materials: paint and paper with the brush left out, and a sponge nearby. Wait. Asking for the brush, using the sponge, asking for help or saying “finished” all count. The same works at snack time: a yoghurt without a spoon.",evidence:"Setting up a small, friendly problem, such as a missing item, is a common way for speech and language therapists and AAC practitioners to give a child a reason to communicate. It is often called a communication temptation. We know of no trial of this game. The app does not judge which answer is better. It records which way the child chose, not whether they understood or would do the same in real life.",targets:["paint","water"],trials:2}),B({id:"enough-for-everyone",area:"numbers",template:"enough",title:"Gives one to each person (one-to-one)",activity:"Make Enough for Everyone",why:"Snack time. Teddy shows first: one cup for each person at his table. Then the child sets the next table, one cup for each person sitting there (an empty chair gets none), and checks: “Does everyone have one?” Anyone still without one says so. Only then does another person sit down, and they need one too. Each turn uses a new thing: cups, then plates, then spoons. Ages 3–5 start with two people, 5–8 with three, 8–12 with four; ages 8–12 count first and take that many from the cupboard. This is an early, simpler step before Fair share picnic.",how:"Show it first with real cups: “One for you, one for you.” Point to each person as the cup goes down. Then let the child do the next table, and ask: “Does everyone have one?” Repeat with real cups at lunch.",away:"At lunch or snack, let the child give out the cups (or plates, or spoons): one for each person at the table. When someone new sits down, ask: “Does everyone have one?”",evidence:"One-to-one correspondence (matching one thing to each person) is an early number skill. For pupils who find maths hard, reviews support explicit teaching: the adult models first, then small steps with real objects, then a new example after practice (What Works Clearinghouse practice guide on assisting students struggling with mathematics). We know of no trial of this game. The app records taps and checks; it cannot tell whether the child can do this at a real table.",targets:["cup","plate","spoon"],trials:3}));qe.push(...Ji);var Sm=["word-files"],Pc=e=>(e==null?void 0:e.id)==="read"||(e==null?void 0:e.area)==="read"||Sm.includes(e==null?void 0:e.id),Ye=e=>Le()||!Pc(e);y(Et,["name"]);y(qe,["title","activity","older","why","how","away","evidence"],{skip:e=>e.template&&Pc(e)});var X=e=>qe.find(t=>t.id===e),Lt=(e,t)=>e!=null&&e.older&&ne(t)==="8-12"?e.older:(e==null?void 0:e.activity)||"",qo=["know-things","sort-groups","ask-want","routines"];function on(e,t){let a=(t==null?void 0:t.taught)||[],o=i=>[...String(i)].every(n=>a.includes(n));return e.id==="letters"||e.id==="first-sounds"?i=>a.includes(i):e.id==="sound-boxes"?i=>xt[i]?o(xt[i].join("")):o(i):e.id==="build-words"||e.id==="word-detective"?o:null}function rn(e,t,a){var i;let o=on(e,a);return o&&((i=t==null?void 0:t.targets)!=null&&i.length)?t.targets.filter(n=>!o(n)):[]}function pe(e,t,a){var o,i;if(!Ye(e))return[];if((o=t==null?void 0:t.targets)!=null&&o.length){let n=on(e,a);return n?t.targets.filter(n):t.targets}return(i=e.bands)!=null&&i[ne(a)]?e.bands[ne(a)]:e.id==="letters"?e.letters.filter(n=>a.taught.includes(n)):e.id==="first-sounds"?Object.keys(ca).filter(n=>a.taught.includes(n)):e.id==="sound-boxes"?Object.keys(xt).filter(n=>xt[n].join("").split("").every(s=>a.taught.includes(s))):e.id==="build-words"?e.words.filter(n=>[...n].every(s=>a.taught.includes(s))):e.id==="word-detective"?e.targets.filter(n=>[...n].every(s=>a.taught.includes(s))&&(n.length===3||ne(a)==="8-12")):e.targets}var nn="spotmatch-next-v1",sn="spotmatch-next-media-v1",Es=3e3;function Mm(){return{name:"",age:"",band:"",access:"touch",voice:!1,voiceChosen:!1,rate:.95,talk:"short",sounds:!0,voiceName:"",calm:!1,big:!1,slow:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,lang:"",setUp:!1}}function Oc(){return{version:1,child:Mm(),goals:qo.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{},home:{saved:[],done:{}}}}var Fr=()=>globalThis.AppStorage;function Hc(e){var t;try{let a=(t=Fr())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function ln(e,t){var a;try{(a=Fr())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Wc(e){var a,o,i,n,s;let t=Oc();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...[.85,.9].includes((a=e.child)==null?void 0:a.rate)?{rate:.95}:{},...(o=e.child)!=null&&o.voiceChosen?{}:{voice:!1},...String((i=e.child)==null?void 0:i.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(d=>d&&typeof d.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-Es):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{},home:{saved:Array.isArray((n=e.home)==null?void 0:n.saved)?e.home.saved.filter(d=>typeof d=="string"):[],done:(s=e.home)!=null&&s.done&&typeof e.home.done=="object"?e.home.done:{}}}}var jt=Wc(Hc(nn)),$a=Hc(sn)||{},Rs=new Set,Bs=!1,W=()=>jt,At=()=>$a;function se(e){e(jt),jt.trials.length>Es&&(jt.trials=jt.trials.slice(-Es)),Bs||(Bs=!0,queueMicrotask(()=>{Bs=!1,ln(nn,jt);for(let t of Rs)t(jt)}))}function Dr(e,t){t?$a[e]=t:delete $a[e],ln(sn,$a)}function Bc(){var t,a;jt=Oc(),$a={};let e=!1;try{e=((a=(t=Fr())==null?void 0:t.clearAll)==null?void 0:a.call(t))??!1}catch{}for(let o of Rs)o(jt);return e}function Ec(){var e,t;return((t=(e=Fr())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var Rc=()=>JSON.stringify({app:"spot-and-match-next",version:2,exported:new Date().toISOString(),state:jt,media:$a},null,2);function Qc(e){var p,h;let t;try{t=JSON.parse(e)}catch{throw Error(r("This file is not a Spot & Match practice file."))}let a=t==null?void 0:t.state,o=t==null?void 0:t.media,i=(t==null?void 0:t.app)==="spot-and-match"&&(t==null?void 0:t.schemaVersion)===1;if(i){let f=(p=t.data)==null?void 0:p["spotmatch-next-v1"];if(typeof f!="string")throw Error(r("This device backup has no practice from the play app. Restore it in the classic library: My practice → Keep your practice safe."));try{a=JSON.parse(f);let u=t.data["spotmatch-next-media-v1"];o=typeof u=="string"?JSON.parse(u):null}catch{throw Error(r("This file is not a Spot & Match practice file."))}}else if((t==null?void 0:t.app)!=="spot-and-match-next")throw Error(r("This file is not a Spot & Match practice file."));let n=Wc(a);if(!a||n.version!==1)throw Error(r("This file is not a Spot & Match practice file."));let s=(h=Fr())==null?void 0:h.valid;if(s&&!s(nn,JSON.stringify(n)))throw Error(r("This practice file could not be read."));let d=0,c=!1;if(o&&typeof o=="object"&&!Array.isArray(o)){let f={...$a,...o};!s||s(sn,JSON.stringify(f))?(d=Object.keys(o).length,$a=f,ln(sn,$a)):c=!0}jt=n,ln(nn,jt);for(let f of Rs)f(jt);return{media:d,mediaSkipped:c,device:i}}var fe=null,oe=null;function Dc(e){fe=e,Kt=document.getElementById("live"),Kt||(Kt=document.createElement("div"),Kt.id="live",Kt.className="visually-hidden",Kt.setAttribute("aria-live","polite"),Kt.setAttribute("aria-atomic","true"),fe.after(Kt)),fe.addEventListener("click",Cm),fe.addEventListener("pointerdown",Hm),document.addEventListener("keydown",Fm,!0),fe.addEventListener("change",Pm),fe.addEventListener("pointerover",Dm),fe.addEventListener("pointerout",Ym),document.addEventListener("pointerdown",()=>Gs=!0,!0),document.addEventListener("pointerup",Fc,!0),document.addEventListener("pointercancel",Fc,!0)}function Rt(e){var t;(t=oe==null?void 0:oe.unmount)==null||t.call(oe),Kc(),oe=e,H(!0)}function H(e=!1){var s,d,c,p,h,f;if(!oe||!fe)return;if(Ds&&!e)return Om();Ys++;let t=document.activeElement,a=!e&&t&&fe.contains(t)?Nm(t):null,o=e?null:(s=fe.querySelector(".stage"))==null?void 0:s.scrollTop,i=e?null:Am(),n=e?null:zm();if(fe.innerHTML=String(oe.render()),Im(i),n&&Lm(n),o){let u=fe.querySelector(".stage");u&&(u.scrollTop=o)}if(Vm(),oe.title&&(document.title=oe.title+" · Spot & Match"),a){let u=(d=oe.focusPrefer)==null?void 0:d.call(oe),g=u&&Qs(fe,u)||Qs(fe,a)||Qs(fe,(c=oe.focusLost)==null?void 0:c.call(oe));g==null||g.focus({preventScroll:!0})}else e&&(window.scrollTo(0,0),(h=(p=fe.querySelector("[autofocus], h1"))==null?void 0:p.focus)==null||h.call(p,{preventScroll:!0}));(f=oe.mounted)==null||f.call(oe,fe),Em()}var Kt=null,Yr=[],qc=0,Yc='[aria-live]:not([aria-live="off"]), [role="status"], [role="alert"], [data-quiet]';function Vc(e){let t="",a=o=>{for(let i of o.childNodes)if(i.nodeType===3)t+=i.nodeValue;else if(i.nodeType===1&&i.getAttribute("aria-hidden")!=="true"){let n=i.getAttribute("aria-label")??(i.matches("img")?i.alt:null);n!=null?t+=" "+n+" ":a(i)}};return a(e),t.replace(/\s+/g," ").trim()}function zm(){let e=new Map;for(let t of fe.querySelectorAll(Yc)){if(t.closest('[hidden], [aria-hidden="true"]'))continue;let a=(t.classList[0]||t.tagName)+"|"+(t.getAttribute("role")||"");e.set(a,[...e.get(a)||[],Vc(t)])}return e}function Lm(e){var a;let t=new Map;for(let o of fe.querySelectorAll(Yc)){if(o.closest('[hidden], [aria-hidden="true"]'))continue;let i=(o.classList[0]||o.tagName)+"|"+(o.getAttribute("role")||""),n=t.get(i)||0,s=Vc(o);if(t.set(i,n+1),!s||((a=e.get(i))==null?void 0:a[n])===s)continue;dn(s,!!o.closest("footer"));let d=o.getAttribute("aria-live");o.setAttribute("aria-live","off"),o.dataset.quiet="",setTimeout(()=>{d?o.setAttribute("aria-live",d):o.removeAttribute("aria-live"),delete o.dataset.quiet},1e3)}}function dn(e,t=!1){e=String(e||"").replace(/\s+/g," ").trim(),!(!e||!Kt)&&(Yr.some(a=>a.text===e)||Yr.push({text:e,last:t}),clearTimeout(qc),Kt.textContent="",qc=setTimeout(()=>{let a=[...Yr.filter(i=>!i.last),...Yr.filter(i=>i.last)].map(i=>i.text),o=a.map(i=>i.toLowerCase());Kt.textContent=a.filter((i,n)=>!o.some((s,d)=>d!==n&&s.includes(o[n]))).join(" "),Yr=[]},150))}var jm=/^(nope|splash|wobble|help-wobble|drum-hit|music-jump|note-up|burst|spin|rh-|halo|ripple|t-|pup-)/,Fs=[];function Zc(e){var i;let t=(i=e.effect)==null?void 0:i.target;if(!t||!fe.contains(t))return null;let a="";for(let n=t;n&&n!==fe;n=n.parentElement){let s=0;for(let d=n.previousElementSibling;d;d=d.previousElementSibling)s++;a=s+">"+a}let o=t.getAttribute("data-arg")??t.getAttribute("aria-label")??"";return[a,t.getAttribute("class"),e.effect.pseudoElement||"",e.animationName,o].join("|")}function Am(){let e=new Map;for(let t of Fs){let a=Zc(t);a&&t.currentTime!==null&&e.set(a,t.currentTime)}return e}function Im(e){if(Fs=fe.getAnimations?fe.getAnimations({subtree:!0}).filter(t=>t.animationName&&!jm.test(t.animationName)):[],!!(e!=null&&e.size))for(let t of Fs){let a=e.get(Zc(t));a!==void 0&&(t.currentTime=a)}}function Qs(e,t){return t&&[...e.querySelectorAll(t)].find(a=>a.tabIndex>=0&&!a.disabled)||null}function Nm(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var Fo=null;function Cm(e){var o;if(Fo!==null){let i=e.detail>0&&e.timeStamp-Fo<400;if(Fo=null,i){e.preventDefault();return}}let t=e.target.closest("[data-act]");if(!t||!fe.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(o=oe==null?void 0:oe.on)==null?void 0:o[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function Pm(e){var i,n,s,d;let t=e.target.closest("[data-change]");if(!t||!fe.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;if(!(t.tagName==="TEXTAREA"||t.tagName==="INPUT"&&!/^(checkbox|radio|file|range)$/.test(t.type)))return(n=(i=oe==null?void 0:oe.on)==null?void 0:i[t.dataset.change])==null?void 0:n.call(i,a,t,e);Ds=!0;try{(d=(s=oe==null?void 0:oe.on)==null?void 0:s[t.dataset.change])==null||d.call(s,a,t,e)}finally{Ds=!1}}var Ds=!1,qs=!1,Gs=!1,Ys=0;function Om(){if(qs)return;qs=!0;let e=Ys,t=()=>{qs=!1,Ys===e&&H()};Gs?Vs=()=>setTimeout(t,0):setTimeout(t,0)}var Vs=null,Fc=()=>{Gs=!1;let e=Vs;Vs=null,e==null||e()},le=null;function Hm(e){var a;let t=e.target.closest("[data-drag]");!t||!(oe!=null&&oe.drop)||t.disabled||e.button>0||(le={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",Gc),t.addEventListener("pointerup",Wm,{once:!0}),t.addEventListener("pointercancel",_c,{once:!0}))}function Gc(e){if(!le)return;let t=e.clientX-le.x,a=e.clientY-le.y;if(!le.ghost&&Math.hypot(t,a)<10)return;if(!le.ghost){let i=le.el.getBoundingClientRect();le.ghost=le.el.cloneNode(!0),le.ghost.classList.add("drag-ghost"),le.ghost.removeAttribute("data-act"),Object.assign(le.ghost.style,{width:i.width+"px",height:i.height+"px",left:i.left+"px",top:i.top+"px"}),document.body.append(le.ghost),le.el.classList.add("drag-source"),le.offset={x:le.x-i.left,y:le.y-i.top}}le.ghost.style.transform=`translate(${t}px, ${a}px)`;let o=Uc(e.clientX,e.clientY);Rr("[data-drop].drop-over",fe).forEach(i=>i!==o&&i.classList.remove("drop-over")),o==null||o.classList.add("drop-over")}function Uc(e,t){var o;le!=null&&le.ghost&&(le.ghost.style.visibility="hidden");let a=(o=document.elementFromPoint(e,t))==null?void 0:o.closest("[data-drop]");return le!=null&&le.ghost&&(le.ghost.style.visibility=""),a&&fe.contains(a)?a:null}function Wm(e){var i;if(!le)return;let t=!!le.ghost,a=t?Uc(e.clientX,e.clientY):null,o=le.el.dataset.drag;if(_c(),t){let n=Fo=e.timeStamp;setTimeout(()=>Fo===n&&(Fo=null),0),a&&((i=oe==null?void 0:oe.drop)==null||i.call(oe,o,a.dataset.drop,a))}}function _c(){var e;le&&(le.el.removeEventListener("pointermove",Gc),le.el.classList.remove("drag-source"),(e=le.ghost)==null||e.remove(),Rr(".drop-over",fe).forEach(t=>t.classList.remove("drop-over")),le=null)}var Do=null,Vr=-1,Bm=()=>Rr(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",fe).filter(e=>e.offsetParent!==null);function Em(){if(Kc(),W().child.access!=="switch"||!fe.querySelector(".scan-zone"))return;Vr=-1;let e=()=>{var a,o;let t=Bm();Rr(".scan-on",fe).forEach(i=>i.classList.remove("scan-on")),t.length&&(Vr=(Vr+1)%t.length,t[Vr].classList.add("scan-on"),(o=(a=t[Vr]).scrollIntoView)==null||o.call(a,{block:"nearest",inline:"nearest"}))};e(),Do=setInterval(e,W().child.slow?3e3:1800)}function Kc(){clearInterval(Do),Do=null}var Xc={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]},Rm='button:not([disabled]), [tabindex]:not([tabindex="-1"]), a[href]';function Qm(e,t,a){let[o,i]=Xc[t],n=p=>({x:p.left+p.width/2,y:p.top+p.height/2}),s=n(e.getBoundingClientRect()),d=null,c=1/0;for(let p of a.querySelectorAll(Rm)){if(p===e||p.contains(e)||p.closest('[inert], [aria-hidden="true"]'))continue;let h=p.getBoundingClientRect();if(!h.width||!h.height)continue;let f=n(h),u=(f.x-s.x)*o+(f.y-s.y)*i;if(u<=2)continue;let g=Math.abs((f.x-s.x)*i)+Math.abs((f.y-s.y)*o),m=u+2*g;m<c&&(d=p,c=m)}return d}function qm(e){var i;if(!Xc[e.key]||Do||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return!1;let t=document.activeElement,a=(i=t==null?void 0:t.closest)==null?void 0:i.call(t,".stage");if(!a||t.matches('input, textarea, select, [role="slider"]'))return!1;let o=Qm(t,e.key,a);return o?(e.preventDefault(),o.focus(),!0):!1}function Fm(e){var o,i;if(qm(e)||![" ","Enter"].includes(e.key))return;let t=(i=(o=e.target).closest)==null?void 0:i.call(o,'[role="button"][data-act]:not(button)');if(!Do&&t&&!e.repeat&&!e.target.matches("input, textarea, select")){e.preventDefault(),t.click();return}if(!Do)return;let a=fe.querySelector(".scan-on");a&&(e.preventDefault(),e.stopPropagation(),a.click())}var Zs=null;function Dm(e){if(W().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Zs),t.classList.add("dwell-on"),Zs=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},W().child.slow?2200:1300))}function Ym(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Zs)}function Vm(){let e=W().child,t=document.documentElement.dataset;t.access!==e.access&&(t.access=e.access),e.big?t.big="on":delete t.big}var A=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","kind-cafe","teddy-look","take-turns","catch-names","feelings","catch-clues","body-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","robo-chef","puppet-show","barrier-build","something-missing","ask-help","ask-more","know-food","know-things","kind-cafe"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","body-clues","brave-steps","ask-break","change-of-plan","calm-breathe","feelings","calm-choose","window-mosaic"]},offer:"These games help me notice how big my feelings are, calm my body, get ready when a plan changes and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","enough-for-everyone","snail-race","fair-share","number-track","count-5","patterns","count-10","garden-robot"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","monster-maker","word-web","ask-clarify","story-retell","tell-my-day","in-on-under","spy-clues","know-animals","robo-chef"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","rhyme-pond","word-chain","sound-boxes","letters","build-words","word-detective","monster-maker"]},offer:"These games help me hear each sound in a word, match it to letters, and read and use the word."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","garden-robot","switch-sort","watch-do","pack-bag","routines","enough-for-everyone","fair-share"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","window-mosaic","light-toys","spot-diff","remember-plan","star-grid","pairs","rhyme-pond"]},offer:"These games help me look carefully, listen and check my work."}],ae="#2e3a3f";function Zm(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,o])=>`<circle cx="${a}" cy="${o}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var _s={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},Gm={"5-8":{leo:["comic-chat","kind-cafe","teddy-look","market-stall","worry-jars","body-clues"],mia:["market-stall","robo-chef","puppet-show","barrier-build","something-missing","comic-chat","coin-shop","kind-cafe"],sam:["worry-jars","body-clues","brave-steps","ask-break","change-of-plan","comic-chat","build-plan","window-mosaic"],ava:["coin-shop","enough-for-everyone","snail-race","fair-share","treasure-map","build-plan","garden-robot"],noah:["treasure-map","monster-maker","word-web","ask-clarify","sound-bridge","tell-my-day","backpack-hunt","robo-chef"],zara:["sound-bridge","rhyme-pond","word-chain","word-detective","treasure-map","market-stall","monster-maker"],ben:["build-plan","garden-robot","switch-sort","backpack-hunt","coin-shop","enough-for-everyone","fair-share"],lily:["backpack-hunt","window-mosaic","light-toys","build-plan","treasure-map","rhyme-pond"]},"8-12":{leo:["group-chat","kind-cafe","teddy-look","lost-desk","thought-detective","body-clues"],mia:["lost-desk","robo-chef","puppet-show","barrier-build","something-missing","group-chat","party-budget","kind-cafe"],sam:["thought-detective","body-clues","brave-steps","change-of-plan","group-chat","day-planner","window-mosaic"],ava:["party-budget","fair-share","snail-race","day-planner","signal-scan","garden-robot"],noah:["word-files","monster-maker","word-web","word-lab","tell-my-day","lost-desk","robo-chef"],zara:["word-lab","rhyme-pond","word-chain","word-detective","word-files","signal-scan","monster-maker"],ben:["day-planner","garden-robot","switch-sort","signal-scan","party-budget","fair-share"],lily:["signal-scan","window-mosaic","light-toys","day-planner","word-lab","rhyme-pond"]}};y(A,["hello","gain","problem","offer","title"]);function Zr(e,t){var o;let a=(o=Gm[ne(t)])==null?void 0:o[e.id];return a?{title:e.course.title,goals:a}:e.course}var Gr=Object.keys(_s);function pn(e,t="happy"){let a=_s[t]||_s.happy,o=a.eyes||3.6,i=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${ae}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${ae}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${ae}" stroke-width="2.5"/>${Zm(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${o}" fill="${ae}"/><circle cx="81" cy="58" r="${o}" fill="${ae}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${ae}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${i}${a.extra||""}`}function cn(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var hn=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${ae}" stroke-width="2.5" stroke-linejoin="round"/>`,Um=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${ae}"/>`;function Us(e,t,a="",o){return`${Um(e)}${hn(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${pn(e,o)}${cn(e,t)}${a}`}function Qt(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${ae}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${ae}"/></g><circle cx="112" cy="186" r="6" fill="${ae}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${ae}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${ae}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${ae}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${ae}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${ae}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${ae}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${ae}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${ae}"/><circle cx="122" cy="187" r="5" fill="${ae}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${ae}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${ae}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${ae}"/></g>`;default:return""}}var fn={"3-5":{lift:0,head:1,size:.8},"5-8":{lift:12,head:.91,size:.9},"8-12":{lift:26,head:.82,size:1}},_m=(e,t)=>t===1?e:`<g class="kid-head" transform="translate(70 90) scale(${t}) translate(-70 -90)">${e}</g>`;function Q(e,t="happy",a="",o=""){let i=fn[o];if(i)return Km(e,t,a,i,o);let n;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let s=e.extra==="spinner"?"":e.extra==="cane"?Qt(e).slice(Qt(e).indexOf("<g fill")):Qt(e);n=`${Us(e,"hold","",t)}${s}`}else e.extra==="wheelchair"?n=`${Qt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${ae}"/>${hn(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${pn(e,t)}${cn(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?n=Us(e,"hold",Qt(e),t):n=`${Us(e,"wave","",t)}${Qt(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${n}</svg>`}function Km(e,t,a,{lift:o,head:i,size:n},s){let d=a==="hold"&&e.extra!=="wheelchair",c=u=>_m(pn(e,t)+u,i),p=`<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>`,h;if(e.extra==="wheelchair"){let u=Math.round(o*.5);h=`${Qt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${ae}"/><path d="M46 ${96-u}Q70 ${86-u} 94 ${96-u}L98 140H42Z" fill="${e.shirt}" stroke="${ae}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-u})">${p}${c("")}${cn(e,a==="hold"?"hold":"wave")}</g>`}else{let u=`<rect x="50" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${ae}"/>`,g=["ear","glasses","hearing"].includes(e.extra)?Qt(e):e.extra==="cane"?Qt(e).slice(Qt(e).indexOf("<g fill")):"",m=!d&&e.extra==="spinner"?Qt(e):"",w=e.extra==="aac"?Qt(e):"",S=d||e.extra==="aac"?"hold":"wave",j="";!d&&e.extra==="walker"&&(j=`<path d="M18 ${124-o}V184M122 ${124-o}V184M18 ${124-o}H122M18 ${150-o/2}H32M108 ${150-o/2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${ae}"/><circle cx="122" cy="187" r="5" fill="${ae}"/>`),!d&&e.extra==="cane"&&(j=`<path class="kid-cane" d="M124 ${128-o}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128-o}L134 190" fill="none" stroke="${ae}" stroke-width="1" opacity=".35"/>`),h=`${u}<g class="kid-upper" transform="translate(0 ${-o})">${hn(e)}${p}${c(g)}${cn(e,S)}${w}${m}</g>${j}`}let f=n===1?h:`<g transform="translate(70 190) scale(${n}) translate(-70 -190)">${h}</g>`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t} kid-age-${s}"><ellipse cx="70" cy="194" rx="${Math.round(46*n)}" ry="5" fill="#2e3a3f" opacity=".12"/>${f}</svg>`}function Ur(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',o=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${ae}" stroke-width="2"/>`,i=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${ae}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${ae}"/>`,n=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${hn(e)}${o}${i}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${pn(e,t)}${n}</g></svg>`}function Qa(e,t="",a="kid-head-pic",o="happy"){let i=fn[t]||{lift:0,size:1},n=190-(190-(58-i.lift))*i.size;return Q(e,o,"",t).replace(/<svg viewBox="0 0 140 200" aria-hidden="true" class="/,`<svg viewBox="28 ${(n-38).toFixed(1)} 84 84" aria-hidden="true" class="${a} `)}var _r=null,Ks=0,Xm=e=>String(e).replace(/\u00ad/g,""),tp=e=>De()==="en"?"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim():"voice:"+De()+":"+String(e).toLowerCase().replace(/[^\p{L}\p{N} ]/gu,"").trim(),qa=tp;function va(){var e;Ks++;try{_r==null||_r.pause()}catch{}_r=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function Ce(e,{force:t=!1}={}){let a=W().child;if(e&&(e=Xm(e)),!e||!a.voice&&!t)return Promise.resolve();va();let o=At()[tp(e)];if(o)return new Promise(s=>{let d=new Audio(o);_r=d,d.onended=d.onerror=()=>s(),d.play().catch(()=>s())});let i=globalThis.speechSynthesis;if(!i||typeof SpeechSynthesisUtterance!="function")return Promise.resolve();let n=Ks;return Jm().then(()=>new Promise(s=>{if(n!==Ks)return s();let d=ap();if(!d)return s();let c=new SpeechSynthesisUtterance(String(e));c.voice=d,c.lang=d.lang,c.rate=a.rate||.95,c.pitch=1,c.volume=.9,c.onend=c.onerror=()=>s();try{i.speak(c)}catch{s()}setTimeout(s,9e3)}))}function Jm(){return gn().length?Promise.resolve():new Promise(e=>{var o,i;let t=()=>{var n,s;clearTimeout(a),(s=(n=globalThis.speechSynthesis)==null?void 0:n.removeEventListener)==null||s.call(n,"voiceschanged",t),e()},a=setTimeout(t,1500);try{(i=(o=globalThis.speechSynthesis)==null?void 0:o.addEventListener)==null||i.call(o,"voiceschanged",t)}catch{}})}var eb=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,tb=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,ab=/natural|neural|enhanced|premium|siri/i,ob=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function gn(){var t;if(!Ba())return[];let e=new RegExp("^"+De()+"([-_]|$)","i");try{return(((t=globalThis.speechSynthesis)==null?void 0:t.getVoices())||[]).filter(a=>a.localService===!0&&e.test(a.lang)&&!ob.test(a.name))}catch{return[]}}function Jc(e){let t=0;return eb.test(e.name)&&(t+=40),tb.test(e.name)&&(t-=100),ab.test(e.name)&&(t+=30),e.lang.replace("_","-").toLowerCase()===Qr().voice.toLowerCase()?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var no=null;function ap(e=W().child.voiceName){let t=gn();if(!t.length)return null;if(e){let a=t.find(o=>o.name===e);if(a)return a}return no&&t.includes(no)||(no=[...t].sort((a,o)=>Jc(o)-Jc(a))[0]),no}var op=()=>{var e;return((e=ap(""))==null?void 0:e.name)||""},un,ep;try{(ep=(un=globalThis.speechSynthesis)==null?void 0:un.addEventListener)==null||ep.call(un,"voiceschanged",()=>no=null)}catch{}Ki(()=>no=null);var rb=()=>{let e=De()==="en"?/^voice:(?![a-z]{2}:)/:new RegExp("^voice:"+De()+":");return Object.keys(At()).some(t=>e.test(t))},mn=()=>Ba()||rb(),Xs=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function rp(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],o=new MediaRecorder(t);o.ondataavailable=s=>a.push(s.data);let i=new Promise(s=>o.onstop=s);o.start(),setTimeout(()=>o.stop(),e*1e3),await i,t.getTracks().forEach(s=>s.stop());let n=new Blob(a,{type:o.mimeType||"audio/webm"});return new Promise(s=>{let d=new FileReader;d.onload=()=>s(d.result),d.readAsDataURL(n)})}var Xt=null,Kr=null;function ip(){if(Xt)return Xt.state==="suspended"&&Xt.resume().catch(()=>{}),Xt;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Xt=new e;let t=Xt.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,Kr=Xt.createGain(),Kr.gain.value=.9,Kr.connect(t).connect(Xt.destination),Xt.state==="suspended"&&Xt.resume().catch(()=>{}),Xt}function ib(){let e=ip();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{ib(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var Js=()=>!!W().child.sounds;function pa(e,t,a,{type:o="sine",gain:i=.3,dur:n=.5,partials:s=[],sweep:d=0}){let c=e.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(Kr),[[1,1],...s].forEach(([p,h])=>{let f=e.createOscillator(),u=e.createGain();f.type=o,f.frequency.setValueAtTime(t*p,a),d&&f.frequency.exponentialRampToValueAtTime(Math.max(30,t*p*d),a+n),u.gain.value=h,f.connect(u).connect(c),f.start(a),f.stop(a+n+.05)})}function nb(e,t,{dur:a=.12,gain:o=.25,freq:i=1800}={}){let n=Math.floor(e.sampleRate*a),s=e.createBuffer(1,n,e.sampleRate),d=s.getChannelData(0);for(let f=0;f<n;f++)d[f]=(Math.random()*2-1)*(1-f/n);let c=e.createBufferSource(),p=e.createBiquadFilter(),h=e.createGain();c.buffer=s,p.type="bandpass",p.frequency.value=i,h.gain.value=o,c.connect(p).connect(h).connect(Kr),c.start(t)}var sb={marimba:(e,t,a)=>pa(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>pa(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>pa(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>pa(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>pa(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>pa(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>pa(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>pa(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{pa(e,160,a,{gain:.7,dur:.35,sweep:.35}),nb(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>pa(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function Fa(e,t="marimba",a=.09){if(!Js())return;let o=ip();if(o)try{e.forEach((i,n)=>sb[t](o,i,o.currentTime+.02+n*a))}catch{}}var Yo=[262,294,330,392,440,523,587,659,784,880],$e={tap:()=>Fa([880],"flute"),right:()=>Fa([523,659,784],"marimba",.08),again:()=>Fa([392,330],"guitar",.12),token:()=>Fa([784,1047],"bell",.08),finish:()=>Fa([523,659,784,1047,1319],"marimba",.1),pop:()=>Fa([700+Math.random()*500],"flute"),note:(e,t="marimba")=>Fa([Yo[(e%Yo.length+Yo.length)%Yo.length]],t),instrument:(e,t)=>Fa([t],e)};var el=e=>new Promise(t=>setTimeout(t,e)),so=e=>el(e*(typeof window<"u"&&window.__pace>0&&window.__pace<1?window.__pace:1)),qt=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function T(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:o=>Math.floor(a()*o),pick:o=>o[Math.floor(a()*o.length)],shuffle(o){let i=[...o];for(let n=i.length-1;n>0;n--){let s=Math.floor(a()*(n+1));[i[n],i[s]]=[i[s],i[n]]}return i}}}var tl=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var np=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},lb=null,bn=()=>lb||(lb=new Map(np().objects.map(e=>[e.id,e]))),Vo=e=>bn().has(e),v=e=>{var t;return ao(e,(((t=bn().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," "))},Xr=e=>"photo:"+e,lo=e=>!!At()[Xr(e)];function M(e,{photo:t=!1,cls:a=""}={}){let o=t&&At()[Xr(e)];if(o)return l`<img class="pic photo ${a}" src="${o}" alt="${v(e)}" draggable="false" />`;let i=bn().get(e);return i?l`<img
    class="pic ${a}"
    src="${i.image}?v=${i.revision||1}"
    alt="${v(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:l`<span class="pic missing ${a}">${v(e)}</span>`}function ha(e){let t=bn().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function sp(e,t=40){let a=e.trim().toLowerCase();return a?np().objects.filter(o=>{var i;return o.label.toLowerCase().includes(a)||v(o.id).replace(/\u00ad/g,"").toLowerCase().includes(a)||((i=o.aliases)==null?void 0:i.some(n=>n.toLowerCase().includes(a)))}).slice(0,t).map(o=>o.id):[]}var db=(e,t)=>e.trials.reduce((a,o)=>o.g===t&&o.t>a?o.t:a,0);function al(e){let t=e.child.todayAdd;return t&&t.d===new Date().toDateString()&&Array.isArray(t.ids)?t.ids.filter(a=>X(a)):[]}function Jr(e){let t=ne(e.child);return e.goals.filter(a=>a.on&&X(a.id)&&(t==="3-5"||!qo.includes(a.id)||a.picked))}function ol(e){let t=ne(e.child),a=Math.max(1,e.child.activities||3),o=s=>pe(X(s.id),s,e.child).length>0,i=s=>s.map(d=>({e:d,last:db(e,d.id)})).sort((d,c)=>d.last-c.last).map(d=>d.e),n=Jr(e).filter(o);if(!n.length){let s=[];if(t!=="3-5"){let d=new Set(e.goals.filter(c=>!c.on).map(c=>c.id));s=en[t].filter(c=>!d.has(c)).map(c=>e.goals.find(p=>p.id===c)||{id:c,on:!0,targets:null,learned:[]})}s.length||(s=qo.map(d=>({id:d,on:!0,targets:null,learned:[]}))),n=s.filter(o)}n=i(n).slice(0,a);for(let s of al(e))if(!n.some(d=>d.id===s)){let d=e.goals.find(c=>c.id===s)||{id:s,on:!1,targets:null,learned:[]};o(d)&&n.push(d)}return n}function lp(e,t,a){return Ye(e)?pe(e,t,a).length?null:on(e,a)?I("needs more taught letters"):I("has nothing to practise yet"):I("is only in English for now")}function ei(e){return Jr(e).map(t=>({id:t.id,why:lp(X(t.id),t,e.child)})).filter(t=>t.why)}function cb(e,t,a){let o=(a==null?void 0:a.taught)||[],i=e.id==="sound-boxes"&&xt[t]?xt[t].join(""):String(t);return[...new Set([...i].filter(n=>!o.includes(n)))]}function dp(e,t){let a=X(t);if(!a)return{id:t,why:I("is not in this app")};let o=e.goals.find(d=>d.id===t),i=lp(a,o,e.child);if(!i)return null;if(!Ye(a))return{id:t,why:i,own:[],library:[]};let n=rn(a,o,e.child).map(d=>({w:d,need:cb(a,d,e.child)})),s=n.length?pe(a,{...o,targets:null},e.child):[];return{id:t,why:i,own:n,library:s}}var pb=Bt;function cp(e,t){return{...e,child:{...e.child,taught:[...pb]},goals:e.goals.map(a=>a.id===t?{...a,targets:null}:a)}}function Zo(e){let t=Jr(e);return t.length>0&&ei(e).length===t.length}function pp(e,t){let a=X(t),o=ne(e.child),i=n=>n.id!==t&&(!n.band||n.band===o)&&pe(n,e.goals.find(s=>s.id===n.id),e.child).length>0;return qe.find(n=>n.area===a.area&&i(n))||null}function hp(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:ol(e).map((a,o)=>({goalId:a.id,trials:X(a.id).trials,done:0,bag:[],seed:t+o*101}))}}function rl(e,t,a=Date.now()){let o=t.filter(n=>{let s=X(n),d=e.goals.find(c=>c.id===n);return s&&pe(s,d,e.child).length>0}),i=o.length?o:qo.slice(0,2);return{seed:a,index:0,reward:null,activities:i.map((n,s)=>({goalId:n,trials:X(n).trials,done:0,bag:[],seed:a+s*101}))}}function fp(e,t=Date.now()){let a=X(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function z(e,t,a,o,i,n=[]){let s=pe(a,t,e.child),d=((t==null?void 0:t.learned)||[]).filter(g=>s.includes(g)),c=s.filter(g=>!d.includes(g)),p=T(i+o*7),h=g=>e.trials.filter(m=>m.g===a.id&&m.x===g).length,f=o%3===2&&d.length?d:c.length?c:s;return p.shuffle(f.filter(g=>!n.includes(g))).sort((g,m)=>h(g)-h(m))[0]??p.pick(s)}var Be="#2e3a3f",yt="#c98f5e";function we({holding:e="",mood:t="happy",arms:a,legs:o,behind:i="",wear:n=""}={}){let s="#c98f5e",d="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${Be}" opacity=".12"/>${i}<circle cx="40" cy="30" r="15" fill="${s}" stroke="${Be}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${s}" stroke="${Be}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${d}"/><circle cx="100" cy="30" r="7" fill="${d}"/>${o??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${Be}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${Be}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${Be}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${Be}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${s}" stroke="${Be}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${d}"/><circle cx="58" cy="54" r="4" fill="${Be}"/><circle cx="82" cy="54" r="4" fill="${Be}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${Be}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${Be}" stroke-width="2.5" stroke-linecap="round"/>`}${n}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${s}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var ti=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${Be}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,up=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${Be}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${Be}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${Be}" stroke-width="3"/></svg>`,gp=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${Be}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${Be}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,mp='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',wn=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],bp=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${Be}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${Be}" stroke-width="2"/></svg>`,Go=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,de=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,P={find:de('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:de('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:de('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:de('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:de('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:de('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:de('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:de('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:de('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:de('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:de('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:de('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:de('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:de('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:de('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:de('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:de('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:de('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:de('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:de('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:de('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:de('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:de('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:de('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:de('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:de('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:de('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:de('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:de('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:de('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:de('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:de('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:de('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:de('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var hb=ti.replace('class="basket-art"','class="basket-art basket-back"'),wp={id:"find",icon:P.find,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag),d=T(i+o*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(o>1&&!t.child.calm?1:0)+E(t.child)),p=d.shuffle(pe(e,a,t.child).filter(h=>h!==s)).slice(0,c-1);return{target:s,items:d.shuffle([s,...p]),letter:e.variant==="letter",photoTurn:o%2===1,last:o>=(n.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?r("Everything is in the basket. Take the basket to the till to pay."):e.letter?r`Find the letter ${e.target}. ${e.target}, like ${an[e.target]}.`:r`Can you find the ${v(e.target)}?`,model:e=>e.phase==="pay"?r("Move the basket to the till."):e.letter?r`Here is the letter ${e.target}.`:r`Here is the ${v(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let o=s=>e.letter?l`<span class="letter-card">${s}</span>`:M(s,{photo:e.photoTurn}),i=e.letter?l`<b class="bubble-letter">${e.target}</b>`:t.level>=3?M(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"",n=s=>s===e.target&&(e.phase!=="find"||t.done);return l`<div class="shop">
      <div class="shop-shelf">
        ${b(bp)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((s,d)=>l`<div class="shop-row row-${d}">
              ${s.map(c=>l`<button
                    class="thing ${t.wrongId===c?"nope":""} ${n(c)?"bought":""}"
                    ${n(c)?"disabled":""}
                    data-act="pick"
                    data-arg="${c}"
                    data-drag="${c}"
                    aria-label="${e.letter?r("Letter ")+c:v(c)}"
                  >
                    ${o(c)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.phase==="pay"?l`<span class="speech-word">${r`Time to pay!`}</span>`:l`${e.letter?r("Letter"):l`<span class="speech-word">${v(e.target)}</span>`}
              ${i}`}
        </div>
        <div class="teddy-wrap">${b(we())}</div>
        ${e.phase==="pay"?l`<button class="till" data-act="pay" data-drop="till" aria-label="${r`The till: pay here`}">
              ${M("cash-register")}<b>${r`Till`}</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?b('data-drag="basket"'):""}
          aria-label="${r`Teddy's basket: ${a.bag.length} things`}"
        >
          ${b(hb)}${b(ti)}
          <div class="basket-items">
            ${a.bag.map(s=>l`<span class="in-basket"
                  >${e.letter?l`<span class="letter-card small">${s}</span>`:M(s)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,o){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?r`That is the letter ${a}. Find the letter ${e.target}.`:r`That is the ${v(a)}. Find the ${v(e.target)}.`,"wrong"):(o.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?r`Yes! The letter ${e.target}. That is everything!`:r`Yes! The ${v(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,o){if(e.phase==="pay")return e.phase="paid",t.sayNow=r`Beep! Teddy pays for ${o.bag.length} things.`,"right"}},drop(e,t,a,o,i){return a==="basket"?o==="till"?this.act.pay(e,t,null,i):void 0:o==="basket"?this.act.pick(e,t,a,i):void 0},praise:e=>e.phase==="paid"?r("Shopping done! Teddy says thank you for helping."):e.letter?r`Yes! The letter ${e.target}.`:r`Yes! The ${v(e.target)} goes in the basket.`};var il={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"};y(il,Object.keys(il));var xp=(e,t)=>{var a;return il[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},yp={id:"sort",icon:P.sort,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=pe(e,a,t.child);n.pair||(n.pair=s[Math.floor(i/101)%s.length]||"food|toys");let[d,c]=n.pair.split("|"),p=T(i+o*17),h=o%2?c:d,f=n.bins?Object.values(n.bins).flat():[],u=p.pick(e.groups[h].members.filter(g=>!f.includes(g)));return n.bins||(n.bins={[d]:[],[c]:[]}),{groups:[d,c],item:u,answer:h,answerName:xp(e,h),target:n.pair}},say:e=>r`Where does the ${v(e.item)} go?`,model:e=>r`The ${v(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,o){return l`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""} ${t.done?"bought":""}"
          ${t.done?"disabled":""}
          data-drag="item"
          data-act="hear"
          aria-label="${r`${v(e.item)}: tap a home for it`}"
        >
          ${M(e.item)}
        </button>
        <span class="thing-name">${v(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(i=>{let n=o.groups[i];return l`<button
            class="home"
            data-act="bin"
            data-arg="${i}"
            data-drop="${i}"
            aria-label="${r`Put it with ${n.name}`}"
          >
            <span class="home-pic">${M(n.home)}</span><b>${n.name}</b>
            <span class="home-items"
              >${(a.bins[i]||[]).map((s,d,c)=>l`<span
                    class="in-home ${t.done&&i===e.answer&&d===c.length-1?"new":""}"
                    >${M(s)}</span
                  >`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,o,i){return a!==e.answer?(t.wrongId=a,t.wrongSay=r`The ${v(e.item)} does not go with the ${xp(i,a)}. Where does it go?`,"wrong"):(o.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,o,i,n){return this.act.bin(e,t,o,i,n)},praise:e=>r`Yes! The ${v(e.item)} goes with the ${e.answerName}.`};var ue=(e,t="card")=>e?t==="gap"?l`disabled aria-hidden="true" data-kept="gap"`:l`disabled data-kept="card"`:"",ve=e=>e?l`<i class="kept-tick" aria-hidden="true">✓</i>`:"";var $p=["First","Next","Then","Last"];y($p,"*");var kp=(e,t)=>e===0?r("First"):e===t-1?r("Last"):$p[e]||r("Then"),vp={id:"sequence",icon:P.sequence,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*23),c=e.routines[s]||Object.values(e.routines)[0],p=c.steps,h=p.map((f,u)=>u);for(let f=0;f<6&&h.every((u,g)=>u===g);f++)h=d.shuffle(h);return{target:s,name:c.name||"",steps:p,order:h,placed:[]}},say:e=>r`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${kp(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return l`<div class="seq">
      ${e.name?l`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,i],n)=>{let s=e.placed.includes(n),d=n===e.placed.length;return l`<li
            class="slot ${s?"filled":""} ${d?"next":""}"
            ${d?l`data-drop="slot"`:""}
          >
            <span class="slot-word">${kp(n,a)}</span>
            ${s?l`${M(o)}<span class="card-words">${i}</span>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.map(o=>l`<button
              ${ue(e.placed.includes(o),"card")}
              class="seq-card ${t.wrongId===String(o)?"nope":""}"
              data-act="card"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${e.steps[o][1]}"
            >
              ${M(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span> ${ve(e.placed.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let o=Number(a);return o!==e.placed.length?(t.wrongId=a,t.wrongSay=e.placed.length?r`${e.steps[o][1]} comes later. What comes next?`:r`${e.steps[o][1]} comes later. What comes first?`,"wrong"):(e.placed.push(o),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>r`Yes! ${e.steps.map((t,a)=>a?Je(t[1]):t[1]).join(r(", then "))}.`};var Tp={id:"build",icon:P.build,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*29),c=[...s],p=t.child.calm?[]:d.shuffle(t.child.taught.filter(f=>!c.includes(f)&&Bt.includes(f))).slice(0,1),h=d.shuffle([...c.map((f,u)=>({l:f,i:u})),...p.map(f=>({l:f,i:-1}))]).map((f,u)=>({...f,k:u}));return{target:s,letters:c,tiles:h,placed:[],spoken:pe(e,a,t.child).length}},say:e=>e.placed.length?r`Next sound in ${e.target}?`:r`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?r`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return l`<div class="build">
      <div class="build-pic">${M(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,o)=>{let i=o<e.placed.length,n=o===e.placed.length;return l`<span
            class="lslot ${i?"filled":""} ${n?"next":""}"
            ${n?l`data-drop="slot"`:""}
            >${i?a:t.level>=3&&n?l`<i class="hint">${a}</i>`:""}</span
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
    </div>`},act:{tile(e,t,a){let o=e.tiles[Number(a)];if(o)return o.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=r`That says /${o.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(o.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>r`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var It={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}};y(It,"*");var fb='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',ub=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Sp={id:"place",icon:P.place,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i),d=T(i+o*31),c=pe(e,a,t.child).filter(p=>It[p]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),n.toys||(n.toys=d.shuffle(ub)),{target:s,spots:c,toy:n.toys[o%n.toys.length],at:null}},say:e=>r`Put the ${v(e.toy)} ${It[e.target].words}.`,model:e=>r`${It[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=l`<span class="toy-pic">${M(e.toy)}</span>`;return l`<div class="place">
      <div class="place-scene">
        ${b(gp)}
        ${e.at?l`<span
              class="placed"
              style="left:${It[e.at].toy[0]-It[e.at].toy[2]/2}%;bottom:${100-It[e.at].toy[1]}%;width:${It[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${b(fb)}
        ${e.spots.map(o=>{let[i,n,s,d]=It[o].box;return l`<button
            class="spot spot-${o} ${t.wrongId===o?"nope":""}"
            style="left:${i}%;top:${n}%;width:${s}%;height:${d}%"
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
              aria-label="${r`${v(e.toy)}: tap where it goes`}"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=r`That is ${It[a].words}. Put the ${v(e.toy)} ${It[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.spot(e,t,o)},praise:e=>r`Yes! The ${v(e.toy)} is ${It[e.target].words}.`};var Mp={id:"spy",icon:P.spy,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*37),c=t.child.calm?3:Math.min(wn.length,5+E(t.child)),p=d.shuffle([s,...d.shuffle(pe(e,a,t.child).filter(f=>f!==s&&e.clues[f])).slice(0,c-1)]),h=d.shuffle(wn.map((f,u)=>u)).slice(0,p.length);return{target:s,clue:e.clues[s]||r("is here"),things:p.map((f,u)=>({id:f,spot:wn[h[u]]})),found:!1}},say:e=>r`I spy something that ${e.clue}.`,model:e=>r`It is the ${v(e.target)}. The ${v(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return l`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>${r`I spy something that ${l`<b>${e.clue}</b>`}`}.</span>
        ${t.level>=3&&!e.found?l`<span class="clue-pic">${M(e.target)}</span>`:""}
        ${e.found?l`<span class="spy-answer"
              ><span class="clue-pic">${M(e.target)}</span><b>${v(e.target)}</b></span
            >`:""}
      </div>
      <div class="spy-room">
        ${b(mp)}
        ${e.things.map(({id:a,spot:o})=>{let i=o.w*1.3/600*100;return l`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${o.x/600*100-i/2}%;bottom:${100-o.y/380*100}%;width:${i}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${v(a)}"
          >
            ${M(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=r`That is the ${v(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,o){return o==="clue"?this.act.spy(e,t,a):void 0},praise:e=>r`Yes! The ${v(e.target)} is something that ${e.clue}.`};var ai=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',Pe={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}};y(Pe,"*");var Da={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"};y(Da,Object.keys(Da));var fa={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",again:"Teddy stopped. Ask for more blocks!",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",again:"Teddy stopped. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",again:"Teddy stopped. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}};y(fa,"*");var jp={id:"ask",icon:P.ask,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=t.child.calm,d=pe(e,a,t.child),c=T(i+o*41);if(e.variant==="more"){let g=d.filter(S=>fa[S]),m=g.length?g:Object.keys(fa);return{more:!0,target:m[(Math.floor(i/7)+o)%m.length],phase:"ask",count:0,need:s?3:5,strip:[]}}n.played||(n.played=[]);let p=d.filter(g=>Pe[g]),h=p.filter(g=>!n.played.includes(g)),f=s?Math.min(2,e.choices):e.choices,u=c.shuffle(h.length>=2?h:p).slice(0,f);return{more:!1,target:null,things:u,strip:[],phase:"ask",mixup:o===1&&!s&&u.length>1,room:[...n.played],last:o>=(n.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?fa[e.target].end:e.count?fa[e.target].again:fa[e.target].start:e.phase==="check"?r`Teddy gave you the ${v(e.given)}. Is that what you wanted?`:e.phase==="play"?Pe[e.target].go:r("Which toy do you want to play with? Ask Teddy with the board.")},model(e){return e.more?e.phase==="end"?`${fa[e.target].endTap}.`:r("More. I want more."):e.phase==="check"?r`If you wanted the ${v(e.asked)}, tap “No”.`:e.phase==="play"?Pe[e.target].taps?r`Tap the ${v(e.target)}.`:r`Move the ${v(e.target)} to the ${Da[Pe[e.target].spot]}.`:r`I want … ${v(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?Pe[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${Pe[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?xb(e):gb(e,t)},undo:e=>e.phase==="ask"&&e.strip.length?["clear"]:null,other:e=>!e.more&&e.phase==="ask"?["askOther"]:null,act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(o=>o.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},askOther(e,t){if(e.more||e.phase!=="ask")return;let a=Object.keys(Pe),o=a.filter(n=>!e.things.includes(n)),i=(e.others=(e.others||0)+1)*e.things.length;return e.things=e.things.map((n,s)=>o[(i+s)%o.length]),e.strip=e.strip.filter(n=>n.core),t.sayNow=r("Something else? Teddy brings other toys."),"step"},speak(e,t){var s;if(e.phase!=="ask")return;let a=e.strip.some(d=>d.core),o=(s=e.strip.find(d=>!d.core))==null?void 0:s.id,i=[a?e.more?r("more"):r("I want"):"",o?v(o):""].filter(Boolean).join(" "),n=i?`${i[0].toUpperCase()}${i.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${n} ${fa[e.target].end}`):t.sayNow=r`${n} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&o?(e.asked=o,e.mixup?(e.given=e.things.find(d=>d!==o),e.phase="check",t.sayNow=r`${n} Teddy gives you … the ${v(e.given)}?`,"step"):nl(e,t,o,r`${n} Here you are!`)):(t.sayNow=a?r`${n} … What do you want?`:r`${n} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,nl(e,t,e.asked,r`No, I want the ${v(e.asked)}. Oops! Sorry, here is the ${v(e.asked)}.`)},yes(e,t){if(e.phase==="check")return nl(e,t,e.given,r`Yes, the ${v(e.given)} is fine too. Here you are!`)},pickToy(e,t){if(!(e.phase!=="play"||Pe[e.target].taps))return e.held=!0,t.sayNow=r`Now tap the ${Da[Pe[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let o=Pe[e.target].spot;if(o)return a!==o?(t.sayNow=r`The ${v(e.target)} goes to the ${Da[o]}.`,"miss"):(e.phase="done",t.sayNow=Pe[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!Pe[e.target].taps))return e.beats++,e.beats>=Pe[e.target].taps?(e.phase="done",t.sayNow=Pe[e.target].done,"right"):(t.sayNow=r("Boom!"),"step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=fa[e.target].done,"right"}},drop(e,t,a,o){if(o==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&o!=="strip")return this.act.playAt(e,t,o)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return r`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?r`You told Teddy “No” and asked again. That fixed it!`:r`You asked for the ${v(e.target)}, and you played with it.`;return e.last?r`${t} Look at your playroom!`:t}};function nl(e,t,a,o){return e.target=a,e.phase="play",t.sayNow=`${o} ${Pe[a].go}`,"step"}function zp(e,t,a){let o=e.phase==="play"&&Pe[e.target].spot===t,i=l`${t==="teddy"?l`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${b(we())}</span>`:M(t)}${a.map(n=>l`<span class="room-toy ${n===e.target?"new":""} at-${t}">${M(n)}</span>`)}`;return o?l`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${Da[t]}"
      >
        ${i}
      </button>`:l`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${Da[t]}"
        >${i}</span
      >`}function gb(e,t){let a=e.phase==="done",o=[...e.room,...a?[e.target]:[]],i=new Set(o.map(d=>Pe[d].spot).filter(Boolean));e.phase==="play"&&Pe[e.target].spot&&i.add(Pe[e.target].spot),i.delete("teddy");let n=o.filter(d=>Pe[d].taps),s=e.things.filter(d=>d!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return l`<div class="ask want">
    <div class="ask-room" aria-label="${r`Playroom`}">
      <div class="ask-shelf" role="img" aria-label="${r`Teddy’s shelf: ${s.map(v).join(", ")}`}">
        ${s.map(d=>l`<span class="shelf-toy">${M(d)}</span>`)}
      </div>
      <div class="ask-floor">
        ${zp(e,"teddy",o.filter(d=>Pe[d].spot==="teddy"))}
        ${[...i].map(d=>zp(e,d,o.filter(c=>Pe[c].spot===d)))}
        ${n.length?l`<span class="room-spot spot-drum">${M("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${mb(e,t)}</div>
  </div>`}function mb(e,t){if(e.phase==="check")return l`<div class="ask-given">
        <span class="given-toy" aria-label="${r`Teddy gave you the ${v(e.given)}`}"
          >${M(e.given)}</span
        >
        <p>
          ${r`Teddy gave you the ${l`<b>${v(e.given)}</b>`}. You asked for the ${l`<b>${v(e.asked)}</b>`}.`}
        </p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${b(ai("no"))}<b>${r`No, I want ${v(e.asked)}`}</b>
        </button>
        <button class="aac core yes" data-act="yes">
          ${b(ai("yes"))}<b>${r`Yes, that is fine`}</b>
        </button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=Pe[e.target];return l`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?l`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="${r`Tap the drum`}"
              >
                ${M(e.target)}
              </button>
              <span class="beats" aria-label="${r`${e.beats} of ${a.taps}`}">
                ${Array.from({length:a.taps},(o,i)=>l`<span class="${i<e.beats?"on":""}"></span>`)}
              </span>`:l`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="pickToy"
              data-drag="${e.target}"
              aria-pressed="${e.held?"true":"false"}"
              aria-label="${r`${v(e.target)}: pick it up, then tap the ${Da[a.spot]}`}"
            >
              ${M(e.target)}
            </button>`}
    </div>`}return l`${Ap(e,r("I want"))}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">
        ${b(ai("want"))}<b>${r`I want`}</b>
      </button>
      ${e.things.map(a=>l`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${M(a)}<b>${v(a)}</b>
          </button>`)}
    </div>`}function Ap(e,t){return l`<div class="strip" role="group" data-drop="strip" aria-label="${r`Your sentence`}">
    <span class="strip-words" aria-live="polite">
      ${e.strip.length?e.strip.map(a=>l`<span class="strip-card ${a.core?"core":""}"
                ><span class="strip-pic" aria-hidden="true"
                  >${a.core?b(ai(e.more?"more":"want")):M(a.id)}</span
                ><b>${a.core?t:v(a.id)}</b>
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
  </div>`}var Uo=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],bb=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],wb=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Lp(e,t){if(t==="tower")return l`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(o,i)=>l`<span class="blk" style="--i:${i};--c:${Uo[i%Uo.length]}"></span>`)}</span
    >`;if(t==="bunch"){let o=bb.slice(0,e.count);return b(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true"><g>${o.map(([i,n])=>`<path d="M${i} ${n+22}Q${(i+40)/2+6} ${(n+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}</g>${o.map(([i,n],s)=>`<g class="bln" style="--i:${s}"><ellipse cx="${i}" cy="${n}" rx="16" ry="20" fill="${Uo[s%Uo.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${i-3} ${n+20}L${i} ${n+25}L${i+3} ${n+20}Z" fill="${Uo[s%Uo.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${i-6}" cy="${n-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=wb.slice(0,e.count);return b(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([o,i])=>`<g><circle cx="${o}" cy="${i}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${o} ${i-11}L${o+1} ${i-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o+1} ${i-15}Q${o+7} ${i-19} ${o+9} ${i-14}Q${o+4} ${i-12} ${o+1} ${i-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function xb(e){let t=fa[e.target],a=e.phase==="end",o=e.phase==="done",i=l`<span class="more-teddy"
      ><span class="teddy-wrap">${b(we())}</span>${t.kind==="bunch"?Lp(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Lp(e,t.kind)}`;return l`<div class="ask more k-${t.kind} ${o?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${r`${e.count} of ${e.need}`}"
        ><b>${e.count}</b> ${r`of ${e.need}`}</span
      >
      ${a?l`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${i}
          </button>`:l`<div class="more-play">${i}</div>`}
    </div>
    <div class="ask-board">
      ${a||o?l`<p class="hand-label">${o?t.done:t.end}</p>`:l`${Ap(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${b(ai("more"))}<b>${r`more`}</b>
              </button>
            </div>`}
    </div>
  </div>`}var _o={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}};y(_o,"*");var ll=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]];y(ll,"*");var yb=["happy","ok","upset","upset"],kb='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',sl=3,$b=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,vb=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Ip={id:"calm",icon:P.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[o,i]=ll[(a+t)%ll.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:o,worry:i}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?r("Breathe slowly with Teddy: tap the breath bubble."):e.picked?r`Give the ${v(e.picked)} to Teddy.`:r`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?r("Tap the flower and smell it. Breathe in slowly."):r("Now tap the candle and blow it out. Breathe out slowly."),model:e=>e.choose?e.given?r("In … and out. Tap the bubble for each slow breath."):e.picked?r`Move the ${v(e.picked)} to Teddy.`:r("Choose any one. What helps you?"):e.phase==="in"?r("Smell the flower."):r("Blow out the candle."),cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Tb(e,t);let a=e.phase==="out";return l`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${r`${e.breath} of ${sl} breaths`}">
        ${Array.from({length:sl},(o,i)=>l`<span class="dot ${i<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="${r`Smell the flower`}"
          ${e.phase==="in"?"":"disabled"}
        >
          ${b($b(a))}<b>${r`Smell`}</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="${r`Blow out the candle`}"
          ${e.phase==="out"?"":"disabled"}
        >
          ${b(vb(e.phase==="out"))}<b>${r`Blow`}</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=sl?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!_o[a]))return e.picked=a,e.held=!0,t.sayNow=r`The ${v(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=r`${_o[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?r("In … and out. A bit calmer."):r("In … and out. Nearly calm."),"step"):"right"}},drop(e,t,a,o){if(!(!e.choose||o!=="teddy")&&_o[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?r("Breathe in… smell the flower."):r("Breathe out… whoosh."),praise:e=>e.choose?r`Teddy is calm again. The ${v(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:r("Three slow breaths. Well done.")};function Tb(e,t){let a=e.given?_o[e.picked]:null,o=l`<div class="calm-meter" role="img" aria-label="${r`Teddy’s feelings: ${e.level} of 3`}">
    ${[3,2,1].map(n=>l`<span class="${n<=e.level?`on l${n}`:""}"></span>`)}
    <b
      >${e.level>=3?r("Big"):e.level===2?r("Smaller"):e.level===1?r("Small"):r("Calm")}</b
    >
  </div>`,i=l`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${b(we({mood:yb[e.level],holding:(a==null?void 0:a.at)==="wrap"?kb:""}))}
    ${a&&a.at!=="wrap"?l`<span class="calm-used">${M(e.picked)}</span>`:""}
  </span>`;return l`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${M(e.pic)}</span>${e.worry}</p>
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
          ${Object.keys(_o).map(n=>l`<button
                class="calm-card ${e.picked===n?"chosen":""}"
                data-act="calm"
                data-arg="${n}"
                data-drag="${n}"
              >
                ${M(n)}<b>${v(n)}</b>
              </button>`)}
        </div>`}
  </div>`}var q="#2e3a3f",Nt=(e,t,a,o,i="")=>`<image class="${i}" href="${ha(e)}" x="${t}" y="${a}" width="${o}" height="${o}"/>`,xn=(e,t)=>e==="r"?t:-t;function Ko(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],i=o+xn(e,t)*Math.PI/180;return[a+34.5*Math.cos(i),104+34.5*Math.sin(i)]}function D(e,t=0,{hold:a="",motion:o="",sleeve:i="",size:n=38,from:s=0}={}){let[d,c,p]=e==="r"?[100,116,106]:[40,24,34],h=xn(e,t),f=a&&!a.startsWith("<")?Nt(a,p-n/2,138-n/2,n,"t-held"):a,u=f?`<g class="t-hold" style="transform-origin:${p}px 138px">${f}</g>`:"";return`<g class="t-arm t-arm-${e} ${h?o:""}" style="--rot:${h}deg;--back:${-h}deg;--from:${xn(e,s)}deg;--from-back:${-xn(e,s)}deg"><path d="M${d} 104Q${c} 122 ${p} 138" fill="none" stroke="${i||yt}" stroke-width="13" stroke-linecap="round"/>${i?`<circle cx="${p}" cy="138" r="6.5" fill="${yt}"/>`:""}${u}</g>`}function Xo({lift:e=0,close:t=0}={}){let a=(o,i,n)=>`<g class="t-leg ${i}" style="--rot:${n}deg;transform-origin:${o+9}px 152px"><rect x="${o}" y="150" width="18" height="40" rx="8" fill="${yt}" stroke="${q}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function Ft({arms:e,legs:t,wear:a="",behind:o="",holding:i="",back:n="",front:s="",cls:d="",mood:c,box:p="-10 -14 250 214"}){let h=we({arms:e,legs:t,wear:a,behind:o,holding:i,...c?{mood:c}:{}}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${d}" viewBox="${p}" aria-hidden="true">${n}<g class="actor-bear">${h}</g>${s}</svg>`}var Cp={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","Splash! The ducks swim in the pond. Quack!"],egg:["cook","Crack, crack! Teddy cracks each egg into the bowl and makes pancakes."]};y(Cp,"*");var dl=e=>Cp[e]||["eat",r("Munch, munch! Teddy takes a bite of each one.")],Np=(e,t)=>Le()?`${e} ${v(t)}${e===1||v(t).endsWith("s")?"":"s"}`:`${e} × ${v(t)}`,Sb=e=>l`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>l`<i></i>`)}</span>`,Pp={id:"count",icon:P.count,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*43),[c,p]=String(s).split("+").map(Number),h=p?c:0,f=Math.max(1,Math.min(10,p||c||3)),u=h+f;return{target:s,n:u,have:h,add:f,sum:h>0&&ne(t.child)==="8-12",thing:d.pick(e.things),pile:Math.min(12,Math.max(3,f+2+d.int(2))),moved:[]}},say:e=>e.sum?r`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?r`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:r`Teddy wants ${Np(e.n,e.thing)}. ${e.n===1?r("Put it"):r("Put them")} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?r`One more. Count with me: ${e.have+e.moved.length+1}.`:r`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,o)=>o).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?Mb(e):l`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${b(we())}</div>
        <div class="speech count-speech">
          ${e.sum?l`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:l`<b class="count-num">${e.n}</b>`}
          ${M(e.thing,{cls:"speech-thing"})} ${t.level>=3?Sb(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="${r`Things to count`}">
          ${Array.from({length:e.pile},(a,o)=>e.moved.includes(o)?l`<span class="pile-gap" aria-hidden="true"></span>`:l`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${o}"
                  data-drag="${o}"
                  aria-label="${r`${v(e.thing)}: put on the plate`}"
                >
                  ${M(e.thing)}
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
                  aria-label="${r`A bag of ${e.have} ${v(e.thing)}`}"
                  >${M(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,o)=>l`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${r`${v(e.thing)} ${o+1}: take it back`}"
                >
                  ${M(e.thing)}<span class="count-tag">${e.have+o+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="${r`Ring the bell: the plate is ready`}">
            ${r`🔔 Ready`}
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let o=Number(a);if(!(e.moved.includes(o)||o>=e.pile))return e.moved.push(o),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(o=>o!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=r`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,o){return o==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>r`${e.sum?r`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${Np(e.n,e.thing)}. ${dl(e.thing)[1]}`};function Mb(e){let[t]=dl(e.thing),a=Array.from({length:e.n},(i,n)=>n),o=b(Ft({arms:t==="eat"?D("l")+D("r",152,{hold:e.thing,motion:"rub",size:30}):D("l",-36)+D("r",-36),box:"-10 -14 160 214"}));return l`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${o}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${dl(e.thing)[1]}">
      ${t==="cook"?l`<span class="use-row"
              >${a.map(i=>l`<span class="use-thing" style="--k:${i}">${M(e.thing)}</span>`)}</span
            >
            <span class="use-bowl"
              >${M("bowl")}<span class="use-made">${M("pancake")}</span></span
            >`:a.map(i=>l`<span class="use-thing" style="--k:${i}">${M(e.thing)}</span>`)}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var Op={id:"pairs",icon:P.pairs,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*47),c=Math.max(2,Math.min(8,Number(s)||3)),p=d.shuffle(e.pool).slice(0,c);return{target:s,cards:d.shuffle([...p,...p]),open:[],matched:[]}},say:e=>e.matched.length?r("Find another pair."):r("Turn over two cards. Can you find a pair that matches?"),model:e=>e.open.length===1?r`Where is the other ${v(e.cards[e.open[0]])}? Here.`:r("Try this card."),cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((o,i)=>i!==t&&o===e.cards[t]):e.cards.findIndex((o,i)=>!e.matched.includes(i)&&!e.open.includes(i))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return l`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,o)=>{let i=e.open.includes(o)||e.matched.includes(o);return l`<button
          class="pair-card ${i?"up":""} ${e.matched.includes(o)?"matched":""}"
          data-act="flip"
          data-arg="${o}"
          aria-label="${i?v(a):r("Card ")+(o+1)+r(", face down")}"
          ${e.matched.includes(o)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${M(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let o=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(o)||e.open.includes(o))return"step";e.open.push(o);let i=e.cards[o];if(e.open.length===1)return t.sayNow=v(i),"step";let[n,s]=e.open;return e.cards[n]===e.cards[s]?(e.matched.push(n,s),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=r`${v(i)}. A pair!`,"step")):(t.sayNow=r`${v(i)}. Not the same. Look again.`,"miss")}},praise:e=>r`You found all ${e.cards.length/2} pairs!`};var k=e=>e==null?"":r(String(e)),S2=[I("red"),I("blue"),I("green"),I("yellow"),I("purple"),I("orange"),I("pink"),I("teal"),I("amber"),I("grey"),I("white"),I("brown"),I("black"),I("star"),I("moon"),I("heart"),I("ball"),I("circle"),I("square"),I("triangle"),I("diamond"),I("stripes"),I("dots"),I("empty"),I("circles"),I("squares"),I("triangles"),I("diamonds"),I("big"),I("small"),I("long"),I("short"),I("left"),I("right"),I("up"),I("down"),I("happy"),I("sad"),I("angry"),I("scared"),I("surprised"),I("calm"),I("worried"),I("tired"),I("legs"),I("face"),I("chest"),I("tummy"),I("hands"),I("eyes"),I("mouth"),I("horns"),I("smile"),I("teeth"),I("hat"),I("food"),I("drink"),I("decoration"),I("game"),I("bottle"),I("backpack"),I("cap"),I("stars"),I("block"),I("carriage"),I("on top"),I("next to"),I("yes"),I("change it"),I("ball"),I("car"),I("cookie"),I("basket"),I("box"),I("headphones"),I("water bottle"),I("sketchbook"),I("chases"),I("pushes"),I("tickles"),I("hugs"),I("splashes"),I("washes"),I("twice")];var Wp={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function Hp(e){let t=Wp[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Bp={id:"pattern",icon:P.pattern,make({goal:e,state:t,entry:a,round:o,seed:i}){let n=z(t,a,e,o,i),s=T(i+o*53),d=s.shuffle(Object.keys(Wp)),c=[...new Set(n)],p=[...n].map(m=>d[c.indexOf(m)]),h=p.length===2?8:Math.max(9,p.length*2+2),f=Array.from({length:h},(m,w)=>p[w%p.length]),u=[...new Set(p)],g=s.shuffle(t.child.calm?u:[...u,d.find(m=>!u.includes(m))]);return{target:n,beads:f,shown:h-2,options:g}},say:e=>r`${e.beads.slice(0,e.shown).map(k).join(", ")}. What comes next?`,model:e=>r`Next comes ${k(e.beads[e.shown])}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return l`<div class="pattern">
      <div class="string" role="list" aria-label="${r`The bead string`}">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,o)=>l`<span
              class="string-bead ${o>=e.shown?"empty":""} ${o===e.shown?"next":""} ${o===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${o===e.shown?l`data-drop="string"`:""}
              aria-label="${o<e.shown?k(a):k("empty")}"
            >
              ${o<e.shown?b(Hp(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>l`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${b(Hp(a))}<b>${k(a)}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=r`Not ${k(a)}. Say the pattern: ${e.beads.slice(0,e.shown).map(k).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,o){return o==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>k(e.beads[e.shown-1]),praise:e=>r`${e.beads.map(k).join(", ")}. You finished the pattern!`};var cl={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]};y(cl,"*");var co={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}};y(co,"*");var oi=(e,t)=>e.replaceAll("{n}",t.friend.name);function Ep(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Rp={id:"feel",icon:P.feel,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*59),c=d.pick(A),[p,h]=d.pick(cl[s]||cl.happy),f=pe(e,a,t.child).filter(w=>Gr.includes(w)),u=(f.length>=3?f:Gr).filter(w=>w!==s),g=d.shuffle([s,...d.shuffle(u).slice(0,t.child.calm?1:2+E(t.child))]),m=d.shuffle(["good","bad"]);return{target:s,friend:c,prop:p,story:h.replace("{n}",c.name),choices:g,kind:m,answered:!1}},say:e=>e.answered?r`${e.friend.name} feels ${k(e.target)}. What could you do? Give ${e.friend.name} a kind card.`:r`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?r`Kind: ${oi(co[e.target].good[1],e).toLowerCase()}.`:r`${e.friend.name} feels ${k(e.target)}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return l`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${b(Q(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${M(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?l`<p class="feel-question">
              <span class="feel-named">${b(Ep(e.target))}</span> ${r`${e.friend.name} feels`}
              ${r`${l`<b>${k(e.target)}</b>`} . What could you do?`}
            </p>
            <div class="feel-kinds" role="group" aria-label="${r`What could you do?`}">
              ${e.kind.map(a=>{let[o,i]=co[e.target][a];return l`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${o}</span><b>${oi(i,e)}</b>
                </button>`})}
            </div>`:l`<p class="feel-question">${r`How does ${l`<b>${e.friend.name}</b>`} feel?`}</p>
            <div class="feel-choices">
              ${e.choices.map(a=>l`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${b(Ep(a))}<b>${k(a)}</b>
                  </button>`)}
            </div>`}
      ${e.helped?l`<p class="feel-help" role="status">${oi(co[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=r`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=r`Yes, ${e.friend.name} feels ${k(e.target)}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!co[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=r`${oi(co[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,o){if(o==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>r`${oi(co[e.target].good[2],e)} You were a good friend.`};var po={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"};y(po,"*");var hl={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."};y(hl,"*");var Qp='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',ct=e=>{var t;return((t=A.find(a=>a.id===e))==null?void 0:t.name)||e},qp={id:"catch",icon:P.catch,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*61),c=t.child.calm?d.shuffle([s,...d.shuffle(A.map(u=>u.id).filter(u=>u!==s)).slice(0,3)]):A.map(u=>u.id),p=e.variant==="clue",h=(p||t.child.calm?2:3)+(t.child.calm?0:E(t.child)),f=[s];for(;f.length<h;){let u=d.pick(c.filter(g=>g!==f.at(-1)&&!f.includes(g)));f.push(u)}return{target:s,clue:p,friends:c,chain:f,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?r`${ct(e.caught)} has the ball!`:pl(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return e.clue?r`Here is ${ct(t)}, the friend ${po[t]}.`:r`Here is ${ct(t)}.`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,o=e.friends.indexOf(e.caught),i=e.friends.indexOf(e.from),n=e.chain[e.k],s=e.k>=e.chain.length;return l`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${s?l`${r`${l`<b>${ct(e.caught)}</b>`} has the ball!`}`:e.clue?l`${r`${e.caught?l`${r`${l`<b>${ct(e.caught)}</b>`} has it.`} `:""}Throw to the friend`}
                <b>${po[n]}</b>.`:l`${r`${e.caught?l`${r`${l`<b>${ct(e.caught)}</b>`} has it.`} `:""}Throw to`}
                <b>${ct(n)}</b>.`}
        <span
          class="catch-dots"
          aria-label="${r`${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches`}"
          >${e.chain.map((d,c)=>l`<i class="${c<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((d,c)=>{let p=A.find(h=>h.id===d);return l`<button
            class="ring-kid ${t.wrongId===d?"nope":""} ${e.caught===d?"caught":""}"
            style="--i:${c}"
            data-act="throw"
            data-arg="${d}"
            data-drop="${d}"
            aria-label="${p.name}"
          >
            ${b(Q(p,"happy",e.caught===d?"hold":""))}<span class="kid-name">${p.name}</span>
          </button>`})}
        ${e.caught?l`<button
              class="catch-ball flown ${i>=0?"pass":""} ${s?"":"held"}"
              style="--i:${o};--f:${i}"
              ${s?"disabled":l`data-drag="ball" data-act="hear"`}
              aria-label="${r`${ct(e.caught)} has the ball`}"
            >
              ${b(Qp)}
            </button>`:l`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="${r`The ball: tap a friend to throw it`}"
            >
              ${b(Qp)}
            </button>`}
      </div>
      ${e.caught?l`<p class="feel-help" role="status">${hl[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let o=e.chain[e.k];if(!(!o||!a||a==="ball"))return a===e.caught?(t.sayNow=r`${ct(a)} has the ball now. ${pl(e,o)}`,"say"):a!==o?(t.wrongId=a,t.wrongSay=e.clue?r`That is ${ct(a)}. Find the friend ${po[o]}.`:r`That is ${ct(a)}. Where is ${ct(o)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=r`${ct(a)} caught it! ${pl(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.throw(e,t,o)},praise:e=>r`${ct(e.caught)} caught it! ${hl[e.caught]}`};function pl(e,t){return e.clue?r`Throw the ball to the friend ${po[t]}.`:r`Throw the ball to ${ct(t)}.`}var ul={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Fp={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var zb=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],fl=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Fp[e]}" fill="${ul[t][0]}" stroke="${ul[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,ho=(e,t)=>`${k(e)} ${k(t==="circle"?"ball":t)}`,Dp={id:"hunt",icon:P.hunt,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i),d=T(i+o*43),c=Number(s)||12;t.child.calm?c=Math.min(c,9):c=Math.min(20,c+4*E(t.child));let p=c<=9?3:c<=16?4:5,h=Math.max(2,Math.round(c/3));n.look||(n.look=d.shuffle(zb));let[f,u]=n.look[o%n.look.length],g=Object.keys(ul).filter(j=>j!==f),m=Object.keys(Fp).filter(j=>j!==u),w=[];for(let j=0;w.length<c-h;j++)w.push(j%2?{shape:u,colour:d.pick(g)}:{shape:d.pick(m),colour:j%4?f:d.pick(g)});let S=d.shuffle([...Array.from({length:h},()=>({shape:u,colour:f,hit:!0})),...w]).map((j,be)=>({...j,i:be,found:!1}));return{target:String(c),size:c,cols:p,colour:f,shape:u,items:S,want:h,check:null}},say:e=>e.check!==null?r("Let’s check this row, one picture at a time."):r`Find every ${ho(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?r`Here is a ${ho(e.colour,e.shape)}.`:r("You found them all. Tap “I’ve looked everywhere”."),cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(o=>o.found).length;return l`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${b(fl(e.shape,e.colour))}</span>
        <span>${r`Find every ${l`<b>${ho(e.colour,e.shape)}</b>`}`}</span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((o,i)=>{let n=Math.floor(i/e.cols);return l`<button
            class="hunt-item ${o.found?"found":""} ${t.wrongId===String(o.i)?"nope":""} ${e.check===n?"checking":""}"
            data-act="pick"
            data-arg="${o.i}"
            ${o.found?"":l`data-drag="${o.i}"`}
            aria-label="${ho(o.colour,o.shape)}${o.found?r(", found"):""}"
          >
            ${b(fl(o.shape,o.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${r`${a} found`}">
          <span class="jar-items"
            >${e.items.filter(o=>o.found).map(o=>l`<span class="jar-item">${b(fl(o.shape,o.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">${r`✔ I’ve looked everywhere`}</button>
      </div>
    </div>`},act:{pick(e,t,a){let o=e.items[Number(a)];if(!(!o||o.found)){if(!o.hit)return t.wrongId=a,t.wrongSay=r`That is a ${ho(o.colour,o.shape)}. We are looking for ${ho(e.colour,e.shape)+(Le()?"s":"")}.`,"wrong";if(o.found=!0,e.check!==null){let i=e.items.findIndex(n=>n.hit&&!n.found);e.check=i<0?null:Math.floor(i/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(o=>o.hit&&!o.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=r("One is still hiding. Let’s check, row by row. Look at this row."),"step")}},drop(e,t,a,o){return o==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>r`You found all of them (${e.want}: ${ho(e.colour,e.shape)}), and you checked. Great looking!`};var Lb=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],Ya={box:{words:"into the box",verb:"Put"},basket:{words:"into the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}};y(Ya,"*");var ri=e=>r`${Ya[e.place].verb} the ${v(e.thing)} ${Ya[e.place].words}`,gl=e=>e.map((t,a)=>a?Je(t):t).join(r(", then ")),Yp={id:"follow",icon:P.follow,make({goal:e,state:t,entry:a,round:o,seed:i}){let n=z(t,a,e,o,i),s=T(i+o*47),d=Math.max(1,Math.min(3,Number(n)||2))+E(t.child),c=s.shuffle(Lb).slice(0,d+(t.child.calm?1:2)),p=c.slice(0,d).map(h=>({thing:h,place:s.pick(Object.keys(Ya))}));for(let h=1;h<p.length;h++)p[h].place===p[h-1].place&&(p[h].place=s.pick(Object.keys(Ya).filter(f=>f!==p[h-1].place)));return{target:String(d),steps:p,mat:s.shuffle(c),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?r`Teddy said: ${gl(e.steps.map(ri))}. What’s next?`:r`Listen. Teddy says: ${gl(e.steps.map(ri))}.`,model:e=>{let t=e.steps[e.done];return t?r`${ri(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=o=>o.map(i=>l`<span class="in-it">${M(i)}</span>`);return l`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?l`<ol class="follow-steps">
              ${e.steps.map((o,i)=>l`<li class="${i<e.done?"did":i===e.done?"now":""}">
                    ${M(o.thing)}<span>${ri(o)}</span>
                  </li>`)}
            </ol>`:l`<b>${r`Teddy says… do it in order.`}</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(Ya).map(([o,i])=>l`<button
              class="follow-place place-${o} ${t.wrongId===o?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${o}"
              data-drop="${o}"
              aria-label="${o==="teddy"?r("Teddy"):r("the {place}",{place:k(o)})}${e.at[o].length?r(", has {things}",{things:e.at[o].map(v).join(" "+r("and")+" ")}):""}"
            >
              ${o==="teddy"?l`<span class="follow-teddy"
                    >${b(we())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:l`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[o])}</span>${b(o==="box"?up("#7cc4a4"):ti)}</span
                  >`}
              <b>${o==="teddy"?r("Teddy"):k(o)}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="${r`Things on the mat`}">
        ${e.mat.filter(o=>!Object.values(e.at).flat().includes(o)).map(o=>l`<button
                class="thing follow-thing ${e.held===o?"held":""} ${t.wrongId===o?"nope":""}"
                data-act="thing"
                data-arg="${o}"
                data-drag="${o}"
                aria-pressed="${String(e.held===o)}"
                aria-label="${v(o)}"
              >
                ${M(o)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?v(a):null,"step"},place(e,t,a){let o=e.steps[e.done];if(!e.held)return t.sayNow=r("First pick up a thing."),"step";if(o){if(e.held!==o.thing||a!==o.place){t.wrongId=e.held!==o.thing?e.held:a;let i=e.steps.findIndex(n=>n.thing===e.held);return t.wrongSay=i>e.done?r`Nearly! The ${v(e.held)} comes later.`:i===e.done?r`The ${v(e.held)} goes somewhere else.`:r("Listen again."),e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${Ya[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,o){if(Ya[o])return e.held=a,this.act.place(e,t,o)},stepSay:e=>e.said,praise:e=>r`You did it all, in order: ${gl(e.steps.map(ri))}.`};var yl={20:{start:10,n:10,name:"track from 10 to 20"},30:{start:20,n:10,name:"track from 20 to 30"},zero:{start:-5,n:10,name:"track from minus 5 to 5 (across zero)"},tenths:{start:0,n:10,tenths:!0,name:"track from 0 to 1 in tenths"}};y(yl,"*");var Vp=e=>{var t;return((t=yl[e])==null?void 0:t.name)||r`track to ${e}`},jb=e=>yl[e]||{start:0,n:Number(e)||10},ii=(e,t)=>e.tenths?(e.start*10+t)/10:e.start+t,kl=e=>Le()?e.toFixed(1):e.toFixed(1).replace(".",","),wl=e=>Number.isInteger(e)?String(Math.abs(e)):kl(Math.abs(e)),yn=(e,t)=>(ii(e,t)<0?"−":"")+wl(ii(e,t)),Ct=(e,t)=>ii(e,t)<0?r`minus ${wl(ii(e,t))}`:wl(ii(e,t)),kn=(e,t)=>e.tenths?`${kl(t/10)} (${U(t,"{n} tenth","{n} tenths")})`:String(t),ml=(e,t,a)=>{let o=[];for(let i=t+1;i<=a;i++)o.push(Ct(e,i));return o.join(", ")},xl='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',bl=xl.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),Ab={1:[[30,30]],2:[[19,30],[41,30]],3:[[17,42],[30,18],[43,42]]},Ib=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${Ab[e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,Zp={id:"track",icon:P.track,make({goal:e,state:t,entry:a,round:o,seed:i}){let n=z(t,a,e,o,i),s=T(i+o*53),{start:d,n:c,tenths:p=!1}=jb(n),h=E(t.child)===0||t.child.calm?2:3,f=Array.from({length:c},()=>1+s.int(h)),u=Array.from({length:c},()=>1+s.int(h));return{target:String(n),start:d,tenths:p,end:c,most:h,pos:0,spins:f,tedSpins:u,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?U(e.roll,"You spun {amount}. Move {n} square. Count the numbers as you go.","You spun {amount}. Move {n} squares. Count the numbers as you go.",{amount:kn(e,e.roll)}):e.pos?r`${e.tedRoll?r`Teddy spun ${kn(e,e.tedRoll)}, to ${Ct(e,e.ted)}. `:""}Your turn: spin!`:r`${e.start||e.tenths?r`Start at ${Ct(e,0)}. `:""}Get your counter to ${Ct(e,e.end)}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);return e.roll?r`${ml(e,e.pos,t)}. Put the counter on ${Ct(e,t)}.`:r("Tap the spinner.")},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=e.pos>=e.end,o=Array.from({length:e.end},(i,n)=>n+1);return l`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll||a?"spun":""}"
          data-act="spin"
          aria-label="${a?r("Finished"):e.roll?r`You spun ${kn(e,e.roll)}`:r("Spin the spinner")}"
          ${e.roll||a?"disabled":""}
        >
          <span class="spin-face"
            >${a?l`<span aria-hidden="true">🏁</span>`:e.roll?b(Ib(e.roll)):l`<b>?</b>`}</span
          >
          <b>${a?r("Home"):e.roll?e.tenths?kl(e.roll/10):e.roll:r("Spin")}</b>
        </button>
        <p class="track-goal">
          ${r`Get to ${l`<b>${yn(e,e.end)}</b>`}`}! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${b(bl)}</span
            >${r`Teddy: ${e.ted?yn(e,e.ted):r("Start")}`}</span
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
                >${b(xl)}</span
              >`:""}
          ${e.ted===0?l`<span class="track-ted" aria-hidden="true">${b(bl)}</span>`:""}
          <b>${r`Start`}</b>${e.start||e.tenths?l` <b class="track-start-num">${yn(e,0)}</b>`:""}
        </li>
        ${o.map(i=>l`<li class="track-cell">
              <button
                class="track-sq ${i<=e.pos?"past":""} ${i===e.pos?"here":""} ${t.wrongId===String(i)?"nope":""} ${i===e.end?"last":""}"
                data-act="square"
                data-arg="${i}"
                data-drop="${i}"
                aria-label="${Ct(e,i)}${i===e.pos?r(", your counter is here"):""}"
              >
                <b>${yn(e,i)}</b>
                ${i===e.pos?l`<span class="track-me" data-drag="me" aria-hidden="true">${b(xl)}</span>`:""}
                ${i===e.ted?l`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${b(bl)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!(e.roll||e.pos>=e.end))return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let o=Number(a);if(!e.roll)return t.sayNow=r("Spin the spinner first."),"step";let i=Math.min(e.end,e.pos+e.left);if(o===e.pos)return;if(o===e.pos+1&&o<i)return e.pos=o,e.left--,t.sayNow=Ct(e,o),"step";if(o!==i){t.wrongId=a;let s=e.pos||e.start||e.tenths?Ct(e,e.pos):r("the start");return t.wrongSay=r`Count on from ${s}: ${ml(e,e.pos,i)}.`,"wrong"}let n=ml(e,e.pos,i);return e.pos=i,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=n+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${n}. ${e.ted>=e.end?r("Teddy got to the end! Now you finish too."):r`Teddy spins ${kn(e,e.tedRoll)}, to ${Ct(e,e.ted)}. Your turn!`}`):(e.tedRoll=0,t.sayNow=r`${n}. Spin again!`),"step")}},drop(e,t,a,o){return a==="me"?this.act.square(e,t,o):void 0},praise:e=>r`You got to ${Ct(e,e.end)}! Well played. Teddy says “Good game!”`};var Nb={c:"k",k:"c"},$l=e=>e.charAt(0).toUpperCase()+e.slice(1),Gp={id:"sounds",icon:P.sounds,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*61),c=ca[s]||ca.s,p=c[0],h=t.child.calm,f=Math.min(o,2),u=d.shuffle(c.slice(1)).slice(0,h?2:2+f),g=Object.keys(ca).filter(w=>w!==s&&Nb[s]!==w),m=d.shuffle(g).slice(0,h?2:3+f).map(w=>d.pick(ca[w]));return{target:s,anchor:p,answers:u,choices:d.shuffle([...u,...m]),found:[]}},say:e=>e.found.length?r`${e.answers.length-e.found.length} more!`:r`${e.target}, like ${v(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return r`${$l(v(e.anchor))}, ${v(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return l`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="${r`Letter ${e.target}, like ${v(e.anchor)}. ${e.found.length} of ${e.answers.length} found.`}"
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${M(e.anchor)}<i>${v(e.anchor)}</i></span>
          ${e.answers.map((a,o)=>e.found[o]?l`<span class="sound-pic new">${M(e.found[o])}<i>${v(e.found[o])}</i></span>`:l`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.map(a=>l`<button
              ${ue(e.found.includes(a),"card")}
              class="thing sound-choice ${t.wrongId===a?"nope":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${v(a)}"
            >
              ${M(a)}<b>${v(a)}</b> ${ve(e.found.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${$l(v(a))}!`,"step")):(t.wrongId=a,t.wrongSay=r`${$l(v(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,o){return o==="letter"?this.act.pick(e,t,a):void 0},praise:e=>r`You found them all! ${[e.anchor,...e.answers].map(v).join(", ")}: they all start with ${e.target}.`};var fo={school:{name:"School day",for:"a school day",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming lessons",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}};y(fo,"*");var Cb=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Pb='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Ob=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,Up={id:"pack",icon:P.pack,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*67),c=fo[s]||fo.school,p=[...Cb,...Object.values(fo).flatMap(f=>f.need).filter(f=>!c.need.includes(f))].filter((f,u,g)=>g.indexOf(f)===u),h=d.shuffle(p).slice(0,t.child.calm?1:3+E(t.child));return{target:s,name:c.name,for:c.for,need:c.need,shelf:d.shuffle([...c.need,...h]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?r`Look at your list. What else do we need for ${e.for}?`:r`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?r`The list says ${v(t)}. Put the ${v(t)} in the bag.`:r("Everything is in. Close the bag.")},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return l`<div class="pack">
      <div class="pack-list" role="list" aria-label="${r`My list for ${e.name}`}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>l`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${v(a)}${e.packed.includes(a)?r(", packed"):""}"
              >${M(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="${r`Things to pack`}">
          ${e.shelf.map(a=>l`<button
                ${ue(e.packed.includes(a),"gap")}
                class="thing pack-thing ${t.wrongId===a?"nope":""}"
                data-act="pack"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${v(a)}"
              >
                ${M(a)} ${ve(e.packed.includes(a))}
              </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="${r`The bag${e.packed.length?r(", with ")+e.packed.map(v).join(", "):r(", empty")}`}"
        >
          ${b(Pb)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>l`<span class="bag-item">${M(a)}</span>`)}</span
          >
          ${b(Ob(e.closed))}
        </div>
      </div>
      ${e.closed?"":l`<button class="big-btn go pack-close" data-act="close">${r`🎒 Close the bag`}</button>`}
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(o=>!e.packed.includes(o))||null),t.sayNow=r`The ${v(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=r`The ${v(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(o=>!e.packed.includes(o));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=r`Let’s check the list. Is the ${v(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,o){return o==="bag"?this.act.pack(e,t,a):void 0},praise:e=>r`The bag is ready for ${e.for}. You checked your list!`};var V=96,xe="#2e3a3f",Z=34,Y=126,ea=.36,Tn=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),F=(e,t,a,o="",i=ea)=>`<g transform="translate(${a-70*i} ${V-194*i}) scale(${i})">${Tn(Q(e,t,o))}</g>`,kt=(e,t,a=ea,o=17)=>je(e,t,V-62*a-1,o),he=(e=ea)=>V-172*e,je=(e,t,a,o,i=0)=>`<image href="${ha(e)}" x="${t-o/2}" y="${a-o/2}" width="${o}" height="${o}"${i?` transform="rotate(${i} ${t} ${a})"`:""}/>`;function Se(e,t,a,{to:o=[e,t+16],w:i=a.length*6.4+12,shout:n=!1}={}){e=Math.min(160-i/2-2,Math.max(i/2+2,e));let s=17,d=e-i/2,c=t-s/2,p=`<path d="M${e-4} ${t+s/2-1}L${o[0]} ${o[1]}L${e+5} ${t+s/2-1}Z" fill="#fff" stroke="${xe}" stroke-width="1.6" stroke-linejoin="round"/>`,h=n?`<path d="${Hb(d,c,i,s)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${d}" y="${c}" width="${i}" height="${s}" rx="8" fill="#fff" stroke="${xe}" stroke-width="1.6"/>`;return`${p}${h}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${n?"#c03a3a":xe}">${ya(a)}</text>`}function Hb(e,t,a,o){let i=[],n=Math.max(4,Math.round(a/9));for(let s=0;s<=n;s++)i.push([e+a*s/n,s%2?t-4:t]);i.push([e+a+4,t+o/2]);for(let s=n;s>=0;s--)i.push([e+a*s/n,s%2?t+o+4:t+o]);return i.push([e-4,t+o/2]),"M"+i.map(s=>s.map(d=>d.toFixed(1)).join(" ")).join("L")+"Z"}var ua=(e,t,a=1,o="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${o}" stroke="${xe}" stroke-width="1"/>`,ta=(e,t,a=4,o="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${o}" stroke="${xe}" stroke-width=".8"/>`,Ve=(e,t,a=1,o=10)=>[-5,0,5].map((i,n)=>`<path d="M${e-a*(3+n*2)} ${t+i}H${e-a*(3+n*2+o)}" stroke="${xe}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),Ml=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,o,i])=>`<circle cx="${e+a}" cy="${t+o}" r="${i}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),ni=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,zl=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,go=(e,t,a="#7cc4e8")=>[0,6,12].map((o,i)=>`<path d="M${e+o} ${t+i%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${xe}" stroke-width=".6"/>`).join(""),Jo=(e,t,a,o=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${xe}" stroke-width="1.4"${o?` transform="rotate(${o} ${e} ${t})"`:""}/>`,mo=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],_p=(e,t=3)=>Array.from({length:t},(a,o)=>Jo(e+(o%2?1:0),V-6-o*12,mo[o])).join(""),vl=e=>`<ellipse cx="${e}" cy="${V-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${xe}" stroke-width="1.2"/>${je("cup",e-12,V-6,13,-90)}`,Tl=e=>`<circle cx="${e-3.9}" cy="${V-29*ea}" r="2.2" fill="#e2675b" stroke="${xe}" stroke-width=".6"/>`,Wb=e=>`<path d="M${e-30} ${V}L${e-24} ${V-76}H${e+24}L${e+30} ${V}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${V-76})"><path d="M${e-15} ${V-76}V${V-22}M${e+15} ${V-76}V${V-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${V-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${xe}" stroke-width="1"/></g>${Ve(e+22,V-26,-1,7)}`,Kp=(e,t,a)=>`<g transform="translate(${a-70*.34} ${V-204*.34}) scale(${.34})">${Tn(Ur(e,t))}</g>`,Bb={join:[(e,t)=>`${_p(80)}${F(e,"happy",Z)}${F(t,"happy",Y,"hold")}${kt("building-block",Y)}${Se(Z+6,12,r("Can I play?"),{to:[Z+2,he()-2]})}${ua(80,38,.9)}`,(e,t)=>`${Jo(64,V-6,mo[0],20)}${Jo(92,V-5,mo[1],-35)}${Jo(76,30,mo[2],50)}${Jo(100,42,mo[3],-20)}${Ve(76,30,1,6)}${Ve(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${xe}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${F(e,"surprised",Z)}${F(t,"angry",Y)}${ni(Y,he()-6)}`,(e,t)=>`${_p(92,2)}${F(e,"scared",24,"",.3)}${Se(26,22,r("…"),{to:[24,he(.3)-2],w:22})}${F(t,"happy",Y,"hold")}${kt("building-block",Y)}${zl(108,26)}`],turn:[(e,t)=>`${Kp(t,"happy",Y)}${F(e,"happy",Z)}${Se(Z+10,12,r("Me next?"),{to:[Z+3,he()-2]})}${ua(84,40,.8)}`,(e,t)=>`${Kp(t,"angry",Y)}${F(e,"angry",Z)}${Se(Z+12,12,r("MINE!"),{to:[Z+4,he()-2],shout:!0})}${ni(Y,14)}`,(e,t)=>`${Wb(Y)}${Ml(86,V-4)}${F(t,"scared",86)}${go(62,40)}${F(e,"angry",Z,"hold")}${Ve(Z+30,74,-1,8)}`],fall:[(e,t)=>`${je("ball",82,V-7,14)}${F(t,"sad",Y)}${Tl(Y)}${F(e,"happy",58,"hold")}${kt("first-aid-kit",58,ea,18)}${Ve(34,76,1,9)}${Se(62,12,r("Are you OK?"),{to:[60,he()-2]})}`,(e,t)=>`${je("ball",82,V-7,14)}${F(e,"happy",Z)}${Se(Z+6,12,r("HA HA!"),{to:[Z+2,he()-2],shout:!0})}${F(t,"sad",Y)}${Tl(Y)}${go(Y-18,46)}`,(e,t)=>`${je("ball",10,52,14)}${Ve(10,52,-1,10)}${F(e,"happy",46)}${Ve(72,70,-1,8)}${F(t,"sad",Y)}${Tl(Y)}<text x="${Y}" y="${he()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${F(t,"happy",Y,"hold")}${kt("picture",Y,ea,19)}${F(e,"happy",Z)}${Se(Z+10,12,r("I like it!"),{to:[Z+3,he()-2]})}${ua(80,36)}${ua(92,24,.7)}${ta(70,28)}`,(e,t)=>`${F(e,"angry",Z)}${Se(Z+6,12,r("Ugly!"),{to:[Z+2,he()-2],shout:!0})}${F(t,"sad",Y)}${je("picture",98,V-4,15,80)}`,(e,t)=>`${F(e,"happy",20,"",.3)}${zl(30,30)}${Ve(44,70,-1,8)}${F(t,"sad",Y,"hold")}${kt("picture",Y,ea,19)}<text x="${Y-22}" y="${he()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${vl(90)}${F(t,"happy",Y)}${F(e,"happy",62,"hold")}${kt("sponge",62)}${Ve(74,77,-1,6)}${ta(98,74,3)}${ta(84,82,2.5)}${Se(64,12,r("Sorry!"),{to:[62,he()-2]})}`,(e,t)=>`${vl(88)}${F(t,"angry",Y)}${go(Y-6,72,"#f5a83a")}${F(e,"happy",Z)}<ellipse cx="${Z}" cy="${he()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${Se(Z+30,20,r("Not me!"),{to:[Z+10,he()+8]})}`,(e,t)=>`${vl(96)}${F(t,"angry",Y)}${go(Y-6,72,"#f5a83a")}${ni(Y,he()-6)}${F(e,"scared",26)}${Ve(50,66,-1,12)}${Ml(60,V-5)}`],lose:[(e,t)=>`${je("game-board",80,V-8,26)}${F(e,"happy",Z)}${F(t,"happy",Y)}${Se(Z+10,12,r("Good game!"),{to:[Z+3,he()-2]})}${ua(80,40,.9)}${ta(92,30,3)}`,(e,t)=>`${je("game-board",80,34,26,35)}${Ve(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,o,i])=>`<circle cx="${a}" cy="${o}" r="3.2" fill="${i}" stroke="${xe}" stroke-width="1"/>`).join("")}${ot(80,14,r("CRASH!"),"#e2675b",14,-8)}${F(e,"angry",Z)}${F(t,"surprised",Y)}`,(e,t)=>`${je("game-board",80,V-8,26)}${F(e,"angry",Z)}${Se(Z+10,12,r("CHEAT!"),{to:[Z+3,he()-2],shout:!0})}${F(t,"angry",Y)}${ni(Y,he()-6)}`],rules:[(e,t)=>`${je("ball",80,V-7,14)}${F(e,"happy",Z)}${F(t,"happy",Y)}${Se(Z+14,12,r("Yours first!"),{to:[Z+3,he()-2]})}${ua(80,46,.9)}`,(e,t)=>`${je("ball",80,V-7,14)}${F(e,"angry",Z)}${Se(Z+16,12,r("MY GAME!"),{to:[Z+4,he()-2],shout:!0})}${F(t,"angry",Y)}${ni(Y,he()-6)}`,(e,t)=>`${F(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${xe}" stroke-width="1"><circle cx="18" cy="${he(.3)-10}" r="6"/><circle cx="26" cy="${he(.3)-12}" r="7"/><circle cx="33" cy="${he(.3)-9}" r="5"/></g>${go(17,he(.3)-3)}${Ve(42,70,-1,8)}${je("ball",104,V-7,14)}${F(t,"sad",Y)}`],newkid:[(e,t)=>`${F(t,"happy",Y,"hold")}${kt("lunchbox",Y,ea,17)}${F(e,"happy",Z)}${Se(Z+18,12,r("Sit with us?"),{to:[Z+3,he()-2]})}${ua(84,44,.9)}`,(e,t)=>`${F(e,"happy",Z)}${Se(Z+4,14,r("psst…"),{to:[Z+2,he()-2]})}${F(t,"sad",Y,"hold")}${kt("lunchbox",Y,ea,17)}${go(Y-22,44)}`,(e,t)=>`${F(e,"happy",30)}${Ve(54,70,-1,10)}${F(t,"sad",Y,"hold")}${kt("lunchbox",Y,ea,17)}<text x="${Y}" y="${he()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${je("notebook",80,V-9,20)}${F(e,"happy",Z)}${F(t,"happy",Y)}${Sl(Z+20,he()+4)}${Sl(Y-20,he()+4)}${Se(80,12,r("Try both!"),{to:[70,24]})}`,(e,t)=>`${je("notebook",80,V-9,20)}${F(e,"angry",Z)}${Se(Z+14,12,r("Bad idea!"),{to:[Z+3,he()-2],shout:!0})}${F(t,"sad",Y)}${Sl(Y-20,he()+4,!0)}`,(e,t)=>`${F(e,"happy",Z,"hold")}${kt("notebook",Z,ea,17)}${F(t,"angry",Y)}${Se(Y-10,12,r("Mine too!"),{to:[Y-3,he()-2]})}`]};function Sl(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${xe}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${xe}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function Jp(e,t,a,o){var n;let i=(n=Bb[e])==null?void 0:n[t];return i?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${V-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${i(a,o)}</svg>`:""}var bo=.42,uo=(e,t,a,o=bo)=>[e-70*o+t*o,V-194*o+a*o],Eb={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function Pt(e,t,a,o,i=bo){let n=Tn(Q(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),s=c=>`<path d="${c}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,d;if(o==="ears")d=s("M46 102Q24 94 38 64")+s("M94 102Q116 94 102 64");else if(o==="shakeL")d=s("M46 102Q24 104 6 110")+s("M94 102Q110 116 122 130");else{let c=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";d=s(c)+s(Eb[o]),o==="fist"&&(d+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${xe}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*i} ${V-194*i}) scale(${i})">${n}${d}</g>`}var Jt=(e,t,a,o="")=>F(e,t,a,o,bo),$n=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${V-196*t}) scale(${t})">${Tn(we({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,ot=(e,t,a,o="#6b5bd2",i=11,n=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${i}" font-weight="900" fill="${o}"${n?` transform="rotate(${n} ${e} ${t})"`:""}>${ya(a)}</text>`,Xp=(e,t,a,o="#ffd34d")=>`<path d="M${Array.from({length:16},(n,s)=>{let d=Math.PI*2*s/16,c=s%2?a*.55:a;return`${(e+Math.cos(d)*c).toFixed(1)} ${(t+Math.sin(d)*c).toFixed(1)}`}).join("L")}Z" fill="${o}" stroke="${xe}" stroke-width="1.4" stroke-linejoin="round"/>`,vn=e=>A[(A.indexOf(e)+3)%A.length],Rb={breathe:e=>{let[t,a]=uo(46,70,74),[o,i]=uo(46,124,128);return`${Jt(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${o} ${i}Q100 70 116 56" fill="none" stroke="${xe}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${xe}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${xe}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${ot(112,72,r("in… out…"),"#3a7cc2",10)}`},ask:e=>{let[t,a]=uo(46,112,50);return`${Pt(e,"happy",46,"raise")}${ta(t+8,a-6,4)}${ta(t-2,a-12,3)}${$n(128)}${Se(108,12,r("Help, please!"),{to:[64,24]})}`},corner:e=>`${je("sofa",116,V-24,58)}${Jt(e,"happy",50,"hold")}${kt("pillow",50,bo,22)}${ua(118,26,1.1)}${ot(92,22,r("ahh…"),"#3a7cc2",11)}`,squeeze:e=>{let[t,a]=uo(46,70,132);return`${Jt(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${xe}" stroke-width="1.4"/>${Ve(t-16,a,-1,6)}${Ve(t+16,a,1,6)}${ot(112,46,r("squish!"),"#c0559a",15,-8)}${ot(122,70,r("and let go"),"#3a7cc2",10)}`},tell:e=>`${Jt(e,"sad",44)}${$n(124,.4)}${Se(52,12,r("I feel upset."),{to:[48,22]})}${ua(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,o)=>{let i=Math.PI*(1.05-o/9*1.1);return ot(112+Math.cos(i)*40,64-Math.sin(i)*46,o+1,mo[o%4],12)}).join("");return`${Pt(e,"happy",40,"raise")}${t}`},hit:e=>{let t=vn(e),[a,o]=uo(52,130,93);return`${Jt(t,"sad",128)}${go(108,40)}${Pt(e,"angry",52,"fist")}${Xp(a+10,o,15)}${ot(a+10,o+4,r("POW!"),"#d64545",9)}`},shout:e=>{let t=vn(e);return`${Pt(t,"scared",130,"ears")}${Jt(e,"angry",40)}${Se(70,14,r("AAARGH!"),{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${Jt(e,"scared",34)}${Ve(58,60,-1,14)}${Ml(62,V-5)}${$n(126,.38,"sad")}${Se(126,12,r("Where?"),{to:[126,22]})}`,throw:e=>`${Pt(e,"angry",40,"throw")}${Jo(92,26,mo[1],30)}${Ve(92,26,1,8)}${je("cup",118,46,18,60)}${Ve(118,46,1,8)}${Xp(140,78,16,"#ffb3a7")}${ot(140,82,r("CRASH!"),"#d64545",8)}`,alarm:e=>`${je("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${ot(22,52,r("RING!"),"#d64545",10)}${je("door",138,V-26,52)}${Pt(e,"happy",86,"ears")}${Ve(66,66,1,10)}`,lost:e=>{let[t,a]=uo(44,70,132);return`${je("teddy-bear",124,V-34,30)}${je("box",124,V-16,36)}${ta(142,52,4)}${Jt(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${xe}" stroke-width="2"/>${ot(100,26,r("Look!"),"#3a7cc2",12)}`},no:e=>{let[t,a]=uo(44,112,50);return`${je("ball",12,V-6,13)}${Pt(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${xe}" stroke-width="1"/>${je("kite",132,20,30,-15)}${zl(96,70)}`},spill:e=>`<ellipse cx="128" cy="${V-1}" rx="14" ry="3" fill="#f5a83a" stroke="${xe}" stroke-width="1"/><path d="M120 ${V-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${xe}" stroke-width="1.2" stroke-linejoin="round"/>${Jt(e,"happy",50,"hold")}${kt("paper",50,bo,24)}${ta(70,56,4)}${ta(30,50,3)}${ot(118,40,r("Again!"),"#3a7cc2",12)}`,new:e=>`<path d="M104 ${V}L112 56M148 ${V}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${xe}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${je(t,102+a*22,32,18)}${ot(102+a*22,52,a+1,xe,8)}`).join("")}${Pt(e,"happy",44,"point")}`,lose:e=>`${je("game-board",80,V-7,24)}${Pt(e,"happy",50,"shake")}${Pt(vn(e),"happy",104,"shakeL")}${ta(77,50,4)}${Se(80,12,r("Good game!"),{to:[56,22]})}`,left:e=>{let t=vn(e),a=A[(A.indexOf(e)+5)%A.length];return`${Pt(e,"happy",36,"raise")}${Se(36,12,r("Next game?"),{to:[30,22]})}${F(t,"happy",104,"",.32)}${F(a,"happy",140,"",.32)}${je("ball",122,V-6,12)}`},test:e=>`${Jt(e,"happy",44,"hold")}${kt("notebook",44,bo,22)}${ot(96,40,r("A B C ✓"),"#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${xe}" stroke-width="1.2"/>${ta(118,16,3)}${ot(132,66,r("z z z"),"#6b5bd2",12)}`,chat:e=>`${Jt(e,"sad",44,"hold")}${e.extra==="aac"?"":kt("tablet",44,bo,20)}${$n(124,.4)}${Se(70,12,r("Look at this."),{to:[50,22]})}${ua(126,6,1)}`,mistake:e=>`<path d="M104 ${V}L112 56M148 ${V}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${xe}" stroke-width="2"/>${[0,1,2].map(t=>`${ot(104,26+t*12,t+1+".",xe,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?ot(146,27+t*12,r("✓"),"#2f8a57",11):""}`).join("")}${Pt(e,"happy",44,"point")}`,wait:e=>`${je("slide",124,V-30,62)}${Pt(e,"happy",42,"raise")}${Se(88,14,r("1, 2, 3…"),{to:[70,26]})}`};function eh(e,t){let a=Rb[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${V-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var er={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}};y(er,"*");var Ll={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}};y(Ll,"*");var Ze=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),th={id:"social",icon:P.social,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*71),[c,p]=d.shuffle(A),h=er[s]||er.join,f=d.shuffle(h.choices.map((u,g)=>({i:g,words:u[0],mood:u[1],then:u[2]})));return{target:s,a:c,b:p,scene:h,choices:f,chosen:null,good:!1,did:0,task:Ll[s]||Ll.join}},say:e=>e.good?Ze(e.task.say,e):r`${Ze(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?Ze(e.task.say,e):r`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return Qb(e);let a=e.chosen===null?null:e.choices.find(o=>o.i===e.chosen);return l`<div class="social">
      <p class="social-story">${Ze(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?l`<span class="social-said">${Ze(a.words,e)}</span>`:""}
          ${b(Q(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${M(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?r(", feels ")+a.mood:""}"
        >
          ${a?l`<span class="social-then ${e.good?"good":""}">${Ze(a.then,e)}</span>`:""}
          ${b(Q(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?l`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${Ze(a.words,e)} → ${Ze(a.then,e)}
          </p>`:""}
      <p class="social-q">${r`What could ${l`<b>${e.a.name}</b>`} say or do?`}</p>
      <div class="social-choices">
        ${e.choices.map(o=>l`<button
              class="social-choice ${t.wrongId===String(o.i)?"nope":""} ${e.good&&o.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${o.i}"
              data-drag="${o.i}"
            >
              <span class="social-words">${Ze(o.words,e)}</span>
              ${b(Jp(e.target,o.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let o=Number(a),i=e.choices.find(n=>n.i===o);if(i)return e.chosen=o,o!==0?(t.wrongId=a,t.wrongSay=r`${Ze(i.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${Ze(i.then,e).replace(/[“”]/g,"")} ${Ze(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=Ze(e.task.done,e),"right")}},drop(e,t,a,o){if(o==="say")return this.act.choose(e,t,a);if(o==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>r`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function Qb(e){let{need:t,tool:a}=e.task,o=e.did,i=o>=t,n=e.target,s=l`<b>${e.a.name}</b>`,d="",c=b(Q(e.b,i||n!=="fall"?"happy":"sad")),p=!1;if(n==="join"){let f=[0,1,...Array.from({length:o*2},(u,g)=>g+2)];d=l`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="${r`Tower, ${f.length} blocks`}"
    >
      ${f.map(u=>l`<span
            class="tb ${u>1?u%2?"theirs":"mine":""} ${u>=o*2&&u>1?"new":""}"
          ></span>`)}
    </div>`}else if(n==="turn")d=l`<div class="social-count" aria-live="polite"><b>${Math.min(o,5)}</b> / 5</div>`,c="";else if(n==="fall")p=!0,d=M("ball");else if(n==="drawing")d=l`<div
      class="social-wall ${i?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${r`Hang the picture here`}"
    >
      ${i?M("picture"):l`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(n==="bump"){let f=t-o;d=l`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${r`Spilled juice`}"
    >
      <span class="social-cup">${M("cup")}</span>
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <ellipse
          class="puddle"
          cx="60"
          cy="28"
          rx="${8+f*16}"
          ry="${4+f*6}"
          fill="#f2a33a"
          opacity="${f?.85:0}"
        />
        ${f?"":'<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`}else if(!d){let f={lose:["⚀","⚃","⚅"],group:[r("Idea 1"),r("Idea 2")]}[n]||[];d=l`<div
      class="social-generic ${i?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${Ze(e.task.say,e)}"
    >
      ${M(e.scene.prop)}${i&&!f.length?l`<span class="social-placed">${M(a)}</span>`:""}
      ${f.length?l`<span class="social-marks">${f.slice(0,o).map(u=>l`<b>${u}</b>`)}</span>`:""}
    </div>`}let h=e.choices.find(f=>f.i===0);return l`<div class="social doing social-${n}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${Ze(h.words,e)} → ${Ze(h.then,e)}</p>
    <p class="social-story">${Ze(e.task.say,e)}</p>
    <div class="social-scene">
      ${n==="turn"&&i?l`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${b(Q(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${r`${e.a.name} on the swing`}">
              ${b(Ur(e.a,"happy"))}${s}
            </div>`:l`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${b(Q(e.a,"happy"))}${s}
          </div>`}
      ${n==="turn"&&!i?l`<button
            class="social-swing ${o?"push"+o%2:""}"
            data-act="doit"
            aria-label="${r`Push ${e.b.name} on the swing`}"
          >
            ${b(Ur(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${n==="turn"?"":l`<span class="social-prop">${d}</span>`}
      ${c?l`<div
            class="social-kid them"
            ${p?l`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${c}${n==="fall"&&i?l`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:d}
    </div>
    ${i?l`<p class="social-result good" role="status">${Ze(e.task.done,e)}</p>`:""}
    ${a&&!i?l`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${Ze(e.task.say,e)}">
          ${M(a)}
        </button>`:""}
  </div>`}var ar={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}};y(ar,"*");var jl=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,ah=(e,[t,a],[o,i],n,s=40)=>`<g class="t-fly" style="--dx:${Math.round(t-o)}px;--dy:${Math.round(a-i)}px;--lift:${-s}px">${Nt(e,o-n/2,i-n/2,n)}</g>`,qb=`<path d="M180 156H224L221 141H184Z" fill="#c08850" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156L171 145L161 152Z" fill="#c08850" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M170 164L180 156H224L214 164Z" fill="#6e4a2a" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M214 164L224 156V188L214 196Z" fill="#c08850" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/>`,Fb=`<rect x="170" y="164" width="44" height="32" fill="#d9a066" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M192 166V194" stroke="#b37a3e" stroke-width="2"/>`,Sn='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',Ta="#3f8f5f",Al=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${Ta}" stroke="${q}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${Ta}" stroke="${q}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${Ta}" stroke="${q}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,oh={throw:[()=>({arms:D("l")+D("r",0,{hold:"beanbag",size:30}),back:jl(196,160)}),()=>({arms:D("l")+D("r",-160,{hold:"beanbag",size:30})}),()=>({arms:D("l")+D("r",-78,{from:-160}),back:ah("beanbag",Ko("r",-160),[194,163],26,60)})],balance:[()=>({arms:D("l")+D("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+jl(206,42)}),()=>({arms:D("l",-80)+D("r",-80)}),()=>({arms:D("l",-80)+D("r",-80),legs:Xo({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:D("l")+D("r"),legs:Xo({close:4}),back:Sn}),()=>({arms:D("l",-35)+D("r",-35),legs:Xo({close:4}),back:Sn,cls:"crouch"}),()=>({arms:D("l",-125)+D("r",-125),legs:Xo({close:4}),back:Sn,cls:"jump"}),()=>({arms:D("l",-35)+D("r",-35),legs:Xo({close:4}),back:Sn,cls:"landed"})],catch:[()=>({arms:D("l",45)+D("r",45)}),()=>({arms:D("l",45)+D("r",45),back:jl(206,64),front:ah("ball",[224,40],[70,112],30,30)}),()=>({arms:D("l",59)+D("r",59),holding:Nt("ball",54,104,32)})],coat:[()=>({arms:D("l",0,{sleeve:Ta})+D("r",0,{sleeve:Ta}),wear:Al(!0)}),()=>({arms:D("l",59,{sleeve:Ta})+D("r",59,{sleeve:Ta}),wear:Al(!1)}),()=>({arms:D("l",59,{sleeve:Ta})+D("r",125,{sleeve:Ta,from:59}),wear:Al(!1,!0)})]};function Db(e,t){let a=oh[e]||oh.throw,o=t<0?{arms:D("l")+D("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),i=e==="throw";return Ft({...o,back:(i?qb:"")+(o.back||""),front:(o.front||"")+(i?Fb:""),cls:o.cls||""})}var ih={id:"move",icon:P.move,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*73),c=ar[s]||ar.throw,p=c.steps.map((h,f)=>f);for(let h=0;h<6&&p.every((f,u)=>f===u);h++)p=d.shuffle(p);return{target:s,m:c,order:p,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?r("What comes next in the plan?"):r`${e.m.goal} What do we do first?`:e.phase==="do"?r`Your turn: ${si(e)[e.doing]}.`:e.phase==="check"?r("Did it work?"):r("What could make it easier?")},model(e){var t,a;return e.phase==="plan"?r`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?r`${si(e)[e.doing]}. Then tap Done.`:e.phase==="check"?r("Tap how it went."):r`Try this: ${((a=e.m.tips.find(o=>!e.tips.includes(o[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=si(e,!0);return l`<div class="move">
      <div class="move-goal ${e.reached?"reached":""}">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${rh(e)}-${e.tries}"
          >${b(Db(e.target,rh(e)))}</span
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
          ${e.phase==="plan"?e.m.steps.map(([o,i],n)=>l`<li
                    class="move-slot ${n<e.plan.length?"filled":""} ${n===e.plan.length?"next":""}"
                    ${n===e.plan.length?l`data-drop="slot"`:""}
                  >
                    <span class="move-num">${n+1}</span>
                    ${n<e.plan.length?l`<span class="move-icon" aria-hidden="true">${o}</span>${i}`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([o,i,n],s)=>l`<li
                    class="move-slot filled ${n?"tip":""} ${e.phase==="do"&&s===e.doing?"doing":""} ${e.phase==="do"&&s<e.doing?"did":""}"
                  >
                    <span class="move-num">${s+1}</span
                    ><span class="move-icon" aria-hidden="true">${o}</span>${i}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.map(o=>l`<button
                  ${ue(e.plan.includes(o),"card")}
                  class="move-card ${t.wrongId===String(o)?"nope":""}"
                  data-act="card"
                  data-arg="${o}"
                  data-drag="${o}"
                >
                  <span class="move-icon" aria-hidden="true">${e.m.steps[o][0]}</span>${e.m.steps[o][1]}
                  ${ve(e.plan.includes(o))}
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
                  </button>`:e.m.tips.map((o,i)=>[o,i]).filter(([o])=>!e.tips.includes(o[1])).map(([[o,i],n])=>l`<button class="move-card tip" data-act="tip" data-arg="${n}" data-drag="${n}">
                        <span class="move-icon" aria-hidden="true">${o}</span>${i}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let o=Number(a);return o!==e.plan.length?(t.wrongId=a,t.wrongSay=r`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(o),t.sayNow=e.m.steps[o][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=r`Your turn: ${si(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=si(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow=r("Did it work?"),"step")},worked(e){if(!(e.phase!=="check"||e.reached))return e.reached=!0,"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow=r("Good trying. Practise this plan again another day."),e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow=r("That’s OK. What could make it easier?"),"step")},tip(e,t,a){if(e.phase!=="tip")return;let o=e.m.tips[Number(a)];if(!(!o||e.tips.includes(o[1])))return e.tips.push(o[1]),e.phase="do",e.doing=0,t.sayNow=r`New plan: ${o[1]}.`,"step"}},drop(e,t,a,o){if(o==="slot")return this.act.card(e,t,a);if(o==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?r("You made a plan, tried it and checked it. That is how moves get easier."):r`Goal, plan, do, check: you did it! ${e.m.name}!`};function rh(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function si(e,t=!1){let a=[...e.tips.map(o=>[e.m.tips.find(n=>n[1]===o)[0],o,!0]),...e.m.steps.map(([o,i])=>[o,i,!1])];return t?a:a.map(o=>o[1])}var rr={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}};y(rr,"*");var or={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};y(or,"*");function Yb(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?Ft({arms:D("l",59)+D("r",59),holding:Nt(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?Ft({arms:D("l")+D("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${q}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${Nt(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):Ft({arms:D("l",59,{motion:"rub"})+D("r",59,{motion:"rub"}),holding:Nt(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||r("Pop!")}</text>`,box:"-10 -14 160 214"})}function Vb(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,o=M(t);return a&&t==="plate"&&(o=l`${M("plate")}<span class="on-plate">${M(e.s.prize)}</span>`),a&&t==="cup"&&(o=l`<span class="pour">${M(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${M("cup")}`),a&&t==="paper"&&(o=l`${M("paper")}${b('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),l`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${o}
  </div>`}var nh={id:"help",icon:P.help,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*79),c=rr[s]||rr.jar,p=["help",...d.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:s,s:c,words:d.shuffle(p),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?r`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:r("Give Teddy the “Help please” card."),cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return l`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a&&!e.used?l`data-drop="use" data-act="give" role="button" tabindex="0" aria-label="${e.s.use[1]}"`:l`role="img" aria-label="${r`Teddy`}"`}
          >
            ${b(Yb(e))}
          </div>
          ${Vb(e)}
        </div>
        ${e.used?"":l`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${M(e.s.prize)}<b>${r`Your ${v(e.s.prize)}`}</b>
            </button>`}
      </div>`}return l`<div class="help-game">
      ${e.helped?"":l`<p class="help-want">
            <span class="help-want-pic">${M(e.s.prize)}</span
            >${r`You want: ${l`<b>${r`the ${v(e.s.prize)}`}</b>`}`}
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${M(e.s.thing)} ${e.tried&&!e.helped?l`<b class="help-stuck">${e.s.stuck}</b>`:""}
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
              <span class="help-icon" aria-hidden="true">${or[a][0]}</span><b>${or[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!or[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?or[a][2].replace("{t}",v(e.s.thing)).replace("{stuck}",e.s.stuck):r`${or[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=r`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,o){if(o==="teddy")return this.act.word(e,t,a);if(o==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>r("You asked for help, and it worked!")};var ir={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};y(ir,"*");function Zb(e){return typeof e=="string"?l`<span class="story-thing">${M(e)}</span>`:e.fly?l`<span class="story-thing flying">${M(e.id)}</span>`:e.in?l`<span class="story-thing big combo"
      >${M(e.in)}<span class="story-in">${M(e.id)}</span></span
    >`:l`<span class="story-thing combo"
    >${M(e.id)}<span class="story-cover">${M(e.under)}</span></span
  >`}var sh={id:"story",icon:P.story,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*83),c=ir[s]||ir.rain,p=c.pages.map(h=>h.prompt[2]?d.shuffle(h.prompt[2]):[]);return{target:s,book:c,kid:A.find(h=>h.id===c.kid)||A[0],page:0,answered:!1,order:p}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?r("That is the end of the story. Tap “The end”."):t.prompt[0]==="guess"?t.more:r`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?r("Tap “The end”."):r("Turn the page."):t.prompt[0]==="pick"?r`It is the ${v(t.prompt[3])}.`:t.prompt[0]==="guess"?r("Any guess is fine. Choose one."):r("Talk about it together, then tap “We talked about it”.")},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[o,i]=a.prompt,n=e.page===e.book.pages.length-1;return l`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head">
            <b>${e.book.title}</b> ${r`· page ${e.page+1} of ${e.book.pages.length}`}
          </p>
          <div class="story-pic">
            <span class="story-kid">${b(Q(e.kid,a.mood))}</span>
            ${a.show.map(Zb)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?l`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${i}</b></p>
        ${e.answered?l`<button class="big-btn go" data-act="turn">
              ${n?r("✔ The end"):r("▶ Turn the page")}
            </button>`:o==="talk"?l`<button class="big-btn go" data-act="talked">${r`💬 We talked about it`}</button>`:l`<div class="story-choices">
                ${e.order[e.page].map(s=>l`<button
                      class="thing story-choice ${t.wrongId===s?"nope":""}"
                      data-act="answer"
                      data-arg="${s}"
                      data-drag="${s}"
                      aria-label="${v(s)}"
                    >
                      ${M(s)}<b>${v(s)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let o=e.book.pages[e.page];if(!(e.answered||o.prompt[0]==="talk"))return o.prompt[0]==="pick"&&a!==o.prompt[3]?(t.wrongId=a,t.wrongSay=r`That is the ${v(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=o.prompt[0]==="guess"?r`The ${v(a)}? ${o.more}`:o.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,o){return o==="page"?this.act.answer(e,t,a):void 0},praise:e=>r`The end of “${e.book.title}”. Thank you for reading together!`};var Mn="#2e3a3f",nr=e=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="action-pic">${e}</svg>`,zn={help:{word:"Help",pic:nr(`<path d="M11 29C8 27.5 7 25.5 5.6 22.4L3.7 18.6C3.1 17.3 4.5 15.9 5.8 16.7L9 19V8.6C9 6.7 12 6.7 12 8.6V15V5.6C12 3.7 15 3.7 15 5.6V15V6.6C15 4.7 18 4.7 18 6.6V15.5V9.2C18 7.3 21 7.3 21 9.2V20C21 25 18.6 29 15 29Z" fill="#f6d3b3" stroke="${Mn}" stroke-width="2" stroke-linejoin="round"/>`)},again:{word:"Again",pic:nr('<path d="M25.5 16.5A9.5 9.5 0 1 1 22 8.8" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round"/><path d="M24.6 3.6L23.6 10.2L17.2 9.4" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},break:{word:"Break",pic:nr(`<path d="M8.5 25H24A5.2 5.2 0 0 0 24.4 14.6A7.4 7.4 0 0 0 10.4 12.6A6.2 6.2 0 0 0 8.5 25Z" fill="#fff" stroke="${Mn}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 20H20" stroke="#9ec9e8" stroke-width="2" stroke-linecap="round"/>`)},change:{word:"Change my answer",pic:nr('<path d="M9 13H20A7 7 0 0 1 20 27H13" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round"/><path d="M14 7L8 13L14 19" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},else:{word:"Something else",pic:nr(`<path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H23.5A3.5 3.5 0 0 1 27 7.5V18.5A3.5 3.5 0 0 1 23.5 22H14L8 27.5V22H8.5A3.5 3.5 0 0 1 5 18.5Z" fill="#e9e2fb" stroke="${Mn}" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="2" fill="#6a4fb5"/><circle cx="16" cy="13" r="2" fill="#6a4fb5"/><circle cx="21.5" cy="13" r="2" fill="#6a4fb5"/>`)},finished:{word:"Finished",pic:nr(`<circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${Mn}" stroke-width="2"/><path d="M9.5 16.5L14 21L22.5 11.8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`)}},ga=e=>b(zn[e].pic),$t=e=>l`${b(zn[e].pic)}<span>${zn[e].word}</span>`;y(zn,["word"]);var lr={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}};y(lr,"*");var li={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},Gb={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},Ub={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},sr=150,lh="#d9534f",di={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${q}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${q}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${lh}" stroke="${q}" stroke-width="2.5"/><path d="M70 92V160" stroke="${q}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${q}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${q}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${q}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${q}" stroke-width="2.5"/>`};function _b(e,t){let a=Gb[e]||[],o=a[t]||{},i=a.slice(0,t+1),n=new Set(i.map(g=>g.wear).filter(Boolean)),s=g=>o.wear===g?"t-new":"",d="";n.has("shoes")&&(d+=`<g class="${s("shoes")}">${di.shoes}</g>`),n.has("coat")&&(d+=`<g class="${s("coat")}">${di.coat}</g>`),n.has("bag")&&(d+=`<g class="${s("bag")}">${di.bagStraps}</g>`),n.has("hat")&&(d+=`<g class="t-hat ${s("hat")}">${di.hat}</g>`);let c=n.has("coat")?lh:"",p="";if(o.tap){let[g,m]=Ko("r",li.tap);p+=`<path d="M${g+22} ${m-44}H${g+2}Q${g-6} ${m-44} ${g-6} ${m-36}V${m-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${g+10}" y="${m-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${g+22}" y="${m-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,p+=[0,1,2].map(w=>`<ellipse class="t-drop" style="--i:${w}" cx="${g-6+(w-1)*3}" cy="${m-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(o.bubbles){let[g,m]=o.tap?Ko("r",li.tap):[70,126];p+=[0,1,2,3].map(w=>`<circle class="t-bubble" style="--i:${w}" cx="${g-12+w*8}" cy="${m-2+w%2*6}" r="${4+w%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let h=D("l",li[o.l]||0,{hold:o.hl,motion:o.motion,sleeve:c})+D("r",li[o.r]||0,{hold:o.hr,motion:o.motion,sleeve:c}),f=n.has("bag")?`<g class="${s("bag")}">${di.bagBack}</g>`:"",u="";if(e==="table"){let g=i.map(m=>m.lay).filter(Boolean);u=`<path d="M136 ${sr+4}V196M220 ${sr+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${sr}" width="112" height="8" rx="3" fill="#b8865a" stroke="${q}" stroke-width="2"/>`+g.map(m=>{let[w,S]=Ub[m];if(m!==o.lay)return Nt(m,w-S/2,sr-S+2,S);let[j,be]=Ko("r",li.table);return`<g class="t-new t-laid" style="--dx:${Math.round(j-w)}px;--dy:${Math.round(be-(sr-S/2))}px">${Nt(m,w-S/2,sr-S+2,S)}</g>`}).join("")}return Ft({arms:h,wear:d,behind:f,holding:p,front:u,cls:o.hop?"hop":""})}var dh={id:"model",icon:P.model,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*89),c=lr[s]||lr.wash,p=c.steps.map((h,f)=>f);for(let h=0;h<6&&p.every((f,u)=>f===u);h++)p=d.shuffle(p);return{target:s,show:c,phase:"watch",seen:0,done:[],order:p}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?r("What did you do next? Do it, then put the card in the Done row."):r`Now you do it for real! Do the first step, then put its card in the Done row.`},model:e=>{var t;return e.phase==="watch"?r("Tap “Next step” to watch the next one."):r`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[o,i]=a[e.seen];return l`<div class="model">
        <p class="model-title">${r`${l`<b>${e.show.name}</b>`} · Teddy shows you`}</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${b(_b(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">${r`Step ${e.seen+1} of ${a.length}`}</span>
            <span class="model-pic">${M(o)}</span>
            <b>${i}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((n,s)=>l`<span class="${s<=e.seen?"on":""}"></span>`)}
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
        ${a.map(([o,i],n)=>l`<li class="${n<e.done.length?"filled":""} ${n===e.done.length?"next":""}">
              <span class="move-num">${n+1}</span>
              ${n<e.done.length?l`${M(o)}<span>${i}</span><i aria-hidden="true">✔</i>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.map(o=>l`<button
              ${ue(e.done.includes(o),"card")}
              class="model-card ${t.wrongId===String(o)?"nope":""}"
              data-act="did"
              data-arg="${o}"
              data-drag="${o}"
            >
              ${M(a[o][0])}<span>${a[o][1]}</span> ${ve(e.done.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let o=Number(a);return o!==e.done.length?(t.wrongId=a,t.wrongSay=r`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(o),e.done.length===e.show.steps.length?"right":(t.sayNow=r`Done: ${e.show.steps[o][1]}.`,"step"))}},drop(e,t,a,o){return o==="done"?this.act.did(e,t,a):void 0},praise:e=>r`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var Il=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}];y(Il,["box","a","b"]);var ch={id:"tenframe",icon:P.tenframe,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){var p;let s=z(t,a,e,o,i,(n==null?void 0:n.bag)||[]);(p=n==null?void 0:n.bag)==null||p.push(s);let d=Math.max(1,Math.min(9,Number(s)||7)),c=Il[(o+i%3)%Il.length];return{target:String(d),n:d,th:c,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:o}=e.th;return e.phase==="red"?r`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?r`Fill the empty spaces with ${o[1]}, to make 10.`:r`How many ${o[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?r`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?r`Put a ${e.th.b[0]} in every empty space.`:r`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(s,d)=>d<e.red?"red":d<e.red+e.blue?"blue":""),{a:o,b:i,box:n}=e.th;return l`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${r("{box}: {a}: {na}, {b}: {nb}, empty: {ne}",{box:n,a:o[2],b:i[2],na:e.red,nb:e.blue,ne:10-e.red-e.blue})}"
        >
          ${a.map((s,d)=>s==="red"&&e.phase==="red"?l`<button class="tf-cell" data-act="takeRed" aria-label="${r`Take a ${o[0]} out`}">
                  <span class="tf-counter red"></span>
                </button>`:l`<span class="tf-cell ${!s&&e.phase==="blue"?"empty-glow":""}"
                  >${s?l`<span class="tf-counter ${s}"></span>`:""}</span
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
                ${[1,2,3,4,5,6,7,8,9].map(s=>l`<button
                      class="tf-num ${t.wrongId===String(s)?"nope":""}"
                      data-act="many"
                      data-arg="${s}"
                    >
                      ${s}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=r`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=r`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=r`That is ${e.red}. We need ${e.n}. ${e.red<e.n?r("Put more in."):r("Take some off.")}`,"wrong"):(e.phase="blue",t.sayNow=r`Yes, ${e.n}! ${e.n>5?r`A full row is 5, and ${e.n-5} more. `:e.n===5?r("One full row is 5. "):""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=r`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=r`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,o){if(o==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>r`${e.n} and ${10-e.n} make 10!`};var Ke=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]];y(Ke,"*");var cr={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}};y(cr,"*");var ph={id:"retell",icon:P.retell,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*101),c=cr[s]||cr.kite,p=Ke.map((h,f)=>f);for(let h=0;h<6&&p.every((f,u)=>f===u);h++)p=d.shuffle(p);return{target:s,tale:c,kid:A.find(h=>h.id===c.kid)||A[0],phase:"listen",heard:0,placed:0,order:p}},say(e){return e.phase==="listen"?e.heard?dr(e,Ke[e.heard][0]):r`Listen: “${e.tale.title}”. ${dr(e,"who")}`:e.phase==="build"?r`Build the story map. ${Ke[e.placed][3]} Find that card.`:r("Now tell the whole story to your grown-up. Use the cards to help you.")},model(e){return e.phase==="listen"?r("Listen, then tap “Next”."):e.phase==="build"?`${Ke[e.placed][2]}: ${dr(e,Ke[e.placed][0])}`:r`Start with: “${dr(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,o]=Ke[e.heard];return l`<div class="retell">
        <p class="retell-title">${r`${l`<b>${e.tale.title}</b>`} · listen`}</p>
        <div class="retell-big">${Nl(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${Ke.map((i,n)=>l`<span class="${n<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="${r`Next (${o})`}" data-part="${a}">
          ${e.heard<Ke.length-1?r("▶ Next"):r("✔ Build the story")}
        </button>
      </div>`}return l`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="${r`Story map`}">
        ${Ke.map(([,a,o],i)=>l`<li
              class="${i<e.placed?"filled":""} ${e.phase==="build"&&i===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${o}</span>
              ${i<e.placed||e.phase==="tell"?Nl(e,i):l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?l`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>l`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${Nl(e,a)}
                  </button>`)}
          </div>`:l`<button class="big-btn go" data-act="told">${r`✔ I told the story`}</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<Ke.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let o=Number(a);if(o>=e.placed&&o<Ke.length)return o!==e.placed?(t.wrongId=a,t.wrongSay=r`That card is the ${Ke[o][2].toLowerCase()}. ${Ke[e.placed][3]}`,"wrong"):(e.placed++,e.placed===Ke.length?(e.phase="tell",t.sayNow=r("The story map is ready! Now tell the whole story to your grown-up.")):t.sayNow=`${Ke[o][2]}: ${dr(e,Ke[o][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,o){return o==="map"?this.act.place(e,t,a):void 0},praise:e=>r`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function dr(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function Nl(e,t,a=!1){let o=Ke[t][0],i=o==="who"?l`<span class="retell-kid">${b(Q(e.kid,"happy"))}</span>`:M(e.tale[o][0]);return l`<span class="retell-face ${a?"big":""}"
    >${i}<span class="retell-words">${dr(e,o)}</span></span
  >`}var Ln=e=>e.map(t=>`/${t}/`).join(" … "),hh={id:"soundbox",icon:P.soundbox,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){var f;let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*97),c=xt[s]||xt.sun,p=(f=t.child.taught)!=null&&f.length?t.child.taught:Bt.slice(0,12),h=d.shuffle(p.filter(u=>!c.includes(u))).slice(0,t.child.calm?1:2);return{target:s,sounds:c,phase:"push",filled:0,tiles:d.shuffle([...c,...h]),used:[]}},say(e){let t=v(e.target);return e.phase==="push"?e.filled?r`Next sound. Push a counter into the next box. (${Ln(e.sounds)})`:r`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${Ln(e.sounds)}.`:r`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?r`Say it slowly: ${Ln(e.sounds)}. One counter for each sound.`:r`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((o,i)=>o===t&&!e.used.includes(i))}"]`},view(e,t){let a=e.sounds.length;return l`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${M(e.target)}</span>
        <b>${v(e.target)}</b>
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
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=r`/${a}/. ${e.sounds.length} sounds in “${v(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let o=Number(a),i=e.tiles[o];if(!(i===void 0||e.used.includes(o)))return i!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=r`That says /${i}/. Listen: ${Ln(e.sounds)}.`,"wrong"):(e.used.push(o),e.used.length===e.sounds.length?"right":(t.sayNow=`/${i}/`,"step"))}},drop(e,t,a,o){if(o==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=v(e.target),a=e.sounds.filter(i=>i.length>1).map(i=>`“${i}”`),o=a.length?r` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?r("are one sound each"):r("is one sound")}.`:"";return`${e.sounds.join(" – ")}: ${t}!${o}`}};var jn=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function N(e,t=""){if(!e)return"";let a=/^[a-z][a-z0-9-]*$/.test(e)&&Vo(e)?`<img src="${jn(ha(e))}" alt="" draggable="false"/>`:`<span class="tok-emoji">${jn(e)}</span>`;return`<span class="tok ${jn(t)}" aria-hidden="true">${a}</span>`}var Kb=[[/walks? (away|off)|turns away/i,"🚶"],[/grabs/i,"✋"],[/reading a book/i,"book"],[/\bLOL\b|haha|lol\b/i,"😂"],[/whatever|everyone knows/i,"🙄"],[/boring/i,"🥱"],[/silly|aren’t real/i,"🙄"],[/gross/i,"🤢"],[/who added/i,"🤨"],[/for babies/i,"🍼"],[/only for us|don’t come|doing everything myself/i,"🚫"],[/hates me|doesn’t like me|nobody (will|wants)/i,"💔"],[/loves me/i,"🌍"],[/fights to have me/i,"🥇"],[/best at maths/i,"🏆"],[/angry|ignoring/i,"😠"],[/terrible|in trouble/i,"😰"],[/perfect/i,"💯"],[/fail school/i,"🏫"],[/never playing|never get anything/i,"🚫"],[/maths/i,"➗"],[/concentrat/i,"🤔"],[/frown/i,"🙁"],[/good effort/i,"⭐"],[/didn’t say anything/i,"💬"],[/improving/i,"📈"],[/questions right|more right/i,"✅"],[/questions wrong/i,"❌"],[/new work/i,"workbook"],[/picked second/i,"🥈"],[/picked their best friends/i,"👫"],[/lots of people/i,"🤝"],[/picked last/i,"🙋"],[/asked me to play|play with (me|you)|lots of people/i,"🤝"],[/might not have seen|seen me|can i see/i,"👀"],[/glasses/i,"eyeglasses"],[/pile of books|library book|read a chapter/i,"book"],[/wave|say hi/i,"👋"],[/hasn’t replied|two hours|what time/i,"clock"],[/battery/i,"battery"],[/long message/i,"📜"],[/swim/i,"🏊"],[/fun day/i,"🎡"],[/played really hard|unlucky/i,"💪"],[/score|football|match/i,"soccer-ball"],[/tuesday/i,"📅"],[/film|cinema/i,"🎬"],[/volcano|erupt/i,"🌋"],[/play games/i,"🎮"],[/drawing|draw one/i,"🎨"],[/sit next to me/i,"💺"],[/lunch/i,"🍽️"],[/classroom door/i,"door"],[/🍕|pizza/i,"🍕"],[/its name/i,"🏷️"],[/meet him/i,"🐶"],[/shoes/i,"shoe"],[/sea\b|seaside/i,"🌊"],[/shells/i,"shell"],[/pencil/i,"pencil"],[/hungry/i,"😋"],[/\bcat\b|scaredy/i,"🐱"],[/trains/i,"train"],[/did it hurt/i,"🩹"],[/swings/i,"swing"],[/pillow/i,"pillow"],[/car\b/i,"🚗"],[/snack/i,"apple"],[/homework/i,"workbook"],[/shower/i,"shower"],[/pack bag/i,"backpack"],[/wrap the present/i,"present"],[/make a card/i,"card"],[/tidy/i,"broom"],[/walk the dog/i,"🐕"],[/piano/i,"piano"],[/grandma/i,"👵"],[/birthday party/i,"cake"],[/library/i,"📚"],[/dinner/i,"🍽️"]];function pt(e){let t=Ac(e);for(let[a,o]of Kb)if(a.test(t))return o;return""}var Sa=(e,t="",a="0 0 40 40")=>`<span class="tok ${jn(t)}" aria-hidden="true"><svg viewBox="${a}">${e}</svg></span>`,Xb="#9aa6b2",An="#2e3a3f",pr=(e,t="")=>Sa(Array.from({length:e},(a,o)=>`<circle cx="${20+(o-(e-1)/2)*11}" cy="20" r="4.5" fill="${Xb}" stroke="${An}" stroke-width="1.5"/>`).join(""),t);var hr=(e,t="")=>Sa(`<circle cx="20" cy="20" r="13" fill="${e}" stroke="${An}" stroke-width="2"/>`,t);function fh(e,t=""){let a="";return e==="stripes"&&(a=[14,20,26].map(o=>`<path d="M9 ${o}H31" stroke="#fff" stroke-width="3"/>`).join("")),e==="dots"&&(a=[[14,14],[26,14],[14,26],[26,26]].map(([o,i])=>`<circle cx="${o}" cy="${i}" r="3" fill="#fff"/>`).join("")),e==="stars"&&(a=[[15,15],[25,26]].map(([o,i])=>`<path d="M${o} ${i-5}L${o+1.6} ${i-1.5}L${o+5} ${i-1.2}L${o+2.4} ${i+1.2}L${o+3.2} ${i+5}L${o} ${i+3}L${o-3.2} ${i+5}L${o-2.4} ${i+1.2}L${o-5} ${i-1.2}L${o-1.6} ${i-1.5}Z" fill="#ffe27a" stroke="${An}" stroke-width=".8"/>`).join("")),Sa(`<rect x="6" y="6" width="28" height="28" rx="5" fill="#6f7f8f" stroke="${An}" stroke-width="2"/>${a}`,t)}var In=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]];y(In,"*");var wo={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]};y(wo,"*");var ci={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]};y(ci,"*");var fr={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}};y(fr,"*");var Cl={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]};y(Cl,"*");var pi=e=>Cl[e.chosen==="own"?e.target:e.chosen]||Cl.breathe,gh=["1 2 3","4 5 6","7 8 9 10"],Jb=["bed","box","basket"],Pl=["kite","puzzle","toy-car"],Ol=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]];y(Ol,"*");var uh=e=>In[e-1][1].toLowerCase(),ew={1:"😌",2:"😕",3:"😟",4:"😣",5:"😫"},mh={id:"thermo",icon:P.thermo,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*103),c=fr[s]||fr.alarm,p=d.shuffle(Object.keys(wo).filter(u=>wo[u][1]!==c.own[1])).slice(0,2),h=d.pick(Object.keys(ci)),f=d.shuffle(["own",...p,h]);return{target:s,w:c,kid:A.find(u=>u.id===c.kid)||A[0],level:0,calmed:0,cards:f}},say(e){return e.doing?`${pi(e)[2]}.`:e.level?r`${e.level===1?r("Calm, even so"):`${In[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:r`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?r`Something that helps: ${e.w.own[1].toLowerCase()}.`:r("Any number is fine. Choose how big it would feel for you."),cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return l`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${b(Q(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${M(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="${r`Feelings thermometer`}">
        ${[...In].reverse().map(([o,i,n])=>l`<button
                class="thermo-step ${a&&o<=a?"lit":""} ${a===o?"here":""}"
                style="--c:${n}"
                data-act="rate"
                data-arg="${o}"
                data-drop="level-${o}"
                aria-pressed="${a===o?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${o}</b>${b(N(ew[o],"sm"))}<span>${i}</span>
              </button>`)}
        ${e.level?"":l`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?tw(e):""}
      ${e.level&&!e.doing?l`<div class="thermo-cards" role="group" aria-label="${r`What could help?`}">
            ${e.cards.map(o=>{let[i,n]=o==="own"?e.w.own:wo[o]||ci[o];return l`<button
                class="thermo-card ${t.wrongId===o?"nope":""} ${e.calmed&&o===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${o}"
                data-drag="${o}"
              >
                ${b(eh(o==="own"?e.target:o,e.kid)||`<span aria-hidden="true">${i}</span>`)}<b>${n}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let o=Math.max(1,Math.min(5,Number(a)||3));return e.level=o,t.sayNow=o>=4?r`${o}: ${uh(o)}. That is a big feeling. Lots of people would feel like that.`:o===1?r("1: calm. Some people stay calm. Others would feel bigger."):r`${o}: ${uh(o)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(ci[a])return t.wrongId=a,t.wrongSay=r`${ci[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!wo[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${pi(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[o,i]=pi(e);return o==="pick"&&e.did===0&&(e.toy=Pl[Number(a)]||Pl[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/i)),e.did<i?(t.sayNow=o==="pick"?r`The ${v(e.toy)}! Play with it.`:o==="plan"?Ol[e.did-1][1]+".":o==="count"?gh[e.did-1]:o==="search"?r("Not here."):o==="breathe"?r("In… and out."):"","step"):(e.calmed=1,"right")}},drop(e,t,a,o){return e.doing?o==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&o.startsWith("level-")?this.act.rate(e,t,o.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:wo[e.chosen],o=(e.chosen==="own"?{test:r("Practised! "),mistake:r("All fixed! "),lose:r("Good game! ")}:{})[e.target]||{search:r("Found it! "),draw:r("A new picture! "),plan:r("Now I know what comes next. ")}[pi(e)[0]]||"";return r`${o}${t}. That helps! ${e.kid.name} feels calm again.`}};function tw(e){let[t,a,o,i]=pi(e),n=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),s=e.did,d=s>=a,c=l`<span class="th-dots" aria-label="${r`${s} of ${a}`}"
    >${Array.from({length:a},(u,g)=>l`<i class="${g<s?"on":""}"></i>`)}</span
  >`,p="";t==="breathe"?p=l`<span class="th-balloon ${s?"b"+s%2:""}" aria-hidden="true"></span>`:t==="squeeze"?p=l`<span class="th-hands ${s?"s"+s%2:""}" aria-hidden="true">🤲</span>`:t==="count"?p=l`<span class="th-count">${gh.slice(0,s).join(" ")||"…"}</span>`:t==="walk"?p=l`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${s/a*70}%"
        >${b(Q(e.kid,d?"happy":e.w.mood))}</span
      ><span class="th-dest">${i}</span></span
    >`:t==="search"?p=l`<span class="th-search"
      >${Jb.map((u,g)=>l`<button
            class="th-spot ${g<s?"looked":""}"
            ${g<s?"disabled":l`data-act="calm" data-drop="calm"`}
            aria-label="${r`Look by the ${u}`}"
          >
            ${M(u)}${g<s?g===a-1?l`<span class="th-found">${M(e.w.pic)}</span>`:l`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?p=s?l`<span class="th-play ${d?"did":""}"
          ><span class="th-walker-still">${b(Q(e.kid,d?"happy":"sad"))}</span
          ><span class="th-toy">${M(e.toy)}</span></span
        >`:l`<span class="th-search"
          >${Pl.map((u,g)=>l`<button class="th-spot" data-act="calm" data-arg="${g}" aria-label="${v(u)}">
                ${M(u)}
              </button>`)}</span
        >`:t==="draw"?p=l`<span
      class="th-paper"
      role="img"
      aria-label="${n?r`${s} lines written`:r`New paper, ${s} lines drawn`}"
      >${M("paper")}${b(`<svg viewBox="0 0 100 100" aria-hidden="true">${(n?[0,1,2].map(u=>`<path d="M22 ${34+u*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+u*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,s).join("")}</svg>`)}</span
    >`:t==="plan"?p=l`<span class="th-plan"
      >${Ol.map(([u,g],m)=>l`<span class="th-step ${m<s?"seen":""} ${m===s-1?"now":""}"
            >${m<s?M(u):l`<b>?</b>`}<small>${m<s?g:""}</small></span
          >`)}</span
    >`:p=l`<span class="th-once ${d?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[h,f]=e.chosen==="own"?e.w.own:wo[e.chosen];return l`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${h}</span> ${f}</p>
    <div class="th-show">${p}</div>
    ${d||t==="search"||t==="pick"&&!s?"":l`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?r("Play"):o}"
        >
          ${b(N(h,"sm"))}${t==="pick"?r("Play"):o}
        </button>`}
    ${a>1?c:""}
  </div>`}var Hl={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},Wl={child:"You",adult:"Grown-up"};y(Wl,"*");var ur={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}};y(ur,["name","piece","where"]);var bh={id:"turns",icon:P.turns,make({goal:e,state:t,entry:a,round:o,seed:i}){let n=z(t,a,e,o,i),s=ur[n]?n:"tower";return{target:s,b:ur[s],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?r`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?r("Now pass the turn star to your grown-up."):r("Grown-up: pass the turn star back to the child."):e.turn==="child"?e.pieces.length?r`Your turn! Choose a ${t} and put it ${e.b.where}.`:r`Your turn! Choose a ${t} and put it down.`:e.pieces.length?r`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.b.where}.`:r`Grown-up’s turn. Grown-up: choose a ${t} and put it down.`},model(e){return e.phase==="look"?r`Point to the ${k(e.pieces.at(-1).colour)} ${e.b.piece}, the last one.`:e.phase==="pass"?r("Give the star to the other player."):r`${e.turn==="child"?r("You"):r("The grown-up")} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=o=>l`<div
        class="turns-tray ${o} ${e.turn===o?"now":""}"
        data-drop="${o}"
        role="group"
        aria-label="${Wl[o]}"
      >
        <b class="turns-who">${Wl[o]}</b>
        ${e.turn===o&&e.phase!=="look"?l`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="${r`Turn star`}"
              >⭐</span
            >`:l`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Hl).map(([i,n])=>l`<button
                class="turns-piece ${e.target}"
                style="--c:${n}"
                data-act="add"
                data-arg="${o}:${i}"
                data-drag="${o}:${i}"
                aria-label="${k(i)} ${k(e.b.piece)}"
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
                style="--c:${Hl[o.colour]}"
                data-act="look"
                data-arg="${i}"
                aria-label="${r`${k(o.colour)} ${e.b.piece}, added by ${o.by==="child"?r("you"):r("the grown-up")}`}"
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
    </div>`},act:{add(e,t,a){let[o,i]=String(a).split(":");if(!(e.phase!=="place"||!Hl[i]))return o!==e.turn?(t.sayNow=e.turn==="child"?r("Wait: it is your turn. The star shows whose turn it is."):r("Wait: it is the grown-up’s turn. The star shows whose turn it is."),"miss"):(e.pieces.push({by:o,colour:i}),e.pieces.length>=e.size?"right":o==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=r`A ${k(i)} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let o=Number(a);return o!==e.pieces.length-1?(t.wrongId=a,t.sayNow=r`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=r`Yes! The grown-up added a ${k(e.pieces[o].colour)} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,o){if(a==="star")return o!==e.turn&&(o==="child"||o==="adult")?this.act.pass(e):void 0;if(o==="build")return this.act.add(e,t,a)},praise:e=>r`You built ${e.b.name} together, taking turns: ${e.size} × ${e.b.piece}!`};var wh="#2e3a3f",aw=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${wh}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${wh}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Nn=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),ow=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],xh=e=>e<4?r("top shelf"):r("bottom shelf"),yh={id:"spot",icon:P.spot,make({goal:e,state:t,entry:a,round:o,seed:i}){z(t,a,e,o,i);let n=T(i+o*97),s=t.child.calm?2:Math.min(4,2+Math.min(o,2)+E(t.child)),d=n.shuffle(ow),c=d.slice(0,Nn.length),p=d.slice(Nn.length),h=n.shuffle(Nn.map((u,g)=>g)).slice(0,s),f=c.slice();return h.forEach((u,g)=>f[u]=g%3===1?"":p[g]),{target:String(s),left:c,right:f,diffs:h,found:[]}},say:e=>e.found.length?r`${e.diffs.length-e.found.length} more!`:r`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return r`Look at the ${xh(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(o,i)=>l`<div
        class="spot-pic spot-${i}"
        role="group"
        aria-label="${i==="left"?r("First picture"):r("Second picture")}"
      >
        ${b(aw)}
        ${Nn.map(({x:n,y:s},d)=>{let c=o[d];return l`<button
            class="spot-place ${e.found.includes(d)?"circled":""} ${t.wrongId===String(d)?"nope":""}"
            style="left:${(n-44)/400*100}%;top:${(s-80)/250*100}%"
            data-act="look"
            data-arg="${d}"
            aria-label="${r`${xh(d)}, place ${d%4+1}: ${c?v(c):r("nothing")}`}"
          >
            ${c?M(c):""}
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
    </div>`},act:{look(e,t,a){let o=Number(a);if(!(e.found.includes(o)||e.found.length===e.diffs.length))return e.diffs.includes(o)?(e.found.push(o),e.found.length===e.diffs.length?"right":(t.sayNow=r`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(o),t.wrongSay=r("Those look the same. Look again."),"wrong")}},praise:e=>r`You found all ${e.diffs.length}! Careful looking.`};var kh={id:"grid",icon:P.grid,make({goal:e,state:t,entry:a,round:o,seed:i}){z(t,a,e,o,i);let n=T(i+o*53),s=t.child.calm?3:3+Math.min(o,2)+E(t.child),d=s<=4?3:4,c=n.shuffle(Array.from({length:d*d},(p,h)=>h)).slice(0,s).sort((p,h)=>p-h);return{target:String(s),size:d,cells:c,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?r("Look again. Tap Hide when you remember."):r`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?r("Some are in the wrong place."):r("Put the stars back."),model:e=>e.phase==="recall"?r("Say where they were: “top corner, middle…”. Then tap that square."):r("Say where the stars are: “top corner, middle…”. Then tap Hide."),cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return l`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?l`${r`${l`<b>${r`${e.cells.length} stars`}</b>`} · look carefully`}`:l`${r`${l`<b>${r`${e.placed.length} of ${e.cells.length}`}</b>`} stars back`}`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="${r`Grid`}">
        ${Array.from({length:t},(o,i)=>{let n=a?e.cells.includes(i):e.placed.includes(i),s=e.phase==="check"?e.placed.includes(i)&&!e.cells.includes(i)?"wrong":e.placed.includes(i)?"good":"":"";return l`<button
            class="grid-cell ${n?"on":""} ${s}"
            data-act="cell"
            data-arg="${i}"
            aria-label="${r`Row ${Math.floor(i/e.size)+1}, square ${i%e.size+1}${n?r(": star"):""}`}"
            aria-pressed="${n?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${n?b(Go(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?l`<button class="big-btn go" data-act="hide">${r`🙈 I remember! Hide them`}</button>`:e.phase==="check"?l`<button
              class="big-btn go"
              data-act="lookAgain"
              aria-label="${r`Again: show the stars again`}"
            >
              ${$t("again")}
            </button>`:l`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>b(Go(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let o=Number(a);return e.placed.includes(o)?(e.placed=e.placed.filter(i=>i!==o),"step"):(e.placed.push(o),e.placed.length<e.cells.length?"step":e.placed.every(i=>e.cells.includes(i))?"right":(e.phase="check",t.wrongSay=r("Some are in the wrong place. Look again."),"wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>r`All ${e.cells.length} stars in the right place!`};var Bl={jungle:{name:"the jungle",things:["navigation-compass","flashlight","map","rope","water-bottle","sun-hat","camera","headlamp","shovel","banana","feather","pinecone"]},beach:{name:"the beach",things:["shell","bucket","shovel","sunglasses","beach-ball","flip-flop","sand-mold","sun-hat","kite","tiny-crab-shell","umbrella","water-bottle"]},camp:{name:"the camp",things:["lantern","sleeping-bag","pinecone","marshmallow","flashlight","kettle","map","acorn","log","mug","navigation-compass","rope"]},attic:{name:"the attic",things:["teddy-bear","clock","book","lamp","photo-album","suitcase","hat","key","candle","drum","doll","puzzle-box"]}};y(Bl,"*");var rw={jungle:"leaf",beach:"rock",camp:"leaf",attic:"cloth"},$h='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>',iw='<svg viewBox="0 0 120 120" aria-hidden="true" class="scout-bag-art"><path d="M42 26Q42 8 60 8Q78 8 78 26" fill="none" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/><path d="M24 40Q24 24 42 22H78Q96 24 96 40V104Q96 114 86 114H34Q24 114 24 104Z" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5" stroke-linejoin="round"/><path d="M24 52Q60 62 96 52" fill="none" stroke="#b86a28" stroke-width="3"/><rect x="36" y="68" width="48" height="34" rx="9" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><path d="M36 80H84" stroke="#2b2118" stroke-width="2.5"/><circle cx="60" cy="80" r="3.5" fill="#2b2118"/><circle cx="96" cy="96" r="6" fill="none" stroke="#8a6a3a" stroke-width="3"/></svg>',nw=(e,t)=>{let a=t?' transform="scale(-1 1) translate(-60 0)"':"";return e==="rock"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`:e==="cloth"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${a} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`:`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${a} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`},vh={id:"scout",icon:$h,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=Bl[s]||Bl.camp,c=T(i+o*41),p=c.shuffle(d.things),h=p.slice(0,3),f=c.shuffle(p.slice(0,10)).map((u,g)=>({id:u,tilt:c.int(31)-15,lift:c.int(3),cover:g%3===1?c.int(2)?"l":"r":""}));return{target:s,name:d.name,cover:rw[s]||"leaf",need:h,spread:f,found:[]}},say:e=>e.found.length?r`${3-e.found.length} more to find. Look at the shapes on the list.`:r`Explorer, we lost three things at ${e.name}! Find the shapes on the list and put them in the backpack.`,model(e){let t=e.need.find(a=>!e.found.includes(a));return r`Find the ${v(t)}. Put it in the backpack.`},cue(e){return`[data-act="scout"][data-arg="${e.need.find(a=>!e.found.includes(a))}"]`},view(e,t){return l`<div class="scout scene-${e.target}">
      <div class="scout-scene" role="group" aria-label="${r`Things at ${e.name}`}">
        ${e.spread.map(a=>l`<span class="scout-spot lift-${a.lift}" style="--tilt:${a.tilt}deg"
              >${e.found.includes(a.id)?l`<span class="scout-gone" aria-hidden="true"></span>`:l`<button
                      class="thing scout-thing ${t.wrongId===a.id?"nope":""}"
                      data-act="scout"
                      data-arg="${a.id}"
                      data-drag="${a.id}"
                      aria-label="${v(a.id)}"
                    >
                      ${M(a.id)}</button
                    >${a.cover?l`<span class="scout-over ${a.cover}"
                          >${b(nw(e.cover,a.cover==="r"))}</span
                        >`:""}`}</span
            >`)}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="${r`The backpack list: ${e.need.map(a=>e.found.includes(a)?r("{thing}: found",{thing:v(a)}):v(a)).join(", ")}`}"
      >
        <span class="scout-bag" aria-hidden="true">${b(iw)}</span>
        <span class="scout-tag">
          <span class="scout-hole" aria-hidden="true"></span>
          <b>${r`Backpack list`}</b>
          <span class="scout-list">
            ${e.need.map(a=>{var n;let o=e.found.includes(a),i=((n=e.spread.find(s=>s.id===a))==null?void 0:n.tilt)||0;return l`<span class="scout-need ${o?"got":""}" style="--tilt:${i}deg"
                ><span class="scout-shape">${M(a,{cls:"shape-only"})}</span>${o?l`<span class="scout-fill">${M(a)}</span><i aria-hidden="true">✔</i>`:""}</span
              >`})}
          </span>
        </span>
      </div>
    </div>`},act:{scout(e,t,a){if(!e.found.includes(a))return e.need.includes(a)?(e.found.push(a),e.found.length===e.need.length?"right":(t.sayNow=r`The ${v(a)}! Into the backpack.`,"step")):(t.wrongId=a,t.wrongSay=r`The ${v(a)} is not on the list. Look at the shapes.`,"wrong")}},drop(e,t,a,o){return o==="pack"?this.act.scout(e,t,a):void 0},doneSay:e=>r`All three are packed: the ${v(e.need[0])}, the ${v(e.need[1])} and the ${v(e.need[2])}.`,donePic:()=>$h,praise:e=>r`All three found at ${e.name}. Great looking, explorer!`};var Me="#2b2118",El={raft:{name:"raft",end:"Off it sails!",steps:[{part:"log",words:"Lay the logs"},{part:"rope",words:"Tie them together",needs:"The rope needs logs to tie together."},{part:"stick",words:"Stand up the mast",needs:"The mast needs a raft that is tied together."},{part:"sail",words:"Hang the sail",needs:"The sail needs the mast to hang on."}]},treehouse:{name:"tree house",end:"The tree house is ready. Lights on!",steps:[{part:"wooden-board",words:"Put in the floor"},{part:"wall",words:"Build the walls",needs:"The walls need a floor to stand on."},{part:"toy-roof",words:"Put on the roof",needs:"The roof needs walls to sit on."},{part:"ladder",words:"Lean the ladder",needs:"Finish the house first, then lean the ladder up to it."}]},kart:{name:"go-kart",end:"Down the hill it rolls!",steps:[{part:"wooden-board",words:"Lay the base"},{part:"wheel",words:"Fix the wheels",needs:"The wheels go under the base."},{part:"seat",words:"Add the seat",needs:"The kart needs wheels before the seat."},{part:"steering-wheel",words:"Add the steering",needs:"The steering goes on last, in front of the seat."}]}};y(El,"*");var sw=["hammer","paintbrush","bucket","kite","pillow","umbrella"],lw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${Me}" stroke-width="3"/><path d="M30 38V8" stroke="${Me}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${Me}" stroke-width="3" stroke-linejoin="round"/></svg>`;function dw(e,t,a){let o="";if(e==="raft"){o+='<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>';let i="";t===0&&(i+='<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>'),t>=1&&(i+=`<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${Me}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`),t>=2&&(i+=[100,160,220].map(n=>`<path d="M${n} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${n} 110V134" stroke="${Me}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")),t>=3&&(i+=`<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${Me}" stroke-width="2.5"/>`),t>=4&&(i+=`<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${Me}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${Me}" stroke-width="2"/>`),o+=`<g class="${a?"build-go":""}">${i}</g>`}else if(e==="treehouse")o+=`<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${Me}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${Me}" stroke-width="3"/>`,t===0&&(o+=`<rect x="96" y="104" width="128" height="10" fill="none" stroke="${Me}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(o+=`<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${Me}" stroke-width="3"/>`),t>=2&&(o+=`<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${Me}" stroke-width="3"/><rect x="120" y="74" width="24" height="20" fill="${a?"#ffe27a":"#9ccbe6"}" stroke="${Me}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${Me}" stroke-width="2.5"/>`),t>=3&&(o+=`<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${Me}" stroke-width="3" stroke-linejoin="round"/>`),t>=4&&(o+=`<g stroke="${Me}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`);else{o+=`<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${Me}" stroke-width="2.5"/>`;let i="";t<2&&(i+=`<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${Me}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${Me}" stroke-width="2.5"/>`);let n="";t===0&&(n+=`<rect x="80" y="126" width="150" height="10" fill="none" stroke="${Me}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(n+=`<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${Me}" stroke-width="3"/>`),t>=2&&(n+=`<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${Me}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${Me}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`),t>=3&&(n+=`<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${Me}" stroke-width="3"/>`),t>=4&&(n+=`<path d="M118 126L132 102" stroke="${Me}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${Me}" stroke-width="4" transform="rotate(30 134 99)"/>`),i+=`<g transform="translate(0 ${t<2?11:0})"><g class="${a?"build-roll":""}">${n}</g></g>`,i=`<g transform="rotate(4.6 160 150)">${i}</g>`,o+=i}return`<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${o}</svg>`}var Th={id:"raft",icon:lw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=El[s]||El.raft,c=T(i+o*29),p=d.steps.map(f=>f.part),h=c.shuffle(sw.filter(f=>!p.includes(f))).slice(0,2);return{target:s,name:d.name,end:d.end,steps:d.steps,tray:c.shuffle([...p,...h]),n:0}},say:e=>e.n?r`Step ${e.n+1}: what does the plan say now?`:r`Let’s build a ${e.name}! Follow the plan: step 1, 2, 3, 4.`,model:e=>r`Step ${e.n+1}: ${e.steps[e.n].words}. Use the ${v(e.steps[e.n].part)}.`,cue:e=>{var t;return`[data-act="part"][data-arg="${(t=e.steps[e.n])==null?void 0:t.part}"]`},view(e,t){let a=e.n>=e.steps.length;return l`<div class="raft">
      <ol class="raft-plan" aria-label="${r`The plan`}">
        ${e.steps.map((o,i)=>l`<li class="${i<e.n?"done":""} ${i===e.n?"now":""}">
              <b class="raft-num">${i<e.n?"✔":i+1}</b>${M(o.part)}<span>${o.words}</span>
            </li>`)}
      </ol>
      <div
        class="raft-build ${a?"finished":""}"
        data-drop="build"
        role="img"
        aria-label="${r`The ${e.name}, ${e.n} of ${e.steps.length} steps done`}"
      >
        ${b(dw(e.target,e.n,a))}
      </div>
      <div class="raft-tray" role="group" aria-label="${r`Parts`}">
        ${e.tray.filter(o=>!e.steps.slice(0,e.n).some(i=>i.part===o)).map(o=>l`<button
                class="thing raft-part ${t.wrongId===o?"nope":""}"
                data-act="part"
                data-arg="${o}"
                data-drag="${o}"
                ${a?"disabled":""}
                aria-label="${v(o)}"
              >
                ${M(o)}
              </button>`)}
      </div>
    </div>`},act:{part(e,t,a){if(e.n>=e.steps.length)return;let o=e.steps[e.n];if(a!==o.part){t.wrongId=a;let i=e.steps.find(n=>n.part===a);return t.wrongSay=i?i.needs||r("Not yet."):r`We don’t need the ${v(a)} for the ${e.name}.`,"wrong"}return e.n++,e.n===e.steps.length?(t.sayNow=e.end,"right"):(t.sayNow=r`${o.words}: done!`,"step")}},drop(e,t,a,o){return o==="build"?this.act.part(e,t,a):void 0},praise:e=>r`You followed the plan and built the ${e.name}.`,linger:()=>1400};var vt="#2b2118",Rl={homework:{pic:"notebook",text:"I forgot my homework at home.",kind:"do",plans:[{text:"Tell my teacher and bring it tomorrow",ok:!0,pic:"backpack"},{text:"Hide under the desk all day",why:"Hiding keeps the worry. Telling helps fix it.",pic:"desk"}]},rain:{pic:"umbrella",text:"What if it rains on sports day?",kind:"float",why:"Nobody can stop the rain."},jumper:{pic:"sweater",text:"I can’t find my jumper.",kind:"do",plans:[{text:"Look in lost property",ok:!0,pic:"box"},{text:"Never look for it again",why:"Then it stays lost. Looking can fix it.",pic:"eyeglasses"}]},bus:{pic:"bus",text:"What if the bus is a bit late?",kind:"float",why:"We can’t make the bus come faster."},test:{pic:"pencil",text:"There is a spelling test tomorrow.",kind:"do",plans:[{text:"Practise my words tonight",ok:!0,pic:"notebook"},{text:"Stay awake all night worrying",why:"Worrying all night makes you tired. Practising helps.",pic:"pillow"}]},dino:{pic:"dinosaur",text:"What if a dinosaur comes to school?",kind:"float",why:"That can’t really happen, so there is nothing to do."},laces:{pic:"shoelace",text:"My shoelace keeps coming undone.",kind:"do",plans:[{text:"Ask someone to show me a double knot",ok:!0,pic:"shoe"},{text:"Never wear shoes again",why:"That would hurt your feet! Learning a knot fixes it.",pic:"sock"}]}};y(Rl,"*");var cw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${vt}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${vt}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${vt}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${vt}"/><circle cx="35" cy="41" r="1.8" fill="${vt}"/></svg>`,pw=(e,t)=>{let a=e==="do"?`<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${vt}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${vt}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${vt}" stroke-width="2"/>`,o=Array.from({length:Math.min(t,4)},(i,n)=>`<rect x="${26+n%2*22}" y="${84-Math.floor(n/2)*16}" width="18" height="12" rx="2" fill="#fff" stroke="${vt}" stroke-width="2"/>`).join("");return`<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${vt}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${vt}" stroke-width="3"/>${o}${a}</svg>`},hw=`<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${vt}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${vt}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${vt}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`,Sh={id:"worries",icon:cw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=Rl[s]||Rl.homework;n.jars||(n.jars={do:0,float:0});let c=T(i+o*31);return{target:s,...d,plans:d.plans?c.shuffle(d.plans):null,phase:"sort",puffs:0,size:3}},say(e){return e.phase==="plan"?r("What could you do? Choose the plan that helps."):e.phase==="float"?r("Let it float away: tap the balloon and breathe out slowly."):r`“${e.text}” Can you do something about it, or let it float away?`},model(e){return e.phase==="plan"?r`This plan helps: ${e.plans.find(t=>t.ok).text}.`:e.phase==="float"?r("Tap the balloon. Breathe out slowly, like blowing it up into the sky."):e.kind==="do"?r("You can do something about this one."):r`${e.why} Let it float away.`},cue(e){return e.phase==="plan"?`[data-act="plan"][data-arg="${e.plans.findIndex(t=>t.ok)}"]`:e.phase==="float"?'[data-act="puff"]':`[data-act="jar"][data-arg="${e.kind}"]`},view(e,t,a){let o=l`<div
      class="worry-card ${e.phase!=="sort"?"sorted":""} ${t.wrongId==="card"?"nope":""}"
      ${e.phase==="sort"?l`data-drag="worry"`:""}
    >
      ${M(e.pic)}<span>${e.text}</span>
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
              ${b(hw)}
            </button>`:""}
        ${o}
      </div>
      ${e.phase==="plan"?l`<div class="worry-plans" role="group" aria-label="${r`Plans`}">
            ${e.plans.map((i,n)=>l`<button
                  class="worry-plan ${t.wrongId==="p"+n?"nope":""} ${t.done&&i.ok?"chosen":""}"
                  data-act="plan"
                  data-arg="${n}"
                  data-drag="plan-${n}"
                >
                  ${M(i.pic)}<span>${i.text}</span>
                </button>`)}
          </div>`:l`<div class="worry-jars">
            ${["do","float"].map(i=>l`<button
                  class="worry-jar ${t.wrongId===i?"nope":""}"
                  data-act="jar"
                  data-arg="${i}"
                  data-drop="${i}"
                  ${e.phase!=="sort"?"disabled":""}
                >
                  ${b(pw(i,a.jars[i]))}<b
                    >${i==="do"?r("I can do something"):r("I can’t change it: let it float away")}</b
                  >
                </button>`)}
          </div>`}
    </div>`},act:{jar(e,t,a,o){if(e.phase==="sort")return a!==e.kind?(t.wrongId=a,t.wrongSay=e.kind==="do"?r("Hmm, you can do something about this one."):r`${e.why} This one can float away.`,"wrong"):(o.jars[a]++,e.size=2,e.phase=e.kind==="do"?"plan":"float",t.sayNow=e.kind==="do"?r("Yes, you can do something. What could you do?"):r("Yes. Tap the balloon and breathe out slowly."),"step")},plan(e,t,a){if(e.phase!=="plan"||t.done)return;let o=e.plans[+a];if(o)return o.ok?(e.size=0,t.sayNow=r`Good plan: ${o.text}.`,"right"):(t.wrongId="p"+a,t.wrongSay=o.why,"wrong")},puff(e,t){if(!(e.phase!=="float"||t.done))return e.puffs++,e.size=Math.max(0,2-e.puffs),e.puffs>=2?(t.sayNow=r("Whoosh. Bye-bye, worry."),"right"):(t.sayNow=r("Breathe out slowly… once more."),"step")}},drop(e,t,a,o,i){if(a==="worry"&&(o==="do"||o==="float"))return this.act.jar(e,t,o,i);if(a.startsWith("plan-"))return this.act.plan(e,t,a.slice(5));if(a==="balloon"&&o==="sky")return this.act.puff(e,t)},praise:e=>e.kind==="do"?r("You made a plan. The worry got smaller."):r("You let the worry float away."),linger:()=>900};var aa=1,gr=2,hi=3,Ql={puppy:{open:"I got a new puppy!",about:"my puppy",one:[["Wow! What’s its name?"],["I like pizza.",aa],["Puppies are boring.",gr]],reply:"Biscuit! He chews my socks.",two:[["Ha! Can I meet him one day?"],["Look at my shoes.",aa],["(walks away)",hi]]},seaside:{open:"We went to the seaside!",about:"the seaside",one:[["Cool! Did you swim in the sea?"],["My pencil is blue.",aa],["The seaside is silly.",gr]],reply:"Yes! The water was so cold!",two:[["Brrr! Did you find any shells?"],["I’m hungry.",aa],["(starts reading a book)",hi]]},match:{open:"We won our football match!",about:"our football match",one:[["Well done! Did you score?"],["I have a cat.",aa],["Football is silly.",gr]],reply:"I scored one goal!",two:[["Wow! Can I play with you at break?"],["Do you like trains?",aa],["(turns away)",hi]]},dragon:{open:"I drew a dragon!",about:"my dragon",one:[["Can I see it?"],["It’s Tuesday.",aa],["Dragons aren’t real, so it’s bad.",gr]],reply:"Here it is! It breathes fire.",two:[["It’s awesome! Shall we draw one together?"],["What’s for lunch?",aa],["(grabs the paper)",hi]]},tooth:{open:"My tooth fell out!",about:"my tooth",one:[["Whoa! Did it hurt?"],["I like swings.",aa],["Ew, gross!",gr]],reply:"No, it was wobbly for ages.",two:[["Will you put it under your pillow?"],["My dad has a car.",aa],["(walks off)",hi]]}};y(Ql,"*");var fw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>';function Mh(e,t){return e===aa?{mood:"surprised",text:r`Um… I was talking about ${t}.`}:e===gr?{mood:"sad",text:r("Oh. That makes me sad.")}:{mood:"sad",text:r("Hey, where are you going?")}}var zh={id:"comic",icon:fw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=Ql[s]||Ql.puppy,c=T(i+o*23),p=A.filter(u=>u.id!=="leo"),h=p[(i+o)%p.length],f=u=>c.shuffle(u.map(([g,m],w)=>({text:g,kind:m||"ok",i:w})));return{target:s,...d,friend:h.id,one:f(d.one),two:f(d.two),beat:0,said:[],oops:null}},say(e){let t=A.find(a=>a.id===e.friend).name;return e.beat===0?r`${t} says: “${e.open}” Help Leo answer. Which bubble keeps the chat going?`:r`${t} says: “${e.reply}” What could Leo say next?`},model:e=>r`This one stays on the topic: “${(e.beat?e.two:e.one).find(t=>t.kind==="ok").text}”`,cue:e=>`[data-act="bubble"][data-arg="${(e.beat?e.two:e.one).find(t=>t.kind==="ok").i}"]`,view(e,t){let a=A.find(u=>u.id==="leo"),o=A.find(u=>u.id===e.friend),i=e.beat?e.two:e.one,n=()=>l`<span class="comic-bubble me empty" data-drop="say" aria-label="${r`Leo’s empty speech bubble`}"
        >…</span
      >`,s=(u,g,m,w="")=>l`<div class="comic-panel ${w}">
        ${m}<span class="comic-kid">${b(Q(u,g))}</span>
      </div>`,d=u=>l`<span class="comic-bubble">${u}</span>`,c=u=>l`<span class="comic-bubble me">${u}</span>`,p=e.oops?Mh(e.oops,e.about):null,h=e.beat===0&&p?s(o,p.mood,d(p.text),"oops"):e.beat>=1?s(o,"happy",d(e.reply)):s(o,"happy",l`<span class="comic-bubble wait">?</span>`,"later"),f=e.beat===0?s(a,"happy",l`<span class="comic-bubble wait">?</span>`,"later"):e.said[1]?s(a,"happy",c(e.said[1]),"said"):s(a,"happy",n(),"turn");return l`<div class="comic">
      <div class="comic-strip" role="group" aria-label="${r`The comic`}">
        ${s(o,"happy",d(e.open))}
        ${e.said[0]?s(a,"happy",c(e.said[0]),"said"):s(a,"happy",n(),"turn")} ${h}
        ${f}
        ${e.beat===1&&p?l`<p class="comic-oops" role="status">${o.name}: “${p.text}”</p>`:""}
      </div>
      <div class="comic-options" role="group" aria-label="${r`Speech bubbles for Leo`}">
        ${t.done?"":i.map(u=>l`<button
                  class="comic-option ${t.wrongId==="o"+u.i?"nope":""}"
                  data-act="bubble"
                  data-arg="${u.i}"
                  data-drag="o${u.i}"
                >
                  ${b(N(pt(u.text)))}<span>${u.text}</span>
                </button>`)}
      </div>
    </div>`},act:{bubble(e,t,a){if(t.done)return;let o=(e.beat?e.two:e.one).find(i=>i.i===+a);if(o)return o.kind!=="ok"?(e.oops=o.kind,t.wrongId="o"+o.i,t.wrongSay=Mh(o.kind,e.about).text+r(" Try another bubble."),"wrong"):(e.oops=null,e.said[e.beat]=o.text,e.beat++,e.beat===2?"right":(t.sayNow=e.reply,"step"))}},drop(e,t,a,o){return o==="say"&&a[0]==="o"?this.act.bubble(e,t,a.slice(1)):void 0},praise:()=>r("You kept the chat going. Your friend had fun talking!")};var Lh={en:{order:["n","size","colour","noun"],num:["one","two","three"],apple:{noun:["apple","apples"],big:["big"],small:["small"],red:["red"],green:["green"]},ball:{noun:["ball","balls"],big:["big"],small:["small"],yellow:["yellow"],blue:["blue"]},gift:{noun:["present","presents"],big:["big"],small:["small"],purple:["purple"],orange:["orange"]}},sl:{order:["n","size","colour","noun"],num:["eno","dve","tri"],apple:{noun:["jabolko","jabolki","jabolka"],big:["veliko","veliki","velika"],small:["malo","mali","mala"],red:["rdeče","rdeči","rdeča"],green:["zeleno","zeleni","zelena"]},ball:{noun:["žogo","žogi","žoge"],big:["veliko","veliki","velike"],small:["malo","mali","male"],yellow:["rumeno","rumeni","rumene"],blue:["modro","modri","modre"]},gift:{noun:["darilo","darili","darila"],big:["veliko","veliki","velika"],small:["malo","mali","mala"],purple:["vijolično","vijolični","vijolična"],orange:["oranžno","oranžni","oranžna"]}},de:{order:["n","size","colour","noun"],article:!0,num:["einen","zwei","drei"],apple:{noun:["Apfel","Äpfel"],big:["großen","große"],small:["kleinen","kleine"],red:["roten","rote"],green:["grünen","grüne"]},ball:{noun:["Ball","Bälle"],big:["großen","große"],small:["kleinen","kleine"],yellow:["gelben","gelbe"],blue:["blauen","blaue"]},gift:{num:["ein","zwei","drei"],noun:["Geschenk","Geschenke"],big:["großes","große"],small:["kleines","kleine"],purple:["lila"],orange:["oranges","orange"]}},fr:{order:["n","size","noun","colour"],article:!0,num:["un","deux","trois"],apple:{num:["une","deux","trois"],noun:["pomme","pommes"],big:["grosse","grosses"],small:["petite","petites"],red:["rouge","rouges"],green:["verte","vertes"]},ball:{noun:["ballon","ballons"],big:["gros"],small:["petit","petits"],yellow:["jaune","jaunes"],blue:["bleu","bleus"]},gift:{noun:["cadeau","cadeaux"],big:["gros"],small:["petit","petits"],purple:["violet","violets"],orange:["orange"]}},es:{order:["n","noun","colour","size"],article:!0,num:["una","dos","tres"],apple:{noun:["manzana","manzanas"],big:["grande","grandes"],small:["pequeña","pequeñas"],red:["roja","rojas"],green:["verde","verdes"]},ball:{noun:["pelota","pelotas"],big:["grande","grandes"],small:["pequeña","pequeñas"],yellow:["amarilla","amarillas"],blue:["azul","azules"]},gift:{num:["un","dos","tres"],noun:["regalo","regalos"],big:["grande","grandes"],small:["pequeño","pequeños"],purple:["morado","morados"],orange:["naranja"]}},ro:{order:["n","noun","colour","size"],article:!0,num:["un","două","trei"],apple:{noun:["măr","mere"],big:["mare","mari"],small:["mic","mici"],red:["roșu","roșii"],green:["verde","verzi"]},ball:{num:["o","două","trei"],noun:["minge","mingi"],big:["mare","mari"],small:["mică","mici"],yellow:["galbenă","galbene"],blue:["albastră","albastre"]},gift:{noun:["cadou","cadouri"],big:["mare","mari"],small:["mic","mici"],purple:["mov"],orange:["portocaliu","portocalii"]}},sk:{order:["n","size","colour","noun"],num:["jedno","dve","tri"],apple:{noun:["jablko","jablká"],big:["veľké"],small:["malé"],red:["červené"],green:["zelené"]},ball:{num:["jednu","dve","tri"],noun:["loptu","lopty"],big:["veľkú","veľké"],small:["malú","malé"],yellow:["žltú","žlté"],blue:["modrú","modré"]},gift:{num:["jeden","dva","tri"],noun:["darček","darčeky"],big:["veľký","veľké"],small:["malý","malé"],purple:["fialový","fialové"],orange:["oranžový","oranžové"]}},hr:{order:["n","size","colour","noun"],num:["jednu","dvije","tri"],apple:{noun:["jabuku","jabuke"],big:["veliku","velike"],small:["malu","male"],red:["crvenu","crvene"],green:["zelenu","zelene"]},ball:{noun:["loptu","lopte"],big:["veliku","velike"],small:["malu","male"],yellow:["žutu","žute"],blue:["plavu","plave"]},gift:{num:["jedan","dva","tri"],noun:["poklon","poklona"],big:["veliki","velika"],small:["mali","mala"],purple:["ljubičasti","ljubičasta"],orange:["narančasti","narančasta"]}}},jh={hr:{gift:"poklone"}},Cn=["getter","is","verb","by","doer"],ql=["getter","verb","doer"],Ah={en:{turned:Cn,fixed:{is:"is",by:"by"},animals:{dog:["dog"],cat:["cat"],cow:["cow"],duck:["duck"],pig:["pig"],frog:["frog"],bear:["bear"],mouse:["mouse"]},verbs:{sleeps:["sleeps"],jumps:["jumps"],dances:["dances"],sings:["sings"],chases:["chases","chased"],pushes:["pushes","pushed"],tickles:["tickles","tickled"],hugs:["hugs","hugged"],splashes:["splashes","splashed"],washes:["washes","washed"]}},sl:{turned:ql,animals:{dog:["pes","psa"],cat:["mačka","mačko"],cow:["krava","kravo"],duck:["raca","raco"],pig:["prašič","prašiča"],frog:["žaba","žabo"],bear:["medved","medveda"],mouse:["miš"]},verbs:{sleeps:["spi"],jumps:["skače"],dances:["pleše"],sings:["poje"],chases:["lovi"],pushes:["poriva"],tickles:["žgečka"],hugs:["objema"],splashes:["škropi"],washes:["umiva"]}},de:{turned:["getter","is","doer","verb"],fixed:{is:"wird"},animals:{dog:["der Hund","den Hund","vom Hund"],cat:["die Katze","die Katze","von der Katze"],cow:["die Kuh","die Kuh","von der Kuh"],duck:["die Ente","die Ente","von der Ente"],pig:["das Schwein","das Schwein","vom Schwein"],frog:["der Frosch","den Frosch","vom Frosch"],bear:["der Bär","den Bären","vom Bären"],mouse:["die Maus","die Maus","von der Maus"]},verbs:{sleeps:["schläft"],jumps:["springt"],dances:["tanzt"],sings:["singt"],chases:["jagt","gejagt"],pushes:["schubst","geschubst"],tickles:["kitzelt","gekitzelt"],hugs:["umarmt","umarmt"],splashes:["bespritzt","bespritzt"],washes:["wäscht","gewaschen"]}},fr:{turned:Cn,fixed:{is:"est",by:"par"},feminine:["cow","frog","mouse"],animals:{dog:["le chien"],cat:["le chat"],cow:["la vache"],duck:["le canard"],pig:["le cochon"],frog:["la grenouille"],bear:["l’ours"],mouse:["la souris"]},verbs:{sleeps:["dort"],jumps:["saute"],dances:["danse"],sings:["chante"],chases:["poursuit","poursuivi","poursuivie"],pushes:["pousse","poussé","poussée"],tickles:["chatouille","chatouillé","chatouillée"],hugs:["câline","câliné","câlinée"],splashes:["éclabousse","éclaboussé","éclaboussée"],washes:["lave","lavé","lavée"]}},es:{turned:Cn,fixed:{is:"es",by:"por"},feminine:["cow","frog"],animals:{dog:["el perro","al perro"],cat:["el gato","al gato"],cow:["la vaca","a la vaca"],duck:["el pato","al pato"],pig:["el cerdo","al cerdo"],frog:["la rana","a la rana"],bear:["el oso","al oso"],mouse:["el ratón","al ratón"]},verbs:{sleeps:["duerme"],jumps:["salta"],dances:["baila"],sings:["canta"],chases:["persigue","perseguido","perseguida"],pushes:["empuja","empujado","empujada"],tickles:["acaricia","acariciado","acariciada"],hugs:["abraza","abrazado","abrazada"],splashes:["salpica","salpicado","salpicada"],washes:["lava","lavado","lavada"]}},ro:{turned:Cn,fixed:{is:"este",by:"de"},feminine:["cat","cow","duck","frog"],animals:{dog:["câinele","câinele","câine"],cat:["pisica","pisica","pisică"],cow:["vaca","vaca","vacă"],duck:["rața","rața","rață"],pig:["porcul","porcul","porc"],frog:["broasca","broasca","broască"],bear:["ursul","ursul","urs"],mouse:["șoarecele","șoarecele","șoarece"]},verbs:{sleeps:["doarme"],jumps:["sare"],dances:["dansează"],sings:["cântă"],chases:["fugărește","fugărit","fugărită"],pushes:["împinge","împins","împinsă"],tickles:["gâdilă","gâdilat","gâdilată"],hugs:["îmbrățișează","îmbrățișat","îmbrățișată"],splashes:["stropește","stropit","stropită"],washes:["spală","spălat","spălată"]}},sk:{turned:ql,animals:{dog:["pes","psa"],cat:["mačka","mačku"],cow:["krava","kravu"],duck:["kačka","kačku"],pig:["prasiatko"],frog:["žaba","žabu"],bear:["medveď","medveďa"],mouse:["myška","myšku"]},verbs:{sleeps:["spí"],jumps:["skáče"],dances:["tancuje"],sings:["spieva"],chases:["naháňa"],pushes:["strká"],tickles:["šteklí"],hugs:["objíma"],splashes:["ostriekava"],washes:["umýva"]}},hr:{turned:ql,animals:{dog:["pas","psa"],cat:["mačka","mačku"],cow:["krava","kravu"],duck:["patka","patku"],pig:["svinja","svinju"],frog:["žaba","žabu"],bear:["medvjed","medvjeda"],mouse:["miš","miša"]},verbs:{sleeps:["spava"],jumps:["skače"],dances:["pleše"],sings:["pjeva"],chases:["lovi"],pushes:["gura"],tickles:["škaklja"],hugs:["grli"],splashes:["prska"],washes:["pere"]}}};var Ma=e=>globalThis.__testWords?globalThis.__testWords(e):e,uw=(e,t)=>e[Math.min(t,e.length)-1],Fl=()=>Lh[De()]||Lh.en,Dl=()=>Ah[De()]||Ah.en,Pn=()=>Fl().order;function xo(e,t,a,o=1){let i=Fl();return Ma(t==="n"?(i[e].num||i.num)[a-1]:uw(i[e][t==="noun"?"noun":a],o))}var Nh=e=>Fl().article?xo(e,"n",1):"",Yl=e=>{var t;return(t=jh[De()])!=null&&t[e]?Ma(jh[De()][e]):xo(e,"noun","",3)},Ch=(e,t)=>Pn().map(a=>xo(e,a,a==="n"?t.n:t[a],t.n)).join(" "),Ih={en:"“”",sl:"»«",de:"„“",fr:["« "," »"],es:"«»",ro:"„”",sk:"„“",hr:"„”"},Vl=e=>Ih[De()][0]+e+Ih[De()][1],Ph=(e,t)=>e?["doer","verb"]:t?Dl().turned:["doer","verb","getter"],Oh=e=>Ma(Dl().fixed[e]),fi=e=>e==="is"||e==="by";function za(e,{place:t="",turned:a=!1,getter:o=""}={}){var d;let i=Dl(),n=i.animals[e];if(n){let c=!i.turned.includes("is");return Ma(t==="getter"?a&&!c?n[0]:n[1]||n[0]:t==="doer"&&a&&n[2]||n[0])}let s=i.verbs[e];return!a||!s[1]?Ma(s[0]):Ma(((d=i.feminine)==null?void 0:d.includes(o))&&s[2]||s[1])}var Oe="#2b2118",yo={apple:{colours:["red","green"]},ball:{colours:["yellow","blue"]},gift:{colours:["purple","orange"]}},qh={red:"#e0483b",green:"#79b84a",yellow:"#f4c430",blue:"#3f86d6",purple:"#9061c2",orange:"#f08a2c"},Hh=e=>Pn().filter(t=>t!=="noun"&&(e||t!=="n")),Wh=(e,t,a,o="")=>t==="n"?pr(+a,o):t==="size"?Sa(`<path d="M3 37.5H37" stroke="#2e3a3f" stroke-width="1.5"/>${_l(e.thing,a,"#9aa6b2",20,37)}`,o):hr(qh[a],o),gw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${Oe}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${Oe}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${Oe}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${Oe}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${Oe}" stroke-width="2.5"/></svg>`;function _l(e,t,a,o,i,n=1){return`<g class="stall-thing" data-size="${t}" data-colour="${a}">${mw(e,t,a,o,i,n)}</g>`}function mw(e,t,a,o,i,n){let s=t==="big",d=qh[a]||a,c=n>1.4?3:2.5;if(e==="apple"){let g=(s?15:9)*n,m=i-.92*g,w=m-.75*g,S=(be,_)=>`${(o+be*g).toFixed(1)} ${(m+_*g).toFixed(1)}`,j=`M${S(0,-.75)}C${S(.5,-1.1)} ${S(1.05,-.8)} ${S(1,-.05)}C${S(.95,.7)} ${S(.45,1)} ${S(0,.88)}C${S(-.45,1)} ${S(-.95,.7)} ${S(-1,-.05)}C${S(-1.05,-.8)} ${S(-.5,-1.1)} ${S(0,-.75)}Z`;return`<path d="M${o} ${w+2}Q${o+.05*g} ${w-.3*g} ${o+.18*g} ${w-.48*g}" fill="none" stroke="#6b4423" stroke-width="${Math.max(2.5,.2*g)}" stroke-linecap="round"/><path d="${j}" fill="${d}" stroke="${Oe}" stroke-width="${c}" stroke-linejoin="round"/><path d="M${o+.08*g} ${w-.22*g}Q${o+.5*g} ${w-.7*g} ${o+.75*g} ${w-.3*g}Q${o+.4*g} ${w-.05*g} ${o+.08*g} ${w-.22*g}Z" fill="#5a9a3a" stroke="${Oe}" stroke-width="${c*.6}" stroke-linejoin="round"/><ellipse cx="${o-.45*g}" cy="${m-.3*g}" rx="${.16*g}" ry="${.26*g}" fill="#fff" opacity=".45"/>`}if(e==="ball"){let g=(s?15:9)*n,m=i-g;return`<circle cx="${o}" cy="${m}" r="${g}" fill="${d}" stroke="${Oe}" stroke-width="${c}"/><path d="M${o-g} ${m}Q${o} ${m+g*.55} ${o+g} ${m}" fill="none" stroke="#fff" stroke-width="${Math.max(2.5,.16*g)}"/><path d="M${o-g*.25} ${m-g*.97}Q${o+g*.2} ${m-g*.3} ${o-g*.1} ${m+g*.27}" fill="none" stroke="#fff" stroke-width="${Math.max(2,.12*g)}" opacity=".8"/><ellipse cx="${o-.45*g}" cy="${m-.45*g}" rx="${.14*g}" ry="${.2*g}" fill="#fff" opacity=".5"/>`}let p=(s?28:18)*n,h=p*.82,f=p*.2,u=i-h-f;return`<rect x="${o-p/2}" y="${i-h}" width="${p}" height="${h}" fill="${d}" stroke="${Oe}" stroke-width="${c}"/><rect x="${o-p*.56}" y="${u}" width="${p*1.12}" height="${f}" fill="${d}" stroke="${Oe}" stroke-width="${c}"/><path d="M${o} ${u}V${i-c/2}" stroke="#fff" stroke-width="${Math.max(3,p*.14)}"/><path d="M${o} ${u}C${o-p*.12} ${u-p*.26} ${o-p*.42} ${u-p*.2} ${o-p*.3} ${u}ZM${o} ${u}C${o+p*.12} ${u-p*.26} ${o+p*.42} ${u-p*.2} ${o+p*.3} ${u}Z" fill="#fff" stroke="${Oe}" stroke-width="${c*.7}" stroke-linejoin="round"/>`}var mi=(e,t,a=1)=>(e==="gift"?1.12*(t==="big"?28:18):t==="big"?30:18)*a;function Kl(e,t,a,o,i,n,s=1,d=8){let c=mi(e,t,s),p=o*c+(o-1)*d;return Array.from({length:o},(h,f)=>_l(e,t,a,i-p/2+c/2+f*(c+d),n,s)).join("")}var mr=1.8,ko=400,On=310,La=92,ui=258,Zl=236,Gl=yt,wr=1.1,Fh=ko/2-70*wr,Dh=86.5,Bh=(e,t)=>[+(Fh+e*wr).toFixed(1),+(Dh+t*wr).toFixed(1)],Ul=13*wr,Eh=([e,t],[a,o],[i,n])=>`<path class="stall-arm" d="M${e} ${t}Q${a} ${o} ${i} ${n}" fill="none" stroke="${Gl}" stroke-width="${Ul}" stroke-linecap="round"/>`;function bw(e,t){let a=yo[e.thing],o=14,i=44,n=["big","small"].map(g=>mi(e.thing,g,mr)),s=2*(n[0]+n[1]+o)+i,d=ko/2-s/2,c=`<g class="stall-shelf">${a.colours.map((g,m)=>["big","small"].map((w,S)=>{let j=d+n[S]/2;return d+=n[S]+(S===0?o:m===0?i:0),_l(e.thing,w,g,j,La,mr)}).join("")).join("")}</g>`,p=we({mood:e.puzzled?"ok":"happy",legs:"",...t?{arms:""}:{}}).replace('<svg viewBox="0 0 140 200"',`<svg x="${Fh}" y="${Dh}" width="${140*wr}" height="${200*wr}" viewBox="0 0 140 200"`),h="";if(t){let g=mi(e.thing,t.size,mr),m=Math.max(112,t.n*g+(t.n-1)*8+24),w=Zl+6;h=`<g class="stall-held">${Eh(Bh(40,104),[148,222],[156,w])}${Eh(Bh(100,104),[252,222],[244,w])}<rect class="stall-tray" x="${ko/2-m/2}" y="${Zl}" width="${m}" height="8" rx="3" fill="#b98552" stroke="${Oe}" stroke-width="2.5"/>${Kl(e.thing,t.size,t.colour,t.n,ko/2,Zl,mr)}<circle class="stall-paw" cx="156" cy="${w}" r="${Ul/2}" fill="${Gl}"/><circle class="stall-paw" cx="244" cy="${w}" r="${Ul/2}" fill="${Gl}"/></g>`}let f=e.puzzled?`<g class="stall-wonder"><circle cx="276" cy="116" r="17" fill="#fff" stroke="${Oe}" stroke-width="2.5"/><circle cx="258" cy="140" r="5" fill="#fff" stroke="${Oe}" stroke-width="2"/><text x="276" y="125" text-anchor="middle" font-size="26" font-weight="900" fill="${Oe}">?</text></g>`:"",u=Array.from({length:10},(g,m)=>{let w=m%2?"#fff6e8":"#ec8f7c",S=m*40;return`<rect x="${S}" width="40" height="12" fill="${w}"/><ellipse cx="${S+20}" cy="12" rx="20" ry="8" fill="${w}"/>`}).join("");return`<svg viewBox="0 0 ${ko} ${On}" class="stall-art" aria-hidden="true"><rect width="${ko}" height="${On}" fill="#fbefd6"/>${u}<rect class="stall-board" x="20" y="${La}" width="360" height="9" rx="3" fill="#cf9f68"/><path d="M20 ${La+9}H380" stroke="#b07f4b" stroke-width="2"/><path d="M52 ${La+9}V${La+26}L72 ${La+9}ZM348 ${La+9}V${La+26}L328 ${La+9}Z" fill="#c4935c"/>${c}${p}${f}${h}<rect class="stall-counter" x="22" y="${ui}" width="356" height="12" rx="4" fill="#f2dbb0"/><rect x="30" y="${ui+12}" width="340" height="${On-ui-12}" fill="#a8cfae"/><path d="M30 ${ui+12}H370" stroke="#8dbb95" stroke-width="3"/>${[1,2,3,4,5].map(g=>`<path d="M${30+g*56.7} ${ui+16}V${On}" stroke="#94c09b" stroke-width="2"/>`).join("")}</svg>`}function ww(e,t,a){let o=e.want,i=fn[a]||{lift:0,size:1},n=190-(190-(58-i.lift))*i.size,s=Q(t,"happy","",a).replace(/<svg viewBox="0 0 140 200"/,`<svg x="0" y="2" width="92" height="92" viewBox="28 ${(n-38).toFixed(1)} 84 84"`),d=o.n,c=d*mi(e.thing,o.size,mr)+(d-1)*8,p=Math.max(170,c+48),h=250-p/2;return`<svg viewBox="0 0 ${ko} 96" class="stall-want-art" aria-hidden="true">${s}<path d="M${h+16} 4H${h+p-16}Q${h+p} 4 ${h+p} 20V76Q${h+p} 92 ${h+p-16} 92H${h+16}Q${h} 92 ${h} 76V60L${h-22} 50L${h} 42V20Q${h} 4 ${h+16} 4Z" fill="#fff" stroke="${Oe}" stroke-width="2.5" stroke-linejoin="round"/>${Kl(e.thing,o.size,o.colour,d,250,84,mr)}</svg>`}var xw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${Oe}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${Oe}"/><circle cx="16" cy="14" r="2" fill="${Oe}"/><circle cx="22" cy="14" r="2" fill="${Oe}"/></svg>`,yw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${Oe}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,kw=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${Oe}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${Oe}" stroke-width="2"/><path d="M19 8L24 13" stroke="${Oe}" stroke-width="2.5"/></svg>`,Yh=[["choice","My choice","The child asks for the one they want; Teddy brings it and they check."],["match","Match the order","A friend’s bubble shows what they want; the child asks for exactly that."]];y(Yh,"*");var br=(e,t)=>Ch(e.thing,t),Rh=e=>Le()?br(e,e.given).replace(/^one /,""):br(e,e.given),$w=e=>e.put.n??(e.kinds.includes("n")?2:1),Hn=(e,t,a)=>xo(e.thing,t,a,$w(e)),Qh=e=>e.kinds.every(t=>e.put[t]!==void 0),Vh=e=>A.find(t=>t.id===e.kid)||A.find(t=>t.id==="mia"),gi=e=>e.friend||Vh(e).name,Zh={id:"stall",icon:gw,modes:Yh,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){let d=A.find(m=>m.name===s)||A.find(m=>m.id==="mia"),c=z(t,a,e,o,i,n.bag);n.bag.push(c);let p=yo[c]?c:"apple",h=T(i+o*37),f=(a==null?void 0:a.mode)==="match"?"match":"choice",u={n:o?1+h.int(3):1,size:h.pick(["big","small"]),colour:h.pick(yo[p].colours)},g=[...o?[1,2,3].map(m=>({kind:"n",v:m})):[],...Hh(0).flatMap(m=>(m==="size"?["big","small"]:yo[p].colours).map(w=>({kind:m,v:w})))];return{target:c,thing:p,mode:f,friend:s||"",kid:d.id,age:ne(t==null?void 0:t.child),want:f==="match"?u:null,kinds:Hh(o),tiles:g,put:{},order:[],given:null,puzzled:!1,changes:0}},say(e){return e.mode==="choice"?e.given?r`Teddy brought ${br(e,e.given)}. Is that the one you wanted?`:Qh(e)?e.changes?r("Change a word if you like, then ask Teddy."):r("Now ask Teddy."):e.changes?r("Change the words, then ask Teddy again."):r("What would you like from Teddy’s stall? Choose the words, then ask Teddy."):e.given?r`Is that what ${gi(e)} wanted? Change a word and ask again.`:r`${gi(e)} wants this one. Can you ask Teddy?`},doneSay:e=>e.mode==="choice"?r`Teddy brought the ${Rh(e)} you asked for.`:r`Teddy brought ${gi(e)}’s ${Rh(e)}.`,donePic(e){let t=e.given,a=t.n*mi(e.thing,"big")+(t.n-1)*8+8;return`<svg viewBox="0 0 ${a} 40" aria-hidden="true">${Kl(e.thing,t.size,t.colour,t.n,a/2,38)}</svg>`},undo(e){if(e.mode==="choice"&&e.given)return["change"];let t=(e.order||[]).at(-1);return t?["clear",t]:null},other:e=>e.mode==="choice"&&!e.given?["stallOther"]:null,focus(e){let t=e.kinds.find(a=>e.put[a]===void 0);return e.mode==="choice"&&e.given?'[data-act="keep"]':e.given||e.justChanged?".stall-tile:not(.on)":t?`[data-act="tile"][data-arg^="${t}:"]`:".stall-ask"},model(e){if(e.mode==="choice"){if(e.given)return r("Is it the one you wanted? Tap “Yes, that one” or “Change my words”.");let a=e.kinds.find(o=>e.put[o]===void 0);return a?a==="n"?r("Choose how many."):a==="size"?r("Choose big or small."):r("Choose a colour."):r("Now ask Teddy: tap “Ask Teddy”.")}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?r`Put “${xo(e.thing,t,e.want[t],e.want.n)}” in the gap.`:r("Now ask Teddy: tap “Ask Teddy”.")},cue(e){if(e.mode==="choice"){if(e.given)return'[data-act="keep"]';let a=e.kinds.find(o=>e.put[o]===void 0);return a?`[data-act="tile"][data-arg^="${a}:"]`:'[data-act="ask"].stall-ask'}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`[data-act="tile"][data-arg="${t}:${e.want[t]}"]`:'[data-act="ask"].stall-ask'},view(e,t){let a=d=>e.put[d]!==void 0?l`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${d}"
            data-drop="slot-${d}"
            aria-label="${r`${Hn(e,d,e.put[d])}: tap to take it out`}"
          >
            ${b(Wh(e,d,e.put[d],"sm"))}${Hn(e,d,e.put[d])}
          </button>`:l`<span class="stall-slot" data-drop="slot-${d}" aria-label="${r`An empty gap`}">?</span>`,o=yo[e.thing].colours.map(d=>xo(e.thing,"colour",d,3)).join(Le()?" and ":", "),i=e.kinds.includes("n")?"":Nh(e.thing),n=Pn().map(d=>d==="noun"?l` ${Hn(e,"noun")}`:e.kinds.includes(d)?a(d):""),s=e.mode==="match"?l`<div class="stall-want" role="img" aria-label="${r`${gi(e)} wants ${br(e,e.want)}`}">
            ${b(ww(e,Vh(e),e.age))}
          </div>`:"";return l`<div class="stall stall-${e.mode} ${e.given?"given":""}">
      <div class="stall-main">
        ${s}
        <div class="stall-scene ${t.wrongId==="ask"?"nope":""}">
          <p class="visually-hidden">
            ${r`Teddy’s shelf has big and small ${Yl(e.thing)}: ${o}. ${e.given?r`Teddy holds out ${br(e,e.given)}.`:""}`}
          </p>
          <div class="stall-tap" data-act="ask" aria-hidden="true">${b(bw(e,e.given))}</div>
          ${Qh(e)&&!e.given?l`<button class="stall-ask" data-act="ask">${r`${b(xw)} Ask Teddy`}</button>`:""}
        </div>
      </div>
      ${e.mode==="choice"&&e.given&&!t.done?l`<div class="stall-check" role="group" aria-label="${r`Is that the one you wanted?`}">
            <button class="stall-yes" data-act="keep">${r`${b(yw)} Yes, that one`}</button>
            <button class="stall-change" data-act="change">${r`${b(kw)} Change my words`}</button>
          </div>`:""}
      <p class="stall-sentence">
        ${r`Can I have ${l`${i?i+" ":""}${n}`}, please?`}
      </p>
      ${e.mode==="choice"&&e.given?"":l`<div class="stall-tiles" role="group" aria-label="${r`Word tiles`}">
            ${e.tiles.map(d=>{let c=e.put[d.kind]===d.v;return l`<button
                class="stall-tile k-${d.kind} ${c?"on":""}"
                data-act="tile"
                data-arg="${d.kind}:${d.v}"
                data-drag="${d.kind}:${d.v}"
                aria-pressed="${c}"
              >
                ${b(Wh(e,d.kind,d.v))}<span>${Hn(e,d.kind,d.v)}</span>
                ${c?l`<i class="stall-tick" aria-hidden="true">✓</i>`:""}
              </button>`})}
          </div>`}
    </div>`},act:{tile(e,t,a){if(t.done)return;let[o,i]=a.split(":"),n=o==="n"?+i:i;return e.given&&e.changes++,e.justChanged=!1,e.put[o]===n?(delete e.put[o],e.order=(e.order||[]).filter(s=>s!==o),e.given=null,"step"):(e.put[o]=n,e.order=[...(e.order||[]).filter(s=>s!==o),o],e.given=null,e.puzzled=!1,e.moveFocus=!0,"step")},clear(e,t,a){if(!t.done)return e.given&&e.changes++,delete e.put[a],e.order=(e.order||[]).filter(o=>o!==a),e.given=null,"step"},stallOther(e,t){if(t.done||e.mode!=="choice")return;let a=Object.keys(yo);return e.thing=a[(a.indexOf(e.thing)+1)%a.length],e.tiles=e.tiles.map((o,i,n)=>o.kind!=="colour"?o:{kind:"colour",v:yo[e.thing].colours[n.slice(0,i).filter(d=>d.kind==="colour").length]}),e.put={},e.order=[],e.given=null,t.sayNow=r`Something else? Teddy has ${Yl(e.thing)} too.`,"step"},ask(e,t){if(t.done||e.given)return;let a=e.kinds.find(o=>e.put[o]===void 0);if(a){e.puzzled=!0;let o=a==="n"?r("Teddy asks: “How many?”"):a==="size"?r("Teddy asks: “Big or small?”"):r("Teddy asks: “Which colour?”");return e.mode==="choice"?(t.sayNow=o,"step"):(t.wrongId="ask",t.wrongSay=o,"wrong")}return e.given={n:e.put.n||1,size:e.put.size,colour:e.put.colour},e.puzzled=!1,e.mode==="choice"?"say":e.kinds.every(o=>e.put[o]===e.want[o])?"right":(t.wrongId="ask",t.wrongSay=r`Teddy gives you ${br(e,e.given)}. Is that what ${gi(e)} wanted?`,"wrong")},keep(e,t){if(!(t.done||!e.given))return"right"},change(e,t){if(!(t.done||!e.given))return e.given=null,e.changes++,e.justChanged=!0,"say"}},drop(e,t,a,o){if(o.startsWith("slot-")&&a.includes(":")){let[i]=a.split(":");return o!=="slot-"+i&&(t.wrongId=null,t.sayNow=i==="n"?r("That is a number word. It goes in the number gap."):i==="size"?r("That word tells the size."):r("That word tells the colour.")),this.act.tile(e,t,a)}},praise:e=>e.mode==="choice"?r("You asked for the one you wanted, and Teddy brought it."):r("You asked clearly, so Teddy brought just what your friend wanted!")};var Va="#2b2118",Wn=[1,2,5,10],vw=["kite","toy-car","book","teddy-bear","drum","toy-train","ball","toy-boat"],Tw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${Va}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${Va}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${Va}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${Va}">2</text></svg>`,Xl=e=>{let t={1:15,2:17,5:20,10:23}[e],a=e>=5?"#f4c430":"#d9dde0",o=e>=5?"#c79a10":"#9aa3a8";return`<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${e}"><circle cx="25" cy="25" r="${t}" fill="${a}" stroke="${Va}" stroke-width="2.5"/><circle cx="25" cy="25" r="${t-4}" fill="none" stroke="${o}" stroke-width="2"/><text x="25" y="${25+t*.38}" font-size="${t*1.05}" font-weight="900" text-anchor="middle" fill="${Va}">${e}</text></svg>`},bi=e=>e.reduce((t,a)=>t+a,0),Gh={id:"coins",icon:Tw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*43);return n.toys||(n.toys=d.shuffle(vw)),{target:s,price:+s||12,toy:n.toys[o%n.toys.length],tray:[],sold:!1}},say:e=>e.tray.length?r`The tray has ${bi(e.tray)}. The ${v(e.toy)} costs ${e.price}.`:r`The ${v(e.toy)} costs ${e.price}. Put coins in the tray to make ${e.price}, then tap the till.`,model(e){let t=bi(e.tray);if(t>e.price)return r`That is too much. Take a coin back out of the tray.`;if(t===e.price)return r("That is just right. Tap the till to pay.");let a=[...Wn].reverse().find(o=>o<=e.price-t);return r`You have ${t}. Add a ${a} coin to make ${t+a}.`},cue(e){let t=bi(e.tray);return t>e.price?'[data-act="back"]':t===e.price?'[data-act="pay"]':`[data-act="coin"][data-arg="${[...Wn].reverse().find(o=>o<=e.price-t)}"]`},view(e,t){let a=bi(e.tray);return l`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${e.sold?"sold":""}">
          ${M(e.toy)}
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
                >${e.tray.map((o,i)=>l`<span class="till-coin" style="--k:${i}">${b(Xl(o))}</span>`)}</span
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
                      ${b(Xl(o))}
                    </button>`):l`<i class="coins-empty">${r`empty`}</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="${r`Purse`}">
        ${Wn.map(o=>l`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${r`${o} coin`}"
              ${e.sold?"disabled":""}
            >
              ${b(Xl(o))}
            </button>`)}
      </div>
    </div>`},act:{coin(e,t,a){if(!e.sold)return e.tray.push(+a),"step"},back(e,t,a){if(!e.sold)return e.tray.splice(a===void 0||a===""?e.tray.length-1:+a,1),"step"},pay(e,t){if(e.sold)return;let a=bi(e.tray);return a!==e.price?(t.wrongId="pay",t.wrongSay=a<e.price?r`${a} is not enough. The ${v(e.toy)} costs ${e.price}.`:r`${a} is too much, and there is no change today. Take a coin back.`,"wrong"):(e.sold=!0,t.sayNow=r`${e.price}, just right. The ${v(e.toy)} is yours!`,"right")}},drop(e,t,a,o){if(o==="tray-zone")return Wn.includes(+a)?this.act.coin(e,t,a):void 0},praise:e=>r`You paid exactly ${e.price}.`};var rt="#2b2118",Bn=5,En=4,$o={between:"between the two rocks",left:"just to the left of the hut",right:"just to the right of the palm tree",above:"just above the lake",below:"just below the hut"};y($o,"*");var Sw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${rt}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`,Mw={hut:`<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${rt}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${rt}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${rt}" stroke-width="2.5"/>`,palm:`<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${rt}" stroke-width="2.5" stroke-linejoin="round"/>`,lake:`<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${rt}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,rock:`<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${rt}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`},Uh={hut:"the hut",palm:"the palm tree",lake:"the lake",rock:"a rock"};y(Uh,"*");var zw=`<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${rt}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`,Lw=`<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${rt}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${rt}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${rt}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`,Jl=`<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${rt}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${rt}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${rt}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${rt}"/><circle cx="35" cy="21" r="1.5" fill="${rt}"/></svg>`;function jw(e,t){for(let a=0;a<200;a++){let o=t.int(Bn),i=t.int(En),n={},s=(f,u,g)=>{if(u<0||g<0||u>=Bn||g>=En)return!1;let m=u+","+g;return n[m]||m===o+","+i?!1:(n[m]=f,!0)},d=!0;if(e==="between"&&(d=s("rock",o-1,i)&&s("rock",o+1,i)),e==="left"&&(d=s("hut",o+1,i)),e==="right"&&(d=s("palm",o-1,i)),e==="above"&&(d=s("lake",o,i+1)),e==="below"&&(d=s("hut",o,i-1)),!d)continue;let c=["hut","palm","lake","rock","rock"];for(let f of Object.values(n))c.splice(c.indexOf(f),1);let p=0;for(;c.length&&p++<200;)s(c[0],t.int(Bn),t.int(En))&&c.shift();if(c.length)continue;let h=!n["0,0"]&&o+","+i!="0,0"?0:!n["0,3"]&&o+","+i!="0,3"?3:-1;if(!(h<0))return{place:n,treasure:o+","+i,me:"0,"+h}}return{place:{"0,1":"rock","2,1":"rock","3,0":"hut","4,3":"palm","2,3":"lake"},treasure:"1,1",me:"0,0",clue:"between"}}var _h={id:"map",icon:Sw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*53),c=jw($o[s]?s:"between",d);return{target:c.clue||s,...c,dug:[]}},say:e=>r`The treasure is ${$o[e.target]}. Send the explorer there to dig.`,model:e=>r`Look: the treasure is ${$o[e.target]}. Dig on the glowing square.`,cue:e=>`[data-act="dig"][data-arg="${e.treasure}"]`,view(e,t){let a=[];for(let o=0;o<En;o++)for(let i=0;i<Bn;i++){let n=i+","+o,s=e.place[n],d=e.dug.includes(n),c=t.done&&n===e.treasure,p=s?Mw[s]:c?Lw:d?zw:"",h=s?Uh[s]:c?r("the treasure"):d?r("a hole, just sand"):r("sand");a.push(s?l`<span class="map-cell land" role="img" aria-label="${h}"
                >${b(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`)}</span
              >`:l`<button
                class="map-cell ${d?"dug":""} ${c?"found":""} ${t.wrongId===n?"nope":""}"
                data-act="dig"
                data-arg="${n}"
                data-drop="${n}"
                aria-label="${r`Row ${o+1}, square ${i+1}: ${h}`}"
              >
                ${p?b(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`):""}
                ${e.me===n?l`<span class="map-me" data-drag="me">${b(Jl)}</span>`:""}
              </button>`)}return l`<div class="map">
      <p class="map-clue"><b>${r`Clue:`}</b> ${r`The treasure is ${$o[e.target]}.`}</p>
      <div class="map-grid" role="group" aria-label="${r`The island map`}">${a}</div>
    </div>`},act:{dig(e,t,a){if(!(t.done||e.place[a]||e.dug.includes(a)))return e.me=a,a!==e.treasure?(e.dug.push(a),t.wrongId=a,t.wrongSay=r`Just sand! Remember: ${$o[e.target]}.`,"wrong"):(t.sayNow=r("Treasure!"),"right")}},drop(e,t,a,o){return a==="me"?this.act.dig(e,t,o):void 0},praise:e=>r`You found it, ${$o[e.target]}!`};var wi="#2b2118",Kh={ship:["sh","i","p"],shell:["sh","e","ll"],chest:["ch","e","s","t"],chips:["ch","i","p","s"],flag:["f","l","a","g"],drum:["d","r","u","m"],tent:["t","e","n","t"],swing:["s","w","i","ng"],duck:["d","u","ck"],clock:["c","l","o","ck"],brick:["b","r","i","ck"],sled:["s","l","e","d"],bench:["b","e","n","ch"],sock:["s","o","ck"]},Aw=["sh","ch","ck","th","a","e","i","o","u","b","d","m","n","p","s","t","r","l"],Iw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${wi}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${wi}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${wi}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${wi}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${wi}">i</text></svg>`,Xh={id:"bridge",icon:Iw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=Kh[s]||Kh.ship,c=T(i+o*59),p=c.shuffle(Aw.filter(f=>!d.includes(f))).slice(0,2),h=c.shuffle([...d,...p]).map((f,u)=>({s:f,i:u}));return{target:s,sounds:d,stones:h,put:d.map(()=>null),splash:null}},say(e){return e.put.findIndex(a=>a===null)<=0?r`Build the word “${e.target}”. Say it slowly. Which sound comes first?`:r`“${e.target}”: which sound comes next?`},model(e){let t=e.put.findIndex(a=>a===null);return r`“${e.target}”: ${e.sounds.join(" … ")}. Next the letters “${e.sounds[t]}”.`},cue(e){let t=e.put.findIndex(o=>o===null),a=e.stones.find(o=>o.s===e.sounds[t]&&!e.put.includes(o.i));return a?`[data-act="stone"][data-arg="${a.i}"]`:""},view(e,t){let a=e.put.every(o=>o!==null);return l`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="${r`Hear the word ${e.target}`}">
        ${M(e.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${a?"crossed":""}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="${r`The bridge`}">
          ${e.sounds.map((o,i)=>e.put[i]!==null?l`<span class="bridge-plank full" aria-label="${o}">${o}</span>`:l`<span class="bridge-plank" data-drop="gap-${i}" aria-label="${r`An empty gap`}"
                  >?</span
                >`)}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${b(Jl)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="${r`Letter stones`}">
        ${e.stones.map(o=>l`<button
              ${ue(e.put.includes(o.i),"gap")}
              class="bridge-stone ${t.wrongId==="st"+o.i?"nope splash":""}"
              data-act="stone"
              data-arg="${o.i}"
              data-drag="st${o.i}"
              aria-label="${r`Letters ${o.s.split("").join(" ")}`}"
            >
              ${o.s} ${ve(e.put.includes(o.i))}
            </button>`)}
      </div>
    </div>`},act:{hear:()=>"say",stone(e,t,a,o,i,n){let s=e.stones.find(c=>c.i===+a);if(!s||e.put.includes(s.i))return;let d=n??e.put.findIndex(c=>c===null);if(!(d<0||e.put[d]!==null))return e.sounds[d]!==s.s?(t.wrongId="st"+s.i,t.wrongSay=r`Splash! “${s.s}” does not fit there. Say “${e.target}” slowly.`,"wrong"):(e.put[d]=s.i,e.put.every(c=>c!==null)?(t.sayNow=`${e.sounds.join(", ")}: ${e.target}!`,"right"):"step")}},drop(e,t,a,o,i,n){if(a.startsWith("st")&&o.startsWith("gap-"))return this.act.stone(e,t,a.slice(2),i,n,+o.slice(4))},praise:e=>r`The bridge is whole: ${e.target}. Across we go!`,linger:()=>1500};var ed={teal:"#2ec4b6",amber:"#ffb347",pink:"#ff6fa5"},Jh=["triangle","circle","square","diamond"],td={"amber-triangle-up":["amber","triangle","up"],"teal-circle":["teal","circle",""],"pink-diamond":["pink","diamond",""],"teal-triangle-down":["teal","triangle","down"],"amber-square":["amber","square",""],"pink-triangle-up":["pink","triangle","up"]};y(td,"*");var ad={"amber-triangle-up":"amber triangles pointing up","teal-circle":"teal circles","pink-diamond":"pink diamonds","teal-triangle-down":"teal triangles pointing down","amber-square":"amber squares","pink-triangle-up":"pink triangles pointing up"};y(ad,"*");var Nw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>',Cw=(e,t,a)=>{let o=ed[t];return`<svg viewBox="0 0 40 40" aria-hidden="true">${e==="circle"?`<circle cx="20" cy="20" r="12" fill="${o}"/>`:e==="square"?`<rect x="9" y="9" width="22" height="22" rx="2" fill="${o}"/>`:e==="diamond"?`<path d="M20 6L34 20L20 34L6 20Z" fill="${o}"/>`:a==="up"?`<path d="M20 7L33 31H7Z" fill="${o}"/>`:`<path d="M20 33L33 9H7Z" fill="${o}"/>`}</svg>`},ef=(e,[t,a,o])=>e.c===t&&e.s===a&&(!o||e.d===o),tf={id:"scanner",icon:Nw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=td[s]||td["teal-circle"],c=T(i+o*61),p=[],h=4+c.int(3);for(let u=0;u<h;u++)p.push({c:d[0],s:d[1],d:d[2]||c.pick(["up","down"])});for(;p.length<24;){let g=p.length<h+10?{c:c.int(2)?d[0]:c.pick(Object.keys(ed)),s:c.int(2)?d[1]:c.pick(Jh),d:c.pick(["up","down"])}:{c:c.pick(Object.keys(ed)),s:c.pick(Jh),d:c.pick(["up","down"])};ef(g,d)||p.push(g)}let f=c.shuffle(p).map((u,g)=>({...u,i:g,yes:ef(u,d)}));return{target:s,rule:d,words:ad[s]||ad["teal-circle"],list:f,tags:[],checked:!1}},say:e=>e.checked?r("Check failed. Fix the flashing signals, then run the check again."):r`Mission: tag every ${e.words}. Then run the check.`,model(e){let t=e.list.find(o=>o.yes&&!e.tags.includes(o.i));return e.list.find(o=>!o.yes&&e.tags.includes(o.i))?r("That glowing tag does not fit the rule. Tap it to remove the tag."):t?r`This one is a ${Le()?e.words.replace(/s( |$)/,"$1"):r(e.target)}. Tag it.`:r("All tagged. Run the check.")},cue(e){let t=e.list.find(i=>!i.yes&&e.tags.includes(i.i)),a=e.list.find(i=>i.yes&&!e.tags.includes(i.i)),o=t||a;return o?`[data-act="tag"][data-arg="${o.i}"]`:'[data-act="check"]'},view(e,t){return l`<div class="scanner">
      <div class="lab-brief">
        <span class="lab-chip">${r`Rule`}</span> ${r`Tag every ${l`<b>${e.words}</b>`}`}
      </div>
      <div class="scan-grid" role="group" aria-label="${r`Signals`}">
        ${e.list.map(a=>{let o=e.tags.includes(a.i),i=e.checked&&(a.yes&&!o||!a.yes&&o);return l`<button
            class="scan-sig ${o?"tagged":""} ${i?"flag":""} ${t.done&&a.yes?"ok":""}"
            data-act="tag"
            data-arg="${a.i}"
            aria-pressed="${o?"true":"false"}"
            aria-label="${k(a.c)} ${k(a.s)}${a.s==="triangle"?" "+r("pointing {d}",{d:k(a.d)}):""}"
          >
            ${b(Cw(a.s,a.c,a.d))}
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
    </div>`},act:{tag(e,t,a){if(t.done)return;let o=+a;return e.tags=e.tags.includes(o)?e.tags.filter(i=>i!==o):[...e.tags,o],"step"},check(e,t){if(t.done)return;let a=e.list.filter(i=>i.yes&&!e.tags.includes(i.i)).length,o=e.list.filter(i=>!i.yes&&e.tags.includes(i.i)).length;return a||o?(e.checked=!0,t.wrongId="check",t.wrongSay=[a?r`${a} missed`:"",o?U(o,"{n} wrong tag","{n} wrong tags"):""].filter(Boolean).join(", ")+".","wrong"):(t.sayNow=r`Scan complete: all ${e.tags.length} found.`,"right")}},drop(){},praise:()=>r("Clean scan. You kept the rule in mind and checked your work.")};var ma=["3:00","3:30","4:00","4:30","5:00","5:30","6:00","6:30"],Pw=e=>e<ma.length?ma[e]:"7:00",od={football:{fixed:[{name:"Football practice",start:2,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"snack",name:"Snack",len:1,before:2,rule:"before football"},{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"shower",name:"Shower",len:1,after:4,rule:"after football"},{id:"pack",name:"Pack bag for tomorrow",len:1,rule:"any time"}]},swim:{fixed:[{name:"Swimming lesson",start:1,len:2},{name:"Grandma visits",start:5,len:2}],tasks:[{id:"snack",name:"Snack",len:1,before:1,rule:"before swimming"},{id:"homework",name:"Homework",len:2,before:5,rule:"before Grandma comes"},{id:"read",name:"Read a chapter",len:1,after:7,rule:"after Grandma leaves"}]},party:{fixed:[{name:"Birthday party",start:3,len:3}],tasks:[{id:"wrap",name:"Wrap the present",len:1,before:3,rule:"before the party"},{id:"card",name:"Make a card",len:1,before:3,rule:"before the party"},{id:"homework",name:"Homework",len:2,rule:"any time"},{id:"tidy",name:"Tidy room",len:1,rule:"any time"}]},library:{fixed:[{name:"Library",start:0,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"dog",name:"Walk the dog",len:1,before:6,rule:"before dinner (before dark)"},{id:"piano",name:"Piano practice",len:1,rule:"any time"},{id:"book",name:"Read the new library book",len:1,after:2,rule:"after the library"}]}};y(od,"*");var Ow='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>',af=(e,t)=>r`${t.name}, ${ma[t.start]} to ${Pw(t.start+t.len)}`;function rf(e,t,a){if(a+t.len>ma.length)return r`${t.name} takes ${t.len*30} minutes: it would go past 7:00.`;for(let o=a;o<a+t.len;o++){let i=[...e.fixed,...Object.values(e.placed)].find(n=>o>=n.start&&o<n.start+n.len);if(i)return r`${t.name} takes ${t.len*30} minutes and would bump into ${i.name}.`}return t.before!==void 0&&a+t.len>t.before?r`${t.name} has to be ${t.rule}.`:t.after!==void 0&&a<t.after?r`${t.name} has to be ${t.rule}.`:""}function nf(e,t=!0){let a=t?{...e.placed}:{},o=e.tasks.filter(s=>!a[s.id]),i=(s,d)=>{if(!d.length)return s;let[c,...p]=d,h={...e,placed:s};for(let f=0;f<ma.length;f++)if(!rf(h,c,f)){let u=i({...s,[c.id]:{id:c.id,name:c.name,start:f,len:c.len}},p);if(u)return u}return null},n=i(a,o)||(t?nf(e,!1):null);return n&&Object.fromEntries(Object.values(n).map(s=>[s.id,s.start]))}function of(e){let t=nf(e)||{},a=Object.values(e.placed).find(i=>t[i.id]!==i.start);if(a)return{unplan:a.id};let o=e.tasks.find(i=>!e.placed[i.id]&&i.id===e.sel)||e.tasks.find(i=>!e.placed[i.id]);return o?{task:o,at:t[o.id]}:{}}var sf={id:"planner",icon:Ow,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=od[s]||od.football,c=T(i+o*71);return{target:s,fixed:d.fixed,tasks:c.shuffle(d.tasks),placed:{},sel:null}},say(e){let t=e.tasks.filter(a=>!e.placed[a.id]).length;return e.sel?r`${e.tasks.find(a=>a.id===e.sel).name}: now tap a start time.`:t===e.tasks.length?r("Plan the afternoon. Pick a task, then a start time. Check each task’s rule."):U(t,"{n} task left to plan.","{n} tasks left to plan.")},model(e){let t=of(e);return t.unplan?r`Move ${e.placed[t.unplan].name}: it takes the time another task needs. Tap it.`:t.task?r`${t.task.name} can start at ${ma[t.at]}.`:r("Every task fits.")},cue(e){let t=of(e);return t.unplan?`[data-act="unplan"][data-arg="${t.unplan}"]`:t.task?e.sel!==t.task.id?`[data-act="pick"][data-arg="${t.task.id}"]`:`[data-act="slot"][data-arg="${t.at}"]`:""},view(e,t){let a=[];for(let o=0;o<ma.length;o++){let i=e.fixed.find(d=>d.start===o),n=Object.values(e.placed).find(d=>d.start===o),s=[...e.fixed,...Object.values(e.placed)].some(d=>o>d.start&&o<d.start+d.len);a.push(l`<span class="plan-time" style="--r:${o+1}">${ma[o]}</span>`),i?a.push(l`<span
            class="plan-block fixed"
            style="--r:${o+1};--n:${i.len}"
            aria-label="${af(e,i)}"
            >${b(N(pt(i.name),"sm"))}${i.name}</span
          >`):n?a.push(l`<button
            class="plan-block mine"
            style="--r:${o+1};--n:${n.len}"
            data-act="unplan"
            data-arg="${n.id}"
            ${t.done?"disabled":""}
            aria-label="${r`${af(e,n)}: tap to move it`}"
          >
            ${b(N(pt(n.name),"sm"))}${n.name}
          </button>`):s||a.push(l`<button
            class="plan-slot ${e.sel?"ready":""} ${t.wrongId==="slot"+o?"nope":""}"
            style="--r:${o+1}"
            data-act="slot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="${r`Free at ${ma[o]}`}"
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
                ${b(N(pt(o.name)))}<b>${o.name}</b><span>${r`${o.len*30} min · ${o.rule}`}</span>
              </button>`)}
        ${t.done?l`<p class="plan-done">${r`✔ Every task fits.`}</p>`:""}
      </div>
    </div>`},act:{pick(e,t,a){if(!t.done)return e.sel=e.sel===a?null:a,"step"},unplan(e,t,a){if(!(t.done||!e.placed[a]))return delete e.placed[a],e.sel=a,"step"},slot(e,t,a,o,i,n){if(t.done)return;let s=e.tasks.find(c=>c.id===(n||e.sel));if(!s)return t.sayNow=r("First pick a task card."),"step";let d=rf(e,s,+a);return d?(t.wrongId="slot"+a,t.wrongSay=d,"wrong"):(e.placed[s.id]={id:s.id,name:s.name,start:+a,len:s.len},e.sel=null,e.tasks.every(c=>e.placed[c.id])?(t.sayNow=r("Every task fits. Here is your afternoon!"),"right"):(t.sayNow=r`${s.name} at ${ma[+a]}.`,"step"))}},drop(e,t,a,o,i,n){if(o.startsWith("slot-"))return this.act.slot(e,t,o.slice(5),i,n,a)},praise:()=>r("A plan that works: every task fits its time and its rule."),linger:()=>1600};var rd={wave:{what:"Your friend Maya walked past you and didn’t wave back.",hot:"Maya doesn’t like me any more.",yes:["She didn’t wave this morning."],no:["She was carrying a huge pile of books.","She sat with me at lunch yesterday.","She wasn’t wearing her glasses."],calm:"Maya might not have seen me. I can say hi at break.",hotter:["Nobody will ever like me.","Everyone in the world loves me, always."]},quiz:{what:"You got 6 out of 10 in a maths quiz.",hot:"I’m useless at maths.",yes:["I got 4 questions wrong."],no:["I got 6 questions right.","Last week I got 5, so I’m improving.","The quiz had new work we only started yesterday."],calm:"I got more right than wrong, and I’m improving. I’ll practise the new work.",hotter:["I’ll never get anything right.","I’m the best at maths in the whole world."]},team:{what:"You were picked last for a team in PE.",hot:"Nobody wants me on their team.",yes:["I was picked last today."],no:["Sam asked me to play at break yesterday.","The captains picked their best friends first.","Last week I was picked second."],calm:"Today I was picked last, but lots of people do play with me.",hotter:["I’m never playing anything again.","Everyone always fights to have me first."]},reply:{what:"Your friend hasn’t answered your message for two hours.",hot:"He’s ignoring me because he’s angry with me.",yes:["He hasn’t replied for two hours."],no:["He said he has swimming tonight.","We had a fun day today, with no argument.","His phone often runs out of battery."],calm:"He’s probably busy at swimming. I can wait, or ask him tomorrow.",hotter:["He hates me and so does everyone.","He must be writing me a very long message."]},frown:{what:"Your teacher frowned while reading your work.",hot:"My work is terrible and I’m in trouble.",yes:["Mr Lee frowned at my page."],no:["He frowns when he concentrates.","He wrote “Good effort” on my last piece.","He didn’t say anything was wrong."],calm:"He might just be concentrating. I can ask him if I want to know.",hotter:["I’m going to fail school.","My work is perfect and can’t be improved."]}};y(rd,"*");var Hw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>',lf={id:"detective",icon:Hw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=rd[s]||rd.wave,c=T(i+o*73),p=c.shuffle([...d.yes.map(f=>({text:f,side:"yes"})),...d.no.map(f=>({text:f,side:"no"}))]).map((f,u)=>({...f,i:u})),h=c.shuffle([{text:d.calm,ok:!0},...d.hotter.map(f=>({text:f}))]).map((f,u)=>({...f,i:u}));return{target:s,what:d.what,hot:d.hot,clues:p,thoughts:h,sorted:{},chosen:null}},say(e){let t=e.clues.filter(a=>!e.sorted[a.i]).length;return t?t===e.clues.length?r`Case: ${e.what} Hot thought: “${e.hot}” Does the clue support it? Put it in a column.`:r("Next clue: does it support the hot thought?"):r("All clues sorted. Choose a balanced thought that fits all the clues.")},model(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?t.side==="yes"?r`“${t.text}” This clue supports the thought.`:r`“${t.text}” This clue does not support the thought.`:r`This one fits all the clues: “${e.thoughts.find(a=>a.ok).text}”`},cue(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?`[data-act="side"][data-arg="${t.side}"]`:`[data-act="think"][data-arg="${e.thoughts.find(a=>a.ok).i}"]`},view(e,t){let a=e.clues.filter(s=>e.sorted[s.i]==="no").length,o=e.clues.every(s=>e.sorted[s.i]),i=Math.max(20,95-a*18-(t.done?25:0)),n=s=>l`<div class="case-col ${s} ${t.wrongId===s?"nope":""}" data-drop="${s}">
        <button class="case-col-btn" data-act="side" data-arg="${s}" ${o?"disabled":""}>
          ${b(N(s==="yes"?"👍":"👎"))}${s==="yes"?r("Supports the thought"):r("Doesn’t support it")}
        </button>
        ${e.clues.filter(d=>e.sorted[d.i]===s).map(d=>l`<span class="case-clue placed">${b(N(pt(d.text),"sm"))}${d.text}</span>`)}
      </div>`;return l`<div class="detective ${o?"sorted":""}">
      <div class="case-file">
        <p class="case-what">
          <span class="lab-chip">${r`Case`}</span> ${b(N(pt(e.what)))}${e.what}
        </p>
        <p class="case-hot">${r`${b(N(pt(e.hot)))}Hot thought:`} <b>“${e.hot}”</b></p>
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
            ${e.thoughts.map(s=>l`<button
                  class="case-thought ${t.wrongId==="th"+s.i?"nope":""} ${e.chosen===s.i?"chosen":""}"
                  data-act="think"
                  data-arg="${s.i}"
                  ${t.done?"disabled":""}
                >
                  ${b(N(pt(s.text)))}${s.text}
                </button>`)}
          </div>`:l`<div
            class="case-clues"
            role="group"
            aria-label="${r`Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}`}"
          >
            <span class="case-count"
              >${r`Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}`}</span
            >
            ${e.clues.filter(s=>!e.sorted[s.i]).slice(0,1).map(s=>l`<span class="case-clue now" data-drag="c${s.i}"
                    >${b(N(pt(s.text),"lg"))}${s.text}</span
                  >`)}
          </div>`}
      <div class="case-cols">${n("yes")}${n("no")}</div>
    </div>`},act:{side(e,t,a,o,i,n){if(t.done)return;let s=e.clues.find(d=>n===void 0?!e.sorted[d.i]:d.i===n);if(!(!s||e.sorted[s.i]))return s.side!==a?(t.wrongId=a,t.wrongSay=s.side==="yes"?r("Look again: this clue is the reason for the thought, so it supports it."):r("Look again: does this clue really prove the thought? It gives another explanation."),"wrong"):(e.sorted[s.i]=a,"step")},think(e,t,a){if(t.done||!e.clues.every(i=>e.sorted[i.i]))return;let o=e.thoughts[+a];return o.ok?(e.chosen=o.i,t.sayNow=r("Case closed. The hot thought has cooled down."),"right"):(t.wrongId="th"+o.i,t.wrongSay=r("That thought ignores some of the clues. Which one fits all of them?"),"wrong")}},drop(e,t,a,o,i,n){if(a[0]==="c"&&(o==="yes"||o==="no"))return this.act.side(e,t,o,i,n,+a.slice(1))},praise:()=>r("You checked the evidence and found a fairer thought.")};var id={match:{one:{from:"ava",text:"We lost the match 3–0 😞"},replies1:[["Unlucky! You all played really hard. Next time!"],["LOL you were so bad","hurt"],["Anyone seen the new film?","off"]],react:{from:"ava",text:"Thanks, that helps 🙂"},two:{from:"zara",text:"Can I come to practice too? I’ve never played."},replies2:[["Yes! Come on Tuesday, we’ll show you how."],["No, it’s only for us.","left"],["Whatever.","hurt"]],end:{from:"zara",text:"Yay, see you Tuesday! ⚽"}},project:{one:{from:"mia",text:"Ideas for our volcano project?"},replies1:[["We could make it erupt with vinegar and baking soda!"],["Projects are boring.","hurt"],["Who wants to play games tonight?","off"]],react:{from:"mia",text:"Great idea! 🌋"},two:{from:"ben",text:"Can I do the poster? I like drawing."},replies2:[["Sure, you’re great at drawing!"],["No, I’m doing everything myself.","left"],["lol no","hurt"]],end:{from:"ben",text:"Thanks! I’ll start tonight 🎨"}},film:{one:{from:"noah",text:"Cinema on Saturday? 🎬"},replies1:[["Yes! What time?"],["Films are for babies.","hurt"],["My cat sneezed today.","off"]],react:{from:"noah",text:"3 o’clock, at the cinema in town."},two:{from:"lily",text:"I’ve never been to the cinema. Is it scary?"},replies2:[["It’s fun! You can sit next to me."],["Haha, scaredy-cat!","hurt"],["Don’t come then.","left"]],end:{from:"lily",text:"OK, I’ll come! 🍿"}},newkid:{one:{from:"sam",text:"Hi everyone, I’m new in class 5B 👋"},replies1:[["Welcome, Sam! Want to sit with us at lunch?"],["Who added you?","hurt"],["🍕🍕🍕🍕🍕🍕","off"]],react:{from:"sam",text:"Yes please! Thanks 😊"},two:{from:"sam",text:"I don’t know where the lunch hall is…"},replies2:[["I’ll meet you at the classroom door and show you."],["Everyone knows that.","hurt"],["Good luck lol","left"]],end:{from:"sam",text:"That’s so kind, thank you!"}}};y(id,"*");var Ww=e=>{let t=A.find(a=>a.id===e);return t?Q(t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'):""},xr={ava:"Ava",zara:"Zara",mia:"Mia",ben:"Ben",noah:"Noah",lily:"Lily",sam:"Sam",leo:"Leo"};y(xr,"*");var Bw={ava:"#ffc77a",zara:"#ff9cc4",mia:"#a8d8ff",ben:"#9ef0c0",noah:"#dcc4ff",lily:"#ffe08a",sam:"#9ae8f4"},Ew='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>',Rn=e=>e.replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim();function Rw(e,t){let a=xr[t];return e==="hurt"?r`Think first: ${a} might feel hurt by that. 😟`:e==="left"?r`Think first: ${a} would feel left out. 😔`:r`Think first: that’s not about what ${a} said. They might feel ignored. 😕`}var df={id:"chat",icon:Ew,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=id[s]||id.match,c=T(i+o*79),p=h=>c.shuffle(h.map(([f,u],g)=>({text:f,kind:u||"ok",i:g})));return{target:s,...d,replies1:p(d.replies1),replies2:p(d.replies2),log:[d.one],beat:0,draft:null,held:null}},say(e){let t=e.beat?e.two:e.one;return e.draft!==null?r("Check your message, then send it."):r`${xr[t.from]}: “${Rn(t.text)}” Choose a reply.`},model(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return r`A kind reply on the topic: “${t.text}”`},cue(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return e.draft===t.i?'[data-act="send"]':`[data-act="draft"][data-arg="${t.i}"]`},view(e,t){let a=e.beat?e.replies2:e.replies1,o=a.find(i=>i.i===e.draft);return l`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>${r`Class 5B`}</b><span>${r`8 members`}</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="${r`Messages`}">
          ${e.log.map(i=>i.from==="me"?l`<p class="msg me"><span>${i.text}</span></p>`:l`<p class="msg">
                  <span class="msg-face" aria-hidden="true">${b(Ww(i.from))}</span>
                  <b style="color:${Bw[i.from]}">${xr[i.from]}</b><span>${i.text}</span>
                </p>`)}
          ${e.held?l`<p class="msg-check" role="status">${e.held}</p>`:""}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${o?"":"empty"}"
            >${o?b(N(pt(o.text),"sm")):""}${o?o.text:r("Message…")}</span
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
                  ${b(N(pt(i.text)))}<span>${i.text}</span>
                </button>`)}
      </div>
    </div>`},act:{draft(e,t,a){if(!t.done)return e.draft=+a,e.held=null,"step"},send(e,t){if(t.done||e.draft===null)return;let o=(e.beat?e.replies2:e.replies1).find(n=>n.i===e.draft),i=(e.beat?e.two:e.one).from;return o.kind!=="ok"?(e.held=Rw(o.kind,i),e.draft=null,t.wrongId="send",t.wrongSay=Rn(e.held)+r(" Choose another reply."),"wrong"):(e.held=null,e.draft=null,e.log.push({from:"me",text:o.text}),e.beat===0?(e.log.push(e.react,e.two),e.beat=1,t.sayNow=`${xr[e.react.from]}: ${Rn(e.react.text)}`,"step"):(e.log.push(e.end),t.sayNow=`${xr[e.end.from]}: ${Rn(e.end.text)}`,"right"))}},drop(e,t,a,o){if(a[0]==="r")return this.act.draft(e,t,a.slice(1)),o==="thread"?this.act.send(e,t):"step"},praise:()=>r("Kind and on topic. Everyone in the chat felt included.")};var nd=["bottle","backpack","cap"],qn={blue:"#3f86d6",red:"#e0483b",green:"#4fae63"},cf={stars:"stars",stripes:"stripes",dots:"dots"},vo=["type","colour","mark"],pf={type:I("thing"),colour:I("colour"),mark:I("pattern")},Qw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>';function Qn({type:e,colour:t,mark:a}){let o=qn[t]||"#b9c4cf",i="#0b1626",n,s;e==="bottle"?(n=`<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${i}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${o}" stroke="${i}" stroke-width="2.5"/>`,s=[20,18,20,34]):e==="backpack"?(n=`<path d="M22 12Q30 2 38 12" fill="none" stroke="${i}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${o}" stroke="${i}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${i}" stroke-width="1.5"/>`,s=[14,16,32,22]):(n=`<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${o}" stroke="${i}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${o}" stroke="${i}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${i}"/>`,s=[16,22,32,16]);let[d,c,p,h]=s,f="";if(a==="stripes")for(let u=1;u<=3;u++)f+=`<path d="M${d} ${c+h*u/4}H${d+p}" stroke="#fff" stroke-width="3"/>`;if(a==="dots")for(let u=0;u<4;u++)f+=`<circle cx="${d+p*(.2+.6*(u%2))}" cy="${c+h*(.25+.5*Math.floor(u/2))}" r="2.8" fill="#fff"/>`;if(a==="stars")for(let[u,g]of[[d+p*.3,c+h*.35],[d+p*.7,c+h*.7]])f+=`<path d="M${u} ${g-5}L${u+1.6} ${g-1.5}L${u+5} ${g-1.2}L${u+2.4} ${g+1.2}L${u+3.2} ${g+5}L${u} ${g+3}L${u-3.2} ${g+5}L${u-2.4} ${g+1.2}L${u-5} ${g-1.2}L${u-1.6} ${g-1.5}Z" fill="#ffe27a"/>`;return`<svg viewBox="0 0 60 60" aria-hidden="true">${n}${f}</svg>`}var hf=(e,t,a="")=>e==="type"?Sa(Qn({type:t,colour:"",mark:""}).replace(/^<svg[^>]*>|<\/svg>$/g,""),a,"0 0 60 60"):e==="colour"?hr(qn[t],a):fh(t,a),xi=e=>r`${k(e.colour)} ${k(e.type)} with ${k(e.mark)}`,sd=(e,t)=>vo.every(a=>e[a]===t[a]),ff={id:"lostdesk",icon:Qw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*83),c={type:nd.includes(s)?s:d.pick(nd),colour:d.pick(Object.keys(qn)),mark:d.pick(Object.keys(cf))},p=[],h={type:nd,colour:Object.keys(qn),mark:Object.keys(cf)};for(let g of vo)for(let m of d.shuffle(h[g].filter(w=>w!==c[g])).slice(0,2))p.push({...c,[g]:m});let f=d.shuffle([c,...p]).map((g,m)=>({...g,i:m})),u=d.shuffle(vo.flatMap(g=>h[g].map(m=>({k:g,v:m}))));return{target:s,mine:c,shelf:f,chips:u,form:{},back:null,note:""}},say:e=>e.back?r("That’s not yours. Change the report so it fits only your thing, then ring again."):r("You lost the thing in the picture. Fill in the report, then ring the bell."),model(e){let t=vo.find(a=>e.form[a]!==e.mine[a]);return t?t==="type"?r("Your thing is a {v}. Put “{v}” in the report.",{v:k(e.mine[t])}):t==="colour"?r("Your colour is {v}. Put “{v}” in the report.",{v:k(e.mine[t])}):r("Your pattern is {v}. Put “{v}” in the report.",{v:k(e.mine[t])}):r("The report fits only your thing. Ring the bell.")},cue(e){let t=vo.find(a=>e.form[a]!==e.mine[a]);return t?`[data-act="fill"][data-arg="${t}:${e.mine[t]}"]`:'[data-act="ring"]'},view(e,t){let a=o=>e.form[o]?l`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${o}"
            data-drop="gap-${o}"
            aria-label="${r("{word}: tap to take it out",{word:k(e.form[o])})}"
          >
            ${b(hf(o,e.form[o],"sm"))}${k(e.form[o])}
          </button>`:l`<span
            class="form-gap"
            data-drop="gap-${o}"
            aria-label="${r("Empty gap: {kind}",{kind:r(pf[o])})}"
            >${r(pf[o])}</span
          >`;return l`<div class="lostdesk">
      <div
        class="lost-mine ${t.done?"found":""}"
        role="img"
        aria-label="${t.done?r("Found: {thing}",{thing:xi(e.mine)}):r("What you lost: {thing}",{thing:xi(e.mine)})}"
      >
        <span class="lab-chip">${t.done?r("Found"):r("Lost")}</span>${b(Qn(e.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="${r`The lost property shelf`}">
        ${e.shelf.map(o=>l`<span
              class="lost-item ${e.back&&sd(e.back,o)?"out":""} ${t.done&&sd(o,e.mine)?"out":""}"
              >${b(Qn(o))}</span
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
            >${e.back||t.done?b(Qn(t.done?e.mine:e.back)):"🛎️"}</span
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
                ${b(hf(o.k,o.v))}<span>${k(o.v)}</span>
              </button>`)}
      </div>
    </div>`},act:{fill(e,t,a){if(t.done)return;let[o,i]=a.split(":");return e.form[o]=i,e.back=null,e.note="","step"},unfill(e,t,a){if(!t.done)return delete e.form[a],e.back=null,"step"},ring(e,t){if(t.done)return;let a=e.shelf.filter(n=>vo.every(s=>!e.form[s]||e.form[s]===n[s]));if(!vo.filter(n=>e.form[n]).length)return e.note=r("The desk says: “What did you lose?”"),t.wrongId="ring",t.wrongSay=e.note,"wrong";if(!a.length)return e.back=null,e.note=r("The desk says: “We have nothing like that.”"),t.wrongId="ring",t.wrongSay=e.note,"wrong";let i=a.find(n=>!sd(n,e.mine));return i?(e.back=i,e.note=a.length>1?r`${a.length} things fit that report. The desk brought a ${xi(i)}.`:r`The desk brought a ${xi(i)}.`,t.wrongId="ring",t.wrongSay=e.note+r(" Is that yours?"),"wrong"):(e.back=null,e.note="",t.sayNow=r`Here is your ${xi(e.mine)}!`,"right")}},drop(e,t,a,o){if(o.startsWith("gap-")&&a.includes(":"))return this.act.fill(e,t,a)},praise:()=>r("Your report had every detail, so the desk found the right one.")};var ki={food:[["cake","Cake",9],["sandwich","Sandwiches",5],["cupcake","Cupcakes",4],["popcorn","Popcorn",3]],drink:[["smoothie","Smoothies",6],["milkshake","Milkshakes",5],["lemonade","Lemonade",4],["juice","Juice",3]],decoration:[["string-lights","Fairy lights",7],["party-banner","Banner",5],["confetti","Confetti",3],["balloon","Balloons",2]],game:[["piata","Piñata",6],["ring-toss","Ring toss",4],["bingo-card","Bingo",3]]};y(ki,"*");var uf={12:["food","drink","decoration"],10:["food","drink","decoration"],18:["food","drink","decoration","game"]},yi=e=>Object.values(e.basket).reduce((t,a)=>t+a.price,0),qw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>',gf={id:"budget",icon:qw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=uf[s]?+s:12,c=T(i+o*89),p=uf[d],h=p.flatMap(f=>ki[f].map(([u,g,m])=>({id:u,name:g,price:m,cat:f})));return{target:String(d),limit:d,need:p,shelf:c.shuffle(h),basket:{},paid:!1}},say(e){let t=yi(e);return Object.keys(e.basket).length?r`Total ${t}. Budget ${e.limit}.`:r`Party plan! Get ${e.need.map(a=>r("one {thing}",{thing:k(a)})).join(", ")}. Spend ${e.limit} or less.`},model(e){if(yi(e)>e.limit){let o=Object.values(e.basket).sort((i,n)=>n.price-i.price)[0];return r`Over budget. Swap the ${o.name.toLowerCase()} for something cheaper.`}let a=e.need.find(o=>!e.basket[o]);return a?r`You still need a ${k(a)}. Try a cheap one.`:r("Everything is in and it fits the budget. Pay at the till.")},cue(e){if(yi(e)>e.limit){let o=Object.values(e.basket).sort((n,s)=>s.price-n.price)[0];return`[data-act="buy"][data-arg="${ki[o.cat].map(n=>n[0]).reverse()[0]}"]`}let a=e.need.find(o=>!e.basket[o]);return a?`[data-act="buy"][data-arg="${ki[a][ki[a].length-1][0]}"]`:'[data-act="pay"]'},view(e,t){let a=yi(e),o=a>e.limit;return l`<div class="budget ${e.paid?"paid":""}">
      <div class="budget-list">
        <span class="lab-chip">${r`Budget ${e.limit}`}</span>
        ${e.need.map(i=>l`<span class="budget-need ${e.basket[i]?"got":""}"
              >${e.basket[i]?"✔":"○"} ${k(i)}</span
            >`)}
      </div>
      <div class="budget-shelf" role="group" aria-label="${r`The party shop`}">
        ${e.shelf.map(i=>{var n;return l`<button
              class="budget-item ${((n=e.basket[i.cat])==null?void 0:n.id)===i.id?"in":""}"
              data-act="buy"
              data-arg="${i.id}"
              data-drag="${i.id}"
              aria-label="${i.name}, ${k(i.cat)}, ${i.price}"
              ${e.paid?"disabled":""}
            >
              ${M(i.id)}<b>${i.name}</b><span class="budget-price">${i.price}</span>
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
              ${M(i.id)}<span>${i.price}</span>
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
    </div>`},act:{buy(e,t,a){var i;if(e.paid)return;let o=e.shelf.find(n=>n.id===a);if(o)return((i=e.basket[o.cat])==null?void 0:i.id)===a?delete e.basket[o.cat]:e.basket[o.cat]=o,"step"},putback(e,t,a){if(!e.paid)return delete e.basket[a],"step"},pay(e,t){if(e.paid)return;let a=yi(e),o=e.need.find(i=>!e.basket[i]);return o||a>e.limit?(t.wrongId="pay",t.wrongSay=o?r`The plan still needs a ${o}.`:r`That’s ${a}: ${a-e.limit} over the budget. Swap something for a cheaper one.`,"wrong"):(e.paid=!0,t.sayNow=r`${a} spent, ${e.limit-a} left over. Party time!`,"right")}},drop(e,t,a,o){var i;if(o==="basket"){let n=e.shelf.find(s=>s.id===a);return!n||((i=e.basket[n.cat])==null?void 0:i.id)===a?void 0:this.act.buy(e,t,a)}},praise:()=>r("A party that fits the budget. Smart shopping!")};var mf={narrow:{text:"The bridge was so narrow that we had to walk across one at a time.",clue:"one at a time",mean:["not wide","very long","made of wood"],use:["The narrow gap was only just big enough for the cat.","The narrow elephant ate a whole field of grass.","We narrow our breakfast every morning."],scene:["bridge","🚶","🚶"],meanPic:["🤏","📏","🪵"],usePic:["🐱","elephant","cereal"]},exhausted:{text:"After the long hike up the mountain, Sam was exhausted and fell asleep in the car.",clue:"fell asleep",mean:["very tired","very hungry","very excited"],use:["I was exhausted after running the race.","The exhausted window was made of glass.","She exhausted a sandwich for lunch."],scene:["⛰️","🥾","🚗"],meanPic:["😴","😋","🤩"],usePic:["🏃","window","sandwich"]},fragile:{text:"Carry the box carefully: the glasses inside are fragile.",clue:"carefully",mean:["easy to break","very heavy","brand new"],use:["Eggs are fragile, so don’t drop them.","My fragile dog barked at the postman.","He fragiled the ball over the fence."],scene:["box","drinking-glass"],meanPic:["💥","🏋️","✨"],usePic:["egg","🐕","⚽"]},ancient:{text:"The museum showed ancient coins that were over two thousand years old.",clue:"over two thousand years old",mean:["very old","very shiny","very small"],use:["We visited an ancient castle built long ago.","I ate an ancient banana I bought today.","Please ancient the door."],scene:["🏛️","coin"],meanPic:["🏺","✨","🐜"],usePic:["castle","banana","door"]},reluctant:{text:"Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.",clue:"stood on the edge for ages",mean:["not wanting to do something","very good at something","in a hurry"],use:["He was reluctant to leave the party because he was having fun.","The reluctant sun was yellow.","She reluctant her homework quickly."],scene:["🏊","🥶"],meanPic:["🙅","🏆","🏃"],usePic:["🎉","☀️","book"]},soggy:{text:"My sandwich fell in a puddle and turned soggy.",clue:"fell in a puddle",mean:["wet and soft","dry and crunchy","hot and spicy"],use:["The cereal went soggy in the milk.","The soggy desert had no water at all.","We soggy the car on Saturdays."],scene:["sandwich","💧"],meanPic:["🧽","🥨","🌶️"],usePic:["cereal","🏜️","🚗"]},furious:{text:"When his brother broke his model, Ben was furious and stamped his feet.",clue:"stamped his feet",mean:["very angry","very calm","very sleepy"],use:["The coach was furious when the team cheated.","The furious kitten slept quietly all day.","I furious my bike to school."],scene:["🛩️","👣"],meanPic:["😠","😌","😴"],usePic:["⚽","🐱","🚲"]},vanish:{text:"The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.",clue:"nobody could see it any more",mean:["disappear","jump high","grow bigger"],use:["The sun vanished behind the clouds.","I vanish my teeth every night.","The vanish was blue."],scene:["🎩","🐇","✨"],meanPic:["💨","🦘","🎈"],usePic:["cloud","🪥","🔵"]}},Fw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>',bf={id:"wordcase",icon:Fw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=mf[s]||mf.narrow,c=T(i+o*97);return{target:s,...d,mean:c.shuffle(d.mean.map((p,h)=>({text:p,ok:h===0,i:h,pic:d.meanPic[h]}))),use:c.shuffle(d.use.map((p,h)=>({text:p,ok:h===0,i:h,pic:d.usePic[h]}))),step:0,filed:null,filedPic:null}},say:e=>e.step===0?r`New file: “${e.target}”. Read the sentence and use the clues. What does “${e.target}” mean?`:r`“${e.target}” means ${e.filed}. Which sentence uses it correctly?`,model:e=>e.step===0?r`The clue is “${e.clue}”. So “${e.target}” means ${e.mean.find(t=>t.ok).text}.`:r`This one makes sense: “${e.use.find(t=>t.ok).text}”`,cue:e=>e.step===0?`[data-act="mean"][data-arg="${e.mean.find(t=>t.ok).i}"]`:`[data-act="use"][data-arg="${e.use.find(t=>t.ok).i}"]`,view(e,t){let o=e.text.split(new RegExp(`(${e.target}\\w*)`,"i")).map((i,n)=>n%2?l`<mark class="case-word">${i}</mark>`:i);return l`<div class="wordcase step-${e.step}">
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
    </div>`},act:{mean(e,t,a){if(e.step!==0)return;let o=e.mean.find(i=>i.i===+a);return o.ok?(e.filed=o.text,e.filedPic=o.pic,e.step=1,t.sayNow=r`Filed: ${e.target} means ${o.text}.`,"step"):(t.wrongId="m"+o.i,t.wrongSay=r`Check the clue: “${e.clue}”. Does “${o.text}” fit?`,"wrong")},use(e,t,a){if(e.step!==1||t.done)return;let o=e.use.find(i=>i.i===+a);return o.ok?"right":(t.wrongId="u"+o.i,t.wrongSay=r`Swap in “${e.filed}”: does the sentence still make sense?`,"wrong")}},drop(e,t,a,o){if(o==="meaning"&&a[0]==="m")return this.act.mean(e,t,a.slice(1))},praise:e=>r`Case solved: you worked out “${e.target}” and used it.`};var xf={un:e=>r`not ${e}`,re:e=>r`${e} again`,pre:e=>r`${e} before`,mis:e=>r`${e} wrongly`,dis:e=>r`not ${e}`},yf={ful:e=>r`full of ${e}`,less:e=>r`without ${e}`,ness:e=>r`being ${e}`,er:e=>r`someone who ${e}s`},wf=["happy","kind","hope","care","help","fill","heat","spell","agree","play","read","fear"],dd={unhappy:["un","happy","","not happy"],hopeless:["","hope","less","without hope"],careful:["","care","ful","full of care"],refill:["re","fill","","fill again"],preheat:["pre","heat","","heat before"],misspell:["mis","spell","","spell wrongly"],disagree:["dis","agree","","not agree"],kindness:["","kind","ness","being kind"],unhelpful:["un","help","ful","not full of help (not helpful)"],fearless:["","fear","less","without fear"],reread:["re","read","","read again"],player:["","play","er","someone who plays"]},Dw=new Set([...Object.keys(dd),"happiness","hopeful","careless","helpful","helpless","helper","replay","unkind","fearful","reader","misread","unfill","playful","kindness","reheat","heater","unhappiness","unkindness","carefulness","replayer"]),ld={p:{un:"🚫",re:"🔁",pre:"⏪",mis:"❌",dis:"⛔"},s:{ful:"🍯",less:"🫙",ness:"🧍",er:"🧑"},r:{happy:"😊",kind:"💝",hope:"🌈",care:"🤲",help:"🛟",fill:"🫗",heat:"🔥",spell:"🔤",agree:"👍",play:"🎲",read:"book",fear:"😨"}},Yw=(e,t,a)=>{let o=t;return a&&t==="happy"&&(o="happi"),e+o+a};function Vw(e,t,a){let o=t==="happy"&&!a?"happy":t;return a&&(o=yf[a](t==="happy"?"happy":t)),e&&(o=xf[e](a?`(${o})`:o)),o}var Zw='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>',kf={id:"wordlab",icon:Zw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let[d,c,p,h]=dd[s]||dd.unhappy,f=T(i+o*101),u=f.shuffle(Object.keys(xf).filter(S=>S!==d)).slice(0,2),g=f.shuffle(Object.keys(yf).filter(S=>S!==p)).slice(0,2),m=f.shuffle(wf.filter(S=>S!==c)).slice(0,2),w=[...f.shuffle([...d?[d]:[],...u]).map(S=>({k:"p",v:S})),...f.shuffle([c,...m]).map(S=>({k:"r",v:S})),...f.shuffle([...p?[p]:[],...g]).map(S=>({k:"s",v:S}))];return{target:s,want:{p:d,r:c,s:p},ask:h,tiles:w,slot:{p:"",r:"",s:""},out:null}},say:e=>e.out?r("Not the order yet. Change a part and run the machine again."):r`Order: a word that means “${e.ask}”. Build it, then run the machine.`,model(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?r`Use “${t==="p"?e.want.p+"-":t==="s"?"-"+e.want.s:e.want.r}”.`:r`Take the ${t==="p"?"prefix":"suffix"} out: this word does not need one.`:r("All parts are right. Run the machine.")},cue(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`[data-act="slot"][data-arg="${t}:${e.want[t]}"]`:`[data-act="unslot"][data-arg="${t}"]`:'[data-act="run"]'},view(e,t){let a=(o,i)=>e.slot[o]?l`<button
            class="lab-slot full k-${o}"
            data-act="unslot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="${r`${i}: ${e.slot[o]}, tap to take it out`}"
          >
            ${b(N(ld[o][e.slot[o]],"sm"))}${o==="p"?e.slot[o]+"-":o==="s"?"-"+e.slot[o]:e.slot[o]}
          </button>`:l`<span class="lab-slot k-${o}" data-drop="slot-${o}" aria-label="${r`Empty ${i} slot`}"
            >${i}</span
          >`;return l`<div class="wordlab">
      <div class="lab-brief">
        <span class="lab-chip">${r`Order`}</span>${r`${b(N(ld.r[e.want.r]))} A word meaning`}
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
                ${b(N(ld[o.k][o.v],"sm"))}<span
                  >${o.k==="p"?o.v+"-":o.k==="s"?"-"+o.v:o.v}</span
                >
              </button>`)}
      </div>
    </div>`},act:{slot(e,t,a){if(t.done)return;let[o,i]=a.split(":");return e.slot[o]=i,e.out=null,"step"},unslot(e,t,a){if(!t.done)return e.slot[a]="",e.out=null,"step"},run(e,t){if(t.done)return;let{p:a,r:o,s:i}=e.slot;if(!o)return t.wrongId="run",t.wrongSay=r("The machine needs a root word in the middle."),"wrong";let n=Yw(a,o,i),s=a===e.want.p&&o===e.want.r&&i===e.want.s;return e.out={word:n,real:Dw.has(n)||wf.includes(n),mean:Vw(a,o,i),ok:s},s?(t.sayNow=`${n}: ${e.ask}.`,"right"):(t.wrongId="run",t.wrongSay=e.out.real?r`“${n}” means ${e.out.mean}. The order is “${e.ask}”.`:r`“${n}” is not a real word. The order is “${e.ask}”.`,"wrong")}},drop(e,t,a,o){if(!o.startsWith("slot-")||!a.includes(":"))return;let[i]=a.split(":");return o!=="slot-"+i&&(t.sayNow=i==="p"?r("A prefix goes at the start."):i==="s"?r("A suffix goes at the end."):r("The root goes in the middle.")),this.act.slot(e,t,a)},praise:e=>r`Order complete: “${e.target}”. You built it from its parts.`};var Fn="#2e3a3f",ja={cold:{mood:"sad",pic:"🥶",help:"blanket",hint:"is cold",says:["I am cold.","Brrr! I forgot my coat and I am freezing.","My fingers feel like ice cubes and I cannot stop shivering."],thanks:"Warm and cosy now. Thank you!"},icecream:{mood:"sad",pic:"🍦",help:"ice-cream",hint:"dropped their ice cream",says:["My ice cream fell down.","Oh no, I dropped my ice cream on the floor!","My cone is on the ground, and I only had one lick."],thanks:"A new ice cream! Thank you!"},thirsty:{mood:"sad",pic:"🥵",help:"water",hint:"is thirsty",says:["I am thirsty.","I ran all the way here. My mouth is so dry!","After that race, my throat feels like sand."],thanks:"Ahh, cool water. Thank you!"},hurt:{mood:"sad",pic:"🤕",help:"plaster",hint:"hurt their knee",says:["I hurt my knee.","I fell over, and my knee is bleeding a little.","I tripped on the step. Look at my knee."],thanks:"A plaster. That feels better. Thank you!"},crying:{mood:"sad",pic:"😢",help:"tissue",hint:"is crying",says:["I am crying.","I feel sad, and my nose is runny.","My eyes are all wet, and I keep sniffing."],thanks:"Thank you for noticing."},rain:{mood:"sad",pic:"🌧️",help:"umbrella",hint:"is getting wet in the rain",says:["It is raining on me.","It started to rain, and I am getting wet!","Drip, drip. It is pouring, and I still have to walk home."],thanks:"Now I stay dry. Thank you!"},hungry:{mood:"sad",pic:"🍽️",help:"sandwich",hint:"is hungry",says:["I am hungry.","I missed lunch, and my tummy is rumbling.","I have not eaten since breakfast. Grrrumble!"],thanks:"Yum, a sandwich. Thank you!"},lonely:{mood:"sad",pic:"🧍",help:"ball",hint:"has nobody to play with",says:["Nobody plays with me.","Everyone is busy, and I have nobody to play with.","I stood by the wall the whole break."],thanks:"Yes! Let us play ball together."},birthday:{mood:"surprised",pic:"🎉",help:"cake",hint:"has a birthday",says:["It is my birthday!","Guess what? I am seven today!","Today I am one year older than yesterday."],thanks:"A birthday cake! Thank you!"},thunder:{mood:"scared",pic:"⛈️",help:"teddy-bear",hint:"is scared of the thunder",says:["The thunder is scary.","BOOM! The thunder is so loud. I am scared.","Every time the sky rumbles, I want to hide."],thanks:"A teddy to hold. I feel braver. Thank you!"}};y(ja,"*");var oa={blanket:{pic:"blanket",name:"blanket"},"ice-cream":{pic:"ice-cream",name:"ice cream"},water:{pic:"water",name:"glass of water"},plaster:{pic:"🩹",name:"plaster"},tissue:{pic:"tissue",name:"tissue"},umbrella:{pic:"umbrella",name:"umbrella"},sandwich:{pic:"sandwich",name:"sandwich"},ball:{pic:"ball",name:"ball"},cake:{pic:"cake",name:"cake"},"teddy-bear":{pic:"teddy-bear",name:"teddy"}};y(oa,"*");var $i=e=>A.find(t=>t.id===e),Gw=(e,t)=>Q($i(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Uw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 30H44V44Q44 54 34 54H24Q14 54 14 44Z" fill="#fff" stroke="${Fn}" stroke-width="3"/><path d="M44 34Q54 34 54 40Q54 46 44 46" fill="none" stroke="${Fn}" stroke-width="3"/><path d="M29 26C29 20 22 18 22 13C22 10 25 8 29 12C33 8 36 10 36 13C36 18 29 20 29 26Z" fill="#e2675b" stroke="${Fn}" stroke-width="2"/><path d="M10 56H48" stroke="${Fn}" stroke-width="3" stroke-linecap="round"/></svg>`,$f={id:"kindcafe",icon:Uw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*59),c=E(t.child),p=t.child.calm?1:c===2?3:2,h=[ja[s]?s:"cold",...d.shuffle(Object.keys(ja).filter(m=>m!==s&&!n.bag.includes(m)))].slice(0,p);for(;h.length<p;)h.push(d.pick(Object.keys(ja).filter(m=>!h.includes(m))));let f=d.shuffle(A.map(m=>m.id)).slice(0,p),u=h.map(m=>ja[m].help),g=d.shuffle(Object.keys(oa).filter(m=>!u.includes(m))).slice(0,t.child.calm?1:2);return{target:s,step:c,guests:h.map((m,w)=>({need:m,kid:f[w],helped:!1})),counter:d.shuffle([...u,...g]),held:null}},say(e){return e.held?r`Who needs the ${oa[e.held].name}?`:e.guests.some(t=>t.helped)?r("Who else needs help? Give them something that helps."):r("Friends are at the café. What does each friend need? Give it to them.")},model(e){let t=e.guests.find(o=>!o.helped);if(!t)return r("Everyone has what they need.");let a=ja[t.need];return r`${$i(t.kid).name} ${a.hint}. Give ${$i(t.kid).name} the ${oa[a.help].name}.`},cue(e){let t=e.guests.findIndex(o=>!o.helped);if(t<0)return"";let a=ja[e.guests[t].need].help;return e.held===a?`[data-act="give"][data-arg="${t}"]`:`[data-act="pick"][data-arg="${a}"]`},view(e,t){return l`<div class="cafe">
      <p class="cafe-sign" aria-hidden="true">${r`☕ Kindness Café`}</p>
      <div class="cafe-guests">
        ${e.guests.map((a,o)=>{let i=ja[a.need],n=$i(a.kid),s=a.helped?i.thanks:i.says[e.step]||i.says[0];return l`<button
            class="cafe-guest ${a.helped?"helped":""} ${t.wrongId===o?"nope":""} ${e.held&&!a.helped?"ready":""}"
            data-act="give"
            data-arg="${o}"
            data-drop="g${o}"
            aria-label="${r`${n.name} says: ${s}${a.helped?"":e.held?r` Give the ${oa[e.held].name}.`:""}`}"
          >
            <span class="cafe-bubble">${b(N(a.helped?"😊":i.pic,"sm"))}<span>${s}</span></span>
            <span class="cafe-face" aria-hidden="true">${b(Gw(a.kid,a.helped?"happy":i.mood))}</span>
            <b class="cafe-name">${n.name}</b>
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
    </div>`},act:{pick(e,t,a){if(!(!oa[a]||!e.counter.includes(a)))return e.held=e.held===a?null:a,"say"},give(e,t,a){let o=e.guests[+a];if(!o||o.helped)return;if(!e.held)return t.sayNow=r("First pick something from the counter."),"step";let i=ja[o.need],n=$i(o.kid).name;return e.held!==i.help?(t.wrongId=+a,t.wrongSay=r`${n} ${i.hint}. A ${oa[e.held].name} does not help with that.`,e.held=null,"wrong"):(o.helped=!0,e.counter=e.counter.filter(s=>s!==e.held),e.held=null,t.sayNow=`${n}: “${i.thanks}”`,e.guests.every(s=>s.helped)?"right":"step")}},drop(e,t,a,o){if(!(!/^g\d$/.test(o)||!e.counter.includes(a)))return e.held=a,this.act.give(e,t,o.slice(1))},praise:()=>r("Everyone at the café feels better. You noticed what each friend needed.")};var et="#2e3a3f",Dt={apple:{pic:"apple",one:"apple",many:"apples"},banana:{pic:"banana",one:"banana",many:"bananas"},pizza:{pic:"🍕",one:"pizza",many:"pizzas"},cookie:{pic:"cookie",one:"cookie",many:"cookies"},egg:{pic:"egg",one:"egg",many:"eggs"},toast:{pic:"toast",one:"toast",many:"toasts"},carrot:{pic:"carrot",one:"carrot",many:"carrots"},juice:{pic:"juice",one:"juice",many:"juices"},strawberry:{pic:"strawberry",one:"strawberry",many:"strawberries"},cheese:{pic:"cheese",one:"cheese",many:"cheeses"}};y(Dt,["one","many"]);var hd={want:{text:"I want",pic:"🙋"},and:{text:"and",pic:"➕"}};y(hd,"*");var vi=()=>" "+r("and")+" ",Dn=e=>A.find(t=>t.id===e),_w=(e,t)=>Q(Dn(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),To=e=>{var t,a;return((t=hd[e])==null?void 0:t.text)||(/^\d$/.test(e)?e:((a=Dt[e])==null?void 0:a.one)||e)},vf=(e,t)=>{var a,o;return/^\d$/.test(e)?pr(+e,t):N(((a=hd[e])==null?void 0:a.pic)||((o=Dt[e])==null?void 0:o.pic),t)},Kw=e=>e.map((t,a)=>Dt[t]&&+e[a-1]>1?Dt[t].many:To(t)).join(" "),Ti=({food:e,n:t})=>t===1?`1 ${Dt[e].one}`:`${t} ${Dt[e].many}`;function cd(e){if(e[0]!=="want")return null;let t=[],a=null;for(let o of e.slice(1))/^\d$/.test(o)?a=+o:Dt[o]&&(t.push({food:o,n:a||1}),a=null);return t}var Tf=(e,t)=>["want",...e.flatMap((a,o)=>[...o?["and"]:[],...t?[String(a.n)]:[],a.food])],pd=(e,t)=>e.length===t.length&&e.every(a=>t.some(o=>o.food===a.food&&o.n===a.n)),Xw=`<svg viewBox="0 0 120 130" aria-hidden="true" class="chef-robot"><rect x="57" y="2" width="6" height="14" fill="${et}"/><circle cx="60" cy="4" r="5" fill="#e2675b" stroke="${et}" stroke-width="2"/><rect x="24" y="16" width="72" height="50" rx="14" fill="#cfe3ef" stroke="${et}" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#fff" stroke="${et}" stroke-width="2.5"/><circle cx="74" cy="40" r="8" fill="#fff" stroke="${et}" stroke-width="2.5"/><circle cx="46" cy="41" r="3.5" fill="${et}"/><circle cx="74" cy="41" r="3.5" fill="${et}"/><rect x="46" y="54" width="28" height="5" rx="2.5" fill="${et}"/><path d="M30 18Q34 0 60 4Q86 0 90 18Z" fill="#fff" stroke="${et}" stroke-width="3"/><rect x="30" y="68" width="60" height="56" rx="10" fill="#9cc3dc" stroke="${et}" stroke-width="3"/><circle cx="60" cy="92" r="9" fill="#ffd76a" stroke="${et}" stroke-width="2.5"/></svg>`,Jw=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q18 8 32 10Q46 8 48 22Z" fill="#fff" stroke="${et}" stroke-width="3"/><rect x="16" y="22" width="32" height="24" rx="8" fill="#cfe3ef" stroke="${et}" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="${et}"/><circle cx="38" cy="33" r="3.5" fill="${et}"/><rect x="26" y="39" width="12" height="3" rx="1.5" fill="${et}"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#ffd76a" stroke="${et}" stroke-width="2.5"/></svg>`,Sf={id:"robochef",icon:Jw,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*61),c=E(t.child),p=Dt[s]?s:"apple",h=[p,...d.shuffle(Object.keys(Dt).filter(m=>m!==p))],f=c===2&&!t.child.calm?2:1,u=h.slice(0,f).map(m=>({food:m,n:c?1+d.int(3):1})),g=d.shuffle(h.slice(0,f+(t.child.calm?1:2)));return{target:s,step:c,guest:d.pick(A.map(m=>m.id)),order:u,cards:["want",...c?["1","2","3"]:[],...f>1?["and"]:[],...g],msg:[],made:null,served:!1}},say(e){return e.msg.length?r`Your message: “${Kw(e.msg)}”. Press Talk when it says the order.`:r`${Dn(e.guest).name} is hungry. Look at the order. Tell Robo-Chef: make the message, then press Talk.`},model(e){if(pd(cd(e.msg)||[],e.order))return r("The message says the order. Press Talk.");let t=Tf(e.order,e.step),a=e.msg.findIndex((o,i)=>o!==t[i]);return a>=0?r`Take out “${To(e.msg[a])}”. Tap it in the message.`:e.msg.length<t.length?r`Add “${To(t[e.msg.length])}”.`:r("The message says the order. Press Talk.")},cue(e){if(e.served)return"";if(pd(cd(e.msg)||[],e.order))return'[data-act="talk"]';let t=Tf(e.order,e.step),a=e.msg.findIndex((o,i)=>o!==t[i]);return a>=0?`[data-act="unsay"][data-arg="${a}"]`:e.msg.length<t.length?`[data-act="card"][data-arg="${t[e.msg.length]}"]`:'[data-act="talk"]'},view(e,t){var o;let a=Dn(e.guest);return l`<div class="chef">
      <div class="chef-counter">
        <div
          class="chef-guest ${e.served?"served":""}"
          role="img"
          aria-label="${r`${a.name}’s order: ${e.order.map(Ti).join(vi())}`}"
        >
          <span class="chef-face" aria-hidden="true"
            >${b(_w(e.guest,e.served?"happy":t.wrongId==="talk"?"surprised":"happy"))}</span
          >
          <span class="chef-order" aria-hidden="true">
            ${e.order.map(i=>l`<span class="chef-want"
                  >${Array.from({length:i.n},()=>b(N(Dt[i.food].pic,"sm")))}</span
                >`)}
            ${e.served?l`<span class="chef-tick">✓</span>`:""}
          </span>
          <b>${a.name}</b>
        </div>
        <div
          class="chef-plate ${e.served?"served":""} ${(e.made||[]).reduce((i,n)=>i+n.n,0)<=2?"few":""}"
          role="img"
          aria-label="${e.made?r("Robo-Chef made ")+(e.made.length?e.made.map(Ti).join(vi()):r("nothing")):r("An empty plate")}"
        >
          ${(o=e.made)==null?void 0:o.map(i=>Array.from({length:i.n},()=>b(N(Dt[i.food].pic))))}
        </div>
        <button
          class="chef-talk ${t.wrongId==="talk"?"nope":""}"
          data-act="talk"
          data-drop="robot"
          aria-label="${r`Robo-Chef. Talk: say the message`}"
          ${e.served?"disabled":""}
        >
          ${b(Xw)}<span class="chef-talk-btn">${r`🔊 Talk`}</span>
        </button>
      </div>
      <div class="chef-msg" data-drop="msg" aria-label="${r`The message`}">
        ${e.msg.length?e.msg.map((i,n)=>l`<button
                  class="chef-card in"
                  data-act="unsay"
                  data-arg="${n}"
                  aria-label="${r`${To(i)}: tap to take it out`}"
                >
                  ${b(vf(i,"sm"))}<span>${To(i)}</span>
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
              ${b(vf(i,"sm"))}<span>${To(i)}</span>
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(!(e.served||!e.cards.includes(a)||e.msg.length>=8))return e.msg.push(a),e.made=null,"say"},unsay(e,t,a){if(!e.served)return e.msg.splice(+a,1),e.made=null,"say"},talk(e,t){if(e.served)return;let a=cd(e.msg),o=Dn(e.guest).name;return a?(e.made=a,pd(a,e.order)?(e.served=!0,t.sayNow=r`Robo-Chef made ${e.order.map(Ti).join(vi())}. ${o} says: “Thank you!”`,"right"):(t.wrongId="talk",t.wrongSay=a.length?r`Robo-Chef made ${a.map(Ti).join(vi())}. ${o} says: “I wanted ${e.order.map(Ti).join(vi())}.”`:r("Beep? Want what? Add a food card."),"wrong")):(e.made=null,t.wrongId="talk",t.wrongSay=e.msg.length?r("Beep? Robo-Chef waits for “I want” at the start."):r("Beep? The message is empty. Add word cards."),"wrong")}},drop(e,t,a,o){if(o==="msg"||o==="robot")return this.act.card(e,t,a)},linger:()=>900,praise:()=>r("Robo-Chef did what your message said. Clear message, happy friend!")};var it="#2e3a3f",ze={face:{place:"face",name:"hot face",pic:"🥵",calm:"😌",tool:"water",toolName:"cool water"},fists:{place:"hands",name:"tight fists",pic:"✊",calm:"🖐️",tool:"stretch",toolName:"stretch fingers"},heart:{place:"chest",name:"fast heartbeat",pic:"💓",calm:"💙",tool:"breathe",toolName:"slow breaths"},tummy:{place:"tummy",name:"butterflies in the tummy",pic:"🦋",calm:"🌸",tool:"hug",toolName:"hug a teddy"},legs:{place:"legs",name:"wobbly legs",pic:"〰️",calm:"🦶",tool:"sit",toolName:"sit down"}};y(ze,"*");var Yn={water:"💧",stretch:"🖐️",breathe:"🌬️",hug:"teddy-bear",sit:"chair"},yr={face:{name:"face",x:50,y:18},chest:{name:"chest",x:50,y:41},tummy:{name:"tummy",x:50,y:57},hands:{name:"hands",x:15,y:60},legs:{name:"legs",x:50,y:84}};y(yr,"*");var kr={race:{pic:"🏃",tell:["Sam lost the race. Sam feels angry.","Sam lost the race and feels angry. Where does Sam feel it?","Sam lost the race by one step. What is Sam’s body telling Sam?"],clues:["fists","face","heart","legs"]},alarm:{pic:"🚨",tell:["The fire alarm is loud. Sam feels scared.","The fire alarm rings very loudly. Sam feels scared. Where does Sam feel it?","The fire alarm starts ringing in the middle of a lesson. What is Sam’s body telling Sam?"],clues:["heart","legs","tummy","face"]},test:{pic:"📝",tell:["There is a test today. Sam feels worried.","There is a spelling test today. Sam feels worried. Where does Sam feel it?","The teacher hands out the spelling test. What is Sam’s body telling Sam?"],clues:["tummy","heart","legs","fists"]},line:{pic:"🧍",tell:["Someone pushed in the line. Sam feels cross.","Someone pushed in front of Sam in the line. Sam feels cross. Where does Sam feel it?","Someone pushed in front of Sam in the lunch line. What is Sam’s body telling Sam?"],clues:["face","fists","heart","tummy"]},party:{pic:"🎉",tell:["The party is very noisy. Sam feels too much.","The party is noisy and crowded. Sam feels it is all too much. Where does Sam feel it?","Everyone at the party is shouting and the music is loud. What is Sam’s body telling Sam?"],clues:["heart","tummy","face","legs"]}};y(kr,"*");function e0(e,t){let a=e>0?["#9fd3e8","#f6c08f","#f49a6e","#ec7756","#e2553f"][Math.min(4,e)]:"#9fd3e8",o=e>1?"M86 74Q100 66 114 74":e>0?"M88 72H112":"M86 68Q100 80 114 68";return`<svg viewBox="0 0 200 300" aria-hidden="true" class="bc-svg${t?" calm":""}"><path d="M8 296H192" stroke="${it}" stroke-width="3" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${it}" stroke-width="16" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${a}" stroke-width="10" stroke-linecap="round"/><path d="M70 290H92M108 290H130" stroke="${it}" stroke-width="9" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${it}" stroke-width="16" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${a}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="180" r="11" fill="${a}" stroke="${it}" stroke-width="3"/><circle cx="166" cy="180" r="11" fill="${a}" stroke="${it}" stroke-width="3"/><rect x="62" y="94" width="76" height="110" rx="30" fill="${a}" stroke="${it}" stroke-width="3"/><rect x="92" y="84" width="16" height="14" fill="${a}" stroke="${it}" stroke-width="3"/><circle cx="100" cy="54" r="36" fill="${a}" stroke="${it}" stroke-width="3"/><path d="M66 44Q70 14 100 16Q130 14 134 44Q118 30 100 32Q82 30 66 44Z" fill="#5a3b28" stroke="${it}" stroke-width="2"/><circle cx="87" cy="54" r="4.5" fill="${it}"/><circle cx="113" cy="54" r="4.5" fill="${it}"/><path d="${o}" fill="none" stroke="${it}" stroke-width="3" stroke-linecap="round"/></svg>`}var t0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="32" cy="14" r="9" fill="#f49a6e" stroke="${it}" stroke-width="3"/><rect x="21" y="25" width="22" height="22" rx="8" fill="#9fd3e8" stroke="${it}" stroke-width="3"/><path d="M27 47L26 60M37 47L38 60" stroke="${it}" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 33 28 32 28 30C28 28 30 27 32 29C34 27 36 28 36 30C36 32 32 33 32 36Z" fill="#e2675b"/></svg>`,Mf={id:"bodyclues",icon:t0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*71),c=E(t.child),p=kr[s]?s:"race",h=kr[p].clues.slice(0,t.child.calm?2:2+c),f=d.pick(Object.keys(Yn).filter(u=>!h.some(g=>ze[g].tool===u)));return{target:s,step:c,ev:p,clues:h,tray:d.shuffle([...h]),placed:[],calmed:[],tools:d.shuffle([...h.map(u=>ze[u].tool),f]),held:null}},say(e){let t=kr[e.ev].tell[e.step]||kr[e.ev].tell[0];return e.placed.length<e.clues.length?e.held?r`Where does Sam feel the ${ze[e.held].name}?`:r`${t} Put each body clue where Sam feels it.`:e.held?r`Which clue does ${fd(e.held)} help?`:r("Now help Sam cool down. Give each clue something that calms it.")},model(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return r`The ${ze[t].name} goes on the ${yr[ze[t].place].name}.`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?r`${Vn(ze[a].toolName)} helps the ${ze[a].name}.`:r("Sam feels calm.")},cue(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return e.held===t?`[data-act="place"][data-arg="${ze[t].place}"]`:`[data-act="clue"][data-arg="${t}"]`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?e.held===ze[a].tool?`[data-act="place"][data-arg="${ze[a].place}"]`:`[data-act="tool"][data-arg="${ze[a].tool}"]`:""},view(e,t){let a=kr[e.ev],o=e.placed.length-e.calmed.length,i=e.placed.length<e.clues.length,n=s=>e.clues.find(d=>ze[d].place===s&&e.placed.includes(d));return l`<div class="bc">
      <p class="bc-story">${b(N(a.pic,"sm"))}<span>${a.tell[e.step]||a.tell[0]}</span></p>
      <div class="bc-main">
        <div class="bc-body ${e.calmed.length===e.clues.length?"all-calm":""}">
          ${b(e0(o,e.calmed.length===e.clues.length))}
          ${Object.entries(yr).map(([s,d])=>{let c=n(s),p=c&&e.calmed.includes(c);return l`<button
              class="bc-place ${c?"has":""} ${p?"cool":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              style="left:${d.x}%;top:${d.y}%"
              data-act="place"
              data-arg="${s}"
              data-drop="p-${s}"
              aria-label="${r`Sam’s ${k(d.name)}${c?": "+ze[c].name+(p?r(", calm now"):""):""}`}"
            >
              ${c?b(N(p?ze[c].calm:ze[c].pic,"sm")):l`<span>${k(d.name)}</span>`}
            </button>`})}
        </div>
        <div class="bc-tray" role="group" aria-label="${i?r("Body clues"):r("Calming ideas")}">
          ${i?e.tray.map(s=>l`<button
                    ${ue(e.placed.includes(s),"card")}
                    class="bc-chip ${e.held===s?"held":""}"
                    data-act="clue"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${b(N(ze[s].pic))}<span>${ze[s].name}</span> ${ve(e.placed.includes(s))}
                  </button>`):e.tools.map(s=>l`<button
                    class="bc-chip tool ${e.held===s?"held":""}"
                    data-act="tool"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${b(N(Yn[s]))}<span>${fd(s)}</span>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{clue(e,t,a){if(!(!e.clues.includes(a)||e.placed.includes(a)))return e.held=e.held===a?null:a,"say"},tool(e,t,a){if(!(e.placed.length<e.clues.length||!Yn[a]))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(!e.held)return t.sayNow=e.placed.length<e.clues.length?r("First pick a body clue."):r("First pick a calming idea."),"step";if(ze[e.held]){let i=ze[e.held];return i.place!==a?(t.wrongId=a,t.wrongSay=r`The ${i.name} is not on the ${k(yr[a].name)}. Where would Sam feel it?`,e.held=null,"wrong"):(e.placed.push(e.held),t.sayNow=r`${Vn(i.name)}: on the ${k(yr[a].name)}.`,e.held=null,"step")}let o=e.clues.find(i=>ze[i].place===a&&e.placed.includes(i)&&!e.calmed.includes(i));return!o||ze[o].tool!==e.held?(t.wrongId=a,t.wrongSay=o?r`${Vn(fd(e.held))} is for another clue. What helps the ${ze[o].name}?`:r`There is no clue on the ${yr[a].name} to calm.`,e.held=null,"wrong"):(e.calmed.push(o),e.held=null,t.sayNow=r`${Vn(ze[o].toolName)}. The ${ze[o].name} calms down.`,e.calmed.length===e.clues.length?"right":"step")}},drop(e,t,a,o){if(o.startsWith("p-")){if(ze[a]&&e.placed.length<e.clues.length&&!e.placed.includes(a))e.held=a;else if(Yn[a]&&e.placed.length===e.clues.length)e.held=a;else return;return this.act.place(e,t,o.slice(2))}},praise:()=>r("Sam’s body feels calm again. You found the clues and helped them cool down.")};function fd(e){var t;return((t=Object.values(ze).find(a=>a.tool===e))==null?void 0:t.toolName)||e}function Vn(e){return e[0].toUpperCase()+e.slice(1)}var Za="#2e3a3f",zf=[["strawberry","strawberry","strawberries"],["cookie","cookie","cookies"],["🍇","grape","grapes"],["apple","apple","apples"],["🧁","cupcake","cupcakes"],["banana","banana","bananas"]];y(zf,["#1","#2"]);var Lf=[["muffin","muffin","muffins"],["cookie","cookie","cookies"],["sandwich","sandwich","sandwiches"],["apple","apple","apples"],["banana","banana","bananas"]];y(Lf,["#1","#2"]);var jf={picnic:{from:"basket",From:"Basket",in:"in the basket",spare:"the birds",Spare:"Birds",spareTile:"🐦",put:"Give them to the birds."},cafe:{from:"tray",From:"Tray",in:"on the tray",spare:"the save-for-later box",Spare:"For later",spareTile:"lunchbox",put:"Put them in the save-for-later box."}};y(jf,"*");var tt=e=>jf[e.place||"picnic"],Aa=e=>A.find(t=>t.id===e),a0=(e,t,a)=>a?Qa(Aa(e),"8-12","kid-head-pic",t):Q(Aa(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Ga=e=>e.reduce((t,a)=>t+a,0),o0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="44" rx="28" ry="12" fill="#e2675b" stroke="${Za}" stroke-width="3"/><ellipse cx="18" cy="42" rx="9" ry="4" fill="#fff" stroke="${Za}" stroke-width="2"/><ellipse cx="46" cy="42" rx="9" ry="4" fill="#fff" stroke="${Za}" stroke-width="2"/><circle cx="16" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="21" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="43" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><circle cx="48" cy="38" r="3.5" fill="#d94b4b" stroke="${Za}" stroke-width="1.5"/><path d="M26 10H38L36 24H28Z" fill="#ffd76a" stroke="${Za}" stroke-width="2.5"/></svg>`;function r0(e,t,a,o){let i=[],n=t===0||a?2:t===1?3:4;for(let d=2;d<=n;d++){let c=e%d;(t<2?c===0:c>0)&&i.push(d)}let s=i.length?o.pick(i):2;return t<2&&(e-=e%s),{total:e,people:s,each:Math.floor(e/s),left:e%s}}var Af={id:"fairshare",icon:o0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*73),c=E(t.child),p=r0(Math.max(2,+s||6),c,t.child.calm,d),h=c===2?Lf:zf,f=h[(o+i%h.length)%h.length];return{target:s,step:c,place:c===2?"cafe":"picnic",...p,treat:f,who:d.shuffle(A.map(u=>u.id)).slice(0,p.people),plates:Array(p.people).fill(0),birds:0,eaten:!1}},say(e){let t=e.total-Ga(e.plates)-e.birds,a=e.treat[2];return Ga(e.plates)?r`${t} left ${tt(e).in}. Then ring the bell to eat.`:e.step===2?r`Share the ${e.total} ${a} fairly: tap a friend to give them one. Any left over go to ${tt(e).spare}. Then ring the bell.`:r`Share the ${e.total} ${a} fairly: tap a friend to give them one. Then ring the bell.`},model(e){let t=e.total-Ga(e.plates)-e.birds,a=e.plates.findIndex(i=>i>e.each);if(a>=0)return r`${Aa(e.who[a]).name} has too many. Put one back.`;let o=e.plates.findIndex(i=>i<e.each);return o>=0&&t>0?r`Give ${Aa(e.who[o]).name} one more.`:t>0?r`Everyone has ${e.each}. The ${t} left over go to ${tt(e).spare}.`:r`Everyone has ${e.each}. Ring the bell!`},cue(e){if(e.eaten)return"";let t=e.total-Ga(e.plates)-e.birds,a=e.plates.findIndex(i=>i>e.each);if(a>=0)return`[data-act="back"][data-arg="${a}"]`;let o=e.plates.reduce((i,n,s)=>n<e.plates[i]?s:i,0);return e.plates[o]<e.each&&t>0?`[data-act="give"][data-arg="${o}"]`:e.birds>e.left?'[data-act="unbird"]':t>0?'[data-act="bird"]':'[data-act="bell"]'},view(e,t){let a=e.total-Ga(e.plates)-e.birds,[o,i,n]=e.treat,s=c=>c===1?i:n,d=e.place==="cafe";return l`<div class="share share-${e.place||"picnic"}">
      <div class="share-top">
        <div
          class="share-basket"
          data-drop="basket"
          role="img"
          aria-label="${tt(e).From}: ${a} ${s(a)}"
        >
          <span class="share-treats">
            ${Array.from({length:a},(c,p)=>b(`<span class="share-treat" data-drag="b${p}">${N(o,"sm")}</span>`))}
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
        ${e.who.map((c,p)=>l`<div class="share-seat ${t.wrongId===p?"nope":""}">
              <button
                class="share-who"
                data-act="give"
                data-arg="${p}"
                aria-label="${r`Give ${Aa(c).name} one more. ${Aa(c).name} has ${e.plates[p]}.`}"
                ${e.eaten?"disabled":""}
              >
                <span class="share-face" aria-hidden="true"
                  >${b(a0(c,e.eaten?"happy":t.wrongId===p?"sad":"happy",d))}</span
                >
                <b>${Aa(c).name}: ${e.plates[p]}</b>
                <span class="share-plus" aria-hidden="true">+1</span>
              </button>
              <div class="share-dish" data-drop="p${p}">
                <span class="share-plate ${e.eaten?"eaten":""}" aria-hidden="true"></span>
                <span class="share-pile">
                  ${e.eaten?Array.from({length:e.plates[p]},()=>l`<span class="share-on bitten">${b(N(o,"sm"))}</span>`):""}
                  ${Array.from({length:e.eaten?0:e.plates[p]},()=>l`<button
                        class="share-on"
                        data-act="back"
                        data-arg="${p}"
                        aria-label="${r`Put one of ${Aa(c).name}’s ${n} back ${tt(e).in}`}"
                      >
                        ${b(N(o,"sm"))}
                      </button>`)}
                </span>
              </div>
            </div>`)}
      </div>
    </div>`},act:{give(e,t,a){if(!(e.eaten||e.plates[+a]===void 0))return e.total-Ga(e.plates)-e.birds<=0?(t.sayNow=r`The ${tt(e).from} is empty.`,"step"):(e.plates[+a]++,"step")},back(e,t,a){if(!(e.eaten||!e.plates[+a]))return e.plates[+a]--,"step"},bird(e,t){if(!(e.eaten||e.step!==2))return e.total-Ga(e.plates)-e.birds<=0?(t.sayNow=r`The ${tt(e).from} is empty.`,"step"):(e.birds++,"step")},unbird(e){if(!(e.eaten||!e.birds))return e.birds--,"step"},bell(e,t){if(e.eaten)return;let a=e.total-Ga(e.plates)-e.birds,o=Math.min(...e.plates),i=Math.max(...e.plates);if(o!==i){let n=e.plates.indexOf(o);return t.wrongId=n,t.wrongSay=r`${Aa(e.who[n]).name} says: “I only have ${o}. That is not fair!”`,"wrong"}return a>=e.people?(t.wrongId="bell",t.wrongSay=r`There are still ${a} ${tt(e).in}. Everyone can have more.`,"wrong"):a>0?(t.wrongId="bell",t.wrongSay=e.step===2?r`${a} left ${tt(e).in}. That is not enough for one more each. ${tt(e).put}`:r`${a} left ${tt(e).in}.`,"wrong"):e.birds>=e.people?(t.wrongId="birds",t.wrongSay=r`${tt(e).Spare}: ${e.birds}. That is enough for one more each. Share them with the friends.`,"wrong"):(e.eaten=!0,t.sayNow=r`${e.each} each${e.birds?r`, and ${e.birds} ${e.place==="cafe"?r("saved for later"):r("for the birds")}`:""}. Fair! Yum!`,"right")}},drop(e,t,a,o){if(/^b\d+$/.test(a)){if(/^p\d$/.test(o))return this.act.give(e,t,o.slice(1));if(o==="birds")return this.act.bird(e,t)}},praise:e=>r`${e.total} ${e.treat[2]} shared by ${e.people}: ${e.each} each${e.left?`, ${e.left} ${e.place==="cafe"?r("saved for later"):r("for the birds")}`:""}.`};var ye="#2e3a3f",ud={red:"#e2675b",blue:"#5b8fd9",green:"#6cbf6a",purple:"#9b6bd1",grey:"#b9c2c8"},gd=["","one","two","three"];y(gd,[""]);var ht={colour:{values:["red","blue","green","purple"],say:e=>r`a ${k(e)} body`},eyes:{values:["1","2","3"],say:e=>e==="1"?r("one eye"):r`${gd[e]} eyes`},legs:{values:["short","long"],say:e=>r`${k(e)} legs`},horns:{values:["none","horns"],say:e=>e==="none"?r("no horns"):r("horns")},mouth:{values:["smile","teeth"],say:e=>e==="smile"?r("a big smile"):r("sharp teeth")},hat:{values:["none","hat"],say:e=>e==="none"?r("no hat"):r("a hat")}};y(ht,"*");var Zn={colour:"Colour",eyes:"Eyes",legs:"Legs",horns:"Horns",mouth:"Mouth",hat:"Hat"};y(Zn,"*");var If=(e,t)=>e==="colour"?k(t):e==="eyes"?gd[t]:t==="none"?r`no ${k(e)}`:k(t),i0=(e,t)=>r`Yawn… The order says ${ht[t].say(e[t])}.`;function Nf(e){let t=e.colour,a=Object.entries(e).filter(([n])=>n!=="colour").map(([n,s])=>ht[n].say(s)),o=a.length>1?r`${a.slice(0,-1).join(", ")} and ${a.at(-1)}`:a[0],i=o?r(" with ")+o:"";return t?r`Make a ${k(t)} monster${i}.`:r`Make a monster${i}.`}function n0(e,t=""){let o=184-(e.legs==="long"?52:22)-46,i=ud[e.colour]||ud.grey,n=+e.eyes||2,s=n===1?[100]:n===2?[82,118]:[72,100,128],d=o-46*.84,c=/\basleep\b/.test(t),p=/\bdrowsy\b/.test(t),h=/\bdance\b/.test(t),f=w=>{let S=o-12;if(c)return`<path d="M${w-10} ${S-1}Q${w} ${S+8} ${w+10} ${S-1}" fill="none" stroke="${ye}" stroke-width="3" stroke-linecap="round"/>`;let j=`<circle cx="${w}" cy="${S}" r="11" fill="#fff" stroke="${ye}" stroke-width="2.5"/>`;return p?`${j}<circle cx="${w+1}" cy="${S+5}" r="4.5" fill="${ye}"/><path d="M${w-11} ${S+1}A11 11 0 0 1 ${w+11} ${S+1}Z" fill="${i}" stroke="${ye}" stroke-width="2.5" stroke-linejoin="round"/>`:`${j}<circle cx="${w+(h?0:2)}" cy="${S+(h?0:2)}" r="${h?6:5}" fill="${ye}"/>`},u=w=>{let S=w==="l"?-1:1,j=100+S*52,be=h?`M${j} ${o-4}Q${100+S*76} ${o-14} ${100+S*74} ${o-40}`:`M${j} ${o+4}Q${100+S*74} ${o+14} ${100+S*70} ${o+34}`;return`<path d="${be}" fill="none" stroke="${ye}" stroke-width="12" stroke-linecap="round"/><path d="${be}" fill="none" stroke="${i}" stroke-width="7" stroke-linecap="round"/>`},g=h?[-1,1].map(w=>[[o+4,o-2],[o+18,o+18],[o+32,o+38]].map(([S,j])=>`<path d="M${100+w*60} ${S}L${100+w*80} ${j}" stroke="#e2675b" stroke-width="3.5" stroke-linecap="round"/>`).join("")).join(""):"",m=c?`<g class="mon-z" fill="#5b6b8a" font-family="inherit" font-weight="800"><text x="158" y="${o-34}" font-size="14">z</text><text x="170" y="${o-50}" font-size="18">z</text><text x="184" y="${o-70}" font-size="22">Z</text></g>`:"";return`<svg viewBox="0 0 200 200" aria-hidden="true" class="monster ${t}"><path d="M10 192H190" stroke="${ye}" stroke-width="3" stroke-linecap="round"/><g class="mon-body">${e.horns==="horns"?`<path d="M64 ${d+8}L58 ${d-26}L80 ${d+2}Z" fill="#f4e3b5" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/><path d="M136 ${d+8}L142 ${d-26}L120 ${d+2}Z" fill="#f4e3b5" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/>`:""}<rect x="76" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${i}" stroke="${ye}" stroke-width="3"/><rect x="108" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${i}" stroke="${ye}" stroke-width="3"/><ellipse cx="80" cy="186" rx="15" ry="6" fill="${i}" stroke="${ye}" stroke-width="3"/><ellipse cx="120" cy="186" rx="15" ry="6" fill="${i}" stroke="${ye}" stroke-width="3"/>${u("l")}${u("r")}<ellipse cx="100" cy="${o}" rx="55" ry="46" fill="${i}" stroke="${ye}" stroke-width="3"/>${s.map(f).join("")}${e.mouth==="teeth"?`<path d="M76 ${o+16}H124L118 ${o+26}H82Z" fill="${ye}"/><path d="M80 ${o+16}L85 ${o+23}L90 ${o+16}L95 ${o+23}L100 ${o+16}L105 ${o+23}L110 ${o+16}L115 ${o+23}L120 ${o+16}Z" fill="#fff"/>`:`<path d="M76 ${o+14}Q100 ${o+34} 124 ${o+14}" fill="#fff" stroke="${ye}" stroke-width="3" stroke-linejoin="round"/>`}${e.hat==="hat"?`<rect x="78" y="${o-52}" width="44" height="8" rx="3" fill="#2b2b3a" stroke="${ye}" stroke-width="2"/><rect x="86" y="${o-80}" width="28" height="30" rx="3" fill="#2b2b3a" stroke="${ye}" stroke-width="2"/><rect x="86" y="${o-60}" width="28" height="6" fill="#e2675b"/>`:""}${g}</g>${m}</svg>`}function s0(e,t){if(e==="colour")return hr(ud[t],"sm");if(e==="eyes")return pr(+t,"sm");let a={"legs:short":`<path d="M14 14V30M26 14V30" stroke="${ye}" stroke-width="5" stroke-linecap="round"/>`,"legs:long":`<path d="M14 4V36M26 4V36" stroke="${ye}" stroke-width="5" stroke-linecap="round"/>`,"horns:horns":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2.5" stroke-linejoin="round"/>`,"horns:none":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`,"mouth:smile":`<path d="M8 16Q20 34 32 16Z" fill="#fff" stroke="${ye}" stroke-width="2.5"/>`,"mouth:teeth":`<path d="M6 14H34L30 26H10Z" fill="${ye}"/><path d="M9 14L12 20L15 14L18 20L21 14L24 20L27 14L30 20L33 14Z" fill="#fff"/>`,"hat:hat":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a"/><rect x="12" y="22" width="16" height="4" fill="#e2675b"/>',"hat:none":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a" opacity=".45"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>'};return Sa(a[`${e}:${t}`]||"","sm")}var l0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 20L16 6L26 16ZM46 20L48 6L38 16Z" fill="#f4e3b5" stroke="${ye}" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="17" fill="#6cbf6a" stroke="${ye}" stroke-width="3"/><circle cx="24" cy="28" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><circle cx="40" cy="28" r="5" fill="#fff" stroke="${ye}" stroke-width="2"/><path d="M24 38Q32 45 40 38" fill="none" stroke="${ye}" stroke-width="2.5"/><path d="M26 48V58M38 48V58" stroke="${ye}" stroke-width="5" stroke-linecap="round"/></svg>`,Cf={id:"monster",icon:l0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*79),c=E(t.child),p=t.child.calm?1:c+1,h=ht[s]?s:"eyes",f=[h,...d.shuffle(Object.keys(ht).filter(w=>w!==h))].slice(0,p);c===2&&p===3&&!f.some(w=>w==="horns"||w==="hat")&&(f[2]=d.pick(["horns","hat"]));let u={},g={};for(let w of Object.keys(ht))g[w]=w==="colour"?"grey":d.pick(ht[w].values);for(let w of f){let S=c===2&&(w==="horns"||w==="hat")?"none":d.pick(ht[w].values.filter(j=>j!==g[w]));u[w]=S,g[w]===S&&(g[w]=ht[w].values.find(j=>j!==S))}let m=d.pick(Object.keys(ht).filter(w=>!f.includes(w)));return{target:s,order:u,monster:g,groups:[...Object.keys(ht).filter(w=>f.includes(w)||w===m)],awake:!1,complaint:""}},say:e=>r`${Nf(e.order)} Then wake it up.`,model(e){let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?r`The order says ${ht[t].say(e.order[t])}. Change the ${Je(Zn[t])}.`:r("It matches the order. Wake it up!")},cue(e){if(e.awake)return"";let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`[data-act="part"][data-arg="${t}:${e.order[t]}"]`:'[data-act="wake"]'},view(e,t){return l`<div class="mon">
      <p class="mon-order"><span class="mon-order-tag" aria-hidden="true">📋</span>${Nf(e.order)}</p>
      <div class="mon-main">
        <div
          class="mon-stage ${e.awake?"awake":""} ${t.wrongId==="wake"?"nope":""}"
          data-drop="monster"
        >
          ${b(n0(e.monster,e.awake?"dance":e.complaint?"drowsy":"asleep"))}
          ${e.complaint?l`<p class="mon-says" role="status">${e.complaint}</p>`:""}
          <button class="big-btn go mon-wake" data-act="wake" ${e.awake?"disabled":""}>
            ${r`⚡ Wake up!`}
          </button>
        </div>
        <div class="mon-parts" role="group" aria-label="${r`Monster parts`}">
          ${e.groups.map(a=>l`<div class="mon-group">
                <b>${Zn[a]}</b>
                ${ht[a].values.map(o=>l`<button
                      class="mon-part ${e.monster[a]===o?"on":""}"
                      data-act="part"
                      data-arg="${a}:${o}"
                      data-drag="${a}:${o}"
                      aria-pressed="${e.monster[a]===o?"true":"false"}"
                      aria-label="${Zn[a]}: ${If(a,o)}"
                      ${e.awake?"disabled":""}
                    >
                      ${b(s0(a,o))}<span>${If(a,o)}</span>
                    </button>`)}
              </div>`)}
        </div>
      </div>
    </div>`},act:{part(e,t,a){var n;let[o,i]=String(a).split(":");if(!(e.awake||!((n=ht[o])!=null&&n.values.includes(i))))return e.monster[o]=i,e.complaint="","step"},wake(e,t){if(e.awake)return;let a=Object.keys(e.order).find(o=>e.monster[o]!==e.order[o]);return a?(t.wrongId="wake",e.complaint=i0(e.order,a),t.wrongSay=r`${e.complaint} I have ${ht[a].say(e.monster[a])}.`,"wrong"):(e.awake=!0,e.complaint=r("ROAR! Just like the order!"),t.sayNow=r("ROAR! Just like the order!"),"right")}},drop(e,t,a,o){if(o==="monster")return this.act.part(e,t,a)},linger:()=>800,praise:()=>r("Your monster matches every word of the order.")};var nt="#2e3a3f",Gn={cat:"🐱",hat:"hat",bat:"🦇",mat:"mat",sun:"sun",bun:"bun",run:"🏃",cup:"cup",star:"star",car:"car",jar:"jar",moon:"moon",tree:"tree",cake:"cake",rake:"rake",snake:"🐍",ball:"ball",sock:"sock",goat:"🐐",boat:"boat",coat:"coat",bee:"🐝",key:"key",frog:"🐸",log:"log",dog:"🐶",rock:"rock",clock:"clock",ring:"ring",king:"👑",sing:"🎤",spoon:"spoon",balloon:"balloon",bed:"🛏️",red:"🟥",sled:"🛷",bear:"🐻",chair:"chair",pear:"pear",hair:"💇",ear:"👂",kite:"kite",light:"💡",night:"🌙",kit:"🧰",shoe:"shoe",two:"2️⃣",glue:"glue",toe:"🦶",toast:"toast",ghost:"👻",post:"📮",house:"🏠",mouse:"🐭",horse:"🐴",sea:"🌊",ten:"🔟",boot:"boot"},Pf={cat:{rhyme:["hat","bat"],other:["sun","cup"]},star:{rhyme:["car","jar"],other:["moon","tree"]},cake:{rhyme:["rake","snake"],other:["ball","sock"]},goat:{rhyme:["boat","coat"],other:["bee","key"]},frog:{rhyme:["log","dog"],other:["hat","sun"]},bee:{rhyme:["tree","key"],other:["car","boat"]},hat:{rhyme:["cat","mat","bat"],other:["sun","cup"]},sun:{rhyme:["bun","run"],other:["sock","bed"]},sock:{rhyme:["rock","clock"],other:["cake","star"]},ring:{rhyme:["king","sing"],other:["sun","boat"]},moon:{rhyme:["spoon","balloon"],other:["bee","cat"]},bed:{rhyme:["red","sled"],other:["cake","log"]},bear:{rhyme:["chair","pear","hair"],other:["ear","bee"],look:"ear"},kite:{rhyme:["light","night"],other:["kit","key"],look:"kit"},shoe:{rhyme:["two","glue"],other:["toe","star"],look:"toe"},toast:{rhyme:["ghost","post"],other:["boot","frog"]},house:{rhyme:["mouse"],other:["horse","cake"],look:"horse"},tree:{rhyme:["key","sea"],other:["bed","ten"]}},d0={bear:"There’s a big sleepy bear",chair:"who sat down on my chair",pear:"and ate my last pear",hair:"with leaves in its hair",kite:"I went out with my kite",light:"in the warm evening light",night:"and flew it all night",shoe:"I lost my left shoe",two:"then I lost number two",glue:"next time I’ll use glue",toast:"I made some hot toast",ghost:"for a very shy ghost",post:"who wrote to me by post",house:"There’s a guest in our house",mouse:"it’s a tiny grey mouse",tree:"There’s a bird in the tree",key:"with a little gold key",sea:"that it found in the sea"},Un=(e,t)=>{let a=d0[e]||(t?r`My song ends with ${e}`:r`and the next line ends with ${e}`);return{lead:a.slice(0,a.lastIndexOf(" ")),w:e}},Of=`<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${nt}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${nt}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${nt}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${nt}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${nt}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${nt}"/><circle cx="52" cy="21" r="2" fill="${nt}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${nt}" stroke-width="2.5" stroke-linecap="round"/></svg>`,c0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${nt}" stroke-width="3"/><path d="M32 48L52 42" stroke="${nt}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${nt}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${nt}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${nt}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${nt}"/><circle cx="39" cy="21" r="2" fill="${nt}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${nt}" stroke-width="2"/></svg>`;function p0(e,t,a,o){return a===t?r`${e} and ${t} look alike, but they do not sound the same at the end: ${e}… ${t}.`:o?r`${e} and ${t} do not rhyme. Listen to the ends: ${e}… ${t}.`:r`${e}… ${t}. They do not sound the same at the end.`}var Hf={id:"frogs",icon:c0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){let d=z(t,a,e,o,i,n.bag);n.bag.push(d);let c=T(i+o*83),p=Pf[d]?d:"cat",h=Pf[p],f=t.child.calm?h.other.slice(0,1):h.other,u=E(t.child),g=u===2?A.find(m=>m.name===s)||A.find(m=>m.id==="zara"):null;return{target:d,step:u,song:!!g,friend:(g==null?void 0:g.name)||"",kid:(g==null?void 0:g.id)||"",pad:p,rhyme:h.rhyme,look:h.look||"",bank:c.shuffle([...h.rhyme,...f]),on:[],sung:!1}},say(e){return e.song?e.on.length?r`${[e.pad,...e.on].join(", ")}… Any more words that rhyme with ${e.pad}?`:r`${e.friend} is writing a song. The first line ends with “${e.pad}”. Which words rhyme with ${e.pad}? Put them in the song.`:e.on.length?r`${[e.pad,...e.on].join(", ")}… Are there more frogs that rhyme with ${e.pad}?`:r`This pad says “${e.pad}”. Which frogs rhyme with ${e.pad}? Help them hop on.`},model(e){let t=e.rhyme.find(a=>!e.on.includes(a));return e.song?t?r`${e.pad}, ${t}: they rhyme. Put ${t} in the song.`:r("The verse is finished."):t?r`${e.pad}, ${t}: they rhyme. Help the ${t} frog hop on.`:r("All the rhyming frogs are on.")},cue(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`[data-act="hop"][data-arg="${t}"]`:""},view(e,t){return e.song?h0(e,t):l`<div class="pond ${e.sung?"sung":""}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="${r`The big pad: ${e.pad}${e.on.length?". On it: "+e.on.join(", "):""}`}"
        >
          <span class="pond-word">${b(N(Gn[e.pad],"lg"))}<b>${e.pad}</b></span>
          <span class="pond-on">
            ${e.on.map(a=>l`<span class="pond-sitter"
                  >${b(Of)}<span class="pond-tag">${b(N(Gn[a],"sm"))}${a}</span></span
                >`)}
          </span>
        </div>
      </div>
      <div class="pond-bank" role="group" aria-label="${r`Frogs on the bank`}">
        ${e.bank.map(a=>l`<button
              ${ue(e.on.includes(a),"gap")}
              class="pond-frog ${t.wrongId===a?"nope":""}"
              data-act="hop"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${r`Frog: ${a}`}"
              ${e.sung?"disabled":""}
            >
              <span class="pond-bubble">${b(N(Gn[a],"sm"))}<b>${a}</b></span>
              ${b(Of)} ${ve(e.on.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{hop(e,t,a){if(!(e.sung||e.on.includes(a)||!e.bank.includes(a)))return e.rhyme.includes(a)?(e.on.push(a),e.rhyme.every(o=>e.on.includes(o))?(e.sung=!0,t.sayNow=`${[e.pad,...e.on].join(", ")}!`,"right"):(t.sayNow=e.song?r`${e.pad}, ${a}. That's the next line!`:r`${e.pad}, ${a}. Hop!`,"step")):(t.wrongId=a,t.wrongSay=p0(e.pad,a,e.look,e.step),"wrong")}},drop(e,t,a,o){if(o==="pad")return this.act.hop(e,t,a)},doneSay(e){if(!e.song)return r`${[e.pad,...e.on].join(", ")}! Ribbit! ${this.praise(e)}`;let t=[Un(e.pad,!0),...e.on.map(a=>Un(a))].map(a=>`${a.lead} ${a.w}`).join(", ");return r`${e.friend} sings: “${t}.” ${this.praise(e)}`},linger:e=>e.song?1200:700,praise:e=>r`${[e.pad,...e.rhyme].join(", ")}: they all rhyme.`};function h0(e,t){let a=A.find(i=>i.id===e.kid),o=[Un(e.pad,!0),...e.on.map(i=>Un(i))];return l`<div class="lyr ${e.sung?"sung":""}">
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
        ${o.map((i,n)=>l`<li class="lyr-line ${n&&n===o.length-1&&!e.sung?"new":""}" style="--i:${n}">
              ${i.lead} <b>${i.w}</b>${e.sung?l`<span class="lyr-sing" aria-hidden="true">♪</span>`:""}
            </li>`)}
        ${e.sung?"":l`<li class="lyr-line lyr-gap" aria-hidden="true">
              ${r`… a word that rhymes with ${e.pad}`}
            </li>`}
      </ol>
    </div>
    <div class="lyr-cards" role="group" aria-label="${r`Word cards`}">
      ${e.bank.map(i=>l`<button
            ${ue(e.on.includes(i))}
            class="lyr-card ${t.wrongId===i?"nope":""}"
            data-act="hop"
            data-arg="${i}"
            data-drag="${i}"
            aria-label="${r`Word card: ${i}`}"
            ${e.sung?"disabled":""}
          >
            ${b(N(Gn[i],"sm"))}<b>${i}</b> ${ve(e.on.includes(i))}
          </button>`)}
    </div>
  </div>`}var Qe="#2e3a3f",Ia={U:[0,-1,"up"],D:[0,1,"down"],L:[-1,0,"left"],R:[1,0,"right"]};y(Ia,"*");var Si={a:{cols:4,rows:1,start:[0,0],plant:[3,0],rocks:[]},b:{cols:4,rows:1,start:[3,0],plant:[0,0],rocks:[]},c:{cols:1,rows:4,start:[0,3],plant:[0,0],rocks:[]},d:{cols:4,rows:1,start:[0,0],plant:[2,0],rocks:[]},e:{cols:4,rows:4,start:[0,3],plant:[3,0],rocks:[]},f:{cols:4,rows:4,start:[0,0],plant:[2,3],rocks:[[1,1]]},g:{cols:4,rows:4,start:[3,3],plant:[0,1],rocks:[[2,2]]},h:{cols:4,rows:4,start:[1,0],plant:[3,2],rocks:[[2,0]]},i:{cols:5,rows:5,start:[0,4],plant:[4,4],rocks:[[2,4],[2,3]]},j:{cols:5,rows:5,start:[0,0],plant:[4,0],rocks:[[2,0],[2,1]]},k:{cols:5,rows:5,start:[2,4],plant:[2,0],rocks:[[1,2],[2,2],[3,2]]},l:{cols:5,rows:5,start:[0,2],plant:[4,2],rocks:[[2,1],[2,2],[2,3]]}},f0=[5,8,10],at=([e,t])=>`${e},${t}`;function md(e,t){let[a,o]=e.start,i=[[a,o]];for(let n=0;n<t.length;n++){let[s,d]=Ia[t[n]],c=[a+s,o+d];if(c[0]<0||c[1]<0||c[0]>=e.cols||c[1]>=e.rows)return{path:i,bump:n,why:"edge"};if(e.rocks.some(p=>at(p)===at(c)))return{path:i,bump:n,why:"rock"};[a,o]=c,i.push(c)}return{path:i,bump:-1}}function Wf(e,t){let a=new Map([[at(t),[]]]),o=[t];for(;o.length;){let i=o.shift();if(at(i)===at(e.plant))return a.get(at(i));for(let[n,[s,d]]of Object.entries(Ia)){let c=[i[0]+s,i[1]+d];c[0]<0||c[1]<0||c[0]>=e.cols||c[1]>=e.rows||e.rocks.some(p=>at(p)===at(c))||a.has(at(c))||(a.set(at(c),[...a.get(at(i)),n]),o.push(c))}}return null}var Bf=(e,t="")=>{let a={U:0,R:90,D:180,L:270}[e];return`<svg viewBox="0 0 40 40" aria-hidden="true" class="bot-arrow ${t}"><g transform="rotate(${a} 20 20)"><path d="M20 5L33 20H25V35H15V20H7Z" fill="#ffd76a" stroke="${Qe}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`},Ef=`<g class="bot"><rect x="-.28" y="-.3" width=".56" height=".46" rx=".1" fill="#cfe3ef" stroke="${Qe}" stroke-width=".04"/><circle cx="-.12" cy="-.1" r=".06" fill="${Qe}"/><circle cx=".12" cy="-.1" r=".06" fill="${Qe}"/><path d="M0 -.3V-.42" stroke="${Qe}" stroke-width=".04"/><circle cx="0" cy="-.44" r=".05" fill="#e2675b"/><path d="M.28 -.02H.4V-.16" fill="none" stroke="${Qe}" stroke-width=".05" stroke-linecap="round"/><rect x=".34" y="-.28" width=".14" height=".12" rx=".03" fill="#5b8fd9" stroke="${Qe}" stroke-width=".03"/><circle cx="-.16" cy=".26" r=".1" fill="${Qe}"/><circle cx=".16" cy=".26" r=".1" fill="${Qe}"/><rect x="-.22" y=".14" width=".44" height=".08" fill="#9cc3dc" stroke="${Qe}" stroke-width=".03"/></g>`,u0=(e,t)=>`<path d="M${e+.14} ${t+.84}Q${e+.12} ${t+.42} ${e+.42} ${t+.3}Q${e+.74} ${t+.24} ${e+.86} ${t+.6}L${e+.88} ${t+.84}Z" fill="#9aa6b2" stroke="${Qe}" stroke-width=".04" stroke-linejoin="round"/>`,g0=(e,t,a,o=0)=>`<g class="plant${a?" open":""}" style="animation-delay:${o}s"><path d="M${e+.3} ${t+.66}H${e+.7}L${e+.64} ${t+.9}H${e+.36}Z" fill="#c4613f" stroke="${Qe}" stroke-width=".04"/><path d="M${e+.5} ${t+.66}V${t+.36}" stroke="#4f8a3f" stroke-width=".05"/><path d="M${e+.5} ${t+.54}Q${e+.34} ${t+.44} ${e+.3} ${t+.52}Q${e+.38} ${t+.6} ${e+.5} ${t+.54}Z" fill="#6cbf6a" stroke="${Qe}" stroke-width=".02"/>${a?[0,72,144,216,288].map(i=>{let n=e+.5+.11*Math.cos(i*Math.PI/180),s=t+.28+.11*Math.sin(i*Math.PI/180);return`<circle cx="${n.toFixed(3)}" cy="${s.toFixed(3)}" r=".08" fill="#ffd76a" stroke="${Qe}" stroke-width=".02"/>`}).join("")+`<circle cx="${e+.5}" cy="${t+.28}" r=".07" fill="#e2675b"/>`:`<circle cx="${e+.5}" cy="${t+.32}" r=".06" fill="#6cbf6a" stroke="${Qe}" stroke-width=".02"/>`}</g>`,m0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="6" width="52" height="52" rx="8" fill="#bfe3a8" stroke="${Qe}" stroke-width="3"/><path d="M6 32H58M32 6V58" stroke="#8cc276" stroke-width="2"/><rect x="11" y="38" width="16" height="13" rx="3" fill="#cfe3ef" stroke="${Qe}" stroke-width="2"/><circle cx="16" cy="43" r="1.6" fill="${Qe}"/><circle cx="22" cy="43" r="1.6" fill="${Qe}"/><circle cx="45" cy="18" r="6" fill="#ffd76a" stroke="${Qe}" stroke-width="2"/><circle cx="45" cy="18" r="2.4" fill="#e2675b"/><path d="M27 44H40V26" fill="none" stroke="${Qe}" stroke-width="2.5" stroke-dasharray="3 3"/></svg>`,Rf={id:"robot",icon:m0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=E(t.child),c=Si[s]?s:"a";return{target:s,step:d,garden:c,plan:[],ran:null,watered:!1,max:f0[d]||8}},say(e){return e.plan.length?U(e.plan.length,"Your plan has {n} arrow. Press Go to try it.","Your plan has {n} arrows. Press Go to try it."):r("Plan the robot’s way to the plant with the arrows. Then press Go.")},model(e){let t=Si[e.garden],a=md(t,e.plan);if(a.bump>=0)return r`Arrow ${a.bump+1} goes into ${a.why==="rock"?r("a rock"):r("the fence")}. Take it out.`;let o=a.path.at(-1);if(at(o)===at(t.plant))return r("The plan reaches the plant. Press Go!");let i=Wf(t,o);return!i||e.plan.length+i.length>e.max?r("Take the last arrow out and try another way."):r`Next, the robot goes ${k(Ia[i[0]][2])}. Add that arrow.`},cue(e){if(e.watered)return"";let t=Si[e.garden],a=md(t,e.plan);if(a.bump>=0)return`[data-act="unplan"][data-arg="${a.bump}"]`;let o=a.path.at(-1);if(at(o)===at(t.plant))return'[data-act="go"]';let i=Wf(t,o);return!i||e.plan.length+i.length>e.max?`[data-act="unplan"][data-arg="${e.plan.length-1}"]`:`[data-act="add"][data-arg="${i[0]}"]`},view(e,t){var u,g;let a=Si[e.garden],o=((u=e.ran)==null?void 0:u.path)||[a.start],i=o.at(-1),n=o.length>1&&!qt(),s=o.map(([m,w])=>`${m+.5} ${w+.5}`),d=Math.max(.4,(o.length-1)*.35),c=e.watered?` ${i[0]+.26} ${i[1]+.5}`:"",p=n?`<g><animateMotion dur="${d}s" fill="freeze" path="M${s.join("L")}${c?"L"+c:""}"/>${Ef}</g>`:`<g transform="translate(${c||`${i[0]+.5} ${i[1]+.5}`})">${Ef}</g>`,h=g0(a.plant[0],a.plant[1],e.watered,n?d:0),f=Object.keys(Ia).filter(m=>e.step||(a.rows===1?"LR":"UD").includes(m));return l`<div class="bot-game">
      <div class="bot-board" style="--cols:${a.cols};--rows:${a.rows}">
        ${b(`<svg viewBox="-.05 -.05 ${a.cols+.1} ${a.rows+.1}" role="img" aria-label="${ya(r`The garden: ${a.cols} by ${a.rows} squares. The robot is at column ${a.start[0]+1}, row ${a.start[1]+1}; the plant at column ${a.plant[0]+1}, row ${a.plant[1]+1}`)}${a.rocks.length?ya(r`; ${a.rocks.length} rocks`):""}.">${Array.from({length:a.cols*a.rows},(m,w)=>`<rect x="${w%a.cols}" y="${Math.floor(w/a.cols)}" width="1" height="1" fill="${(w%a.cols+Math.floor(w/a.cols))%2?"#bfe3a8":"#b2da98"}" stroke="#8cc276" stroke-width=".03"/>`).join("")}${a.rocks.map(([m,w])=>u0(m,w)).join("")}${e.watered?"":h}${o.length>1?`<polyline points="${s.join(" ")}" fill="none" stroke="#7a5a3a" stroke-width=".06" stroke-dasharray=".12 .1" stroke-linecap="round"/>`:""}${((g=e.ran)==null?void 0:g.bump)>=0?`<text x="${i[0]+.5}" y="${i[1]+.16}" font-size=".3" text-anchor="middle">💥</text>`:""}${p}${e.watered?h:""}</svg>`)}
      </div>
      <div class="bot-side">
        <div
          class="bot-plan ${t.wrongId==="go"?"nope":""}"
          data-drop="plan"
          aria-label="${r`The plan`}"
        >
          ${e.plan.length?e.plan.map((m,w)=>{var S;return l`<button
                    class="bot-card in ${((S=e.ran)==null?void 0:S.bump)===w?"bumped":""}"
                    data-act="unplan"
                    data-arg="${w}"
                    aria-label="${r`Arrow ${w+1}: ${k(Ia[m][2])}. Tap to take it out.`}"
                  >
                    ${b(Bf(m))}
                  </button>`}):l`<i class="bot-empty">${r`Plan: put arrows here`}</i>`}
        </div>
        <div class="bot-cards" role="group" aria-label="${r`Arrows`}">
          ${f.map(m=>l`<button
                class="bot-card"
                data-act="add"
                data-arg="${m}"
                data-drag="${m}"
                aria-label="${k(Ia[m][2])}"
                ${e.watered||e.plan.length>=e.max?"disabled":""}
              >
                ${b(Bf(m))}<span>${k(Ia[m][2])}</span>
              </button>`)}
        </div>
        <button class="big-btn go bot-go" data-act="go" ${e.watered?"disabled":""}>${r`▶ Go`}</button>
      </div>
    </div>`},act:{add(e,t,a){if(!(e.watered||!Ia[a]||e.plan.length>=e.max))return e.plan.push(a),e.ran=null,"step"},unplan(e,t,a){if(!(e.watered||e.plan[+a]===void 0))return e.plan.splice(+a,1),e.ran=null,"step"},go(e,t){if(e.watered)return;let a=Si[e.garden];if(!e.plan.length)return t.sayNow=r("Put some arrows in the plan first."),"step";let o=md(a,e.plan);if(e.ran=o,o.bump>=0)return t.wrongId="go",t.wrongSay=r`Bump! Arrow ${o.bump+1} goes into ${o.why==="rock"?r("a rock"):r("the fence")}.`,"wrong";let i=o.path.at(-1);if(at(i)!==at(a.plant)){let n=Math.abs(i[0]-a.plant[0])+Math.abs(i[1]-a.plant[1]);return t.wrongId="go",t.wrongSay=U(n,"The robot stopped {n} square away from the plant. Change the plan.","The robot stopped {n} squares away from the plant. Change the plan."),"wrong"}return e.watered=!0,t.sayNow=r("Splash! The plant flowers."),"right"}},drop(e,t,a,o){if(o==="plan")return this.act.add(e,t,a)},linger:e=>{var t;return Math.round(Math.max(.4,((((t=e.ran)==null?void 0:t.path.length)||1)-1)*.35)*1e3)+300},praise:e=>r`The robot followed your plan of ${e.plan.length} arrows to the plant.`};var Qf="#2e3a3f",$r={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#5b8fd9",shape:"triangle"},yellow:{fill:"#f4c430",shape:"star"},green:{fill:"#6cbf6a",shape:"square"}},b0={circle:'<circle cx="20" cy="20" r="7" fill="#fff" opacity=".85"/>',triangle:'<path d="M20 11L29 27H11Z" fill="#fff" opacity=".85"/>',star:'<path d="M20 10L22.6 17H30L24 21.4L26.2 29L20 24.6L13.8 29L16 21.4L10 17H17.4Z" fill="#fff" opacity=".85"/>',square:'<rect x="13" y="13" width="14" height="14" fill="#fff" opacity=".85"/>'},bd=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="glass"><rect x="1" y="1" width="38" height="38" fill="${e?$r[e].fill:"#e9f1f5"}"/>${e?b0[$r[e].shape]:""}</svg>`;function qf(e,t,a){let o=a.length,i=(s,d)=>{switch(e){case"stripes":return s%o;case"checks":return(s+d)%Math.min(2,o);case"diagonal":return(d-s+t*o)%o;case"frame":return Math.min(s,d,t-1-s,t-1-d)%o;case"cross":return s===d||s+d===t-1?0:1+(s+d)%Math.max(1,o-1);default:return(s*t+d)%o}},n=Array.from({length:t*t},(s,d)=>a[i(Math.floor(d/t),d%t)%o]);return new Set(n).size>1?n:qf("checks",t,a)}var w0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M10 58V24Q10 6 32 6Q54 6 54 24V58Z" fill="#fff" stroke="${Qf}" stroke-width="3"/><rect x="14" y="24" width="17" height="15" fill="#e2675b"/><rect x="33" y="24" width="17" height="15" fill="#5b8fd9"/><rect x="14" y="41" width="17" height="15" fill="#f4c430"/><rect x="33" y="41" width="17" height="15" fill="#6cbf6a"/><path d="M32 6V58M10 40H54M10 24H54" stroke="${Qf}" stroke-width="3"/></svg>`,Ff={id:"mosaic",icon:w0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*89),p=(t.child.calm?0:E(t.child))+2,h=d.shuffle(Object.keys($r)).slice(0,p===2?2:p===3?3:4),f=qf(s,p,h);return{target:s,n:p,want:f,pots:d.shuffle([...new Set(f)]),glass:Array(p*p).fill(null),held:null,bad:[],lit:!1}},say(e){return e.held?r`Paint the squares that are ${k(e.held)} on the card.`:e.glass.some(Boolean)?r("Copy the card. When the window matches, let the sun in."):r("Copy the card into the window: pick a paint, then tap a square. Then let the sun in.")},model(e){let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?r("The window matches the card. Let the sun in!"):r`Row ${Math.floor(t/e.n)+1}, square ${t%e.n+1} is ${k(e.want[t])} on the card.`},cue(e){if(e.lit)return"";let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?'[data-act="sun"]':e.held===e.want[t]?`[data-act="paint"][data-arg="${t}"]`:`[data-act="paintpot"][data-arg="${e.want[t]}"]`},view(e,t){return l`<div class="mos ${e.lit?"lit":""}">
      <div class="mos-card" role="img" aria-label="${r`The card: ${e.want.map(k).join(", ")}`}">
        <b>${r`Copy this`}</b>
        <span class="mos-grid small" style="--n:${e.n}">${e.want.map(a=>b(bd(a)))}</span>
      </div>
      <div class="mos-window">
        <span class="mos-grid big" style="--n:${e.n}">
          ${e.glass.map((a,o)=>l`<button
                class="mos-pane ${e.bad.includes(o)?"nope":""}"
                data-act="paint"
                data-arg="${o}"
                data-drop="w${o}"
                aria-label="${r`Row ${Math.floor(o/e.n)+1}, square ${o%e.n+1}: ${a?k(a):r("clear")}`}"
                ${e.lit?"disabled":""}
              >
                ${b(bd(a))}
              </button>`)}
        </span>
        <span class="mos-light" aria-hidden="true">
          ${e.lit?e.glass.map(a=>b(`<i style="background:${$r[a].fill}"></i>`)):""}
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
                aria-label="${r`${k(a)} paint`}"
                ${e.lit?"disabled":""}
              >
                <span class="tok" aria-hidden="true">${b(bd(a))}</span><span>${k(a)}</span>
              </button>`)}
        </div>
        <button class="big-btn go mos-sun" data-act="sun" ${e.lit?"disabled":""}>
          ${r`☀️ Let the sun in`}
        </button>
      </div>
    </div>`},act:{paintpot(e,t,a){if(!(e.lit||!$r[a]))return e.held=e.held===a?null:a,"say"},paint(e,t,a){if(!(e.lit||e.glass[+a]===void 0))return e.held?(e.glass[+a]=e.held,e.bad=e.bad.filter(o=>o!==+a),"step"):(t.sayNow=r("First pick a paint pot."),"step")},sun(e,t){if(e.lit)return;let a=e.glass.filter(o=>!o).length;return e.bad=e.want.map((o,i)=>e.glass[i]&&e.glass[i]!==o?i:-1).filter(o=>o>=0),a||e.bad.length?(t.wrongId="sun",t.wrongSay=e.bad.length?U(e.bad.length,"{n} square is not like the card. Look again.","{n} squares are not like the card. Look again."):U(a,"{n} square is still clear.","{n} squares are still clear."),"wrong"):(e.lit=!0,e.held=null,t.sayNow=r("The sun shines through your window!"),"right")}},drop(e,t,a,o){if(!(!/^w\d+$/.test(o)||!$r[a]))return e.held=a,this.act.paint(e,t,o.slice(1))},linger:()=>700,praise:()=>r("Your window matches the card, square by square.")};var ba="#2e3a3f",_n=`<svg viewBox="0 0 64 44" aria-hidden="true" class="snail-svg"><path d="M4 38Q4 32 12 32H52Q60 32 60 38Q60 42 54 42H10Q4 42 4 38Z" fill="#9ccf7c" stroke="${ba}" stroke-width="2.5"/><circle cx="30" cy="22" r="15" fill="#f4b183" stroke="${ba}" stroke-width="2.5"/><path d="M30 22m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4" fill="none" stroke="${ba}" stroke-width="2"/><path d="M50 33L52 18M56 33L60 20" stroke="${ba}" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="17" r="2.6" fill="${ba}"/><circle cx="60" cy="19" r="2.6" fill="${ba}"/><path d="M52 37Q55 39 58 37" fill="none" stroke="${ba}" stroke-width="1.8" stroke-linecap="round"/></svg>`,Df="🥬",x0=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="spin-dots">${[[],[[20,20]],[[12,20],[28,20]],[[10,28],[20,12],[30,28]]][e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="6" fill="${ba}"/>`).join("")}</svg>`;function y0(e){let t=5+e.int(30),a=21+e.int(25);return{start:t,cards:[a,100-t-a]}}var k0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="40" width="56" height="14" rx="3" fill="#fff" stroke="${ba}" stroke-width="3"/><path d="M18 40V54M32 40V54M46 40V54" stroke="${ba}" stroke-width="2.5"/><g transform="translate(6 10) scale(.62)">${_n.replace(/<\/?svg[^>]*>/g,"")}</g><text x="52" y="32" font-size="20" text-anchor="middle">🥬</text></svg>`,Yf={id:"snail",icon:k0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*97+String(s).length),c=E(t.child);if(c===2){let u=y0(d);return{target:s,mode:"line",step:c,start:u.start,pos:u.start,cards:u.cards,card:0,trail:[u.start]}}let p=c===0?10:20,h=c===0||t.child.calm?2:3,f=Array.from({length:p},()=>1+d.int(h));return{target:s,mode:"board",step:c,end:p,most:h,pos:0,spins:f,turn:0,spun:0,left:0}},say(e){return e.mode==="line"?r`The card says +${e.cards[e.card]}. From ${e.from??e.start}, jump by tens and step by ones, then stop where the snail lands.`:e.left?U(e.spun,"You spun {n}. Move the snail {n} square: count as you go.","You spun {n}. Move the snail {n} squares: count as you go."):e.pos?r("Spin again!"):r("Spin the spinner to see how far the snail goes.")},model(e){if(e.mode==="line"){let o=e.from??e.start,i=o+e.cards[e.card],n=Math.floor(e.cards[e.card]/10);return r("{from} + {add}: {tens} × 10, then {ones} × 1. The snail lands on {to}.",{from:o,add:e.cards[e.card],tens:n,ones:e.cards[e.card]%10,to:i})}if(!e.left)return r("Tap the spinner.");let t=Math.min(e.end,e.pos+e.left),a=Array.from({length:t-e.pos},(o,i)=>e.pos+i+1).join(", ");return r`The snail is on ${e.pos||r("the start")}. Count on: ${a}. It lands on ${t}.`},cue(e){if(e.mode==="line"){let t=(e.from??e.start)+e.cards[e.card];return e.pos===t?'[data-act="land"]':e.pos>t?'[data-act="hop"][data-arg="-1"]':t-e.pos>=10?'[data-act="hop"][data-arg="10"]':'[data-act="hop"][data-arg="1"]'}return e.left?`[data-act="square"][data-arg="${e.pos+1}"]`:'[data-act="spin"]'},view(e,t){if(e.mode==="line"){let n=e.from??e.start;return l`<div class="snail line ${e.pos===100?"ate":""}">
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
          ${Array.from({length:11},(s,d)=>b(`<span class="nl-tick" style="left:${d*10}%"><i></i><b>${d*10}</b></span>`))}
          <span class="nl-from" style="left:${n}%" aria-hidden="true"></span>
          ${e.trail.slice(1).map((s,d)=>b(`<span class="nl-jump ${Math.abs(s-e.trail[d])>=10?"ten":"one"}" style="left:${Math.min(s,e.trail[d])}%;width:${Math.abs(s-e.trail[d])}%"></span>`))}
          <span class="nl-snail" style="left:${e.pos}%">${b(_n)}<b>${e.pos}</b></span>
          <span class="nl-food" aria-hidden="true">${Df}</span>
        </div>
        <p class="nl-sum" aria-live="polite">${r`${n} → ${e.pos}: you went +${e.pos-n}`}</p>
        <div class="nl-tools">
          <button class="nl-btn" data-act="hop" data-arg="10" ${e.pos+10>100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">⤼</span></span
            >${r`Jump +10`}
          </button>
          <button class="nl-btn" data-act="hop" data-arg="1" ${e.pos>=100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↷</span></span
            >${r`Step +1`}
          </button>
          <button class="nl-btn back" data-act="hop" data-arg="-1" ${e.pos<=n?"disabled":""}>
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
      </div>`}let a=Array.from({length:e.end/10},(n,s)=>Array.from({length:10},(d,c)=>s*10+c+1)),o=e.pos>=e.end,i=n=>e.pos===n?b(`<span class="snail-me" data-drag="snail">${_n}</span>`):"";return l`<div class="snail board">
      <div class="snail-track" role="group" aria-label="${r`Number track from 1 to ${e.end}`}">
        <span class="snail-start" data-drop="s0">
          ${r`Start ${e.pos===0?b(`<span class="snail-me" data-drag="snail">${_n}</span>`):""}`}
        </span>
        ${a.map(n=>l`<div class="snail-row">
              ${n.map(s=>l`<button
                    class="snail-sq ${s<=e.pos?"been":""} ${s===e.end?"lettuce":""} ${s===e.end&&o?"ate":""} ${t.wrongId===s?"nope":""}"
                    data-act="square"
                    data-arg="${s}"
                    data-drop="s${s}"
                    aria-label="${s}${e.pos===s?r(": the snail is here"):""}${s===e.end?o?r(", eating the lettuce"):r(": the lettuce"):""}"
                    ${e.left?"":"disabled"}
                  >
                    <b>${s}</b>${s===e.end?b(`<span class="snail-food" aria-hidden="true">${Df}</span>`):""}${i(s)}
                  </button>`)}
            </div>`)}
      </div>
      ${o?"":l`<button
            class="snail-spinner ${e.left?"used":""}"
            data-act="spin"
            aria-label="${e.left?r`The spinner shows ${e.spun}`:r("Spin the spinner")}"
            ${e.left?"disabled":""}
          >
            <span class="spin-face" aria-hidden="true">${b(x0(e.spun||0))}<b>${e.spun||"?"}</b></span>
            <span>${e.left?r`Move ${e.left}`:r("Spin")}</span>
          </button>`}
    </div>`},act:{spin(e){if(!(e.mode!=="board"||e.left||e.pos>=e.end))return e.spun=e.spins[e.turn%e.spins.length],e.turn++,e.left=e.spun,"say"},square(e,t,a){if(a=+a,e.mode!=="board"||!e.left)return;let o=Math.min(e.end,e.pos+e.left);if(a===e.pos+1||a===o){let i=a-e.pos;return e.pos=a,e.left-=i,e.pos>=e.end?(e.left=0,t.sayNow=r`${a}! The snail reached the lettuce. Munch!`,"right"):e.left>0?(t.sayNow=`${a}…`,"step"):(e.left=0,t.sayNow=`${a}!`,"step")}return t.wrongId=a,t.wrongSay=a<=e.pos?r("The snail only goes forward."):r`The snail is on ${e.pos||r("the start")} and moves ${e.left}: count on to ${o}, not ${a}.`,"wrong"},hop(e,t,a){if(a=+a,e.mode!=="line")return;let o=e.from??e.start;if(!(e.pos+a>100||e.pos+a<o))return e.pos+=a,a===-1?e.trail.pop():e.trail.push(e.pos),a===-1&&e.trail[e.trail.length-1]!==e.pos&&e.trail.push(e.pos),"step"},land(e,t){if(e.mode!=="line")return;let a=e.from??e.start,o=a+e.cards[e.card];return e.pos!==o?(t.wrongId="land",t.wrongSay=e.pos<o?r`You went +${e.pos-a}. The card says +${e.cards[e.card]}: keep going.`:r`You went +${e.pos-a}. That is too far: the card says +${e.cards[e.card]}.`,"wrong"):e.card===0?(e.card=1,e.from=e.pos,e.trail=[e.pos],t.sayNow=`${a} + ${e.cards[0]} = ${o}. Next card!`,"step"):(t.sayNow=`${a} + ${e.cards[1]} = 100. The snail reached the lettuce!`,"right")}},drop(e,t,a,o){if(!(a!=="snail"||!/^s\d+$/.test(o)))return this.act.square(e,t,o.slice(1))},linger:()=>600,praise:e=>e.mode==="line"?r("Two cards, and the snail landed exactly on 100. Tens first, then ones!"):r`The snail counted all the way to ${e.end}.`};var Vf="#2e3a3f",Zf={cat:["c a t","h a t","m a t"],pan:["p a n","f a n","v a n"],hen:["h e n","p e n","t e n"],pin:["p i n","b i n","t i n"],bus:["b u s","b u g","m u g","h u g"],pen:["p i n","p a n","p e n","h e n"],ship:["sh i p","sh o p","ch o p","ch i p"],log:["l o g","d o g","d i g","p i g"],net:["n e t","n u t","h u t","h a t"],tap:["t a p _","t a p e","c a p e","c a p _"],cub:["c u b _","c u b e","t u b e","t u b _"],not:["n o t _","n o t e","n o s e","r o s e"],pail:["p ai l","n ai l","m ai l","s ai l"],coat:["c oa t","b oa t","g oa t","g oa l"]},wd={cat:"🐱",hat:"hat",mat:"mat",pan:"pan",fan:"fan",van:"🚐",hen:"🐔",pen:"pen",ten:"🔟",pin:"📌",bin:"bin",tin:"🥫",bus:"bus",bug:"🐛",mug:"mug",hug:"🫂",ship:"ship",shop:"🏪",chop:"🪓",chip:"🍟",log:"log",dog:"🐶",dig:"⛏️",pig:"🐷",net:"net",nut:"🥜",hut:"🛖",tap:"tap",tape:"tape",cape:"🦸",cap:"🧢",cub:"🐻",cube:"cube",tube:"🧴",tub:"tub",not:"🚫",note:"🎵",nose:"👃",rose:"rose",pail:"🪣",nail:"nail",mail:"✉️",sail:"sail",coat:"coat",boat:"boat",goat:"🐐",goal:"goal"},$0=["b","c","d","f","g","h","l","m","n","p","r","s","t","w","a","e","i","o","u"],v0=e=>e.split(" ").map(t=>t==="_"?"":t),Re=e=>e.join("");function xd(e,t){let a=e.map((o,i)=>o!==t[i]?i:-1).filter(o=>o>=0);return a.length===1?a[0]:-1}var T0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 54L32 8L50 54Z" fill="#7c5cbf" stroke="${Vf}" stroke-width="3"/><circle cx="32" cy="30" r="3" fill="#ffd166"/><circle cx="25" cy="44" r="2.5" fill="#ffd166"/><circle cx="40" cy="42" r="2.5" fill="#ffd166"/><path d="M8 54H56" stroke="${Vf}" stroke-width="3" stroke-linecap="round"/></svg>`,Uf={id:"wordchain",icon:T0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=(Zf[s]||Zf.cat).map(v0),c=T(i+o*61);return{target:s,chain:d,at:0,now:[...d[0]],held:null,tiles:Gf(d,0,c,t.child.calm),r:i+o}},say(e){let t=Re(e.chain[e.at+1]||[]);return t?e.held?e.held==="✕"?r("Which letter goes away?"):r`Where does “${e.held}” go?`:r`The wizard wants to make: ${t}. Which sound changes? Put the new letter in its place.`:r("The spell is finished!")},model(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=xd(t,a);return t[o]?a[o]?r`${Re(t)} becomes ${Re(a)}: change “${t[o]}” to “${a[o]}”.`:r`${Re(t)} becomes ${Re(a)}: take away the “${t[o]}”.`:r`${Re(t)} becomes ${Re(a)}: add “${a[o]}” at the end.`},cue(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=xd(t,a),i=a[o]||"✕";return e.held===i?`[data-act="slot"][data-arg="${o}"]`:`[data-act="letter"][data-arg="${i}"]`},view(e,t){let a=e.chain[e.at+1],o=!a;return l`<div class="chain">
      <div class="chain-stage">
        <div class="chain-now" role="img" aria-label="${r`Now: ${Re(e.now)}`}">
          <span class="chain-pic ${e.poof?"poof":""}">${b(N(wd[Re(e.now)],"chain-big"))}</span>
          <span class="chain-wizard" aria-hidden="true">🧙</span>
        </div>
        ${o?"":l`<div class="chain-next" role="img" aria-label="${r`Make: ${Re(a)}`}">
              <small>${r`Make`}</small>${b(N(wd[Re(a)],"lg"))}
            </div>`}
      </div>
      <div class="chain-word" role="group" aria-label="${r`The word: ${Re(e.now)}`}">
        ${e.now.map((i,n)=>l`<button
              class="chain-slot ${i?"":"empty"} ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
              data-act="slot"
              data-arg="${n}"
              data-drop="slot${n}"
              aria-label="${i?r`Letter ${i}`:r("Empty place at the end")}"
              ${o?"disabled":""}
            >
              ${i||"+"}
            </button>`)}
      </div>
      <div class="chain-trail" aria-label="${r`Words so far`}">
        ${e.chain.slice(0,e.at+1).map(i=>l`<span>${b(N(wd[Re(i)],"sm"))}${Re(i)}</span>`)}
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
    </div>`},act:{letter(e,t,a){if(e.tiles.includes(a))return e.poof=!1,e.held=e.held===a?null:a,"say"},slot(e,t,a){a=+a;let o=e.chain[e.at],i=e.chain[e.at+1];if(!i||e.now[a]===void 0)return;if(!e.held)return t.sayNow=r("First pick a letter tile."),"step";let n=e.held==="✕"?"":e.held,s=e.now.map((d,c)=>c===a?n:d);if(e.held=null,Re(s)!==Re(i)){t.wrongId=a;let d=s.filter(Boolean).join("-");return t.wrongSay=Re(s)===Re(o)?r("That is the same word. Which sound is different?"):r`That makes “${d}”. The picture is ${Re(i)}: say it slowly.`,"wrong"}return e.at++,e.now=[...i],e.poof=!0,e.chain[e.at+1]?(e.tiles=Gf(e.chain,e.at,T(e.r+e.at*7),!1),t.sayNow=r`Poof! ${Re(i)}!`,"step"):(t.sayNow=r`Poof! ${Re(i)}!`,"right")}},drop(e,t,a,o){if(!(!/^slot\d$/.test(o)||!e.tiles.includes(a)))return e.held=a,this.act.slot(e,t,o.slice(4))},linger:()=>600,praise:e=>r`The spell worked: ${e.chain.map(Re).join(" → ")}.`};function Gf(e,t,a,o){let i=e[t],n=e[t+1],s=xd(i,n),d=n[s]||"✕",c=/^[aeiou]/.test(d)&&d.length<=2,p=a.shuffle($0.filter(h=>h!==d&&h!==i[s]&&/^[aeiou]$/.test(h)===c)).slice(0,o?1:2);return(d==="✕"||!n[s])&&p.splice(0,1,"e"),d==="e"&&p.splice(0,1,"✕"),a.shuffle([...new Set([d,...p])])}var Kn="#2e3a3f",Ua={dog:"🐶",cat:"🐱",cow:"🐮",duck:"🦆",pig:"🐷",frog:"🐸",bear:"🐻",mouse:"🐭"},Mi={sleeps:{pic:"😴",solo:!0},jumps:{pic:"⤴️",solo:!0},dances:{pic:"💃",solo:!0},sings:{pic:"🎵",solo:!0},chases:{pic:"🏃"},pushes:{pic:"👐"},tickles:{pic:"🪶"},hugs:{pic:"🤗"},splashes:{pic:"💦"},washes:{pic:"🧽"}},S0={doer:"animal",verb:"verb",getter:"animal"};function Xn(e,t){let a=za(e.doer,{place:"doer",turned:t}),o=za(e.verb,{place:"verb",turned:t,getter:e.getter});if(!e.getter)return _f(r`The ${a} ${o}.`);let i=za(e.getter,{place:"getter",turned:t});return _f(t?r`The ${i} is ${o} by the ${a}.`:r`The ${a} ${o} the ${i}.`)}var _f=e=>e[0].toUpperCase()+e.slice(1);function M0(e,t){let a={};for(let[o,i]of t.entries()){if(fi(i))continue;let n=e[o];if(!n)return null;if((Ua[n]?"animal":"verb")!==S0[i])return{bad:o};a[i]=n}return a}var z0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10H58V18Q46 24 32 18Q18 24 6 18Z" fill="#c0392b" stroke="${Kn}" stroke-width="3"/><rect x="6" y="40" width="52" height="14" rx="3" fill="#8a5d3b" stroke="${Kn}" stroke-width="3"/><ellipse cx="22" cy="34" rx="9" ry="7" fill="#f4a259" stroke="${Kn}" stroke-width="2.5"/><path d="M36 28L46 28L50 34L46 40L36 40L32 34Z" fill="#6cbf6a" stroke="${Kn}" stroke-width="2.5"/></svg>`,Xf={id:"puppets",icon:z0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*43),c=E(t.child),p=c===0,h=Object.keys(Mi).filter(ke=>!!Mi[ke].solo===p),f=h.includes(s)?s:d.pick(h),[u,g,m]=d.shuffle(Object.keys(Ua)),w=c===2&&o%2===0,S=p?{doer:u,verb:f}:{doer:u,verb:f,getter:g},j=d.pick(h.filter(ke=>ke!==f)),be=p?[u,g,f,j]:[u,g,f,j,...c===2&&!t.child.calm?[m]:[]],_=Ph(p,w);return{target:s,step:c,solo:p,passive:w,want:S,places:_,slots:_.map(()=>null),cards:d.shuffle(be),held:null,played:null}},say(e){return e.held?r`Where does “${vr(e,e.held)}” go?`:e.passive?r`Make the sentence for the picture. It starts with the ${vr(e,e.want.getter,"getter")}, the one it happens to. Then press Show.`:r("Put the word cards in the places to tell what is in the picture. Then press Show: the puppets do what your sentence says.")},model(e){return r`The sentence is: “${Xn(e.want,e.passive)}”`},cue(e){let t=e.places.map(o=>fi(o)?null:e.want[o]),a=t.findIndex((o,i)=>o&&e.slots[i]!==o);return a<0?'[data-act="show"]':e.slots[a]&&!e.held?`[data-act="place"][data-arg="${a}"]`:e.held===t[a]?`[data-act="place"][data-arg="${a}"]`:`[data-act="card"][data-arg="${t[a]}"]`},view(e,t){let a=e.played,o=(n,s)=>{let d=a&&a.ok!==void 0?a:null,c=d?d.doer===n?`doer act-${d.verb}`:d.getter===n?`getter act-${d.verb}`:"":"";return b(`<span class="puppet ${c}" aria-hidden="true"><i>${Ua[n]}</i>${d&&d.doer===n?`<b>${Mi[d.verb].pic}</b>`:""}</span>`)},i=a&&a.ok!==void 0?[a.doer,a.getter].filter(Boolean):[];return l`<div class="pup">
      <div class="pup-top">
        <div class="pup-picture" role="img" aria-label="${r`The picture: ${Xn(e.want,!1)}`}">
          <small>${r`Picture`}</small>
          <span class="pup-scene"
            ><i>${Ua[e.want.doer]}</i><b>${Mi[e.want.verb].pic}</b>${e.want.getter?b(`<span class="pup-arrow">→</span><i>${Ua[e.want.getter]}</i>`):""}</span
          >
        </div>
        <div
          class="pup-theatre ${a!=null&&a.ok?"bravo":""}"
          role="img"
          aria-label="${a?r("The puppets show: ")+a.text:r("The puppet theatre")}"
        >
          <span class="pup-curtain" aria-hidden="true"></span>
          <span class="pup-floor"
            >${i.length?i.map(n=>o(n)):l`<em>${r`Build a sentence, then press Show`}</em>`}</span
          >
          ${a?l`<span class="pup-says">${Vl(a.text)}</span>`:""}
        </div>
      </div>
      <div class="pup-sentence" role="group" aria-label="${r`The sentence`}">
        ${e.places.map((n,s)=>fi(n)?l`<span class="pup-fixed">${Oh(n)}</span>`:l`<button
                class="pup-slot ${n} ${e.slots[s]?"has":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
                data-act="place"
                data-arg="${s}"
                data-drop="w${s}"
                aria-label="${n==="verb"?r("Doing word"):n==="doer"?r("Who does it"):r("Who it happens to")}${e.slots[s]?": "+vr(e,e.slots[s],n):""}"
              >
                ${e.slots[s]?Kf(e,e.slots[s],n):l`<small
                      >${n==="verb"?r("doing"):n==="doer"?r("who does it"):r("who gets it")}</small
                    >`}
              </button>`)}
      </div>
      <div class="pup-cards" role="group" aria-label="${r`Word cards`}">
        ${e.cards.map(n=>l`<button
              ${ue(e.slots.includes(n),"card")}
              class="pup-card ${Ua[n]?"animal":"verb"} ${e.held===n?"held":""}"
              data-act="card"
              data-arg="${n}"
              data-drag="${n}"
              aria-pressed="${e.held===n?"true":"false"}"
            >
              ${Kf(e,n)} ${ve(e.slots.includes(n))}
            </button>`)}
        <button class="big-btn go pup-show" data-act="show">${r`▶ Show`}</button>
      </div>
    </div>`},undo(e){if(e.held)return["card",e.held];let t=(e.moves||[]).filter(a=>e.slots[a]).at(-1);return t===void 0?null:["place",t]},act:{card(e,t,a){if(!(!e.cards.includes(a)||e.slots.includes(a)))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(a=+a,!(!e.places[a]||fi(e.places[a])))return e.played=null,e.held?(e.slots[a]=e.held,e.moves=[...(e.moves||[]).filter(o=>o!==a),a],e.held=null,"step"):e.slots[a]?(e.slots[a]=null,e.moves=(e.moves||[]).filter(o=>o!==a),"step"):(t.sayNow=r("First pick a word card."),"step")},show(e,t){let a=M0(e.slots,e.places);if(!a)return t.sayNow=r("Fill every place first."),"step";if(a.bad!==void 0)return t.wrongId=a.bad,t.wrongSay=Ua[e.slots[a.bad]]?r`“${vr(e,e.slots[a.bad])}” is a who card. The green place needs a doing word.`:r`“${vr(e,e.slots[a.bad])}” is a doing word: it goes in the green place.`,"wrong";let o=Xn(a,e.passive),i=a.doer===e.want.doer&&a.verb===e.want.verb&&(e.solo||a.getter===e.want.getter);return e.played={...a,ok:i,text:o},i?(t.sayNow=Vl(o),"right"):(t.wrongId="show",t.wrongSay=a.verb!==e.want.verb?r`The puppets did it: ${o} In the picture the ${za(e.want.doer)} ${za(e.want.verb)}.`:r`The puppets did it: ${o} In the picture the ${za(e.want.doer)} is the one who ${za(e.want.verb)}.`,"wrong")}},drop(e,t,a,o){if(!(!/^w\d$/.test(o)||!e.cards.includes(a)))return e.slots=e.slots.map(i=>i===a?null:i),e.held=a,this.act.place(e,t,o.slice(1))},linger:()=>1200,praise:e=>r`The puppets did just what your sentence said: ${Xn(e.want,e.passive)}`};function vr(e,t,a){let o=a?e.slots[e.places.indexOf("getter")]:"";return za(t,{place:a,turned:e.passive,getter:o})}function Kf(e,t,a){return b(`<span class="tok" aria-hidden="true"><span class="tok-emoji">${Ua[t]||Mi[t].pic}</span></span><span>${vr(e,t,a)}</span>`)}var _a="#2e3a3f",zi=[{id:"red",name:"red box",fill:"#e2675b",mark:"circle"},{id:"blue",name:"blue box",fill:"#5b8fd9",mark:"triangle"},{id:"basket",name:"basket",fill:"#c98d4a",mark:"weave"}];y(zi,"*");var Jf=[["ball","ball"],["toy-car","car"],["cookie","cookie"]],yd={places:{red:"red crate",blue:"blue crate"},things:[["headphones","headphones"],["water-bottle","water bottle"],["sketchbook","sketchbook"]]};y(yd,"*");var L0={circle:'<circle cx="40" cy="58" r="7" fill="#fff" opacity=".9"/>',triangle:'<path d="M40 50L48 64H32Z" fill="#fff" opacity=".9"/>',weave:'<path d="M16 52H64M16 62H64M28 44V72M40 44V72M52 44V72" stroke="#8a5d3b" stroke-width="2.5"/>'},Jn=e=>{if(!e.length)return null;let t=e.filter(a=>a.seen);return t.length?t[t.length-1].to:e[0].from},j0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="36" width="22" height="20" fill="#e2675b" stroke="${_a}" stroke-width="3"/><rect x="36" y="36" width="22" height="20" fill="#5b8fd9" stroke="${_a}" stroke-width="3"/><ellipse cx="40" cy="16" rx="18" ry="11" fill="#fff" stroke="${_a}" stroke-width="3"/><circle cx="24" cy="31" r="3" fill="#fff" stroke="${_a}" stroke-width="2"/><rect x="33" y="11" width="12" height="9" fill="#e2675b" stroke="${_a}" stroke-width="2"/></svg>`;function eu(e,t,a){return`<svg viewBox="0 0 80 84" aria-hidden="true" class="tl-box-svg"><path d="M12 36H68V78H12Z" fill="${tu(e.fill)}" stroke="${_a}" stroke-width="3"/>${t?`<image class="tl-in" href="${t}" x="18" y="4" width="44" height="44"/>`:""}<path d="M10 40H70V80H10Z" fill="${e.fill}" stroke="${_a}" stroke-width="3"/>${L0[e.mark]}${a?"":`<path d="M8 30H72V40H8Z" fill="${tu(e.fill)}" stroke="${_a}" stroke-width="3"/>`}</svg>`}var tu=e=>e==="#e2675b"?"#b94d43":e==="#5b8fd9"?"#3f6fb6":"#a2703a",ou={id:"teddylook",icon:j0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){let d=z(t,a,e,o,i,n.bag);n.bag.push(d);let c=T(i+o*31),p=E(t.child),h=p===0||t.child.calm?2:3,f=zi.slice(0,h).map(j=>j.id),u=c.pick(f),g=p===2,m=(g?yd.things:Jf)[(o+i)%Jf.length],w=A.find(j=>j.name===s)||A.find(j=>j.id==="leo"),S=["away","peek","twice"].includes(d)?d:"away";return{target:d,step:p,room:g?"club":"playroom",kid:g?w.id:"",kind:S==="twice"&&h<3?"away":S,places:f,toy:m,at:u,moves:[],teddy:S==="away"?"out":"window",phase:"move",held:!1,guess:null,looked:null}},say(e){let t=k(e.toy[1]),a=ft(e,e.at),o=Ee(e);if(e.phase==="move"){let i=e.teddy==="window",n=!e.moves.length;if(e.held)return r`Where will you put ${au(e)} ${t}?`;let s=Yt(e)?r`${o} put the ${t} in the ${a} and went to lunch. `:r`Teddy put his ${t} in the ${a} and went out to play. `;return r`${n?s:""}${i?r`${o} is watching through the window! `:r`${o} cannot see. `}Move the ${t} to another place.`}return e.phase==="think"?r`${o} is back. Where will ${o} look for ${Yt(e)?r("the {toy}",{toy:t}):r("his {toy}",{toy:t})} first? Put the thought bubble on a place.`:e.phase==="help"?r`${o} cannot find ${Yt(e)?r("the {toy}",{toy:t}):r("his {toy}",{toy:t})}. Show ${o} where it is.`:""},model(e){let t=Jn(e.moves),a=Ee(e);if(e.phase==="move")return r`Tap the ${ft(e,e.at)} to pick up the ${k(e.toy[1])}, then tap another place.`;let o=e.moves.some(i=>i.seen);return e.phase==="think"?t===e.at?r`${a} saw you put it in the ${ft(e,t)}. ${a} knows it is there.`:r`${a} last saw the ${k(e.toy[1])} in the ${ft(e,t)}${o?"":r`: ${a} did not see you move it`}. ${a} thinks it is still there.`:r`The ${k(e.toy[1])} is in the ${ft(e,e.at)}.`},cue(e){return e.phase==="move"?e.held?`[data-act="spot"][data-arg="${e.places.find(a=>a!==e.at)}"]`:`[data-act="spot"][data-arg="${e.at}"]`:e.phase==="think"?`[data-act="spot"][data-arg="${Jn(e.moves)}"]`:e.phase==="help"?`[data-act="spot"][data-arg="${e.at}"]`:""},view(e,t){var p;let a=((p=N(e.toy[0]).match(/src="([^"]+)"/))==null?void 0:p[1])||"",o=e.looked?Jn(e.moves):null,i=e.phase==="think"?"room":e.looked&&e.phase!=="found"?"at-"+e.looked:e.phase==="found"?"at-"+e.at:e.teddy,n=e.looked?o:e.guess,s=Yt(e)&&A.find(h=>h.id===e.kid),d=s?Q(s,"happy","","8-12").replace('class="kid-art','class="tl-kid kid-art'):N("teddy-bear","tl-bear"),c=s?Qa(s,"8-12","tl-peek-kid"):N("teddy-bear","tl-peek");return l`<div class="tl ${s?"tl-club":""}">
      <div class="tl-room" style="--n:${e.places.length}">
        <div class="tl-wall" aria-hidden="true">
          <span class="tl-window ${e.teddy==="window"&&e.phase==="move"?"watching":""}">
            ${e.teddy==="window"&&e.phase==="move"?b(c):""}
          </span>
          <span class="tl-door ${e.teddy==="out"&&e.phase==="move"?"shut":""}"></span>
        </div>
        <div class="tl-floor">
          ${e.places.map((h,f)=>{let u=zi.find(S=>S.id===h),g=e.at===h,m=e.looked===h||e.phase==="found"&&g,w=g&&e.phase==="move";return l`<button
              class="tl-spot ${t.wrongId===h?"nope":""} ${e.held&&!g?"ready":""} ${w&&e.held?"lifted":""}"
              data-act="spot"
              data-arg="${h}"
              data-drop="p-${h}"
              ${w?b('data-drag="toy"'):""}
              style="--i:${f}"
              aria-label="${ft(e,h)}${w?r`: ${au(e)} ${k(e.toy[1])} is in it. Tap to pick it up.`:""}"
            >
              ${b(eu(u,g&&(m||e.phase==="move")?a:"",m||e.phase==="move"))}
              <span>${ft(e,h)}</span>
            </button>`})}
        </div>
        <span class="tl-teddy ${i}" style="--n:${e.places.length}" aria-hidden="true">
          ${b(d)}
          ${n?b(`<span class="tl-bubble ${e.looked?"his":""}"><i></i>${eu(zi.find(h=>h.id===n),"",!1)}</span>`):""}
          ${e.phase==="found"?b('<b class="tl-yay">😊</b>'):e.looked?b('<b class="tl-yay">😮</b>'):""}
        </span>
      </div>
    </div>`},act:{spot(e,t,a){if(e.places.includes(a)){if(e.phase==="move"){if(a===e.at)return e.held=!e.held,"say";if(!e.held)return t.sayNow=r`First pick up the ${k(e.toy[1])}: tap the ${ft(e,e.at)}.`,"step";let o=e.teddy==="window";return e.moves.push({from:e.at,to:a,seen:o}),e.at=a,e.held=!1,e.kind==="twice"&&e.moves.length===1?(e.teddy="out",t.sayNow=Yt(e)?r`${Ee(e)} saw that. Now ${Ee(e)} goes to the lunch hall and cannot see any more. Move the ${k(e.toy[1])} again.`:r`Teddy saw that. Now Teddy goes to the swings: he cannot see any more. Move the ${k(e.toy[1])} again.`,"step"):(e.phase="think",t.sayNow=Yt(e)?o?r`${Ee(e)} saw where you put it. Here comes ${Ee(e)}!`:r`Shh! Here comes ${Ee(e)}.`:o?r("Teddy saw where you put it. Here he comes!"):r("Shh! Here comes Teddy."),"step")}if(e.phase==="think"){let o=Jn(e.moves);return e.guess=a,e.looked=o,o===e.at?a===o?(e.phase="found",t.sayNow=Yt(e)?r`Yes! ${Ee(e)} saw you move it, so ${Ee(e)} knows where it is.`:r`Yes! Teddy saw you move it, so he knows where it is.`,"right"):(e.guess=null,e.looked=null,t.wrongId=a,t.wrongSay=Yt(e)?r`${Ee(e)} was watching through the window and saw you put it in the ${ft(e,o)}. Seeing means knowing.`:r`Teddy was watching through the window: he saw you put it in the ${ft(e,o)}. Seeing means knowing.`,"wrong"):(e.phase="help",a===o?(t.sayNow=Yt(e)?r`Yes! ${Ee(e)} thinks it is still in the ${ft(e,o)}: ${Ee(e)} did not see you move it. Now show ${Ee(e)} where it is.`:r`Yes! Teddy thinks it is still in the ${ft(e,o)}: he did not see you move it. Now show him where it is.`,"step"):(t.wrongId=a,t.wrongSay=Yt(e)?r`${Ee(e)} looked in the ${ft(e,o)}, the last place ${Ee(e)} saw it. ${Ee(e)} did not see you move it.`:r`Teddy looked in the ${ft(e,o)}, where he last saw it. He did not see you move it.`,"wrong"))}if(e.phase==="help")return a!==e.at?(t.wrongId=a,t.wrongSay=r`Not there: you put it in the ${ft(e,e.at)}.`,"wrong"):(e.phase="found",t.sayNow=r`There it is! Thank you for showing ${Ee(e)}.`,"right")}}},drop(e,t,a,o){if(!(a!=="toy"||!/^p-/.test(o)||e.phase!=="move"))return e.held=!0,this.act.spot(e,t,o.slice(2))},linger:()=>900,praise:e=>e.moves.some(t=>!t.seen)?r`${Ee(e)} did not see it move, so ${Ee(e)} thought it was still in the old place. You worked out what ${Ee(e)} thought!`:r`${Ee(e)} saw where it went, so ${Ee(e)} knew. Seeing means knowing!`},Yt=e=>e.room==="club",Ee=e=>{var t;return Yt(e)?((t=A.find(a=>a.id===e.kid))==null?void 0:t.name)||"Leo":r("Teddy")},au=e=>r`${Ee(e)}’s`;function ft(e,t){var a;return Yt(e)&&t!=="basket"?yd.places[t]||t:((a=zi.find(o=>o.id===t))==null?void 0:a.name)||t}var ru="#2e3a3f",ra={dog:{pic:"🐶",fear:"big dogs",goal:"stroke a calm dog",steps:[["🖼️","Look at a dog picture"],["🔭","Watch a dog far away"],["🚶","Walk past a dog on a lead"],["🧍","Stand near a calm dog"],["✋","Stroke a calm dog"]]},dark:{pic:"🌙",fear:"the dark",goal:"sleep with the light off",steps:[["💡","Big light on, door open"],["🚪","Big light off, hall light on"],["🌛","Only the night-light on"],["🔦","Light off, torch in hand"],["🌑","Light off, torch away"]]},dryer:{pic:"🔊",fear:"the loud hand dryer",goal:"use the hand dryer",steps:[["🚪","Watch it from the door"],["👀","Watch a grown-up use it"],["🧍","Stand next to it while it blows"],["🙉","Use it with ears covered"],["💨","Use it with ears open"]]},water:{pic:"🏊",fear:"water on my face",goal:"put my face in the water",steps:[["🦶","Dip my feet in"],["🤲","Splash my hands"],["💧","Pour a cup on my arm"],["😮","Wet my chin and cheeks"],["🤿","Put my face in the water"]]},food:{pic:"🥦",fear:"trying new food",goal:"take a bite of broccoli",steps:[["👀","Have it on the table"],["🍽️","Have it on my plate"],["👃","Smell it"],["👅","Lick it"],["🦷","Take a tiny bite"]]},class:{pic:"🗣️",fear:"talking in class",goal:"read a sentence aloud in class",steps:[["🙂","Say hi to one friend"],["👋","Say hello to the teacher"],["✋","Answer one easy question"],["👥","Talk in a small group"],["📖","Read a sentence to the class"]]}};y(ra,"*");function A0(e,t){let a=ra[e].steps;return t>=a.length?a.map((o,i)=>i):t===3?[0,2,4]:[0,1,3,4]}var So=e=>A.find(t=>t.id===e),iu=(e,t)=>Q(So(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),I0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 60V6M46 60V6" stroke="${ru}" stroke-width="4" stroke-linecap="round"/><path d="M18 50H46M18 36H46M18 22H46" stroke="#f4a259" stroke-width="5" stroke-linecap="round"/><path d="M32 4L35 10L42 10L36 14L38 21L32 17L26 21L28 14L22 10L29 10Z" fill="#ffd166" stroke="${ru}" stroke-width="2"/></svg>`,nu={id:"brave",icon:I0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*53),c=E(t.child),p=t.child.calm?3:[3,4,5][c],h=ra[s]?s:"dog",f=A0(h,p);return{target:s,fear:h,friend:d.pick(A).id,order:f,rungs:f.map(()=>null),cards:d.shuffle([...f]),held:null,climbing:!1,on:-1,worry:0,calm:!1}},say(e){let t=ra[e.fear],a=So(e.friend).name;return e.climbing?e.on<0?r`Ladder ready! Help ${a} climb onto the first rung.`:e.calm?e.on===e.order.length-1?"":r`The worry went down. Help ${a} up to the next rung.`:r`${a} is on a brave step. Help ${a} stay and breathe until the worry gets smaller.`:e.held!==null?r("Which rung does this step go on? Small steps at the bottom."):r`${a} is scared of ${t.fear} and wants to ${t.goal}. Build a brave ladder: the smallest step at the bottom, the biggest at the top.`},model(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":r`Rung ${t+1} from the bottom: “${ra[e.fear].steps[e.order[t]][1]}”.`}return e.on>=0&&!e.calm?r("Tap “Stay and breathe”."):r`Move ${So(e.friend).name} up one rung.`},cue(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":e.rungs[t]!==null&&e.held===null?`[data-act="rung"][data-arg="${t}"]`:e.held===e.order[t]?`[data-act="rung"][data-arg="${t}"]`:`[data-act="step"][data-arg="${e.order[t]}"]`}return e.on>=0&&!e.calm?'[data-act="breathe"]':'[data-act="climb"]'},view(e,t){let a=ra[e.fear],o=So(e.friend).name,i=e.on===e.order.length-1&&e.calm,n=i?"happy":e.on>=0&&!e.calm?"scared":"happy",s=e.on<0?0:e.calm?1:Math.min(5,2+e.on);return l`<div class="brave">
      <div class="brave-left">
        <div class="brave-goal" role="img" aria-label="${r`${o} wants to ${a.goal}`}">
          ${b(N(a.pic,"sm"))}<span>${r`Goal: ${a.goal}`}</span>
        </div>
        <div
          class="brave-meter"
          role="img"
          aria-label="${r`Worry meter: ${[r("none"),r("tiny"),r("small"),r("medium"),r("big"),r("very big")][s]}`}"
        >
          <span class="brave-fill" style="--lv:${s}"></span><b>${r`Worry`}</b>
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
        ${e.rungs.map((d,c)=>({c:d,i:c})).reverse().map(({c:d,i:c})=>l`<div class="brave-rungrow">
                <button
                  class="brave-rung ${d!==null?"has":""} ${t.wrongId===c?"nope":""} ${e.on===c?"here":""} ${e.on>c?"done":""}"
                  data-act="rung"
                  data-arg="${c}"
                  data-drop="r${c}"
                  aria-label="${r`Rung ${c+1}${d!==null?": "+a.steps[d][1]:r(": empty")}${e.on===c?r`. ${o} is here.`:""}`}"
                  ${e.climbing?"disabled":""}
                >
                  ${d!==null?b(`${N(a.steps[d][0],"sm")}<span>${a.steps[d][1]}</span>`):l`<small>${r`rung ${c+1}`}</small>`}
                </button>
                ${e.on===c?b(`<span class="brave-kid ${e.calm?"calm":""}" data-drag="kid" aria-hidden="true">${iu(e.friend,n)}</span>`):""}
              </div>`)}
        <div class="brave-ground">
          ${e.on<0?b(`<span class="brave-kid" data-drag="kid" aria-hidden="true">${iu(e.friend,e.climbing?"happy":"sad")}</span>`):""}
          ${e.climbing&&!i?l`<button class="brave-climb" data-act="climb" ${e.on>=0&&!e.calm?"disabled":""}>
                ${b(N("ladder","sm"))}<span
                  >${e.on<0?r`Help ${o} onto rung 1`:r`Move ${o} up`}</span
                >
              </button>`:""}
        </div>
      </div>
      ${e.climbing?"":l`<div class="brave-cards" role="group" aria-label="${r`Brave steps`}">
            ${e.cards.map(d=>l`<button
                  ${ue(e.rungs.includes(d),"card")}
                  class="brave-card ${e.held===d?"held":""}"
                  data-act="step"
                  data-arg="${d}"
                  data-drag="c${d}"
                  aria-pressed="${e.held===d?"true":"false"}"
                >
                  ${b(N(a.steps[d][0],"sm"))}<span>${a.steps[d][1]}</span> ${ve(e.rungs.includes(d))}
                </button>`)}
          </div>`}
    </div>`},act:{step(e,t,a){if(a=+a,!(e.climbing||!e.order.includes(a)||e.rungs.includes(a)))return e.held=e.held===a?null:a,"say"},rung(e,t,a){if(a=+a,e.climbing||e.rungs[a]===void 0)return;if(e.held===null)return e.rungs[a]!==null?(e.rungs[a]=null,"step"):(t.sayNow=r("First pick a step card."),"step");let o=ra[e.fear],i=e.rungs.slice(0,a).filter(c=>c!==null),n=e.rungs.slice(a+1).filter(c=>c!==null),s=i.find(c=>c>e.held),d=n.find(c=>c<e.held);if(s!==void 0||d!==void 0||e.held!==e.order[a]){t.wrongId=a;let c=e.order.indexOf(e.held);return t.wrongSay=c>a?r`“${o.steps[e.held][1]}” is a bigger step. It goes higher up the ladder.`:r`“${o.steps[e.held][1]}” is a smaller step. It goes lower down.`,e.held=null,"wrong"}return e.rungs[a]=e.held,e.held=null,e.rungs.every((c,p)=>c===e.order[p])&&(e.climbing=!0,t.sayNow=r("The brave ladder is ready!")),"step"},climb(e,t){if(!(!e.climbing||e.on>=0&&!e.calm||e.on>=e.order.length-1))return e.on++,e.calm=!1,t.sayNow=r`${So(e.friend).name}: “${ra[e.fear].steps[e.order[e.on]][1]}. I feel worried.”`,"step"},breathe(e,t){return!e.climbing||e.on<0||e.calm?void 0:(e.calm=!0,e.on===e.order.length-1?(t.sayNow=r`${So(e.friend).name} did it: ${ra[e.fear].goal}! The worry went down by staying.`,"right"):(t.sayNow=r("Breathe in… and out. The worry is getting smaller."),"step"))}},drop(e,t,a,o){if(a==="kid")return this.act.climb(e,t);if(!(!/^c\d$/.test(a)||!/^r\d$/.test(o)))return e.held=+a.slice(1),this.act.rung(e,t,o.slice(1))},linger:()=>800,praise:e=>r`Step by step, ${So(e.friend).name} climbed the brave ladder.`};var Mo="#2e3a3f",es=[{colour:"red",shape:"star",fill:"#e2675b"},{colour:"blue",shape:"moon",fill:"#5b8fd9"}],su={star:"M20 6L24 15L34 16L26.5 22.5L29 32L20 27L11 32L13.5 22.5L6 16L16 15Z",moon:"M26 6A14 14 0 1 0 26 34A11 11 0 1 1 26 6Z"},N0={red:"#e2675b",blue:"#5b8fd9"},kd=(e,t=40)=>`<svg viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="5" fill="#f3e1c2" stroke="${e.gold?"#d4a017":Mo}" stroke-width="${e.gold?5:2.5}"/><path d="${su[e.shape]}" fill="${N0[e.colour]}" stroke="${Mo}" stroke-width="1.5"/></svg>`;function $d(e,t){let a=t==="border"?e.gold?"shape":"colour":t;return es.findIndex(o=>o[a]===e[a])}function C0(e,t,a){let o=t==="colour"?"shape":"colour";if(e===2)return Array(a).fill("border");if(e===1){let i=Math.ceil(a/3);return Array.from({length:a},(n,s)=>s<i?t:s<2*i?o:t)}return Array.from({length:a},(i,n)=>n<a/2?t:o)}var P0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="52" height="16" rx="4" fill="#fff8d6" stroke="${Mo}" stroke-width="3"/><path d="M16 12L18 16L22 16.5L19 19L20 23L16 21L12 23L13 19L10 16.5L14 16Z" fill="#e2675b"/><path d="M44 11A5 5 0 1 0 44 21A4 4 0 1 1 44 11Z" fill="#5b8fd9"/><path d="M8 34H28L26 58H10Z" fill="#e2675b" stroke="${Mo}" stroke-width="3"/><path d="M36 34H56L54 58H38Z" fill="#5b8fd9" stroke="${Mo}" stroke-width="3"/></svg>`,lu={id:"sorter",icon:P0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*67),c=E(t.child),p=t.child.calm?6:[6,9,8][c],h=s==="shape"?"shape":"colour",f=Array.from({length:p},(u,g)=>{let m=d.pick(["red","blue"]),S=g%4===3?m==="red"?"star":"moon":m==="red"?"moon":"star";return{colour:m,shape:S,gold:c===2&&d.int(2)===1}});return c===2&&!f.some(u=>u.gold)&&(f[1].gold=!0),{target:s,step:c,parcels:f,rule:C0(c,h,p),at:0,bags:[[],[]],held:!1,switched:!1}},say(e){if(e.at>=e.parcels.length)return"";let t=e.rule[e.at];if(t==="border")return r("Gold border: sort by SHAPE. No gold border: sort by COLOUR. Post the first parcel.");let a=e.at>0&&e.rule[e.at-1]!==t;return r`${a?r("Ding! The sign changed. "):""}Sort by ${k(t).toUpperCase()}. Post the first parcel in the right bag.`},model(e){let t=e.parcels[e.at];if(!t)return"";let a=e.rule[e.at]==="border"?t.gold?"shape":"colour":e.rule[e.at],o=es[$d(t,e.rule[e.at])];return r`${e.rule[e.at]==="border"?t.gold?r("It has a gold border, so shape. "):r("No gold border, so colour. "):""}${a==="colour"?r("This parcel is {colour}",{colour:k(t.colour)}):r("This parcel is a {shape}",{shape:k(t.shape)})}: ${r("the {colour} {shape} bag.",{colour:k(o.colour),shape:k(o.shape)})}`},cue(e){let t=e.parcels[e.at];return t?e.held?`[data-act="bag"][data-arg="${$d(t,e.rule[e.at])}"]`:'[data-act="parcel"]':""},view(e,t){let a=e.parcels[e.at],o=e.rule[Math.min(e.at,e.rule.length-1)],i=!a;return l`<div class="post ${i?"gone":""}">
      <div
        class="post-sign ${e.flash?"flash":""}"
        role="status"
        aria-label="${r`The sign: ${o==="border"?r("gold border by shape, others by colour"):o==="colour"?r("sort by colour"):r("sort by shape")}`}"
      >
        ${o==="border"?l`<span class="post-rule"><i class="gold-chip"></i>➜ 🔷 ${r("shape")}</span
              ><span class="post-rule"><i class="plain-chip"></i>➜ 🎨 ${r("colour")}</span>`:o==="colour"?l`<span class="post-rule big">${r("🎨 Sort by COLOUR")}</span>`:l`<span class="post-rule big">${r("🔷 Sort by SHAPE")}</span>`}
      </div>
      <div class="post-belt" aria-label="${r`${e.parcels.length-e.at} parcels to post`}">
        ${e.parcels.slice(e.at,e.at+4).map((n,s)=>s===0?l`<button
                  class="post-parcel first ${e.held?"held":""}"
                  data-act="parcel"
                  data-drag="parcel"
                  aria-pressed="${e.held?"true":"false"}"
                  aria-label="${r`Parcel: ${k(n.colour)} ${k(n.shape)}${n.gold?r(", gold border"):""}`}"
                >
                  ${b(kd(n,64))}<span>${k(n.colour)} ${k(n.shape)}</span>
                </button>`:b(`<span class="post-parcel wait" aria-hidden="true">${kd(n,34)}</span>`))}
        <span class="post-left">${r`${e.parcels.length-e.at} left`}</span>
      </div>
      <div class="post-bags">
        ${es.map((n,s)=>l`<button
              class="post-bag ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              data-act="bag"
              data-arg="${s}"
              data-drop="bag${s}"
              aria-label="${r`The ${k(n.colour)} ${k(n.shape)} bag: ${e.bags[s].length} parcels`}"
            >
              <svg viewBox="0 0 80 70" aria-hidden="true" class="post-bag-svg">
                <path d="M10 14H70L64 66H16Z" fill="${n.fill}" stroke="${Mo}" stroke-width="3" />
                <path
                  transform="translate(20 22)"
                  d="${su[n.shape]}"
                  fill="#fff"
                  stroke="${Mo}"
                  stroke-width="1.5"
                />
              </svg>
              <span class="post-in" aria-hidden="true"
                >${e.bags[s].slice(-4).map(d=>b(kd(d,22)))}</span
              >
              <b>${k(n.colour)} · ${k(n.shape)}</b>
            </button>`)}
      </div>
      ${i?b('<span class="post-van" aria-hidden="true">🚚💨</span>'):""}
    </div>`},act:{parcel(e){if(!(e.at>=e.parcels.length))return e.held=!e.held,e.flash=!1,"say"},bag(e,t,a){a=+a;let o=e.parcels[e.at];if(!o||!es[a])return;if(!e.held)return t.sayNow=r("First pick up the parcel."),"step";let i=e.rule[e.at],n=$d(o,i);if(e.held=!1,a!==n){t.wrongId=a;let s=i==="border"?o.gold?"shape":"colour":i;return t.wrongSay=i==="border"?o.gold?r("This parcel has a gold border: sort by shape. Its shape: {shape}.",{shape:k(o.shape)}):r("No gold border: sort by colour. Its colour: {colour}.",{colour:k(o.colour)}):s==="colour"?r("The sign says colour. This parcel is {colour}.",{colour:k(o.colour)}):r("The sign says shape. This parcel has the shape: {shape}.",{shape:k(o.shape)}),"wrong"}return e.bags[a].push(o),e.at++,e.at>=e.parcels.length?(t.sayNow=r("All posted! Off goes the van."),"right"):(e.flash=e.rule[e.at]!==i,e.flash&&(t.sayNow=e.rule[e.at]==="colour"?r("Ding! New sign: sort by COLOUR."):r("Ding! New sign: sort by SHAPE.")),"step")}},drop(e,t,a,o){if(!(a!=="parcel"||!/^bag\d$/.test(o)))return e.held=!0,this.act.bag(e,t,o.slice(3))},linger:()=>900,praise:e=>e.step===2?r("You kept both rules in mind and switched every time."):r("You switched when the sign changed. Flexible thinking!")};var Tr="#2e3a3f",Sr={group:{label:"It is a…",pic:"🗂️"},where:{label:"You find it…",pic:"📍"},does:{label:"You can…",pic:"✋"},has:{label:"It has…",pic:"🔍"},sound:{label:"It starts with…",pic:"🔤"}};y(Sr,"*");var Td={fruit:["🍇","a fruit"],animal:["🐾","an animal"],clothes:["👕","clothing"],vehicle:["🚦","a vehicle"],furniture:["🛋️","furniture"],toy:["🧸","a toy"],tool:["🧰","a tool"],tree:["🌳","on a tree"],farm:["🚜","on a farm"],wardrobe:["🚪","in a wardrobe"],road:["🛣️","on the road"],bedroom:["🛏️","in a bedroom"],pond:["🌊","on a pond"],kitchen:["🍳","in the kitchen"],park:["🏞️","in the park"],eat:["😋","eat it"],wear:["🧥","wear it"],ride:["🛞","ride in it"],sit:["🪑","sit on it"],sleep:["😴","sleep in it"],kick:["⚽","kick it"],stir:["🥄","stir with it"],feed:["🍞","feed it"],seeds:["🌱","seeds"],peel:["🍌","a peel"],wheels:["⚙️","wheels"],buttons:["🔘","buttons"],legs:["🦵","four legs"],feathers:["🪶","feathers"],pillow:["☁️","a pillow"],laces:["🎀","laces"],handle:["🫳","a handle"]};y(Td,["#1"]);var zr={apple:{pic:"apple",group:"fruit",where:"tree",does:"eat",has:"seeds",no:["kitchen","farm","park"]},banana:{pic:"banana",group:"fruit",where:"kitchen",does:"eat",has:"peel",no:["tree","farm","seeds"]},car:{pic:"car",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["handle","sit"]},coat:{pic:"coat",group:"clothes",where:"wardrobe",does:"wear",has:"buttons",no:["bedroom"]},chair:{pic:"chair",group:"furniture",where:"kitchen",does:"sit",has:"legs",no:["bedroom","park"]},bed:{pic:"bed",group:"furniture",where:"bedroom",does:"sleep",has:"pillow",no:["sit","legs"]},duck:{pic:"duck",group:"animal",where:"pond",does:"feed",has:"feathers",no:["farm","park","eat","legs"]},ball:{pic:"ball",group:"toy",where:"park",does:"kick",has:null,no:["bedroom","sit"]},shoe:{pic:"shoe",group:"clothes",where:"wardrobe",does:"wear",has:"laces",no:["bedroom"]},spoon:{pic:"spoon",group:"tool",where:"kitchen",does:"stir",has:"handle",no:["eat"]},bus:{pic:"bus",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["sit","handle"]}};function O0(e,t){let a=zr[e];return["group","does","where","has","sound"].filter(i=>i==="sound"?Le():a[i]).slice(0,[2,3,4][t])}var Mr=(e,t)=>t==="sound"?"sound:"+e[0]:zr[e][t],du=e=>e.startsWith("sound:")?"🔤":Td[e][0],vd=e=>e[0].toUpperCase()+e.slice(1),H0=e=>(/^[aeiou]/.test(e)?r("an "):"a ")+e,Li=e=>Le()?H0(e):ao(e,e),ut=e=>e.startsWith("sound:")?`“${e.slice(6)}”`:Td[e][1],W0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M32 4V60M4 32H60M12 12L52 52M52 12L12 52" stroke="${Tr}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="none" stroke="${Tr}" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="none" stroke="${Tr}" stroke-width="2"/><circle cx="32" cy="32" r="27" fill="none" stroke="${Tr}" stroke-width="2"/><circle cx="46" cy="18" r="5" fill="${Tr}"/></svg>`,pu={id:"wordweb",icon:W0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*71),c=t.child.calm?0:E(t.child),p=zr[s]?s:"apple",h=O0(p,c),f=h.flatMap(u=>{let g=Mr(p,u),m=u==="sound"?["b","c","d","s","m","p","t"].filter(w=>w!==p[0]).map(w=>"sound:"+w):[...new Set(Object.values(zr).map(w=>w[u]))].filter(w=>w&&w!==g&&!zr[p].no.includes(w));return[g,d.pick(m)]});return{target:s,id:p,spokes:h,cards:d.shuffle([...new Set(f)]),web:h.map(()=>null),held:null}},say(e){return e.held?r`Which thread does “${ut(e.held)}” go on?`:r`Spin a web for the word “${ao(e.id,e.id)}”. Put a card that fits on each thread.`},model(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=e.spokes[t];return`${Sr[a].label} ${ut(Mr(e.id,a))}.`},cue(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=Mr(e.id,e.spokes[t]);return e.held===a?`[data-act="thread"][data-arg="${t}"]`:`[data-act="fact"][data-arg="${a}"]`},view(e,t){let a=e.spokes.length,o=e.web.every(Boolean);return l`<div class="web ${o?"done":""}">
      <div class="web-area">
        <svg class="web-svg" viewBox="0 0 200 200" aria-hidden="true">
          ${b([30,55,80].map(i=>`<polygon points="${Array.from({length:8},(n,s)=>{let d=s/8*Math.PI*2;return`${100+i*Math.cos(d)},${100+i*Math.sin(d)}`}).join(" ")}" fill="none" stroke="#b8c4ca" stroke-width="1.2"/>`).join("")+e.spokes.map((i,n)=>{let s=cu(n,a);return`<line x1="100" y1="100" x2="${100+96*Math.cos(s)}" y2="${100+96*Math.sin(s)}" stroke="${e.web[n]?Tr:"#b8c4ca"}" stroke-width="${e.web[n]?3:1.5}" ${e.web[n]?"":'stroke-dasharray="4 4"'}/>`}).join(""))}
        </svg>
        <span class="web-word" role="img" aria-label="${ao(e.id,e.id)}"
          >${b(N(zr[e.id].pic,"lg"))}<b>${ao(e.id,e.id)}</b></span
        >
        ${e.spokes.map((i,n)=>{let s=cu(n,a);return l`<button
            class="web-thread ${e.web[n]?"has":""} ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
            style="left:${50+40*Math.cos(s)}%;top:${50+40*Math.sin(s)}%"
            data-act="thread"
            data-arg="${n}"
            data-drop="t${n}"
            aria-label="${Sr[i].label} ${e.web[n]?ut(e.web[n]):r("empty")}"
          >
            <small>${Sr[i].label}</small>
            ${e.web[n]?b(`${N(du(e.web[n]),"sm")}<span>${ut(e.web[n])}</span>`):b(N(Sr[i].pic,"sm"))}
          </button>`})}
        <span class="web-spider ${o?"at-home":""}" aria-hidden="true">🕷️</span>
      </div>
      <div class="web-cards" role="group" aria-label="${r`Cards`}">
        ${e.cards.map(i=>l`<button
              ${ue(e.web.includes(i),"card")}
              class="web-card ${e.held===i?"held":""}"
              data-act="fact"
              data-arg="${i}"
              data-drag="${i}"
              aria-pressed="${e.held===i?"true":"false"}"
              ${o?"disabled":""}
            >
              ${b(N(du(i),"sm"))}<span>${ut(i)}</span> ${ve(e.web.includes(i))}
            </button>`)}
      </div>
    </div>`},act:{fact(e,t,a){if(!(!e.cards.includes(a)||e.web.includes(a)))return e.held=e.held===a?null:a,"say"},thread(e,t,a){a=+a;let o=e.spokes[a];if(!o||e.web[a])return;if(!e.held)return t.sayNow=r("First pick a card."),"step";let i=e.held;e.held=null;let n=Mr(e.id,o);if(i!==n){t.wrongId=a;let s=e.spokes.findIndex(d=>Mr(e.id,d)===i);return t.wrongSay=s>=0?r`“${ut(i)}” is true, but it goes on the thread “${Sr[e.spokes[s]].label}”.`:o==="sound"?r`“${e.id}” starts with “${e.id[0]}”, not ${ut(i)}.`:o==="group"?r`${vd(Li(e.id))} is not ${ut(i)}.`:o==="where"?r`You do not usually find ${Li(e.id)} ${ut(i)}.`:o==="does"?r`Can you ${ut(i).replace(/ it$/,"")} ${Li(e.id)}? Not really!`:r`${vd(Li(e.id))} does not have ${ut(i)}.`,"wrong"}return e.web[a]=i,e.web.every(Boolean)?(t.sayNow=B0(e),"right"):"step"}},drop(e,t,a,o){if(!(!/^t\d$/.test(o)||!e.cards.includes(a)))return e.held=a,this.act.thread(e,t,o.slice(1))},linger:()=>900,praise:()=>r("The web is finished: you know a lot about that word!")};function cu(e,t){return-Math.PI/2+e/t*Math.PI*2+(t===2?Math.PI/2:0)}function B0(e){let t=e.id;return e.spokes.map(a=>{let o=Mr(t,a);return a==="group"?r("{thing} is {group}.",{thing:vd(Li(t)),group:ut(o)}):a==="where"?r`You find it ${ut(o)}.`:a==="does"?r`You can ${ut(o)}.`:a==="has"?r`It has ${ut(o)}.`:r`“${t}” starts with “${t[0]}”.`}).join(" ")}var E0="#2e3a3f",Ii={top:{name:"top shelf",say:"on the top shelf",opp:"bottom"},bottom:{name:"bottom shelf",say:"on the bottom shelf",opp:"top"},box:{name:"toy box",say:"in the toy box",opp:"mat"},mat:{name:"mat",say:"on the mat",opp:"box"}};y(Ii,"*");var Ai={ball:{pic:"ball",name:"ball"},car:{pic:"toy-car",name:"car"},teddy:{pic:"teddy-bear",name:"teddy"},duck:{pic:"duck",name:"duck"}};y(Ai,"*");var Md={green:{say:"Green: do it.",fill:"#2fa84f",ink:"#1d6b34"},red:{say:"Red: stop! Keep still.",fill:"#d94b4b",ink:"#a8262a"},purple:{say:"Purple: do the opposite!",fill:"#8e5bd1",ink:"#6a35b0"}};y(Md,"*");var zd={spots:{top:{name:"top shelf",say:"on the top shelf"},bottom:{name:"bottom shelf",say:"on the bottom shelf"},box:{name:"toolbox",say:"in the toolbox"},mat:{name:"workbench",say:"on the workbench"}},toys:{ball:{pic:"hammer",name:"hammer"},car:{pic:"tape",name:"tape"},teddy:{pic:"paintbrush",name:"paintbrush"},duck:{pic:"screwdriver",name:"screwdriver"}}};y(zd,"*");var ia=(e,t)=>e.room==="workshop"?zd.spots[t]:Ii[t],wa=(e,t)=>e.room==="workshop"?zd.toys[t]:Ai[t],Sd=e=>e.room==="workshop"?e.friend:r("Teddy"),ji=(e,t)=>t==="red"?null:t==="purple"?Ii[e.spot].opp:e.spot;function R0(e,t,a){let o=a?4:[5,6,7][e],i=e===2?t.shuffle(["green","green","red","red","purple","purple","purple"]).slice(0,o):t.shuffle(["green","green","green","red","red","green"]).slice(0,o),n=i.findIndex(h=>h!=="red");n>0&&i.unshift(...i.splice(n,1));let s={ball:"mat",car:"box",teddy:"top",duck:"bottom"},d=Object.keys(Ai).slice(0,e===0?3:4),c={...s};return{asks:i.map(h=>{let f=t.pick(d),u=Object.keys(Ii).filter(w=>ji({spot:w},h)!==c[f]),g=t.pick(u),m=ji({spot:g},h);return m&&(c[f]=m),{toy:f,spot:g,light:h}}),at:Object.fromEntries(d.map(h=>[h,s[h]]))}}var Q0=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="20" y="4" width="24" height="56" rx="8" fill="#3d4a50" stroke="${E0}" stroke-width="3"/><circle cx="32" cy="16" r="7" fill="#d94b4b"/><circle cx="32" cy="32" r="7" fill="#8e5bd1"/><circle cx="32" cy="48" r="7" fill="#2fa84f"/></svg>`,fu={id:"lights",icon:Q0,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){let d=z(t,a,e,o,i,n.bag);n.bag.push(d);let c=T(i+o*83+String(d).length),p=E(t.child),h=R0(p,c,t.child.calm),f=p===2?"workshop":"playroom",u=A.find(g=>g.name===s)||A.find(g=>g.id==="lily");return{target:d,step:p,room:f,friend:u.name,kid:u.id,asks:h.asks,at:h.at,now:0,held:null}},say(e){let t=e.asks[e.now];return t?e.held?r`Where does the ${wa(e,e.held).name} go?`:r`${Sd(e)} says: “Put the ${wa(e,t.toy).name} ${ia(e,t.spot).say}.” Look at the light!`:""},model(e){let t=e.asks[e.now];if(!t)return"";let a=ji(t,t.light);return a?t.light==="purple"?r`Purple means the opposite: not ${ia(e,t.spot).say} but ${ia(e,a).say}.`:r`Green means do it: put the ${wa(e,t.toy).name} ${ia(e,a).say}.`:r("The light is red: tap “Stay still” and move nothing.")},cue(e){let t=e.asks[e.now];if(!t)return"";let a=ji(t,t.light);return a?e.held===t.toy?`[data-act="spot"][data-arg="${a}"]`:`[data-act="toy"][data-arg="${t.toy}"]`:'[data-act="still"]'},view(e,t){let a=e.asks[e.now]||e.asks[e.asks.length-1],o=e.now>=e.asks.length,i=p=>Object.keys(e.at).filter(h=>e.at[h]===p),n=p=>l`<button
        class="lt-toy ${e.held===p?"held":""}"
        data-act="toy"
        data-arg="${p}"
        data-drag="${p}"
        aria-pressed="${e.held===p?"true":"false"}"
        aria-label="${wa(e,p).name}, ${ia(e,e.at[p]).say}"
        ${o?"disabled":""}
      >
        ${b(N(wa(e,p).pic,"lt-pic"))}<span>${wa(e,p).name}</span>
      </button>`,s=(p,h="")=>l`<div
        class="lt-spot lt-${p} ${t.wrongId===p?"nope":""} ${e.held?"ready":""}"
        data-drop="s-${p}"
      >
        <button
          class="lt-target"
          data-act="spot"
          data-arg="${p}"
          aria-label="${ia(e,p).name}"
          ${o?"disabled":""}
        ></button>
        <span class="lt-toys">${i(p).map(n)}</span>
        ${b(h)}
        <small aria-hidden="true">${ia(e,p).name}</small>
      </div>`,d=A.find(p=>p.id===e.kid),c=e.room==="workshop"&&d?Qa(d,"8-12","lt-face"):N("teddy-bear","sm");return l`<div class="lt lt-in-${e.room||"playroom"} ${o?"done":""}">
      <div class="lt-ask">
        <div
          class="lt-light ${a.light} ${t.wrongId==="still"?"nope":""}"
          role="img"
          aria-label="${r`The light is ${k(a.light)}`}"
        >
          ${["red","purple","green"].filter(p=>e.step===2||p!=="purple").map(p=>b(`<i class="${p} ${a.light===p&&!o?"on":""}"></i>`))}
        </div>
        <p class="lt-says">
          ${b(c)}<span
            >${r`“Put the ${wa(e,a.toy).name} ${ia(e,a.spot).say}.”`}<br /><b
              style="color:${Md[a.light].ink}"
              >${Md[a.light].say}</b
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
        <div class="lt-shelves">${s("top")}${s("bottom")}</div>
        <div class="lt-floor">
          ${s("box",'<span class="lt-box-front" aria-hidden="true"></span>')}${s("mat")}
        </div>
      </div>
      <p class="lt-count" aria-live="polite">
        ${r`${Math.min(e.now,e.asks.length)} of ${e.asks.length} done`}
      </p>
    </div>`},act:{toy(e,t,a){if(!(!Ai[a]||!e.at[a]||e.now>=e.asks.length))return e.held=e.held===a?null:a,"say"},spot(e,t,a){let o=e.asks[e.now];if(!o||!Ii[a])return;if(!e.held)return t.sayNow=e.room==="workshop"?r("First pick a tool."):r("First pick a toy."),"step";let i=e.held;e.held=null;let n=ji(o,o.light);return n?i!==o.toy?(t.wrongId=a,t.wrongSay=r`${Sd(e)} asked for the ${wa(e,o.toy).name}, not the ${wa(e,i).name}.`,"wrong"):a!==n?(t.wrongId=a,t.wrongSay=o.light==="purple"?r`The light is purple: do the opposite. Not ${ia(e,o.spot).say}, but ${ia(e,n).say}.`:r`${Sd(e)} said ${ia(e,o.spot).say}.`,"wrong"):(e.at[i]=a,hu(e,t,o.light==="purple"?r("The opposite, yes!"):r("Done!"))):(t.wrongId="still",t.wrongSay=r`Stop! The light is red: red means keep still. The ${wa(e,i).name} stays where it was.`,"wrong")},still(e,t){let a=e.asks[e.now];if(a)return e.held=null,a.light!=="red"?(t.wrongId="still",t.wrongSay=a.light==="green"?r`The light is green: green means go. ${e.room==="workshop"?r("Move the tool."):r("Move the toy.")}`:e.room==="workshop"?r("Purple means do the opposite: move the tool."):r("Purple means do the opposite: move the toy."),"wrong"):hu(e,t,r("You stopped. Red means stop!"))}},drop(e,t,a,o){if(!(!Ai[a]||!/^s-/.test(o)))return e.held=a,this.act.spot(e,t,o.slice(2))},linger:()=>600,doneSay:e=>e.room==="workshop"?r("The workshop is tidy! You checked the light before every move."):r("All tidy! You checked the light before every move."),praise:()=>r("You checked the light every time before you moved.")};function hu(e,t,a){if(e.now++,e.now>=e.asks.length)return t.sayNow=r`${a} All tidy!`,"right";let o=e.asks[e.now];return t.sayNow=r`${a} New light: ${k(o.light)}.`,"step"}var zo="#2b2118",Ge={red:"#e0483b",blue:"#3f86d6",yellow:"#f4c430",green:"#4f9e3a"},Cd=(e,t,a,o,i)=>`<g class="bb-mark">${q0(e,t,a,o,i)}</g>`;function q0(e,t,a,o,i){let n=t+a/2,s=o+i/2+1;if(e==="blue")return`<path d="M${t+7} ${s}H${t+a-7}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`;if(e==="green")return`<circle cx="${n-9}" cy="${s}" r="3.8" fill="#fff" opacity=".85"/><circle cx="${n+9}" cy="${s}" r="3.8" fill="#fff" opacity=".85"/>`;if(e==="red")return`<circle cx="${n}" cy="${s}" r="6.5" fill="none" stroke="#fff" stroke-width="3" opacity=".85"/>`;let d=Math.min(16,(a-16)/2);return`<path d="M${n-d} ${s+3}L${n-d/2} ${s-4}L${n} ${s+3}L${n+d/2} ${s-4}L${n+d} ${s+3}" fill="none" stroke="#a87a00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}var Pd=(e,t,a,o)=>`<rect x="${e+3}" y="${a+2.5}" width="${t-6}" height="4" rx="2" fill="#fff" opacity=".4"/><rect x="${e+3}" y="${a+o-5}" width="${t-6}" height="3" rx="1.5" fill="#000" opacity=".14"/>`,Ld=Object.keys(Ge),Lr=30,F0=92,D0=46;function Od(e,t,a,o){let i=t?F0:D0,n=a-i/2,s=o-Lr,d=Ge[e],c=(t?[8,30,52,72]:[8,26]).map(h=>`<rect x="${n+h}" y="${s-6}" width="12" height="8" rx="2" fill="${d}" stroke="${zo}" stroke-width="2"/>`).join(""),p=Cd(e,n,i,s,Lr);return`${c}<rect x="${n}" y="${s}" width="${i}" height="${Lr}" rx="4" fill="${d}" stroke="${zo}" stroke-width="2.5"/>${Pd(n,i,s,Lr)}${p}`}var Y0=4;function jd(e,t="bw-tower-pic"){let a=Y0*Lr+16,o=e.map((i,n)=>`<g class="bw-block">${Od(i.c,i.long,60,a-n*Lr)}</g>`).join("");return`<svg viewBox="0 0 120 ${a+12}" class="${t}" aria-hidden="true"><rect x="4" y="${a}" width="112" height="9" rx="3" fill="#c8935a" stroke="${zo}" stroke-width="2.5"/>${o}</svg>`}var V0=e=>`<svg viewBox="0 0 100 44" class="bw-block-pic" aria-hidden="true">${Od(e.c,e.long,50,40)}</svg>`,Na=e=>e.long?"long":"short",jr=e=>r("{size} {colour}",{size:k(Na(e)),colour:k(e.c)}),uu=e=>e.length?[...e].reverse().map(jr).join(" "+r("on top of")+" "):r("nothing yet"),Ad=e=>`<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${e}</svg>`,Z0={long:Ad(`<rect x="4" y="26" width="56" height="16" rx="3" fill="#c9ced6" stroke="${zo}" stroke-width="2.5"/><path d="M8 14H56M14 9L8 14L14 19M50 9L56 14L50 19" fill="none" stroke="${zo}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),short:Ad(`<rect x="18" y="24" width="28" height="20" rx="3" fill="#c9ced6" stroke="${zo}" stroke-width="2.5"/><path d="M20 12H44M26 7L20 12L26 17M38 7L44 12L38 17" fill="none" stroke="${zo}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),"change it":Ad('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>')},G0=e=>`<svg viewBox="0 0 64 64" class="bb-pic" aria-hidden="true">${Od(e,!1,32,52)}</svg>`,gu=e=>Ge[e]?G0(e):Z0[e]||"";function bu({state:e,round:t,seed:a}){let o=T(a+t*41),i=ne(e.child),n=e.child.calm,s=i==="8-12"&&!n?["red","blue"]:["red"],d=n||i==="3-5"?2:i==="8-12"?4:3,c=o.shuffle(Ld.filter(g=>!s.includes(g))).slice(0,d-s.length),p=o.shuffle([...s,...c]).map(g=>({c:g,long:o.int(2)===1})),h=p.flatMap(g=>s.includes(g.c)?[{c:g.c,long:!0},{c:g.c,long:!1}]:[g]);h.forEach(g=>g.id=`${g.c}-${g.long?"long":"short"}`);let f=i==="5-8"&&!n?Ld.filter(g=>!p.some(m=>m.c===g)).slice(0,1):[],u=[...Ld.filter(g=>p.some(m=>m.c===g)||f.includes(g)),"long","short"];return{which:!0,target:"which",kind:"which",colours:p.map(g=>g.c),unclear:s,model:p,have:h,words:u,built:[],ask:null,size:null,said:[],asked:0,ahead:0,checked:!1}}var Ni=(e,t)=>e.have.find(a=>a.id===t),mu=e=>e.built.map(t=>Ni(e,t)),U0=(e,t)=>{let a=Ni(e,e.built[t]),o=e.model[t];return a&&o&&a.c===o.c&&a.long===o.long},Nd=e=>{let t=0;for(;t<e.built.length&&U0(e,t);)t++;return t},Id=(e,t)=>e.have.filter(a=>a.c===t&&!e.built.includes(a.id));function ts(e,t,a){let o=Ni(e,a);return e.built.push(a),e.ask=null,e.size=null,e.checked=!1,t.sayNow=e.built.length>1?r("Teddy puts the {block} block on top.",{block:jr(o)}):r("Teddy puts the {block} block down.",{block:jr(o)}),e.built.length<e.model.length?"step":Nd(e)===e.model.length?"right":(e.checked=!0,t.wrongId="tower",t.wrongSay=r("Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again."),"wrong")}var Tt={say(e){return e.ask?r`Teddy has two ${k(e.ask)} blocks. “The long one or the short one?”`:e.checked?r("Not the same yet. Which one did you mean? Use “change it” to take a block off, then tell Teddy again."):e.built.length?r("What goes on top? Tell Teddy."):r("Teddy can’t see your blocks. Tell him how to build them, from the bottom up.")},doneSay:()=>r("Same! Teddy understood which one you meant."),donePic:e=>jd(e.model,"bb-done-pic"),model(e){let t=Nd(e);if(t<e.built.length)return r("The top block is not the same. Tap “change it” to take it off.");let a=e.model[t];return a?e.unclear.includes(a.c)?e.ask===a.c?r`Say “${k(Na(a))}”: the ${jr(a)} one.`:r`Teddy has two ${k(a.c)} blocks. Say “${k(Na(a))}” and “${k(a.c)}”.`:r`Say “${k(a.c)}”.`:""},cue(e){let t=Nd(e),a=i=>`[data-act="bwSay"][data-arg="${i}"]`;if(t<e.built.length)return a(r("change it"));let o=e.model[t];return o?e.ask&&e.ask!==o.c?a(o.c):e.ask||e.unclear.includes(o.c)&&e.size!==Na(o)?a(Na(o)):a(o.c):null},focus:()=>'[data-act="bwSay"]',undo(e,t){return t.done?null:e.ask||e.size?["bwCancel",""]:e.built.length?["bwSay",r("change it")]:null},how:e=>e.asked?"asked":"ahead",view(e,t){let a=e.ask?Id(e,e.ask):[],o=[...e.words,r("change it")];return l`<div class="bb bw ${e.checked?"checked":""}">
      <div class="bw-sides">
        <figure class="bw-mine" role="img" aria-label="${r`Your blocks: ${uu(e.model)}`}">
          ${b(jd(e.model))}
          <figcaption>${r`Your blocks`}</figcaption>
        </figure>
        <div class="bw-wall" aria-hidden="true"></div>
        <div class="bw-his">
          <div class="bw-teddy">${b(we({mood:t.done?"happy":"ok"}))}</div>
          <div
            class="bw-tower ${t.wrongId==="tower"?"nope":""}"
            data-drop="wtower"
            role="img"
            aria-label="${r`Teddy’s tower: ${uu(mu(e))}`}"
          >
            ${b(jd(mu(e)))}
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
                    aria-label="${r`This one: the ${jr(i)} block`}"
                  >
                    ${b(V0(i))}
                  </button>`)}
            </div>
          </div>`:l`<div class="bw-ask bw-listen"><p>${r`Teddy is listening.`}</p></div>`}
      <div class="bb-board bw-board" role="group" aria-label="${r`Talking board`}">
        ${o.map(i=>l`<button
              class="bb-word ${Ge[i]?"is-colour":""} ${i==="change it"?"bw-change":""}"
              data-act="bwSay"
              data-arg="${i}"
            >
              ${b(gu(i))}<span>${k(i)}</span>
            </button>`)}
      </div>
      <div class="bb-strip" role="group" aria-label="${r`What you said`}">
        ${e.said.length?e.said.map(i=>l`<span class="bb-said">${b(gu(i))}<span>${k(i)}</span></span>`):l`<span class="bb-strip-empty">${r`Your words show here`}</span>`}
      </div>
    </div>`},act:{bwSay(e,t,a){if(t.done||!e.which)return;if(a==="change it"){e.said=[...e.said,a].slice(-6),e.ask=null,e.size=null;let n=e.built.pop();return n?(e.checked=!1,t.sayNow=r`Teddy takes the ${jr(Ni(e,n))} block off.`,"step"):(t.sayNow=r("Teddy has no blocks on his tower yet."),"step")}if(!e.words.includes(a))return;if(e.said=[...e.said,a].slice(-6),e.built.length>=e.model.length)return t.sayNow=r("Teddy’s tower is as tall as yours. Use “change it” to take a block off."),"step";if(a==="long"||a==="short"){if(e.ask){let n=Id(e,e.ask).find(s=>Na(s)===a);if(n)return ts(e,t,n.id)}return e.size=a,t.sayNow=r`Teddy: “A ${k(a)} one. Which colour?”`,"step"}let o=Id(e,a);if(!e.have.some(n=>n.c===a))return t.sayNow=r`Teddy: “I don’t have a ${k(a)} block.”`,e.size=null,"miss";if(!o.length)return t.sayNow=e.unclear.includes(a)?r`Teddy: “I have used my ${k(a)} blocks.”`:r`Teddy: “I have used my ${k(a)} block.”`,e.size=null,"step";if(o.length===1)return ts(e,t,o[0].id);let i=e.size&&o.find(n=>Na(n)===e.size);return i?(e.ahead++,ts(e,t,i.id)):(e.ask=a,e.asked++,t.sayNow=r`Teddy: “The long one or the short one?”`,"step")},bwBlock(e,t,a){if(t.done||!e.which||!e.ask)return;let o=Ni(e,a);if(!(!o||o.c!==e.ask||e.built.includes(a)))return e.said=[...e.said,Na(o)].slice(-6),ts(e,t,a)},bwCancel(e,t){if(!(t.done||!e.which))return e.ask=null,e.size=null,"step"}},drop(e,t,a,o){if(a.startsWith("wb:")&&o==="wtower")return Tt.act.bwBlock(e,t,a.slice(3))}};y(Tt,"*");var K="#2b2118";var _0=Object.keys(Ge),Ca=60,Lo=34,as=8,Ar=3,Rd=4,Qd=64,vu=12,Ci=10,Hd=Rd*Lo+20,K0=Ar*Qd+(Ar-1)*4+16;function Fd(e,t,a){let o=a-Lo,i=Ge[e];return`<g class="bb-block" data-colour="${e}"><rect x="${t+10}" y="${o-6}" width="12" height="8" rx="2" fill="${i}" stroke="${K}" stroke-width="2"/><rect x="${t+Ca-22}" y="${o-6}" width="12" height="8" rx="2" fill="${i}" stroke="${K}" stroke-width="2"/><rect x="${t}" y="${o}" width="${Ca}" height="${Lo}" rx="4" fill="${i}" stroke="${K}" stroke-width="2.5"/>${Pd(t,Ca,o,Lo)}${Cd(e,t,Ca,o,Lo)}</g>`}var os=(e,t,a)=>e.map((o,i)=>Fd(o,t,a-i*Lo)).join(""),Ka=e=>e.filter(t=>t.length),Wd=(e,t)=>JSON.stringify(Ka(e))===JSON.stringify(Ka(t)),Dd=(e,t,a)=>`<rect class="bb-plank" x="${e}" y="${t}" width="${a}" height="${Ci}" rx="3" fill="#c8935a"/><path d="M${e+2} ${t+Ci-1.5}H${e+a-2}" stroke="#a8743f" stroke-width="3"/>`,qd=e=>{let t=Ka(e);return[t.length*Ca+(t.length-1)*as+2*vu,Math.max(2,...t.map(a=>a.length))*Lo+18+Ci]};function wu(e,t="bb-model"){let a=Ka(e),[o,i]=qd(e),n=i-Ci,s=a.map((d,c)=>os(d,vu+c*(Ca+as),n)).join("");return`<svg viewBox="0 0 ${o} ${i}" class="${t}" style="--w:${o};--h:${i}" aria-hidden="true">${Dd(0,n,o)}${s}</svg>`}function X0(e){return Ka(e).map(t=>t.length===1?k(t[0]):[...t].reverse().map(k).join(" "+r("on top of")+" ")).join(", "+r("next to")+" ")}function Bd(e,t,a){let o=t.length;if(o<2||e==="tower")return[t];if(e==="row"&&o<=Ar)return t.map(s=>[s]);let i=o===2?a.next()<.5?[2]:[1,1]:o===3?a.pick([[2,1],[1,2]]):a.pick([[2,2],[3,1],[1,3],[2,1,1],[1,2,1],[1,1,2]]),n=0;return i.map(s=>t.slice(n,n+=s))}var st=(e,t="0 0 64 64",a="bb-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,xu=st(`${Dd(6,112,148)}${os(["red","blue"],50,112)}<path d="M4 76Q18 44 44 26M156 76Q142 44 116 26" stroke="#5b7fbf" stroke-width="14" stroke-linecap="round" fill="none"/>${Fd("yellow",50,32)}<rect x="38" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><rect x="105" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><path d="M49 18H55M49 25H55M49 32H55M111 18H105M111 25H105M111 32H105" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`,"0 -12 160 136","bb-pic bb-hands"),J0=e=>{let t=Ka(e),a=t.length*Ca+(t.length-1)*as,o=14+a+22;return st(`${Dd(4,112,o+34)}<g transform="translate(14 0)">${t.map((i,n)=>os(i,n*(Ca+as),112)).join("")}</g><path d="M${o} 112V26L${o+14} 18V104Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${o+14} 18L${o+26} 22V108L${o+14} 104Z" fill="#efe6cf" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`,`0 0 ${o+42} 128`,"bb-pic bb-barrier")},ex=st(`<path d="M18 104V22L34 12V96Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 12L52 18V102L34 96Z" fill="#efe6cf" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 30L48 33M38 42L48 45M38 54L48 57" stroke="#c9bd9e" stroke-width="2.5" stroke-linecap="round"/>`,"0 0 70 110","bb-pic bb-book"),tx=st(`<path d="M8 12H56Q60 12 60 16V40Q60 44 56 44H26L14 56V44H8Q4 44 4 40V16Q4 12 8 12Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="4" fill="${K}"/><circle cx="32" cy="28" r="4" fill="${K}"/><circle cx="44" cy="28" r="4" fill="${K}"/>`),ax=st(`<circle cx="32" cy="32" r="26" fill="#f2c7a5" stroke="${K}" stroke-width="2.5"/><path d="M18 30Q23 35 28 30M36 30Q41 35 46 30" fill="none" stroke="${K}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 44Q32 48 40 44" fill="none" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`),ox=st(`<circle cx="32" cy="32" r="27" fill="#4f7fd1" stroke="${K}" stroke-width="2.5"/><path d="M24 18L44 32L24 46Z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),rx=st(`<rect x="20" y="6" width="24" height="44" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="25" y="14" width="14" height="10" fill="${Ge.red}"/><rect x="25" y="24" width="14" height="10" fill="${Ge.blue}"/><path d="M8 40Q8 58 32 58Q50 58 54 46M48 52L54 46L58 53" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),ix=st(`<path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" fill="${K}"/><path d="M10 54L54 10" stroke="#d1453b" stroke-width="5" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),nx=st(`<rect x="6" y="6" width="52" height="52" rx="10" fill="#e3f2dc" stroke="${K}" stroke-width="2.5"/><path d="M16 33L28 45L49 20" fill="none" stroke="#3d8a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Tu=st('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',"0 0 64 64","bb-btn-pic"),sx=st(`<path d="M10 40L34 16L50 32L30 52H18Z" fill="#f3b6c6" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M22 28L38 44M30 52H54" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),lx=st(`<rect x="4" y="30" width="22" height="16" rx="2" fill="${Ge.red}" stroke="${K}" stroke-width="2.5"/><rect x="4" y="46" width="22" height="16" rx="2" fill="${Ge.blue}" stroke="${K}" stroke-width="2.5"/><rect x="38" y="30" width="22" height="16" rx="2" fill="${Ge.red}" stroke="${K}" stroke-width="2.5"/><rect x="38" y="46" width="22" height="16" rx="2" fill="${Ge.blue}" stroke="${K}" stroke-width="2.5"/><path d="M26 16H38M30 10L24 16L30 22M34 10L40 16L34 22" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),dx={"on top":st(`<rect x="4" y="60" width="56" height="3" fill="${K}"/><rect x="16" y="40" width="32" height="20" rx="3" fill="#c9ced6" stroke="${K}" stroke-width="2.5"/><rect x="16" y="20" width="32" height="20" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M32 4V14M27 9L32 14L37 9" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),"next to":st(`<rect x="2" y="56" width="60" height="3" fill="${K}"/><rect x="4" y="34" width="26" height="22" rx="3" fill="#c9ced6" stroke="${K}" stroke-width="2.5"/><rect x="34" y="34" width="26" height="22" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M20 20H44M38 14L44 20L38 26" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),yes:st('<path d="M12 33L26 47L52 18" fill="none" stroke="#3d8a3a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),"change it":Tu.replace("bb-btn-pic","bb-pic")},Su=e=>st(Fd(e,2,58).replace(/<g class="bb-block">/,"<g>"),"0 0 64 64"),yu=e=>Ge[e]?Su(e):dx[e],ku=["card1","tell","compare","card2","look","card3","build"],Ed=e=>e.colours.filter(t=>!e.built.some(a=>a.includes(t)));function $u(e){for(let t=0;t<Ar;t++){let a=e.second[t]||[];if(e.built[t].some((i,n)=>a[n]!==i))return{take:t}}for(let t=0;t<Ar;t++){let a=e.second[t]||[],o=e.built[t];if(o.length<a.length){let i=a[o.length];return e.picked===i?{put:t}:{pick:i}}}return null}var Mu={id:"barrier",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="2" y="54" width="60" height="6" rx="2" fill="#c8935a" stroke="${K}" stroke-width="2.5"/><rect x="6" y="38" width="18" height="16" rx="2" fill="${Ge.red}" stroke="${K}" stroke-width="2.5"/><rect x="6" y="22" width="18" height="16" rx="2" fill="${Ge.blue}" stroke="${K}" stroke-width="2.5"/><path d="M30 54V14L36 10V50Z" fill="#7a5fb0" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="38" width="18" height="16" rx="2" fill="${Ge.red}" stroke="${K}" stroke-width="2.5"/><rect x="40" y="22" width="18" height="16" rx="2" fill="${Ge.blue}" stroke="${K}" stroke-width="2.5"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=pe(e,a,t.child);if(s.includes("which")&&(o===1||s.every(m=>m==="which")))return n.bag.push("which"),bu({state:t,round:o,seed:i});let d=z(t,a,e,o,i,[...n.bag,"which"]);(!d||d==="which")&&(d=s.find(m=>m!=="which")||"tower"),n.bag.push(d);let c=T(i+o*37),p=ne(t.child),h=t.child.calm||p==="3-5"?2:p==="8-12"&&o>0?4:3,f=c.shuffle(_0).slice(0,h),u=Bd(d,f,c),g=u;for(let m=0;m<12&&Wd(g,u);m++)g=Bd(m<6?d:c.pick(["tower","row","mixed"]),c.shuffle(f),c);return Wd(g,u)&&(g=Bd(d==="tower"?"row":"tower",[...f].reverse(),c)),{target:d,kind:d,colours:f,first:u,second:Ka(g),phase:"card1",said:[],retell:0,built:Array.from({length:Ar},()=>[]),picked:null,checked:!1}},say(e,t){if(e.which)return Tt.say(e,t);switch(e.phase){case"card1":return r("Your turn to tell me! You will see some blocks. Tell your grown-up how to build them.");case"tell":return e.retell?r("What is different? Tell me what to change."):r("Tell your grown-up how to build it: point, sign, say it or use the board.");case"compare":return r("Turn the phone round. Is the grown-up’s building the same as the picture?");case"card2":return r("My turn to tell you. Look away while the grown-up looks at the picture.");case"look":return r("Grown-up: build this with your blocks behind the barrier, then hide the picture.");case"card3":return r("Your turn to build! Listen to your grown-up and build it here.");default:return e.checked?r("Not the same yet. Talk about what is different, then change it."):r("Listen and build. Tap a block, then tap where it goes. Then compare.")}},doneSay:e=>e.which?Tt.doneSay(e):r("Same! You told me, I built it. I told you, you built it."),donePic:e=>e.which?Tt.donePic(e):wu(e.second,"bb-done-pic"),how:e=>e.which?Tt.how(e):null,model(e){if(e.which)return Tt.model(e);switch(e.phase){case"card1":case"card2":case"card3":return r("When you are both ready, tap Ready.");case"tell":{let t=Ka(e.first)[0];return r`Start with the bottom block: “${t[0]}”. Then say what goes on top or next to it.`}case"compare":return r("Look at both. If they match, tap Same. If not, tap Not yet and talk about it.");case"look":return r("Grown-up: build it, then tap Hide it.");default:{let t=$u(e);return t?t.take!==void 0?r("Tap the top block to take it off."):t.pick?r`Find the ${k(t.pick)} block.`:r("Now tap where it goes."):r("Tap Compare.")}}},cue(e){if(e.which)return Tt.cue(e);switch(e.phase){case"card1":case"card2":case"card3":return'[data-act="bbReady"]';case"tell":return'[data-act="bbReveal"]';case"compare":return'[data-act="bbSame"]';case"look":return'[data-act="bbHide"]';default:{let t=$u(e);return t?t.pick?`[data-act="bbPick"][data-arg="${t.pick}"]`:`[data-act="bbPut"][data-arg="${t.take??t.put}"]`:'[data-act="bbCheck"]'}}},focus(e){return e.which?Tt.focus(e):/^card/.test(e.phase)?'[data-act="bbReady"]':e.phase==="tell"?'[data-act="bbSay"]':e.phase==="compare"?'[data-act="bbSame"]':e.phase==="look"?'[data-act="bbHide"]':e.picked?'[data-act="bbPut"]':Ed(e).length?'[data-act="bbPick"]':'[data-act="bbCheck"]'},view(e,t){if(e.which)return Tt.view(e,t);let a=l`<button class="bb-ready" data-act="bbReady">${r`${b(ox)} Ready`}</button>`,o=(p,h,f,u,g)=>l`<div class="bb bb-card-wrap">
        <div class="bb-card" role="group" aria-label="${p}">
          <p class="bb-card-title">${p}</p>
          <div class="bb-card-pic">${b(h)}</div>
          <p class="bb-card-who">${b(u)}<span>${f}</span></p>
          ${g?l`<p class="bb-card-note">${g}</p>`:""} ${a}
        </div>
      </div>`;if(e.phase==="card1")return o(r("Your turn to tell me"),J0(e.first),r("My turn to build"),xu,r("Grown-up: sit behind a book or box lid with the same blocks."));if(e.phase==="card2")return o(r("My turn to tell you"),ax,r("Look away until the next card"),"",r("Grown-up: the next screen is for you."));if(e.phase==="card3")return o(r("Your turn to build"),xu,r("My turn to tell you"),tx,r("Grown-up: look at your blocks and tell. Keep them behind the barrier."));let i=(p,h)=>l`<div class="bb-model-box" role="img" aria-label="${h}: ${X0(p)}">
        ${b(wu(p))}
      </div>`,n=p=>{let[h,f]=qd(p);return`--uw:${h};--uh:${f}`};if(e.phase==="tell"){let p=[...e.colours,"on top","next to","yes","change it"];return l`<div class="bb bb-tell" style="${n(e.first)}">
        ${i(e.first,r("Your blocks"))}
        <div class="bb-board" role="group" aria-label="${r`Talking board`}">
          ${p.map(h=>l`<button class="bb-word ${Ge[h]?"is-colour":""}" data-act="bbSay" data-arg="${h}">
                ${b(yu(h))}<span>${k(h)}</span>
              </button>`)}
        </div>
        <div class="bb-strip" role="group" aria-label="${r`What you said`}">
          ${e.said.length?e.said.map(h=>l`<span class="bb-said">${b(yu(h))}<span>${k(h)}</span></span>`):l`<span class="bb-strip-empty">${r`Your words show here`}</span>`}
          ${e.said.length?l`<button class="bb-clear" data-act="bbClear" aria-label="${r`Clear the words`}">
                ${b(sx)}<span>${r`Clear`}</span>
              </button>`:""}
        </div>
        <button class="bb-go" data-act="bbReveal">${r`${b(rx)} Built it? Show the grown-up`}</button>
      </div>`}if(e.phase==="compare")return l`<div class="bb bb-compare" style="${n(e.first)}">
        ${i(e.first,r("The picture"))}
        <p class="bb-note">${r`Grown-up: put your building next to the picture.`}</p>
        <div class="bb-pair" role="group" aria-label="${r`Is it the same?`}">
          <button class="bb-same" data-act="bbSame">${r`${b(nx)} Same`}</button>
          <button class="bb-diff" data-act="bbDiff">${r`${b(Tu)} Not yet`}</button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="bb bb-look" style="${n(e.second)}">
        ${i(e.second,r("Grown-up’s blocks"))}
        <p class="bb-note">${r`Grown-up: build this with your blocks, behind the barrier.`}</p>
        <button class="bb-go" data-act="bbHide">${r`${b(ix)} Hide it`}</button>
      </div>`;let s=Ed(e),d=Math.max(130,qd(e.second)[0]),c=p=>{let h=e.built[p],f=[r("Left place"),r("Middle place"),r("Right place")][p],u=h.length?r`${f}: ${[...h].reverse().map(k).join(" "+r("on top of")+" ")}.`:r`${f}: empty.`;return e.picked?r`${u} Put the ${k(e.picked)} block here.`:h.length?r`${u} Take the ${k(h[h.length-1])} block off.`:u};return l`<div
      class="bb bb-build ${e.checked?"checked":""}"
      style="--uw:${K0+24+d+12};--uh:${Hd+Ci+12};--tw:${d}"
    >
      <div class="bb-tray" data-drop="tray" role="group" aria-label="${r`Your blocks`}">
        ${(s.length?e.colours:[]).map(p=>l`<button
              ${ue(!s.includes(p),"gap")}
              class="bb-piece ${e.picked===p?"on":""}"
              data-act="bbPick"
              data-arg="${p}"
              data-drag="b:${p}"
              aria-pressed="${e.picked===p}"
              aria-label="${r`${k(p)} block`}"
            >
              ${b(Su(p))}
            </button>`)}
        ${s.length?"":l`<span class="bb-tray-empty">${r`All your blocks are on the table`}</span>`}
      </div>
      <!-- Both buildings stand on the same table line, at the same scale, side by side. Until the
        child compares, the grown-up's side is a closed barrier of the same size. -->
      <div class="bb-table-row">
        <div class="bb-side">
          <b>${r`Your building`}</b>
          <div class="bb-table" role="group" aria-label="${r`Your building`}">
            ${e.built.map((p,h)=>l`<button
                  class="bb-col ${t.wrongId==="c"+h?"nope":""}"
                  data-act="bbPut"
                  data-arg="${h}"
                  data-drop="c${h}"
                  ${p.length?l`data-drag="t${h}"`:""}
                  aria-label="${c(h)}"
                >
                  ${b(`<svg viewBox="0 0 ${Qd} ${Hd}" aria-hidden="true">${os(p,(Qd-Ca)/2,Hd)}</svg>`)}
                </button>`)}
          </div>
        </div>
        <div class="bb-side bb-theirs">
          <b>${r`Grown-up’s blocks`}</b>
          ${e.checked?l`<div class="bb-reveal">${i(e.second,r("Grown-up’s blocks"))}</div>`:l`<div class="bb-hidden" aria-hidden="true">${b(ex)}</div>`}
        </div>
      </div>
      ${t.done?"":l`<button class="bb-go" data-act="bbCheck">${r`${b(lx)} Compare`}</button>`}
    </div>`},undo(e,t){if(e.which)return Tt.undo(e,t);if(t.done||e.phase!=="build")return null;if(e.picked)return["bbPick",e.picked];let a=(e.moves||[]).filter(o=>{var i;return(i=e.built[o])==null?void 0:i.length}).at(-1);return a===void 0?null:["bbPut",String(a)]},act:{...Tt.act,bbReady(e,t){if(!(t.done||!/^card/.test(e.phase)))return e.phase=ku[ku.indexOf(e.phase)+1],"say"},bbSay(e,t,a){if(!(t.done||e.phase!=="tell"))return e.said=[...e.said,a].slice(-8),t.sayNow=a,"step"},bbClear(e,t){if(!(t.done||e.phase!=="tell"))return e.said=[],"step"},bbReveal(e,t){if(!(t.done||e.phase!=="tell"))return e.phase="compare","say"},bbSame(e,t){if(!(t.done||e.phase!=="compare"))return e.phase="card2","say"},bbDiff(e,t){if(!(t.done||e.phase!=="compare"))return e.retell++,e.said=[],e.phase="tell","say"},bbHide(e,t){if(!(t.done||e.phase!=="look"))return e.phase="card3","say"},bbPick(e,t,a){if(!(t.done||e.phase!=="build"||!Ed(e).includes(a)))return e.picked=e.picked===a?null:a,"step"},bbPut(e,t,a){if(t.done||e.phase!=="build")return;let o=e.built[+a];if(o){if(e.picked)return o.length>=Rd?(t.sayNow=r("That tower is tall enough. Try another place."),"step"):(o.push(e.picked),e.moves=[...e.moves||[],+a],e.picked=null,"step");if(o.length){o.pop();let i=(e.moves||[]).lastIndexOf(+a);return i>=0&&e.moves.splice(i,1),"step"}return t.sayNow=r("Tap a block first, then tap here."),"step"}},bbCheck(e,t){if(!(t.done||e.phase!=="build"))return e.checked=!0,Wd(e.built,e.second)?"right":"say"}},drop(e,t,a,o){if(e.which)return t.done?void 0:Tt.drop(e,t,a,o);if(!(t.done||e.phase!=="build")){if(a.startsWith("b:")&&/^c\d$/.test(o))return e.picked=a.slice(2),this.act.bbPut(e,t,o.slice(1));if(/^t\d$/.test(a)){let i=e.built[+a.slice(1)];if(!(i!=null&&i.length))return;if(o==="tray")return i.pop(),e.picked=null,"step";if(/^c\d$/.test(o)&&o.slice(1)!==a.slice(1)){let n=e.built[+o.slice(1)];return n.length>=Rd?void 0:(n.push(i.pop()),"step")}}}},praise:()=>r("Same! You listened and built it.")};var ee="#2b2118",ns=(e,t="0 0 64 64",a="ms-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,is={brush:`<path d="M14 58L40 22" stroke="#c4874f" stroke-width="7" stroke-linecap="round"/><path d="M38 25L44 17" stroke="#9aa3ad" stroke-width="9"/><path d="M42 19Q48 6 56 4Q56 14 46 22Z" fill="#e0483b" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`,sponge:`<rect x="10" y="30" width="44" height="28" rx="7" fill="#f6d55c" stroke="${ee}" stroke-width="3"/><circle cx="22" cy="40" r="3" fill="#d9b43a"/><circle cx="36" cy="48" r="3.5" fill="#d9b43a"/><circle cx="44" cy="38" r="2.5" fill="#d9b43a"/><circle cx="18" cy="51" r="2" fill="#d9b43a"/>`,can:`<path d="M14 30H42V58H14Z" fill="#4f9e3a" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M42 40L58 24" stroke="#4f9e3a" stroke-width="6" stroke-linecap="round"/><path d="M54 20L62 28" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M18 30Q28 14 38 30" fill="none" stroke="${ee}" stroke-width="3"/>`,cup:`<path d="M18 30H44L41 58H21Z" fill="#fff" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M44 36Q54 38 50 48Q48 52 42 52" fill="none" stroke="${ee}" stroke-width="3"/><path d="M20 38H42" stroke="#7cc4e8" stroke-width="4"/>`},rs=(e,t="ms-pic")=>ns(is[e],"0 0 64 64",t),Vt={paint:{name:"Painting",missing:"brush",other:"sponge",missingWord:"the brush",otherWord:"the sponge",problem:"Time to paint! But the brush is missing.",ask:"Brush, please",use:"Use the sponge",doing:"paint",parts:[{id:"sun",word:"the sun",colour:"#f4c430"},{id:"house",word:"the house",colour:"#e0483b"},{id:"tree",word:"the tree",colour:"#4f9e3a"}],done:{ask:"You asked for the brush. Look at your brush strokes!",other:"You found another way. Look at your sponge prints!",help:"You asked for help, we found the brush together, and you painted it!",finish:"You said you are finished. That is fine: HELPER puts the paints away."}},water:{name:"Watering the plants",missing:"can",other:"cup",missingWord:"the watering can",otherWord:"a cup",problem:"Time to water the plants! But the watering can is missing.",ask:"Watering can, please",use:"Use a cup",doing:"water",parts:[{id:"red",word:"the first plant",colour:"#e0483b"},{id:"yellow",word:"the middle plant",colour:"#f4c430"},{id:"purple",word:"the last plant",colour:"#9061c2"}],done:{ask:"You asked for the watering can. The plants have flowers!",other:"You found another way: a cup works too. The plants have flowers!",help:"You asked for help, we found the watering can together, and the plants have flowers!",finish:"You said you are finished. That is fine: the plants can wait for later."}}};y(Vt,"*");var Xa={table:{word:"Under the table",pic:`<rect x="6" y="18" width="52" height="7" rx="2" fill="#b8865a" stroke="${ee}" stroke-width="2.5"/><path d="M12 25V58M52 25V58" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/><path d="M20 58H44" stroke="${ee}" stroke-width="2" stroke-dasharray="3 3"/>`},box:{word:"In the box",pic:`<path d="M8 26H56V58H8Z" fill="#d79a55" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M8 26L16 14H48L56 26" fill="#e7b277" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/>`},curtain:{word:"Behind the curtain",pic:`<path d="M8 6H56" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M10 6Q14 32 8 58H30Q26 32 30 6Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 6Q38 32 34 58H56Q50 32 54 6Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`}};y(Xa,"*");function zu(e,t,a){let o=t.colour;if(e==="paint"){let p={sun:`<circle cx="50" cy="52" r="30" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/><path d="M50 8V16M50 88V96M6 52H14M86 52H94M19 21L25 27M75 77L81 83M81 21L75 27M25 77L19 83" stroke="${ee}" stroke-width="3" stroke-linecap="round"/>`,house:`<path d="M24 50H76V90H24Z" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/><path d="M18 50L50 18L82 50Z" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="68" width="12" height="22" fill="#fff" stroke="${ee}" stroke-width="2.5"/>`,tree:`<rect x="44" y="62" width="12" height="30" fill="${a?"#8a5a2b55":"#fff"}" stroke="${ee}" stroke-width="3"/><circle cx="50" cy="40" r="26" fill="${a?o+"55":"#fff"}" stroke="${ee}" stroke-width="3"/>`}[t.id],h={sun:"M30 42Q50 30 70 42M26 54Q50 42 74 54M30 66Q50 56 70 66",house:"M30 58H70M30 70H42M58 70H70M30 82H42M58 82H70M34 44L50 28L66 44",tree:"M32 32Q50 22 68 32M28 44Q50 34 72 44M34 56Q50 48 66 56"}[t.id],f={sun:[[40,42],[60,42],[50,56],[38,62],[62,62]],house:[[34,60],[66,60],[34,78],[66,78],[50,38]],tree:[[38,32],[60,30],[50,44],[36,50],[64,50]]}[t.id],u=a==="brush"?`<path d="${h}" fill="none" stroke="${o}" stroke-width="7" stroke-linecap="round"/>`:a==="sponge"?f.map(([g,m])=>`<rect x="${g-7}" y="${m-6}" width="14" height="12" rx="3" fill="${o}"/><circle cx="${g-2}" cy="${m-1}" r="1.6" fill="#fff" opacity=".7"/><circle cx="${g+3}" cy="${m+2}" r="1.4" fill="#fff" opacity=".7"/>`).join(""):"";return ns(p+u,"0 0 100 100","ms-part-art")}let i=`<path d="M28 70H72L66 96H34Z" fill="#c4613f" stroke="${ee}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70H72" stroke="${ee}" stroke-width="3"/><ellipse cx="50" cy="71" rx="20" ry="3" fill="${a?"#3e2a1a":"#7a5236"}"/>`,n=`<path d="M50 70V58" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q40 54 38 60Q44 64 50 62ZM50 60Q60 52 62 58Q56 62 50 60Z" fill="#79b84a" stroke="${ee}" stroke-width="1.5"/>`,s=[0,72,144,216,288].map(p=>{let h=p*Math.PI/180;return`<circle cx="${(50+9*Math.sin(h)).toFixed(1)}" cy="${(26-9*Math.cos(h)).toFixed(1)}" r="7" fill="${t.colour}" stroke="${ee}" stroke-width="1.5"/>`}).join(""),d=`<path d="M50 70V30" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 56Q38 46 34 54Q42 60 50 56ZM50 48Q62 38 66 46Q58 52 50 48Z" fill="#79b84a" stroke="${ee}" stroke-width="1.5"/>${s}<circle cx="50" cy="26" r="5" fill="#f6d55c" stroke="${ee}" stroke-width="1.5"/>`,c=a==="can"?'<path d="M84 8Q70 30 62 68M90 12Q78 34 68 68" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-linecap="round" opacity=".9"/>':a==="cup"?'<path d="M58 54Q60 58 58 60Q56 58 58 54ZM66 48Q68 52 66 54Q64 52 66 48ZM62 62Q64 66 62 68Q60 66 62 62Z" fill="#7cc4e8"/><path d="M54 68Q60 64 66 68" fill="none" stroke="#7cc4e8" stroke-width="2.5"/>':"";return ns(i+(a?d:n)+c,"0 0 100 100","ms-part-art")}function cx(e){let t=Vt[e.scene],a=e.helper&&A.find(f=>f.id===e.helper),o=a?Q(a,"happy","","8-12").replace(/<svg viewBox="0 0 140 200" aria-hidden="true"/,'<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'):we({mood:e.how?"happy":"ok"}).replace('<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"','<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'),i=132,n=`<rect x="20" y="${i}" width="230" height="12" rx="4" fill="#b8865a" stroke="${ee}" stroke-width="3"/><path d="M34 144V206M236 144V206" stroke="#8f6a43" stroke-width="10" stroke-linecap="round"/>`,s=(f,u,g=44,m=!1)=>`<svg x="${u}" y="${i-g*58/64}" width="${g}" height="${g}" viewBox="0 0 64 64"${m?' opacity=".8"':""}>${m?is[f].replace(/stroke="#2b2118"/g,'stroke="#2b2118" stroke-dasharray="4 3"').replace(/fill="[^"]+"/g,'fill="none"'):is[f]}</svg>`,d;if(e.scene==="paint"){let f=["#f4c430","#e0483b","#4f9e3a"].map((g,m)=>`<path d="M${48+m*30} ${i-18}H${70+m*30}L${68+m*30} ${i}H${50+m*30}Z" fill="#fff" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${59+m*30}" cy="${i-18}" rx="11" ry="3" fill="${g}" stroke="${ee}" stroke-width="2"/>`).join(""),u=`<path d="M154 ${i-34}H180V${i}H154Z" fill="#dff0f7" stroke="${ee}" stroke-width="2.5"/>`;d=`<rect x="56" y="14" width="130" height="92" fill="#fff" stroke="${ee}" stroke-width="3"/><circle cx="62" cy="20" r="3" fill="#d1453b"/><circle cx="180" cy="20" r="3" fill="#d1453b"/>${f}${u}${e.tool?"":`<svg x="148" y="${i-70}" width="40" height="40" viewBox="0 0 64 64" opacity=".6">${is.brush.replace(/fill="[^"]+"/g,'fill="none"').replace(/stroke="(#[0-9a-f]+)"/g,'stroke="$1" stroke-dasharray="4 3"')}</svg>`}${e.tool==="sponge"?"":s("sponge",196,46)}`}else{let f=Vt.water.parts.map((u,g)=>`<svg x="${30+g*46}" y="${i-59.5}" width="62" height="62" viewBox="0 0 100 100">${zu("water",u,null).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`).join("");d=`<path d="M108 34V46Q108 54 116 54" fill="none" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="32" r="3" fill="${ee}"/>${e.tool?"":s("can",94,50,!0).replace(/ y="[^"]+"/,' y="46"')}${f}${e.tool==="cup"?"":s("cup",196,40)}`}let c=`<rect x="212" y="18" width="76" height="70" fill="#cfe6f2" stroke="#a88a63" stroke-width="4"/><path d="M250 18V88M212 53H288" stroke="#a88a63" stroke-width="3"/><path d="M204 12H296" stroke="${ee}" stroke-width="3" stroke-linecap="round"/><path d="M206 12Q210 50 204 96H226Q222 50 226 12Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2" stroke-linejoin="round"/><path d="M274 12Q278 50 274 96H294Q290 50 294 12Z" fill="#7a5fb0" stroke="${ee}" stroke-width="2" stroke-linejoin="round"/>`,p=`<path d="M256 176H296V200H256Z" fill="#d79a55" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/><path d="M256 176L262 168H290L296 176" fill="#e7b277" stroke="${ee}" stroke-width="2.5" stroke-linejoin="round"/>`;return`<svg viewBox="0 0 400 214" class="ms-room" aria-hidden="true"><rect width="400" height="214" fill="${a?"#eceff1":"#f6eedd"}"/><rect y="200" width="400" height="14" fill="#e3caa1"/><path d="M0 200H400" stroke="#cdb185" stroke-width="3"/>${c}${p}${n}${d}${o}</svg>`}var px={brush:I("brush"),can:I("watering can"),sponge:I("sponge"),cup:I("cup")},Pi=e=>r(px[e]||e),Oi=e=>{var t;return e.helper&&((t=A.find(a=>a.id===e.helper))==null?void 0:t.name)||r("Teddy")},Lu={id:"missing",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="40" height="32" fill="#fff" stroke="${ee}" stroke-width="3"/><circle cx="20" cy="22" r="7" fill="#f4c430" stroke="${ee}" stroke-width="2"/><path d="M30 40L44 26" stroke="${ee}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="48" cy="46" r="13" fill="#4f7fd1" stroke="${ee}" stroke-width="3"/><path d="M44 42Q44 37 48 37Q53 37 52 42Q51 45 48 46V49M48 53V54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){let d=z(t,a,e,o,i,n.bag),c=Vt[d]?d:"paint";n.bag.push(c);let p=T(i+o*41),h=t.child.calm||ne(t.child)==="3-5"?2:3,f=A.find(u=>u.name===s)||A.find(u=>u.id==="mia");return{target:c,scene:c,helper:ne(t.child)==="8-12"?f.id:"",parts:Vt[c].parts.slice(0,h).map(u=>u.id),phase:"choose",how:null,tool:null,held:!1,hidden:p.pick(Object.keys(Xa)),looked:[],done:[]}},say(e){let t=Vt[e.scene];if(e.phase==="choose")return r`${t.problem} What will you do?`;if(e.phase==="look")return r`${Oi(e)}: “Let’s look together. Where could it be?”`;let a=t.doing==="paint"?r("Paint the picture"):r("Water the plants"),o=Pi(e.tool);if(e.done.length||e.held)return t.doing==="paint"?r`${a}: tap the next part, or drag the ${o} there.`:r`${a}: tap the next plant, or drag the ${o} there.`;let i=e.how==="ask"?r`${Oi(e)}: “Here you are!” `:e.how==="help"?r("Found it! "):"";return t.doing==="paint"?r`${i}${a} with the ${o}: tap it, then tap a part.`:r`${i}${a} with the ${o}: tap it, then tap a plant.`},doneSay:e=>Vt[e.scene].done[e.how].replace("HELPER",Oi(e)),donePic:e=>e.how==="finish"?ga("finished"):rs(e.tool,"ms-done-pic"),how:e=>e.how,model(e){let t=Vt[e.scene];if(e.phase==="choose")return r`Any of these works: “${t.ask}”, ${t.use.toLowerCase()}, ask for help, or say you are finished.`;if(e.phase==="look")return r`Look ${Xa[e.hidden].word.toLowerCase()}.`;if(!e.held)return r`Tap the ${Pi(e.tool)} to pick it up.`;let a=t.parts.find(o=>e.parts.includes(o.id)&&!e.done.includes(o.id));return a?r`Now tap ${a.word}.`:""},cue(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return`[data-act="msLook"][data-arg="${e.hidden}"]`;if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:null},focus(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return'[data-act="msLook"]:not([disabled])';if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:'[data-act="msTool"]'},view(e){let t=Vt[e.scene],a=l`<div class="ms-room-box">
      <p class="visually-hidden">
        ${r`${t.problem} ${e.scene==="paint"?r("On the table: paint pots, an empty brush jar and a sponge. A blank sheet of paper is on the wall."):r("On the table: three plants in pots and a cup. The hook for the watering can is empty.")} ${Oi(e)} is standing by a box on the floor and a window with curtains.`}
      </p>
      ${b(cx(e))}
    </div>`;if(e.phase==="choose")return l`<div class="ms ms-choose">
        ${a}
        <div class="ms-choices" role="group" aria-label="${r`What will you do?`}">
          <button class="ms-choice ms-ask" data-act="msAsk">
            <span class="ms-bubble">${b(rs(t.missing))}</span><span>${t.ask}</span>
          </button>
          <button class="ms-choice ms-other" data-act="msOther">
            ${b(rs(t.other))}<span>${t.use}</span>
          </button>
          <button class="ms-choice ms-help" data-act="msHelp">
            ${ga("help")}<span>${r`Help, please`}</span>
          </button>
          <button class="ms-choice ms-finish" data-act="msFinish">
            ${ga("finished")}<span>${r`I’m finished`}</span>
          </button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="ms ms-look">
        ${a}
        <div class="ms-spots" role="group" aria-label="${r`Where could it be?`}">
          ${Object.entries(Xa).map(([i,n])=>{let s=e.looked.includes(i);return l`<button
              class="ms-spot ${s?"empty":""}"
              data-act="msLook"
              data-arg="${i}"
              ${s?l`disabled`:""}
            >
              ${b(ns(Xa[i].pic))}<span>${n.word}</span>${s?l`<small>${r`Not here`}</small>`:""}
            </button>`})}
        </div>
      </div>`;let o=Pi(e.tool);return l`<div class="ms ms-use ms-${e.scene}">
      <div class="ms-tray" role="group" aria-label="${r`Your ${o}`}">
        <button
          class="ms-tool ${e.held?"on":""}"
          data-act="msTool"
          data-drag="tool"
          aria-pressed="${e.held}"
          aria-label="${r`The ${o}`}"
        >
          ${b(rs(e.tool))}
        </button>
        ${e.how==="help"?l`<p class="ms-note">
              ${r`Found ${Xa[e.hidden].word.toLowerCase()}, together with ${Oi(e)}.`}
            </p>`:""}
      </div>
      <div
        class="ms-paper"
        role="group"
        aria-label="${t.doing==="paint"?r("The picture"):r("The plants")}"
      >
        ${t.parts.filter(i=>e.parts.includes(i.id)).map(i=>{let n=e.done.includes(i.id);return l`<button
              class="ms-part ${n?"done":""}"
              data-act="msUse"
              data-arg="${i.id}"
              data-drop="p:${i.id}"
              aria-label="${i.word}${n?t.doing==="paint"?r`: painted with the ${Pi(e.tool)}`:r(": watered, it has a flower"):""}"
            >
              ${b(zu(e.scene,i,n?e.tool:null))}
            </button>`})}
      </div>
    </div>`},act:{msAsk(e,t){if(!(t.done||e.phase!=="choose"))return e.how="ask",e.tool=Vt[e.scene].missing,e.phase="use","say"},msOther(e,t){if(!(t.done||e.phase!=="choose"))return e.how="other",e.tool=Vt[e.scene].other,e.phase="use","say"},msHelp(e,t){if(!(t.done||e.phase!=="choose"))return e.how="help",e.phase="look","say"},msFinish(e,t,a,o){if(!(t.done||e.phase!=="choose"))return e.how="finish",o&&(o.trials=Math.min(o.trials,o.done+1)),"right"},msLook(e,t,a){if(!(t.done||e.phase!=="look"||!Xa[a]||e.looked.includes(a)))return a!==e.hidden?(e.looked.push(a),t.sayNow=r`Not ${Xa[a].word.toLowerCase()}.`,"step"):(e.tool=Vt[e.scene].missing,e.phase="use","say")},msTool(e,t){if(!(t.done||e.phase!=="use"))return e.held=!e.held,"step"},msUse(e,t,a){if(!(t.done||e.phase!=="use"||!e.parts.includes(a)))return e.held?(e.done.includes(a)||e.done.push(a),e.done.length===e.parts.length?"right":"step"):(t.sayNow=r`Pick up the ${Pi(e.tool)} first.`,"step")}},drop(e,t,a,o){if(!(a!=="tool"||!o.startsWith("p:")||e.phase!=="use"))return e.held=!0,this.act.msUse(e,t,o.slice(2))},praise:()=>r("You solved it!")};var St="#2e3a3f",jo=e=>A.find(t=>t.id===e),Ue={cup:{one:"cup",many:"cups",art:`<path d="M-9 -20H9L7 0H-7Z" fill="#7cc4e8" stroke="${St}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -15Q16 -14 14 -8Q13 -5 8 -5" fill="none" stroke="${St}" stroke-width="2"/>`},plate:{one:"plate",many:"plates",art:`<ellipse cx="0" cy="-3" rx="16" ry="4" fill="#fff" stroke="${St}" stroke-width="2"/><ellipse cx="0" cy="-3.6" rx="8" ry="2" fill="none" stroke="#c9d6dc" stroke-width="1.5"/>`},spoon:{one:"spoon",many:"spoons",art:`<path d="M-15 -1.5H4" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><ellipse cx="10" cy="-2" rx="6" ry="2.6" fill="#c3cad1" stroke="${St}" stroke-width="1.5"/>`}};y(Ue,["one","many"]);var hx=(e,t="ec-thing-pic")=>`<svg viewBox="-20 -24 40 28" class="${t}" aria-hidden="true"><g>${Ue[e].art}</g></svg>`;function fx(e,t){let a=Math.min(t,6),o=Array.from({length:a},(i,n)=>`<g transform="translate(0 ${e==="cup"?-n*5:-n*4})">${Ue[e].art}</g>`).join("");return`<svg viewBox="-24 -${a*5+26} 48 ${a*5+30}" class="ec-stack-pic" aria-hidden="true"><path d="M-22 1H22" stroke="${St}" stroke-width="2.5" stroke-linecap="round"/>${o}</svg>`}function ju(e,t){let a=`<path d="M18 34Q18 22 30 22H70Q82 22 82 34V100H18Z" fill="#c98f5e" stroke="${St}" stroke-width="2.5"/><path d="M26 32H74" stroke="#a86f42" stroke-width="3"/>`,o=e?`<svg x="8" y="10" width="84" height="100" viewBox="14 0 112 133">${Q(jo(e),"happy").replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`:"",i=`<rect x="-2" y="96" width="104" height="10" fill="#e9c58f" stroke="${St}" stroke-width="2.5"/><rect x="-2" y="106" width="104" height="24" fill="#d2a46a" stroke="${St}" stroke-width="2.5"/>`,n=t?`<g transform="translate(50 103)">${Ue[t].art}</g>`:"";return`<svg viewBox="0 0 100 130" class="ec-seat-pic" aria-hidden="true">${a}${o}${i}${n}</svg>`}var ux=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="38" width="56" height="8" fill="#e9c58f" stroke="${St}" stroke-width="2.5"/><rect x="8" y="46" width="6" height="14" fill="#d2a46a" stroke="${St}" stroke-width="2"/><rect x="50" y="46" width="6" height="14" fill="#d2a46a" stroke="${St}" stroke-width="2"/><g transform="translate(16 40) scale(.7)">${Ue.cup.art}</g><g transform="translate(32 40) scale(.7)">${Ue.cup.art}</g><g transform="translate(48 40) scale(.7)">${Ue.cup.art}</g><circle cx="16" cy="18" r="7" fill="#f2c9a0" stroke="${St}" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#8d5a3b" stroke="${St}" stroke-width="2"/><circle cx="48" cy="18" r="7" fill="#f2c9a0" stroke="${St}" stroke-width="2"/></svg>`,Ir=(e,t)=>{var a;return((a=jo(e.seats[t]))==null?void 0:a.name)||r("Someone")},Hi=e=>e.seats.map((t,a)=>t?a:-1).filter(t=>t>=0),ss=e=>Hi(e).filter(t=>!e.given[t]),gx=e=>e.stack,Au={id:"enough",icon:ux,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=Ue[s]?s:"cup",c=T(i+o*59),p=E(t.child),h=(t.child.calm?2:2+p)+(o>1?1:0),f=c.shuffle(A.map(m=>m.id)),u=[...f.slice(0,h),null],g=o===0&&!n.watched;return n.watched=!0,{target:d,thing:d,step:p,seats:u,joiner:f[h],given:u.map(()=>!1),moves:[],demo:g?{seats:f.slice(h+1,h+3),given:[!1,!1]}:null,phase:g?"watch":p>=2?"count":"set",joined:!1,stack:p>=2?0:h+3,taken:0,held:!1,checked:!1}},say(e){let t=Ue[e.thing];return e.phase==="watch"?e.demo.given.every(Boolean)?r`Everyone at Teddy’s table has one ${t.one}. Now you set the next table.`:r`Watch Teddy: one ${t.one} for each person.`:e.phase==="count"?r`How many ${t.many} do we need? Count the people, then take that many.`:e.joined&&!e.given[e.seats.length-1]?r`${Ir(e,e.seats.length-1)} sat down. Does everyone still have one?`:r`Give each person one ${t.one}. Then check: does everyone have one?`},doneSay(e){let t=Hi(e).length,a=Ue[e.thing];return r`Everyone has one ${a.one}: ${t} people, ${t} ${a.many}.`},donePic:e=>hx(e.thing,"ec-done-pic"),model(e){let t=Ue[e.thing];if(e.phase==="watch")return r("Tap “Show me” and watch Teddy.");if(e.phase==="count")return r`Count the people: ${Hi(e).length}. Take ${Hi(e).length} ${t.many}.`;let a=ss(e);return a.length?r`${Ir(e,a[0])} still needs one ${t.one}.`:r("Everyone has one. Tap “Does everyone have one?”.")},cue(e){if(e.phase==="watch")return e.demo.given.every(Boolean)?'[data-act="ecNext"]':'[data-act="ecWatch"]';if(e.phase==="count")return`[data-act="ecCount"][data-arg="${Hi(e).length}"]`;let t=ss(e);return t.length&&!gx(e)?'[data-act="ecMore"]':t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},focus(e){if(e.phase==="watch")return'[data-act="ecWatch"]:not([disabled]), [data-act="ecNext"]';if(e.phase==="count")return'[data-act="ecCount"]';let t=ss(e);return t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},undo(e,t){if(t.done||e.phase!=="set")return null;let a=e.moves.filter(o=>e.given[o]).at(-1);return a===void 0?null:["ecTake",String(a)]},view(e,t){let a=Ue[e.thing];if(e.phase==="watch"){let n=e.demo.given.every(Boolean);return l`<div class="ec ec-watch">
        <div class="ec-row">
          <div class="ec-teddy" aria-hidden="true">${b(we({mood:"happy"}))}</div>
          <div class="ec-table ec-demo" role="group" aria-label="${r`Teddy’s table`}">
            ${e.demo.seats.map((s,d)=>l`<div
                  class="ec-seat"
                  role="img"
                  aria-label="${jo(s).name}${e.demo.given[d]?r`: has a ${a.one}`:""}"
                >
                  ${b(ju(s,e.demo.given[d]?e.thing:null))}<b>${jo(s).name}</b>
                </div>`)}
          </div>
        </div>
        ${n?l`<button class="big-btn go ec-next" data-act="ecNext">${r`Now my table`}</button>`:l`<button class="big-btn ec-show" data-act="ecWatch">${r`▶ Show me`}</button>`}
      </div>`}let o=e.seats.length-1,i=l`<div class="ec-table" role="group" aria-label="${r`The snack table`}">
      ${e.seats.map((n,s)=>{let d=e.given[s],c=n?`${jo(n).name}: ${d?r`has a ${a.one}`:r`no ${a.one} yet`}`:r("Empty chair: nobody is sitting here yet");return l`<button
          class="ec-seat ${n?"":"empty"} ${d?"has":""} ${s===o&&e.joined?"joined":""} ${t.wrongId===String(s)?"nope":""}"
          data-act="ecGive"
          data-arg="${s}"
          data-drop="seat:${s}"
          aria-label="${c}"
          ${e.phase==="count"?l`disabled`:""}
        >
          ${b(ju(n,d?e.thing:null))}<b>${n?jo(n).name:r("Empty chair")}</b>
        </button>`})}
    </div>`;return e.phase==="count"?l`<div class="ec ec-count">
        ${i}
        <div class="ec-numbers" role="group" aria-label="${r`How many ${a.many} to take?`}">
          ${[2,3,4,5,6,7].map(n=>l`<button class="ec-number" data-act="ecCount" data-arg="${n}">
                <b>${n}</b><span>${n===1?a.one:a.many}</span>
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
          ${ue(!e.stack,"card")}
        >
          ${b(fx(e.thing,e.stack))}<span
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
    </div>`},act:{ecWatch(e,t){if(e.phase!=="watch")return;let a=e.demo.given.indexOf(!1);if(!(a<0))return e.demo.given[a]=!0,t.sayNow=r`Teddy: “One ${Ue[e.thing].one} for ${jo(e.demo.seats[a]).name}.”`,"step"},ecNext(e,t){if(!(e.phase!=="watch"||!e.demo.given.every(Boolean)))return e.phase=e.step>=2?"count":"set","say"},ecCount(e,t,a){if(e.phase==="count")return e.stack=+a,e.taken=+a,e.phase="set",t.sayNow=r`You took ${a} ${Ue[e.thing].many}.`,"step"},ecPick(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.held=!e.held,"step"},ecGive(e,t,a){if(t.done||e.phase!=="set")return;let o=+a,i=Ue[e.thing];if(o in e.seats)return e.held=!1,e.seats[o]?e.given[o]?(t.sayNow=r`${Ir(e,o)} already has a ${i.one}.`,"miss"):e.stack?(e.stack--,e.given[o]=!0,e.moves.push(o),e.checked=!1,t.sayNow=r`One ${i.one} for ${Ir(e,o)}.`,"step"):(t.sayNow=r`The tray is empty.${e.step>=2?r(" Get one more from the cupboard."):""}`,"step"):(t.sayNow=r`Nobody is sitting there yet. A ${i.one} is for a person.`,"miss")},ecTake(e,t,a){if(t.done||e.phase!=="set")return;let o=+a;if(e.given[o])return e.given[o]=!1,e.stack++,e.moves=e.moves.filter(i=>i!==o),t.sayNow=r`The ${Ue[e.thing].one} goes back to the tray.`,"step"},ecMore(e,t){if(!(t.done||e.phase!=="set"))return e.stack++,t.sayNow=r`One more ${Ue[e.thing].one} from the cupboard.`,"step"},ecBack(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.stack--,e.held=!1,t.sayNow=r`One ${Ue[e.thing].one} goes back in the cupboard.`,"step"},ecCheck(e,t){if(t.done||e.phase!=="set")return;let a=Ue[e.thing],o=ss(e);if(o.length)return t.wrongId=String(o[0]),t.wrongSay=r`${Ir(e,o[0])}: “I still need a ${a.one}!”`,"wrong";if(!e.joined){let i=e.seats.length-1;return e.joined=!0,e.seats[i]=e.joiner,t.sayNow=r`Everyone has one. Look: ${Ir(e,i)} is coming to sit down!`,"step"}return e.step>=2&&e.stack?(t.sayNow=U(e.stack,"Everyone has one, and {n} {thing} is left in the tray. Put it back in the cupboard.","Everyone has one, and {n} {thing} are left in the tray. Put them back in the cupboard.",{thing:e.stack===1?a.one:a.many}),"step"):"right"}},drop(e,t,a,o){if(!(a!=="thing"||!o.startsWith("seat:")||e.phase!=="set"))return this.act.ecGive(e,t,o.slice(5))},praise:()=>r("Enough for everyone!")};var Zt={slide:{name:"At the playground",at:"at the playground",what:[["slide","went down the slide"],["ball","played ball"],["swing","went on the swing"],["sand","played in the sand"]],best:"What was the best bit?"},sandwich:{name:"Lunch",at:"at lunch",what:[["sandwich","ate a sandwich"],["apple","had an apple"],["ice-cream","had ice cream"],["🥤","spilled my drink"]],best:"What did you eat?"},bus:{name:"A bus ride",at:"on the bus",what:[["bus","waited for the bus"],["🎫","showed my ticket"],["🪟","looked out of the window"],["🔔","pressed the bell"]],best:"Where did you go?"},cake:{name:"A birthday party",at:"at a birthday party",what:[["cake","ate birthday cake"],["balloon","got a balloon"],["present","gave a present"],["🎶","sang Happy Birthday"]],best:"Whose birthday was it?"},paint:{name:"Art time",at:"at art time",what:[["paint","painted a picture"],["✂️","cut out shapes"],["🖍️","drew with crayons"],["🧽","cleaned up"]],best:"What did you make?"},book:{name:"Story time",at:"at story time",what:[["book","listened to a story"],["🐻","liked the bear in it"],["🔤","read some words"],["🙋","answered a question"]],best:"What was the story about?"},bicycle:{name:"A bike ride",at:"on a bike ride",what:[["bicycle","rode my bike"],["scooter","rode a scooter"],["🌳","went to the park"],["duck","saw some ducks"]],best:"Where did you ride?"},bucket:{name:"At the beach",at:"at the beach",what:[["bucket","built a sandcastle"],["shell","found a shell"],["🌊","splashed in the sea"],["ice-cream","had ice cream"]],best:"What did you find?"}};y(Zt,"*");var Pu=[["👩","Mum"],["👨","Dad"],["👵","Grandma"],["👴","Grandad"],["🧑‍🏫","my teacher"],["🧒","my friend"],["👧","my sister"],["👦","my brother"]];y(Pu,"*");var Ou=[["😊","it was fun"],["🥱","I was tired"],["😢","I felt sad"],["🩹","I got a plaster"],["🏠","we went home"],["🤗","we had a hug"]];y(Ou,"*");var Ao=["who","what","end"],ls={who:"Who was there?",what:"What happened?",end:"How did it end?"};y(ls,"*");var Vd=e=>e[0].toUpperCase()+e.slice(1),Yd=(e,t,a="")=>l`${b(N(e,"lg"))}<span class="md-words ${a}">${Vd(t)}</span>`,Iu=e=>lo(e)?M(e,{photo:!0,cls:"md-photo"}):b(N(e,"lg"));function Nr(e,t){let a=Zt[e.event];return t==="who"?r`I was ${a.at} with ${e.who[1]}.`:t==="what"?Le()?`I ${e.what[1]}.`:`${Vd(e.what[1])}.`:r`In the end, ${e.end[1]}.`}function Nu(e){let t=Zt[e.event];return e.step===0?{text:r("Was it fun?"),answers:[["👍","yes"],["👎","no"],["🤷",r("a bit")]]}:e.step===1?{text:t.best,answers:t.what.map(([a,o])=>[a,o])}:{text:r("Would you do it again?"),answers:[["👍",r("yes, again")],["👎",r("no thanks")],["🤔",r("maybe, with a change")]]}}var Cu='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="23.5" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="43" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="12.5" cy="22" r="4" fill="#f2c9a0" stroke="#2e3a3f" stroke-width="1.5"/><path d="M27 32L32 20L37 32Z" fill="#4f9e3a"/><path d="M47 25Q51.5 31 56 25" fill="none" stroke="#2e3a3f" stroke-width="2"/><path d="M12 44H52Q56 44 56 48V54Q56 58 52 58H26L18 62V58H12Q8 58 8 54V48Q8 44 12 44Z" fill="#e9e2fb" stroke="#2e3a3f" stroke-width="2.5"/></svg>',Hu={id:"myday",icon:Cu,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n,friend:s}){var g;let d=T(i+o*67),c=E(t.child),p=z(t,a,e,o,i,n.bag),h=((g=a==null?void 0:a.targets)!=null&&g.length?a.targets:e.targets).filter(m=>Zt[m]);n.bag.push(p);let f=[p,...d.shuffle(h.filter(m=>m!==p))].filter(m=>Zt[m]).slice(0,t.child.calm?2:4),u=d.pick(A.filter(m=>m.id!==(s==null?void 0:s.id)));return{target:null,step:c,events:f,parts:c===0||t.child.calm?["who","what"]:Ao,phase:"event",event:null,who:null,what:null,end:null,told:0,listener:u.id,answer:null,people:d.shuffle(Pu).slice(0,4),ends:d.shuffle(Ou).slice(0,4)}},say(e){if(e.phase==="event")return r("Tell me about your day! What happened? Choose something real.");if(Ao.includes(e.phase))return r`${ls[e.phase]} Choose a picture.`;if(e.phase==="tell")return e.told?r("Tell the next part: point to the next picture."):r("Now tell the whole story. Point to each picture as you tell it.");let t=A.find(a=>a.id===e.listener);return r`${t.name} was not there. ${t.name} asks: “${Nu(e).text}”`},doneSay(e){let t=A.find(o=>o.id===e.listener),a=e.answer&&e.answer!=="own"?`${Vd(e.answer)}! `:"";return r`${t.name}: “${a}Thank you for telling me about your day.”`},donePic:()=>Cu,model(e){return e.phase==="event"?r("Choose what happened today, like the playground or lunch."):e.phase==="who"?r`Who was there? For example: “${e.people[0][1]}”.`:e.phase==="what"?r("What happened? Choose one picture."):e.phase==="end"?r("How did it end? Choose one picture."):e.phase==="tell"?r`Point to picture ${e.told+1} and tell it: “${Nr(e,e.parts[e.told])}”`:r("Answer with a picture, or in your own way.")},cue(e){return e.phase==="event"?'[data-act="mdEvent"]':Ao.includes(e.phase)?'[data-act="mdPick"]':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},focus(e){return e.phase==="event"?'[data-act="mdEvent"]':Ao.includes(e.phase)?'[data-act="mdPick"]:not([disabled])':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},undo(e,t){return t.done?null:(Ao.includes(e.phase)||e.phase==="tell")&&e.parts.filter(o=>e[o]).length?["mdBack"]:null},view(e,t){if(e.phase==="event")return l`<div class="md md-event">
        <div class="md-cards" role="group" aria-label="${r`What happened today?`}">
          ${e.events.map(d=>l`<button class="md-card md-event-card" data-act="mdEvent" data-arg="${d}">
                ${Iu(d)}<span class="md-words">${Zt[d].name}</span>
              </button>`)}
        </div>
      </div>`;let a=Zt[e.event],o=l`<ol class="md-strip" aria-label="${r`Your story: ${a.name}`}">
      ${e.parts.map((d,c)=>{let p=e[d],h=e.phase===d,f=e.phase==="tell",u=p?Yd(p[0],d==="who"?r`with ${p[1]}`:p[1]):l`<span class="md-ask">${ls[d]}</span>`;return l`<li
          class="md-slot ${p?"full":""} ${h?"now":""} ${f&&c<e.told?"told":""}"
        >
          <span class="md-num" aria-hidden="true">${c+1}</span>
          ${f?l`<button
                class="md-tell ${t.wrongId===String(c)?"nope":""}"
                data-act="mdTell"
                data-arg="${c}"
                aria-label="${r`Part ${c+1}: ${Nr(e,d)}${c<e.told?r(" (told)"):""}`}"
              >
                ${u}${ve(c<e.told)}
              </button>`:l`<span class="md-slot-in">${u}</span>`}
        </li>`})}
    </ol>`,i=l`<p class="md-where">${Iu(e.event)}<b>${a.name}</b></p>`;if(Ao.includes(e.phase)){let d=e.phase==="who"?e.people:e.phase==="what"?a.what:e.ends,c=e[e.phase];return l`<div class="md md-build">
        <div class="md-top">${i}${o}</div>
        <div class="md-cards" role="group" aria-label="${ls[e.phase]}">
          ${d.map(([p,h])=>l`<button
                class="md-card"
                data-act="mdPick"
                data-arg="${h}"
                ${ue((c==null?void 0:c[1])===h,"card")}
              >
                ${Yd(p,h)}${ve((c==null?void 0:c[1])===h)}
              </button>`)}
        </div>
      </div>`}if(e.phase==="tell")return l`<div class="md md-telling">
        <div class="md-top">${i}${o}</div>
        ${e.told?l`<p class="md-said" aria-live="polite">
              ${e.parts.slice(0,e.told).map(d=>Nr(e,d)).join(" ")}
            </p>`:""}
      </div>`;let n=A.find(d=>d.id===e.listener),s=Nu(e);return l`<div class="md md-question">
      <div class="md-top">${o}</div>
      <div class="md-listener">
        <span class="md-face" aria-hidden="true">${b(Q(n,"surprised"))}</span>
        <p class="md-bubble"><b>${n.name}</b> ${r`wasn’t there. “${s.text}”`}</p>
      </div>
      <div class="md-cards md-answers" role="group" aria-label="${r`Your answer`}">
        ${s.answers.map(([d,c])=>l`<button class="md-card" data-act="mdAnswer" data-arg="${c}">
              ${Yd(d,c)}
            </button>`)}
        <button class="md-card md-own" data-act="mdAnswer" data-arg="own">
          ${b(N("💬","lg"))}<span class="md-words">${r`Answered in my own way`}</span>
        </button>
      </div>
    </div>`},act:{mdEvent(e,t,a){if(!(e.phase!=="event"||!Zt[a]))return e.event=a,e.target=a,e.phase=e.parts[0],"say"},mdPick(e,t,a){if(!Ao.includes(e.phase))return;let o=e.phase==="who"?e.people:e.phase==="what"?Zt[e.event].what:e.ends,i=o.find(s=>s[1]===a);if(!i)return;e[e.phase]=i;let n=e.parts[e.parts.indexOf(e.phase)+1];return t.sayNow=Nr(e,e.phase),e.phase=n||"tell","step"},mdBack(e,t){let a=e.parts.filter(i=>e[i]),o=a[a.length-1];if(o)return e[o]=null,e.told=0,e.phase=o,"say"},mdTell(e,t,a){if(e.phase==="tell")return a=+a,a<e.told?(t.sayNow=Nr(e,e.parts[a]),"step"):a!==e.told?(t.wrongId=String(a),t.sayNow=e.told?r("Tell the next part first."):r("Start with picture 1."),"miss"):(t.sayNow=Nr(e,e.parts[a]),e.told++,e.told===e.parts.length&&(e.phase="question"),"step")},mdAnswer(e,t,a){if(e.phase==="question")return e.answer=a,"right"}},praise:()=>r("Thank you for telling me!")};var na={hello:{words:"Hello time",pic:"👋",place:"classroom",noun:"hello time"},book:{words:"Choose a book",pic:"book",place:"library",noun:"time to choose a book"},snack:{words:"Snack",pic:"apple",place:"classroom",noun:"snack"},music:{words:"Music",pic:"drum",place:"hall",noun:"music"},pe:{words:"PE",pic:"🤸",place:"hall",noun:"PE"},outside:{words:"Play outside",pic:"ball",place:"playground",noun:"outside play"},lunch:{words:"Lunch",pic:"sandwich",place:"dining",noun:"lunch"},paint:{words:"Painting",pic:"paint",place:"classroom",noun:"painting"},blocks:{words:"Building",pic:"building-block",place:"classroom",noun:"building"},draw:{words:"Drawing",pic:"crayon",place:"classroom",noun:"drawing"},puzzle:{words:"Puzzles",pic:"🧩",place:"classroom",noun:"puzzles"}};y(na,"*");var Zd=["hello","book","snack","music","pe","outside","lunch"],Bi=["paint","blocks","draw","puzzle"],Fe={classroom:{name:"Classroom",the:"the classroom",pic:"🏫"},library:{name:"Library",the:"the library",pic:"📚"},hall:{name:"Hall",the:"the hall",pic:"🏛️"},playground:{name:"Playground",the:"the playground",pic:"slide"},dining:{name:"Dining room",the:"the dining room",pic:"🍽️"}};y(Fe,"*");var mx=Object.keys(Fe),gt={library:{name:"Library closed",sign:"📚",news:"The library is closed today.",type:"place",acts:["book"],to:"classroom",closed:["library","Closed today"],with:["rain","music","swap","picnic","show"]},rain:{name:"Rainy day",sign:"🌧️",news:"It is raining, so we play in the hall.",type:"place",acts:["outside"],to:"hall",closed:["playground","Too wet today"],with:["library","music","swap"]},show:{name:"Hall ready for a show",sign:"🎭",news:"The hall is ready for the school show, so PE is in the playground.",type:"place",acts:["pe"],to:"playground",closed:["hall","Busy today"],with:["library","picnic"]},picnic:{name:"Picnic lunch outside",sign:"☀️",news:"It is sunny: lunch is a picnic in the playground.",type:"place",acts:["lunch"],to:"playground",closed:null,with:["library","show","music","swap"]},swap:{name:"PE and snack swap",sign:"🔄",news:"PE and snack swap places today.",type:"order",acts:["pe","snack"],with:["library","rain","picnic","music"]},music:{name:"No music today",sign:"🎵",news:"The music teacher is away, so there is no music today.",type:"choice",acts:["music"],with:["library","rain","picnic","swap"]}};y(gt,"*");var He=e=>na[e].words,Ot=e=>na[e].noun,Eu=(e,t)=>e.a===t.a&&e.place===t.place,Wu=e=>Object.fromEntries(e.ids.map(t=>gt[t].closed).filter(Boolean)),ds=(e,t)=>e.today.find(a=>a.a===t),Ud=(e,t)=>e.today[t].off?!!e.mine[t].chosen:Eu(e.mine[t],e.today[t]),Ru=e=>e.today.map((t,a)=>a).filter(t=>!Ud(e,t)),cs=e=>e.mine.findIndex(t=>t.off&&!t.chosen),bx=e=>Array.from({length:e.nOpts},(t,a)=>Bi[(e.optAt+a)%Bi.length]);function wx(e,t){let a=e.today[t],o=e.usual[t];return a.off?r`${He(a.a)}: not today.`:a.a!==o.a?r`${He(a.a)} is number ${t+1} today.`:r`${He(a.a)} is in ${Fe[a.place].the} today, not ${Fe[o.place].the}.`}function Wi(e){if(e.phase==="spot"){let n=e.changed.find(s=>!e.found.includes(s));return{sel:`[data-act="cpSpot"][data-arg="${n}"]`,i:n}}let t=Ru(e)[0];if(t===void 0)return null;let a=e.today[t];if(a.off)return e.mine[t].off?{sel:'[data-act="cpOpt"]',i:t,say:r`Choose something to do instead of ${Ot(a.a)}.`}:e.held===t?{sel:'[data-act="cpOff"]',i:t,say:r`No ${Ot(a.a)} today: it goes in “Not today”.`}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:r`No ${Ot(a.a)} today: it goes in “Not today”.`};let o=e.mine.findIndex(n=>n.a===a.a);if(o!==t){let n=r`${He(a.a)} is number ${t+1} today.`;return e.held===o?{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:n}:{sel:`[data-act="cpCard"][data-arg="${o}"]`,i:t,say:n}}let i=r`${He(a.a)} is in ${Fe[a.place].the} today.`;return e.held===t?{sel:`[data-act="cpRoom"][data-arg="${a.place}"]`,i:t,say:i,room:a.place}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:i,room:a.place}}function Gd(e,t){return e.held=null,Ru(e).length?"step":(e.phase="done","right")}function ps(e){e.history.push(e.mine.map(t=>({...t})))}var Bu='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="36" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><path d="M11 18H23M11 30H23M11 42H23" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><path d="M41 18H53M41 42H53" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><rect x="39" y="25" width="16" height="10" rx="3" fill="#ffd08a" stroke="#c46a1b" stroke-width="2"/><path d="M27 30H37" stroke="#c46a1b" stroke-width="2.5" stroke-dasharray="3 2"/></svg>',Qu={id:"changeplan",icon:Bu,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=T(i+o*71),d=E(t.child),c=t.child.calm,p=z(t,a,e,o,i,n.bag);n.bag.push(p),gt[p]||(p="library");let h=[p];d===2&&!c&&h.push(s.pick(gt[p].with));let f=h.map(_=>{var ke;return(ke=gt[_].closed)==null?void 0:ke[0]}).filter(Boolean),u=[...new Set(h.flatMap(_=>gt[_].acts))],g=Math.max(u.length+1,c?3:[3,4,5][d]),m=s.shuffle(Zd.filter(_=>!u.includes(_)&&!f.includes(na[_].place))),S=[...u,...m.slice(0,g-u.length)].sort((_,ke)=>Zd.indexOf(_)-Zd.indexOf(ke)).map(_=>({a:_,place:na[_].place})),j=S.map(_=>({..._}));for(let _ of h){let ke=gt[_];if(ke.type==="place")ds({today:j},ke.acts[0]).place=ke.to;else if(ke.type==="choice")ds({today:j},ke.acts[0]).off=!0;else{let Ie=j.findIndex(ie=>ie.a===ke.acts[0]),Mt=j.findIndex(ie=>ie.a===ke.acts[1]);[j[Ie],j[Mt]]=[j[Mt],j[Ie]]}}let be=j.map((_,ke)=>_.off||!Eu(_,S[ke])?ke:-1).filter(_=>_>=0);return{target:p,step:d,ids:h,usual:S,today:j,mine:S.map(_=>({..._})),changed:be,found:[],same:[],phase:"spot",held:null,history:[],optAt:s.int(Bi.length),nOpts:d===2?3:2,hint:null}},say(e){if(e.phase==="spot"){let t=e.changed.length-e.found.length;return e.found.length?r`Find what else changed: ${t} more.`:r`Something is different today. Look at your plan and the teacher’s board. Tap what changed.`}return cs(e)>=0?r("What would you like to do instead? Choose one."):r("Change your plan to match today. Move each card that changed.")},doneSay(e){let t=e.ids.map(a=>{let o=gt[a];if(o.type==="place")return r`${He(o.acts[0])} is in ${Fe[o.to].the}.`;if(o.type==="order")return r`${He(o.acts[0])} and ${Ot(o.acts[1])} swapped.`;let i=e.mine.find(n=>n.was===o.acts[0]);return r`You chose ${Ot((i==null?void 0:i.a)||"paint")} instead of ${Ot(o.acts[0])}.`});return r`Your plan matches today. ${t.join(" ")} Everything else is the same.`},donePic:()=>Bu,model(e){if(e.phase==="spot"){let a=Wi(e).i;return r`Look at row ${a+1}. Your plan says ${He(e.usual[a].a)} in ${Fe[e.usual[a].place].the}; the teacher’s board is different.`}let t=Wi(e);return t?r`${t.say} Move the card.`:""},cue:e=>{var t;return((t=Wi(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},focus:e=>{var t;return((t=Wi(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},undo(e,t){return t.done||e.phase!=="fix"?null:e.held!==null?["cpCard",String(e.held)]:e.history.length?["cpUndo"]:null},other(e,t){return!t.done&&e.phase==="fix"&&cs(e)>=0?["cpOther"]:null},view(e,t){let a=e.phase!=="spot",o=Wu(e),i=m=>l`${b(N(na[m.a].pic))}<span class="cp-words"
          ><b>${He(m.a)}</b
          ><small>${b(N(Fe[m.place].pic))}<span>${Fe[m.place].name}</span></small></span
        >`,n=l`<div class="cp-news" role="note" aria-label="${r`What is different today`}">
      ${e.ids.map(m=>l`<p>
            ${b(N(gt[m].sign))}<span class="cp-long">${gt[m].news}</span
            ><span class="cp-short">${gt[m].name}</span>
          </p>`)}
    </div>`,s=(m,w)=>{if(m.off&&!m.chosen)return l`<span class="cp-card cp-gap" data-drop="slot:${w}">
          ${b(N("❔"))}<span class="cp-words"
            ><b>${r`Choose instead`}</b><small>${r`Instead of ${Ot(m.a)}`}</small></span
          >
        </span>`;let S=a&&e.changed.includes(w)?Ud(e,w)?"cp-ok":"cp-todo":"";return!a||m.chosen?l`<span class="cp-card ${S}">${i(m)}</span>`:l`<button
        class="cp-card ${S} ${e.held===w?"held":""}"
        data-act="cpCard"
        data-arg="${w}"
        data-drag="card:${w}"
        data-drop="slot:${w}"
        aria-pressed="${e.held===w?"true":"false"}"
        aria-label="${r`My plan, ${w+1}: ${He(m.a)}, ${Fe[m.place].name}${S==="cp-todo"?r(" (to change)"):""}`}"
      >
        ${i(m)}
      </button>`},d=(m,w,S,j)=>{let be=m.off?l`${b(N(na[m.a].pic))}<span class="cp-words"
              ><b><s>${He(m.a)}</s></b
              ><small>${r`Not today`}</small></span
            >`:i(m),_=`cp-card ${m.off?"cp-off":""} ${S?"cp-found":""}`;return a?l`<span class="${_}">${be}</span>`:l`<button
        class="${_} ${t.wrongId==="s"+w?"nope":""}"
        data-act="cpSpot"
        data-arg="${w}"
        aria-label="${r`Today, ${w+1}: ${m.off?He(m.a)+r(", not today"):He(m.a)+", "+Fe[m.place].name}${S?r(" (changed)"):j?r(" (same)"):""}`}"
      >
        ${be}
      </button>`},c=l`<div class="cp-boards">
      <div class="cp-heads" aria-hidden="true">
        <b>${a?r("My plan"):r("My plan (usual)")}</b><span></span
        ><b>${r`Today (teacher’s board)`}</b>
      </div>
      <ol class="cp-rows">
        ${e.today.map((m,w)=>{let S=e.found.includes(w)||a&&e.changed.includes(w),j=e.same.includes(w)||a&&!e.changed.includes(w),be=S?a&&Ud(e,w)?l`<span class="cp-mark cp-done"><i aria-hidden="true">✓</i>${r`Changed`}</span>`:l`<span class="cp-mark cp-changed"><i aria-hidden="true">≠</i>${r`Changed`}</span>`:j?l`<span class="cp-mark cp-same"><i aria-hidden="true">=</i>${r`Same`}</span>`:l`<span class="cp-mark"><i aria-hidden="true">?</i></span>`;return l`<li class="cp-row">
            ${s(e.mine[w],w)}${be}${d(m,w,S,j)}
          </li>`})}
      </ol>
    </div>`,p=mx.filter(m=>e.usual.some(w=>w.place===m)||e.today.some(w=>w.place===m)||o[m]),h=cs(e),f=a?l`<div class="cp-places" role="group" aria-label="${r`Places`}">
          ${p.map(m=>l`<button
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
        </div>`:"",u=h>=0?l`<div
            class="cp-instead"
            role="group"
            aria-label="${r`Instead of ${Ot(e.mine[h].a)}, choose`}"
          >
            ${bx(e).map(m=>l`<button class="cp-opt" data-act="cpOpt" data-arg="${m}" data-drag="opt:${m}">
                  ${b(N(na[m].pic))}<span>${He(m)}</span>
                </button>`)}
          </div>`:"",g=l`<div class="cp-talk" role="group" aria-label="${r`Say`}">
      <button class="cp-say" data-act="cpAsk">
        ${b(N("🙋"))}<span>${a?r("Where do I go?"):r("What changed?")}</span>
      </button>
      <button class="cp-say" data-act="pause">
        ${b(ga("break"))}<span>${r`I need a minute`}</span>
      </button>
    </div>`;return l`<div class="cp ${a?"cp-fix":"cp-spot"}">
      <div class="cp-head">${n}${g}</div>
      ${c}${e.phase!=="fix"?"":h>=0?u:f}
    </div>`},act:{cpSpot(e,t,a){if(e.phase==="spot"&&(a=+a,!(e.found.includes(a)||e.same.includes(a))))return e.changed.includes(a)?(e.found.push(a),t.sayNow=wx(e,a),e.found.length===e.changed.length&&(e.phase="fix",t.sayNow+=r(" Everything else is the same. Now change your plan.")),"step"):(e.same.push(a),t.wrongId="s"+a,t.sayNow=r`${He(e.today[a].a)} is the same as usual.`,"miss")},cpCard(e,t,a){if(e.phase!=="fix")return;a=+a;let o=e.mine[a];if(!o||o.off||o.chosen)return;if(e.held===a)return e.held=null,"say";let i=e.held;return i!==null&&(e.mine[i].a===e.today[a].a||o.a===e.today[i].a)?(ps(e),[e.mine[i],e.mine[a]]=[e.mine[a],e.mine[i]],t.sayNow=r`${He(e.mine[a].a)} is number ${a+1} now.`,Gd(e,t)):(e.held=a,t.sayNow=r`${He(o.a)}: where does it go today?`,"step")},cpRoom(e,t,a){if(e.phase!=="fix"||!Fe[a])return;if(e.held===null)return t.sayNow=r("First choose a card on your plan."),"step";let o=e.mine[e.held],i=ds(e,o.a),n=Wu(e);return t.wrongId="r"+a,!i||i.off?(t.wrongSay=r`No ${Ot(o.a)} today. It goes in “Not today”.`,"wrong"):n[a]?(t.wrongSay=r`${Fe[a].name}: ${n[a].toLowerCase()}. We still have ${Ot(o.a)}, somewhere else.`,"wrong"):a!==i.place?(t.wrongSay=i.place===na[o.a].place?r`${He(o.a)} is the same as usual: in ${Fe[i.place].the}.`:r`Look at the teacher’s board: where does “${He(o.a)}” go today?`,"wrong"):(t.wrongId=null,o.place===a?(t.sayNow=r`${He(o.a)} stays in ${Fe[a].the}: the same as usual.`,e.held=null,"step"):(ps(e),o.place=a,e.hint=null,t.sayNow=r`${He(o.a)} is in ${Fe[a].the} today.`,Gd(e,t)))},cpOff(e,t){if(e.phase!=="fix")return;if(e.held===null)return t.sayNow=r("First choose a card on your plan."),"step";let a=e.mine[e.held],o=ds(e,a.a);return o!=null&&o.off?(ps(e),a.off=!0,e.held=null,t.sayNow=r`No ${Ot(a.a)} today. What would you like to do instead?`,"step"):(t.wrongId="off",t.wrongSay=r`We still have ${Ot(a.a)} today.${o&&o.place!==na[a.a].place?r` It is in ${Fe[o.place].the}.`:""}`,"wrong")},cpOpt(e,t,a){let o=cs(e);if(!(e.phase!=="fix"||o<0||!Bi.includes(a)))return ps(e),e.mine[o]={a,place:na[a].place,chosen:!0,off:!0,was:e.mine[o].a},t.sayNow=r`${He(a)} instead of ${Ot(e.mine[o].was)}.`,Gd(e,t)},cpOther(e){return e.optAt=(e.optAt+e.nOpts)%Bi.length,"say"},cpUndo(e){if(e.history.length)return e.mine=e.history.pop(),e.held=null,"say"},cpAsk(e,t){if(e.phase==="spot")return t.sayNow=e.ids.map(o=>gt[o].news).join(" "),"step";let a=Wi(e);if(a)return e.hint=a.room||null,t.sayNow=a.say,"step"}},drop(e,t,a,o){var n,s;if(e.phase!=="fix")return;if(a.startsWith("opt:"))return o.startsWith("slot:")?this.act.cpOpt(e,t,a.slice(4)):void 0;if(!a.startsWith("card:"))return;let i=+a.slice(5);if(!((n=e.mine[i])!=null&&n.off||(s=e.mine[i])!=null&&s.chosen)){if(o.startsWith("slot:")){let d=+o.slice(5);return d===i?void 0:(e.held=i,this.act.cpCard(e,t,d))}if(e.held=i,o.startsWith("room:"))return this.act.cpRoom(e,t,o.slice(5));if(o==="off")return this.act.cpOff(e,t)}},praise:()=>r("Your plan is ready!")};var O=206,Zu=.9,mt={map:[.08,.15,.92,.85],mat:[.09,.28,.9,.76],hat:[.08,.22,.92,.78],net:[.14,.13,.86,.84],cap:[.16,.15,.92,.71],cup:[.09,.2,.93,.88],pen:[.23,.1,.71,.76],pin:[.15,.15,.84,.89],bin:[.2,.12,.8,.89],fan:[.18,.08,.81,.9],can:[.26,.13,.73,.91],pan:[.09,.3,.94,.81],log:[.12,.18,.88,.82],rug:[.07,.26,.9,.81],mug:[.21,.22,.94,.84],box:[.16,.15,.84,.8],bed:[.09,.24,.9,.92],bus:[.1,.28,.9,.84],tub:[.1,.25,.9,.86],jam:[.25,.18,.74,.84],lid:[.08,.29,.91,.73],pot:[.07,.19,.93,.83],lamp:[.18,.22,.81,.92],tent:[.08,.17,.95,.86],drum:[.08,.2,.8,.86],flag:[.2,.06,.87,.91],puppy:[.21,.17,.85,.92],sailboat:[.1,.12,.91,.81],signpost:[.13,.14,.85,.9],key:[.34,.14,.88,.72],stove:[.08,.23,.89,.86],toast:[.13,.14,.87,.78],cloud:[.08,.17,.94,.76],sun:[.06,.06,.93,.93],moon:[.12,.1,.73,.88],spoon:[.28,.07,.65,.91]},Ht=(e,t,a,o,i="")=>`<image href="${ha(e)}" x="${+t.toFixed(1)}" y="${+a.toFixed(1)}" width="${o}" height="${o}"${i}/>`,lt=(e,t,a,o,i="")=>{let n=mt[e];return Ht(e,t-(n[0]+n[2])/2*o,a-n[3]*o,o,i)},Ut=(e,t,a,o,i="")=>{let n=mt[e];return Ht(e,t-(n[0]+n[2])/2*o,a-(n[1]+n[3])/2*o,o,i)},xx=(e,t,a,o)=>{let i=mt[e],n=t-(1-(i[0]+i[2])/2)*o;return`<g transform="translate(${+(2*n+o).toFixed(1)} 0) scale(-1 1)">${Ht(e,n,a-i[3]*o,o)}</g>`},Gt=(e,t,a,o,i="")=>`<text x="${t}" y="${+(a-o*.1).toFixed(1)}" font-size="${o}" text-anchor="middle"${i}>${e}</text>`;function ge(e,t,a=""){let[o,i,n]=e==="r"?[100,116,106]:[40,24,34],s=e==="r"?t:-t;return`<g transform="rotate(${s} ${o} 104)">${a?`<g transform="rotate(${-s} ${n} 138)">${a}</g>`:""}<path d="M${o} 104Q${i} 122 ${n} 138" fill="none" stroke="${yt}" stroke-width="13" stroke-linecap="round"/></g>`}function _d(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],i=o+(e==="r"?t:-t)*Math.PI/180;return[a+34.5*Math.cos(i),104+34.5*Math.sin(i)]}function me(e,{lift:t=0,arms:a,holding:o="",wear:i="",legs:n,mood:s="happy",k:d=Zu}={}){let c=O-t-190*d;return{svg:we({mood:s,arms:a,holding:o,wear:i,legs:n}).replace('<svg viewBox="0 0 140 200" class="teddy"',`<svg x="${+e.toFixed(1)}" y="${+c.toFixed(1)}" width="${+(140*d).toFixed(1)}" height="${+(200*d).toFixed(1)}" overflow="visible" viewBox="0 0 140 200" class="teddy"`),p:(h,f)=>[e+h*d,c+f*d]}}var ce=(e="#e4efd9")=>`<rect x="0" y="${O}" width="300" height="${220-O}" fill="${e}"/><path d="M0 ${O}H300" stroke="#c6d9b6" stroke-width="2"/>`,Kd=(e,t,a,o,i=0)=>`<g transform="rotate(${i} ${e+a/2} ${t+o/2})"><rect x="${e}" y="${t}" width="${a}" height="${o}" rx="2" fill="#fff" stroke="${q}" stroke-width="2"/><text x="${e+a/2}" y="${t+o*.68}" font-size="${o*.55}" font-weight="900" text-anchor="middle" fill="#e2675b">?</text></g>`,Pa=(e,t="#8fb7d6")=>e.map(a=>`<path d="${a}" fill="none" stroke="${t}" stroke-width="3" stroke-linecap="round"/>`).join(""),hs=(e,t=O+7)=>e.map(a=>`<ellipse cx="${a}" cy="${t}" rx="4" ry="2.4" fill="#8a6a4a" opacity=".55"/>`).join(""),qu=(e,t)=>`<g fill="#5b6f9a" font-weight="900"><text x="${e}" y="${t}" font-size="16">z</text><text x="${e+12}" y="${t-14}" font-size="20">z</text><text x="${e+26}" y="${t-32}" font-size="24">Z</text></g>`,Fu=(e,t)=>Pa([`M${e-8} ${t}q-5 -8 0 -16t0 -16`,`M${e+4} ${t-2}q-5 -8 0 -16t0 -16`],"#b9c3c9"),Du=(e,t,a,o)=>{let i=mt.pot,n=e-(i[0]+i[2])/2*a,s=t-i[3]*a,d=s+.36*a;return`<clipPath id="${o}"><rect x="${n}" y="${d}" width="${a}" height="${a}"/></clipPath>${Ht("pot",n,s,a,` clip-path="url(#${o})"`)}`},Xd=(e,t)=>lt("stove",e,O,t),Jd=e=>O-(mt.stove[3]-mt.stove[1])*e+3,yx=`<rect x="45" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${q}" stroke-width="2.5"/><rect x="71" y="170" width="24" height="22" rx="7" fill="#6b4a2f" stroke="${q}" stroke-width="2.5"/>`,kx=`<ellipse cx="54" cy="164" rx="14" ry="11" fill="${yt}" stroke="${q}" stroke-width="2.5"/><ellipse cx="86" cy="164" rx="14" ry="11" fill="${yt}" stroke="${q}" stroke-width="2.5"/><ellipse cx="54" cy="166" rx="7" ry="5" fill="#efd2b0"/><ellipse cx="86" cy="166" rx="7" ry="5" fill="#efd2b0"/>`,Yu=Ut("sun",38,36,52),Vu=(e,t,a=22)=>{let o=a*.9,i=a/22;return`<circle cx="${e-o}" cy="${t-o}" r="${9*i}" fill="${yt}" stroke="${q}" stroke-width="2"/><circle cx="${e+o}" cy="${t-o}" r="${9*i}" fill="${yt}" stroke="${q}" stroke-width="2"/><circle cx="${e}" cy="${t}" r="${a}" fill="${yt}" stroke="${q}" stroke-width="2"/><ellipse cx="${e}" cy="${t+8*i}" rx="${11*i}" ry="${8*i}" fill="#efd2b0"/><path d="M${e-12*i} ${t-4*i}q${4*i} ${4*i} ${8*i} 0M${e+4*i} ${t-4*i}q${4*i} ${4*i} ${8*i} 0" fill="none" stroke="${q}" stroke-width="2" stroke-linecap="round"/><path d="M${e-3*i} ${t+4*i}h${6*i}l${-3*i} ${3*i}z" fill="${q}"/>`},Gu={map(){let e=me(150,{arms:ge("l",59)+ge("r",59),holding:Ut("map",70,122,56)});return`${ce()}<path d="M40 ${O+8}H140" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M48 ${O+2}l-12 6l12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${lt("signpost",70,O,92)}${e.svg}`},mat(){let e=me(88,{lift:12,wear:yx});return`${ce("#efe6d6")}${hs([24,44,64,84],O+6).replace(/#8a6a4a/g,"#6b4a2f")}${lt("mat",151,O+6,124)}${e.svg}`},hat(){let e=me(110,{wear:Ht("hat",24,-34,92)});return`${ce()}${Yu}${e.svg}`},hut(){let e=me(160);return`${ce()}${Ut("cloud",238,34,70)}${Ut("sun",210,46,40)}<ellipse cx="40" cy="${O+8}" rx="22" ry="4" fill="#9cc7e6"/><ellipse cx="270" cy="${O+9}" rx="18" ry="3.5" fill="#9cc7e6"/>${Gt("🛖",82,O,118)}${e.svg}`},net(){let[e,t]=[106,138],a=`${Ut("net",e,t-18,66)}${Kd(e-10,t-34,22,28,12)}`,o=me(70,{arms:ge("l",0)+ge("r",-150,a)});return`${ce()}${Pa(["M262 70q-14 -4 -28 0","M268 92q-14 -4 -28 0"],"#b9c3c9")}${o.svg}`},nut(){let e=me(20);return`${ce()}<path d="M232 ${O+8}H292" stroke="#c9a46a" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/><path d="M284 ${O+2}l12 6l-12 6" fill="none" stroke="#c9a46a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${Gt("🐿️",196,O,66)}${Gt("🥜",150,O,20)}${e.svg}`},cap(){let e=me(96,{wear:Ht("cap",35,-20,84)});return`${ce()}${Yu}${lt("signpost",252,O,86)}${e.svg}`},cup(){let e=me(110,{arms:ge("l",0)+ge("r",140,Ut("cup",98,134,44,' transform="rotate(-16 98 134)"'))});return`${ce()}${e.svg}`},pup(){let e=me(20);return`${ce()}${hs([150,166,182,198,214])}${lt("puppy",248,O,76)}${Pa(["M214 150q-6 -3 -12 0","M216 160q-6 -3 -12 0"],"#9aa5ab")}${e.svg}`},pen(){let e=`<rect x="44" y="102" width="34" height="42" rx="3" fill="#fff" stroke="${q}" stroke-width="2"/><path d="M50 114H72M50 122H70M50 130H64" stroke="#5b6f9a" stroke-width="2.5" stroke-linecap="round"/>`,t=me(110,{arms:ge("l",59)+ge("r",59),holding:e+Ht("pen",64,106,30,' transform="rotate(10 79 121)"')});return`${ce()}${t.svg}`},pin(){let e=me(62,{arms:ge("l",0)+ge("r",-95)});return`${ce()}<path d="M196 160V${O}M256 160V${O}" stroke="#8f6a43" stroke-width="7" stroke-linecap="round"/><rect x="180" y="86" width="92" height="76" rx="6" fill="#d9a86c" stroke="${q}" stroke-width="2.5"/>${Kd(204,102,40,50,-4)}${Ut("pin",226,104,30,' transform="rotate(-30 226 104)"')}${e.svg}`},bin(){let e=me(94,{arms:ge("l",0)+ge("r",-62)}),[t,a]=e.p(..._d("r",-62));return`${ce()}${lt("bin",236,O,84)}<circle cx="${t+14}" cy="${a+6}" r="7" fill="#f4f1ea" stroke="${q}" stroke-width="2"/><path d="M${t+9} ${a+3}l6 3M${t+12} ${a+9}l5 -4" stroke="#9aa5ab" stroke-width="1.5"/>${Pa([`M${t+14} ${a+16}v8`,`M${t+20} ${a+14}v6`],"#9aa5ab")}${e.svg}`},fan(){let e=me(48);return`${ce()}${lt("fan",240,O,96)}${Pa(["M206 112q-16 -8 -32 0t-32 0","M206 132q-16 -8 -32 0t-32 0","M206 152q-16 -8 -32 0"])}${e.svg}`},can(){let e=`<ellipse cx="70" cy="107" rx="9" ry="3" fill="#e07a3a" stroke="${q}" stroke-width="1.5"/><circle cx="66" cy="106" r="1.6" fill="#b85a26"/><circle cx="73" cy="107" r="1.6" fill="#b85a26"/><ellipse cx="81" cy="98" rx="9" ry="3" fill="#cfd6da" stroke="${q}" stroke-width="1.5" transform="rotate(-50 81 98)"/>`,t=me(110,{arms:ge("l",59)+ge("r",59),holding:Ht("can",50,100,40)+e});return`${ce()}${t.svg}`},pan(){let t=Jd(92),a=me(46,{arms:ge("l",0)+ge("r",-92)}),[o,i]=a.p(..._d("r",-92)),n=xx("pan",206,t,80),s=d=>`<ellipse cx="${d}" cy="${t-14}" rx="11" ry="5" fill="#fff" stroke="#e6dccb" stroke-width="1.5"/><circle cx="${d}" cy="${t-15}" r="4" fill="#f2b632"/>`;return`${ce()}${Xd(206,92)}${n}${s(204)}${s(226)}${a.svg}<circle cx="${o}" cy="${i}" r="1" fill="none"/>`},van(){let e=me(4);return`${ce("#e3e3de")}<path d="M262 120V${O}" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/>${Kd(244,96,36,44,4)}${Gt("🚐",176,O,110)}${e.svg}`},log(){let o=O-12,i=[150+(.31-.5)*74*2.6,o],n=[150+(.8-.5)*74*2.6,o-(.82-.68)*74],s=Math.atan2(o-n[1],n[0]-i[0]),[d,c]=[150-i[0],-(.82-.24)*74],p=[i[0]+d*Math.cos(s)-c*Math.sin(s),o+d*Math.sin(s)+c*Math.cos(s)],h=me(p[0]-70*.75,{lift:O-p[1],k:.75}),f=+(s*180/Math.PI).toFixed(2),[u,g]=[i[0]+10,n[0]-10].map(w=>+w.toFixed(1)),m=`<path d="M0 ${o}H${u}L${u+5} 220H0Z" fill="#e4efd9"/><path d="M300 ${o}H${g}L${g-5} 220H300Z" fill="#e4efd9"/><path d="M0 ${o}H${u}M300 ${o}H${g}" stroke="#c6d9b6" stroke-width="2"/><path d="M${u} ${o}L${u+5} 220M${g} ${o}L${g-5} 220" stroke="#b9a27a" stroke-width="3"/>`;return`<rect x="0" y="${O-2}" width="300" height="${222-O}" fill="#8fc3e6"/><path d="M${u+18} ${O+6}q7 -4 14 0t14 0t14 0" fill="none" stroke="#fff" stroke-width="2"/>${m}<g transform="rotate(${f} ${i[0].toFixed(1)} ${o}) translate(150 0) scale(${2.6} 1) translate(-150 0)">${lt("log",150,o,74)}</g>${h.svg}`},dog(){let e=me(16);return`${ce()}${hs([150,168,186])}${Gt("🐕",236,O,84)}${Pa(["M196 168q-6 -3 -12 0","M198 178q-6 -3 -12 0"],"#9aa5ab")}${e.svg}`},rug(){let e=me(88,{legs:kx,lift:-6-15*Zu});return`${ce("#efe6d6")}${lt("rug",151,O+8,150)}${e.svg}`},mug(){let e=me(110,{arms:ge("l",0)+ge("r",140,Ut("mug",100,134,44,' transform="rotate(-12 100 134)"'))}),[t,a]=e.p(92,62);return`${ce()}${e.svg}${Fu(t,a)}`},box(){let t=mt.box,a=O-(t[3]-t[1])*84,o=a+.45*(O-a),i=me(70,{arms:ge("l",0)+ge("r",-28,Ut("key",106,138,26))});return`${ce()}${lt("box",232,O,84)}<path d="M224 ${o-4}v-6a8 8 0 0 1 16 0v6" fill="none" stroke="${q}" stroke-width="3"/><rect x="220" y="${o-4}" width="24" height="18" rx="3" fill="#f2c53d" stroke="${q}" stroke-width="2.5"/>${i.svg}`},fox(){let e=(a,o)=>`<path d="M${a} ${O}V${O-70*o}" stroke="#7a5a3a" stroke-width="${12*o}"/><circle cx="${a}" cy="${O-92*o}" r="${34*o}" fill="#4f7d52"/>`,t=me(24);return`<rect width="300" height="220" fill="#dfe8df"/>${ce("#cfdcc8")}${e(180,1)}${e(276,1.2)}${Gt("🦊",206,O-4,48)}${hs([160,176,192])}${t.svg}`},bed(){let t=150-(mt.bed[0]+mt.bed[2])/2*168,a=O+4-mt.bed[3]*168,o=a+.36*168,i=150,n=Vu(i,o),s=`<path d="M${t+.12*168} ${o+14}H${t+.87*168}V${o+26}H${t+.12*168}Z" fill="#d7ecf8" stroke="${q}" stroke-width="2"/>`;return`<rect width="300" height="220" fill="#e6e8f3"/>${ce("#d9d3e6")}${Ut("moon",36,34,40)}${Ht("bed",t,a,168)}${n}${s}${qu(i+30,o-20)}`},bus(){let t=130-(mt.bus[0]+mt.bus[2])/2*170,a=O+4-mt.bus[3]*170,o=t+.18*170,i=a+.33*170,n=.11*170,s=.12*170,d=`<clipPath id="wd-bus-win"><rect x="${o}" y="${i}" width="${n}" height="${s}"/></clipPath><g clip-path="url(#wd-bus-win)"><circle cx="${o+n/2}" cy="${i+s*.7}" r="${n*.42}" fill="${yt}" stroke="${q}" stroke-width="1.5"/><circle cx="${o+n/2-3}" cy="${i+s*.6}" r="1.4" fill="${q}"/><circle cx="${o+n/2+3}" cy="${i+s*.6}" r="1.4" fill="${q}"/></g>`;return`${ce("#e3e3de")}${Pa(["M20 140h30","M10 160h36","M24 180h26"],"#c3c9cc")}${Ht("bus",t,a,170)}${d}`},tub(){let t=`<rect x="96" y="128" width="22" height="15" rx="4" fill="#f6d55c" stroke="${q}" stroke-width="2"/>`,a=me(44,{arms:ge("l",0)+ge("r",-45,t)}),o=[[150,134],[160,126],[214,128],[226,136],[206,120]].map(([i,n])=>`<circle cx="${i}" cy="${n}" r="6" fill="#fff" stroke="#9cc7e6" stroke-width="2"/>`).join("");return`${ce()}${Gt("🐕",190,O-36,74)}${lt("tub",190,O,116)}${o}${a.svg}`},jam(){let e=`${Ht("toast",48,100,44)}<rect x="60" y="110" width="20" height="16" rx="4" fill="#c8384a" opacity=".9"/>`,t=me(104,{arms:ge("l",59)+ge("r",59),holding:e});return`${ce()}${lt("jam",252,O,56)}${t.svg}`},lid(){let t=Jd(92),a=78,o=t-(mt.pot[3]-.36)*a,i=me(30);return`${ce()}${Xd(206,92)}${Du(206,t,a,"wd-pot-lid")}${lt("lid",206,o+3,66)}${i.svg}`},pot(){let t=Jd(92),a=78,o=t-(mt.pot[3]-.36)*a,i=me(40,{arms:ge("l",0)+ge("r",-80)}),[n,s]=i.p(..._d("r",-80));return`${ce()}${Xd(206,92)}${Du(206,t,a,"wd-pot")}<ellipse cx="206" cy="${o+2}" rx="${.36*a}" ry="5" fill="#e88c3a" stroke="${q}" stroke-width="1.5"/>${Ht("spoon",n-8,s-6,44,` transform="rotate(-60 ${n} ${s})"`)}${Fu(206,o-6)}${i.svg}`},lamp(){let e=me(60);return`<rect width="300" height="220" fill="#4a4540"/><defs><radialGradient id="wd-glow"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><circle cx="200" cy="130" r="130" fill="url(#wd-glow)"/>${ce("#6d655b")}<ellipse cx="214" cy="${O-8}" rx="34" ry="16" fill="#8e8a84" stroke="${q}" stroke-width="2"/>${lt("lamp",214,O-22,70)}${e.svg}`},tent(){let t=`<clipPath id="wd-tent-door"><path d="M141 138L115 202H171Z"/></clipPath><g clip-path="url(#wd-tent-door)"><ellipse cx="142" cy="196" rx="20" ry="6" fill="#fff4d8"/>${Vu(141,182,13)}<path d="M112 202Q141 190 172 202Z" fill="#e2675b" stroke="${q}" stroke-width="1.5"/></g>`;return`<rect width="300" height="220" fill="#2f3b63"/>${ce("#3e5b45")}${Ut("moon",46,40,46)}<g fill="#fff"><circle cx="110" cy="30" r="2"/><circle cx="190" cy="22" r="2"/><circle cx="250" cy="48" r="2"/><circle cx="150" cy="56" r="1.6"/></g>${lt("tent",150,O+2,160)}${t}${qu(196,112).replace("#5b6f9a","#fff")}`},drum(){let e=me(40,{arms:ge("l",59)+ge("r",59),holding:Ut("drum",70,124,52)});return`${ce()}<text x="180" y="96" font-size="26" font-weight="900" fill="#e2675b">BOOM!</text>${Gt("🐰",230,O,46)}${Gt("🐥",272,O,34)}${Pa(["M206 150h-14","M210 170h-16","M258 180h-10"],"#9aa5ab")}${e.svg}`},flag(){let e=Ht("flag",90,85.52000000000001,64),t=me(20,{arms:ge("l",0)+ge("r",-150,e)});return`${ce()}<rect x="170" y="${O-2}" width="130" height="${222-O}" fill="#8fc3e6"/>${lt("sailboat",244,O+8,90)}${t.svg}`},nest(){let e=me(40,{arms:ge("l",-150)+ge("r",-150)});return`${ce()}<path d="M250 ${O}V40" stroke="#7a5a3a" stroke-width="16"/><path d="M250 110L176 104" stroke="#7a5a3a" stroke-width="8" stroke-linecap="round"/><circle cx="250" cy="44" r="40" fill="#7fb36a"/>${Gt("🪺",196,106,44)}${e.svg}`},frog(){let e=(a,o=26)=>`<ellipse cx="${a}" cy="${O-2}" rx="${o}" ry="8" fill="#a3a7a8" stroke="${q}" stroke-width="2"/>`,t=me(-4,{lift:6});return`${ce()}<rect x="40" y="${O-8}" width="260" height="${228-O}" fill="#8fc3e6"/>${e(60,36)}${e(150)}${e(212)}${e(268)}${Gt("🐸",268,O-6,40)}${t.svg}`},crab(){let e=me(10);return`${ce()}<path d="M150 ${O-30}Q170 ${O-20} 196 ${O-22}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M216 ${O-24}Q244 ${O-26} 268 ${O-40}" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/><path d="M268 ${O-40}V${O}M150 ${O-30}V${O}" stroke="#8f6a43" stroke-width="7"/>${Gt("🦀",206,O,40)}${Pa(["M196 140l8 8","M216 140l-8 8"],"#e2675b")}${e.svg}`}};function Uu(e,t=""){let a=Gu[e];return a?`<svg class="actor wd-scene" viewBox="0 0 300 220" role="img" aria-label="${t}"><rect width="300" height="220" fill="#f3f7ee"/>${a()}</svg>`:null}var w7=Object.keys(Gu);var Pr={a:["apple","🐜"],b:["bus","bed","🍌"],c:["cup","cap","🐄"],d:["duck","drum","🦕"],e:["egg","🐘"],f:["fan","flag","🐟"],g:["gate","🦍"],h:["hat","🐴","🏠"],i:["ink","🦎"],j:["jam","🧃"],k:["kite","🦘"],l:["lemon","lamp","🦁"],m:["mug","map","🐒"],n:["net","👃","🍜"],o:["🐙","🦦"],p:["pen","pan","🐷"],r:["rug","🌈","🤖"],s:["sun","🧦","🐍"],t:["tent","tub","🐯"],u:["umbrella","🦄"],v:["🚐","🎻"],w:["🕸️","🍉"]},$x={"🐜":"ant","🐘":"elephant","🦍":"gorilla","🐴":"horse","🦎":"lizard","🧃":"juice","🦘":"kangaroo","👃":"nose","🐙":"octopus","🦦":"otter","🌈":"rainbow","🧦":"sock","🦄":"unicorn","🚐":"van","🎻":"violin","🕸️":"web","🍉":"watermelon","🍌":"banana","🐄":"cow","🦕":"dinosaur","🐟":"fish","🏠":"house","🦁":"lion","🐒":"monkey","🍜":"noodles","🐷":"pig","🤖":"robot","🐍":"snake","🐯":"tiger"},Cr=e=>$x[e]||e,_t={map:["map","The path splits in two. Which way now?","reads the map and finds the way"],mat:["mat","Muddy boots! We can’t go inside like this.","wipes his boots on the mat"],hat:["hat","The sun is so hot!","puts on the hat and keeps cool"],hut:["🛖","Rain is coming!","shelters in the hut until the rain stops"],net:["net","The clue blew away on the wind!","catches the clue with the net"],nut:["🥜","A squirrel knows the way, but it is hungry.","gives the squirrel a nut, and it shows the way"],cap:["cap","The sun is in my eyes. I can’t read the sign!","puts on the cap and reads the sign"],cup:["cup","I’m so thirsty!","drinks some water from the cup"],pup:["puppy","We lost the trail. Who can sniff it out?","follows the pup, who sniffs out the trail"],pen:["pen","Quick, a clue! I must write it down.","writes the clue down with the pen"],pin:["pin","The clue keeps falling off the board.","pins the clue to the board"],bin:["bin","There is rubbish all over the path.","puts the rubbish in the bin"],fan:["fan","It is too hot to think!","cools down with the fan"],can:["can","I’m hungry. Lunch is in here somewhere.","opens the can of beans for lunch"],pan:["pan","I need to cook these eggs.","cooks the eggs in the pan"],van:["🚐","The next clue is far away.","drives the van to the next clue"],log:["log","A stream is in the way!","walks across the stream on the log"],dog:["🐕","Which way did the thief go?","follows the dog, who sniffs out the way"],rug:["rug","My feet are so cold on the floor.","sits on the warm rug"],mug:["mug","Brr! A hot drink would help.","drinks hot cocoa from the mug"],box:["box","Where can I keep the clues safe?","locks the clues in the box"],fox:["🦊","Who knows the way through the dark wood?","follows the fox through the wood"],bed:["bed","I’m so sleepy after all that.","goes to sleep in the bed"],bus:["bus","The clue is in town, far away.","takes the bus to town"],tub:["tub","The dog is all muddy!","washes the dog in the tub"],jam:["jam","This toast is so dry.","spreads jam on the toast"],lid:["lid","The pot is bubbling over!","puts the lid on the pot"],pot:["pot","Time to make some soup.","makes soup in the pot"],lamp:["lamp","The cave is so dark!","lights up the cave with the lamp"],tent:["tent","It is night. Where can I sleep?","sleeps in the tent"],drum:["drum","My friends are far away. How can they hear me?","bangs the drum, and his friends come"],flag:["flag","A boat is going past. How can they see me?","waves the flag, and the boat stops"],nest:["🪺","An egg fell out of the tree!","puts the egg back in the nest"],frog:["🐸","The pond is too wide to jump.","follows the frog across the stepping stones"],crab:["🦀","The rope is tied in a tight knot.","asks the crab to snip the rope with its claw"]},Ju=[["map","mat","hat","hut"],["net","nut","hut"],["cap","cup","pup"],["pen","pin","bin"],["fan","can","pan","van"],["log","dog"],["rug","mug"],["box","fox"],["pot"],["bed"],["jam"],["tub"],["lid"],["bus"]],eg=[["nest"],["lamp"],["tent"],["drum"],["flag"],["frog"],["crab"]],vx=[...Ju,...eg].map(e=>e[0]).filter((e,t,a)=>a.indexOf(e)===t),Tx=(e,t)=>[...t?eg:[],...Ju].find(a=>a[0]===e)||[e],ec=(e,t)=>[...e].every(a=>t.includes(a)&&Pr[a]),_u=e=>Object.keys(_t).filter(t=>t!==e&&t.length===e.length&&[...t].filter((a,o)=>a!==e[o]).length===1);function Sx(e,t){return Pr[e].find(a=>!t.includes(a))||Pr[e][Pr[e].length-1]}var Mx='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="24" y="34" width="16" height="18" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="44" y="34" width="16" height="18" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="26" cy="18" r="11" fill="#e8f4fb" stroke="#2e3a3f" stroke-width="3"/><path d="M34 26L44 34" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M8 58H56" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round" marker-end=""/><path d="M50 54L56 58L50 62" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',tg={id:"worddetective",icon:Mx,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=T(i+o*53),d=E(t.child),c=t.child.taught||[],p=t.child.calm,h=null,f,u=n.case,g=u&&u.list[u.at+1];g&&ec(g,c)?(h=u.list[u.at],f=g,u.at++):(f=z(t,a,e,o,i,n.bag),_t[f]||(f=vx.find(ie=>ec(ie,c))||Object.keys(_t).find(ie=>ec(ie,c))||"map"),n.bag.push(f),n.case={list:Tx(f,d===2),at:0});let m=[...f],w=Object.keys(_t).filter(ie=>ie!==f&&!_u(f).includes(ie)),S=[f,...s.shuffle(_u(f)),...s.shuffle(w)].slice(0,p?2:3),j=[...S,...S.map(ie=>_t[ie][0])],be=m.map(ie=>Sx(ie,j)),_=h?m.filter((ie,Te)=>ie!==h[Te]):m,ke=s.shuffle(c.filter(ie=>Pr[ie]&&!m.includes(ie))).slice(0,p?0:[1,2,3][d]),Ie=s.shuffle([..._,...ke]).map((ie,Te)=>({l:ie,k:Te})),Mt=h?[...h].map(ie=>({l:ie,k:null})):m.map(()=>null);return{target:f,step:d,prev:h,letters:m,keys:be,tiles:Ie,slots:Mt,changed:h?m.findIndex((ie,Te)=>ie!==h[Te]):-1,sel:null,placed:[],phase:"build",read:0,things:s.shuffle(S),buildWrong:0,meaningWrong:0,buildHelp:0,useHelp:0,given:null}},say(e){return e.phase==="build"?e.prev?r`New clue! One sound changed. Find the letter that does not match its picture, and change it.`:r`Teddy’s clue is in code. Each picture starts with a sound. Find its letter.`:e.phase==="read"?e.read<e.letters.length?r("Read it: touch each letter and say its sound."):r("Now slide along the arrow and say the word."):r`Teddy says: “${_t[e.target][1]}” The note says what will help. Give it to Teddy.`},doneSay:e=>r`Teddy ${_t[e.target][2]}!`,donePic:e=>N(_t[e.target][0],"lg"),marks:e=>({b:e.buildWrong||e.buildHelp?0:1,m:e.meaningWrong||e.useHelp?0:1}),model(e){if(e.phase==="build"){let t=ag(e);return t<0?"":e.slots[t]?r`This picture changed: ${Cr(e.keys[t])}. Take out its letter.`:r`${Cr(e.keys[t])} starts with ${e.letters[t]}. Find the letter ${e.letters[t]}.`}return e.phase==="read"?e.read<e.letters.length?r`Touch ${e.letters[e.read]} and say its sound.`:r`Slide along the arrow: ${e.letters.join("-")}, ${e.target}.`:r`The note says “${e.target}”. Give Teddy the ${e.target}.`},cue:e=>Ku(e),focus:e=>Ku(e),undo(e,t){if(t.done||e.phase!=="build"||!e.placed.length)return null;let a=e.placed[e.placed.length-1];return["wdSlot",String(e.slots.findIndex(o=>(o==null?void 0:o.k)===a))]},view(e,t){let a=e.letters.map((n,s)=>{let d=e.slots[s],c=e.step===0&&e.prev&&s===e.changed&&d&&d.l!==n;return e.phase!=="build"?l`<li class="wd-box">
          <span class="wd-key">${b(N(e.keys[s]))}</span>
          ${e.phase==="read"?l`<button
                class="wd-letter ${s<e.read?"said":""} ${t.wrongId==="r"+s?"nope":""}"
                data-act="wdSound"
                data-arg="${s}"
                aria-label="${r`Letter ${n}${s<e.read?r(" (said)"):""}`}"
              >
                ${n}<i class="wd-dot" aria-hidden="true"></i>
              </button>`:l`<span class="wd-letter said">${n}</span>`}
        </li>`:l`<li class="wd-box">
        <span class="wd-key ${c?"wd-new":""}">${b(N(e.keys[s]))}</span>
        <button
          class="wd-slot ${d?"full":""} ${e.sel===s?"sel":""} ${t.wrongId==="s"+s?"nope":""}"
          data-act="wdSlot"
          data-arg="${s}"
          data-drop="slot:${s}"
          aria-label="${r`Sound ${s+1}: the first sound in ${Cr(e.keys[s])}${d?r(", letter ")+d.l:r(", empty")}`}"
        >
          ${d?d.l:""}
        </button>
      </li>`}),o=l`<ol class="wd-code" aria-label="${r`The clue`}">
      ${a}
    </ol>`;if(e.phase==="build")return l`<div class="wd wd-build">
        ${o}
        <div class="wd-tiles" role="group" aria-label="${r`Letter tiles`}">
          ${e.tiles.map(n=>l`<button
                class="wd-tile ${t.wrongId==="t"+n.k?"nope":""}"
                data-act="wdTile"
                data-arg="${n.k}"
                data-drag="tile:${n.k}"
                ${ue(e.placed.includes(n.k),"gap")}
                aria-label="${r`Letter ${n.l}`}"
              >
                ${n.l}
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
              ${b(Uu(i,r`Teddy ${_t[i][2]}`))}
            </div>`:l`<div class="wd-teddy" data-drop="teddy">${b(we({mood:"ok"}))}</div>`}
        <div class="wd-talk">
          <p class="wd-need">“${_t[e.target][1]}”</p>
          <p class="wd-note" aria-label="${r`The note says ${e.target}`}">${e.target}</p>
        </div>
      </div>
      <div class="wd-things" role="group" aria-label="${r`Things to give Teddy`}">
        ${e.things.map(n=>l`<button
              class="wd-thing ${t.wrongId==="g"+n?"nope":""}"
              data-act="wdGive"
              data-arg="${n}"
              data-drag="thing:${n}"
              ${ue(i===n,"card")}
              aria-label="${n}"
            >
              ${b(N(_t[n][0],"lg"))}${ve(i===n)}
            </button>`)}
      </div>
    </div>`},act:{wdTile(e,t,a){if(e.phase!=="build")return;let o=e.tiles[+a];if(!o||e.placed.includes(o.k))return;let i=e.sel!==null&&!e.slots[e.sel]?e.sel:e.slots.findIndex(n=>!n);return i<0?(t.sayNow=r("Every box has a letter. Tap the one whose picture changed to take it out."),"step"):Xu(e,t,o,i)},wdSlot(e,t,a){if(e.phase!=="build")return;a=+a;let o=e.slots[a];return o?o.l===e.letters[a]&&o.k===null?(t.wrongId="s"+a,t.wrongSay=r`${Cr(e.keys[a])} starts with ${o.l}: that sound did not change.`,e.buildWrong++,"wrong"):(e.slots[a]=null,o.k!==null&&(e.placed=e.placed.filter(i=>i!==o.k)),e.sel=a,t.sayNow=o.k===null?r`Out comes ${o.l}. Which letter now?`:null,"step"):(e.sel=e.sel===a?null:a,"step")},wdSound(e,t,a){if(e.phase==="read")return a=+a,a<e.read?(t.sayNow=e.letters[a],"step"):a!==e.read?(t.wrongId="r"+a,t.sayNow=r("Start at the left, and go one by one."),"miss"):(e.read++,t.sayNow=e.letters[a],"step")},wdBlend(e,t){if(e.phase==="read")return e.read<e.letters.length?(t.sayNow=r("First touch each letter and say its sound."),"step"):(e.phase="use",t.level=t.start||0,t.sayNow=`${e.letters.join("-")}: ${e.target}!`,"step")},wdGive(e,t,a){if(!(e.phase!=="use"||!_t[a]))return a!==e.target?(e.meaningWrong++,t.wrongId="g"+a,t.wrongSay=r`That is a ${a}. The note says “${e.target}”.`,"wrong"):(e.given=a,e.useHelp=t.level||0,"right")}},drop(e,t,a,o){if(a.startsWith("tile:")&&o.startsWith("slot:")){if(e.phase!=="build")return;let i=e.tiles[+a.slice(5)],n=+o.slice(5);return!i||e.placed.includes(i.k)?void 0:e.slots[n]?(t.sayNow=r("That box has a letter. Take it out first."),"step"):Xu(e,t,i,n)}if(a.startsWith("thing:")&&o==="teddy")return this.act.wdGive(e,t,a.slice(6))},praise:()=>r("Case solved!")};function Ku(e){var t;if(e.phase==="build"){let a=ag(e);return a<0?null:e.slots[a]?`[data-act="wdSlot"][data-arg="${a}"]`:`[data-act="wdTile"][data-arg="${(t=e.tiles.find(i=>i.l===e.letters[a]&&!e.placed.includes(i.k)))==null?void 0:t.k}"]`}return e.phase==="read"?e.read<e.letters.length?`[data-act="wdSound"][data-arg="${e.read}"]`:'[data-act="wdBlend"]':`[data-act="wdGive"][data-arg="${e.target}"]`}function ag(e){let t=e.slots.findIndex((a,o)=>a&&a.l!==e.letters[o]);return t>=0?t:e.slots.findIndex(a=>!a)}function Xu(e,t,a,o){return a.l!==e.letters[o]?(e.buildWrong++,t.wrongId="t"+a.k,t.wrongSay=r`That is ${a.l}, like ${Cr(Pr[a.l][0])}. Listen: ${Cr(e.keys[o])}.`,"wrong"):(e.slots[o]={l:a.l,k:a.k},e.placed.push(a.k),e.sel=null,e.slots.every((i,n)=>i&&i.l===e.letters[n])&&(e.phase="read",e.buildHelp=t.level||0,t.level=t.start||0,t.sayNow=r("You built the word! Now read it.")),"step")}var tc={music:{name:"Music class",thing:"drum",busy:"Music class is very loud today.",goal:"play the drum",finish:"Play one soft beat on the drum.",finished:"Boom! One soft beat. Teddy played the drum.",act:"Play the drum"},puzzle:{name:"The big puzzle",thing:"jigsaw-puzzle",piece:"puzzle-piece",busy:"The puzzle is long and tricky.",goal:"finish the puzzle",finish:"Put the last piece in the puzzle.",finished:"Click! The last piece is in. Teddy finished the puzzle.",act:"Put in the last piece"},lunch:{name:"The lunch hall",thing:"sandwich",busy:"The lunch hall is noisy and busy.",goal:"eat his lunch",finish:"Give Teddy his sandwich.",finished:"Munch! Teddy eats his sandwich.",act:"Give Teddy the sandwich"},writing:{name:"Writing time",thing:"notebook",busy:"The writing is getting hard.",goal:"finish his writing",finish:"Help Teddy write the last word.",finished:"Done! Teddy wrote the last word.",act:"Write the last word"},shop:{name:"The busy shop",thing:"shopping-cart",piece:"apple",busy:"The shop is busy and bright.",goal:"finish the shopping",finish:"Put the apple in the trolley.",finished:"In it goes! Teddy finished the shopping.",act:"Put the apple in the trolley"}};y(tc,"*");var Ei={"water-cup":["a drink of water","Teddy has a slow drink of water."],book:["a quiet book","Teddy looks at a quiet book."],"plush-ball":["a soft ball to squeeze","Teddy squeezes the soft ball."],blanket:["a soft blanket","Teddy holds the soft blanket."]};y(Ei,"*");var Ri={break:["🛑","Break please"],more:["➕","More"],done:["🏁","All done"],help:["✋","Help"]};y(Ri,"*");var fs=3;function zx(e){let t=e.phase==="busy"||e.phase==="choose"?3:Math.max(0,fs-e.breaths),a=t>=3?"upset":t?"ok":"happy",o=(s,d)=>`<path d="M${s} 20l${d?-8:8} 6l${d?8:-8} 6l${d?-8:8} 6" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,i=[o(8,!1),o(132,!0),'<path d="M58 -6l6 8l6 -8l6 8" fill="none" stroke="#e2675b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'].slice(0,t).join(""),n=e.rest&&e.where==="corner";return Ft({mood:a,arms:n?D("l",59)+D("r",59):void 0,holding:n?Nt(e.rest,48,102,44):"",front:`<g class="brk-lines">${i}</g>`,box:"-10 -14 160 214"})}function Lx(e){let t=e.b;return e.finished?e.target==="puzzle"?l`<span class="brk-thing done"
      >${M(t.thing)}<span class="brk-in">${M(t.piece)}</span></span
    >`:e.target==="shop"?l`<span class="brk-thing done"
      >${M(t.thing)}<span class="brk-in in-cart">${M(t.piece)}</span></span
    >`:e.target==="writing"?l`<span class="brk-thing done"
      >${M(t.thing)}${b(`<svg class="brk-written" viewBox="0 0 100 40" aria-hidden="true"><path d="M6 26Q14 8 22 26T38 26T54 26" fill="none" stroke="${q}" stroke-width="4" stroke-linecap="round"/><path d="M66 22l8 8l18 -20" fill="none" stroke="#2f8f5b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`)}</span
    >`:e.target==="music"?l`<span class="brk-thing done"
      >${M(t.thing)}<b class="brk-boom" aria-hidden="true">${r`Boom!`}</b></span
    >`:l`<span class="brk-thing done bitten">${M(t.thing)}</span>`:l`<span class="brk-thing">${M(t.thing)}</span>${t.piece?l`<span class="brk-piece-gap" aria-hidden="true"></span>`:""}`}var og={id:"breakcard",icon:P.calm,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*83),c=tc[s]||tc.music,p=d.shuffle(["break",...d.shuffle(["more","done","help"]).slice(0,t.child.calm?1:2)]),h=d.shuffle(Object.keys(Ei)).slice(0,t.child.calm?2:3);return{target:s,b:c,words:p,rests:h,phase:"busy",where:"task",rest:null,breaths:0,finished:!1}},say(e){return e.phase==="busy"?r`${e.b.busy} It is too much for Teddy. What can Teddy say?`:e.phase==="choose"?e.where==="corner"?r("What helps Teddy rest? Give him one."):r("Take Teddy to the quiet corner."):e.phase==="rest"?r("Breathe slowly with Teddy: tap Teddy for each breath."):e.phase==="back"?e.where==="corner"?r`Teddy feels calm. Break over: bring Teddy back.`:e.b.finish:e.b.finished},model:e=>e.phase==="busy"?r("Give Teddy the “Break please” card."):null,cue(e){return e.phase==="busy"?'[data-act="word"][data-arg="break"]':e.phase==="choose"?e.where==="corner"?'[data-act="rest"]':'[data-act="corner"]':e.phase==="rest"?'[data-act="breathe"]':e.phase==="back"?e.where==="corner"?'[data-act="back"]':'[data-act="finish"]':null},view(e,t){let a=e.where==="corner",o=e.phase==="choose"&&!a||e.phase==="back"&&a,i=l`<div
      class="brk-teddy actor-wrap ${e.phase==="rest"?"breathing":""}"
      ${o?l`data-drag="teddy"`:""}
      ${e.phase==="rest"?l`data-act="breathe" role="button" tabindex="0"
          aria-label="${r`Breathe with Teddy (${e.breaths} of ${fs})`}"`:l`role="img" aria-label="${r`Teddy`}"`}
      ${e.phase==="busy"?l`data-drop="teddy"`:""}
      ${e.phase==="choose"&&a?l`data-drop="teddy"`:""}
    >
      ${b(zx(e))}
    </div>`,n=e.phase==="rest"||a&&e.phase==="back"?l`<p class="brk-breaths" aria-hidden="true">
            ${Array.from({length:fs},(d,c)=>l`<i class="${c<e.breaths?"on":""}"></i>`)}
          </p>`:"",s=e.phase==="back"&&!a;return l`<div class="brk is-${e.phase}">
      <div class="brk-places">
        <div
          class="brk-place brk-task ${s?"ready":""}"
          ${e.phase==="back"&&a?l`data-drop="task" data-act="back" role="button" tabindex="0"
              aria-label="${r`Back to ${e.b.name.toLowerCase()}`}"`:""}
          ${s?l`data-drop="finish"`:""}
        >
          <b class="brk-name">${e.b.name}</b>
          <div class="brk-task-art">${Lx(e)}</div>
          ${a?"":i}
        </div>
        <div
          class="brk-place brk-corner ${a?"here":""}"
          ${e.phase==="choose"&&!a?l`data-drop="corner" data-act="corner" role="button" tabindex="0"
              aria-label="${r`The quiet corner`}"`:""}
        >
          <b class="brk-name">${r`Quiet corner`}</b>
          <span class="brk-rug" aria-hidden="true"></span>
          ${a?l`${i}${n}`:""}
        </div>
      </div>
      ${e.phase==="busy"?l`<div class="brk-board" role="group" aria-label="${r`Talking board`}">
            ${e.words.map(d=>l`<button
                  class="aac brk-word ${d==="break"?"core":""} ${t.wrongId===d?"nope":""}"
                  data-act="word"
                  data-arg="${d}"
                  data-drag="${d}"
                >
                  <span class="help-icon" aria-hidden="true">${Ri[d][0]}</span><b>${Ri[d][1]}</b>
                </button>`)}
          </div>`:e.phase==="choose"&&a?l`<div class="brk-rests" role="group" aria-label="${r`What helps Teddy rest`}">
              ${e.rests.map(d=>l`<button class="brk-rest" data-act="rest" data-arg="${d}" data-drag="rest:${d}">
                    ${M(d)}<b>${Ei[d][0]}</b>
                  </button>`)}
            </div>`:s?l`<div class="brk-rests">
                <button
                  class="brk-rest brk-go"
                  data-act="finish"
                  ${e.b.piece?l`data-drag="piece"`:""}
                  aria-label="${e.b.act}"
                >
                  ${M(e.b.piece||e.b.thing)}<b>${e.b.act}</b>
                </button>
              </div>`:""}
    </div>`},act:{word(e,t,a){if(!(e.phase!=="busy"||!Ri[a]))return a!=="break"?(t.wrongId=a,t.sayNow=a==="more"?r("More? Teddy does not want more noise and fuss. It is already too much."):a==="done"?r`All done? Teddy still wants to ${e.b.goal}. He only needs a short rest first.`:r`Help? Teddy can do it. It is just too much right now.`,"miss"):(e.phase="choose",t.sayNow=r("“Break please!” Yes, Teddy can have a break. Take him to the quiet corner."),"step")},corner(e,t){if(!(e.phase!=="choose"||e.where==="corner"))return e.where="corner",t.sayNow=r("Teddy is in the quiet corner. What helps him rest?"),"step"},rest(e,t,a){if(!(e.phase!=="choose"||e.where!=="corner"))return Ei[a]||(a=e.rests[0]),e.rest=a,e.phase="rest",t.sayNow=r`${Ei[a][1]} Now breathe slowly with him.`,"step"},breathe(e,t){if(e.phase==="rest")return e.breaths++,e.breaths<fs?(t.sayNow=e.breaths===1?r("Breathe in… and out. Teddy feels a little calmer."):r("In… and out. Nearly calm."),"step"):(e.phase="back",t.sayNow=r("Teddy feels calm. Break over! Bring Teddy back."),"step")},back(e,t){if(!(e.phase!=="back"||e.where!=="corner"))return e.where="task",t.sayNow=r`Teddy is back. ${e.b.finish}`,"step"},finish(e,t){if(!(e.phase!=="back"||e.where!=="task"||e.finished))return e.finished=!0,e.phase="done","right"}},drop(e,t,a,o){if(o==="teddy"&&Ri[a])return this.act.word(e,t,a);if(o==="teddy"&&a.startsWith("rest:"))return this.act.rest(e,t,a.slice(5));if(o==="corner"&&a==="teddy")return this.act.corner(e,t);if(o==="task"&&a==="teddy")return this.act.back(e,t);if(o==="finish"&&a==="piece")return this.act.finish(e,t)},doneSay:e=>r`${e.b.finished} A break, then back to it!`,praise:()=>r("You asked for a break, rested, and came back!")};var ac={egg:'<ellipse cx="72" cy="128" rx="20" ry="7" fill="#fff" stroke="#e6dccb" stroke-width="2"/><circle cx="72" cy="127" r="7" fill="#f2b632"/>',milk:'<ellipse cx="90" cy="130" rx="50" ry="8" fill="#fbfaf4" stroke="#e6dccb" stroke-width="2"/>',butter:'<rect x="96" y="118" width="26" height="14" rx="3" fill="#f7dc6f" stroke="#d9b94a" stroke-width="2"/>',lettuce:'<path d="M44 132Q52 112 66 128Q74 110 88 128Q98 112 110 130" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/>',tomato:'<circle cx="102" cy="124" r="9" fill="#e2675b" stroke="#b84a40" stroke-width="2"/><circle cx="120" cy="128" r="7" fill="#e2675b" stroke="#b84a40" stroke-width="2"/>',cucumber:'<circle cx="62" cy="126" r="7" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/><circle cx="80" cy="129" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="3"/>',carrot:'<path d="M96 132L120 116M104 134L126 122" stroke="#ef8f3b" stroke-width="6" stroke-linecap="round"/>',cheese:'<path d="M56 132L70 116L80 132Z" fill="#f5c84c" stroke="#d29b2a" stroke-width="2"/>'},jx={batter:'<ellipse cx="90" cy="130" rx="54" ry="9" fill="#f3d58a" stroke="#d9b45e" stroke-width="2"/>',salad:'<path d="M38 134Q46 104 64 124Q72 100 90 122Q104 100 116 124Q132 106 142 134Z" fill="#7cbf5a" stroke="#4f8f3a" stroke-width="2"/><circle cx="70" cy="122" r="7" fill="#e2675b"/><circle cx="110" cy="120" r="7" fill="#e2675b"/><circle cx="90" cy="126" r="6" fill="#bfe3a5" stroke="#4f8f3a" stroke-width="2"/>',dough:'<ellipse cx="90" cy="128" rx="40" ry="11" fill="#ecd3a3" stroke="#c9a46a" stroke-width="2"/>'},Ja={whisk:["wire loops on a handle","A whisk is for mixing. It has wire loops on a handle."],tongs:["two arms that pinch","Tongs pick food up. They have two arms that pinch, like a beak."],"rolling-pin":["a long round roller","A rolling pin makes dough flat. It is a long round roller."],spoon:["a little bowl on a handle"],fork:["points on a handle"],ladle:["a deep cup on a long handle"],spatula:["a flat lifter on a handle"],sieve:["a net bowl with tiny holes"],grater:["a box with sharp holes"]};y(Ja,"*");var oc={pancakes:{name:"pancakes",food:["egg","milk"],tool:"whisk",mixed:"batter",dish:"pancake",done:"Ta-da! The batter is mixed, and here are the pancakes."},salad:{name:"a salad",food:["lettuce","tomato","cucumber"],tool:"tongs",mixed:"salad",dish:null,done:"Ta-da! Teddy mixes the salad with the tongs. Salad for everyone!"},cookies:{name:"cookies",food:["butter","egg"],tool:"rolling-pin",mixed:"dough",dish:"cookie",done:"Ta-da! The dough is rolled flat, and here are the cookies."}};y(oc,"*");var Io={again:["🔁","Say it again"],which:["👆","Which one?"],what:["🤔","What is that?"]};y(Io,"*");var us={quiet:"again",which:"which",word:"what"},Xe=e=>v(e),rg=["egg","tomato","cucumber","carrot","lettuce"];function Qi(e){let t=e.steps[e.i];return t?t.kind==="quiet"&&!t.fixed?r("Pass me the mm-mm, please."):t.kind==="which"&&t.fixed?t.size==="big"?r("The big {thing}, please.",{thing:Xe(t.id)}):r("The small {thing}, please.",{thing:Xe(t.id)}):r`Pass me the ${Xe(t.id)}, please.`:""}function Ax(e){let t=e.r,a=e.i>=e.steps.length,o=a?jx[t.mixed]:e.steps.slice(0,e.i).filter(f=>ac[f.id]).map(f=>ac[f.id]).join(""),i=(f,u,g,m,w="")=>`<image href="${ha(f)}" x="${u}" y="${g}" width="${m}" height="${m}"${w}/>`,n=a?t.tool==="whisk"?i("whisk",53,66,84,' transform="rotate(195 95 108)"'):t.tool==="tongs"?i("tongs",53,66,84,' transform="rotate(-12 95 108)"'):"":"",s=a&&t.tool==="rolling-pin"?i("rolling-pin",40,62,100):"",d=`<path d="M50 102H90L94 154H46Z" fill="#fff" stroke="${q}" stroke-width="2"/><path d="M58 126H82" stroke="#e2675b" stroke-width="3" stroke-linecap="round"/>`,c=we({mood:e.oops?"ok":"happy",wear:d}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="262" y="18" width="133" height="190" overflow="visible" viewBox="0 0 140 200" class="teddy"'),p=(f,u)=>i("cookie",f-25,u-25,50,` transform="translate(0 ${u}) scale(1 .4) translate(0 ${-u})"`),h=a?t.dish==="pancake"?i("pancake",170,93,84):t.dish==="cookie"?`<ellipse cx="212" cy="158" rx="44" ry="8" fill="#fff" stroke="${q}" stroke-width="2.5"/>${p(206,151)}${p(214,145)}${p(209,139)}`:"":"";return`<svg class="actor clr-art" viewBox="0 0 420 250" role="img" aria-label="${a?t.done:r`Teddy's kitchen. In the bowl: ${e.steps.slice(0,e.i).map(f=>Xe(f.id)).join(", ")||r("nothing yet")}.`}"><rect width="420" height="250" rx="22" fill="#fbf3e6"/><rect x="20" y="22" width="120" height="70" rx="10" fill="#e7f1f6"/><path d="M80 22V92M20 57H140" stroke="#d6c4a6" stroke-width="4"/>${c}<rect x="0" y="166" width="420" height="12" fill="#c99a68"/><rect x="0" y="178" width="420" height="72" fill="#e3c39b"/><path d="M140 178V250M280 178V250" stroke="#d1ad80" stroke-width="3"/><ellipse cx="90" cy="130" rx="58" ry="12" fill="#c46f52"/>${o}${n}<path d="M30 130Q34 166 90 166Q146 166 150 130Q120 140 90 140Q60 140 30 130Z" fill="#e88c6a" stroke="${q}" stroke-width="2.5"/>${s}${h}</svg>`}var ig={id:"clarify",icon:P.ask,make({goal:e,state:t,entry:a,round:o,seed:i,activity:n}){let s=z(t,a,e,o,i,n.bag);n.bag.push(s);let d=T(i+o*89),c=oc[s]||oc.pancakes,p=d.shuffle(c.food).slice(0,2),h=d.pick(["quiet","which"]),f=d.pick([0,1]);h==="which"&&!rg.includes(p[f])&&(rg.includes(p[1-f])?f=1-f:h="quiet");let u=[0,1].map(j=>j===f?h:"clear"),g=t.child.calm||t.child.band==="3-5",m=Object.keys(ac).filter(j=>!p.includes(j)),w=Object.keys(Ja).filter(j=>!Ja[j][1]),S=p.map((j,be)=>{let _=u[be],ke=_==="which"?d.pick(["big","small"]):null,Ie=d.shuffle(m).slice(0,g?1:2),Mt=_==="which"?[`${j}:big`,`${j}:small`,...Ie]:[j,...Ie,...g?[]:[d.pick(m.filter(ie=>!Ie.includes(ie)))]];return{id:j,kind:_,size:ke,fixed:!1,tray:d.shuffle(Mt)}});return S.push({id:c.tool,kind:"word",fixed:!1,tray:d.shuffle([c.tool,...d.shuffle(w).slice(0,g?1:2)])}),{target:s,r:c,steps:S,i:0,oops:!1,asked:0,guessed:0}},say(e){return e.i>=e.steps.length?e.r.done:r`Teddy says: “${Qi(e)}”`},model(e){let t=e.steps[e.i];return!t||t.fixed||t.kind==="clear"?null:r`Tap “${Io[us[t.kind]][1]}”.`},cue(e){let t=e.steps[e.i];return t?t.kind!=="clear"&&!t.fixed?`[data-act="ask"][data-arg="${us[t.kind]}"]`:`[data-act="give"][data-arg="${t.kind==="which"?`${t.id}:${t.size}`:t.id}"]`:null},view(e,t){let a=e.steps[e.i],o=!a,i=(a==null?void 0:a.kind)==="word";return l`<div class="clr ${o?"is-done":""}">
      <div class="clr-scene" data-drop="teddy">
        ${b(Ax(e))}
        ${o?"":l`<p class="clr-bubble" aria-hidden="true">
              ${a.kind==="quiet"&&!a.fixed?r`Pass me the ${l`<span class="clr-mumble">${r`mm-mm`}</span>`}, please.`:Qi(e)}
            </p>`}
      </div>
      ${o?"":l`<div class="clr-tray" role="group" aria-label="${r`Things on the counter`}">
              ${a.tray.map(n=>{let[s,d]=n.split(":"),c=i?Ja[s][0]:d?d==="big"?r("big {thing}",{thing:Xe(s)}):r("small {thing}",{thing:Xe(s)}):Xe(s);return l`<button
                  class="clr-item ${d?"is-"+d:""} ${t.wrongId===n?"nope":""}"
                  data-act="give"
                  data-arg="${n}"
                  data-drag="${n}"
                  aria-label="${c}"
                >
                  <span class="clr-pic">${M(s)}</span><b>${c}</b>
                </button>`})}
            </div>
            <div class="clr-board" role="group" aria-label="${r`Ask Teddy`}">
              ${Object.keys(Io).map(n=>l`<button class="aac clr-ask" data-act="ask" data-arg="${n}">
                    <span class="help-icon" aria-hidden="true">${Io[n][0]}</span><b>${Io[n][1]}</b>
                  </button>`)}
            </div>`}
    </div>`},act:{ask(e,t,a){let o=e.steps[e.i];if(!o||!Io[a])return;e.oops=!1;let i=us[o.kind]===a;return o.kind!=="clear"&&!o.fixed&&i?(o.fixed=!0,e.asked++,t.sayNow=o.kind==="quiet"?r`Sorry, I mumbled! I said: “Pass me the ${Xe(o.id)}, please.”`:o.kind==="which"?o.size==="big"?r("Good question! The big {thing}, please.",{thing:Xe(o.id)}):r("Good question! The small {thing}, please.",{thing:Xe(o.id)}):Ja[o.id][1],"step"):a==="again"?(t.sayNow=r`Of course: “${Qi(e)}”`,"step"):i?(t.sayNow=o.kind==="word"?Ja[o.id][1]:o.size==="big"?r("The big one, like I said."):r("The small one, like I said."),"step"):(a==="which"?t.sayNow=r`There is only one ${Xe(o.id)}. ${o.kind==="quiet"&&!o.fixed?r("Did you hear me? You can ask me to say it again."):""}`:t.sayNow=o.kind==="quiet"&&!o.fixed?r("What is what? Oh, you could not hear me. Ask me to say it again."):r`You know a ${Xe(o.id)}! It is right there on the counter.`,"miss")},give(e,t,a){let o=e.steps[e.i];if(!o||typeof a!="string")return;let[i,n]=a.split(":");e.oops=!1;let s=o.kind!=="clear"&&!o.fixed;return i===o.id&&(o.kind!=="which"||n===o.size)?(s&&e.guessed++,e.i++,e.i>=e.steps.length?"right":(t.sayNow=s?r`Yes, that one, good guess! Next time you can ask “${Io[us[o.kind]][1]}”.`:r`Thank you! In it goes. ${Qi(e)?r`Now: “${Qi(e)}”`:""}`,"step")):(t.wrongId=a,e.oops=!0,s&&e.guessed++,t.sayNow=o.kind==="quiet"&&!o.fixed?r`A ${Xe(i)}? Hmm, that is not what I said. I mumbled: you can ask me to say it again.`:o.kind==="which"&&i===o.id?(n==="big"?r("That {thing} is too big for my bowl.",{thing:Xe(i)}):r("That {thing} is too small for my bowl.",{thing:Xe(i)}))+(o.fixed?o.size==="big"?r(" I need the big one."):r(" I need the small one."):r(" Which one do you think I meant?")):o.kind==="word"&&!o.fixed?r`That is not a ${Xe(o.id)}. If you don't know the word, you can ask me what it is.`:r`That is the ${Ix(i)?Ja[i][0]:Xe(i)}. I asked for the ${Xe(o.id)}.`,"miss")}},drop(e,t,a,o){if(o==="teddy")return this.act.give(e,t,a)},marks:e=>({ca:e.asked,cg:e.guessed}),doneSay:e=>`${e.r.done} ${e.guessed?r("When something is not clear, you can ask Teddy."):r("You asked when you did not understand.")}`,praise:e=>e.guessed?r("Teddy’s food is ready!"):r("You noticed when you did not understand, and asked!")},Ix=e=>!!Ja[e];var dt={find:wp,sort:yp,sequence:vp,build:Tp,place:Sp,spy:Mp,ask:jp,calm:Ip,count:Pp,pairs:Op,pattern:Bp,feel:Rp,catch:qp,hunt:Dp,follow:Yp,track:Zp,sounds:Gp,pack:Up,social:th,move:ih,spot:yh,grid:kh,help:nh,story:sh,model:dh,tenframe:ch,retell:ph,soundbox:hh,thermo:mh,turns:bh,scout:vh,raft:Th,worries:Sh,comic:zh,stall:Zh,coins:Gh,map:_h,bridge:Xh,scanner:tf,planner:sf,detective:lf,chat:df,lostdesk:ff,budget:gf,wordcase:bf,wordlab:kf,kindcafe:$f,robochef:Sf,bodyclues:Mf,fairshare:Af,monster:Cf,frogs:Hf,robot:Rf,mosaic:Ff,snail:Yf,wordchain:Uf,puppets:Xf,teddylook:ou,brave:nu,sorter:lu,wordweb:pu,lights:fu,barrier:Mu,missing:Lu,enough:Au,myday:Hu,changeplan:Qu,worddetective:tg,breakcard:og,clarify:ig};var Nx=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`,Cx=e=>ka.map(t=>l`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${t.id}"
        aria-pressed="${e===t.id?"true":"false"}"
        title="${t.about}"
      >
        ${t.name}
      </button>`);function ng(e){let t=ne(W().child),a=Zr(e,W().child),o=a.goals.map(X).filter(i=>i&&Ye(i));return l`<div class="offer-card ${t!=="3-5"?"band-"+t:""}" data-kid="${e.id}">
    <div
      class="offer-age"
      role="group"
      aria-label="${r("How old is the player? {name}’s games change",{name:e.name})}"
    >
      <span class="offer-age-label">${r("Ages")}</span>${Cx(t)}
    </div>
    <span class="offer-kid" aria-hidden="true">${b(Q(e,"happy","",t))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">${r("At school:")}</span> “${e.problem}”</p>
      <p>
        <b>${r("{name}’s games:",{name:e.name})}</b> ${a.title}${t!=="3-5"?l` <span class="offer-band"
              >${t==="5-8"?r("Explorer games"):r("Mission lab")} ·
              ${r("ages {band}",{band:ka.find(i=>i.id===t).name})}</span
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
                <span class="offer-icon" aria-hidden="true">${b(dt[i.template].icon)}</span
                ><span>${Lt(i,W().child)}</span
                ><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ ${r("Play all with {name}",{name:e.name})}
    </button>
  </div>`}var sg=e=>e?r("Voice on. Turn it off so a grown-up can read aloud"):r("Voice off: a grown-up reads. Turn the voice on"),lg=e=>String(l`<span aria-hidden="true">${e?"🔊":"🔇"}</span
      ><span class="wide-only"> ${e?r("Voice on"):r("Voice off")}</span>`);function Px(e){let t=document.createElement("template");return t.innerHTML=e,t.content.firstElementChild}var Ox='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function rc(){let e=new Set,t=null,a=A[Math.floor(Math.random()*A.length)].id,o=null,i=null;function n(h){let f=h.closest(".ring").getBoundingClientRect(),u=h.getBoundingClientRect();return{x:u.left-f.left+u.width/2,y:u.top-f.top+u.height*.6}}function s(h,f){h.style.left=f.x+"px",h.style.top=f.y+"px"}function d(h,f){return h.querySelector(`.ring-kid[data-arg="${f}"]`)}function c(h,f){let u=h.closest(".ring"),g=u.querySelector(".ball"),m=d(u,a),w=h.dataset.arg;if(!g||!m)return f();o==null||o.finish();let S=n(m),j=n(h),be=Math.max(40,Math.hypot(j.x-S.x,j.y-S.y)*.45);if(a=w,qt()||m===h)return s(g,j),m===h&&!qt()&&g.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),f();let _={x:(S.x+j.x)/2,y:Math.min(S.y,j.y)-be};o=g.animate([{left:S.x+"px",top:S.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:_.x+"px",top:_.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:j.x+"px",top:j.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),s(g,j),o.onfinish=()=>{o=null,$e.pop(),f()}}function p(h,f){if(qt())return;let u=0,g=()=>{if(!h.isConnected||u++>=A.length)return;let m=d(h,A[(f+u)%A.length].id);c(m,()=>setTimeout(g,60))};g()}return{get title(){return r("Welcome")},render(){let{child:h}=W();return l`<section class="entrance">
        ${b(Nx)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games">
            <span aria-hidden="true">🎲</span> ${r("All games")}
          </button>
          ${mn()?l`<button
                class="games-btn voice-switch ${h.voice?"":"off"}"
                data-act="voiceSwitch"
                aria-pressed="${h.voice?"true":"false"}"
                aria-label="${sg(h.voice)}"
              >
                ${b(lg(h.voice))}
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
            ${A.map((f,u)=>l`<button
                  class="ring-kid ${u>=1&&u<=3?"side-r":u>=5?"side-l":""}"
                  style="--i:${u}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="${r("Say hello to {name}.",{name:f.name})} ${f.gain}."
                >
                  ${b(Q(f,"happy","",ne(h)))}<span class="kid-name">${f.name}</span>
                  <span class="kid-gain" aria-hidden="true"
                    ><b>${r("With {name}:",{name:f.name})}</b> ${f.gain}</span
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
            <span class="ball" aria-hidden="true">${b(Ox)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              ${r("Tap a friend: they catch the ball and show you their games. Or press Play!")}
            </p>
          </div>
        </div>
      </section>`},on:{kid(h,f){let u=A.find(w=>w.id===h),g=A.indexOf(u);e.add(h);let m=f.closest(".circle-wrap").querySelector(".entrance-offer");if(m.innerHTML=String(ng(u)),setTimeout(()=>{let w=m.querySelector(".offer-card"),S=w==null?void 0:w.getBoundingClientRect();S&&S.bottom>innerHeight&&w.scrollIntoView({block:"nearest",behavior:qt()?"auto":"smooth"})},900),c(f,()=>{$e.note(g+1),f.classList.remove("hello-anim"),f.offsetWidth,f.classList.add("hello-anim","met")}),e.size===A.length){e.clear();let w=f.closest(".ring"),S=w.querySelector(".kid-bubble");S.textContent=r("Everyone is here! We are all different, and we all play together!"),S.hidden=!1,clearTimeout(t),t=setTimeout(()=>S.hidden=!0,5200),setTimeout(()=>{w.isConnected&&(w.classList.add("party"),$e.finish(),p(w,g))},800),setTimeout(()=>w.classList.remove("party"),5200),Ce(r("Everyone is here! We are all different, and we all play together!"))}else Ce(`${u.hello} ${u.problem} ${u.offer}`)},play(){$e.right(),location.hash="#/play"},voiceSwitch(h,f){let u=!W().child.voice;va(),se(g=>{g.child.voice=u,g.child.voiceChosen=!0}),f.classList.toggle("off",!u),f.setAttribute("aria-pressed",String(u)),f.setAttribute("aria-label",sg(u)),f.innerHTML=lg(u),u&&Ce(r("Voice on."))},ageBand(h,f){var S;se(j=>j.child.band=h),$e.right();let u=f.closest(".circle-wrap");u==null||u.querySelectorAll(".ring-kid").forEach(j=>{var _;let be=A.find(ke=>ke.id===j.dataset.arg);(_=j.querySelector(".kid-art"))==null||_.replaceWith(Px(Q(be,"happy","",h)))});let g=u==null?void 0:u.querySelector(".offer-card"),m=g&&A.find(j=>j.id===g.dataset.kid);if(m){let j=g.contains(document.activeElement);g.outerHTML=String(ng(m)),j&&((S=u.querySelector(`.offer-age .age-btn[data-arg="${h}"]`))==null||S.focus())}u==null||u.querySelectorAll(".age-btn").forEach(j=>j.setAttribute("aria-pressed",String(j.dataset.arg===h)));let w=ka.find(j=>j.id===h);Ce(r("Games for ages {from} to {to}.",{from:w.name.split("–")[0],to:w.name.split("–")[1]}))},games(){$e.right(),location.hash="#/games"},withKid(h){$e.right(),location.hash="#/with/"+h},kidGame(h){$e.right(),location.hash="#/with/"+h},grown(){location.hash=W().child.setUp?"#/grown/today":"#/setup"}},mounted(h){let f=h.querySelector(".ring"),u=f==null?void 0:f.querySelector(".ball");if(!u)return;let g=()=>s(u,n(d(f,a)));g(),i=new ResizeObserver(g),i.observe(f)},unmount(){i==null||i.disconnect(),o==null||o.cancel(),clearTimeout(t)}}}var xa=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],sa=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],Oa=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],Or=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],eo=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],ic=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],Hx=["Foorman et al., 2016 (What Works Clearinghouse foundational reading guide)","https://ies.ed.gov/ncee/wwc/PracticeGuide/21"],Wx=["Adams et al., 2012 (Social Communication Intervention Project)","https://doi.org/10.1111/j.1460-6984.2011.00146.x"],Hr=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],dg={"know-things":[Or],"know-food":[Or],"know-animals":[Or],"spy-clues":[Or],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[ic],"ask-more":[ic],routines:[xa],letters:[Oa],"build-words":[Oa],"word-detective":[Hx,Oa],"first-sounds":[Oa],"sound-boxes":[Oa],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[xa],"count-5":[eo],"count-10":[eo],patterns:[eo],"spot-diff":[Hr,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Hr],pairs:[Hr,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],Hr],"pack-bag":[xa,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[xa],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[xa,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"ask-clarify":[["Dollaghan & Kaston, 1986","https://doi.org/10.1044/jshd.5103.264"]],"ask-break":[xa,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[xa,sa],"ten-frame":[eo,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"change-of-plan":[sa,xa],"barrier-build":[Wx],"tell-my-day":[["Favot, Carter & Stephenson, 2021 (oral narrative intervention review; search)","https://scholar.google.com/scholar?q=Favot+Carter+Stephenson+2021+oral+narrative+intervention"]],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[sa],"backpack-hunt":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Hr],"build-plan":[xa,sa],"worry-jars":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"comic-chat":[sa],"market-stall":[sa],"coin-shop":[eo],"treasure-map":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"sound-bridge":[Oa],"signal-scan":[sa,["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"]],"kind-cafe":[sa],"robo-chef":[ic],"body-clues":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"fair-share":[eo],"enough-for-everyone":[["Assisting Students Struggling with Mathematics (What Works Clearinghouse practice guide, 2021)","https://ies.ed.gov/ncee/wwc/PracticeGuide/26"],eo],"monster-maker":[Or],"rhyme-pond":[Oa],"garden-robot":[],"window-mosaic":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Hr],"snail-race":[["Siegler & Ramani, 2009","https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf"],["What Works Clearinghouse: linear board game trial","https://ies.ed.gov/ncee/WWC/Study/73725"],["Klein, Beishuizen & Treffers, 1998","https://www.fisme.science.uu.nl/publicaties/literatuur/1998_Klein_0-201.pdf"]],"word-chain":[["McCandliss et al., 2003 (Word Building)","https://sites.pitt.edu/~perfetti/PDF/Focusing%20attention%20decoding%20children%20with%20poor%20reading-%20MCandlis%20et%20al..pdf"],Oa],"puppet-show":[["Balthazar, Ebbels & Zwitserlood, 2020","https://pmc.ncbi.nlm.nih.gov/articles/PMC7225018"]],"teddy-look":[["Wellman et al., 2002 (thought bubbles)","https://research-portal.st-andrews.ac.uk/en/publications/thought-bubbles-help-children-with-autism-acquire-an-alternative-/"],["Cochrane review: theory-of-mind interventions","https://www.cochrane.org/evidence/CD008785_review-evidence-use-interventions-people-autism-spectrum-disorder-based-psychological-model-theory"]],"brave-steps":[["Review of exposure in CBT for autistic youth","https://link.springer.com/10.1007/s40489-023-00397-z"],["Facing Your Fears evidence summary","https://researchautism.org/wp-content/uploads/2025/09/Evidence-for-FYF.pdf"]],"switch-sort":[["Diamond & Lee, 2011","https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/"]],"word-web":[["Ebbels et al., 2012 (randomised trial)","https://discovery.ucl.ac.uk/id/eprint/1516139/3/Ebbels_accepted%20WFD%20study%20Ebbels%20et%20al.pdf"],["Best et al., 2021","https://discovery.ucl.ac.uk/10115331/3/Best_Cortex%20Best%20et%20al%20accepted%20version%20Nov%202020.pdf"]],"light-toys":[["Red Light, Purple Light (IES project)","https://ies.ed.gov/use-work/awards/red-light-purple-light-developing-self-regulation-intervention-children-risk-school-difficulty"],["McClelland et al., 2019 trial","https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02365/full"]],"day-planner":[xa,sa],"thought-detective":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"group-chat":[sa],"lost-desk":[sa],"party-budget":[eo],"word-files":[Or],"word-lab":[Oa]};var Fi=y(["No in-game hint","Glow","Point","Show"],[""]);function pg(e,t,a){if(e.child.help!=="errorless")return 0;let o=e.trials.filter(i=>i.g===t&&i.x===a&&i.ok).slice(-3);return o.length?o.length>=2&&o.slice(-2).every(i=>i.p===0)?0:Math.max(0,o[o.length-1].p-1):2}var qi=null;function cg(e,t,a){let o=e.getBoundingClientRect(),i=t.getBoundingClientRect();a.style.left=i.left-o.left+e.scrollLeft+i.width/2+"px",a.style.display="none";let n=e.scrollHeight;a.style.display="";let s=n-80,d=i.top-o.top+e.scrollTop+i.height*.6,c=d>s&&n<=e.clientHeight+1;a.style.top=c?"":Math.max(0,Math.min(d,s))+"px",a.style.bottom=c?"2px":""}function hg(e,t,a){var i,n;if(qi==null||qi.disconnect(),qi=null,e.querySelectorAll(".help-glow, .help-show").forEach(s=>s.classList.remove("help-glow","help-show")),(i=e.querySelector(".help-hand"))==null||i.remove(),!a||!t)return;let o=e.querySelector(t);if(o&&(o.classList.add("help-glow"),(n=o.scrollIntoView)==null||n.call(o,{block:"nearest",inline:"nearest"}),a>=3&&o.classList.add("help-show"),a>=2)){let s=document.createElement("span");s.className="help-hand",s.setAttribute("aria-hidden","true"),s.textContent="👆",e.append(s),cg(e,o,s);let d=()=>s.isConnected&&o.isConnected&&cg(e,o,s),c=typeof ResizeObserver=="function"?new ResizeObserver(d):null;if(c){c.observe(e);for(let h of e.children)h!==s&&c.observe(h)}e.addEventListener("animationend",d),e.addEventListener("transitionend",d);let p=setTimeout(d,800);qi={disconnect(){c==null||c.disconnect(),e.removeEventListener("animationend",d),e.removeEventListener("transitionend",d),clearTimeout(p)}}}}var fg=e=>e.ok&&e.p===0&&e.w===0&&!e.pa;function Di(e){return e.pa?"together":(e.p|0)>=3?"shown":(e.p|0)>=1?"hint":e.w?"retry":"own"}var Bx=y([["own","On their own"],["retry","On their own after another try"],["hint","After an in-game hint"],["shown","After the game showed the answer"],["together","Together with a grown-up"]],["#1"]);function ug(e){let t={};for(let a of e)a.ok&&(t[Di(a)]=(t[Di(a)]||0)+1);return t}function nc(e){return Bx.filter(([t])=>e==null?void 0:e[t]).map(([t,a])=>`${e[t]} ${Je(a)}`).join(", ")}function gg(e,t,a=14){let o=Date.now()-a*864e5,i=0,n=0,s=0;for(let d of e.sessions)if(d.t>=o&&Array.isArray(d.a))for(let c of d.a)c.g===t&&(i+=c.b|0,s+=c.dn|0,c.at&&n++);return{breaks:i,stopped:n,declined:s}}function gs(e,t){let a=X(t.id),o=e.trials.filter(n=>n.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(o.map(n=>n.x))]:a.template==="worddetective"?[...new Set([...pe(a,t,e.child),...o.map(n=>n.x)])]:pe(a,t,e.child)).map(n=>{var u;let s=o.filter(g=>g.x===n),d=s.slice(-5),c=d.filter(fg).length,p=s.slice(-3),h=(u=t.learned)==null?void 0:u.includes(n),f=!h&&p.length===3&&p.every(fg);return{target:n,tries:s.length,lastFive:d.length,ownOfLastFive:c,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:h?"learned":f?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${n}`]||0}})}function mg(e,t=14,a=null){let o=[],i=new Date;for(let s=t-1;s>=0;s--){let d=new Date(i.getFullYear(),i.getMonth(),i.getDate()-s);o.push({day:tl(d.getTime()-d.getTimezoneOffset()*6e4),date:d,levels:[0,0,0,0]})}let n=new Map(o.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let d=new Date(s.t),c=tl(d.getTime()-d.getTimezoneOffset()*6e4),p=n.get(c);p&&p.levels[Math.max(0,Math.min(3,s.p|0))]++}return o}function bg(e){let t=[];for(let a of e.goals.filter(o=>o.on&&X(o.id))){let o=X(a.id),n=gs(e,a).filter(d=>d.status==="ready");n.length&&o.template!=="calm"&&o.template!=="ask"&&t.push({goal:o,kind:"ready",text:U(n.length,"{n} target in “{goal}” went well on the screen 3 times in a row. Check it in real life before you mark it as learned.","{n} targets in “{goal}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.",{goal:o.title})});let s=e.trials.filter(d=>d.g===a.id).slice(-9);s.length>=9&&s.filter(d=>d.p>=2).length>=6&&t.push({goal:o,kind:"hard",text:tr`“${o.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var wg=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function xg(e,t){let a=9+e.int(9),o=4+e.int(84),i=-(e.next()*9).toFixed(2),n=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="${r("Bubble")}" style="--size:${a}vmin;left:${o}%;--delay:${i}s;--dur:${n}s;--hue:${wg[t%wg.length]}"><span></span></button>`}var Ae={bubbles:{id:"bubbles",name:"Bubbles",icon:P.bubbles,intro:"Pop the bubbles!",view(){let e=T(Date.now());return l`<div
        class="reward bubbles ${qt()?"still":""}"
        role="group"
        aria-label="${r("Bubbles to pop")}"
      >
        <p class="pop-count" aria-live="polite">${r("{count} popped",{count:b("<b>0</b>")})}</p>
        ${b(Array.from({length:12},(t,a)=>xg(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,$e.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let o=T(Date.now()+Number(e.dataset.arg)),i=document.createElement("div");i.innerHTML=xg(o,Number(e.dataset.arg)),e.replaceWith(i.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:P.music,intro:"Tap your friends to make music!",view(){return re={mode:"free",seq:[],pos:0,busy:!1,level:2},l`<div class="reward music" role="group" aria-label="${r("Music circle")}">
        <div class="music-modes" role="group" aria-label="${r("How to play")}">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 ${r("Play together")}
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 ${r("Copy the song")}
          </button>
        </div>
        ${Js()?"":l`<p class="music-off" role="status">
              🔇 ${r("Sounds are turned off. A grown-up can turn them on in Settings.")}
            </p>`}
        <div class="ring small music-ring">
          ${A.map((e,t)=>l`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${r("{name} plays the {instrument}",{name:e.name,instrument:qx[t]})}"
              >
                ${b(Q(e))}<span class="band-tag" aria-hidden="true">${Fx[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${b(P.music)}</span>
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
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!re.busy&&(Tg(e,a),!(re.mode!=="song"||!re.seq.length))){if(re.seq[re.pos]!==a){Wr(t,r("Oops! Listen again.")),re.pos=0,setTimeout(()=>sc(t),700);return}if(re.pos++,re.pos<re.seq.length){Wr(t,r("Your turn: {done} of {n}",{done:re.pos,n:re.seq.length}));return}re.busy=!0,Wr(t,r("You copied the song!")+" "+"⭐".repeat(re.seq.length-1)),setTimeout(()=>{$e.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((o,i)=>setTimeout(()=>vg(o),i*60))},350),setTimeout(()=>{re.level=Math.min(6,re.level+1),$g(t)},2200)}},mode(e,t){var o;re.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(i=>{let n=i.dataset.arg===re.mode;i.classList.toggle("on",n),i.setAttribute("aria-pressed",String(n))}),(o=t.querySelector(".music-ring"))==null||o.classList.toggle("song-mode",re.mode==="song");let a=t.querySelector(".song-again");if(re.mode==="free"){re.seq=[],re.busy=!1,Wr(t,""),a&&(a.hidden=!0);return}re.level=2,$g(t)},replay(e){re.mode==="song"&&!re.busy&&(re.pos=0,sc(e))}},garden:{id:"garden",name:"Flower garden",icon:P.garden,intro:"Plant the seeds and water them!",view(){return Wt={tool:"",stage:[0,0,0,0,0]},l`<div class="reward garden" role="group" aria-label="${r("Flower garden")}">
        <p class="garden-status" aria-live="polite">${r("Take the seeds and plant one in each pot.")}</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${b(Ex)}<b>${r("Seeds")}</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${b(Rx)}<b>${r("Water")}</b>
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
                ${b(kg(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){Wt.tool=Wt.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let o=a.dataset.arg===Wt.tool;a.classList.toggle("held",o),a.setAttribute("aria-pressed",String(o))}),$e.tap()},pot(e,t,a=Wt.tool){var d;let o=t.querySelector(`.garden-pot[data-arg="${e}"]`),i=c=>{let p=t.querySelector(".garden-status");p&&(p.textContent=c)};if(!o)return;let n=Wt.stage[e];if(n===3)return i(r("That one is in flower!"));if(!a)return i(n?r("Take the water can."):r("Take the seeds first."));if(a==="seeds"&&n>0)return i(r("This pot has a seed. It needs water."));if(a==="water"&&n===0)return i(r("Plant a seed first."));if(Wt.stage[e]=n+1,o.innerHTML=kg(Wt.stage[e],e)+(a==="water"?Qx:""),o.setAttribute("aria-label",r("Pot {n}: {state}",{n:e+1,state:["empty",r("a seed"),r("a shoot"),r("a flower")][Wt.stage[e]]})),a==="water"?$e.note(e+Wt.stage[e]*2,"marimba"):$e.tap(),Wt.stage[e]===3&&$e.right(),!Wt.stage.filter(c=>c<3).length){i(r("Your garden is full of flowers!")+" 🦋"),(d=t.querySelector(".garden"))==null||d.classList.add("bloomed"),$e.finish();return}i(Wt.stage.some(c=>c===0)?a==="seeds"?r("Planted! Plant the next one, or water it."):r("It’s growing! Water it again."):r("Water them until they all flower."))},drop(e,t,a){let o=/^pot-(\d)$/.exec(t||"");o&&(e==="seeds"||e==="water")&&this.pot(Number(o[1]),a,e)}}};y(Ae,["name","intro"]);var yg=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],Wt={tool:"",stage:[0,0,0,0,0]},Ex='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',Rx='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',Qx='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function kg(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(n=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${yg[t%yg.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${n} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var qx=y(["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],[""]),Fx=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],Dx=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],Yx=[2,0,5,3,6,4,1,7],re={mode:"free",seq:[],pos:0,busy:!1,level:2};function vg(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function Tg(e,t){$e.instrument(Dx[t],Yo[Yx[t]]),vg(e)}function Wr(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function $g(e){let t=T(Date.now()),a=[];for(;a.length<re.level;){let o=t.int(A.length);o!==a.at(-1)&&a.push(o)}re.seq=a,re.pos=0,sc(e)}function sc(e){re.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),Wr(e,r("Listen and watch…"));let a=e.querySelectorAll(".music-ring .ring-kid"),o=qt()?900:750;re.seq.forEach((i,n)=>setTimeout(()=>{var s;!((s=a[i])!=null&&s.isConnected)||re.mode!=="song"||(a[i].classList.add("lead"),Tg(a[i],i),setTimeout(()=>a[i].classList.remove("lead"),o-150))},400+n*o)),setTimeout(()=>{re.mode==="song"&&(re.busy=!1,Wr(e,U(re.seq.length,"Your turn! Play the song: 1 note.","Your turn! Play the song: {n} notes.")),t&&(t.hidden=!1))},400+re.seq.length*o)}var ms=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","Partner-assisted pointing","The child points, looks, signs, says or uses their communication aid; a grown-up taps that choice."]],bs=[["big","Large targets: bigger buttons and pictures, with more space between them"],["slow","Extra time: slower switch scanning, a longer rest to choose, longer pauses between turns"],["calm","Fewer choices at once (often two) and a plainer screen"]],ws=[["touch","Touch or mouse"],["switch","One switch"],["dwell","Look or rest"],["adult","Partner points"]],No=[["own","Chose on their own"],["access","Told me their answer and I pressed it"],["guided","Needed some guidance"],["together","We worked through it together"]];y(ms,["#1","#2"]);y(bs,["#1"]);y(ws,["#1"]);y(No,["#1"]);var la={"market-stall":{when:"At snack time",aim:"Practise making a choice",need:"Two snacks your child likes and can have now.",steps:"Put two available snacks where your child can see them. Ask once, “Which would you like?” Give them time to respond. They can look, point, sign, speak, or use their communication device. Give them the one they choose. If they change their mind, you can honour that too.",say:"“Which would you like?” (once, then wait)",answer:"A long look at one snack, a reach or point, a sign, a word or sound, or a button on their device. Any of these is a choice.",stuck:"Hold one snack up in each hand and ask once more. If they are not interested today, that is fine: try again another time."},"backpack-hunt":{when:"Getting ready to go out",aim:"Practise packing two things",need:"Their bag, and two real things they need for the trip (for example a water bottle and a hat).",steps:"Put the bag down where you both can reach it. Name the two things once: “We need your water bottle and your hat.” Give them time to find each one and put it in the bag. Then look in the bag together and check: “Water bottle, yes. Hat, yes. All packed.”",say:"“We need your … and your …” Then, when checking: “… yes. … yes. All packed.”",answer:"They fetch, point to or name one of the things, or put it in the bag. One thing at a time is fine, in either order.",stuck:"Point to where the thing is, or hold it up, then let them be the one who puts it in the bag. Next time, try just one thing."},"barrier-build":{when:"Playing at a table",aim:"Practise telling and listening",need:"Two sets of the same few blocks (start with two each), and a book standing up between you.",steps:"Build something small with your blocks behind the book, where your child cannot see it. Tell them how to build the same thing, one block at a time: the colour, then “on top” or “next to”. Lift the book away and compare together. Then swap: your child builds one in secret and tells you. Build exactly what you understood. Once a game, put in two blocks of the same colour, a long one and a short one. When your child says just “red”, ask “The long one or the short one?” and wait for the detail.",say:"“Red at the bottom. Blue on top.” … “The long one or the short one?” Then, when comparing: “Same?” or “What is different?”",answer:"Pointing to a block or a picture, a sign, a word, a button on their device, or showing with their hands. Any of these is telling.",stuck:"Use just two blocks, or let the book be lower so they can peek at the first one. If a building does not match, that is fine: talk about what is different and change it together."},"word-detective":{when:"At the table, or with things around the house",aim:"Practise building, reading and using a short word",need:"Letter tiles or magnetic letters (only the ones your child has been taught), and two or three real things: a map, a hat, a cup.",steps:"Say a word slowly, one sound at a time. Your child finds a letter for each sound. Touch each letter together and say its sound, then slide your finger along and say the word. Then use it: “Give me the map.” Next, change one letter: “Now make it mat.”",say:"“m … a … p. map!” … “Which letter do we change to make mat?”",answer:"Putting the letters in, pointing to each letter while you say the sound, saying or signing the word, or handing over the real thing. Building the word and knowing what it means are two different things: notice each.",stuck:"Show two letters to choose from, not all of them. Say the first sound again and stretch it. If the meaning is the hard part, put the real thing next to its word."},"change-of-plan":{when:"Before a change, such as a closed room, a visitor or a cancelled outing",aim:"Practise understanding a change of plan",need:"Your child’s picture schedule (or quick drawings of today’s activities), and a card or sticky note that says “Not today”.",steps:"Before the change, sit with the schedule. Show what is different: move the card, or put it on “Not today”. Point to the rest and say “Same.” If something is cancelled, offer two choices for instead. Then go through the day with the new plan.",say:"“Different: we choose a book in the classroom today.” … “Same: snack, then play.” … “No music today. Painting or building?”",answer:"Pointing to the card that changed, moving it themselves, signing or saying “different” or “same”, or choosing on their device. Asking “Where do I go?” or “I need a minute” is a good answer too.",stuck:"Show just two cards: the one that changed and one that stays the same. Answer every “Where?” and let them take a minute before the change."},"tell-my-day":{when:"At home time or tea time",aim:"Practise telling someone about the day",need:"Two or three photos from today (or quick drawings), and a listener who was not there.",steps:"Lay the pictures out in order: who was there, what happened, how it ended. Tell one of your own first. Then let your child tell theirs, pointing to each picture. The listener asks one question, such as “What was the best bit?”, and waits for the answer.",say:"“Tell Dad about the playground.” … (point to the next picture and wait) … “What was the best bit?”",answer:"Words, signs, pointing to each picture, or their communication aid. A whole story in any of these counts.",stuck:"Point to the next picture and wait. If needed, start the sentence (“I went down…”) and let them finish it in their own way."},"enough-for-everyone":{when:"At lunch or snack time",aim:"Practise giving one to each person",need:"Real cups (or plates, or spoons), a few more than there are people.",steps:"Set the first places yourself, saying “One for you, one for you.” Then let your child give out the rest: one for each person sitting down. Ask “Does everyone have one?” and let them check by looking or pointing at each person. When someone new sits down, ask again.",say:"“One for you.” … “Does everyone have one?” … “Who still needs one?”",answer:"Putting a cup in front of each person, pointing at each person in turn, saying or signing “one”, or showing on their device who still needs one. Any of these counts.",stuck:"Point to the next person without a cup and wait. If two cups land at one place, ask that person “How many do you have?” and let your child take one back."},"something-missing":{when:"At craft time (or snack time)",aim:"Practise solving a small problem",need:"Real art materials with one thing left out: paint and paper without the brush, and a sponge nearby. (At snack time: a yoghurt without a spoon.)",steps:"Put everything out except the one thing. Say “Here you are” and wait, without hinting. If they ask for it, give it straight away. If they find something else that works, let them use it. If they come to you for help, look for it together. If they say they are finished, accept it and tidy up. Otherwise, enjoy the painting.",say:"“Here you are.” (then wait) Afterwards: “You asked for the brush!” or “You found another way!”",answer:"Looking at you or at the missing thing, reaching, pointing, a sign, a word, their device, fetching something else, pulling you along to help, or showing “finished”. Any of these is an answer.",stuck:"Wait a little longer, then hold up the missing thing and say its name once. Keep it light: the point is a small problem with a happy ending, not a test."},"take-turns":{when:"Playing together",aim:"Practise taking turns",need:"About ten blocks (or cups or boxes to stack), on the floor or a table between you.",steps:"Sit near your child. Put one block down and say “My turn.” Slide the next block towards them and say “Your turn.” Wait. Keep going, one block each, until the tower falls or they have had enough. Knocking it down together can be the fun ending.",say:"“My turn.” … “Your turn.” (then wait)",answer:"They add the block, push it towards the tower, hand it back for you to place, or look at where it should go. Any of these is their turn.",stuck:"Slide the block a little closer, point to the tower and wait again. If they take two turns or want to build alone, that is fine: join in with “My turn” next time. If they lose interest, stop and try another day."}};y(la,["when","aim","need","steps","say","answer","stuck"]);var da={"market-stall":{title:"Offering a choice at snack time",kid:"mia",items:["apple","banana"],chosen:1,wait:10,answerAt:6,steps:[{scene:"set",caption:"Put two snacks your child can have on the table, where they can see both. Sit or crouch at their level."},{scene:"ask",you:"Which would you like?",caption:"Ask once, then stop talking. Keep your hands still, so the snacks stay where they are."},{scene:"wait",caption:"Wait up to ten seconds. Count slowly in your head and look at your child. It will feel long; the quiet gives them time to look, decide and answer. When they answer, stop counting."},{scene:"answer",caption:"Mia points to the banana. A point is an answer. So is a long look, a reach, a sign, a word or a button on their device. They do not need to say the word first."},{scene:"give",you:"Banana.",caption:"Give them the one they chose straight away, and name it once: “Banana.”"},{scene:"change",you:"Apple, then.",caption:"If they reach for the other one, swap it: “Apple, then.” Changing their mind is allowed. If nothing happens after the wait, hold one snack up on each side and ask once more, or try another time."}]}};y(da,["title","caption","you"]);var J=null,Sg=e=>!!da[e],ys=()=>!!J&&J.hash===location.hash,Mg=e=>A.find(t=>t.id===e.kid)||A[0];function xs(){J!=null&&J.timer&&clearInterval(J.timer),J&&(J.timer=null)}function Vx(){xs(),J.t=0,J.timer=setInterval(()=>{if(!ys())return ks(!1);J.t++,J.t>=da[J.id].answerAt&&xs();let e=document.querySelector(".rh-scene"),t=document.querySelector(".rh-status");e&&(e.innerHTML=String(Lg())),t&&(t.textContent=zg())},1e3)}function zg(){let e=da[J.id],t=Mg(e);return J.t>=e.answerAt?r("{name} pointed after {n} seconds. Stop counting and answer the point.",{name:t.name,n:e.answerAt}):J.t?r("{n}… {name} is looking at the snacks.",{n:J.t,name:t.name}):r("Start counting now.")}function Lg(){let e=da[J.id],t=e.steps[J.step],a=Mg(e),o=t.scene,i=o==="answer"||o==="wait"&&J.t>=e.answerAt,n=o==="give"?e.chosen:o==="change"?1-e.chosen:-1;return l`<div class="rh-room">
    <div class="rh-kid">${b(Q(a,"happy"))}</div>
    <div class="rh-table"></div>
    ${e.items.map((s,d)=>l`<div
          class="rh-item rh-item-${d} ${d===n?"given":""} ${o==="change"&&d===e.chosen?"back":""} ${i&&d===e.chosen?"chosen":""}"
        >
          ${M(s)}
          ${i&&d===e.chosen?l`<span class="rh-tag"
                ><span aria-hidden="true">👉</span> ${r("{name} points",{name:a.name})}</span
              >`:""}
        </div>`)}
    ${t.you?l`<p class="rh-you"><small>${r("You:")}</small> “${t.you}”</p>`:""}
    ${o==="wait"?l`<div class="rh-clock ${J.t>=e.answerAt?"stopped":""}" style="--p:${J.t/e.wait}">
          <b>${J.t}</b><small>of ${e.wait} s</small>
        </div>`:""}
  </div>`}function Yi(){if(!J)return"";if(!ys())return ks(!1),"";let e=da[J.id],t=e.steps[J.step],a=J.step===e.steps.length-1;return l`<div class="break rh" role="dialog" aria-modal="true" aria-labelledby="rh-title">
    <div class="break-card rh-card">
      <p class="why-for">${r("For grown-ups · about a minute")}</p>
      <h2 id="rh-title" tabindex="-1">${r("Show me one turn")}</h2>
      <p class="rh-sub">${e.title}</p>
      <div class="rh-scene" aria-hidden="true">${Lg()}</div>
      <p class="rh-step-n">${r("Step {n} of {all}",{n:J.step+1,all:e.steps.length})}</p>
      <p class="rh-caption" aria-live="polite">${t.caption}</p>
      ${t.scene==="wait"?l`<p class="rh-status" role="status">${zg()}</p>`:""}
      <div class="rh-nav">
        <button class="soft-btn" data-act="rhBack" ${J.step?"":"disabled"}>← ${r("Back")}</button>
        ${t.scene==="wait"?l`<button class="soft-btn" data-act="rhWait">↻ ${r("Watch the wait again")}</button>`:""}
        ${a?l`<button class="big-btn go" data-act="rhClose">✓ ${r("Done")}</button>`:l`<button class="big-btn go" data-act="rhNext">${r("Next")} →</button>`}
      </div>
      ${a?"":l`<button class="soft-btn rh-close" data-act="rhClose">${r("Close")}</button>`}
    </div>
  </div>`}function jg(e){e.key==="Escape"&&J&&(e.preventDefault(),ks(!0))}function lc(e){var t,a;J.step=e,J.t=0,xs(),H(),da[J.id].steps[e].scene==="wait"&&Vx(),(t=document.activeElement)!=null&&t.closest(".rh-card")||(a=document.querySelector('.rh-card [data-act="rhNext"], .rh-card [data-act="rhClose"]'))==null||a.focus()}function ks(e){var o;if(!J)return;let t=J.from;if(xs(),removeEventListener("keydown",jg,!0),J=null,!e)return;H();let a=document.querySelector(t);(o=a==null?void 0:a.closest("details"))==null||o.setAttribute("open",""),a==null||a.focus()}var $s={rehearse(e){var t;da[e]&&(J={id:e,step:0,t:0,timer:null,hash:location.hash,from:`[data-act="rehearse"][data-arg="${e}"]`},addEventListener("keydown",jg,!0),H(),(t=document.getElementById("rh-title"))==null||t.focus())},rhNext(){J&&lc(Math.min(J.step+1,da[J.id].steps.length-1))},rhBack(){J&&lc(Math.max(J.step-1,0))},rhWait(){J&&lc(J.step)},rhClose(){ks(!0)}};function Ag(e,t=!0){return da[e]?l`<p class="rh-open">
    <button class="soft-btn" data-act="rehearse" data-arg="${e}">
      <span aria-hidden="true">▶</span> ${r("Show me one turn")}
    </button>
    ${t?l`<span class="small">
          ${r("A one-minute example: what to say, how long to wait, and what to do when your child points instead of speaking.")}</span
        >`:""}
  </p>`:""}var dc=()=>new Date().toDateString(),Ig=()=>W().home||{saved:[],done:{}},Zx=e=>Ig().saved.includes(e),Ng=e=>Ig().done[e]===dc();function vs(e,t){var n;let a=la[e];if(!a||!Ye(X(e)))return"";let o=Ng(e),i=Zx(e);return l`<article class="home-card" id="home-card-${e}" aria-labelledby="home-card-${e}-h">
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
    <p class="home-game small">${r("Goes with the game {game}.",{game:((n=X(e))==null?void 0:n.activity)||""})}</p>
    <div class="home-actions">
      ${Sg(e)?l`<button class="soft-btn" data-act="rehearse" data-arg="${e}">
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
  </article>`}var Cg=e=>e.find(t=>la[t]&&!Ng(t))||null;function Pg(e,t){if(!la[e])return"";let a=la[e];return l`<section class="home-offer" aria-label="${r("Try it at home")}">
    <button
      class="home-offer-btn"
      data-act="homeOpen"
      aria-expanded="${!!t}"
      aria-controls="home-offer-card"
    >
      <span aria-hidden="true">🏡</span>
      <span
        ><b>${r("Try it at home")}</b> <span class="small">${r("(optional, for a grown-up)")}</span
        ><br />${a.when} · ${Je(a.aim)}</span
      >
    </button>
    <div id="home-offer-card" ${t?"":"hidden"}>${t?vs(e,"offer"):""}</div>
  </section>`}var Ts={homeSave(e){la[e]&&(se(t=>{t.home||(t.home={saved:[],done:{}}),t.home.saved=t.home.saved.includes(e)?t.home.saved.filter(a=>a!==e):[...t.home.saved,e]}),H())},homeDone(e){la[e]&&(se(t=>{t.home||(t.home={saved:[],done:{}}),t.home.done[e]===dc()?delete t.home.done[e]:t.home.done[e]=dc()}),H())},homePrint(e){let t=document.getElementById("home-card-"+e);if(!t)return;document.documentElement.classList.add("printing-card"),t.classList.add("print-me");let a=()=>{document.documentElement.classList.remove("printing-card"),t.classList.remove("print-me"),removeEventListener("afterprint",a)};addEventListener("afterprint",a);try{window.print()}catch{a()}}};var Ha=e=>location.hash=e;function Og(e,t){let a=At();return t&&a[qa(t)]?Ce(t):Ce(e)}var Hg=e=>e!=null&&e.band?` look look-${e.band==="5-8"?"explorer":"lab"}`:"",Wg=e=>e.length<2?e.join(""):r("{list} and {last}",{list:e.slice(0,-1).join(", "),last:e.at(-1)}),cc=(e,t)=>({...e,goals:e.goals.map(a=>a.id===t?{...a,targets:null}:a)});function Gx(e,{tryGoal:t=null,kid:a=null,game:o=null,demo:i=!1,words:n=!1}={}){let s=c=>dp(n?cc(e,c):e,c);if(t)return i?[]:[s(t)].filter(Boolean);if(o)return[s(o)].filter(Boolean);let d=a?A.find(c=>c.id===a):null;if(d){let p=Zr(d,e.child).goals.map(s);return p.every(Boolean)?p:[]}return Zo(e)?ei(e).map(c=>s(c.id)):[]}function Br({tryGoal:e=null,kid:t=null,game:a=null,demo:o=!1,words:i=!1}={}){var kc;let n=W(),s=Gx(n,{tryGoal:e,kid:t,game:a,demo:o,words:i}),d=!e&&t&&A.find(x=>x.id===t)||null,c=i&&a?cc(n,a):n,p=e?fp(e):d?rl(c,a?[a]:Zr(d,n.child).goals):a?rl(c,[a]):hp(n),h=(n.child.rewards||[]).filter(x=>Ae[x]),f=null,u=!1,g=e||d||a||h.length<2?"task":"choose";if(s.length&&(g="blocked"),!e&&h.length&&g==="task"){let x=(kc=[...n.sessions].reverse().find($=>$.r))==null?void 0:kc.r;p.reward=h[(h.indexOf(x)+1)%h.length]||h[0]}let m=null,w=null,S=!1,j=!1,be=!1,_=!0,ke=!1,Ie=null,Mt=null,ie=null,Te=()=>p.activities[p.index],zt=()=>X(Te().goalId),We=()=>dt[zt().template],fc=()=>{let x=W().goals.find(C=>C.id===Te().goalId)||{id:Te().goalId,targets:null,learned:[]},$=o||i?{...x,targets:null}:x;return p.mode?{...$,mode:p.mode}:$},uc=()=>W().child.name?r("{name}’s settings",{name:W().child.name}):r("this child’s settings"),am=()=>{let x=W(),$=Te().goalId;return o?cp(x,$):i?cc(x,$):x};function Vi(){let x=Te(),$=zt(),C=x.hold!=null;x.cur=C?x.hold:x.done,m=We().make({goal:$,state:am(),entry:fc(),round:x.cur,seed:(C?x.seed+(x.done+1)*101:x.seed)+(x.dn||0)*7919,activity:x,friend:(d==null?void 0:d.name)||""}),ke=!0;let R=pg(W(),$.id,m.target);w={level:R,start:R,used:R,wrong:0,wrongId:null,wrongSay:"",done:!1},S=!1}function Po(){if(!(!m||j)){if(w!=null&&w.done&&w.doneSay)return Ce(w.doneSay);Og(We().say(m,w),We().id==="find"&&!m.letter?m.target:null)}}let gc=()=>w!=null&&w.done&&w.doneSay?w.doneSay:We().say(m,w);function Is(){g="task",Vi(),H(!0),Po()}function om(x){var te;let $=Te();$.help=Math.max($.help||0,w.used);let C=Di({ok:x,p:w.used,w:w.wrong,pa:p.together?1:0});$.kinds={...$.kinds,[C]:(((te=$.kinds)==null?void 0:te[C])||0)+1};let R=Date.now();if(Mt={a:$,kind:C,orig:Di({ok:x,p:w.used,w:w.wrong}),g:zt().id,t:e?null:R},e)return;let G=zt();se(_e=>{var vc,Tc,Sc,Mc;let Ne={t:R,g:G.id,x:String(m.target??""),ok:x,p:w.used,w:w.wrong};p.together&&(Ne.pa=1);let bt=(Tc=(vc=We()).how)==null?void 0:Tc.call(vc,m);bt&&(Ne.how=bt);let $c=(Mc=(Sc=We()).marks)==null?void 0:Mc.call(Sc,m);$c&&Object.assign(Ne,$c),_e.trials.push(Ne)})}let mc=null,Oo=()=>!!W().child.voice,Ho=()=>Oo()&&Ba(),Zi=()=>W().child.talk==="all",Gi=x=>Zi()||String(x).trim().split(/\s+/).length<=4;function to(x,$=!1,C=!1){var Ne;let R=Ie==null?void 0:Ie.querySelector(".stage");if(!R||!x)return;let G=R.querySelector(".say-caption"),te=((Ne=Ie.querySelector(".say-text"))==null?void 0:Ne.textContent)||"";if(!$&&te.includes(x.trim())){G==null||G.classList.add("gone");return}G||(G=document.createElement("p"),G.className="say-caption",G.setAttribute("aria-hidden","true"),R.append(G)),G.textContent=x,G.classList.remove("gone"),(!C||!Ho())&&dn(x),clearTimeout(mc);let _e=Ho()?4500:Math.max(6e3,2500+x.length*70);mc=setTimeout(()=>G.classList.add("gone"),_e)}async function Ns(x){var C,R,G;if(!x||!w||w.done)return;let $=We();if(x==="say"){H(),Po();return}if(x==="step"){$e.tap(),w.wrongId=null,H();let te=w.sayNow||((C=$.stepSay)==null?void 0:C.call($,m,w));w.sayNow=null,te&&(to(te,!1,Gi(te)),Gi(te)&&Ce(te));return}if(x==="miss"){w.wrong++,$e.again(),H();let te=w.sayNow;w.sayNow=null,te&&(to(te,!1,Gi(te)),Gi(te)&&Ce(te));return}if(x==="wrong"){w.wrong++,$e.again(),w.level=Math.min(3,w.level+1),w.used=Math.max(w.used,w.level),H();let te=w.wrongSay||r("Not that one.");w.wrongSay="";let _e=(Ne,bt)=>Ne.toLowerCase().includes(bt.trim().toLowerCase())?Ne:`${Ne} ${bt}`;to(w.level>=3?_e(te,$.model(m,w)):te,!1,Zi()),Zi()?await Ce(w.level>=3?_e(te,$.model(m,w)):_e(te,$.say(m,w))):w.level>=3&&await Ce($.model(m,w));return}if(x==="right"){w.done=!0,w.wrongId=null,S=!0,(R=$.after)==null||R.call($,m,w,Te()),om(!0),Te().done++,$e.right();let te=w.sayNow;if(w.sayNow=null,w.doneSay=$.doneSay?$.doneSay(m,w):te?`${te} ${$.praise(m)}`:$.praise(m),H(),(G=Ie==null?void 0:Ie.querySelector(".stage"))==null||G.classList.add("cheer"),await Ce(w.doneSay),At()[qa(r("well done"))]&&await Og("",r("well done")),Ho()?Zi()||await so(1400):await so(Math.max(1400,Math.min(3e3,w.doneSay.length*35))),await so(700),W().child.slow&&await so(1500),$.linger&&await(qt()?so(Math.min(1200,$.linger(m))):el($.linger(m))),!_)return;bc()}}function bc(){let x=Te();if(x.done<x.trials){Vi(),H(),Po();return}if($e.token(),p.index++,p.index<p.activities.length){g="between",H(!0),Ce(r("Next: {game}.",{game:Lt(zt(),W().child)})),so(2200+(W().child.slow?2e3:0)).then(()=>_&&g==="between"&&!j&&Is());return}rm()}function rm(){if(e||!p.reward)return xc();g="reward",H(!0),$e.finish(),Ce(r("All done! Now it’s time for {treat}.",{treat:Je(Ae[p.reward].name)})+" "+Ae[p.reward].intro)}function wc(x){return p.activities.slice(0,p.index+1).map(($,C)=>{let R=x&&C===p.index&&$.done<$.trials&&g==="task";return{g:$.goalId,d:$.done,of:$.trials,p:Math.max($.help||0,R&&w?w.used:0),...$.kinds?{k:$.kinds}:{},...$.breaks?{b:$.breaks}:{},...$.dn?{dn:$.dn}:{},...R?{at:$.done+1}:{}}})}function xc(){g="end",f=Cg(p.activities.filter($=>$.done>0).map($=>$.goalId)),ie=e?null:Date.now(),e||se($=>{$.sessions.push({t:ie,n:p.activities.filter(C=>C.done>0&&C.done>=C.trials).length,of:p.activities.length,r:p.reward,a:wc(!1),...d?{k:d.id}:{}})}),H(!0),$e.finish();let x=W().child.name;Ce(e?r("Finished."):(x?r("You did it, {name}! Well done!",{name:x}):r("You did it! Well done!"))+(d?" "+r("Thank you for playing with {friend}.",{friend:d.name}):""))}function yc(x){var G;if(g!=="task"||S||j||!m||w.done)return;let[$,C]=(x==null?void 0:x(m,w))||[],R=$&&((G=We().act)==null?void 0:G[$]);R&&Ns(R.call(We().act,m,w,C,Te(),zt()))}function im(){let x=p.activities.slice(0,p.index+1);!e&&(x.some($=>$.done)||g==="task"&&w)&&se($=>{$.sessions.push({t:Date.now(),n:p.activities.filter(C=>C.done>0&&C.done>=C.trials).length,of:p.activities.length,r:null,stopped:!0,a:wc(!0),...d?{k:d.id}:{}})}),Ha(e?"#/grown/library":"#/")}function Cs(){let x=p.activities.map(($,C)=>{let R=X($.goalId),G=C<p.index?"done":C===p.index&&g!=="reward"&&g!=="end"?"now":"later";return l`<li
        class="sched ${G}"
        aria-label="${Lt(R,W().child)}${G==="done"?", done":G==="now"?", now":""}"
      >
        <span class="sched-icon">${b(G==="done"?P.done:dt[R.template].icon)}</span
        ><span class="sched-name">${Lt(R,W().child)}</span>
      </li>`});return p.reward&&x.push(l`<li
          class="sched reward-step ${g==="reward"?"now":"later"}"
          aria-label="${r("Then: {treat}",{treat:Ae[p.reward].name})}"
        >
          <span class="sched-icon">${b(Ae[p.reward].icon)}</span
          ><span class="sched-name">${Ae[p.reward].name}</span>
        </li>`),l`<ol class="schedule" aria-label="${r("Today’s plan")}">
      ${x}
    </ol>`}function nm(){let x=Te();return x?l`<div
      class="tokens"
      role="img"
      aria-label="${U(x.trials,"{done} of {n} star","{done} of {n} stars",{done:x.done})}"
    >
      ${Array.from({length:x.trials},($,C)=>l`<span class="token ${C<x.done?"got":""} ${C===x.done-1&&(w!=null&&w.done)?"new":""}"
            >${b(Go(C<x.done))}</span
          >`)}
    </div>`:""}function sm(x,$){var te;let C=X(x.id),R=W().child.taught||[],G=R.length?R.join(", "):r("the letters taught so far (none are marked)");if((te=x.own)!=null&&te.length){let _e=x.own.slice(0,6),Ne=x.own.length-_e.length;return l`<div class="blocked-item">
        <p><b>${r("Your word list for {game} needs more taught letters.",{game:C.activity})}</b></p>
        <ul class="blocked-words">
          ${_e.map(bt=>l`<li>
                ${r("{word} needs {letters}",{word:l`<b>${bt.w}</b>`,letters:Wg(bt.need)})}
              </li>`)}
          ${Ne>0?l`<li>${r("and {n} more",{n:Ne})}</li>`:""}
        </ul>
        ${x.library.length?l`<p>
              ${r("{name} can already practise {words} from the app’s own list, using the letters marked as taught ({letters}).",{name:$,words:l`<b>${Wg(x.library.slice(0,4))}</b>${x.library.length>4?" "+U(x.library.length-4,"and 1 more word","and {n} more words"):""}`,letters:G})}
            </p>`:l`<p>
              ${r("No word in the app’s own list uses only {letters} yet either.",{letters:G})}
            </p>`}
        <p class="small">
          ${r("Your words stay saved and come back by themselves once their letters are taught.")}
        </p>
      </div>`}return x.why==="needs more taught letters"?l`<div class="blocked-item">
        <p><b>${C.activity}</b> ${r("needs more taught letters")}.</p>
        <p>
          ${r("There are no words yet that use only {letters}. You can add taught letters or choose another activity.",{letters:G})}
        </p>
      </div>`:l`<div class="blocked-item">
      <p><b>${C.activity}</b> ${r(x.why)}. ${r("You can choose another activity.")}</p>
    </div>`}function lm(){let x=W(),$=x.child.name||r("Your child"),C=s.some(Ne=>Ne.why==="needs more taught letters"),R=s.find(Ne=>{var bt;return(bt=Ne.own)==null?void 0:bt.length}),G=s.find(Ne=>{var bt;return(bt=Ne.library)==null?void 0:bt.length}),te=X(s[0].id),_e=e?null:pp(x,te.id);return l`<section class="play plan-blocked">
      <div class="card">
        <h1 tabindex="-1">${e?r("Before you try this"):r("A grown-up check before playing")}</h1>
        ${e?l`<p class="small">
              ${r("Trying uses {whose}, so you see what they would see.",{whose:uc()})}
            </p>`:""}
        ${s.map(Ne=>sm(Ne,$))}
        <div class="plan-blocked-choices">
          ${G?l`<button class="big-btn go" data-act="blockedLibrary" data-arg="${G.id}">
                ${r("Practise the available words")}
              </button>`:""}
          ${R?l`<button
                class="big-btn ${G?"":"go"}"
                data-act="blockedOwn"
                data-arg="${R.id}"
              >
                ${r("Edit my word list")}
              </button>`:""}
          ${C?l`<button class="big-btn ${G||R?"":"go"}" data-act="blockedLetters">
                ${r("Review taught letters")}
              </button>`:""}
          ${e?l`<button class="big-btn" data-act="blockedDemo" data-arg="${e}">
                  ${r("See a demonstration")}
                </button>
                <button class="big-btn" data-act="library">${r("Back to the library")}</button>`:l`<button class="big-btn" data-act="blockedGoals">${r("Choose another activity")}</button>`}
          ${_e?l`<button class="big-btn" data-act="blockedInstead" data-arg="${_e.id}">
                ${r("Play {game} instead",{game:_e.activity})}
              </button>`:""}
        </div>
        <button class="soft-btn home-btn" data-act="home">🏠 ${r("Home")}</button>
      </div>
    </section>`}function dm(){return l`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">${r("First we play")}</h1>
      <ol class="choose-games" aria-label="${r("The games")}">
        ${p.activities.map(x=>{let $=X(x.goalId);return l`<li>
            <span class="choose-game-icon" aria-hidden="true">${b(dt[$.template].icon)}</span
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
    </section>`}function cm(){let x=zt();return l`<section class="play between scan-zone${Hg(x)}">
      ${Cs()}
      <div class="between-card">
        <p>${r("Next")}</p>
        <span class="between-icon">${b(dt[x.template].icon)}</span>
        <h1 tabindex="-1">${Lt(x,W().child)}</h1>
        <button class="big-btn go" data-act="startNext">${r("Let’s go")}</button>
      </div>
    </section>`}function pm(){let x=zt(),$=We();return l`<section class="play task scan-zone${Hg(x)}" data-template="${$.id}">
      <header class="play-top">
        ${d?l`<span
              class="buddy ${w.done?"cheer":""}"
              aria-label="${r("Playing with {friend}",{friend:d.name})}"
              >${b(Q(d,"happy","",ne(W().child)))}<b>${d.name}</b></span
            >`:""}
        ${e?l`<p class="trying ${o?"is-demo":""}">
              <span class="wide-only">${o?r("Demonstration"):r("Trying")}: </span
              ><b>${Lt(x,W().child)}</b
              ><span class="wide-only"
                >${o?" "+r("(example content, not this child’s settings; not saved)"):" "+r("({whose}; not saved to progress)",{whose:uc()})}</span
              >
            </p>`:Cs()}
        <span class="grown-tools">
          ${mn()?l`<button
                class="top-tool voice-switch ${Oo()?"":"off"}"
                data-act="voiceSwitch"
                aria-pressed="${Oo()?"true":"false"}"
                aria-label="${Oo()?r("Voice on. Turn it off so a grown-up can read aloud"):r("Voice off: a grown-up reads. Turn the voice on")}"
              >
                ${Oo()?l`<span aria-hidden="true">🔊</span><span class="wide-only"> ${r("Voice on")}</span>`:l`<span aria-hidden="true">🔇</span
                      ><span class="wide-only"> ${r("Voice off")}</span>`}
              </button>`:""}
          <button class="top-tool why-btn" data-act="why" aria-label="${r("Grown-up notes and controls")}">
            <span aria-hidden="true">📖</span><span class="wide-only"> ${r("Grown-up")}</span>
          </button>
        </span>
        ${nm()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${Lt(x,W().child)}</h1>
      <p class="say-line" ${Ho()?"":l`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true"
          >${w.done&&w.doneSay?$.donePic?b($.donePic(m,w)):ga("finished"):"💬"}</span
        ><span class="say-text">${gc()}</span>
      </p>
      <div class="stage ${w.done?"cheer":""}" data-help="${w.level}">
        ${$.view(m,w,Te(),x)}
      </div>
      <footer class="play-tools ${$.undo||$.other?"has-choice":""}">
        <button class="tool help-btn" data-act="help" ${w.level>=3||w.done?"disabled":""}>
          ${$t("help")}
        </button>
        <button
          class="tool"
          data-act="again"
          aria-label="${Ho()?r("Again: say the instruction again"):r("Again: show the instruction again")}"
        >
          ${$t("again")}
        </button>
        <button class="tool" data-act="pause">${$t("break")}</button>
        <button class="tool stop" data-act="stop" aria-label="${r("Finished: stop playing for now")}">
          ${$t("finished")}
        </button>
        ${$.undo||$.other?hm($):""}
        ${w.level?l`<span class="help-level" aria-live="polite"
              >${r("Help: {step}",{step:Fi[w.level]})}</span
            >`:""}
      </footer>
      ${j?ys()?Yi():be?fm():mm():""}
    </section>`}function hm(x){let $=C=>!w.done&&!S&&!!(C!=null&&C(m,w));return l`<span class="choice-tools">
      ${x.undo?l`<button class="tool change-btn" data-act="changeAnswer" ${$(x.undo)?"":"disabled"}>
            ${$t("change")}
          </button>`:""}
      ${x.other?l`<button class="tool else-btn" data-act="somethingElse" ${$(x.other)?"":"disabled"}>
            ${$t("else")}
          </button>`:""}
    </span>`}function fm(){let x=zt(),$=dg[x.id]||[];return l`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">${r("For grown-ups")}</p>
        <h2 id="why-title">${r("Why “{game}”?",{game:Lt(x,W().child)})}</h2>
        <section>
          <h3>${r("How to help")}</h3>
          <p>${x.how}</p>
          ${Ag(x.id)}
        </section>
        ${gm()}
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
                ${$.map(([C,R])=>l`<li><a href="${R}" target="_blank" rel="noopener noreferrer">${C}</a></li>`)}
              </ul>`:""}
        </section>
        <p class="why-limits">
          ${r("The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a game helps them; that is for you and the child’s teacher or therapist to judge.")}
        </p>
        <button class="big-btn go" data-act="resume" autofocus>${r("Back to play")}</button>
      </div>
    </div>`}function um(){let x=W().child;return l`<fieldset class="why-modes why-answer">
      <legend>${r("How does the child answer?")}</legend>
      ${ws.map(([$,C])=>l`<label class="why-mode ${x.access===$?"on":""}"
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
    </fieldset>`}function gm(){var R,G;let x=We(),$=Te(),C=fc().mode||((G=(R=x.modes)==null?void 0:R[0])==null?void 0:G[0]);return l`<section class="why-controls">
      <h3>${r("Grown-up controls")}</h3>
      ${um()}
      ${x.modes?l`<fieldset class="why-modes">
            <legend>${r("How to play")}</legend>
            ${x.modes.map(([te,_e,Ne])=>l`<label class="why-mode ${C===te?"on":""}"
                  ><input
                    type="radio"
                    name="play-mode"
                    value="${te}"
                    data-act="mode"
                    data-arg="${te}"
                    ${C===te?"checked":""}
                  /><b>${r(_e)}</b><small>${r(Ne)}</small></label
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
        <button class="soft-btn" data-act="together" aria-pressed="${String(!!p.together)}">
          <span aria-hidden="true">${p.together?"✓":"🤝"}</span> ${r("We are doing this together")}
        </button>
      </p>
      <p class="why-hold-note small">
        ${p.together?r("On: the turns from now on are saved as “together with a grown-up”, not as done on their own."):r("Switch this on when you guide the turns yourself (hand over hand, pointing together). It stays on for this session.")}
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
    </section>`}function mm(){return l`<div class="break" role="dialog" aria-modal="true" aria-label="${r("Break")}">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">${ga("break")}</div>
        <h2>${r("Break")}</h2>
        <p>${r("Rest for as long as you need.")}</p>
        <button class="big-btn go" data-act="resume" autofocus>${r("Back to play")}</button>
        ${g==="task"&&w&&!w.done?l`<button class="soft-btn decline-btn" data-act="decline">
              <span aria-hidden="true">⏭</span> ${r("Not this one")}
            </button>`:""}
        <button class="soft-btn" data-act="stop">${r("Stop for today")}</button>
      </div>
    </div>`}function bm(){return l`<section class="play reward-screen scan-zone">
      ${Cs()}
      <h1 tabindex="-1">${Ae[p.reward].intro}</h1>
      ${Ae[p.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">${$t("finished")}</button>
    </section>`}function wm(){let x=W().sessions.find(C=>C.t===ie),$=W().child.name;return x?l`<details class="took-part" ${x.part||W().child.access==="adult"?"open":""}>
      <summary>
        ${r("For the grown-up: how did {name} take part today?",{name:$||r("your child")})}
        <small>${r("(optional)")}</small>
      </summary>
      <div
        class="took-part-choices"
        role="group"
        aria-label="${r("How {name} took part",{name:$||r("your child")})}"
      >
        ${No.map(([C,R])=>l`<button
              class="soft-btn ${x.part===C?"on":""}"
              data-act="tookPart"
              data-arg="${C}"
              aria-pressed="${String(x.part===C)}"
            >
              ${x.part===C?"✓ ":""}${R}
            </button>`)}
      </div>
      <p class="small">
        ${x.part?r("Saved with this session in Progress. Press it again to take it back."):r("It helps tell apart help with reaching the screen and help with the thinking. It does not change the turns.")}
      </p>
    </details>`:""}function xm(){let x=W().child.name,$=p.activities.reduce((C,R)=>C+R.done,0);return l`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${A.map((C,R)=>l`<span class="end-kid" style="--i:${R}">${b(Q(C))}</span>`)}
      </div>
      <h1 tabindex="-1">
        ${ga("finished")}
        ${e?r("Finished"):x?r("Finished! You did it, {name}!",{name:x}):r("Finished! You did it!")}
      </h1>
      <p class="end-stars" role="img" aria-label="${U($,"{n} star","{n} stars")}">
        ${Array.from({length:Math.min($,12)},()=>b(Go(!0)))}
      </p>
      <div class="end-actions">
        ${e?l`<button class="big-btn go" data-act="library">${r("Back to the library")}</button>`:l`<button class="big-btn go" data-act="home">🏠 ${r("Home")}</button
              ><button class="soft-btn" data-act="again-session">${r("Play again")}</button>`}
      </div>
      ${e||!ie?"":wm()} ${f?Pg(f,u):""}
      ${Yi()}
    </section>`}return{get title(){return g==="task"?Lt(zt(),W().child):r("Play")},render(){return g==="blocked"?lm():g==="choose"?dm():g==="between"?cm():g==="reward"?bm():g==="end"?xm():(m||Vi(),pm())},mounted(x){Ie=x,g==="task"&&w&&!w.done&&hg(x.querySelector(".stage"),We().cue(m,w),w.level)},unmount(){_=!1,va()},focusLost(){var x,$;return g!=="task"||!m?null:!w.done&&(($=(x=We()).focus)==null?void 0:$.call(x,m,w))||".stage [data-act]"},focusPrefer(){var x,$;return g!=="task"||!m||!(ke||m.moveFocus)?null:(ke=!1,m.moveFocus=!1,(($=(x=We()).focus)==null?void 0:$.call(x,m,w))||".stage [data-act]")},on:new Proxy({reward(x){p.reward=x,$e.tap(),Ce(r("{treat} at the end. Let’s play!",{treat:Ae[x].name})),Is()},startNext(){Is()},help(){!w||w.done||(w.level=Math.min(3,w.level+1),w.used=Math.max(w.used,w.level),H(),w.level>=3&&(to(We().model(m,w),!1,!0),Ce(We().model(m,w))))},again(){!Ho()&&m&&to(gc(),!0),Po()},voiceSwitch(){let x=!Oo();se($=>{$.child.voice=x,$.child.voiceChosen=!0}),va(),H(),x?Po():m&&to(r("Voice off. A grown-up can read the words aloud."),!0)},pause(){g==="task"&&Te()&&(Te().breaks=(Te().breaks||0)+1),j=!0,be=!1,va(),H()},why(){j=!0,be=!0,va(),H()},resume(){j=!1,be=!1,H(),Po()},changeAnswer(){yc(We().undo)},somethingElse(){yc(We().other)},answerWay(x){ws.some(([$])=>$===x)&&(se($=>{$.child.access=x}),H())},answerAid(x){x!=="big"&&x!=="slow"||(se($=>{$.child[x]=!$.child[x]}),H())},mode(x){var R;if(!((R=We().modes)!=null&&R.some(([G])=>G===x)))return;let C=zt().id;e?p.mode=x:se(G=>{let te=G.goals.find(_e=>_e.id===C);te||G.goals.push(te={id:C,on:!1,targets:null,learned:[]}),te.mode=x}),w.done||Vi(),H()},hold(){let x=Te();x.hold=x.hold!=null?null:x.cur??x.done,H()},together(){p.together=!p.together,H()},lastTogether(){let x=Mt;if(!x)return;let $=x.kind==="together"?x.orig:"together";x.a.kinds[x.kind]--,x.a.kinds[x.kind]||delete x.a.kinds[x.kind],x.a.kinds[$]=(x.a.kinds[$]||0)+1,x.kind=$,x.t&&se(C=>{let R=C.trials.find(G=>G.t===x.t&&G.g===x.g);R&&($==="together"?R.pa=1:delete R.pa)}),H()},decline(){if(g!=="task"||!w||w.done)return;let x=Te();x.breaks&&x.breaks--,x.dn=(x.dn||0)+1,x.trials--,j=!1,be=!1,va(),bc(),g==="task"&&m&&to(r("Not this one. Here is another."),!0)},addTurn(){Te().trials++,H()},stop(){im()},pop(x,$){Ae.bubbles.pop($,Ie)},note(x,$){Ae.music.note($,Ie)},musicMode(x){Ae.music.mode(x,Ie)},songAgain(){Ae.music.replay(Ie)},gardenTool(x){Ae.garden.tool(x,Ie)},pot(x){Ae.garden.pot(Number(x),Ie)},allDone(){xc()},...Ts,...$s,homeOpen(){u=!u,H()},home(){Ha("#/")},blockedLetters(){Ha("#/grown/child")},blockedGoals(){Ha("#/grown/goals")},blockedInstead(x){Ha("#/game/"+x)},blockedLibrary(x){Ha((e?`#/try/${x}`:d?`#/with/${d.id}/${x}`:`#/game/${x}`)+"/library")},tookPart(x){var $;No.some(([C])=>C===x)&&(se(C=>{let R=C.sessions.find(G=>G.t===ie);R&&(R.part=R.part===x?void 0:x),R&&!R.part&&delete R.part}),H(),dn(($=W().sessions.find(C=>C.t===ie))!=null&&$.part?r("Saved."):r("Taken back.")))},blockedOwn(x){Ha("#/grown/goals/"+x)},blockedDemo(x){Ha(`#/try/${x}/demo`)},library(){Ha("#/grown/library")},"again-session"(){Rt(Br({kid:t,game:a,words:i}))}},{get(x,$){return $ in x?x[$]:(C,R)=>{var te;if(g!=="task"||S||j||!m)return;let G=(te=We().act)==null?void 0:te[$];G&&Ns(G.call(We().act,m,w,C,Te(),zt()))}}}),drop(x,$){var C;if(g==="reward"&&((C=Ae[p.reward])!=null&&C.drop))return Ae[p.reward].drop(x,$,Ie);g!=="task"||S||j||!m||!We().drop||Ns(We().drop(m,w,x,$,Te(),zt()))}}}var Bg=()=>[["today",r("Today")],["child",r("Child")],["goals",r("Goals")],["progress",r("Progress")],["library",r("Library")],["help",r("Help")]],Rg=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Qg=()=>[r("No in-game hint"),r("Glow hint"),r("Pointing hint"),r("Answer shown")],Ux=()=>[r("no in-game hint used"),r("glow hint used"),r("pointing hint used"),r("answer shown by the game")];function _x(e,t){return Array.isArray(t.a)?t.a.filter(a=>X(a.g)).map(a=>{let o=X(a.g),i=t.k&&A.some(d=>d.id===t.k)?t.k:null,n=a.k?nc(a.k):"",s=[o.activity,U(a.d|0,"{n} turn","{n} turns")+(n?`: ${n}`:""),n?"":Ux()[Math.max(0,Math.min(3,a.p|0))],a.b?U(a.b,"asked for {n} break","asked for {n} breaks"):"",a.dn?U(a.dn,"said “not this one” once","said “not this one” {n} times"):"",a.at?r("stopped during round {n}",{n:a.at}):a.d>=a.of?"finished":""].filter(Boolean);return l`<li class="session-line">
        <span>${s.join(" · ")}</span>
        <a class="soft-btn small-btn" href="${i?`#/with/${i}/${o.id}`:`#/game/${o.id}`}"
          ><span aria-hidden="true">🔁</span> ${r("Repeat this activity")}</a
        >
      </li>`}):l`<li>
      ${U(t.of,"{done} of {n} game finished","{done} of {n} games finished",{done:t.n})}${t.stopped?" "+r("(stopped early)"):""}
    </li>`}var qg=()=>Qr().name;function Kx(e){let t=e.sessions.slice(-5).reverse();return t.length?l`<div class="card recent-sessions">
    <h2>${r("Recent sessions")}</h2>
    <ul class="session-list">
      ${t.map(a=>l`<li>
            <b
              >${Er(a.t)}${a.k&&A.find(o=>o.id===a.k)?" · "+r("with {name}",{name:A.find(o=>o.id===a.k).name}):""}</b
            >
            <ul>
              ${_x(e,a)}
            </ul>
            ${No.some(([o])=>o===a.part)?l`<p class="small took-part-note">
                  ${r("You noted: {answer}.",{answer:Je(No.find(([o])=>o===a.part)[1])})}
                </p>`:""}
          </li>`)}
    </ul>
    <p class="small honest">
      ${r("“On their own” and the hints describe the game only; a grown-up may still have helped. “Together with a grown-up” is what you marked in Grown-up controls; “You noted” is your answer at the end of a session. Breaks and stopping early are your child telling you something, not failures.")}
    </p>
  </div>`:""}var Er=e=>e?new Date(e).toLocaleDateString(De(),{day:"numeric",month:"short"}):"—",Co=(e,t)=>e.goals.find(a=>a.id===t),Xx=e=>Et.find(t=>t.id===e.area);function Jx(e){switch(e.template){case"sort":return Object.keys(Qo).flatMap((t,a,o)=>o.slice(a+1).map(i=>`${t}|${i}`));case"place":return Object.keys(ro);case"spy":return Object.keys(oo);case"build":return tn;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Gr;case"catch":return A.map(t=>t.id);case"sequence":return Object.keys(io);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(ca);case"pack":return Object.keys(fo);case"social":return Object.keys(er);case"move":return Object.keys(ar);case"help":return Object.keys(rr);case"story":return Object.keys(ir);case"model":return Object.keys(lr);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(cr);case"soundbox":return Object.keys(xt);case"thermo":return Object.keys(fr);case"turns":return Object.keys(ur);case"barrier":return Object.keys(Fg);case"missing":return Object.keys(Dg);case"enough":return Object.keys(Yg);case"myday":return Object.keys(Zt);case"changeplan":return Object.keys(gt);case"worddetective":return e.targets;case"find":return e.variant==="letter"?Bt:null;default:return null}}var Fg=y({tower:"Towers (on top)",row:"Rows (next to)",mixed:"Both (on top and next to)",which:"Which one did you mean? (long or short)"},["tower","row","mixed","which"]),Dg=y({paint:"Painting: the brush is missing",water:"Watering: the can is missing"},["paint","water"]),Yg=y({cup:"Cups",plate:"Plates",spoon:"Spoons"},["cup","plate","spoon"]);function js(e,t){var a,o,i,n,s,d,c,p,h,f,u,g,m,w;if(e.template==="sort")return t.split("|").map(S=>{var j;return((j=Qo[S])==null?void 0:j.name)||S}).join(" / ");if(e.template==="place")return ro[t]||k(t);if(e.template==="sequence")return((a=io[t])==null?void 0:a.name)||k(t);if(e.template==="follow")return U(+t,"{n} step","{n} steps");if(e.template==="hunt")return U(+t,"{n} picture","{n} pictures");if(e.template==="track")return Vp(t);if(e.template==="sounds")return r("{letter} (like {word})",{letter:t,word:((o=ca[t])==null?void 0:o[0])||""});if(e.template==="pack")return((i=fo[t])==null?void 0:i.name)||k(t);if(e.template==="social")return((n=er[t])==null?void 0:n.name)||k(t);if(e.template==="move")return((s=ar[t])==null?void 0:s.name)||k(t);if(e.template==="help")return((d=rr[t])==null?void 0:d.name)||k(t);if(e.template==="story")return((c=ir[t])==null?void 0:c.title)||k(t);if(e.template==="model")return((p=lr[t])==null?void 0:p.name)||k(t);if(e.template==="tenframe")return r("{a} and {b} make 10",{a:t,b:10-t});if(e.template==="retell")return((h=cr[t])==null?void 0:h.title)||k(t);if(e.template==="soundbox")return`${t} (${(xt[t]||[]).join("-")})`;if(e.template==="brave")return((f=ra[t])==null?void 0:f.fear)||k(t);if(e.template==="thermo")return((u=fr[t])==null?void 0:u.text)||k(t);if(e.template==="turns")return r("Build: {thing}",{thing:((g=ur[t])==null?void 0:g.name)||t});if(e.template==="barrier")return Fg[t]||k(t);if(e.template==="missing")return Dg[t]||k(t);if(e.template==="enough")return Yg[t]||k(t);if(e.template==="myday")return((m=Zt[t])==null?void 0:m.name)||k(t);if(e.template==="changeplan")return((w=gt[t])==null?void 0:w.name)||k(t);if(e.template==="worddetective")return t;if(e.variant==="letter")return`${t} (${an[t]})`;if(e.template==="build")return t;if(e.template==="count"&&String(t).includes("+"))return String(t).replace("+"," + ");if(e.template==="count")return U(+t,"{n} thing","{n} things");if(e.template==="pairs")return U(+t,"{n} pair","{n} pairs");if(e.template==="pattern")return r("{pattern} pattern",{pattern:t.split("").join("-")});if(e.template==="feel")return k(t);if(e.template==="catch"){let S=A.find(j=>j.id===t);return e.variant==="clue"?`${(S==null?void 0:S.name)||t} (${po[t]})`:(S==null?void 0:S.name)||k(t)}return Vo(t)?v(t):k(t)}var zs=e=>["find","spy","ask","build","myday"].includes(e.template)&&e.variant!=="letter";function Ls(e="today",t=""){Bg().some(([i])=>i===e)||(e="today");let a={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{get title(){return r("Grown-ups")},render(){let i=W();return l`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${r("Back to the circle")}</a>
          <a class="privacy-link" href="${qr()}">${r("Privacy")}</a>
          <h1 tabindex="-1">
            ${r("Grown-ups")}${i.child.name?l` · <span class="child-name">${i.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="${r("Grown-ups sections")}">
          ${Bg().map(([n,s])=>l`<a
                href="#/grown/${n}"
                class="tab ${n===e?"on":""}"
                ${n===e?l`aria-current="page"`:""}
                >${s}</a
              >`)}
        </nav>
        ${ey()}
        ${a.message?l`<p class="notice ${a.warn?"warn":"ok"}" role="status">${a.message}</p>`:""}
        <div class="grown-body">${oy[e](i,a)}</div>
        ${Yi()}
      </section>`},mounted(){if(a.message="",a.warn=!1,e==="goals"&&t){let i=document.getElementById("goal-"+t);if(i){i.classList.add("goal-focus"),i.scrollIntoView({block:"start"});let n=i.querySelector("h3");n.tabIndex=-1,n.focus({preventScroll:!0})}t=""}},on:{...Vg(a),...Ts,...$s,field(i,n){let s=n.dataset.key;se(d=>{d.child[s]=n.type==="range"||s==="activities"?Number(i):i}),H()},band(i){se(n=>{n.child.band=i||""}),H()},check(i,n){se(s=>{s.child[n.dataset.key]=!!i,n.dataset.key==="voice"&&(s.child.voiceChosen=!0)}),H()},progressGoal(i){a.progressGoal=i||null,H()},query(i){a.query=i,H()},importFile(i){let n=i==null?void 0:i[0];n&&n.text().then(s=>{try{let d=Qc(s);a.message=(d.media?U(d.media,"Practice file restored, with 1 photo or recording.","Practice file restored, with {n} photos and recordings."):r("Practice file restored."))+(d.mediaSkipped?" "+r("Its photos and recordings were too large for this browser and were left out."):"")+(d.device?" "+r("Its course notes are restored separately, in the classic library: My practice → Keep your practice safe."):"")}catch(d){a.message=d.message||r("That file could not be read.")}H()})},photo(i,n){let s=i==null?void 0:i[0];s&&ty(s).then(d=>{Dr(Xr(n.dataset.target),d),a.message=r("Photo saved on this device."),H()})}}}}function ey(){var t;let e=Ec();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":l`<p class="notice warn" role="status">
    ${e.persistent?r("Some saved practice could not be read and was kept aside safely. New practice is saving normally."):r("This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it.")}
  </p>`}function Vg(e){let t=(o,i)=>o.includes(i)?o.filter(n=>n!==i):[...o,i],a=(o,i)=>{let n=o.goals.find(s=>s.id===i);return n||o.goals.push(n={id:i,on:!1,targets:null,learned:[]}),n};return{goalOn(o){se(i=>{let n=a(i,o);n.on=!n.on,n.on&&(n.picked=Date.now())}),H()},todayAdd(o){X(o)&&(se(i=>{var d;let n=new Date().toDateString(),s=((d=i.child.todayAdd)==null?void 0:d.d)===n?i.child.todayAdd.ids||[]:[];i.child.todayAdd={d:n,ids:s.includes(o)?s.filter(c=>c!==o):[...s,o]}}),H())},openTarget(o){e.open=e.open===o?null:o,H()},addTarget(o){let[i,n]=o.split("::");se(s=>{var h;let d=a(s,i),c=X(i),p=(h=d.targets)!=null&&h.length?d.targets:[...pe(c,null,s.child)];p.includes(n)||p.push(n),d.targets=p}),e.query="",H()},removeTarget(o){let[i,n]=o.split("::");se(s=>{var h;let d=a(s,i),c=X(i),p=((h=d.targets)!=null&&h.length?d.targets:[...pe(c,null,s.child)]).filter(f=>f!==n);d.targets=p.length?p:null}),e.open=null,H()},resetTargets(o){se(i=>{a(i,o).targets=null}),H()},learned(o){let[i,n]=o.split("::");se(s=>{let d=a(s,i);d.learned=t(d.learned||[],n)}),H()},real(o){se(i=>{i.real[o]?delete i.real[o]:i.real[o]=Date.now()}),H()},removePhoto(o){Dr(Xr(o),null),H()},async rec(o){e.recording=o,H();try{let i=await rp(3);Dr(qa(o),i),e.message=r("Recorded “{text}”.",{text:o})}catch{e.message=r("The microphone is not available. Check the browser’s permission for this page.")}e.recording=null,H()},listen(o){Ce(o,{force:!0})},unrecord(o){Dr(qa(o),null),H()},access(o){se(i=>{i.child.access=o}),H()},helpStyle(o){se(i=>{i.child.help=o}),H()},reward(o){se(i=>{let n=t(i.child.rewards,o);i.child.rewards=n.length?n:i.child.rewards}),H()},letter(o){se(i=>{i.child.taught=Bt.filter(n=>t(i.child.taught,o).includes(n))}),H()},exportFile(){let o=new Blob([Rc()],{type:"application/json"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e3),e.message=r("A copy of the practice, with its photos and recordings, was saved to your downloads."),H()},askReset(){e.confirmReset=!e.confirmReset,H()},reset(){let o=Bc();e.confirmReset=!1,e.warn=!o,e.message=o?r("Everything was cleared from this browser: this app and the classic library. Copies you downloaded are not affected; delete those files yourself."):r("This browser would not let the app remove everything. To be sure, clear this site’s data in the browser’s settings."),H()},print(){window.print()},setLanguage(o){Ro.some(i=>i.code===o)&&(se(i=>{i.child.lang=o}),Xi(o))},tryVoice(){Ce(r("Hello. Shall we play together? Can you find the cup?"),{force:!0})}}}function ty(e,t=360){return new Promise((a,o)=>{let i=new Image;i.onload=()=>{let n=document.createElement("canvas"),s=Math.min(i.width,i.height);n.width=n.height=t,n.getContext("2d").drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(i.src),a(n.toDataURL("image/jpeg",.82))},i.onerror=o,i.src=URL.createObjectURL(e)})}function ay(e){var o;let t=(((o=e.home)==null?void 0:o.saved)||[]).filter(i=>la[i]),a=Object.keys(la).filter(i=>!t.includes(i));return l`<div class="card home-section">
    <h2>${r("Try it at home")}</h2>
    <p class="small">
      ${r("Short cards for trying a game’s idea away from the screen, with real things. Read one, put the device down, and try it when it suits you both.")}
    </p>
    ${t.length?t.map(i=>vs(i,"today")):l`<p>${r("No saved cards yet.")}</p>`}
    ${a.length?l`<details
          class="home-more"
          ${a.some(i=>{var n,s;return((s=(n=e.home)==null?void 0:n.done)==null?void 0:s[i])===new Date().toDateString()})?"open":""}
        >
          <summary>
            ${t.length?r("More home cards"):r("See the home cards")} (${a.length})
          </summary>
          ${a.map(i=>vs(i,"today"))}
        </details>`:""}
  </div>`}var oy={today(e){let t=Zo(e)?[]:ol(e),a=Jr(e),o=al(e),i=ne(e.child),n=new Set(t.map(f=>X(f.id).area)),s=[...qe.filter(f=>n.has(f.area)&&(!f.band||f.band===i)),...(en[i]||[]).map(X)].filter((f,u,g)=>f&&g.indexOf(f)===u&&!t.some(m=>m.id===f.id)).slice(0,4),d=e.sessions.slice(-1)[0],c=bg(e),p=e.trials.filter(f=>f.g==="calm-choose").slice(-1)[0],h=e.trials.filter(f=>new Date(f.t).toDateString()===new Date().toDateString()).length;return l` <div class="card hero-card">
        <h2>${r("Today’s session")}</h2>
        <p ${t.length?"":"hidden"}>
          ${U(t.length,"{n} short activity, then {treats}.","{n} short activities, then {treats}.",{treats:e.child.rewards.map(f=>{var u;return Je((u=Ae[f])==null?void 0:u.name)}).filter(Boolean).join(" or ")})}
          ${r("About {min}–{max} minutes.",{min:t.length*2,max:t.length*3})}
        </p>
        <ol class="plan-list">
          ${t.map(f=>{let u=X(f.id),g=o.includes(f.id);return l`<li>
              <span class="plan-icon">${b(dt[u.template].icon)}</span
              ><span
                ><b>${u.activity}</b
                ><small>${u.title}${g?" · "+r("added for today"):""}</small></span
              >
              ${g?l`<button class="soft-btn small-btn" data-act="todayAdd" data-arg="${u.id}">
                    ${r("Take out")}
                  </button>`:""}
            </li>`})}
        </ol>
        ${(()=>{let f=ei(e);return f.length?l`<p class="notice warn plan-note" role="status">
            ${Zo(e)?l`<b>${r("None of the planned games can be played now.")}</b> `:""}${r("Not in today’s session:")}
            ${f.map((u,g)=>l`${g?"; ":""}<b>${X(u.id).activity}</b> ${r(u.why)}`)}.
            ${f.some(u=>u.why==="needs more taught letters")?l`<a href="#/grown/child">${r("Review taught letters")}</a>`:""}
            ${Zo(e)?r("Play will ask what to do instead."):""}
          </p>`:""})()}
        ${a.length?"":l`<p class="small">
              ${r("No goals chosen yet, so these are games for your child’s age. Choose goals in {goals} and they will lead every session.",{goals:l`<a href="#/grown/goals">${r("Goals")}</a>`})}
            </p>`}
        ${s.length?l`<details class="today-add">
              <summary>${r("Add a game for today only")}</summary>
              <div class="today-add-list">
                ${s.map(f=>l`<button class="pick-goal" data-act="todayAdd" data-arg="${f.id}">
                      <span class="pg-icon">${b(dt[f.template].icon)}</span
                      ><span><b>+ ${f.activity}</b><small>${f.title}</small></span>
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
            ${h?U(h,"{n} turn today.","{n} turns today."):r("No turns yet today.")}
            ${d?d.stopped?r("Last session: {date}, {done} of {n} activities (stopped early, which is fine).",{date:Er(d.t),done:d.n,n:d.of}):r("Last session: {date}, {done} of {n} activities.",{date:Er(d.t),done:d.n,n:d.of}):""}
          </p>
          ${p?l`<p class="calm-note">
                ${M(p.x)}
                ${r("Last calm choice: {choice} ({date}). Offer it for real when feelings are big.",{choice:l`<b>${v(p.x)}</b>`,date:Er(p.t)})}
              </p>`:""}
          <a href="#/grown/progress">${r("See progress →")}</a>
        </div>
        <div class="card">
          <h2>${r("Carry it into the day")}</h2>
          <ul class="away">
            ${t.map(f=>l`<li><b>${X(f.id).activity}:</b> ${X(f.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${ay(e)}
      ${c.length?l`<div class="card">
            <h2>${r("Worth a look")}</h2>
            <ul class="tips">
              ${c.map(f=>l`<li class="tip-${f.kind}">${f.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,o=At(),i=[r("well done"),r("try again"),r("lets play")];return l`${Ro.length>1?l`<div class="card">${Ug()}</div>`:""}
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
            ${ms.map(([n,s,d])=>l`<button
                  class="option ${a.access===n?"on":""}"
                  data-act="access"
                  data-arg="${n}"
                  aria-pressed="${String(a.access===n)}"
                >
                  <b>${s}</b><small>${d}</small>
                </button>`)}
          </div>
          <h3>${r("Make answering easier")}</h3>

          ${bs.map(([n,s])=>l`<label class="check"
                ><input
                  type="checkbox"
                  id="f-${n}"
                  data-change="check"
                  data-key="${n}"
                  ${a[n]?"checked":""}
                />
                ${s}</label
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
            ${[["",r("Follow the age"),a.age?r("Now: {band}",{band:ne(a).replace("-","–")}):r("Without an age: 3–5")],...ka.map(n=>[n.id,n.name,n.about])].map(([n,s,d])=>l`<button
                  class="option ${(a.band||"")===n?"on":""}"
                  data-act="band"
                  data-arg="${n}"
                  aria-pressed="${String((a.band||"")===n)}"
                >
                  <b>${s}</b><small>${d}</small>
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
              ${[1,2,3,4,5].map(n=>l`<option value="${n}" ${a.activities===n?"selected":""}>${n}</option>`)}
            </select></label
          >
        </div>
        <p class="label">${r("Treats to choose from at the end")}</p>
        <div class="chips">
          ${Object.values(Ae).map(n=>l`<button
                class="chip ${a.rewards.includes(n.id)?"on":""}"
                data-act="reward"
                data-arg="${n.id}"
                aria-pressed="${String(!!a.rewards.includes(n.id))}"
              >
                ${n.name}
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
              ${ry(a)}
              <button class="soft-btn" data-act="tryVoice">🔊 ${r("Try the voice")}</button>
              ${Xs()?"":l`<p class="small">
                    ${r("This browser has no built-in voice. Your own recordings still play.")}
                  </p>`}`:l`<p class="small no-computer-voice">
              ${r("In {language} the app does not use a computer voice: the voices that browsers offer for it do not sound good enough yet. The words stay on the screen for a grown-up to read aloud. Words you record in your own voice (below) are played when the voice is on.",{language:qg()})}
            </p>`}
        <h3>${r("Your own voice")}</h3>
        <p class="small">
          ${r("Record these in your voice; they are used instead of the computer voice. Words for each target can be recorded in Goals.")}
        </p>
        <ul class="rec-list">
          ${i.map(n=>Zg(n,o,t))}
        </ul>
      </div>
      ${Le()?l`<div class="card">
            <h2>${r("Letters taught so far")}</h2>
            <p class="small">
              ${r("Letter and word games only use these letters. Add a letter when it has been taught away from the screen.")}
            </p>
            ${(()=>{let n=qe.map(s=>({g:s,list:Gg(e,s,Co(e,s.id))})).filter(s=>s.list.length);return n.length?l`<p class="notice warn wait-note" role="status">
                    ${r("Some of your own words need letters not taught yet, so they wait:")}
                    ${n.map(({g:s,list:d},c)=>l`${c?"; ":""}${s.activity}: ${d.map(p=>p.w).join(", ")}`)}.
                  </p>`:""})()}
            <div class="chips letters">
              ${Bt.map(n=>l`<button
                    class="chip letter ${a.taught.includes(n)?"on":""}"
                    data-act="letter"
                    data-arg="${n}"
                    aria-pressed="${String(!!a.taught.includes(n))}"
                  >
                    ${n}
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
          <a href="${qr()}">${r("Privacy notice")}</a>.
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
      ${pc()}
      ${Et.filter(a=>Ye(a)).map(a=>{let o=qe.filter(i=>i.area===a.id&&Ye(i));return l`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${o.map(i=>iy(e,t,i))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,o=mg(e,14,a),i=[...new Set(e.trials.map(n=>n.g))].filter(n=>X(n)).map(n=>Co(e,n)||{id:n,on:!1,targets:null,learned:[]});return l`${Kx(e)}
      <div class="card">
        <h2>${r("The last two weeks")}</h2>
        <label class="field inline"
          >${r("Show")}
          <select id="f-pg" data-change="progressGoal">
            <option value="">${r("all goals")}</option>
            ${qe.filter(n=>Ye(n)||n.id===a).map(n=>l`<option value="${n.id}" ${a===n.id?"selected":""}>${n.title}</option>`)}
          </select></label
        >
        ${dy(o)}
        <p class="legend">
          ${Qg().map((n,s)=>l`<span><i style="background:${Rg[s]}"></i>${n}</span>`)}
        </p>
        <p class="small honest">
          ${r("These numbers show what happened on the screen. Only you can tell whether your child uses a word or skill in everyday life, so “learned” is always your decision.")}
        </p>
        <button class="soft-btn" data-act="print">🖨 ${r("Print or save as PDF")}</button>
      </div>
      ${i.length?i.map(n=>py(e,n)):e.sessions.length?"":l`<div class="card">
              <p>
                ${r("No practice yet. Start a session from {today}.",{today:l`<a href="#/grown/today">${r("Today")}</a>`})}
              </p>
            </div>`}`},library(e){let t=e.child.name?r("{name}’s settings",{name:e.child.name}):r("this child’s settings");return l` <p class="intro">
        ${r("Every activity uses the same help button, the same stars and the same treat at the end. Try one with your child (trying does not change progress), or add it to the plan.")}
        ${r("{try} uses {whose} (taught letters, own words, age and access), so you see what they would see. {demo} shows the game’s example content instead.",{try:l`<b>${r("Try")}</b>`,whose:t,demo:l`<b>${r("Demo")}</b>`})}
      </p>
      ${pc()}
      ${Et.filter(a=>Ye(a)).map(a=>l`<section class="area" style="--area:${a.colour}">
            <h2 class="area-name">${a.name}</h2>
            <div class="lib-grid">
              ${qe.filter(o=>o.area===a.id&&Ye(o)).map(o=>{var n;let i=(n=Co(e,o.id))==null?void 0:n.on;return l`<article class="lib-card">
                  <span class="lib-icon">${b(dt[o.template].icon)}</span>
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
          ${Le()?"":r("The classic library is in English only for now.")}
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
        ${Fi.map((e,t)=>l`<b>${t}. ${e}</b>${t<3?" → ":""}`)}.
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
      ${Le()?"":l`<h2>${r("Languages")}</h2>
            <p>
              ${r("The translations are new and are still being checked by native speakers.")}
              ${r("The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.")}
            </p>`}
      <p>
        ${r("{classic} has the earlier games and the research notes behind them.",{classic:l`<a href="classic.html">${r("The classic library")}</a>`})}
        ${Le()?"":r("The classic library is in English only for now.")}
      </p>
    </div>`}};function ry(e){let t=gn();if(!t.length)return Xs()?l`<p class="small">
          ${r("This browser shows no {language} voice that runs on this device, so the app stays silent and the words stay on the screen. (Online voices are not used: they would send the words to the voice provider.) Your own recordings still play.",{language:qg()})}
        </p>`:"";let a=op();return l`<label class="field"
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
    </p>`}var Ms,Eg;try{(Eg=(Ms=globalThis.speechSynthesis)==null?void 0:Ms.addEventListener)==null||Eg.call(Ms,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&H()})}catch{}function Zg(e,t,a){let o=!!t[qa(e)],i=e===r("lets play")?r("Let’s play"):e[0].toUpperCase()+e.slice(1);return l`<li class="rec-row">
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
  </li>`}function iy(e,t,a){var h,f;let o=Co(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},i=!!((h=o.targets)!=null&&h.length),n=pe(a,o,e.child),s=new Map(gs(e,o).map(u=>[u.target,u])),d=Jx(a),c=At(),p=(f=t.open)!=null&&f.startsWith(a.id+"::")?t.open.split("::")[1]:null;return l`<article class="goal ${o.on?"on":""}" id="goal-${a.id}">
    <header class="goal-head">
      <span class="goal-icon">${b(dt[a.template].icon)}</span>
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
              ${n.map(u=>{var w;let g=s.get(u),m=(w=o.learned)==null?void 0:w.includes(u);return l`<button
                  class="chip target ${m?"learned":""} ${(g==null?void 0:g.status)==="ready"?"ready":""} ${p===u?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${u}"
                  aria-expanded="${String(p===u)}"
                >
                  ${m?"★ ":""}${js(a,u)}${lo(u)&&zs(a)?" 📷":""}${c[qa(u)]?" 🎙":""}
                </button>`})}
            </div>
            ${ny(e,a,o)}
            ${p?sy(e,t,a,o,p,s.get(p)):""}
            ${ly(t,a,n,d)}
          </div>`}
  </article>`}function Gg(e,t,a){let o=e.child.taught||[];return rn(t,a,e.child).map(i=>({w:i,need:[...new Set([...String(i)].filter(n=>!o.includes(n)))]}))}function ny(e,t,a){let o=Gg(e,t,a);if(!o.length)return"";let i=!pe(t,a,e.child).length;return l`<p class="notice warn wait-note" role="status">
    ${i?l`<b>${r("No words can be used yet.")}</b> `:""}${r("Waiting for letters:")}
    ${o.map(({w:n,need:s},d)=>l`${d?", ":""}<b>${n}</b> ${r("(needs {letters})",{letters:s.join(", ")})}`)}.
    ${r("They stay saved and come back by themselves when those letters are marked as taught (Child settings).")}
    ${i?r("Until then this game is not offered in a session."):""}
  </p>`}function sy(e,t,a,o,i,n){var p;let s=(p=o.learned)==null?void 0:p.includes(i),d=`${a.id}::${i}`,c=At();return l`<div class="target-panel">
    ${zs(a)&&Vo(i)?l`<div class="tp-pics">${M(i)}${lo(i)?M(i,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${js(a,i)}</h4>
      <p class="small">
        ${n!=null&&n.tries?U(n.tries,"{n} turn.","{n} turns.")+" "+r("No in-game hint in {own} of the last {of}. Last: {date}.",{own:n.ownOfLastFive,of:n.lastFive,date:Er(n.lastTime)}):r("Not practised yet.")}
      </p>
      ${(n==null?void 0:n.status)==="ready"?l`<p class="small ready-note">
            ${r("Went well 3 times in a row on the screen. Does your child know it in real life too?")}
          </p>`:""}
      <div class="row">
        <button
          class="soft-btn ${s?"on":""}"
          data-act="learned"
          data-arg="${d}"
          aria-pressed="${String(!!s)}"
        >
          ${s?"★ "+r("Learned (tap to undo)"):"☆ "+r("Mark as learned")}
        </button>
        ${zs(a)&&Vo(i)?l`<label class="soft-btn file-btn"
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
        ${zs(a)?Zg(i,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${d}">
          ${r("Remove from the list")}
        </button>
      </div>
    </div>
  </div>`}function ly(e,t,a,o){if(o){let n=o.filter(s=>!a.includes(s));return n.length?l`<details class="add">
      <summary>+ ${r("Add targets")}</summary>
      <div class="chips">
        ${n.map(s=>l`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${js(t,s)}
            </button>`)}
      </div>
    </details>`:""}let i=e.query&&e.open===`search:${t.id}`?sp(e.query,18).filter(n=>!a.includes(n)):[];return l`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${i.map(n=>l`<button class="pick" data-act="addTarget" data-arg="${t.id}::${n}">
            ${M(n)}<span>${v(n)}</span>
          </button>`)}
    </div>
    ${e.query&&!i.length?l`<p class="small">${r("No pictures found for “{query}”.",{query:e.query})}</p>`:""}
  </details>`}function dy(e){let i=Math.max(4,...e.map(p=>p.levels.reduce((h,f)=>h+f,0))),n=(640-28*2)/e.length,s=e.map((p,h)=>{let f=172,u=28+h*n+n*.18,g=p.levels.map((w,S)=>{if(!w)return"";let j=w/i*(200-28*2);return f-=j,`<rect x="${u.toFixed(1)}" y="${f.toFixed(1)}" width="${(n*.64).toFixed(1)}" height="${j.toFixed(1)}" fill="${Rg[S]}"><title>${p.date.toLocaleDateString(De())}: ${w} × ${Je(Qg()[S])}</title></rect>`}).join(""),m=h%2===0||e.length<10?`<text x="${(u+n*.32).toFixed(1)}" y="192" text-anchor="middle">${p.date.getDate()}</text>`:"";return g+m}).join(""),d=e.reduce((p,h)=>p+h.levels.reduce((f,u)=>f+u,0),0),c=e.reduce((p,h)=>p+h.levels[0],0);return l`<figure class="chart">
    <svg
      viewBox="0 0 ${640} ${200}"
      role="img"
      aria-label="${U(d,"{n} turn in two weeks, {own} with no in-game hint","{n} turns in two weeks, {own} with no in-game hint",{own:c})}"
    >
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${i}</text>
      ${b(s)}
    </svg>
    <figcaption>
      ${d?U(d,"{n} turn in the last two weeks; {own} with no in-game hint.","{n} turns in the last two weeks; {own} with no in-game hint.",{own:c}):r("No turns in the last two weeks yet.")}
    </figcaption>
  </figure>`}function cy(e,t){let a=e.trials.filter(d=>d.g===t&&d.ok).slice(-10),{breaks:o,stopped:i,declined:n}=gg(e,t);if(!a.length&&!o&&!i&&!n)return"";let s=ug(a);return l`<p class="how-went small">
    ${a.length?l`<b>${U(a.length,"The last turn:","The last {n} turns:")}</b> ${nc(s)}.`:""}
    ${o||i||n?l`<span
          >${r("In the last two weeks:")}
          ${[o?U(o,"asked for {n} break","asked for {n} breaks"):"",n?U(n,"said “not this one” to 1 turn","said “not this one” to {n} turns"):"",i?U(i,"stopped once before the end","stopped {n} times before the end"):""].filter(Boolean).join(", ")}.</span
        >`:""}
  </p>`}function py(e,t){let a=X(t.id),o=gs(e,t).filter(n=>n.tries),i={new:r("New"),learning:r("Practising"),ready:r("Check in real life"),learned:"★ "+r("Learned")};return l`<div class="card progress-goal" style="--area:${Xx(a).colour}">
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
          ${o.map(n=>l`<tr>
                <th scope="row">${js(a,n.target)}</th>
                <td>${n.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${n.ownOfLastFive/Math.max(1,n.lastFive)*100}%"></i
                  ></span>
                  ${r("{done} of {n}",{done:n.ownOfLastFive,n:n.lastFive})}
                </td>
                <td>${n.lastHelp===null?"—":Fi[n.lastHelp]}</td>
                <td class="status-${n.status}">
                  ${a.template==="ask"||a.template==="calm"?r("Chosen"):a.template==="missing"?r("Solved"):i[n.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${n.target}"
                      ${n.real?"checked":""}
                    />
                    ${n.real?Er(n.real):r("Not yet")}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${cy(e,t.id)}
    ${a.template==="ask"?l`<p class="small">
          ${r("Any request is right in Ask Teddy, so this shows what your child chose to ask for.")}
        </p>`:""}
    ${a.template==="missing"?hy(e,t.id):""}
    ${a.template==="worddetective"?gy(e,t.id):""}
    ${a.template==="barrier"?fy(e,t.id):""}
    ${a.template==="clarify"?uy(e,t.id):""}
  </div>`}var Ss=y({ask:"Asked for it",other:"Found another way",help:"Asked for help",finish:"Said “finished”"},["ask","other","help","finish"]);function hy(e,t){let a=e.trials.filter(i=>i.g===t&&Ss[i.how]).map(i=>i.how);if(!a.length)return"";let o=i=>a.filter(n=>n===i).length;return l`<p class="small solved-ways">
    ${r("How your child solved it:")}
    ${Object.keys(Ss).filter(i=>i!=="finish"||o(i)).map(i=>`${Ss[i]}: ${o(i)}`).join(" · ")}.
    ${r("Last time: {way}. Every way is a good one.",{way:Je(Ss[a[a.length-1]])})}
  </p>`}function fy(e,t){let a=e.trials.filter(i=>i.g===t&&i.x==="which"&&i.ok&&i.how);if(!a.length)return"";let o=i=>a.filter(n=>n.how===i).length;return l`<p class="small which-one">
    ${r("“Which one did you mean?” turns finished: {n}. Said which one before Teddy asked: {ahead} · added it when Teddy asked: {asked}.",{n:a.length,ahead:o("ahead"),asked:o("asked")})}
    ${r("Both are good: the second is the repair this turn practises. This is what happened on the screen; whether your child does it in real talk is for you to notice.")}
  </p>`}function uy(e,t){let a=e.trials.filter(i=>i.g===t&&i.ok&&typeof i.ca=="number");if(!a.length)return"";let o=i=>a.reduce((n,s)=>n+(s[i]||0),0);return l`<p class="small asked-guessed">
    ${U(a.length,"When Teddy was not clear (over 1 turn):","When Teddy was not clear (over {n} turns):")}
    ${U(o("ca"),"asked first once","asked first {n} times")} ·
    ${U(o("cg"),"guessed once","guessed {n} times")}.
    ${r("A guess is not a mistake; asking is what this game practises. This is what happened on the screen; notice whether your child asks when they have not understood in real talk.")}
  </p>`}function gy(e,t){let a=e.trials.filter(n=>n.g===t&&n.ok&&(n.b===0||n.b===1));if(!a.length)return"";let o=[...new Set(a.map(n=>n.x))].slice(-8).join(", "),i=n=>a.filter(s=>s[n]===1).length;return l`<div class="small built-meant">
    <p>
      ${U(a.length,"On the screen, over 1 word ({words}):","On the screen, over {n} words ({words}):",{words:o})}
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
  </div>`}function Ug(){if(Ro.length<2)return"";let e=De();return l`<div class="lang-pick">
    <p class="label" id="lang-label">${r("Language")}${e==="en"?"":" · Language"}</p>
    <div class="chips" role="group" aria-labelledby="lang-label">
      ${Ro.map(t=>l`<button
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
  </div>`}function pc(){return Le()?"":l`<p class="notice english-only">
    ${r("The letter-sound, word-building, rhyme and word-meaning games are offered in English only for now: they are built on English spelling and sounds, and proper versions need content made for each language.")}
  </p>`}function _g(){let e=0,t="",a=!1;W().child.setUp||se(n=>{n.goals.forEach(s=>s.on=!1)});let o=()=>[r("About your child"),r("How they answer"),r("What to practise"),r("The treat")];return{get title(){return r("Set up")},render(){let n=W(),s=n.child,d=[()=>l`${Ug()}
            <p>
              ${r("This helps the app talk to your child. It is saved only in this browser on this device and is not sent anywhere. A first name or a nickname is enough; at school, use a nickname.")}
              <a href="${qr()}">${r("Privacy notice")}</a>
            </p>
            <div class="fields">
              <label class="field"
                >${r("Your child’s name or nickname (optional)")}<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${s.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >${r("Age (optional)")}<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${s.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,()=>l`<div class="options">
              ${ms.map(([c,p,h])=>l`<button
                    class="option ${s.access===c?"on":""}"
                    data-act="access"
                    data-arg="${c}"
                    aria-pressed="${String(s.access===c)}"
                  >
                    <b>${p}</b><small>${h}</small>
                  </button>`)}
            </div>
            ${Ba()?l`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-voice"
                    data-change="check"
                    data-key="voice"
                    ${s.voice?"checked":""}
                  />
                  ${r("Speak the instructions out loud")}</label
                >`:""}
            <p class="label">${r("Make answering easier")}</p>
            ${bs.map(([c,p])=>l`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-${c}"
                    data-change="check"
                    data-key="${c}"
                    ${s[c]?"checked":""}
                  />
                  ${p}</label
                >`)}`,()=>{let c=ne(s),p=qe.filter(g=>{var m;return((m=Co(n,g.id))==null?void 0:m.on)&&Ye(g)}),h=g=>(!g.band||g.band===c)&&Ye(g),f=t?qe.filter(g=>g.area===t&&h(g)).sort((g,m)=>(m.band===c)-(g.band===c)).slice(0,4):[],u=g=>{var w;let m=!!((w=Co(n,g.id))!=null&&w.on);return l`<button
              class="pick-goal ${m?"on":""}"
              data-act="goalOn"
              data-arg="${g.id}"
              aria-pressed="${String(!!m)}"
            >
              <span class="pg-icon">${b(dt[g.template].icon)}</span
              ><span><b>${g.activity}</b><small>${g.title}</small></span>
            </button>`};return l`<p class="setup-ask"><b>${r("What would you like to practise today?")}</b></p>
            <div class="area-choose" role="group" aria-label="${r("What to practise")}">
              ${Et.filter(g=>Ye(g)).map(g=>l`<button
                    class="area-chip ${t===g.id?"on":""}"
                    style="--area:${g.colour}"
                    data-act="setupArea"
                    data-arg="${g.id}"
                    aria-pressed="${String(t===g.id)}"
                  >
                    ${g.name}
                  </button>`)}
            </div>
            ${t?l`<fieldset class="area-pick" style="--area:${Et.find(g=>g.id===t).colour}">
                  <legend>${r("Games for: {area}",{area:Et.find(g=>g.id===t).name})}</legend>
                  ${f.map(u)}
                </fieldset>`:""}
            <p class="small">
              ${r("In the plan: {games}. You can change this any time in Goals.",{games:p.length?p.map(g=>g.activity).join(", "):r("nothing yet (choose one or two games)")})}
            </p>
            ${pc()}
            <button class="soft-btn" data-act="setupAll" aria-expanded="${String(a)}">
              ${a?r("Hide the full library"):r("Show the full library")}
            </button>
            ${a?Et.filter(g=>Ye(g)).map(g=>l`<fieldset class="area-pick" style="--area:${g.colour}">
                      <legend>${g.name}</legend>
                      ${qe.filter(m=>m.area===g.id&&Ye(m)).map(m=>{var S;let w=!!((S=Co(n,m.id))!=null&&S.on);return l`<button
                          class="pick-goal ${w?"on":""}"
                          data-act="goalOn"
                          data-arg="${m.id}"
                          aria-pressed="${String(!!w)}"
                        >
                          <span class="pg-icon">${b(dt[m.template].icon)}</span
                          ><span><b>${m.title}</b><small>${m.activity}</small></span>
                        </button>`})}
                    </fieldset>`):""}`},()=>l`<p>${r("At the end of each session your child chooses a treat. Pick the ones to offer.")}</p>

            <div class="reward-choices">
              ${Object.values(Ae).map(c=>l`<button
                    class="reward-choice ${s.rewards.includes(c.id)?"on":""}"
                    data-act="reward"
                    data-arg="${c.id}"
                    aria-pressed="${String(!!s.rewards.includes(c.id))}"
                  >
                    ${b(c.icon)}<b>${c.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >${r("Activities before the treat")}
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(c=>l`<option value="${c}" ${s.activities===c?"selected":""}>${c}</option>`)}
              </select></label
            >`][e];return l`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> ${r("Back to the circle")}</a>
          <a class="privacy-link" href="${qr()}">${r("Privacy")}</a>
          <h1 tabindex="-1">${r("Set up for your child")}</h1>
        </header>
        <ol class="steps" aria-label="${r("Steps")}">
          ${o().map((c,p)=>l`<li
                class="${p===e?"on":p<e?"done":""}"
                ${p===e?l`aria-current="step"`:""}
              >
                ${c}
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
      </section>`},on:{...Vg({}),field:Ls().on.field,check:Ls().on.check,next(){e++,H(!0)},setupArea(n){t=t===n?"":n,H()},setupAll(){a=!a,H()},back(){e--,H(!0)},finish(){se(n=>{n.child.setUp=!0,n.goals.some(s=>s.on)||n.goals.forEach(s=>s.on=!0)}),location.hash="#/grown/today"}}}}function Kg(e){let t=T(Date.now()),a=4+t.int(6),o=3+t.int(6),i=a+o,n=t.shuffle([i,i+2,i-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(l`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">${r("For grown-ups: what is {a} + {b}?",{a,b:o})}</h2>
      <div class="gate-answers">
        ${n.map(h=>l`<button class="gate-answer" data-n="${h}">${h}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">${r("Cancel")}</button>
    </div>`);let d=document.activeElement,c=()=>{var h;s.remove(),document.removeEventListener("keydown",p,!0),(h=d==null?void 0:d.focus)==null||h.call(d)},p=h=>h.key==="Escape"&&c();s.addEventListener("click",h=>{let f=h.target.closest("button");if(!f&&h.target===s)return c();if(f){if(f.classList.contains("gate-cancel"))return c();Number(f.dataset.n)===i?(c(),e()):(f.classList.add("nope"),f.disabled=!0)}}),document.addEventListener("keydown",p,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}var Xg=y({"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"},["know-things","know-food","count-5","count-10","catch-names","catch-clues"]);function my(e=W()){return qe.filter(t=>pe(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function Jg(){return{get title(){return r("All games")},render(){let e=my(),t=ne(W().child),a=i=>l`<button
          class="game-card ${i.band?"band-"+i.band:""}"
          style="--area:${Et.find(n=>n.id===i.area).colour}"
          data-act="game"
          data-arg="${i.id}"
        >
          <span class="game-icon" aria-hidden="true">${b(dt[i.template].icon)}</span>
          <b>${i.activity}</b>${Xg[i.id]?l`<small>${Xg[i.id]}</small>`:""}
        </button>`,o=[{id:"5-8",title:r("Explorer games · ages 5–8"),list:e.filter(i=>i.band==="5-8")},{id:"8-12",title:r("Mission lab · ages 8–12"),list:e.filter(i=>i.band==="8-12")},{id:"3-5",title:t==="3-5"?r("Games"):r("Games for everyone"),list:Et.flatMap(i=>e.filter(n=>!n.band&&n.area===i.id))}].sort((i,n)=>(n.id===t)-(i.id===t));return l`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 ${r("Home")}</button>
          <h1 tabindex="-1">${r("Choose a game")}</h1>
        </header>
        ${o.map(i=>l`<section class="games-group group-${i.id}" aria-labelledby="games-${i.id}">
              <h2 id="games-${i.id}">${i.title}</h2>
              <div class="games-grid">${i.list.map(a)}</div>
            </section>`)}
      </section>`},on:{game(e){$e.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){Ce(r("Choose a game."))}}}var em={about:I("Spot & Match: short, playful practice sessions for children with special needs, with a grown-up alongside. Everyday words, routines, asking, talking and calm."),app:I("Adult-led learning games and guidance for children with special educational needs."),noscript:I("Spot & Match needs JavaScript.")};function by(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var hc=!1;function As(){if(by())return;let[,e="",t="",a="",o=""]=(location.hash||"#/").split("/"),i=W().child;if((e==="grown"||e==="setup"||e==="try")&&i.lock&&!hc){Rt(rc()),history.replaceState(null,"","#/"),Kg(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t,a,o].filter(Boolean).join("/")),hc=!0,As()});return}if(e==="play")return Rt(Br());if(e==="with"&&A.some(s=>s.id===t))return Rt(Br({kid:t,game:X(a)?a:null,words:o==="library"}));if(e==="try"&&X(t))return Rt(Br({tryGoal:t,demo:a==="demo",words:a==="library"}));if(e==="games")return Rt(Jg());if(e==="game"&&X(t))return Rt(Br({game:t,words:a==="library"}));if(e==="grown")return hc=!0,Rt(Ls(t||"today",a));if(e==="setup")return Rt(_g());Rt(rc())}addEventListener("error",e=>{let t=e.target;if(!(t instanceof HTMLImageElement)||!t.classList.contains("pic"))return;if(!t.dataset.retried){t.dataset.retried="1";let o=t.getAttribute("src");setTimeout(()=>t.isConnected&&t.setAttribute("src",o+(o.includes("?")?"&":"?")+"again=1"),600);return}let a=document.createElement("span");a.className=t.className+" missing",a.textContent=t.alt,t.replaceWith(a)},!0);function tm(){for(let a of document.querySelectorAll('meta[name="description"], meta[property="og:description"]'))a.content=r(em.about);let e=Le()?"manifest.webmanifest":`manifest.${De()}.webmanifest`,t=document.querySelector('link[rel="manifest"]');t&&t.getAttribute("href")!==e&&t.setAttribute("href",e)}document.documentElement.dataset.access=W().child.access;Dc(document.getElementById("root"));addEventListener("hashchange",As);Xi(jc(W().child.lang)).then(()=>{tm(),As(),Ki(()=>{tm(),As()})});"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
