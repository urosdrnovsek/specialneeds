(()=>{var Xp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Jp=e=>String(e??"").replace(/[&<>"']/g,t=>Xp[t]),so=class{constructor(t){this.text=t}toString(){return this.text}},u=e=>new so(String(e));function nn(e){return e==null||e===!1?"":e instanceof so?e.text:Array.isArray(e)?e.map(nn).join(""):Jp(e)}function n(e,...t){let a=e[0];for(let o=0;o<t.length;o++)a+=nn(t[o])+e[o+1];return new so(a)}var no=(e,t=document)=>[...t.querySelectorAll(e)];var Rt=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"Explorer games with their own look, plus harder versions of the others"},{id:"8-12",name:"8–12",about:"Mission lab games with their own look, plus harder versions of the others"}];function de(e={}){if(Rt.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var N=e=>Rt.findIndex(t=>t.id===de(e));var ln=(e,t)=>({choices:3,trials:3,band:e,...t}),Qt=e=>ln("5-8",e),Dt=e=>ln("8-12",e),nr=[Qt({id:"backpack-hunt",area:"focus",template:"scout",title:"Looks carefully for shapes (5–8)",activity:"Explorer’s backpack",why:"Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.",how:"Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”",away:"Hide three things in a room and give a list of drawn outlines to find them.",evidence:"Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.",targets:["camp","beach","jungle","attic"]}),Qt({id:"build-plan",area:"focus",template:"raft",title:"Follows a picture plan (5–8)",activity:"Build it, step by step",why:"Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.",how:"Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.",away:"Use a picture plan for a real job: making a sandwich, building a model, getting dressed.",evidence:"Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.",targets:["raft","treehouse","kart"]}),Qt({id:"worry-jars",area:"calm",template:"worries",title:"Sorts worries: act or let go (5–8)",activity:"Worry jars",why:"Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.",how:"Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.",away:"Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”",evidence:"Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["homework","rain","jumper","bus","test","dino","laces"]}),Qt({id:"comic-chat",area:"feel",template:"comic",title:"Stays on topic in a chat (5–8)",activity:"Comic chat",why:"Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.",how:"Read the comic aloud together and act it out. Ask: “How does the friend feel now?”",away:"Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.",evidence:"Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).",targets:["puppy","seaside","match","dragon","tooth"],trials:2}),Qt({id:"market-stall",area:"talk",template:"stall",title:"Asks with describing words (5–8)",activity:"Market stall",why:"Builds a request with size, colour and later number words, and gets exactly what the words say from the stall keeper. In My choice the child asks for the one they want and checks what Teddy brought; in Match the order they ask for what a friend wants.",how:"Offer two real objects. Wait for the child to point, sign, speak or use their communication device. Give them the one they chose. In the game, read the finished request aloud together; the child can answer with their usual way of communicating, and a grown-up may tap the tiles for them.",away:"Play shop with real things that differ in size and colour. Hand over exactly what is asked for, however it is asked (pointing, signing, a device or speech), and let the child change their mind.",evidence:"Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.",targets:["apple","ball","gift"]}),Qt({id:"coin-shop",area:"numbers",template:"coins",title:"Pays exact amounts up to 20 (5–8)",activity:"Coin shop",why:"Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.",how:"Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”",away:"Use real coins to pay for small things, or play shop at home with price tags.",evidence:"Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.",targets:["7","9","12","13","15","18","20"]}),Qt({id:"treasure-map",area:"words",template:"map",title:"Understands left, right, above, below, between (5–8)",activity:"Treasure map",why:"Follows a position clue on a map to dig up the treasure; wrong squares show just sand.",how:"Point to the landmark first, then talk through the clue: “The hut… left of the hut.”",away:"Hide a treat and give a clue: “It’s between the two cushions.”",evidence:"Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.",targets:["between","left","right","above","below"]}),Qt({id:"sound-bridge",area:"read",template:"bridge",title:"Spells words with sh, ch, ck, ng and blends (5–8)",activity:"Sound bridge",why:"Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.",how:"Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.",away:"Write the words on paper with a line for each sound; read them back together.",evidence:"Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.",targets:["ship","shell","chest","chips","flag","drum","tent","swing","duck","clock","brick","sled","bench","sock"]}),Dt({id:"signal-scan",area:"focus",template:"scanner",title:"Scans by a rule and checks (8–12)",activity:"Signal scanner",why:"Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.",how:"Ask the child to say the rule before starting, and to check before pressing the button.",away:"Use the same habit for homework: do it, then check it against the rule or the instructions.",evidence:"Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).",targets:["amber-triangle-up","teal-circle","pink-diamond","teal-triangle-down","amber-square","pink-triangle-up"]}),Dt({id:"day-planner",area:"focus",template:"planner",title:"Plans an afternoon (8–12)",activity:"Afternoon planner",why:"Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.",how:"Talk about which task is hardest to fit and place it first. Use real times from the child’s week.",away:"Plan a real afternoon on paper with the child, then check together how it went.",evidence:"Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.",targets:["football","swim","party","library"],trials:2}),Dt({id:"thought-detective",area:"calm",template:"detective",title:"Checks the evidence for a worried thought (8–12)",activity:"Thought detective",why:"Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.",how:"Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.",away:"When a worried thought comes up, ask: “What are the clues? Is there another explanation?”",evidence:"Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["wave","quiz","team","reply","frown"],trials:2}),Dt({id:"group-chat",area:"feel",template:"chat",title:"Replies kindly and includes others online (8–12)",activity:"Group chat",why:"Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.",how:"Talk about how messages can be read differently from how they were meant.",away:"If the child uses group chats, read some together and talk about replies that help.",evidence:"Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.",targets:["match","project","film","newkid"],trials:2}),Dt({id:"lost-desk",area:"talk",template:"lostdesk",title:"Describes precisely so a listener can find it (8–12)",activity:"Lost property desk",why:"Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.",how:"Ask: “Could anything else fit what you said?” Praise adding a detail.",away:"Play a describing game: describe one thing in a room until the other person can find it.",evidence:"Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).",targets:["bottle","backpack","cap"]}),Dt({id:"party-budget",area:"numbers",template:"budget",title:"Plans a party within a budget (8–12)",activity:"Party budget",why:"Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.",how:"Ask the child to estimate before adding up, then check with the till.",away:"Give a small real budget for a snack or a gift and plan it together.",evidence:"Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.",targets:["10","12","18"]}),Dt({id:"word-files",area:"words",template:"wordcase",title:"Works out new words from context (8–12)",activity:"Word detective files",why:"Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.",how:"Ask the child to point to the clue before choosing. Use the word again later in the day.",away:"When reading together, stop at a new word and look for clues in the sentence.",evidence:"Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.",targets:["narrow","exhausted","fragile","ancient","reluctant","soggy","furious","vanish"]}),Dt({id:"word-lab",area:"read",template:"wordlab",title:"Builds words with prefixes and suffixes (8–12)",activity:"Word lab",why:"Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.",how:"Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.",away:"Collect words with un-, re- or -less from books and sort them.",evidence:"Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.",targets:["unhappy","hopeless","careful","refill","preheat","misspell","disagree","kindness","fearless","reread","player","unhelpful"]})],lr={"5-8":nr.filter(e=>e.band==="5-8").map(e=>e.id),"8-12":nr.filter(e=>e.band==="8-12").map(e=>e.id)};var dr=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],xt="satpinmdgockeurhbfljvwxyz".split(""),cr={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},yt={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},va={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},lo={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},co={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},po={in:"in",on:"on",under:"under",next:"next to"},Ht={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var nt=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],A=e=>({choices:3,trials:3,...e}),ze=[A({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),A({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),A({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),A({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:lo}),A({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(po)}),A({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),A({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),A({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(va),routines:va}),A({id:"change-of-plan",area:"think",template:"changeplan",title:"Understands a change of plan: what changed, what stays the same, what to choose",activity:"Change of Plan",why:"For a child who uses a picture schedule. The usual plan sits beside the teacher’s board for today. The child finds what changed (the library is closed, it is raining, music is cancelled…), sees that everything else stays the same, and changes their own plan to match: an activity that moved goes to its new room (it is kept, not lost), one that swapped places swaps, and one that is cancelled goes into “Not today” while the child chooses what to do instead. At any time the child can ask “Where do I go?” or say “I need a minute”.",how:"In Goals, choose the change that is really happening today (for example Library closed), and play it with the child shortly before the change, then use their real schedule. Point to the two rows that differ and say “Different.” Point to the others and say “Same.” Answer “Where do I go?” every time it is asked, and honour “I need a minute”.",away:"When something changes at home or school, show it on the real picture schedule: cross out or move the card, keep what stays the same, and offer a choice where there is one. Do it before the change, not during it.",evidence:"Visual supports, including picture schedules, are an established evidence-based practice for autistic children and young people (Hume et al., 2021, the NCAEP review). Preparing for a change with the schedule is a common use of them. We know of no trial of this game, and the app cannot tell how a child copes with a real change: it keeps which change was practised.",targets:["library","rain","show","picnic","swap","music"],trials:2}),A({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(co),clues:co}),A({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:xt}),A({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:dr}),A({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),A({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),A({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];ze.push(A({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),A({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),A({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),A({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),A({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),A({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),A({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));ze.push(A({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),A({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),A({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),A({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),A({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),A({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),A({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),A({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),A({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),A({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),A({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),A({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),A({id:"tell-my-day",area:"talk",template:"myday",title:"Tells someone about something that really happened",activity:"Tell Me About My Day",why:"A personal story. The child chooses something that really happened today (the playground, lunch, a bus ride…) and builds the story with picture cards in a story strip: who was there, what happened and, from age 5, how it ended. Then they tell the whole story, pointing to each picture in turn. A friend who was not there asks one follow-up question, and the child answers with a card or in their own way: speech, signing, pointing or their communication aid. Every story is the child’s own, so no answer is wrong.",how:"Tell a short story of your own first with the same three cards (“I was at the shop with Grandma. I dropped the eggs. In the end, we laughed.”). Choose an event your child really did today; you can add a photo of the real place to each event in Goals. While they tell, wait and point to the next picture rather than telling it for them. The listener should be someone who missed it.",away:"At home time or tea time, ask someone who was not there to listen. Let your child show two or three photos or drawings from the day and tell who was there, what happened and how it ended. The listener asks one question.",evidence:"For school-age pupils who can name things but find it hard to tell a connected account, narrative intervention with adult modelling, a visual story structure and chances to tell whole stories has the best support (reviews of school-age narrative intervention, e.g. Favot, Carter & Stephenson, 2021). Personal stories are a common target in these programmes. We know of no trial of this game. The app cannot hear the story; it keeps which event was told, not how well.",targets:["slide","sandwich","bus","cake","paint","book","bicycle","bucket"],trials:2}),A({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),A({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),A({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),A({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));ze.push(A({id:"kind-cafe",area:"feel",template:"kindcafe",title:"Notices what a friend needs and helps",activity:"The Kindness Café",why:"Friends come into the café and say what happened (cold, hungry, a birthday, a scary storm). The child works out what each one needs and gives it; a friend’s face changes only when the help fits. Little children see a clear picture with each sentence; older ones read hints instead of plain statements.",how:"Read what each friend says together and ask: “How does Mia feel? What would help?” Praise the noticing, not only the right answer.",away:"When someone in a story, on TV or at home looks upset, stop and wonder together what they need.",evidence:"Teaching social skills directly, with practice and real situations, is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game practises noticing needs; it cannot tell how a child responds to real people.",targets:["cold","icecream","thirsty","hurt","crying","rain","hungry","lonely","birthday","thunder"]}),A({id:"robo-chef",area:"talk",template:"robochef",title:"Builds a clear request from word cards",activity:"Robo-Chef’s kitchen",why:"The child tells Robo-Chef what a friend ordered by building a message from word cards (“I want 2 apples”). Robo-Chef cooks exactly what the message says, so a missing or wrong word shows up on the plate. Ages 3–5 use “I want” and a food, 5–8 add how many, 8–12 order two things with “and”.",how:"Point to each card as the message is read out. If the plate is wrong, ask: “What did the message say?” Then use the same words at snack time.",away:"At snack time, wait for a full request (with a talker, signs, cards or words) and give exactly what was asked, in a playful way.",evidence:"Aided language (AAC) interventions, where a partner models core words and the child builds requests, have good support (Biggs, Carter & Gilson, 2018). Real requests to real people matter most; the app only practises building the message.",targets:["apple","banana","pizza","cookie","egg","toast","carrot","juice","strawberry","cheese"]}),A({id:"body-clues",area:"calm",template:"bodyclues",title:"Notices body clues of a big feeling",activity:"Body clues",why:"Something happens to Sam (losing a race, a loud fire alarm). The child puts each body clue where Sam feels it (a hot face, tight fists, a fast heartbeat), then helps each clue cool down: slow breaths for the heart, stretching the fingers for tight fists. Sam’s body turns from red to cool blue.",how:"Ask: “Where do you feel it when you are cross?” Try each calming idea together for real, slowly. The pairs in the game are examples; let the child find what helps them.",away:"Make a body outline on paper and mark where the child feels big feelings. Practise one calming idea when the child is already calm.",evidence:"Learning to notice body signs of anger or worry is part of CBT programmes with good support for older children (Sukhodolsky et al., 2013). Body-awareness teaching for young children has little controlled research. The game is pretend and never measures how calm a child is.",targets:["race","alarm","test","line","party"]}),A({id:"fair-share",area:"numbers",template:"fairshare",title:"Shares things out fairly",activity:"Fair share picnic",why:"Treats in a basket are dealt onto friends’ plates until everyone has the same, then the bell rings to eat. A friend with fewer says so. Ages 3–5 share between two, 5–8 between up to three, and 8–12 also meet leftovers, which go to the birds.",how:"Deal out loud: “One for you, one for you…” Count each plate together before ringing the bell.",away:"Share real snacks, toys or cards fairly between family members and count them.",evidence:"Number skills grow with clear teaching and lots of practice with real things (Building Blocks, What Works Clearinghouse). Sharing out by dealing is an early way into division.",targets:["2","4","6"],bands:{"5-8":["6","8","9","10","12"],"8-12":["7","9","10","11","13","14"]}}),A({id:"monster-maker",area:"words",template:"monster",title:"Follows describing words",activity:"Monster workshop",why:"An order card describes a monster (“a green monster with three eyes and no horns”). The child builds it from parts and wakes it up; the monster checks itself and says which part does not match the order. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, including “no”.",how:"Read the order together and point to each word as the part goes on. Let the child make up an order for you, too.",away:"Play “draw what I say” with paper and pens, or build a toy from a spoken description.",evidence:"Teaching word meanings directly and using them in play helps vocabulary (Marulis & Neuman, 2010). Following describing words is part of everyday language understanding.",targets:["colour","eyes","legs","horns","mouth","hat"]}),A({id:"rhyme-pond",area:"read",template:"frogs",title:"Hears and finds rhyming words",activity:"Rhyme pond",why:"Frogs whose words rhyme with the big lily pad’s word hop on; a frog that does not rhyme stays on the bank, and the game says why. Ages 3–5 hear and see pictures, 5–8 see a word family in print (cat, hat, mat), and 8–12 meet rhymes spelled differently (bear, chair, hair) and look-alikes that do not rhyme (bear, ear).",how:"Say the words aloud slowly and stretch the ends: “c-at, h-at”. With voice off, read each frog’s word aloud.",away:"Play rhyming games in the car or at bedtime: “I spy something that rhymes with hat.”",evidence:"Phonological awareness, including rhyme, supports early reading when it is taught clearly and linked to letters (National Reading Panel). The app records taps, not reading skill.",targets:["cat","star","cake","goat","frog","bee"],bands:{"5-8":["hat","sun","sock","ring","moon","bed"],"8-12":["bear","kite","shoe","toast","house","tree"]}}),A({id:"garden-robot",area:"think",template:"robot",title:"Plans a sequence of steps",activity:"Garden robot",why:"The child plans the robot’s way to a thirsty plant with arrow cards, then presses Go. The robot follows the plan exactly and leaves a trail, so a wrong arrow shows where the plan went wrong. Ages 3–5 plan a straight line, 5–8 turn a corner, 8–12 go round rocks.",how:"Before pressing Go, trace the plan together with a finger: “Up, up, right…” After a bump, ask which arrow went wrong.",away:"Play “robot” at home: the child gives step-by-step directions to a grown-up who follows them exactly.",evidence:"Planning step by step and checking a plan are parts of executive function. Programming toys are popular in classrooms, but there is little controlled research on them for children with additional needs, so use this as a fun way to talk about plans.",targets:["a","b","c","d"],bands:{"5-8":["e","f","g","h"],"8-12":["i","j","k","l"]}}),A({id:"window-mosaic",area:"focus",template:"mosaic",title:"Copies a pattern carefully",activity:"Window mosaic",why:"The child copies a small coloured card into a big window, square by square, then lets the sun in: squares that do not match are marked. Every colour also has its own shape. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, and 8–12 4 × 4.",how:"Encourage checking row by row: “Look at the card, then the window.” Praise careful checking more than speed; there is no timer.",away:"Copy simple bead, block or sticker patterns from a picture.",evidence:"Copying and checking a pattern practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015).",targets:["stripes","checks","diagonal","frame","cross"]}));ze.push(A({id:"snail-race",area:"numbers",template:"snail",title:"Counts on along a number line",activity:"Snail race",trials:2,why:"A snail races along a straight, numbered track to the lettuce. The child spins, then moves the snail square by square while counting on (or taps where it lands). Ages 3–5 race to 10, 5–8 to 20. Ages 8–12 race along an empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of one, then stops where the snail lands.",how:"Count out loud together as the snail moves: “4… 5, 6!” For older children ask: “How many tens in 34? And ones?”",away:"Play a simple board game with numbered squares in a line, and say the numbers as the counter moves.",evidence:"Playing a straight, numbered board game improved young children’s number sense, counting and number reading in randomised trials (Siegler & Ramani, 2009; rated by the What Works Clearinghouse), though not every outcome improved in every study. The empty number line is a well-tested model for adding and subtracting to 100 (Klein, Beishuizen & Treffers, 1998).",targets:["a","b","c"]}),A({id:"word-chain",area:"read",template:"wordchain",title:"Changes one sound to make a new word",activity:"Wizard word chain",why:"The wizard turns one thing into another by changing one sound: cat → hat → mat. The child sees the next picture, finds which sound changes and puts the new letter in its place; only then does the picture change. Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add or take away a magic e and change vowel spellings (ai, oa).",how:"Say both words slowly together: “c-a-t… h-a-t. Which sound changed?” Point to each letter as you say it.",away:"Make word chains with magnetic letters on the fridge: change one letter and read the new word.",evidence:"Changing one letter at a time and reading the new word is the heart of Word Building, which improved decoding for children with poor reading skills in a randomised trial (McCandliss et al., 2003). Systematic phonics teaching is well supported (National Reading Panel). A game is practice; it does not replace teaching.",targets:["cat","pan","hen","pin"],bands:{"5-8":["bus","pen","ship","log","net"],"8-12":["tap","cub","not","pail","coat"]}}),A({id:"puppet-show",area:"talk",template:"puppets",title:"Builds sentences that say who did what",activity:"Puppet show",why:"A picture shows what happened (the dog chases the cat). The child builds the sentence from cards in coloured places: orange for who does it, green for the doing word, blue for who it happens to. Then the puppets act out exactly that sentence, so swapping the animals makes the cat chase the dog. Ages 3–5 build “who + doing”, 5–8 “who + doing + who”, and 8–12 also passives (“The cat is chased by the dog”).",how:"Point to each colour as you read the sentence. If the puppets do the wrong thing, ask: “Who is chasing in the picture? Which place is for the one who does it?”",away:"Act out sentences with toys: “The bear tickles the duck.” Then swap: “The duck tickles the bear!”",evidence:"Colour-and-shape coding of sentence parts has helped children with developmental language disorder understand and use sentences, including passives, in small trials, mostly by the approach’s developers (reviewed by Balthazar, Ebbels & Zwitserlood, 2020). This game borrows the visual idea; it is not that therapy.",targets:["sleeps","jumps","dances","sings"],bands:{"5-8":["chases","pushes","tickles","hugs","splashes","washes"],"8-12":["chases","pushes","tickles","hugs","splashes","washes"]}}),A({id:"teddy-look",area:"feel",template:"teddylook",title:"Works out what someone else knows and thinks",activity:"Where will Teddy look?",why:"Teddy put his toy in a box and went out. The child moves the toy, then puts Teddy’s thought bubble where Teddy will look first. Teddy looks where HE thinks it is: if he did not see the move, he looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the window, and then he knows. At 8–12 the toy moves twice and Teddy sees only the first move.",how:"Ask: “Did Teddy see? What does Teddy think?” Point to the thought bubble: “This is what is in Teddy’s head.”",away:"Play hide-and-seek with a toy: “Daddy was not here when we moved it. Where will he look?”",evidence:"Drawing thoughts as thought bubbles helped autistic children pass false-belief tasks in small studies (Wellman et al., 2002). A Cochrane review found that theory-of-mind skills can be taught, but there is little evidence that they carry over to everyday life, so use the same words in real situations.",targets:["away","peek"],bands:{"5-8":["away","peek"],"8-12":["twice","away","peek"]}}),A({id:"brave-steps",area:"calm",template:"brave",title:"Plans small brave steps to face a fear",activity:"Brave steps",why:"A friend is scared of something (dogs, the dark, the loud hand dryer…). The child builds a brave ladder from the smallest step at the bottom to the biggest at the top. Then the friend climbs: on each rung the child helps them stay and breathe until the worry meter goes down, then moves them up. Ages 3–5 build three rungs, 5–8 four, 8–12 five.",how:"Talk about how the worry gets smaller when we stay a little while. Ask: “What would a small first step be for you?” Never push a child up their own ladder: they choose the pace.",away:"If a child has a fear, make a ladder together on paper, with the child choosing the steps. For strong fears, ask a professional for help.",evidence:"Facing a fear in small planned steps (graded exposure) is the active part of CBT for anxiety; in programmes adapted for autistic children, such as Facing Your Fears, more exposure work went with bigger reductions in anxiety. This game only models the idea with a story; it is not treatment.",targets:["dog","dark","water","food"],bands:{"5-8":["dog","dark","dryer","water","food"],"8-12":["dryer","class","dog","dark","food"]}}),A({id:"switch-sort",area:"think",template:"sorter",title:"Switches rules when the sign changes",activity:"Post office switch",why:"Parcels have a colour and a shape. The sign says how to sort them into the mail bags: by colour or by shape. When the bell rings the sign changes, and the child has to switch rules (a red moon goes to the red bag by colour, but to the moon bag by shape). Ages 3–5 switch once, 5–8 twice; 8–12 follow two rules at once: gold-bordered parcels by shape, the others by colour.",how:"When the sign changes, pause and say the new rule out loud together before posting.",away:"Sort socks or toys one way, then say “Now let’s sort them a different way!”",evidence:"This is the Dimensional Change Card Sort, a classic task for flexible thinking (Zelazo, 2006). Reviews found that practising thinking skills with steadily growing challenge helps, but gains in one game may not carry over to other tasks (Diamond & Lee, 2011).",targets:["colour","shape"]}),A({id:"word-web",area:"words",template:"wordweb",title:"Knows what words mean: group, place, use, parts",activity:"Spider’s word web",why:"A word sits in the middle of a spider’s web. On each thread the child puts what we know about it: its group, what you do with it, where you find it, what it has. A card that does not fit is explained (“Can you ride in a banana? Not really!”). When the web is done, the spider says everything the child found. Ages 3–5 fill two threads, 5–8 three, 8–12 four, including the first sound.",how:"When the web is done, say the whole description together. Then try it with a real object in the room.",away:"Play “What do we know about…?” with things at home: group, where it lives, what we do with it, what it has.",evidence:"Building webs of meaning around words (semantic features and categories) helped children and young people with word-finding difficulties in a randomised trial (Ebbels et al., 2012) and a group study (Best et al., 2021); gains were on the practised words and did not always spread to everyday talk.",targets:["apple","car","duck","ball","bed"],bands:{"5-8":["banana","coat","chair","bus","spoon"],"8-12":["shoe","spoon","duck","chair","car"]}}),A({id:"light-toys",area:"focus",template:"lights",title:"Stops and checks before acting",activity:"Traffic light toys",why:"Teddy asks for a toy to be tidied away (“Put the car on the top shelf”). A traffic light says what to do: green means do it, red means stop and keep still, and for 8–12 purple means do the opposite (top ↔ bottom, box ↔ mat). There is no clock: the skill is stopping to check the light before moving.",how:"Before each move, ask: “What colour is the light?” Praise stopping on red as much as moving on green.",away:"Play Red light, green light (and purple light: do the opposite!) when walking or tidying up.",evidence:"Red Light, Purple Light circle-time games, with rules that change and get harder, improved preschool children’s self-regulation in a randomised trial (Tominey & McClelland, 2011); a later trial found gains in the same direction that were not statistically significant (McClelland et al., 2019). Results in a game may not show in class.",targets:["a","b","c"]}),A({id:"barrier-build",area:"talk",template:"barrier",title:"Tells and listens so we build the same thing",activity:"Barrier Builders",why:"A barrier game for one phone and a handful of real blocks. The child sees a model of 2–4 blocks that the grown-up cannot see, and tells them how to build it: by pointing to the pictures, using the talking board or their own communication device, signing or speaking. Then they compare, and swap: the grown-up builds a second model behind the barrier and tells, and the child builds it on the screen. The child is the expert, so a building that does not match is a real reason to say more (“the red one goes on top”), not a mistake. Ages 3–5 use two blocks, 5–8 three, 8–12 up to four.",how:"Stand a book or box lid between you, both with the same blocks. Build exactly what you understood, even if you can guess what was meant, then compare together. If they differ, ask “What is different?” and let the child tell you what to change. When it is your turn to tell, use the same few words: the colour, “on top”, “next to”.",away:"Play it anywhere with two sets of the same things: blocks, cups, pasta shapes or toy cars. Take turns being the one who tells.",evidence:"Barrier games are a long-standing speech and language therapy activity for practising describing and asking for more information (referential communication). We know of no strong trial evidence for barrier games on their own, and a description that works in the game may not carry over to everyday talk. The app only sees taps: whether the child’s message was clear is for the grown-up to judge.",targets:["tower","row","mixed"],trials:2}),A({id:"something-missing",area:"talk",template:"missing",title:"Solves a problem: asks for it, finds another way, asks for help or says “finished”",activity:"Something’s Missing",why:"Everything is ready to paint, but the brush is missing (or the watering can, when the plants need water). The child decides what to do: ask for it (“Brush, please”), find another way (the sponge on the table, or a cup), or ask for help (Teddy comes and they look for it together). They can also say they are finished, and that is respected. Then they paint the picture or water the plants with what they chose, and the picture shows it: a brush makes strokes and a sponge makes prints. Every answer is a good one. Ages 3–5 have two parts to paint or water, older children three.",how:"Let the child choose, and wait before helping. Asking, finding another way and asking for help all count. Afterwards, name what they did: “You asked for the brush!” or “You found another way!” If they say “finished”, accept it: saying no is communicating too. You can see which way they chose in Progress.",away:"Then offer the same chance with real art materials: paint and paper with the brush left out, and a sponge nearby. Wait. Asking for the brush, using the sponge, asking for help or saying “finished” all count. The same works at snack time: a yoghurt without a spoon.",evidence:"Setting up a small, friendly problem, such as a missing item, is a common way for speech and language therapists and AAC practitioners to give a child a reason to communicate. It is often called a communication temptation. We know of no trial of this game. The app does not judge which answer is better. It records which way the child chose, not whether they understood or would do the same in real life.",targets:["paint","water"],trials:2}),A({id:"enough-for-everyone",area:"numbers",template:"enough",title:"Gives one to each person (one-to-one)",activity:"Make Enough for Everyone",why:"Snack time. Teddy shows first: one cup for each person at his table. Then the child sets the next table, one cup for each person sitting there (an empty chair gets none), and checks: “Does everyone have one?” Anyone still without one says so. Only then does another person sit down, and they need one too. Each turn uses a new thing: cups, then plates, then spoons. Ages 3–5 start with two people, 5–8 with three, 8–12 with four; ages 8–12 count first and take that many from the cupboard. This is an early, simpler step before Fair share picnic.",how:"Show it first with real cups: “One for you, one for you.” Point to each person as the cup goes down. Then let the child do the next table, and ask: “Does everyone have one?” Repeat with real cups at lunch.",away:"At lunch or snack, let the child give out the cups (or plates, or spoons): one for each person at the table. When someone new sits down, ask: “Does everyone have one?”",evidence:"One-to-one correspondence (matching one thing to each person) is an early number skill. For pupils who find maths hard, reviews support explicit teaching: the adult models first, then small steps with real objects, then a new example after practice (What Works Clearinghouse practice guide on assisting students struggling with mathematics). We know of no trial of this game. The app records taps and checks; it cannot tell whether the child can do this at a real table.",targets:["cup","plate","spoon"],trials:3}));ze.push(...nr);var Z=e=>ze.find(t=>t.id===e),Ta=["know-things","sort-groups","ask-want","routines"];function ce(e,t,a){var o,r;return(o=t==null?void 0:t.targets)!=null&&o.length?t.targets:(r=e.bands)!=null&&r[de(a)]?e.bands[de(a)]:e.id==="letters"?e.letters.filter(i=>a.taught.includes(i)):e.id==="first-sounds"?Object.keys(yt).filter(i=>a.taught.includes(i)):e.id==="sound-boxes"?Object.keys(Ht).filter(i=>Ht[i].join("").split("").every(s=>a.taught.includes(s))):e.id==="build-words"?e.words.filter(i=>[...i].every(s=>a.taught.includes(s))):e.targets}var pr="spotmatch-next-v1",ji="spotmatch-next-media-v1",zi=3e3;function eh(){return{name:"",age:"",band:"",access:"touch",voice:!1,voiceChosen:!1,rate:.95,talk:"short",sounds:!0,voiceName:"",calm:!1,big:!1,slow:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function dn(){return{version:1,child:eh(),goals:Ta.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{},home:{saved:[],done:{}}}}var Ai=()=>globalThis.AppStorage;function cn(e){var t;try{let a=(t=Ai())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function ho(e,t){var a;try{(a=Ai())==null||a.setItem(e,JSON.stringify(t))}catch{}}function pn(e){var a,o,r,i,s;let t=dn();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...[.85,.9].includes((a=e.child)==null?void 0:a.rate)?{rate:.95}:{},...(o=e.child)!=null&&o.voiceChosen?{}:{voice:!1},...String((r=e.child)==null?void 0:r.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(l=>l&&typeof l.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-zi):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{},home:{saved:Array.isArray((i=e.home)==null?void 0:i.saved)?e.home.saved.filter(l=>typeof l=="string"):[],done:(s=e.home)!=null&&s.done&&typeof e.home.done=="object"?e.home.done:{}}}}var De=pn(cn(pr)),Sa=cn(ji)||{},Ii=new Set,Li=!1,V=()=>De,tt=()=>Sa;function te(e){e(De),De.trials.length>zi&&(De.trials=De.trials.slice(-zi)),Li||(Li=!0,queueMicrotask(()=>{Li=!1,ho(pr,De);for(let t of Ii)t(De)}))}function fo(e,t){t?Sa[e]=t:delete Sa[e],ho(ji,Sa)}function hn(){De=dn(),Sa={},ho(pr,De),ho(ji,Sa);for(let e of Ii)e(De)}function fn(){var e,t;return((t=(e=Ai())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var un=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:De},null,2);function gn(e){let t=JSON.parse(e),a=pn(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");De=a,ho(pr,De);for(let o of Ii)o(De)}var be=null,J=null;function mn(e){be=e,be.addEventListener("click",ah),be.addEventListener("pointerdown",rh),document.addEventListener("keydown",lh,!0),be.addEventListener("change",oh),be.addEventListener("pointerover",dh),be.addEventListener("pointerout",ch)}function at(e){var t;(t=J==null?void 0:J.unmount)==null||t.call(J),yn(),J=e,j(!0)}function j(e=!1){var o,r,i,s,l;if(!J||!be)return;let t=document.activeElement,a=!e&&t&&be.contains(t)?th(t):null;if(be.innerHTML=String(J.render()),ph(),J.title&&(document.title=J.title+" · Spot & Match"),a){let d=(o=J.focusPrefer)==null?void 0:o.call(J),p=d&&Ni(be,d)||Ni(be,a)||Ni(be,(r=J.focusLost)==null?void 0:r.call(J));p==null||p.focus({preventScroll:!0})}else e&&(window.scrollTo(0,0),(s=(i=be.querySelector("[autofocus], h1"))==null?void 0:i.focus)==null||s.call(i,{preventScroll:!0}));(l=J.mounted)==null||l.call(J,be),nh()}function Ni(e,t){return t&&[...e.querySelectorAll(t)].find(a=>a.tabIndex>=0&&!a.disabled)||null}function th(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var fr=!1;function ah(e){var o;if(fr){fr=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!be.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(o=J==null?void 0:J.on)==null?void 0:o[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function oh(e){var o,r;let t=e.target.closest("[data-change]");if(!t||!be.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(r=(o=J==null?void 0:J.on)==null?void 0:o[t.dataset.change])==null||r.call(o,a,t,e)}var _=null;function rh(e){var a;let t=e.target.closest("[data-drag]");!t||!(J!=null&&J.drop)||t.disabled||e.button>0||(_={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",bn),t.addEventListener("pointerup",ih,{once:!0}),t.addEventListener("pointercancel",xn,{once:!0}))}function bn(e){if(!_)return;let t=e.clientX-_.x,a=e.clientY-_.y;if(!_.ghost&&Math.hypot(t,a)<10)return;if(!_.ghost){let r=_.el.getBoundingClientRect();_.ghost=_.el.cloneNode(!0),_.ghost.classList.add("drag-ghost"),_.ghost.removeAttribute("data-act"),Object.assign(_.ghost.style,{width:r.width+"px",height:r.height+"px",left:r.left+"px",top:r.top+"px"}),document.body.append(_.ghost),_.el.classList.add("drag-source"),_.offset={x:_.x-r.left,y:_.y-r.top}}_.ghost.style.transform=`translate(${t}px, ${a}px)`;let o=wn(e.clientX,e.clientY);no("[data-drop].drop-over",be).forEach(r=>r!==o&&r.classList.remove("drop-over")),o==null||o.classList.add("drop-over")}function wn(e,t){var o;_!=null&&_.ghost&&(_.ghost.style.visibility="hidden");let a=(o=document.elementFromPoint(e,t))==null?void 0:o.closest("[data-drop]");return _!=null&&_.ghost&&(_.ghost.style.visibility=""),a&&be.contains(a)?a:null}function ih(e){var r;if(!_)return;let t=!!_.ghost,a=t?wn(e.clientX,e.clientY):null,o=_.el.dataset.drag;xn(),t&&(fr=!0,setTimeout(()=>fr=!1,0),a&&((r=J==null?void 0:J.drop)==null||r.call(J,o,a.dataset.drop,a)))}function xn(){var e;_&&(_.el.removeEventListener("pointermove",bn),_.el.classList.remove("drag-source"),(e=_.ghost)==null||e.remove(),no(".drop-over",be).forEach(t=>t.classList.remove("drop-over")),_=null)}var ur=null,hr=-1,sh=()=>no(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",be).filter(e=>e.offsetParent!==null);function nh(){if(yn(),V().child.access!=="switch"||!be.querySelector(".scan-zone"))return;hr=-1;let e=()=>{let t=sh();no(".scan-on",be).forEach(a=>a.classList.remove("scan-on")),t.length&&(hr=(hr+1)%t.length,t[hr].classList.add("scan-on"))};e(),ur=setInterval(e,V().child.slow?3e3:1800)}function yn(){clearInterval(ur),ur=null}function lh(e){if(!ur||![" ","Enter"].includes(e.key))return;let t=be.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var Ci=null;function dh(e){if(V().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Ci),t.classList.add("dwell-on"),Ci=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},V().child.slow?2200:1300))}function ch(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Ci)}function ph(){let e=V().child,t=document.documentElement.dataset;t.access!==e.access&&(t.access=e.access),e.big?t.big="on":delete t.big}var S=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","kind-cafe","teddy-look","take-turns","catch-names","feelings","catch-clues","body-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","robo-chef","puppet-show","barrier-build","something-missing","ask-help","ask-more","know-food","know-things","kind-cafe"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","body-clues","brave-steps","change-of-plan","calm-breathe","feelings","calm-choose","window-mosaic"]},offer:"These games help me notice how big my feelings are, calm my body, get ready when a plan changes and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","enough-for-everyone","snail-race","fair-share","number-track","count-5","patterns","count-10","garden-robot"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","monster-maker","word-web","story-retell","tell-my-day","in-on-under","spy-clues","know-animals","robo-chef"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","rhyme-pond","word-chain","sound-boxes","letters","build-words","monster-maker"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","garden-robot","switch-sort","watch-do","pack-bag","routines","enough-for-everyone","fair-share"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","window-mosaic","light-toys","spot-diff","remember-plan","star-grid","pairs","rhyme-pond"]},offer:"These games help me look carefully, listen and check my work."}],F="#2e3a3f";function hh(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,o])=>`<circle cx="${a}" cy="${o}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var Pi={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},fh={"5-8":{leo:["comic-chat","kind-cafe","teddy-look","market-stall","worry-jars","body-clues"],mia:["market-stall","robo-chef","puppet-show","barrier-build","something-missing","comic-chat","coin-shop","kind-cafe"],sam:["worry-jars","body-clues","brave-steps","change-of-plan","comic-chat","build-plan","window-mosaic"],ava:["coin-shop","enough-for-everyone","snail-race","fair-share","treasure-map","build-plan","garden-robot"],noah:["treasure-map","monster-maker","word-web","sound-bridge","tell-my-day","backpack-hunt","robo-chef"],zara:["sound-bridge","rhyme-pond","word-chain","treasure-map","market-stall","monster-maker"],ben:["build-plan","garden-robot","switch-sort","backpack-hunt","coin-shop","enough-for-everyone","fair-share"],lily:["backpack-hunt","window-mosaic","light-toys","build-plan","treasure-map","rhyme-pond"]},"8-12":{leo:["group-chat","kind-cafe","teddy-look","lost-desk","thought-detective","body-clues"],mia:["lost-desk","robo-chef","puppet-show","barrier-build","something-missing","group-chat","party-budget","kind-cafe"],sam:["thought-detective","body-clues","brave-steps","change-of-plan","group-chat","day-planner","window-mosaic"],ava:["party-budget","fair-share","snail-race","day-planner","signal-scan","garden-robot"],noah:["word-files","monster-maker","word-web","word-lab","tell-my-day","lost-desk","robo-chef"],zara:["word-lab","rhyme-pond","word-chain","word-files","signal-scan","monster-maker"],ben:["day-planner","garden-robot","switch-sort","signal-scan","party-budget","fair-share"],lily:["signal-scan","window-mosaic","light-toys","day-planner","word-lab","rhyme-pond"]}};function mr(e,t){var o;let a=(o=fh[de(t)])==null?void 0:o[e.id];return a?{title:e.course.title,goals:a}:e.course}var uo=Object.keys(Pi);function br(e,t="happy"){let a=Pi[t]||Pi.happy,o=a.eyes||3.6,r=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${F}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${F}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${F}" stroke-width="2.5"/>${hh(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${o}" fill="${F}"/><circle cx="81" cy="58" r="${o}" fill="${F}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${F}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${r}${a.extra||""}`}function gr(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var wr=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/>`,uh=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${F}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${F}"/>`;function Hi(e,t,a="",o){return`${uh(e)}${wr(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${br(e,o)}${gr(e,t)}${a}`}function ot(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${F}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${F}"/></g><circle cx="112" cy="186" r="6" fill="${F}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${F}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${F}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${F}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${F}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${F}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${F}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${F}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${F}"/><circle cx="122" cy="187" r="5" fill="${F}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${F}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${F}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${F}"/></g>`;default:return""}}var gh={"3-5":{lift:0,head:1,size:.8},"5-8":{lift:12,head:.91,size:.9},"8-12":{lift:26,head:.82,size:1}},mh=(e,t)=>t===1?e:`<g class="kid-head" transform="translate(70 90) scale(${t}) translate(-70 -90)">${e}</g>`;function B(e,t="happy",a="",o=""){let r=gh[o];if(r)return bh(e,t,a,r,o);let i;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let s=e.extra==="spinner"?"":e.extra==="cane"?ot(e).slice(ot(e).indexOf("<g fill")):ot(e);i=`${Hi(e,"hold","",t)}${s}`}else e.extra==="wheelchair"?i=`${ot(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${F}"/>${wr(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${br(e,t)}${gr(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?i=Hi(e,"hold",ot(e),t):i=`${Hi(e,"wave","",t)}${ot(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${i}</svg>`}function bh(e,t,a,{lift:o,head:r,size:i},s){let l=a==="hold"&&e.extra!=="wheelchair",d=f=>mh(br(e,t)+f,r),p=`<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>`,h;if(e.extra==="wheelchair"){let f=Math.round(o*.5);h=`${ot(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${F}"/><path d="M46 ${96-f}Q70 ${86-f} 94 ${96-f}L98 140H42Z" fill="${e.shirt}" stroke="${F}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-f})">${p}${d("")}${gr(e,a==="hold"?"hold":"wave")}</g>`}else{let f=`<rect x="50" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><rect x="74" y="${144-o}" width="16" height="${40+o}" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${F}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${F}"/>`,g=["ear","glasses","hearing"].includes(e.extra)?ot(e):e.extra==="cane"?ot(e).slice(ot(e).indexOf("<g fill")):"",m=!l&&e.extra==="spinner"?ot(e):"",b=e.extra==="aac"?ot(e):"",M=l||e.extra==="aac"?"hold":"wave",L="";!l&&e.extra==="walker"&&(L=`<path d="M18 ${124-o}V184M122 ${124-o}V184M18 ${124-o}H122M18 ${150-o/2}H32M108 ${150-o/2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${F}"/><circle cx="122" cy="187" r="5" fill="${F}"/>`),!l&&e.extra==="cane"&&(L=`<path class="kid-cane" d="M124 ${128-o}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128-o}L134 190" fill="none" stroke="${F}" stroke-width="1" opacity=".35"/>`),h=`${f}<g class="kid-upper" transform="translate(0 ${-o})">${wr(e)}${p}${d(g)}${gr(e,M)}${b}${m}</g>${L}`}let c=i===1?h:`<g transform="translate(70 190) scale(${i}) translate(-70 -190)">${h}</g>`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t} kid-age-${s}"><ellipse cx="70" cy="194" rx="${Math.round(46*i)}" ry="5" fill="#2e3a3f" opacity=".12"/>${c}</svg>`}function go(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',o=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${F}" stroke-width="2"/>`,r=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${F}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${F}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${F}"/>`,i=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${wr(e)}${o}${r}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${br(e,t)}${i}</g></svg>`}var mo=null,Oi=0,vn=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),Yt=vn;function qt(){var e;Oi++;try{mo==null||mo.pause()}catch{}mo=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function ue(e,{force:t=!1}={}){let a=V().child;if(!e||!a.voice&&!t)return Promise.resolve();qt();let o=tt()[vn(e)];if(o)return new Promise(s=>{let l=new Audio(o);mo=l,l.onended=l.onerror=()=>s(),l.play().catch(()=>s())});let r=globalThis.speechSynthesis;if(!r||typeof SpeechSynthesisUtterance!="function")return Promise.resolve();let i=Oi;return wh().then(()=>new Promise(s=>{if(i!==Oi)return s();let l=new SpeechSynthesisUtterance(String(e)),d=Tn();d&&(l.voice=d),l.lang=(d==null?void 0:d.lang)||"en-GB",l.rate=a.rate||.95,l.pitch=1,l.volume=.9,l.onend=l.onerror=()=>s();try{r.speak(l)}catch{s()}setTimeout(s,9e3)}))}function wh(){return yr().length?Promise.resolve():new Promise(e=>{var o,r;let t=()=>{var i,s;clearTimeout(a),(s=(i=globalThis.speechSynthesis)==null?void 0:i.removeEventListener)==null||s.call(i,"voiceschanged",t),e()},a=setTimeout(t,1500);try{(r=(o=globalThis.speechSynthesis)==null?void 0:o.addEventListener)==null||r.call(o,"voiceschanged",t)}catch{}})}var xh=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,yh=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,kh=/natural|neural|enhanced|premium|online|wavenet|siri/i,$h=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function yr(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!$h.test(t.name))}catch{return[]}}function kn(e){let t=0;return xh.test(e.name)&&(t+=40),yh.test(e.name)&&(t-=100),kh.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var Ma=null;function Tn(e=V().child.voiceName){let t=yr();if(!t.length)return null;if(e){let a=t.find(o=>o.name===e);if(a)return a}return Ma&&t.includes(Ma)||(Ma=[...t].sort((a,o)=>kn(o)-kn(a))[0]),Ma}var Sn=()=>{var e;return((e=Tn(""))==null?void 0:e.name)||""},xr,$n;try{($n=(xr=globalThis.speechSynthesis)==null?void 0:xr.addEventListener)==null||$n.call(xr,"voiceschanged",()=>Ma=null)}catch{}var Mn=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function Ln(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],o=new MediaRecorder(t);o.ondataavailable=s=>a.push(s.data);let r=new Promise(s=>o.onstop=s);o.start(),setTimeout(()=>o.stop(),e*1e3),await r,t.getTracks().forEach(s=>s.stop());let i=new Blob(a,{type:o.mimeType||"audio/webm"});return new Promise(s=>{let l=new FileReader;l.onload=()=>s(l.result),l.readAsDataURL(i)})}var lt=null,bo=null;function zn(){if(lt)return lt.state==="suspended"&&lt.resume().catch(()=>{}),lt;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}lt=new e;let t=lt.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,bo=lt.createGain(),bo.gain.value=.9,bo.connect(t).connect(lt.destination),lt.state==="suspended"&&lt.resume().catch(()=>{}),lt}function vh(){let e=zn();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{vh(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var Wi=()=>!!V().child.sounds;function kt(e,t,a,{type:o="sine",gain:r=.3,dur:i=.5,partials:s=[],sweep:l=0}){let d=e.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(r,a+.012),d.gain.exponentialRampToValueAtTime(1e-4,a+i),d.connect(bo),[[1,1],...s].forEach(([p,h])=>{let c=e.createOscillator(),f=e.createGain();c.type=o,c.frequency.setValueAtTime(t*p,a),l&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t*p*l),a+i),f.gain.value=h,c.connect(f).connect(d),c.start(a),c.stop(a+i+.05)})}function Th(e,t,{dur:a=.12,gain:o=.25,freq:r=1800}={}){let i=Math.floor(e.sampleRate*a),s=e.createBuffer(1,i,e.sampleRate),l=s.getChannelData(0);for(let c=0;c<i;c++)l[c]=(Math.random()*2-1)*(1-c/i);let d=e.createBufferSource(),p=e.createBiquadFilter(),h=e.createGain();d.buffer=s,p.type="bandpass",p.frequency.value=r,h.gain.value=o,d.connect(p).connect(h).connect(bo),d.start(t)}var Sh={marimba:(e,t,a)=>kt(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>kt(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>kt(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>kt(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>kt(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>kt(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>kt(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>kt(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{kt(e,160,a,{gain:.7,dur:.35,sweep:.35}),Th(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>kt(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function Vt(e,t="marimba",a=.09){if(!Wi())return;let o=zn();if(o)try{e.forEach((r,i)=>Sh[t](o,r,o.currentTime+.02+i*a))}catch{}}var La=[262,294,330,392,440,523,587,659,784,880],oe={tap:()=>Vt([880],"flute"),right:()=>Vt([523,659,784],"marimba",.08),again:()=>Vt([392,330],"guitar",.12),token:()=>Vt([784,1047],"bell",.08),finish:()=>Vt([523,659,784,1047,1319],"marimba",.1),pop:()=>Vt([700+Math.random()*500],"flute"),note:(e,t="marimba")=>Vt([La[(e%La.length+La.length)%La.length]],t),instrument:(e,t)=>Vt([t],e)};var ia=e=>new Promise(t=>setTimeout(t,e)),Ke=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function y(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:o=>Math.floor(a()*o),pick:o=>o[Math.floor(a()*o.length)],shuffle(o){let r=[...o];for(let i=r.length-1;i>0;i--){let s=Math.floor(a()*(i+1));[r[i],r[s]]=[r[s],r[i]]}return r}}}var Bi=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var jn=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},Mh=null,kr=()=>Mh||(Mh=new Map(jn().objects.map(e=>[e.id,e]))),wo=e=>kr().has(e),x=e=>{var t;return(((t=kr().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},xo=e=>"photo:"+e,sa=e=>!!tt()[xo(e)];function $(e,{photo:t=!1,cls:a=""}={}){let o=t&&tt()[xo(e)];if(o)return n`<img class="pic photo ${a}" src="${o}" alt="${x(e)}" draggable="false" />`;let r=kr().get(e);return r?n`<img
    class="pic ${a}"
    src="${r.image}?v=${r.revision||1}"
    alt="${x(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:n`<span class="pic missing ${a}">${x(e)}</span>`}function za(e){let t=kr().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function An(e,t=40){let a=e.trim().toLowerCase();return a?jn().objects.filter(o=>{var r;return o.label.toLowerCase().includes(a)||((r=o.aliases)==null?void 0:r.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(o=>o.id):[]}var Lh=(e,t)=>e.trials.reduce((a,o)=>o.g===t&&o.t>a?o.t:a,0);function Ei(e){let t=e.child.todayAdd;return t&&t.d===new Date().toDateString()&&Array.isArray(t.ids)?t.ids.filter(a=>Z(a)):[]}function Ri(e){let t=de(e.child);return e.goals.filter(a=>a.on&&Z(a.id)&&(t==="3-5"||!Ta.includes(a.id)||a.picked))}function Qi(e){let t=de(e.child),a=Math.max(1,e.child.activities||3),o=s=>ce(Z(s.id),s,e.child).length>0,r=s=>s.map(l=>({e:l,last:Lh(e,l.id)})).sort((l,d)=>l.last-d.last).map(l=>l.e),i=Ri(e).filter(o);if(!i.length){let s=[];if(t!=="3-5"){let l=new Set(e.goals.filter(d=>!d.on).map(d=>d.id));s=lr[t].filter(d=>!l.has(d)).map(d=>e.goals.find(p=>p.id===d)||{id:d,on:!0,targets:null,learned:[]})}s.length||(s=Ta.map(l=>({id:l,on:!0,targets:null,learned:[]}))),i=s.filter(o)}i=r(i).slice(0,a);for(let s of Ei(e))if(!i.some(l=>l.id===s)){let l=e.goals.find(d=>d.id===s)||{id:s,on:!1,targets:null,learned:[]};o(l)&&i.push(l)}return i}function In(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Qi(e).map((a,o)=>({goalId:a.id,trials:Z(a.id).trials,done:0,bag:[],seed:t+o*101}))}}function Di(e,t,a=Date.now()){let o=t.filter(i=>{let s=Z(i),l=e.goals.find(d=>d.id===i);return s&&ce(s,l,e.child).length>0}),r=o.length?o:Ta.slice(0,2);return{seed:a,index:0,reward:null,activities:r.map((i,s)=>({goalId:i,trials:Z(i).trials,done:0,bag:[],seed:a+s*101}))}}function Nn(e,t=Date.now()){let a=Z(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function k(e,t,a,o,r,i=[]){let s=ce(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(g=>s.includes(g)),d=s.filter(g=>!l.includes(g)),p=y(r+o*7),h=g=>e.trials.filter(m=>m.g===a.id&&m.x===g).length,c=o%3===2&&l.length?l:d.length?d:s;return p.shuffle(c.filter(g=>!i.includes(g))).sort((g,m)=>h(g)-h(m))[0]??p.pick(s)}var we="#2e3a3f",$r="#c98f5e";function xe({holding:e="",mood:t="happy",arms:a,legs:o,behind:r="",wear:i=""}={}){let s="#c98f5e",l="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${we}" opacity=".12"/>${r}<circle cx="40" cy="30" r="15" fill="${s}" stroke="${we}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${s}" stroke="${we}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${l}"/><circle cx="100" cy="30" r="7" fill="${l}"/>${o??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${we}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${we}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${we}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${we}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${s}" stroke="${we}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${l}"/><circle cx="58" cy="54" r="4" fill="${we}"/><circle cx="82" cy="54" r="4" fill="${we}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${we}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${we}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${we}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${we}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${we}" stroke-width="2.5" stroke-linecap="round"/>`}${i}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${s}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var vr=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${we}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,Cn=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${we}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${we}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${we}" stroke-width="3"/></svg>`,Hn=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${we}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${we}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,Pn='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',Tr=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],On=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${we}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${we}" stroke-width="2"/></svg>`,ja=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,K=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,z={find:K('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:K('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:K('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:K('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:K('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:K('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:K('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:K('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:K('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:K('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:K('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:K('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:K('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:K('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:K('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:K('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:K('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:K('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:K('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:K('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:K('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:K('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:K('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:K('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:K('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:K('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:K('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:K('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:K('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:K('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:K('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:K('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:K('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:K('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Wn={id:"find",icon:z.find,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag),l=y(r+o*13),d=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(o>1&&!t.child.calm?1:0)+N(t.child)),p=l.shuffle(ce(e,a,t.child).filter(h=>h!==s)).slice(0,d-1);return{target:s,items:l.shuffle([s,...p]),letter:e.variant==="letter",photoTurn:o%2===1,last:o>=(i.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?"Everything is in the basket. Take the basket to the till to pay.":e.letter?`Find the letter ${e.target}. ${e.target}, like ${cr[e.target]}.`:`Can you find the ${x(e.target)}?`,model:e=>e.phase==="pay"?"Move the basket to the till.":e.letter?`Here is the letter ${e.target}.`:`Here is the ${x(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let o=i=>e.letter?n`<span class="letter-card">${i}</span>`:$(i,{photo:e.photoTurn}),r=e.letter?n`<b class="bubble-letter">${e.target}</b>`:t.level>=3?$(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return n`<div class="shop">
      <div class="shop-shelf">
        ${u(On)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,s)=>n`<div class="shop-row row-${s}">
              ${i.map(l=>n`<button
                    class="thing ${t.wrongId===l?"nope":""} ${e.phase==="pay"&&l===e.target?"bought":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:x(l)}"
                  >
                    ${o(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.phase==="pay"?n`<span class="speech-word">Time to pay!</span>`:n`${e.letter?"Letter":n`<span class="speech-word">${x(e.target)}</span>`} ${r}`}
        </div>
        <div class="teddy-wrap">${u(xe())}</div>
        ${e.phase==="pay"?n`<button class="till" data-act="pay" data-drop="till" aria-label="The till: pay here">
              ${$("cash-register")}<b>Till</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?u('data-drag="basket"'):""}
          aria-label="Teddy's basket: ${a.bag.length} things"
        >
          ${u(vr)}
          <div class="basket-items">
            ${a.bag.map(i=>n`<span class="in-basket"
                  >${e.letter?n`<span class="letter-card small">${i}</span>`:$(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,o){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${x(a)}. Find the ${x(e.target)}.`,"wrong"):(o.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?`Yes! The letter ${e.target}. That is everything!`:`Yes! The ${x(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,o){if(e.phase==="pay")return e.phase="paid",t.sayNow=`Beep! Teddy pays for ${o.bag.length} things.`,"right"}},drop(e,t,a,o,r){return a==="basket"?o==="till"?this.act.pay(e,t,null,r):void 0:o==="basket"?this.act.pick(e,t,a,r):void 0},praise:e=>e.phase==="paid"?"Shopping done! Teddy says thank you for helping.":e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${x(e.target)} goes in the basket.`};var zh={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},Bn=(e,t)=>{var a;return zh[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},En={id:"sort",icon:z.sort,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=ce(e,a,t.child);i.pair||(i.pair=s[Math.floor(r/101)%s.length]||"food|toys");let[l,d]=i.pair.split("|"),p=y(r+o*17),h=o%2?d:l,c=i.bins?Object.values(i.bins).flat():[],f=p.pick(e.groups[h].members.filter(g=>!c.includes(g)));return i.bins||(i.bins={[l]:[],[d]:[]}),{groups:[l,d],item:f,answer:h,answerName:Bn(e,h),target:i.pair}},say:e=>`Where does the ${x(e.item)} go?`,model:e=>`The ${x(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,o){return n`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${x(e.item)}: tap a home for it"
        >
          ${$(e.item)}
        </button>
        <span class="thing-name">${x(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(r=>{let i=o.groups[r];return n`<button
            class="home"
            data-act="bin"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${$(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[r]||[]).map(s=>n`<span class="in-home">${$(s)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,o,r){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${x(e.item)} does not go with the ${Bn(r,a)}. Where does it go?`,"wrong"):(o.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,o,r,i){return this.act.bin(e,t,o,r,i)},praise:e=>`Yes! The ${x(e.item)} goes with the ${e.answerName}.`};var ie=(e,t="card")=>e?t==="gap"?n`disabled aria-hidden="true" data-kept="gap"`:n`disabled data-kept="card"`:"",fe=e=>e?n`<i class="kept-tick" aria-hidden="true">✓</i>`:"";var jh=["First","Next","Then","Last"],Rn=(e,t)=>e===0?"First":e===t-1?"Last":jh[e]||"Then",Qn={id:"sequence",icon:z.sequence,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*23),d=e.routines[s]||Object.values(e.routines)[0],p=d.steps,h=p.map((c,f)=>f);for(let c=0;c<6&&h.every((f,g)=>f===g);c++)h=l.shuffle(h);return{target:s,name:d.name||"",steps:p,order:h,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Rn(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return n`<div class="seq">
      ${e.name?n`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,r],i)=>{let s=e.placed.includes(i),l=i===e.placed.length;return n`<li
            class="slot ${s?"filled":""} ${l?"next":""}"
            ${l?n`data-drop="slot"`:""}
          >
            <span class="slot-word">${Rn(i,a)}</span>
            ${s?n`${$(o)}<span class="card-words">${r}</span>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.map(o=>n`<button
              ${ie(e.placed.includes(o),"card")}
              class="seq-card ${t.wrongId===String(o)?"nope":""}"
              data-act="card"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${e.steps[o][1]}"
            >
              ${$(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span> ${fe(e.placed.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let o=Number(a);return o!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[o][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(o),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var Dn={id:"build",icon:z.build,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*29),d=[...s],p=t.child.calm?[]:l.shuffle(t.child.taught.filter(c=>!d.includes(c)&&xt.includes(c))).slice(0,1),h=l.shuffle([...d.map((c,f)=>({l:c,i:f})),...p.map(c=>({l:c,i:-1}))]).map((c,f)=>({...c,k:f}));return{target:s,letters:d,tiles:h,placed:[],spoken:ce(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return n`<div class="build">
      <div class="build-pic">${$(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,o)=>{let r=o<e.placed.length,i=o===e.placed.length;return n`<span
            class="lslot ${r?"filled":""} ${i?"next":""}"
            ${i?n`data-drop="slot"`:""}
            >${r?a:t.level>=3&&i?n`<i class="hint">${a}</i>`:""}</span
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
    </div>`},act:{tile(e,t,a){let o=e.tiles[Number(a)];if(o)return o.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${o.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(o.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var rt={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Ah='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Ih=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Yn={id:"place",icon:z.place,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r),l=y(r+o*31),d=ce(e,a,t.child).filter(p=>rt[p]);return d.length<2&&(d=[...new Set([...d,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(Ih)),{target:s,spots:d,toy:i.toys[o%i.toys.length],at:null}},say:e=>`Put the ${x(e.toy)} ${rt[e.target].words}.`,model:e=>`${rt[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=n`<span class="toy-pic">${$(e.toy)}</span>`;return n`<div class="place">
      <div class="place-scene">
        ${u(Hn)}
        ${e.at?n`<span
              class="placed"
              style="left:${rt[e.at].toy[0]-rt[e.at].toy[2]/2}%;bottom:${100-rt[e.at].toy[1]}%;width:${rt[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${u(Ah)}
        ${e.spots.map(o=>{let[r,i,s,l]=rt[o].box;return n`<button
            class="spot spot-${o} ${t.wrongId===o?"nope":""}"
            style="left:${r}%;top:${i}%;width:${s}%;height:${l}%"
            data-act="spot"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${rt[o].words}"
          ></button>`})}
      </div>
      ${e.at?"":n`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${x(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${rt[a].words}. Put the ${x(e.toy)} ${rt[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.spot(e,t,o)},praise:e=>`Yes! The ${x(e.toy)} is ${rt[e.target].words}.`};var qn={id:"spy",icon:z.spy,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*37),d=t.child.calm?3:Math.min(Tr.length,5+N(t.child)),p=l.shuffle([s,...l.shuffle(ce(e,a,t.child).filter(c=>c!==s&&e.clues[c])).slice(0,d-1)]),h=l.shuffle(Tr.map((c,f)=>f)).slice(0,p.length);return{target:s,clue:e.clues[s]||"is here",things:p.map((c,f)=>({id:c,spot:Tr[h[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${x(e.target)}. The ${x(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return n`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?n`<span class="clue-pic">${$(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${u(Pn)}
        ${e.things.map(({id:a,spot:o})=>{let r=o.w*1.3/600*100;return n`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${o.x/600*100-r/2}%;bottom:${100-o.y/380*100}%;width:${r}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${x(a)}"
          >
            ${$(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${x(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,o){return o==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${x(e.target)} is something that ${e.clue}.`};var yo=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',ye={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}},Ia={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"},Ft={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}},Nh=e=>`${x(e)}s`,Zn={id:"ask",icon:z.ask,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=t.child.calm,l=ce(e,a,t.child),d=y(r+o*41);if(e.variant==="more"){let g=l.filter(M=>Ft[M]),m=g.length?g:Object.keys(Ft);return{more:!0,target:m[(Math.floor(r/7)+o)%m.length],phase:"ask",count:0,need:s?3:5,strip:[]}}i.played||(i.played=[]);let p=l.filter(g=>ye[g]),h=p.filter(g=>!i.played.includes(g)),c=s?Math.min(2,e.choices):e.choices,f=d.shuffle(h.length>=2?h:p).slice(0,c);return{more:!1,target:null,things:f,strip:[],phase:"ask",mixup:o===1&&!s&&f.length>1,room:[...i.played],last:o>=(i.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?Ft[e.target].end:e.count?`Teddy stopped. Ask for more ${Nh(e.target)}!`:Ft[e.target].start:e.phase==="check"?`Teddy gave you the ${x(e.given)}. Is that what you wanted?`:e.phase==="play"?ye[e.target].go:"Which toy do you want to play with? Ask Teddy with the board."},model(e){return e.more?e.phase==="end"?`${Ft[e.target].endTap}.`:"More. I want more.":e.phase==="check"?`If you wanted the ${x(e.asked)}, tap “No”.`:e.phase==="play"?ye[e.target].taps?`Tap the ${x(e.target)}.`:`Move the ${x(e.target)} to the ${Ia[ye[e.target].spot]}.`:`I want … ${x(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?ye[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${ye[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?Wh(e):Ch(e,t)},undo:e=>e.phase==="ask"&&e.strip.length?["clear"]:null,other:e=>!e.more&&e.phase==="ask"?["askOther"]:null,act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(o=>o.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},askOther(e,t){if(e.more||e.phase!=="ask")return;let a=Object.keys(ye),o=a.filter(i=>!e.things.includes(i)),r=(e.others=(e.others||0)+1)*e.things.length;return e.things=e.things.map((i,s)=>o[(r+s)%o.length]),e.strip=e.strip.filter(i=>i.core),t.sayNow="Something else? Teddy brings other toys.","step"},speak(e,t){var s;if(e.phase!=="ask")return;let a=e.strip.some(l=>l.core),o=(s=e.strip.find(l=>!l.core))==null?void 0:s.id,r=[a?e.more?"more":"I want":"",o?x(o):""].filter(Boolean).join(" "),i=r?`${r[0].toUpperCase()}${r.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${i} ${Ft[e.target].end}`):t.sayNow=`${i} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&o?(e.asked=o,e.mixup?(e.given=e.things.find(l=>l!==o),e.phase="check",t.sayNow=`${i} Teddy gives you … the ${x(e.given)}?`,"step"):Yi(e,t,o,`${i} Here you are!`)):(t.sayNow=a?`${i} … What do you want?`:`${i} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,Yi(e,t,e.asked,`No, I want the ${x(e.asked)}. Oops! Sorry, here is the ${x(e.asked)}.`)},yes(e,t){if(e.phase==="check")return Yi(e,t,e.given,`Yes, the ${x(e.given)} is fine too. Here you are!`)},pickToy(e,t){if(!(e.phase!=="play"||ye[e.target].taps))return e.held=!0,t.sayNow=`Now tap the ${Ia[ye[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let o=ye[e.target].spot;if(o)return a!==o?(t.sayNow=`The ${x(e.target)} goes to the ${Ia[o]}.`,"miss"):(e.phase="done",t.sayNow=ye[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!ye[e.target].taps))return e.beats++,e.beats>=ye[e.target].taps?(e.phase="done",t.sayNow=ye[e.target].done,"right"):(t.sayNow="Boom!","step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=Ft[e.target].done,"right"}},drop(e,t,a,o){if(o==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&o!=="strip")return this.act.playAt(e,t,o)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?"You told Teddy “No” and asked again. That fixed it!":`You asked for the ${x(e.target)}, and you played with it.`;return e.last?`${t} Look at your playroom!`:t}};function Yi(e,t,a,o){return e.target=a,e.phase="play",t.sayNow=`${o} ${ye[a].go}`,"step"}function Vn(e,t,a){let o=e.phase==="play"&&ye[e.target].spot===t,r=n`${t==="teddy"?n`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${u(xe())}</span>`:$(t)}${a.map(i=>n`<span class="room-toy ${i===e.target?"new":""} at-${t}">${$(i)}</span>`)}`;return o?n`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${Ia[t]}"
      >
        ${r}
      </button>`:n`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${Ia[t]}"
        >${r}</span
      >`}function Ch(e,t){let a=e.phase==="done",o=[...e.room,...a?[e.target]:[]],r=new Set(o.map(l=>ye[l].spot).filter(Boolean));e.phase==="play"&&ye[e.target].spot&&r.add(ye[e.target].spot),r.delete("teddy");let i=o.filter(l=>ye[l].taps),s=e.things.filter(l=>l!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return n`<div class="ask want">
    <div class="ask-room" aria-label="Playroom">
      <div class="ask-shelf" role="img" aria-label="Teddy’s shelf: ${s.map(x).join(", ")}">
        ${s.map(l=>n`<span class="shelf-toy">${$(l)}</span>`)}
      </div>
      <div class="ask-floor">
        ${Vn(e,"teddy",o.filter(l=>ye[l].spot==="teddy"))}
        ${[...r].map(l=>Vn(e,l,o.filter(d=>ye[d].spot===l)))}
        ${i.length?n`<span class="room-spot spot-drum">${$("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${Hh(e,t)}</div>
  </div>`}function Hh(e,t){if(e.phase==="check")return n`<div class="ask-given">
        <span class="given-toy" aria-label="Teddy gave you the ${x(e.given)}">${$(e.given)}</span>
        <p>Teddy gave you the <b>${x(e.given)}</b>. You asked for the <b>${x(e.asked)}</b>.</p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${u(yo("no"))}<b>No, I want ${x(e.asked)}</b>
        </button>
        <button class="aac core yes" data-act="yes">${u(yo("yes"))}<b>Yes, that is fine</b></button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=ye[e.target];return n`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?n`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="Tap the drum"
              >
                ${$(e.target)}
              </button>
              <span class="beats" aria-label="${e.beats} of ${a.taps}">
                ${Array.from({length:a.taps},(o,r)=>n`<span class="${r<e.beats?"on":""}"></span>`)}
              </span>`:n`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="pickToy"
              data-drag="${e.target}"
              aria-label="${x(e.target)}: pick it up, then tap the ${Ia[a.spot]}"
            >
              ${$(e.target)}
            </button>`}
    </div>`}return n`${Gn(e,"I want")}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">${u(yo("want"))}<b>I want</b></button>
      ${e.things.map(a=>n`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${$(a)}<b>${x(a)}</b>
          </button>`)}
    </div>`}function Gn(e,t){return n`<div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
    ${e.strip.length?e.strip.map(a=>n`<span class="strip-card ${a.core?"core":""}"
              >${a.core?u(yo(e.more?"more":"want")):$(a.id)}<b
                >${a.core?t:x(a.id)}</b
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
  </div>`}var Aa=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],Ph=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],Oh=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Fn(e,t){if(t==="tower")return n`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(o,r)=>n`<span class="blk" style="--i:${r};--c:${Aa[r%Aa.length]}"></span>`)}</span
    >`;if(t==="bunch"){let o=Ph.slice(0,e.count);return u(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true">${o.map(([r,i])=>`<path d="M${r} ${i+22}Q${(r+40)/2+6} ${(i+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}${o.map(([r,i],s)=>`<g class="bln" style="--i:${s}"><ellipse cx="${r}" cy="${i}" rx="16" ry="20" fill="${Aa[s%Aa.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${r-3} ${i+20}L${r} ${i+25}L${r+3} ${i+20}Z" fill="${Aa[s%Aa.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${r-6}" cy="${i-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=Oh.slice(0,e.count);return u(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([o,r])=>`<g><circle cx="${o}" cy="${r}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${o} ${r-11}L${o+1} ${r-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o+1} ${r-15}Q${o+7} ${r-19} ${o+9} ${r-14}Q${o+4} ${r-12} ${o+1} ${r-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function Wh(e){let t=Ft[e.target],a=e.phase==="end",o=e.phase==="done",r=n`<span class="more-teddy"
      ><span class="teddy-wrap">${u(xe())}</span>${t.kind==="bunch"?Fn(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Fn(e,t.kind)}`;return n`<div class="ask more k-${t.kind} ${o?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${e.count} of ${e.need}"><b>${e.count}</b> of ${e.need}</span>
      ${a?n`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${r}
          </button>`:n`<div class="more-play">${r}</div>`}
    </div>
    <div class="ask-board">
      ${a||o?n`<p class="hand-label">${o?t.done:t.end}</p>`:n`${Gn(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${u(yo("more"))}<b>more</b>
              </button>
            </div>`}
    </div>
  </div>`}var ko={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}},Un=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]],Bh=["happy","ok","upset","upset"],Eh='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',qi=3,Rh=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,Qh=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,_n={id:"calm",icon:z.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[o,r]=Un[(a+t)%Un.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:o,worry:r}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?"Breathe slowly with Teddy: tap the breath bubble.":e.picked?`Give the ${x(e.picked)} to Teddy.`:`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.given?"In … and out. Tap the bubble for each slow breath.":e.picked?`Move the ${x(e.picked)} to Teddy.`:"Choose any one. What helps you?":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Dh(e,t);let a=e.phase==="out";return n`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${qi} breaths">
        ${Array.from({length:qi},(o,r)=>n`<span class="dot ${r<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${u(Rh(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${u(Qh(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=qi?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!ko[a]))return e.picked=a,e.held=!0,t.sayNow=`The ${x(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=`${ko[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?"In … and out. A bit calmer.":"In … and out. Nearly calm.","step"):"right"}},drop(e,t,a,o){if(!(!e.choose||o!=="teddy")&&ko[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`Teddy is calm again. The ${x(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:"Three slow breaths. Well done."};function Dh(e,t){let a=e.given?ko[e.picked]:null,o=n`<div class="calm-meter" role="img" aria-label="Teddy’s feelings: ${e.level} of 3">
    ${[3,2,1].map(i=>n`<span class="${i<=e.level?`on l${i}`:""}"></span>`)}
    <b>${e.level>=3?"Big":e.level===2?"Smaller":e.level===1?"Small":"Calm"}</b>
  </div>`,r=n`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${u(xe({mood:Bh[e.level],holding:(a==null?void 0:a.at)==="wrap"?Eh:""}))}
    ${a&&a.at!=="wrap"?n`<span class="calm-used">${$(e.picked)}</span>`:""}
  </span>`;return n`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${$(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?r:n`<button
              class="calm-target ${e.picked?"ready":""}"
              data-act="give"
              data-drop="teddy"
              aria-label="Teddy"
              ${e.picked?"":"disabled"}
            >
              ${r}
            </button>`}
        ${o}
      </div>
    </div>
    ${e.given?n`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>Slow breath</b>
          </button>
          <p>${a.use}</p>
        </div>`:n`<div class="calm-grid">
          ${Object.keys(ko).map(i=>n`<button
                class="calm-card ${e.picked===i?"chosen":""}"
                data-act="calm"
                data-arg="${i}"
                data-drag="${i}"
              >
                ${$(i)}<b>${x(i)}</b>
              </button>`)}
        </div>`}
  </div>`}var je="#2e3a3f",it=(e,t,a,o,r="")=>`<image class="${r}" href="${za(e)}" x="${t}" y="${a}" width="${o}" height="${o}"/>`,Sr=(e,t)=>e==="r"?t:-t;function Na(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],r=o+Sr(e,t)*Math.PI/180;return[a+34.5*Math.cos(r),104+34.5*Math.sin(r)]}function W(e,t=0,{hold:a="",motion:o="",sleeve:r="",size:i=38,from:s=0}={}){let[l,d,p]=e==="r"?[100,116,106]:[40,24,34],h=Sr(e,t),c=a&&!a.startsWith("<")?it(a,p-i/2,138-i/2,i,"t-held"):a,f=c?`<g class="t-hold" style="transform-origin:${p}px 138px">${c}</g>`:"";return`<g class="t-arm t-arm-${e} ${h?o:""}" style="--rot:${h}deg;--back:${-h}deg;--from:${Sr(e,s)}deg;--from-back:${-Sr(e,s)}deg"><path d="M${l} 104Q${d} 122 ${p} 138" fill="none" stroke="${r||$r}" stroke-width="13" stroke-linecap="round"/>${r?`<circle cx="${p}" cy="138" r="6.5" fill="${$r}"/>`:""}${f}</g>`}function Ca({lift:e=0,close:t=0}={}){let a=(o,r,i)=>`<g class="t-leg ${r}" style="--rot:${i}deg;transform-origin:${o+9}px 152px"><rect x="${o}" y="150" width="18" height="40" rx="8" fill="${$r}" stroke="${je}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function $t({arms:e,legs:t,wear:a="",behind:o="",holding:r="",back:i="",front:s="",cls:l="",box:d="-10 -14 250 214"}){let p=xe({arms:e,legs:t,wear:a,behind:o,holding:r}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${l}" viewBox="${d}" aria-hidden="true">${i}<g class="actor-bear">${p}</g>${s}</svg>`}var Yh={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","The ducks swim away. Quack!"],egg:["bowl","Crack, crack! Teddy makes pancakes."]},Vi=e=>Yh[e]||["eat","Munch, munch! Teddy eats them one by one."],Kn=(e,t)=>`${e} ${x(t)}${e===1||x(t).endsWith("s")?"":"s"}`,qh=e=>n`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>n`<i></i>`)}</span>`,Xn={id:"count",icon:z.count,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*43),[d,p]=String(s).split("+").map(Number),h=p?d:0,c=Math.max(1,Math.min(10,p||d||3)),f=h+c;return{target:s,n:f,have:h,add:c,sum:h>0&&de(t.child)==="8-12",thing:l.pick(e.things),pile:Math.min(12,Math.max(3,c+2+l.int(2))),moved:[]}},say:e=>e.sum?`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:`Teddy wants ${Kn(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?`One more. Count with me: ${e.have+e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,o)=>o).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?Vh(e):n`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${u(xe())}</div>
        <div class="speech count-speech">
          ${e.sum?n`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:n`<b class="count-num">${e.n}</b>`}
          ${$(e.thing,{cls:"speech-thing"})} ${t.level>=3?qh(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,o)=>e.moved.includes(o)?n`<span class="pile-gap" aria-hidden="true"></span>`:n`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${o}"
                  data-drag="${o}"
                  aria-label="${x(e.thing)}: put on the plate"
                >
                  ${$(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.have+e.moved.length}"
          >
            ${e.have?n`<span class="count-bag" role="img" aria-label="A bag of ${e.have} ${x(e.thing)}"
                  >${$(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,o)=>n`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${x(e.thing)} ${o+1}: take it back"
                >
                  ${$(e.thing)}<span class="count-tag">${e.have+o+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let o=Number(a);if(!(e.moved.includes(o)||o>=e.pile))return e.moved.push(o),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(o=>o!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,o){return o==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>`${e.sum?`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${Kn(e.n,e.thing)}. ${Vi(e.thing)[1]}`};function Vh(e){let[t]=Vi(e.thing),a=Array.from({length:e.n},(r,i)=>i),o=u($t({arms:t==="eat"?W("l")+W("r",152,{hold:e.thing,motion:"rub",size:30}):W("l",-36)+W("r",-36),box:"-10 -14 160 214"}));return n`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${o}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${Vi(e.thing)[1]}">
      ${t==="bowl"?n`<span class="use-bowl">${$("bowl")}</span>`:""}
      ${a.map(r=>n`<span class="use-thing" style="--k:${r}">${$(e.thing)}</span>`)}
      ${t==="bowl"?n`<span class="use-made">${$("pancake")}</span>`:""}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var Jn={id:"pairs",icon:z.pairs,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*47),d=Math.max(2,Math.min(8,Number(s)||3)),p=l.shuffle(e.pool).slice(0,d);return{target:s,cards:l.shuffle([...p,...p]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${x(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((o,r)=>r!==t&&o===e.cards[t]):e.cards.findIndex((o,r)=>!e.matched.includes(r)&&!e.open.includes(r))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return n`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,o)=>{let r=e.open.includes(o)||e.matched.includes(o);return n`<button
          class="pair-card ${r?"up":""} ${e.matched.includes(o)?"matched":""}"
          data-act="flip"
          data-arg="${o}"
          aria-label="${r?x(a):"Card "+(o+1)+", face down"}"
          ${e.matched.includes(o)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${$(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let o=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(o)||e.open.includes(o))return"step";e.open.push(o);let r=e.cards[o];if(e.open.length===1)return t.sayNow=x(r),"step";let[i,s]=e.open;return e.cards[i]===e.cards[s]?(e.matched.push(i,s),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${x(r)}. A pair!`,"step")):(t.sayNow=`${x(r)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var tl={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function el(e){let t=tl[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var al={id:"pattern",icon:z.pattern,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=k(t,a,e,o,r),s=y(r+o*53),l=s.shuffle(Object.keys(tl)),d=[...new Set(i)],p=[...i].map(m=>l[d.indexOf(m)]),h=p.length===2?8:Math.max(9,p.length*2+2),c=Array.from({length:h},(m,b)=>p[b%p.length]),f=[...new Set(p)],g=s.shuffle(t.child.calm?f:[...f,l.find(m=>!f.includes(m))]);return{target:i,beads:c,shown:h-2,options:g}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return n`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,o)=>n`<span
              class="string-bead ${o>=e.shown?"empty":""} ${o===e.shown?"next":""} ${o===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${o===e.shown?n`data-drop="string"`:""}
              aria-label="${o<e.shown?a:"empty"}"
            >
              ${o<e.shown?u(el(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>n`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${u(el(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,o){return o==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var ol={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},Ha={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}},$o=(e,t)=>e.replaceAll("{n}",t.friend.name);function rl(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var il={id:"feel",icon:z.feel,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*59),d=l.pick(S),[p,h]=l.pick(ol[s]||ol.happy),c=ce(e,a,t.child).filter(b=>uo.includes(b)),f=(c.length>=3?c:uo).filter(b=>b!==s),g=l.shuffle([s,...l.shuffle(f).slice(0,t.child.calm?1:2+N(t.child))]),m=l.shuffle(["good","bad"]);return{target:s,friend:d,prop:p,story:h.replace("{n}",d.name),choices:g,kind:m,answered:!1}},say:e=>e.answered?`${e.friend.name} feels ${e.target}. What could you do? Give ${e.friend.name} a kind card.`:`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?`Kind: ${$o(Ha[e.target].good[1],e).toLowerCase()}.`:`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return n`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${u(B(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${$(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?n`<p class="feel-question">
              <span class="feel-named">${u(rl(e.target))}</span> ${e.friend.name} feels
              <b>${e.target}</b>. What could you do?
            </p>
            <div class="feel-kinds" role="group" aria-label="What could you do?">
              ${e.kind.map(a=>{let[o,r]=Ha[e.target][a];return n`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${o}</span><b>${$o(r,e)}</b>
                </button>`})}
            </div>`:n`<p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
            <div class="feel-choices">
              ${e.choices.map(a=>n`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${u(rl(a))}<b>${a}</b>
                  </button>`)}
            </div>`}
      ${e.helped?n`<p class="feel-help" role="status">${$o(Ha[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=`Yes, ${e.friend.name} feels ${e.target}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!Ha[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=`${$o(Ha[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,o){if(o==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>`${$o(Ha[e.target].good[2],e)} You were a good friend.`};var Pa={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},sl={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},nl='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',Be=e=>{var t;return((t=S.find(a=>a.id===e))==null?void 0:t.name)||e},ll={id:"catch",icon:z.catch,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*61),d=t.child.calm?l.shuffle([s,...l.shuffle(S.map(f=>f.id).filter(f=>f!==s)).slice(0,3)]):S.map(f=>f.id),p=e.variant==="clue",h=(p||t.child.calm?2:3)+(t.child.calm?0:N(t.child)),c=[s];for(;c.length<h;){let f=l.pick(d.filter(g=>g!==c.at(-1)&&!c.includes(g)));c.push(f)}return{target:s,clue:p,friends:d,chain:c,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?`${Be(e.caught)} has the ball!`:Fi(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return`Here is ${Be(t)}. ${e.clue?Be(t)+" "+Pa[t].replace("who ","")+".":""}`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,o=e.friends.indexOf(e.caught),r=e.friends.indexOf(e.from),i=e.chain[e.k],s=e.k>=e.chain.length;return n`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${s?n`<b>${Be(e.caught)}</b> has the ball!`:e.clue?n`${e.caught?n`<b>${Be(e.caught)}</b> has it. `:""}Throw to the friend
                <b>${Pa[i]}</b>.`:n`${e.caught?n`<b>${Be(e.caught)}</b> has it. `:""}Throw to <b>${Be(i)}</b>.`}
        <span class="catch-dots" aria-label="${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches"
          >${e.chain.map((l,d)=>n`<i class="${d<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((l,d)=>{let p=S.find(h=>h.id===l);return n`<button
            class="ring-kid ${t.wrongId===l?"nope":""} ${e.caught===l?"caught":""}"
            style="--i:${d}"
            data-act="throw"
            data-arg="${l}"
            data-drop="${l}"
            aria-label="${p.name}"
          >
            ${u(B(p,"happy",e.caught===l?"hold":""))}<span class="kid-name">${p.name}</span>
          </button>`})}
        ${e.caught?n`<button
              class="catch-ball flown ${r>=0?"pass":""} ${s?"":"held"}"
              style="--i:${o};--f:${r}"
              ${s?"disabled":n`data-drag="ball" data-act="hear"`}
              aria-label="${Be(e.caught)} has the ball"
            >
              ${u(nl)}
            </button>`:n`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${u(nl)}
            </button>`}
      </div>
      ${e.caught?n`<p class="feel-help" role="status">${sl[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let o=e.chain[e.k];if(!(!o||!a||a==="ball"))return a===e.caught?(t.sayNow=`${Be(a)} has the ball now. ${Fi(e,o)}`,"say"):a!==o?(t.wrongId=a,t.wrongSay=e.clue?`That is ${Be(a)}. Find the friend ${Pa[o]}.`:`That is ${Be(a)}. Where is ${Be(o)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=`${Be(a)} caught it! ${Fi(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.throw(e,t,o)},praise:e=>`${Be(e.caught)} caught it! ${sl[e.caught]}`};function Fi(e,t){return e.clue?`Throw the ball to the friend ${Pa[t]}.`:`Throw the ball to ${Be(t)}.`}var Gi={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},dl={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var Fh=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],Zi=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${dl[e]}" fill="${Gi[t][0]}" stroke="${Gi[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,na=(e,t)=>`${e} ${t==="circle"?"ball":t}`,cl={id:"hunt",icon:z.hunt,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r),l=y(r+o*43),d=Number(s)||12;t.child.calm?d=Math.min(d,9):d=Math.min(20,d+4*N(t.child));let p=d<=9?3:d<=16?4:5,h=Math.max(2,Math.round(d/3));i.look||(i.look=l.shuffle(Fh));let[c,f]=i.look[o%i.look.length],g=Object.keys(Gi).filter(L=>L!==c),m=Object.keys(dl).filter(L=>L!==f),b=[];for(let L=0;b.length<d-h;L++)b.push(L%2?{shape:f,colour:l.pick(g)}:{shape:l.pick(m),colour:L%4?c:l.pick(g)});let M=l.shuffle([...Array.from({length:h},()=>({shape:f,colour:c,hit:!0})),...b]).map((L,X)=>({...L,i:X,found:!1}));return{target:String(d),size:d,cols:p,colour:c,shape:f,items:M,want:h,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${na(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${na(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(o=>o.found).length;return n`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${u(Zi(e.shape,e.colour))}</span>
        <span>Find every <b>${na(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((o,r)=>{let i=Math.floor(r/e.cols);return n`<button
            class="hunt-item ${o.found?"found":""} ${t.wrongId===String(o.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${o.i}"
            ${o.found?"":n`data-drag="${o.i}"`}
            aria-label="${na(o.colour,o.shape)}${o.found?", found":""}"
          >
            ${u(Zi(o.shape,o.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(o=>o.found).map(o=>n`<span class="jar-item">${u(Zi(o.shape,o.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let o=e.items[Number(a)];if(!(!o||o.found)){if(!o.hit)return t.wrongId=a,t.wrongSay=`That is a ${na(o.colour,o.shape)}. We are looking for ${na(e.colour,e.shape)}s.`,"wrong";if(o.found=!0,e.check!==null){let r=e.items.findIndex(i=>i.hit&&!i.found);e.check=r<0?null:Math.floor(r/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(o=>o.hit&&!o.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,o){return o==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${na(e.colour,e.shape)}s, and you checked. Great looking!`};var Zh=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],la={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},vo=e=>`${la[e.place].verb} the ${x(e.thing)} ${la[e.place].words}`,Ui=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),pl={id:"follow",icon:z.follow,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=k(t,a,e,o,r),s=y(r+o*47),l=Math.max(1,Math.min(3,Number(i)||2))+N(t.child),d=s.shuffle(Zh).slice(0,l+(t.child.calm?1:2)),p=d.slice(0,l).map(h=>({thing:h,place:s.pick(Object.keys(la))}));for(let h=1;h<p.length;h++)p[h].place===p[h-1].place&&(p[h].place=s.pick(Object.keys(la).filter(c=>c!==p[h-1].place)));return{target:String(l),steps:p,mat:s.shuffle(d),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${Ui(e.steps.map(vo))}. What’s next?`:`Listen. Teddy says: ${Ui(e.steps.map(vo))}.`,model:e=>{let t=e.steps[e.done];return t?`${vo(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=o=>o.map(r=>n`<span class="in-it">${$(r)}</span>`);return n`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?n`<ol class="follow-steps">
              ${e.steps.map((o,r)=>n`<li class="${r<e.done?"did":r===e.done?"now":""}">
                    ${$(o.thing)}<span>${vo(o)}</span>
                  </li>`)}
            </ol>`:n`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(la).map(([o,r])=>n`<button
              class="follow-place place-${o} ${t.wrongId===o?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${o}"
              data-drop="${o}"
              aria-label="${o==="teddy"?"Teddy":"the "+o}${e.at[o].length?", has "+e.at[o].map(x).join(" and "):""}"
            >
              ${o==="teddy"?n`<span class="follow-teddy"
                    >${u(xe())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:n`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[o])}</span>${u(o==="box"?Cn("#7cc4a4"):vr)}</span
                  >`}
              <b>${o==="teddy"?"Teddy":o}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(o=>!Object.values(e.at).flat().includes(o)).map(o=>n`<button
                class="thing follow-thing ${e.held===o?"held":""} ${t.wrongId===o?"nope":""}"
                data-act="thing"
                data-arg="${o}"
                data-drag="${o}"
                aria-pressed="${String(e.held===o)}"
                aria-label="${x(o)}"
              >
                ${$(o)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?x(a):null,"step"},place(e,t,a){let o=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(o){if(e.held!==o.thing||a!==o.place){t.wrongId=e.held!==o.thing?e.held:a;let r=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=r>e.done?`Nearly! The ${x(e.held)} comes later.`:r===e.done?`The ${x(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${la[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,o){if(la[o])return e.held=a,this.act.place(e,t,o)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${Ui(e.steps.map(vo))}.`};var Ki='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',_i=Ki.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),Gh=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,hl={id:"track",icon:z.track,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=k(t,a,e,o,r),s=y(r+o*53),l=Number(i)||10,d=Array.from({length:l},()=>s.next()<.5?1:2),p=Array.from({length:l},()=>s.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:d,tedSpins:p,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`${e.tedRoll?`Teddy spun ${e.tedRoll}, to ${e.ted}. `:""}Your turn: spin!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);if(!e.roll)return"Tap the spinner.";let a=[];for(let o=e.pos+1;o<=t;o++)a.push(o);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(o,r)=>r+1);return n`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?u(Gh(e.roll)):n`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">
          Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${u(_i)}</span>Teddy:
            ${e.ted||"Start"}</span
          >
        </p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?n`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${u(Ki)}</span
              >`:""}
          ${e.ted===0?n`<span class="track-ted" aria-hidden="true">${u(_i)}</span>`:""}
          <b>Start</b>
        </li>
        ${a.map(o=>n`<li class="track-cell">
              <button
                class="track-sq ${o<=e.pos?"past":""} ${o===e.pos?"here":""} ${t.wrongId===String(o)?"nope":""} ${o===e.end?"last":""}"
                data-act="square"
                data-arg="${o}"
                data-drop="${o}"
                aria-label="${o}${o===e.pos?", your counter is here":""}"
              >
                <b>${o}</b>
                ${o===e.pos?n`<span class="track-me" data-drag="me" aria-hidden="true">${u(Ki)}</span>`:""}
                ${o===e.ted?n`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${u(_i)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let o=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let r=Math.min(e.end,e.pos+e.left);if(o===e.pos)return;if(o===e.pos+1&&o<r)return e.pos=o,e.left--,t.sayNow=String(o),"step";if(o!==r){t.wrongId=a;let s=[];for(let l=e.pos+1;l<=r;l++)s.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${s.join(", ")}.`,"wrong"}let i=[];for(let s=e.pos+1;s<=r;s++)i.push(s);return e.pos=r,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=i.join(", ")+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${i.join(", ")}. ${e.ted>=e.end?"Teddy got to the end! Now you finish too.":`Teddy spins ${e.tedRoll}, to ${e.ted}. Your turn!`}`):(e.tedRoll=0,t.sayNow=`${i.join(", ")}. Spin again!`),"step")}},drop(e,t,a,o){return a==="me"?this.act.square(e,t,o):void 0},praise:e=>`You got to ${e.end}! Well played. Teddy says “Good game!”`};var Uh={c:"k",k:"c"},Xi=e=>e.charAt(0).toUpperCase()+e.slice(1),fl={id:"sounds",icon:z.sounds,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*61),d=yt[s]||yt.s,p=d[0],h=t.child.calm,c=Math.min(o,2),f=l.shuffle(d.slice(1)).slice(0,h?2:2+c),g=Object.keys(yt).filter(b=>b!==s&&Uh[s]!==b),m=l.shuffle(g).slice(0,h?2:3+c).map(b=>l.pick(yt[b]));return{target:s,anchor:p,answers:f,choices:l.shuffle([...f,...m]),found:[]}},say:e=>e.found.length?`${e.answers.length-e.found.length} more!`:`${e.target}, like ${x(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return`${Xi(x(e.anchor))}, ${x(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return n`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${x(e.anchor)}. ${e.found.length} of ${e.answers.length} found."
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${$(e.anchor)}<i>${x(e.anchor)}</i></span>
          ${e.answers.map((a,o)=>e.found[o]?n`<span class="sound-pic new">${$(e.found[o])}<i>${x(e.found[o])}</i></span>`:n`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.map(a=>n`<button
              ${ie(e.found.includes(a),"card")}
              class="thing sound-choice ${t.wrongId===a?"nope":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${x(a)}"
            >
              ${$(a)}<b>${x(a)}</b> ${fe(e.found.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${Xi(x(a))}!`,"step")):(t.wrongId=a,t.wrongSay=`${Xi(x(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,o){return o==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`You found them all! ${[e.anchor,...e.answers].map(x).join(", ")}: they all start with ${e.target}.`};var Oa={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},_h=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Kh='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Xh=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,ul={id:"pack",icon:z.pack,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*67),d=Oa[s]||Oa.school,p=[..._h,...Object.values(Oa).flatMap(c=>c.need).filter(c=>!d.need.includes(c))].filter((c,f,g)=>g.indexOf(c)===f),h=l.shuffle(p).slice(0,t.child.calm?1:3+N(t.child));return{target:s,name:d.name,for:d.for,need:d.need,shelf:l.shuffle([...d.need,...h]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${x(t)}. Put the ${x(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return n`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>n`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${x(a)}${e.packed.includes(a)?", packed":""}"
              >${$(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.map(a=>n`<button
                ${ie(e.packed.includes(a),"gap")}
                class="thing pack-thing ${t.wrongId===a?"nope":""}"
                data-act="pack"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${x(a)}"
              >
                ${$(a)} ${fe(e.packed.includes(a))}
              </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(x).join(", "):", empty"}"
        >
          ${u(Kh)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>n`<span class="bag-item">${$(a)}</span>`)}</span
          >
          ${u(Xh(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(o=>!e.packed.includes(o))||null),t.sayNow=`The ${x(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${x(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(o=>!e.packed.includes(o));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${x(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,o){return o==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var P=96,ae="#2e3a3f",O=34,H=126,ct=.36,zr=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),I=(e,t,a,o="",r=ct)=>`<g transform="translate(${a-70*r} ${P-194*r}) scale(${r})">${zr(B(e,t,o))}</g>`,Ye=(e,t,a=ct,o=17)=>pe(e,t,P-62*a-1,o),ee=(e=ct)=>P-172*e,pe=(e,t,a,o,r=0)=>`<image href="${za(e)}" x="${t-o/2}" y="${a-o/2}" width="${o}" height="${o}"${r?` transform="rotate(${r} ${t} ${a})"`:""}/>`;function se(e,t,a,{to:o=[e,t+16],w:r=a.length*6.4+12,shout:i=!1}={}){e=Math.min(160-r/2-2,Math.max(r/2+2,e));let s=17,l=e-r/2,d=t-s/2,p=`<path d="M${e-4} ${t+s/2-1}L${o[0]} ${o[1]}L${e+5} ${t+s/2-1}Z" fill="#fff" stroke="${ae}" stroke-width="1.6" stroke-linejoin="round"/>`,h=i?`<path d="${Jh(l,d,r,s)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${l}" y="${d}" width="${r}" height="${s}" rx="8" fill="#fff" stroke="${ae}" stroke-width="1.6"/>`;return`${p}${h}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${i?"#c03a3a":ae}">${a}</text>`}function Jh(e,t,a,o){let r=[],i=Math.max(4,Math.round(a/9));for(let s=0;s<=i;s++)r.push([e+a*s/i,s%2?t-4:t]);r.push([e+a+4,t+o/2]);for(let s=i;s>=0;s--)r.push([e+a*s/i,s%2?t+o+4:t+o]);return r.push([e-4,t+o/2]),"M"+r.map(s=>s.map(l=>l.toFixed(1)).join(" ")).join("L")+"Z"}var vt=(e,t,a=1,o="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${o}" stroke="${ae}" stroke-width="1"/>`,pt=(e,t,a=4,o="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${o}" stroke="${ae}" stroke-width=".8"/>`,Te=(e,t,a=1,o=10)=>[-5,0,5].map((r,i)=>`<path d="M${e-a*(3+i*2)} ${t+r}H${e-a*(3+i*2+o)}" stroke="${ae}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),as=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,o,r])=>`<circle cx="${e+a}" cy="${t+o}" r="${r}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),To=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,os=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,ca=(e,t,a="#7cc4e8")=>[0,6,12].map((o,r)=>`<path d="M${e+o} ${t+r%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${ae}" stroke-width=".6"/>`).join(""),Wa=(e,t,a,o=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${ae}" stroke-width="1.4"${o?` transform="rotate(${o} ${e} ${t})"`:""}/>`,pa=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],gl=(e,t=3)=>Array.from({length:t},(a,o)=>Wa(e+(o%2?1:0),P-6-o*12,pa[o])).join(""),Ji=e=>`<ellipse cx="${e}" cy="${P-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${ae}" stroke-width="1.2"/>${pe("cup",e-12,P-6,13,-90)}`,es=e=>`<circle cx="${e-3.9}" cy="${P-29*ct}" r="2.2" fill="#e2675b" stroke="${ae}" stroke-width=".6"/>`,ef=e=>`<path d="M${e-30} ${P}L${e-24} ${P-76}H${e+24}L${e+30} ${P}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${P-76})"><path d="M${e-15} ${P-76}V${P-22}M${e+15} ${P-76}V${P-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${P-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${ae}" stroke-width="1"/></g>${Te(e+22,P-26,-1,7)}`,ml=(e,t,a)=>`<g transform="translate(${a-70*.34} ${P-204*.34}) scale(${.34})">${zr(go(e,t))}</g>`,tf={join:[(e,t)=>`${gl(80)}${I(e,"happy",O)}${I(t,"happy",H,"hold")}${Ye("building-block",H)}${se(O+6,12,"Can I play?",{to:[O+2,ee()-2]})}${vt(80,38,.9)}`,(e,t)=>`${Wa(64,P-6,pa[0],20)}${Wa(92,P-5,pa[1],-35)}${Wa(76,30,pa[2],50)}${Wa(100,42,pa[3],-20)}${Te(76,30,1,6)}${Te(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${ae}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${I(e,"surprised",O)}${I(t,"angry",H)}${To(H,ee()-6)}`,(e,t)=>`${gl(92,2)}${I(e,"scared",24,"",.3)}${se(26,22,"…",{to:[24,ee(.3)-2],w:22})}${I(t,"happy",H,"hold")}${Ye("building-block",H)}${os(108,26)}`],turn:[(e,t)=>`${ml(t,"happy",H)}${I(e,"happy",O)}${se(O+10,12,"Me next?",{to:[O+3,ee()-2]})}${vt(84,40,.8)}`,(e,t)=>`${ml(t,"angry",H)}${I(e,"angry",O)}${se(O+12,12,"MINE!",{to:[O+4,ee()-2],shout:!0})}${To(H,14)}`,(e,t)=>`${ef(H)}${as(86,P-4)}${I(t,"scared",86)}${ca(62,40)}${I(e,"angry",O,"hold")}${Te(O+30,74,-1,8)}`],fall:[(e,t)=>`${pe("ball",82,P-7,14)}${I(t,"sad",H)}${es(H)}${I(e,"happy",58,"hold")}${Ye("first-aid-kit",58,ct,18)}${Te(34,76,1,9)}${se(62,12,"Are you OK?",{to:[60,ee()-2]})}`,(e,t)=>`${pe("ball",82,P-7,14)}${I(e,"happy",O)}${se(O+6,12,"HA HA!",{to:[O+2,ee()-2],shout:!0})}${I(t,"sad",H)}${es(H)}${ca(H-18,46)}`,(e,t)=>`${pe("ball",10,52,14)}${Te(10,52,-1,10)}${I(e,"happy",46)}${Te(72,70,-1,8)}${I(t,"sad",H)}${es(H)}<text x="${H}" y="${ee()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${I(t,"happy",H,"hold")}${Ye("picture",H,ct,19)}${I(e,"happy",O)}${se(O+10,12,"I like it!",{to:[O+3,ee()-2]})}${vt(80,36)}${vt(92,24,.7)}${pt(70,28)}`,(e,t)=>`${I(e,"angry",O)}${se(O+6,12,"Ugly!",{to:[O+2,ee()-2],shout:!0})}${I(t,"sad",H)}${pe("picture",98,P-4,15,80)}`,(e,t)=>`${I(e,"happy",20,"",.3)}${os(30,30)}${Te(44,70,-1,8)}${I(t,"sad",H,"hold")}${Ye("picture",H,ct,19)}<text x="${H-22}" y="${ee()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${Ji(90)}${I(t,"happy",H)}${I(e,"happy",62,"hold")}${Ye("sponge",62)}${Te(74,77,-1,6)}${pt(98,74,3)}${pt(84,82,2.5)}${se(64,12,"Sorry!",{to:[62,ee()-2]})}`,(e,t)=>`${Ji(88)}${I(t,"angry",H)}${ca(H-6,72,"#f5a83a")}${I(e,"happy",O)}<ellipse cx="${O}" cy="${ee()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${se(O+30,20,"Not me!",{to:[O+10,ee()+8]})}`,(e,t)=>`${Ji(96)}${I(t,"angry",H)}${ca(H-6,72,"#f5a83a")}${To(H,ee()-6)}${I(e,"scared",26)}${Te(50,66,-1,12)}${as(60,P-5)}`],lose:[(e,t)=>`${pe("game-board",80,P-8,26)}${I(e,"happy",O)}${I(t,"happy",H)}${se(O+10,12,"Good game!",{to:[O+3,ee()-2]})}${vt(80,40,.9)}${pt(92,30,3)}`,(e,t)=>`${pe("game-board",80,34,26,35)}${Te(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,o,r])=>`<circle cx="${a}" cy="${o}" r="3.2" fill="${r}" stroke="${ae}" stroke-width="1"/>`).join("")}${Ce(80,14,"CRASH!","#e2675b",14,-8)}${I(e,"angry",O)}${I(t,"surprised",H)}`,(e,t)=>`${pe("game-board",80,P-8,26)}${I(e,"angry",O)}${se(O+10,12,"CHEAT!",{to:[O+3,ee()-2],shout:!0})}${I(t,"angry",H)}${To(H,ee()-6)}`],rules:[(e,t)=>`${pe("ball",80,P-7,14)}${I(e,"happy",O)}${I(t,"happy",H)}${se(O+14,12,"Yours first!",{to:[O+3,ee()-2]})}${vt(80,46,.9)}`,(e,t)=>`${pe("ball",80,P-7,14)}${I(e,"angry",O)}${se(O+16,12,"MY GAME!",{to:[O+4,ee()-2],shout:!0})}${I(t,"angry",H)}${To(H,ee()-6)}`,(e,t)=>`${I(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${ae}" stroke-width="1"><circle cx="18" cy="${ee(.3)-10}" r="6"/><circle cx="26" cy="${ee(.3)-12}" r="7"/><circle cx="33" cy="${ee(.3)-9}" r="5"/></g>${ca(17,ee(.3)-3)}${Te(42,70,-1,8)}${pe("ball",104,P-7,14)}${I(t,"sad",H)}`],newkid:[(e,t)=>`${I(t,"happy",H,"hold")}${Ye("lunchbox",H,ct,17)}${I(e,"happy",O)}${se(O+18,12,"Sit with us?",{to:[O+3,ee()-2]})}${vt(84,44,.9)}`,(e,t)=>`${I(e,"happy",O)}${se(O+4,14,"psst…",{to:[O+2,ee()-2]})}${I(t,"sad",H,"hold")}${Ye("lunchbox",H,ct,17)}${ca(H-22,44)}`,(e,t)=>`${I(e,"happy",30)}${Te(54,70,-1,10)}${I(t,"sad",H,"hold")}${Ye("lunchbox",H,ct,17)}<text x="${H}" y="${ee()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${pe("notebook",80,P-9,20)}${I(e,"happy",O)}${I(t,"happy",H)}${ts(O+20,ee()+4)}${ts(H-20,ee()+4)}${se(80,12,"Try both!",{to:[70,24]})}`,(e,t)=>`${pe("notebook",80,P-9,20)}${I(e,"angry",O)}${se(O+14,12,"Bad idea!",{to:[O+3,ee()-2],shout:!0})}${I(t,"sad",H)}${ts(H-20,ee()+4,!0)}`,(e,t)=>`${I(e,"happy",O,"hold")}${Ye("notebook",O,ct,17)}${I(t,"angry",H)}${se(H-10,12,"Mine too!",{to:[H-3,ee()-2]})}`]};function ts(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${ae}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${ae}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function wl(e,t,a,o){var i;let r=(i=tf[e])==null?void 0:i[t];return r?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${P-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${r(a,o)}</svg>`:""}var ha=.42,da=(e,t,a,o=ha)=>[e-70*o+t*o,P-194*o+a*o],af={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function Xe(e,t,a,o,r=ha){let i=zr(B(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),s=d=>`<path d="${d}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,l;if(o==="ears")l=s("M46 102Q24 94 38 64")+s("M94 102Q116 94 102 64");else if(o==="shakeL")l=s("M46 102Q24 104 6 110")+s("M94 102Q110 116 122 130");else{let d=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";l=s(d)+s(af[o]),o==="fist"&&(l+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${ae}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*r} ${P-194*r}) scale(${r})">${i}${l}</g>`}var dt=(e,t,a,o="")=>I(e,t,a,o,ha),Mr=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${P-196*t}) scale(${t})">${zr(xe({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,Ce=(e,t,a,o="#6b5bd2",r=11,i=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${r}" font-weight="900" fill="${o}"${i?` transform="rotate(${i} ${e} ${t})"`:""}>${a}</text>`,bl=(e,t,a,o="#ffd34d")=>`<path d="M${Array.from({length:16},(i,s)=>{let l=Math.PI*2*s/16,d=s%2?a*.55:a;return`${(e+Math.cos(l)*d).toFixed(1)} ${(t+Math.sin(l)*d).toFixed(1)}`}).join("L")}Z" fill="${o}" stroke="${ae}" stroke-width="1.4" stroke-linejoin="round"/>`,Lr=e=>S[(S.indexOf(e)+3)%S.length],of={breathe:e=>{let[t,a]=da(46,70,74),[o,r]=da(46,124,128);return`${dt(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${o} ${r}Q100 70 116 56" fill="none" stroke="${ae}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${ae}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${ae}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${Ce(112,72,"in… out…","#3a7cc2",10)}`},ask:e=>{let[t,a]=da(46,112,50);return`${Xe(e,"happy",46,"raise")}${pt(t+8,a-6,4)}${pt(t-2,a-12,3)}${Mr(128)}${se(108,12,"Help, please!",{to:[64,24]})}`},corner:e=>`${pe("sofa",116,P-24,58)}${dt(e,"happy",50,"hold")}${Ye("pillow",50,ha,22)}${vt(118,26,1.1)}${Ce(92,22,"ahh…","#3a7cc2",11)}`,squeeze:e=>{let[t,a]=da(46,70,132);return`${dt(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${ae}" stroke-width="1.4"/>${Te(t-16,a,-1,6)}${Te(t+16,a,1,6)}${Ce(112,46,"squish!","#c0559a",15,-8)}${Ce(122,70,"and let go","#3a7cc2",10)}`},tell:e=>`${dt(e,"sad",44)}${Mr(124,.4)}${se(52,12,"I feel upset.",{to:[48,22]})}${vt(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,o)=>{let r=Math.PI*(1.05-o/9*1.1);return Ce(112+Math.cos(r)*40,64-Math.sin(r)*46,o+1,pa[o%4],12)}).join("");return`${Xe(e,"happy",40,"raise")}${t}`},hit:e=>{let t=Lr(e),[a,o]=da(52,130,93);return`${dt(t,"sad",128)}${ca(108,40)}${Xe(e,"angry",52,"fist")}${bl(a+10,o,15)}${Ce(a+10,o+4,"POW!","#d64545",9)}`},shout:e=>{let t=Lr(e);return`${Xe(t,"scared",130,"ears")}${dt(e,"angry",40)}${se(70,14,"AAARGH!",{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${dt(e,"scared",34)}${Te(58,60,-1,14)}${as(62,P-5)}${Mr(126,.38,"sad")}${se(126,12,"Where?",{to:[126,22]})}`,throw:e=>`${Xe(e,"angry",40,"throw")}${Wa(92,26,pa[1],30)}${Te(92,26,1,8)}${pe("cup",118,46,18,60)}${Te(118,46,1,8)}${bl(140,78,16,"#ffb3a7")}${Ce(140,82,"CRASH!","#d64545",8)}`,alarm:e=>`${pe("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${Ce(22,52,"RING!","#d64545",10)}${pe("door",138,P-26,52)}${Xe(e,"happy",86,"ears")}${Te(66,66,1,10)}`,lost:e=>{let[t,a]=da(44,70,132);return`${pe("teddy-bear",124,P-34,30)}${pe("box",124,P-16,36)}${pt(142,52,4)}${dt(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${ae}" stroke-width="2"/>${Ce(100,26,"Look!","#3a7cc2",12)}`},no:e=>{let[t,a]=da(44,112,50);return`${pe("ball",12,P-6,13)}${Xe(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${ae}" stroke-width="1"/>${pe("kite",132,20,30,-15)}${os(96,70)}`},spill:e=>`<ellipse cx="128" cy="${P-1}" rx="14" ry="3" fill="#f5a83a" stroke="${ae}" stroke-width="1"/><path d="M120 ${P-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${ae}" stroke-width="1.2" stroke-linejoin="round"/>${dt(e,"happy",50,"hold")}${Ye("paper",50,ha,24)}${pt(70,56,4)}${pt(30,50,3)}${Ce(118,40,"Again!","#3a7cc2",12)}`,new:e=>`<path d="M104 ${P}L112 56M148 ${P}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${ae}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${pe(t,102+a*22,32,18)}${Ce(102+a*22,52,a+1,ae,8)}`).join("")}${Xe(e,"happy",44,"point")}`,lose:e=>`${pe("game-board",80,P-7,24)}${Xe(e,"happy",50,"shake")}${Xe(Lr(e),"happy",104,"shakeL")}${pt(77,50,4)}${se(80,12,"Good game!",{to:[56,22]})}`,left:e=>{let t=Lr(e),a=S[(S.indexOf(e)+5)%S.length];return`${Xe(e,"happy",36,"raise")}${se(36,12,"Next game?",{to:[30,22]})}${I(t,"happy",104,"",.32)}${I(a,"happy",140,"",.32)}${pe("ball",122,P-6,12)}`},test:e=>`${dt(e,"happy",44,"hold")}${Ye("notebook",44,ha,22)}${Ce(96,40,"A B C ✓","#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${ae}" stroke-width="1.2"/>${pt(118,16,3)}${Ce(132,66,"z z z","#6b5bd2",12)}`,chat:e=>`${dt(e,"sad",44,"hold")}${e.extra==="aac"?"":Ye("tablet",44,ha,20)}${Mr(124,.4)}${se(70,12,"Look at this.",{to:[50,22]})}${vt(126,6,1)}`,mistake:e=>`<path d="M104 ${P}L112 56M148 ${P}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${ae}" stroke-width="2"/>${[0,1,2].map(t=>`${Ce(104,26+t*12,t+1+".",ae,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?Ce(146,27+t*12,"✓","#2f8a57",11):""}`).join("")}${Xe(e,"happy",44,"point")}`,wait:e=>`${pe("slide",124,P-30,62)}${Xe(e,"happy",42,"raise")}${se(88,14,"1, 2, 3…",{to:[70,26]})}`};function xl(e,t){let a=of[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${P-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var So={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}},yl={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}},Se=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),kl={id:"social",icon:z.social,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*71),[d,p]=l.shuffle(S),h=So[s]||So.join,c=l.shuffle(h.choices.map((f,g)=>({i:g,words:f[0],mood:f[1],then:f[2]})));return{target:s,a:d,b:p,scene:h,choices:c,chosen:null,good:!1,did:0,task:yl[s]||yl.join}},say:e=>e.good?Se(e.task.say,e):`${Se(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?Se(e.task.say,e):`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return rf(e);let a=e.chosen===null?null:e.choices.find(o=>o.i===e.chosen);return n`<div class="social">
      <p class="social-story">${Se(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?n`<span class="social-said">${Se(a.words,e)}</span>`:""}
          ${u(B(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${$(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?n`<span class="social-then ${e.good?"good":""}">${Se(a.then,e)}</span>`:""}
          ${u(B(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?n`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${Se(a.words,e)} → ${Se(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(o=>n`<button
              class="social-choice ${t.wrongId===String(o.i)?"nope":""} ${e.good&&o.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${o.i}"
              data-drag="${o.i}"
            >
              <span class="social-words">${Se(o.words,e)}</span>
              ${u(wl(e.target,o.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let o=Number(a),r=e.choices.find(i=>i.i===o);if(r)return e.chosen=o,o!==0?(t.wrongId=a,t.wrongSay=`${Se(r.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${Se(r.then,e).replace(/[“”]/g,"")} ${Se(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=Se(e.task.done,e),"right")}},drop(e,t,a,o){if(o==="say")return this.act.choose(e,t,a);if(o==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function rf(e){let{need:t,tool:a}=e.task,o=e.did,r=o>=t,i=e.target,s=n`<b>${e.a.name}</b>`,l="",d=u(B(e.b,r||i!=="fall"?"happy":"sad")),p=!1;if(i==="join"){let c=[0,1,...Array.from({length:o*2},(f,g)=>g+2)];l=n`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="Tower, ${c.length} blocks"
    >
      ${c.map(f=>n`<span
            class="tb ${f>1?f%2?"theirs":"mine":""} ${f>=o*2&&f>1?"new":""}"
          ></span>`)}
    </div>`}else if(i==="turn")l=n`<div class="social-count" aria-live="polite"><b>${Math.min(o,5)}</b> / 5</div>`,d="";else if(i==="fall")p=!0,l=$("ball");else if(i==="drawing")l=n`<div
      class="social-wall ${r?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Hang the picture here"
    >
      ${r?$("picture"):n`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(i==="bump"){let c=t-o;l=n`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Spilled juice"
    >
      <span class="social-cup">${$("cup")}</span>
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <ellipse
          class="puddle"
          cx="60"
          cy="28"
          rx="${8+c*16}"
          ry="${4+c*6}"
          fill="#f2a33a"
          opacity="${c?.85:0}"
        />
        ${c?"":'<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`}else if(!l){let c={lose:["⚀","⚃","⚅"],group:["Idea 1","Idea 2"]}[i]||[];l=n`<div
      class="social-generic ${r?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${Se(e.task.say,e)}"
    >
      ${$(e.scene.prop)}${r&&!c.length?n`<span class="social-placed">${$(a)}</span>`:""}
      ${c.length?n`<span class="social-marks">${c.slice(0,o).map(f=>n`<b>${f}</b>`)}</span>`:""}
    </div>`}let h=e.choices.find(c=>c.i===0);return n`<div class="social doing social-${i}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${Se(h.words,e)} → ${Se(h.then,e)}</p>
    <p class="social-story">${Se(e.task.say,e)}</p>
    <div class="social-scene">
      ${i==="turn"&&r?n`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${u(B(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${e.a.name} on the swing">
              ${u(go(e.a,"happy"))}${s}
            </div>`:n`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${u(B(e.a,"happy"))}${s}
          </div>`}
      ${i==="turn"&&!r?n`<button
            class="social-swing ${o?"push"+o%2:""}"
            data-act="doit"
            aria-label="Push ${e.b.name} on the swing"
          >
            ${u(go(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${i==="turn"?"":n`<span class="social-prop">${l}</span>`}
      ${d?n`<div
            class="social-kid them"
            ${p?n`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${d}${i==="fall"&&r?n`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:l}
    </div>
    ${r?n`<p class="social-result good" role="status">${Se(e.task.done,e)}</p>`:""}
    ${a&&!r?n`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${Se(e.task.say,e)}">
          ${$(a)}
        </button>`:""}
  </div>`}var Lo={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},rs=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,$l=(e,[t,a],[o,r],i,s=40)=>`<g class="t-fly" style="--dx:${Math.round(t-o)}px;--dy:${Math.round(a-r)}px;--lift:${-s}px">${it(e,o-i/2,r-i/2,i)}</g>`,jr='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',Pt="#3f8f5f",is=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${Pt}" stroke="${je}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${Pt}" stroke="${je}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${Pt}" stroke="${je}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,vl={throw:[()=>({arms:W("l")+W("r",0,{hold:"beanbag",size:30}),back:rs(196,168)}),()=>({arms:W("l")+W("r",-160,{hold:"beanbag",size:30})}),()=>({arms:W("l")+W("r",-78,{from:-160}),back:$l("beanbag",Na("r",-160),[196,170],26,60)})],balance:[()=>({arms:W("l")+W("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+rs(206,42)}),()=>({arms:W("l",-80)+W("r",-80)}),()=>({arms:W("l",-80)+W("r",-80),legs:Ca({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:W("l")+W("r"),legs:Ca({close:4}),back:jr}),()=>({arms:W("l",-35)+W("r",-35),legs:Ca({close:4}),back:jr,cls:"crouch"}),()=>({arms:W("l",-125)+W("r",-125),legs:Ca({close:4}),back:jr,cls:"jump"}),()=>({arms:W("l",-35)+W("r",-35),legs:Ca({close:4}),back:jr,cls:"landed"})],catch:[()=>({arms:W("l",45)+W("r",45)}),()=>({arms:W("l",45)+W("r",45),back:rs(206,64),front:$l("ball",[224,40],[70,112],30,30)}),()=>({arms:W("l",59)+W("r",59),holding:it("ball",54,104,32)})],coat:[()=>({arms:W("l",0,{sleeve:Pt})+W("r",0,{sleeve:Pt}),wear:is(!0)}),()=>({arms:W("l",59,{sleeve:Pt})+W("r",59,{sleeve:Pt}),wear:is(!1)}),()=>({arms:W("l",59,{sleeve:Pt})+W("r",125,{sleeve:Pt,from:59}),wear:is(!1,!0)})]};function sf(e,t){let a=vl[e]||vl.throw,o=t<0?{arms:W("l")+W("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),r=e==="throw"?it("box",168,148,56):"";return $t({...o,back:r+(o.back||""),cls:o.cls||""})}var Sl={id:"move",icon:z.move,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*73),d=Lo[s]||Lo.throw,p=d.steps.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=l.shuffle(p);return{target:s,m:d,order:p,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`${e.m.goal} What do we do first?`:e.phase==="do"?`Your turn: ${Mo(e)[e.doing]}.`:e.phase==="check"?"Did it work?":"What could make it easier?"},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${Mo(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(o=>!e.tips.includes(o[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=Mo(e,!0);return n`<div class="move">
      <div class="move-goal">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${Tl(e)}-${e.tries}"
          >${u(sf(e.target,Tl(e)))}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((o,r)=>n`<b
                class="${r==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${r<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${o}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?n`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([o,r],i)=>n`<li
                    class="move-slot ${i<e.plan.length?"filled":""} ${i===e.plan.length?"next":""}"
                    ${i===e.plan.length?n`data-drop="slot"`:""}
                  >
                    <span class="move-num">${i+1}</span>
                    ${i<e.plan.length?n`<span class="move-icon" aria-hidden="true">${o}</span>${r}`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([o,r,i],s)=>n`<li
                    class="move-slot filled ${i?"tip":""} ${e.phase==="do"&&s===e.doing?"doing":""} ${e.phase==="do"&&s<e.doing?"did":""}"
                  >
                    <span class="move-num">${s+1}</span
                    ><span class="move-icon" aria-hidden="true">${o}</span>${r}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.map(o=>n`<button
                  ${ie(e.plan.includes(o),"card")}
                  class="move-card ${t.wrongId===String(o)?"nope":""}"
                  data-act="card"
                  data-arg="${o}"
                  data-drag="${o}"
                >
                  <span class="move-icon" aria-hidden="true">${e.m.steps[o][0]}</span>${e.m.steps[o][1]}
                  ${fe(e.plan.includes(o))}
                </button>`):e.phase==="do"?n`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?n`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((o,r)=>[o,r]).filter(([o])=>!e.tips.includes(o[1])).map(([[o,r],i])=>n`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${o}</span>${r}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let o=Number(a);return o!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(o),t.sayNow=e.m.steps[o][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`Your turn: ${Mo(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=Mo(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier?","step")},tip(e,t,a){if(e.phase!=="tip")return;let o=e.m.tips[Number(a)];if(!(!o||e.tips.includes(o[1])))return e.tips.push(o[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${o[1]}.`,"step"}},drop(e,t,a,o){if(o==="slot")return this.act.card(e,t,a);if(o==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function Tl(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function Mo(e,t=!1){let a=[...e.tips.map(o=>[e.m.tips.find(i=>i[1]===o)[0],o,!0]),...e.m.steps.map(([o,r])=>[o,r,!1])];return t?a:a.map(o=>o[1])}var jo={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}},zo={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};function nf(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?$t({arms:W("l",59)+W("r",59),holding:it(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?$t({arms:W("l")+W("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${je}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${it(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):$t({arms:W("l",59,{motion:"rub"})+W("r",59,{motion:"rub"}),holding:it(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||"Pop!"}</text>`,box:"-10 -14 160 214"})}function lf(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,o=$(t);return a&&t==="plate"&&(o=n`${$("plate")}<span class="on-plate">${$(e.s.prize)}</span>`),a&&t==="cup"&&(o=n`<span class="pour">${$(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${$("cup")}`),a&&t==="paper"&&(o=n`${$("paper")}${u('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),n`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${o}
  </div>`}var Ml={id:"help",icon:z.help,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*79),d=jo[s]||jo.jar,p=["help",...l.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:s,s:d,words:l.shuffle(p),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:"Give Teddy the “Help please” card.",cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return n`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a?n`data-drop="use" data-act="give"`:""}
            role="img"
            aria-label="Teddy"
          >
            ${u(nf(e))}
          </div>
          ${lf(e)}
        </div>
        ${e.used?"":n`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${$(e.s.prize)}<b>Your ${x(e.s.prize)}</b>
            </button>`}
      </div>`}return n`<div class="help-game">
      ${e.helped?"":n`<p class="help-want">
            <span class="help-want-pic">${$(e.s.prize)}</span>You want: <b>the ${x(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${$(e.s.thing)} ${e.tried&&!e.helped?n`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">${u(xe())}</div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>n`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${zo[a][0]}</span><b>${zo[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!zo[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?zo[a][2].replace("{t}",x(e.s.thing)).replace("{stuck}",e.s.stuck):`${zo[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,o){if(o==="teddy")return this.act.word(e,t,a);if(o==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>"You asked for help, and it worked!"};var Ao={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function df(e){return typeof e=="string"?n`<span class="story-thing">${$(e)}</span>`:e.fly?n`<span class="story-thing flying">${$(e.id)}</span>`:e.in?n`<span class="story-thing big combo"
      >${$(e.in)}<span class="story-in">${$(e.id)}</span></span
    >`:n`<span class="story-thing combo"
    >${$(e.id)}<span class="story-cover">${$(e.under)}</span></span
  >`}var Ll={id:"story",icon:z.story,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*83),d=Ao[s]||Ao.rain,p=d.pages.map(h=>h.prompt[2]?l.shuffle(h.prompt[2]):[]);return{target:s,book:d,kid:S.find(h=>h.id===d.kid)||S[0],page:0,answered:!1,order:p}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${x(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[o,r]=a.prompt,i=e.page===e.book.pages.length-1;return n`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${u(B(e.kid,a.mood))}</span>
            ${a.show.map(df)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?n`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${r}</b></p>
        ${e.answered?n`<button class="big-btn go" data-act="turn">
              ${i?"✔ The end":"▶ Turn the page"}
            </button>`:o==="talk"?n`<button class="big-btn go" data-act="talked">💬 We talked about it</button>`:n`<div class="story-choices">
                ${e.order[e.page].map(s=>n`<button
                      class="thing story-choice ${t.wrongId===s?"nope":""}"
                      data-act="answer"
                      data-arg="${s}"
                      data-drag="${s}"
                      aria-label="${x(s)}"
                    >
                      ${$(s)}<b>${x(s)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let o=e.book.pages[e.page];if(!(e.answered||o.prompt[0]==="talk"))return o.prompt[0]==="pick"&&a!==o.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${x(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=o.prompt[0]==="guess"?`The ${x(a)}? ${o.more}`:o.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,o){return o==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var Ar="#2e3a3f",Ba=e=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="action-pic">${e}</svg>`,ss={help:{word:"Help",pic:Ba(`<path d="M11 29C8 27.5 7 25.5 5.6 22.4L3.7 18.6C3.1 17.3 4.5 15.9 5.8 16.7L9 19V8.6C9 6.7 12 6.7 12 8.6V15V5.6C12 3.7 15 3.7 15 5.6V15V6.6C15 4.7 18 4.7 18 6.6V15.5V9.2C18 7.3 21 7.3 21 9.2V20C21 25 18.6 29 15 29Z" fill="#f6d3b3" stroke="${Ar}" stroke-width="2" stroke-linejoin="round"/>`)},again:{word:"Again",pic:Ba('<path d="M25.5 16.5A9.5 9.5 0 1 1 22 8.8" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round"/><path d="M24.6 3.6L23.6 10.2L17.2 9.4" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},break:{word:"Break",pic:Ba(`<path d="M8.5 25H24A5.2 5.2 0 0 0 24.4 14.6A7.4 7.4 0 0 0 10.4 12.6A6.2 6.2 0 0 0 8.5 25Z" fill="#fff" stroke="${Ar}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 20H20" stroke="#9ec9e8" stroke-width="2" stroke-linecap="round"/>`)},change:{word:"Change my answer",pic:Ba('<path d="M9 13H20A7 7 0 0 1 20 27H13" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round"/><path d="M14 7L8 13L14 19" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},else:{word:"Something else",pic:Ba(`<path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H23.5A3.5 3.5 0 0 1 27 7.5V18.5A3.5 3.5 0 0 1 23.5 22H14L8 27.5V22H8.5A3.5 3.5 0 0 1 5 18.5Z" fill="#e9e2fb" stroke="${Ar}" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="2" fill="#6a4fb5"/><circle cx="16" cy="13" r="2" fill="#6a4fb5"/><circle cx="21.5" cy="13" r="2" fill="#6a4fb5"/>`)},finished:{word:"Finished",pic:Ba(`<circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${Ar}" stroke-width="2"/><path d="M9.5 16.5L14 21L22.5 11.8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`)}},Tt=e=>u(ss[e].pic),qe=e=>n`${u(ss[e].pic)}<span>${ss[e].word}</span>`;var Co={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},Io={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},cf={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},pf={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},Ea=150,zl="#d9534f",No={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${je}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${je}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${zl}" stroke="${je}" stroke-width="2.5"/><path d="M70 92V160" stroke="${je}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${je}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${je}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${je}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${je}" stroke-width="2.5"/>`};function hf(e,t){let a=cf[e]||[],o=a[t]||{},r=a.slice(0,t+1),i=new Set(r.map(g=>g.wear).filter(Boolean)),s=g=>o.wear===g?"t-new":"",l="";i.has("shoes")&&(l+=`<g class="${s("shoes")}">${No.shoes}</g>`),i.has("coat")&&(l+=`<g class="${s("coat")}">${No.coat}</g>`),i.has("bag")&&(l+=`<g class="${s("bag")}">${No.bagStraps}</g>`),i.has("hat")&&(l+=`<g class="t-hat ${s("hat")}">${No.hat}</g>`);let d=i.has("coat")?zl:"",p="";if(o.tap){let[g,m]=Na("r",Io.tap);p+=`<path d="M${g+22} ${m-44}H${g+2}Q${g-6} ${m-44} ${g-6} ${m-36}V${m-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${g+10}" y="${m-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${g+22}" y="${m-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,p+=[0,1,2].map(b=>`<ellipse class="t-drop" style="--i:${b}" cx="${g-6+(b-1)*3}" cy="${m-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(o.bubbles){let[g,m]=o.tap?Na("r",Io.tap):[70,126];p+=[0,1,2,3].map(b=>`<circle class="t-bubble" style="--i:${b}" cx="${g-12+b*8}" cy="${m-2+b%2*6}" r="${4+b%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let h=W("l",Io[o.l]||0,{hold:o.hl,motion:o.motion,sleeve:d})+W("r",Io[o.r]||0,{hold:o.hr,motion:o.motion,sleeve:d}),c=i.has("bag")?`<g class="${s("bag")}">${No.bagBack}</g>`:"",f="";if(e==="table"){let g=r.map(m=>m.lay).filter(Boolean);f=`<path d="M136 ${Ea+4}V196M220 ${Ea+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${Ea}" width="112" height="8" rx="3" fill="#b8865a" stroke="${je}" stroke-width="2"/>`+g.map(m=>{let[b,M]=pf[m];if(m!==o.lay)return it(m,b-M/2,Ea-M+2,M);let[L,X]=Na("r",Io.table);return`<g class="t-new t-laid" style="--dx:${Math.round(L-b)}px;--dy:${Math.round(X-(Ea-M/2))}px">${it(m,b-M/2,Ea-M+2,M)}</g>`}).join("")}return $t({arms:h,wear:l,behind:c,holding:p,front:f,cls:o.hop?"hop":""})}var jl={id:"model",icon:z.model,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*89),d=Co[s]||Co.wash,p=d.steps.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=l.shuffle(p);return{target:s,show:d,phase:"watch",seen:0,done:[],order:p}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[o,r]=a[e.seen];return n`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${u(hf(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${$(o)}</span>
            <b>${r}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((i,s)=>n`<span class="${s<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay" aria-label="Again: watch Teddy again">
            ${qe("again")}
          </button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
          </button>
        </div>
      </div>`}return n`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([o,r],i)=>n`<li class="${i<e.done.length?"filled":""} ${i===e.done.length?"next":""}">
              <span class="move-num">${i+1}</span>
              ${i<e.done.length?n`${$(o)}<span>${r}</span><i aria-hidden="true">✔</i>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.map(o=>n`<button
              ${ie(e.done.includes(o),"card")}
              class="model-card ${t.wrongId===String(o)?"nope":""}"
              data-act="did"
              data-arg="${o}"
              data-drag="${o}"
            >
              ${$(a[o][0])}<span>${a[o][1]}</span> ${fe(e.done.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let o=Number(a);return o!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(o),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[o][1]}.`,"step"))}},drop(e,t,a,o){return o==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var Al=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}],Il={id:"tenframe",icon:z.tenframe,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){var p;let s=k(t,a,e,o,r,(i==null?void 0:i.bag)||[]);(p=i==null?void 0:i.bag)==null||p.push(s);let l=Math.max(1,Math.min(9,Number(s)||7)),d=Al[(o+r%3)%Al.length];return{target:String(l),n:l,th:d,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:o}=e.th;return e.phase==="red"?`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?`Fill the empty spaces with ${o[1]}, to make 10.`:`How many ${o[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?`Put a ${e.th.b[0]} in every empty space.`:`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(s,l)=>l<e.red?"red":l<e.red+e.blue?"blue":""),{a:o,b:r,box:i}=e.th;return n`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${i}: ${e.red} ${o[2].toLowerCase()}, ${e.blue} ${r[2].toLowerCase()}, ${10-e.red-e.blue} empty"
        >
          ${a.map((s,l)=>s==="red"&&e.phase==="red"?n`<button class="tf-cell" data-act="takeRed" aria-label="Take a ${o[0]} out">
                  <span class="tf-counter red"></span>
                </button>`:n`<span class="tf-cell ${!s&&e.phase==="blue"?"empty-glow":""}"
                  >${s?n`<span class="tf-counter ${s}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?n`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:n`<p class="tf-count">
              ${e.phase==="red"?n`${o[2]}: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:n`${r[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?n`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a ${o[0]}">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${o[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?n`<button class="tf-pot blue" data-act="addBlue" data-drag="blue" aria-label="Add a ${r[0]}">
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${r[2]}</b>
              </button>`:n`<div class="tf-many" role="group" aria-label="How many ${r[1]}?">
                ${[1,2,3,4,5,6,7,8,9].map(s=>n`<button
                      class="tf-num ${t.wrongId===String(s)?"nope":""}"
                      data-act="many"
                      data-arg="${s}"
                    >
                      ${s}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>5?`A full row is 5, and ${e.n-5} more. `:e.n===5?"One full row is 5. ":""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,o){if(o==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var Ae=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],Ho={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},Nl={id:"retell",icon:z.retell,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*101),d=Ho[s]||Ho.kite,p=Ae.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=l.shuffle(p);return{target:s,tale:d,kid:S.find(h=>h.id===d.kid)||S[0],phase:"listen",heard:0,placed:0,order:p}},say(e){return e.phase==="listen"?e.heard?Ra(e,Ae[e.heard][0]):`Listen: “${e.tale.title}”. ${Ra(e,"who")}`:e.phase==="build"?`Build the story map. ${Ae[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${Ae[e.placed][2]}: ${Ra(e,Ae[e.placed][0])}`:`Start with: “${Ra(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,o]=Ae[e.heard];return n`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${ns(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${Ae.map((r,i)=>n`<span class="${i<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${o})" data-part="${a}">
          ${e.heard<Ae.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return n`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${Ae.map(([,a,o],r)=>n`<li
              class="${r<e.placed?"filled":""} ${e.phase==="build"&&r===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${o}</span>
              ${r<e.placed||e.phase==="tell"?ns(e,r):n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?n`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>n`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${ns(e,a)}
                  </button>`)}
          </div>`:n`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<Ae.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let o=Number(a);if(o>=e.placed&&o<Ae.length)return o!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${Ae[o][2].toLowerCase()}. ${Ae[e.placed][3]}`,"wrong"):(e.placed++,e.placed===Ae.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${Ae[o][2]}: ${Ra(e,Ae[o][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,o){return o==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function Ra(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function ns(e,t,a=!1){let o=Ae[t][0],r=o==="who"?n`<span class="retell-kid">${u(B(e.kid,"happy"))}</span>`:$(e.tale[o][0]);return n`<span class="retell-face ${a?"big":""}"
    >${r}<span class="retell-words">${Ra(e,o)}</span></span
  >`}var Ir=e=>e.map(t=>`/${t}/`).join(" … "),Cl={id:"soundbox",icon:z.soundbox,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){var c;let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*97),d=Ht[s]||Ht.sun,p=(c=t.child.taught)!=null&&c.length?t.child.taught:xt.slice(0,12),h=l.shuffle(p.filter(f=>!d.includes(f))).slice(0,t.child.calm?1:2);return{target:s,sounds:d,phase:"push",filled:0,tiles:l.shuffle([...d,...h]),used:[]}},say(e){let t=x(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${Ir(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${Ir(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${Ir(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((o,r)=>o===t&&!e.used.includes(r))}"]`},view(e,t){let a=e.sounds.length;return n`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${$(e.target)}</span>
        <b>${x(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${a} sound boxes">
        ${e.sounds.map((o,r)=>n`<span
              class="sb-box ${e.phase==="push"&&r===e.filled?"next":""} ${e.phase==="letters"&&r===e.used.length?"next":""}"
            >
              ${e.phase==="push"?r<e.filled?n`<span class="sb-counter" aria-label="counter"></span>`:"":r<e.used.length?n`<b class="sb-letter">${o}</b>`:n`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?n`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="Push a counter">
            ${Array.from({length:a-e.filled},()=>n`<span class="sb-counter"></span>`)}
          </button>`:n`<div class="sb-tiles">
            ${e.tiles.map((o,r)=>e.used.includes(r)?n`<span class="sb-tile gone" aria-hidden="true"></span>`:n`<button
                    class="sb-tile ${t.wrongId===String(r)?"nope":""}"
                    data-act="tile"
                    data-arg="${r}"
                    data-drag="${r}"
                  >
                    ${o}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${x(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let o=Number(a),r=e.tiles[o];if(!(r===void 0||e.used.includes(o)))return r!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${r}/. Listen: ${Ir(e.sounds)}.`,"wrong"):(e.used.push(o),e.used.length===e.sounds.length?"right":(t.sayNow=`/${r}/`,"step"))}},drop(e,t,a,o){if(o==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=x(e.target),a=e.sounds.filter(r=>r.length>1).map(r=>`“${r}”`),o=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${o}`}};var Nr=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function T(e,t=""){if(!e)return"";let a=/^[a-z][a-z0-9-]*$/.test(e)&&wo(e)?`<img src="${Nr(za(e))}" alt="" draggable="false"/>`:`<span class="tok-emoji">${Nr(e)}</span>`;return`<span class="tok ${Nr(t)}" aria-hidden="true">${a}</span>`}var ff=[[/walks? (away|off)|turns away/i,"🚶"],[/grabs/i,"✋"],[/reading a book/i,"book"],[/\bLOL\b|haha|lol\b/i,"😂"],[/whatever|everyone knows/i,"🙄"],[/boring/i,"🥱"],[/silly|aren’t real/i,"🙄"],[/gross/i,"🤢"],[/who added/i,"🤨"],[/for babies/i,"🍼"],[/only for us|don’t come|doing everything myself/i,"🚫"],[/hates me|doesn’t like me|nobody (will|wants)/i,"💔"],[/loves me/i,"🌍"],[/fights to have me/i,"🥇"],[/best at maths/i,"🏆"],[/angry|ignoring/i,"😠"],[/terrible|in trouble/i,"😰"],[/perfect/i,"💯"],[/fail school/i,"🏫"],[/never playing|never get anything/i,"🚫"],[/maths/i,"➗"],[/concentrat/i,"🤔"],[/frown/i,"🙁"],[/good effort/i,"⭐"],[/didn’t say anything/i,"💬"],[/improving/i,"📈"],[/questions right|more right/i,"✅"],[/questions wrong/i,"❌"],[/new work/i,"workbook"],[/picked second/i,"🥈"],[/picked their best friends/i,"👫"],[/lots of people/i,"🤝"],[/picked last/i,"🙋"],[/asked me to play|play with (me|you)|lots of people/i,"🤝"],[/might not have seen|seen me|can i see/i,"👀"],[/glasses/i,"eyeglasses"],[/pile of books|library book|read a chapter/i,"book"],[/wave|say hi/i,"👋"],[/hasn’t replied|two hours|what time/i,"clock"],[/battery/i,"battery"],[/long message/i,"📜"],[/swim/i,"🏊"],[/fun day/i,"🎡"],[/played really hard|unlucky/i,"💪"],[/score|football|match/i,"soccer-ball"],[/tuesday/i,"📅"],[/film|cinema/i,"🎬"],[/volcano|erupt/i,"🌋"],[/play games/i,"🎮"],[/drawing|draw one/i,"🎨"],[/sit next to me/i,"💺"],[/lunch/i,"🍽️"],[/classroom door/i,"door"],[/🍕|pizza/i,"🍕"],[/its name/i,"🏷️"],[/meet him/i,"🐶"],[/shoes/i,"shoe"],[/sea\b|seaside/i,"🌊"],[/shells/i,"shell"],[/pencil/i,"pencil"],[/hungry/i,"😋"],[/\bcat\b|scaredy/i,"🐱"],[/trains/i,"train"],[/did it hurt/i,"🩹"],[/swings/i,"swing"],[/pillow/i,"pillow"],[/car\b/i,"🚗"],[/snack/i,"apple"],[/homework/i,"workbook"],[/shower/i,"shower"],[/pack bag/i,"backpack"],[/wrap the present/i,"present"],[/make a card/i,"card"],[/tidy/i,"broom"],[/walk the dog/i,"🐕"],[/piano/i,"piano"],[/grandma/i,"👵"],[/birthday party/i,"cake"],[/library/i,"📚"],[/dinner/i,"🍽️"]];function Ee(e){for(let[t,a]of ff)if(t.test(e))return a;return""}var Zt=(e,t="",a="0 0 40 40")=>`<span class="tok ${Nr(t)}" aria-hidden="true"><svg viewBox="${a}">${e}</svg></span>`,Hl="#9aa6b2",Qa="#2e3a3f",Da=(e,t="")=>Zt(Array.from({length:e},(a,o)=>`<circle cx="${20+(o-(e-1)/2)*11}" cy="20" r="4.5" fill="${Hl}" stroke="${Qa}" stroke-width="1.5"/>`).join(""),t),Pl=(e,t="")=>{let a=e==="big"?13:6;return Zt(`<path d="M4 34H36" stroke="${Qa}" stroke-width="1.5"/><circle cx="20" cy="${34-a}" r="${a}" fill="${Hl}" stroke="${Qa}" stroke-width="1.5"/>`,t)},Ya=(e,t="")=>Zt(`<circle cx="20" cy="20" r="13" fill="${e}" stroke="${Qa}" stroke-width="2"/>`,t);function Ol(e,t=""){let a="";return e==="stripes"&&(a=[14,20,26].map(o=>`<path d="M9 ${o}H31" stroke="#fff" stroke-width="3"/>`).join("")),e==="dots"&&(a=[[14,14],[26,14],[14,26],[26,26]].map(([o,r])=>`<circle cx="${o}" cy="${r}" r="3" fill="#fff"/>`).join("")),e==="stars"&&(a=[[15,15],[25,26]].map(([o,r])=>`<path d="M${o} ${r-5}L${o+1.6} ${r-1.5}L${o+5} ${r-1.2}L${o+2.4} ${r+1.2}L${o+3.2} ${r+5}L${o} ${r+3}L${o-3.2} ${r+5}L${o-2.4} ${r+1.2}L${o-5} ${r-1.2}L${o-1.6} ${r-1.5}Z" fill="#ffe27a" stroke="${Qa}" stroke-width=".8"/>`).join("")),Zt(`<rect x="6" y="6" width="28" height="28" rx="5" fill="#6f7f8f" stroke="${Qa}" stroke-width="2"/>${a}`,t)}var ls=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],qa={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},Cr={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},Oo={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}},Wl={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]},Po=e=>Wl[e.chosen==="own"?e.target:e.chosen]||Wl.breathe,El=["1 2 3","4 5 6","7 8 9 10"],uf=["bed","box","basket"],ds=["kite","puzzle","toy-car"],Rl=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]],Bl=e=>ls[e-1][1].toLowerCase(),gf={1:"😌",2:"😕",3:"😟",4:"😣",5:"😫"},Ql={id:"thermo",icon:z.thermo,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*103),d=Oo[s]||Oo.alarm,p=l.shuffle(Object.keys(qa).filter(f=>qa[f][1]!==d.own[1])).slice(0,2),h=l.pick(Object.keys(Cr)),c=l.shuffle(["own",...p,h]);return{target:s,w:d,kid:S.find(f=>f.id===d.kid)||S[0],level:0,calmed:0,cards:c}},say(e){return e.doing?`${Po(e)[2]}.`:e.level?`${e.level===1?"Calm, even so":`${ls[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return n`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${u(B(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${$(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...ls].reverse().map(([o,r,i])=>n`<button
                class="thermo-step ${a&&o<=a?"lit":""} ${a===o?"here":""}"
                style="--c:${i}"
                data-act="rate"
                data-arg="${o}"
                data-drop="level-${o}"
                aria-pressed="${a===o?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${o}</b>${u(T(gf[o],"sm"))}<span>${r}</span>
              </button>`)}
        ${e.level?"":n`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?mf(e):""}
      ${e.level&&!e.doing?n`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(o=>{let[r,i]=o==="own"?e.w.own:qa[o]||Cr[o];return n`<button
                class="thermo-card ${t.wrongId===o?"nope":""} ${e.calmed&&o===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${o}"
                data-drag="${o}"
              >
                ${u(xl(o==="own"?e.target:o,e.kid)||`<span aria-hidden="true">${r}</span>`)}<b>${i}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let o=Math.max(1,Math.min(5,Number(a)||3));return e.level=o,t.sayNow=o>=4?`${o}: ${Bl(o)}. That is a big feeling. Lots of people would feel like that.`:o===1?"1: calm. Some people stay calm. Others would feel bigger.":`${o}: ${Bl(o)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(Cr[a])return t.wrongId=a,t.wrongSay=`${Cr[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!qa[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${Po(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[o,r]=Po(e);return o==="pick"&&e.did===0&&(e.toy=ds[Number(a)]||ds[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/r)),e.did<r?(t.sayNow=o==="pick"?`The ${x(e.toy)}! Play with it.`:o==="plan"?Rl[e.did-1][1]+".":o==="count"?El[e.did-1]:o==="search"?"Not here.":o==="breathe"?"In… and out.":"","step"):(e.calmed=1,"right")}},drop(e,t,a,o){return e.doing?o==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&o.startsWith("level-")?this.act.rate(e,t,o.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:qa[e.chosen];return`${(e.chosen==="own"?{test:"Practised! ",mistake:"All fixed! ",lose:"Good game! "}:{})[e.target]||{search:"Found it! ",draw:"A new picture! ",plan:"Now I know what comes next. "}[Po(e)[0]]||""}${t}. That helps! ${e.kid.name} feels calm again.`}};function mf(e){let[t,a,o,r]=Po(e),i=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),s=e.did,l=s>=a,d=n`<span class="th-dots" aria-label="${s} of ${a}"
    >${Array.from({length:a},(f,g)=>n`<i class="${g<s?"on":""}"></i>`)}</span
  >`,p="";t==="breathe"?p=n`<span class="th-balloon ${s?"b"+s%2:""}" aria-hidden="true"></span>`:t==="squeeze"?p=n`<span class="th-hands ${s?"s"+s%2:""}" aria-hidden="true">🤲</span>`:t==="count"?p=n`<span class="th-count">${El.slice(0,s).join(" ")||"…"}</span>`:t==="walk"?p=n`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${s/a*70}%"
        >${u(B(e.kid,l?"happy":e.w.mood))}</span
      ><span class="th-dest">${r}</span></span
    >`:t==="search"?p=n`<span class="th-search"
      >${uf.map((f,g)=>n`<button
            class="th-spot ${g<s?"looked":""}"
            ${g<s?"disabled":n`data-act="calm" data-drop="calm"`}
            aria-label="Look by the ${f}"
          >
            ${$(f)}${g<s?g===a-1?n`<span class="th-found">${$(e.w.pic)}</span>`:n`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?p=s?n`<span class="th-play ${l?"did":""}"
          ><span class="th-walker-still">${u(B(e.kid,l?"happy":"sad"))}</span
          ><span class="th-toy">${$(e.toy)}</span></span
        >`:n`<span class="th-search"
          >${ds.map((f,g)=>n`<button class="th-spot" data-act="calm" data-arg="${g}" aria-label="${x(f)}">
                ${$(f)}
              </button>`)}</span
        >`:t==="draw"?p=n`<span
      class="th-paper"
      role="img"
      aria-label="${i?`${s} lines written`:`New paper, ${s} lines drawn`}"
      >${$("paper")}${u(`<svg viewBox="0 0 100 100" aria-hidden="true">${(i?[0,1,2].map(f=>`<path d="M22 ${34+f*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+f*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,s).join("")}</svg>`)}</span
    >`:t==="plan"?p=n`<span class="th-plan"
      >${Rl.map(([f,g],m)=>n`<span class="th-step ${m<s?"seen":""} ${m===s-1?"now":""}"
            >${m<s?$(f):n`<b>?</b>`}<small>${m<s?g:""}</small></span
          >`)}</span
    >`:p=n`<span class="th-once ${l?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[h,c]=e.chosen==="own"?e.w.own:qa[e.chosen];return n`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${h}</span> ${c}</p>
    <div class="th-show">${p}</div>
    ${l||t==="search"||t==="pick"&&!s?"":n`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?"Play":o}"
        >
          ${u(T(h,"sm"))}${t==="pick"?"Play":o}
        </button>`}
    ${a>1?d:""}
  </div>`}var cs={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},Dl={child:"You",adult:"Grown-up"},Wo={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},Yl={id:"turns",icon:z.turns,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=k(t,a,e,o,r),s=Wo[i]?i:"tower";return{target:s,b:Wo[s],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=o=>n`<div
        class="turns-tray ${o} ${e.turn===o?"now":""}"
        data-drop="${o}"
        role="group"
        aria-label="${Dl[o]}"
      >
        <b class="turns-who">${Dl[o]}</b>
        ${e.turn===o&&e.phase!=="look"?n`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:n`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(cs).map(([r,i])=>n`<button
                class="turns-piece ${e.target}"
                style="--c:${i}"
                data-act="add"
                data-arg="${o}:${r}"
                data-drag="${o}:${r}"
                aria-label="${r} ${e.b.piece}"
                ${e.turn===o&&e.phase==="place"?"":"disabled"}
              ></button>`)}
        </div>
      </div>`;return n`<div class="turns">
      ${a("child")}
      <div
        class="turns-build ${e.target}"
        data-drop="build"
        aria-label="${e.b.name}: ${e.pieces.length} of ${e.size}"
      >
        <span class="turns-count">${e.pieces.length} of ${e.size}</span>
        <div class="turns-stack">
          ${e.pieces.map((o,r)=>n`<button
                class="turns-piece stacked ${e.target} ${o.by} ${e.phase==="look"&&r===e.pieces.length-1?"fresh":""} ${t.wrongId===String(r)?"nope":""}"
                style="--c:${cs[o.colour]}"
                data-act="look"
                data-arg="${r}"
                aria-label="${o.colour} ${e.b.piece}, added by ${o.by==="child"?"you":"the grown-up"}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?n`<button class="big-btn go turns-pass" data-act="pass">
            ⭐ Pass the star to ${e.turn==="child"?"the grown-up":"the child"}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[o,r]=String(a).split(":");if(!(e.phase!=="place"||!cs[r]))return o!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:o,colour:r}),e.pieces.length>=e.size?"right":o==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${r} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let o=Number(a);return o!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[o].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,o){if(a==="star")return o!==e.turn&&(o==="child"||o==="adult")?this.act.pass(e):void 0;if(o==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var ql="#2e3a3f",bf=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${ql}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${ql}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Hr=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),wf=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],Vl=e=>`${e<4?"top":"bottom"} shelf`,Fl={id:"spot",icon:z.spot,make({goal:e,state:t,entry:a,round:o,seed:r}){k(t,a,e,o,r);let i=y(r+o*97),s=t.child.calm?2:Math.min(4,2+Math.min(o,2)+N(t.child)),l=i.shuffle(wf),d=l.slice(0,Hr.length),p=l.slice(Hr.length),h=i.shuffle(Hr.map((f,g)=>g)).slice(0,s),c=d.slice();return h.forEach((f,g)=>c[f]=g%3===1?"":p[g]),{target:String(s),left:d,right:c,diffs:h,found:[]}},say:e=>e.found.length?`${e.diffs.length-e.found.length} more!`:`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return`Look at the ${Vl(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(o,r)=>n`<div
        class="spot-pic spot-${r}"
        role="group"
        aria-label="${r==="left"?"First picture":"Second picture"}"
      >
        ${u(bf)}
        ${Hr.map(({x:i,y:s},l)=>{let d=o[l];return n`<button
            class="spot-place ${e.found.includes(l)?"circled":""} ${t.wrongId===String(l)?"nope":""}"
            style="left:${(i-44)/400*100}%;top:${(s-80)/250*100}%"
            data-act="look"
            data-arg="${l}"
            aria-label="${Vl(l)}, place ${l%4+1}: ${d?x(d):"nothing"}"
          >
            ${d?$(d):""}
          </button>`})}
      </div>`;return n`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((o,r)=>n`<span class="spot-dot ${r<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${e.found.length} of ${e.diffs.length} found</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(o=>!e.found.includes(o))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let o=Number(a);if(!(e.found.includes(o)||e.found.length===e.diffs.length))return e.diffs.includes(o)?(e.found.push(o),e.found.length===e.diffs.length?"right":(t.sayNow=`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(o),t.wrongSay="Those look the same. Look again.","wrong")}},praise:e=>`You found all ${e.diffs.length}! Careful looking.`};var Zl={id:"grid",icon:z.grid,make({goal:e,state:t,entry:a,round:o,seed:r}){k(t,a,e,o,r);let i=y(r+o*53),s=t.child.calm?3:3+Math.min(o,2)+N(t.child),l=s<=4?3:4,d=i.shuffle(Array.from({length:l*l},(p,h)=>h)).slice(0,s).sort((p,h)=>p-h);return{target:String(s),size:l,cells:d,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?"Look again. Tap Hide when you remember.":`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?"Some are in the wrong place.":"Put the stars back.",model:e=>e.phase==="recall"?"Say where they were: “top corner, middle…”. Then tap that square.":"Say where the stars are: “top corner, middle…”. Then tap Hide.",cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return n`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?n`<b>${e.cells.length} stars</b> · look carefully`:n`<b>${e.placed.length} of ${e.cells.length}</b> stars back`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="Grid">
        ${Array.from({length:t},(o,r)=>{let i=a?e.cells.includes(r):e.placed.includes(r),s=e.phase==="check"?e.placed.includes(r)&&!e.cells.includes(r)?"wrong":e.placed.includes(r)?"good":"":"";return n`<button
            class="grid-cell ${i?"on":""} ${s}"
            data-act="cell"
            data-arg="${r}"
            aria-label="Row ${Math.floor(r/e.size)+1}, square ${r%e.size+1}${i?": star":""}"
            aria-pressed="${i?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${i?u(ja(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?n`<button class="big-btn go" data-act="hide">🙈 I remember! Hide them</button>`:e.phase==="check"?n`<button class="big-btn go" data-act="lookAgain" aria-label="Again: show the stars again">
              ${qe("again")}
            </button>`:n`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>u(ja(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let o=Number(a);return e.placed.includes(o)?(e.placed=e.placed.filter(r=>r!==o),"step"):(e.placed.push(o),e.placed.length<e.cells.length?"step":e.placed.every(r=>e.cells.includes(r))?"right":(e.phase="check",t.wrongSay="Some are in the wrong place. Look again.","wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>`All ${e.cells.length} stars in the right place!`};var Gl={jungle:{name:"the jungle",things:["navigation-compass","flashlight","map","rope","water-bottle","sun-hat","camera","headlamp","shovel","banana","feather","pinecone"]},beach:{name:"the beach",things:["shell","bucket","shovel","sunglasses","beach-ball","flip-flop","sand-mold","sun-hat","kite","tiny-crab-shell","umbrella","water-bottle"]},camp:{name:"the camp",things:["lantern","sleeping-bag","pinecone","marshmallow","flashlight","kettle","map","acorn","log","mug","navigation-compass","rope"]},attic:{name:"the attic",things:["teddy-bear","clock","book","lamp","photo-album","suitcase","hat","key","candle","drum","doll","puzzle-box"]}},xf={jungle:"leaf",beach:"rock",camp:"leaf",attic:"cloth"},ps='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>',yf=(e,t)=>{let a=t?' transform="scale(-1 1) translate(-60 0)"':"";return e==="rock"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`:e==="cloth"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${a} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`:`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${a} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`},Ul={id:"scout",icon:ps,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Gl[s]||Gl.camp,d=y(r+o*41),p=d.shuffle(l.things),h=p.slice(0,3),c=d.shuffle(p.slice(0,10)).map((f,g)=>({id:f,tilt:d.int(31)-15,lift:d.int(3),cover:g%3===1?d.int(2)?"l":"r":""}));return{target:s,name:l.name,cover:xf[s]||"leaf",need:h,spread:c,found:[]}},say:e=>e.found.length?`${3-e.found.length} more to find. Look at the shapes on the list.`:`Explorer, we lost three things at ${e.name}! Find the shapes on the list and put them in the backpack.`,model(e){let t=e.need.find(a=>!e.found.includes(a));return`Find the ${x(t)}. Put it in the backpack.`},cue(e){return`[data-act="scout"][data-arg="${e.need.find(a=>!e.found.includes(a))}"]`},view(e,t){return n`<div class="scout scene-${e.target}">
      <div class="scout-scene" role="group" aria-label="Things at ${e.name}">
        ${e.spread.map(a=>n`<span class="scout-spot lift-${a.lift}" style="--tilt:${a.tilt}deg"
              >${e.found.includes(a.id)?n`<span class="scout-gone" aria-hidden="true"></span>`:n`<button
                      class="thing scout-thing ${t.wrongId===a.id?"nope":""}"
                      data-act="scout"
                      data-arg="${a.id}"
                      data-drag="${a.id}"
                      aria-label="${x(a.id)}"
                    >
                      ${$(a.id)}</button
                    >${a.cover?n`<span class="scout-over ${a.cover}"
                          >${u(yf(e.cover,a.cover==="r"))}</span
                        >`:""}`}</span
            >`)}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="The backpack list: ${e.need.map(a=>x(a)+(e.found.includes(a)?" found":"")).join(", ")}"
      >
        <b>Backpack list</b>
        <span class="scout-list">
          ${e.need.map(a=>n`<span class="scout-need ${e.found.includes(a)?"got":""}"
                >${$(a,{cls:e.found.includes(a)?"":"shape-only"})}<i aria-hidden="true"
                  >${e.found.includes(a)?"✔":"?"}</i
                ></span
              >`)}
        </span>
        <span class="scout-bag" aria-hidden="true">${u(ps)}</span>
      </div>
    </div>`},act:{scout(e,t,a){if(!e.found.includes(a))return e.need.includes(a)?(e.found.push(a),e.found.length===e.need.length?"right":(t.sayNow=`The ${x(a)}! Into the backpack.`,"step")):(t.wrongId=a,t.wrongSay=`The ${x(a)} is not on the list. Look at the shapes.`,"wrong")}},drop(e,t,a,o){return o==="pack"?this.act.scout(e,t,a):void 0},doneSay:e=>`All three are packed: the ${x(e.need[0])}, the ${x(e.need[1])} and the ${x(e.need[2])}.`,donePic:()=>ps,praise:e=>`All three found at ${e.name}. Great looking, explorer!`};var ne="#2b2118",_l={raft:{name:"raft",end:"Off it sails!",steps:[{part:"log",words:"Lay the logs"},{part:"rope",words:"Tie them together",needs:"The rope needs logs to tie together."},{part:"stick",words:"Stand up the mast",needs:"The mast needs a raft that is tied together."},{part:"sail",words:"Hang the sail",needs:"The sail needs the mast to hang on."}]},treehouse:{name:"tree house",end:"The tree house is ready. Lights on!",steps:[{part:"wooden-board",words:"Put in the floor"},{part:"wall",words:"Build the walls",needs:"The walls need a floor to stand on."},{part:"toy-roof",words:"Put on the roof",needs:"The roof needs walls to sit on."},{part:"ladder",words:"Lean the ladder",needs:"Finish the house first, then lean the ladder up to it."}]},kart:{name:"go-kart",end:"Down the hill it rolls!",steps:[{part:"wooden-board",words:"Lay the base"},{part:"wheel",words:"Fix the wheels",needs:"The wheels go under the base."},{part:"seat",words:"Add the seat",needs:"The kart needs wheels before the seat."},{part:"steering-wheel",words:"Add the steering",needs:"The steering goes on last, in front of the seat."}]}},kf=["hammer","paintbrush","bucket","kite","pillow","umbrella"],$f=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${ne}" stroke-width="3"/><path d="M30 38V8" stroke="${ne}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${ne}" stroke-width="3" stroke-linejoin="round"/></svg>`;function vf(e,t,a){let o="";if(e==="raft"){o+='<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>';let r="";t===0&&(r+='<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>'),t>=1&&(r+=`<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${ne}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`),t>=2&&(r+=[100,160,220].map(i=>`<path d="M${i} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${i} 110V134" stroke="${ne}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")),t>=3&&(r+=`<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${ne}" stroke-width="2.5"/>`),t>=4&&(r+=`<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${ne}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${ne}" stroke-width="2"/>`),o+=`<g class="${a?"build-go":""}">${r}</g>`}else if(e==="treehouse")o+=`<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${ne}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${ne}" stroke-width="3"/>`,t===0&&(o+=`<rect x="96" y="104" width="128" height="10" fill="none" stroke="${ne}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(o+=`<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${ne}" stroke-width="3"/>`),t>=2&&(o+=`<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${ne}" stroke-width="3"/><rect x="120" y="74" width="24" height="20" fill="${a?"#ffe27a":"#9ccbe6"}" stroke="${ne}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${ne}" stroke-width="2.5"/>`),t>=3&&(o+=`<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${ne}" stroke-width="3" stroke-linejoin="round"/>`),t>=4&&(o+=`<g stroke="${ne}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`);else{o+=`<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${ne}" stroke-width="2.5"/>`;let r="";t<2&&(r+=`<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ne}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ne}" stroke-width="2.5"/>`);let i="";t===0&&(i+=`<rect x="80" y="126" width="150" height="10" fill="none" stroke="${ne}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(i+=`<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${ne}" stroke-width="3"/>`),t>=2&&(i+=`<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${ne}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${ne}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`),t>=3&&(i+=`<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${ne}" stroke-width="3"/>`),t>=4&&(i+=`<path d="M118 126L132 102" stroke="${ne}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${ne}" stroke-width="4" transform="rotate(30 134 99)"/>`),r+=`<g transform="translate(0 ${t<2?11:0})"><g class="${a?"build-roll":""}">${i}</g></g>`,r=`<g transform="rotate(4.6 160 150)">${r}</g>`,o+=r}return`<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${o}</svg>`}var Kl={id:"raft",icon:$f,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=_l[s]||_l.raft,d=y(r+o*29),p=l.steps.map(c=>c.part),h=d.shuffle(kf.filter(c=>!p.includes(c))).slice(0,2);return{target:s,name:l.name,end:l.end,steps:l.steps,tray:d.shuffle([...p,...h]),n:0}},say:e=>e.n?`Step ${e.n+1}: what does the plan say now?`:`Let’s build a ${e.name}! Follow the plan: step 1, 2, 3, 4.`,model:e=>`Step ${e.n+1}: ${e.steps[e.n].words}. Use the ${x(e.steps[e.n].part)}.`,cue:e=>{var t;return`[data-act="part"][data-arg="${(t=e.steps[e.n])==null?void 0:t.part}"]`},view(e,t){let a=e.n>=e.steps.length;return n`<div class="raft">
      <ol class="raft-plan" aria-label="The plan">
        ${e.steps.map((o,r)=>n`<li class="${r<e.n?"done":""} ${r===e.n?"now":""}">
              <b class="raft-num">${r<e.n?"✔":r+1}</b>${$(o.part)}<span>${o.words}</span>
            </li>`)}
      </ol>
      <div
        class="raft-build ${a?"finished":""}"
        data-drop="build"
        role="img"
        aria-label="The ${e.name}, ${e.n} of ${e.steps.length} steps done"
      >
        ${u(vf(e.target,e.n,a))}
      </div>
      <div class="raft-tray" role="group" aria-label="Parts">
        ${e.tray.filter(o=>!e.steps.slice(0,e.n).some(r=>r.part===o)).map(o=>n`<button
                class="thing raft-part ${t.wrongId===o?"nope":""}"
                data-act="part"
                data-arg="${o}"
                data-drag="${o}"
                ${a?"disabled":""}
                aria-label="${x(o)}"
              >
                ${$(o)}
              </button>`)}
      </div>
    </div>`},act:{part(e,t,a){if(e.n>=e.steps.length)return;let o=e.steps[e.n];if(a!==o.part){t.wrongId=a;let r=e.steps.find(i=>i.part===a);return t.wrongSay=r?r.needs||"Not yet.":`We don’t need the ${x(a)} for the ${e.name}.`,"wrong"}return e.n++,e.n===e.steps.length?(t.sayNow=e.end,"right"):(t.sayNow=`${o.words}: done!`,"step")}},drop(e,t,a,o){return o==="build"?this.act.part(e,t,a):void 0},praise:e=>`You followed the plan and built the ${e.name}.`,linger:()=>1400};var Ve="#2b2118",Xl={homework:{pic:"notebook",text:"I forgot my homework at home.",kind:"do",plans:[{text:"Tell my teacher and bring it tomorrow",ok:!0,pic:"backpack"},{text:"Hide under the desk all day",why:"Hiding keeps the worry. Telling helps fix it.",pic:"desk"}]},rain:{pic:"umbrella",text:"What if it rains on sports day?",kind:"float",why:"Nobody can stop the rain."},jumper:{pic:"sweater",text:"I can’t find my jumper.",kind:"do",plans:[{text:"Look in lost property",ok:!0,pic:"box"},{text:"Never look for it again",why:"Then it stays lost. Looking can fix it.",pic:"eyeglasses"}]},bus:{pic:"bus",text:"What if the bus is a bit late?",kind:"float",why:"We can’t make the bus come faster."},test:{pic:"pencil",text:"There is a spelling test tomorrow.",kind:"do",plans:[{text:"Practise my words tonight",ok:!0,pic:"notebook"},{text:"Stay awake all night worrying",why:"Worrying all night makes you tired. Practising helps.",pic:"pillow"}]},dino:{pic:"dinosaur",text:"What if a dinosaur comes to school?",kind:"float",why:"That can’t really happen, so there is nothing to do."},laces:{pic:"shoelace",text:"My shoelace keeps coming undone.",kind:"do",plans:[{text:"Ask someone to show me a double knot",ok:!0,pic:"shoe"},{text:"Never wear shoes again",why:"That would hurt your feet! Learning a knot fixes it.",pic:"sock"}]}},Tf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${Ve}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${Ve}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${Ve}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${Ve}"/><circle cx="35" cy="41" r="1.8" fill="${Ve}"/></svg>`,Sf=(e,t)=>{let a=e==="do"?`<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${Ve}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${Ve}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${Ve}" stroke-width="2"/>`,o=Array.from({length:Math.min(t,4)},(r,i)=>`<rect x="${26+i%2*22}" y="${84-Math.floor(i/2)*16}" width="18" height="12" rx="2" fill="#fff" stroke="${Ve}" stroke-width="2"/>`).join("");return`<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${Ve}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${Ve}" stroke-width="3"/>${o}${a}</svg>`},Mf=`<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${Ve}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${Ve}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${Ve}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`,Jl={id:"worries",icon:Tf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Xl[s]||Xl.homework;i.jars||(i.jars={do:0,float:0});let d=y(r+o*31);return{target:s,...l,plans:l.plans?d.shuffle(l.plans):null,phase:"sort",puffs:0,size:3}},say(e){return e.phase==="plan"?"What could you do? Choose the plan that helps.":e.phase==="float"?"Let it float away: tap the balloon and breathe out slowly.":`“${e.text}” Can you do something about it, or let it float away?`},model(e){return e.phase==="plan"?`This plan helps: ${e.plans.find(t=>t.ok).text}.`:e.phase==="float"?"Tap the balloon. Breathe out slowly, like blowing it up into the sky.":e.kind==="do"?"You can do something about this one.":`${e.why} Let it float away.`},cue(e){return e.phase==="plan"?`[data-act="plan"][data-arg="${e.plans.findIndex(t=>t.ok)}"]`:e.phase==="float"?'[data-act="puff"]':`[data-act="jar"][data-arg="${e.kind}"]`},view(e,t,a){let o=n`<div
      class="worry-card ${e.phase!=="sort"?"sorted":""} ${t.wrongId==="card"?"nope":""}"
      ${e.phase==="sort"?n`data-drag="worry"`:""}
    >
      ${$(e.pic)}<span>${e.text}</span>
    </div>`;return n`<div class="worries phase-${e.phase}">
      <div class="worry-meter" role="img" aria-label="Worry size: ${e.size} of 3">
        <b>Worry size</b>
        <span class="worry-bars"
          >${[3,2,1].map(r=>n`<i class="${e.size>=r?"on":""}"></i>`)}</span
        >
      </div>
      <div
        class="worry-middle puff-${e.puffs} ${e.phase==="float"&&t.done?"away":""}"
        data-drop="sky"
      >
        ${e.phase==="float"?n`<button
              class="worry-balloon"
              data-act="puff"
              data-drag="balloon"
              aria-label="The balloon: tap and breathe out slowly"
            >
              ${u(Mf)}
            </button>`:""}
        ${o}
      </div>
      ${e.phase==="plan"?n`<div class="worry-plans" role="group" aria-label="Plans">
            ${e.plans.map((r,i)=>n`<button
                  class="worry-plan ${t.wrongId==="p"+i?"nope":""} ${t.done&&r.ok?"chosen":""}"
                  data-act="plan"
                  data-arg="${i}"
                  data-drag="plan-${i}"
                >
                  ${$(r.pic)}<span>${r.text}</span>
                </button>`)}
          </div>`:n`<div class="worry-jars">
            ${["do","float"].map(r=>n`<button
                  class="worry-jar ${t.wrongId===r?"nope":""}"
                  data-act="jar"
                  data-arg="${r}"
                  data-drop="${r}"
                  ${e.phase!=="sort"?"disabled":""}
                >
                  ${u(Sf(r,a.jars[r]))}<b
                    >${r==="do"?"I can do something":"I can’t change it: let it float away"}</b
                  >
                </button>`)}
          </div>`}
    </div>`},act:{jar(e,t,a,o){if(e.phase==="sort")return a!==e.kind?(t.wrongId=a,t.wrongSay=e.kind==="do"?"Hmm, you can do something about this one.":`${e.why} This one can float away.`,"wrong"):(o.jars[a]++,e.size=2,e.phase=e.kind==="do"?"plan":"float",t.sayNow=e.kind==="do"?"Yes, you can do something. What could you do?":"Yes. Tap the balloon and breathe out slowly.","step")},plan(e,t,a){if(e.phase!=="plan"||t.done)return;let o=e.plans[+a];if(o)return o.ok?(e.size=0,t.sayNow=`Good plan: ${o.text}.`,"right"):(t.wrongId="p"+a,t.wrongSay=o.why,"wrong")},puff(e,t){if(!(e.phase!=="float"||t.done))return e.puffs++,e.size=Math.max(0,2-e.puffs),e.puffs>=2?(t.sayNow="Whoosh. Bye-bye, worry.","right"):(t.sayNow="Breathe out slowly… once more.","step")}},drop(e,t,a,o,r){if(a==="worry"&&(o==="do"||o==="float"))return this.act.jar(e,t,o,r);if(a.startsWith("plan-"))return this.act.plan(e,t,a.slice(5));if(a==="balloon"&&o==="sky")return this.act.puff(e,t)},praise:e=>e.kind==="do"?"You made a plan. The worry got smaller.":"You let the worry float away.",linger:()=>900};var ht="off",Va="mean",Bo="away",ed={puppy:{open:"I got a new puppy!",about:"my puppy",one:[["Wow! What’s its name?"],["I like pizza.",ht],["Puppies are boring.",Va]],reply:"Biscuit! He chews my socks.",two:[["Ha! Can I meet him one day?"],["Look at my shoes.",ht],["(walks away)",Bo]]},seaside:{open:"We went to the seaside!",about:"the seaside",one:[["Cool! Did you swim in the sea?"],["My pencil is blue.",ht],["The seaside is silly.",Va]],reply:"Yes! The water was so cold!",two:[["Brrr! Did you find any shells?"],["I’m hungry.",ht],["(starts reading a book)",Bo]]},match:{open:"We won our football match!",about:"football",one:[["Well done! Did you score?"],["I have a cat.",ht],["Football is silly.",Va]],reply:"I scored one goal!",two:[["Wow! Can I play with you at break?"],["Do you like trains?",ht],["(turns away)",Bo]]},dragon:{open:"I drew a dragon!",about:"my dragon",one:[["Can I see it?"],["It’s Tuesday.",ht],["Dragons aren’t real, so it’s bad.",Va]],reply:"Here it is! It breathes fire.",two:[["It’s awesome! Shall we draw one together?"],["What’s for lunch?",ht],["(grabs the paper)",Bo]]},tooth:{open:"My tooth fell out!",about:"my tooth",one:[["Whoa! Did it hurt?"],["I like swings.",ht],["Ew, gross!",Va]],reply:"No, it was wobbly for ages.",two:[["Will you put it under your pillow?"],["My dad has a car.",ht],["(walks off)",Bo]]}},Lf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>';function td(e,t){return e===ht?{mood:"surprised",text:`Um… I was talking about ${t}.`}:e===Va?{mood:"sad",text:"Oh. That makes me sad."}:{mood:"sad",text:"Hey, where are you going?"}}var ad={id:"comic",icon:Lf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=ed[s]||ed.puppy,d=y(r+o*23),p=S.filter(f=>f.id!=="leo"),h=p[(r+o)%p.length],c=f=>d.shuffle(f.map(([g,m],b)=>({text:g,kind:m||"ok",i:b})));return{target:s,...l,friend:h.id,one:c(l.one),two:c(l.two),beat:0,said:[],oops:null}},say(e){let t=S.find(a=>a.id===e.friend).name;return e.beat===0?`${t} says: “${e.open}” Help Leo answer. Which bubble keeps the chat going?`:`${t} says: “${e.reply}” What could Leo say next?`},model:e=>`This one stays on the topic: “${(e.beat?e.two:e.one).find(t=>t.kind==="ok").text}”`,cue:e=>`[data-act="bubble"][data-arg="${(e.beat?e.two:e.one).find(t=>t.kind==="ok").i}"]`,view(e,t){let a=S.find(f=>f.id==="leo"),o=S.find(f=>f.id===e.friend),r=e.beat?e.two:e.one,i=()=>n`<span class="comic-bubble me empty" data-drop="say" aria-label="Leo’s empty speech bubble"
        >…</span
      >`,s=(f,g,m,b="")=>n`<div class="comic-panel ${b}">
        ${m}<span class="comic-kid">${u(B(f,g))}</span>
      </div>`,l=f=>n`<span class="comic-bubble">${f}</span>`,d=f=>n`<span class="comic-bubble me">${f}</span>`,p=e.oops?td(e.oops,e.about):null,h=e.beat===0&&p?s(o,p.mood,l(p.text),"oops"):e.beat>=1?s(o,"happy",l(e.reply)):s(o,"happy",n`<span class="comic-bubble wait">?</span>`,"later"),c=e.beat===0?s(a,"happy",n`<span class="comic-bubble wait">?</span>`,"later"):e.said[1]?s(a,"happy",d(e.said[1]),"said"):s(a,"happy",i(),"turn");return n`<div class="comic">
      <div class="comic-strip" role="group" aria-label="The comic">
        ${s(o,"happy",l(e.open))}
        ${e.said[0]?s(a,"happy",d(e.said[0]),"said"):s(a,"happy",i(),"turn")} ${h}
        ${c}
        ${e.beat===1&&p?n`<p class="comic-oops" role="status">${o.name}: “${p.text}”</p>`:""}
      </div>
      <div class="comic-options" role="group" aria-label="Speech bubbles for Leo">
        ${t.done?"":r.map(f=>n`<button
                  class="comic-option ${t.wrongId==="o"+f.i?"nope":""}"
                  data-act="bubble"
                  data-arg="${f.i}"
                  data-drag="o${f.i}"
                >
                  ${u(T(Ee(f.text)))}<span>${f.text}</span>
                </button>`)}
      </div>
    </div>`},act:{bubble(e,t,a){if(t.done)return;let o=(e.beat?e.two:e.one).find(r=>r.i===+a);if(o)return o.kind!=="ok"?(e.oops=o.kind,t.wrongId="o"+o.i,t.wrongSay=td(o.kind,e.about).text+" Try another bubble.","wrong"):(e.oops=null,e.said[e.beat]=o.text,e.beat++,e.beat===2?"right":(t.sayNow=e.reply,"step"))}},drop(e,t,a,o){return o==="say"&&a[0]==="o"?this.act.bubble(e,t,a.slice(1)):void 0},praise:()=>"You kept the chat going. Your friend had fun talking!"};var ve="#2b2118",St={apple:{one:"apple",many:"apples",colours:["red","green"]},ball:{one:"ball",many:"balls",colours:["yellow","blue"]},gift:{one:"present",many:"presents",colours:["purple","orange"]}},sd={red:"#e0483b",green:"#79b84a",yellow:"#f4c430",blue:"#3f86d6",purple:"#9061c2",orange:"#f08a2c"},Ro=["","one","two","three"],od=["n","size","colour"],rd=(e,t,a="")=>e==="n"?Da(+t,a):e==="size"?Pl(t,a):Ya(sd[t],a),zf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${ve}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${ve}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${ve}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${ve}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${ve}" stroke-width="2.5"/></svg>`;function hs(e,t,a,o,r){let i=t==="big",s=sd[a];if(e==="apple"){let d=i?15:9;return`<circle cx="${o}" cy="${r-d}" r="${d}" fill="${s}" stroke="${ve}" stroke-width="2.5"/><path d="M${o} ${r-2*d}V${r-2*d-6}" stroke="#6b4423" stroke-width="3"/><path d="M${o} ${r-2*d-3}Q${o+7} ${r-2*d-9} ${o+9} ${r-2*d-3}Z" fill="#5a9a3a"/>`}if(e==="ball"){let d=i?15:9;return`<circle cx="${o}" cy="${r-d}" r="${d}" fill="${s}" stroke="${ve}" stroke-width="2.5"/><path d="M${o-d} ${r-d}Q${o} ${r-d+d/2} ${o+d} ${r-d}" fill="none" stroke="#fff" stroke-width="2.5"/>`}let l=i?28:18;return`<rect x="${o-l/2}" y="${r-l}" width="${l}" height="${l}" fill="${s}" stroke="${ve}" stroke-width="2.5"/><path d="M${o} ${r-l}V${r}M${o-l/2} ${r-l/2}H${o+l/2}" stroke="#fff" stroke-width="3"/>`}var nd=(e,t,a,o,r,i)=>{let s=t==="big"?34:24;return Array.from({length:o},(l,d)=>hs(e,t,a,r+(d-(o-1)/2)*s,i)).join("")};function jf(e,t,a=58){let o=8;return{svg:t.map(({size:i,colour:s,ghost:l})=>{let d=i==="big"?34:22;o+=d/2;let p=hs(e,i,s,o,a);return o+=d/2+8,l?`<g class="stall-ghost" opacity="0.28">${p}</g>`:p}).join(""),width:o}}function Af(e,t){let o=St[e.thing].colours.flatMap(d=>["big","small"].map(p=>({size:p,colour:d}))),r=26,i=o.map(({size:d,colour:p})=>{let h=(d==="big"?32:20)*1.7,c=r+h/2;return r+=h+16,`<g transform="translate(${c} 118) scale(1.7) translate(${-c} -118)">${hs(e.thing,d,p,c,118)}</g>`}).join(""),s=xe({mood:e.puzzled?"ok":"happy"}).replace('<svg viewBox="0 0 140 200"','<svg x="286" y="40" width="108" height="154" viewBox="0 0 140 200"'),l=t?`<g transform="translate(150 182) scale(1.7) translate(-150 -182)">${nd(e.thing,t.size,t.colour,t.n,150,182)}</g>`:"";return`<svg viewBox="0 0 400 236" class="stall-art" aria-hidden="true"><rect x="-400" width="1200" height="236" fill="#fbecc8"/><path d="M0 22L18 0H382L400 22Z" fill="#e2675b" stroke="${ve}" stroke-width="3"/><path d="M0 22Q20 34 40 22T80 22T120 22T160 22T200 22T240 22T280 22T320 22T360 22T400 22" fill="#fff" stroke="${ve}" stroke-width="2.5"/><rect x="14" y="118" width="${r-4}" height="8" fill="#a86f3c" stroke="${ve}" stroke-width="2"/>${i}${s}<rect x="6" y="182" width="388" height="54" fill="#c8935a" stroke="${ve}" stroke-width="3"/><path d="M6 194H394" stroke="#a86f3c" stroke-width="3"/>${l}</svg>`}var If=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${ve}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${ve}"/><circle cx="16" cy="14" r="2" fill="${ve}"/><circle cx="22" cy="14" r="2" fill="${ve}"/></svg>`,Nf=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${ve}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,Cf=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${ve}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${ve}" stroke-width="2"/><path d="M19 8L24 13" stroke="${ve}" stroke-width="2.5"/></svg>`,Hf=[["choice","My choice","The child asks for the one they want; Teddy brings it and they check."],["match","Match the order","A friend’s bubble shows what they want; the child asks for exactly that."]],Fa=(e,t)=>`${Ro[t.n]} ${t.size} ${t.colour} ${t.n>1?St[e.thing].many:St[e.thing].one}`,id=e=>e.kinds.every(t=>e.put[t]!==void 0),Eo=e=>e.friend||"Your friend",ld={id:"stall",icon:zf,modes:Hf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i,friend:s}){let l=k(t,a,e,o,r,i.bag);i.bag.push(l);let d=St[l]?l:"apple",p=y(r+o*37),h=(a==null?void 0:a.mode)==="match"?"match":"choice",c={n:o?1+p.int(3):1,size:p.pick(["big","small"]),colour:p.pick(St[d].colours)},f=[...o?[1,2,3].map(g=>({kind:"n",v:g,w:Ro[g]})):[],...["big","small"].map(g=>({kind:"size",v:g,w:g})),...St[d].colours.map(g=>({kind:"colour",v:g,w:g}))];return{target:l,thing:d,mode:h,friend:s||"",want:h==="match"?c:null,kinds:o?od:od.slice(1),tiles:f,put:{},order:[],given:null,puzzled:!1,changes:0}},say(e){return e.mode==="choice"?e.given?`Teddy brought ${Fa(e,e.given)}. Is that the one you wanted?`:id(e)?e.changes?"Change a word if you like, then ask Teddy.":"Now ask Teddy.":e.changes?"Change the words, then ask Teddy again.":"What would you like from Teddy’s stall? Choose the words, then ask Teddy.":e.given?`Is that what ${Eo(e)} wanted? Change a word and ask again.`:`${Eo(e)} wants this one. Can you ask Teddy?`},doneSay:e=>e.mode==="choice"?`Teddy brought the ${Fa(e,e.given).replace(/^one /,"")} you asked for.`:`Teddy brought ${e.friend?e.friend+"’s":"your friend’s"} ${Fa(e,e.given).replace(/^one /,"")}.`,donePic(e){let t=e.given;return`<svg viewBox="0 0 ${t.n*36+8} 40" aria-hidden="true">${nd(e.thing,t.size,t.colour,t.n,(t.n*36+8)/2,38)}</svg>`},undo(e){if(e.mode==="choice"&&e.given)return["change"];let t=(e.order||[]).at(-1);return t?["clear",t]:null},other:e=>e.mode==="choice"&&!e.given?["stallOther"]:null,focus(e){let t=e.kinds.find(a=>e.put[a]===void 0);return e.mode==="choice"&&e.given?'[data-act="keep"]':e.given||e.justChanged?".stall-tile:not(.on)":t?`[data-act="tile"][data-arg^="${t}:"]`:".stall-ask"},model(e){if(e.mode==="choice"){if(e.given)return"Is it the one you wanted? Tap “Yes, that one” or “Change my words”.";let a=e.kinds.find(o=>e.put[o]===void 0);return a?a==="n"?"Choose how many.":a==="size"?"Choose big or small.":"Choose a colour.":"Now ask Teddy: tap “Ask Teddy”."}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`Put “${t==="n"?Ro[e.want.n]:e.want[t]}” in the gap.`:"Now ask Teddy: tap “Ask Teddy”."},cue(e){if(e.mode==="choice"){if(e.given)return'[data-act="keep"]';let a=e.kinds.find(o=>e.put[o]===void 0);return a?`[data-act="tile"][data-arg^="${a}:"]`:'[data-act="ask"].stall-ask'}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`[data-act="tile"][data-arg="${t}:${e.want[t]}"]`:'[data-act="ask"].stall-ask'},view(e,t){let a=St[e.thing],o=e.put.n??(e.kinds.includes("n")?2:1),r=s=>e.put[s]!==void 0?n`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${s}"
            data-drop="slot-${s}"
            aria-label="${s==="n"?Ro[e.put[s]]:e.put[s]}: tap to take it out"
          >
            ${u(rd(s,e.put[s],"sm"))}${s==="n"?Ro[e.put[s]]:e.put[s]}
          </button>`:n`<span class="stall-slot" data-drop="slot-${s}" aria-label="An empty gap">?</span>`,i="";if(e.mode==="match"){let s=e.want,l=s.size==="big"?"small":"big",d=[...Array.from({length:s.n},()=>({size:s.size,colour:s.colour})),{size:l,colour:s.colour,ghost:!0}],{svg:p,width:h}=jf(e.thing,d);i=n`<div class="stall-want" role="img" aria-label="${Eo(e)} wants ${Fa(e,s)}">
        <b>${Eo(e)} wants…</b>
        ${u(`<svg viewBox="0 18 ${h} 44" aria-hidden="true">${p}</svg>`)}
        <small>Faint: the other size, to compare</small>
      </div>`}return n`<div class="stall stall-${e.mode}">
      ${i}
      <div class="stall-scene ${t.wrongId==="ask"?"nope":""}">
        <p class="visually-hidden">
          Teddy’s shelf has big and small ${a.many}: ${a.colours.join(" and ")}.
          ${e.given?`On the counter: ${Fa(e,e.given)}.`:""}
        </p>
        <div class="stall-tap" data-act="ask" aria-hidden="true">${u(Af(e,e.given))}</div>
        ${id(e)&&!e.given?n`<button class="stall-ask" data-act="ask">${u(If)} Ask Teddy</button>`:""}
      </div>
      ${e.mode==="choice"&&e.given&&!t.done?n`<div class="stall-check" role="group" aria-label="Is that the one you wanted?">
            <button class="stall-yes" data-act="keep">${u(Nf)} Yes, that one</button>
            <button class="stall-change" data-act="change">${u(Cf)} Change my words</button>
          </div>`:""}
      <p class="stall-sentence">Can I have ${e.kinds.map(s=>r(s))} ${o>1?a.many:a.one}, please?</p>
      <div class="stall-tiles" role="group" aria-label="Word tiles">
        ${e.tiles.map(s=>{let l=e.put[s.kind]===s.v;return n`<button
            class="stall-tile k-${s.kind} ${l?"on":""}"
            data-act="tile"
            data-arg="${s.kind}:${s.v}"
            data-drag="${s.kind}:${s.v}"
            aria-pressed="${l}"
          >
            ${u(rd(s.kind,s.v))}<span>${s.w}</span>
            ${l?n`<i class="stall-tick" aria-hidden="true">✓</i>`:""}
          </button>`})}
      </div>
    </div>`},act:{tile(e,t,a){if(t.done)return;let[o,r]=a.split(":"),i=o==="n"?+r:r;return e.given&&e.changes++,e.justChanged=!1,e.put[o]===i?(delete e.put[o],e.order=(e.order||[]).filter(s=>s!==o),e.given=null,"step"):(e.put[o]=i,e.order=[...(e.order||[]).filter(s=>s!==o),o],e.given=null,e.puzzled=!1,e.moveFocus=!0,"step")},clear(e,t,a){if(!t.done)return e.given&&e.changes++,delete e.put[a],e.order=(e.order||[]).filter(o=>o!==a),e.given=null,"step"},stallOther(e,t){if(t.done||e.mode!=="choice")return;let a=Object.keys(St);return e.thing=a[(a.indexOf(e.thing)+1)%a.length],e.tiles=e.tiles.map((o,r,i)=>{if(o.kind!=="colour")return o;let s=St[e.thing].colours[i.slice(0,r).filter(l=>l.kind==="colour").length];return{kind:"colour",v:s,w:s}}),e.put={},e.order=[],e.given=null,t.sayNow=`Something else? Teddy has ${St[e.thing].many} too.`,"step"},ask(e,t){if(t.done||e.given)return;let a=e.kinds.find(o=>e.put[o]===void 0);if(a){e.puzzled=!0;let o=a==="n"?"Teddy asks: “How many?”":a==="size"?"Teddy asks: “Big or small?”":"Teddy asks: “Which colour?”";return e.mode==="choice"?(t.sayNow=o,"step"):(t.wrongId="ask",t.wrongSay=o,"wrong")}return e.given={n:e.put.n||1,size:e.put.size,colour:e.put.colour},e.puzzled=!1,e.mode==="choice"?"say":e.kinds.every(o=>e.put[o]===e.want[o])?"right":(t.wrongId="ask",t.wrongSay=`Teddy gives you ${Fa(e,e.given)}. Is that what ${Eo(e)} wanted?`,"wrong")},keep(e,t){if(!(t.done||!e.given))return"right"},change(e,t){if(!(t.done||!e.given))return e.given=null,e.changes++,e.justChanged=!0,"say"}},drop(e,t,a,o){if(o.startsWith("slot-")&&a.includes(":")){let[r]=a.split(":");return o!=="slot-"+r&&(t.wrongId=null,t.sayNow=r==="n"?"That is a number word. It goes in the number gap.":r==="size"?"That word tells the size.":"That word tells the colour."),this.act.tile(e,t,a)}},praise:e=>e.mode==="choice"?"You asked for the one you wanted, and Teddy brought it.":"You asked clearly, so Teddy brought just what your friend wanted!"};var Gt="#2b2118",Pr=[1,2,5,10],Pf=["kite","toy-car","book","teddy-bear","drum","toy-train","ball","toy-boat"],Of=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${Gt}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${Gt}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${Gt}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${Gt}">2</text></svg>`,dd=e=>{let t={1:15,2:17,5:20,10:23}[e],a=e>=5?"#f4c430":"#d9dde0",o=e>=5?"#c79a10":"#9aa3a8";return`<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${e}"><circle cx="25" cy="25" r="${t}" fill="${a}" stroke="${Gt}" stroke-width="2.5"/><circle cx="25" cy="25" r="${t-4}" fill="none" stroke="${o}" stroke-width="2"/><text x="25" y="${25+t*.38}" font-size="${t*1.05}" font-weight="900" text-anchor="middle" fill="${Gt}">${e}</text></svg>`},Qo=e=>e.reduce((t,a)=>t+a,0),cd={id:"coins",icon:Of,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*43);return i.toys||(i.toys=l.shuffle(Pf)),{target:s,price:+s||12,toy:i.toys[o%i.toys.length],tray:[],sold:!1}},say:e=>e.tray.length?`The tray has ${Qo(e.tray)}. The ${x(e.toy)} costs ${e.price}.`:`The ${x(e.toy)} costs ${e.price}. Put coins in the tray to make ${e.price}, then tap the till.`,model(e){let t=Qo(e.tray);if(t>e.price)return"That is too much. Take a coin back out of the tray.";if(t===e.price)return"That is just right. Tap the till to pay.";let a=[...Pr].reverse().find(o=>o<=e.price-t);return`You have ${t}. Add a ${a} coin to make ${t+a}.`},cue(e){let t=Qo(e.tray);return t>e.price?'[data-act="back"]':t===e.price?'[data-act="pay"]':`[data-act="coin"][data-arg="${[...Pr].reverse().find(o=>o<=e.price-t)}"]`},view(e,t){let a=Qo(e.tray);return n`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${e.sold?"sold":""}">
          ${$(e.toy)}
          <span class="price-tag" aria-label="Price ${e.price}">${e.price}</span>
        </div>
        <button
          class="coins-till ${t.wrongId==="pay"?"nope":""}"
          data-act="pay"
          data-drop="till"
          aria-label="The till: tap to pay ${a}"
        >
          ${u(`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="34" width="100" height="52" rx="6" fill="#e2675b" stroke="${Gt}" stroke-width="3"/><rect x="24" y="8" width="72" height="30" rx="4" fill="#2b3a44" stroke="${Gt}" stroke-width="3"/><text x="60" y="30" font-size="20" font-weight="900" fill="#7ef0b8" text-anchor="middle">${e.sold?"✔":a}</text><rect x="30" y="50" width="60" height="8" rx="3" fill="#fbd3c4"/><rect x="30" y="64" width="60" height="8" rx="3" fill="#fbd3c4"/></svg>`)}
          <b>Pay</b>
        </button>
      </div>
      <div class="coins-tray" data-drop="tray-zone" aria-label="The tray: ${a}">
        <b>Tray: ${a}</b>
        <span class="coins-in">
          ${e.tray.length?e.tray.map((o,r)=>n`<button
                    class="coin-btn in"
                    data-act="back"
                    data-arg="${r}"
                    aria-label="${o} coin in the tray: tap to take it back"
                  >
                    ${u(dd(o))}
                  </button>`):n`<i class="coins-empty">empty</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="Purse">
        ${Pr.map(o=>n`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${o} coin"
              ${e.sold?"disabled":""}
            >
              ${u(dd(o))}
            </button>`)}
      </div>
    </div>`},act:{coin(e,t,a){if(!e.sold)return e.tray.push(+a),"step"},back(e,t,a){if(!e.sold)return e.tray.splice(a===void 0||a===""?e.tray.length-1:+a,1),"step"},pay(e,t){if(e.sold)return;let a=Qo(e.tray);return a!==e.price?(t.wrongId="pay",t.wrongSay=a<e.price?`${a} is not enough. The ${x(e.toy)} costs ${e.price}.`:`${a} is too much, and there is no change today. Take a coin back.`,"wrong"):(e.sold=!0,t.sayNow=`${e.price}, just right. The ${x(e.toy)} is yours!`,"right")}},drop(e,t,a,o){if(o==="tray-zone")return Pr.includes(+a)?this.act.coin(e,t,a):void 0},praise:e=>`You paid exactly ${e.price}.`};var He="#2b2118",Or=5,Wr=4,Za={between:"between the two rocks",left:"just to the left of the hut",right:"just to the right of the palm tree",above:"just above the lake",below:"just below the hut"},Wf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${He}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`,Bf={hut:`<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${He}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${He}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${He}" stroke-width="2.5"/>`,palm:`<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${He}" stroke-width="2.5" stroke-linejoin="round"/>`,lake:`<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${He}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,rock:`<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${He}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`},Ef={hut:"the hut",palm:"the palm tree",lake:"the lake",rock:"a rock"},Rf=`<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${He}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`,Qf=`<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${He}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${He}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${He}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`,fs=`<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${He}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${He}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${He}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${He}"/><circle cx="35" cy="21" r="1.5" fill="${He}"/></svg>`;function Df(e,t){for(let a=0;a<200;a++){let o=t.int(Or),r=t.int(Wr),i={},s=(c,f,g)=>{if(f<0||g<0||f>=Or||g>=Wr)return!1;let m=f+","+g;return i[m]||m===o+","+r?!1:(i[m]=c,!0)},l=!0;if(e==="between"&&(l=s("rock",o-1,r)&&s("rock",o+1,r)),e==="left"&&(l=s("hut",o+1,r)),e==="right"&&(l=s("palm",o-1,r)),e==="above"&&(l=s("lake",o,r+1)),e==="below"&&(l=s("hut",o,r-1)),!l)continue;let d=["hut","palm","lake","rock","rock"];for(let c of Object.values(i))d.splice(d.indexOf(c),1);let p=0;for(;d.length&&p++<200;)s(d[0],t.int(Or),t.int(Wr))&&d.shift();if(d.length)continue;let h=!i["0,0"]&&o+","+r!="0,0"?0:!i["0,3"]&&o+","+r!="0,3"?3:-1;if(!(h<0))return{place:i,treasure:o+","+r,me:"0,"+h}}return{place:{"0,1":"rock","2,1":"rock","3,0":"hut","4,3":"palm","2,3":"lake"},treasure:"1,1",me:"0,0",clue:"between"}}var pd={id:"map",icon:Wf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*53),d=Df(Za[s]?s:"between",l);return{target:d.clue||s,...d,dug:[]}},say:e=>`The treasure is ${Za[e.target]}. Send the explorer there to dig.`,model:e=>`Look: the treasure is ${Za[e.target]}. Dig on the glowing square.`,cue:e=>`[data-act="dig"][data-arg="${e.treasure}"]`,view(e,t){let a=[];for(let o=0;o<Wr;o++)for(let r=0;r<Or;r++){let i=r+","+o,s=e.place[i],l=e.dug.includes(i),d=t.done&&i===e.treasure,p=s?Bf[s]:d?Qf:l?Rf:"",h=s?Ef[s]:d?"the treasure":l?"a hole, just sand":"sand";a.push(s?n`<span class="map-cell land" role="img" aria-label="${h}"
                >${u(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`)}</span
              >`:n`<button
                class="map-cell ${l?"dug":""} ${d?"found":""} ${t.wrongId===i?"nope":""}"
                data-act="dig"
                data-arg="${i}"
                data-drop="${i}"
                aria-label="Row ${o+1}, square ${r+1}: ${h}"
              >
                ${p?u(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`):""}
                ${e.me===i?n`<span class="map-me" data-drag="me">${u(fs)}</span>`:""}
              </button>`)}return n`<div class="map">
      <p class="map-clue"><b>Clue:</b> The treasure is ${Za[e.target]}.</p>
      <div class="map-grid" role="group" aria-label="The island map">${a}</div>
    </div>`},act:{dig(e,t,a){if(!(t.done||e.place[a]||e.dug.includes(a)))return e.me=a,a!==e.treasure?(e.dug.push(a),t.wrongId=a,t.wrongSay=`Just sand! Remember: ${Za[e.target]}.`,"wrong"):(t.sayNow="Treasure!","right")}},drop(e,t,a,o){return a==="me"?this.act.dig(e,t,o):void 0},praise:e=>`You found it, ${Za[e.target]}!`};var Do="#2b2118",hd={ship:["sh","i","p"],shell:["sh","e","ll"],chest:["ch","e","s","t"],chips:["ch","i","p","s"],flag:["f","l","a","g"],drum:["d","r","u","m"],tent:["t","e","n","t"],swing:["s","w","i","ng"],duck:["d","u","ck"],clock:["c","l","o","ck"],brick:["b","r","i","ck"],sled:["s","l","e","d"],bench:["b","e","n","ch"],sock:["s","o","ck"]},Yf=["sh","ch","ck","th","a","e","i","o","u","b","d","m","n","p","s","t","r","l"],qf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${Do}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${Do}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${Do}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${Do}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${Do}">i</text></svg>`,fd={id:"bridge",icon:qf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=hd[s]||hd.ship,d=y(r+o*59),p=d.shuffle(Yf.filter(c=>!l.includes(c))).slice(0,2),h=d.shuffle([...l,...p]).map((c,f)=>({s:c,i:f}));return{target:s,sounds:l,stones:h,put:l.map(()=>null),splash:null}},say(e){return e.put.findIndex(a=>a===null)<=0?`Build the word “${e.target}”. Say it slowly. Which sound comes first?`:`“${e.target}”: which sound comes next?`},model(e){let t=e.put.findIndex(a=>a===null);return`“${e.target}”: ${e.sounds.join(" … ")}. Next the letters “${e.sounds[t]}”.`},cue(e){let t=e.put.findIndex(o=>o===null),a=e.stones.find(o=>o.s===e.sounds[t]&&!e.put.includes(o.i));return a?`[data-act="stone"][data-arg="${a.i}"]`:""},view(e,t){let a=e.put.every(o=>o!==null);return n`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="Hear the word ${e.target}">
        ${$(e.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${a?"crossed":""}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="The bridge">
          ${e.sounds.map((o,r)=>e.put[r]!==null?n`<span class="bridge-plank full" aria-label="${o}">${o}</span>`:n`<span class="bridge-plank" data-drop="gap-${r}" aria-label="An empty gap">?</span>`)}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${u(fs)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="Letter stones">
        ${e.stones.map(o=>n`<button
              ${ie(e.put.includes(o.i),"gap")}
              class="bridge-stone ${t.wrongId==="st"+o.i?"nope splash":""}"
              data-act="stone"
              data-arg="${o.i}"
              data-drag="st${o.i}"
              aria-label="Letters ${o.s.split("").join(" ")}"
            >
              ${o.s} ${fe(e.put.includes(o.i))}
            </button>`)}
      </div>
    </div>`},act:{hear:()=>"say",stone(e,t,a,o,r,i){let s=e.stones.find(d=>d.i===+a);if(!s||e.put.includes(s.i))return;let l=i??e.put.findIndex(d=>d===null);if(!(l<0||e.put[l]!==null))return e.sounds[l]!==s.s?(t.wrongId="st"+s.i,t.wrongSay=`Splash! “${s.s}” does not fit there. Say “${e.target}” slowly.`,"wrong"):(e.put[l]=s.i,e.put.every(d=>d!==null)?(t.sayNow=`${e.sounds.join(", ")}: ${e.target}!`,"right"):"step")}},drop(e,t,a,o,r,i){if(a.startsWith("st")&&o.startsWith("gap-"))return this.act.stone(e,t,a.slice(2),r,i,+o.slice(4))},praise:e=>`The bridge is whole: ${e.target}. Across we go!`,linger:()=>1500};var us={teal:"#2ec4b6",amber:"#ffb347",pink:"#ff6fa5"},ud=["triangle","circle","square","diamond"],gd={"amber-triangle-up":["amber","triangle","up"],"teal-circle":["teal","circle",""],"pink-diamond":["pink","diamond",""],"teal-triangle-down":["teal","triangle","down"],"amber-square":["amber","square",""],"pink-triangle-up":["pink","triangle","up"]},Vf=([e,t,a])=>`${e} ${t}s${a?` pointing ${a}`:""}`,Ff='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>',Zf=(e,t,a)=>{let o=us[t];return`<svg viewBox="0 0 40 40" aria-hidden="true">${e==="circle"?`<circle cx="20" cy="20" r="12" fill="${o}"/>`:e==="square"?`<rect x="9" y="9" width="22" height="22" rx="2" fill="${o}"/>`:e==="diamond"?`<path d="M20 6L34 20L20 34L6 20Z" fill="${o}"/>`:a==="up"?`<path d="M20 7L33 31H7Z" fill="${o}"/>`:`<path d="M20 33L33 9H7Z" fill="${o}"/>`}</svg>`},md=(e,[t,a,o])=>e.c===t&&e.s===a&&(!o||e.d===o),bd={id:"scanner",icon:Ff,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=gd[s]||gd["teal-circle"],d=y(r+o*61),p=[],h=4+d.int(3);for(let f=0;f<h;f++)p.push({c:l[0],s:l[1],d:l[2]||d.pick(["up","down"])});for(;p.length<24;){let g=p.length<h+10?{c:d.int(2)?l[0]:d.pick(Object.keys(us)),s:d.int(2)?l[1]:d.pick(ud),d:d.pick(["up","down"])}:{c:d.pick(Object.keys(us)),s:d.pick(ud),d:d.pick(["up","down"])};md(g,l)||p.push(g)}let c=d.shuffle(p).map((f,g)=>({...f,i:g,yes:md(f,l)}));return{target:s,rule:l,words:Vf(l),list:c,tags:[],checked:!1}},say:e=>e.checked?"Check failed. Fix the flashing signals, then run the check again.":`Mission: tag every ${e.words}. Then run the check.`,model(e){let t=e.list.find(o=>o.yes&&!e.tags.includes(o.i));return e.list.find(o=>!o.yes&&e.tags.includes(o.i))?"That glowing tag does not fit the rule. Tap it to remove the tag.":t?`This one is a ${e.words.replace(/s( |$)/,"$1")}. Tag it.`:"All tagged. Run the check."},cue(e){let t=e.list.find(r=>!r.yes&&e.tags.includes(r.i)),a=e.list.find(r=>r.yes&&!e.tags.includes(r.i)),o=t||a;return o?`[data-act="tag"][data-arg="${o.i}"]`:'[data-act="check"]'},view(e,t){return n`<div class="scanner">
      <div class="lab-brief"><span class="lab-chip">Rule</span> Tag every <b>${e.words}</b></div>
      <div class="scan-grid" role="group" aria-label="Signals">
        ${e.list.map(a=>{let o=e.tags.includes(a.i),r=e.checked&&(a.yes&&!o||!a.yes&&o);return n`<button
            class="scan-sig ${o?"tagged":""} ${r?"flag":""} ${t.done&&a.yes?"ok":""}"
            data-act="tag"
            data-arg="${a.i}"
            aria-pressed="${o?"true":"false"}"
            aria-label="${a.c} ${a.s}${a.s==="triangle"?" pointing "+a.d:""}"
          >
            ${u(Zf(a.s,a.c,a.d))}
          </button>`})}
      </div>
      <div class="lab-bar">
        <span class="lab-count">Tagged: ${e.tags.length}</span>
        <button
          class="lab-btn ${t.wrongId==="check"?"nope":""}"
          data-act="check"
          ${t.done?"disabled":""}
        >
          Run check
        </button>
      </div>
    </div>`},act:{tag(e,t,a){if(t.done)return;let o=+a;return e.tags=e.tags.includes(o)?e.tags.filter(r=>r!==o):[...e.tags,o],"step"},check(e,t){if(t.done)return;let a=e.list.filter(r=>r.yes&&!e.tags.includes(r.i)).length,o=e.list.filter(r=>!r.yes&&e.tags.includes(r.i)).length;return a||o?(e.checked=!0,t.wrongId="check",t.wrongSay=[a?`${a} missed`:"",o?`${o} wrong tag${o>1?"s":""}`:""].filter(Boolean).join(", ")+".","wrong"):(t.sayNow=`Scan complete: all ${e.tags.length} found.`,"right")}},drop(){},praise:()=>"Clean scan. You kept the rule in mind and checked your work."};var Mt=["3:00","3:30","4:00","4:30","5:00","5:30","6:00","6:30"],Gf=e=>e<Mt.length?Mt[e]:"7:00",wd={football:{fixed:[{name:"Football practice",start:2,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"snack",name:"Snack",len:1,before:2,rule:"before football"},{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"shower",name:"Shower",len:1,after:4,rule:"after football"},{id:"pack",name:"Pack bag for tomorrow",len:1,rule:"any time"}]},swim:{fixed:[{name:"Swimming lesson",start:1,len:2},{name:"Grandma visits",start:5,len:2}],tasks:[{id:"snack",name:"Snack",len:1,before:1,rule:"before swimming"},{id:"homework",name:"Homework",len:2,before:5,rule:"before Grandma comes"},{id:"read",name:"Read a chapter",len:1,after:7,rule:"after Grandma leaves"}]},party:{fixed:[{name:"Birthday party",start:3,len:3}],tasks:[{id:"wrap",name:"Wrap the present",len:1,before:3,rule:"before the party"},{id:"card",name:"Make a card",len:1,before:3,rule:"before the party"},{id:"homework",name:"Homework",len:2,rule:"any time"},{id:"tidy",name:"Tidy room",len:1,rule:"any time"}]},library:{fixed:[{name:"Library",start:0,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"dog",name:"Walk the dog",len:1,before:6,rule:"before dinner (before dark)"},{id:"piano",name:"Piano practice",len:1,rule:"any time"},{id:"book",name:"Read the new library book",len:1,after:2,rule:"after the library"}]}},Uf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>',xd=(e,t)=>`${t.name}, ${Mt[t.start]} to ${Gf(t.start+t.len)}`;function kd(e,t,a){if(a+t.len>Mt.length)return`${t.name} takes ${t.len*30} minutes: it would go past 7:00.`;for(let o=a;o<a+t.len;o++){let r=[...e.fixed,...Object.values(e.placed)].find(i=>o>=i.start&&o<i.start+i.len);if(r)return`${t.name} takes ${t.len*30} minutes and would bump into ${r.name}.`}return t.before!==void 0&&a+t.len>t.before?`${t.name} has to be ${t.rule}.`:t.after!==void 0&&a<t.after?`${t.name} has to be ${t.rule}.`:""}function $d(e,t=!0){let a=t?{...e.placed}:{},o=e.tasks.filter(s=>!a[s.id]),r=(s,l)=>{if(!l.length)return s;let[d,...p]=l,h={...e,placed:s};for(let c=0;c<Mt.length;c++)if(!kd(h,d,c)){let f=r({...s,[d.id]:{id:d.id,name:d.name,start:c,len:d.len}},p);if(f)return f}return null},i=r(a,o)||(t?$d(e,!1):null);return i&&Object.fromEntries(Object.values(i).map(s=>[s.id,s.start]))}function yd(e){let t=$d(e)||{},a=Object.values(e.placed).find(r=>t[r.id]!==r.start);if(a)return{unplan:a.id};let o=e.tasks.find(r=>!e.placed[r.id]&&r.id===e.sel)||e.tasks.find(r=>!e.placed[r.id]);return o?{task:o,at:t[o.id]}:{}}var vd={id:"planner",icon:Uf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=wd[s]||wd.football,d=y(r+o*71);return{target:s,fixed:l.fixed,tasks:d.shuffle(l.tasks),placed:{},sel:null}},say(e){let t=e.tasks.filter(a=>!e.placed[a.id]).length;return e.sel?`${e.tasks.find(a=>a.id===e.sel).name}: now tap a start time.`:t===e.tasks.length?"Plan the afternoon. Pick a task, then a start time. Check each task’s rule.":`${t} task${t>1?"s":""} left to plan.`},model(e){let t=yd(e);return t.unplan?`Move ${e.placed[t.unplan].name}: it takes the time another task needs. Tap it.`:t.task?`${t.task.name} can start at ${Mt[t.at]}.`:"Every task fits."},cue(e){let t=yd(e);return t.unplan?`[data-act="unplan"][data-arg="${t.unplan}"]`:t.task?e.sel!==t.task.id?`[data-act="pick"][data-arg="${t.task.id}"]`:`[data-act="slot"][data-arg="${t.at}"]`:""},view(e,t){let a=[];for(let o=0;o<Mt.length;o++){let r=e.fixed.find(l=>l.start===o),i=Object.values(e.placed).find(l=>l.start===o),s=[...e.fixed,...Object.values(e.placed)].some(l=>o>l.start&&o<l.start+l.len);a.push(n`<span class="plan-time" style="grid-row:${o+1}">${Mt[o]}</span>`),r?a.push(n`<span
            class="plan-block fixed"
            style="grid-row:${o+1} / span ${r.len}"
            aria-label="${xd(e,r)}"
            >${u(T(Ee(r.name),"sm"))}${r.name}</span
          >`):i?a.push(n`<button
            class="plan-block mine"
            style="grid-row:${o+1} / span ${i.len}"
            data-act="unplan"
            data-arg="${i.id}"
            ${t.done?"disabled":""}
            aria-label="${xd(e,i)}: tap to move it"
          >
            ${u(T(Ee(i.name),"sm"))}${i.name}
          </button>`):s||a.push(n`<button
            class="plan-slot ${e.sel?"ready":""} ${t.wrongId==="slot"+o?"nope":""}"
            style="grid-row:${o+1}"
            data-act="slot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="Free at ${Mt[o]}"
          >
            ${e.sel?"Start here":""}
          </button>`)}return n`<div class="planner ${t.done?"run":""}">
      <div class="plan-day" role="group" aria-label="The afternoon">
        ${a}<span class="plan-end">7:00</span>
      </div>
      <div class="plan-tray" role="group" aria-label="Tasks to plan">
        ${e.tasks.filter(o=>!e.placed[o.id]).map(o=>n`<button
                class="plan-card len-${o.len} ${e.sel===o.id?"sel":""}"
                data-act="pick"
                data-arg="${o.id}"
                data-drag="${o.id}"
                aria-pressed="${e.sel===o.id?"true":"false"}"
              >
                ${u(T(Ee(o.name)))}<b>${o.name}</b><span>${o.len*30} min · ${o.rule}</span>
              </button>`)}
        ${t.done?n`<p class="plan-done">✔ Every task fits.</p>`:""}
      </div>
    </div>`},act:{pick(e,t,a){if(!t.done)return e.sel=e.sel===a?null:a,"step"},unplan(e,t,a){if(!(t.done||!e.placed[a]))return delete e.placed[a],e.sel=a,"step"},slot(e,t,a,o,r,i){if(t.done)return;let s=e.tasks.find(d=>d.id===(i||e.sel));if(!s)return t.sayNow="First pick a task card.","step";let l=kd(e,s,+a);return l?(t.wrongId="slot"+a,t.wrongSay=l,"wrong"):(e.placed[s.id]={id:s.id,name:s.name,start:+a,len:s.len},e.sel=null,e.tasks.every(d=>e.placed[d.id])?(t.sayNow="Every task fits. Here is your afternoon!","right"):(t.sayNow=`${s.name} at ${Mt[+a]}.`,"step"))}},drop(e,t,a,o,r,i){if(o.startsWith("slot-"))return this.act.slot(e,t,o.slice(5),r,i,a)},praise:()=>"A plan that works: every task fits its time and its rule.",linger:()=>1600};var Td={wave:{what:"Your friend Maya walked past you and didn’t wave back.",hot:"Maya doesn’t like me any more.",yes:["She didn’t wave this morning."],no:["She was carrying a huge pile of books.","She sat with me at lunch yesterday.","She wasn’t wearing her glasses."],calm:"Maya might not have seen me. I can say hi at break.",hotter:["Nobody will ever like me.","Everyone in the world loves me, always."]},quiz:{what:"You got 6 out of 10 in a maths quiz.",hot:"I’m useless at maths.",yes:["I got 4 questions wrong."],no:["I got 6 questions right.","Last week I got 5, so I’m improving.","The quiz had new work we only started yesterday."],calm:"I got more right than wrong, and I’m improving. I’ll practise the new work.",hotter:["I’ll never get anything right.","I’m the best at maths in the whole world."]},team:{what:"You were picked last for a team in PE.",hot:"Nobody wants me on their team.",yes:["I was picked last today."],no:["Sam asked me to play at break yesterday.","The captains picked their best friends first.","Last week I was picked second."],calm:"Today I was picked last, but lots of people do play with me.",hotter:["I’m never playing anything again.","Everyone always fights to have me first."]},reply:{what:"Your friend hasn’t answered your message for two hours.",hot:"He’s ignoring me because he’s angry with me.",yes:["He hasn’t replied for two hours."],no:["He said he has swimming tonight.","We had a fun day today, with no argument.","His phone often runs out of battery."],calm:"He’s probably busy at swimming. I can wait, or ask him tomorrow.",hotter:["He hates me and so does everyone.","He must be writing me a very long message."]},frown:{what:"Your teacher frowned while reading your work.",hot:"My work is terrible and I’m in trouble.",yes:["Mr Lee frowned at my page."],no:["He frowns when he concentrates.","He wrote “Good effort” on my last piece.","He didn’t say anything was wrong."],calm:"He might just be concentrating. I can ask him if I want to know.",hotter:["I’m going to fail school.","My work is perfect and can’t be improved."]}},_f='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>',Sd={id:"detective",icon:_f,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Td[s]||Td.wave,d=y(r+o*73),p=d.shuffle([...l.yes.map(c=>({text:c,side:"yes"})),...l.no.map(c=>({text:c,side:"no"}))]).map((c,f)=>({...c,i:f})),h=d.shuffle([{text:l.calm,ok:!0},...l.hotter.map(c=>({text:c}))]).map((c,f)=>({...c,i:f}));return{target:s,what:l.what,hot:l.hot,clues:p,thoughts:h,sorted:{},chosen:null}},say(e){let t=e.clues.filter(a=>!e.sorted[a.i]).length;return t?t===e.clues.length?`Case: ${e.what} Hot thought: “${e.hot}” Does the clue support it? Put it in a column.`:"Next clue: does it support the hot thought?":"All clues sorted. Choose a balanced thought that fits all the clues."},model(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?t.side==="yes"?`“${t.text}” This clue supports the thought.`:`“${t.text}” This clue does not support the thought.`:`This one fits all the clues: “${e.thoughts.find(a=>a.ok).text}”`},cue(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?`[data-act="side"][data-arg="${t.side}"]`:`[data-act="think"][data-arg="${e.thoughts.find(a=>a.ok).i}"]`},view(e,t){let a=e.clues.filter(s=>e.sorted[s.i]==="no").length,o=e.clues.every(s=>e.sorted[s.i]),r=Math.max(20,95-a*18-(t.done?25:0)),i=s=>n`<div class="case-col ${s} ${t.wrongId===s?"nope":""}" data-drop="${s}">
        <button class="case-col-btn" data-act="side" data-arg="${s}" ${o?"disabled":""}>
          ${u(T(s==="yes"?"👍":"👎"))}${s==="yes"?"Supports the thought":"Doesn’t support it"}
        </button>
        ${e.clues.filter(l=>e.sorted[l.i]===s).map(l=>n`<span class="case-clue placed">${u(T(Ee(l.text),"sm"))}${l.text}</span>`)}
      </div>`;return n`<div class="detective ${o?"sorted":""}">
      <div class="case-file">
        <p class="case-what"><span class="lab-chip">Case</span> ${u(T(Ee(e.what)))}${e.what}</p>
        <p class="case-hot">${u(T(Ee(e.hot)))}Hot thought: <b>“${e.hot}”</b></p>
        <div class="case-meter" role="img" aria-label="How strong the hot thought feels: ${r} percent">
          <span style="width:${r}%"></span><i>${r}%</i>
        </div>
      </div>
      ${o?n`<div class="case-thoughts" role="group" aria-label="Balanced thoughts">
            <b>Which thought fits all the clues?</b>
            ${e.thoughts.map(s=>n`<button
                  class="case-thought ${t.wrongId==="th"+s.i?"nope":""} ${e.chosen===s.i?"chosen":""}"
                  data-act="think"
                  data-arg="${s.i}"
                  ${t.done?"disabled":""}
                >
                  ${u(T(Ee(s.text)))}${s.text}
                </button>`)}
          </div>`:n`<div
            class="case-clues"
            role="group"
            aria-label="Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}"
          >
            <span class="case-count"
              >Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}</span
            >
            ${e.clues.filter(s=>!e.sorted[s.i]).slice(0,1).map(s=>n`<span class="case-clue now" data-drag="c${s.i}"
                    >${u(T(Ee(s.text),"lg"))}${s.text}</span
                  >`)}
          </div>`}
      <div class="case-cols">${i("yes")}${i("no")}</div>
    </div>`},act:{side(e,t,a,o,r,i){if(t.done)return;let s=e.clues.find(l=>i===void 0?!e.sorted[l.i]:l.i===i);if(!(!s||e.sorted[s.i]))return s.side!==a?(t.wrongId=a,t.wrongSay=s.side==="yes"?"Look again: this clue is the reason for the thought, so it supports it.":"Look again: does this clue really prove the thought? It gives another explanation.","wrong"):(e.sorted[s.i]=a,"step")},think(e,t,a){if(t.done||!e.clues.every(r=>e.sorted[r.i]))return;let o=e.thoughts[+a];return o.ok?(e.chosen=o.i,t.sayNow="Case closed. The hot thought has cooled down.","right"):(t.wrongId="th"+o.i,t.wrongSay="That thought ignores some of the clues. Which one fits all of them?","wrong")}},drop(e,t,a,o,r,i){if(a[0]==="c"&&(o==="yes"||o==="no"))return this.act.side(e,t,o,r,i,+a.slice(1))},praise:()=>"You checked the evidence and found a fairer thought."};var Md={match:{one:{from:"ava",text:"We lost the match 3–0 😞"},replies1:[["Unlucky! You all played really hard. Next time!"],["LOL you were so bad","hurt"],["Anyone seen the new film?","off"]],react:{from:"ava",text:"Thanks, that helps 🙂"},two:{from:"zara",text:"Can I come to practice too? I’ve never played."},replies2:[["Yes! Come on Tuesday, we’ll show you how."],["No, it’s only for us.","left"],["Whatever.","hurt"]],end:{from:"zara",text:"Yay, see you Tuesday! ⚽"}},project:{one:{from:"mia",text:"Ideas for our volcano project?"},replies1:[["We could make it erupt with vinegar and baking soda!"],["Projects are boring.","hurt"],["Who wants to play games tonight?","off"]],react:{from:"mia",text:"Great idea! 🌋"},two:{from:"ben",text:"Can I do the poster? I like drawing."},replies2:[["Sure, you’re great at drawing!"],["No, I’m doing everything myself.","left"],["lol no","hurt"]],end:{from:"ben",text:"Thanks! I’ll start tonight 🎨"}},film:{one:{from:"noah",text:"Cinema on Saturday? 🎬"},replies1:[["Yes! What time?"],["Films are for babies.","hurt"],["My cat sneezed today.","off"]],react:{from:"noah",text:"3 o’clock, at the cinema in town."},two:{from:"lily",text:"I’ve never been to the cinema. Is it scary?"},replies2:[["It’s fun! You can sit next to me."],["Haha, scaredy-cat!","hurt"],["Don’t come then.","left"]],end:{from:"lily",text:"OK, I’ll come! 🍿"}},newkid:{one:{from:"sam",text:"Hi everyone, I’m new in class 5B 👋"},replies1:[["Welcome, Sam! Want to sit with us at lunch?"],["Who added you?","hurt"],["🍕🍕🍕🍕🍕🍕","off"]],react:{from:"sam",text:"Yes please! Thanks 😊"},two:{from:"sam",text:"I don’t know where the lunch hall is…"},replies2:[["I’ll meet you at the classroom door and show you."],["Everyone knows that.","hurt"],["Good luck lol","left"]],end:{from:"sam",text:"That’s so kind, thank you!"}}},Kf=e=>{let t=S.find(a=>a.id===e);return t?B(t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'):""},Yo={ava:"Ava",zara:"Zara",mia:"Mia",ben:"Ben",noah:"Noah",lily:"Lily",sam:"Sam",leo:"Leo"},Xf={ava:"#ffc77a",zara:"#ff9cc4",mia:"#a8d8ff",ben:"#9ef0c0",noah:"#dcc4ff",lily:"#ffe08a",sam:"#9ae8f4"},Jf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>',Br=e=>e.replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim();function eu(e,t){let a=Yo[t];return e==="hurt"?`Think first: ${a} might feel hurt by that. 😟`:e==="left"?`Think first: ${a} would feel left out. 😔`:`Think first: that’s not about what ${a} said. They might feel ignored. 😕`}var Ld={id:"chat",icon:Jf,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Md[s]||Md.match,d=y(r+o*79),p=h=>d.shuffle(h.map(([c,f],g)=>({text:c,kind:f||"ok",i:g})));return{target:s,...l,replies1:p(l.replies1),replies2:p(l.replies2),log:[l.one],beat:0,draft:null,held:null}},say(e){let t=e.beat?e.two:e.one;return e.draft!==null?"Check your message, then send it.":`${Yo[t.from]}: “${Br(t.text)}” Choose a reply.`},model(e){return`A kind reply on the topic: “${(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok").text}”`},cue(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return e.draft===t.i?'[data-act="send"]':`[data-act="draft"][data-arg="${t.i}"]`},view(e,t){let a=e.beat?e.replies2:e.replies1,o=a.find(r=>r.i===e.draft);return n`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>Class 5B</b><span>8 members</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="Messages">
          ${e.log.map(r=>r.from==="me"?n`<p class="msg me"><span>${r.text}</span></p>`:n`<p class="msg">
                  <span class="msg-face" aria-hidden="true">${u(Kf(r.from))}</span>
                  <b style="color:${Xf[r.from]}">${Yo[r.from]}</b><span>${r.text}</span>
                </p>`)}
          ${e.held?n`<p class="msg-check" role="status">${e.held}</p>`:""}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${o?"":"empty"}"
            >${o?u(T(Ee(o.text),"sm")):""}${o?o.text:"Message…"}</span
          >
          <button
            class="phone-send ${t.wrongId==="send"?"nope":""}"
            data-act="send"
            aria-label="Send"
            ${o&&!t.done?"":"disabled"}
          >
            ➤
          </button>
        </div>
      </div>
      <div class="chat-replies" role="group" aria-label="Replies">
        ${t.done?"":a.map(r=>n`<button
                  class="chat-reply ${e.draft===r.i?"sel":""}"
                  data-act="draft"
                  data-arg="${r.i}"
                  data-drag="r${r.i}"
                  aria-pressed="${e.draft===r.i?"true":"false"}"
                >
                  ${u(T(Ee(r.text)))}<span>${r.text}</span>
                </button>`)}
      </div>
    </div>`},act:{draft(e,t,a){if(!t.done)return e.draft=+a,e.held=null,"step"},send(e,t){if(t.done||e.draft===null)return;let o=(e.beat?e.replies2:e.replies1).find(i=>i.i===e.draft),r=(e.beat?e.two:e.one).from;return o.kind!=="ok"?(e.held=eu(o.kind,r),e.draft=null,t.wrongId="send",t.wrongSay=Br(e.held)+" Choose another reply.","wrong"):(e.held=null,e.draft=null,e.log.push({from:"me",text:o.text}),e.beat===0?(e.log.push(e.react,e.two),e.beat=1,t.sayNow=`${Yo[e.react.from]}: ${Br(e.react.text)}`,"step"):(e.log.push(e.end),t.sayNow=`${Yo[e.end.from]}: ${Br(e.end.text)}`,"right"))}},drop(e,t,a,o){if(a[0]==="r")return this.act.draft(e,t,a.slice(1)),o==="thread"?this.act.send(e,t):"step"},praise:()=>"Kind and on topic. Everyone in the chat felt included."};var gs=["bottle","backpack","cap"],Qr={blue:"#3f86d6",red:"#e0483b",green:"#4fae63"},zd={stars:"stars",stripes:"stripes",dots:"dots"},fa=["type","colour","mark"],tu='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>';function Rr({type:e,colour:t,mark:a}){let o=Qr[t]||"#b9c4cf",r="#0b1626",i,s;e==="bottle"?(i=`<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${r}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${o}" stroke="${r}" stroke-width="2.5"/>`,s=[20,18,20,34]):e==="backpack"?(i=`<path d="M22 12Q30 2 38 12" fill="none" stroke="${r}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${o}" stroke="${r}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${r}" stroke-width="1.5"/>`,s=[14,16,32,22]):(i=`<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${o}" stroke="${r}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${o}" stroke="${r}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${r}"/>`,s=[16,22,32,16]);let[l,d,p,h]=s,c="";if(a==="stripes")for(let f=1;f<=3;f++)c+=`<path d="M${l} ${d+h*f/4}H${l+p}" stroke="#fff" stroke-width="3"/>`;if(a==="dots")for(let f=0;f<4;f++)c+=`<circle cx="${l+p*(.2+.6*(f%2))}" cy="${d+h*(.25+.5*Math.floor(f/2))}" r="2.8" fill="#fff"/>`;if(a==="stars")for(let[f,g]of[[l+p*.3,d+h*.35],[l+p*.7,d+h*.7]])c+=`<path d="M${f} ${g-5}L${f+1.6} ${g-1.5}L${f+5} ${g-1.2}L${f+2.4} ${g+1.2}L${f+3.2} ${g+5}L${f} ${g+3}L${f-3.2} ${g+5}L${f-2.4} ${g+1.2}L${f-5} ${g-1.2}L${f-1.6} ${g-1.5}Z" fill="#ffe27a"/>`;return`<svg viewBox="0 0 60 60" aria-hidden="true">${i}${c}</svg>`}var jd=(e,t,a="")=>e==="type"?Zt(Rr({type:t,colour:"",mark:""}).replace(/^<svg[^>]*>|<\/svg>$/g,""),a,"0 0 60 60"):e==="colour"?Ya(Qr[t],a):Ol(t,a),Er=e=>`${e.colour} ${e.type} with ${e.mark}`,ms=(e,t)=>fa.every(a=>e[a]===t[a]),Ad={id:"lostdesk",icon:tu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*83),d={type:gs.includes(s)?s:l.pick(gs),colour:l.pick(Object.keys(Qr)),mark:l.pick(Object.keys(zd))},p=[],h={type:gs,colour:Object.keys(Qr),mark:Object.keys(zd)};for(let g of fa)for(let m of l.shuffle(h[g].filter(b=>b!==d[g])).slice(0,2))p.push({...d,[g]:m});let c=l.shuffle([d,...p]).map((g,m)=>({...g,i:m})),f=l.shuffle(fa.flatMap(g=>h[g].map(m=>({k:g,v:m}))));return{target:s,mine:d,shelf:c,chips:f,form:{},back:null,note:""}},say:e=>e.back?"That’s not yours. Change the report so it fits only your thing, then ring again.":"You lost the thing in the picture. Fill in the report, then ring the bell.",model(e){let t=fa.find(a=>e.form[a]!==e.mine[a]);return t?`Your ${t==="type"?"thing is a":t+" is"} ${e.mine[t]}. Put “${e.mine[t]}” in the report.`:"The report fits only your thing. Ring the bell."},cue(e){let t=fa.find(a=>e.form[a]!==e.mine[a]);return t?`[data-act="fill"][data-arg="${t}:${e.mine[t]}"]`:'[data-act="ring"]'},view(e,t){let a=o=>e.form[o]?n`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${o}"
            data-drop="gap-${o}"
            aria-label="${e.form[o]}: tap to take it out"
          >
            ${u(jd(o,e.form[o],"sm"))}${e.form[o]}
          </button>`:n`<span class="form-gap" data-drop="gap-${o}" aria-label="Empty gap for the ${o}">${o}</span>`;return n`<div class="lostdesk">
      <div class="lost-mine" role="img" aria-label="What you lost: a ${Er(e.mine)}">
        <span class="lab-chip">Lost</span>${u(Rr(e.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="The lost property shelf">
        ${e.shelf.map(o=>n`<span
              class="lost-item ${e.back&&ms(e.back,o)?"out":""} ${t.done&&ms(o,e.mine)?"out":""}"
              >${u(Rr(o))}</span
            >`)}
      </div>
      <div class="lost-desk">
        <p class="lost-form">
          I lost my ${a("colour")} ${a("type")} with ${a("mark")}. Could you check, please?
        </p>
        <button
          class="lost-bell ${t.wrongId==="ring"?"nope":""}"
          data-act="ring"
          aria-label="Ring the desk bell to hand in the report"
        >
          <span class="lost-back" aria-hidden="true"
            >${e.back||t.done?u(Rr(t.done?e.mine:e.back)):"🛎️"}</span
          >
          <b>${t.done?"Found!":e.back?"Is this it?":"Ring"}</b>
        </button>
      </div>
      ${e.note?n`<p class="lost-note" role="status">${e.note}</p>`:""}
      <div class="lost-chips" role="group" aria-label="Words for the report">
        ${e.chips.filter(o=>e.form[o.k]!==o.v).map(o=>n`<button
                class="lost-chip k-${o.k}"
                data-act="fill"
                data-arg="${o.k}:${o.v}"
                data-drag="${o.k}:${o.v}"
              >
                ${u(jd(o.k,o.v))}<span>${o.v}</span>
              </button>`)}
      </div>
    </div>`},act:{fill(e,t,a){if(t.done)return;let[o,r]=a.split(":");return e.form[o]=r,e.back=null,e.note="","step"},unfill(e,t,a){if(!t.done)return delete e.form[a],e.back=null,"step"},ring(e,t){if(t.done)return;let a=e.shelf.filter(i=>fa.every(s=>!e.form[s]||e.form[s]===i[s]));if(!fa.filter(i=>e.form[i]).length)return e.note="The desk says: “What did you lose?”",t.wrongId="ring",t.wrongSay=e.note,"wrong";if(!a.length)return e.back=null,e.note="The desk says: “We have nothing like that.”",t.wrongId="ring",t.wrongSay=e.note,"wrong";let r=a.find(i=>!ms(i,e.mine));return r?(e.back=r,e.note=a.length>1?`${a.length} things fit that report. The desk brought a ${Er(r)}.`:`The desk brought a ${Er(r)}.`,t.wrongId="ring",t.wrongSay=e.note+" Is that yours?","wrong"):(e.back=null,e.note="",t.sayNow=`Here is your ${Er(e.mine)}!`,"right")}},drop(e,t,a,o){if(o.startsWith("gap-")&&a.includes(":"))return this.act.fill(e,t,a)},praise:()=>"Your report had every detail, so the desk found the right one."};var Dr={food:[["cake","Cake",9],["sandwich","Sandwiches",5],["cupcake","Cupcakes",4],["popcorn","Popcorn",3]],drink:[["smoothie","Smoothies",6],["milkshake","Milkshakes",5],["lemonade","Lemonade",4],["juice","Juice",3]],decoration:[["string-lights","Fairy lights",7],["party-banner","Banner",5],["confetti","Confetti",3],["balloon","Balloons",2]],game:[["piata","Piñata",6],["ring-toss","Ring toss",4],["bingo-card","Bingo",3]]},Id={12:["food","drink","decoration"],10:["food","drink","decoration"],18:["food","drink","decoration","game"]},qo=e=>Object.values(e.basket).reduce((t,a)=>t+a.price,0),au='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>',Nd={id:"budget",icon:au,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Id[s]?+s:12,d=y(r+o*89),p=Id[l],h=p.flatMap(c=>Dr[c].map(([f,g,m])=>({id:f,name:g,price:m,cat:c})));return{target:String(l),limit:l,need:p,shelf:d.shuffle(h),basket:{},paid:!1}},say(e){let t=qo(e);return Object.keys(e.basket).length?`Total ${t}. Budget ${e.limit}.`:`Party plan! Get one ${e.need.join(", one ")}. Spend ${e.limit} or less.`},model(e){if(qo(e)>e.limit)return`Over budget. Swap the ${Object.values(e.basket).sort((r,i)=>i.price-r.price)[0].name.toLowerCase()} for something cheaper.`;let a=e.need.find(o=>!e.basket[o]);return a?`You still need a ${a}. Try a cheap one.`:"Everything is in and it fits the budget. Pay at the till."},cue(e){if(qo(e)>e.limit){let o=Object.values(e.basket).sort((i,s)=>s.price-i.price)[0];return`[data-act="buy"][data-arg="${Dr[o.cat].map(i=>i[0]).reverse()[0]}"]`}let a=e.need.find(o=>!e.basket[o]);return a?`[data-act="buy"][data-arg="${Dr[a][Dr[a].length-1][0]}"]`:'[data-act="pay"]'},view(e,t){let a=qo(e),o=a>e.limit;return n`<div class="budget ${e.paid?"paid":""}">
      <div class="budget-list">
        <span class="lab-chip">Budget ${e.limit}</span>
        ${e.need.map(r=>n`<span class="budget-need ${e.basket[r]?"got":""}"
              >${e.basket[r]?"✔":"○"} ${r}</span
            >`)}
      </div>
      <div class="budget-shelf" role="group" aria-label="The party shop">
        ${e.shelf.map(r=>{var i;return n`<button
              class="budget-item ${((i=e.basket[r.cat])==null?void 0:i.id)===r.id?"in":""}"
              data-act="buy"
              data-arg="${r.id}"
              data-drag="${r.id}"
              aria-label="${r.name}, ${r.cat}, ${r.price}"
              ${e.paid?"disabled":""}
            >
              ${$(r.id)}<b>${r.name}</b><span class="budget-price">${r.price}</span>
            </button>`})}
      </div>
      <div class="budget-basket" data-drop="basket" aria-label="Basket">
        <b>Basket</b>
        ${Object.values(e.basket).map(r=>n`<button
              class="budget-in"
              data-act="putback"
              data-arg="${r.cat}"
              aria-label="${r.name}: tap to put it back"
            >
              ${$(r.id)}<span>${r.price}</span>
            </button>`)}
      </div>
      <button
        class="budget-till ${o?"over":""} ${t.wrongId==="pay"?"nope":""}"
        data-act="pay"
        ${e.paid?"disabled":""}
      >
        <span class="till-screen"
          >${e.paid?"PAID ✔":o?`OVER BY ${a-e.limit}`:`${a} / ${e.limit}`}</span
        >
        <b>Pay</b>
      </button>
    </div>`},act:{buy(e,t,a){var r;if(e.paid)return;let o=e.shelf.find(i=>i.id===a);if(o)return((r=e.basket[o.cat])==null?void 0:r.id)===a?delete e.basket[o.cat]:e.basket[o.cat]=o,"step"},putback(e,t,a){if(!e.paid)return delete e.basket[a],"step"},pay(e,t){if(e.paid)return;let a=qo(e),o=e.need.find(r=>!e.basket[r]);return o||a>e.limit?(t.wrongId="pay",t.wrongSay=o?`The plan still needs a ${o}.`:`That’s ${a}: ${a-e.limit} over the budget. Swap something for a cheaper one.`,"wrong"):(e.paid=!0,t.sayNow=`${a} spent, ${e.limit-a} left over. Party time!`,"right")}},drop(e,t,a,o){var r;if(o==="basket"){let i=e.shelf.find(s=>s.id===a);return!i||((r=e.basket[i.cat])==null?void 0:r.id)===a?void 0:this.act.buy(e,t,a)}},praise:()=>"A party that fits the budget. Smart shopping!"};var Cd={narrow:{text:"The bridge was so narrow that we had to walk across one at a time.",clue:"one at a time",mean:["not wide","very long","made of wood"],use:["The narrow gap was only just big enough for the cat.","The narrow elephant ate a whole field of grass.","We narrow our breakfast every morning."],scene:["bridge","🚶","🚶"],meanPic:["🤏","📏","🪵"],usePic:["🐱","elephant","cereal"]},exhausted:{text:"After the long hike up the mountain, Sam was exhausted and fell asleep in the car.",clue:"fell asleep",mean:["very tired","very hungry","very excited"],use:["I was exhausted after running the race.","The exhausted window was made of glass.","She exhausted a sandwich for lunch."],scene:["⛰️","🥾","🚗"],meanPic:["😴","😋","🤩"],usePic:["🏃","window","sandwich"]},fragile:{text:"Carry the box carefully: the glasses inside are fragile.",clue:"carefully",mean:["easy to break","very heavy","brand new"],use:["Eggs are fragile, so don’t drop them.","My fragile dog barked at the postman.","He fragiled the ball over the fence."],scene:["box","drinking-glass"],meanPic:["💥","🏋️","✨"],usePic:["egg","🐕","⚽"]},ancient:{text:"The museum showed ancient coins that were over two thousand years old.",clue:"over two thousand years old",mean:["very old","very shiny","very small"],use:["We visited an ancient castle built long ago.","I ate an ancient banana I bought today.","Please ancient the door."],scene:["🏛️","coin"],meanPic:["🏺","✨","🐜"],usePic:["castle","banana","door"]},reluctant:{text:"Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.",clue:"stood on the edge for ages",mean:["not wanting to do something","very good at something","in a hurry"],use:["He was reluctant to leave the party because he was having fun.","The reluctant sun was yellow.","She reluctant her homework quickly."],scene:["🏊","🥶"],meanPic:["🙅","🏆","🏃"],usePic:["🎉","☀️","book"]},soggy:{text:"My sandwich fell in a puddle and turned soggy.",clue:"fell in a puddle",mean:["wet and soft","dry and crunchy","hot and spicy"],use:["The cereal went soggy in the milk.","The soggy desert had no water at all.","We soggy the car on Saturdays."],scene:["sandwich","💧"],meanPic:["🧽","🥨","🌶️"],usePic:["cereal","🏜️","🚗"]},furious:{text:"When his brother broke his model, Ben was furious and stamped his feet.",clue:"stamped his feet",mean:["very angry","very calm","very sleepy"],use:["The coach was furious when the team cheated.","The furious kitten slept quietly all day.","I furious my bike to school."],scene:["🛩️","👣"],meanPic:["😠","😌","😴"],usePic:["⚽","🐱","🚲"]},vanish:{text:"The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.",clue:"nobody could see it any more",mean:["disappear","jump high","grow bigger"],use:["The sun vanished behind the clouds.","I vanish my teeth every night.","The vanish was blue."],scene:["🎩","🐇","✨"],meanPic:["💨","🦘","🎈"],usePic:["cloud","🪥","🔵"]}},ou='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>',Hd={id:"wordcase",icon:ou,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Cd[s]||Cd.narrow,d=y(r+o*97);return{target:s,...l,mean:d.shuffle(l.mean.map((p,h)=>({text:p,ok:h===0,i:h,pic:l.meanPic[h]}))),use:d.shuffle(l.use.map((p,h)=>({text:p,ok:h===0,i:h,pic:l.usePic[h]}))),step:0,filed:null,filedPic:null}},say:e=>e.step===0?`New file: “${e.target}”. Read the sentence and use the clues. What does “${e.target}” mean?`:`“${e.target}” means ${e.filed}. Which sentence uses it correctly?`,model:e=>e.step===0?`The clue is “${e.clue}”. So “${e.target}” means ${e.mean.find(t=>t.ok).text}.`:`This one makes sense: “${e.use.find(t=>t.ok).text}”`,cue:e=>e.step===0?`[data-act="mean"][data-arg="${e.mean.find(t=>t.ok).i}"]`:`[data-act="use"][data-arg="${e.use.find(t=>t.ok).i}"]`,view(e,t){let o=e.text.split(new RegExp(`(${e.target}\\w*)`,"i")).map((r,i)=>i%2?n`<mark class="case-word">${r}</mark>`:r);return n`<div class="wordcase step-${e.step}">
      <div class="file-card">
        <span class="lab-chip">File: ${e.target}</span>
        <div class="file-scene" aria-hidden="true">${u(e.scene.map(r=>T(r,"lg")).join(""))}</div>
        <p class="file-text">${o}</p>
        <div class="file-slot ${e.filed?"full":""}" data-drop="meaning">
          <b>Meaning:</b> ${e.filed?u(T(e.filedPic,"sm")):""}${e.filed||n`<i>drop the meaning here</i>`}
        </div>
        ${e.step>=1&&e.filed?n`<p class="file-clue">Clue: “${e.clue}”</p>`:""}
      </div>
      ${e.step===0?n`<div class="file-options" role="group" aria-label="Meanings">
            ${e.mean.map(r=>n`<button
                  class="file-opt ${t.wrongId==="m"+r.i?"nope":""}"
                  data-act="mean"
                  data-arg="${r.i}"
                  data-drag="m${r.i}"
                >
                  ${u(T(r.pic))}<span>${r.text}</span>
                </button>`)}
          </div>`:n`<div class="file-options use" role="group" aria-label="Sentences">
            <b>Which sentence uses “${e.target}” correctly?</b>
            ${e.use.map(r=>n`<button
                  class="file-opt ${t.wrongId==="u"+r.i?"nope":""} ${t.done&&r.ok?"chosen":""}"
                  data-act="use"
                  data-arg="${r.i}"
                  ${t.done?"disabled":""}
                >
                  ${u(T(r.pic))}<span>${r.text}</span>
                </button>`)}
          </div>`}
      ${t.done?n`<p class="file-stamp" aria-hidden="true">SOLVED</p>`:""}
    </div>`},act:{mean(e,t,a){if(e.step!==0)return;let o=e.mean.find(r=>r.i===+a);return o.ok?(e.filed=o.text,e.filedPic=o.pic,e.step=1,t.sayNow=`Filed: ${e.target} means ${o.text}.`,"step"):(t.wrongId="m"+o.i,t.wrongSay=`Check the clue: “${e.clue}”. Does “${o.text}” fit?`,"wrong")},use(e,t,a){if(e.step!==1||t.done)return;let o=e.use.find(r=>r.i===+a);return o.ok?"right":(t.wrongId="u"+o.i,t.wrongSay=`Swap in “${e.filed}”: does the sentence still make sense?`,"wrong")}},drop(e,t,a,o){if(o==="meaning"&&a[0]==="m")return this.act.mean(e,t,a.slice(1))},praise:e=>`Case solved: you worked out “${e.target}” and used it.`};var Od={un:e=>`not ${e}`,re:e=>`${e} again`,pre:e=>`${e} before`,mis:e=>`${e} wrongly`,dis:e=>`not ${e}`},Wd={ful:e=>`full of ${e}`,less:e=>`without ${e}`,ness:e=>`being ${e}`,er:e=>`someone who ${e}s`},Pd=["happy","kind","hope","care","help","fill","heat","spell","agree","play","read","fear"],ws={unhappy:["un","happy","","not happy"],hopeless:["","hope","less","without hope"],careful:["","care","ful","full of care"],refill:["re","fill","","fill again"],preheat:["pre","heat","","heat before"],misspell:["mis","spell","","spell wrongly"],disagree:["dis","agree","","not agree"],kindness:["","kind","ness","being kind"],unhelpful:["un","help","ful","not full of help (not helpful)"],fearless:["","fear","less","without fear"],reread:["re","read","","read again"],player:["","play","er","someone who plays"]},ru=new Set([...Object.keys(ws),"happiness","hopeful","careless","helpful","helpless","helper","replay","unkind","fearful","reader","misread","unfill","playful","kindness","reheat","heater","unhappiness","unkindness","carefulness","replayer"]),bs={p:{un:"🚫",re:"🔁",pre:"⏪",mis:"❌",dis:"⛔"},s:{ful:"🍯",less:"🫙",ness:"🧍",er:"🧑"},r:{happy:"😊",kind:"💝",hope:"🌈",care:"🤲",help:"🛟",fill:"🫗",heat:"🔥",spell:"🔤",agree:"👍",play:"🎲",read:"book",fear:"😨"}},iu=(e,t,a)=>{let o=t;return a&&t==="happy"&&(o="happi"),e+o+a};function su(e,t,a){let o=t==="happy"&&!a?"happy":t;return a&&(o=Wd[a](t==="happy"?"happy":t)),e&&(o=Od[e](a?`(${o})`:o)),o}var nu='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>',Bd={id:"wordlab",icon:nu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let[l,d,p,h]=ws[s]||ws.unhappy,c=y(r+o*101),f=c.shuffle(Object.keys(Od).filter(M=>M!==l)).slice(0,2),g=c.shuffle(Object.keys(Wd).filter(M=>M!==p)).slice(0,2),m=c.shuffle(Pd.filter(M=>M!==d)).slice(0,2),b=[...c.shuffle([...l?[l]:[],...f]).map(M=>({k:"p",v:M})),...c.shuffle([d,...m]).map(M=>({k:"r",v:M})),...c.shuffle([...p?[p]:[],...g]).map(M=>({k:"s",v:M}))];return{target:s,want:{p:l,r:d,s:p},ask:h,tiles:b,slot:{p:"",r:"",s:""},out:null}},say:e=>e.out?"Not the order yet. Change a part and run the machine again.":`Order: a word that means “${e.ask}”. Build it, then run the machine.`,model(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`Use “${t==="p"?e.want.p+"-":t==="s"?"-"+e.want.s:e.want.r}”.`:`Take the ${t==="p"?"prefix":"suffix"} out: this word does not need one.`:"All parts are right. Run the machine."},cue(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`[data-act="slot"][data-arg="${t}:${e.want[t]}"]`:`[data-act="unslot"][data-arg="${t}"]`:'[data-act="run"]'},view(e,t){let a=(o,r)=>e.slot[o]?n`<button
            class="lab-slot full k-${o}"
            data-act="unslot"
            data-arg="${o}"
            data-drop="slot-${o}"
            aria-label="${r}: ${e.slot[o]}, tap to take it out"
          >
            ${u(T(bs[o][e.slot[o]],"sm"))}${o==="p"?e.slot[o]+"-":o==="s"?"-"+e.slot[o]:e.slot[o]}
          </button>`:n`<span class="lab-slot k-${o}" data-drop="slot-${o}" aria-label="Empty ${r} slot"
            >${r}</span
          >`;return n`<div class="wordlab">
      <div class="lab-brief">
        <span class="lab-chip">Order</span>${u(T(bs.r[e.want.r]))} A word meaning <b>“${e.ask}”</b>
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
          Run machine
        </button>
        <div class="lab-out ${e.out?e.out.ok?"ok":"bad":""}" role="status">
          ${e.out?n`<b>${e.out.word}</b><span>${e.out.real?`= ${e.out.mean}`:"not a real word"}</span>`:n`<span>Output appears here</span>`}
        </div>
      </div>
      <div class="lab-tiles" role="group" aria-label="Word parts">
        ${e.tiles.filter(o=>e.slot[o.k]!==o.v).map(o=>n`<button
                class="lab-tile k-${o.k}"
                data-act="slot"
                data-arg="${o.k}:${o.v}"
                data-drag="${o.k}:${o.v}"
                aria-label="${o.k==="p"?"prefix":o.k==="s"?"suffix":"root word"} ${o.v}"
              >
                ${u(T(bs[o.k][o.v],"sm"))}<span
                  >${o.k==="p"?o.v+"-":o.k==="s"?"-"+o.v:o.v}</span
                >
              </button>`)}
      </div>
    </div>`},act:{slot(e,t,a){if(t.done)return;let[o,r]=a.split(":");return e.slot[o]=r,e.out=null,"step"},unslot(e,t,a){if(!t.done)return e.slot[a]="",e.out=null,"step"},run(e,t){if(t.done)return;let{p:a,r:o,s:r}=e.slot;if(!o)return t.wrongId="run",t.wrongSay="The machine needs a root word in the middle.","wrong";let i=iu(a,o,r),s=a===e.want.p&&o===e.want.r&&r===e.want.s;return e.out={word:i,real:ru.has(i)||Pd.includes(i),mean:su(a,o,r),ok:s},s?(t.sayNow=`${i}: ${e.ask}.`,"right"):(t.wrongId="run",t.wrongSay=e.out.real?`“${i}” means ${e.out.mean}. The order is “${e.ask}”.`:`“${i}” is not a real word. The order is “${e.ask}”.`,"wrong")}},drop(e,t,a,o){if(!o.startsWith("slot-")||!a.includes(":"))return;let[r]=a.split(":");return o!=="slot-"+r&&(t.sayNow=r==="p"?"A prefix goes at the start.":r==="s"?"A suffix goes at the end.":"The root goes in the middle."),this.act.slot(e,t,a)},praise:e=>`Order complete: “${e.target}”. You built it from its parts.`};var Yr="#2e3a3f",Ut={cold:{mood:"sad",pic:"🥶",help:"blanket",hint:"is cold",says:["I am cold.","Brrr! I forgot my coat and I am freezing.","My fingers feel like ice cubes and I cannot stop shivering."],thanks:"Warm and cosy now. Thank you!"},icecream:{mood:"sad",pic:"🍦",help:"ice-cream",hint:"dropped their ice cream",says:["My ice cream fell down.","Oh no, I dropped my ice cream on the floor!","My cone is on the ground, and I only had one lick."],thanks:"A new ice cream! Thank you!"},thirsty:{mood:"sad",pic:"🥵",help:"water",hint:"is thirsty",says:["I am thirsty.","I ran all the way here. My mouth is so dry!","After that race, my throat feels like sand."],thanks:"Ahh, cool water. Thank you!"},hurt:{mood:"sad",pic:"🤕",help:"plaster",hint:"hurt their knee",says:["I hurt my knee.","I fell over, and my knee is bleeding a little.","I tripped on the step. Look at my knee."],thanks:"A plaster. That feels better. Thank you!"},crying:{mood:"sad",pic:"😢",help:"tissue",hint:"is crying",says:["I am crying.","I feel sad, and my nose is runny.","My eyes are all wet, and I keep sniffing."],thanks:"Thank you for noticing."},rain:{mood:"sad",pic:"🌧️",help:"umbrella",hint:"is getting wet in the rain",says:["It is raining on me.","It started to rain, and I am getting wet!","Drip, drip. It is pouring, and I still have to walk home."],thanks:"Now I stay dry. Thank you!"},hungry:{mood:"sad",pic:"🍽️",help:"sandwich",hint:"is hungry",says:["I am hungry.","I missed lunch, and my tummy is rumbling.","I have not eaten since breakfast. Grrrumble!"],thanks:"Yum, a sandwich. Thank you!"},lonely:{mood:"sad",pic:"🧍",help:"ball",hint:"has nobody to play with",says:["Nobody plays with me.","Everyone is busy, and I have nobody to play with.","I stood by the wall the whole break."],thanks:"Yes! Let us play ball together."},birthday:{mood:"surprised",pic:"🎉",help:"cake",hint:"has a birthday",says:["It is my birthday!","Guess what? I am seven today!","Today I am one year older than yesterday."],thanks:"A birthday cake! Thank you!"},thunder:{mood:"scared",pic:"⛈️",help:"teddy-bear",hint:"is scared of the thunder",says:["The thunder is scary.","BOOM! The thunder is so loud. I am scared.","Every time the sky rumbles, I want to hide."],thanks:"A teddy to hold. I feel braver. Thank you!"}},Lt={blanket:{pic:"blanket",name:"blanket"},"ice-cream":{pic:"ice-cream",name:"ice cream"},water:{pic:"water",name:"glass of water"},plaster:{pic:"🩹",name:"plaster"},tissue:{pic:"tissue",name:"tissue"},umbrella:{pic:"umbrella",name:"umbrella"},sandwich:{pic:"sandwich",name:"sandwich"},ball:{pic:"ball",name:"ball"},cake:{pic:"cake",name:"cake"},"teddy-bear":{pic:"teddy-bear",name:"teddy"}},Vo=e=>S.find(t=>t.id===e),lu=(e,t)=>B(Vo(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),du=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 30H44V44Q44 54 34 54H24Q14 54 14 44Z" fill="#fff" stroke="${Yr}" stroke-width="3"/><path d="M44 34Q54 34 54 40Q54 46 44 46" fill="none" stroke="${Yr}" stroke-width="3"/><path d="M29 26C29 20 22 18 22 13C22 10 25 8 29 12C33 8 36 10 36 13C36 18 29 20 29 26Z" fill="#e2675b" stroke="${Yr}" stroke-width="2"/><path d="M10 56H48" stroke="${Yr}" stroke-width="3" stroke-linecap="round"/></svg>`,Ed={id:"kindcafe",icon:du,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*59),d=N(t.child),p=t.child.calm?1:d===2?3:2,h=[Ut[s]?s:"cold",...l.shuffle(Object.keys(Ut).filter(m=>m!==s&&!i.bag.includes(m)))].slice(0,p);for(;h.length<p;)h.push(l.pick(Object.keys(Ut).filter(m=>!h.includes(m))));let c=l.shuffle(S.map(m=>m.id)).slice(0,p),f=h.map(m=>Ut[m].help),g=l.shuffle(Object.keys(Lt).filter(m=>!f.includes(m))).slice(0,t.child.calm?1:2);return{target:s,step:d,guests:h.map((m,b)=>({need:m,kid:c[b],helped:!1})),counter:l.shuffle([...f,...g]),held:null}},say(e){return e.held?`Who needs the ${Lt[e.held].name}?`:e.guests.some(t=>t.helped)?"Who else needs help? Give them something that helps.":"Friends are at the café. What does each friend need? Give it to them."},model(e){let t=e.guests.find(o=>!o.helped);if(!t)return"Everyone has what they need.";let a=Ut[t.need];return`${Vo(t.kid).name} ${a.hint}. Give ${Vo(t.kid).name} the ${Lt[a.help].name}.`},cue(e){let t=e.guests.findIndex(o=>!o.helped);if(t<0)return"";let a=Ut[e.guests[t].need].help;return e.held===a?`[data-act="give"][data-arg="${t}"]`:`[data-act="pick"][data-arg="${a}"]`},view(e,t){return n`<div class="cafe">
      <p class="cafe-sign" aria-hidden="true">☕ Kindness Café</p>
      <div class="cafe-guests">
        ${e.guests.map((a,o)=>{let r=Ut[a.need],i=Vo(a.kid),s=a.helped?r.thanks:r.says[e.step]||r.says[0];return n`<button
            class="cafe-guest ${a.helped?"helped":""} ${t.wrongId===o?"nope":""} ${e.held&&!a.helped?"ready":""}"
            data-act="give"
            data-arg="${o}"
            data-drop="g${o}"
            aria-label="${i.name} says: ${s}${a.helped?"":e.held?` Give the ${Lt[e.held].name}.`:""}"
          >
            <span class="cafe-bubble">${u(T(a.helped?"😊":r.pic,"sm"))}<span>${s}</span></span>
            <span class="cafe-face" aria-hidden="true">${u(lu(a.kid,a.helped?"happy":r.mood))}</span>
            <b class="cafe-name">${i.name}</b>
            <span class="cafe-table" aria-hidden="true"
              >${a.helped?u(T(Lt[r.help].pic,"cafe-gift")):""}</span
            >
          </button>`})}
      </div>
      <div class="cafe-counter" role="group" aria-label="The café counter">
        ${e.counter.map(a=>n`<button
              class="cafe-item ${e.held===a?"held":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-pressed="${e.held===a?"true":"false"}"
              aria-label="${Lt[a].name}"
            >
              ${u(T(Lt[a].pic,"lg"))}<span>${Lt[a].name}</span>
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(!Lt[a]||!e.counter.includes(a)))return e.held=e.held===a?null:a,"say"},give(e,t,a){let o=e.guests[+a];if(!o||o.helped)return;if(!e.held)return t.sayNow="First pick something from the counter.","step";let r=Ut[o.need],i=Vo(o.kid).name;return e.held!==r.help?(t.wrongId=+a,t.wrongSay=`${i} ${r.hint}. A ${Lt[e.held].name} does not help with that.`,e.held=null,"wrong"):(o.helped=!0,e.counter=e.counter.filter(s=>s!==e.held),e.held=null,t.sayNow=`${i}: “${r.thanks}”`,e.guests.every(s=>s.helped)?"right":"step")}},drop(e,t,a,o){if(!(!/^g\d$/.test(o)||!e.counter.includes(a)))return e.held=a,this.act.give(e,t,o.slice(1))},praise:()=>"Everyone at the café feels better. You noticed what each friend needed."};var Ie="#2e3a3f",ft={apple:{pic:"apple",one:"apple",many:"apples"},banana:{pic:"banana",one:"banana",many:"bananas"},pizza:{pic:"🍕",one:"pizza",many:"pizzas"},cookie:{pic:"cookie",one:"cookie",many:"cookies"},egg:{pic:"egg",one:"egg",many:"eggs"},toast:{pic:"toast",one:"toast",many:"toasts"},carrot:{pic:"carrot",one:"carrot",many:"carrots"},juice:{pic:"juice",one:"juice",many:"juices"},strawberry:{pic:"strawberry",one:"strawberry",many:"strawberries"},cheese:{pic:"cheese",one:"cheese",many:"cheeses"}},Dd={want:{text:"I want",pic:"🙋"},and:{text:"and",pic:"➕"}},qr=e=>S.find(t=>t.id===e),cu=(e,t)=>B(qr(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),ua=e=>{var t,a;return((t=Dd[e])==null?void 0:t.text)||(/^\d$/.test(e)?e:((a=ft[e])==null?void 0:a.one)||e)},Rd=(e,t)=>{var a,o;return/^\d$/.test(e)?Da(+e,t):T(((a=Dd[e])==null?void 0:a.pic)||((o=ft[e])==null?void 0:o.pic),t)},pu=e=>e.map((t,a)=>ft[t]&&+e[a-1]>1?ft[t].many:ua(t)).join(" "),Fo=({food:e,n:t})=>t===1?`1 ${ft[e].one}`:`${t} ${ft[e].many}`;function xs(e){if(e[0]!=="want")return null;let t=[],a=null;for(let o of e.slice(1))/^\d$/.test(o)?a=+o:ft[o]&&(t.push({food:o,n:a||1}),a=null);return t}var Qd=(e,t)=>["want",...e.flatMap((a,o)=>[...o?["and"]:[],...t?[String(a.n)]:[],a.food])],ys=(e,t)=>e.length===t.length&&e.every(a=>t.some(o=>o.food===a.food&&o.n===a.n)),hu=`<svg viewBox="0 0 120 130" aria-hidden="true" class="chef-robot"><rect x="57" y="2" width="6" height="14" fill="${Ie}"/><circle cx="60" cy="4" r="5" fill="#e2675b" stroke="${Ie}" stroke-width="2"/><rect x="24" y="16" width="72" height="50" rx="14" fill="#cfe3ef" stroke="${Ie}" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#fff" stroke="${Ie}" stroke-width="2.5"/><circle cx="74" cy="40" r="8" fill="#fff" stroke="${Ie}" stroke-width="2.5"/><circle cx="46" cy="41" r="3.5" fill="${Ie}"/><circle cx="74" cy="41" r="3.5" fill="${Ie}"/><rect x="46" y="54" width="28" height="5" rx="2.5" fill="${Ie}"/><path d="M30 18Q34 0 60 4Q86 0 90 18Z" fill="#fff" stroke="${Ie}" stroke-width="3"/><rect x="30" y="68" width="60" height="56" rx="10" fill="#9cc3dc" stroke="${Ie}" stroke-width="3"/><circle cx="60" cy="92" r="9" fill="#ffd76a" stroke="${Ie}" stroke-width="2.5"/></svg>`,fu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q18 8 32 10Q46 8 48 22Z" fill="#fff" stroke="${Ie}" stroke-width="3"/><rect x="16" y="22" width="32" height="24" rx="8" fill="#cfe3ef" stroke="${Ie}" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="${Ie}"/><circle cx="38" cy="33" r="3.5" fill="${Ie}"/><rect x="26" y="39" width="12" height="3" rx="1.5" fill="${Ie}"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#ffd76a" stroke="${Ie}" stroke-width="2.5"/></svg>`,Yd={id:"robochef",icon:fu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*61),d=N(t.child),p=ft[s]?s:"apple",h=[p,...l.shuffle(Object.keys(ft).filter(m=>m!==p))],c=d===2&&!t.child.calm?2:1,f=h.slice(0,c).map(m=>({food:m,n:d?1+l.int(3):1})),g=l.shuffle(h.slice(0,c+(t.child.calm?1:2)));return{target:s,step:d,guest:l.pick(S.map(m=>m.id)),order:f,cards:["want",...d?["1","2","3"]:[],...c>1?["and"]:[],...g],msg:[],made:null,served:!1}},say(e){return e.msg.length?`Your message: “${pu(e.msg)}”. Press Talk when it says the order.`:`${qr(e.guest).name} is hungry. Look at the order. Tell Robo-Chef: make the message, then press Talk.`},model(e){if(ys(xs(e.msg)||[],e.order))return"The message says the order. Press Talk.";let t=Qd(e.order,e.step),a=e.msg.findIndex((o,r)=>o!==t[r]);return a>=0?`Take out “${ua(e.msg[a])}”. Tap it in the message.`:e.msg.length<t.length?`Add “${ua(t[e.msg.length])}”.`:"The message says the order. Press Talk."},cue(e){if(e.served)return"";if(ys(xs(e.msg)||[],e.order))return'[data-act="talk"]';let t=Qd(e.order,e.step),a=e.msg.findIndex((o,r)=>o!==t[r]);return a>=0?`[data-act="unsay"][data-arg="${a}"]`:e.msg.length<t.length?`[data-act="card"][data-arg="${t[e.msg.length]}"]`:'[data-act="talk"]'},view(e,t){var o;let a=qr(e.guest);return n`<div class="chef">
      <div class="chef-counter">
        <div
          class="chef-guest"
          role="img"
          aria-label="${a.name}’s order: ${e.order.map(Fo).join(" and ")}"
        >
          <span class="chef-face" aria-hidden="true"
            >${u(cu(e.guest,e.served?"happy":t.wrongId==="talk"?"surprised":"happy"))}</span
          >
          <span class="chef-order" aria-hidden="true">
            ${e.order.map(r=>n`<span class="chef-want"
                  >${Array.from({length:r.n},()=>u(T(ft[r.food].pic,"sm")))}</span
                >`)}
          </span>
          <b>${a.name}</b>
        </div>
        <div
          class="chef-plate ${e.served?"served":""}"
          role="img"
          aria-label="${e.made?"Robo-Chef made "+(e.made.length?e.made.map(Fo).join(" and "):"nothing"):"An empty plate"}"
        >
          ${(o=e.made)==null?void 0:o.map(r=>Array.from({length:r.n},()=>u(T(ft[r.food].pic))))}
        </div>
        <button
          class="chef-talk ${t.wrongId==="talk"?"nope":""}"
          data-act="talk"
          data-drop="robot"
          aria-label="Robo-Chef. Talk: say the message"
          ${e.served?"disabled":""}
        >
          ${u(hu)}<span class="chef-talk-btn">🔊 Talk</span>
        </button>
      </div>
      <div class="chef-msg" data-drop="msg" aria-label="The message">
        ${e.msg.length?e.msg.map((r,i)=>n`<button
                  class="chef-card in"
                  data-act="unsay"
                  data-arg="${i}"
                  aria-label="${ua(r)}: tap to take it out"
                >
                  ${u(Rd(r,"sm"))}<span>${ua(r)}</span>
                </button>`):n`<i class="chef-empty">Message: put word cards here</i>`}
      </div>
      <div class="chef-cards" role="group" aria-label="Word cards">
        ${e.cards.map(r=>n`<button
              class="chef-card ${/^\d$/.test(r)?"num":""}"
              data-act="card"
              data-arg="${r}"
              data-drag="${r}"
              aria-label="${ua(r)}"
              ${e.served||e.msg.length>=8?"disabled":""}
            >
              ${u(Rd(r,"sm"))}<span>${ua(r)}</span>
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(!(e.served||!e.cards.includes(a)||e.msg.length>=8))return e.msg.push(a),e.made=null,"say"},unsay(e,t,a){if(!e.served)return e.msg.splice(+a,1),e.made=null,"say"},talk(e,t){if(e.served)return;let a=xs(e.msg),o=qr(e.guest).name;return a?(e.made=a,ys(a,e.order)?(e.served=!0,t.sayNow=`Robo-Chef made ${e.order.map(Fo).join(" and ")}. ${o} says: “Thank you!”`,"right"):(t.wrongId="talk",t.wrongSay=a.length?`Robo-Chef made ${a.map(Fo).join(" and ")}. ${o} says: “I wanted ${e.order.map(Fo).join(" and ")}.”`:"Beep? Want what? Add a food card.","wrong")):(e.made=null,t.wrongId="talk",t.wrongSay=e.msg.length?"Beep? Robo-Chef waits for “I want” at the start.":"Beep? The message is empty. Add word cards.","wrong")}},drop(e,t,a,o){if(o==="msg"||o==="robot")return this.act.card(e,t,a)},linger:()=>900,praise:()=>"Robo-Chef did what your message said. Clear message, happy friend!"};var Pe="#2e3a3f",he={face:{place:"face",name:"hot face",pic:"🥵",calm:"😌",tool:"water",toolName:"cool water"},fists:{place:"hands",name:"tight fists",pic:"✊",calm:"🖐️",tool:"stretch",toolName:"stretch fingers"},heart:{place:"chest",name:"fast heartbeat",pic:"💓",calm:"💙",tool:"breathe",toolName:"slow breaths"},tummy:{place:"tummy",name:"butterflies in the tummy",pic:"🦋",calm:"🌸",tool:"hug",toolName:"hug a teddy"},legs:{place:"legs",name:"wobbly legs",pic:"〰️",calm:"🦶",tool:"sit",toolName:"sit down"}},Vr={water:"💧",stretch:"🖐️",breathe:"🌬️",hug:"teddy-bear",sit:"chair"},Zo={face:{name:"face",x:50,y:18},chest:{name:"chest",x:50,y:41},tummy:{name:"tummy",x:50,y:57},hands:{name:"hands",x:15,y:60},legs:{name:"legs",x:50,y:84}},Go={race:{pic:"🏃",tell:["Sam lost the race. Sam feels angry.","Sam lost the race and feels angry. Where does Sam feel it?","Sam lost the race by one step. What is Sam’s body telling Sam?"],clues:["fists","face","heart","legs"]},alarm:{pic:"🚨",tell:["The fire alarm is loud. Sam feels scared.","The fire alarm rings very loudly. Sam feels scared. Where does Sam feel it?","The fire alarm starts ringing in the middle of a lesson. What is Sam’s body telling Sam?"],clues:["heart","legs","tummy","face"]},test:{pic:"📝",tell:["There is a test today. Sam feels worried.","There is a spelling test today. Sam feels worried. Where does Sam feel it?","The teacher hands out the spelling test. What is Sam’s body telling Sam?"],clues:["tummy","heart","legs","fists"]},line:{pic:"🧍",tell:["Someone pushed in the line. Sam feels cross.","Someone pushed in front of Sam in the line. Sam feels cross. Where does Sam feel it?","Someone pushed in front of Sam in the lunch line. What is Sam’s body telling Sam?"],clues:["face","fists","heart","tummy"]},party:{pic:"🎉",tell:["The party is very noisy. Sam feels too much.","The party is noisy and crowded. Sam feels it is all too much. Where does Sam feel it?","Everyone at the party is shouting and the music is loud. What is Sam’s body telling Sam?"],clues:["heart","tummy","face","legs"]}};function uu(e,t){let a=e>0?["#9fd3e8","#f6c08f","#f49a6e","#ec7756","#e2553f"][Math.min(4,e)]:"#9fd3e8",o=e>1?"M86 74Q100 66 114 74":e>0?"M88 72H112":"M86 68Q100 80 114 68";return`<svg viewBox="0 0 200 300" aria-hidden="true" class="bc-svg${t?" calm":""}"><path d="M8 296H192" stroke="${Pe}" stroke-width="3" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${Pe}" stroke-width="16" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${a}" stroke-width="10" stroke-linecap="round"/><path d="M70 290H92M108 290H130" stroke="${Pe}" stroke-width="9" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${Pe}" stroke-width="16" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${a}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="180" r="11" fill="${a}" stroke="${Pe}" stroke-width="3"/><circle cx="166" cy="180" r="11" fill="${a}" stroke="${Pe}" stroke-width="3"/><rect x="62" y="94" width="76" height="110" rx="30" fill="${a}" stroke="${Pe}" stroke-width="3"/><rect x="92" y="84" width="16" height="14" fill="${a}" stroke="${Pe}" stroke-width="3"/><circle cx="100" cy="54" r="36" fill="${a}" stroke="${Pe}" stroke-width="3"/><path d="M66 44Q70 14 100 16Q130 14 134 44Q118 30 100 32Q82 30 66 44Z" fill="#5a3b28" stroke="${Pe}" stroke-width="2"/><circle cx="87" cy="54" r="4.5" fill="${Pe}"/><circle cx="113" cy="54" r="4.5" fill="${Pe}"/><path d="${o}" fill="none" stroke="${Pe}" stroke-width="3" stroke-linecap="round"/></svg>`}var gu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="32" cy="14" r="9" fill="#f49a6e" stroke="${Pe}" stroke-width="3"/><rect x="21" y="25" width="22" height="22" rx="8" fill="#9fd3e8" stroke="${Pe}" stroke-width="3"/><path d="M27 47L26 60M37 47L38 60" stroke="${Pe}" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 33 28 32 28 30C28 28 30 27 32 29C34 27 36 28 36 30C36 32 32 33 32 36Z" fill="#e2675b"/></svg>`,qd={id:"bodyclues",icon:gu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*71),d=N(t.child),p=Go[s]?s:"race",h=Go[p].clues.slice(0,t.child.calm?2:2+d),c=l.pick(Object.keys(Vr).filter(f=>!h.some(g=>he[g].tool===f)));return{target:s,step:d,ev:p,clues:h,tray:l.shuffle([...h]),placed:[],calmed:[],tools:l.shuffle([...h.map(f=>he[f].tool),c]),held:null}},say(e){let t=Go[e.ev].tell[e.step]||Go[e.ev].tell[0];return e.placed.length<e.clues.length?e.held?`Where does Sam feel the ${he[e.held].name}?`:`${t} Put each body clue where Sam feels it.`:e.held?`Which clue does ${ks(e.held)} help?`:"Now help Sam cool down. Give each clue something that calms it."},model(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return`The ${he[t].name} goes on the ${Zo[he[t].place].name}.`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?`${Fr(he[a].toolName)} helps the ${he[a].name}.`:"Sam feels calm."},cue(e){let t=e.clues.find(o=>!e.placed.includes(o));if(t)return e.held===t?`[data-act="place"][data-arg="${he[t].place}"]`:`[data-act="clue"][data-arg="${t}"]`;let a=e.clues.find(o=>!e.calmed.includes(o));return a?e.held===he[a].tool?`[data-act="place"][data-arg="${he[a].place}"]`:`[data-act="tool"][data-arg="${he[a].tool}"]`:""},view(e,t){let a=Go[e.ev],o=e.placed.length-e.calmed.length,r=e.placed.length<e.clues.length,i=s=>e.clues.find(l=>he[l].place===s&&e.placed.includes(l));return n`<div class="bc">
      <p class="bc-story">${u(T(a.pic,"sm"))}<span>${a.tell[e.step]||a.tell[0]}</span></p>
      <div class="bc-main">
        <div class="bc-body ${e.calmed.length===e.clues.length?"all-calm":""}">
          ${u(uu(o,e.calmed.length===e.clues.length))}
          ${Object.entries(Zo).map(([s,l])=>{let d=i(s),p=d&&e.calmed.includes(d);return n`<button
              class="bc-place ${d?"has":""} ${p?"cool":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              style="left:${l.x}%;top:${l.y}%"
              data-act="place"
              data-arg="${s}"
              data-drop="p-${s}"
              aria-label="Sam’s ${l.name}${d?": "+he[d].name+(p?", calm now":""):""}"
            >
              ${d?u(T(p?he[d].calm:he[d].pic,"sm")):n`<span>${l.name}</span>`}
            </button>`})}
        </div>
        <div class="bc-tray" role="group" aria-label="${r?"Body clues":"Calming ideas"}">
          ${r?e.tray.map(s=>n`<button
                    ${ie(e.placed.includes(s),"card")}
                    class="bc-chip ${e.held===s?"held":""}"
                    data-act="clue"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${u(T(he[s].pic))}<span>${he[s].name}</span> ${fe(e.placed.includes(s))}
                  </button>`):e.tools.map(s=>n`<button
                    class="bc-chip tool ${e.held===s?"held":""}"
                    data-act="tool"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${u(T(Vr[s]))}<span>${ks(s)}</span>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{clue(e,t,a){if(!(!e.clues.includes(a)||e.placed.includes(a)))return e.held=e.held===a?null:a,"say"},tool(e,t,a){if(!(e.placed.length<e.clues.length||!Vr[a]))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(!e.held)return t.sayNow=e.placed.length<e.clues.length?"First pick a body clue.":"First pick a calming idea.","step";if(he[e.held]){let r=he[e.held];return r.place!==a?(t.wrongId=a,t.wrongSay=`The ${r.name} is not on the ${Zo[a].name}. Where would Sam feel it?`,e.held=null,"wrong"):(e.placed.push(e.held),t.sayNow=`${Fr(r.name)}: on the ${Zo[a].name}.`,e.held=null,"step")}let o=e.clues.find(r=>he[r].place===a&&e.placed.includes(r)&&!e.calmed.includes(r));return!o||he[o].tool!==e.held?(t.wrongId=a,t.wrongSay=o?`${Fr(ks(e.held))} is for another clue. What helps the ${he[o].name}?`:`There is no clue on the ${Zo[a].name} to calm.`,e.held=null,"wrong"):(e.calmed.push(o),e.held=null,t.sayNow=`${Fr(he[o].toolName)}. The ${he[o].name} calms down.`,e.calmed.length===e.clues.length?"right":"step")}},drop(e,t,a,o){if(o.startsWith("p-")){if(he[a]&&e.placed.length<e.clues.length&&!e.placed.includes(a))e.held=a;else if(Vr[a]&&e.placed.length===e.clues.length)e.held=a;else return;return this.act.place(e,t,o.slice(2))}},praise:()=>"Sam’s body feels calm again. You found the clues and helped them cool down."};function ks(e){var t;return((t=Object.values(he).find(a=>a.tool===e))==null?void 0:t.toolName)||e}function Fr(e){return e[0].toUpperCase()+e.slice(1)}var _t="#2e3a3f",$s=[["strawberry","strawberry","strawberries"],["cookie","cookie","cookies"],["🍇","grape","grapes"],["apple","apple","apples"],["🧁","cupcake","cupcakes"],["banana","banana","bananas"]],Xt=e=>S.find(t=>t.id===e),mu=(e,t)=>B(Xt(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Kt=e=>e.reduce((t,a)=>t+a,0),bu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="44" rx="28" ry="12" fill="#e2675b" stroke="${_t}" stroke-width="3"/><ellipse cx="18" cy="42" rx="9" ry="4" fill="#fff" stroke="${_t}" stroke-width="2"/><ellipse cx="46" cy="42" rx="9" ry="4" fill="#fff" stroke="${_t}" stroke-width="2"/><circle cx="16" cy="38" r="3.5" fill="#d94b4b" stroke="${_t}" stroke-width="1.5"/><circle cx="21" cy="38" r="3.5" fill="#d94b4b" stroke="${_t}" stroke-width="1.5"/><circle cx="43" cy="38" r="3.5" fill="#d94b4b" stroke="${_t}" stroke-width="1.5"/><circle cx="48" cy="38" r="3.5" fill="#d94b4b" stroke="${_t}" stroke-width="1.5"/><path d="M26 10H38L36 24H28Z" fill="#ffd76a" stroke="${_t}" stroke-width="2.5"/></svg>`;function wu(e,t,a,o){let r=[],i=t===0||a?2:t===1?3:4;for(let l=2;l<=i;l++){let d=e%l;(t<2?d===0:d>0)&&r.push(l)}let s=r.length?o.pick(r):2;return t<2&&(e-=e%s),{total:e,people:s,each:Math.floor(e/s),left:e%s}}var Vd={id:"fairshare",icon:bu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*73),d=N(t.child),p=wu(Math.max(2,+s||6),d,t.child.calm,l),h=$s[(o+r%$s.length)%$s.length];return{target:s,step:d,...p,treat:h,who:l.shuffle(S.map(c=>c.id)).slice(0,p.people),plates:Array(p.people).fill(0),birds:0,eaten:!1}},say(e){let t=e.total-Kt(e.plates)-e.birds,a=e.treat[2];return Kt(e.plates)?`${t} left in the basket. Then ring the bell to eat.`:e.step===2?`Share the ${e.total} ${a} fairly: tap a friend to give them one. Any left over go to the birds. Then ring the bell.`:`Share the ${e.total} ${a} fairly: tap a friend to give them one. Then ring the bell.`},model(e){let t=e.total-Kt(e.plates)-e.birds,a=e.plates.findIndex(r=>r>e.each);if(a>=0)return`${Xt(e.who[a]).name} has too many. Put one back.`;let o=e.plates.findIndex(r=>r<e.each);return o>=0&&t>0?`Give ${Xt(e.who[o]).name} one more.`:t>0?`Everyone has ${e.each}. The ${t} left over go to the birds.`:`Everyone has ${e.each}. Ring the bell!`},cue(e){if(e.eaten)return"";let t=e.total-Kt(e.plates)-e.birds,a=e.plates.findIndex(r=>r>e.each);if(a>=0)return`[data-act="back"][data-arg="${a}"]`;let o=e.plates.reduce((r,i,s)=>i<e.plates[r]?s:r,0);return e.plates[o]<e.each&&t>0?`[data-act="give"][data-arg="${o}"]`:e.birds>e.left?'[data-act="unbird"]':t>0?'[data-act="bird"]':'[data-act="bell"]'},view(e,t){let a=e.total-Kt(e.plates)-e.birds,[o,r,i]=e.treat;return n`<div class="share">
      <div class="share-top">
        <div
          class="share-basket"
          data-drop="basket"
          role="img"
          aria-label="Basket: ${a} ${(l=>l===1?r:i)(a)}"
        >
          <span class="share-treats">
            ${Array.from({length:a},(l,d)=>u(`<span class="share-treat" data-drag="b${d}">${T(o,"sm")}</span>`))}
          </span>
          <b>Basket: ${a}</b>
        </div>
        ${e.step===2?n`<div class="share-birds ${t.wrongId==="birds"?"nope":""}" data-drop="birds">
              <button
                class="share-feed"
                data-act="bird"
                aria-label="The birds have ${e.birds}. Tap to give them one left over."
                ${e.eaten?"disabled":""}
              >
                ${u(T("🐦","sm"))}<b>Birds: ${e.birds}</b>
              </button>
              <span class="share-row">
                ${Array.from({length:e.birds},()=>n`<button class="share-on" data-act="unbird" aria-label="Take one back from the birds">
                      ${u(T(o,"sm"))}
                    </button>`)}
              </span>
            </div>`:""}
        <button
          class="share-bell ${t.wrongId==="bell"?"nope":""}"
          data-act="bell"
          aria-label="Ring the bell to eat"
          ${e.eaten?"disabled":""}
        >
          <span aria-hidden="true">🔔</span><b>Eat!</b>
        </button>
      </div>
      <div class="share-blanket">
        ${e.who.map((l,d)=>n`<div class="share-seat ${t.wrongId===d?"nope":""}">
              <button
                class="share-who"
                data-act="give"
                data-arg="${d}"
                aria-label="Give ${Xt(l).name} one more. ${Xt(l).name} has ${e.plates[d]}."
                ${e.eaten?"disabled":""}
              >
                <span class="share-face" aria-hidden="true"
                  >${u(mu(l,e.eaten?"happy":t.wrongId===d?"sad":"happy"))}</span
                >
                <b>${Xt(l).name}: ${e.plates[d]}</b>
                <span class="share-plus" aria-hidden="true">+1</span>
              </button>
              <div class="share-dish" data-drop="p${d}">
                <span class="share-plate ${e.eaten?"eaten":""}" aria-hidden="true"></span>
                <span class="share-pile">
                  ${Array.from({length:e.eaten?0:e.plates[d]},()=>n`<button
                        class="share-on"
                        data-act="back"
                        data-arg="${d}"
                        aria-label="Put one of ${Xt(l).name}’s ${i} back in the basket"
                      >
                        ${u(T(o,"sm"))}
                      </button>`)}
                </span>
              </div>
            </div>`)}
      </div>
    </div>`},act:{give(e,t,a){if(!(e.eaten||e.plates[+a]===void 0))return e.total-Kt(e.plates)-e.birds<=0?(t.sayNow="The basket is empty.","step"):(e.plates[+a]++,"step")},back(e,t,a){if(!(e.eaten||!e.plates[+a]))return e.plates[+a]--,"step"},bird(e,t){if(!(e.eaten||e.step!==2))return e.total-Kt(e.plates)-e.birds<=0?(t.sayNow="The basket is empty.","step"):(e.birds++,"step")},unbird(e){if(!(e.eaten||!e.birds))return e.birds--,"step"},bell(e,t){if(e.eaten)return;let a=e.total-Kt(e.plates)-e.birds,o=Math.min(...e.plates),r=Math.max(...e.plates);if(o!==r){let i=e.plates.indexOf(o);return t.wrongId=i,t.wrongSay=`${Xt(e.who[i]).name} says: “I only have ${o}. That is not fair!”`,"wrong"}return a>=e.people?(t.wrongId="bell",t.wrongSay=`There are still ${a} in the basket. Everyone can have more.`,"wrong"):a>0?(t.wrongId="bell",t.wrongSay=e.step===2?`${a} left in the basket. That is not enough for one more each. Give them to the birds.`:`${a} left in the basket.`,"wrong"):e.birds>=e.people?(t.wrongId="birds",t.wrongSay=`The birds have ${e.birds}. That is enough for one more each. Share them with the friends.`,"wrong"):(e.eaten=!0,t.sayNow=`${e.each} each${e.birds?`, and ${e.birds} for the birds`:""}. Fair! Yum!`,"right")}},drop(e,t,a,o){if(/^b\d+$/.test(a)){if(/^p\d$/.test(o))return this.act.give(e,t,o.slice(1));if(o==="birds")return this.act.bird(e,t)}},praise:e=>`${e.total} ${e.treat[2]} shared by ${e.people}: ${e.each} each${e.left?`, ${e.left} for the birds`:""}.`};var re="#2e3a3f",Ts={red:"#e2675b",blue:"#5b8fd9",green:"#6cbf6a",purple:"#9b6bd1",grey:"#b9c2c8"},Gd=["","one","two","three"],Fe={colour:{values:["red","blue","green","purple"],say:e=>`a ${e} body`},eyes:{values:["1","2","3"],say:e=>e==="1"?"one eye":`${Gd[e]} eyes`},legs:{values:["short","long"],say:e=>`${e} legs`},horns:{values:["none","horns"],say:e=>e==="none"?"no horns":"horns"},mouth:{values:["smile","teeth"],say:e=>e==="smile"?"a big smile":"sharp teeth"},hat:{values:["none","hat"],say:e=>e==="none"?"no hat":"a hat"}},vs={colour:"Colour",eyes:"Eyes",legs:"Legs",horns:"Horns",mouth:"Mouth",hat:"Hat"},Fd=(e,t)=>e==="colour"?t:e==="eyes"?Gd[t]:t==="none"?`no ${e}`:e==="hat"?"hat":t;function Zd(e){let t=e.colour,a=Object.entries(e).filter(([r])=>r!=="colour").map(([r,i])=>Fe[r].say(i)),o=a.length>1?`${a.slice(0,-1).join(", ")} and ${a.at(-1)}`:a[0];return`Make a ${t?t+" ":""}monster${o?" with "+o:""}.`}function xu(e,t=""){let o=184-(e.legs==="long"?52:22)-46,r=Ts[e.colour]||Ts.grey,i=+e.eyes||2,s=i===1?[100]:i===2?[82,118]:[72,100,128],l=o-46*.84;return`<svg viewBox="0 0 200 200" aria-hidden="true" class="monster ${t}"><path d="M10 192H190" stroke="${re}" stroke-width="3" stroke-linecap="round"/>${e.horns==="horns"?`<path d="M64 ${l+8}L58 ${l-26}L80 ${l+2}Z" fill="#f4e3b5" stroke="${re}" stroke-width="3" stroke-linejoin="round"/><path d="M136 ${l+8}L142 ${l-26}L120 ${l+2}Z" fill="#f4e3b5" stroke="${re}" stroke-width="3" stroke-linejoin="round"/>`:""}<rect x="76" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${r}" stroke="${re}" stroke-width="3"/><rect x="108" y="${o+30}" width="16" height="${190-o-34}" rx="7" fill="${r}" stroke="${re}" stroke-width="3"/><ellipse cx="80" cy="186" rx="15" ry="6" fill="${r}" stroke="${re}" stroke-width="3"/><ellipse cx="120" cy="186" rx="15" ry="6" fill="${r}" stroke="${re}" stroke-width="3"/><path d="M48 ${o+4}Q26 ${o+14} 30 ${o+34}" fill="none" stroke="${re}" stroke-width="12" stroke-linecap="round"/><path d="M48 ${o+4}Q26 ${o+14} 30 ${o+34}" fill="none" stroke="${r}" stroke-width="7" stroke-linecap="round"/><path d="M152 ${o+4}Q174 ${o+14} 170 ${o+34}" fill="none" stroke="${re}" stroke-width="12" stroke-linecap="round"/><path d="M152 ${o+4}Q174 ${o+14} 170 ${o+34}" fill="none" stroke="${r}" stroke-width="7" stroke-linecap="round"/><ellipse cx="100" cy="${o}" rx="55" ry="46" fill="${r}" stroke="${re}" stroke-width="3"/>${s.map(d=>`<circle cx="${d}" cy="${o-12}" r="11" fill="#fff" stroke="${re}" stroke-width="2.5"/><circle cx="${d+2}" cy="${o-10}" r="5" fill="${re}"/>`).join("")}${e.mouth==="teeth"?`<path d="M76 ${o+16}H124L118 ${o+26}H82Z" fill="${re}"/><path d="M80 ${o+16}L85 ${o+23}L90 ${o+16}L95 ${o+23}L100 ${o+16}L105 ${o+23}L110 ${o+16}L115 ${o+23}L120 ${o+16}Z" fill="#fff"/>`:`<path d="M76 ${o+14}Q100 ${o+34} 124 ${o+14}" fill="#fff" stroke="${re}" stroke-width="3" stroke-linejoin="round"/>`}${e.hat==="hat"?`<rect x="78" y="${o-52}" width="44" height="8" rx="3" fill="#2b2b3a" stroke="${re}" stroke-width="2"/><rect x="86" y="${o-80}" width="28" height="30" rx="3" fill="#2b2b3a" stroke="${re}" stroke-width="2"/><rect x="86" y="${o-60}" width="28" height="6" fill="#e2675b"/>`:""}</svg>`}function yu(e,t){if(e==="colour")return Ya(Ts[t],"sm");if(e==="eyes")return Da(+t,"sm");let a={"legs:short":`<path d="M14 14V30M26 14V30" stroke="${re}" stroke-width="5" stroke-linecap="round"/>`,"legs:long":`<path d="M14 4V36M26 4V36" stroke="${re}" stroke-width="5" stroke-linecap="round"/>`,"horns:horns":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${re}" stroke-width="2.5" stroke-linejoin="round"/>`,"horns:none":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${re}" stroke-width="2" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`,"mouth:smile":`<path d="M8 16Q20 34 32 16Z" fill="#fff" stroke="${re}" stroke-width="2.5"/>`,"mouth:teeth":`<path d="M6 14H34L30 26H10Z" fill="${re}"/><path d="M9 14L12 20L15 14L18 20L21 14L24 20L27 14L30 20L33 14Z" fill="#fff"/>`,"hat:hat":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a"/><rect x="12" y="22" width="16" height="4" fill="#e2675b"/>',"hat:none":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a" opacity=".45"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>'};return Zt(a[`${e}:${t}`]||"","sm")}var ku=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 20L16 6L26 16ZM46 20L48 6L38 16Z" fill="#f4e3b5" stroke="${re}" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="17" fill="#6cbf6a" stroke="${re}" stroke-width="3"/><circle cx="24" cy="28" r="5" fill="#fff" stroke="${re}" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fff" stroke="${re}" stroke-width="2"/><circle cx="40" cy="28" r="5" fill="#fff" stroke="${re}" stroke-width="2"/><path d="M24 38Q32 45 40 38" fill="none" stroke="${re}" stroke-width="2.5"/><path d="M26 48V58M38 48V58" stroke="${re}" stroke-width="5" stroke-linecap="round"/></svg>`,Ud={id:"monster",icon:ku,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*79),d=N(t.child),p=t.child.calm?1:d+1,h=Fe[s]?s:"eyes",c=[h,...l.shuffle(Object.keys(Fe).filter(b=>b!==h))].slice(0,p);d===2&&p===3&&!c.some(b=>b==="horns"||b==="hat")&&(c[2]=l.pick(["horns","hat"]));let f={},g={};for(let b of Object.keys(Fe))g[b]=b==="colour"?"grey":l.pick(Fe[b].values);for(let b of c){let M=d===2&&(b==="horns"||b==="hat")?"none":l.pick(Fe[b].values.filter(L=>L!==g[b]));f[b]=M,g[b]===M&&(g[b]=Fe[b].values.find(L=>L!==M))}let m=l.pick(Object.keys(Fe).filter(b=>!c.includes(b)));return{target:s,order:f,monster:g,groups:[...Object.keys(Fe).filter(b=>c.includes(b)||b===m)],awake:!1,complaint:""}},say:e=>`${Zd(e.order)} Then wake it up.`,model(e){let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`The order says ${Fe[t].say(e.order[t])}. Change the ${vs[t].toLowerCase()}.`:"It matches the order. Wake it up!"},cue(e){if(e.awake)return"";let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`[data-act="part"][data-arg="${t}:${e.order[t]}"]`:'[data-act="wake"]'},view(e,t){return n`<div class="mon">
      <p class="mon-order"><span class="mon-order-tag" aria-hidden="true">📋</span>${Zd(e.order)}</p>
      <div class="mon-main">
        <div
          class="mon-stage ${e.awake?"awake":""} ${t.wrongId==="wake"?"nope":""}"
          data-drop="monster"
        >
          ${u(xu(e.monster,e.awake?"dance":"asleep"))}
          ${e.complaint?n`<p class="mon-says" role="status">${e.complaint}</p>`:""}
          <button class="big-btn go mon-wake" data-act="wake" ${e.awake?"disabled":""}>
            ⚡ Wake up!
          </button>
        </div>
        <div class="mon-parts" role="group" aria-label="Monster parts">
          ${e.groups.map(a=>n`<div class="mon-group">
                <b>${vs[a]}</b>
                ${Fe[a].values.map(o=>n`<button
                      class="mon-part ${e.monster[a]===o?"on":""}"
                      data-act="part"
                      data-arg="${a}:${o}"
                      data-drag="${a}:${o}"
                      aria-pressed="${e.monster[a]===o?"true":"false"}"
                      aria-label="${vs[a]}: ${Fd(a,o)}"
                      ${e.awake?"disabled":""}
                    >
                      ${u(yu(a,o))}<span>${Fd(a,o)}</span>
                    </button>`)}
              </div>`)}
        </div>
      </div>
    </div>`},act:{part(e,t,a){var i;let[o,r]=String(a).split(":");if(!(e.awake||!((i=Fe[o])!=null&&i.values.includes(r))))return e.monster[o]=r,e.complaint="","step"},wake(e,t){if(e.awake)return;let a=Object.keys(e.order).find(o=>e.monster[o]!==e.order[o]);return a?(t.wrongId="wake",e.complaint=`Yawn… The order says ${Fe[a].say(e.order[a])}. I have ${Fe[a].say(e.monster[a])}.`,t.wrongSay=e.complaint,"wrong"):(e.awake=!0,e.complaint="ROAR! Just like the order!",t.sayNow="ROAR! Just like the order!","right")}},drop(e,t,a,o){if(o==="monster")return this.act.part(e,t,a)},linger:()=>800,praise:()=>"Your monster matches every word of the order."};var Oe="#2e3a3f",Ss={cat:"🐱",hat:"hat",bat:"🦇",mat:"mat",sun:"sun",bun:"bun",run:"🏃",cup:"cup",star:"star",car:"car",jar:"jar",moon:"moon",tree:"tree",cake:"cake",rake:"rake",snake:"🐍",ball:"ball",sock:"sock",goat:"🐐",boat:"boat",coat:"coat",bee:"🐝",key:"key",frog:"🐸",log:"log",dog:"🐶",rock:"rock",clock:"clock",ring:"ring",king:"👑",sing:"🎤",spoon:"spoon",balloon:"balloon",bed:"🛏️",red:"🟥",sled:"🛷",bear:"🐻",chair:"chair",pear:"pear",hair:"💇",ear:"👂",kite:"kite",light:"💡",night:"🌙",kit:"🧰",shoe:"shoe",two:"2️⃣",glue:"glue",toe:"🦶",toast:"toast",ghost:"👻",post:"📮",house:"🏠",mouse:"🐭",horse:"🐴",sea:"🌊",ten:"🔟",boot:"boot"},_d={cat:{rhyme:["hat","bat"],other:["sun","cup"]},star:{rhyme:["car","jar"],other:["moon","tree"]},cake:{rhyme:["rake","snake"],other:["ball","sock"]},goat:{rhyme:["boat","coat"],other:["bee","key"]},frog:{rhyme:["log","dog"],other:["hat","sun"]},bee:{rhyme:["tree","key"],other:["car","boat"]},hat:{rhyme:["cat","mat","bat"],other:["sun","cup"]},sun:{rhyme:["bun","run"],other:["sock","bed"]},sock:{rhyme:["rock","clock"],other:["cake","star"]},ring:{rhyme:["king","sing"],other:["sun","boat"]},moon:{rhyme:["spoon","balloon"],other:["bee","cat"]},bed:{rhyme:["red","sled"],other:["cake","log"]},bear:{rhyme:["chair","pear","hair"],other:["ear","bee"],look:"ear"},kite:{rhyme:["light","night"],other:["kit","key"],look:"kit"},shoe:{rhyme:["two","glue"],other:["toe","star"],look:"toe"},toast:{rhyme:["ghost","post"],other:["boot","frog"]},house:{rhyme:["mouse"],other:["horse","cake"],look:"horse"},tree:{rhyme:["key","sea"],other:["bed","ten"]}},Kd=`<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${Oe}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${Oe}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${Oe}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${Oe}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${Oe}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${Oe}"/><circle cx="52" cy="21" r="2" fill="${Oe}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${Oe}" stroke-width="2.5" stroke-linecap="round"/></svg>`,$u=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${Oe}" stroke-width="3"/><path d="M32 48L52 42" stroke="${Oe}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${Oe}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${Oe}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${Oe}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${Oe}"/><circle cx="39" cy="21" r="2" fill="${Oe}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${Oe}" stroke-width="2"/></svg>`;function vu(e,t,a,o){return a===t?`${e} and ${t} look alike, but they do not sound the same at the end: ${e}… ${t}.`:o?`${e} and ${t} do not rhyme. Listen to the ends: ${e}… ${t}.`:`${e}… ${t}. They do not sound the same at the end.`}var Xd={id:"frogs",icon:$u,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*83),d=_d[s]?s:"cat",p=_d[d],h=t.child.calm?p.other.slice(0,1):p.other;return{target:s,step:N(t.child),pad:d,rhyme:p.rhyme,look:p.look||"",bank:l.shuffle([...p.rhyme,...h]),on:[],sung:!1}},say(e){return e.on.length?`${[e.pad,...e.on].join(", ")}… Are there more frogs that rhyme with ${e.pad}?`:`This pad says “${e.pad}”. Which frogs rhyme with ${e.pad}? Help them hop on.`},model(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`${e.pad}, ${t}: they rhyme. Help the ${t} frog hop on.`:"All the rhyming frogs are on."},cue(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`[data-act="hop"][data-arg="${t}"]`:""},view(e,t){return n`<div class="pond ${e.sung?"sung":""}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="The big pad: ${e.pad}${e.on.length?". On it: "+e.on.join(", "):""}"
        >
          <span class="pond-word">${u(T(Ss[e.pad],"lg"))}<b>${e.pad}</b></span>
          <span class="pond-on">
            ${e.on.map(a=>n`<span class="pond-sitter"
                  >${u(Kd)}<span class="pond-tag">${u(T(Ss[a],"sm"))}${a}</span></span
                >`)}
          </span>
        </div>
      </div>
      <div class="pond-bank" role="group" aria-label="Frogs on the bank">
        ${e.bank.map(a=>n`<button
              ${ie(e.on.includes(a),"gap")}
              class="pond-frog ${t.wrongId===a?"nope":""}"
              data-act="hop"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="Frog: ${a}"
              ${e.sung?"disabled":""}
            >
              <span class="pond-bubble">${u(T(Ss[a],"sm"))}<b>${a}</b></span>
              ${u(Kd)} ${fe(e.on.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{hop(e,t,a){if(!(e.sung||e.on.includes(a)||!e.bank.includes(a)))return e.rhyme.includes(a)?(e.on.push(a),e.rhyme.every(o=>e.on.includes(o))?(e.sung=!0,t.sayNow=`${[e.pad,...e.on].join(", ")}! Ribbit!`,"right"):(t.sayNow=`${e.pad}, ${a}. Hop!`,"step")):(t.wrongId=a,t.wrongSay=vu(e.pad,a,e.look,e.step),"wrong")}},drop(e,t,a,o){if(o==="pad")return this.act.hop(e,t,a)},linger:()=>700,praise:e=>`${[e.pad,...e.rhyme].join(", ")}: they all rhyme.`};var $e="#2e3a3f",Jt={U:[0,-1,"up"],D:[0,1,"down"],L:[-1,0,"left"],R:[1,0,"right"]},Uo={a:{cols:4,rows:1,start:[0,0],plant:[3,0],rocks:[]},b:{cols:4,rows:1,start:[3,0],plant:[0,0],rocks:[]},c:{cols:1,rows:4,start:[0,3],plant:[0,0],rocks:[]},d:{cols:4,rows:1,start:[0,0],plant:[2,0],rocks:[]},e:{cols:4,rows:4,start:[0,3],plant:[3,0],rocks:[]},f:{cols:4,rows:4,start:[0,0],plant:[2,3],rocks:[[1,1]]},g:{cols:4,rows:4,start:[3,3],plant:[0,1],rocks:[[2,2]]},h:{cols:4,rows:4,start:[1,0],plant:[3,2],rocks:[[2,0]]},i:{cols:5,rows:5,start:[0,4],plant:[4,4],rocks:[[2,4],[2,3]]},j:{cols:5,rows:5,start:[0,0],plant:[4,0],rocks:[[2,0],[2,1]]},k:{cols:5,rows:5,start:[2,4],plant:[2,0],rocks:[[1,2],[2,2],[3,2]]},l:{cols:5,rows:5,start:[0,2],plant:[4,2],rocks:[[2,1],[2,2],[2,3]]}},Tu=[5,8,10],Ne=([e,t])=>`${e},${t}`;function Ms(e,t){let[a,o]=e.start,r=[[a,o]];for(let i=0;i<t.length;i++){let[s,l]=Jt[t[i]],d=[a+s,o+l];if(d[0]<0||d[1]<0||d[0]>=e.cols||d[1]>=e.rows)return{path:r,bump:i,why:"edge"};if(e.rocks.some(p=>Ne(p)===Ne(d)))return{path:r,bump:i,why:"rock"};[a,o]=d,r.push(d)}return{path:r,bump:-1}}function Jd(e,t){let a=new Map([[Ne(t),[]]]),o=[t];for(;o.length;){let r=o.shift();if(Ne(r)===Ne(e.plant))return a.get(Ne(r));for(let[i,[s,l]]of Object.entries(Jt)){let d=[r[0]+s,r[1]+l];d[0]<0||d[1]<0||d[0]>=e.cols||d[1]>=e.rows||e.rocks.some(p=>Ne(p)===Ne(d))||a.has(Ne(d))||(a.set(Ne(d),[...a.get(Ne(r)),i]),o.push(d))}}return null}var ec=(e,t="")=>{let a={U:0,R:90,D:180,L:270}[e];return`<svg viewBox="0 0 40 40" aria-hidden="true" class="bot-arrow ${t}"><g transform="rotate(${a} 20 20)"><path d="M20 5L33 20H25V35H15V20H7Z" fill="#ffd76a" stroke="${$e}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`},tc=`<g class="bot"><rect x="-.28" y="-.3" width=".56" height=".46" rx=".1" fill="#cfe3ef" stroke="${$e}" stroke-width=".04"/><circle cx="-.12" cy="-.1" r=".06" fill="${$e}"/><circle cx=".12" cy="-.1" r=".06" fill="${$e}"/><path d="M0 -.3V-.42" stroke="${$e}" stroke-width=".04"/><circle cx="0" cy="-.44" r=".05" fill="#e2675b"/><path d="M.28 -.02H.4V-.16" fill="none" stroke="${$e}" stroke-width=".05" stroke-linecap="round"/><rect x=".34" y="-.28" width=".14" height=".12" rx=".03" fill="#5b8fd9" stroke="${$e}" stroke-width=".03"/><circle cx="-.16" cy=".26" r=".1" fill="${$e}"/><circle cx=".16" cy=".26" r=".1" fill="${$e}"/><rect x="-.22" y=".14" width=".44" height=".08" fill="#9cc3dc" stroke="${$e}" stroke-width=".03"/></g>`,Su=(e,t)=>`<path d="M${e+.14} ${t+.84}Q${e+.12} ${t+.42} ${e+.42} ${t+.3}Q${e+.74} ${t+.24} ${e+.86} ${t+.6}L${e+.88} ${t+.84}Z" fill="#9aa6b2" stroke="${$e}" stroke-width=".04" stroke-linejoin="round"/>`,Mu=(e,t,a,o=0)=>`<g class="plant${a?" open":""}" style="animation-delay:${o}s"><path d="M${e+.3} ${t+.66}H${e+.7}L${e+.64} ${t+.9}H${e+.36}Z" fill="#c4613f" stroke="${$e}" stroke-width=".04"/><path d="M${e+.5} ${t+.66}V${t+.36}" stroke="#4f8a3f" stroke-width=".05"/><path d="M${e+.5} ${t+.54}Q${e+.34} ${t+.44} ${e+.3} ${t+.52}Q${e+.38} ${t+.6} ${e+.5} ${t+.54}Z" fill="#6cbf6a" stroke="${$e}" stroke-width=".02"/>${a?[0,72,144,216,288].map(r=>{let i=e+.5+.11*Math.cos(r*Math.PI/180),s=t+.28+.11*Math.sin(r*Math.PI/180);return`<circle cx="${i.toFixed(3)}" cy="${s.toFixed(3)}" r=".08" fill="#ffd76a" stroke="${$e}" stroke-width=".02"/>`}).join("")+`<circle cx="${e+.5}" cy="${t+.28}" r=".07" fill="#e2675b"/>`:`<circle cx="${e+.5}" cy="${t+.32}" r=".06" fill="#6cbf6a" stroke="${$e}" stroke-width=".02"/>`}</g>`,Lu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="6" width="52" height="52" rx="8" fill="#bfe3a8" stroke="${$e}" stroke-width="3"/><path d="M6 32H58M32 6V58" stroke="#8cc276" stroke-width="2"/><rect x="11" y="38" width="16" height="13" rx="3" fill="#cfe3ef" stroke="${$e}" stroke-width="2"/><circle cx="16" cy="43" r="1.6" fill="${$e}"/><circle cx="22" cy="43" r="1.6" fill="${$e}"/><circle cx="45" cy="18" r="6" fill="#ffd76a" stroke="${$e}" stroke-width="2"/><circle cx="45" cy="18" r="2.4" fill="#e2675b"/><path d="M27 44H40V26" fill="none" stroke="${$e}" stroke-width="2.5" stroke-dasharray="3 3"/></svg>`,zu=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ac={id:"robot",icon:Lu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=N(t.child),d=Uo[s]?s:"a";return{target:s,step:l,garden:d,plan:[],ran:null,watered:!1,max:Tu[l]||8}},say(e){return e.plan.length?`Your plan has ${e.plan.length} ${e.plan.length===1?"arrow":"arrows"}. Press Go to try it.`:"Plan the robot’s way to the plant with the arrows. Then press Go."},model(e){let t=Uo[e.garden],a=Ms(t,e.plan);if(a.bump>=0)return`Arrow ${a.bump+1} goes into ${a.why==="rock"?"a rock":"the fence"}. Take it out.`;let o=a.path.at(-1);if(Ne(o)===Ne(t.plant))return"The plan reaches the plant. Press Go!";let r=Jd(t,o);return!r||e.plan.length+r.length>e.max?"Take the last arrow out and try another way.":`Next, the robot goes ${Jt[r[0]][2]}. Add that arrow.`},cue(e){if(e.watered)return"";let t=Uo[e.garden],a=Ms(t,e.plan);if(a.bump>=0)return`[data-act="unplan"][data-arg="${a.bump}"]`;let o=a.path.at(-1);if(Ne(o)===Ne(t.plant))return'[data-act="go"]';let r=Jd(t,o);return!r||e.plan.length+r.length>e.max?`[data-act="unplan"][data-arg="${e.plan.length-1}"]`:`[data-act="add"][data-arg="${r[0]}"]`},view(e,t){var h,c;let a=Uo[e.garden],o=((h=e.ran)==null?void 0:h.path)||[a.start],r=o.at(-1),i=o.length>1&&!zu(),s=o.map(([f,g])=>`${f+.5} ${g+.5}`),l=Math.max(.4,(o.length-1)*.35),d=i?`<g><animateMotion dur="${l}s" fill="freeze" path="M${s.join("L")}"/>${tc}</g>`:`<g transform="translate(${r[0]+.5} ${r[1]+.5})">${tc}</g>`,p=Object.keys(Jt).filter(f=>e.step||(a.rows===1?"LR":"UD").includes(f));return n`<div class="bot-game">
      <div class="bot-board" style="--cols:${a.cols};--rows:${a.rows}">
        ${u(`<svg viewBox="-.05 -.05 ${a.cols+.1} ${a.rows+.1}" role="img" aria-label="The garden: ${a.cols} by ${a.rows} squares. The robot is at column ${a.start[0]+1}, row ${a.start[1]+1}; the plant at column ${a.plant[0]+1}, row ${a.plant[1]+1}${a.rocks.length?`; ${a.rocks.length} rocks`:""}.">${Array.from({length:a.cols*a.rows},(f,g)=>`<rect x="${g%a.cols}" y="${Math.floor(g/a.cols)}" width="1" height="1" fill="${(g%a.cols+Math.floor(g/a.cols))%2?"#bfe3a8":"#b2da98"}" stroke="#8cc276" stroke-width=".03"/>`).join("")}${a.rocks.map(([f,g])=>Su(f,g)).join("")}${Mu(a.plant[0],a.plant[1],e.watered,i?l:0)}${o.length>1?`<polyline points="${s.join(" ")}" fill="none" stroke="#7a5a3a" stroke-width=".06" stroke-dasharray=".12 .1" stroke-linecap="round"/>`:""}${((c=e.ran)==null?void 0:c.bump)>=0?`<text x="${r[0]+.5}" y="${r[1]+.16}" font-size=".3" text-anchor="middle">💥</text>`:""}${d}</svg>`)}
      </div>
      <div class="bot-side">
        <div class="bot-plan ${t.wrongId==="go"?"nope":""}" data-drop="plan" aria-label="The plan">
          ${e.plan.length?e.plan.map((f,g)=>{var m;return n`<button
                    class="bot-card in ${((m=e.ran)==null?void 0:m.bump)===g?"bumped":""}"
                    data-act="unplan"
                    data-arg="${g}"
                    aria-label="Arrow ${g+1}: ${Jt[f][2]}. Tap to take it out."
                  >
                    ${u(ec(f))}
                  </button>`}):n`<i class="bot-empty">Plan: put arrows here</i>`}
        </div>
        <div class="bot-cards" role="group" aria-label="Arrows">
          ${p.map(f=>n`<button
                class="bot-card"
                data-act="add"
                data-arg="${f}"
                data-drag="${f}"
                aria-label="${Jt[f][2]}"
                ${e.watered||e.plan.length>=e.max?"disabled":""}
              >
                ${u(ec(f))}<span>${Jt[f][2]}</span>
              </button>`)}
        </div>
        <button class="big-btn go bot-go" data-act="go" ${e.watered?"disabled":""}>▶ Go</button>
      </div>
    </div>`},act:{add(e,t,a){if(!(e.watered||!Jt[a]||e.plan.length>=e.max))return e.plan.push(a),e.ran=null,"step"},unplan(e,t,a){if(!(e.watered||e.plan[+a]===void 0))return e.plan.splice(+a,1),e.ran=null,"step"},go(e,t){if(e.watered)return;let a=Uo[e.garden];if(!e.plan.length)return t.sayNow="Put some arrows in the plan first.","step";let o=Ms(a,e.plan);if(e.ran=o,o.bump>=0)return t.wrongId="go",t.wrongSay=`Bump! Arrow ${o.bump+1} goes into ${o.why==="rock"?"a rock":"the fence"}.`,"wrong";let r=o.path.at(-1);if(Ne(r)!==Ne(a.plant)){let i=Math.abs(r[0]-a.plant[0])+Math.abs(r[1]-a.plant[1]);return t.wrongId="go",t.wrongSay=`The robot stopped ${i} ${i===1?"square":"squares"} away from the plant. Change the plan.`,"wrong"}return e.watered=!0,t.sayNow="Splash! The plant flowers.","right"}},drop(e,t,a,o){if(o==="plan")return this.act.add(e,t,a)},linger:e=>{var t;return Math.round(Math.max(.4,((((t=e.ran)==null?void 0:t.path.length)||1)-1)*.35)*1e3)+300},praise:e=>`The robot followed your plan of ${e.plan.length} arrows to the plant.`};var oc="#2e3a3f",Ga={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#5b8fd9",shape:"triangle"},yellow:{fill:"#f4c430",shape:"star"},green:{fill:"#6cbf6a",shape:"square"}},ju={circle:'<circle cx="20" cy="20" r="7" fill="#fff" opacity=".85"/>',triangle:'<path d="M20 11L29 27H11Z" fill="#fff" opacity=".85"/>',star:'<path d="M20 10L22.6 17H30L24 21.4L26.2 29L20 24.6L13.8 29L16 21.4L10 17H17.4Z" fill="#fff" opacity=".85"/>',square:'<rect x="13" y="13" width="14" height="14" fill="#fff" opacity=".85"/>'},Ls=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="glass"><rect x="1" y="1" width="38" height="38" fill="${e?Ga[e].fill:"#e9f1f5"}"/>${e?ju[Ga[e].shape]:""}</svg>`;function rc(e,t,a){let o=a.length,r=(s,l)=>{switch(e){case"stripes":return s%o;case"checks":return(s+l)%Math.min(2,o);case"diagonal":return(l-s+t*o)%o;case"frame":return Math.min(s,l,t-1-s,t-1-l)%o;case"cross":return s===l||s+l===t-1?0:1+(s+l)%Math.max(1,o-1);default:return(s*t+l)%o}},i=Array.from({length:t*t},(s,l)=>a[r(Math.floor(l/t),l%t)%o]);return new Set(i).size>1?i:rc("checks",t,a)}var Au=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M10 58V24Q10 6 32 6Q54 6 54 24V58Z" fill="#fff" stroke="${oc}" stroke-width="3"/><rect x="14" y="24" width="17" height="15" fill="#e2675b"/><rect x="33" y="24" width="17" height="15" fill="#5b8fd9"/><rect x="14" y="41" width="17" height="15" fill="#f4c430"/><rect x="33" y="41" width="17" height="15" fill="#6cbf6a"/><path d="M32 6V58M10 40H54M10 24H54" stroke="${oc}" stroke-width="3"/></svg>`,ic={id:"mosaic",icon:Au,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*89),p=(t.child.calm?0:N(t.child))+2,h=l.shuffle(Object.keys(Ga)).slice(0,p===2?2:p===3?3:4),c=rc(s,p,h);return{target:s,n:p,want:c,pots:l.shuffle([...new Set(c)]),glass:Array(p*p).fill(null),held:null,bad:[],lit:!1}},say(e){return e.held?`Paint the squares that are ${e.held} on the card.`:e.glass.some(Boolean)?"Copy the card. When the window matches, let the sun in.":"Copy the card into the window: pick a paint, then tap a square. Then let the sun in."},model(e){let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?"The window matches the card. Let the sun in!":`Row ${Math.floor(t/e.n)+1}, square ${t%e.n+1} is ${e.want[t]} on the card.`},cue(e){if(e.lit)return"";let t=e.want.findIndex((a,o)=>e.glass[o]!==a);return t<0?'[data-act="sun"]':e.held===e.want[t]?`[data-act="paint"][data-arg="${t}"]`:`[data-act="paintpot"][data-arg="${e.want[t]}"]`},view(e,t){return n`<div class="mos ${e.lit?"lit":""}">
      <div class="mos-card" role="img" aria-label="The card: ${e.want.join(", ")}">
        <b>Copy this</b>
        <span class="mos-grid small" style="--n:${e.n}">${e.want.map(a=>u(Ls(a)))}</span>
      </div>
      <div class="mos-window">
        <span class="mos-grid big" style="--n:${e.n}">
          ${e.glass.map((a,o)=>n`<button
                class="mos-pane ${e.bad.includes(o)?"nope":""}"
                data-act="paint"
                data-arg="${o}"
                data-drop="w${o}"
                aria-label="Row ${Math.floor(o/e.n)+1}, square ${o%e.n+1}: ${a||"clear"}"
                ${e.lit?"disabled":""}
              >
                ${u(Ls(a))}
              </button>`)}
        </span>
        <span class="mos-light" aria-hidden="true">
          ${e.lit?e.glass.map(a=>u(`<i style="background:${Ga[a].fill}"></i>`)):""}
        </span>
      </div>
      <div class="mos-tools">
        <div class="mos-pots" role="group" aria-label="Paint pots">
          ${e.pots.map(a=>n`<button
                class="mos-pot ${e.held===a?"held":""}"
                data-act="paintpot"
                data-arg="${a}"
                data-drag="${a}"
                aria-pressed="${e.held===a?"true":"false"}"
                aria-label="${a} paint"
                ${e.lit?"disabled":""}
              >
                <span class="tok" aria-hidden="true">${u(Ls(a))}</span><span>${a}</span>
              </button>`)}
        </div>
        <button class="big-btn go mos-sun" data-act="sun" ${e.lit?"disabled":""}>
          ☀️ Let the sun in
        </button>
      </div>
    </div>`},act:{paintpot(e,t,a){if(!(e.lit||!Ga[a]))return e.held=e.held===a?null:a,"say"},paint(e,t,a){if(!(e.lit||e.glass[+a]===void 0))return e.held?(e.glass[+a]=e.held,e.bad=e.bad.filter(o=>o!==+a),"step"):(t.sayNow="First pick a paint pot.","step")},sun(e,t){if(e.lit)return;let a=e.glass.filter(o=>!o).length;return e.bad=e.want.map((o,r)=>e.glass[r]&&e.glass[r]!==o?r:-1).filter(o=>o>=0),a||e.bad.length?(t.wrongId="sun",t.wrongSay=e.bad.length?`${e.bad.length} ${e.bad.length===1?"square is":"squares are"} not like the card. Look again.`:`${a} ${a===1?"square is":"squares are"} still clear.`,"wrong"):(e.lit=!0,e.held=null,t.sayNow="The sun shines through your window!","right")}},drop(e,t,a,o){if(!(!/^w\d+$/.test(o)||!Ga[a]))return e.held=a,this.act.paint(e,t,o.slice(1))},linger:()=>700,praise:()=>"Your window matches the card, square by square."};var zt="#2e3a3f",Zr=`<svg viewBox="0 0 64 44" aria-hidden="true" class="snail-svg"><path d="M4 38Q4 32 12 32H52Q60 32 60 38Q60 42 54 42H10Q4 42 4 38Z" fill="#9ccf7c" stroke="${zt}" stroke-width="2.5"/><circle cx="30" cy="22" r="15" fill="#f4b183" stroke="${zt}" stroke-width="2.5"/><path d="M30 22m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4" fill="none" stroke="${zt}" stroke-width="2"/><path d="M50 33L52 18M56 33L60 20" stroke="${zt}" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="17" r="2.6" fill="${zt}"/><circle cx="60" cy="19" r="2.6" fill="${zt}"/><path d="M52 37Q55 39 58 37" fill="none" stroke="${zt}" stroke-width="1.8" stroke-linecap="round"/></svg>`,sc="🥬",Iu=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="spin-dots">${[[],[[20,20]],[[12,20],[28,20]],[[10,28],[20,12],[30,28]]][e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="6" fill="${zt}"/>`).join("")}</svg>`;function Nu(e){let t=5+e.int(30),a=21+e.int(25);return{start:t,cards:[a,100-t-a]}}var Cu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="40" width="56" height="14" rx="3" fill="#fff" stroke="${zt}" stroke-width="3"/><path d="M18 40V54M32 40V54M46 40V54" stroke="${zt}" stroke-width="2.5"/><g transform="translate(6 10) scale(.62)">${Zr.replace(/<\/?svg[^>]*>/g,"")}</g><text x="52" y="32" font-size="20" text-anchor="middle">🥬</text></svg>`,nc={id:"snail",icon:Cu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*97+String(s).length),d=N(t.child);if(d===2){let f=Nu(l);return{target:s,mode:"line",step:d,start:f.start,pos:f.start,cards:f.cards,card:0,trail:[f.start]}}let p=d===0?10:20,h=d===0||t.child.calm?2:3,c=Array.from({length:p},()=>1+l.int(h));return{target:s,mode:"board",step:d,end:p,most:h,pos:0,spins:c,turn:0,spun:0,left:0}},say(e){return e.mode==="line"?`The card says +${e.cards[e.card]}. From ${e.from??e.start}, jump by tens and step by ones, then stop where the snail lands.`:e.left?`You spun ${e.spun}. Move the snail ${e.spun===1?"one square":e.spun+" squares"}: count as you go.`:e.pos?"Spin again!":"Spin the spinner to see how far the snail goes."},model(e){if(e.mode==="line"){let o=e.from??e.start,r=o+e.cards[e.card],i=Math.floor(e.cards[e.card]/10);return`${o} + ${e.cards[e.card]}: ${i} ${i===1?"jump":"jumps"} of ten, then ${e.cards[e.card]%10} steps of one. The snail lands on ${r}.`}if(!e.left)return"Tap the spinner.";let t=Math.min(e.end,e.pos+e.left),a=Array.from({length:t-e.pos},(o,r)=>e.pos+r+1).join(", ");return`The snail is on ${e.pos||"the start"}. Count on: ${a}. It lands on ${t}.`},cue(e){if(e.mode==="line"){let t=(e.from??e.start)+e.cards[e.card];return e.pos===t?'[data-act="land"]':e.pos>t?'[data-act="hop"][data-arg="-1"]':t-e.pos>=10?'[data-act="hop"][data-arg="10"]':'[data-act="hop"][data-arg="1"]'}return e.left?`[data-act="square"][data-arg="${e.pos+1}"]`:'[data-act="spin"]'},view(e,t){if(e.mode==="line"){let r=e.from??e.start;return n`<div class="snail line">
        <div
          class="snail-card ${t.wrongId==="land"?"nope":""}"
          role="img"
          aria-label="Card: plus ${e.cards[e.card]}"
        >
          <span aria-hidden="true">🃏</span><b>+${e.cards[e.card]}</b><small>card ${e.card+1} of 2</small>
        </div>
        <div class="nl" role="img" aria-label="Number line from 0 to 100. The snail is on ${e.pos}.">
          <span class="nl-bar" aria-hidden="true"></span>
          ${Array.from({length:11},(i,s)=>u(`<span class="nl-tick" style="left:${s*10}%"><i></i><b>${s*10}</b></span>`))}
          <span class="nl-from" style="left:${r}%" aria-hidden="true"></span>
          ${e.trail.slice(1).map((i,s)=>u(`<span class="nl-jump ${Math.abs(i-e.trail[s])>=10?"ten":"one"}" style="left:${Math.min(i,e.trail[s])}%;width:${Math.abs(i-e.trail[s])}%"></span>`))}
          <span class="nl-snail" style="left:${e.pos}%">${u(Zr)}<b>${e.pos}</b></span>
          <span class="nl-food" aria-hidden="true">${sc}</span>
        </div>
        <p class="nl-sum" aria-live="polite">${r} → ${e.pos}: you went +${e.pos-r}</p>
        <div class="nl-tools">
          <button class="nl-btn" data-act="hop" data-arg="10" ${e.pos+10>100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">⤼</span></span
            >Jump +10
          </button>
          <button class="nl-btn" data-act="hop" data-arg="1" ${e.pos>=100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↷</span></span
            >Step +1
          </button>
          <button class="nl-btn back" data-act="hop" data-arg="-1" ${e.pos<=r?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↶</span></span
            >Back −1
          </button>
          <button
            class="big-btn go nl-land"
            data-act="land"
            aria-label="Stop here: the snail lands on ${e.pos}"
          >
            ${u(T("🛑","sm"))}Stop here
          </button>
        </div>
      </div>`}let a=Array.from({length:e.end/10},(r,i)=>Array.from({length:10},(s,l)=>i*10+l+1)),o=r=>e.pos===r?u(`<span class="snail-me" data-drag="snail">${Zr}</span>`):"";return n`<div class="snail board">
      <div class="snail-track" role="group" aria-label="Number track from 1 to ${e.end}">
        <span class="snail-start" data-drop="s0">
          Start ${e.pos===0?u(`<span class="snail-me" data-drag="snail">${Zr}</span>`):""}
        </span>
        ${a.map(r=>n`<div class="snail-row">
              ${r.map(i=>n`<button
                    class="snail-sq ${i<=e.pos?"been":""} ${i===e.end?"lettuce":""} ${t.wrongId===i?"nope":""}"
                    data-act="square"
                    data-arg="${i}"
                    data-drop="s${i}"
                    aria-label="${i}${e.pos===i?": the snail is here":""}${i===e.end?": the lettuce":""}"
                    ${e.left?"":"disabled"}
                  >
                    <b>${i}</b>${i===e.end&&e.pos!==i?u(`<span class="snail-food" aria-hidden="true">${sc}</span>`):""}${o(i)}
                  </button>`)}
            </div>`)}
      </div>
      <button
        class="snail-spinner ${e.left?"used":""}"
        data-act="spin"
        aria-label="${e.left?`The spinner shows ${e.spun}`:"Spin the spinner"}"
        ${e.left?"disabled":""}
      >
        <span class="spin-face" aria-hidden="true">${u(Iu(e.spun||0))}<b>${e.spun||"?"}</b></span>
        <span>${e.left?`Move ${e.left}`:"Spin"}</span>
      </button>
    </div>`},act:{spin(e){if(!(e.mode!=="board"||e.left||e.pos>=e.end))return e.spun=e.spins[e.turn%e.spins.length],e.turn++,e.left=e.spun,"say"},square(e,t,a){if(a=+a,e.mode!=="board"||!e.left)return;let o=Math.min(e.end,e.pos+e.left);if(a===e.pos+1||a===o){let r=a-e.pos;return e.pos=a,e.left-=r,e.pos>=e.end?(e.left=0,t.sayNow=`${a}! The snail reached the lettuce. Munch!`,"right"):e.left>0?(t.sayNow=`${a}…`,"step"):(e.left=0,t.sayNow=`${a}!`,"step")}return t.wrongId=a,t.wrongSay=a<=e.pos?"The snail only goes forward.":`The snail is on ${e.pos||"the start"} and moves ${e.left}: count on to ${o}, not ${a}.`,"wrong"},hop(e,t,a){if(a=+a,e.mode!=="line")return;let o=e.from??e.start;if(!(e.pos+a>100||e.pos+a<o))return e.pos+=a,a===-1?e.trail.pop():e.trail.push(e.pos),a===-1&&e.trail[e.trail.length-1]!==e.pos&&e.trail.push(e.pos),"step"},land(e,t){if(e.mode!=="line")return;let a=e.from??e.start,o=a+e.cards[e.card];return e.pos!==o?(t.wrongId="land",t.wrongSay=e.pos<o?`You went +${e.pos-a}. The card says +${e.cards[e.card]}: keep going.`:`You went +${e.pos-a}. That is too far: the card says +${e.cards[e.card]}.`,"wrong"):e.card===0?(e.card=1,e.from=e.pos,e.trail=[e.pos],t.sayNow=`${a} + ${e.cards[0]} = ${o}. Next card!`,"step"):(t.sayNow=`${a} + ${e.cards[1]} = 100. The snail reached the lettuce!`,"right")}},drop(e,t,a,o){if(!(a!=="snail"||!/^s\d+$/.test(o)))return this.act.square(e,t,o.slice(1))},linger:()=>600,praise:e=>e.mode==="line"?"Two cards, and the snail landed exactly on 100. Tens first, then ones!":`The snail counted all the way to ${e.end}.`};var lc="#2e3a3f",dc={cat:["c a t","h a t","m a t"],pan:["p a n","f a n","v a n"],hen:["h e n","p e n","t e n"],pin:["p i n","b i n","t i n"],bus:["b u s","b u g","m u g","h u g"],pen:["p i n","p a n","p e n","h e n"],ship:["sh i p","sh o p","ch o p","ch i p"],log:["l o g","d o g","d i g","p i g"],net:["n e t","n u t","h u t","h a t"],tap:["t a p _","t a p e","c a p e","c a p _"],cub:["c u b _","c u b e","t u b e","t u b _"],not:["n o t _","n o t e","n o s e","r o s e"],pail:["p ai l","n ai l","m ai l","s ai l"],coat:["c oa t","b oa t","g oa t","g oa l"]},zs={cat:"🐱",hat:"hat",mat:"mat",pan:"pan",fan:"fan",van:"🚐",hen:"🐔",pen:"pen",ten:"🔟",pin:"📌",bin:"bin",tin:"🥫",bus:"bus",bug:"🐛",mug:"mug",hug:"🫂",ship:"ship",shop:"🏪",chop:"🪓",chip:"🍟",log:"log",dog:"🐶",dig:"⛏️",pig:"🐷",net:"net",nut:"🥜",hut:"🛖",tap:"tap",tape:"tape",cape:"🦸",cap:"🧢",cub:"🐻",cube:"cube",tube:"🧴",tub:"tub",not:"🚫",note:"🎵",nose:"👃",rose:"rose",pail:"🪣",nail:"nail",mail:"✉️",sail:"sail",coat:"coat",boat:"boat",goat:"🐐",goal:"goal"},Hu=["b","c","d","f","g","h","l","m","n","p","r","s","t","w","a","e","i","o","u"],Pu=e=>e.split(" ").map(t=>t==="_"?"":t),ke=e=>e.join("");function js(e,t){let a=e.map((o,r)=>o!==t[r]?r:-1).filter(o=>o>=0);return a.length===1?a[0]:-1}var Ou=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 54L32 8L50 54Z" fill="#7c5cbf" stroke="${lc}" stroke-width="3"/><circle cx="32" cy="30" r="3" fill="#ffd166"/><circle cx="25" cy="44" r="2.5" fill="#ffd166"/><circle cx="40" cy="42" r="2.5" fill="#ffd166"/><path d="M8 54H56" stroke="${lc}" stroke-width="3" stroke-linecap="round"/></svg>`,pc={id:"wordchain",icon:Ou,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=(dc[s]||dc.cat).map(Pu),d=y(r+o*61);return{target:s,chain:l,at:0,now:[...l[0]],held:null,tiles:cc(l,0,d,t.child.calm),r:r+o}},say(e){let t=ke(e.chain[e.at+1]||[]);return t?e.held?e.held==="✕"?"Which letter goes away?":`Where does “${e.held}” go?`:`The wizard wants to make: ${t}. Which sound changes? Put the new letter in its place.`:"The spell is finished!"},model(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=js(t,a);return t[o]?a[o]?`${ke(t)} becomes ${ke(a)}: change “${t[o]}” to “${a[o]}”.`:`${ke(t)} becomes ${ke(a)}: take away the “${t[o]}”.`:`${ke(t)} becomes ${ke(a)}: add “${a[o]}” at the end.`},cue(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let o=js(t,a),r=a[o]||"✕";return e.held===r?`[data-act="slot"][data-arg="${o}"]`:`[data-act="letter"][data-arg="${r}"]`},view(e,t){let a=e.chain[e.at+1],o=!a;return n`<div class="chain">
      <div class="chain-stage">
        <div class="chain-now" role="img" aria-label="Now: ${ke(e.now)}">
          <span class="chain-pic ${e.poof?"poof":""}">${u(T(zs[ke(e.now)],"chain-big"))}</span>
          <span class="chain-wizard" aria-hidden="true">🧙</span>
        </div>
        ${o?"":n`<div class="chain-next" role="img" aria-label="Make: ${ke(a)}">
              <small>Make</small>${u(T(zs[ke(a)],"lg"))}
            </div>`}
      </div>
      <div class="chain-word" role="group" aria-label="The word: ${ke(e.now)}">
        ${e.now.map((r,i)=>n`<button
              class="chain-slot ${r?"":"empty"} ${t.wrongId===i?"nope":""} ${e.held?"ready":""}"
              data-act="slot"
              data-arg="${i}"
              data-drop="slot${i}"
              aria-label="${r?`Letter ${r}`:"Empty place at the end"}"
              ${o?"disabled":""}
            >
              ${r||"+"}
            </button>`)}
      </div>
      <div class="chain-trail" aria-label="Words so far">
        ${e.chain.slice(0,e.at+1).map(r=>n`<span>${u(T(zs[ke(r)],"sm"))}${ke(r)}</span>`)}
      </div>
      <div class="chain-tiles" role="group" aria-label="Letter tiles">
        ${e.tiles.map(r=>n`<button
              class="chain-tile ${e.held===r?"held":""} ${r==="✕"?"rub":""}"
              data-act="letter"
              data-arg="${r}"
              data-drag="${r}"
              aria-pressed="${e.held===r?"true":"false"}"
              aria-label="${r==="✕"?"Rub out a letter":"Letter "+r}"
              ${o?"disabled":""}
            >
              ${r==="✕"?"🧽":r}
            </button>`)}
      </div>
    </div>`},act:{letter(e,t,a){if(e.tiles.includes(a))return e.poof=!1,e.held=e.held===a?null:a,"say"},slot(e,t,a){a=+a;let o=e.chain[e.at],r=e.chain[e.at+1];if(!r||e.now[a]===void 0)return;if(!e.held)return t.sayNow="First pick a letter tile.","step";let i=e.held==="✕"?"":e.held,s=e.now.map((l,d)=>d===a?i:l);if(e.held=null,ke(s)!==ke(r)){t.wrongId=a;let l=s.filter(Boolean).join("-");return t.wrongSay=ke(s)===ke(o)?"That is the same word. Which sound is different?":`That makes “${l}”. The picture is ${ke(r)}: say it slowly.`,"wrong"}return e.at++,e.now=[...r],e.poof=!0,e.chain[e.at+1]?(e.tiles=cc(e.chain,e.at,y(e.r+e.at*7),!1),t.sayNow=`Poof! ${ke(r)}!`,"step"):(t.sayNow=`Poof! ${ke(r)}!`,"right")}},drop(e,t,a,o){if(!(!/^slot\d$/.test(o)||!e.tiles.includes(a)))return e.held=a,this.act.slot(e,t,o.slice(4))},linger:()=>600,praise:e=>`The spell worked: ${e.chain.map(ke).join(" → ")}.`};function cc(e,t,a,o){let r=e[t],i=e[t+1],s=js(r,i),l=i[s]||"✕",d=/^[aeiou]/.test(l)&&l.length<=2,p=a.shuffle(Hu.filter(h=>h!==l&&h!==r[s]&&/^[aeiou]$/.test(h)===d)).slice(0,o?1:2);return(l==="✕"||!i[s])&&p.splice(0,1,"e"),l==="e"&&p.splice(0,1,"✕"),a.shuffle([...new Set([l,...p])])}var Gr="#2e3a3f",Ot={dog:"🐶",cat:"🐱",cow:"🐮",duck:"🦆",pig:"🐷",frog:"🐸",bear:"🐻",mouse:"🐭"},ga={sleeps:{pic:"😴",solo:!0},jumps:{pic:"⤴️",solo:!0},dances:{pic:"💃",solo:!0},sings:{pic:"🎵",solo:!0},chases:{pic:"🏃",past:"chased"},pushes:{pic:"👐",past:"pushed"},tickles:{pic:"🪶",past:"tickled"},hugs:{pic:"🤗",past:"hugged"},splashes:{pic:"💦",past:"splashed"},washes:{pic:"🧽",past:"washed"}},Wu={doer:"animal",verb:"verb",getter:"animal"},Bu=(e,t)=>e?["doer","verb"]:t?["getter","is","verb","by","doer"]:["doer","verb","getter"];function Ur(e,t){return e.getter?t?`The ${e.getter} is ${ga[e.verb].past} by the ${e.doer}.`:`The ${e.doer} ${e.verb} the ${e.getter}.`:`The ${e.doer} ${e.verb}.`}function Eu(e,t){let a={};for(let[o,r]of t.entries()){if(r==="is"||r==="by")continue;let i=e[o];if(!i)return null;if((Ot[i]?"animal":"verb")!==Wu[r])return{bad:o};a[r]=i}return a}var Ru=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10H58V18Q46 24 32 18Q18 24 6 18Z" fill="#c0392b" stroke="${Gr}" stroke-width="3"/><rect x="6" y="40" width="52" height="14" rx="3" fill="#8a5d3b" stroke="${Gr}" stroke-width="3"/><ellipse cx="22" cy="34" rx="9" ry="7" fill="#f4a259" stroke="${Gr}" stroke-width="2.5"/><path d="M36 28L46 28L50 34L46 40L36 40L32 34Z" fill="#6cbf6a" stroke="${Gr}" stroke-width="2.5"/></svg>`,fc={id:"puppets",icon:Ru,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*43),d=N(t.child),p=d===0,h=Object.keys(ga).filter(Q=>!!ga[Q].solo===p),c=h.includes(s)?s:l.pick(h),[f,g,m]=l.shuffle(Object.keys(Ot)),b=d===2&&o%2===0,M=p?{doer:f,verb:c}:{doer:f,verb:c,getter:g},L=l.pick(h.filter(Q=>Q!==c)),X=p?[f,g,c,L]:[f,g,c,L,...d===2&&!t.child.calm?[m]:[]],E=Bu(p,b);return{target:s,step:d,solo:p,passive:b,want:M,places:E,slots:E.map(()=>null),cards:l.shuffle(X),held:null,played:null}},say(e){return e.held?`Where does “${_o(e,e.held)}” go?`:e.passive?`Make the sentence for the picture. It starts with the ${e.want.getter}, the one it happens to. Then press Show.`:"Put the word cards in the places to tell what is in the picture. Then press Show: the puppets do what your sentence says."},model(e){return`The sentence is: “${Ur(e.want,e.passive)}”`},cue(e){let t=e.places.map(o=>o==="is"||o==="by"?null:e.want[o]),a=t.findIndex((o,r)=>o&&e.slots[r]!==o);return a<0?'[data-act="show"]':e.slots[a]&&!e.held?`[data-act="place"][data-arg="${a}"]`:e.held===t[a]?`[data-act="place"][data-arg="${a}"]`:`[data-act="card"][data-arg="${t[a]}"]`},view(e,t){let a=e.played,o=(i,s)=>{let l=a&&a.ok!==void 0?a:null,d=l?l.doer===i?`doer act-${l.verb}`:l.getter===i?`getter act-${l.verb}`:"":"";return u(`<span class="puppet ${d}" aria-hidden="true"><i>${Ot[i]}</i>${l&&l.doer===i?`<b>${ga[l.verb].pic}</b>`:""}</span>`)},r=a&&a.ok!==void 0?[a.doer,a.getter].filter(Boolean):[];return n`<div class="pup">
      <div class="pup-top">
        <div class="pup-picture" role="img" aria-label="The picture: ${Ur(e.want,!1)}">
          <small>Picture</small>
          <span class="pup-scene"
            ><i>${Ot[e.want.doer]}</i><b>${ga[e.want.verb].pic}</b>${e.want.getter?u(`<span class="pup-arrow">→</span><i>${Ot[e.want.getter]}</i>`):""}</span
          >
        </div>
        <div
          class="pup-theatre ${a!=null&&a.ok?"bravo":""}"
          role="img"
          aria-label="${a?"The puppets show: "+a.text:"The puppet theatre"}"
        >
          <span class="pup-curtain" aria-hidden="true"></span>
          <span class="pup-floor"
            >${r.length?r.map(i=>o(i)):n`<em>Build a sentence, then press Show</em>`}</span
          >
          ${a?n`<span class="pup-says">“${a.text}”</span>`:""}
        </div>
      </div>
      <div class="pup-sentence" role="group" aria-label="The sentence">
        ${e.places.map((i,s)=>i==="is"||i==="by"?n`<span class="pup-fixed">${i}</span>`:n`<button
                class="pup-slot ${i} ${e.slots[s]?"has":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
                data-act="place"
                data-arg="${s}"
                data-drop="w${s}"
                aria-label="${i==="verb"?"Doing word":i==="doer"?"Who does it":"Who it happens to"}${e.slots[s]?": "+_o(e,e.slots[s]):""}"
              >
                ${e.slots[s]?hc(e,e.slots[s]):n`<small
                      >${i==="verb"?"doing":i==="doer"?"who does it":"who gets it"}</small
                    >`}
              </button>`)}
      </div>
      <div class="pup-cards" role="group" aria-label="Word cards">
        ${e.cards.map(i=>n`<button
              ${ie(e.slots.includes(i),"card")}
              class="pup-card ${Ot[i]?"animal":"verb"} ${e.held===i?"held":""}"
              data-act="card"
              data-arg="${i}"
              data-drag="${i}"
              aria-pressed="${e.held===i?"true":"false"}"
            >
              ${hc(e,i)} ${fe(e.slots.includes(i))}
            </button>`)}
        <button class="big-btn go pup-show" data-act="show">▶ Show</button>
      </div>
    </div>`},undo(e){if(e.held)return["card",e.held];let t=(e.moves||[]).filter(a=>e.slots[a]).at(-1);return t===void 0?null:["place",t]},act:{card(e,t,a){if(!(!e.cards.includes(a)||e.slots.includes(a)))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(a=+a,!(!e.places[a]||e.places[a]==="is"||e.places[a]==="by"))return e.played=null,e.held?(e.slots[a]=e.held,e.moves=[...(e.moves||[]).filter(o=>o!==a),a],e.held=null,"step"):e.slots[a]?(e.slots[a]=null,e.moves=(e.moves||[]).filter(o=>o!==a),"step"):(t.sayNow="First pick a word card.","step")},show(e,t){let a=Eu(e.slots,e.places);if(!a)return t.sayNow="Fill every place first.","step";if(a.bad!==void 0)return t.wrongId=a.bad,t.wrongSay=Ot[e.slots[a.bad]]?`“${_o(e,e.slots[a.bad])}” is a who card. The green place needs a doing word.`:`“${_o(e,e.slots[a.bad])}” is a doing word: it goes in the green place.`,"wrong";let o=Ur(a,e.passive),r=a.doer===e.want.doer&&a.verb===e.want.verb&&(e.solo||a.getter===e.want.getter);return e.played={...a,ok:r,text:o},r?(t.sayNow=`“${o}”`,"right"):(t.wrongId="show",t.wrongSay=a.verb!==e.want.verb?`The puppets did it: ${o} In the picture the ${e.want.doer} ${e.want.verb}.`:`The puppets did it: ${o} In the picture the ${e.want.doer} is the one who ${e.want.verb}.`,"wrong")}},drop(e,t,a,o){if(!(!/^w\d$/.test(o)||!e.cards.includes(a)))return e.slots=e.slots.map(r=>r===a?null:r),e.held=a,this.act.place(e,t,o.slice(1))},linger:()=>1200,praise:e=>`The puppets did just what your sentence said: ${Ur(e.want,e.passive)}`};function _o(e,t){return Ot[t]?t:e.passive?ga[t].past:t}function hc(e,t){return u(`<span class="tok" aria-hidden="true"><span class="tok-emoji">${Ot[t]||ga[t].pic}</span></span><span>${_o(e,t)}</span>`)}var ea="#2e3a3f",Kr=[{id:"red",name:"red box",fill:"#e2675b",mark:"circle"},{id:"blue",name:"blue box",fill:"#5b8fd9",mark:"triangle"},{id:"basket",name:"basket",fill:"#c98d4a",mark:"weave"}],uc=[["ball","ball"],["toy-car","car"],["cookie","cookie"]],Qu={circle:'<circle cx="40" cy="58" r="7" fill="#fff" opacity=".9"/>',triangle:'<path d="M40 50L48 64H32Z" fill="#fff" opacity=".9"/>',weave:'<path d="M16 52H64M16 62H64M28 44V72M40 44V72M52 44V72" stroke="#8a5d3b" stroke-width="2.5"/>'},_r=e=>{if(!e.length)return null;let t=e.filter(a=>a.seen);return t.length?t[t.length-1].to:e[0].from},Du=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="36" width="22" height="20" fill="#e2675b" stroke="${ea}" stroke-width="3"/><rect x="36" y="36" width="22" height="20" fill="#5b8fd9" stroke="${ea}" stroke-width="3"/><ellipse cx="40" cy="16" rx="18" ry="11" fill="#fff" stroke="${ea}" stroke-width="3"/><circle cx="24" cy="31" r="3" fill="#fff" stroke="${ea}" stroke-width="2"/><rect x="33" y="11" width="12" height="9" fill="#e2675b" stroke="${ea}" stroke-width="2"/></svg>`;function gc(e,t,a){return`<svg viewBox="0 0 80 84" aria-hidden="true" class="tl-box-svg"><path d="M12 36H68V78H12Z" fill="${mc(e.fill)}" stroke="${ea}" stroke-width="3"/>${t?`<image class="tl-in" href="${t}" x="18" y="4" width="44" height="44"/>`:""}<path d="M10 40H70V80H10Z" fill="${e.fill}" stroke="${ea}" stroke-width="3"/>${Qu[e.mark]}${a?"":`<path d="M8 30H72V40H8Z" fill="${mc(e.fill)}" stroke="${ea}" stroke-width="3"/>`}</svg>`}var mc=e=>e==="#e2675b"?"#b94d43":e==="#5b8fd9"?"#3f6fb6":"#a2703a",bc={id:"teddylook",icon:Du,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*31),d=N(t.child),p=d===0||t.child.calm?2:3,h=Kr.slice(0,p).map(m=>m.id),c=l.pick(h),f=uc[(o+r)%uc.length],g=["away","peek","twice"].includes(s)?s:"away";return{target:s,step:d,kind:g==="twice"&&p<3?"away":g,places:h,toy:f,at:c,moves:[],teddy:g==="away"?"out":"window",phase:"move",held:!1,guess:null,looked:null}},say(e){let t=e.toy[1],a=jt(e.at);if(e.phase==="move"){let o=e.teddy==="window",r=!e.moves.length;return e.held?`Where will you put Teddy’s ${t}?`:`${r?`Teddy put his ${t} in the ${a} and went out to play. `:""}${o?"Teddy is watching through the window! ":"Teddy cannot see. "}Move the ${t} to another place.`}return e.phase==="think"?`Teddy is back. Where will Teddy look for his ${t} first? Put his thought bubble on a place.`:e.phase==="help"?`Teddy cannot find his ${t}. Show Teddy where it is.`:""},model(e){let t=_r(e.moves);if(e.phase==="move")return`Tap the ${jt(e.at)} to pick up the ${e.toy[1]}, then tap another place.`;let a=e.moves.some(o=>o.seen);return e.phase==="think"?t===e.at?`Teddy saw you put it in the ${jt(t)}. He knows it is there.`:`Teddy last saw his ${e.toy[1]} in the ${jt(t)}${a?"":": he did not see you move it"}. He thinks it is still there.`:`The ${e.toy[1]} is in the ${jt(e.at)}.`},cue(e){return e.phase==="move"?e.held?`[data-act="spot"][data-arg="${e.places.find(a=>a!==e.at)}"]`:`[data-act="spot"][data-arg="${e.at}"]`:e.phase==="think"?`[data-act="spot"][data-arg="${_r(e.moves)}"]`:e.phase==="help"?`[data-act="spot"][data-arg="${e.at}"]`:""},view(e,t){var s;let a=((s=T(e.toy[0]).match(/src="([^"]+)"/))==null?void 0:s[1])||"",o=e.looked?_r(e.moves):null,r=e.phase==="think"?"room":e.looked&&e.phase!=="found"?"at-"+e.looked:e.phase==="found"?"at-"+e.at:e.teddy,i=e.looked?o:e.guess;return n`<div class="tl">
      <div class="tl-room" style="--n:${e.places.length}">
        <div class="tl-wall" aria-hidden="true">
          <span class="tl-window ${e.teddy==="window"&&e.phase==="move"?"watching":""}">
            ${e.teddy==="window"&&e.phase==="move"?u(T("teddy-bear","tl-peek")):""}
          </span>
          <span class="tl-door ${e.teddy==="out"&&e.phase==="move"?"shut":""}"></span>
        </div>
        <div class="tl-floor">
          ${e.places.map((l,d)=>{let p=Kr.find(g=>g.id===l),h=e.at===l,c=e.looked===l||e.phase==="found"&&h,f=h&&e.phase==="move";return n`<button
              class="tl-spot ${t.wrongId===l?"nope":""} ${e.held&&!h?"ready":""} ${f&&e.held?"lifted":""}"
              data-act="spot"
              data-arg="${l}"
              data-drop="p-${l}"
              ${f?u('data-drag="toy"'):""}
              style="--i:${d}"
              aria-label="${p.name}${f?`: Teddy’s ${e.toy[1]} is in it. Tap to pick it up.`:""}"
            >
              ${u(gc(p,h&&(c||e.phase==="move")?a:"",c||e.phase==="move"))}
              <span>${p.name}</span>
            </button>`})}
        </div>
        <span class="tl-teddy ${r}" style="--n:${e.places.length}" aria-hidden="true">
          ${u(T("teddy-bear","tl-bear"))}
          ${i?u(`<span class="tl-bubble ${e.looked?"his":""}"><i></i>${gc(Kr.find(l=>l.id===i),"",!1)}</span>`):""}
          ${e.phase==="found"?u('<b class="tl-yay">😊</b>'):e.looked?u('<b class="tl-yay">😮</b>'):""}
        </span>
      </div>
    </div>`},act:{spot(e,t,a){if(e.places.includes(a)){if(e.phase==="move"){if(a===e.at)return e.held=!e.held,"say";if(!e.held)return t.sayNow=`First pick up the ${e.toy[1]}: tap the ${jt(e.at)}.`,"step";let o=e.teddy==="window";return e.moves.push({from:e.at,to:a,seen:o}),e.at=a,e.held=!1,e.kind==="twice"&&e.moves.length===1?(e.teddy="out",t.sayNow=`Teddy saw that. Now Teddy goes to the swings: he cannot see any more. Move the ${e.toy[1]} again.`,"step"):(e.phase="think",t.sayNow=o?"Teddy saw where you put it. Here he comes!":"Shh! Here comes Teddy.","step")}if(e.phase==="think"){let o=_r(e.moves);return e.guess=a,e.looked=o,o===e.at?a===o?(e.phase="found",t.sayNow="Yes! Teddy saw you move it, so he knows where it is.","right"):(e.guess=null,e.looked=null,t.wrongId=a,t.wrongSay=`Teddy was watching through the window: he saw you put it in the ${jt(o)}. Seeing means knowing.`,"wrong"):(e.phase="help",a===o?(t.sayNow=`Yes! Teddy thinks it is still in the ${jt(o)}: he did not see you move it. Now show him where it is.`,"step"):(t.wrongId=a,t.wrongSay=`Teddy looked in the ${jt(o)}, where he last saw it. He did not see you move it.`,"wrong"))}if(e.phase==="help")return a!==e.at?(t.wrongId=a,t.wrongSay=`Not there: you put it in the ${jt(e.at)}.`,"wrong"):(e.phase="found",t.sayNow="There it is! Thank you for showing Teddy.","right")}}},drop(e,t,a,o){if(!(a!=="toy"||!/^p-/.test(o)||e.phase!=="move"))return e.held=!0,this.act.spot(e,t,o.slice(2))},linger:()=>900,praise:e=>e.moves.some(t=>!t.seen)?"Teddy did not see the toy move, so he thought it was still in the old place. You worked out what Teddy thought!":"Teddy saw where it went, so he knew. Seeing means knowing!"};function jt(e){var t;return((t=Kr.find(a=>a.id===e))==null?void 0:t.name)||e}var wc="#2e3a3f",ta={dog:{pic:"🐶",fear:"dogs",goal:"stroke a calm dog",steps:[["🖼️","Look at a dog picture"],["🔭","Watch a dog far away"],["🚶","Walk past a dog on a lead"],["🧍","Stand near a calm dog"],["✋","Stroke a calm dog"]]},dark:{pic:"🌙",fear:"the dark",goal:"sleep with the light off",steps:[["💡","Big light on, door open"],["🚪","Big light off, hall light on"],["🌛","Only the night-light on"],["🔦","Light off, torch in hand"],["🌑","Light off, torch away"]]},dryer:{pic:"🔊",fear:"the loud hand dryer",goal:"use the hand dryer",steps:[["🚪","Watch it from the door"],["👀","Watch a grown-up use it"],["🧍","Stand next to it while it blows"],["🙉","Use it with ears covered"],["💨","Use it with ears open"]]},water:{pic:"🏊",fear:"water on my face",goal:"put my face in the water",steps:[["🦶","Dip my feet in"],["🤲","Splash my hands"],["💧","Pour a cup on my arm"],["😮","Wet my chin and cheeks"],["🤿","Put my face in the water"]]},food:{pic:"🥦",fear:"trying new food",goal:"take a bite of broccoli",steps:[["👀","Have it on the table"],["🍽️","Have it on my plate"],["👃","Smell it"],["👅","Lick it"],["🦷","Take a tiny bite"]]},class:{pic:"🗣️",fear:"talking in class",goal:"read a sentence aloud in class",steps:[["🙂","Say hi to one friend"],["👋","Say hello to the teacher"],["✋","Answer one easy question"],["👥","Talk in a small group"],["📖","Read a sentence to the class"]]}};function Yu(e,t){let a=ta[e].steps;return t>=a.length?a.map((o,r)=>r):t===3?[0,2,4]:[0,1,3,4]}var ma=e=>S.find(t=>t.id===e),xc=(e,t)=>B(ma(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),qu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 60V6M46 60V6" stroke="${wc}" stroke-width="4" stroke-linecap="round"/><path d="M18 50H46M18 36H46M18 22H46" stroke="#f4a259" stroke-width="5" stroke-linecap="round"/><path d="M32 4L35 10L42 10L36 14L38 21L32 17L26 21L28 14L22 10L29 10Z" fill="#ffd166" stroke="${wc}" stroke-width="2"/></svg>`,yc={id:"brave",icon:qu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*53),d=N(t.child),p=t.child.calm?3:[3,4,5][d],h=ta[s]?s:"dog",c=Yu(h,p);return{target:s,fear:h,friend:l.pick(S).id,order:c,rungs:c.map(()=>null),cards:l.shuffle([...c]),held:null,climbing:!1,on:-1,worry:0,calm:!1}},say(e){let t=ta[e.fear],a=ma(e.friend).name;return e.climbing?e.on<0?`Ladder ready! Help ${a} climb onto the first rung.`:e.calm?e.on===e.order.length-1?"":`The worry went down. Help ${a} up to the next rung.`:`${a} is on a brave step. Help ${a} stay and breathe until the worry gets smaller.`:e.held!==null?"Which rung does this step go on? Small steps at the bottom.":`${a} is scared of ${t.fear} and wants to ${t.goal}. Build a brave ladder: the smallest step at the bottom, the biggest at the top.`},model(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":`Rung ${t+1} from the bottom: “${ta[e.fear].steps[e.order[t]][1]}”.`}return e.on>=0&&!e.calm?"Tap “Stay and breathe”.":`Move ${ma(e.friend).name} up one rung.`},cue(e){if(!e.climbing){let t=e.rungs.findIndex((a,o)=>a!==e.order[o]);return t<0?"":e.rungs[t]!==null&&e.held===null?`[data-act="rung"][data-arg="${t}"]`:e.held===e.order[t]?`[data-act="rung"][data-arg="${t}"]`:`[data-act="step"][data-arg="${e.order[t]}"]`}return e.on>=0&&!e.calm?'[data-act="breathe"]':'[data-act="climb"]'},view(e,t){let a=ta[e.fear],o=ma(e.friend).name,r=e.on===e.order.length-1&&e.calm,i=r?"happy":e.on>=0&&!e.calm?"scared":"happy",s=e.on<0?0:e.calm?1:Math.min(5,2+e.on);return n`<div class="brave">
      <div class="brave-left">
        <div class="brave-goal" role="img" aria-label="${o} wants to ${a.goal}">
          ${u(T(a.pic,"sm"))}<span>Goal: ${a.goal}</span>
        </div>
        <div
          class="brave-meter"
          role="img"
          aria-label="Worry meter: ${["none","tiny","small","medium","big","very big"][s]}"
        >
          <span class="brave-fill" style="--lv:${s}"></span><b>Worry</b>
        </div>
        ${e.climbing?n`<button
              class="big-btn go brave-breathe"
              data-act="breathe"
              ${e.on<0||e.calm?"disabled":""}
            >
              ${u(T("🌬️","sm"))}Stay and breathe
            </button>`:""}
      </div>
      <div class="brave-ladder" role="group" aria-label="The brave ladder, bottom rung first">
        ${e.rungs.map((l,d)=>({c:l,i:d})).reverse().map(({c:l,i:d})=>n`<div class="brave-rungrow">
                <button
                  class="brave-rung ${l!==null?"has":""} ${t.wrongId===d?"nope":""} ${e.on===d?"here":""} ${e.on>d?"done":""}"
                  data-act="rung"
                  data-arg="${d}"
                  data-drop="r${d}"
                  aria-label="Rung ${d+1}${l!==null?": "+a.steps[l][1]:": empty"}${e.on===d?`. ${o} is here.`:""}"
                  ${e.climbing?"disabled":""}
                >
                  ${l!==null?u(`${T(a.steps[l][0],"sm")}<span>${a.steps[l][1]}</span>`):n`<small>rung ${d+1}</small>`}
                </button>
                ${e.on===d?u(`<span class="brave-kid ${e.calm?"calm":""}" data-drag="kid" aria-hidden="true">${xc(e.friend,i)}</span>`):""}
              </div>`)}
        <div class="brave-ground">
          ${e.on<0?u(`<span class="brave-kid" data-drag="kid" aria-hidden="true">${xc(e.friend,e.climbing?"happy":"sad")}</span>`):""}
          ${e.climbing&&!r?n`<button class="brave-climb" data-act="climb" ${e.on>=0&&!e.calm?"disabled":""}>
                ${u(T("ladder","sm"))}<span
                  >${e.on<0?`Help ${o} onto rung 1`:`Move ${o} up`}</span
                >
              </button>`:""}
        </div>
      </div>
      ${e.climbing?"":n`<div class="brave-cards" role="group" aria-label="Brave steps">
            ${e.cards.map(l=>n`<button
                  ${ie(e.rungs.includes(l),"card")}
                  class="brave-card ${e.held===l?"held":""}"
                  data-act="step"
                  data-arg="${l}"
                  data-drag="c${l}"
                  aria-pressed="${e.held===l?"true":"false"}"
                >
                  ${u(T(a.steps[l][0],"sm"))}<span>${a.steps[l][1]}</span> ${fe(e.rungs.includes(l))}
                </button>`)}
          </div>`}
    </div>`},act:{step(e,t,a){if(a=+a,!(e.climbing||!e.order.includes(a)||e.rungs.includes(a)))return e.held=e.held===a?null:a,"say"},rung(e,t,a){if(a=+a,e.climbing||e.rungs[a]===void 0)return;if(e.held===null)return e.rungs[a]!==null?(e.rungs[a]=null,"step"):(t.sayNow="First pick a step card.","step");let o=ta[e.fear],r=e.rungs.slice(0,a).filter(d=>d!==null),i=e.rungs.slice(a+1).filter(d=>d!==null),s=r.find(d=>d>e.held),l=i.find(d=>d<e.held);if(s!==void 0||l!==void 0||e.held!==e.order[a]){t.wrongId=a;let d=e.order.indexOf(e.held);return t.wrongSay=d>a?`“${o.steps[e.held][1]}” is a bigger step. It goes higher up the ladder.`:`“${o.steps[e.held][1]}” is a smaller step. It goes lower down.`,e.held=null,"wrong"}return e.rungs[a]=e.held,e.held=null,e.rungs.every((d,p)=>d===e.order[p])&&(e.climbing=!0,t.sayNow="The brave ladder is ready!"),"step"},climb(e,t){if(!(!e.climbing||e.on>=0&&!e.calm||e.on>=e.order.length-1))return e.on++,e.calm=!1,t.sayNow=`${ma(e.friend).name}: “${ta[e.fear].steps[e.order[e.on]][1]}. I feel worried.”`,"step"},breathe(e,t){return!e.climbing||e.on<0||e.calm?void 0:(e.calm=!0,e.on===e.order.length-1?(t.sayNow=`${ma(e.friend).name} did it: ${ta[e.fear].goal}! The worry went down by staying.`,"right"):(t.sayNow="Breathe in… and out. The worry is getting smaller.","step"))}},drop(e,t,a,o){if(a==="kid")return this.act.climb(e,t);if(!(!/^c\d$/.test(a)||!/^r\d$/.test(o)))return e.held=+a.slice(1),this.act.rung(e,t,o.slice(1))},linger:()=>800,praise:e=>`Step by step, ${ma(e.friend).name} climbed the brave ladder.`};var ba="#2e3a3f",Xr=[{colour:"red",shape:"star",fill:"#e2675b"},{colour:"blue",shape:"moon",fill:"#5b8fd9"}],kc={star:"M20 6L24 15L34 16L26.5 22.5L29 32L20 27L11 32L13.5 22.5L6 16L16 15Z",moon:"M26 6A14 14 0 1 0 26 34A11 11 0 1 1 26 6Z"},Vu={red:"#e2675b",blue:"#5b8fd9"},As=(e,t=40)=>`<svg viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="5" fill="#f3e1c2" stroke="${e.gold?"#d4a017":ba}" stroke-width="${e.gold?5:2.5}"/><path d="${kc[e.shape]}" fill="${Vu[e.colour]}" stroke="${ba}" stroke-width="1.5"/></svg>`;function Is(e,t){let a=t==="border"?e.gold?"shape":"colour":t;return Xr.findIndex(o=>o[a]===e[a])}function Fu(e,t,a){let o=t==="colour"?"shape":"colour";if(e===2)return Array(a).fill("border");if(e===1){let r=Math.ceil(a/3);return Array.from({length:a},(i,s)=>s<r?t:s<2*r?o:t)}return Array.from({length:a},(r,i)=>i<a/2?t:o)}var Zu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="52" height="16" rx="4" fill="#fff8d6" stroke="${ba}" stroke-width="3"/><path d="M16 12L18 16L22 16.5L19 19L20 23L16 21L12 23L13 19L10 16.5L14 16Z" fill="#e2675b"/><path d="M44 11A5 5 0 1 0 44 21A4 4 0 1 1 44 11Z" fill="#5b8fd9"/><path d="M8 34H28L26 58H10Z" fill="#e2675b" stroke="${ba}" stroke-width="3"/><path d="M36 34H56L54 58H38Z" fill="#5b8fd9" stroke="${ba}" stroke-width="3"/></svg>`,$c={id:"sorter",icon:Zu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*67),d=N(t.child),p=t.child.calm?6:[6,9,8][d],h=s==="shape"?"shape":"colour",c=Array.from({length:p},(f,g)=>{let m=l.pick(["red","blue"]),M=g%4===3?m==="red"?"star":"moon":m==="red"?"moon":"star";return{colour:m,shape:M,gold:d===2&&l.int(2)===1}});return d===2&&!c.some(f=>f.gold)&&(c[1].gold=!0),{target:s,step:d,parcels:c,rule:Fu(d,h,p),at:0,bags:[[],[]],held:!1,switched:!1}},say(e){if(e.at>=e.parcels.length)return"";let t=e.rule[e.at];return t==="border"?"Gold border: sort by SHAPE. No gold border: sort by COLOUR. Post the first parcel.":`${e.at>0&&e.rule[e.at-1]!==t?"Ding! The sign changed. ":""}Sort by ${t.toUpperCase()}. Post the first parcel in the right bag.`},model(e){let t=e.parcels[e.at];if(!t)return"";let a=e.rule[e.at]==="border"?t.gold?"shape":"colour":e.rule[e.at],o=Xr[Is(t,e.rule[e.at])];return`${e.rule[e.at]==="border"?t.gold?"It has a gold border, so shape. ":"No gold border, so colour. ":""}This parcel is ${a==="colour"?t.colour:"a "+t.shape}: the ${o.colour} ${o.shape} bag.`},cue(e){let t=e.parcels[e.at];return t?e.held?`[data-act="bag"][data-arg="${Is(t,e.rule[e.at])}"]`:'[data-act="parcel"]':""},view(e,t){let a=e.parcels[e.at],o=e.rule[Math.min(e.at,e.rule.length-1)],r=!a;return n`<div class="post ${r?"gone":""}">
      <div
        class="post-sign ${e.flash?"flash":""}"
        role="status"
        aria-label="The sign: ${o==="border"?"gold border by shape, others by colour":"sort by "+o}"
      >
        ${o==="border"?u('<span class="post-rule"><i class="gold-chip"></i>➜ 🔷 shape</span><span class="post-rule"><i class="plain-chip"></i>➜ 🎨 colour</span>'):o==="colour"?u('<span class="post-rule big">🎨 Sort by COLOUR</span>'):u('<span class="post-rule big">🔷 Sort by SHAPE</span>')}
      </div>
      <div class="post-belt" aria-label="${e.parcels.length-e.at} parcels to post">
        ${e.parcels.slice(e.at,e.at+4).map((i,s)=>s===0?n`<button
                  class="post-parcel first ${e.held?"held":""}"
                  data-act="parcel"
                  data-drag="parcel"
                  aria-pressed="${e.held?"true":"false"}"
                  aria-label="Parcel: ${i.colour} ${i.shape}${i.gold?", gold border":""}"
                >
                  ${u(As(i,64))}<span>${i.colour} ${i.shape}</span>
                </button>`:u(`<span class="post-parcel wait" aria-hidden="true">${As(i,34)}</span>`))}
        <span class="post-left">${e.parcels.length-e.at} left</span>
      </div>
      <div class="post-bags">
        ${Xr.map((i,s)=>n`<button
              class="post-bag ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              data-act="bag"
              data-arg="${s}"
              data-drop="bag${s}"
              aria-label="The ${i.colour} ${i.shape} bag: ${e.bags[s].length} parcels"
            >
              <svg viewBox="0 0 80 70" aria-hidden="true" class="post-bag-svg">
                <path d="M10 14H70L64 66H16Z" fill="${i.fill}" stroke="${ba}" stroke-width="3" />
                <path
                  transform="translate(20 22)"
                  d="${kc[i.shape]}"
                  fill="#fff"
                  stroke="${ba}"
                  stroke-width="1.5"
                />
              </svg>
              <span class="post-in" aria-hidden="true"
                >${e.bags[s].slice(-4).map(l=>u(As(l,22)))}</span
              >
              <b>${i.colour} · ${i.shape}</b>
            </button>`)}
      </div>
      ${r?u('<span class="post-van" aria-hidden="true">🚚💨</span>'):""}
    </div>`},act:{parcel(e){if(!(e.at>=e.parcels.length))return e.held=!e.held,e.flash=!1,"say"},bag(e,t,a){a=+a;let o=e.parcels[e.at];if(!o||!Xr[a])return;if(!e.held)return t.sayNow="First pick up the parcel.","step";let r=e.rule[e.at],i=Is(o,r);if(e.held=!1,a!==i){t.wrongId=a;let s=r==="border"?o.gold?"shape":"colour":r;return t.wrongSay=r==="border"?`${o.gold?"This parcel has a gold border: sort by shape. It has a "+o.shape:"No gold border: sort by colour. It is "+o.colour}.`:`The sign says ${s}. This parcel ${s==="colour"?"is "+o.colour:"has a "+o.shape}.`,"wrong"}return e.bags[a].push(o),e.at++,e.at>=e.parcels.length?(t.sayNow="All posted! Off goes the van.","right"):(e.flash=e.rule[e.at]!==r,e.flash&&(t.sayNow=`Ding! New sign: sort by ${e.rule[e.at].toUpperCase()}.`),"step")}},drop(e,t,a,o){if(!(a!=="parcel"||!/^bag\d$/.test(o)))return e.held=!0,this.act.bag(e,t,o.slice(3))},linger:()=>900,praise:e=>e.step===2?"You kept both rules in mind and switched every time.":"You switched when the sign changed. Flexible thinking!"};var Ua="#2e3a3f",Ko={group:{label:"It is a…",pic:"🗂️"},where:{label:"You find it…",pic:"📍"},does:{label:"You can…",pic:"✋"},has:{label:"It has…",pic:"🔍"},sound:{label:"It starts with…",pic:"🔤"}},Sc={fruit:["🍇","a fruit"],animal:["🐾","an animal"],clothes:["👕","clothing"],vehicle:["🚦","a vehicle"],furniture:["🛋️","furniture"],toy:["🧸","a toy"],tool:["🧰","a tool"],tree:["🌳","on a tree"],farm:["🚜","on a farm"],wardrobe:["🚪","in a wardrobe"],road:["🛣️","on the road"],bedroom:["🛏️","in a bedroom"],pond:["🌊","on a pond"],kitchen:["🍳","in the kitchen"],park:["🏞️","in the park"],eat:["😋","eat it"],wear:["🧥","wear it"],ride:["🛞","ride in it"],sit:["🪑","sit on it"],sleep:["😴","sleep in it"],kick:["⚽","kick it"],stir:["🥄","stir with it"],feed:["🍞","feed it"],seeds:["🌱","seeds"],peel:["🍌","a peel"],wheels:["⚙️","wheels"],buttons:["🔘","buttons"],legs:["🦵","four legs"],feathers:["🪶","feathers"],pillow:["☁️","a pillow"],laces:["🎀","laces"],handle:["🫳","a handle"]},Ka={apple:{pic:"apple",group:"fruit",where:"tree",does:"eat",has:"seeds",no:["kitchen","farm","park"]},banana:{pic:"banana",group:"fruit",where:"kitchen",does:"eat",has:"peel",no:["tree","farm","seeds"]},car:{pic:"car",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["handle","sit"]},coat:{pic:"coat",group:"clothes",where:"wardrobe",does:"wear",has:"buttons",no:["bedroom"]},chair:{pic:"chair",group:"furniture",where:"kitchen",does:"sit",has:"legs",no:["bedroom","park"]},bed:{pic:"bed",group:"furniture",where:"bedroom",does:"sleep",has:"pillow",no:["sit","legs"]},duck:{pic:"duck",group:"animal",where:"pond",does:"feed",has:"feathers",no:["farm","park","eat","legs"]},ball:{pic:"ball",group:"toy",where:"park",does:"kick",has:null,no:["bedroom","sit"]},shoe:{pic:"shoe",group:"clothes",where:"wardrobe",does:"wear",has:"laces",no:["bedroom"]},spoon:{pic:"spoon",group:"tool",where:"kitchen",does:"stir",has:"handle",no:["eat"]},bus:{pic:"bus",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["sit","handle"]}};function Gu(e,t){let a=Ka[e];return["group","does","where","has","sound"].filter(r=>r==="sound"||a[r]).slice(0,[2,3,4][t])}var _a=(e,t)=>t==="sound"?"sound:"+e[0]:Ka[e][t],vc=e=>e.startsWith("sound:")?"🔤":Sc[e][0],Ns=e=>e[0].toUpperCase()+e.slice(1),Xo=e=>(/^[aeiou]/.test(e)?"an ":"a ")+e,Re=e=>e.startsWith("sound:")?`“${e.slice(6)}”`:Sc[e][1],Uu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M32 4V60M4 32H60M12 12L52 52M52 12L12 52" stroke="${Ua}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="none" stroke="${Ua}" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="none" stroke="${Ua}" stroke-width="2"/><circle cx="32" cy="32" r="27" fill="none" stroke="${Ua}" stroke-width="2"/><circle cx="46" cy="18" r="5" fill="${Ua}"/></svg>`,Mc={id:"wordweb",icon:Uu,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*71),d=t.child.calm?0:N(t.child),p=Ka[s]?s:"apple",h=Gu(p,d),c=h.flatMap(f=>{let g=_a(p,f),m=f==="sound"?["b","c","d","s","m","p","t"].filter(b=>b!==p[0]).map(b=>"sound:"+b):[...new Set(Object.values(Ka).map(b=>b[f]))].filter(b=>b&&b!==g&&!Ka[p].no.includes(b));return[g,l.pick(m)]});return{target:s,id:p,spokes:h,cards:l.shuffle([...new Set(c)]),web:h.map(()=>null),held:null}},say(e){return e.held?`Which thread does “${Re(e.held)}” go on?`:`Spin a web for the word “${e.id}”. Put a card that fits on each thread.`},model(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=e.spokes[t];return`${Ko[a].label} ${Re(_a(e.id,a))}.`},cue(e){let t=e.web.findIndex(o=>!o);if(t<0)return"";let a=_a(e.id,e.spokes[t]);return e.held===a?`[data-act="thread"][data-arg="${t}"]`:`[data-act="fact"][data-arg="${a}"]`},view(e,t){let a=e.spokes.length,o=e.web.every(Boolean);return n`<div class="web ${o?"done":""}">
      <div class="web-area">
        <svg class="web-svg" viewBox="0 0 200 200" aria-hidden="true">
          ${u([30,55,80].map(r=>`<polygon points="${Array.from({length:8},(i,s)=>{let l=s/8*Math.PI*2;return`${100+r*Math.cos(l)},${100+r*Math.sin(l)}`}).join(" ")}" fill="none" stroke="#b8c4ca" stroke-width="1.2"/>`).join("")+e.spokes.map((r,i)=>{let s=Tc(i,a);return`<line x1="100" y1="100" x2="${100+96*Math.cos(s)}" y2="${100+96*Math.sin(s)}" stroke="${e.web[i]?Ua:"#b8c4ca"}" stroke-width="${e.web[i]?3:1.5}" ${e.web[i]?"":'stroke-dasharray="4 4"'}/>`}).join(""))}
        </svg>
        <span class="web-word" role="img" aria-label="${e.id}"
          >${u(T(Ka[e.id].pic,"lg"))}<b>${e.id}</b></span
        >
        ${e.spokes.map((r,i)=>{let s=Tc(i,a);return n`<button
            class="web-thread ${e.web[i]?"has":""} ${t.wrongId===i?"nope":""} ${e.held?"ready":""}"
            style="left:${50+40*Math.cos(s)}%;top:${50+40*Math.sin(s)}%"
            data-act="thread"
            data-arg="${i}"
            data-drop="t${i}"
            aria-label="${Ko[r].label} ${e.web[i]?Re(e.web[i]):"empty"}"
          >
            <small>${Ko[r].label}</small>
            ${e.web[i]?u(`${T(vc(e.web[i]),"sm")}<span>${Re(e.web[i])}</span>`):u(T(Ko[r].pic,"sm"))}
          </button>`})}
        <span class="web-spider ${o?"home":""}" aria-hidden="true">🕷️</span>
      </div>
      <div class="web-cards" role="group" aria-label="Cards">
        ${e.cards.map(r=>n`<button
              ${ie(e.web.includes(r),"card")}
              class="web-card ${e.held===r?"held":""}"
              data-act="fact"
              data-arg="${r}"
              data-drag="${r}"
              aria-pressed="${e.held===r?"true":"false"}"
              ${o?"disabled":""}
            >
              ${u(T(vc(r),"sm"))}<span>${Re(r)}</span> ${fe(e.web.includes(r))}
            </button>`)}
      </div>
    </div>`},act:{fact(e,t,a){if(!(!e.cards.includes(a)||e.web.includes(a)))return e.held=e.held===a?null:a,"say"},thread(e,t,a){a=+a;let o=e.spokes[a];if(!o||e.web[a])return;if(!e.held)return t.sayNow="First pick a card.","step";let r=e.held;e.held=null;let i=_a(e.id,o);if(r!==i){t.wrongId=a;let s=e.spokes.findIndex(l=>_a(e.id,l)===r);return t.wrongSay=s>=0?`“${Re(r)}” is true, but it goes on the thread “${Ko[e.spokes[s]].label}”.`:o==="sound"?`“${e.id}” starts with “${e.id[0]}”, not ${Re(r)}.`:o==="group"?`${Ns(Xo(e.id))} is not ${Re(r)}.`:o==="where"?`You do not usually find ${Xo(e.id)} ${Re(r)}.`:o==="does"?`Can you ${Re(r).replace(/ it$/,"")} ${Xo(e.id)}? Not really!`:`${Ns(Xo(e.id))} does not have ${Re(r)}.`,"wrong"}return e.web[a]=r,e.web.every(Boolean)?(t.sayNow=_u(e),"right"):"step"}},drop(e,t,a,o){if(!(!/^t\d$/.test(o)||!e.cards.includes(a)))return e.held=a,this.act.thread(e,t,o.slice(1))},linger:()=>900,praise:()=>"The web is finished: you know a lot about that word!"};function Tc(e,t){return-Math.PI/2+e/t*Math.PI*2+(t===2?Math.PI/2:0)}function _u(e){let t=e.id;return e.spokes.map(a=>{let o=_a(t,a);return a==="group"?`${Ns(Xo(t))} is ${Re(o)}.`:a==="where"?`You find it ${Re(o)}.`:a==="does"?`You can ${Re(o)}.`:a==="has"?`It has ${Re(o)}.`:`“${t}” starts with “${t[0]}”.`}).join(" ")}var Ku="#2e3a3f",Ze={top:{name:"top shelf",say:"on the top shelf",opp:"bottom"},bottom:{name:"bottom shelf",say:"on the bottom shelf",opp:"top"},box:{name:"toy box",say:"in the toy box",opp:"mat"},mat:{name:"mat",say:"on the mat",opp:"box"}},st={ball:{pic:"ball",name:"ball"},car:{pic:"toy-car",name:"car"},teddy:{pic:"teddy-bear",name:"teddy"},duck:{pic:"duck",name:"duck"}},Lc={green:{say:"Green: do it.",fill:"#2fa84f",ink:"#1d6b34"},red:{say:"Red: stop! Keep still.",fill:"#d94b4b",ink:"#a8262a"},purple:{say:"Purple: do the opposite!",fill:"#8e5bd1",ink:"#6a35b0"}},Jo=(e,t)=>t==="red"?null:t==="purple"?Ze[e.spot].opp:e.spot;function Xu(e,t,a){let o=a?4:[5,6,7][e],r=e===2?t.shuffle(["green","green","red","red","purple","purple","purple"]).slice(0,o):t.shuffle(["green","green","green","red","red","green"]).slice(0,o),i=r.findIndex(h=>h!=="red");i>0&&r.unshift(...r.splice(i,1));let s={ball:"mat",car:"box",teddy:"top",duck:"bottom"},l=Object.keys(st).slice(0,e===0?3:4),d={...s};return{asks:r.map(h=>{let c=t.pick(l),f=Object.keys(Ze).filter(b=>Jo({spot:b},h)!==d[c]),g=t.pick(f),m=Jo({spot:g},h);return m&&(d[c]=m),{toy:c,spot:g,light:h}}),at:Object.fromEntries(l.map(h=>[h,s[h]]))}}var Ju=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="20" y="4" width="24" height="56" rx="8" fill="#3d4a50" stroke="${Ku}" stroke-width="3"/><circle cx="32" cy="16" r="7" fill="#d94b4b"/><circle cx="32" cy="32" r="7" fill="#8e5bd1"/><circle cx="32" cy="48" r="7" fill="#2fa84f"/></svg>`,jc={id:"lights",icon:Ju,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*83+String(s).length),d=N(t.child),p=Xu(d,l,t.child.calm);return{target:s,step:d,asks:p.asks,at:p.at,now:0,held:null}},say(e){let t=e.asks[e.now];return t?e.held?`Where does the ${st[e.held].name} go?`:`Teddy says: “Put the ${st[t.toy].name} ${Ze[t.spot].say}.” Look at the light!`:""},model(e){let t=e.asks[e.now];if(!t)return"";let a=Jo(t,t.light);return a?t.light==="purple"?`Purple means the opposite: not ${Ze[t.spot].say} but ${Ze[a].say}.`:`Green means do it: put the ${st[t.toy].name} ${Ze[a].say}.`:"The light is red: tap “Stay still” and move nothing."},cue(e){let t=e.asks[e.now];if(!t)return"";let a=Jo(t,t.light);return a?e.held===t.toy?`[data-act="spot"][data-arg="${a}"]`:`[data-act="toy"][data-arg="${t.toy}"]`:'[data-act="still"]'},view(e,t){let a=e.asks[e.now]||e.asks[e.asks.length-1],o=e.now>=e.asks.length,r=l=>Object.keys(e.at).filter(d=>e.at[d]===l),i=l=>n`<button
        class="lt-toy ${e.held===l?"held":""}"
        data-act="toy"
        data-arg="${l}"
        data-drag="${l}"
        aria-pressed="${e.held===l?"true":"false"}"
        aria-label="${st[l].name}, ${Ze[e.at[l]].say}"
        ${o?"disabled":""}
      >
        ${u(T(st[l].pic,"lt-pic"))}<span>${st[l].name}</span>
      </button>`,s=(l,d="")=>n`<div
        class="lt-spot lt-${l} ${t.wrongId===l?"nope":""} ${e.held?"ready":""}"
        data-drop="s-${l}"
      >
        <button
          class="lt-target"
          data-act="spot"
          data-arg="${l}"
          aria-label="${Ze[l].name}"
          ${o?"disabled":""}
        ></button>
        <span class="lt-toys">${r(l).map(i)}</span>
        ${u(d)}
        <small aria-hidden="true">${Ze[l].name}</small>
      </div>`;return n`<div class="lt ${o?"done":""}">
      <div class="lt-ask">
        <div
          class="lt-light ${a.light} ${t.wrongId==="still"?"nope":""}"
          role="img"
          aria-label="The light is ${a.light}"
        >
          ${["red","purple","green"].filter(l=>e.step===2||l!=="purple").map(l=>u(`<i class="${l} ${a.light===l&&!o?"on":""}"></i>`))}
        </div>
        <p class="lt-says">
          ${u(T("teddy-bear","sm"))}<span
            >“Put the ${st[a.toy].name} ${Ze[a.spot].say}.”<br /><b style="color:${Lc[a.light].ink}"
              >${Lc[a.light].say}</b
            ></span
          >
        </p>
        <button
          class="lt-still ${t.wrongId==="still"?"nope":""}"
          data-act="still"
          ${o?"disabled":""}
        >
          <span class="tok" aria-hidden="true"><span class="tok-emoji">✋</span></span
          >Stay still
        </button>
      </div>
      <div class="lt-room">
        <div class="lt-shelves">${s("top")}${s("bottom")}</div>
        <div class="lt-floor">
          ${s("box",'<span class="lt-box-front" aria-hidden="true"></span>')}${s("mat")}
        </div>
      </div>
      <p class="lt-count" aria-live="polite">${Math.min(e.now,e.asks.length)} of ${e.asks.length} done</p>
    </div>`},act:{toy(e,t,a){if(!(!st[a]||!e.at[a]||e.now>=e.asks.length))return e.held=e.held===a?null:a,"say"},spot(e,t,a){let o=e.asks[e.now];if(!o||!Ze[a])return;if(!e.held)return t.sayNow="First pick a toy.","step";let r=e.held;e.held=null;let i=Jo(o,o.light);return i?r!==o.toy?(t.wrongId=a,t.wrongSay=`Teddy asked for the ${st[o.toy].name}, not the ${st[r].name}.`,"wrong"):a!==i?(t.wrongId=a,t.wrongSay=o.light==="purple"?`The light is purple: do the opposite. Not ${Ze[o.spot].say}, but ${Ze[i].say}.`:`Teddy said ${Ze[o.spot].say}.`,"wrong"):(e.at[r]=a,zc(e,t,o.light==="purple"?"The opposite, yes!":"Done!")):(t.wrongId="still",t.wrongSay="Stop! The light is red: red means keep still. The toy stays where it was.","wrong")},still(e,t){let a=e.asks[e.now];if(a)return e.held=null,a.light!=="red"?(t.wrongId="still",t.wrongSay=a.light==="green"?"The light is green: green means go. Move the toy.":"Purple means do the opposite: move the toy.","wrong"):zc(e,t,"You stopped. Red means stop!")}},drop(e,t,a,o){if(!(!st[a]||!/^s-/.test(o)))return e.held=a,this.act.spot(e,t,o.slice(2))},linger:()=>600,doneSay:()=>"All tidy! You checked the light before every move.",praise:()=>"You checked the light every time before you moved."};function zc(e,t,a){if(e.now++,e.now>=e.asks.length)return t.sayNow=`${a} All tidy!`,"right";let o=e.asks[e.now];return t.sayNow=`${a} New light: ${o.light}.`,"step"}var R="#2b2118",Ge={red:"#e0483b",blue:"#3f86d6",yellow:"#f4c430",green:"#4f9e3a"},eg=Object.keys(Ge),Wt=60,Bt=34,ei=8,ti=3,Jr=4;function Os(e,t,a){let o=a-Bt,r=Ge[e],i=e==="blue"?`<path d="M${t+6} ${o+Bt/2}H${t+Wt-6}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`:e==="green"?`<circle cx="${t+Wt/3}" cy="${o+Bt/2}" r="3.5" fill="#fff" opacity=".8"/><circle cx="${t+2*Wt/3}" cy="${o+Bt/2}" r="3.5" fill="#fff" opacity=".8"/>`:"";return`<g class="bb-block"><rect x="${t+10}" y="${o-6}" width="12" height="8" rx="2" fill="${r}" stroke="${R}" stroke-width="2"/><rect x="${t+Wt-22}" y="${o-6}" width="12" height="8" rx="2" fill="${r}" stroke="${R}" stroke-width="2"/><rect x="${t}" y="${o}" width="${Wt}" height="${Bt}" rx="4" fill="${r}" stroke="${R}" stroke-width="2.5"/>${i}</g>`}var ai=(e,t,a)=>e.map((o,r)=>Os(o,t,a-r*Bt)).join(""),wa=e=>e.filter(t=>t.length),Cs=(e,t)=>JSON.stringify(wa(e))===JSON.stringify(wa(t));function Ac(e,t="bb-model"){let a=wa(e),o=Math.max(2,...a.map(l=>l.length)),r=a.length*Wt+(a.length-1)*ei+40,i=o*Bt+18,s=a.map((l,d)=>ai(l,20+d*(Wt+ei),i)).join("");return`<svg viewBox="0 0 ${r} ${i+14}" class="${t}" aria-hidden="true"><rect x="4" y="${i}" width="${r-8}" height="10" rx="3" fill="#c8935a" stroke="${R}" stroke-width="2.5"/>${s}</svg>`}function tg(e){return wa(e).map(t=>t.length===1?t[0]:[...t].reverse().join(" on top of ")).join(", next to ")}function Hs(e,t,a){let o=t.length;if(o<2||e==="tower")return[t];if(e==="row"&&o<=ti)return t.map(s=>[s]);let r=o===2?a.next()<.5?[2]:[1,1]:o===3?a.pick([[2,1],[1,2]]):a.pick([[2,2],[3,1],[1,3],[2,1,1],[1,2,1],[1,1,2]]),i=0;return r.map(s=>t.slice(i,i+=s))}var Qe=(e,t="0 0 64 64",a="bb-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,Ic=Qe(`<rect x="6" y="112" width="148" height="10" rx="3" fill="#c8935a" stroke="${R}" stroke-width="2.5"/>${ai(["red","blue"],50,112)}<path d="M4 76Q18 44 44 26M156 76Q142 44 116 26" stroke="#5b7fbf" stroke-width="14" stroke-linecap="round" fill="none"/>${Os("yellow",50,32)}<rect x="38" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${R}" stroke-width="2.5"/><rect x="105" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${R}" stroke-width="2.5"/><path d="M49 18H55M49 25H55M49 32H55M111 18H105M111 25H105M111 32H105" stroke="${R}" stroke-width="2" stroke-linecap="round"/>`,"0 -12 160 136","bb-pic bb-hands"),ag=e=>{let t=wa(e),a=t.length*Wt+(t.length-1)*ei,o=14+a+22;return Qe(`<rect x="4" y="112" width="${o+34}" height="10" rx="3" fill="#c8935a" stroke="${R}" stroke-width="2.5"/><g transform="translate(14 0)">${t.map((r,i)=>ai(r,i*(Wt+ei),112)).join("")}</g><path d="M${o} 112V26L${o+14} 18V104Z" fill="#7a5fb0" stroke="${R}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${o+14} 18L${o+26} 22V108L${o+14} 104Z" fill="#efe6cf" stroke="${R}" stroke-width="2.5" stroke-linejoin="round"/>`,`0 0 ${o+42} 128`,"bb-pic bb-barrier")},og=Qe(`<path d="M8 12H56Q60 12 60 16V40Q60 44 56 44H26L14 56V44H8Q4 44 4 40V16Q4 12 8 12Z" fill="#fff" stroke="${R}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="4" fill="${R}"/><circle cx="32" cy="28" r="4" fill="${R}"/><circle cx="44" cy="28" r="4" fill="${R}"/>`),rg=Qe(`<circle cx="32" cy="32" r="26" fill="#f2c7a5" stroke="${R}" stroke-width="2.5"/><path d="M18 30Q23 35 28 30M36 30Q41 35 46 30" fill="none" stroke="${R}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 44Q32 48 40 44" fill="none" stroke="${R}" stroke-width="2.5" stroke-linecap="round"/>`),ig=Qe(`<circle cx="32" cy="32" r="27" fill="#4f7fd1" stroke="${R}" stroke-width="2.5"/><path d="M24 18L44 32L24 46Z" fill="#fff" stroke="${R}" stroke-width="2" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),sg=Qe(`<rect x="20" y="6" width="24" height="44" rx="5" fill="#fff" stroke="${R}" stroke-width="3"/><rect x="25" y="14" width="14" height="10" fill="${Ge.red}"/><rect x="25" y="24" width="14" height="10" fill="${Ge.blue}"/><path d="M8 40Q8 58 32 58Q50 58 54 46M48 52L54 46L58 53" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),ng=Qe(`<path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke="${R}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" fill="${R}"/><path d="M10 54L54 10" stroke="#d1453b" stroke-width="5" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),lg=Qe(`<rect x="6" y="6" width="52" height="52" rx="10" fill="#e3f2dc" stroke="${R}" stroke-width="2.5"/><path d="M16 33L28 45L49 20" fill="none" stroke="#3d8a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Pc=Qe('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',"0 0 64 64","bb-btn-pic"),dg=Qe(`<path d="M10 40L34 16L50 32L30 52H18Z" fill="#f3b6c6" stroke="${R}" stroke-width="3" stroke-linejoin="round"/><path d="M22 28L38 44M30 52H54" stroke="${R}" stroke-width="3" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),cg=Qe(`<rect x="4" y="30" width="22" height="16" rx="2" fill="${Ge.red}" stroke="${R}" stroke-width="2.5"/><rect x="4" y="46" width="22" height="16" rx="2" fill="${Ge.blue}" stroke="${R}" stroke-width="2.5"/><rect x="38" y="30" width="22" height="16" rx="2" fill="${Ge.red}" stroke="${R}" stroke-width="2.5"/><rect x="38" y="46" width="22" height="16" rx="2" fill="${Ge.blue}" stroke="${R}" stroke-width="2.5"/><path d="M26 16H38M30 10L24 16L30 22M34 10L40 16L34 22" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),pg={"on top":Qe(`<rect x="4" y="60" width="56" height="3" fill="${R}"/><rect x="16" y="40" width="32" height="20" rx="3" fill="#c9ced6" stroke="${R}" stroke-width="2.5"/><rect x="16" y="20" width="32" height="20" rx="3" fill="#fff" stroke="${R}" stroke-width="2.5"/><path d="M32 4V14M27 9L32 14L37 9" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),"next to":Qe(`<rect x="2" y="56" width="60" height="3" fill="${R}"/><rect x="4" y="34" width="26" height="22" rx="3" fill="#c9ced6" stroke="${R}" stroke-width="2.5"/><rect x="34" y="34" width="26" height="22" rx="3" fill="#fff" stroke="${R}" stroke-width="2.5"/><path d="M20 20H44M38 14L44 20L38 26" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),yes:Qe('<path d="M12 33L26 47L52 18" fill="none" stroke="#3d8a3a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),"change it":Pc.replace("bb-btn-pic","bb-pic")},Oc=e=>Qe(Os(e,2,58).replace(/<g class="bb-block">/,"<g>"),"0 0 64 64"),Nc=e=>Ge[e]?Oc(e):pg[e],Cc=["card1","tell","compare","card2","look","card3","build"],Ps=e=>e.colours.filter(t=>!e.built.some(a=>a.includes(t)));function Hc(e){for(let t=0;t<ti;t++){let a=e.second[t]||[];if(e.built[t].some((r,i)=>a[i]!==r))return{take:t}}for(let t=0;t<ti;t++){let a=e.second[t]||[],o=e.built[t];if(o.length<a.length){let r=a[o.length];return e.picked===r?{put:t}:{pick:r}}}return null}var Wc={id:"barrier",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="2" y="54" width="60" height="6" rx="2" fill="#c8935a" stroke="${R}" stroke-width="2.5"/><rect x="6" y="38" width="18" height="16" rx="2" fill="${Ge.red}" stroke="${R}" stroke-width="2.5"/><rect x="6" y="22" width="18" height="16" rx="2" fill="${Ge.blue}" stroke="${R}" stroke-width="2.5"/><path d="M30 54V14L36 10V50Z" fill="#7a5fb0" stroke="${R}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="38" width="18" height="16" rx="2" fill="${Ge.red}" stroke="${R}" stroke-width="2.5"/><rect x="40" y="22" width="18" height="16" rx="2" fill="${Ge.blue}" stroke="${R}" stroke-width="2.5"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=y(r+o*37),d=de(t.child),p=t.child.calm||d==="3-5"?2:d==="8-12"&&o>0?4:3,h=l.shuffle(eg).slice(0,p),c=Hs(s,h,l),f=c;for(let g=0;g<12&&Cs(f,c);g++)f=Hs(g<6?s:l.pick(["tower","row","mixed"]),l.shuffle(h),l);return Cs(f,c)&&(f=Hs(s==="tower"?"row":"tower",[...h].reverse(),l)),{kind:s,colours:h,first:c,second:wa(f),phase:"card1",said:[],retell:0,built:Array.from({length:ti},()=>[]),picked:null,checked:!1}},say(e){switch(e.phase){case"card1":return"Your turn to tell me! You will see some blocks. Tell your grown-up how to build them.";case"tell":return e.retell?"What is different? Tell me what to change.":"Tell your grown-up how to build it: point, sign, say it or use the board.";case"compare":return"Turn the phone round. Is the grown-up’s building the same as the picture?";case"card2":return"My turn to tell you. Look away while the grown-up looks at the picture.";case"look":return"Grown-up: build this with your blocks behind the barrier, then hide the picture.";case"card3":return"Your turn to build! Listen to your grown-up and build it here.";default:return e.checked?"Not the same yet. Talk about what is different, then change it.":"Listen and build. Tap a block, then tap where it goes. Then compare."}},doneSay:()=>"Same! You told me, I built it. I told you, you built it.",donePic:e=>Ac(e.second,"bb-done-pic"),model(e){switch(e.phase){case"card1":case"card2":case"card3":return"When you are both ready, tap Ready.";case"tell":return`Start with the bottom block: “${wa(e.first)[0][0]}”. Then say what goes on top or next to it.`;case"compare":return"Look at both. If they match, tap Same. If not, tap Not yet and talk about it.";case"look":return"Grown-up: build it, then tap Hide it.";default:{let t=Hc(e);return t?t.take!==void 0?"Tap the top block to take it off.":t.pick?`Find the ${t.pick} block.`:"Now tap where it goes.":"Tap Compare."}}},cue(e){switch(e.phase){case"card1":case"card2":case"card3":return'[data-act="bbReady"]';case"tell":return'[data-act="bbReveal"]';case"compare":return'[data-act="bbSame"]';case"look":return'[data-act="bbHide"]';default:{let t=Hc(e);return t?t.pick?`[data-act="bbPick"][data-arg="${t.pick}"]`:`[data-act="bbPut"][data-arg="${t.take??t.put}"]`:'[data-act="bbCheck"]'}}},focus(e){return/^card/.test(e.phase)?'[data-act="bbReady"]':e.phase==="tell"?'[data-act="bbSay"]':e.phase==="compare"?'[data-act="bbSame"]':e.phase==="look"?'[data-act="bbHide"]':e.picked?'[data-act="bbPut"]':Ps(e).length?'[data-act="bbPick"]':'[data-act="bbCheck"]'},view(e,t){let a=n`<button class="bb-ready" data-act="bbReady">${u(ig)} Ready</button>`,o=(l,d,p,h,c)=>n`<div class="bb bb-card-wrap">
        <div class="bb-card" role="group" aria-label="${l}">
          <p class="bb-card-title">${l}</p>
          <div class="bb-card-pic">${u(d)}</div>
          <p class="bb-card-who">${u(h)}<span>${p}</span></p>
          ${c?n`<p class="bb-card-note">${c}</p>`:""} ${a}
        </div>
      </div>`;if(e.phase==="card1")return o("Your turn to tell me",ag(e.first),"My turn to build",Ic,"Grown-up: sit behind a book or box lid with the same blocks.");if(e.phase==="card2")return o("My turn to tell you",rg,"Look away until the next card","","Grown-up: the next screen is for you.");if(e.phase==="card3")return o("Your turn to build",Ic,"My turn to tell you",og,"Grown-up: look at your blocks and tell. Keep them behind the barrier.");let r=(l,d)=>n`<div class="bb-model-box" role="img" aria-label="${d}: ${tg(l)}">
        ${u(Ac(l))}
      </div>`;if(e.phase==="tell"){let l=[...e.colours,"on top","next to","yes","change it"];return n`<div class="bb bb-tell">
        ${r(e.first,"Your blocks")}
        <div class="bb-board" role="group" aria-label="Talking board">
          ${l.map(d=>n`<button class="bb-word ${Ge[d]?"is-colour":""}" data-act="bbSay" data-arg="${d}">
                ${u(Nc(d))}<span>${d}</span>
              </button>`)}
        </div>
        <div class="bb-strip" role="group" aria-label="What you said">
          ${e.said.length?e.said.map(d=>n`<span class="bb-said">${u(Nc(d))}<span>${d}</span></span>`):n`<span class="bb-strip-empty">Your words show here</span>`}
          ${e.said.length?n`<button class="bb-clear" data-act="bbClear" aria-label="Clear the words">
                ${u(dg)}<span>Clear</span>
              </button>`:""}
        </div>
        <button class="bb-go" data-act="bbReveal">${u(sg)} Built it? Show the grown-up</button>
      </div>`}if(e.phase==="compare")return n`<div class="bb bb-compare">
        ${r(e.first,"The picture")}
        <p class="bb-note">Grown-up: put your building next to the picture.</p>
        <div class="bb-pair" role="group" aria-label="Is it the same?">
          <button class="bb-same" data-act="bbSame">${u(lg)} Same</button>
          <button class="bb-diff" data-act="bbDiff">${u(Pc)} Not yet</button>
        </div>
      </div>`;if(e.phase==="look")return n`<div class="bb bb-look">
        ${r(e.second,"Grown-up’s blocks")}
        <p class="bb-note">Grown-up: build this with your blocks, behind the barrier.</p>
        <button class="bb-go" data-act="bbHide">${u(ng)} Hide it</button>
      </div>`;let i=Ps(e),s=l=>{let d=e.built[l],p=["Left","Middle","Right"][l],h=d.length?`${p} place: ${[...d].reverse().join(" on top of ")}.`:`${p} place: empty.`;return e.picked?`${h} Put the ${e.picked} block here.`:d.length?`${h} Take the ${d[d.length-1]} block off.`:h};return n`<div class="bb bb-build ${e.checked?"checked":""}">
      <div class="bb-tray" data-drop="tray" role="group" aria-label="Your blocks">
        ${(i.length?e.colours:[]).map(l=>n`<button
              ${ie(!i.includes(l),"gap")}
              class="bb-piece ${e.picked===l?"on":""}"
              data-act="bbPick"
              data-arg="${l}"
              data-drag="b:${l}"
              aria-pressed="${e.picked===l}"
              aria-label="${l} block"
            >
              ${u(Oc(l))}
            </button>`)}
        ${i.length?"":n`<span class="bb-tray-empty">All your blocks are on the table</span>`}
      </div>
      <div class="bb-table-row">
        <div class="bb-table" role="group" aria-label="Your building">
          ${e.built.map((l,d)=>n`<button
                class="bb-col ${t.wrongId==="c"+d?"nope":""}"
                data-act="bbPut"
                data-arg="${d}"
                data-drop="c${d}"
                ${l.length?n`data-drag="t${d}"`:""}
                aria-label="${s(d)}"
              >
                ${u(`<svg viewBox="0 0 76 ${Jr*Bt+30}" aria-hidden="true">${ai(l,8,Jr*Bt+18)}</svg>`)}
              </button>`)}
        </div>
        ${e.checked?n`<div class="bb-reveal">
              <b>Grown-up’s blocks</b>
              ${r(e.second,"Grown-up’s blocks")}
            </div>`:""}
      </div>
      <button class="bb-go" data-act="bbCheck">${u(cg)} Compare</button>
    </div>`},undo(e,t){if(t.done||e.phase!=="build")return null;if(e.picked)return["bbPick",e.picked];let a=(e.moves||[]).filter(o=>{var r;return(r=e.built[o])==null?void 0:r.length}).at(-1);return a===void 0?null:["bbPut",String(a)]},act:{bbReady(e,t){if(!(t.done||!/^card/.test(e.phase)))return e.phase=Cc[Cc.indexOf(e.phase)+1],"say"},bbSay(e,t,a){if(!(t.done||e.phase!=="tell"))return e.said=[...e.said,a].slice(-8),t.sayNow=a,"step"},bbClear(e,t){if(!(t.done||e.phase!=="tell"))return e.said=[],"step"},bbReveal(e,t){if(!(t.done||e.phase!=="tell"))return e.phase="compare","say"},bbSame(e,t){if(!(t.done||e.phase!=="compare"))return e.phase="card2","say"},bbDiff(e,t){if(!(t.done||e.phase!=="compare"))return e.retell++,e.said=[],e.phase="tell","say"},bbHide(e,t){if(!(t.done||e.phase!=="look"))return e.phase="card3","say"},bbPick(e,t,a){if(!(t.done||e.phase!=="build"||!Ps(e).includes(a)))return e.picked=e.picked===a?null:a,"step"},bbPut(e,t,a){if(t.done||e.phase!=="build")return;let o=e.built[+a];if(o){if(e.picked)return o.length>=Jr?(t.sayNow="That tower is tall enough. Try another place.","step"):(o.push(e.picked),e.moves=[...e.moves||[],+a],e.picked=null,"step");if(o.length){o.pop();let r=(e.moves||[]).lastIndexOf(+a);return r>=0&&e.moves.splice(r,1),"step"}return t.sayNow="Tap a block first, then tap here.","step"}},bbCheck(e,t){if(!(t.done||e.phase!=="build"))return Cs(e.built,e.second)?"right":(e.checked=!0,"say")}},drop(e,t,a,o){if(!(t.done||e.phase!=="build")){if(a.startsWith("b:")&&/^c\d$/.test(o))return e.picked=a.slice(2),this.act.bbPut(e,t,o.slice(1));if(/^t\d$/.test(a)){let r=e.built[+a.slice(1)];if(!(r!=null&&r.length))return;if(o==="tray")return r.pop(),e.picked=null,"step";if(/^c\d$/.test(o)&&o.slice(1)!==a.slice(1)){let i=e.built[+o.slice(1)];return i.length>=Jr?void 0:(i.push(r.pop()),"step")}}}},praise:()=>"Same! You listened and built it."};var Y="#2b2118",ii=(e,t="0 0 64 64",a="ms-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,ri={brush:`<path d="M14 58L40 22" stroke="#c4874f" stroke-width="7" stroke-linecap="round"/><path d="M38 25L44 17" stroke="#9aa3ad" stroke-width="9"/><path d="M42 19Q48 6 56 4Q56 14 46 22Z" fill="#e0483b" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/>`,sponge:`<rect x="10" y="30" width="44" height="28" rx="7" fill="#f6d55c" stroke="${Y}" stroke-width="3"/><circle cx="22" cy="40" r="3" fill="#d9b43a"/><circle cx="36" cy="48" r="3.5" fill="#d9b43a"/><circle cx="44" cy="38" r="2.5" fill="#d9b43a"/><circle cx="18" cy="51" r="2" fill="#d9b43a"/>`,can:`<path d="M14 30H42V58H14Z" fill="#4f9e3a" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/><path d="M42 40L58 24" stroke="#4f9e3a" stroke-width="6" stroke-linecap="round"/><path d="M54 20L62 28" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><path d="M18 30Q28 14 38 30" fill="none" stroke="${Y}" stroke-width="3"/>`,cup:`<path d="M18 30H44L41 58H21Z" fill="#fff" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/><path d="M44 36Q54 38 50 48Q48 52 42 52" fill="none" stroke="${Y}" stroke-width="3"/><path d="M20 38H42" stroke="#7cc4e8" stroke-width="4"/>`},oi=(e,t="ms-pic")=>ii(ri[e],"0 0 64 64",t),ut={paint:{name:"Painting",missing:"brush",other:"sponge",missingWord:"the brush",otherWord:"the sponge",problem:"Time to paint! But the brush is missing.",ask:"Brush, please",use:"Use the sponge",doing:"paint",parts:[{id:"sun",word:"the sun",colour:"#f4c430"},{id:"house",word:"the house",colour:"#e0483b"},{id:"tree",word:"the tree",colour:"#4f9e3a"}],done:{ask:"You asked for the brush. Look at your brush strokes!",other:"You found another way. Look at your sponge prints!",help:"You asked for help, we found the brush together, and you painted it!",finish:"You said you are finished. That is fine: Teddy puts the paints away."}},water:{name:"Watering the plants",missing:"can",other:"cup",missingWord:"the watering can",otherWord:"a cup",problem:"Time to water the plants! But the watering can is missing.",ask:"Watering can, please",use:"Use a cup",doing:"water",parts:[{id:"red",word:"the first plant",colour:"#e0483b"},{id:"yellow",word:"the middle plant",colour:"#f4c430"},{id:"purple",word:"the last plant",colour:"#9061c2"}],done:{ask:"You asked for the watering can. The plants have flowers!",other:"You found another way: a cup works too. The plants have flowers!",help:"You asked for help, we found the watering can together, and the plants have flowers!",finish:"You said you are finished. That is fine: the plants can wait for later."}}},xa={table:{word:"Under the table",pic:`<rect x="6" y="18" width="52" height="7" rx="2" fill="#b8865a" stroke="${Y}" stroke-width="2.5"/><path d="M12 25V58M52 25V58" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/><path d="M20 58H44" stroke="${Y}" stroke-width="2" stroke-dasharray="3 3"/>`},box:{word:"In the box",pic:`<path d="M8 26H56V58H8Z" fill="#d79a55" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/><path d="M8 26L16 14H48L56 26" fill="#e7b277" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/>`},curtain:{word:"Behind the curtain",pic:`<path d="M8 6H56" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><path d="M10 6Q14 32 8 58H30Q26 32 30 6Z" fill="#7a5fb0" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 6Q38 32 34 58H56Q50 32 54 6Z" fill="#7a5fb0" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/>`}};function Bc(e,t,a){let o=t.colour;if(e==="paint"){let p={sun:`<circle cx="50" cy="52" r="30" fill="${a?o+"55":"#fff"}" stroke="${Y}" stroke-width="3"/><path d="M50 8V16M50 88V96M6 52H14M86 52H94M19 21L25 27M75 77L81 83M81 21L75 27M25 77L19 83" stroke="${Y}" stroke-width="3" stroke-linecap="round"/>`,house:`<path d="M24 50H76V90H24Z" fill="${a?o+"55":"#fff"}" stroke="${Y}" stroke-width="3"/><path d="M18 50L50 18L82 50Z" fill="${a?o+"55":"#fff"}" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="68" width="12" height="22" fill="#fff" stroke="${Y}" stroke-width="2.5"/>`,tree:`<rect x="44" y="62" width="12" height="30" fill="${a?"#8a5a2b55":"#fff"}" stroke="${Y}" stroke-width="3"/><circle cx="50" cy="40" r="26" fill="${a?o+"55":"#fff"}" stroke="${Y}" stroke-width="3"/>`}[t.id],h={sun:"M30 42Q50 30 70 42M26 54Q50 42 74 54M30 66Q50 56 70 66",house:"M30 58H70M30 70H42M58 70H70M30 82H42M58 82H70M34 44L50 28L66 44",tree:"M32 32Q50 22 68 32M28 44Q50 34 72 44M34 56Q50 48 66 56"}[t.id],c={sun:[[40,42],[60,42],[50,56],[38,62],[62,62]],house:[[34,60],[66,60],[34,78],[66,78],[50,38]],tree:[[38,32],[60,30],[50,44],[36,50],[64,50]]}[t.id],f=a==="brush"?`<path d="${h}" fill="none" stroke="${o}" stroke-width="7" stroke-linecap="round"/>`:a==="sponge"?c.map(([g,m])=>`<rect x="${g-7}" y="${m-6}" width="14" height="12" rx="3" fill="${o}"/><circle cx="${g-2}" cy="${m-1}" r="1.6" fill="#fff" opacity=".7"/><circle cx="${g+3}" cy="${m+2}" r="1.4" fill="#fff" opacity=".7"/>`).join(""):"";return ii(p+f,"0 0 100 100","ms-part-art")}let r=`<path d="M28 70H72L66 96H34Z" fill="#c4613f" stroke="${Y}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70H72" stroke="${Y}" stroke-width="3"/><ellipse cx="50" cy="71" rx="20" ry="3" fill="${a?"#3e2a1a":"#7a5236"}"/>`,i=`<path d="M50 70V58" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q40 54 38 60Q44 64 50 62ZM50 60Q60 52 62 58Q56 62 50 60Z" fill="#79b84a" stroke="${Y}" stroke-width="1.5"/>`,s=[0,72,144,216,288].map(p=>{let h=p*Math.PI/180;return`<circle cx="${(50+9*Math.sin(h)).toFixed(1)}" cy="${(26-9*Math.cos(h)).toFixed(1)}" r="7" fill="${t.colour}" stroke="${Y}" stroke-width="1.5"/>`}).join(""),l=`<path d="M50 70V30" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 56Q38 46 34 54Q42 60 50 56ZM50 48Q62 38 66 46Q58 52 50 48Z" fill="#79b84a" stroke="${Y}" stroke-width="1.5"/>${s}<circle cx="50" cy="26" r="5" fill="#f6d55c" stroke="${Y}" stroke-width="1.5"/>`,d=a==="can"?'<path d="M84 8Q70 30 62 68M90 12Q78 34 68 68" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-linecap="round" opacity=".9"/>':a==="cup"?'<path d="M58 54Q60 58 58 60Q56 58 58 54ZM66 48Q68 52 66 54Q64 52 66 48ZM62 62Q64 66 62 68Q60 66 62 62Z" fill="#7cc4e8"/><path d="M54 68Q60 64 66 68" fill="none" stroke="#7cc4e8" stroke-width="2.5"/>':"";return ii(r+(a?l:i)+d,"0 0 100 100","ms-part-art")}function hg(e){let t=ut[e.scene],a=xe({mood:e.how?"happy":"ok"}).replace('<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"','<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'),o=132,r=`<rect x="20" y="${o}" width="230" height="12" rx="4" fill="#b8865a" stroke="${Y}" stroke-width="3"/><path d="M34 144V206M236 144V206" stroke="#8f6a43" stroke-width="10" stroke-linecap="round"/>`,i=(p,h,c=44,f=!1)=>`<svg x="${h}" y="${o-c*58/64}" width="${c}" height="${c}" viewBox="0 0 64 64"${f?' opacity=".8"':""}>${f?ri[p].replace(/stroke="#2b2118"/g,'stroke="#2b2118" stroke-dasharray="4 3"').replace(/fill="[^"]+"/g,'fill="none"'):ri[p]}</svg>`,s;if(e.scene==="paint"){let p=["#f4c430","#e0483b","#4f9e3a"].map((c,f)=>`<path d="M${48+f*30} ${o-18}H${70+f*30}L${68+f*30} ${o}H${50+f*30}Z" fill="#fff" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${59+f*30}" cy="${o-18}" rx="11" ry="3" fill="${c}" stroke="${Y}" stroke-width="2"/>`).join(""),h=`<path d="M154 ${o-34}H180V${o}H154Z" fill="#dff0f7" stroke="${Y}" stroke-width="2.5"/>`;s=`<rect x="56" y="14" width="130" height="92" fill="#fff" stroke="${Y}" stroke-width="3"/><circle cx="62" cy="20" r="3" fill="#d1453b"/><circle cx="180" cy="20" r="3" fill="#d1453b"/>${p}${h}${e.tool?"":`<svg x="148" y="${o-70}" width="40" height="40" viewBox="0 0 64 64" opacity=".6">${ri.brush.replace(/fill="[^"]+"/g,'fill="none"').replace(/stroke="(#[0-9a-f]+)"/g,'stroke="$1" stroke-dasharray="4 3"')}</svg>`}${e.tool==="sponge"?"":i("sponge",196,46)}`}else{let p=ut.water.parts.map((h,c)=>`<svg x="${30+c*46}" y="${o-59.5}" width="62" height="62" viewBox="0 0 100 100">${Bc("water",h,null).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`).join("");s=`<path d="M108 34V46Q108 54 116 54" fill="none" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="32" r="3" fill="${Y}"/>${e.tool?"":i("can",94,50,!0).replace(/ y="[^"]+"/,' y="46"')}${p}${e.tool==="cup"?"":i("cup",196,40)}`}let l=`<rect x="212" y="18" width="76" height="70" fill="#cfe6f2" stroke="#a88a63" stroke-width="4"/><path d="M250 18V88M212 53H288" stroke="#a88a63" stroke-width="3"/><path d="M204 12H296" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><path d="M206 12Q210 50 204 96H226Q222 50 226 12Z" fill="#7a5fb0" stroke="${Y}" stroke-width="2" stroke-linejoin="round"/><path d="M274 12Q278 50 274 96H294Q290 50 294 12Z" fill="#7a5fb0" stroke="${Y}" stroke-width="2" stroke-linejoin="round"/>`,d=`<path d="M256 176H296V200H256Z" fill="#d79a55" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/><path d="M256 176L262 168H290L296 176" fill="#e7b277" stroke="${Y}" stroke-width="2.5" stroke-linejoin="round"/>`;return`<svg viewBox="0 0 400 214" class="ms-room" aria-hidden="true"><rect width="400" height="214" fill="#f6eedd"/><rect y="200" width="400" height="14" fill="#e3caa1"/><path d="M0 200H400" stroke="#cdb185" stroke-width="3"/>${l}${d}${r}${s}${a}</svg>`}var Ec={id:"missing",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="40" height="32" fill="#fff" stroke="${Y}" stroke-width="3"/><circle cx="20" cy="22" r="7" fill="#f4c430" stroke="${Y}" stroke-width="2"/><path d="M30 40L44 26" stroke="${Y}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="48" cy="46" r="13" fill="#4f7fd1" stroke="${Y}" stroke-width="3"/><path d="M44 42Q44 37 48 37Q53 37 52 42Q51 45 48 46V49M48 53V54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag),l=ut[s]?s:"paint";i.bag.push(l);let d=y(r+o*41),p=t.child.calm||de(t.child)==="3-5"?2:3;return{target:l,scene:l,parts:ut[l].parts.slice(0,p).map(h=>h.id),phase:"choose",how:null,tool:null,held:!1,hidden:d.pick(Object.keys(xa)),looked:[],done:[]}},say(e){let t=ut[e.scene];if(e.phase==="choose")return`${t.problem} What will you do?`;if(e.phase==="look")return"Teddy: “Let’s look together. Where could it be?”";let a=t.doing==="paint"?"Paint the picture":"Water the plants",o=e.tool==="can"?"watering can":e.tool,r=t.doing==="paint"?"part":"plant";return e.done.length||e.held?`${a}: tap the next ${r}, or drag the ${o} there.`:`${e.how==="ask"?"Teddy: “Here you are!” ":e.how==="help"?"Found it! ":""}${a} with the ${o}: tap it, then tap a ${r}.`},doneSay:e=>ut[e.scene].done[e.how],donePic:e=>e.how==="finish"?Tt("finished"):oi(e.tool,"ms-done-pic"),how:e=>e.how,model(e){let t=ut[e.scene];if(e.phase==="choose")return`Any of these works: “${t.ask}”, ${t.use.toLowerCase()}, ask for help, or say you are finished.`;if(e.phase==="look")return`Look ${xa[e.hidden].word.toLowerCase()}.`;if(!e.held)return`Tap the ${e.tool==="can"?"watering can":e.tool} to pick it up.`;let a=t.parts.find(o=>e.parts.includes(o.id)&&!e.done.includes(o.id));return a?`Now tap ${a.word}.`:""},cue(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return`[data-act="msLook"][data-arg="${e.hidden}"]`;if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:null},focus(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return'[data-act="msLook"]:not([disabled])';if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:'[data-act="msTool"]'},view(e){let t=ut[e.scene],a=n`<div class="ms-room-box">
      <p class="visually-hidden">
        ${t.problem}
        ${e.scene==="paint"?"On the table: paint pots, an empty brush jar and a sponge. A blank sheet of paper is on the wall.":"On the table: three plants in pots and a cup. The hook for the watering can is empty."}
        Teddy is standing by a box on the floor and a window with curtains.
      </p>
      ${u(hg(e))}
    </div>`;if(e.phase==="choose")return n`<div class="ms ms-choose">
        ${a}
        <div class="ms-choices" role="group" aria-label="What will you do?">
          <button class="ms-choice ms-ask" data-act="msAsk">
            <span class="ms-bubble">${u(oi(t.missing))}</span><span>${t.ask}</span>
          </button>
          <button class="ms-choice ms-other" data-act="msOther">
            ${u(oi(t.other))}<span>${t.use}</span>
          </button>
          <button class="ms-choice ms-help" data-act="msHelp">
            ${Tt("help")}<span>Help, please</span>
          </button>
          <button class="ms-choice ms-finish" data-act="msFinish">
            ${Tt("finished")}<span>I’m finished</span>
          </button>
        </div>
      </div>`;if(e.phase==="look")return n`<div class="ms ms-look">
        ${a}
        <div class="ms-spots" role="group" aria-label="Where could it be?">
          ${Object.entries(xa).map(([r,i])=>{let s=e.looked.includes(r);return n`<button
              class="ms-spot ${s?"empty":""}"
              data-act="msLook"
              data-arg="${r}"
              ${s?n`disabled`:""}
            >
              ${u(ii(xa[r].pic))}<span>${i.word}</span>${s?n`<small>Not here</small>`:""}
            </button>`})}
        </div>
      </div>`;let o=e.tool==="can"?"watering can":e.tool;return n`<div class="ms ms-use ms-${e.scene}">
      <div class="ms-tray" role="group" aria-label="Your ${o}">
        <button
          class="ms-tool ${e.held?"on":""}"
          data-act="msTool"
          data-drag="tool"
          aria-pressed="${e.held}"
          aria-label="The ${o}"
        >
          ${u(oi(e.tool))}
        </button>
        ${e.how==="help"?n`<p class="ms-note">Found ${xa[e.hidden].word.toLowerCase()}, together with Teddy.</p>`:""}
      </div>
      <div class="ms-paper" role="group" aria-label="${t.doing==="paint"?"The picture":"The plants"}">
        ${t.parts.filter(r=>e.parts.includes(r.id)).map(r=>{let i=e.done.includes(r.id);return n`<button
              class="ms-part ${i?"done":""}"
              data-act="msUse"
              data-arg="${r.id}"
              data-drop="p:${r.id}"
              aria-label="${r.word}${i?t.doing==="paint"?`: painted with the ${e.tool}`:": watered, it has a flower":""}"
            >
              ${u(Bc(e.scene,r,i?e.tool:null))}
            </button>`})}
      </div>
    </div>`},act:{msAsk(e,t){if(!(t.done||e.phase!=="choose"))return e.how="ask",e.tool=ut[e.scene].missing,e.phase="use","say"},msOther(e,t){if(!(t.done||e.phase!=="choose"))return e.how="other",e.tool=ut[e.scene].other,e.phase="use","say"},msHelp(e,t){if(!(t.done||e.phase!=="choose"))return e.how="help",e.phase="look","say"},msFinish(e,t,a,o){if(!(t.done||e.phase!=="choose"))return e.how="finish",o&&(o.trials=Math.min(o.trials,o.done+1)),"right"},msLook(e,t,a){if(!(t.done||e.phase!=="look"||!xa[a]||e.looked.includes(a)))return a!==e.hidden?(e.looked.push(a),t.sayNow=`Not ${xa[a].word.toLowerCase()}.`,"step"):(e.tool=ut[e.scene].missing,e.phase="use","say")},msTool(e,t){if(!(t.done||e.phase!=="use"))return e.held=!e.held,"step"},msUse(e,t,a){if(!(t.done||e.phase!=="use"||!e.parts.includes(a)))return e.held?(e.done.includes(a)||e.done.push(a),e.done.length===e.parts.length?"right":"step"):(t.sayNow=`Pick up the ${e.tool==="can"?"watering can":e.tool} first.`,"step")}},drop(e,t,a,o){if(!(a!=="tool"||!o.startsWith("p:")||e.phase!=="use"))return e.held=!0,this.act.msUse(e,t,o.slice(2))},praise:()=>"You solved it!"};var Ue="#2e3a3f",ya=e=>S.find(t=>t.id===e),Le={cup:{one:"cup",many:"cups",art:`<path d="M-9 -20H9L7 0H-7Z" fill="#7cc4e8" stroke="${Ue}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -15Q16 -14 14 -8Q13 -5 8 -5" fill="none" stroke="${Ue}" stroke-width="2"/>`},plate:{one:"plate",many:"plates",art:`<ellipse cx="0" cy="-3" rx="16" ry="4" fill="#fff" stroke="${Ue}" stroke-width="2"/><ellipse cx="0" cy="-3.6" rx="8" ry="2" fill="none" stroke="#c9d6dc" stroke-width="1.5"/>`},spoon:{one:"spoon",many:"spoons",art:`<path d="M-15 -1.5H4" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><ellipse cx="10" cy="-2" rx="6" ry="2.6" fill="#c3cad1" stroke="${Ue}" stroke-width="1.5"/>`}},fg=(e,t="ec-thing-pic")=>`<svg viewBox="-20 -24 40 28" class="${t}" aria-hidden="true"><g>${Le[e].art}</g></svg>`;function ug(e,t){let a=Math.min(t,6),o=Array.from({length:a},(r,i)=>`<g transform="translate(0 ${e==="cup"?-i*5:-i*4})">${Le[e].art}</g>`).join("");return`<svg viewBox="-24 -${a*5+26} 48 ${a*5+30}" class="ec-stack-pic" aria-hidden="true"><path d="M-22 1H22" stroke="${Ue}" stroke-width="2.5" stroke-linecap="round"/>${o}</svg>`}function Rc(e,t){let a=`<path d="M18 34Q18 22 30 22H70Q82 22 82 34V100H18Z" fill="#c98f5e" stroke="${Ue}" stroke-width="2.5"/><path d="M26 32H74" stroke="#a86f42" stroke-width="3"/>`,o=e?`<svg x="8" y="10" width="84" height="100" viewBox="14 0 112 133">${B(ya(e),"happy").replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`:"",r=`<rect x="-2" y="96" width="104" height="10" fill="#e9c58f" stroke="${Ue}" stroke-width="2.5"/><rect x="-2" y="106" width="104" height="24" fill="#d2a46a" stroke="${Ue}" stroke-width="2.5"/>`,i=t?`<g transform="translate(50 103)">${Le[t].art}</g>`:"";return`<svg viewBox="0 0 100 130" class="ec-seat-pic" aria-hidden="true">${a}${o}${r}${i}</svg>`}var gg=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="38" width="56" height="8" fill="#e9c58f" stroke="${Ue}" stroke-width="2.5"/><rect x="8" y="46" width="6" height="14" fill="#d2a46a" stroke="${Ue}" stroke-width="2"/><rect x="50" y="46" width="6" height="14" fill="#d2a46a" stroke="${Ue}" stroke-width="2"/><g transform="translate(16 40) scale(.7)">${Le.cup.art}</g><g transform="translate(32 40) scale(.7)">${Le.cup.art}</g><g transform="translate(48 40) scale(.7)">${Le.cup.art}</g><circle cx="16" cy="18" r="7" fill="#f2c9a0" stroke="${Ue}" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#8d5a3b" stroke="${Ue}" stroke-width="2"/><circle cx="48" cy="18" r="7" fill="#f2c9a0" stroke="${Ue}" stroke-width="2"/></svg>`,Xa=(e,t)=>{var a;return((a=ya(e.seats[t]))==null?void 0:a.name)||"Someone"},er=e=>e.seats.map((t,a)=>t?a:-1).filter(t=>t>=0),si=e=>er(e).filter(t=>!e.given[t]),mg=e=>e.stack,Qc={id:"enough",icon:gg,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=k(t,a,e,o,r,i.bag);i.bag.push(s);let l=Le[s]?s:"cup",d=y(r+o*59),p=N(t.child),h=(t.child.calm?2:2+p)+(o>1?1:0),c=d.shuffle(S.map(m=>m.id)),f=[...c.slice(0,h),null],g=o===0&&!i.watched;return i.watched=!0,{target:l,thing:l,step:p,seats:f,joiner:c[h],given:f.map(()=>!1),moves:[],demo:g?{seats:c.slice(h+1,h+3),given:[!1,!1]}:null,phase:g?"watch":p>=2?"count":"set",joined:!1,stack:p>=2?0:h+3,taken:0,held:!1,checked:!1}},say(e){let t=Le[e.thing];return e.phase==="watch"?e.demo.given.every(Boolean)?`Everyone at Teddy’s table has one ${t.one}. Now you set the next table.`:`Watch Teddy: one ${t.one} for each person.`:e.phase==="count"?`How many ${t.many} do we need? Count the people, then take that many.`:e.joined&&!e.given[e.seats.length-1]?`${Xa(e,e.seats.length-1)} sat down. Does everyone still have one?`:`Give each person one ${t.one}. Then check: does everyone have one?`},doneSay(e){let t=er(e).length,a=Le[e.thing];return`Everyone has one ${a.one}: ${t} people, ${t} ${a.many}.`},donePic:e=>fg(e.thing,"ec-done-pic"),model(e){let t=Le[e.thing];if(e.phase==="watch")return"Tap “Show me” and watch Teddy.";if(e.phase==="count")return`Count the people: ${er(e).length}. Take ${er(e).length} ${t.many}.`;let a=si(e);return a.length?`${Xa(e,a[0])} still needs one ${t.one}.`:"Everyone has one. Tap “Does everyone have one?”."},cue(e){if(e.phase==="watch")return e.demo.given.every(Boolean)?'[data-act="ecNext"]':'[data-act="ecWatch"]';if(e.phase==="count")return`[data-act="ecCount"][data-arg="${er(e).length}"]`;let t=si(e);return t.length&&!mg(e)?'[data-act="ecMore"]':t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},focus(e){if(e.phase==="watch")return'[data-act="ecWatch"]:not([disabled]), [data-act="ecNext"]';if(e.phase==="count")return'[data-act="ecCount"]';let t=si(e);return t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},undo(e,t){if(t.done||e.phase!=="set")return null;let a=e.moves.filter(o=>e.given[o]).at(-1);return a===void 0?null:["ecTake",String(a)]},view(e,t){let a=Le[e.thing];if(e.phase==="watch"){let i=e.demo.given.every(Boolean);return n`<div class="ec ec-watch">
        <div class="ec-row">
          <div class="ec-teddy" aria-hidden="true">${u(xe({mood:"happy"}))}</div>
          <div class="ec-table ec-demo" role="group" aria-label="Teddy’s table">
            ${e.demo.seats.map((s,l)=>n`<div
                  class="ec-seat"
                  role="img"
                  aria-label="${ya(s).name}${e.demo.given[l]?`: has a ${a.one}`:""}"
                >
                  ${u(Rc(s,e.demo.given[l]?e.thing:null))}<b>${ya(s).name}</b>
                </div>`)}
          </div>
        </div>
        ${i?n`<button class="big-btn go ec-next" data-act="ecNext">Now my table</button>`:n`<button class="big-btn ec-show" data-act="ecWatch">▶ Show me</button>`}
      </div>`}let o=e.seats.length-1,r=n`<div class="ec-table" role="group" aria-label="The snack table">
      ${e.seats.map((i,s)=>{let l=e.given[s],d=i?`${ya(i).name}: ${l?`has a ${a.one}`:`no ${a.one} yet`}`:"Empty chair: nobody is sitting here yet";return n`<button
          class="ec-seat ${i?"":"empty"} ${l?"has":""} ${s===o&&e.joined?"joined":""} ${t.wrongId===String(s)?"nope":""}"
          data-act="ecGive"
          data-arg="${s}"
          data-drop="seat:${s}"
          aria-label="${d}"
          ${e.phase==="count"?n`disabled`:""}
        >
          ${u(Rc(i,l?e.thing:null))}<b>${i?ya(i).name:"Empty chair"}</b>
        </button>`})}
    </div>`;return e.phase==="count"?n`<div class="ec ec-count">
        ${r}
        <div class="ec-numbers" role="group" aria-label="How many ${a.many} to take?">
          ${[2,3,4,5,6,7].map(i=>n`<button class="ec-number" data-act="ecCount" data-arg="${i}">
                <b>${i}</b><span>${i===1?a.one:a.many}</span>
              </button>`)}
        </div>
      </div>`:n`<div class="ec ec-set">
      ${r}
      <div class="ec-side">
        <button
          class="ec-stack ${e.held?"on":""}"
          data-act="ecPick"
          data-drag="thing"
          aria-pressed="${e.held}"
          aria-label="${a.many} in the tray: ${e.stack}"
          ${ie(!e.stack,"card")}
        >
          ${u(ug(e.thing,e.stack))}<span>${e.stack} ${e.stack===1?a.one:a.many}</span>
        </button>
        ${e.step>=2?n`<button class="soft-btn ec-more" data-act="ecMore">＋ Get one more</button>
              <button class="soft-btn ec-back" data-act="ecBack" ${e.stack?"":n`disabled`}>
                − Put one back
              </button>`:""}
        <button class="big-btn go ec-check" data-act="ecCheck">✓ Does everyone have one?</button>
      </div>
    </div>`},act:{ecWatch(e,t){if(e.phase!=="watch")return;let a=e.demo.given.indexOf(!1);if(!(a<0))return e.demo.given[a]=!0,t.sayNow=`Teddy: “One ${Le[e.thing].one} for ${ya(e.demo.seats[a]).name}.”`,"step"},ecNext(e,t){if(!(e.phase!=="watch"||!e.demo.given.every(Boolean)))return e.phase=e.step>=2?"count":"set","say"},ecCount(e,t,a){if(e.phase==="count")return e.stack=+a,e.taken=+a,e.phase="set",t.sayNow=`You took ${a} ${Le[e.thing].many}.`,"step"},ecPick(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.held=!e.held,"step"},ecGive(e,t,a){if(t.done||e.phase!=="set")return;let o=+a,r=Le[e.thing];if(o in e.seats)return e.held=!1,e.seats[o]?e.given[o]?(t.sayNow=`${Xa(e,o)} already has a ${r.one}.`,"miss"):e.stack?(e.stack--,e.given[o]=!0,e.moves.push(o),e.checked=!1,t.sayNow=`One ${r.one} for ${Xa(e,o)}.`,"step"):(t.sayNow=`The tray is empty.${e.step>=2?" Get one more from the cupboard.":""}`,"step"):(t.sayNow=`Nobody is sitting there yet. A ${r.one} is for a person.`,"miss")},ecTake(e,t,a){if(t.done||e.phase!=="set")return;let o=+a;if(e.given[o])return e.given[o]=!1,e.stack++,e.moves=e.moves.filter(r=>r!==o),t.sayNow=`The ${Le[e.thing].one} goes back to the tray.`,"step"},ecMore(e,t){if(!(t.done||e.phase!=="set"))return e.stack++,t.sayNow=`One more ${Le[e.thing].one} from the cupboard.`,"step"},ecBack(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.stack--,e.held=!1,t.sayNow=`One ${Le[e.thing].one} goes back in the cupboard.`,"step"},ecCheck(e,t){if(t.done||e.phase!=="set")return;let a=Le[e.thing],o=si(e);if(o.length)return t.wrongId=String(o[0]),t.wrongSay=`${Xa(e,o[0])}: “I still need a ${a.one}!”`,"wrong";if(!e.joined){let r=e.seats.length-1;return e.joined=!0,e.seats[r]=e.joiner,t.sayNow=`Everyone has one. Look: ${Xa(e,r)} is coming to sit down!`,"step"}return e.step>=2&&e.stack?(t.sayNow=`Everyone has one, and ${e.stack} ${e.stack===1?a.one:a.many} ${e.stack===1?"is":"are"} left in the tray. Put ${e.stack===1?"it":"them"} back in the cupboard.`,"step"):"right"}},drop(e,t,a,o){if(!(a!=="thing"||!o.startsWith("seat:")||e.phase!=="set"))return this.act.ecGive(e,t,o.slice(5))},praise:()=>"Enough for everyone!"};var gt={slide:{name:"At the playground",at:"at the playground",what:[["slide","went down the slide"],["ball","played ball"],["swing","went on the swing"],["sand","played in the sand"]],best:"What was the best bit?"},sandwich:{name:"Lunch",at:"at lunch",what:[["sandwich","ate a sandwich"],["apple","had an apple"],["ice-cream","had ice cream"],["🥤","spilled my drink"]],best:"What did you eat?"},bus:{name:"A bus ride",at:"on the bus",what:[["bus","waited for the bus"],["🎫","showed my ticket"],["🪟","looked out of the window"],["🔔","pressed the bell"]],best:"Where did you go?"},cake:{name:"A birthday party",at:"at a birthday party",what:[["cake","ate birthday cake"],["balloon","got a balloon"],["present","gave a present"],["🎶","sang Happy Birthday"]],best:"Whose birthday was it?"},paint:{name:"Art time",at:"at art time",what:[["paint","painted a picture"],["✂️","cut out shapes"],["🖍️","drew with crayons"],["🧽","cleaned up"]],best:"What did you make?"},book:{name:"Story time",at:"at story time",what:[["book","listened to a story"],["🐻","liked the bear in it"],["🔤","read some words"],["🙋","answered a question"]],best:"What was the story about?"},bicycle:{name:"A bike ride",at:"on a bike ride",what:[["bicycle","rode my bike"],["scooter","rode a scooter"],["🌳","went to the park"],["duck","saw some ducks"]],best:"Where did you ride?"},bucket:{name:"At the beach",at:"at the beach",what:[["bucket","built a sandcastle"],["shell","found a shell"],["🌊","splashed in the sea"],["ice-cream","had ice cream"]],best:"What did you find?"}},bg=[["👩","Mum"],["👨","Dad"],["👵","Grandma"],["👴","Grandad"],["🧑‍🏫","my teacher"],["🧒","my friend"],["👧","my sister"],["👦","my brother"]],wg=[["😊","it was fun"],["🥱","I was tired"],["😢","I felt sad"],["🩹","I got a plaster"],["🏠","we went home"],["🤗","we had a hug"]],ka=["who","what","end"],Ws={who:"Who was there?",what:"What happened?",end:"How did it end?"},Vc=e=>e[0].toUpperCase()+e.slice(1),Bs=(e,t,a="")=>n`${u(T(e,"lg"))}<span class="md-words ${a}">${Vc(t)}</span>`,Dc=e=>sa(e)?$(e,{photo:!0,cls:"md-photo"}):u(T(e,"lg"));function Ja(e,t){let a=gt[e.event];return t==="who"?`I was ${a.at} with ${e.who[1]}.`:t==="what"?`I ${e.what[1]}.`:`In the end, ${e.end[1]}.`}function Yc(e){let t=gt[e.event];return e.step===0?{text:"Was it fun?",answers:[["👍","yes"],["👎","no"],["🤷","a bit"]]}:e.step===1?{text:t.best,answers:t.what.map(([a,o])=>[a,o])}:{text:"Would you do it again?",answers:[["👍","yes, again"],["👎","no thanks"],["🤔","maybe, with a change"]]}}var qc='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="23.5" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="43" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="12.5" cy="22" r="4" fill="#f2c9a0" stroke="#2e3a3f" stroke-width="1.5"/><path d="M27 32L32 20L37 32Z" fill="#4f9e3a"/><path d="M47 25Q51.5 31 56 25" fill="none" stroke="#2e3a3f" stroke-width="2"/><path d="M12 44H52Q56 44 56 48V54Q56 58 52 58H26L18 62V58H12Q8 58 8 54V48Q8 44 12 44Z" fill="#e9e2fb" stroke="#2e3a3f" stroke-width="2.5"/></svg>',Fc={id:"myday",icon:qc,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i,friend:s}){var g;let l=y(r+o*67),d=N(t.child),p=k(t,a,e,o,r,i.bag),h=((g=a==null?void 0:a.targets)!=null&&g.length?a.targets:e.targets).filter(m=>gt[m]);i.bag.push(p);let c=[p,...l.shuffle(h.filter(m=>m!==p))].filter(m=>gt[m]).slice(0,t.child.calm?2:4),f=l.pick(S.filter(m=>m.id!==(s==null?void 0:s.id)));return{target:null,step:d,events:c,parts:d===0||t.child.calm?["who","what"]:ka,phase:"event",event:null,who:null,what:null,end:null,told:0,listener:f.id,answer:null,people:l.shuffle(bg).slice(0,4),ends:l.shuffle(wg).slice(0,4)}},say(e){if(e.phase==="event")return"Tell me about your day! What happened? Choose something real.";if(ka.includes(e.phase))return`${Ws[e.phase]} Choose a picture.`;if(e.phase==="tell")return e.told?"Tell the next part: point to the next picture.":"Now tell the whole story. Point to each picture as you tell it.";let t=S.find(a=>a.id===e.listener);return`${t.name} was not there. ${t.name} asks: “${Yc(e).text}”`},doneSay(e){let t=S.find(o=>o.id===e.listener),a=e.answer&&e.answer!=="own"?`${Vc(e.answer)}! `:"";return`${t.name}: “${a}Thank you for telling me about your day.”`},donePic:()=>qc,model(e){return e.phase==="event"?"Choose what happened today, like the playground or lunch.":e.phase==="who"?`Who was there? For example: “${e.people[0][1]}”.`:e.phase==="what"?"What happened? Choose one picture.":e.phase==="end"?"How did it end? Choose one picture.":e.phase==="tell"?`Point to picture ${e.told+1} and tell it: “${Ja(e,e.parts[e.told])}”`:"Answer with a picture, or in your own way."},cue(e){return e.phase==="event"?'[data-act="mdEvent"]':ka.includes(e.phase)?'[data-act="mdPick"]':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},focus(e){return e.phase==="event"?'[data-act="mdEvent"]':ka.includes(e.phase)?'[data-act="mdPick"]:not([disabled])':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},undo(e,t){return t.done?null:(ka.includes(e.phase)||e.phase==="tell")&&e.parts.filter(o=>e[o]).length?["mdBack"]:null},view(e,t){if(e.phase==="event")return n`<div class="md md-event">
        <div class="md-cards" role="group" aria-label="What happened today?">
          ${e.events.map(l=>n`<button class="md-card md-event-card" data-act="mdEvent" data-arg="${l}">
                ${Dc(l)}<span class="md-words">${gt[l].name}</span>
              </button>`)}
        </div>
      </div>`;let a=gt[e.event],o=n`<ol class="md-strip" aria-label="Your story: ${a.name}">
      ${e.parts.map((l,d)=>{let p=e[l],h=e.phase===l,c=e.phase==="tell",f=p?Bs(p[0],l==="who"?`with ${p[1]}`:p[1]):n`<span class="md-ask">${Ws[l]}</span>`;return n`<li
          class="md-slot ${p?"full":""} ${h?"now":""} ${c&&d<e.told?"told":""}"
        >
          <span class="md-num" aria-hidden="true">${d+1}</span>
          ${c?n`<button
                class="md-tell ${t.wrongId===String(d)?"nope":""}"
                data-act="mdTell"
                data-arg="${d}"
                aria-label="Part ${d+1}: ${Ja(e,l)}${d<e.told?" (told)":""}"
              >
                ${f}${fe(d<e.told)}
              </button>`:n`<span class="md-slot-in">${f}</span>`}
        </li>`})}
    </ol>`,r=n`<p class="md-where">${Dc(e.event)}<b>${a.name}</b></p>`;if(ka.includes(e.phase)){let l=e.phase==="who"?e.people:e.phase==="what"?a.what:e.ends,d=e[e.phase];return n`<div class="md md-build">
        <div class="md-top">${r}${o}</div>
        <div class="md-cards" role="group" aria-label="${Ws[e.phase]}">
          ${l.map(([p,h])=>n`<button
                class="md-card"
                data-act="mdPick"
                data-arg="${h}"
                ${ie((d==null?void 0:d[1])===h,"card")}
              >
                ${Bs(p,h)}${fe((d==null?void 0:d[1])===h)}
              </button>`)}
        </div>
      </div>`}if(e.phase==="tell")return n`<div class="md md-telling">
        <div class="md-top">${r}${o}</div>
        ${e.told?n`<p class="md-said" aria-live="polite">
              ${e.parts.slice(0,e.told).map(l=>Ja(e,l)).join(" ")}
            </p>`:""}
      </div>`;let i=S.find(l=>l.id===e.listener),s=Yc(e);return n`<div class="md md-question">
      <div class="md-top">${o}</div>
      <div class="md-listener">
        <span class="md-face" aria-hidden="true">${u(B(i,"surprised"))}</span>
        <p class="md-bubble"><b>${i.name}</b> wasn’t there. “${s.text}”</p>
      </div>
      <div class="md-cards md-answers" role="group" aria-label="Your answer">
        ${s.answers.map(([l,d])=>n`<button class="md-card" data-act="mdAnswer" data-arg="${d}">
              ${Bs(l,d)}
            </button>`)}
        <button class="md-card md-own" data-act="mdAnswer" data-arg="own">
          ${u(T("💬","lg"))}<span class="md-words">Answered in my own way</span>
        </button>
      </div>
    </div>`},act:{mdEvent(e,t,a){if(!(e.phase!=="event"||!gt[a]))return e.event=a,e.target=a,e.phase=e.parts[0],"say"},mdPick(e,t,a){if(!ka.includes(e.phase))return;let o=e.phase==="who"?e.people:e.phase==="what"?gt[e.event].what:e.ends,r=o.find(s=>s[1]===a);if(!r)return;e[e.phase]=r;let i=e.parts[e.parts.indexOf(e.phase)+1];return t.sayNow=Ja(e,e.phase),e.phase=i||"tell","step"},mdBack(e,t){let a=e.parts.filter(r=>e[r]),o=a[a.length-1];if(o)return e[o]=null,e.told=0,e.phase=o,"say"},mdTell(e,t,a){if(e.phase==="tell")return a=+a,a<e.told?(t.sayNow=Ja(e,e.parts[a]),"step"):a!==e.told?(t.wrongId=String(a),t.sayNow=e.told?"Tell the next part first.":"Start with picture 1.","miss"):(t.sayNow=Ja(e,e.parts[a]),e.told++,e.told===e.parts.length&&(e.phase="question"),"step")},mdAnswer(e,t,a){if(e.phase==="question")return e.answer=a,"right"}},praise:()=>"Thank you for telling me!"};var At={hello:{words:"Hello time",pic:"👋",place:"classroom",noun:"hello time"},book:{words:"Choose a book",pic:"book",place:"library",noun:"time to choose a book"},snack:{words:"Snack",pic:"apple",place:"classroom",noun:"snack"},music:{words:"Music",pic:"drum",place:"hall",noun:"music"},pe:{words:"PE",pic:"🤸",place:"hall",noun:"PE"},outside:{words:"Play outside",pic:"ball",place:"playground",noun:"outside play"},lunch:{words:"Lunch",pic:"sandwich",place:"dining",noun:"lunch"},paint:{words:"Painting",pic:"paint",place:"classroom",noun:"painting"},blocks:{words:"Building",pic:"building-block",place:"classroom",noun:"building"},draw:{words:"Drawing",pic:"crayon",place:"classroom",noun:"drawing"},puzzle:{words:"Puzzles",pic:"🧩",place:"classroom",noun:"puzzles"}},Es=["hello","book","snack","music","pe","outside","lunch"],ar=["paint","blocks","draw","puzzle"],Me={classroom:{name:"Classroom",the:"the classroom",pic:"🏫"},library:{name:"Library",the:"the library",pic:"📚"},hall:{name:"Hall",the:"the hall",pic:"🏛️"},playground:{name:"Playground",the:"the playground",pic:"slide"},dining:{name:"Dining room",the:"the dining room",pic:"🍽️"}},xg=Object.keys(Me),_e={library:{name:"Library closed",sign:"📚",news:"The library is closed today.",type:"place",acts:["book"],to:"classroom",closed:["library","Closed today"],with:["rain","music","swap","picnic","show"]},rain:{name:"Rainy day",sign:"🌧️",news:"It is raining, so we play in the hall.",type:"place",acts:["outside"],to:"hall",closed:["playground","Too wet today"],with:["library","music","swap"]},show:{name:"Hall ready for a show",sign:"🎭",news:"The hall is ready for the school show, so PE is in the playground.",type:"place",acts:["pe"],to:"playground",closed:["hall","Busy today"],with:["library","picnic"]},picnic:{name:"Picnic lunch outside",sign:"☀️",news:"It is sunny: lunch is a picnic in the playground.",type:"place",acts:["lunch"],to:"playground",closed:null,with:["library","show","music","swap"]},swap:{name:"PE and snack swap",sign:"🔄",news:"PE and snack swap places today.",type:"order",acts:["pe","snack"],with:["library","rain","picnic","music"]},music:{name:"No music today",sign:"🎵",news:"The music teacher is away, so there is no music today.",type:"choice",acts:["music"],with:["library","rain","picnic","swap"]}},ge=e=>At[e].words,Je=e=>At[e].noun,Uc=(e,t)=>e.a===t.a&&e.place===t.place,Zc=e=>Object.fromEntries(e.ids.map(t=>_e[t].closed).filter(Boolean)),ni=(e,t)=>e.today.find(a=>a.a===t),Qs=(e,t)=>e.today[t].off?!!e.mine[t].chosen:Uc(e.mine[t],e.today[t]),_c=e=>e.today.map((t,a)=>a).filter(t=>!Qs(e,t)),li=e=>e.mine.findIndex(t=>t.off&&!t.chosen),yg=e=>Array.from({length:e.nOpts},(t,a)=>ar[(e.optAt+a)%ar.length]);function kg(e,t){let a=e.today[t],o=e.usual[t];return a.off?`${ge(a.a)}: not today.`:a.a!==o.a?`${ge(a.a)} is number ${t+1} today.`:`${ge(a.a)} is in ${Me[a.place].the} today, not ${Me[o.place].the}.`}function tr(e){if(e.phase==="spot"){let i=e.changed.find(s=>!e.found.includes(s));return{sel:`[data-act="cpSpot"][data-arg="${i}"]`,i}}let t=_c(e)[0];if(t===void 0)return null;let a=e.today[t];if(a.off)return e.mine[t].off?{sel:'[data-act="cpOpt"]',i:t,say:`Choose something to do instead of ${Je(a.a)}.`}:e.held===t?{sel:'[data-act="cpOff"]',i:t,say:`No ${Je(a.a)} today: it goes in “Not today”.`}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:`No ${Je(a.a)} today: it goes in “Not today”.`};let o=e.mine.findIndex(i=>i.a===a.a);if(o!==t){let i=`${ge(a.a)} is number ${t+1} today.`;return e.held===o?{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:i}:{sel:`[data-act="cpCard"][data-arg="${o}"]`,i:t,say:i}}let r=`${ge(a.a)} is in ${Me[a.place].the} today.`;return e.held===t?{sel:`[data-act="cpRoom"][data-arg="${a.place}"]`,i:t,say:r,room:a.place}:{sel:`[data-act="cpCard"][data-arg="${t}"]`,i:t,say:r,room:a.place}}function Rs(e,t){return e.held=null,_c(e).length?"step":(e.phase="done","right")}function di(e){e.history.push(e.mine.map(t=>({...t})))}var Gc='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="36" y="8" width="22" height="48" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><path d="M11 18H23M11 30H23M11 42H23" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><path d="M41 18H53M41 42H53" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><rect x="39" y="25" width="16" height="10" rx="3" fill="#ffd08a" stroke="#c46a1b" stroke-width="2"/><path d="M27 30H37" stroke="#c46a1b" stroke-width="2.5" stroke-dasharray="3 2"/></svg>',Kc={id:"changeplan",icon:Gc,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let s=y(r+o*71),l=N(t.child),d=t.child.calm,p=k(t,a,e,o,r,i.bag);i.bag.push(p),_e[p]||(p="library");let h=[p];l===2&&!d&&h.push(s.pick(_e[p].with));let c=h.map(E=>{var Q;return(Q=_e[E].closed)==null?void 0:Q[0]}).filter(Boolean),f=[...new Set(h.flatMap(E=>_e[E].acts))],g=Math.max(f.length+1,d?3:[3,4,5][l]),m=s.shuffle(Es.filter(E=>!f.includes(E)&&!c.includes(At[E].place))),M=[...f,...m.slice(0,g-f.length)].sort((E,Q)=>Es.indexOf(E)-Es.indexOf(Q)).map(E=>({a:E,place:At[E].place})),L=M.map(E=>({...E}));for(let E of h){let Q=_e[E];if(Q.type==="place")ni({today:L},Q.acts[0]).place=Q.to;else if(Q.type==="choice")ni({today:L},Q.acts[0]).off=!0;else{let io=L.findIndex(bt=>bt.a===Q.acts[0]),ra=L.findIndex(bt=>bt.a===Q.acts[1]);[L[io],L[ra]]=[L[ra],L[io]]}}let X=L.map((E,Q)=>E.off||!Uc(E,M[Q])?Q:-1).filter(E=>E>=0);return{target:p,step:l,ids:h,usual:M,today:L,mine:M.map(E=>({...E})),changed:X,found:[],same:[],phase:"spot",held:null,history:[],optAt:s.int(ar.length),nOpts:l===2?3:2,hint:null}},say(e){if(e.phase==="spot"){let t=e.changed.length-e.found.length;return e.found.length?`Find what else changed: ${t} more.`:"Something is different today. Look at your plan and the teacher’s board. Tap what changed."}return li(e)>=0?"What would you like to do instead? Choose one.":"Change your plan to match today. Move each card that changed."},doneSay(e){return`Your plan matches today. ${e.ids.map(a=>{let o=_e[a];if(o.type==="place")return`${ge(o.acts[0])} is in ${Me[o.to].the}.`;if(o.type==="order")return`${ge(o.acts[0])} and ${Je(o.acts[1])} swapped.`;let r=e.mine.find(i=>i.was===o.acts[0]);return`You chose ${Je((r==null?void 0:r.a)||"paint")} instead of ${Je(o.acts[0])}.`}).join(" ")} Everything else is the same.`},donePic:()=>Gc,model(e){if(e.phase==="spot"){let a=tr(e).i;return`Look at row ${a+1}. Your plan says ${ge(e.usual[a].a)} in ${Me[e.usual[a].place].the}; the teacher’s board is different.`}let t=tr(e);return t?`${t.say} Move the card.`:""},cue:e=>{var t;return((t=tr(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},focus:e=>{var t;return((t=tr(e))==null?void 0:t.sel)||'[data-act="cpCard"]'},undo(e,t){return t.done||e.phase!=="fix"?null:e.held!==null?["cpCard",String(e.held)]:e.history.length?["cpUndo"]:null},other(e,t){return!t.done&&e.phase==="fix"&&li(e)>=0?["cpOther"]:null},view(e,t){let a=e.phase!=="spot",o=Zc(e),r=m=>n`${u(T(At[m.a].pic))}<span class="cp-words"
          ><b>${ge(m.a)}</b><small>${u(T(Me[m.place].pic))}${Me[m.place].name}</small></span
        >`,i=n`<div class="cp-news" role="note" aria-label="What is different today">
      ${e.ids.map(m=>n`<p>
            ${u(T(_e[m].sign))}<span class="cp-long">${_e[m].news}</span
            ><span class="cp-short">${_e[m].name}</span>
          </p>`)}
    </div>`,s=(m,b)=>{if(m.off&&!m.chosen)return n`<span class="cp-card cp-gap" data-drop="slot:${b}">
          ${u(T("❔"))}<span class="cp-words"
            ><b>Choose instead</b><small>Instead of ${Je(m.a)}</small></span
          >
        </span>`;let M=a&&e.changed.includes(b)?Qs(e,b)?"cp-ok":"cp-todo":"";return!a||m.chosen?n`<span class="cp-card ${M}">${r(m)}</span>`:n`<button
        class="cp-card ${M} ${e.held===b?"held":""}"
        data-act="cpCard"
        data-arg="${b}"
        data-drag="card:${b}"
        data-drop="slot:${b}"
        aria-pressed="${e.held===b?"true":"false"}"
        aria-label="My plan, ${b+1}: ${ge(m.a)}, ${Me[m.place].name}${M==="cp-todo"?" (to change)":""}"
      >
        ${r(m)}
      </button>`},l=(m,b,M,L)=>{let X=m.off?n`${u(T(At[m.a].pic))}<span class="cp-words"
              ><b><s>${ge(m.a)}</s></b
              ><small>Not today</small></span
            >`:r(m),E=`cp-card ${m.off?"cp-off":""} ${M?"cp-found":""}`;return a?n`<span class="${E}">${X}</span>`:n`<button
        class="${E} ${t.wrongId==="s"+b?"nope":""}"
        data-act="cpSpot"
        data-arg="${b}"
        aria-label="Today, ${b+1}: ${m.off?ge(m.a)+", not today":ge(m.a)+", "+Me[m.place].name}${M?" (changed)":L?" (same)":""}"
      >
        ${X}
      </button>`},d=n`<div class="cp-boards">
      <div class="cp-heads" aria-hidden="true">
        <b>${a?"My plan":"My plan (usual)"}</b><span></span><b>Today (teacher’s board)</b>
      </div>
      <ol class="cp-rows">
        ${e.today.map((m,b)=>{let M=e.found.includes(b)||a&&e.changed.includes(b),L=e.same.includes(b)||a&&!e.changed.includes(b),X=M?a&&Qs(e,b)?n`<span class="cp-mark cp-done"><i aria-hidden="true">✓</i>Changed</span>`:n`<span class="cp-mark cp-changed"><i aria-hidden="true">≠</i>Changed</span>`:L?n`<span class="cp-mark cp-same"><i aria-hidden="true">=</i>Same</span>`:n`<span class="cp-mark"><i aria-hidden="true">?</i></span>`;return n`<li class="cp-row">
            ${s(e.mine[b],b)}${X}${l(m,b,M,L)}
          </li>`})}
      </ol>
    </div>`,p=xg.filter(m=>e.usual.some(b=>b.place===m)||e.today.some(b=>b.place===m)||o[m]),h=li(e),c=a?n`<div class="cp-places" role="group" aria-label="Places">
          ${p.map(m=>n`<button
                class="cp-room ${o[m]?"closed":""} ${e.hint===m?"cp-hint":""} ${t.wrongId==="r"+m?"nope":""}"
                data-act="cpRoom"
                data-arg="${m}"
                data-drop="room:${m}"
                aria-label="${Me[m].name}${o[m]?": "+o[m]:""}"
              >
                ${u(T(Me[m].pic))}<span>${Me[m].name}</span>${o[m]?n`<em class="cp-closed">${o[m]}</em>`:""}
              </button>`)}
          <button
            class="cp-room cp-not ${t.wrongId==="off"?"nope":""}"
            data-act="cpOff"
            data-drop="off"
            aria-label="Not today${e.mine.some(m=>m.off)?": "+e.mine.filter(m=>m.off).map(m=>ge(m.was||m.a)).join(", "):""}"
          >
            ${u(T("🚫"))}<span>Not today</span>${e.mine.filter(m=>m.off).map(m=>n`<em class="cp-gone">${ge(m.was||m.a)}</em>`)}
          </button>
        </div>`:"",f=h>=0?n`<div class="cp-instead" role="group" aria-label="Instead of ${Je(e.mine[h].a)}, choose">
            ${yg(e).map(m=>n`<button class="cp-opt" data-act="cpOpt" data-arg="${m}" data-drag="opt:${m}">
                  ${u(T(At[m].pic))}<span>${ge(m)}</span>
                </button>`)}
          </div>`:"",g=n`<div class="cp-talk" role="group" aria-label="Say">
      <button class="cp-say" data-act="cpAsk">
        ${u(T("🙋"))}<span>${a?"Where do I go?":"What changed?"}</span>
      </button>
      <button class="cp-say" data-act="pause">${u(Tt("break"))}<span>I need a minute</span></button>
    </div>`;return n`<div class="cp ${a?"cp-fix":"cp-spot"}">
      <div class="cp-head">${i}${g}</div>
      ${d}${e.phase!=="fix"?"":h>=0?f:c}
    </div>`},act:{cpSpot(e,t,a){if(e.phase==="spot"&&(a=+a,!(e.found.includes(a)||e.same.includes(a))))return e.changed.includes(a)?(e.found.push(a),t.sayNow=kg(e,a),e.found.length===e.changed.length&&(e.phase="fix",t.sayNow+=" Everything else is the same. Now change your plan."),"step"):(e.same.push(a),t.wrongId="s"+a,t.sayNow=`${ge(e.today[a].a)} is the same as usual.`,"miss")},cpCard(e,t,a){if(e.phase!=="fix")return;a=+a;let o=e.mine[a];if(!o||o.off||o.chosen)return;if(e.held===a)return e.held=null,"say";let r=e.held;return r!==null&&(e.mine[r].a===e.today[a].a||o.a===e.today[r].a)?(di(e),[e.mine[r],e.mine[a]]=[e.mine[a],e.mine[r]],t.sayNow=`${ge(e.mine[a].a)} is number ${a+1} now.`,Rs(e,t)):(e.held=a,t.sayNow=`${ge(o.a)}: where does it go today?`,"step")},cpRoom(e,t,a){if(e.phase!=="fix"||!Me[a])return;if(e.held===null)return t.sayNow="First choose a card on your plan.","step";let o=e.mine[e.held],r=ni(e,o.a),i=Zc(e);return t.wrongId="r"+a,!r||r.off?(t.wrongSay=`No ${Je(o.a)} today. It goes in “Not today”.`,"wrong"):i[a]?(t.wrongSay=`${Me[a].name}: ${i[a].toLowerCase()}. We still have ${Je(o.a)}, somewhere else.`,"wrong"):a!==r.place?(t.wrongSay=r.place===At[o.a].place?`${ge(o.a)} is the same as usual: in ${Me[r.place].the}.`:`Look at the teacher’s board: where does “${ge(o.a)}” go today?`,"wrong"):(t.wrongId=null,o.place===a?(t.sayNow=`${ge(o.a)} stays in ${Me[a].the}: the same as usual.`,e.held=null,"step"):(di(e),o.place=a,e.hint=null,t.sayNow=`${ge(o.a)} is in ${Me[a].the} today.`,Rs(e,t)))},cpOff(e,t){if(e.phase!=="fix")return;if(e.held===null)return t.sayNow="First choose a card on your plan.","step";let a=e.mine[e.held],o=ni(e,a.a);return o!=null&&o.off?(di(e),a.off=!0,e.held=null,t.sayNow=`No ${Je(a.a)} today. What would you like to do instead?`,"step"):(t.wrongId="off",t.wrongSay=`We still have ${Je(a.a)} today.${o&&o.place!==At[a.a].place?` It is in ${Me[o.place].the}.`:""}`,"wrong")},cpOpt(e,t,a){let o=li(e);if(!(e.phase!=="fix"||o<0||!ar.includes(a)))return di(e),e.mine[o]={a,place:At[a].place,chosen:!0,off:!0,was:e.mine[o].a},t.sayNow=`${ge(a)} instead of ${Je(e.mine[o].was)}.`,Rs(e,t)},cpOther(e){return e.optAt=(e.optAt+e.nOpts)%ar.length,"say"},cpUndo(e){if(e.history.length)return e.mine=e.history.pop(),e.held=null,"say"},cpAsk(e,t){if(e.phase==="spot")return t.sayNow=e.ids.map(o=>_e[o].news).join(" "),"step";let a=tr(e);if(a)return e.hint=a.room||null,t.sayNow=a.say,"step"}},drop(e,t,a,o){var i,s;if(e.phase!=="fix")return;if(a.startsWith("opt:"))return o.startsWith("slot:")?this.act.cpOpt(e,t,a.slice(4)):void 0;if(!a.startsWith("card:"))return;let r=+a.slice(5);if(!((i=e.mine[r])!=null&&i.off||(s=e.mine[r])!=null&&s.chosen)){if(o.startsWith("slot:")){let l=+o.slice(5);return l===r?void 0:(e.held=r,this.act.cpCard(e,t,l))}if(e.held=r,o.startsWith("room:"))return this.act.cpRoom(e,t,o.slice(5));if(o==="off")return this.act.cpOff(e,t)}},praise:()=>"Your plan is ready!"};var We={find:Wn,sort:En,sequence:Qn,build:Dn,place:Yn,spy:qn,ask:Zn,calm:_n,count:Xn,pairs:Jn,pattern:al,feel:il,catch:ll,hunt:cl,follow:pl,track:hl,sounds:fl,pack:ul,social:kl,move:Sl,spot:Fl,grid:Zl,help:Ml,story:Ll,model:jl,tenframe:Il,retell:Nl,soundbox:Cl,thermo:Ql,turns:Yl,scout:Ul,raft:Kl,worries:Jl,comic:ad,stall:ld,coins:cd,map:pd,bridge:fd,scanner:bd,planner:vd,detective:Sd,chat:Ld,lostdesk:Ad,budget:Nd,wordcase:Hd,wordlab:Bd,kindcafe:Ed,robochef:Yd,bodyclues:qd,fairshare:Vd,monster:Ud,frogs:Xd,robot:ac,mosaic:ic,snail:nc,wordchain:pc,puppets:fc,teddylook:bc,brave:yc,sorter:$c,wordweb:Mc,lights:jc,barrier:Wc,missing:Ec,enough:Qc,myday:Fc,changeplan:Kc};var $g=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`,vg=e=>Rt.map(t=>n`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${t.id}"
        aria-pressed="${e===t.id?"true":"false"}"
        title="${t.about}"
      >
        ${t.name}
      </button>`);function Xc(e){let t=de(V().child),a=mr(e,V().child),o=a.goals.map(Z);return n`<div class="offer-card ${t!=="3-5"?"band-"+t:""}" data-kid="${e.id}">
    <div class="offer-age" role="group" aria-label="How old is the player? ${e.name}’s games change">
      <span class="offer-age-label">Ages</span>${vg(t)}
    </div>
    <span class="offer-kid" aria-hidden="true">${u(B(e,"happy","",t))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p>
        <b>${e.name}’s games:</b> ${a.title}${t!=="3-5"?n` <span class="offer-band"
              >${t==="5-8"?"Explorer games":"Mission lab"} · ages
              ${Rt.find(r=>r.id===t).name}</span
            >`:""}
        <small class="offer-tip">Tap a game to play just that one.</small>
      </p>
      <ul class="offer-steps" aria-label="${e.name}’s games: tap one to play it now">
        ${o.map(r=>n`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${e.id}/${r.id}"
                aria-label="Play ${r.activity} with ${e.name}"
              >
                <span class="offer-icon" aria-hidden="true">${u(We[r.template].icon)}</span
                ><span>${r.activity}</span><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ Play all with ${e.name}
    </button>
  </div>`}function Tg(e){let t=document.createElement("template");return t.innerHTML=e,t.content.firstElementChild}var Sg='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function Ds(){let e=new Set,t=null,a=S[Math.floor(Math.random()*S.length)].id,o=null,r=null;function i(h){let c=h.closest(".ring").getBoundingClientRect(),f=h.getBoundingClientRect();return{x:f.left-c.left+f.width/2,y:f.top-c.top+f.height*.6}}function s(h,c){h.style.left=c.x+"px",h.style.top=c.y+"px"}function l(h,c){return h.querySelector(`.ring-kid[data-arg="${c}"]`)}function d(h,c){let f=h.closest(".ring"),g=f.querySelector(".ball"),m=l(f,a),b=h.dataset.arg;if(!g||!m)return c();o==null||o.finish();let M=i(m),L=i(h),X=Math.max(40,Math.hypot(L.x-M.x,L.y-M.y)*.45);if(a=b,Ke()||m===h)return s(g,L),m===h&&!Ke()&&g.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),c();let E={x:(M.x+L.x)/2,y:Math.min(M.y,L.y)-X};o=g.animate([{left:M.x+"px",top:M.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:E.x+"px",top:E.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:L.x+"px",top:L.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),s(g,L),o.onfinish=()=>{o=null,oe.pop(),c()}}function p(h,c){if(Ke())return;let f=0,g=()=>{if(!h.isConnected||f++>=S.length)return;let m=l(h,S[(c+f)%S.length].id);d(m,()=>setTimeout(g,60))};g()}return{title:"Welcome",render(){let{child:h}=V();return n`<section class="entrance">
        ${u($g)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button
            class="games-btn voice-switch ${h.voice?"":"off"}"
            data-act="voiceSwitch"
            aria-pressed="${h.voice?"true":"false"}"
            aria-label="${h.voice?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
          >
            <span aria-hidden="true">${h.voice?"🔊":"🔇"}</span
            ><span class="wide-only"> ${h.voice?"Voice on":"Voice off"}</span>
          </button>
          <button class="grown-btn ${h.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${h.setUp?"":n`<span class="wide-only">: set up</span>`}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">Circle of friends</h1>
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
            ${S.map((c,f)=>n`<button
                  class="ring-kid ${f>=1&&f<=3?"side-r":f>=5?"side-l":""}"
                  style="--i:${f}"
                  data-act="kid"
                  data-arg="${c.id}"
                  aria-label="Say hello to ${c.name}. ${c.gain}."
                >
                  ${u(B(c,"happy","",de(h)))}<span class="kid-name">${c.name}</span>
                  <span class="kid-gain" aria-hidden="true"><b>With ${c.name}:</b> ${c.gain}</span>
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
            <span class="ball" aria-hidden="true">${u(Sg)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(h,c){let f=S.find(b=>b.id===h),g=S.indexOf(f);e.add(h);let m=c.closest(".circle-wrap").querySelector(".entrance-offer");if(m.innerHTML=String(Xc(f)),setTimeout(()=>{let b=m.querySelector(".offer-card"),M=b==null?void 0:b.getBoundingClientRect();M&&M.bottom>innerHeight&&b.scrollIntoView({block:"nearest",behavior:Ke()?"auto":"smooth"})},900),d(c,()=>{oe.note(g+1),c.classList.remove("hello-anim"),c.offsetWidth,c.classList.add("hello-anim","met")}),e.size===S.length){e.clear();let b=c.closest(".ring"),M=b.querySelector(".kid-bubble");M.textContent="Everyone is here! We are all different, and we all play together!",M.hidden=!1,clearTimeout(t),t=setTimeout(()=>M.hidden=!0,5200),setTimeout(()=>{b.isConnected&&(b.classList.add("party"),oe.finish(),p(b,g))},800),setTimeout(()=>b.classList.remove("party"),5200),ue("Everyone is here! We are all different, and we all play together!")}else ue(`${f.hello} ${f.problem} ${f.offer}`)},play(){oe.right(),location.hash="#/play"},voiceSwitch(h,c){let f=!V().child.voice;qt(),te(g=>{g.child.voice=f,g.child.voiceChosen=!0}),c.classList.toggle("off",!f),c.setAttribute("aria-pressed",String(f)),c.setAttribute("aria-label",f?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"),c.innerHTML=`<span aria-hidden="true">${f?"🔊":"🔇"}</span><span class="wide-only"> ${f?"Voice on":"Voice off"}</span>`,f&&ue("Voice on.")},ageBand(h,c){var M;te(L=>L.child.band=h),oe.right();let f=c.closest(".circle-wrap");f==null||f.querySelectorAll(".ring-kid").forEach(L=>{var E;let X=S.find(Q=>Q.id===L.dataset.arg);(E=L.querySelector(".kid-art"))==null||E.replaceWith(Tg(B(X,"happy","",h)))});let g=f==null?void 0:f.querySelector(".offer-card"),m=g&&S.find(L=>L.id===g.dataset.kid);if(m){let L=g.contains(document.activeElement);g.outerHTML=String(Xc(m)),L&&((M=f.querySelector(`.offer-age .age-btn[data-arg="${h}"]`))==null||M.focus())}f==null||f.querySelectorAll(".age-btn").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.arg===h)));let b=Rt.find(L=>L.id===h);ue(`Games for ages ${b.name.replace("–"," to ")}.`)},games(){oe.right(),location.hash="#/games"},withKid(h){oe.right(),location.hash="#/with/"+h},kidGame(h){oe.right(),location.hash="#/with/"+h},grown(){location.hash=V().child.setUp?"#/grown/today":"#/setup"}},mounted(h){let c=h.querySelector(".ring"),f=c==null?void 0:c.querySelector(".ball");if(!f)return;let g=()=>s(f,i(l(c,a)));g(),r=new ResizeObserver(g),r.observe(c)},unmount(){r==null||r.disconnect(),o==null||o.cancel(),clearTimeout(t)}}}var Et=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],mt=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],aa=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],eo=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],oa=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],Ys=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],to=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],Jc={"know-things":[eo],"know-food":[eo],"know-animals":[eo],"spy-clues":[eo],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[Ys],"ask-more":[Ys],routines:[Et],letters:[aa],"build-words":[aa],"first-sounds":[aa],"sound-boxes":[aa],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[Et],"count-5":[oa],"count-10":[oa],patterns:[oa],"spot-diff":[to,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],to],pairs:[to,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],to],"pack-bag":[Et,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[Et],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[Et,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[Et,mt],"ten-frame":[oa,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"change-of-plan":[mt,Et],"tell-my-day":[["Favot, Carter & Stephenson, 2021 (oral narrative intervention review; search)","https://scholar.google.com/scholar?q=Favot+Carter+Stephenson+2021+oral+narrative+intervention"]],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[mt],"backpack-hunt":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],to],"build-plan":[Et,mt],"worry-jars":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"comic-chat":[mt],"market-stall":[mt],"coin-shop":[oa],"treasure-map":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"sound-bridge":[aa],"signal-scan":[mt,["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"]],"kind-cafe":[mt],"robo-chef":[Ys],"body-clues":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"fair-share":[oa],"enough-for-everyone":[["Assisting Students Struggling with Mathematics (What Works Clearinghouse practice guide, 2021)","https://ies.ed.gov/ncee/wwc/PracticeGuide/26"],oa],"monster-maker":[eo],"rhyme-pond":[aa],"garden-robot":[],"window-mosaic":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],to],"snail-race":[["Siegler & Ramani, 2009","https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf"],["What Works Clearinghouse: linear board game trial","https://ies.ed.gov/ncee/WWC/Study/73725"],["Klein, Beishuizen & Treffers, 1998","https://www.fisme.science.uu.nl/publicaties/literatuur/1998_Klein_0-201.pdf"]],"word-chain":[["McCandliss et al., 2003 (Word Building)","https://sites.pitt.edu/~perfetti/PDF/Focusing%20attention%20decoding%20children%20with%20poor%20reading-%20MCandlis%20et%20al..pdf"],aa],"puppet-show":[["Balthazar, Ebbels & Zwitserlood, 2020","https://pmc.ncbi.nlm.nih.gov/articles/PMC7225018"]],"teddy-look":[["Wellman et al., 2002 (thought bubbles)","https://research-portal.st-andrews.ac.uk/en/publications/thought-bubbles-help-children-with-autism-acquire-an-alternative-/"],["Cochrane review: theory-of-mind interventions","https://www.cochrane.org/evidence/CD008785_review-evidence-use-interventions-people-autism-spectrum-disorder-based-psychological-model-theory"]],"brave-steps":[["Review of exposure in CBT for autistic youth","https://link.springer.com/10.1007/s40489-023-00397-z"],["Facing Your Fears evidence summary","https://researchautism.org/wp-content/uploads/2025/09/Evidence-for-FYF.pdf"]],"switch-sort":[["Diamond & Lee, 2011","https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/"]],"word-web":[["Ebbels et al., 2012 (randomised trial)","https://discovery.ucl.ac.uk/id/eprint/1516139/3/Ebbels_accepted%20WFD%20study%20Ebbels%20et%20al.pdf"],["Best et al., 2021","https://discovery.ucl.ac.uk/10115331/3/Best_Cortex%20Best%20et%20al%20accepted%20version%20Nov%202020.pdf"]],"light-toys":[["Red Light, Purple Light (IES project)","https://ies.ed.gov/use-work/awards/red-light-purple-light-developing-self-regulation-intervention-children-risk-school-difficulty"],["McClelland et al., 2019 trial","https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02365/full"]],"day-planner":[Et,mt],"thought-detective":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"group-chat":[mt],"lost-desk":[mt],"party-budget":[oa],"word-files":[eo],"word-lab":[aa]};var or=["No in-game hint","Glow","Point","Show"];function ep(e,t,a){if(e.child.help!=="errorless")return 0;let o=e.trials.filter(r=>r.g===t&&r.x===a&&r.ok).slice(-3);return o.length?o.length>=2&&o.slice(-2).every(r=>r.p===0)?0:Math.max(0,o[o.length-1].p-1):2}function tp(e,t,a){var r;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(r=e.querySelector(".help-hand"))==null||r.remove(),!a||!t)return;let o=e.querySelector(t);if(o&&(o.classList.add("help-glow"),a>=3&&o.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),s=o.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=s.left-i.left+s.width/2+"px",l.style.top=s.top-i.top+s.height*.6+"px",e.append(l)}}var ap=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function op(e,t){let a=9+e.int(9),o=4+e.int(84),r=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${o}%;--delay:${r}s;--dur:${i}s;--hue:${ap[t%ap.length]}"><span></span></button>`}var me={bubbles:{id:"bubbles",name:"Bubbles",icon:z.bubbles,intro:"Pop the bubbles!",view(){let e=y(Date.now());return n`<div
        class="reward bubbles ${Ke()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${u(Array.from({length:12},(t,a)=>op(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,oe.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let o=y(Date.now()+Number(e.dataset.arg)),r=document.createElement("div");r.innerHTML=op(o,Number(e.dataset.arg)),e.replaceWith(r.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:z.music,intro:"Tap your friends to make music!",view(){return G={mode:"free",seq:[],pos:0,busy:!1,level:2},n`<div class="reward music" role="group" aria-label="Music circle">
        <div class="music-modes" role="group" aria-label="How to play">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 Play together
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 Copy the song
          </button>
        </div>
        ${Wi()?"":n`<p class="music-off" role="status">
              🔇 Sounds are turned off. A grown-up can turn them on in Settings.
            </p>`}
        <div class="ring small music-ring">
          ${S.map((e,t)=>n`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} plays the ${jg[t]}"
              >
                ${u(B(e))}<span class="band-tag" aria-hidden="true">${Ag[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${u(z.music)}</span>
            <p class="song-status"></p>
            <button
              class="soft-btn song-again"
              data-act="songAgain"
              aria-label="Again: hear the song again"
              hidden
            >
              ${qe("again")}
            </button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!G.busy&&(lp(e,a),!(G.mode!=="song"||!G.seq.length))){if(G.seq[G.pos]!==a){ao(t,"Oops! Listen again."),G.pos=0,setTimeout(()=>qs(t),700);return}if(G.pos++,G.pos<G.seq.length){ao(t,`Your turn: ${G.pos} of ${G.seq.length}`);return}G.busy=!0,ao(t,`You copied the song! ${"⭐".repeat(G.seq.length-1)}`),setTimeout(()=>{oe.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((o,r)=>setTimeout(()=>np(o),r*60))},350),setTimeout(()=>{G.level=Math.min(6,G.level+1),sp(t)},2200)}},mode(e,t){var o;G.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(r=>{let i=r.dataset.arg===G.mode;r.classList.toggle("on",i),r.setAttribute("aria-pressed",String(i))}),(o=t.querySelector(".music-ring"))==null||o.classList.toggle("song-mode",G.mode==="song");let a=t.querySelector(".song-again");if(G.mode==="free"){G.seq=[],G.busy=!1,ao(t,""),a&&(a.hidden=!0);return}G.level=2,sp(t)},replay(e){G.mode==="song"&&!G.busy&&(G.pos=0,qs(e))}},garden:{id:"garden",name:"Flower garden",icon:z.garden,intro:"Plant the seeds and water them!",view(){return et={tool:"",stage:[0,0,0,0,0]},n`<div class="reward garden" role="group" aria-label="Flower garden">
        <p class="garden-status" aria-live="polite">Take the seeds and plant one in each pot.</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${u(Mg)}<b>Seeds</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${u(Lg)}<b>Water</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0,1,2,3,4].map(e=>n`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${e}"
                data-drop="pot-${e}"
                aria-label="Pot ${e+1}: empty"
              >
                ${u(ip(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){et.tool=et.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let o=a.dataset.arg===et.tool;a.classList.toggle("held",o),a.setAttribute("aria-pressed",String(o))}),oe.tap()},pot(e,t,a=et.tool){var l;let o=t.querySelector(`.garden-pot[data-arg="${e}"]`),r=d=>{let p=t.querySelector(".garden-status");p&&(p.textContent=d)};if(!o)return;let i=et.stage[e];if(i===3)return r("That one is in flower!");if(!a)return r(i?"Take the water can.":"Take the seeds first.");if(a==="seeds"&&i>0)return r("This pot has a seed. It needs water.");if(a==="water"&&i===0)return r("Plant a seed first.");if(et.stage[e]=i+1,o.innerHTML=ip(et.stage[e],e)+(a==="water"?zg:""),o.setAttribute("aria-label",`Pot ${e+1}: ${["empty","a seed","a shoot","a flower"][et.stage[e]]}`),a==="water"?oe.note(e+et.stage[e]*2,"marimba"):oe.tap(),et.stage[e]===3&&oe.right(),!et.stage.filter(d=>d<3).length){r("Your garden is full of flowers! 🦋"),(l=t.querySelector(".garden"))==null||l.classList.add("bloomed"),oe.finish();return}r(et.stage.some(d=>d===0)?a==="seeds"?"Planted! Plant the next one, or water it.":"It’s growing! Water it again.":"Water them until they all flower.")},drop(e,t,a){let o=/^pot-(\d)$/.exec(t||"");o&&(e==="seeds"||e==="water")&&this.pot(Number(o[1]),a,e)}}},rp=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],et={tool:"",stage:[0,0,0,0,0]},Mg='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',Lg='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',zg='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function ip(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(i=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${rp[t%rp.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${i} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var jg=["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],Ag=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],Ig=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],Ng=[2,0,5,3,6,4,1,7],G={mode:"free",seq:[],pos:0,busy:!1,level:2};function np(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function lp(e,t){oe.instrument(Ig[t],La[Ng[t]]),np(e)}function ao(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function sp(e){let t=y(Date.now()),a=[];for(;a.length<G.level;){let o=t.int(S.length);o!==a.at(-1)&&a.push(o)}G.seq=a,G.pos=0,qs(e)}function qs(e){G.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),ao(e,"Listen and watch…");let a=e.querySelectorAll(".music-ring .ring-kid"),o=Ke()?900:750;G.seq.forEach((r,i)=>setTimeout(()=>{var s;!((s=a[r])!=null&&s.isConnected)||G.mode!=="song"||(a[r].classList.add("lead"),lp(a[r],r),setTimeout(()=>a[r].classList.remove("lead"),o-150))},400+i*o)),setTimeout(()=>{G.mode==="song"&&(G.busy=!1,ao(e,`Your turn! Play the song: ${G.seq.length} notes.`),t&&(t.hidden=!1))},400+G.seq.length*o)}var Vs=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","Partner-assisted pointing","The child points, looks, signs, says or uses their communication aid; a grown-up taps that choice."]],Fs=[["big","Large targets: bigger buttons and pictures, with more space between them"],["slow","Extra time: slower switch scanning, a longer rest to choose, longer pauses between turns"],["calm","Fewer choices at once (often two) and a plainer screen"]],Zs=[["touch","Touch or mouse"],["switch","One switch"],["dwell","Look or rest"],["adult","Partner points"]];var It={"market-stall":{when:"At snack time",aim:"Practise making a choice",need:"Two snacks your child likes and can have now.",steps:"Put two available snacks where your child can see them. Ask once, “Which would you like?” Give them time to respond. They can look, point, sign, speak, or use their communication device. Give them the one they choose. If they change their mind, you can honour that too.",say:"“Which would you like?” (once, then wait)",answer:"A long look at one snack, a reach or point, a sign, a word or sound, or a button on their device. Any of these is a choice.",stuck:"Hold one snack up in each hand and ask once more. If they are not interested today, that is fine: try again another time."},"backpack-hunt":{when:"Getting ready to go out",aim:"Practise packing two things",need:"Their bag, and two real things they need for the trip (for example a water bottle and a hat).",steps:"Put the bag down where you both can reach it. Name the two things once: “We need your water bottle and your hat.” Give them time to find each one and put it in the bag. Then look in the bag together and check: “Water bottle, yes. Hat, yes. All packed.”",say:"“We need your … and your …” Then, when checking: “… yes. … yes. All packed.”",answer:"They fetch, point to or name one of the things, or put it in the bag. One thing at a time is fine, in either order.",stuck:"Point to where the thing is, or hold it up, then let them be the one who puts it in the bag. Next time, try just one thing."},"barrier-build":{when:"Playing at a table",aim:"Practise telling and listening",need:"Two sets of the same few blocks (start with two each), and a book standing up between you.",steps:"Build something small with your blocks behind the book, where your child cannot see it. Tell them how to build the same thing, one block at a time: the colour, then “on top” or “next to”. Lift the book away and compare together. Then swap: your child builds one in secret and tells you. Build exactly what you understood.",say:"“Red at the bottom. Blue on top.” Then, when comparing: “Same?” or “What is different?”",answer:"Pointing to a block or a picture, a sign, a word, a button on their device, or showing with their hands. Any of these is telling.",stuck:"Use just two blocks, or let the book be lower so they can peek at the first one. If a building does not match, that is fine: talk about what is different and change it together."},"change-of-plan":{when:"Before a change, such as a closed room, a visitor or a cancelled outing",aim:"Practise understanding a change of plan",need:"Your child’s picture schedule (or quick drawings of today’s activities), and a card or sticky note that says “Not today”.",steps:"Before the change, sit with the schedule. Show what is different: move the card, or put it on “Not today”. Point to the rest and say “Same.” If something is cancelled, offer two choices for instead. Then go through the day with the new plan.",say:"“Different: we choose a book in the classroom today.” … “Same: snack, then play.” … “No music today. Painting or building?”",answer:"Pointing to the card that changed, moving it themselves, signing or saying “different” or “same”, or choosing on their device. Asking “Where do I go?” or “I need a minute” is a good answer too.",stuck:"Show just two cards: the one that changed and one that stays the same. Answer every “Where?” and let them take a minute before the change."},"tell-my-day":{when:"At home time or tea time",aim:"Practise telling someone about the day",need:"Two or three photos from today (or quick drawings), and a listener who was not there.",steps:"Lay the pictures out in order: who was there, what happened, how it ended. Tell one of your own first. Then let your child tell theirs, pointing to each picture. The listener asks one question, such as “What was the best bit?”, and waits for the answer.",say:"“Tell Dad about the playground.” … (point to the next picture and wait) … “What was the best bit?”",answer:"Words, signs, pointing to each picture, or their communication aid. A whole story in any of these counts.",stuck:"Point to the next picture and wait. If needed, start the sentence (“I went down…”) and let them finish it in their own way."},"enough-for-everyone":{when:"At lunch or snack time",aim:"Practise giving one to each person",need:"Real cups (or plates, or spoons), a few more than there are people.",steps:"Set the first places yourself, saying “One for you, one for you.” Then let your child give out the rest: one for each person sitting down. Ask “Does everyone have one?” and let them check by looking or pointing at each person. When someone new sits down, ask again.",say:"“One for you.” … “Does everyone have one?” … “Who still needs one?”",answer:"Putting a cup in front of each person, pointing at each person in turn, saying or signing “one”, or showing on their device who still needs one. Any of these counts.",stuck:"Point to the next person without a cup and wait. If two cups land at one place, ask that person “How many do you have?” and let your child take one back."},"something-missing":{when:"At craft time (or snack time)",aim:"Practise solving a small problem",need:"Real art materials with one thing left out: paint and paper without the brush, and a sponge nearby. (At snack time: a yoghurt without a spoon.)",steps:"Put everything out except the one thing. Say “Here you are” and wait, without hinting. If they ask for it, give it straight away. If they find something else that works, let them use it. If they come to you for help, look for it together. If they say they are finished, accept it and tidy up. Otherwise, enjoy the painting.",say:"“Here you are.” (then wait) Afterwards: “You asked for the brush!” or “You found another way!”",answer:"Looking at you or at the missing thing, reaching, pointing, a sign, a word, their device, fetching something else, pulling you along to help, or showing “finished”. Any of these is an answer.",stuck:"Wait a little longer, then hold up the missing thing and say its name once. Keep it light: the point is a small problem with a happy ending, not a test."},"take-turns":{when:"Playing together",aim:"Practise taking turns",need:"About ten blocks (or cups or boxes to stack), on the floor or a table between you.",steps:"Sit near your child. Put one block down and say “My turn.” Slide the next block towards them and say “Your turn.” Wait. Keep going, one block each, until the tower falls or they have had enough. Knocking it down together can be the fun ending.",say:"“My turn.” … “Your turn.” (then wait)",answer:"They add the block, push it towards the tower, hand it back for you to place, or look at where it should go. Any of these is their turn.",stuck:"Slide the block a little closer, point to the tower and wait again. If they take two turns or want to build alone, that is fine: join in with “My turn” next time. If they lose interest, stop and try another day."}};var Nt={"market-stall":{title:"Offering a choice at snack time",kid:"mia",items:["apple","banana"],chosen:1,wait:10,answerAt:6,steps:[{scene:"set",caption:"Put two snacks your child can have on the table, where they can see both. Sit or crouch at their level."},{scene:"ask",you:"Which would you like?",caption:"Ask once, then stop talking. Keep your hands still, so the snacks stay where they are."},{scene:"wait",caption:"Wait up to ten seconds. Count slowly in your head and look at your child. It will feel long; the quiet gives them time to look, decide and answer. When they answer, stop counting."},{scene:"answer",caption:"Mia points to the banana. A point is an answer. So is a long look, a reach, a sign, a word or a button on their device. They do not need to say the word first."},{scene:"give",you:"Banana.",caption:"Give them the one they chose straight away, and name it once: “Banana.”"},{scene:"change",you:"Apple, then.",caption:"If they reach for the other one, swap it: “Apple, then.” Changing their mind is allowed. If nothing happens after the wait, hold one snack up on each side and ask once more, or try another time."}]}};var D=null,dp=e=>!!Nt[e],pi=()=>!!D&&D.hash===location.hash,cp=e=>S.find(t=>t.id===e.kid)||S[0];function ci(){D!=null&&D.timer&&clearInterval(D.timer),D&&(D.timer=null)}function Cg(){ci(),D.t=0,D.timer=setInterval(()=>{if(!pi())return hi(!1);D.t++,D.t>=Nt[D.id].answerAt&&ci();let e=document.querySelector(".rh-scene"),t=document.querySelector(".rh-status");e&&(e.innerHTML=String(hp())),t&&(t.textContent=pp())},1e3)}function pp(){let e=Nt[D.id],t=cp(e);return D.t>=e.answerAt?`${t.name} pointed after ${e.answerAt} seconds. Stop counting and answer the point.`:D.t?`${D.t}… ${t.name} is looking at the snacks.`:"Start counting now."}function hp(){let e=Nt[D.id],t=e.steps[D.step],a=cp(e),o=t.scene,r=o==="answer"||o==="wait"&&D.t>=e.answerAt,i=o==="give"?e.chosen:o==="change"?1-e.chosen:-1;return n`<div class="rh-room">
    <div class="rh-kid">${u(B(a,"happy"))}</div>
    <div class="rh-table"></div>
    ${e.items.map((s,l)=>n`<div
          class="rh-item rh-item-${l} ${l===i?"given":""} ${o==="change"&&l===e.chosen?"back":""} ${r&&l===e.chosen?"chosen":""}"
        >
          ${$(s)}
          ${r&&l===e.chosen?n`<span class="rh-tag"><span aria-hidden="true">👉</span> ${a.name} points</span>`:""}
        </div>`)}
    ${t.you?n`<p class="rh-you"><small>You:</small> “${t.you}”</p>`:""}
    ${o==="wait"?n`<div class="rh-clock ${D.t>=e.answerAt?"stopped":""}" style="--p:${D.t/e.wait}">
          <b>${D.t}</b><small>of ${e.wait} s</small>
        </div>`:""}
  </div>`}function rr(){if(!D)return"";if(!pi())return hi(!1),"";let e=Nt[D.id],t=e.steps[D.step],a=D.step===e.steps.length-1;return n`<div class="break rh" role="dialog" aria-modal="true" aria-labelledby="rh-title">
    <div class="break-card rh-card">
      <p class="why-for">For grown-ups · about a minute</p>
      <h2 id="rh-title" tabindex="-1">Show me one turn</h2>
      <p class="rh-sub">${e.title}</p>
      <div class="rh-scene" aria-hidden="true">${hp()}</div>
      <p class="rh-step-n">Step ${D.step+1} of ${e.steps.length}</p>
      <p class="rh-caption" aria-live="polite">${t.caption}</p>
      ${t.scene==="wait"?n`<p class="rh-status" role="status">${pp()}</p>`:""}
      <div class="rh-nav">
        <button class="soft-btn" data-act="rhBack" ${D.step?"":"disabled"}>← Back</button>
        ${t.scene==="wait"?n`<button class="soft-btn" data-act="rhWait">↻ Watch the wait again</button>`:""}
        ${a?n`<button class="big-btn go" data-act="rhClose">✓ Done</button>`:n`<button class="big-btn go" data-act="rhNext">Next →</button>`}
      </div>
      ${a?"":n`<button class="soft-btn rh-close" data-act="rhClose">Close</button>`}
    </div>
  </div>`}function fp(e){e.key==="Escape"&&D&&(e.preventDefault(),hi(!0))}function Gs(e){var t,a;D.step=e,D.t=0,ci(),j(),Nt[D.id].steps[e].scene==="wait"&&Cg(),(t=document.activeElement)!=null&&t.closest(".rh-card")||(a=document.querySelector('.rh-card [data-act="rhNext"], .rh-card [data-act="rhClose"]'))==null||a.focus()}function hi(e){var o;if(!D)return;let t=D.from;if(ci(),removeEventListener("keydown",fp,!0),D=null,!e)return;j();let a=document.querySelector(t);(o=a==null?void 0:a.closest("details"))==null||o.setAttribute("open",""),a==null||a.focus()}var fi={rehearse(e){var t;Nt[e]&&(D={id:e,step:0,t:0,timer:null,hash:location.hash,from:`[data-act="rehearse"][data-arg="${e}"]`},addEventListener("keydown",fp,!0),j(),(t=document.getElementById("rh-title"))==null||t.focus())},rhNext(){D&&Gs(Math.min(D.step+1,Nt[D.id].steps.length-1))},rhBack(){D&&Gs(Math.max(D.step-1,0))},rhWait(){D&&Gs(D.step)},rhClose(){hi(!0)}};function up(e,t=!0){return Nt[e]?n`<p class="rh-open">
    <button class="soft-btn" data-act="rehearse" data-arg="${e}">
      <span aria-hidden="true">▶</span> Show me one turn
    </button>
    ${t?n`<span class="small">
          A one-minute example: what to say, how long to wait, and what to do when your child points instead
          of speaking.</span
        >`:""}
  </p>`:""}var Us=()=>new Date().toDateString(),gp=()=>V().home||{saved:[],done:{}},Hg=e=>gp().saved.includes(e),mp=e=>gp().done[e]===Us();function ui(e,t){var i;let a=It[e];if(!a)return"";let o=mp(e),r=Hg(e);return n`<article class="home-card" id="home-card-${e}" aria-labelledby="home-card-${e}-h">
    <header class="home-card-head">
      <p class="home-when">${a.when}</p>
      <h3 id="home-card-${e}-h">${a.aim}</h3>
    </header>
    <p class="home-steps">${a.steps}</p>
    <dl class="home-facts">
      <div>
        <dt>You need</dt>
        <dd>${a.need}</dd>
      </div>
      <div>
        <dt>Words to use</dt>
        <dd>${a.say}</dd>
      </div>
      <div>
        <dt>Their answer can be</dt>
        <dd>${a.answer}</dd>
      </div>
      <div>
        <dt>If nothing happens yet</dt>
        <dd>${a.stuck}</dd>
      </div>
    </dl>
    <p class="home-game small">Goes with the game ${((i=Z(e))==null?void 0:i.activity)||""}.</p>
    <div class="home-actions">
      ${dp(e)?n`<button class="soft-btn" data-act="rehearse" data-arg="${e}">
            <span aria-hidden="true">▶</span> Show me one turn
          </button>`:""}
      <button class="soft-btn" data-act="homeSave" data-arg="${e}" aria-pressed="${r}">
        <span aria-hidden="true">${r?"✓":"💾"}</span> ${r?"Saved":"Save"}
      </button>
      <button class="soft-btn" data-act="homePrint" data-arg="${e}">
        <span aria-hidden="true">🖨</span> Print
      </button>
      <button class="soft-btn" data-act="homeDone" data-arg="${e}" aria-pressed="${o}">
        <span aria-hidden="true">✓</span> Done for today
      </button>
    </div>
    <p class="home-status small" role="status">
      ${o?"Marked done for today.":r?t==="offer"?"Saved. You can find it again in Grown-ups → Today.":"Saved on this device.":""}
    </p>
  </article>`}var bp=e=>e.find(t=>It[t]&&!mp(t))||null;function wp(e,t){if(!It[e])return"";let a=It[e];return n`<section class="home-offer" aria-label="Try it at home">
    <button
      class="home-offer-btn"
      data-act="homeOpen"
      aria-expanded="${!!t}"
      aria-controls="home-offer-card"
    >
      <span aria-hidden="true">🏡</span>
      <span
        ><b>Try it at home</b> <span class="small">(optional, for a grown-up)</span><br />${a.when} ·
        ${a.aim.toLowerCase()}</span
      >
    </button>
    <div id="home-offer-card" ${t?"":"hidden"}>${t?ui(e,"offer"):""}</div>
  </section>`}var gi={homeSave(e){It[e]&&(te(t=>{t.home||(t.home={saved:[],done:{}}),t.home.saved=t.home.saved.includes(e)?t.home.saved.filter(a=>a!==e):[...t.home.saved,e]}),j())},homeDone(e){It[e]&&(te(t=>{t.home||(t.home={saved:[],done:{}}),t.home.done[e]===Us()?delete t.home.done[e]:t.home.done[e]=Us()}),j())},homePrint(e){let t=document.getElementById("home-card-"+e);if(!t)return;document.documentElement.classList.add("printing-card"),t.classList.add("print-me");let a=()=>{document.documentElement.classList.remove("printing-card"),t.classList.remove("print-me"),removeEventListener("afterprint",a)};addEventListener("afterprint",a);try{window.print()}catch{a()}}};var _s=e=>location.hash=e;function xp(e,t){let a=tt();return t&&a[Yt(t)]?ue(t):ue(e)}var yp=e=>e!=null&&e.band?` look look-${e.band==="5-8"?"explorer":"lab"}`:"";function oo({tryGoal:e=null,kid:t=null,game:a=null}={}){var sn;let o=V(),r=!e&&t&&S.find(w=>w.id===t)||null,i=e?Nn(e):r?Di(o,a?[a]:mr(r,o.child).goals):a?Di(o,[a]):In(o),s=(o.child.rewards||[]).filter(w=>me[w]),l=null,d=!1,p=e||r||a||s.length<2?"task":"choose";if(!e&&s.length&&p==="task"){let w=(sn=[...o.sessions].reverse().find(v=>v.r))==null?void 0:sn.r;i.reward=s[(s.indexOf(w)+1)%s.length]||s[0]}let h=null,c=null,f=!1,g=!1,m=!1,b=!0,M=!1,L=null,X=()=>i.activities[i.index],E=()=>Z(X().goalId),Q=()=>We[E().template],io=()=>{let w=V().goals.find(v=>v.id===X().goalId)||{id:X().goalId,targets:null,learned:[]};return i.mode?{...w,mode:i.mode}:w};function ra(){let w=X(),v=E(),C=w.hold!=null;w.cur=C?w.hold:w.done,h=Q().make({goal:v,state:V(),entry:io(),round:w.cur,seed:C?w.seed+(w.done+1)*101:w.seed,activity:w,friend:(r==null?void 0:r.name)||""}),M=!0;let q=ep(V(),v.id,h.target);c={level:q,used:q,wrong:0,wrongId:null,wrongSay:"",done:!1},f=!1}function bt(){if(!(!h||g)){if(c!=null&&c.done&&c.doneSay)return ue(c.doneSay);xp(Q().say(h,c),Q().id==="find"&&!h.letter?h.target:null)}}let Js=()=>c!=null&&c.done&&c.doneSay?c.doneSay:Q().say(h,c);function vi(){p="task",ra(),j(!0),bt()}function Wp(w){let v=X();if(v.help=Math.max(v.help||0,c.used),e)return;let C=E();te(q=>{var Ct,sr;let le={t:Date.now(),g:C.id,x:String(h.target??""),ok:w,p:c.used,w:c.wrong},U=(sr=(Ct=Q()).how)==null?void 0:sr.call(Ct,h);U&&(le.how=U),q.trials.push(le)})}let en=null,wt=()=>!!V().child.voice,Ti=()=>V().child.talk==="all",tn=w=>Ti()||String(w).trim().split(/\s+/).length<=4;function $a(w,v=!1){var Ct;let C=L==null?void 0:L.querySelector(".stage");if(!C||!w)return;let q=C.querySelector(".say-caption"),le=((Ct=L.querySelector(".say-text"))==null?void 0:Ct.textContent)||"";if(!v&&le.includes(w.trim())){q==null||q.classList.add("gone");return}q||(q=document.createElement("p"),q.className="say-caption",q.setAttribute("aria-hidden","true"),C.append(q)),q.textContent=w,q.classList.remove("gone"),clearTimeout(en);let U=wt()?4500:Math.max(6e3,2500+w.length*70);en=setTimeout(()=>q.classList.add("gone"),U)}async function Si(w){var C,q,le;if(!w||!c||c.done)return;let v=Q();if(w==="say"){j(),bt();return}if(w==="step"){oe.tap(),c.wrongId=null,j();let U=c.sayNow||((C=v.stepSay)==null?void 0:C.call(v,h,c));c.sayNow=null,U&&($a(U),tn(U)&&ue(U));return}if(w==="miss"){c.wrong++,oe.again(),j();let U=c.sayNow;c.sayNow=null,U&&($a(U),tn(U)&&ue(U));return}if(w==="wrong"){c.wrong++,oe.again(),c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),j();let U=c.wrongSay||"Not that one.";c.wrongSay="",$a(c.level>=3?`${U} ${v.model(h,c)}`:U),Ti()?await ue(c.level>=3?`${U} ${v.model(h,c)}`:`${U} ${v.say(h,c)}`):c.level>=3&&await ue(v.model(h,c));return}if(w==="right"){c.done=!0,c.wrongId=null,f=!0,(q=v.after)==null||q.call(v,h,c,X()),Wp(!0),X().done++,oe.right();let U=c.sayNow;if(c.sayNow=null,c.doneSay=v.doneSay?v.doneSay(h,c):U?`${U} ${v.praise(h)}`:v.praise(h),j(),(le=L==null?void 0:L.querySelector(".stage"))==null||le.classList.add("cheer"),await ue(c.doneSay),tt()[Yt("well done")]&&await xp("","well done"),Ke()?await ia(600):wt()?Ti()||await ia(1400):await ia(Math.max(1400,Math.min(3e3,c.doneSay.length*35))),await ia(Ke()?300:700),V().child.slow&&await ia(1500),!Ke()&&v.linger&&await ia(v.linger(h)),!b)return;Bp()}}function Bp(){let w=X();if(w.done<w.trials){ra(),j(),bt();return}if(oe.token(),i.index++,i.index<i.activities.length){p="between",j(!0),ue(`Next: ${E().activity}.`),setTimeout(()=>b&&p==="between"&&!g&&vi(),(Ke()?1200:2200)+(V().child.slow?2e3:0));return}Ep()}function Ep(){if(e||!i.reward)return on();p="reward",j(!0),oe.finish(),ue(`All done! Now it’s time for ${me[i.reward].name.toLowerCase()}. ${me[i.reward].intro}`)}function an(w){return i.activities.slice(0,i.index+1).map((v,C)=>{let q=w&&C===i.index&&v.done<v.trials&&p==="task";return{g:v.goalId,d:v.done,of:v.trials,p:Math.max(v.help||0,q&&c?c.used:0),...q?{at:v.done+1}:{}}})}function on(){p="end",l=bp(i.activities.filter(v=>v.done>0).map(v=>v.goalId)),e||te(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(C=>C.done>=C.trials).length,of:i.activities.length,r:i.reward,a:an(!1),...r?{k:r.id}:{}})}),j(!0),oe.finish();let w=V().child.name;ue(e?"Finished.":`You did it${w?", "+w:""}! Well done!${r?` Thank you for playing with ${r.name}.`:""}`)}function rn(w){var le;if(p!=="task"||f||g||!h||c.done)return;let[v,C]=(w==null?void 0:w(h,c))||[],q=v&&((le=Q().act)==null?void 0:le[v]);q&&Si(q.call(Q().act,h,c,C,X(),E()))}function Rp(){let w=i.activities.slice(0,i.index+1);!e&&(w.some(v=>v.done)||p==="task"&&c)&&te(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(C=>C.done>=C.trials).length,of:i.activities.length,r:null,stopped:!0,a:an(!0),...r?{k:r.id}:{}})}),_s(e?"#/grown/library":"#/")}function Mi(){let w=i.activities.map((v,C)=>{let q=Z(v.goalId),le=C<i.index?"done":C===i.index&&p!=="reward"&&p!=="end"?"now":"later";return n`<li
        class="sched ${le}"
        aria-label="${q.activity}${le==="done"?", done":le==="now"?", now":""}"
      >
        <span class="sched-icon">${u(le==="done"?z.done:We[q.template].icon)}</span
        ><span class="sched-name">${q.activity}</span>
      </li>`});return i.reward&&w.push(n`<li
          class="sched reward-step ${p==="reward"?"now":"later"}"
          aria-label="Then: ${me[i.reward].name}"
        >
          <span class="sched-icon">${u(me[i.reward].icon)}</span
          ><span class="sched-name">${me[i.reward].name}</span>
        </li>`),n`<ol class="schedule" aria-label="Today’s plan">
      ${w}
    </ol>`}function Qp(){let w=X();return w?n`<div class="tokens" role="img" aria-label="${w.done} of ${w.trials} stars">
      ${Array.from({length:w.trials},(v,C)=>n`<span class="token ${C<w.done?"got":""} ${C===w.done-1&&(c!=null&&c.done)?"new":""}"
            >${u(ja(C<w.done))}</span
          >`)}
    </div>`:""}function Dp(){return n`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(w=>{let v=Z(w.goalId);return n`<li>
            <span class="choose-game-icon" aria-hidden="true">${u(We[v.template].icon)}</span
            >${v.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${s.map(w=>n`<button class="reward-choice" data-act="reward" data-arg="${w}">
              ${u(me[w].icon)}<b>${me[w].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function Yp(){let w=E();return n`<section class="play between scan-zone${yp(w)}">
      ${Mi()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${u(We[w.template].icon)}</span>
        <h1 tabindex="-1">${w.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function qp(){let w=E(),v=Q();return n`<section class="play task scan-zone${yp(w)}" data-template="${v.id}">
      <header class="play-top">
        ${r?n`<span class="buddy ${c.done?"cheer":""}" aria-label="Playing with ${r.name}"
              >${u(B(r,"happy","",de(V().child)))}<b>${r.name}</b></span
            >`:""}
        ${e?n`<p class="trying">
              <span class="wide-only">Trying: </span><b>${w.activity}</b
              ><span class="wide-only"> (not saved to progress)</span>
            </p>`:Mi()}
        <span class="grown-tools">
          <button
            class="top-tool voice-switch ${wt()?"":"off"}"
            data-act="voiceSwitch"
            aria-pressed="${wt()?"true":"false"}"
            aria-label="${wt()?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
          >
            ${wt()?n`<span aria-hidden="true">🔊</span><span class="wide-only"> Voice on</span>`:n`<span aria-hidden="true">🔇</span><span class="wide-only"> Voice off</span>`}
          </button>
          <button class="top-tool why-btn" data-act="why" aria-label="Grown-up notes and controls">
            <span aria-hidden="true">📖</span><span class="wide-only"> Grown-up</span>
          </button>
        </span>
        ${Qp()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${w.activity}</h1>
      <p class="say-line" ${wt()?"":n`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true"
          >${c.done&&c.doneSay?v.donePic?u(v.donePic(h,c)):Tt("finished"):"💬"}</span
        ><span class="say-text">${Js()}</span>
      </p>
      <div class="stage ${c.done?"cheer":""}" data-help="${c.level}">
        ${v.view(h,c,X(),w)}
      </div>
      <footer class="play-tools ${v.undo||v.other?"has-choice":""}">
        <button class="tool help-btn" data-act="help" ${c.level>=3||c.done?"disabled":""}>
          ${qe("help")}
        </button>
        <button
          class="tool"
          data-act="again"
          aria-label="${wt()?"Again: say the instruction again":"Again: show the instruction again"}"
        >
          ${qe("again")}
        </button>
        <button class="tool" data-act="pause">${qe("break")}</button>
        <button class="tool stop" data-act="stop" aria-label="Finished: stop playing for now">
          ${qe("finished")}
        </button>
        ${v.undo||v.other?Vp(v):""}
        ${c.level?n`<span class="help-level" aria-live="polite">Help: ${or[c.level]}</span>`:""}
      </footer>
      ${g?pi()?rr():m?Fp():Up():""}
    </section>`}function Vp(w){let v=C=>!c.done&&!f&&!!(C!=null&&C(h,c));return n`<span class="choice-tools">
      ${w.undo?n`<button class="tool change-btn" data-act="changeAnswer" ${v(w.undo)?"":"disabled"}>
            ${qe("change")}
          </button>`:""}
      ${w.other?n`<button class="tool else-btn" data-act="somethingElse" ${v(w.other)?"":"disabled"}>
            ${qe("else")}
          </button>`:""}
    </span>`}function Fp(){let w=E(),v=Jc[w.id]||[];return n`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">For grown-ups</p>
        <h2 id="why-title">Why “${w.activity}”?</h2>
        <section>
          <h3>How to help</h3>
          <p>${w.how}</p>
          ${up(w.id)}
        </section>
        ${Gp()}
        <section>
          <h3>What it practises</h3>
          <p>${w.why}</p>
        </section>
        <section>
          <h3>Away from the screen</h3>
          <p>${w.away}</p>
        </section>
        <section>
          <h3>What the research says</h3>
          <p>${w.evidence}</p>
          ${v.length?n`<ul class="why-sources">
                ${v.map(([C,q])=>n`<li><a href="${q}" target="_blank" rel="noopener noreferrer">${C}</a></li>`)}
              </ul>`:""}
        </section>
        <p class="why-limits">
          The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a
          game helps them; that is for you and the child’s teacher or therapist to judge.
        </p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
      </div>
    </div>`}function Zp(){let w=V().child;return n`<fieldset class="why-modes why-answer">
      <legend>How does the child answer?</legend>
      ${Zs.map(([v,C])=>n`<label class="why-mode ${w.access===v?"on":""}"
            ><input
              type="radio"
              name="answer-way"
              value="${v}"
              data-act="answerWay"
              data-arg="${v}"
              ${w.access===v?"checked":""}
            /><b>${C}</b></label
          >`)}
      ${[["big","Large targets"],["slow","Extra time"]].map(([v,C])=>n`<label class="why-mode ${w[v]?"on":""}"
            ><input type="checkbox" data-act="answerAid" data-arg="${v}" ${w[v]?"checked":""} /><b
              >${C}</b
            ></label
          >`)}
      <small>Your child keeps the same turn and the same level.</small>
    </fieldset>`}function Gp(){var q,le;let w=Q(),v=X(),C=io().mode||((le=(q=w.modes)==null?void 0:q[0])==null?void 0:le[0]);return n`<section class="why-controls">
      <h3>Grown-up controls</h3>
      ${Zp()}
      ${w.modes?n`<fieldset class="why-modes">
            <legend>How to play</legend>
            ${w.modes.map(([U,Ct,sr])=>n`<label class="why-mode ${C===U?"on":""}"
                  ><input
                    type="radio"
                    name="play-mode"
                    value="${U}"
                    data-act="mode"
                    data-arg="${U}"
                    ${C===U?"checked":""}
                  /><b>${Ct}</b><small>${sr}</small></label
                >`)}
          </fieldset>`:""}
      <p class="why-level">
        <button class="soft-btn" data-act="hold" aria-pressed="${String(v.hold!=null)}">
          <span aria-hidden="true">${v.hold!=null?"✓":"⏸"}</span> Keep this difficulty
        </button>
        <button class="soft-btn" data-act="addTurn">
          <span aria-hidden="true">➕</span> Add one more turn
        </button>
      </p>
      <p class="why-hold-note small">
        ${v.hold!=null?"Difficulty held: the remaining turns stay like this one, each with a new object.":"Keep this difficulty: the remaining turns stay like this one, with new objects (the number of turns does not change)."}
        Add one more turn: one extra turn in this game (now ${v.trials} in all).
      </p>
    </section>`}function Up(){return n`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">${Tt("break")}</div>
        <h2>Break</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function _p(){return n`<section class="play reward-screen scan-zone">
      ${Mi()}
      <h1 tabindex="-1">${me[i.reward].intro}</h1>
      ${me[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">${qe("finished")}</button>
    </section>`}function Kp(){let w=V().child.name,v=i.activities.reduce((C,q)=>C+q.done,0);return n`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${S.map((C,q)=>n`<span class="end-kid" style="--i:${q}">${u(B(C))}</span>`)}
      </div>
      <h1 tabindex="-1">
        ${Tt("finished")} ${e?"Finished":`Finished! You did it${w?", "+w:""}!`}
      </h1>
      <p class="end-stars" role="img" aria-label="${v} stars">
        ${Array.from({length:Math.min(v,12)},()=>u(ja(!0)))}
      </p>
      <div class="end-actions">
        ${e?n`<button class="big-btn go" data-act="library">Back to the library</button>`:n`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
      ${l?wp(l,d):""} ${rr()}
    </section>`}return{get title(){return p==="task"?E().activity:"Play"},render(){return p==="choose"?Dp():p==="between"?Yp():p==="reward"?_p():p==="end"?Kp():(h||ra(),qp())},mounted(w){L=w,p==="task"&&c&&!c.done&&tp(w.querySelector(".stage"),Q().cue(h,c),c.level)},unmount(){b=!1,qt()},focusLost(){var w,v;return p!=="task"||!h?null:!c.done&&((v=(w=Q()).focus)==null?void 0:v.call(w,h,c))||".stage [data-act]"},focusPrefer(){var w,v;return p!=="task"||!h||!(M||h.moveFocus)?null:(M=!1,h.moveFocus=!1,((v=(w=Q()).focus)==null?void 0:v.call(w,h,c))||".stage [data-act]")},on:new Proxy({reward(w){i.reward=w,oe.tap(),ue(`${me[w].name} at the end. Let’s play!`),vi()},startNext(){vi()},help(){!c||c.done||(c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),j(),c.level>=3&&($a(Q().model(h,c)),ue(Q().model(h,c))))},again(){!wt()&&h&&$a(Js(),!0),bt()},voiceSwitch(){let w=!wt();te(v=>{v.child.voice=w,v.child.voiceChosen=!0}),qt(),j(),w?bt():h&&$a("Voice off. A grown-up can read the words aloud.",!0)},pause(){g=!0,m=!1,qt(),j()},why(){g=!0,m=!0,qt(),j()},resume(){g=!1,m=!1,j(),bt()},changeAnswer(){rn(Q().undo)},somethingElse(){rn(Q().other)},answerWay(w){Zs.some(([v])=>v===w)&&(te(v=>{v.child.access=w}),j())},answerAid(w){w!=="big"&&w!=="slow"||(te(v=>{v.child[w]=!v.child[w]}),j())},mode(w){var q;if(!((q=Q().modes)!=null&&q.some(([le])=>le===w)))return;let C=E().id;e?i.mode=w:te(le=>{let U=le.goals.find(Ct=>Ct.id===C);U||le.goals.push(U={id:C,on:!1,targets:null,learned:[]}),U.mode=w}),c.done||ra(),j()},hold(){let w=X();w.hold=w.hold!=null?null:w.cur??w.done,j()},addTurn(){X().trials++,j()},stop(){Rp()},pop(w,v){me.bubbles.pop(v,L)},note(w,v){me.music.note(v,L)},musicMode(w){me.music.mode(w,L)},songAgain(){me.music.replay(L)},gardenTool(w){me.garden.tool(w,L)},pot(w){me.garden.pot(Number(w),L)},allDone(){on()},...gi,...fi,homeOpen(){d=!d,j()},home(){_s("#/")},library(){_s("#/grown/library")},"again-session"(){at(oo({kid:t,game:a}))}},{get(w,v){return v in w?w[v]:(C,q)=>{var U;if(p!=="task"||f||g||!h)return;let le=(U=Q().act)==null?void 0:U[v];le&&Si(le.call(Q().act,h,c,C,X(),E()))}}}),drop(w,v){var C;if(p==="reward"&&((C=me[i.reward])!=null&&C.drop))return me[i.reward].drop(w,v,L);p!=="task"||f||g||!h||!Q().drop||Si(Q().drop(h,c,w,v,X(),E()))}}}var kp=e=>e.ok&&e.p===0&&e.w===0;function mi(e,t){let a=Z(t.id),o=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(o.map(i=>i.x))]:ce(a,t,e.child)).map(i=>{var f;let s=o.filter(g=>g.x===i),l=s.slice(-5),d=l.filter(kp).length,p=s.slice(-3),h=(f=t.learned)==null?void 0:f.includes(i),c=!h&&p.length===3&&p.every(kp);return{target:i,tries:s.length,lastFive:l.length,ownOfLastFive:d,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:h?"learned":c?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function $p(e,t=14,a=null){let o=[],r=new Date;for(let s=t-1;s>=0;s--){let l=new Date(r.getFullYear(),r.getMonth(),r.getDate()-s);o.push({day:Bi(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(o.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let l=new Date(s.t),d=Bi(l.getTime()-l.getTimezoneOffset()*6e4),p=i.get(d);p&&p.levels[Math.max(0,Math.min(3,s.p|0))]++}return o}function vp(e){let t=[];for(let a of e.goals.filter(o=>o.on&&Z(o.id))){let o=Z(a.id),i=mi(e,a).filter(l=>l.status==="ready");i.length&&o.template!=="calm"&&o.template!=="ask"&&t.push({goal:o,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${o.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let s=e.trials.filter(l=>l.g===a.id).slice(-9);s.length>=9&&s.filter(l=>l.p>=2).length>=6&&t.push({goal:o,kind:"hard",text:`“${o.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Tp=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],Mp=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Lp=["No in-game hint","Glow hint","Pointing hint","Answer shown"],yi=(e,t)=>`${e} ${t}${e===1?"":"s"}`,Pg=["no in-game hint used","glow hint used","pointing hint used","answer shown by the game"];function Og(e,t){return Array.isArray(t.a)?t.a.filter(a=>Z(a.g)).map(a=>{let o=Z(a.g),r=t.k&&S.some(s=>s.id===t.k)?t.k:null,i=[o.activity,yi(a.d|0,"turn"),Pg[Math.max(0,Math.min(3,a.p|0))],a.at?`stopped during round ${a.at}`:a.d>=a.of?"finished":""].filter(Boolean);return n`<li class="session-line">
        <span>${i.join(" · ")}</span>
        <a class="soft-btn small-btn" href="${r?`#/with/${r}/${o.id}`:`#/game/${o.id}`}"
          ><span aria-hidden="true">🔁</span> Repeat this activity</a
        >
      </li>`}):n`<li>
      ${t.n} of ${t.of} ${t.of===1?"game":"games"} finished${t.stopped?" (stopped early)":""}
    </li>`}function Wg(e){let t=e.sessions.slice(-5).reverse();return t.length?n`<div class="card recent-sessions">
    <h2>Recent sessions</h2>
    <ul class="session-list">
      ${t.map(a=>n`<li>
            <b
              >${ir(a.t)}${a.k&&S.find(o=>o.id===a.k)?` · with ${S.find(o=>o.id===a.k).name}`:""}</b
            >
            <ul>
              ${Og(e,a)}
            </ul>
          </li>`)}
    </ul>
    <p class="small honest">
      “No in-game hint used” describes the game only; a grown-up may still have tapped for the child.
    </p>
  </div>`:""}var ir=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",ro=(e,t)=>e.goals.find(a=>a.id===t),Bg=e=>nt.find(t=>t.id===e.area);function Eg(e){switch(e.template){case"sort":return Object.keys(lo).flatMap((t,a,o)=>o.slice(a+1).map(r=>`${t}|${r}`));case"place":return Object.keys(po);case"spy":return Object.keys(co);case"build":return dr;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return uo;case"catch":return S.map(t=>t.id);case"sequence":return Object.keys(va);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(yt);case"pack":return Object.keys(Oa);case"social":return Object.keys(So);case"move":return Object.keys(Lo);case"help":return Object.keys(jo);case"story":return Object.keys(Ao);case"model":return Object.keys(Co);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(Ho);case"soundbox":return Object.keys(Ht);case"thermo":return Object.keys(Oo);case"turns":return Object.keys(Wo);case"barrier":return Object.keys(zp);case"missing":return Object.keys(jp);case"enough":return Object.keys(Ap);case"myday":return Object.keys(gt);case"changeplan":return Object.keys(_e);case"find":return e.variant==="letter"?xt:null;default:return null}}var zp={tower:"Towers (on top)",row:"Rows (next to)",mixed:"Both (on top and next to)"},jp={paint:"Painting: the brush is missing",water:"Watering: the can is missing"},Ap={cup:"Cups",plate:"Plates",spoon:"Spoons"};function $i(e,t){var a,o,r,i,s,l,d,p,h,c,f,g,m;if(e.template==="sort")return t.split("|").map(b=>{var M;return((M=lo[b])==null?void 0:M.name)||b}).join(" / ");if(e.template==="place")return po[t]||t;if(e.template==="sequence")return((a=va[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((o=yt[t])==null?void 0:o[0])||""})`;if(e.template==="pack")return((r=Oa[t])==null?void 0:r.name)||t;if(e.template==="social")return((i=So[t])==null?void 0:i.name)||t;if(e.template==="move")return((s=Lo[t])==null?void 0:s.name)||t;if(e.template==="help")return((l=jo[t])==null?void 0:l.name)||t;if(e.template==="story")return((d=Ao[t])==null?void 0:d.title)||t;if(e.template==="model")return((p=Co[t])==null?void 0:p.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((h=Ho[t])==null?void 0:h.title)||t;if(e.template==="soundbox")return`${t} (${(Ht[t]||[]).join("-")})`;if(e.template==="thermo")return((c=Oo[t])==null?void 0:c.text)||t;if(e.template==="turns")return`Build ${((f=Wo[t])==null?void 0:f.name)||t}`;if(e.template==="barrier")return zp[t]||t;if(e.template==="missing")return jp[t]||t;if(e.template==="enough")return Ap[t]||t;if(e.template==="myday")return((g=gt[t])==null?void 0:g.name)||t;if(e.template==="changeplan")return((m=_e[t])==null?void 0:m.name)||t;if(e.variant==="letter")return`${t} (${cr[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let b=S.find(M=>M.id===t);return e.variant==="clue"?`${(b==null?void 0:b.name)||t} (${Pa[t]})`:(b==null?void 0:b.name)||t}return x(t)}var xi=e=>["find","spy","ask","build","myday"].includes(e.template)&&e.variant!=="letter";function ki(e="today"){Tp.some(([o])=>o===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let o=V();return n`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${o.child.name?n` · <span class="child-name">${o.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Tp.map(([r,i])=>n`<a
                href="#/grown/${r}"
                class="tab ${r===e?"on":""}"
                ${r===e?n`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${Rg()} ${t.message?n`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Yg[e](o,t)}</div>
        ${rr()}
      </section>`},mounted(){t.message=""},on:{...Ip(t),...gi,...fi,field(o,r){let i=r.dataset.key;te(s=>{s.child[i]=r.type==="range"||i==="activities"?Number(o):o}),j()},band(o){te(r=>{r.child.band=o||""}),j()},check(o,r){te(i=>{i.child[r.dataset.key]=!!o,r.dataset.key==="voice"&&(i.child.voiceChosen=!0)}),j()},progressGoal(o){t.progressGoal=o||null,j()},query(o){t.query=o,j()},importFile(o){let r=o==null?void 0:o[0];r&&r.text().then(i=>{try{gn(i),t.message="Practice file restored."}catch(s){t.message=s.message||"That file could not be read."}j()})},photo(o,r){let i=o==null?void 0:o[0];i&&Qg(i).then(s=>{fo(xo(r.dataset.target),s),t.message="Photo saved on this device.",j()})}}}}function Rg(){var t;let e=fn();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":n`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function Ip(e){let t=(o,r)=>o.includes(r)?o.filter(i=>i!==r):[...o,r],a=(o,r)=>{let i=o.goals.find(s=>s.id===r);return i||o.goals.push(i={id:r,on:!1,targets:null,learned:[]}),i};return{goalOn(o){te(r=>{let i=a(r,o);i.on=!i.on,i.on&&(i.picked=Date.now())}),j()},todayAdd(o){Z(o)&&(te(r=>{var l;let i=new Date().toDateString(),s=((l=r.child.todayAdd)==null?void 0:l.d)===i?r.child.todayAdd.ids||[]:[];r.child.todayAdd={d:i,ids:s.includes(o)?s.filter(d=>d!==o):[...s,o]}}),j())},openTarget(o){e.open=e.open===o?null:o,j()},addTarget(o){let[r,i]=o.split("::");te(s=>{var h;let l=a(s,r),d=Z(r),p=(h=l.targets)!=null&&h.length?l.targets:[...ce(d,null,s.child)];p.includes(i)||p.push(i),l.targets=p}),e.query="",j()},removeTarget(o){let[r,i]=o.split("::");te(s=>{var h;let l=a(s,r),d=Z(r),p=((h=l.targets)!=null&&h.length?l.targets:[...ce(d,null,s.child)]).filter(c=>c!==i);l.targets=p.length?p:null}),e.open=null,j()},resetTargets(o){te(r=>{a(r,o).targets=null}),j()},learned(o){let[r,i]=o.split("::");te(s=>{let l=a(s,r);l.learned=t(l.learned||[],i)}),j()},real(o){te(r=>{r.real[o]?delete r.real[o]:r.real[o]=Date.now()}),j()},removePhoto(o){fo(xo(o),null),j()},async rec(o){e.recording=o,j();try{let r=await Ln(3);fo(Yt(o),r),e.message=`Recorded “${o}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,j()},listen(o){ue(o,{force:!0})},unrecord(o){fo(Yt(o),null),j()},access(o){te(r=>{r.child.access=o}),j()},helpStyle(o){te(r=>{r.child.help=o}),j()},reward(o){te(r=>{let i=t(r.child.rewards,o);r.child.rewards=i.length?i:r.child.rewards}),j()},letter(o){te(r=>{r.child.taught=xt.filter(i=>t(r.child.taught,o).includes(i))}),j()},exportFile(){let o=new Blob([un()],{type:"application/json"}),r=document.createElement("a");r.href=URL.createObjectURL(o),r.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",j()},askReset(){e.confirmReset=!e.confirmReset,j()},reset(){hn(),e.confirmReset=!1,e.message="Everything was cleared from this device.",j()},print(){window.print()},tryVoice(){ue("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function Qg(e,t=360){return new Promise((a,o)=>{let r=new Image;r.onload=()=>{let i=document.createElement("canvas"),s=Math.min(r.width,r.height);i.width=i.height=t,i.getContext("2d").drawImage(r,(r.width-s)/2,(r.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(r.src),a(i.toDataURL("image/jpeg",.82))},r.onerror=o,r.src=URL.createObjectURL(e)})}function Dg(e){var o;let t=(((o=e.home)==null?void 0:o.saved)||[]).filter(r=>It[r]),a=Object.keys(It).filter(r=>!t.includes(r));return n`<div class="card home-section">
    <h2>Try it at home</h2>
    <p class="small">
      Short cards for trying a game’s idea away from the screen, with real things. Read one, put the device
      down, and try it when it suits you both.
    </p>
    ${t.length?t.map(r=>ui(r,"today")):n`<p>No saved cards yet.</p>`}
    ${a.length?n`<details
          class="home-more"
          ${a.some(r=>{var i,s;return((s=(i=e.home)==null?void 0:i.done)==null?void 0:s[r])===new Date().toDateString()})?"open":""}
        >
          <summary>${t.length?"More home cards":"See the home cards"} (${a.length})</summary>
          ${a.map(r=>ui(r,"today"))}
        </details>`:""}
  </div>`}var Yg={today(e){let t=Qi(e),a=Ri(e),o=Ei(e),r=de(e.child),i=new Set(t.map(c=>Z(c.id).area)),s=[...ze.filter(c=>i.has(c.area)&&(!c.band||c.band===r)),...(lr[r]||[]).map(Z)].filter((c,f,g)=>c&&g.indexOf(c)===f&&!t.some(m=>m.id===c.id)).slice(0,4),l=e.sessions.slice(-1)[0],d=vp(e),p=e.trials.filter(c=>c.g==="calm-choose").slice(-1)[0],h=e.trials.filter(c=>new Date(c.t).toDateString()===new Date().toDateString()).length;return n` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(c=>{var f;return(f=me[c])==null?void 0:f.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(c=>{let f=Z(c.id),g=o.includes(c.id);return n`<li>
              <span class="plan-icon">${u(We[f.template].icon)}</span
              ><span><b>${f.activity}</b><small>${f.title}${g?" · added for today":""}</small></span>
              ${g?n`<button class="soft-btn small-btn" data-act="todayAdd" data-arg="${f.id}">
                    Take out
                  </button>`:""}
            </li>`})}
        </ol>
        ${a.length?"":n`<p class="small">
              No goals chosen yet, so these are games for your child’s age. Choose goals in
              <a href="#/grown/goals">Goals</a> and they will lead every session.
            </p>`}
        ${s.length?n`<details class="today-add">
              <summary>Add a game for today only</summary>
              <div class="today-add-list">
                ${s.map(c=>n`<button class="pick-goal" data-act="todayAdd" data-arg="${c.id}">
                      <span class="pg-icon">${u(We[c.template].icon)}</span
                      ><span><b>+ ${c.activity}</b><small>${c.title}</small></span>
                    </button>`)}
              </div>
            </details>`:""}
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
            ${h?`${h} turns today.`:"No turns yet today."}
            ${l?`Last session: ${ir(l.t)}, ${l.n} of ${l.of} activities${l.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${p?n`<p class="calm-note">
                ${$(p.x)} Last calm choice: <b>${x(p.x)}</b> (${ir(p.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(c=>n`<li><b>${Z(c.id).activity}:</b> ${Z(c.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${Dg(e)}
      ${d.length?n`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${d.map(c=>n`<li class="tip-${c.kind}">${c.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,o=tt(),r=["well done","try again","lets play"];return n` <div class="card">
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
      <section class="settings-group" aria-labelledby="g-answer">
        <h2 id="g-answer" class="group-title">
          <span aria-hidden="true">✋</span> How does the child answer?
        </h2>
        <p class="hint">
          These change the controls, not the game: your child keeps the same activity for their age and the
          same level. Speech, signing, pointing, looking and a communication aid all count as answers.
        </p>
        <div class="card">
          <h3>Way to answer</h3>
          <div class="options">
            ${Vs.map(([i,s,l])=>n`<button
                  class="option ${a.access===i?"on":""}"
                  data-act="access"
                  data-arg="${i}"
                  aria-pressed="${String(a.access===i)}"
                >
                  <b>${s}</b><small>${l}</small>
                </button>`)}
          </div>
          <h3>Make answering easier</h3>
          ${Fs.map(([i,s])=>n`<label class="check"
                ><input
                  type="checkbox"
                  id="f-${i}"
                  data-change="check"
                  data-key="${i}"
                  ${a[i]?"checked":""}
                />
                ${s}</label
              >`)}
        </div>
      </section>
      <section class="settings-group" aria-labelledby="g-practise">
        <h2 id="g-practise" class="group-title">
          <span aria-hidden="true">🎯</span> What are we practising?
        </h2>
        <p class="hint">
          These change the learning: which games, how hard they are and how help is given. Choose the skills
          themselves in <a href="#/grown/goals">Goals</a>.
        </p>
        <div class="card">
          <h3>Games for ages</h3>
          <p class="hint">
            Older children get harder versions of the same games (more to find and remember, counting on and
            adding) and their own stories (losing a game, a new pupil at lunch, a test tomorrow). The child
            can also choose on the welcome screen.
          </p>
          <div class="options">
            ${[["","Follow the age",a.age?`Now: ${de(a).replace("-","–")}`:"Without an age: 3–5"],...Rt.map(i=>[i.id,i.name,i.about])].map(([i,s,l])=>n`<button
                  class="option ${(a.band||"")===i?"on":""}"
                  data-act="band"
                  data-arg="${i}"
                  aria-pressed="${String((a.band||"")===i)}"
                >
                  <b>${s}</b><small>${l}</small>
                </button>`)}
          </div>
        </div>
        <div class="card">
          <h3>How help is given</h3>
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
        </div>
      </section>
      <div class="card">
        <h2>Session and treats</h2>
        <div class="fields">
          <label class="field"
            >Activities before the treat
            <select id="f-acts" data-change="field" data-key="activities">
              ${[1,2,3,4,5].map(i=>n`<option value="${i}" ${a.activities===i?"selected":""}>${i}</option>`)}
            </select></label
          >
        </div>
        <p class="label">Treats to choose from at the end</p>
        <div class="chips">
          ${Object.values(me).map(i=>n`<button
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
        <label class="field"
          >How much the voice says
          <select id="f-talk" data-change="field" data-key="talk">
            <option value="short" ${a.talk!=="all"?"selected":""}>
              Only instructions and short words (recommended)
            </option>
            <option value="all" ${a.talk==="all"?"selected":""}>Everything, including feedback</option>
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
        ${qg(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Mn()?"":n`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${r.map(i=>Np(i,o,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${xt.map(i=>n`<button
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
      ${nt.map(a=>{let o=ze.filter(r=>r.area===a.id);return n`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${o.map(r=>Vg(e,t,r))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,o=$p(e,14,a),r=[...new Set(e.trials.map(i=>i.g))].filter(i=>Z(i)).map(i=>ro(e,i)||{id:i,on:!1,targets:null,learned:[]});return n`${Wg(e)}
      <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${ze.map(i=>n`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${Gg(o)}
        <p class="legend">
          ${Lp.map((i,s)=>n`<span><i style="background:${Mp[s]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${r.length?r.map(i=>Ug(e,i)):e.sessions.length?"":n`<div class="card">
              <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
            </div>`}`},library(e){return n` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${nt.map(t=>n`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${ze.filter(a=>a.area===t.id).map(a=>{var r;let o=(r=ro(e,a.id))==null?void 0:r.on;return n`<article class="lib-card">
                  <span class="lib-icon">${u(We[a.template].icon)}</span>
                  <h3>${a.activity}</h3>
                  <p>${a.title}</p>
                  <div class="row">
                    <a class="soft-btn" href="#/try/${a.id}">▶ Try</a>
                    <button
                      class="soft-btn ${o?"on":""}"
                      data-act="goalOn"
                      data-arg="${a.id}"
                      aria-pressed="${String(!!o)}"
                    >
                      ${o?"✓ In the plan":"+ Add to plan"}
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
        ${or.map((e,t)=>n`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
        <b>Try first, then help</b>, a try that does not fit adds a step. With <b>Show first, then fade</b>,
        help starts high and fades as your child succeeds. The most help used is saved with every turn, so
        progress shows which turns needed an in-game hint. “No in-game hint” describes the game only: a
        grown-up may still have tapped or pointed for the child.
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
    </div>`}};function qg(e){let t=yr();if(!t.length)return"";let a=Sn();return n`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(o=>n`<option value="${o.name}" ${e.voiceName===o.name?"selected":""}>
              ${o.name} (${o.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var wi,Sp;try{(Sp=(wi=globalThis.speechSynthesis)==null?void 0:wi.addEventListener)==null||Sp.call(wi,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&j()})}catch{}function Np(e,t,a){let o=!!t[Yt(e)],r=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return n`<li class="rec-row">
    <span>“${r}”</span> ${a.recording===e?n`<span class="recording" role="status">● Recording… speak now</span>`:n`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${o?"Record again":"Record"}
        </button>`}
    ${o?n`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${r}"
          >
            ✕
          </button>`:""}
  </li>`}function Vg(e,t,a){var h,c;let o=ro(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},r=!!((h=o.targets)!=null&&h.length),i=ce(a,o,e.child),s=new Map(mi(e,o).map(f=>[f.target,f])),l=Eg(a),d=tt(),p=(c=t.open)!=null&&c.startsWith(a.id+"::")?t.open.split("::")[1]:null;return n`<article class="goal ${o.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${u(We[a.template].icon)}</span>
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
        aria-label="Practise “${a.title}”"
      >
        <span></span>
      </button>
    </header>
    <details class="goal-more">
      <summary>How to teach it</summary>
      <p>${a.how}</p>
      <p><b>At home:</b> ${a.away}</p>
      ${a.evidence?n`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!r?n`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:n`<div class="targets">
            <p class="label">
              Targets
              ${r?n`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:n`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${i.map(f=>{var b;let g=s.get(f),m=(b=o.learned)==null?void 0:b.includes(f);return n`<button
                  class="chip target ${m?"learned":""} ${(g==null?void 0:g.status)==="ready"?"ready":""} ${p===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(p===f)}"
                >
                  ${m?"★ ":""}${$i(a,f)}${sa(f)&&xi(a)?" 📷":""}${d[Yt(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${p?Fg(e,t,a,o,p,s.get(p)):""}
            ${Zg(t,a,i,l)}
          </div>`}
  </article>`}function Fg(e,t,a,o,r,i){var p;let s=(p=o.learned)==null?void 0:p.includes(r),l=`${a.id}::${r}`,d=tt();return n`<div class="target-panel">
    ${xi(a)&&wo(r)?n`<div class="tp-pics">${$(r)}${sa(r)?$(r,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${$i(a,r)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${yi(i.tries,"turn")}. No in-game hint in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${ir(i.lastTime)}.`:"Not practised yet."}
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
        ${xi(a)&&wo(r)?n`<label class="soft-btn file-btn"
                >📷 ${sa(r)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${r}"
                  class="visually-hidden"
              /></label>
              ${sa(r)?n`<button class="soft-btn danger" data-act="removePhoto" data-arg="${r}">
                    Remove photo
                  </button>`:""}`:""}
        ${xi(a)?Np(r,d,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Zg(e,t,a,o){if(o){let i=o.filter(s=>!a.includes(s));return i.length?n`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(s=>n`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${$i(t,s)}
            </button>`)}
      </div>
    </details>`:""}let r=e.query&&e.open===`search:${t.id}`?An(e.query,18).filter(i=>!a.includes(i)):[];return n`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${r.map(i=>n`<button class="pick" data-act="addTarget" data-arg="${t.id}::${i}">
            ${$(i)}<span>${x(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!r.length?n`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function Gg(e){let r=Math.max(4,...e.map(p=>p.levels.reduce((h,c)=>h+c,0))),i=(640-28*2)/e.length,s=e.map((p,h)=>{let c=172,f=28+h*i+i*.18,g=p.levels.map((b,M)=>{if(!b)return"";let L=b/r*(200-28*2);return c-=L,`<rect x="${f.toFixed(1)}" y="${c.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${L.toFixed(1)}" fill="${Mp[M]}"><title>${p.date.toLocaleDateString()}: ${b} ${Lp[M].toLowerCase()}</title></rect>`}).join(""),m=h%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${p.date.getDate()}</text>`:"";return g+m}).join(""),l=e.reduce((p,h)=>p+h.levels.reduce((c,f)=>c+f,0),0),d=e.reduce((p,h)=>p+h.levels[0],0);return n`<figure class="chart">
    <svg
      viewBox="0 0 ${640} ${200}"
      role="img"
      aria-label="${yi(l,"turn")} in two weeks, ${d} with no in-game hint"
    >
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${r}</text>
      ${u(s)}
    </svg>
    <figcaption>
      ${l?`${yi(l,"turn")} in the last two weeks; ${d} with no in-game hint.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Ug(e,t){let a=Z(t.id),o=mi(e,t).filter(i=>i.tries),r={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return n`<div class="card progress-goal" style="--area:${Bg(a).colour}">
    <h2>${a.title} <small>${a.activity}</small></h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Target</th>
            <th scope="col">Turns</th>
            <th scope="col">No in-game hint (last 5)</th>
            <th scope="col">Help last time</th>
            <th scope="col">Status</th>
            <th scope="col">Seen in real life</th>
          </tr>
        </thead>
        <tbody>
          ${o.map(i=>n`<tr>
                <th scope="row">${$i(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":or[i.lastHelp]}</td>
                <td class="status-${i.status}">
                  ${a.template==="ask"||a.template==="calm"?"Chosen":a.template==="missing"?"Solved":r[i.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${i.target}"
                      ${i.real?"checked":""}
                    />
                    ${i.real?ir(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?n`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
    ${a.template==="missing"?_g(e,t.id):""}
  </div>`}var bi={ask:"Asked for it",other:"Found another way",help:"Asked for help",finish:"Said “finished”"};function _g(e,t){let a=e.trials.filter(r=>r.g===t&&bi[r.how]).map(r=>r.how);if(!a.length)return"";let o=r=>a.filter(i=>i===r).length;return n`<p class="small solved-ways">
    How your child solved it:
    ${Object.keys(bi).filter(r=>r!=="finish"||o(r)).map(r=>`${bi[r]}: ${o(r)}`).join(" · ")}.
    Last time: ${bi[a[a.length-1]].toLowerCase()}. Every way is a good one.
  </p>`}function Cp(){let e=0,t="",a=!1;V().child.setUp||te(i=>{i.goals.forEach(s=>s.on=!1)});let o=["About your child","How they answer","What to practise","The treat"];return{title:"Set up",render(){let i=V(),s=i.child,l=[()=>n`<p>This helps the app talk to your child. It stays on this device.</p>
            <div class="fields">
              <label class="field"
                >Your child’s name (optional)<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${s.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >Age (optional)<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${s.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,()=>n`<div class="options">
              ${Vs.map(([d,p,h])=>n`<button
                    class="option ${s.access===d?"on":""}"
                    data-act="access"
                    data-arg="${d}"
                    aria-pressed="${String(s.access===d)}"
                  >
                    <b>${p}</b><small>${h}</small>
                  </button>`)}
            </div>
            <label class="check"
              ><input
                type="checkbox"
                id="s-voice"
                data-change="check"
                data-key="voice"
                ${s.voice?"checked":""}
              />
              Speak the instructions out loud</label
            >
            <p class="label">Make answering easier</p>
            ${Fs.map(([d,p])=>n`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-${d}"
                    data-change="check"
                    data-key="${d}"
                    ${s[d]?"checked":""}
                  />
                  ${p}</label
                >`)}`,()=>{let d=de(s),p=ze.filter(g=>{var m;return(m=ro(i,g.id))==null?void 0:m.on}),h=g=>!g.band||g.band===d,c=t?ze.filter(g=>g.area===t&&h(g)).sort((g,m)=>(m.band===d)-(g.band===d)).slice(0,4):[],f=g=>{var b;let m=!!((b=ro(i,g.id))!=null&&b.on);return n`<button
              class="pick-goal ${m?"on":""}"
              data-act="goalOn"
              data-arg="${g.id}"
              aria-pressed="${String(!!m)}"
            >
              <span class="pg-icon">${u(We[g.template].icon)}</span
              ><span><b>${g.activity}</b><small>${g.title}</small></span>
            </button>`};return n`<p class="setup-ask"><b>What would you like to practise today?</b></p>
            <div class="area-choose" role="group" aria-label="What to practise">
              ${nt.map(g=>n`<button
                    class="area-chip ${t===g.id?"on":""}"
                    style="--area:${g.colour}"
                    data-act="setupArea"
                    data-arg="${g.id}"
                    aria-pressed="${String(t===g.id)}"
                  >
                    ${g.name}
                  </button>`)}
            </div>
            ${t?n`<fieldset class="area-pick" style="--area:${nt.find(g=>g.id===t).colour}">
                  <legend>Games for ${nt.find(g=>g.id===t).name.toLowerCase()}</legend>
                  ${c.map(f)}
                </fieldset>`:""}
            <p class="small">
              In the plan:
              ${p.length?p.map(g=>g.activity).join(", "):"nothing yet (choose one or two games)"}.
              You can change this any time in Goals.
            </p>
            <button class="soft-btn" data-act="setupAll" aria-expanded="${String(a)}">
              ${a?"Hide the full library":"Show the full library"}
            </button>
            ${a?nt.map(g=>n`<fieldset class="area-pick" style="--area:${g.colour}">
                      <legend>${g.name}</legend>
                      ${ze.filter(m=>m.area===g.id).map(m=>{var M;let b=!!((M=ro(i,m.id))!=null&&M.on);return n`<button
                          class="pick-goal ${b?"on":""}"
                          data-act="goalOn"
                          data-arg="${m.id}"
                          aria-pressed="${String(!!b)}"
                        >
                          <span class="pg-icon">${u(We[m.template].icon)}</span
                          ><span><b>${m.title}</b><small>${m.activity}</small></span>
                        </button>`})}
                    </fieldset>`):""}`},()=>n`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(me).map(d=>n`<button
                    class="reward-choice ${s.rewards.includes(d.id)?"on":""}"
                    data-act="reward"
                    data-arg="${d.id}"
                    aria-pressed="${String(!!s.rewards.includes(d.id))}"
                  >
                    ${u(d.icon)}<b>${d.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >Activities before the treat
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(d=>n`<option value="${d}" ${s.activities===d?"selected":""}>${d}</option>`)}
              </select></label
            >`][e];return n`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">Set up for your child</h1>
        </header>
        <ol class="steps" aria-label="Steps">
          ${o.map((d,p)=>n`<li
                class="${p===e?"on":p<e?"done":""}"
                ${p===e?n`aria-current="step"`:""}
              >
                ${d}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${o[e]}</h2>
          ${l()}
          <div class="row wizard-nav">
            ${e?n`<button class="soft-btn" data-act="back">← Back</button>`:""}
            ${e<o.length-1?n`<button class="big-btn go" data-act="next">Next →</button>`:n`<button class="big-btn go" data-act="finish">Finish</button>`}
          </div>
        </div>
      </section>`},on:{...Ip({}),field:ki().on.field,check:ki().on.check,next(){e++,j(!0)},setupArea(i){t=t===i?"":i,j()},setupAll(){a=!a,j()},back(){e--,j(!0)},finish(){te(i=>{i.child.setUp=!0,i.goals.some(s=>s.on)||i.goals.forEach(s=>s.on=!0)}),location.hash="#/grown/today"}}}}function Hp(e){let t=y(Date.now()),a=4+t.int(6),o=3+t.int(6),r=a+o,i=t.shuffle([r,r+2,r-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(n`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${o}?</h2>
      <div class="gate-answers">
        ${i.map(h=>n`<button class="gate-answer" data-n="${h}">${h}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,d=()=>{var h;s.remove(),document.removeEventListener("keydown",p,!0),(h=l==null?void 0:l.focus)==null||h.call(l)},p=h=>h.key==="Escape"&&d();s.addEventListener("click",h=>{let c=h.target.closest("button");if(!c&&h.target===s)return d();if(c){if(c.classList.contains("gate-cancel"))return d();Number(c.dataset.n)===r?(d(),e()):(c.classList.add("nope"),c.disabled=!0)}}),document.addEventListener("keydown",p,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}var Pp={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function Kg(e=V()){return ze.filter(t=>ce(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function Op(){return{title:"All games",render(){let e=Kg(),t=de(V().child),a=r=>n`<button
          class="game-card ${r.band?"band-"+r.band:""}"
          style="--area:${nt.find(i=>i.id===r.area).colour}"
          data-act="game"
          data-arg="${r.id}"
        >
          <span class="game-icon" aria-hidden="true">${u(We[r.template].icon)}</span>
          <b>${r.activity}</b>${Pp[r.id]?n`<small>${Pp[r.id]}</small>`:""}
        </button>`,o=[{id:"5-8",title:"Explorer games · ages 5–8",list:e.filter(r=>r.band==="5-8")},{id:"8-12",title:"Mission lab · ages 8–12",list:e.filter(r=>r.band==="8-12")},{id:"3-5",title:t==="3-5"?"Games":"Games for everyone",list:nt.flatMap(r=>e.filter(i=>!i.band&&i.area===r.id))}].sort((r,i)=>(i.id===t)-(r.id===t));return n`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        ${o.map(r=>n`<section class="games-group group-${r.id}" aria-labelledby="games-${r.id}">
              <h2 id="games-${r.id}">${r.title}</h2>
              <div class="games-grid">${r.list.map(a)}</div>
            </section>`)}
      </section>`},on:{game(e){oe.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){ue("Choose a game.")}}}function Xg(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var Ks=!1;function Xs(){if(Xg())return;let[,e="",t="",a=""]=(location.hash||"#/").split("/"),o=V().child;if((e==="grown"||e==="setup"||e==="try")&&o.lock&&!Ks){at(Ds()),history.replaceState(null,"","#/"),Hp(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),Ks=!0,Xs()});return}if(e==="play")return at(oo());if(e==="with"&&S.some(i=>i.id===t))return at(oo({kid:t,game:Z(a)?a:null}));if(e==="try"&&Z(t))return at(oo({tryGoal:t}));if(e==="games")return at(Op());if(e==="game"&&Z(t))return at(oo({game:t}));if(e==="grown")return Ks=!0,at(ki(t||"today"));if(e==="setup")return at(Cp());at(Ds())}addEventListener("error",e=>{let t=e.target;if(!(t instanceof HTMLImageElement)||!t.classList.contains("pic"))return;if(!t.dataset.retried){t.dataset.retried="1";let o=t.getAttribute("src");setTimeout(()=>t.isConnected&&t.setAttribute("src",o+(o.includes("?")?"&":"?")+"again=1"),600);return}let a=document.createElement("span");a.className=t.className+" missing",a.textContent=t.alt,t.replaceWith(a)},!0);document.documentElement.dataset.access=V().child.access;mn(document.getElementById("root"));addEventListener("hashchange",Xs);Xs();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
