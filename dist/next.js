(()=>{var gr={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},mr=e=>String(e??"").replace(/[&<>"']/g,t=>gr[t]),xe=class{constructor(t){this.text=t}toString(){return this.text}},g=e=>new xe(String(e));function zt(e){return e==null||e===!1?"":e instanceof xe?e.text:Array.isArray(e)?e.map(zt).join(""):mr(e)}function s(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=zt(t[r])+e[r+1];return new xe(a)}var ye=(e,t=document)=>[...t.querySelectorAll(e)];var Be=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],ie="satpinmdgockeurhbfljvwxyz".split(""),Qe={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},ee={s:["sun","sock","soap","sink","sofa"],a:["apple","anchor"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten"],e:["egg","elephant","envelope"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},fe={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},ke={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},ve={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},$e={in:"in",on:"on",under:"under",next:"next to"};var le=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],C=e=>({choices:3,trials:3,...e}),X=[C({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","chair"]}),C({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),C({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),C({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:ke}),C({id:"in-on-under",area:"words",template:"place",title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys($e)}),C({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),C({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More blocks",why:"Uses “more” to keep a game going, one of the most useful early words.",how:"Pause the game and wait. Model “more” on the board while you say it.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","ball","apple","balloon"],choices:3}),C({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(fe),routines:fe}),C({id:"spy-clues",area:"think",template:"spy",title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(ve),clues:ve}),C({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:ie}),C({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:Be}),C({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),C({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),C({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big.",how:"Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:1})];X.push(C({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),C({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count for Teddy",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),C({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"]}),C({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),C({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),C({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),C({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch!",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));X.push(C({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),C({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),C({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),C({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),C({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"]}),C({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:1}));var A=e=>X.find(t=>t.id===e),Se=["know-things","sort-groups","ask-want","routines"];function E(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="first-sounds"?Object.keys(ee).filter(o=>a.taught.includes(o)):e.id==="build-words"?e.words.filter(o=>[...o].every(i=>a.taught.includes(i))):e.targets}var Re="spotmatch-next-v1",rt="spotmatch-next-media-v1",at=3e3;function br(){return{name:"",age:"",access:"touch",voice:!0,sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function jt(){return{version:1,child:br(),goals:Se.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var ot=()=>globalThis.AppStorage;function At(e){var t;try{let a=(t=ot())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function Te(e,t){var a;try{(a=ot())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Ct(e){var a;let t=jt();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{}},goals:Array.isArray(e.goals)?e.goals.filter(r=>r&&typeof r.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-at):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var U=Ct(At(Re)),ue=At(rt)||{},it=new Set,tt=!1,O=()=>U,Z=()=>ue;function W(e){e(U),U.trials.length>at&&(U.trials=U.trials.slice(-at)),tt||(tt=!0,queueMicrotask(()=>{tt=!1,Te(Re,U);for(let t of it)t(U)}))}function Me(e,t){t?ue[e]=t:delete ue[e],Te(rt,ue)}function It(){U=jt(),ue={},Te(Re,U),Te(rt,ue);for(let e of it)e(U)}function Nt(){var e,t;return((t=(e=ot())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var Et=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:U},null,2);function Ot(e){let t=JSON.parse(e),a=Ct(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");U=a,Te(Re,U);for(let r of it)r(U)}var B=null,I=null;function Ht(e){B=e,B.addEventListener("click",xr),B.addEventListener("pointerdown",kr),document.addEventListener("keydown",Tr,!0),B.addEventListener("change",yr),B.addEventListener("pointerover",Mr),B.addEventListener("pointerout",Lr)}function G(e){var t;(t=I==null?void 0:I.unmount)==null||t.call(I),Rt(),I=e,v(!0)}function v(e=!1){var r,o,i,n;if(!I||!B)return;let t=document.activeElement,a=!e&&t&&B.contains(t)?wr(t):null;B.innerHTML=String(I.render()),I.title&&(document.title=I.title+" · Spot & Match"),a?(r=B.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=B.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(n=I.mounted)==null||n.call(I,B),Sr()}function wr(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var De=!1;function xr(e){var r;if(De){De=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!B.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=I==null?void 0:I.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function yr(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!B.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=I==null?void 0:I.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var M=null;function kr(e){var a;let t=e.target.closest("[data-drag]");!t||!(I!=null&&I.drop)||t.disabled||e.button>0||(M={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",Pt),t.addEventListener("pointerup",vr,{once:!0}),t.addEventListener("pointercancel",Qt,{once:!0}))}function Pt(e){if(!M)return;let t=e.clientX-M.x,a=e.clientY-M.y;if(!M.ghost&&Math.hypot(t,a)<10)return;if(!M.ghost){let o=M.el.getBoundingClientRect();M.ghost=M.el.cloneNode(!0),M.ghost.classList.add("drag-ghost"),M.ghost.removeAttribute("data-act"),Object.assign(M.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(M.ghost),M.el.classList.add("drag-source"),M.offset={x:M.x-o.left,y:M.y-o.top}}M.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=Bt(e.clientX,e.clientY);ye("[data-drop].drop-over",B).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function Bt(e,t){var r;M!=null&&M.ghost&&(M.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return M!=null&&M.ghost&&(M.ghost.style.visibility=""),a&&B.contains(a)?a:null}function vr(e){var o;if(!M)return;let t=!!M.ghost,a=t?Bt(e.clientX,e.clientY):null,r=M.el.dataset.drag;Qt(),t&&(De=!0,setTimeout(()=>De=!1,0),a&&((o=I==null?void 0:I.drop)==null||o.call(I,r,a.dataset.drop,a)))}function Qt(){var e;M&&(M.el.removeEventListener("pointermove",Pt),M.el.classList.remove("drag-source"),(e=M.ghost)==null||e.remove(),ye(".drop-over",B).forEach(t=>t.classList.remove("drop-over")),M=null)}var We=null,qe=-1,$r=()=>ye(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",B).filter(e=>e.offsetParent!==null);function Sr(){if(Rt(),O().child.access!=="switch"||!B.querySelector(".scan-zone"))return;qe=-1;let e=()=>{let t=$r();ye(".scan-on",B).forEach(a=>a.classList.remove("scan-on")),t.length&&(qe=(qe+1)%t.length,t[qe].classList.add("scan-on"))};e(),We=setInterval(e,1800)}function Rt(){clearInterval(We),We=null}function Tr(e){if(!We||![" ","Enter"].includes(e.key))return;let t=B.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var nt=null;function Mr(e){if(O().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(nt),t.classList.add("dwell-on"),nt=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function Lr(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(nt)}var j=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","feelings","catch-names"]},offer:"These games help me practise what to say to friends."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","ask-more","catch-names"]},offer:"These games help me ask for what I want."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["calm-breathe","feelings","calm-choose"]},offer:"These games help me calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["number-track","count-5","patterns"]},offer:"These games help me count on and see how numbers go."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and directions",goals:["know-things","in-on-under","spy-clues"]},offer:"These games help me learn words and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","letters","build-words"]},offer:"These games help me hear sounds and match them to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","pack-bag","routines"]},offer:"These games help me plan a move, do it for real and check it."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","remember-plan","pairs"]},offer:"These games help me look carefully, listen and check my work."}],N="#2e3a3f";function zr(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var lt={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},Le=Object.keys(lt);function Dt(e,t="happy"){let a=lt[t]||lt.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${N}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${N}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${N}" stroke-width="2.5"/>${zr(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${N}"/><circle cx="81" cy="58" r="${r}" fill="${N}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${N}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function Wt(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var Ft=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${N}" stroke-width="2.5" stroke-linejoin="round"/>`,jr=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${N}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${N}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${N}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${N}"/>`;function qt(e,t,a="",r){return`${jr(e)}${Ft(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Dt(e,r)}${Wt(e,t)}${a}`}function st(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${N}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${N}"/></g><circle cx="112" cy="186" r="6" fill="${N}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${N}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${N}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${N}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${N}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${N}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${N}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${N}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${N}"/><circle cx="122" cy="187" r="5" fill="${N}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${N}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${N}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${N}"/></g>`;default:return""}}function V(e,t="happy"){let a;return e.extra==="wheelchair"?a=`${st(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${N}"/>${Ft(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Dt(e,t)}${Wt(e)}`:e.extra==="aac"?a=qt(e,"hold",st(e),t):a=`${qt(e,"wave","",t)}${st(e)}`,`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${a}</svg>`}var ze=null,Yt=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),ne=Yt;function Ve(){var e;try{ze==null||ze.pause()}catch{}ze=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function R(e,{force:t=!1}={}){let a=O().child;if(!e||!a.voice&&!t)return Promise.resolve();Ve();let r=Z()[Yt(e)];if(r)return new Promise(i=>{let n=new Audio(r);ze=n,n.onended=n.onerror=()=>i(),n.play().catch(()=>i())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let n=new SpeechSynthesisUtterance(String(e)),l=Zt();l&&(n.voice=l),n.lang=(l==null?void 0:l.lang)||"en-GB",n.rate=a.rate||.85,n.pitch=.95,n.volume=.9,n.onend=n.onerror=()=>i();try{o.speak(n)}catch{i()}setTimeout(i,9e3)})}var Ar=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,Cr=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,Ir=/natural|neural|enhanced|premium|online|wavenet|siri/i,Nr=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function dt(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!Nr.test(t.name))}catch{return[]}}function Vt(e){let t=0;return Ar.test(e.name)&&(t+=40),Cr.test(e.name)&&(t-=60),Ir.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var ge=null;function Zt(e=O().child.voiceName){let t=dt();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return ge&&t.includes(ge)||(ge=[...t].sort((a,r)=>Vt(r)-Vt(a))[0]),ge}var Gt=()=>{var e;return((e=Zt(""))==null?void 0:e.name)||""},Fe,Ut;try{(Ut=(Fe=globalThis.speechSynthesis)==null?void 0:Fe.addEventListener)==null||Ut.call(Fe,"voiceschanged",()=>ge=null)}catch{}var Kt=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function _t(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=n=>a.push(n.data);let o=new Promise(n=>r.onstop=n);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(n=>n.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(n=>{let l=new FileReader;l.onload=()=>n(l.result),l.readAsDataURL(i)})}var de=null;function ce(e,{dur:t=.14,gap:a=.08,type:r="sine",gain:o=.12}={}){if(O().child.sounds)try{de||(de=new(globalThis.AudioContext||globalThis.webkitAudioContext)),de.state==="suspended"&&de.resume(),e.forEach((i,n)=>{let l=de.createOscillator(),c=de.createGain(),d=de.currentTime+n*a;l.type=r,l.frequency.value=i,c.gain.setValueAtTime(1e-4,d),c.gain.exponentialRampToValueAtTime(o,d+.02),c.gain.exponentialRampToValueAtTime(1e-4,d+t),l.connect(c).connect(de.destination),l.start(d),l.stop(d+t+.03)})}catch{}}var Xt=[262,294,330,392,440,523,587,659,784,880],Q={tap:()=>ce([660],{dur:.05,gain:.05,type:"triangle"}),right:()=>ce([523,659,784],{dur:.16,gap:.07}),again:()=>ce([392,349],{dur:.14,gap:.1,gain:.07,type:"triangle"}),token:()=>ce([784,1047],{dur:.12,gap:.06}),finish:()=>ce([523,659,784,1047,1319],{dur:.22,gap:.09}),pop:()=>ce([900+Math.random()*300],{dur:.06,gain:.08,type:"triangle"}),note:e=>ce([Xt[e%Xt.length]],{dur:.35,gain:.1,type:"triangle"})};var Jt=e=>new Promise(t=>setTimeout(t,e)),te=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function k(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let n=Math.floor(a()*(i+1));[o[i],o[n]]=[o[n],o[i]]}return o}}}var ct=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var ea=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},Er=null,pt=()=>Er||(Er=new Map(ea().objects.map(e=>[e.id,e]))),ht=e=>pt().has(e),u=e=>{var t;return(((t=pt().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},je=e=>"photo:"+e,Ae=e=>!!Z()[je(e)];function w(e,{photo:t=!1,cls:a=""}={}){let r=t&&Z()[je(e)];if(r)return s`<img class="pic photo ${a}" src="${r}" alt="${u(e)}" draggable="false" />`;let o=pt().get(e);return o?s`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${u(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:s`<span class="pic missing ${a}">${u(e)}</span>`}function ta(e,t=40){let a=e.trim().toLowerCase();return a?ea().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var Or=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function ft(e){let t=e.goals.filter(a=>a.on&&A(a.id));return t.length||(t=Se.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>E(A(a.id),a,e.child).length>0),t.map(a=>({e:a,last:Or(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function aa(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:ft(e).map((a,r)=>({goalId:a.id,trials:A(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function ut(e,t,a=Date.now()){let r=t.filter(i=>{let n=A(i),l=e.goals.find(c=>c.id===i);return n&&E(n,l,e.child).length>0}),o=r.length?r:Se.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,n)=>({goalId:i,trials:A(i).trials,done:0,bag:[],seed:a+n*101}))}}function ra(e,t=Date.now()){let a=A(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function L(e,t,a,r,o,i=[]){let n=E(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(b=>n.includes(b)),c=n.filter(b=>!l.includes(b)),d=k(o+r*7),p=b=>e.trials.filter($=>$.g===a.id&&$.x===b).length,h=r%3===2&&l.length?l:c.length?c:n;return d.shuffle(h.filter(b=>!i.includes(b))).sort((b,$)=>p(b)-p($))[0]??d.pick(n)}var q="#2e3a3f";function K({holding:e=""}={}){let t="#c98f5e",a="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${q}" opacity=".12"/><circle cx="40" cy="30" r="15" fill="${t}" stroke="${q}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${t}" stroke="${q}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${a}"/><circle cx="100" cy="30" r="7" fill="${a}"/><rect x="48" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${q}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${q}" stroke-width="2.5"/><path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${q}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${q}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${t}" stroke="${q}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${a}"/><circle cx="58" cy="54" r="4" fill="${q}"/><circle cx="82" cy="54" r="4" fill="${q}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${q}"/><path d="M62 74Q70 80 78 74" fill="none" stroke="${q}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${t}" stroke-width="13" stroke-linecap="round"/>${e}</svg>`}var Ue=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${q}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,oa=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${q}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${q}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${q}" stroke-width="3"/></svg>`,ia=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${q}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${q}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,na='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',gt=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],sa=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${q}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${q}" stroke-width="2"/></svg>`,mt=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,P=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,y={find:P('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:P('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:P('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:P('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:P('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:P('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:P('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:P('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:P('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:P('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:P('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:P('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:P('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:P('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:P('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),hunt:P('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:P('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:P('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:P('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:P('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:P('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:P('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),done:P('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var la={id:"find",icon:y.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag),l=k(o+r*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),d=l.shuffle(E(e,a,t.child).filter(p=>p!==n)).slice(0,c-1);return{target:n,items:l.shuffle([n,...d]),letter:e.variant==="letter",photoTurn:r%2===1}},say:e=>e.letter?`Find the letter ${e.target}. ${e.target}, like ${Qe[e.target]}.`:`Can you find the ${u(e.target)}?`,model:e=>e.letter?`Here is the letter ${e.target}.`:`Here is the ${u(e.target)}.`,cue:e=>`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?s`<span class="letter-card">${i}</span>`:w(i,{photo:e.photoTurn}),o=e.letter?s`<b class="bubble-letter">${e.target}</b>`:t.level>=3?w(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return s`<div class="shop">
      <div class="shop-shelf">
        ${g(sa)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,n)=>s`<div class="shop-row row-${n}">
              ${i.map(l=>s`<button
                    class="thing ${t.wrongId===l?"nope":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:u(l)}"
                  >
                    ${r(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.letter?"Letter":s`<span class="speech-word">${u(e.target)}</span>`} ${o}
        </div>
        <div class="teddy-wrap">${g(K())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${g(Ue)}
          <div class="basket-items">
            ${a.bag.map(i=>s`<span class="in-basket"
                  >${e.letter?s`<span class="letter-card small">${i}</span>`:w(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){return a!==e.target?(t.wrongId=a,"wrong"):(r.bag.push(a),"right")}},drop(e,t,a,r,o){return r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${u(e.target)} goes in the basket.`};var da={id:"sort",icon:y.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=E(e,a,t.child);i.pair||(i.pair=n[Math.floor(o/101)%n.length]||"food|toys");let[l,c]=i.pair.split("|"),d=k(o+r*17),p=r%2?c:l,h=i.bins?Object.values(i.bins).flat():[],f=d.pick(e.groups[p].members.filter(b=>!h.includes(b)));return i.bins||(i.bins={[l]:[],[c]:[]}),{groups:[l,c],item:f,answer:p,answerName:e.groups[p].name.toLowerCase(),target:i.pair}},say:e=>`Where does the ${u(e.item)} go?`,model:e=>`The ${u(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return s`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${u(e.item)}: tap a home for it"
        >
          ${w(e.item)}
        </button>
        <span class="thing-name">${u(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return s`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${w(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(n=>s`<span class="in-home">${w(n)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r){return a!==e.answer?(t.wrongId=a,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o){return this.act.bin(e,t,r,o)},praise:e=>`Yes! ${u(e.item)} goes there.`};var Hr=["First","Next","Then","Last"],ca=(e,t)=>e===0?"First":e===t-1?"Last":Hr[e]||"Then",pa={id:"sequence",icon:y.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*23),c=e.routines[n]||Object.values(e.routines)[0],d=c.steps,p=d.map((h,f)=>f);for(let h=0;h<6&&p.every((f,b)=>f===b);h++)p=l.shuffle(p);return{target:n,name:c.name||"",steps:d,order:p,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${ca(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return s`<div class="seq">
      ${e.name?s`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([r,o],i)=>{let n=e.placed.includes(i),l=i===e.placed.length;return s`<li
            class="slot ${n?"filled":""} ${l?"next":""}"
            ${l?s`data-drop="slot"`:""}
          >
            <span class="slot-word">${ca(i,a)}</span>
            ${n?s`${w(r)}<span class="card-words">${o}</span>`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.filter(r=>!e.placed.includes(r)).map(r=>s`<button
                class="seq-card ${t.wrongId===String(r)?"nope":""}"
                data-act="card"
                data-arg="${r}"
                data-drag="${r}"
                aria-label="${e.steps[r][1]}"
              >
                ${w(e.steps[r][0])}<span class="card-words">${e.steps[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,"wrong"):(e.placed.push(r),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map(t=>t[1]).join(", then ")}.`};var ha={id:"build",icon:y.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*29),c=[...n],d=t.child.calm?[]:l.shuffle(t.child.taught.filter(h=>!c.includes(h)&&ie.includes(h))).slice(0,1),p=l.shuffle([...c.map((h,f)=>({l:h,i:f})),...d.map(h=>({l:h,i:-1}))]).map((h,f)=>({...h,k:f}));return{target:n,letters:c,tiles:p,placed:[],spoken:E(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return s`<div class="build">
      <div class="build-pic">${w(e.target)}</div>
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
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var ae={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Pr='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Br=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],fa={id:"place",icon:y.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o),l=k(o+r*31),c=E(e,a,t.child).filter(d=>ae[d]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(Br)),{target:n,spots:c,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${u(e.toy)} ${ae[e.target].words}.`,model:e=>`${ae[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=s`<span class="toy-pic">${w(e.toy)}</span>`;return s`<div class="place">
      <div class="place-scene">
        ${g(ia)}
        ${e.at?s`<span
              class="placed"
              style="left:${ae[e.at].toy[0]-ae[e.at].toy[2]/2}%;bottom:${100-ae[e.at].toy[1]}%;width:${ae[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${g(Pr)}
        ${e.spots.map(r=>{let[o,i,n,l]=ae[r].box;return s`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${n}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${ae[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":s`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${u(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${u(e.toy)} is ${ae[e.target].words}.`};var ua={id:"spy",icon:y.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*37),c=t.child.calm?3:5,d=l.shuffle([n,...l.shuffle(E(e,a,t.child).filter(h=>h!==n&&e.clues[h])).slice(0,c-1)]),p=l.shuffle(gt.map((h,f)=>f)).slice(0,d.length);return{target:n,clue:e.clues[n]||"is here",things:d.map((h,f)=>({id:h,spot:gt[p[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${u(e.target)}. The ${u(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return s`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?s`<span class="clue-pic">${w(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${g(na)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return s`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${u(a)}"
          >
            ${w(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${u(a)}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,r){return r==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${u(e.target)} ${e.clue}.`};var ga=e=>e?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',ma={id:"ask",icon:y.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=e.variant==="more",l=E(e,a,t.child),c=k(o+r*41);if(n)return i.thing||(i.thing=l[Math.floor(o/7)%l.length]),{more:n,target:i.thing,things:[i.thing],strip:[]};let d=t.child.calm?Math.min(2,e.choices):e.choices;return{more:n,target:null,things:c.shuffle(l).slice(0,d),strip:[]}},say:e=>e.more?`Teddy stopped. Ask for more ${u(e.target)}s!`:"What do you want? Tell Teddy with the board.",model:e=>e.more?"More. I want more.":`I want … ${u(e.things[0])}.`,cue(e){return e.strip.some(a=>a.core)?!e.more&&!e.strip.some(a=>!a.core)?'[data-act="thing"]':'[data-act="speak"]':'[data-act="core"]'},view(e,t,a){let r=e.more?"more":"I want",o=e.more?a.bag:[];return s`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${t.giving?"giving":""}">${g(K())}</div>
        ${e.more?s`<div class="tower" role="group" aria-label="${o.length} in the tower">
              ${o.map((i,n)=>s`<span class="tower-block" style="--i:${n}">${w(i)}</span>`)}
            </div>`:s`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${a.bag.map(i=>s`<span class="my-thing">${w(i)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${e.strip.length?e.strip.map(i=>s`<span class="strip-card ${i.core?"core":""}"
                    >${i.core?g(ga(e.more)):w(i.id)}<b
                      >${i.core?r:u(i.id)}</b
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
            ${g(ga(e.more))}<b>${r}</b>
          </button>
          ${e.more?"":e.things.map(i=>s`<button class="aac" data-act="thing" data-arg="${i}" data-drag="${i}">
                    ${w(i)}<b>${u(i)}</b>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{core(e,t){return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){return e.strip=[],"step"},speak(e,t){var i;let a=e.strip.some(n=>n.core),r=(i=e.strip.find(n=>!n.core))==null?void 0:i.id,o=[a?e.more?"more":"I want":"",r?u(r):""].filter(Boolean).join(" ");return t.sayNow=o,(e.more?a:a&&r)?(e.more||(e.target=r),t.giving=!0,"right"):(t.level=Math.max(t.level,1),"step")}},drop(e,t,a,r){if(r==="strip")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a)},after(e,t,a){a.bag.push(e.target)},praise:e=>e.more?`More ${u(e.target)}! Here you are.`:`You want the ${u(e.target)}. Here you are!`};var Qr=["blanket","headphones","teddy-bear","water-bottle","book","swing","pillow","tent"],bt=3,Rr=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,qr=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,ba={id:"calm",icon:y.calm,make({goal:e}){return e.variant==="choose"?{choose:!0,target:"choose",picked:null,given:!1,things:Qr}:{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.picked?`Give the ${u(e.picked)} card to Teddy.`:"When feelings are big, what helps you?":e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.picked?"Give the card to Teddy.":"Choose one.":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return s`<div class="calm-choose">
        ${e.picked?s`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${u(e.picked)} card to Teddy"
                >
                  ${w(e.picked)}<b>${u(e.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${g(`<div class="teddy-wrap ${e.given?"giving":""}">${K()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`:s`<div class="calm-grid">
              ${e.things.map(r=>s`<button class="calm-card" data-act="calm" data-arg="${r}">
                    ${w(r)}<b>${u(r)}</b>
                  </button>`)}
            </div>`}
      </div>`;let a=e.phase==="out";return s`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${bt} breaths">
        ${Array.from({length:bt},(r,o)=>s`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${g(Rr(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${g(qr(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=bt?"right":"step"},calm(e,t,a){return e.picked=a,"step"},unpick(e){return e.picked=null,"step"},give(e){if(e.picked)return e.given=!0,e.target=e.picked,"right"}},drop(e,t,a,r){return r==="teddy"?this.act.give(e):void 0},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`The ${u(e.picked)} helps you feel calm. Teddy will tell your grown-up.`:"Three slow breaths. Well done."};var wa=(e,t)=>`${e} ${u(t)}${e===1||u(t).endsWith("s")?"":"s"}`,Dr=e=>s`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>s`<i></i>`)}</span>`,xa={id:"count",icon:y.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*43),c=Math.max(1,Math.min(10,Number(n)||3));return{target:n,n:c,thing:l.pick(e.things),pile:Math.min(12,Math.max(3,c+2+l.int(2))),moved:[]}},say:e=>`Teddy wants ${wa(e.n,e.thing)}. Put them on the plate, then ring the bell.`,model:e=>e.moved.length<e.n?`One more. Count with me: ${e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.n?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.n?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return s`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${g(K())}</div>
        <div class="speech count-speech">
          <b class="count-num">${e.n}</b> ${w(e.thing,{cls:"speech-thing"})}
          ${t.level>=3?Dr(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?s`<span class="pile-gap" aria-hidden="true"></span>`:s`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${u(e.thing)}: put on the plate"
                >
                  ${w(e.thing)}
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
                  aria-label="${u(e.thing)} ${r+1}: take it back"
                >
                  ${w(e.thing)}<span class="count-tag">${r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.moved.length),"step"},done(e,t){return e.moved.length===e.n?"right":(t.wrongId="plate",t.wrongSay=`That is ${e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},praise:e=>`${Array.from({length:e.n},(t,a)=>a+1).join(", ")}. Yes! ${wa(e.n,e.thing)} for Teddy. Thank you!`};var ya={id:"pairs",icon:y.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*47),c=Math.max(2,Math.min(8,Number(n)||3)),d=l.shuffle(e.pool).slice(0,c);return{target:n,cards:l.shuffle([...d,...d]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${u(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return s`<div class="pairs" style="--cols:${t}">
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return s`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?u(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${w(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=u(o),"step";let[i,n]=e.open;return e.cards[i]===e.cards[n]?(e.matched.push(i,n),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${u(o)}. A pair!`,"step")):(t.sayNow=`${u(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var va={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function ka(e){let t=va[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var $a={id:"pattern",icon:y.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=L(t,a,e,r,o),n=k(o+r*53),l=n.shuffle(Object.keys(va)),c=[...new Set(i)],d=[...i].map($=>l[c.indexOf($)]),p=d.length===2?8:9,h=Array.from({length:p},($,S)=>d[S%d.length]),f=[...new Set(d)],b=n.shuffle(t.child.calm?f:[...f,l.find($=>!f.includes($))]);return{target:i,beads:h,shown:p-2,options:b}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return s`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>s`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?s`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?g(ka(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>s`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(ka(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var Sa={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},Ta={happy:"Happy feels good. Let’s smile together!",sad:"When we are sad, a hug and a kind word help.",angry:"When we are angry, slow breaths help. Smell the flower, blow the candle.",scared:"When we are scared, holding a grown-up’s hand helps.",surprised:"Wow! A surprise can make us jump."};function Wr(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Ma={id:"feel",icon:y.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*59),c=l.pick(j),[d,p]=l.pick(Sa[n]||Sa.happy),h=E(e,a,t.child).filter($=>Le.includes($)),f=(h.length>=3?h:Le).filter($=>$!==n),b=l.shuffle([n,...l.shuffle(f).slice(0,t.child.calm?1:2)]);return{target:n,friend:c,prop:d,story:p.replace("{n}",c.name),choices:b,answered:!1}},say:e=>`${e.story} How does ${e.friend.name} feel?`,model:e=>`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return s`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid" data-drop="kid">${g(V(e.friend,e.target))}</span>
        <span class="feel-prop">${w(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      <p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
      <div class="feel-choices">
        ${e.choices.map(a=>s`<button
              class="feel-choice ${t.wrongId===a?"nope":""} ${e.answered&&a===e.target?"chosen":""}"
              data-act="feeling"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(Wr(a))}<b>${a}</b>
            </button>`)}
      </div>
      ${e.answered?s`<p class="feel-help" role="status">${Ta[e.target]}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){return r==="kid"?this.act.feeling(e,t,a):void 0},praise:e=>`Yes. ${e.friend.name} feels ${e.target}. ${Ta[e.target]}`};var Ce={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},La={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},za='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',me=e=>{var t;return((t=j.find(a=>a.id===e))==null?void 0:t.name)||e},ja={id:"catch",icon:y.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*61),c=t.child.calm?l.shuffle([n,...l.shuffle(j.map(d=>d.id).filter(d=>d!==n)).slice(0,3)]):j.map(d=>d.id);return{target:n,clue:e.variant==="clue",friends:c,caught:null}},say:e=>e.clue?`Throw the ball to the friend ${Ce[e.target]}.`:`Throw the ball to ${me(e.target)}.`,model:e=>`Here is ${me(e.target)}. ${e.clue?me(e.target)+" "+Ce[e.target].replace("who ","")+".":""}`,cue:e=>`[data-act="throw"][data-arg="${e.target}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught);return s`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${e.clue?s`Throw the ball to the friend <b>${Ce[e.target]}</b>.`:s`Throw the ball to <b>${me(e.target)}</b>.`}
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((o,i)=>{let n=j.find(l=>l.id===o);return s`<button
            class="ring-kid ${t.wrongId===o?"nope":""} ${e.caught===o?"caught":""}"
            style="--i:${i}"
            data-act="throw"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${n.name}"
          >
            ${g(V(n))}<span class="kid-name">${n.name}</span>
          </button>`})}
        ${e.caught?s`<span class="catch-ball flown" style="--i:${r}" aria-hidden="true">${g(za)}</span>`:s`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${g(za)}
            </button>`}
      </div>
      ${e.caught?s`<p class="feel-help" role="status">${La[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){if(!e.caught)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${me(a)}.`,"wrong"):(e.caught=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${me(e.target)} caught it! ${La[e.target]}`};var xt={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Aa={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var Fr=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],wt=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Aa[e]}" fill="${xt[t][0]}" stroke="${xt[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,pe=(e,t)=>`${e} ${t==="circle"?"ball":t}`,Ca={id:"hunt",icon:y.hunt,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o),l=k(o+r*43),c=Number(n)||12;t.child.calm&&(c=Math.min(c,9));let d=c<=9?3:4,p=Math.max(2,Math.round(c/3));i.look||(i.look=l.shuffle(Fr));let[h,f]=i.look[r%i.look.length],b=Object.keys(xt).filter(H=>H!==h),$=Object.keys(Aa).filter(H=>H!==f),S=[];for(let H=0;S.length<c-p;H++)S.push(H%2?{shape:f,colour:l.pick(b)}:{shape:l.pick($),colour:H%4?h:l.pick(b)});let z=l.shuffle([...Array.from({length:p},()=>({shape:f,colour:h,hit:!0})),...S]).map((H,se)=>({...H,i:se,found:!1}));return{target:String(c),size:c,cols:d,colour:h,shape:f,items:z,want:p,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${pe(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${pe(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(r=>r.found).length;return s`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${g(wt(e.shape,e.colour))}</span>
        <span>Find every <b>${pe(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((r,o)=>{let i=Math.floor(o/e.cols);return s`<button
            class="hunt-item ${r.found?"found":""} ${t.wrongId===String(r.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${r.i}"
            ${r.found?"":s`data-drag="${r.i}"`}
            aria-label="${pe(r.colour,r.shape)}${r.found?", found":""}"
          >
            ${g(wt(r.shape,r.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(r=>r.found).map(r=>s`<span class="jar-item">${g(wt(r.shape,r.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let r=e.items[Number(a)];if(!(!r||r.found)){if(!r.hit)return t.wrongId=a,t.wrongSay=`That is a ${pe(r.colour,r.shape)}. We are looking for ${pe(e.colour,e.shape)}s.`,"wrong";if(r.found=!0,e.check!==null){let o=e.items.findIndex(i=>i.hit&&!i.found);e.check=o<0?null:Math.floor(o/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(r=>r.hit&&!r.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,r){return r==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${pe(e.colour,e.shape)}s, and you checked. Great looking!`};var Vr=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],he={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},Ie=e=>`${he[e.place].verb} the ${u(e.thing)} ${he[e.place].words}`,Ia={id:"follow",icon:y.follow,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=L(t,a,e,r,o),n=k(o+r*47),l=Math.max(1,Math.min(3,Number(i)||2)),c=n.shuffle(Vr).slice(0,l+(t.child.calm?1:2)),d=c.slice(0,l).map(p=>({thing:p,place:n.pick(Object.keys(he))}));for(let p=1;p<d.length;p++)d[p].place===d[p-1].place&&(d[p].place=n.pick(Object.keys(he).filter(h=>h!==d[p-1].place)));return{target:String(l),steps:d,mat:n.shuffle(c),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${e.steps.map(Ie).join(", then ")}. What’s next?`:`Listen. Teddy says: ${e.steps.map(Ie).join(", then ")}.`,model:e=>{let t=e.steps[e.done];return t?`${Ie(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=r=>r.map(o=>s`<span class="in-it">${w(o)}</span>`);return s`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?s`<ol class="follow-steps">
              ${e.steps.map((r,o)=>s`<li class="${o<e.done?"did":o===e.done?"now":""}">
                    ${w(r.thing)}<span>${Ie(r)}</span>
                  </li>`)}
            </ol>`:s`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(he).map(([r,o])=>s`<button
              class="follow-place place-${r} ${t.wrongId===r?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${r}"
              data-drop="${r}"
              aria-label="${r==="teddy"?"Teddy":"the "+r}${e.at[r].length?", has "+e.at[r].map(u).join(" and "):""}"
            >
              ${r==="teddy"?s`<span class="follow-teddy"
                    >${g(K())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:s`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[r])}</span>${g(r==="box"?oa("#7cc4a4"):Ue)}</span
                  >`}
              <b>${r==="teddy"?"Teddy":r}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(r=>!Object.values(e.at).flat().includes(r)).map(r=>s`<button
                class="thing follow-thing ${e.held===r?"held":""} ${t.wrongId===r?"nope":""}"
                data-act="thing"
                data-arg="${r}"
                data-drag="${r}"
                aria-pressed="${String(e.held===r)}"
                aria-label="${u(r)}"
              >
                ${w(r)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?u(a):null,"step"},place(e,t,a){let r=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(r){if(e.held!==r.thing||a!==r.place){t.wrongId=e.held!==r.thing?e.held:a;let o=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=o>e.done?`Nearly! The ${u(e.held)} comes later.`:o===e.done?`The ${u(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${he[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,r){if(he[r])return e.held=a,this.act.place(e,t,r)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${e.steps.map(Ie).join(", then ")}.`};var Na='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',Ur=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,Ea={id:"track",icon:y.track,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=L(t,a,e,r,o),n=k(o+r*53),l=Number(i)||10,c=Array.from({length:l},()=>n.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:c,turn:0,roll:0,spinning:!1}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`You are on ${e.pos}. Spin again!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.roll);if(!e.roll)return"Tap the spinner.";let a=[];for(let r=e.pos+1;r<=t;r++)a.push(r);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.roll)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(r,o)=>o+1);return s`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?g(Ur(e.roll)):s`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span></p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?s`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${g(Na)}</span
              >`:""}
          <b>Start</b>
        </li>
        ${a.map(r=>s`<li class="track-cell">
              <button
                class="track-sq ${r<=e.pos?"past":""} ${r===e.pos?"here":""} ${t.wrongId===String(r)?"nope":""} ${r===e.end?"last":""}"
                data-act="square"
                data-arg="${r}"
                data-drop="${r}"
                aria-label="${r}${r===e.pos?", your counter is here":""}"
              >
                <b>${r}</b>
                ${r===e.pos?s`<span class="track-me" data-drag="me" aria-hidden="true">${g(Na)}</span>`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],"say"},square(e,t,a){let r=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let o=Math.min(e.end,e.pos+e.roll);if(r===e.pos)return;if(r===e.pos+1&&r<o)return e.pos=r,e.roll--,t.sayNow=String(r),"step";if(r!==o){t.wrongId=a;let n=[];for(let l=e.pos+1;l<=o;l++)n.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${n.join(", ")}.`,"wrong"}let i=[];for(let n=e.pos+1;n<=o;n++)i.push(n);return e.pos=o,e.roll=0,t.sayNow=i.join(", ")+(e.pos>=e.end?"!":". Spin again!"),e.pos>=e.end?"right":"step"}},drop(e,t,a,r){return a==="me"?this.act.square(e,t,r):void 0},praise:e=>`You got to ${e.end}! Well played.`};var Yr={c:"k",k:"c"},Oa={id:"sounds",icon:y.sounds,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*61),c=ee[n]||ee.s,d=c[0],p=l.pick(c.slice(1)),h=Object.keys(ee).filter(b=>b!==n&&Yr[n]!==b),f=l.shuffle(h).slice(0,t.child.calm?1:2).map(b=>l.pick(ee[b]));return{target:n,anchor:d,answer:p,choices:l.shuffle([p,...f]),matched:!1}},say:e=>`${e.target}, like ${u(e.anchor)}. Which one starts like ${u(e.anchor)}: ${e.choices.map(u).join(", or ")}?`,model:e=>`${u(e.anchor)}, ${u(e.answer)}. They both start with ${e.target}.`,cue:e=>`[data-act="pick"][data-arg="${e.answer}"]`,view(e,t){return s`<div class="sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${u(e.anchor)}"
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${w(e.anchor)}<i>${u(e.anchor)}</i></span>
          ${e.matched?s`<span class="sound-pic new">${w(e.answer)}<i>${u(e.answer)}</i></span>`:s`<span class="sound-pic empty" aria-hidden="true">?</span>`}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.filter(a=>!(e.matched&&a===e.answer)).map(a=>s`<button
                class="thing sound-choice ${t.wrongId===a?"nope":""}"
                data-act="pick"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${u(a)}"
              >
                ${w(a)}<b>${u(a)}</b>
              </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!e.matched)return a!==e.answer?(t.wrongId=a,t.wrongSay=`${u(a)} starts with ${a[0]}.`,"wrong"):(e.matched=!0,"right")}},drop(e,t,a,r){return r==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`Yes! ${u(e.anchor)}, ${u(e.answer)}. They both start with ${e.target}.`};var be={school:{name:"School day",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",need:["crayon","scissors","glue","paintbrush"]}},Zr=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Gr='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Kr=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,Ha={id:"pack",icon:y.pack,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*67),c=be[n]||be.school,d=[...Zr,...Object.values(be).flatMap(h=>h.need).filter(h=>!c.need.includes(h))].filter((h,f,b)=>b.indexOf(h)===f),p=l.shuffle(d).slice(0,t.child.calm?1:3);return{target:n,name:c.name,need:c.need,shelf:l.shuffle([...c.need,...p]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.name.toLowerCase()}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${u(t)}. Put the ${u(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return s`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>s`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${u(a)}${e.packed.includes(a)?", packed":""}"
              >${w(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.filter(a=>!e.packed.includes(a)).map(a=>s`<button
                  class="thing pack-thing ${t.wrongId===a?"nope":""}"
                  data-act="pack"
                  data-arg="${a}"
                  data-drag="${a}"
                  aria-label="${u(a)}"
                >
                  ${w(a)}
                </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(u).join(", "):", empty"}"
        >
          ${g(Gr)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>s`<span class="bag-item">${w(a)}</span>`)}</span
          >
          ${g(Kr(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(r=>!e.packed.includes(r))||null),t.sayNow=`${u(a)}. Tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${u(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(r=>!e.packed.includes(r));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${u(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,r){return r==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.name.toLowerCase()}. You checked your list!`};var Ne={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]}},re=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),Pa={id:"social",icon:y.social,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*71),[c,d]=l.shuffle(j),p=Ne[n]||Ne.join,h=l.shuffle(p.choices.map((f,b)=>({i:b,words:f[0],mood:f[1],then:f[2]})));return{target:n,a:c,b:d,scene:p,choices:h,chosen:null,good:!1}},say:e=>`${re(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:()=>'[data-act="choose"][data-arg="0"]',view(e,t){let a=e.chosen===null?null:e.choices.find(r=>r.i===e.chosen);return s`<div class="social">
      <p class="social-story">${re(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?s`<span class="social-said">${re(a.words,e)}</span>`:""}
          ${g(V(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${w(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?s`<span class="social-then ${e.good?"good":""}">${re(a.then,e)}</span>`:""}
          ${g(V(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?s`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${re(a.words,e)} → ${re(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(r=>s`<button
              class="social-choice ${t.wrongId===String(r.i)?"nope":""} ${e.good&&r.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${r.i}"
              data-drag="${r.i}"
            >
              ${re(r.words,e)}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let r=Number(a),o=e.choices.find(i=>i.i===r);if(o)return e.chosen=r,r!==0?(t.wrongId=a,t.wrongSay=`${re(o.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=re(o.then,e).replace(/[“”]/g,""),"right")}},drop(e,t,a,r){return r==="say"?this.act.choose(e,t,a):void 0},praise:e=>`That was kind and clear. ${e.a.name} and ${e.b.name} are happy.`};var Oe={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},Ba={id:"move",icon:y.move,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let n=L(t,a,e,r,o,i.bag);i.bag.push(n);let l=k(o+r*73),c=Oe[n]||Oe.throw,d=c.steps.map((p,h)=>h);for(let p=0;p<6&&d.every((h,f)=>h===f);p++)d=l.shuffle(d);return{target:n,m:c,order:d,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`Goal: ${e.m.goal} Let’s make a plan. What do we do first?`:e.phase==="do"?`Now do it for real! ${Ee(e)[e.doing]}. Tap “Done” when you have.`:e.phase==="check"?"Check: did it work?":"What could make it easier? Choose one thing to change in the plan."},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${Ee(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(r=>!e.tips.includes(r[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=Ee(e,!0);return s`<div class="move">
      <div class="move-goal">
        <span class="move-teddy">${g(K())}</span>
        <span class="move-props"
          >${e.m.props.map(r=>s`<span class="move-prop">${w(r)}</span>`)}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((r,o)=>s`<b
                class="${o==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${o<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${r}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?s`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([r,o],i)=>s`<li
                    class="move-slot ${i<e.plan.length?"filled":""} ${i===e.plan.length?"next":""}"
                    ${i===e.plan.length?s`data-drop="slot"`:""}
                  >
                    <span class="move-num">${i+1}</span>
                    ${i<e.plan.length?s`<span class="move-icon" aria-hidden="true">${r}</span>${o}`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([r,o,i],n)=>s`<li
                    class="move-slot filled ${i?"tip":""} ${e.phase==="do"&&n===e.doing?"doing":""} ${e.phase==="do"&&n<e.doing?"did":""}"
                  >
                    <span class="move-num">${n+1}</span
                    ><span class="move-icon" aria-hidden="true">${r}</span>${o}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.filter(r=>!e.plan.includes(r)).map(r=>s`<button
                    class="move-card ${t.wrongId===String(r)?"nope":""}"
                    data-act="card"
                    data-arg="${r}"
                    data-drag="${r}"
                  >
                    <span class="move-icon" aria-hidden="true">${e.m.steps[r][0]}</span>${e.m.steps[r][1]}
                  </button>`):e.phase==="do"?s`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?s`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((r,o)=>[r,o]).filter(([r])=>!e.tips.includes(r[1])).map(([[r,o],i])=>s`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${r}</span>${o}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let r=Number(a);return r!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(r),t.sayNow=e.m.steps[r][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`That’s the plan! Now do it for real. Step 1: ${Ee(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=Ee(e);return e.doing++,e.doing<a.length?(t.sayNow=`Step ${e.doing+1}: ${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Check: did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier? Choose one thing to change.","step")},tip(e,t,a){if(e.phase!=="tip")return;let r=e.m.tips[Number(a)];if(!(!r||e.tips.includes(r[1])))return e.tips.push(r[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${r[1]}. Then try again, step by step.`,"step"}},drop(e,t,a,r){if(r==="slot")return this.act.card(e,t,a);if(r==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function Ee(e,t=!1){let a=[...e.tips.map(r=>[e.m.tips.find(i=>i[1]===r)[0],r,!0]),...e.m.steps.map(([r,o])=>[r,o,!1])];return t?a:a.map(r=>r[1])}var Y={find:la,sort:da,sequence:pa,build:ha,place:fa,spy:ua,ask:ma,calm:ba,count:xa,pairs:ya,pattern:$a,feel:Ma,catch:ja,hunt:Ca,follow:Ia,track:Ea,sounds:Oa,pack:Ha,social:Pa,move:Ba};var _r=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function Xr(e){let t=e.course.goals.map(A);return s`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${g(V(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p><b>${e.name}’s games:</b> ${e.course.title}</p>
      <ul class="offer-steps" aria-label="In ${e.name}’s course">
        ${t.map(a=>s`<li>
              <span class="offer-icon" aria-hidden="true">${g(Y[a.template].icon)}</span
              >${a.activity}
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">▶ Play with ${e.name}</button>
  </div>`}var Jr='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function yt(){let e=new Set,t=null,a=j[Math.floor(Math.random()*j.length)].id,r=null,o=null;function i(p){let h=p.closest(".ring").getBoundingClientRect(),f=p.getBoundingClientRect();return{x:f.left-h.left+f.width/2,y:f.top-h.top+f.height*.6}}function n(p,h){p.style.left=h.x+"px",p.style.top=h.y+"px"}function l(p,h){return p.querySelector(`.ring-kid[data-arg="${h}"]`)}function c(p,h){let f=p.closest(".ring"),b=f.querySelector(".ball"),$=l(f,a),S=p.dataset.arg;if(!b||!$)return h();r==null||r.finish();let z=i($),H=i(p),se=Math.max(40,Math.hypot(H.x-z.x,H.y-z.y)*.45);if(a=S,te()||$===p)return n(b,H),$===p&&!te()&&b.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),h();let oe={x:(z.x+H.x)/2,y:Math.min(z.y,H.y)-se};r=b.animate([{left:z.x+"px",top:z.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:oe.x+"px",top:oe.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:H.x+"px",top:H.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(b,H),r.onfinish=()=>{r=null,Q.pop(),h()}}function d(p,h){if(te())return;let f=0,b=()=>{if(!p.isConnected||f++>=j.length)return;let $=l(p,j[(h+f)%j.length].id);c($,()=>setTimeout(b,60))};b()}return{title:"Welcome",render(){let{child:p}=O(),h=p.name?`Hi, ${p.name}!`:"Hello, friend!";return s`<section class="entrance">
        ${g(_r)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button class="grown-btn ${p.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${p.setUp?"":s`<span class="wide-only">: set up</span>`}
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
            ${j.map((f,b)=>s`<button
                  class="ring-kid"
                  style="--i:${b}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="Say hello to ${f.name}"
                >
                  ${g(V(f))}<span class="kid-name">${f.name}</span>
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
            <span class="ball" aria-hidden="true">${g(Jr)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(p,h){let f=j.find(S=>S.id===p),b=j.indexOf(f);e.add(p);let $=h.closest(".circle-wrap").querySelector(".entrance-offer");if($.innerHTML=String(Xr(f)),setTimeout(()=>{let S=$.querySelector(".offer-card"),z=S==null?void 0:S.getBoundingClientRect();z&&z.bottom>innerHeight&&S.scrollIntoView({block:"nearest",behavior:te()?"auto":"smooth"})},900),c(h,()=>{Q.note(b+1),h.classList.remove("hello-anim"),h.offsetWidth,h.classList.add("hello-anim","met")}),e.size===j.length){e.clear();let S=h.closest(".ring"),z=S.querySelector(".kid-bubble");z.textContent="Everyone is here! We are all different, and we all play together!",z.hidden=!1,clearTimeout(t),t=setTimeout(()=>z.hidden=!0,5200),setTimeout(()=>{S.isConnected&&(S.classList.add("party"),Q.finish(),d(S,b))},800),setTimeout(()=>S.classList.remove("party"),5200),R("Everyone is here! We are all different, and we all play together!")}else R(`${f.hello} ${f.problem} ${f.offer}`)},play(){Q.right(),location.hash="#/play"},games(){Q.right(),location.hash="#/games"},withKid(p){Q.right(),location.hash="#/with/"+p},grown(){location.hash=O().child.setUp?"#/grown/today":"#/setup"}},mounted(p){let h=p.querySelector(".ring"),f=h==null?void 0:h.querySelector(".ball");if(!f)return;let b=()=>n(f,i(l(h,a)));b(),o=new ResizeObserver(b),o.observe(h)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var He=["On their own","Glow","Point","Show"];function Qa(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function Ra(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),n=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=n.left-i.left+n.width/2+"px",l.style.top=n.top-i.top+n.height*.6+"px",e.append(l)}}var qa=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function Da(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${qa[t%qa.length]}"><span></span></button>`}var F={bubbles:{id:"bubbles",name:"Bubbles",icon:y.bubbles,intro:"Pop the bubbles!",view(){let e=k(Date.now());return s`<div
        class="reward bubbles ${te()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${g(Array.from({length:12},(t,a)=>Da(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,Q.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=k(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=Da(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:y.music,intro:"Tap your friends to make music!",view(){return s`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${j.map((e,t)=>s`<button
                class="ring-kid"
                style="--i:${t}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} sings a note"
              >
                ${g(V(e))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`)}
          <div class="ring-centre"><span class="music-icon">${g(y.music)}</span></div>
        </div>
      </div>`},note(e){let t=Number(e.dataset.arg);Q.note(t+2),e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}}};var kt=e=>location.hash=e;function Wa(e,t){let a=Z();return t&&a[ne(t)]?R(t):R(e)}function we({tryGoal:e=null,kid:t=null,game:a=null}={}){let r=O(),o=!e&&t&&j.find(m=>m.id===t)||null,i=e?ra(e):o?ut(r,o.course.goals):a?ut(r,[a]):aa(r),n=(r.child.rewards||[]).filter(m=>F[m]),l=e||o||a||n.length<2?"task":"choose";!e&&n.length&&l==="task"&&(i.reward=n[(i.seed??Date.now())%n.length]||n[0]);let c=null,d=null,p=!1,h=!1,f=!0,b=null,$=()=>i.activities[i.index],S=()=>A($().goalId),z=()=>Y[S().template],H=()=>O().goals.find(m=>m.id===$().goalId)||{id:$().goalId,targets:null,learned:[]};function se(){let m=$(),x=S();c=z().make({goal:x,state:O(),entry:H(),round:m.done,seed:m.seed,activity:m});let T=Qa(O(),x.id,c.target);d={level:T,used:T,wrong:0,wrongId:null,wrongSay:"",done:!1},p=!1}function oe(){!c||h||Wa(z().say(c,d),z().id==="find"&&!c.letter?c.target:null)}function Je(){l="task",se(),v(!0),oe()}function or(m){if(e)return;let x=S();W(T=>{T.trials.push({t:Date.now(),g:x.id,x:String(c.target??""),ok:m,p:d.used,w:d.wrong})})}let Tt=null;function Pe(m){let x=b==null?void 0:b.querySelector(".stage");if(!x||!m)return;let T=x.querySelector(".say-caption");T||(T=document.createElement("p"),T.className="say-caption",T.setAttribute("aria-hidden","true"),x.append(T)),T.textContent=m,T.classList.remove("gone"),clearTimeout(Tt),Tt=setTimeout(()=>T.classList.add("gone"),4500)}async function Mt(m){var T,_,J;if(!m||!d||d.done)return;let x=z();if(m==="say"){v(),oe();return}if(m==="step"){Q.tap(),d.wrongId=null,v();let D=d.sayNow||((T=x.stepSay)==null?void 0:T.call(x,c,d));d.sayNow=null,D&&(Pe(D),R(D));return}if(m==="miss"){d.wrong++,Q.again(),v();let D=d.sayNow;d.sayNow=null,D&&(Pe(D),R(D));return}if(m==="wrong"){d.wrong++,Q.again(),d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),v();let D=d.wrongSay||"Not that one.";d.wrongSay="",Pe(D),await R(d.level>=3?`${D} ${x.model(c,d)}`:`${D} ${x.say(c,d)}`);return}if(m==="right"){d.done=!0,d.wrongId=null,p=!0,(_=x.after)==null||_.call(x,c,d,$()),or(!0),$().done++,Q.right(),v(),(J=b==null?void 0:b.querySelector(".stage"))==null||J.classList.add("cheer");let D=d.sayNow;if(d.sayNow=null,Pe(D?`${D} ${x.praise(c)}`:x.praise(c)),D&&await R(D),await Wa(x.praise(c),Z()[ne("well done")]?"well done":null),await Jt(te()?300:700),!f)return;ir()}}function ir(){let m=$();if(m.done<m.trials){se(),v(),oe();return}if(Q.token(),i.index++,i.index<i.activities.length){l="between",v(!0),R(`Next: ${S().activity}.`),setTimeout(()=>f&&l==="between"&&!h&&Je(),te()?1200:2200);return}nr()}function nr(){if(e||!i.reward)return Lt();l="reward",v(!0),Q.finish(),R(`All done! Now it’s time for ${F[i.reward].name.toLowerCase()}. ${F[i.reward].intro}`)}function Lt(){l="end",e||W(x=>{x.sessions.push({t:Date.now(),n:i.activities.filter(T=>T.done>=T.trials).length,of:i.activities.length,r:i.reward,...o?{k:o.id}:{}})}),v(!0),Q.finish();let m=O().child.name;R(e?"Finished.":`You did it${m?", "+m:""}! Well done!${o?` Thank you for playing with ${o.name}.`:""}`)}function sr(){let m=i.activities.slice(0,i.index+1);!e&&m.some(x=>x.done)&&W(x=>{x.sessions.push({t:Date.now(),n:i.activities.filter(T=>T.done>=T.trials).length,of:i.activities.length,r:null,stopped:!0})}),kt(e?"#/grown/library":"#/")}function et(){let m=i.activities.map((x,T)=>{let _=A(x.goalId),J=T<i.index?"done":T===i.index&&l!=="reward"&&l!=="end"?"now":"later";return s`<li
        class="sched ${J}"
        aria-label="${_.activity}${J==="done"?", done":J==="now"?", now":""}"
      >
        <span class="sched-icon">${g(J==="done"?y.done:Y[_.template].icon)}</span
        ><span class="sched-name">${_.activity}</span>
      </li>`});return i.reward&&m.push(s`<li
          class="sched reward-step ${l==="reward"?"now":"later"}"
          aria-label="Then: ${F[i.reward].name}"
        >
          <span class="sched-icon">${g(F[i.reward].icon)}</span
          ><span class="sched-name">${F[i.reward].name}</span>
        </li>`),s`<ol class="schedule" aria-label="Today’s plan">
      ${m}
    </ol>`}function lr(){let m=$();return m?s`<div class="tokens" role="img" aria-label="${m.done} of ${m.trials} stars">
      ${Array.from({length:m.trials},(x,T)=>s`<span class="token ${T<m.done?"got":""} ${T===m.done-1&&(d!=null&&d.done)?"new":""}"
            >${g(mt(T<m.done))}</span
          >`)}
    </div>`:""}function dr(){return s`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(m=>{let x=A(m.goalId);return s`<li>
            <span class="choose-game-icon" aria-hidden="true">${g(Y[x.template].icon)}</span
            >${x.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${n.map(m=>s`<button class="reward-choice" data-act="reward" data-arg="${m}">
              ${g(F[m].icon)}<b>${F[m].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function cr(){let m=S();return s`<section class="play between scan-zone">
      ${et()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${g(Y[m.template].icon)}</span>
        <h1 tabindex="-1">${m.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function pr(){let m=S(),x=z();return s`<section class="play task scan-zone" data-template="${x.id}">
      <header class="play-top">
        ${o?s`<span class="buddy ${d.done?"cheer":""}" aria-label="Playing with ${o.name}"
              >${g(V(o))}<b>${o.name}</b></span
            >`:""}
        ${e?s`<p class="trying">Trying: <b>${m.activity}</b> (not saved to progress)</p>`:et()}${lr()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${m.activity}</h1>
      <div class="stage ${d.done?"cheer":""}" data-help="${d.level}">
        ${x.view(c,d,$(),m)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${d.level>=3||d.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again"><span aria-hidden="true">🔊</span> Say again</button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${d.level?s`<span class="help-level" aria-live="polite">Help: ${He[d.level]}</span>`:""}
      </footer>
      ${h?hr():""}
    </section>`}function hr(){return s`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function fr(){return s`<section class="play reward-screen scan-zone">
      ${et()}
      <h1 tabindex="-1">${F[i.reward].intro}</h1>
      ${F[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function ur(){let m=O().child.name,x=i.activities.reduce((T,_)=>T+_.done,0);return s`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${j.map((T,_)=>s`<span class="end-kid" style="--i:${_}">${g(V(T))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${m?", "+m:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${x} stars">
        ${Array.from({length:Math.min(x,12)},()=>g(mt(!0)))}
      </p>
      <div class="end-actions">
        ${e?s`<button class="big-btn go" data-act="library">Back to the library</button>`:s`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return l==="task"?S().activity:"Play"},render(){return l==="choose"?dr():l==="between"?cr():l==="reward"?fr():l==="end"?ur():(c||se(),pr())},mounted(m){b=m,l==="task"&&d&&!d.done&&Ra(m.querySelector(".stage"),z().cue(c,d),d.level)},unmount(){f=!1,Ve()},on:new Proxy({reward(m){i.reward=m,Q.tap(),R(`${F[m].name} at the end. Let’s play!`),Je()},startNext(){Je()},help(){!d||d.done||(d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),v(),d.level>=3&&R(z().model(c,d)))},again(){oe()},pause(){h=!0,Ve(),v()},resume(){h=!1,v(),oe()},stop(){sr()},pop(m,x){F.bubbles.pop(x,b)},note(m,x){F.music.note(x)},allDone(){Lt()},home(){kt("#/")},library(){kt("#/grown/library")},"again-session"(){G(we({kid:t,game:a}))}},{get(m,x){return x in m?m[x]:(T,_)=>{var D;if(l!=="task"||p||h||!c)return;let J=(D=z().act)==null?void 0:D[x];J&&Mt(J.call(z().act,c,d,T,$(),S()))}}}),drop(m,x){l!=="task"||p||h||!c||!z().drop||Mt(z().drop(c,d,m,x,$(),S()))}}}var Fa=e=>e.ok&&e.p===0&&e.w===0;function Ye(e,t){let a=A(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:E(a,t,e.child)).map(i=>{var f;let n=r.filter(b=>b.x===i),l=n.slice(-5),c=l.filter(Fa).length,d=n.slice(-3),p=(f=t.learned)==null?void 0:f.includes(i),h=!p&&d.length===3&&d.every(Fa);return{target:i,tries:n.length,lastFive:l.length,ownOfLastFive:c,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:p?"learned":h?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function Va(e,t=14,a=null){let r=[],o=new Date;for(let n=t-1;n>=0;n--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-n);r.push({day:ct(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let l=new Date(n.t),c=ct(l.getTime()-l.getTimezoneOffset()*6e4),d=i.get(c);d&&d.levels[Math.max(0,Math.min(3,n.p|0))]++}return r}function Ua(e){let t=[];for(let a of e.goals.filter(r=>r.on&&A(r.id))){let r=A(a.id),i=Ye(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let n=e.trials.filter(l=>l.g===a.id).slice(-9);n.length>=9&&n.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Ya=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],Ga=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Ka=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],_a=["On their own","With a glow","With pointing","Shown the answer"],Ke=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",vt=(e,t)=>e.goals.find(a=>a.id===t),eo=e=>le.find(t=>t.id===e.area);function to(e){switch(e.template){case"sort":return Object.keys(ke).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys($e);case"spy":return Object.keys(ve);case"build":return Be;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Le;case"catch":return j.map(t=>t.id);case"sequence":return Object.keys(fe);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(ee);case"pack":return Object.keys(be);case"social":return Object.keys(Ne);case"move":return Object.keys(Oe);case"find":return e.variant==="letter"?ie:null;default:return null}}function Xe(e,t){var a,r,o,i,n;if(e.template==="sort")return t.split("|").map(l=>{var c;return((c=ke[l])==null?void 0:c.name)||l}).join(" / ");if(e.template==="place")return $e[t]||t;if(e.template==="sequence")return((a=fe[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((r=ee[t])==null?void 0:r[0])||""})`;if(e.template==="pack")return((o=be[t])==null?void 0:o.name)||t;if(e.template==="social")return((i=Ne[t])==null?void 0:i.name)||t;if(e.template==="move")return((n=Oe[t])==null?void 0:n.name)||t;if(e.variant==="letter")return`${t} (${Qe[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let l=j.find(c=>c.id===t);return e.variant==="clue"?`${(l==null?void 0:l.name)||t} (${Ce[t]})`:(l==null?void 0:l.name)||t}return u(t)}var Ge=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function _e(e="today"){Ya.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=O();return s`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?s` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Ya.map(([o,i])=>s`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?s`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${ao()} ${t.message?s`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${oo[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...Xa(t),field(r,o){let i=o.dataset.key;W(n=>{n.child[i]=o.type==="range"||i==="activities"?Number(r):r}),v()},check(r,o){W(i=>{i.child[o.dataset.key]=!!r}),v()},progressGoal(r){t.progressGoal=r||null,v()},query(r){t.query=r,v()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{Ot(i),t.message="Practice file restored."}catch(n){t.message=n.message||"That file could not be read."}v()})},photo(r,o){let i=r==null?void 0:r[0];i&&ro(i).then(n=>{Me(je(o.dataset.target),n),t.message="Photo saved on this device.",v()})}}}}function ao(){var t;let e=Nt();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":s`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function Xa(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(n=>n.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){W(o=>{let i=a(o,r);i.on=!i.on}),v()},openTarget(r){e.open=e.open===r?null:r,v()},addTarget(r){let[o,i]=r.split("::");W(n=>{var p;let l=a(n,o),c=A(o),d=(p=l.targets)!=null&&p.length?l.targets:[...E(c,null,n.child)];d.includes(i)||d.push(i),l.targets=d}),e.query="",v()},removeTarget(r){let[o,i]=r.split("::");W(n=>{var p;let l=a(n,o),c=A(o),d=((p=l.targets)!=null&&p.length?l.targets:[...E(c,null,n.child)]).filter(h=>h!==i);l.targets=d.length?d:null}),e.open=null,v()},resetTargets(r){W(o=>{a(o,r).targets=null}),v()},learned(r){let[o,i]=r.split("::");W(n=>{let l=a(n,o);l.learned=t(l.learned||[],i)}),v()},real(r){W(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),v()},removePhoto(r){Me(je(r),null),v()},async rec(r){e.recording=r,v();try{let o=await _t(3);Me(ne(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,v()},listen(r){R(r,{force:!0})},unrecord(r){Me(ne(r),null),v()},access(r){W(o=>{o.child.access=r}),v()},helpStyle(r){W(o=>{o.child.help=r}),v()},reward(r){W(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),v()},letter(r){W(o=>{o.child.taught=ie.filter(i=>t(o.child.taught,r).includes(i))}),v()},exportFile(){let r=new Blob([Et()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",v()},askReset(){e.confirmReset=!e.confirmReset,v()},reset(){It(),e.confirmReset=!1,e.message="Everything was cleared from this device.",v()},print(){window.print()},tryVoice(){R("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function ro(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),n=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-n)/2,(o.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var oo={today(e){let t=ft(e),a=e.sessions.slice(-1)[0],r=Ua(e),o=e.trials.filter(n=>n.g==="calm-choose").slice(-1)[0],i=e.trials.filter(n=>new Date(n.t).toDateString()===new Date().toDateString()).length;return s` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(n=>{var l;return(l=F[n])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(n=>{let l=A(n.id);return s`<li>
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
            ${a?`Last session: ${Ke(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?s`<p class="calm-note">
                ${w(o.x)} Last calm choice: <b>${u(o.x)}</b> (${Ke(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(n=>s`<li><b>${A(n.id).activity}:</b> ${A(n.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?s`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(n=>s`<li class="tip-${n.kind}">${n.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=Z(),o=["well done","try again","lets play"];return s` <div class="card">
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
          ${Ga.map(([i,n,l])=>s`<button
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
          ${Object.values(F).map(i=>s`<button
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
        ${io(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Kt()?"":s`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>Ja(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${ie.map(i=>s`<button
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
      ${le.map(a=>{let r=X.filter(o=>o.area===a.id);return s`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>no(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=Va(e,14,a),o=e.goals.filter(i=>A(i.id)&&e.trials.some(n=>n.g===i.id));return s` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${X.map(i=>s`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${co(r)}
        <p class="legend">
          ${_a.map((i,n)=>s`<span><i style="background:${Ka[n]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>po(e,i)):s`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return s` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${le.map(t=>s`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${X.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=vt(e,a.id))==null?void 0:o.on;return s`<article class="lib-card">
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
        ${He.map((e,t)=>s`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function io(e){let t=dt();if(!t.length)return"";let a=Gt();return s`<label class="field"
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
    </p>`}var Ze,Za;try{(Za=(Ze=globalThis.speechSynthesis)==null?void 0:Ze.addEventListener)==null||Za.call(Ze,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&v()})}catch{}function Ja(e,t,a){let r=!!t[ne(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return s`<li class="rec-row">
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
  </li>`}function no(e,t,a){var p,h;let r=vt(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((p=r.targets)!=null&&p.length),i=E(a,r,e.child),n=new Map(Ye(e,r).map(f=>[f.target,f])),l=to(a),c=Z(),d=(h=t.open)!=null&&h.startsWith(a.id+"::")?t.open.split("::")[1]:null;return s`<article class="goal ${r.on?"on":""}">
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
      ${a.evidence?s`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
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
              ${i.map(f=>{var S;let b=n.get(f),$=(S=r.learned)==null?void 0:S.includes(f);return s`<button
                  class="chip target ${$?"learned":""} ${(b==null?void 0:b.status)==="ready"?"ready":""} ${d===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(d===f)}"
                >
                  ${$?"★ ":""}${Xe(a,f)}${Ae(f)&&Ge(a)?" 📷":""}${c[ne(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${d?so(e,t,a,r,d,n.get(d)):""}
            ${lo(t,a,i,l)}
          </div>`}
  </article>`}function so(e,t,a,r,o,i){var d;let n=(d=r.learned)==null?void 0:d.includes(o),l=`${a.id}::${o}`,c=Z();return s`<div class="target-panel">
    ${Ge(a)&&ht(o)?s`<div class="tp-pics">${w(o)}${Ae(o)?w(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${Xe(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${Ke(i.lastTime)}.`:"Not practised yet."}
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
        ${Ge(a)&&ht(o)?s`<label class="soft-btn file-btn"
                >📷 ${Ae(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${Ae(o)?s`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${Ge(a)?Ja(o,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function lo(e,t,a,r){if(r){let i=r.filter(n=>!a.includes(n));return i.length?s`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(n=>s`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${Xe(t,n)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?ta(e.query,18).filter(i=>!a.includes(i)):[];return s`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
            ${w(i)}<span>${u(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?s`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function co(e){let o=Math.max(4,...e.map(d=>d.levels.reduce((p,h)=>p+h,0))),i=(640-28*2)/e.length,n=e.map((d,p)=>{let h=172,f=28+p*i+i*.18,b=d.levels.map((S,z)=>{if(!S)return"";let H=S/o*(200-28*2);return h-=H,`<rect x="${f.toFixed(1)}" y="${h.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${H.toFixed(1)}" fill="${Ka[z]}"><title>${d.date.toLocaleDateString()}: ${S} ${_a[z].toLowerCase()}</title></rect>`}).join(""),$=p%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${d.date.getDate()}</text>`:"";return b+$}).join(""),l=e.reduce((d,p)=>d+p.levels.reduce((h,f)=>h+f,0),0),c=e.reduce((d,p)=>d+p.levels[0],0);return s`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${g(n)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function po(e,t){let a=A(t.id),r=Ye(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return s`<div class="card progress-goal" style="--area:${eo(a).colour}">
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
                <th scope="row">${Xe(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":He[i.lastHelp]}</td>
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
                    ${i.real?Ke(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?s`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function er(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=O(),o=r.child,i=[()=>s`<p>This helps the app talk to your child. It stays on this device.</p>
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
              ${Ga.map(([n,l,c])=>s`<button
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
            ${le.map(n=>s`<fieldset class="area-pick" style="--area:${n.colour}">
                  <legend>${n.name}</legend>
                  ${X.filter(l=>l.area===n.id).map(l=>{var d;let c=!!((d=vt(r,l.id))!=null&&d.on);return s`<button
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
              ${Object.values(F).map(n=>s`<button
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
      </section>`},on:{...Xa({}),field:_e().on.field,check:_e().on.check,next(){e++,v(!0)},back(){e--,v(!0)},finish(){W(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function tr(e){let t=k(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(s`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(p=>s`<button class="gate-answer" data-n="${p}">${p}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var p;n.remove(),document.removeEventListener("keydown",d,!0),(p=l==null?void 0:l.focus)==null||p.call(l)},d=p=>p.key==="Escape"&&c();n.addEventListener("click",p=>{let h=p.target.closest("button");if(!h&&p.target===n)return c();if(h){if(h.classList.contains("gate-cancel"))return c();Number(h.dataset.n)===o?(c(),e()):(h.classList.add("nope"),h.disabled=!0)}}),document.addEventListener("keydown",d,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}var ar={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function ho(e=O()){return X.filter(t=>E(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function rr(){return{title:"All games",render(){let e=ho();return s`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        <div class="games-grid">
          ${le.flatMap(t=>e.filter(a=>a.area===t.id).map(a=>s`<button
                    class="game-card"
                    style="--area:${t.colour}"
                    data-act="game"
                    data-arg="${a.id}"
                  >
                    <span class="game-icon" aria-hidden="true">${g(Y[a.template].icon)}</span>
                    <b>${a.activity}</b>${ar[a.id]?s`<small>${ar[a.id]}</small>`:""}
                  </button>`))}
        </div>
      </section>`},on:{game(e){Q.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){R("Choose a game.")}}}function fo(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var $t=!1;function St(){if(fo())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=O().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!$t){G(yt()),history.replaceState(null,"","#/"),tr(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),$t=!0,St()});return}if(e==="play")return G(we());if(e==="with"&&j.some(o=>o.id===t))return G(we({kid:t}));if(e==="try"&&A(t))return G(we({tryGoal:t}));if(e==="games")return G(rr());if(e==="game"&&A(t))return G(we({game:t}));if(e==="grown")return $t=!0,G(_e(t||"today"));if(e==="setup")return G(er());G(yt())}document.documentElement.dataset.access=O().child.access;Ht(document.getElementById("root"));addEventListener("hashchange",St);St();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
