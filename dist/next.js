(()=>{var zn={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},jn=e=>String(e??"").replace(/[&<>"']/g,t=>zn[t]),Bt=class{constructor(t){this.text=t}toString(){return this.text}},g=e=>new Bt(String(e));function fo(e){return e==null||e===!1?"":e instanceof Bt?e.text:Array.isArray(e)?e.map(fo).join(""):jn(e)}function n(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=fo(t[r])+e[r+1];return new Bt(a)}var Et=(e,t=document)=>[...t.querySelectorAll(e)];var Ue=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"Explorer games with their own look, plus harder versions of the others"},{id:"8-12",name:"8–12",about:"Mission lab games with their own look, plus harder versions of the others"}];function ie(e={}){if(Ue.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var de=e=>Ue.findIndex(t=>t.id===ie(e));var uo=(e,t)=>({choices:3,trials:3,band:e,...t}),_e=e=>uo("5-8",e),Ke=e=>uo("8-12",e),$a=[_e({id:"backpack-hunt",area:"focus",template:"scout",title:"Looks carefully for shapes (5–8)",activity:"Explorer’s backpack",why:"Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.",how:"Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”",away:"Hide three things in a room and give a list of drawn outlines to find them.",evidence:"Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.",targets:["camp","beach","jungle","attic"]}),_e({id:"build-plan",area:"focus",template:"raft",title:"Follows a picture plan (5–8)",activity:"Build it, step by step",why:"Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.",how:"Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.",away:"Use a picture plan for a real job: making a sandwich, building a model, getting dressed.",evidence:"Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.",targets:["raft","treehouse","kart"]}),_e({id:"worry-jars",area:"calm",template:"worries",title:"Sorts worries: act or let go (5–8)",activity:"Worry jars",why:"Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.",how:"Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.",away:"Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”",evidence:"Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["homework","rain","jumper","bus","test","dino","laces"]}),_e({id:"comic-chat",area:"feel",template:"comic",title:"Stays on topic in a chat (5–8)",activity:"Comic chat",why:"Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.",how:"Read the comic aloud together and act it out. Ask: “How does the friend feel now?”",away:"Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.",evidence:"Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).",targets:["puppy","seaside","match","dragon","tooth"],trials:2}),_e({id:"market-stall",area:"talk",template:"stall",title:"Asks with describing words (5–8)",activity:"Market stall",why:"Builds a request with number, size and colour words, and gets exactly what the words say from the stall keeper.",how:"Say the whole request together after it is built. At home, ask the child to say it without the tiles.",away:"Play shop with real things that differ in size and colour; only hand over what is asked for.",evidence:"Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.",targets:["apple","ball","gift"]}),_e({id:"coin-shop",area:"numbers",template:"coins",title:"Pays exact amounts up to 20 (5–8)",activity:"Coin shop",why:"Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.",how:"Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”",away:"Use real coins to pay for small things, or play shop at home with price tags.",evidence:"Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.",targets:["7","9","12","13","15","18","20"]}),_e({id:"treasure-map",area:"words",template:"map",title:"Understands left, right, above, below, between (5–8)",activity:"Treasure map",why:"Follows a position clue on a map to dig up the treasure; wrong squares show just sand.",how:"Point to the landmark first, then talk through the clue: “The hut… left of the hut.”",away:"Hide a treat and give a clue: “It’s between the two cushions.”",evidence:"Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.",targets:["between","left","right","above","below"]}),_e({id:"sound-bridge",area:"read",template:"bridge",title:"Spells words with sh, ch, ck, ng and blends (5–8)",activity:"Sound bridge",why:"Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.",how:"Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.",away:"Write the words on paper with a line for each sound; read them back together.",evidence:"Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.",targets:["ship","shell","chest","chips","flag","drum","tent","swing","duck","clock","brick","sled","bench","sock"]}),Ke({id:"signal-scan",area:"focus",template:"scanner",title:"Scans by a rule and checks (8–12)",activity:"Signal scanner",why:"Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.",how:"Ask the child to say the rule before starting, and to check before pressing the button.",away:"Use the same habit for homework: do it, then check it against the rule or the instructions.",evidence:"Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).",targets:["amber-triangle-up","teal-circle","pink-diamond","teal-triangle-down","amber-square","pink-triangle-up"]}),Ke({id:"day-planner",area:"focus",template:"planner",title:"Plans an afternoon (8–12)",activity:"Afternoon planner",why:"Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.",how:"Talk about which task is hardest to fit and place it first. Use real times from the child’s week.",away:"Plan a real afternoon on paper with the child, then check together how it went.",evidence:"Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.",targets:["football","swim","party","library"],trials:2}),Ke({id:"thought-detective",area:"calm",template:"detective",title:"Checks the evidence for a worried thought (8–12)",activity:"Thought detective",why:"Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.",how:"Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.",away:"When a worried thought comes up, ask: “What are the clues? Is there another explanation?”",evidence:"Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["wave","quiz","team","reply","frown"],trials:2}),Ke({id:"group-chat",area:"feel",template:"chat",title:"Replies kindly and includes others online (8–12)",activity:"Group chat",why:"Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.",how:"Talk about how messages can be read differently from how they were meant.",away:"If the child uses group chats, read some together and talk about replies that help.",evidence:"Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.",targets:["match","project","film","newkid"],trials:2}),Ke({id:"lost-desk",area:"talk",template:"lostdesk",title:"Describes precisely so a listener can find it (8–12)",activity:"Lost property desk",why:"Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.",how:"Ask: “Could anything else fit what you said?” Praise adding a detail.",away:"Play a describing game: describe one thing in a room until the other person can find it.",evidence:"Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).",targets:["bottle","backpack","cap"]}),Ke({id:"party-budget",area:"numbers",template:"budget",title:"Plans a party within a budget (8–12)",activity:"Party budget",why:"Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.",how:"Ask the child to estimate before adding up, then check with the till.",away:"Give a small real budget for a snack or a gift and plan it together.",evidence:"Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.",targets:["10","12","18"]}),Ke({id:"word-files",area:"words",template:"wordcase",title:"Works out new words from context (8–12)",activity:"Word detective files",why:"Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.",how:"Ask the child to point to the clue before choosing. Use the word again later in the day.",away:"When reading together, stop at a new word and look for clues in the sentence.",evidence:"Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.",targets:["narrow","exhausted","fragile","ancient","reluctant","soggy","furious","vanish"]}),Ke({id:"word-lab",area:"read",template:"wordlab",title:"Builds words with prefixes and suffixes (8–12)",activity:"Word lab",why:"Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.",how:"Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.",away:"Collect words with un-, re- or -less from books and sort them.",evidence:"Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.",targets:["unhappy","hopeless","careful","refill","preheat","misspell","disagree","kindness","fearless","reread","player","unhelpful"]})],go={"5-8":$a.filter(e=>e.band==="5-8").map(e=>e.id),"8-12":$a.filter(e=>e.band==="8-12").map(e=>e.id)};var va=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],Oe="satpinmdgockeurhbfljvwxyz".split(""),Ta={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},Pe={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},ht={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},Wt={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},Qt={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},Rt={in:"in",on:"on",under:"under",next:"next to"},Ye={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var Xe=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],O=e=>({choices:3,trials:3,...e}),Te=[O({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),O({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),O({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),O({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:Wt}),O({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(Rt)}),O({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),O({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),O({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(ht),routines:ht}),O({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(Qt),clues:Qt}),O({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:Oe}),O({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:va}),O({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),O({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),O({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];Te.push(O({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),O({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),O({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),O({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),O({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),O({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),O({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));Te.push(O({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),O({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),O({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),O({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),O({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),O({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),O({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),O({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),O({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),O({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),O({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),O({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),O({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),O({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),O({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),O({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));Te.push(...$a);var Y=e=>Te.find(t=>t.id===e),ft=["know-things","sort-groups","ask-want","routines"];function _(e,t,a){var r,o;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:(o=e.bands)!=null&&o[ie(a)]?e.bands[ie(a)]:e.id==="letters"?e.letters.filter(i=>a.taught.includes(i)):e.id==="first-sounds"?Object.keys(Pe).filter(i=>a.taught.includes(i)):e.id==="sound-boxes"?Object.keys(Ye).filter(i=>Ye[i].join("").split("").every(s=>a.taught.includes(s))):e.id==="build-words"?e.words.filter(i=>[...i].every(s=>a.taught.includes(s))):e.targets}var Sa="spotmatch-next-v1",fr="spotmatch-next-media-v1",hr=3e3;function In(){return{name:"",age:"",band:"",access:"touch",voice:!1,voiceChosen:!1,rate:.95,talk:"short",sounds:!0,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function mo(){return{version:1,child:In(),goals:ft.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var ur=()=>globalThis.AppStorage;function bo(e){var t;try{let a=(t=ur())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function qt(e,t){var a;try{(a=ur())==null||a.setItem(e,JSON.stringify(t))}catch{}}function wo(e){var a,r,o;let t=mo();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...[.85,.9].includes((a=e.child)==null?void 0:a.rate)?{rate:.95}:{},...(r=e.child)!=null&&r.voiceChosen?{}:{voice:!1},...String((o=e.child)==null?void 0:o.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(i=>i&&typeof i.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-hr):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var ge=wo(bo(Sa)),ut=bo(fr)||{},gr=new Set,pr=!1,Q=()=>ge,xe=()=>ut;function te(e){e(ge),ge.trials.length>hr&&(ge.trials=ge.trials.slice(-hr)),pr||(pr=!0,queueMicrotask(()=>{pr=!1,qt(Sa,ge);for(let t of gr)t(ge)}))}function Dt(e,t){t?ut[e]=t:delete ut[e],qt(fr,ut)}function xo(){ge=mo(),ut={},qt(Sa,ge),qt(fr,ut);for(let e of gr)e(ge)}function yo(){var e,t;return((t=(e=ur())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var ko=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:ge},null,2);function $o(e){let t=JSON.parse(e),a=wo(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");ge=a,qt(Sa,ge);for(let r of gr)r(ge)}var oe=null,G=null;function vo(e){oe=e,oe.addEventListener("click",Nn),oe.addEventListener("pointerdown",Hn),document.addEventListener("keydown",En,!0),oe.addEventListener("change",Cn),oe.addEventListener("pointerover",Wn),oe.addEventListener("pointerout",Qn)}function Se(e){var t;(t=G==null?void 0:G.unmount)==null||t.call(G),Lo(),G=e,C(!0)}function C(e=!1){var r,o,i,s;if(!G||!oe)return;let t=document.activeElement,a=!e&&t&&oe.contains(t)?An(t):null;oe.innerHTML=String(G.render()),G.title&&(document.title=G.title+" · Spot & Match"),a?(r=oe.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=oe.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(s=G.mounted)==null||s.call(G,oe),Bn()}function An(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var La=!1;function Nn(e){var r;if(La){La=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!oe.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=G==null?void 0:G.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function Cn(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!oe.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=G==null?void 0:G.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var E=null;function Hn(e){var a;let t=e.target.closest("[data-drag]");!t||!(G!=null&&G.drop)||t.disabled||e.button>0||(E={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",To),t.addEventListener("pointerup",On,{once:!0}),t.addEventListener("pointercancel",Mo,{once:!0}))}function To(e){if(!E)return;let t=e.clientX-E.x,a=e.clientY-E.y;if(!E.ghost&&Math.hypot(t,a)<10)return;if(!E.ghost){let o=E.el.getBoundingClientRect();E.ghost=E.el.cloneNode(!0),E.ghost.classList.add("drag-ghost"),E.ghost.removeAttribute("data-act"),Object.assign(E.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(E.ghost),E.el.classList.add("drag-source"),E.offset={x:E.x-o.left,y:E.y-o.top}}E.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=So(e.clientX,e.clientY);Et("[data-drop].drop-over",oe).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function So(e,t){var r;E!=null&&E.ghost&&(E.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return E!=null&&E.ghost&&(E.ghost.style.visibility=""),a&&oe.contains(a)?a:null}function On(e){var o;if(!E)return;let t=!!E.ghost,a=t?So(e.clientX,e.clientY):null,r=E.el.dataset.drag;Mo(),t&&(La=!0,setTimeout(()=>La=!1,0),a&&((o=G==null?void 0:G.drop)==null||o.call(G,r,a.dataset.drop,a)))}function Mo(){var e;E&&(E.el.removeEventListener("pointermove",To),E.el.classList.remove("drag-source"),(e=E.ghost)==null||e.remove(),Et(".drop-over",oe).forEach(t=>t.classList.remove("drop-over")),E=null)}var za=null,Ma=-1,Pn=()=>Et(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",oe).filter(e=>e.offsetParent!==null);function Bn(){if(Lo(),Q().child.access!=="switch"||!oe.querySelector(".scan-zone"))return;Ma=-1;let e=()=>{let t=Pn();Et(".scan-on",oe).forEach(a=>a.classList.remove("scan-on")),t.length&&(Ma=(Ma+1)%t.length,t[Ma].classList.add("scan-on"))};e(),za=setInterval(e,1800)}function Lo(){clearInterval(za),za=null}function En(e){if(!za||![" ","Enter"].includes(e.key))return;let t=oe.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var mr=null;function Wn(e){if(Q().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(mr),t.classList.add("dwell-on"),mr=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function Qn(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(mr)}var z=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","take-turns","catch-names","feelings","catch-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","ask-help","ask-more","know-food","know-things"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","calm-breathe","feelings","calm-choose"]},offer:"These games help me notice how big my feelings are, calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","number-track","count-5","patterns","count-10"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","story-retell","in-on-under","spy-clues","know-animals"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","sound-boxes","letters","build-words"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","watch-do","pack-bag","routines"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","spot-diff","remember-plan","star-grid","pairs"]},offer:"These games help me look carefully, listen and check my work."}],H="#2e3a3f";function Rn(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var wr={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},qn={"5-8":{leo:["comic-chat","market-stall","worry-jars"],mia:["market-stall","comic-chat","coin-shop"],sam:["worry-jars","comic-chat","build-plan"],ava:["coin-shop","treasure-map","build-plan"],noah:["treasure-map","sound-bridge","backpack-hunt"],zara:["sound-bridge","treasure-map","market-stall"],ben:["build-plan","backpack-hunt","coin-shop"],lily:["backpack-hunt","build-plan","treasure-map"]},"8-12":{leo:["group-chat","lost-desk","thought-detective"],mia:["lost-desk","group-chat","party-budget"],sam:["thought-detective","group-chat","day-planner"],ava:["party-budget","day-planner","signal-scan"],noah:["word-files","word-lab","lost-desk"],zara:["word-lab","word-files","signal-scan"],ben:["day-planner","signal-scan","party-budget"],lily:["signal-scan","day-planner","word-lab"]}};function Ia(e,t){var r;let a=(r=qn[ie(t)])==null?void 0:r[e.id];return a?{title:e.course.title,goals:a}:e.course}var Yt=Object.keys(wr);function Aa(e,t="happy"){let a=wr[t]||wr.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${H}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${H}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${H}" stroke-width="2.5"/>${Rn(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${H}"/><circle cx="81" cy="58" r="${r}" fill="${H}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${H}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function ja(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var Na=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${H}" stroke-width="2.5" stroke-linejoin="round"/>`,Dn=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${H}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${H}"/>`;function br(e,t,a="",r){return`${Dn(e)}${Na(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Aa(e,r)}${ja(e,t)}${a}`}function Me(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${H}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${H}"/></g><circle cx="112" cy="186" r="6" fill="${H}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${H}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${H}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${H}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${H}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${H}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${H}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${H}"/><circle cx="122" cy="187" r="5" fill="${H}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${H}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${H}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${H}"/></g>`;default:return""}}var Yn={"3-5":{lift:0,head:1,size:.8},"5-8":{lift:12,head:.91,size:.9},"8-12":{lift:26,head:.82,size:1}},Vn=(e,t)=>t===1?e:`<g class="kid-head" transform="translate(70 90) scale(${t}) translate(-70 -90)">${e}</g>`;function q(e,t="happy",a="",r=""){let o=Yn[r];if(o)return Fn(e,t,a,o,r);let i;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let s=e.extra==="spinner"?"":e.extra==="cane"?Me(e).slice(Me(e).indexOf("<g fill")):Me(e);i=`${br(e,"hold","",t)}${s}`}else e.extra==="wheelchair"?i=`${Me(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${H}"/>${Na(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Aa(e,t)}${ja(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?i=br(e,"hold",Me(e),t):i=`${br(e,"wave","",t)}${Me(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${i}</svg>`}function Fn(e,t,a,{lift:r,head:o,size:i},s){let l=a==="hold"&&e.extra!=="wheelchair",d=h=>Vn(Aa(e,t)+h,o),c=`<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>`,f;if(e.extra==="wheelchair"){let h=Math.round(r*.5);f=`${Me(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${H}"/><path d="M46 ${96-h}Q70 ${86-h} 94 ${96-h}L98 140H42Z" fill="${e.shirt}" stroke="${H}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-h})">${c}${d("")}${ja(e,a==="hold"?"hold":"wave")}</g>`}else{let h=`<rect x="50" y="${144-r}" width="16" height="${40+r}" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><rect x="74" y="${144-r}" width="16" height="${40+r}" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${H}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${H}"/>`,u=["ear","glasses","hearing"].includes(e.extra)?Me(e):e.extra==="cane"?Me(e).slice(Me(e).indexOf("<g fill")):"",w=!l&&e.extra==="spinner"?Me(e):"",$=e.extra==="aac"?Me(e):"",S=l||e.extra==="aac"?"hold":"wave",M="";!l&&e.extra==="walker"&&(M=`<path d="M18 ${124-r}V184M122 ${124-r}V184M18 ${124-r}H122M18 ${150-r/2}H32M108 ${150-r/2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${H}"/><circle cx="122" cy="187" r="5" fill="${H}"/>`),!l&&e.extra==="cane"&&(M=`<path class="kid-cane" d="M124 ${128-r}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128-r}L134 190" fill="none" stroke="${H}" stroke-width="1" opacity=".35"/>`),f=`${h}<g class="kid-upper" transform="translate(0 ${-r})">${Na(e)}${c}${d(u)}${ja(e,S)}${$}${w}</g>${M}`}let p=i===1?f:`<g transform="translate(70 190) scale(${i}) translate(-70 -190)">${f}</g>`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t} kid-age-${s}"><ellipse cx="70" cy="194" rx="${Math.round(46*i)}" ry="5" fill="#2e3a3f" opacity=".12"/>${p}</svg>`}function Vt(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',r=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${H}" stroke-width="2"/>`,o=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${H}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${H}"/>`,i=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${Na(e)}${r}${o}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Aa(e,t)}${i}</g></svg>`}var Ft=null,xr=0,Io=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),Ve=Io;function Je(){var e;xr++;try{Ft==null||Ft.pause()}catch{}Ft=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function J(e,{force:t=!1}={}){let a=Q().child;if(!e||!a.voice&&!t)return Promise.resolve();Je();let r=xe()[Io(e)];if(r)return new Promise(s=>{let l=new Audio(r);Ft=l,l.onended=l.onerror=()=>s(),l.play().catch(()=>s())});let o=globalThis.speechSynthesis;if(!o||typeof SpeechSynthesisUtterance!="function")return Promise.resolve();let i=xr;return Gn().then(()=>new Promise(s=>{if(i!==xr)return s();let l=new SpeechSynthesisUtterance(String(e)),d=Ao();d&&(l.voice=d),l.lang=(d==null?void 0:d.lang)||"en-GB",l.rate=a.rate||.95,l.pitch=1,l.volume=.9,l.onend=l.onerror=()=>s();try{o.speak(l)}catch{s()}setTimeout(s,9e3)}))}function Gn(){return Ha().length?Promise.resolve():new Promise(e=>{var r,o;let t=()=>{var i,s;clearTimeout(a),(s=(i=globalThis.speechSynthesis)==null?void 0:i.removeEventListener)==null||s.call(i,"voiceschanged",t),e()},a=setTimeout(t,1500);try{(o=(r=globalThis.speechSynthesis)==null?void 0:r.addEventListener)==null||o.call(r,"voiceschanged",t)}catch{}})}var Zn=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,Un=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,_n=/natural|neural|enhanced|premium|online|wavenet|siri/i,Kn=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function Ha(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!Kn.test(t.name))}catch{return[]}}function zo(e){let t=0;return Zn.test(e.name)&&(t+=40),Un.test(e.name)&&(t-=100),_n.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var gt=null;function Ao(e=Q().child.voiceName){let t=Ha();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return gt&&t.includes(gt)||(gt=[...t].sort((a,r)=>zo(r)-zo(a))[0]),gt}var No=()=>{var e;return((e=Ao(""))==null?void 0:e.name)||""},Ca,jo;try{(jo=(Ca=globalThis.speechSynthesis)==null?void 0:Ca.addEventListener)==null||jo.call(Ca,"voiceschanged",()=>gt=null)}catch{}var Co=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function Ho(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=s=>a.push(s.data);let o=new Promise(s=>r.onstop=s);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(s=>s.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(s=>{let l=new FileReader;l.onload=()=>s(l.result),l.readAsDataURL(i)})}var Ie=null,Gt=null;function Oo(){if(Ie)return Ie.state==="suspended"&&Ie.resume().catch(()=>{}),Ie;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Ie=new e;let t=Ie.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,Gt=Ie.createGain(),Gt.gain.value=.9,Gt.connect(t).connect(Ie.destination),Ie.state==="suspended"&&Ie.resume().catch(()=>{}),Ie}function Xn(){let e=Oo();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{Xn(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var yr=()=>!!Q().child.sounds;function Be(e,t,a,{type:r="sine",gain:o=.3,dur:i=.5,partials:s=[],sweep:l=0}){let d=e.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(o,a+.012),d.gain.exponentialRampToValueAtTime(1e-4,a+i),d.connect(Gt),[[1,1],...s].forEach(([c,f])=>{let p=e.createOscillator(),h=e.createGain();p.type=r,p.frequency.setValueAtTime(t*c,a),l&&p.frequency.exponentialRampToValueAtTime(Math.max(30,t*c*l),a+i),h.gain.value=f,p.connect(h).connect(d),p.start(a),p.stop(a+i+.05)})}function Jn(e,t,{dur:a=.12,gain:r=.25,freq:o=1800}={}){let i=Math.floor(e.sampleRate*a),s=e.createBuffer(1,i,e.sampleRate),l=s.getChannelData(0);for(let p=0;p<i;p++)l[p]=(Math.random()*2-1)*(1-p/i);let d=e.createBufferSource(),c=e.createBiquadFilter(),f=e.createGain();d.buffer=s,c.type="bandpass",c.frequency.value=o,f.gain.value=r,d.connect(c).connect(f).connect(Gt),d.start(t)}var el={marimba:(e,t,a)=>Be(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>Be(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>Be(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>Be(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>Be(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>Be(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>Be(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>Be(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{Be(e,160,a,{gain:.7,dur:.35,sweep:.35}),Jn(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>Be(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function et(e,t="marimba",a=.09){if(!yr())return;let r=Oo();if(r)try{e.forEach((o,i)=>el[t](r,o,r.currentTime+.02+i*a))}catch{}}var mt=[262,294,330,392,440,523,587,659,784,880],V={tap:()=>et([880],"flute"),right:()=>et([523,659,784],"marimba",.08),again:()=>et([392,330],"guitar",.12),token:()=>et([784,1047],"bell",.08),finish:()=>et([523,659,784,1047,1319],"marimba",.1),pop:()=>et([700+Math.random()*500],"flute"),note:(e,t="marimba")=>et([mt[(e%mt.length+mt.length)%mt.length]],t),instrument:(e,t)=>et([t],e)};var Oa=e=>new Promise(t=>setTimeout(t,e)),ye=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function y(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let s=Math.floor(a()*(i+1));[o[i],o[s]]=[o[s],o[i]]}return o}}}var kr=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var Po=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},tl=null,Pa=()=>tl||(tl=new Map(Po().objects.map(e=>[e.id,e]))),$r=e=>Pa().has(e),m=e=>{var t;return(((t=Pa().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},Zt=e=>"photo:"+e,Ut=e=>!!xe()[Zt(e)];function b(e,{photo:t=!1,cls:a=""}={}){let r=t&&xe()[Zt(e)];if(r)return n`<img class="pic photo ${a}" src="${r}" alt="${m(e)}" draggable="false" />`;let o=Pa().get(e);return o?n`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${m(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:n`<span class="pic missing ${a}">${m(e)}</span>`}function Ba(e){let t=Pa().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function Bo(e,t=40){let a=e.trim().toLowerCase();return a?Po().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var al=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function vr(e){let t=ie(e.child),a=e.goals.filter(r=>r.on&&Y(r.id));if(t!=="3-5"){let r=new Set(e.goals.filter(s=>!s.on).map(s=>s.id)),o=go[t].filter(s=>!r.has(s)).map(s=>e.goals.find(l=>l.id===s)||{id:s,on:!0,targets:null,learned:[]});a=[...a.filter(s=>!ft.includes(s.id)&&!o.some(l=>l.id===s.id)),...o]}return a.length||(a=ft.map(r=>({id:r,on:!0,targets:null,learned:[]}))),a=a.filter(r=>_(Y(r.id),r,e.child).length>0),a.map(r=>({e:r,last:al(e,r.id)})).sort((r,o)=>r.last-o.last).slice(0,Math.max(1,e.child.activities||3)).map(r=>r.e)}function Eo(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:vr(e).map((a,r)=>({goalId:a.id,trials:Y(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function Tr(e,t,a=Date.now()){let r=t.filter(i=>{let s=Y(i),l=e.goals.find(d=>d.id===i);return s&&_(s,l,e.child).length>0}),o=r.length?r:ft.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,s)=>({goalId:i,trials:Y(i).trials,done:0,bag:[],seed:a+s*101}))}}function Wo(e,t=Date.now()){let a=Y(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function k(e,t,a,r,o,i=[]){let s=_(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(u=>s.includes(u)),d=s.filter(u=>!l.includes(u)),c=y(o+r*7),f=u=>e.trials.filter(w=>w.g===a.id&&w.x===u).length,p=r%3===2&&l.length?l:d.length?d:s;return c.shuffle(p.filter(u=>!i.includes(u))).sort((u,w)=>f(u)-f(w))[0]??c.pick(s)}var ae="#2e3a3f",Ea="#c98f5e";function se({holding:e="",mood:t="happy",arms:a,legs:r,behind:o="",wear:i=""}={}){let s="#c98f5e",l="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${ae}" opacity=".12"/>${o}<circle cx="40" cy="30" r="15" fill="${s}" stroke="${ae}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${s}" stroke="${ae}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${l}"/><circle cx="100" cy="30" r="7" fill="${l}"/>${r??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${ae}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${ae}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${ae}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${ae}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${s}" stroke="${ae}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${l}"/><circle cx="58" cy="54" r="4" fill="${ae}"/><circle cx="82" cy="54" r="4" fill="${ae}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${ae}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${ae}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${ae}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${ae}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${ae}" stroke-width="2.5" stroke-linecap="round"/>`}${i}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${s}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var Wa=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${ae}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,Qo=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${ae}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${ae}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${ae}" stroke-width="3"/></svg>`,Ro=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${ae}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${ae}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,qo='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',Qa=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],Do=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${ae}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${ae}" stroke-width="2"/></svg>`,bt=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,W=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,v={find:W('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:W('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:W('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:W('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:W('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:W('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:W('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:W('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:W('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:W('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:W('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:W('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:W('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:W('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:W('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:W('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:W('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:W('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:W('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:W('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:W('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:W('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:W('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:W('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:W('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:W('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:W('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:W('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:W('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:W('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:W('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:W('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:W('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:W('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Yo={id:"find",icon:v.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag),l=y(o+r*13),d=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)+de(t.child)),c=l.shuffle(_(e,a,t.child).filter(f=>f!==s)).slice(0,d-1);return{target:s,items:l.shuffle([s,...c]),letter:e.variant==="letter",photoTurn:r%2===1,last:r>=(i.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?"Everything is in the basket. Take the basket to the till to pay.":e.letter?`Find the letter ${e.target}. ${e.target}, like ${Ta[e.target]}.`:`Can you find the ${m(e.target)}?`,model:e=>e.phase==="pay"?"Move the basket to the till.":e.letter?`Here is the letter ${e.target}.`:`Here is the ${m(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?n`<span class="letter-card">${i}</span>`:b(i,{photo:e.photoTurn}),o=e.letter?n`<b class="bubble-letter">${e.target}</b>`:t.level>=3?b(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return n`<div class="shop">
      <div class="shop-shelf">
        ${g(Do)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,s)=>n`<div class="shop-row row-${s}">
              ${i.map(l=>n`<button
                    class="thing ${t.wrongId===l?"nope":""} ${e.phase==="pay"&&l===e.target?"bought":""}"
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
          ${e.phase==="pay"?n`<span class="speech-word">Time to pay!</span>`:n`${e.letter?"Letter":n`<span class="speech-word">${m(e.target)}</span>`} ${o}`}
        </div>
        <div class="teddy-wrap">${g(se())}</div>
        ${e.phase==="pay"?n`<button class="till" data-act="pay" data-drop="till" aria-label="The till: pay here">
              ${b("cash-register")}<b>Till</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?g('data-drag="basket"'):""}
          aria-label="Teddy's basket: ${a.bag.length} things"
        >
          ${g(Wa)}
          <div class="basket-items">
            ${a.bag.map(i=>n`<span class="in-basket"
                  >${e.letter?n`<span class="letter-card small">${i}</span>`:b(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${m(a)}. Find the ${m(e.target)}.`,"wrong"):(r.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?`Yes! The letter ${e.target}. That is everything!`:`Yes! The ${m(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,r){if(e.phase==="pay")return e.phase="paid",t.sayNow=`Beep! Teddy pays for ${r.bag.length} things.`,"right"}},drop(e,t,a,r,o){return a==="basket"?r==="till"?this.act.pay(e,t,null,o):void 0:r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.phase==="paid"?"Shopping done! Teddy says thank you for helping.":e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${m(e.target)} goes in the basket.`};var rl={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},Vo=(e,t)=>{var a;return rl[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},Fo={id:"sort",icon:v.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=_(e,a,t.child);i.pair||(i.pair=s[Math.floor(o/101)%s.length]||"food|toys");let[l,d]=i.pair.split("|"),c=y(o+r*17),f=r%2?d:l,p=i.bins?Object.values(i.bins).flat():[],h=c.pick(e.groups[f].members.filter(u=>!p.includes(u)));return i.bins||(i.bins={[l]:[],[d]:[]}),{groups:[l,d],item:h,answer:f,answerName:Vo(e,f),target:i.pair}},say:e=>`Where does the ${m(e.item)} go?`,model:e=>`The ${m(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return n`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${m(e.item)}: tap a home for it"
        >
          ${b(e.item)}
        </button>
        <span class="thing-name">${m(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return n`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${b(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(s=>n`<span class="in-home">${b(s)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r,o){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${m(e.item)} does not go with the ${Vo(o,a)}. Where does it go?`,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o,i){return this.act.bin(e,t,r,o,i)},praise:e=>`Yes! The ${m(e.item)} goes with the ${e.answerName}.`};var ol=["First","Next","Then","Last"],Go=(e,t)=>e===0?"First":e===t-1?"Last":ol[e]||"Then",Zo={id:"sequence",icon:v.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*23),d=e.routines[s]||Object.values(e.routines)[0],c=d.steps,f=c.map((p,h)=>h);for(let p=0;p<6&&f.every((h,u)=>h===u);p++)f=l.shuffle(f);return{target:s,name:d.name||"",steps:c,order:f,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Go(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return n`<div class="seq">
      ${e.name?n`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([r,o],i)=>{let s=e.placed.includes(i),l=i===e.placed.length;return n`<li
            class="slot ${s?"filled":""} ${l?"next":""}"
            ${l?n`data-drop="slot"`:""}
          >
            <span class="slot-word">${Go(i,a)}</span>
            ${s?n`${b(r)}<span class="card-words">${o}</span>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.filter(r=>!e.placed.includes(r)).map(r=>n`<button
                class="seq-card ${t.wrongId===String(r)?"nope":""}"
                data-act="card"
                data-arg="${r}"
                data-drag="${r}"
                aria-label="${e.steps[r][1]}"
              >
                ${b(e.steps[r][0])}<span class="card-words">${e.steps[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[r][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(r),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var Uo={id:"build",icon:v.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*29),d=[...s],c=t.child.calm?[]:l.shuffle(t.child.taught.filter(p=>!d.includes(p)&&Oe.includes(p))).slice(0,1),f=l.shuffle([...d.map((p,h)=>({l:p,i:h})),...c.map(p=>({l:p,i:-1}))]).map((p,h)=>({...p,k:h}));return{target:s,letters:d,tiles:f,placed:[],spoken:_(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return n`<div class="build">
      <div class="build-pic">${b(e.target)}</div>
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
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${r.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var Le={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},il='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',sl=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],_o={id:"place",icon:v.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),l=y(o+r*31),d=_(e,a,t.child).filter(c=>Le[c]);return d.length<2&&(d=[...new Set([...d,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(sl)),{target:s,spots:d,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${m(e.toy)} ${Le[e.target].words}.`,model:e=>`${Le[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=n`<span class="toy-pic">${b(e.toy)}</span>`;return n`<div class="place">
      <div class="place-scene">
        ${g(Ro)}
        ${e.at?n`<span
              class="placed"
              style="left:${Le[e.at].toy[0]-Le[e.at].toy[2]/2}%;bottom:${100-Le[e.at].toy[1]}%;width:${Le[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${g(il)}
        ${e.spots.map(r=>{let[o,i,s,l]=Le[r].box;return n`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${s}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${Le[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":n`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${m(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${Le[a].words}. Put the ${m(e.toy)} ${Le[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${m(e.toy)} is ${Le[e.target].words}.`};var Ko={id:"spy",icon:v.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*37),d=t.child.calm?3:Math.min(Qa.length,5+de(t.child)),c=l.shuffle([s,...l.shuffle(_(e,a,t.child).filter(p=>p!==s&&e.clues[p])).slice(0,d-1)]),f=l.shuffle(Qa.map((p,h)=>h)).slice(0,c.length);return{target:s,clue:e.clues[s]||"is here",things:c.map((p,h)=>({id:p,spot:Qa[f[h]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${m(e.target)}. The ${m(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return n`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?n`<span class="clue-pic">${b(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${g(qo)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return n`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${m(a)}"
          >
            ${b(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${m(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,r){return r==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${m(e.target)} is something that ${e.clue}.`};var _t=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',re={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}},xt={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"},tt={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}},nl=e=>`${m(e)}s`,ei={id:"ask",icon:v.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=t.child.calm,l=_(e,a,t.child),d=y(o+r*41);if(e.variant==="more"){let u=l.filter(S=>tt[S]),w=u.length?u:Object.keys(tt);return{more:!0,target:w[(Math.floor(o/7)+r)%w.length],phase:"ask",count:0,need:s?3:5,strip:[]}}i.played||(i.played=[]);let c=l.filter(u=>re[u]),f=c.filter(u=>!i.played.includes(u)),p=s?Math.min(2,e.choices):e.choices,h=d.shuffle(f.length>=2?f:c).slice(0,p);return{more:!1,target:null,things:h,strip:[],phase:"ask",mixup:r===1&&!s&&h.length>1,room:[...i.played],last:r>=(i.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?tt[e.target].end:e.count?`Teddy stopped. Ask for more ${nl(e.target)}!`:tt[e.target].start:e.phase==="check"?`Teddy gave you the ${m(e.given)}. Is that what you wanted?`:e.phase==="play"?re[e.target].go:"Which toy do you want to play with? Ask Teddy with the board."},model(e){return e.more?e.phase==="end"?`${tt[e.target].endTap}.`:"More. I want more.":e.phase==="check"?`If you wanted the ${m(e.asked)}, tap “No”.`:e.phase==="play"?re[e.target].taps?`Tap the ${m(e.target)}.`:`Move the ${m(e.target)} to the ${xt[re[e.target].spot]}.`:`I want … ${m(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?re[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${re[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?hl(e):ll(e,t)},act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},speak(e,t){var s;if(e.phase!=="ask")return;let a=e.strip.some(l=>l.core),r=(s=e.strip.find(l=>!l.core))==null?void 0:s.id,o=[a?e.more?"more":"I want":"",r?m(r):""].filter(Boolean).join(" "),i=o?`${o[0].toUpperCase()}${o.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${i} ${tt[e.target].end}`):t.sayNow=`${i} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&r?(e.asked=r,e.mixup?(e.given=e.things.find(l=>l!==r),e.phase="check",t.sayNow=`${i} Teddy gives you … the ${m(e.given)}?`,"step"):Sr(e,t,r,`${i} Here you are!`)):(t.sayNow=a?`${i} … What do you want?`:`${i} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,Sr(e,t,e.asked,`No, I want the ${m(e.asked)}. Oops! Sorry, here is the ${m(e.asked)}.`)},yes(e,t){if(e.phase==="check")return Sr(e,t,e.given,`Yes, the ${m(e.given)} is fine too. Here you are!`)},hold(e,t){if(!(e.phase!=="play"||re[e.target].taps))return e.held=!0,t.sayNow=`Now tap the ${xt[re[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let r=re[e.target].spot;if(r)return a!==r?(t.sayNow=`The ${m(e.target)} goes to the ${xt[r]}.`,"miss"):(e.phase="done",t.sayNow=re[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!re[e.target].taps))return e.beats++,e.beats>=re[e.target].taps?(e.phase="done",t.sayNow=re[e.target].done,"right"):(t.sayNow="Boom!","step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=tt[e.target].done,"right"}},drop(e,t,a,r){if(r==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&r!=="strip")return this.act.playAt(e,t,r)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?"You told Teddy “No” and asked again. That fixed it!":`You asked for the ${m(e.target)}, and you played with it.`;return e.last?`${t} Look at your playroom!`:t}};function Sr(e,t,a,r){return e.target=a,e.phase="play",t.sayNow=`${r} ${re[a].go}`,"step"}function Xo(e,t,a){let r=e.phase==="play"&&re[e.target].spot===t,o=n`${t==="teddy"?n`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${g(se())}</span>`:b(t)}${a.map(i=>n`<span class="room-toy ${i===e.target?"new":""} at-${t}">${b(i)}</span>`)}`;return r?n`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${xt[t]}"
      >
        ${o}
      </button>`:n`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${xt[t]}"
        >${o}</span
      >`}function ll(e,t){let a=e.phase==="done",r=[...e.room,...a?[e.target]:[]],o=new Set(r.map(l=>re[l].spot).filter(Boolean));e.phase==="play"&&re[e.target].spot&&o.add(re[e.target].spot),o.delete("teddy");let i=r.filter(l=>re[l].taps),s=e.things.filter(l=>l!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return n`<div class="ask want">
    <div class="ask-room" aria-label="Playroom">
      <div class="ask-shelf" role="img" aria-label="Teddy’s shelf: ${s.map(m).join(", ")}">
        ${s.map(l=>n`<span class="shelf-toy">${b(l)}</span>`)}
      </div>
      <div class="ask-floor">
        ${Xo(e,"teddy",r.filter(l=>re[l].spot==="teddy"))}
        ${[...o].map(l=>Xo(e,l,r.filter(d=>re[d].spot===l)))}
        ${i.length?n`<span class="room-spot spot-drum">${b("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${dl(e,t)}</div>
  </div>`}function dl(e,t){if(e.phase==="check")return n`<div class="ask-given">
        <span class="given-toy" aria-label="Teddy gave you the ${m(e.given)}">${b(e.given)}</span>
        <p>Teddy gave you the <b>${m(e.given)}</b>. You asked for the <b>${m(e.asked)}</b>.</p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${g(_t("no"))}<b>No, I want ${m(e.asked)}</b>
        </button>
        <button class="aac core yes" data-act="yes">${g(_t("yes"))}<b>Yes, that is fine</b></button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=re[e.target];return n`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?n`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="Tap the drum"
              >
                ${b(e.target)}
              </button>
              <span class="beats" aria-label="${e.beats} of ${a.taps}">
                ${Array.from({length:a.taps},(r,o)=>n`<span class="${o<e.beats?"on":""}"></span>`)}
              </span>`:n`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="hold"
              data-drag="${e.target}"
              aria-label="${m(e.target)}: pick it up, then tap the ${xt[a.spot]}"
            >
              ${b(e.target)}
            </button>`}
    </div>`}return n`${ti(e,"I want")}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">${g(_t("want"))}<b>I want</b></button>
      ${e.things.map(a=>n`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${b(a)}<b>${m(a)}</b>
          </button>`)}
    </div>`}function ti(e,t){return n`<div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
    ${e.strip.length?e.strip.map(a=>n`<span class="strip-card ${a.core?"core":""}"
              >${a.core?g(_t(e.more?"more":"want")):b(a.id)}<b
                >${a.core?t:m(a.id)}</b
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
  </div>`}var wt=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],cl=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],pl=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Jo(e,t){if(t==="tower")return n`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(r,o)=>n`<span class="blk" style="--i:${o};--c:${wt[o%wt.length]}"></span>`)}</span
    >`;if(t==="bunch"){let r=cl.slice(0,e.count);return g(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true">${r.map(([o,i])=>`<path d="M${o} ${i+22}Q${(o+40)/2+6} ${(i+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}${r.map(([o,i],s)=>`<g class="bln" style="--i:${s}"><ellipse cx="${o}" cy="${i}" rx="16" ry="20" fill="${wt[s%wt.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o-3} ${i+20}L${o} ${i+25}L${o+3} ${i+20}Z" fill="${wt[s%wt.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${o-6}" cy="${i-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=pl.slice(0,e.count);return g(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([r,o])=>`<g><circle cx="${r}" cy="${o}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${r} ${o-11}L${r+1} ${o-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${r+1} ${o-15}Q${r+7} ${o-19} ${r+9} ${o-14}Q${r+4} ${o-12} ${r+1} ${o-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function hl(e){let t=tt[e.target],a=e.phase==="end",r=e.phase==="done",o=n`<span class="more-teddy"
      ><span class="teddy-wrap">${g(se())}</span>${t.kind==="bunch"?Jo(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Jo(e,t.kind)}`;return n`<div class="ask more k-${t.kind} ${r?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${e.count} of ${e.need}"><b>${e.count}</b> of ${e.need}</span>
      ${a?n`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${o}
          </button>`:n`<div class="more-play">${o}</div>`}
    </div>
    <div class="ask-board">
      ${a||r?n`<p class="hand-label">${r?t.done:t.end}</p>`:n`${ti(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${g(_t("more"))}<b>more</b>
              </button>
            </div>`}
    </div>
  </div>`}var Kt={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}},ai=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]],fl=["happy","ok","upset","upset"],ul='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',Mr=3,gl=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,ml=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,ri={id:"calm",icon:v.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[r,o]=ai[(a+t)%ai.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:r,worry:o}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?"Breathe slowly with Teddy: tap the breath bubble.":e.picked?`Give the ${m(e.picked)} to Teddy.`:`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.given?"In … and out. Tap the bubble for each slow breath.":e.picked?`Move the ${m(e.picked)} to Teddy.`:"Choose any one. What helps you?":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return bl(e,t);let a=e.phase==="out";return n`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${Mr} breaths">
        ${Array.from({length:Mr},(r,o)=>n`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${g(gl(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${g(ml(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=Mr?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!Kt[a]))return e.picked=a,e.held=!0,t.sayNow=`The ${m(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=`${Kt[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?"In … and out. A bit calmer.":"In … and out. Nearly calm.","step"):"right"}},drop(e,t,a,r){if(!(!e.choose||r!=="teddy")&&Kt[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`Teddy is calm again. The ${m(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:"Three slow breaths. Well done."};function bl(e,t){let a=e.given?Kt[e.picked]:null,r=n`<div class="calm-meter" role="img" aria-label="Teddy’s feelings: ${e.level} of 3">
    ${[3,2,1].map(i=>n`<span class="${i<=e.level?`on l${i}`:""}"></span>`)}
    <b>${e.level>=3?"Big":e.level===2?"Smaller":e.level===1?"Small":"Calm"}</b>
  </div>`,o=n`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${g(se({mood:fl[e.level],holding:(a==null?void 0:a.at)==="wrap"?ul:""}))}
    ${a&&a.at!=="wrap"?n`<span class="calm-used">${b(e.picked)}</span>`:""}
  </span>`;return n`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${b(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?o:n`<button
              class="calm-target ${e.picked?"ready":""}"
              data-act="give"
              data-drop="teddy"
              aria-label="Teddy"
              ${e.picked?"":"disabled"}
            >
              ${o}
            </button>`}
        ${r}
      </div>
    </div>
    ${e.given?n`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>Slow breath</b>
          </button>
          <p>${a.use}</p>
        </div>`:n`<div class="calm-grid">
          ${Object.keys(Kt).map(i=>n`<button
                class="calm-card ${e.picked===i?"chosen":""}"
                data-act="calm"
                data-arg="${i}"
                data-drag="${i}"
              >
                ${b(i)}<b>${m(i)}</b>
              </button>`)}
        </div>`}
  </div>`}var ce="#2e3a3f",ze=(e,t,a,r,o="")=>`<image class="${o}" href="${Ba(e)}" x="${t}" y="${a}" width="${r}" height="${r}"/>`,Ra=(e,t)=>e==="r"?t:-t;function yt(e,t){let[a,r]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],o=r+Ra(e,t)*Math.PI/180;return[a+34.5*Math.cos(o),104+34.5*Math.sin(o)]}function N(e,t=0,{hold:a="",motion:r="",sleeve:o="",size:i=38,from:s=0}={}){let[l,d,c]=e==="r"?[100,116,106]:[40,24,34],f=Ra(e,t),p=a&&!a.startsWith("<")?ze(a,c-i/2,138-i/2,i,"t-held"):a,h=p?`<g class="t-hold" style="transform-origin:${c}px 138px">${p}</g>`:"";return`<g class="t-arm t-arm-${e} ${f?r:""}" style="--rot:${f}deg;--back:${-f}deg;--from:${Ra(e,s)}deg;--from-back:${-Ra(e,s)}deg"><path d="M${l} 104Q${d} 122 ${c} 138" fill="none" stroke="${o||Ea}" stroke-width="13" stroke-linecap="round"/>${o?`<circle cx="${c}" cy="138" r="6.5" fill="${Ea}"/>`:""}${h}</g>`}function kt({lift:e=0,close:t=0}={}){let a=(r,o,i)=>`<g class="t-leg ${o}" style="--rot:${i}deg;transform-origin:${r+9}px 152px"><rect x="${r}" y="150" width="18" height="40" rx="8" fill="${Ea}" stroke="${ce}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function Ee({arms:e,legs:t,wear:a="",behind:r="",holding:o="",back:i="",front:s="",cls:l="",box:d="-10 -14 250 214"}){let c=se({arms:e,legs:t,wear:a,behind:r,holding:o}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${l}" viewBox="${d}" aria-hidden="true">${i}<g class="actor-bear">${c}</g>${s}</svg>`}var wl={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","The ducks swim away. Quack!"],egg:["bowl","Crack, crack! Teddy makes pancakes."]},Lr=e=>wl[e]||["eat","Munch, munch! Teddy eats them one by one."],oi=(e,t)=>`${e} ${m(t)}${e===1||m(t).endsWith("s")?"":"s"}`,xl=e=>n`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>n`<i></i>`)}</span>`,ii={id:"count",icon:v.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*43),[d,c]=String(s).split("+").map(Number),f=c?d:0,p=Math.max(1,Math.min(10,c||d||3)),h=f+p;return{target:s,n:h,have:f,add:p,sum:f>0&&ie(t.child)==="8-12",thing:l.pick(e.things),pile:Math.min(12,Math.max(3,p+2+l.int(2))),moved:[]}},say:e=>e.sum?`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:`Teddy wants ${oi(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?`One more. Count with me: ${e.have+e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?yl(e):n`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${g(se())}</div>
        <div class="speech count-speech">
          ${e.sum?n`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:n`<b class="count-num">${e.n}</b>`}
          ${b(e.thing,{cls:"speech-thing"})} ${t.level>=3?xl(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?n`<span class="pile-gap" aria-hidden="true"></span>`:n`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${m(e.thing)}: put on the plate"
                >
                  ${b(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.have+e.moved.length}"
          >
            ${e.have?n`<span class="count-bag" role="img" aria-label="A bag of ${e.have} ${m(e.thing)}"
                  >${b(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,r)=>n`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${m(e.thing)} ${r+1}: take it back"
                >
                  ${b(e.thing)}<span class="count-tag">${e.have+r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>`${e.sum?`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${oi(e.n,e.thing)}. ${Lr(e.thing)[1]}`};function yl(e){let[t]=Lr(e.thing),a=Array.from({length:e.n},(o,i)=>i),r=g(Ee({arms:t==="eat"?N("l")+N("r",152,{hold:e.thing,motion:"rub",size:30}):N("l",-36)+N("r",-36),box:"-10 -14 160 214"}));return n`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${r}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${Lr(e.thing)[1]}">
      ${t==="bowl"?n`<span class="use-bowl">${b("bowl")}</span>`:""}
      ${a.map(o=>n`<span class="use-thing" style="--k:${o}">${b(e.thing)}</span>`)}
      ${t==="bowl"?n`<span class="use-made">${b("pancake")}</span>`:""}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var si={id:"pairs",icon:v.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*47),d=Math.max(2,Math.min(8,Number(s)||3)),c=l.shuffle(e.pool).slice(0,d);return{target:s,cards:l.shuffle([...c,...c]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${m(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return n`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return n`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?m(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${b(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=m(o),"step";let[i,s]=e.open;return e.cards[i]===e.cards[s]?(e.matched.push(i,s),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${m(o)}. A pair!`,"step")):(t.sayNow=`${m(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var li={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function ni(e){let t=li[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var di={id:"pattern",icon:v.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*53),l=s.shuffle(Object.keys(li)),d=[...new Set(i)],c=[...i].map(w=>l[d.indexOf(w)]),f=c.length===2?8:Math.max(9,c.length*2+2),p=Array.from({length:f},(w,$)=>c[$%c.length]),h=[...new Set(c)],u=s.shuffle(t.child.calm?h:[...h,l.find(w=>!h.includes(w))]);return{target:i,beads:p,shown:f-2,options:u}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return n`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>n`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?n`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?g(ni(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>n`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(ni(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var ci={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},$t={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}},Xt=(e,t)=>e.replaceAll("{n}",t.friend.name);function pi(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var hi={id:"feel",icon:v.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*59),d=l.pick(z),[c,f]=l.pick(ci[s]||ci.happy),p=_(e,a,t.child).filter($=>Yt.includes($)),h=(p.length>=3?p:Yt).filter($=>$!==s),u=l.shuffle([s,...l.shuffle(h).slice(0,t.child.calm?1:2+de(t.child))]),w=l.shuffle(["good","bad"]);return{target:s,friend:d,prop:c,story:f.replace("{n}",d.name),choices:u,kind:w,answered:!1}},say:e=>e.answered?`${e.friend.name} feels ${e.target}. What could you do? Give ${e.friend.name} a kind card.`:`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?`Kind: ${Xt($t[e.target].good[1],e).toLowerCase()}.`:`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return n`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${g(q(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${b(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?n`<p class="feel-question">
              <span class="feel-named">${g(pi(e.target))}</span> ${e.friend.name} feels
              <b>${e.target}</b>. What could you do?
            </p>
            <div class="feel-kinds" role="group" aria-label="What could you do?">
              ${e.kind.map(a=>{let[r,o]=$t[e.target][a];return n`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${r}</span><b>${Xt(o,e)}</b>
                </button>`})}
            </div>`:n`<p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
            <div class="feel-choices">
              ${e.choices.map(a=>n`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${g(pi(a))}<b>${a}</b>
                  </button>`)}
            </div>`}
      ${e.helped?n`<p class="feel-help" role="status">${Xt($t[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=`Yes, ${e.friend.name} feels ${e.target}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!$t[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=`${Xt($t[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,r){if(r==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>`${Xt($t[e.target].good[2],e)} You were a good friend.`};var vt={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},fi={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},ui='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',ue=e=>{var t;return((t=z.find(a=>a.id===e))==null?void 0:t.name)||e},gi={id:"catch",icon:v.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*61),d=t.child.calm?l.shuffle([s,...l.shuffle(z.map(h=>h.id).filter(h=>h!==s)).slice(0,3)]):z.map(h=>h.id),c=e.variant==="clue",f=(c||t.child.calm?2:3)+(t.child.calm?0:de(t.child)),p=[s];for(;p.length<f;){let h=l.pick(d.filter(u=>u!==p.at(-1)&&!p.includes(u)));p.push(h)}return{target:s,clue:c,friends:d,chain:p,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?`${ue(e.caught)} has the ball!`:zr(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return`Here is ${ue(t)}. ${e.clue?ue(t)+" "+vt[t].replace("who ","")+".":""}`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught),o=e.friends.indexOf(e.from),i=e.chain[e.k],s=e.k>=e.chain.length;return n`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${s?n`<b>${ue(e.caught)}</b> has the ball!`:e.clue?n`${e.caught?n`<b>${ue(e.caught)}</b> has it. `:""}Throw to the friend
                <b>${vt[i]}</b>.`:n`${e.caught?n`<b>${ue(e.caught)}</b> has it. `:""}Throw to <b>${ue(i)}</b>.`}
        <span class="catch-dots" aria-label="${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches"
          >${e.chain.map((l,d)=>n`<i class="${d<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((l,d)=>{let c=z.find(f=>f.id===l);return n`<button
            class="ring-kid ${t.wrongId===l?"nope":""} ${e.caught===l?"caught":""}"
            style="--i:${d}"
            data-act="throw"
            data-arg="${l}"
            data-drop="${l}"
            aria-label="${c.name}"
          >
            ${g(q(c,"happy",e.caught===l?"hold":""))}<span class="kid-name">${c.name}</span>
          </button>`})}
        ${e.caught?n`<button
              class="catch-ball flown ${o>=0?"pass":""} ${s?"":"held"}"
              style="--i:${r};--f:${o}"
              ${s?"disabled":n`data-drag="ball" data-act="hear"`}
              aria-label="${ue(e.caught)} has the ball"
            >
              ${g(ui)}
            </button>`:n`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${g(ui)}
            </button>`}
      </div>
      ${e.caught?n`<p class="feel-help" role="status">${fi[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let r=e.chain[e.k];if(!(!r||!a||a==="ball"))return a===e.caught?(t.sayNow=`${ue(a)} has the ball now. ${zr(e,r)}`,"say"):a!==r?(t.wrongId=a,t.wrongSay=e.clue?`That is ${ue(a)}. Find the friend ${vt[r]}.`:`That is ${ue(a)}. Where is ${ue(r)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=`${ue(a)} caught it! ${zr(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${ue(e.caught)} caught it! ${fi[e.caught]}`};function zr(e,t){return e.clue?`Throw the ball to the friend ${vt[t]}.`:`Throw the ball to ${ue(t)}.`}var Ir={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},mi={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var kl=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],jr=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${mi[e]}" fill="${Ir[t][0]}" stroke="${Ir[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,it=(e,t)=>`${e} ${t==="circle"?"ball":t}`,bi={id:"hunt",icon:v.hunt,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),l=y(o+r*43),d=Number(s)||12;t.child.calm?d=Math.min(d,9):d=Math.min(20,d+4*de(t.child));let c=d<=9?3:d<=16?4:5,f=Math.max(2,Math.round(d/3));i.look||(i.look=l.shuffle(kl));let[p,h]=i.look[r%i.look.length],u=Object.keys(Ir).filter(M=>M!==p),w=Object.keys(mi).filter(M=>M!==h),$=[];for(let M=0;$.length<d-f;M++)$.push(M%2?{shape:h,colour:l.pick(u)}:{shape:l.pick(w),colour:M%4?p:l.pick(u)});let S=l.shuffle([...Array.from({length:f},()=>({shape:h,colour:p,hit:!0})),...$]).map((M,Re)=>({...M,i:Re,found:!1}));return{target:String(d),size:d,cols:c,colour:p,shape:h,items:S,want:f,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${it(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${it(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(r=>r.found).length;return n`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${g(jr(e.shape,e.colour))}</span>
        <span>Find every <b>${it(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((r,o)=>{let i=Math.floor(o/e.cols);return n`<button
            class="hunt-item ${r.found?"found":""} ${t.wrongId===String(r.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${r.i}"
            ${r.found?"":n`data-drag="${r.i}"`}
            aria-label="${it(r.colour,r.shape)}${r.found?", found":""}"
          >
            ${g(jr(r.shape,r.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(r=>r.found).map(r=>n`<span class="jar-item">${g(jr(r.shape,r.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let r=e.items[Number(a)];if(!(!r||r.found)){if(!r.hit)return t.wrongId=a,t.wrongSay=`That is a ${it(r.colour,r.shape)}. We are looking for ${it(e.colour,e.shape)}s.`,"wrong";if(r.found=!0,e.check!==null){let o=e.items.findIndex(i=>i.hit&&!i.found);e.check=o<0?null:Math.floor(o/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(r=>r.hit&&!r.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,r){return r==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${it(e.colour,e.shape)}s, and you checked. Great looking!`};var $l=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],st={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},Jt=e=>`${st[e.place].verb} the ${m(e.thing)} ${st[e.place].words}`,Ar=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),wi={id:"follow",icon:v.follow,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*47),l=Math.max(1,Math.min(3,Number(i)||2))+de(t.child),d=s.shuffle($l).slice(0,l+(t.child.calm?1:2)),c=d.slice(0,l).map(f=>({thing:f,place:s.pick(Object.keys(st))}));for(let f=1;f<c.length;f++)c[f].place===c[f-1].place&&(c[f].place=s.pick(Object.keys(st).filter(p=>p!==c[f-1].place)));return{target:String(l),steps:c,mat:s.shuffle(d),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${Ar(e.steps.map(Jt))}. What’s next?`:`Listen. Teddy says: ${Ar(e.steps.map(Jt))}.`,model:e=>{let t=e.steps[e.done];return t?`${Jt(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=r=>r.map(o=>n`<span class="in-it">${b(o)}</span>`);return n`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?n`<ol class="follow-steps">
              ${e.steps.map((r,o)=>n`<li class="${o<e.done?"did":o===e.done?"now":""}">
                    ${b(r.thing)}<span>${Jt(r)}</span>
                  </li>`)}
            </ol>`:n`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(st).map(([r,o])=>n`<button
              class="follow-place place-${r} ${t.wrongId===r?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${r}"
              data-drop="${r}"
              aria-label="${r==="teddy"?"Teddy":"the "+r}${e.at[r].length?", has "+e.at[r].map(m).join(" and "):""}"
            >
              ${r==="teddy"?n`<span class="follow-teddy"
                    >${g(se())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:n`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[r])}</span>${g(r==="box"?Qo("#7cc4a4"):Wa)}</span
                  >`}
              <b>${r==="teddy"?"Teddy":r}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(r=>!Object.values(e.at).flat().includes(r)).map(r=>n`<button
                class="thing follow-thing ${e.held===r?"held":""} ${t.wrongId===r?"nope":""}"
                data-act="thing"
                data-arg="${r}"
                data-drag="${r}"
                aria-pressed="${String(e.held===r)}"
                aria-label="${m(r)}"
              >
                ${b(r)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?m(a):null,"step"},place(e,t,a){let r=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(r){if(e.held!==r.thing||a!==r.place){t.wrongId=e.held!==r.thing?e.held:a;let o=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=o>e.done?`Nearly! The ${m(e.held)} comes later.`:o===e.done?`The ${m(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${st[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,r){if(st[r])return e.held=a,this.act.place(e,t,r)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${Ar(e.steps.map(Jt))}.`};var Cr='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',Nr=Cr.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),vl=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,xi={id:"track",icon:v.track,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*53),l=Number(i)||10,d=Array.from({length:l},()=>s.next()<.5?1:2),c=Array.from({length:l},()=>s.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:d,tedSpins:c,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`${e.tedRoll?`Teddy spun ${e.tedRoll}, to ${e.ted}. `:""}Your turn: spin!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);if(!e.roll)return"Tap the spinner.";let a=[];for(let r=e.pos+1;r<=t;r++)a.push(r);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(r,o)=>o+1);return n`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?g(vl(e.roll)):n`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">
          Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${g(Nr)}</span>Teddy:
            ${e.ted||"Start"}</span
          >
        </p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?n`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${g(Cr)}</span
              >`:""}
          ${e.ted===0?n`<span class="track-ted" aria-hidden="true">${g(Nr)}</span>`:""}
          <b>Start</b>
        </li>
        ${a.map(r=>n`<li class="track-cell">
              <button
                class="track-sq ${r<=e.pos?"past":""} ${r===e.pos?"here":""} ${t.wrongId===String(r)?"nope":""} ${r===e.end?"last":""}"
                data-act="square"
                data-arg="${r}"
                data-drop="${r}"
                aria-label="${r}${r===e.pos?", your counter is here":""}"
              >
                <b>${r}</b>
                ${r===e.pos?n`<span class="track-me" data-drag="me" aria-hidden="true">${g(Cr)}</span>`:""}
                ${r===e.ted?n`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${g(Nr)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let r=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let o=Math.min(e.end,e.pos+e.left);if(r===e.pos)return;if(r===e.pos+1&&r<o)return e.pos=r,e.left--,t.sayNow=String(r),"step";if(r!==o){t.wrongId=a;let s=[];for(let l=e.pos+1;l<=o;l++)s.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${s.join(", ")}.`,"wrong"}let i=[];for(let s=e.pos+1;s<=o;s++)i.push(s);return e.pos=o,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=i.join(", ")+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${i.join(", ")}. ${e.ted>=e.end?"Teddy got to the end! Now you finish too.":`Teddy spins ${e.tedRoll}, to ${e.ted}. Your turn!`}`):(e.tedRoll=0,t.sayNow=`${i.join(", ")}. Spin again!`),"step")}},drop(e,t,a,r){return a==="me"?this.act.square(e,t,r):void 0},praise:e=>`You got to ${e.end}! Well played. Teddy says “Good game!”`};var Tl={c:"k",k:"c"},Hr=e=>e.charAt(0).toUpperCase()+e.slice(1),yi={id:"sounds",icon:v.sounds,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*61),d=Pe[s]||Pe.s,c=d[0],f=t.child.calm,p=Math.min(r,2),h=l.shuffle(d.slice(1)).slice(0,f?2:2+p),u=Object.keys(Pe).filter($=>$!==s&&Tl[s]!==$),w=l.shuffle(u).slice(0,f?2:3+p).map($=>l.pick(Pe[$]));return{target:s,anchor:c,answers:h,choices:l.shuffle([...h,...w]),found:[]}},say:e=>e.found.length?`${e.answers.length-e.found.length} more!`:`${e.target}, like ${m(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return`${Hr(m(e.anchor))}, ${m(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return n`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${m(e.anchor)}. ${e.found.length} of ${e.answers.length} found."
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${b(e.anchor)}<i>${m(e.anchor)}</i></span>
          ${e.answers.map((a,r)=>e.found[r]?n`<span class="sound-pic new">${b(e.found[r])}<i>${m(e.found[r])}</i></span>`:n`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.filter(a=>!e.found.includes(a)).map(a=>n`<button
                class="thing sound-choice ${t.wrongId===a?"nope":""}"
                data-act="pick"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${m(a)}"
              >
                ${b(a)}<b>${m(a)}</b>
              </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${Hr(m(a))}!`,"step")):(t.wrongId=a,t.wrongSay=`${Hr(m(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,r){return r==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`You found them all! ${[e.anchor,...e.answers].map(m).join(", ")}: they all start with ${e.target}.`};var Tt={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},Sl=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Ml='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Ll=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,ki={id:"pack",icon:v.pack,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*67),d=Tt[s]||Tt.school,c=[...Sl,...Object.values(Tt).flatMap(p=>p.need).filter(p=>!d.need.includes(p))].filter((p,h,u)=>u.indexOf(p)===h),f=l.shuffle(c).slice(0,t.child.calm?1:3+de(t.child));return{target:s,name:d.name,for:d.for,need:d.need,shelf:l.shuffle([...d.need,...f]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${m(t)}. Put the ${m(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return n`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>n`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${m(a)}${e.packed.includes(a)?", packed":""}"
              >${b(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.filter(a=>!e.packed.includes(a)).map(a=>n`<button
                  class="thing pack-thing ${t.wrongId===a?"nope":""}"
                  data-act="pack"
                  data-arg="${a}"
                  data-drag="${a}"
                  aria-label="${m(a)}"
                >
                  ${b(a)}
                </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(m).join(", "):", empty"}"
        >
          ${g(Ml)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>n`<span class="bag-item">${b(a)}</span>`)}</span
          >
          ${g(Ll(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(r=>!e.packed.includes(r))||null),t.sayNow=`The ${m(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${m(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(r=>!e.packed.includes(r));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${m(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,r){return r==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var I=96,D="#2e3a3f",A=34,j=126,Ne=.36,Ya=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),L=(e,t,a,r="",o=Ne)=>`<g transform="translate(${a-70*o} ${I-194*o}) scale(${o})">${Ya(q(e,t,r))}</g>`,me=(e,t,a=Ne,r=17)=>K(e,t,I-62*a-1,r),R=(e=Ne)=>I-172*e,K=(e,t,a,r,o=0)=>`<image href="${Ba(e)}" x="${t-r/2}" y="${a-r/2}" width="${r}" height="${r}"${o?` transform="rotate(${o} ${t} ${a})"`:""}/>`;function Z(e,t,a,{to:r=[e,t+16],w:o=a.length*6.4+12,shout:i=!1}={}){e=Math.min(160-o/2-2,Math.max(o/2+2,e));let s=17,l=e-o/2,d=t-s/2,c=`<path d="M${e-4} ${t+s/2-1}L${r[0]} ${r[1]}L${e+5} ${t+s/2-1}Z" fill="#fff" stroke="${D}" stroke-width="1.6" stroke-linejoin="round"/>`,f=i?`<path d="${zl(l,d,o,s)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${l}" y="${d}" width="${o}" height="${s}" rx="8" fill="#fff" stroke="${D}" stroke-width="1.6"/>`;return`${c}${f}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${i?"#c03a3a":D}">${a}</text>`}function zl(e,t,a,r){let o=[],i=Math.max(4,Math.round(a/9));for(let s=0;s<=i;s++)o.push([e+a*s/i,s%2?t-4:t]);o.push([e+a+4,t+r/2]);for(let s=i;s>=0;s--)o.push([e+a*s/i,s%2?t+r+4:t+r]);return o.push([e-4,t+r/2]),"M"+o.map(s=>s.map(l=>l.toFixed(1)).join(" ")).join("L")+"Z"}var We=(e,t,a=1,r="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${r}" stroke="${D}" stroke-width="1"/>`,Ce=(e,t,a=4,r="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${r}" stroke="${D}" stroke-width=".8"/>`,ne=(e,t,a=1,r=10)=>[-5,0,5].map((o,i)=>`<path d="M${e-a*(3+i*2)} ${t+o}H${e-a*(3+i*2+r)}" stroke="${D}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),Er=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,r,o])=>`<circle cx="${e+a}" cy="${t+r}" r="${o}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),ea=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,Wr=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,lt=(e,t,a="#7cc4e8")=>[0,6,12].map((r,o)=>`<path d="M${e+r} ${t+o%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${D}" stroke-width=".6"/>`).join(""),St=(e,t,a,r=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${D}" stroke-width="1.4"${r?` transform="rotate(${r} ${e} ${t})"`:""}/>`,dt=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],$i=(e,t=3)=>Array.from({length:t},(a,r)=>St(e+(r%2?1:0),I-6-r*12,dt[r])).join(""),Or=e=>`<ellipse cx="${e}" cy="${I-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${D}" stroke-width="1.2"/>${K("cup",e-12,I-6,13,-90)}`,Pr=e=>`<circle cx="${e-3.9}" cy="${I-29*Ne}" r="2.2" fill="#e2675b" stroke="${D}" stroke-width=".6"/>`,jl=e=>`<path d="M${e-30} ${I}L${e-24} ${I-76}H${e+24}L${e+30} ${I}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${I-76})"><path d="M${e-15} ${I-76}V${I-22}M${e+15} ${I-76}V${I-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${I-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${D}" stroke-width="1"/></g>${ne(e+22,I-26,-1,7)}`,vi=(e,t,a)=>`<g transform="translate(${a-70*.34} ${I-204*.34}) scale(${.34})">${Ya(Vt(e,t))}</g>`,Il={join:[(e,t)=>`${$i(80)}${L(e,"happy",A)}${L(t,"happy",j,"hold")}${me("building-block",j)}${Z(A+6,12,"Can I play?",{to:[A+2,R()-2]})}${We(80,38,.9)}`,(e,t)=>`${St(64,I-6,dt[0],20)}${St(92,I-5,dt[1],-35)}${St(76,30,dt[2],50)}${St(100,42,dt[3],-20)}${ne(76,30,1,6)}${ne(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${D}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${L(e,"surprised",A)}${L(t,"angry",j)}${ea(j,R()-6)}`,(e,t)=>`${$i(92,2)}${L(e,"scared",24,"",.3)}${Z(26,22,"…",{to:[24,R(.3)-2],w:22})}${L(t,"happy",j,"hold")}${me("building-block",j)}${Wr(108,26)}`],turn:[(e,t)=>`${vi(t,"happy",j)}${L(e,"happy",A)}${Z(A+10,12,"Me next?",{to:[A+3,R()-2]})}${We(84,40,.8)}`,(e,t)=>`${vi(t,"angry",j)}${L(e,"angry",A)}${Z(A+12,12,"MINE!",{to:[A+4,R()-2],shout:!0})}${ea(j,14)}`,(e,t)=>`${jl(j)}${Er(86,I-4)}${L(t,"scared",86)}${lt(62,40)}${L(e,"angry",A,"hold")}${ne(A+30,74,-1,8)}`],fall:[(e,t)=>`${K("ball",82,I-7,14)}${L(t,"sad",j)}${Pr(j)}${L(e,"happy",58,"hold")}${me("first-aid-kit",58,Ne,18)}${ne(34,76,1,9)}${Z(62,12,"Are you OK?",{to:[60,R()-2]})}`,(e,t)=>`${K("ball",82,I-7,14)}${L(e,"happy",A)}${Z(A+6,12,"HA HA!",{to:[A+2,R()-2],shout:!0})}${L(t,"sad",j)}${Pr(j)}${lt(j-18,46)}`,(e,t)=>`${K("ball",10,52,14)}${ne(10,52,-1,10)}${L(e,"happy",46)}${ne(72,70,-1,8)}${L(t,"sad",j)}${Pr(j)}<text x="${j}" y="${R()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${L(t,"happy",j,"hold")}${me("picture",j,Ne,19)}${L(e,"happy",A)}${Z(A+10,12,"I like it!",{to:[A+3,R()-2]})}${We(80,36)}${We(92,24,.7)}${Ce(70,28)}`,(e,t)=>`${L(e,"angry",A)}${Z(A+6,12,"Ugly!",{to:[A+2,R()-2],shout:!0})}${L(t,"sad",j)}${K("picture",98,I-4,15,80)}`,(e,t)=>`${L(e,"happy",20,"",.3)}${Wr(30,30)}${ne(44,70,-1,8)}${L(t,"sad",j,"hold")}${me("picture",j,Ne,19)}<text x="${j-22}" y="${R()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${Or(90)}${L(t,"happy",j)}${L(e,"happy",62,"hold")}${me("sponge",62)}${ne(74,77,-1,6)}${Ce(98,74,3)}${Ce(84,82,2.5)}${Z(64,12,"Sorry!",{to:[62,R()-2]})}`,(e,t)=>`${Or(88)}${L(t,"angry",j)}${lt(j-6,72,"#f5a83a")}${L(e,"happy",A)}<ellipse cx="${A}" cy="${R()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${Z(A+30,20,"Not me!",{to:[A+10,R()+8]})}`,(e,t)=>`${Or(96)}${L(t,"angry",j)}${lt(j-6,72,"#f5a83a")}${ea(j,R()-6)}${L(e,"scared",26)}${ne(50,66,-1,12)}${Er(60,I-5)}`],lose:[(e,t)=>`${K("game-board",80,I-8,26)}${L(e,"happy",A)}${L(t,"happy",j)}${Z(A+10,12,"Good game!",{to:[A+3,R()-2]})}${We(80,40,.9)}${Ce(92,30,3)}`,(e,t)=>`${K("game-board",80,34,26,35)}${ne(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,r,o])=>`<circle cx="${a}" cy="${r}" r="3.2" fill="${o}" stroke="${D}" stroke-width="1"/>`).join("")}${he(80,14,"CRASH!","#e2675b",14,-8)}${L(e,"angry",A)}${L(t,"surprised",j)}`,(e,t)=>`${K("game-board",80,I-8,26)}${L(e,"angry",A)}${Z(A+10,12,"CHEAT!",{to:[A+3,R()-2],shout:!0})}${L(t,"angry",j)}${ea(j,R()-6)}`],rules:[(e,t)=>`${K("ball",80,I-7,14)}${L(e,"happy",A)}${L(t,"happy",j)}${Z(A+14,12,"Yours first!",{to:[A+3,R()-2]})}${We(80,46,.9)}`,(e,t)=>`${K("ball",80,I-7,14)}${L(e,"angry",A)}${Z(A+16,12,"MY GAME!",{to:[A+4,R()-2],shout:!0})}${L(t,"angry",j)}${ea(j,R()-6)}`,(e,t)=>`${L(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${D}" stroke-width="1"><circle cx="18" cy="${R(.3)-10}" r="6"/><circle cx="26" cy="${R(.3)-12}" r="7"/><circle cx="33" cy="${R(.3)-9}" r="5"/></g>${lt(17,R(.3)-3)}${ne(42,70,-1,8)}${K("ball",104,I-7,14)}${L(t,"sad",j)}`],newkid:[(e,t)=>`${L(t,"happy",j,"hold")}${me("lunchbox",j,Ne,17)}${L(e,"happy",A)}${Z(A+18,12,"Sit with us?",{to:[A+3,R()-2]})}${We(84,44,.9)}`,(e,t)=>`${L(e,"happy",A)}${Z(A+4,14,"psst…",{to:[A+2,R()-2]})}${L(t,"sad",j,"hold")}${me("lunchbox",j,Ne,17)}${lt(j-22,44)}`,(e,t)=>`${L(e,"happy",30)}${ne(54,70,-1,10)}${L(t,"sad",j,"hold")}${me("lunchbox",j,Ne,17)}<text x="${j}" y="${R()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${K("notebook",80,I-9,20)}${L(e,"happy",A)}${L(t,"happy",j)}${Br(A+20,R()+4)}${Br(j-20,R()+4)}${Z(80,12,"Try both!",{to:[70,24]})}`,(e,t)=>`${K("notebook",80,I-9,20)}${L(e,"angry",A)}${Z(A+14,12,"Bad idea!",{to:[A+3,R()-2],shout:!0})}${L(t,"sad",j)}${Br(j-20,R()+4,!0)}`,(e,t)=>`${L(e,"happy",A,"hold")}${me("notebook",A,Ne,17)}${L(t,"angry",j)}${Z(j-10,12,"Mine too!",{to:[j-3,R()-2]})}`]};function Br(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${D}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${D}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function Si(e,t,a,r){var i;let o=(i=Il[e])==null?void 0:i[t];return o?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${I-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${o(a,r)}</svg>`:""}var ct=.42,nt=(e,t,a,r=ct)=>[e-70*r+t*r,I-194*r+a*r],Al={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function ke(e,t,a,r,o=ct){let i=Ya(q(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),s=d=>`<path d="${d}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,l;if(r==="ears")l=s("M46 102Q24 94 38 64")+s("M94 102Q116 94 102 64");else if(r==="shakeL")l=s("M46 102Q24 104 6 110")+s("M94 102Q110 116 122 130");else{let d=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";l=s(d)+s(Al[r]),r==="fist"&&(l+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${D}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*o} ${I-194*o}) scale(${o})">${i}${l}</g>`}var Ae=(e,t,a,r="")=>L(e,t,a,r,ct),qa=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${I-196*t}) scale(${t})">${Ya(se({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,he=(e,t,a,r="#6b5bd2",o=11,i=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${o}" font-weight="900" fill="${r}"${i?` transform="rotate(${i} ${e} ${t})"`:""}>${a}</text>`,Ti=(e,t,a,r="#ffd34d")=>`<path d="M${Array.from({length:16},(i,s)=>{let l=Math.PI*2*s/16,d=s%2?a*.55:a;return`${(e+Math.cos(l)*d).toFixed(1)} ${(t+Math.sin(l)*d).toFixed(1)}`}).join("L")}Z" fill="${r}" stroke="${D}" stroke-width="1.4" stroke-linejoin="round"/>`,Da=e=>z[(z.indexOf(e)+3)%z.length],Nl={breathe:e=>{let[t,a]=nt(46,70,74),[r,o]=nt(46,124,128);return`${Ae(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${r} ${o}Q100 70 116 56" fill="none" stroke="${D}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${D}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${D}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${he(112,72,"in… out…","#3a7cc2",10)}`},ask:e=>{let[t,a]=nt(46,112,50);return`${ke(e,"happy",46,"raise")}${Ce(t+8,a-6,4)}${Ce(t-2,a-12,3)}${qa(128)}${Z(108,12,"Help, please!",{to:[64,24]})}`},corner:e=>`${K("sofa",116,I-24,58)}${Ae(e,"happy",50,"hold")}${me("pillow",50,ct,22)}${We(118,26,1.1)}${he(92,22,"ahh…","#3a7cc2",11)}`,squeeze:e=>{let[t,a]=nt(46,70,132);return`${Ae(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${D}" stroke-width="1.4"/>${ne(t-16,a,-1,6)}${ne(t+16,a,1,6)}${he(112,46,"squish!","#c0559a",15,-8)}${he(122,70,"and let go","#3a7cc2",10)}`},tell:e=>`${Ae(e,"sad",44)}${qa(124,.4)}${Z(52,12,"I feel upset.",{to:[48,22]})}${We(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,r)=>{let o=Math.PI*(1.05-r/9*1.1);return he(112+Math.cos(o)*40,64-Math.sin(o)*46,r+1,dt[r%4],12)}).join("");return`${ke(e,"happy",40,"raise")}${t}`},hit:e=>{let t=Da(e),[a,r]=nt(52,130,93);return`${Ae(t,"sad",128)}${lt(108,40)}${ke(e,"angry",52,"fist")}${Ti(a+10,r,15)}${he(a+10,r+4,"POW!","#d64545",9)}`},shout:e=>{let t=Da(e);return`${ke(t,"scared",130,"ears")}${Ae(e,"angry",40)}${Z(70,14,"AAARGH!",{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${Ae(e,"scared",34)}${ne(58,60,-1,14)}${Er(62,I-5)}${qa(126,.38,"sad")}${Z(126,12,"Where?",{to:[126,22]})}`,throw:e=>`${ke(e,"angry",40,"throw")}${St(92,26,dt[1],30)}${ne(92,26,1,8)}${K("cup",118,46,18,60)}${ne(118,46,1,8)}${Ti(140,78,16,"#ffb3a7")}${he(140,82,"CRASH!","#d64545",8)}`,alarm:e=>`${K("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${he(22,52,"RING!","#d64545",10)}${K("door",138,I-26,52)}${ke(e,"happy",86,"ears")}${ne(66,66,1,10)}`,lost:e=>{let[t,a]=nt(44,70,132);return`${K("teddy-bear",124,I-34,30)}${K("box",124,I-16,36)}${Ce(142,52,4)}${Ae(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${D}" stroke-width="2"/>${he(100,26,"Look!","#3a7cc2",12)}`},no:e=>{let[t,a]=nt(44,112,50);return`${K("ball",12,I-6,13)}${ke(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${D}" stroke-width="1"/>${K("kite",132,20,30,-15)}${Wr(96,70)}`},spill:e=>`<ellipse cx="128" cy="${I-1}" rx="14" ry="3" fill="#f5a83a" stroke="${D}" stroke-width="1"/><path d="M120 ${I-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${D}" stroke-width="1.2" stroke-linejoin="round"/>${Ae(e,"happy",50,"hold")}${me("paper",50,ct,24)}${Ce(70,56,4)}${Ce(30,50,3)}${he(118,40,"Again!","#3a7cc2",12)}`,new:e=>`<path d="M104 ${I}L112 56M148 ${I}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${D}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${K(t,102+a*22,32,18)}${he(102+a*22,52,a+1,D,8)}`).join("")}${ke(e,"happy",44,"point")}`,lose:e=>`${K("game-board",80,I-7,24)}${ke(e,"happy",50,"shake")}${ke(Da(e),"happy",104,"shakeL")}${Ce(77,50,4)}${Z(80,12,"Good game!",{to:[56,22]})}`,left:e=>{let t=Da(e),a=z[(z.indexOf(e)+5)%z.length];return`${ke(e,"happy",36,"raise")}${Z(36,12,"Next game?",{to:[30,22]})}${L(t,"happy",104,"",.32)}${L(a,"happy",140,"",.32)}${K("ball",122,I-6,12)}`},test:e=>`${Ae(e,"happy",44,"hold")}${me("notebook",44,ct,22)}${he(96,40,"A B C ✓","#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${D}" stroke-width="1.2"/>${Ce(118,16,3)}${he(132,66,"z z z","#6b5bd2",12)}`,chat:e=>`${Ae(e,"sad",44,"hold")}${e.extra==="aac"?"":me("tablet",44,ct,20)}${qa(124,.4)}${Z(70,12,"Look at this.",{to:[50,22]})}${We(126,6,1)}`,mistake:e=>`<path d="M104 ${I}L112 56M148 ${I}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${D}" stroke-width="2"/>${[0,1,2].map(t=>`${he(104,26+t*12,t+1+".",D,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?he(146,27+t*12,"✓","#2f8a57",11):""}`).join("")}${ke(e,"happy",44,"point")}`,wait:e=>`${K("slide",124,I-30,62)}${ke(e,"happy",42,"raise")}${Z(88,14,"1, 2, 3…",{to:[70,26]})}`};function Mi(e,t){let a=Nl[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${I-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var ta={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}},Li={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}},le=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),zi={id:"social",icon:v.social,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*71),[d,c]=l.shuffle(z),f=ta[s]||ta.join,p=l.shuffle(f.choices.map((h,u)=>({i:u,words:h[0],mood:h[1],then:h[2]})));return{target:s,a:d,b:c,scene:f,choices:p,chosen:null,good:!1,did:0,task:Li[s]||Li.join}},say:e=>e.good?le(e.task.say,e):`${le(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?le(e.task.say,e):`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return Cl(e);let a=e.chosen===null?null:e.choices.find(r=>r.i===e.chosen);return n`<div class="social">
      <p class="social-story">${le(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?n`<span class="social-said">${le(a.words,e)}</span>`:""}
          ${g(q(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${b(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?n`<span class="social-then ${e.good?"good":""}">${le(a.then,e)}</span>`:""}
          ${g(q(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?n`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${le(a.words,e)} → ${le(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(r=>n`<button
              class="social-choice ${t.wrongId===String(r.i)?"nope":""} ${e.good&&r.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${r.i}"
              data-drag="${r.i}"
            >
              <span class="social-words">${le(r.words,e)}</span>
              ${g(Si(e.target,r.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let r=Number(a),o=e.choices.find(i=>i.i===r);if(o)return e.chosen=r,r!==0?(t.wrongId=a,t.wrongSay=`${le(o.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${le(o.then,e).replace(/[“”]/g,"")} ${le(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=le(e.task.done,e),"right")}},drop(e,t,a,r){if(r==="say")return this.act.choose(e,t,a);if(r==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function Cl(e){let{need:t,tool:a}=e.task,r=e.did,o=r>=t,i=e.target,s=n`<b>${e.a.name}</b>`,l="",d=g(q(e.b,o||i!=="fall"?"happy":"sad")),c=!1;if(i==="join"){let p=[0,1,...Array.from({length:r*2},(h,u)=>u+2)];l=n`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="Tower, ${p.length} blocks"
    >
      ${p.map(h=>n`<span
            class="tb ${h>1?h%2?"theirs":"mine":""} ${h>=r*2&&h>1?"new":""}"
          ></span>`)}
    </div>`}else if(i==="turn")l=n`<div class="social-count" aria-live="polite"><b>${Math.min(r,5)}</b> / 5</div>`,d="";else if(i==="fall")c=!0,l=b("ball");else if(i==="drawing")l=n`<div
      class="social-wall ${o?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Hang the picture here"
    >
      ${o?b("picture"):n`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(i==="bump"){let p=t-r;l=n`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Spilled juice"
    >
      <span class="social-cup">${b("cup")}</span>
      <svg viewBox="0 0 120 50" aria-hidden="true">
        <ellipse
          class="puddle"
          cx="60"
          cy="28"
          rx="${8+p*16}"
          ry="${4+p*6}"
          fill="#f2a33a"
          opacity="${p?.85:0}"
        />
        ${p?"":'<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`}else if(!l){let p={lose:["⚀","⚃","⚅"],group:["Idea 1","Idea 2"]}[i]||[];l=n`<div
      class="social-generic ${o?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${le(e.task.say,e)}"
    >
      ${b(e.scene.prop)}${o&&!p.length?n`<span class="social-placed">${b(a)}</span>`:""}
      ${p.length?n`<span class="social-marks">${p.slice(0,r).map(h=>n`<b>${h}</b>`)}</span>`:""}
    </div>`}let f=e.choices.find(p=>p.i===0);return n`<div class="social doing social-${i}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${le(f.words,e)} → ${le(f.then,e)}</p>
    <p class="social-story">${le(e.task.say,e)}</p>
    <div class="social-scene">
      ${i==="turn"&&o?n`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${g(q(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${e.a.name} on the swing">
              ${g(Vt(e.a,"happy"))}${s}
            </div>`:n`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${g(q(e.a,"happy"))}${s}
          </div>`}
      ${i==="turn"&&!o?n`<button
            class="social-swing ${r?"push"+r%2:""}"
            data-act="doit"
            aria-label="Push ${e.b.name} on the swing"
          >
            ${g(Vt(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${i==="turn"?"":n`<span class="social-prop">${l}</span>`}
      ${d?n`<div
            class="social-kid them"
            ${c?n`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${d}${i==="fall"&&o?n`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:l}
    </div>
    ${o?n`<p class="social-result good" role="status">${le(e.task.done,e)}</p>`:""}
    ${a&&!o?n`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${le(e.task.say,e)}">
          ${b(a)}
        </button>`:""}
  </div>`}var ra={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},Qr=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,ji=(e,[t,a],[r,o],i,s=40)=>`<g class="t-fly" style="--dx:${Math.round(t-r)}px;--dy:${Math.round(a-o)}px;--lift:${-s}px">${ze(e,r-i/2,o-i/2,i)}</g>`,Va='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',Fe="#3f8f5f",Rr=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${Fe}" stroke="${ce}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${Fe}" stroke="${ce}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${Fe}" stroke="${ce}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,Ii={throw:[()=>({arms:N("l")+N("r",0,{hold:"beanbag",size:30}),back:Qr(196,168)}),()=>({arms:N("l")+N("r",-160,{hold:"beanbag",size:30})}),()=>({arms:N("l")+N("r",-78,{from:-160}),back:ji("beanbag",yt("r",-160),[196,170],26,60)})],balance:[()=>({arms:N("l")+N("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+Qr(206,42)}),()=>({arms:N("l",-80)+N("r",-80)}),()=>({arms:N("l",-80)+N("r",-80),legs:kt({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:N("l")+N("r"),legs:kt({close:4}),back:Va}),()=>({arms:N("l",-35)+N("r",-35),legs:kt({close:4}),back:Va,cls:"crouch"}),()=>({arms:N("l",-125)+N("r",-125),legs:kt({close:4}),back:Va,cls:"jump"}),()=>({arms:N("l",-35)+N("r",-35),legs:kt({close:4}),back:Va,cls:"landed"})],catch:[()=>({arms:N("l",45)+N("r",45)}),()=>({arms:N("l",45)+N("r",45),back:Qr(206,64),front:ji("ball",[224,40],[70,112],30,30)}),()=>({arms:N("l",59)+N("r",59),holding:ze("ball",54,104,32)})],coat:[()=>({arms:N("l",0,{sleeve:Fe})+N("r",0,{sleeve:Fe}),wear:Rr(!0)}),()=>({arms:N("l",59,{sleeve:Fe})+N("r",59,{sleeve:Fe}),wear:Rr(!1)}),()=>({arms:N("l",59,{sleeve:Fe})+N("r",125,{sleeve:Fe,from:59}),wear:Rr(!1,!0)})]};function Hl(e,t){let a=Ii[e]||Ii.throw,r=t<0?{arms:N("l")+N("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),o=e==="throw"?ze("box",168,148,56):"";return Ee({...r,back:o+(r.back||""),cls:r.cls||""})}var Ni={id:"move",icon:v.move,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*73),d=ra[s]||ra.throw,c=d.steps.map((f,p)=>p);for(let f=0;f<6&&c.every((p,h)=>p===h);f++)c=l.shuffle(c);return{target:s,m:d,order:c,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`${e.m.goal} What do we do first?`:e.phase==="do"?`Your turn: ${aa(e)[e.doing]}.`:e.phase==="check"?"Did it work?":"What could make it easier?"},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${aa(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(r=>!e.tips.includes(r[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=aa(e,!0);return n`<div class="move">
      <div class="move-goal">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${Ai(e)}-${e.tries}"
          >${g(Hl(e.target,Ai(e)))}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((r,o)=>n`<b
                class="${o==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${o<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${r}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?n`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([r,o],i)=>n`<li
                    class="move-slot ${i<e.plan.length?"filled":""} ${i===e.plan.length?"next":""}"
                    ${i===e.plan.length?n`data-drop="slot"`:""}
                  >
                    <span class="move-num">${i+1}</span>
                    ${i<e.plan.length?n`<span class="move-icon" aria-hidden="true">${r}</span>${o}`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([r,o,i],s)=>n`<li
                    class="move-slot filled ${i?"tip":""} ${e.phase==="do"&&s===e.doing?"doing":""} ${e.phase==="do"&&s<e.doing?"did":""}"
                  >
                    <span class="move-num">${s+1}</span
                    ><span class="move-icon" aria-hidden="true">${r}</span>${o}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.filter(r=>!e.plan.includes(r)).map(r=>n`<button
                    class="move-card ${t.wrongId===String(r)?"nope":""}"
                    data-act="card"
                    data-arg="${r}"
                    data-drag="${r}"
                  >
                    <span class="move-icon" aria-hidden="true">${e.m.steps[r][0]}</span>${e.m.steps[r][1]}
                  </button>`):e.phase==="do"?n`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?n`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((r,o)=>[r,o]).filter(([r])=>!e.tips.includes(r[1])).map(([[r,o],i])=>n`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${r}</span>${o}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let r=Number(a);return r!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(r),t.sayNow=e.m.steps[r][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`Your turn: ${aa(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=aa(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier?","step")},tip(e,t,a){if(e.phase!=="tip")return;let r=e.m.tips[Number(a)];if(!(!r||e.tips.includes(r[1])))return e.tips.push(r[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${r[1]}.`,"step"}},drop(e,t,a,r){if(r==="slot")return this.act.card(e,t,a);if(r==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function Ai(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function aa(e,t=!1){let a=[...e.tips.map(r=>[e.m.tips.find(i=>i[1]===r)[0],r,!0]),...e.m.steps.map(([r,o])=>[r,o,!1])];return t?a:a.map(r=>r[1])}var ia={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}},oa={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};function Ol(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?Ee({arms:N("l",59)+N("r",59),holding:ze(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?Ee({arms:N("l")+N("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${ce}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${ze(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):Ee({arms:N("l",59,{motion:"rub"})+N("r",59,{motion:"rub"}),holding:ze(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||"Pop!"}</text>`,box:"-10 -14 160 214"})}function Pl(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,r=b(t);return a&&t==="plate"&&(r=n`${b("plate")}<span class="on-plate">${b(e.s.prize)}</span>`),a&&t==="cup"&&(r=n`<span class="pour">${b(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${b("cup")}`),a&&t==="paper"&&(r=n`${b("paper")}${g('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),n`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${r}
  </div>`}var Ci={id:"help",icon:v.help,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*79),d=ia[s]||ia.jar,c=["help",...l.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:s,s:d,words:l.shuffle(c),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:"Give Teddy the “Help please” card.",cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return n`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a?n`data-drop="use" data-act="give"`:""}
            role="img"
            aria-label="Teddy"
          >
            ${g(Ol(e))}
          </div>
          ${Pl(e)}
        </div>
        ${e.used?"":n`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${b(e.s.prize)}<b>Your ${m(e.s.prize)}</b>
            </button>`}
      </div>`}return n`<div class="help-game">
      ${e.helped?"":n`<p class="help-want">
            <span class="help-want-pic">${b(e.s.prize)}</span>You want: <b>the ${m(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${b(e.s.thing)} ${e.tried&&!e.helped?n`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">${g(se())}</div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>n`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${oa[a][0]}</span><b>${oa[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!oa[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?oa[a][2].replace("{t}",m(e.s.thing)).replace("{stuck}",e.s.stuck):`${oa[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,r){if(r==="teddy")return this.act.word(e,t,a);if(r==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>"You asked for help, and it worked!"};var sa={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function Bl(e){return typeof e=="string"?n`<span class="story-thing">${b(e)}</span>`:e.fly?n`<span class="story-thing flying">${b(e.id)}</span>`:e.in?n`<span class="story-thing big combo"
      >${b(e.in)}<span class="story-in">${b(e.id)}</span></span
    >`:n`<span class="story-thing combo"
    >${b(e.id)}<span class="story-cover">${b(e.under)}</span></span
  >`}var Hi={id:"story",icon:v.story,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*83),d=sa[s]||sa.rain,c=d.pages.map(f=>f.prompt[2]?l.shuffle(f.prompt[2]):[]);return{target:s,book:d,kid:z.find(f=>f.id===d.kid)||z[0],page:0,answered:!1,order:c}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${m(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[r,o]=a.prompt,i=e.page===e.book.pages.length-1;return n`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${g(q(e.kid,a.mood))}</span>
            ${a.show.map(Bl)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?n`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${o}</b></p>
        ${e.answered?n`<button class="big-btn go" data-act="turn">
              ${i?"✔ The end":"▶ Turn the page"}
            </button>`:r==="talk"?n`<button class="big-btn go" data-act="talked">💬 We talked about it</button>`:n`<div class="story-choices">
                ${e.order[e.page].map(s=>n`<button
                      class="thing story-choice ${t.wrongId===s?"nope":""}"
                      data-act="answer"
                      data-arg="${s}"
                      data-drag="${s}"
                      aria-label="${m(s)}"
                    >
                      ${b(s)}<b>${m(s)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let r=e.book.pages[e.page];if(!(e.answered||r.prompt[0]==="talk"))return r.prompt[0]==="pick"&&a!==r.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${m(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=r.prompt[0]==="guess"?`The ${m(a)}? ${r.more}`:r.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,r){return r==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var da={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},na={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},El={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},Wl={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},Mt=150,Oi="#d9534f",la={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${ce}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${ce}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${Oi}" stroke="${ce}" stroke-width="2.5"/><path d="M70 92V160" stroke="${ce}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${ce}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${ce}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${ce}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${ce}" stroke-width="2.5"/>`};function Ql(e,t){let a=El[e]||[],r=a[t]||{},o=a.slice(0,t+1),i=new Set(o.map(u=>u.wear).filter(Boolean)),s=u=>r.wear===u?"t-new":"",l="";i.has("shoes")&&(l+=`<g class="${s("shoes")}">${la.shoes}</g>`),i.has("coat")&&(l+=`<g class="${s("coat")}">${la.coat}</g>`),i.has("bag")&&(l+=`<g class="${s("bag")}">${la.bagStraps}</g>`),i.has("hat")&&(l+=`<g class="t-hat ${s("hat")}">${la.hat}</g>`);let d=i.has("coat")?Oi:"",c="";if(r.tap){let[u,w]=yt("r",na.tap);c+=`<path d="M${u+22} ${w-44}H${u+2}Q${u-6} ${w-44} ${u-6} ${w-36}V${w-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${u+10}" y="${w-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${u+22}" y="${w-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,c+=[0,1,2].map($=>`<ellipse class="t-drop" style="--i:${$}" cx="${u-6+($-1)*3}" cy="${w-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(r.bubbles){let[u,w]=r.tap?yt("r",na.tap):[70,126];c+=[0,1,2,3].map($=>`<circle class="t-bubble" style="--i:${$}" cx="${u-12+$*8}" cy="${w-2+$%2*6}" r="${4+$%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let f=N("l",na[r.l]||0,{hold:r.hl,motion:r.motion,sleeve:d})+N("r",na[r.r]||0,{hold:r.hr,motion:r.motion,sleeve:d}),p=i.has("bag")?`<g class="${s("bag")}">${la.bagBack}</g>`:"",h="";if(e==="table"){let u=o.map(w=>w.lay).filter(Boolean);h=`<path d="M136 ${Mt+4}V196M220 ${Mt+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${Mt}" width="112" height="8" rx="3" fill="#b8865a" stroke="${ce}" stroke-width="2"/>`+u.map(w=>{let[$,S]=Wl[w];if(w!==r.lay)return ze(w,$-S/2,Mt-S+2,S);let[M,Re]=yt("r",na.table);return`<g class="t-new t-laid" style="--dx:${Math.round(M-$)}px;--dy:${Math.round(Re-(Mt-S/2))}px">${ze(w,$-S/2,Mt-S+2,S)}</g>`}).join("")}return Ee({arms:f,wear:l,behind:p,holding:c,front:h,cls:r.hop?"hop":""})}var Pi={id:"model",icon:v.model,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*89),d=da[s]||da.wash,c=d.steps.map((f,p)=>p);for(let f=0;f<6&&c.every((p,h)=>p===h);f++)c=l.shuffle(c);return{target:s,show:d,phase:"watch",seen:0,done:[],order:c}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[r,o]=a[e.seen];return n`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${g(Ql(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${b(r)}</span>
            <b>${o}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((i,s)=>n`<span class="${s<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay">↻ Watch again</button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
          </button>
        </div>
      </div>`}return n`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([r,o],i)=>n`<li class="${i<e.done.length?"filled":""} ${i===e.done.length?"next":""}">
              <span class="move-num">${i+1}</span>
              ${i<e.done.length?n`${b(r)}<span>${o}</span><i aria-hidden="true">✔</i>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.filter(r=>!e.done.includes(r)).map(r=>n`<button
                class="model-card ${t.wrongId===String(r)?"nope":""}"
                data-act="did"
                data-arg="${r}"
                data-drag="${r}"
              >
                ${b(a[r][0])}<span>${a[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let r=Number(a);return r!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(r),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[r][1]}.`,"step"))}},drop(e,t,a,r){return r==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var Bi=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}],Ei={id:"tenframe",icon:v.tenframe,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var c;let s=k(t,a,e,r,o,(i==null?void 0:i.bag)||[]);(c=i==null?void 0:i.bag)==null||c.push(s);let l=Math.max(1,Math.min(9,Number(s)||7)),d=Bi[(r+o%3)%Bi.length];return{target:String(l),n:l,th:d,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:r}=e.th;return e.phase==="red"?`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?`Fill the empty spaces with ${r[1]}, to make 10.`:`How many ${r[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?`Put a ${e.th.b[0]} in every empty space.`:`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(s,l)=>l<e.red?"red":l<e.red+e.blue?"blue":""),{a:r,b:o,box:i}=e.th;return n`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${i}: ${e.red} ${r[2].toLowerCase()}, ${e.blue} ${o[2].toLowerCase()}, ${10-e.red-e.blue} empty"
        >
          ${a.map((s,l)=>s==="red"&&e.phase==="red"?n`<button class="tf-cell" data-act="takeRed" aria-label="Take a ${r[0]} out">
                  <span class="tf-counter red"></span>
                </button>`:n`<span class="tf-cell ${!s&&e.phase==="blue"?"empty-glow":""}"
                  >${s?n`<span class="tf-counter ${s}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?n`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:n`<p class="tf-count">
              ${e.phase==="red"?n`${r[2]}: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:n`${o[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?n`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a ${r[0]}">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${r[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?n`<button class="tf-pot blue" data-act="addBlue" data-drag="blue" aria-label="Add a ${o[0]}">
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${o[2]}</b>
              </button>`:n`<div class="tf-many" role="group" aria-label="How many ${o[1]}?">
                ${[1,2,3,4,5,6,7,8,9].map(s=>n`<button
                      class="tf-num ${t.wrongId===String(s)?"nope":""}"
                      data-act="many"
                      data-arg="${s}"
                    >
                      ${s}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>5?`A full row is 5, and ${e.n-5} more. `:e.n===5?"One full row is 5. ":""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){if(r==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var pe=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],ca={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},Wi={id:"retell",icon:v.retell,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*101),d=ca[s]||ca.kite,c=pe.map((f,p)=>p);for(let f=0;f<6&&c.every((p,h)=>p===h);f++)c=l.shuffle(c);return{target:s,tale:d,kid:z.find(f=>f.id===d.kid)||z[0],phase:"listen",heard:0,placed:0,order:c}},say(e){return e.phase==="listen"?e.heard?Lt(e,pe[e.heard][0]):`Listen: “${e.tale.title}”. ${Lt(e,"who")}`:e.phase==="build"?`Build the story map. ${pe[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${pe[e.placed][2]}: ${Lt(e,pe[e.placed][0])}`:`Start with: “${Lt(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,r]=pe[e.heard];return n`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${qr(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${pe.map((o,i)=>n`<span class="${i<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${r})" data-part="${a}">
          ${e.heard<pe.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return n`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${pe.map(([,a,r],o)=>n`<li
              class="${o<e.placed?"filled":""} ${e.phase==="build"&&o===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${r}</span>
              ${o<e.placed||e.phase==="tell"?qr(e,o):n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?n`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>n`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${qr(e,a)}
                  </button>`)}
          </div>`:n`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<pe.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let r=Number(a);if(r>=e.placed&&r<pe.length)return r!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${pe[r][2].toLowerCase()}. ${pe[e.placed][3]}`,"wrong"):(e.placed++,e.placed===pe.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${pe[r][2]}: ${Lt(e,pe[r][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,r){return r==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function Lt(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function qr(e,t,a=!1){let r=pe[t][0],o=r==="who"?n`<span class="retell-kid">${g(q(e.kid,"happy"))}</span>`:b(e.tale[r][0]);return n`<span class="retell-face ${a?"big":""}"
    >${o}<span class="retell-words">${Lt(e,r)}</span></span
  >`}var Fa=e=>e.map(t=>`/${t}/`).join(" … "),Qi={id:"soundbox",icon:v.soundbox,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var p;let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*97),d=Ye[s]||Ye.sun,c=(p=t.child.taught)!=null&&p.length?t.child.taught:Oe.slice(0,12),f=l.shuffle(c.filter(h=>!d.includes(h))).slice(0,t.child.calm?1:2);return{target:s,sounds:d,phase:"push",filled:0,tiles:l.shuffle([...d,...f]),used:[]}},say(e){let t=m(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${Fa(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${Fa(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${Fa(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((r,o)=>r===t&&!e.used.includes(o))}"]`},view(e,t){let a=e.sounds.length;return n`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${b(e.target)}</span>
        <b>${m(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${a} sound boxes">
        ${e.sounds.map((r,o)=>n`<span
              class="sb-box ${e.phase==="push"&&o===e.filled?"next":""} ${e.phase==="letters"&&o===e.used.length?"next":""}"
            >
              ${e.phase==="push"?o<e.filled?n`<span class="sb-counter" aria-label="counter"></span>`:"":o<e.used.length?n`<b class="sb-letter">${r}</b>`:n`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?n`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="Push a counter">
            ${Array.from({length:a-e.filled},()=>n`<span class="sb-counter"></span>`)}
          </button>`:n`<div class="sb-tiles">
            ${e.tiles.map((r,o)=>e.used.includes(o)?n`<span class="sb-tile gone" aria-hidden="true"></span>`:n`<button
                    class="sb-tile ${t.wrongId===String(o)?"nope":""}"
                    data-act="tile"
                    data-arg="${o}"
                    data-drag="${o}"
                  >
                    ${r}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${m(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let r=Number(a),o=e.tiles[r];if(!(o===void 0||e.used.includes(r)))return o!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${o}/. Listen: ${Fa(e.sounds)}.`,"wrong"):(e.used.push(r),e.used.length===e.sounds.length?"right":(t.sayNow=`/${o}/`,"step"))}},drop(e,t,a,r){if(r==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=m(e.target),a=e.sounds.filter(o=>o.length>1).map(o=>`“${o}”`),r=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${r}`}};var Dr=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],zt={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},Ga={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},ha={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}},Ri={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]},pa=e=>Ri[e.chosen==="own"?e.target:e.chosen]||Ri.breathe,Di=["1 2 3","4 5 6","7 8 9 10"],Rl=["bed","box","basket"],Yr=["kite","puzzle","toy-car"],Yi=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]],qi=e=>Dr[e-1][1].toLowerCase(),Vi={id:"thermo",icon:v.thermo,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*103),d=ha[s]||ha.alarm,c=l.shuffle(Object.keys(zt).filter(h=>zt[h][1]!==d.own[1])).slice(0,2),f=l.pick(Object.keys(Ga)),p=l.shuffle(["own",...c,f]);return{target:s,w:d,kid:z.find(h=>h.id===d.kid)||z[0],level:0,calmed:0,cards:p}},say(e){return e.doing?`${pa(e)[2]}.`:e.level?`${e.level===1?"Calm, even so":`${Dr[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return n`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${g(q(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${b(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...Dr].reverse().map(([r,o,i])=>n`<button
                class="thermo-step ${a&&r<=a?"lit":""} ${a===r?"here":""}"
                style="--c:${i}"
                data-act="rate"
                data-arg="${r}"
                data-drop="level-${r}"
                aria-pressed="${a===r?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${r}</b><span>${o}</span>
              </button>`)}
        ${e.level?"":n`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?ql(e):""}
      ${e.level&&!e.doing?n`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(r=>{let[o,i]=r==="own"?e.w.own:zt[r]||Ga[r];return n`<button
                class="thermo-card ${t.wrongId===r?"nope":""} ${e.calmed&&r===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${r}"
                data-drag="${r}"
              >
                ${g(Mi(r==="own"?e.target:r,e.kid)||`<span aria-hidden="true">${o}</span>`)}<b>${i}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let r=Math.max(1,Math.min(5,Number(a)||3));return e.level=r,t.sayNow=r>=4?`${r}: ${qi(r)}. That is a big feeling. Lots of people would feel like that.`:r===1?"1: calm. Some people stay calm. Others would feel bigger.":`${r}: ${qi(r)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(Ga[a])return t.wrongId=a,t.wrongSay=`${Ga[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!zt[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${pa(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[r,o]=pa(e);return r==="pick"&&e.did===0&&(e.toy=Yr[Number(a)]||Yr[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/o)),e.did<o?(t.sayNow=r==="pick"?`The ${m(e.toy)}! Play with it.`:r==="plan"?Yi[e.did-1][1]+".":r==="count"?Di[e.did-1]:r==="search"?"Not here.":r==="breathe"?"In… and out.":"","step"):(e.calmed=1,"right")}},drop(e,t,a,r){return e.doing?r==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&r.startsWith("level-")?this.act.rate(e,t,r.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:zt[e.chosen];return`${(e.chosen==="own"?{test:"Practised! ",mistake:"All fixed! ",lose:"Good game! "}:{})[e.target]||{search:"Found it! ",draw:"A new picture! ",plan:"Now I know what comes next. "}[pa(e)[0]]||""}${t}. That helps! ${e.kid.name} feels calm again.`}};function ql(e){let[t,a,r,o]=pa(e),i=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),s=e.did,l=s>=a,d=n`<span class="th-dots" aria-label="${s} of ${a}"
    >${Array.from({length:a},(h,u)=>n`<i class="${u<s?"on":""}"></i>`)}</span
  >`,c="";t==="breathe"?c=n`<span class="th-balloon ${s?"b"+s%2:""}" aria-hidden="true"></span>`:t==="squeeze"?c=n`<span class="th-hands ${s?"s"+s%2:""}" aria-hidden="true">🤲</span>`:t==="count"?c=n`<span class="th-count">${Di.slice(0,s).join(" ")||"…"}</span>`:t==="walk"?c=n`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${s/a*70}%"
        >${g(q(e.kid,l?"happy":e.w.mood))}</span
      ><span class="th-dest">${o}</span></span
    >`:t==="search"?c=n`<span class="th-search"
      >${Rl.map((h,u)=>n`<button
            class="th-spot ${u<s?"looked":""}"
            ${u<s?"disabled":n`data-act="calm" data-drop="calm"`}
            aria-label="Look by the ${h}"
          >
            ${b(h)}${u<s?u===a-1?n`<span class="th-found">${b(e.w.pic)}</span>`:n`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?c=s?n`<span class="th-play ${l?"did":""}"
          ><span class="th-walker-still">${g(q(e.kid,l?"happy":"sad"))}</span
          ><span class="th-toy">${b(e.toy)}</span></span
        >`:n`<span class="th-search"
          >${Yr.map((h,u)=>n`<button class="th-spot" data-act="calm" data-arg="${u}" aria-label="${m(h)}">
                ${b(h)}
              </button>`)}</span
        >`:t==="draw"?c=n`<span
      class="th-paper"
      role="img"
      aria-label="${i?`${s} lines written`:`New paper, ${s} lines drawn`}"
      >${b("paper")}${g(`<svg viewBox="0 0 100 100" aria-hidden="true">${(i?[0,1,2].map(h=>`<path d="M22 ${34+h*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+h*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,s).join("")}</svg>`)}</span
    >`:t==="plan"?c=n`<span class="th-plan"
      >${Yi.map(([h,u],w)=>n`<span class="th-step ${w<s?"seen":""} ${w===s-1?"now":""}"
            >${w<s?b(h):n`<b>?</b>`}<small>${w<s?u:""}</small></span
          >`)}</span
    >`:c=n`<span class="th-once ${l?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[f,p]=e.chosen==="own"?e.w.own:zt[e.chosen];return n`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${f}</span> ${p}</p>
    <div class="th-show">${c}</div>
    ${l||t==="search"||t==="pick"&&!s?"":n`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?"Play":r}"
        >
          ${t==="pick"?"Play":r}
        </button>`}
    ${a>1?d:""}
  </div>`}var Vr={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},Fi={child:"You",adult:"Grown-up"},fa={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},Gi={id:"turns",icon:v.turns,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=fa[i]?i:"tower";return{target:s,b:fa[s],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=r=>n`<div
        class="turns-tray ${r} ${e.turn===r?"now":""}"
        data-drop="${r}"
        role="group"
        aria-label="${Fi[r]}"
      >
        <b class="turns-who">${Fi[r]}</b>
        ${e.turn===r&&e.phase!=="look"?n`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:n`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Vr).map(([o,i])=>n`<button
                class="turns-piece ${e.target}"
                style="--c:${i}"
                data-act="add"
                data-arg="${r}:${o}"
                data-drag="${r}:${o}"
                aria-label="${o} ${e.b.piece}"
                ${e.turn===r&&e.phase==="place"?"":"disabled"}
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
          ${e.pieces.map((r,o)=>n`<button
                class="turns-piece stacked ${e.target} ${r.by} ${e.phase==="look"&&o===e.pieces.length-1?"fresh":""} ${t.wrongId===String(o)?"nope":""}"
                style="--c:${Vr[r.colour]}"
                data-act="look"
                data-arg="${o}"
                aria-label="${r.colour} ${e.b.piece}, added by ${r.by==="child"?"you":"the grown-up"}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?n`<button class="big-btn go turns-pass" data-act="pass">
            ⭐ Pass the star to ${e.turn==="child"?"the grown-up":"the child"}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[r,o]=String(a).split(":");if(!(e.phase!=="place"||!Vr[o]))return r!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:r,colour:o}),e.pieces.length>=e.size?"right":r==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${o} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let r=Number(a);return r!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[r].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,r){if(a==="star")return r!==e.turn&&(r==="child"||r==="adult")?this.act.pass(e):void 0;if(r==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var Zi="#2e3a3f",Dl=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${Zi}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${Zi}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Za=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),Yl=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],Ui=e=>`${e<4?"top":"bottom"} shelf`,_i={id:"spot",icon:v.spot,make({goal:e,state:t,entry:a,round:r,seed:o}){k(t,a,e,r,o);let i=y(o+r*97),s=t.child.calm?2:Math.min(4,2+Math.min(r,2)+de(t.child)),l=i.shuffle(Yl),d=l.slice(0,Za.length),c=l.slice(Za.length),f=i.shuffle(Za.map((h,u)=>u)).slice(0,s),p=d.slice();return f.forEach((h,u)=>p[h]=u%3===1?"":c[u]),{target:String(s),left:d,right:p,diffs:f,found:[]}},say:e=>e.found.length?`${e.diffs.length-e.found.length} more!`:`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return`Look at the ${Ui(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(r,o)=>n`<div
        class="spot-pic spot-${o}"
        role="group"
        aria-label="${o==="left"?"First picture":"Second picture"}"
      >
        ${g(Dl)}
        ${Za.map(({x:i,y:s},l)=>{let d=r[l];return n`<button
            class="spot-place ${e.found.includes(l)?"circled":""} ${t.wrongId===String(l)?"nope":""}"
            style="left:${(i-44)/400*100}%;top:${(s-80)/250*100}%"
            data-act="look"
            data-arg="${l}"
            aria-label="${Ui(l)}, place ${l%4+1}: ${d?m(d):"nothing"}"
          >
            ${d?b(d):""}
          </button>`})}
      </div>`;return n`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((r,o)=>n`<span class="spot-dot ${o<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${e.found.length} of ${e.diffs.length} found</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(r=>!e.found.includes(r))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let r=Number(a);if(!(e.found.includes(r)||e.found.length===e.diffs.length))return e.diffs.includes(r)?(e.found.push(r),e.found.length===e.diffs.length?"right":(t.sayNow=`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(r),t.wrongSay="Those look the same. Look again.","wrong")}},praise:e=>`You found all ${e.diffs.length}! Careful looking.`};var Ki={id:"grid",icon:v.grid,make({goal:e,state:t,entry:a,round:r,seed:o}){k(t,a,e,r,o);let i=y(o+r*53),s=t.child.calm?3:3+Math.min(r,2)+de(t.child),l=s<=4?3:4,d=i.shuffle(Array.from({length:l*l},(c,f)=>f)).slice(0,s).sort((c,f)=>c-f);return{target:String(s),size:l,cells:d,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?"Look again. Tap Hide when you remember.":`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?"Some are in the wrong place.":"Put the stars back.",model:e=>e.phase==="recall"?"Say where they were: “top corner, middle…”. Then tap that square.":"Say where the stars are: “top corner, middle…”. Then tap Hide.",cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return n`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?n`<b>${e.cells.length} stars</b> · look carefully`:n`<b>${e.placed.length} of ${e.cells.length}</b> stars back`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="Grid">
        ${Array.from({length:t},(r,o)=>{let i=a?e.cells.includes(o):e.placed.includes(o),s=e.phase==="check"?e.placed.includes(o)&&!e.cells.includes(o)?"wrong":e.placed.includes(o)?"good":"":"";return n`<button
            class="grid-cell ${i?"on":""} ${s}"
            data-act="cell"
            data-arg="${o}"
            aria-label="Row ${Math.floor(o/e.size)+1}, square ${o%e.size+1}${i?": star":""}"
            aria-pressed="${i?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${i?g(bt(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?n`<button class="big-btn go" data-act="hide">🙈 I remember! Hide them</button>`:e.phase==="check"?n`<button class="big-btn go" data-act="lookAgain">👀 Look again</button>`:n`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>g(bt(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let r=Number(a);return e.placed.includes(r)?(e.placed=e.placed.filter(o=>o!==r),"step"):(e.placed.push(r),e.placed.length<e.cells.length?"step":e.placed.every(o=>e.cells.includes(o))?"right":(e.phase="check",t.wrongSay="Some are in the wrong place. Look again.","wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>`All ${e.cells.length} stars in the right place!`};var Xi={jungle:{name:"the jungle",things:["navigation-compass","flashlight","map","rope","water-bottle","sun-hat","camera","headlamp","shovel","banana","feather","pinecone"]},beach:{name:"the beach",things:["shell","bucket","shovel","sunglasses","beach-ball","flip-flop","sand-mold","sun-hat","kite","tiny-crab-shell","umbrella","water-bottle"]},camp:{name:"the camp",things:["lantern","sleeping-bag","pinecone","marshmallow","flashlight","kettle","map","acorn","log","mug","navigation-compass","rope"]},attic:{name:"the attic",things:["teddy-bear","clock","book","lamp","photo-album","suitcase","hat","key","candle","drum","doll","puzzle-box"]}},Vl={jungle:"leaf",beach:"rock",camp:"leaf",attic:"cloth"},Ji='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>',Fl=(e,t)=>{let a=t?' transform="scale(-1 1) translate(-60 0)"':"";return e==="rock"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`:e==="cloth"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${a} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`:`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${a} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`},es={id:"scout",icon:Ji,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=Xi[s]||Xi.camp,d=y(o+r*41),c=d.shuffle(l.things),f=c.slice(0,3),p=d.shuffle(c.slice(0,10)).map((h,u)=>({id:h,tilt:d.int(31)-15,lift:d.int(3),cover:u%3===1?d.int(2)?"l":"r":""}));return{target:s,name:l.name,cover:Vl[s]||"leaf",need:f,spread:p,found:[]}},say:e=>e.found.length?`${3-e.found.length} more to find. Look at the shapes on the list.`:`Explorer, we lost three things at ${e.name}! Find the shapes on the list and put them in the backpack.`,model(e){let t=e.need.find(a=>!e.found.includes(a));return`Find the ${m(t)}. Put it in the backpack.`},cue(e){return`[data-act="scout"][data-arg="${e.need.find(a=>!e.found.includes(a))}"]`},view(e,t){return n`<div class="scout scene-${e.target}">
      <div class="scout-scene" role="group" aria-label="Things at ${e.name}">
        ${e.spread.map(a=>n`<span class="scout-spot lift-${a.lift}" style="--tilt:${a.tilt}deg"
              >${e.found.includes(a.id)?n`<span class="scout-gone" aria-hidden="true"></span>`:n`<button
                      class="thing scout-thing ${t.wrongId===a.id?"nope":""}"
                      data-act="scout"
                      data-arg="${a.id}"
                      data-drag="${a.id}"
                      aria-label="${m(a.id)}"
                    >
                      ${b(a.id)}</button
                    >${a.cover?n`<span class="scout-over ${a.cover}"
                          >${g(Fl(e.cover,a.cover==="r"))}</span
                        >`:""}`}</span
            >`)}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="The backpack list: ${e.need.map(a=>m(a)+(e.found.includes(a)?" found":"")).join(", ")}"
      >
        <b>Backpack list</b>
        <span class="scout-list">
          ${e.need.map(a=>n`<span class="scout-need ${e.found.includes(a)?"got":""}"
                >${b(a,{cls:e.found.includes(a)?"":"shape-only"})}<i aria-hidden="true"
                  >${e.found.includes(a)?"✔":"?"}</i
                ></span
              >`)}
        </span>
        <span class="scout-bag" aria-hidden="true">${g(Ji)}</span>
      </div>
    </div>`},act:{scout(e,t,a){if(!e.found.includes(a))return e.need.includes(a)?(e.found.push(a),e.found.length===e.need.length?"right":(t.sayNow=`The ${m(a)}! Into the backpack.`,"step")):(t.wrongId=a,t.wrongSay=`The ${m(a)} is not on the list. Look at the shapes.`,"wrong")}},drop(e,t,a,r){return r==="pack"?this.act.scout(e,t,a):void 0},praise:e=>`All three found at ${e.name}. Great looking, explorer!`};var U="#2b2118",ts={raft:{name:"raft",end:"Off it sails!",steps:[{part:"log",words:"Lay the logs"},{part:"rope",words:"Tie them together",needs:"The rope needs logs to tie together."},{part:"stick",words:"Stand up the mast",needs:"The mast needs a raft that is tied together."},{part:"sail",words:"Hang the sail",needs:"The sail needs the mast to hang on."}]},treehouse:{name:"tree house",end:"The tree house is ready. Lights on!",steps:[{part:"wooden-board",words:"Put in the floor"},{part:"wall",words:"Build the walls",needs:"The walls need a floor to stand on."},{part:"toy-roof",words:"Put on the roof",needs:"The roof needs walls to sit on."},{part:"ladder",words:"Lean the ladder",needs:"Finish the house first, then lean the ladder up to it."}]},kart:{name:"go-kart",end:"Down the hill it rolls!",steps:[{part:"wooden-board",words:"Lay the base"},{part:"wheel",words:"Fix the wheels",needs:"The wheels go under the base."},{part:"seat",words:"Add the seat",needs:"The kart needs wheels before the seat."},{part:"steering-wheel",words:"Add the steering",needs:"The steering goes on last, in front of the seat."}]}},Gl=["hammer","paintbrush","bucket","kite","pillow","umbrella"],Zl=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${U}" stroke-width="3"/><path d="M30 38V8" stroke="${U}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${U}" stroke-width="3" stroke-linejoin="round"/></svg>`;function Ul(e,t,a){let r="";if(e==="raft"){r+='<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>';let o="";t===0&&(o+='<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>'),t>=1&&(o+=`<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${U}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`),t>=2&&(o+=[100,160,220].map(i=>`<path d="M${i} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${i} 110V134" stroke="${U}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")),t>=3&&(o+=`<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${U}" stroke-width="2.5"/>`),t>=4&&(o+=`<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${U}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${U}" stroke-width="2"/>`),r+=`<g class="${a?"build-go":""}">${o}</g>`}else if(e==="treehouse")r+=`<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${U}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${U}" stroke-width="3"/>`,t===0&&(r+=`<rect x="96" y="104" width="128" height="10" fill="none" stroke="${U}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(r+=`<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${U}" stroke-width="3"/>`),t>=2&&(r+=`<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${U}" stroke-width="3"/><rect x="120" y="74" width="24" height="20" fill="${a?"#ffe27a":"#9ccbe6"}" stroke="${U}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${U}" stroke-width="2.5"/>`),t>=3&&(r+=`<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${U}" stroke-width="3" stroke-linejoin="round"/>`),t>=4&&(r+=`<g stroke="${U}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`);else{r+=`<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${U}" stroke-width="2.5"/>`;let o="";t<2&&(o+=`<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${U}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${U}" stroke-width="2.5"/>`);let i="";t===0&&(i+=`<rect x="80" y="126" width="150" height="10" fill="none" stroke="${U}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(i+=`<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${U}" stroke-width="3"/>`),t>=2&&(i+=`<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${U}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${U}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`),t>=3&&(i+=`<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${U}" stroke-width="3"/>`),t>=4&&(i+=`<path d="M118 126L132 102" stroke="${U}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${U}" stroke-width="4" transform="rotate(30 134 99)"/>`),o+=`<g transform="translate(0 ${t<2?11:0})"><g class="${a?"build-roll":""}">${i}</g></g>`,o=`<g transform="rotate(4.6 160 150)">${o}</g>`,r+=o}return`<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${r}</svg>`}var as={id:"raft",icon:Zl,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=ts[s]||ts.raft,d=y(o+r*29),c=l.steps.map(p=>p.part),f=d.shuffle(Gl.filter(p=>!c.includes(p))).slice(0,2);return{target:s,name:l.name,end:l.end,steps:l.steps,tray:d.shuffle([...c,...f]),n:0}},say:e=>e.n?`Step ${e.n+1}: what does the plan say now?`:`Let’s build a ${e.name}! Follow the plan: step 1, 2, 3, 4.`,model:e=>`Step ${e.n+1}: ${e.steps[e.n].words}. Use the ${m(e.steps[e.n].part)}.`,cue:e=>{var t;return`[data-act="part"][data-arg="${(t=e.steps[e.n])==null?void 0:t.part}"]`},view(e,t){let a=e.n>=e.steps.length;return n`<div class="raft">
      <ol class="raft-plan" aria-label="The plan">
        ${e.steps.map((r,o)=>n`<li class="${o<e.n?"done":""} ${o===e.n?"now":""}">
              <b class="raft-num">${o<e.n?"✔":o+1}</b>${b(r.part)}<span>${r.words}</span>
            </li>`)}
      </ol>
      <div
        class="raft-build ${a?"finished":""}"
        data-drop="build"
        role="img"
        aria-label="The ${e.name}, ${e.n} of ${e.steps.length} steps done"
      >
        ${g(Ul(e.target,e.n,a))}
      </div>
      <div class="raft-tray" role="group" aria-label="Parts">
        ${e.tray.filter(r=>!e.steps.slice(0,e.n).some(o=>o.part===r)).map(r=>n`<button
                class="thing raft-part ${t.wrongId===r?"nope":""}"
                data-act="part"
                data-arg="${r}"
                data-drag="${r}"
                ${a?"disabled":""}
                aria-label="${m(r)}"
              >
                ${b(r)}
              </button>`)}
      </div>
    </div>`},act:{part(e,t,a){if(e.n>=e.steps.length)return;let r=e.steps[e.n];if(a!==r.part){t.wrongId=a;let o=e.steps.find(i=>i.part===a);return t.wrongSay=o?o.needs||"Not yet.":`We don’t need the ${m(a)} for the ${e.name}.`,"wrong"}return e.n++,e.n===e.steps.length?(t.sayNow=e.end,"right"):(t.sayNow=`${r.words}: done!`,"step")}},drop(e,t,a,r){return r==="build"?this.act.part(e,t,a):void 0},praise:e=>`You followed the plan and built the ${e.name}.`,linger:()=>1400};var be="#2b2118",rs={homework:{pic:"notebook",text:"I forgot my homework at home.",kind:"do",plans:[{text:"Tell my teacher and bring it tomorrow",ok:!0,pic:"backpack"},{text:"Hide under the desk all day",why:"Hiding keeps the worry. Telling helps fix it.",pic:"desk"}]},rain:{pic:"umbrella",text:"What if it rains on sports day?",kind:"float",why:"Nobody can stop the rain."},jumper:{pic:"sweater",text:"I can’t find my jumper.",kind:"do",plans:[{text:"Look in lost property",ok:!0,pic:"box"},{text:"Never look for it again",why:"Then it stays lost. Looking can fix it.",pic:"eyeglasses"}]},bus:{pic:"bus",text:"What if the bus is a bit late?",kind:"float",why:"We can’t make the bus come faster."},test:{pic:"pencil",text:"There is a spelling test tomorrow.",kind:"do",plans:[{text:"Practise my words tonight",ok:!0,pic:"notebook"},{text:"Stay awake all night worrying",why:"Worrying all night makes you tired. Practising helps.",pic:"pillow"}]},dino:{pic:"dinosaur",text:"What if a dinosaur comes to school?",kind:"float",why:"That can’t really happen, so there is nothing to do."},laces:{pic:"shoelace",text:"My shoelace keeps coming undone.",kind:"do",plans:[{text:"Ask someone to show me a double knot",ok:!0,pic:"shoe"},{text:"Never wear shoes again",why:"That would hurt your feet! Learning a knot fixes it.",pic:"sock"}]}},_l=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${be}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${be}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${be}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${be}"/><circle cx="35" cy="41" r="1.8" fill="${be}"/></svg>`,Kl=(e,t)=>{let a=e==="do"?`<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${be}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${be}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${be}" stroke-width="2"/>`,r=Array.from({length:Math.min(t,4)},(o,i)=>`<rect x="${26+i%2*22}" y="${84-Math.floor(i/2)*16}" width="18" height="12" rx="2" fill="#fff" stroke="${be}" stroke-width="2"/>`).join("");return`<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${be}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${be}" stroke-width="3"/>${r}${a}</svg>`},Xl=`<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${be}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${be}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${be}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`,os={id:"worries",icon:_l,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=rs[s]||rs.homework;i.jars||(i.jars={do:0,float:0});let d=y(o+r*31);return{target:s,...l,plans:l.plans?d.shuffle(l.plans):null,phase:"sort",puffs:0,size:3}},say(e){return e.phase==="plan"?"What could you do? Choose the plan that helps.":e.phase==="float"?"Let it float away: tap the balloon and breathe out slowly.":`“${e.text}” Can you do something about it, or let it float away?`},model(e){return e.phase==="plan"?`This plan helps: ${e.plans.find(t=>t.ok).text}.`:e.phase==="float"?"Tap the balloon. Breathe out slowly, like blowing it up into the sky.":e.kind==="do"?"You can do something about this one.":`${e.why} Let it float away.`},cue(e){return e.phase==="plan"?`[data-act="plan"][data-arg="${e.plans.findIndex(t=>t.ok)}"]`:e.phase==="float"?'[data-act="puff"]':`[data-act="jar"][data-arg="${e.kind}"]`},view(e,t,a){let r=n`<div
      class="worry-card ${e.phase!=="sort"?"sorted":""} ${t.wrongId==="card"?"nope":""}"
      ${e.phase==="sort"?n`data-drag="worry"`:""}
    >
      ${b(e.pic)}<span>${e.text}</span>
    </div>`;return n`<div class="worries phase-${e.phase}">
      <div class="worry-meter" role="img" aria-label="Worry size: ${e.size} of 3">
        <b>Worry size</b>
        <span class="worry-bars"
          >${[3,2,1].map(o=>n`<i class="${e.size>=o?"on":""}"></i>`)}</span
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
              ${g(Xl)}
            </button>`:""}
        ${r}
      </div>
      ${e.phase==="plan"?n`<div class="worry-plans" role="group" aria-label="Plans">
            ${e.plans.map((o,i)=>n`<button
                  class="worry-plan ${t.wrongId==="p"+i?"nope":""} ${t.done&&o.ok?"chosen":""}"
                  data-act="plan"
                  data-arg="${i}"
                  data-drag="plan-${i}"
                >
                  ${b(o.pic)}<span>${o.text}</span>
                </button>`)}
          </div>`:n`<div class="worry-jars">
            ${["do","float"].map(o=>n`<button
                  class="worry-jar ${t.wrongId===o?"nope":""}"
                  data-act="jar"
                  data-arg="${o}"
                  data-drop="${o}"
                  ${e.phase!=="sort"?"disabled":""}
                >
                  ${g(Kl(o,a.jars[o]))}<b
                    >${o==="do"?"I can do something":"I can’t change it: let it float away"}</b
                  >
                </button>`)}
          </div>`}
    </div>`},act:{jar(e,t,a,r){if(e.phase==="sort")return a!==e.kind?(t.wrongId=a,t.wrongSay=e.kind==="do"?"Hmm, you can do something about this one.":`${e.why} This one can float away.`,"wrong"):(r.jars[a]++,e.size=2,e.phase=e.kind==="do"?"plan":"float",t.sayNow=e.kind==="do"?"Yes, you can do something. What could you do?":"Yes. Tap the balloon and breathe out slowly.","step")},plan(e,t,a){if(e.phase!=="plan"||t.done)return;let r=e.plans[+a];if(r)return r.ok?(e.size=0,t.sayNow=`Good plan: ${r.text}.`,"right"):(t.wrongId="p"+a,t.wrongSay=r.why,"wrong")},puff(e,t){if(!(e.phase!=="float"||t.done))return e.puffs++,e.size=Math.max(0,2-e.puffs),e.puffs>=2?(t.sayNow="Whoosh. Bye-bye, worry.","right"):(t.sayNow="Breathe out slowly… once more.","step")}},drop(e,t,a,r,o){if(a==="worry"&&(r==="do"||r==="float"))return this.act.jar(e,t,r,o);if(a.startsWith("plan-"))return this.act.plan(e,t,a.slice(5));if(a==="balloon"&&r==="sky")return this.act.puff(e,t)},praise:e=>e.kind==="do"?"You made a plan. The worry got smaller.":"You let the worry float away.",linger:()=>900};var He="off",jt="mean",ua="away",is={puppy:{open:"I got a new puppy!",about:"my puppy",one:[["Wow! What’s its name?"],["I like pizza.",He],["Puppies are boring.",jt]],reply:"Biscuit! He chews my socks.",two:[["Ha! Can I meet him one day?"],["Look at my shoes.",He],["(walks away)",ua]]},seaside:{open:"We went to the seaside!",about:"the seaside",one:[["Cool! Did you swim in the sea?"],["My pencil is blue.",He],["The seaside is silly.",jt]],reply:"Yes! The water was so cold!",two:[["Brrr! Did you find any shells?"],["I’m hungry.",He],["(starts reading a book)",ua]]},match:{open:"We won our football match!",about:"football",one:[["Well done! Did you score?"],["I have a cat.",He],["Football is silly.",jt]],reply:"I scored one goal!",two:[["Wow! Can I play with you at break?"],["Do you like trains?",He],["(turns away)",ua]]},dragon:{open:"I drew a dragon!",about:"my dragon",one:[["Can I see it?"],["It’s Tuesday.",He],["Dragons aren’t real, so it’s bad.",jt]],reply:"Here it is! It breathes fire.",two:[["It’s awesome! Shall we draw one together?"],["What’s for lunch?",He],["(grabs the paper)",ua]]},tooth:{open:"My tooth fell out!",about:"my tooth",one:[["Whoa! Did it hurt?"],["I like swings.",He],["Ew, gross!",jt]],reply:"No, it was wobbly for ages.",two:[["Will you put it under your pillow?"],["My dad has a car.",He],["(walks off)",ua]]}},Jl='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>';function ss(e,t){return e===He?{mood:"surprised",text:`Um… I was talking about ${t}.`}:e===jt?{mood:"sad",text:"Oh. That makes me sad."}:{mood:"sad",text:"Hey, where are you going?"}}var ns={id:"comic",icon:Jl,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=is[s]||is.puppy,d=y(o+r*23),c=z.filter(h=>h.id!=="leo"),f=c[(o+r)%c.length],p=h=>d.shuffle(h.map(([u,w],$)=>({text:u,kind:w||"ok",i:$})));return{target:s,...l,friend:f.id,one:p(l.one),two:p(l.two),beat:0,said:[],oops:null}},say(e){let t=z.find(a=>a.id===e.friend).name;return e.beat===0?`${t} says: “${e.open}” Help Leo answer. Which bubble keeps the chat going?`:`${t} says: “${e.reply}” What could Leo say next?`},model:e=>`This one stays on the topic: “${(e.beat?e.two:e.one).find(t=>t.kind==="ok").text}”`,cue:e=>`[data-act="bubble"][data-arg="${(e.beat?e.two:e.one).find(t=>t.kind==="ok").i}"]`,view(e,t){let a=z.find(h=>h.id==="leo"),r=z.find(h=>h.id===e.friend),o=e.beat?e.two:e.one,i=()=>n`<span class="comic-bubble me empty" data-drop="say" aria-label="Leo’s empty speech bubble"
        >…</span
      >`,s=(h,u,w,$="")=>n`<div class="comic-panel ${$}">
        ${w}<span class="comic-kid">${g(q(h,u))}</span>
      </div>`,l=h=>n`<span class="comic-bubble">${h}</span>`,d=h=>n`<span class="comic-bubble me">${h}</span>`,c=e.oops?ss(e.oops,e.about):null,f=e.beat===0&&c?s(r,c.mood,l(c.text),"oops"):e.beat>=1?s(r,"happy",l(e.reply)):s(r,"happy",n`<span class="comic-bubble wait">?</span>`,"later"),p=e.beat===0?s(a,"happy",n`<span class="comic-bubble wait">?</span>`,"later"):e.said[1]?s(a,"happy",d(e.said[1]),"said"):s(a,"happy",i(),"turn");return n`<div class="comic">
      <div class="comic-strip" role="group" aria-label="The comic">
        ${s(r,"happy",l(e.open))}
        ${e.said[0]?s(a,"happy",d(e.said[0]),"said"):s(a,"happy",i(),"turn")} ${f}
        ${p}
        ${e.beat===1&&c?n`<p class="comic-oops" role="status">${r.name}: “${c.text}”</p>`:""}
      </div>
      <div class="comic-options" role="group" aria-label="Speech bubbles for Leo">
        ${t.done?"":o.map(h=>n`<button
                  class="comic-option ${t.wrongId==="o"+h.i?"nope":""}"
                  data-act="bubble"
                  data-arg="${h.i}"
                  data-drag="o${h.i}"
                >
                  ${h.text}
                </button>`)}
      </div>
    </div>`},act:{bubble(e,t,a){if(t.done)return;let r=(e.beat?e.two:e.one).find(o=>o.i===+a);if(r)return r.kind!=="ok"?(e.oops=r.kind,t.wrongId="o"+r.i,t.wrongSay=ss(r.kind,e.about).text+" Try another bubble.","wrong"):(e.oops=null,e.said[e.beat]=r.text,e.beat++,e.beat===2?"right":(t.sayNow=e.reply,"step"))}},drop(e,t,a,r){return r==="say"&&a[0]==="o"?this.act.bubble(e,t,a.slice(1)):void 0},praise:()=>"You kept the chat going. Your friend had fun talking!"};var je="#2b2118",At={apple:{one:"apple",many:"apples",colours:["red","green"]},ball:{one:"ball",many:"balls",colours:["yellow","blue"]},gift:{one:"present",many:"presents",colours:["purple","orange"]}},ed={red:"#e0483b",green:"#79b84a",yellow:"#f4c430",blue:"#3f86d6",purple:"#9061c2",orange:"#f08a2c"},It=["","one","two","three"],ls=["n","size","colour"],td=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${je}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${je}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${je}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${je}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${je}" stroke-width="2.5"/></svg>`;function ds(e,t,a,r,o){let i=t==="big",s=ed[a];if(e==="apple"){let d=i?15:9;return`<circle cx="${r}" cy="${o-d}" r="${d}" fill="${s}" stroke="${je}" stroke-width="2.5"/><path d="M${r} ${o-2*d}V${o-2*d-6}" stroke="#6b4423" stroke-width="3"/><path d="M${r} ${o-2*d-3}Q${r+7} ${o-2*d-9} ${r+9} ${o-2*d-3}Z" fill="#5a9a3a"/>`}if(e==="ball"){let d=i?15:9;return`<circle cx="${r}" cy="${o-d}" r="${d}" fill="${s}" stroke="${je}" stroke-width="2.5"/><path d="M${r-d} ${o-d}Q${r} ${o-d+d/2} ${r+d} ${o-d}" fill="none" stroke="#fff" stroke-width="2.5"/>`}let l=i?28:18;return`<rect x="${r-l/2}" y="${o-l}" width="${l}" height="${l}" fill="${s}" stroke="${je}" stroke-width="2.5"/><path d="M${r} ${o-l}V${o}M${r-l/2} ${o-l/2}H${r+l/2}" stroke="#fff" stroke-width="3"/>`}var cs=(e,t,a,r,o,i)=>{let s=t==="big"?34:24;return Array.from({length:r},(l,d)=>ds(e,t,a,o+(d-(r-1)/2)*s,i)).join("")};function ad(e,t){let a=At[e.thing],r=["big","small"].flatMap((s,l)=>a.colours.map((d,c)=>ds(e.thing,s,d,44+(l*2+c)*32,58))).join(""),o=se({mood:e.puzzled?"ok":"happy"}).replace('<svg viewBox="0 0 140 200"','<svg x="104" y="60" width="98" height="140" viewBox="0 0 140 200"'),i=t?cs(e.thing,t.size,t.colour,t.n,160,150):"";return`<svg viewBox="0 0 320 210" class="stall-art" aria-hidden="true"><rect x="-400" width="1120" height="210" fill="#fbecc8"/><path d="M0 22L18 0H302L320 22Z" fill="#e2675b" stroke="${je}" stroke-width="3"/><path d="M0 22Q20 34 40 22T80 22T120 22T160 22T200 22T240 22T280 22T320 22" fill="#fff" stroke="${je}" stroke-width="2.5"/><rect x="20" y="58" width="134" height="7" fill="#a86f3c" stroke="${je}" stroke-width="2"/>${r}${o}<rect x="10" y="150" width="300" height="60" fill="#c8935a" stroke="${je}" stroke-width="3"/><path d="M10 162H310" stroke="#a86f3c" stroke-width="3"/>${i}</svg>`}var ps={id:"stall",icon:td,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=At[s]?s:"apple",d=y(o+r*37),c={n:r?1+d.int(3):1,size:d.pick(["big","small"]),colour:d.pick(At[l].colours)},f=d.shuffle([...r?[1,2,3].map(p=>({kind:"n",v:p,w:It[p]})):[],...["big","small"].map(p=>({kind:"size",v:p,w:p})),...At[l].colours.map(p=>({kind:"colour",v:p,w:p}))]);return{target:s,thing:l,want:c,kinds:r?ls:ls.slice(1),tiles:f,put:{},given:null,puzzled:!1}},say:e=>e.given?"Is that what you wanted? Change the words and ask again.":"Look at the bubble: what do you want? Put the words in the gaps, then ask Teddy.",model(e){let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`Put “${t==="n"?It[e.want.n]:e.want[t]}” in the gap.`:"Now ask Teddy: tap Teddy."},cue(e){let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`[data-act="tile"][data-arg="${t}:${e.want[t]}"]`:'[data-act="ask"]'},view(e,t){let a=At[e.thing],r=e.put.n??(e.kinds.includes("n")?2:1),o=i=>e.put[i]!==void 0?n`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${i}"
            data-drop="slot-${i}"
            aria-label="${i==="n"?It[e.put[i]]:e.put[i]}: tap to take it out"
          >
            ${i==="n"?It[e.put[i]]:e.put[i]}
          </button>`:n`<span class="stall-slot" data-drop="slot-${i}" aria-label="An empty gap">?</span>`;return n`<div class="stall">
      <div
        class="stall-want"
        role="img"
        aria-label="I want ${It[e.want.n]} ${e.want.size} ${e.want.colour} ${e.want.n>1?a.many:a.one}"
      >
        <b>I want…</b>
        ${g(`<svg viewBox="0 4 120 52" aria-hidden="true">${cs(e.thing,e.want.size,e.want.colour,e.want.n,60,52)}</svg>`)}
      </div>
      <button class="stall-scene ${t.wrongId==="ask"?"nope":""}" data-act="ask" aria-label="Ask Teddy">
        ${g(ad(e,e.given))}
      </button>
      <p class="stall-sentence">Can I have ${e.kinds.map(i=>o(i))} ${r>1?a.many:a.one}, please?</p>
      <div class="stall-tiles" role="group" aria-label="Word tiles">
        ${e.tiles.filter(i=>e.put[i.kind]!==i.v).map(i=>n`<button
                class="stall-tile k-${i.kind}"
                data-act="tile"
                data-arg="${i.kind}:${i.v}"
                data-drag="${i.kind}:${i.v}"
              >
                ${i.w}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){if(t.done)return;let[r,o]=a.split(":");return e.put[r]=r==="n"?+o:o,e.given=null,e.puzzled=!1,"step"},clear(e,t,a){if(!t.done)return delete e.put[a],e.given=null,"step"},ask(e,t){if(t.done)return;let a=e.kinds.find(s=>e.put[s]===void 0);if(a)return e.puzzled=!0,e.given=null,t.wrongId="ask",t.wrongSay=a==="n"?"Teddy asks: “How many?”":a==="size"?"Teddy asks: “Big or small?”":"Teddy asks: “Which colour?”","wrong";let r=At[e.thing];e.given={n:e.put.n||1,size:e.put.size,colour:e.put.colour},e.puzzled=!1;let o=e.kinds.every(s=>e.put[s]===e.want[s]),i=`${It[e.given.n]} ${e.given.size} ${e.given.colour} ${e.given.n>1?r.many:r.one}`;return o?(t.sayNow=`Here you are: ${i}.`,"right"):(t.wrongId="ask",t.wrongSay=`Teddy gives you ${i}. Is that what you wanted?`,"wrong")}},drop(e,t,a,r){if(r.startsWith("slot-")&&a.includes(":")){let[o]=a.split(":");return r!=="slot-"+o&&(t.wrongId=null,t.sayNow=o==="n"?"That is a number word. It goes in the number gap.":o==="size"?"That word tells the size.":"That word tells the colour."),this.act.tile(e,t,a)}},praise:()=>"You asked clearly, so Teddy brought just what you wanted!"};var at="#2b2118",Ua=[1,2,5,10],rd=["kite","toy-car","book","teddy-bear","drum","toy-train","ball","toy-boat"],od=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${at}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${at}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${at}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${at}">2</text></svg>`,hs=e=>{let t={1:15,2:17,5:20,10:23}[e],a=e>=5?"#f4c430":"#d9dde0",r=e>=5?"#c79a10":"#9aa3a8";return`<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${e}"><circle cx="25" cy="25" r="${t}" fill="${a}" stroke="${at}" stroke-width="2.5"/><circle cx="25" cy="25" r="${t-4}" fill="none" stroke="${r}" stroke-width="2"/><text x="25" y="${25+t*.38}" font-size="${t*1.05}" font-weight="900" text-anchor="middle" fill="${at}">${e}</text></svg>`},ga=e=>e.reduce((t,a)=>t+a,0),fs={id:"coins",icon:od,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*43);return i.toys||(i.toys=l.shuffle(rd)),{target:s,price:+s||12,toy:i.toys[r%i.toys.length],tray:[],sold:!1}},say:e=>e.tray.length?`The tray has ${ga(e.tray)}. The ${m(e.toy)} costs ${e.price}.`:`The ${m(e.toy)} costs ${e.price}. Put coins in the tray to make ${e.price}, then tap the till.`,model(e){let t=ga(e.tray);if(t>e.price)return"That is too much. Take a coin back out of the tray.";if(t===e.price)return"That is just right. Tap the till to pay.";let a=[...Ua].reverse().find(r=>r<=e.price-t);return`You have ${t}. Add a ${a} coin to make ${t+a}.`},cue(e){let t=ga(e.tray);return t>e.price?'[data-act="back"]':t===e.price?'[data-act="pay"]':`[data-act="coin"][data-arg="${[...Ua].reverse().find(r=>r<=e.price-t)}"]`},view(e,t){let a=ga(e.tray);return n`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${e.sold?"sold":""}">
          ${b(e.toy)}
          <span class="price-tag" aria-label="Price ${e.price}">${e.price}</span>
        </div>
        <button
          class="coins-till ${t.wrongId==="pay"?"nope":""}"
          data-act="pay"
          data-drop="till"
          aria-label="The till: tap to pay ${a}"
        >
          ${g(`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="34" width="100" height="52" rx="6" fill="#e2675b" stroke="${at}" stroke-width="3"/><rect x="24" y="8" width="72" height="30" rx="4" fill="#2b3a44" stroke="${at}" stroke-width="3"/><text x="60" y="30" font-size="20" font-weight="900" fill="#7ef0b8" text-anchor="middle">${e.sold?"✔":a}</text><rect x="30" y="50" width="60" height="8" rx="3" fill="#fbd3c4"/><rect x="30" y="64" width="60" height="8" rx="3" fill="#fbd3c4"/></svg>`)}
          <b>Pay</b>
        </button>
      </div>
      <div class="coins-tray" data-drop="tray-zone" aria-label="The tray: ${a}">
        <b>Tray: ${a}</b>
        <span class="coins-in">
          ${e.tray.length?e.tray.map((r,o)=>n`<button
                    class="coin-btn in"
                    data-act="back"
                    data-arg="${o}"
                    aria-label="${r} coin in the tray: tap to take it back"
                  >
                    ${g(hs(r))}
                  </button>`):n`<i class="coins-empty">empty</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="Purse">
        ${Ua.map(r=>n`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${r}"
              data-drag="${r}"
              aria-label="${r} coin"
              ${e.sold?"disabled":""}
            >
              ${g(hs(r))}
            </button>`)}
      </div>
    </div>`},act:{coin(e,t,a){if(!e.sold)return e.tray.push(+a),"step"},back(e,t,a){if(!e.sold)return e.tray.splice(a===void 0||a===""?e.tray.length-1:+a,1),"step"},pay(e,t){if(e.sold)return;let a=ga(e.tray);return a!==e.price?(t.wrongId="pay",t.wrongSay=a<e.price?`${a} is not enough. The ${m(e.toy)} costs ${e.price}.`:`${a} is too much, and there is no change today. Take a coin back.`,"wrong"):(e.sold=!0,t.sayNow=`${e.price}, just right. The ${m(e.toy)} is yours!`,"right")}},drop(e,t,a,r){if(r==="tray-zone")return Ua.includes(+a)?this.act.coin(e,t,a):void 0},praise:e=>`You paid exactly ${e.price}.`};var fe="#2b2118",_a=5,Ka=4,Nt={between:"between the two rocks",left:"just to the left of the hut",right:"just to the right of the palm tree",above:"just above the lake",below:"just below the hut"},id=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${fe}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`,sd={hut:`<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${fe}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${fe}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${fe}" stroke-width="2.5"/>`,palm:`<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${fe}" stroke-width="2.5" stroke-linejoin="round"/>`,lake:`<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${fe}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,rock:`<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${fe}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`},nd={hut:"the hut",palm:"the palm tree",lake:"the lake",rock:"a rock"},ld=`<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${fe}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`,dd=`<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${fe}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${fe}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${fe}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`,Fr=`<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${fe}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${fe}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${fe}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${fe}"/><circle cx="35" cy="21" r="1.5" fill="${fe}"/></svg>`;function cd(e,t){for(let a=0;a<200;a++){let r=t.int(_a),o=t.int(Ka),i={},s=(p,h,u)=>{if(h<0||u<0||h>=_a||u>=Ka)return!1;let w=h+","+u;return i[w]||w===r+","+o?!1:(i[w]=p,!0)},l=!0;if(e==="between"&&(l=s("rock",r-1,o)&&s("rock",r+1,o)),e==="left"&&(l=s("hut",r+1,o)),e==="right"&&(l=s("palm",r-1,o)),e==="above"&&(l=s("lake",r,o+1)),e==="below"&&(l=s("hut",r,o-1)),!l)continue;let d=["hut","palm","lake","rock","rock"];for(let p of Object.values(i))d.splice(d.indexOf(p),1);let c=0;for(;d.length&&c++<200;)s(d[0],t.int(_a),t.int(Ka))&&d.shift();if(d.length)continue;let f=!i["0,0"]&&r+","+o!="0,0"?0:!i["0,3"]&&r+","+o!="0,3"?3:-1;if(!(f<0))return{place:i,treasure:r+","+o,me:"0,"+f}}return{place:{"0,1":"rock","2,1":"rock","3,0":"hut","4,3":"palm","2,3":"lake"},treasure:"1,1",me:"0,0",clue:"between"}}var us={id:"map",icon:id,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*53),d=cd(Nt[s]?s:"between",l);return{target:d.clue||s,...d,dug:[]}},say:e=>`The treasure is ${Nt[e.target]}. Send the explorer there to dig.`,model:e=>`Look: the treasure is ${Nt[e.target]}. Dig on the glowing square.`,cue:e=>`[data-act="dig"][data-arg="${e.treasure}"]`,view(e,t){let a=[];for(let r=0;r<Ka;r++)for(let o=0;o<_a;o++){let i=o+","+r,s=e.place[i],l=e.dug.includes(i),d=t.done&&i===e.treasure,c=s?sd[s]:d?dd:l?ld:"",f=s?nd[s]:d?"the treasure":l?"a hole, just sand":"sand";a.push(s?n`<span class="map-cell land" role="img" aria-label="${f}"
                >${g(`<svg viewBox="0 0 64 64" aria-hidden="true">${c}</svg>`)}</span
              >`:n`<button
                class="map-cell ${l?"dug":""} ${d?"found":""} ${t.wrongId===i?"nope":""}"
                data-act="dig"
                data-arg="${i}"
                data-drop="${i}"
                aria-label="Row ${r+1}, square ${o+1}: ${f}"
              >
                ${c?g(`<svg viewBox="0 0 64 64" aria-hidden="true">${c}</svg>`):""}
                ${e.me===i?n`<span class="map-me" data-drag="me">${g(Fr)}</span>`:""}
              </button>`)}return n`<div class="map">
      <p class="map-clue"><b>Clue:</b> The treasure is ${Nt[e.target]}.</p>
      <div class="map-grid" role="group" aria-label="The island map">${a}</div>
    </div>`},act:{dig(e,t,a){if(!(t.done||e.place[a]||e.dug.includes(a)))return e.me=a,a!==e.treasure?(e.dug.push(a),t.wrongId=a,t.wrongSay=`Just sand! Remember: ${Nt[e.target]}.`,"wrong"):(t.sayNow="Treasure!","right")}},drop(e,t,a,r){return a==="me"?this.act.dig(e,t,r):void 0},praise:e=>`You found it, ${Nt[e.target]}!`};var ma="#2b2118",gs={ship:["sh","i","p"],shell:["sh","e","ll"],chest:["ch","e","s","t"],chips:["ch","i","p","s"],flag:["f","l","a","g"],drum:["d","r","u","m"],tent:["t","e","n","t"],swing:["s","w","i","ng"],duck:["d","u","ck"],clock:["c","l","o","ck"],brick:["b","r","i","ck"],sled:["s","l","e","d"],bench:["b","e","n","ch"],sock:["s","o","ck"]},pd=["sh","ch","ck","th","a","e","i","o","u","b","d","m","n","p","s","t","r","l"],hd=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${ma}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${ma}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${ma}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${ma}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${ma}">i</text></svg>`,ms={id:"bridge",icon:hd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=gs[s]||gs.ship,d=y(o+r*59),c=d.shuffle(pd.filter(p=>!l.includes(p))).slice(0,2),f=d.shuffle([...l,...c]).map((p,h)=>({s:p,i:h}));return{target:s,sounds:l,stones:f,put:l.map(()=>null),splash:null}},say(e){return e.put.findIndex(a=>a===null)<=0?`Build the word “${e.target}”. Say it slowly. Which sound comes first?`:`“${e.target}”: which sound comes next?`},model(e){let t=e.put.findIndex(a=>a===null);return`“${e.target}”: ${e.sounds.join(" … ")}. Next the letters “${e.sounds[t]}”.`},cue(e){let t=e.put.findIndex(r=>r===null),a=e.stones.find(r=>r.s===e.sounds[t]&&!e.put.includes(r.i));return a?`[data-act="stone"][data-arg="${a.i}"]`:""},view(e,t){let a=e.put.every(r=>r!==null);return n`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="Hear the word ${e.target}">
        ${b(e.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${a?"crossed":""}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="The bridge">
          ${e.sounds.map((r,o)=>e.put[o]!==null?n`<span class="bridge-plank full" aria-label="${r}">${r}</span>`:n`<span class="bridge-plank" data-drop="gap-${o}" aria-label="An empty gap">?</span>`)}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${g(Fr)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="Letter stones">
        ${e.stones.filter(r=>!e.put.includes(r.i)).map(r=>n`<button
                class="bridge-stone ${t.wrongId==="st"+r.i?"nope splash":""}"
                data-act="stone"
                data-arg="${r.i}"
                data-drag="st${r.i}"
                aria-label="Letters ${r.s.split("").join(" ")}"
              >
                ${r.s}
              </button>`)}
      </div>
    </div>`},act:{hear:()=>"say",stone(e,t,a,r,o,i){let s=e.stones.find(d=>d.i===+a);if(!s||e.put.includes(s.i))return;let l=i??e.put.findIndex(d=>d===null);if(!(l<0||e.put[l]!==null))return e.sounds[l]!==s.s?(t.wrongId="st"+s.i,t.wrongSay=`Splash! “${s.s}” does not fit there. Say “${e.target}” slowly.`,"wrong"):(e.put[l]=s.i,e.put.every(d=>d!==null)?(t.sayNow=`${e.sounds.join(", ")}: ${e.target}!`,"right"):"step")}},drop(e,t,a,r,o,i){if(a.startsWith("st")&&r.startsWith("gap-"))return this.act.stone(e,t,a.slice(2),o,i,+r.slice(4))},praise:e=>`The bridge is whole: ${e.target}. Across we go!`,linger:()=>1500};var Gr={teal:"#2ec4b6",amber:"#ffb347",pink:"#ff6fa5"},bs=["triangle","circle","square","diamond"],ws={"amber-triangle-up":["amber","triangle","up"],"teal-circle":["teal","circle",""],"pink-diamond":["pink","diamond",""],"teal-triangle-down":["teal","triangle","down"],"amber-square":["amber","square",""],"pink-triangle-up":["pink","triangle","up"]},fd=([e,t,a])=>`${e} ${t}s${a?` pointing ${a}`:""}`,ud='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>',gd=(e,t,a)=>{let r=Gr[t];return`<svg viewBox="0 0 40 40" aria-hidden="true">${e==="circle"?`<circle cx="20" cy="20" r="12" fill="${r}"/>`:e==="square"?`<rect x="9" y="9" width="22" height="22" rx="2" fill="${r}"/>`:e==="diamond"?`<path d="M20 6L34 20L20 34L6 20Z" fill="${r}"/>`:a==="up"?`<path d="M20 7L33 31H7Z" fill="${r}"/>`:`<path d="M20 33L33 9H7Z" fill="${r}"/>`}</svg>`},xs=(e,[t,a,r])=>e.c===t&&e.s===a&&(!r||e.d===r),ys={id:"scanner",icon:ud,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=ws[s]||ws["teal-circle"],d=y(o+r*61),c=[],f=4+d.int(3);for(let h=0;h<f;h++)c.push({c:l[0],s:l[1],d:l[2]||d.pick(["up","down"])});for(;c.length<24;){let u=c.length<f+10?{c:d.int(2)?l[0]:d.pick(Object.keys(Gr)),s:d.int(2)?l[1]:d.pick(bs),d:d.pick(["up","down"])}:{c:d.pick(Object.keys(Gr)),s:d.pick(bs),d:d.pick(["up","down"])};xs(u,l)||c.push(u)}let p=d.shuffle(c).map((h,u)=>({...h,i:u,yes:xs(h,l)}));return{target:s,rule:l,words:fd(l),list:p,tags:[],checked:!1}},say:e=>e.checked?"Check failed. Fix the flashing signals, then run the check again.":`Mission: tag every ${e.words}. Then run the check.`,model(e){let t=e.list.find(r=>r.yes&&!e.tags.includes(r.i));return e.list.find(r=>!r.yes&&e.tags.includes(r.i))?"That glowing tag does not fit the rule. Tap it to remove the tag.":t?`This one is a ${e.words.replace(/s( |$)/,"$1")}. Tag it.`:"All tagged. Run the check."},cue(e){let t=e.list.find(o=>!o.yes&&e.tags.includes(o.i)),a=e.list.find(o=>o.yes&&!e.tags.includes(o.i)),r=t||a;return r?`[data-act="tag"][data-arg="${r.i}"]`:'[data-act="check"]'},view(e,t){return n`<div class="scanner">
      <div class="lab-brief"><span class="lab-chip">Rule</span> Tag every <b>${e.words}</b></div>
      <div class="scan-grid" role="group" aria-label="Signals">
        ${e.list.map(a=>{let r=e.tags.includes(a.i),o=e.checked&&(a.yes&&!r||!a.yes&&r);return n`<button
            class="scan-sig ${r?"tagged":""} ${o?"flag":""} ${t.done&&a.yes?"ok":""}"
            data-act="tag"
            data-arg="${a.i}"
            aria-pressed="${r?"true":"false"}"
            aria-label="${a.c} ${a.s}${a.s==="triangle"?" pointing "+a.d:""}"
          >
            ${g(gd(a.s,a.c,a.d))}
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
    </div>`},act:{tag(e,t,a){if(t.done)return;let r=+a;return e.tags=e.tags.includes(r)?e.tags.filter(o=>o!==r):[...e.tags,r],"step"},check(e,t){if(t.done)return;let a=e.list.filter(o=>o.yes&&!e.tags.includes(o.i)).length,r=e.list.filter(o=>!o.yes&&e.tags.includes(o.i)).length;return a||r?(e.checked=!0,t.wrongId="check",t.wrongSay=[a?`${a} missed`:"",r?`${r} wrong tag${r>1?"s":""}`:""].filter(Boolean).join(", ")+".","wrong"):(t.sayNow=`Scan complete: all ${e.tags.length} found.`,"right")}},drop(){},praise:()=>"Clean scan. You kept the rule in mind and checked your work."};var Qe=["3:00","3:30","4:00","4:30","5:00","5:30","6:00","6:30"],md=e=>e<Qe.length?Qe[e]:"7:00",ks={football:{fixed:[{name:"Football practice",start:2,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"snack",name:"Snack",len:1,before:2,rule:"before football"},{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"shower",name:"Shower",len:1,after:4,rule:"after football"},{id:"pack",name:"Pack bag for tomorrow",len:1,rule:"any time"}]},swim:{fixed:[{name:"Swimming lesson",start:1,len:2},{name:"Grandma visits",start:5,len:2}],tasks:[{id:"snack",name:"Snack",len:1,before:1,rule:"before swimming"},{id:"homework",name:"Homework",len:2,before:5,rule:"before Grandma comes"},{id:"read",name:"Read a chapter",len:1,after:7,rule:"after Grandma leaves"}]},party:{fixed:[{name:"Birthday party",start:3,len:3}],tasks:[{id:"wrap",name:"Wrap the present",len:1,before:3,rule:"before the party"},{id:"card",name:"Make a card",len:1,before:3,rule:"before the party"},{id:"homework",name:"Homework",len:2,rule:"any time"},{id:"tidy",name:"Tidy room",len:1,rule:"any time"}]},library:{fixed:[{name:"Library",start:0,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"dog",name:"Walk the dog",len:1,before:6,rule:"before dinner (before dark)"},{id:"piano",name:"Piano practice",len:1,rule:"any time"},{id:"book",name:"Read the new library book",len:1,after:2,rule:"after the library"}]}},bd='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>',$s=(e,t)=>`${t.name}, ${Qe[t.start]} to ${md(t.start+t.len)}`;function Ts(e,t,a){if(a+t.len>Qe.length)return`${t.name} takes ${t.len*30} minutes: it would go past 7:00.`;for(let r=a;r<a+t.len;r++){let o=[...e.fixed,...Object.values(e.placed)].find(i=>r>=i.start&&r<i.start+i.len);if(o)return`${t.name} takes ${t.len*30} minutes and would bump into ${o.name}.`}return t.before!==void 0&&a+t.len>t.before?`${t.name} has to be ${t.rule}.`:t.after!==void 0&&a<t.after?`${t.name} has to be ${t.rule}.`:""}function Ss(e,t=!0){let a=t?{...e.placed}:{},r=e.tasks.filter(s=>!a[s.id]),o=(s,l)=>{if(!l.length)return s;let[d,...c]=l,f={...e,placed:s};for(let p=0;p<Qe.length;p++)if(!Ts(f,d,p)){let h=o({...s,[d.id]:{id:d.id,name:d.name,start:p,len:d.len}},c);if(h)return h}return null},i=o(a,r)||(t?Ss(e,!1):null);return i&&Object.fromEntries(Object.values(i).map(s=>[s.id,s.start]))}function vs(e){let t=Ss(e)||{},a=Object.values(e.placed).find(o=>t[o.id]!==o.start);if(a)return{unplan:a.id};let r=e.tasks.find(o=>!e.placed[o.id]&&o.id===e.sel)||e.tasks.find(o=>!e.placed[o.id]);return r?{task:r,at:t[r.id]}:{}}var Ms={id:"planner",icon:bd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=ks[s]||ks.football,d=y(o+r*71);return{target:s,fixed:l.fixed,tasks:d.shuffle(l.tasks),placed:{},sel:null}},say(e){let t=e.tasks.filter(a=>!e.placed[a.id]).length;return e.sel?`${e.tasks.find(a=>a.id===e.sel).name}: now tap a start time.`:t===e.tasks.length?"Plan the afternoon. Pick a task, then a start time. Check each task’s rule.":`${t} task${t>1?"s":""} left to plan.`},model(e){let t=vs(e);return t.unplan?`Move ${e.placed[t.unplan].name}: it takes the time another task needs. Tap it.`:t.task?`${t.task.name} can start at ${Qe[t.at]}.`:"Every task fits."},cue(e){let t=vs(e);return t.unplan?`[data-act="unplan"][data-arg="${t.unplan}"]`:t.task?e.sel!==t.task.id?`[data-act="pick"][data-arg="${t.task.id}"]`:`[data-act="slot"][data-arg="${t.at}"]`:""},view(e,t){let a=[];for(let r=0;r<Qe.length;r++){let o=e.fixed.find(l=>l.start===r),i=Object.values(e.placed).find(l=>l.start===r),s=[...e.fixed,...Object.values(e.placed)].some(l=>r>l.start&&r<l.start+l.len);a.push(n`<span class="plan-time" style="grid-row:${r+1}">${Qe[r]}</span>`),o?a.push(n`<span
            class="plan-block fixed"
            style="grid-row:${r+1} / span ${o.len}"
            aria-label="${$s(e,o)}"
            >${o.name}</span
          >`):i?a.push(n`<button
            class="plan-block mine"
            style="grid-row:${r+1} / span ${i.len}"
            data-act="unplan"
            data-arg="${i.id}"
            ${t.done?"disabled":""}
            aria-label="${$s(e,i)}: tap to move it"
          >
            ${i.name}
          </button>`):s||a.push(n`<button
            class="plan-slot ${e.sel?"ready":""} ${t.wrongId==="slot"+r?"nope":""}"
            style="grid-row:${r+1}"
            data-act="slot"
            data-arg="${r}"
            data-drop="slot-${r}"
            aria-label="Free at ${Qe[r]}"
          >
            ${e.sel?"Start here":""}
          </button>`)}return n`<div class="planner ${t.done?"run":""}">
      <div class="plan-day" role="group" aria-label="The afternoon">
        ${a}<span class="plan-end">7:00</span>
      </div>
      <div class="plan-tray" role="group" aria-label="Tasks to plan">
        ${e.tasks.filter(r=>!e.placed[r.id]).map(r=>n`<button
                class="plan-card len-${r.len} ${e.sel===r.id?"sel":""}"
                data-act="pick"
                data-arg="${r.id}"
                data-drag="${r.id}"
                aria-pressed="${e.sel===r.id?"true":"false"}"
              >
                <b>${r.name}</b><span>${r.len*30} min · ${r.rule}</span>
              </button>`)}
        ${t.done?n`<p class="plan-done">✔ Every task fits.</p>`:""}
      </div>
    </div>`},act:{pick(e,t,a){if(!t.done)return e.sel=e.sel===a?null:a,"step"},unplan(e,t,a){if(!(t.done||!e.placed[a]))return delete e.placed[a],e.sel=a,"step"},slot(e,t,a,r,o,i){if(t.done)return;let s=e.tasks.find(d=>d.id===(i||e.sel));if(!s)return t.sayNow="First pick a task card.","step";let l=Ts(e,s,+a);return l?(t.wrongId="slot"+a,t.wrongSay=l,"wrong"):(e.placed[s.id]={id:s.id,name:s.name,start:+a,len:s.len},e.sel=null,e.tasks.every(d=>e.placed[d.id])?(t.sayNow="Every task fits. Here is your afternoon!","right"):(t.sayNow=`${s.name} at ${Qe[+a]}.`,"step"))}},drop(e,t,a,r,o,i){if(r.startsWith("slot-"))return this.act.slot(e,t,r.slice(5),o,i,a)},praise:()=>"A plan that works: every task fits its time and its rule.",linger:()=>1600};var Ls={wave:{what:"Your friend Maya walked past you and didn’t wave back.",hot:"Maya doesn’t like me any more.",yes:["She didn’t wave this morning."],no:["She was carrying a huge pile of books.","She sat with me at lunch yesterday.","She wasn’t wearing her glasses."],calm:"Maya might not have seen me. I can say hi at break.",hotter:["Nobody will ever like me.","Everyone in the world loves me, always."]},quiz:{what:"You got 6 out of 10 in a maths quiz.",hot:"I’m useless at maths.",yes:["I got 4 questions wrong."],no:["I got 6 questions right.","Last week I got 5, so I’m improving.","The quiz had new work we only started yesterday."],calm:"I got more right than wrong, and I’m improving. I’ll practise the new work.",hotter:["I’ll never get anything right.","I’m the best at maths in the whole world."]},team:{what:"You were picked last for a team in PE.",hot:"Nobody wants me on their team.",yes:["I was picked last today."],no:["Sam asked me to play at break yesterday.","The captains picked their best friends first.","Last week I was picked second."],calm:"Today I was picked last, but lots of people do play with me.",hotter:["I’m never playing anything again.","Everyone always fights to have me first."]},reply:{what:"Your friend hasn’t answered your message for two hours.",hot:"He’s ignoring me because he’s angry with me.",yes:["He hasn’t replied for two hours."],no:["He said he has swimming tonight.","We had a fun day today, with no argument.","His phone often runs out of battery."],calm:"He’s probably busy at swimming. I can wait, or ask him tomorrow.",hotter:["He hates me and so does everyone.","He must be writing me a very long message."]},frown:{what:"Your teacher frowned while reading your work.",hot:"My work is terrible and I’m in trouble.",yes:["Mr Lee frowned at my page."],no:["He frowns when he concentrates.","He wrote “Good effort” on my last piece.","He didn’t say anything was wrong."],calm:"He might just be concentrating. I can ask him if I want to know.",hotter:["I’m going to fail school.","My work is perfect and can’t be improved."]}},wd='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>',zs={id:"detective",icon:wd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=Ls[s]||Ls.wave,d=y(o+r*73),c=d.shuffle([...l.yes.map(p=>({text:p,side:"yes"})),...l.no.map(p=>({text:p,side:"no"}))]).map((p,h)=>({...p,i:h})),f=d.shuffle([{text:l.calm,ok:!0},...l.hotter.map(p=>({text:p}))]).map((p,h)=>({...p,i:h}));return{target:s,what:l.what,hot:l.hot,clues:c,thoughts:f,sorted:{},chosen:null}},say(e){let t=e.clues.filter(a=>!e.sorted[a.i]).length;return t?t===e.clues.length?`Case: ${e.what} Hot thought: “${e.hot}” Does the clue support it? Put it in a column.`:"Next clue: does it support the hot thought?":"All clues sorted. Choose a balanced thought that fits all the clues."},model(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?t.side==="yes"?`“${t.text}” This clue supports the thought.`:`“${t.text}” This clue does not support the thought.`:`This one fits all the clues: “${e.thoughts.find(a=>a.ok).text}”`},cue(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?`[data-act="side"][data-arg="${t.side}"]`:`[data-act="think"][data-arg="${e.thoughts.find(a=>a.ok).i}"]`},view(e,t){let a=e.clues.filter(s=>e.sorted[s.i]==="no").length,r=e.clues.every(s=>e.sorted[s.i]),o=Math.max(20,95-a*18-(t.done?25:0)),i=s=>n`<div class="case-col ${s} ${t.wrongId===s?"nope":""}" data-drop="${s}">
        <button class="case-col-btn" data-act="side" data-arg="${s}" ${r?"disabled":""}>
          ${s==="yes"?"Supports the thought":"Doesn’t support it"}
        </button>
        ${e.clues.filter(l=>e.sorted[l.i]===s).map(l=>n`<span class="case-clue placed">${l.text}</span>`)}
      </div>`;return n`<div class="detective ${r?"sorted":""}">
      <div class="case-file">
        <p class="case-what"><span class="lab-chip">Case</span> ${e.what}</p>
        <p class="case-hot">Hot thought: <b>“${e.hot}”</b></p>
        <div class="case-meter" role="img" aria-label="How strong the hot thought feels: ${o} percent">
          <span style="width:${o}%"></span><i>${o}%</i>
        </div>
      </div>
      ${r?n`<div class="case-thoughts" role="group" aria-label="Balanced thoughts">
            <b>Which thought fits all the clues?</b>
            ${e.thoughts.map(s=>n`<button
                  class="case-thought ${t.wrongId==="th"+s.i?"nope":""} ${e.chosen===s.i?"chosen":""}"
                  data-act="think"
                  data-arg="${s.i}"
                  ${t.done?"disabled":""}
                >
                  ${s.text}
                </button>`)}
          </div>`:n`<div
            class="case-clues"
            role="group"
            aria-label="Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}"
          >
            <span class="case-count"
              >Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}</span
            >
            ${e.clues.filter(s=>!e.sorted[s.i]).slice(0,1).map(s=>n`<span class="case-clue now" data-drag="c${s.i}">${s.text}</span>`)}
          </div>`}
      <div class="case-cols">${i("yes")}${i("no")}</div>
    </div>`},act:{side(e,t,a,r,o,i){if(t.done)return;let s=e.clues.find(l=>i===void 0?!e.sorted[l.i]:l.i===i);if(!(!s||e.sorted[s.i]))return s.side!==a?(t.wrongId=a,t.wrongSay=s.side==="yes"?"Look again: this clue is the reason for the thought, so it supports it.":"Look again: does this clue really prove the thought? It gives another explanation.","wrong"):(e.sorted[s.i]=a,"step")},think(e,t,a){if(t.done||!e.clues.every(o=>e.sorted[o.i]))return;let r=e.thoughts[+a];return r.ok?(e.chosen=r.i,t.sayNow="Case closed. The hot thought has cooled down.","right"):(t.wrongId="th"+r.i,t.wrongSay="That thought ignores some of the clues. Which one fits all of them?","wrong")}},drop(e,t,a,r,o,i){if(a[0]==="c"&&(r==="yes"||r==="no"))return this.act.side(e,t,r,o,i,+a.slice(1))},praise:()=>"You checked the evidence and found a fairer thought."};var js={match:{one:{from:"ava",text:"We lost the match 3–0 😞"},replies1:[["Unlucky! You all played really hard. Next time!"],["LOL you were so bad","hurt"],["Anyone seen the new film?","off"]],react:{from:"ava",text:"Thanks, that helps 🙂"},two:{from:"zara",text:"Can I come to practice too? I’ve never played."},replies2:[["Yes! Come on Tuesday, we’ll show you how."],["No, it’s only for us.","left"],["Whatever.","hurt"]],end:{from:"zara",text:"Yay, see you Tuesday! ⚽"}},project:{one:{from:"mia",text:"Ideas for our volcano project?"},replies1:[["We could make it erupt with vinegar and baking soda!"],["Projects are boring.","hurt"],["Who wants to play games tonight?","off"]],react:{from:"mia",text:"Great idea! 🌋"},two:{from:"ben",text:"Can I do the poster? I like drawing."},replies2:[["Sure, you’re great at drawing!"],["No, I’m doing everything myself.","left"],["lol no","hurt"]],end:{from:"ben",text:"Thanks! I’ll start tonight 🎨"}},film:{one:{from:"noah",text:"Cinema on Saturday? 🎬"},replies1:[["Yes! What time?"],["Films are for babies.","hurt"],["My cat sneezed today.","off"]],react:{from:"noah",text:"3 o’clock, at the cinema in town."},two:{from:"lily",text:"I’ve never been to the cinema. Is it scary?"},replies2:[["It’s fun! You can sit next to me."],["Haha, scaredy-cat!","hurt"],["Don’t come then.","left"]],end:{from:"lily",text:"OK, I’ll come! 🍿"}},newkid:{one:{from:"sam",text:"Hi everyone, I’m new in class 5B 👋"},replies1:[["Welcome, Sam! Want to sit with us at lunch?"],["Who added you?","hurt"],["🍕🍕🍕🍕🍕🍕","off"]],react:{from:"sam",text:"Yes please! Thanks 😊"},two:{from:"sam",text:"I don’t know where the lunch hall is…"},replies2:[["I’ll meet you at the classroom door and show you."],["Everyone knows that.","hurt"],["Good luck lol","left"]],end:{from:"sam",text:"That’s so kind, thank you!"}}},ba={ava:"Ava",zara:"Zara",mia:"Mia",ben:"Ben",noah:"Noah",lily:"Lily",sam:"Sam",leo:"Leo"},xd={ava:"#ffc77a",zara:"#ff9cc4",mia:"#a8d8ff",ben:"#9ef0c0",noah:"#dcc4ff",lily:"#ffe08a",sam:"#9ae8f4"},yd='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>',Xa=e=>e.replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim();function kd(e,t){let a=ba[t];return e==="hurt"?`Think first: ${a} might feel hurt by that. 😟`:e==="left"?`Think first: ${a} would feel left out. 😔`:`Think first: that’s not about what ${a} said. They might feel ignored. 😕`}var Is={id:"chat",icon:yd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=js[s]||js.match,d=y(o+r*79),c=f=>d.shuffle(f.map(([p,h],u)=>({text:p,kind:h||"ok",i:u})));return{target:s,...l,replies1:c(l.replies1),replies2:c(l.replies2),log:[l.one],beat:0,draft:null,held:null}},say(e){let t=e.beat?e.two:e.one;return e.draft!==null?"Check your message, then send it.":`${ba[t.from]}: “${Xa(t.text)}” Choose a reply.`},model(e){return`A kind reply on the topic: “${(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok").text}”`},cue(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return e.draft===t.i?'[data-act="send"]':`[data-act="draft"][data-arg="${t.i}"]`},view(e,t){let a=e.beat?e.replies2:e.replies1,r=a.find(o=>o.i===e.draft);return n`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>Class 5B</b><span>8 members</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="Messages">
          ${e.log.map(o=>o.from==="me"?n`<p class="msg me"><span>${o.text}</span></p>`:n`<p class="msg">
                  <b style="color:${xd[o.from]}">${ba[o.from]}</b><span>${o.text}</span>
                </p>`)}
          ${e.held?n`<p class="msg-check" role="status">${e.held}</p>`:""}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${r?"":"empty"}">${r?r.text:"Message…"}</span>
          <button
            class="phone-send ${t.wrongId==="send"?"nope":""}"
            data-act="send"
            aria-label="Send"
            ${r&&!t.done?"":"disabled"}
          >
            ➤
          </button>
        </div>
      </div>
      <div class="chat-replies" role="group" aria-label="Replies">
        ${t.done?"":a.map(o=>n`<button
                  class="chat-reply ${e.draft===o.i?"sel":""}"
                  data-act="draft"
                  data-arg="${o.i}"
                  data-drag="r${o.i}"
                  aria-pressed="${e.draft===o.i?"true":"false"}"
                >
                  ${o.text}
                </button>`)}
      </div>
    </div>`},act:{draft(e,t,a){if(!t.done)return e.draft=+a,e.held=null,"step"},send(e,t){if(t.done||e.draft===null)return;let r=(e.beat?e.replies2:e.replies1).find(i=>i.i===e.draft),o=(e.beat?e.two:e.one).from;return r.kind!=="ok"?(e.held=kd(r.kind,o),e.draft=null,t.wrongId="send",t.wrongSay=Xa(e.held)+" Choose another reply.","wrong"):(e.held=null,e.draft=null,e.log.push({from:"me",text:r.text}),e.beat===0?(e.log.push(e.react,e.two),e.beat=1,t.sayNow=`${ba[e.react.from]}: ${Xa(e.react.text)}`,"step"):(e.log.push(e.end),t.sayNow=`${ba[e.end.from]}: ${Xa(e.end.text)}`,"right"))}},drop(e,t,a,r){if(a[0]==="r")return this.act.draft(e,t,a.slice(1)),r==="thread"?this.act.send(e,t):"step"},praise:()=>"Kind and on topic. Everyone in the chat felt included."};var Zr=["bottle","backpack","cap"],Kr={blue:"#3f86d6",red:"#e0483b",green:"#4fae63"},As={stars:"stars",stripes:"stripes",dots:"dots"},pt=["type","colour","mark"],$d='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>';function Ur({type:e,colour:t,mark:a}){let r=Kr[t],o="#0b1626",i,s;e==="bottle"?(i=`<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${o}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${r}" stroke="${o}" stroke-width="2.5"/>`,s=[20,18,20,34]):e==="backpack"?(i=`<path d="M22 12Q30 2 38 12" fill="none" stroke="${o}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${r}" stroke="${o}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${o}" stroke-width="1.5"/>`,s=[14,16,32,22]):(i=`<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${r}" stroke="${o}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${r}" stroke="${o}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${o}"/>`,s=[16,22,32,16]);let[l,d,c,f]=s,p="";if(a==="stripes")for(let h=1;h<=3;h++)p+=`<path d="M${l} ${d+f*h/4}H${l+c}" stroke="#fff" stroke-width="3"/>`;if(a==="dots")for(let h=0;h<4;h++)p+=`<circle cx="${l+c*(.2+.6*(h%2))}" cy="${d+f*(.25+.5*Math.floor(h/2))}" r="2.8" fill="#fff"/>`;if(a==="stars")for(let[h,u]of[[l+c*.3,d+f*.35],[l+c*.7,d+f*.7]])p+=`<path d="M${h} ${u-5}L${h+1.6} ${u-1.5}L${h+5} ${u-1.2}L${h+2.4} ${u+1.2}L${h+3.2} ${u+5}L${h} ${u+3}L${h-3.2} ${u+5}L${h-2.4} ${u+1.2}L${h-5} ${u-1.2}L${h-1.6} ${u-1.5}Z" fill="#ffe27a"/>`;return`<svg viewBox="0 0 60 60" aria-hidden="true">${i}${p}</svg>`}var Ja=e=>`${e.colour} ${e.type} with ${e.mark}`,_r=(e,t)=>pt.every(a=>e[a]===t[a]),Ns={id:"lostdesk",icon:$d,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*83),d={type:Zr.includes(s)?s:l.pick(Zr),colour:l.pick(Object.keys(Kr)),mark:l.pick(Object.keys(As))},c=[],f={type:Zr,colour:Object.keys(Kr),mark:Object.keys(As)};for(let u of pt)for(let w of l.shuffle(f[u].filter($=>$!==d[u])).slice(0,2))c.push({...d,[u]:w});let p=l.shuffle([d,...c]).map((u,w)=>({...u,i:w})),h=l.shuffle(pt.flatMap(u=>f[u].map(w=>({k:u,v:w}))));return{target:s,mine:d,shelf:p,chips:h,form:{},back:null,note:""}},say:e=>e.back?"That’s not yours. Change the report so it fits only your thing, then ring again.":"You lost the thing in the picture. Fill in the report, then ring the bell.",model(e){let t=pt.find(a=>e.form[a]!==e.mine[a]);return t?`Your ${t==="type"?"thing is a":t+" is"} ${e.mine[t]}. Put “${e.mine[t]}” in the report.`:"The report fits only your thing. Ring the bell."},cue(e){let t=pt.find(a=>e.form[a]!==e.mine[a]);return t?`[data-act="fill"][data-arg="${t}:${e.mine[t]}"]`:'[data-act="ring"]'},view(e,t){let a=r=>e.form[r]?n`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${r}"
            data-drop="gap-${r}"
            aria-label="${e.form[r]}: tap to take it out"
          >
            ${e.form[r]}
          </button>`:n`<span class="form-gap" data-drop="gap-${r}" aria-label="Empty gap for the ${r}">${r}</span>`;return n`<div class="lostdesk">
      <div class="lost-mine" role="img" aria-label="What you lost: a ${Ja(e.mine)}">
        <span class="lab-chip">Lost</span>${g(Ur(e.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="The lost property shelf">
        ${e.shelf.map(r=>n`<span
              class="lost-item ${e.back&&_r(e.back,r)?"out":""} ${t.done&&_r(r,e.mine)?"out":""}"
              >${g(Ur(r))}</span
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
            >${e.back||t.done?g(Ur(t.done?e.mine:e.back)):"🛎️"}</span
          >
          <b>${t.done?"Found!":e.back?"Is this it?":"Ring"}</b>
        </button>
      </div>
      ${e.note?n`<p class="lost-note" role="status">${e.note}</p>`:""}
      <div class="lost-chips" role="group" aria-label="Words for the report">
        ${e.chips.filter(r=>e.form[r.k]!==r.v).map(r=>n`<button
                class="lost-chip k-${r.k}"
                data-act="fill"
                data-arg="${r.k}:${r.v}"
                data-drag="${r.k}:${r.v}"
              >
                ${r.v}
              </button>`)}
      </div>
    </div>`},act:{fill(e,t,a){if(t.done)return;let[r,o]=a.split(":");return e.form[r]=o,e.back=null,e.note="","step"},unfill(e,t,a){if(!t.done)return delete e.form[a],e.back=null,"step"},ring(e,t){if(t.done)return;let a=e.shelf.filter(i=>pt.every(s=>!e.form[s]||e.form[s]===i[s]));if(!pt.filter(i=>e.form[i]).length)return e.note="The desk says: “What did you lose?”",t.wrongId="ring",t.wrongSay=e.note,"wrong";if(!a.length)return e.back=null,e.note="The desk says: “We have nothing like that.”",t.wrongId="ring",t.wrongSay=e.note,"wrong";let o=a.find(i=>!_r(i,e.mine));return o?(e.back=o,e.note=a.length>1?`${a.length} things fit that report. The desk brought a ${Ja(o)}.`:`The desk brought a ${Ja(o)}.`,t.wrongId="ring",t.wrongSay=e.note+" Is that yours?","wrong"):(e.back=null,e.note="",t.sayNow=`Here is your ${Ja(e.mine)}!`,"right")}},drop(e,t,a,r){if(r.startsWith("gap-")&&a.includes(":"))return this.act.fill(e,t,a)},praise:()=>"Your report had every detail, so the desk found the right one."};var er={food:[["cake","Cake",9],["sandwich","Sandwiches",5],["cupcake","Cupcakes",4],["popcorn","Popcorn",3]],drink:[["smoothie","Smoothies",6],["milkshake","Milkshakes",5],["lemonade","Lemonade",4],["juice","Juice",3]],decoration:[["string-lights","Fairy lights",7],["party-banner","Banner",5],["confetti","Confetti",3],["balloon","Balloons",2]],game:[["piata","Piñata",6],["ring-toss","Ring toss",4],["bingo-card","Bingo",3]]},Cs={12:["food","drink","decoration"],10:["food","drink","decoration"],18:["food","drink","decoration","game"]},wa=e=>Object.values(e.basket).reduce((t,a)=>t+a.price,0),vd='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>',Hs={id:"budget",icon:vd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=Cs[s]?+s:12,d=y(o+r*89),c=Cs[l],f=c.flatMap(p=>er[p].map(([h,u,w])=>({id:h,name:u,price:w,cat:p})));return{target:String(l),limit:l,need:c,shelf:d.shuffle(f),basket:{},paid:!1}},say(e){let t=wa(e);return Object.keys(e.basket).length?`Total ${t}. Budget ${e.limit}.`:`Party plan! Get one ${e.need.join(", one ")}. Spend ${e.limit} or less.`},model(e){if(wa(e)>e.limit)return`Over budget. Swap the ${Object.values(e.basket).sort((o,i)=>i.price-o.price)[0].name.toLowerCase()} for something cheaper.`;let a=e.need.find(r=>!e.basket[r]);return a?`You still need a ${a}. Try a cheap one.`:"Everything is in and it fits the budget. Pay at the till."},cue(e){if(wa(e)>e.limit){let r=Object.values(e.basket).sort((i,s)=>s.price-i.price)[0];return`[data-act="buy"][data-arg="${er[r.cat].map(i=>i[0]).reverse()[0]}"]`}let a=e.need.find(r=>!e.basket[r]);return a?`[data-act="buy"][data-arg="${er[a][er[a].length-1][0]}"]`:'[data-act="pay"]'},view(e,t){let a=wa(e),r=a>e.limit;return n`<div class="budget ${e.paid?"paid":""}">
      <div class="budget-list">
        <span class="lab-chip">Budget ${e.limit}</span>
        ${e.need.map(o=>n`<span class="budget-need ${e.basket[o]?"got":""}"
              >${e.basket[o]?"✔":"○"} ${o}</span
            >`)}
      </div>
      <div class="budget-shelf" role="group" aria-label="The party shop">
        ${e.shelf.map(o=>{var i;return n`<button
              class="budget-item ${((i=e.basket[o.cat])==null?void 0:i.id)===o.id?"in":""}"
              data-act="buy"
              data-arg="${o.id}"
              data-drag="${o.id}"
              aria-label="${o.name}, ${o.cat}, ${o.price}"
              ${e.paid?"disabled":""}
            >
              ${b(o.id)}<b>${o.name}</b><span class="budget-price">${o.price}</span>
            </button>`})}
      </div>
      <div class="budget-basket" data-drop="basket" aria-label="Basket">
        <b>Basket</b>
        ${Object.values(e.basket).map(o=>n`<button
              class="budget-in"
              data-act="putback"
              data-arg="${o.cat}"
              aria-label="${o.name}: tap to put it back"
            >
              ${b(o.id)}<span>${o.price}</span>
            </button>`)}
      </div>
      <button
        class="budget-till ${r?"over":""} ${t.wrongId==="pay"?"nope":""}"
        data-act="pay"
        ${e.paid?"disabled":""}
      >
        <span class="till-screen"
          >${e.paid?"PAID ✔":r?`OVER BY ${a-e.limit}`:`${a} / ${e.limit}`}</span
        >
        <b>Pay</b>
      </button>
    </div>`},act:{buy(e,t,a){var o;if(e.paid)return;let r=e.shelf.find(i=>i.id===a);if(r)return((o=e.basket[r.cat])==null?void 0:o.id)===a?delete e.basket[r.cat]:e.basket[r.cat]=r,"step"},putback(e,t,a){if(!e.paid)return delete e.basket[a],"step"},pay(e,t){if(e.paid)return;let a=wa(e),r=e.need.find(o=>!e.basket[o]);return r||a>e.limit?(t.wrongId="pay",t.wrongSay=r?`The plan still needs a ${r}.`:`That’s ${a}: ${a-e.limit} over the budget. Swap something for a cheaper one.`,"wrong"):(e.paid=!0,t.sayNow=`${a} spent, ${e.limit-a} left over. Party time!`,"right")}},drop(e,t,a,r){var o;if(r==="basket"){let i=e.shelf.find(s=>s.id===a);return!i||((o=e.basket[i.cat])==null?void 0:o.id)===a?void 0:this.act.buy(e,t,a)}},praise:()=>"A party that fits the budget. Smart shopping!"};var Os={narrow:{text:"The bridge was so narrow that we had to walk across one at a time.",clue:"one at a time",mean:["not wide","very long","made of wood"],use:["The narrow gap was only just big enough for the cat.","The narrow elephant ate a whole field of grass.","We narrow our breakfast every morning."]},exhausted:{text:"After the long hike up the mountain, Sam was exhausted and fell asleep in the car.",clue:"fell asleep",mean:["very tired","very hungry","very excited"],use:["I was exhausted after running the race.","The exhausted window was made of glass.","She exhausted a sandwich for lunch."]},fragile:{text:"Carry the box carefully: the glasses inside are fragile.",clue:"carefully",mean:["easy to break","very heavy","brand new"],use:["Eggs are fragile, so don’t drop them.","My fragile dog barked at the postman.","He fragiled the ball over the fence."]},ancient:{text:"The museum showed ancient coins that were over two thousand years old.",clue:"over two thousand years old",mean:["very old","very shiny","very small"],use:["We visited an ancient castle built long ago.","I ate an ancient banana I bought today.","Please ancient the door."]},reluctant:{text:"Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.",clue:"stood on the edge for ages",mean:["not wanting to do something","very good at something","in a hurry"],use:["He was reluctant to leave the party because he was having fun.","The reluctant sun was yellow.","She reluctant her homework quickly."]},soggy:{text:"My sandwich fell in a puddle and turned soggy.",clue:"fell in a puddle",mean:["wet and soft","dry and crunchy","hot and spicy"],use:["The cereal went soggy in the milk.","The soggy desert had no water at all.","We soggy the car on Saturdays."]},furious:{text:"When his brother broke his model, Ben was furious and stamped his feet.",clue:"stamped his feet",mean:["very angry","very calm","very sleepy"],use:["The coach was furious when the team cheated.","The furious kitten slept quietly all day.","I furious my bike to school."]},vanish:{text:"The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.",clue:"nobody could see it any more",mean:["disappear","jump high","grow bigger"],use:["The sun vanished behind the clouds.","I vanish my teeth every night.","The vanish was blue."]}},Td='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>',Ps={id:"wordcase",icon:Td,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=Os[s]||Os.narrow,d=y(o+r*97);return{target:s,...l,mean:d.shuffle(l.mean.map((c,f)=>({text:c,ok:f===0,i:f}))),use:d.shuffle(l.use.map((c,f)=>({text:c,ok:f===0,i:f}))),step:0,filed:null}},say:e=>e.step===0?`New file: “${e.target}”. Read the sentence and use the clues. What does “${e.target}” mean?`:`“${e.target}” means ${e.filed}. Which sentence uses it correctly?`,model:e=>e.step===0?`The clue is “${e.clue}”. So “${e.target}” means ${e.mean.find(t=>t.ok).text}.`:`This one makes sense: “${e.use.find(t=>t.ok).text}”`,cue:e=>e.step===0?`[data-act="mean"][data-arg="${e.mean.find(t=>t.ok).i}"]`:`[data-act="use"][data-arg="${e.use.find(t=>t.ok).i}"]`,view(e,t){let r=e.text.split(new RegExp(`(${e.target}\\w*)`,"i")).map((o,i)=>i%2?n`<mark class="case-word">${o}</mark>`:o);return n`<div class="wordcase step-${e.step}">
      <div class="file-card">
        <span class="lab-chip">File: ${e.target}</span>
        <p class="file-text">${r}</p>
        <div class="file-slot ${e.filed?"full":""}" data-drop="meaning">
          <b>Meaning:</b> ${e.filed||n`<i>drop the meaning here</i>`}
        </div>
        ${e.step>=1&&e.filed?n`<p class="file-clue">Clue: “${e.clue}”</p>`:""}
      </div>
      ${e.step===0?n`<div class="file-options" role="group" aria-label="Meanings">
            ${e.mean.map(o=>n`<button
                  class="file-opt ${t.wrongId==="m"+o.i?"nope":""}"
                  data-act="mean"
                  data-arg="${o.i}"
                  data-drag="m${o.i}"
                >
                  ${o.text}
                </button>`)}
          </div>`:n`<div class="file-options use" role="group" aria-label="Sentences">
            <b>Which sentence uses “${e.target}” correctly?</b>
            ${e.use.map(o=>n`<button
                  class="file-opt ${t.wrongId==="u"+o.i?"nope":""} ${t.done&&o.ok?"chosen":""}"
                  data-act="use"
                  data-arg="${o.i}"
                  ${t.done?"disabled":""}
                >
                  ${o.text}
                </button>`)}
          </div>`}
      ${t.done?n`<p class="file-stamp" aria-hidden="true">SOLVED</p>`:""}
    </div>`},act:{mean(e,t,a){if(e.step!==0)return;let r=e.mean.find(o=>o.i===+a);return r.ok?(e.filed=r.text,e.step=1,t.sayNow=`Filed: ${e.target} means ${r.text}.`,"step"):(t.wrongId="m"+r.i,t.wrongSay=`Check the clue: “${e.clue}”. Does “${r.text}” fit?`,"wrong")},use(e,t,a){if(e.step!==1||t.done)return;let r=e.use.find(o=>o.i===+a);return r.ok?"right":(t.wrongId="u"+r.i,t.wrongSay=`Swap in “${e.filed}”: does the sentence still make sense?`,"wrong")}},drop(e,t,a,r){if(r==="meaning"&&a[0]==="m")return this.act.mean(e,t,a.slice(1))},praise:e=>`Case solved: you worked out “${e.target}” and used it.`};var Es={un:e=>`not ${e}`,re:e=>`${e} again`,pre:e=>`${e} before`,mis:e=>`${e} wrongly`,dis:e=>`not ${e}`},Ws={ful:e=>`full of ${e}`,less:e=>`without ${e}`,ness:e=>`being ${e}`,er:e=>`someone who ${e}s`},Bs=["happy","kind","hope","care","help","fill","heat","spell","agree","play","read","fear"],Xr={unhappy:["un","happy","","not happy"],hopeless:["","hope","less","without hope"],careful:["","care","ful","full of care"],refill:["re","fill","","fill again"],preheat:["pre","heat","","heat before"],misspell:["mis","spell","","spell wrongly"],disagree:["dis","agree","","not agree"],kindness:["","kind","ness","being kind"],unhelpful:["un","help","ful","not full of help (not helpful)"],fearless:["","fear","less","without fear"],reread:["re","read","","read again"],player:["","play","er","someone who plays"]},Sd=new Set([...Object.keys(Xr),"happiness","hopeful","careless","helpful","helpless","helper","replay","unkind","fearful","reader","misread","unfill","playful","kindness","reheat","heater","unhappiness","unkindness","carefulness","replayer"]),Md=(e,t,a)=>{let r=t;return a&&t==="happy"&&(r="happi"),e+r+a};function Ld(e,t,a){let r=t==="happy"&&!a?"happy":t;return a&&(r=Ws[a](t==="happy"?"happy":t)),e&&(r=Es[e](a?`(${r})`:r)),r}var zd='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>',Qs={id:"wordlab",icon:zd,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let[l,d,c,f]=Xr[s]||Xr.unhappy,p=y(o+r*101),h=p.shuffle(Object.keys(Es).filter(S=>S!==l)).slice(0,2),u=p.shuffle(Object.keys(Ws).filter(S=>S!==c)).slice(0,2),w=p.shuffle(Bs.filter(S=>S!==d)).slice(0,2),$=[...p.shuffle([...l?[l]:[],...h]).map(S=>({k:"p",v:S})),...p.shuffle([d,...w]).map(S=>({k:"r",v:S})),...p.shuffle([...c?[c]:[],...u]).map(S=>({k:"s",v:S}))];return{target:s,want:{p:l,r:d,s:c},ask:f,tiles:$,slot:{p:"",r:"",s:""},out:null}},say:e=>e.out?"Not the order yet. Change a part and run the machine again.":`Order: a word that means “${e.ask}”. Build it, then run the machine.`,model(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`Use “${t==="p"?e.want.p+"-":t==="s"?"-"+e.want.s:e.want.r}”.`:`Take the ${t==="p"?"prefix":"suffix"} out: this word does not need one.`:"All parts are right. Run the machine."},cue(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`[data-act="slot"][data-arg="${t}:${e.want[t]}"]`:`[data-act="unslot"][data-arg="${t}"]`:'[data-act="run"]'},view(e,t){let a=(r,o)=>e.slot[r]?n`<button
            class="lab-slot full k-${r}"
            data-act="unslot"
            data-arg="${r}"
            data-drop="slot-${r}"
            aria-label="${o}: ${e.slot[r]}, tap to take it out"
          >
            ${r==="p"?e.slot[r]+"-":r==="s"?"-"+e.slot[r]:e.slot[r]}
          </button>`:n`<span class="lab-slot k-${r}" data-drop="slot-${r}" aria-label="Empty ${o} slot"
            >${o}</span
          >`;return n`<div class="wordlab">
      <div class="lab-brief"><span class="lab-chip">Order</span> A word meaning <b>“${e.ask}”</b></div>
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
        ${e.tiles.filter(r=>e.slot[r.k]!==r.v).map(r=>n`<button
                class="lab-tile k-${r.k}"
                data-act="slot"
                data-arg="${r.k}:${r.v}"
                data-drag="${r.k}:${r.v}"
                aria-label="${r.k==="p"?"prefix":r.k==="s"?"suffix":"root word"} ${r.v}"
              >
                ${r.k==="p"?r.v+"-":r.k==="s"?"-"+r.v:r.v}
              </button>`)}
      </div>
    </div>`},act:{slot(e,t,a){if(t.done)return;let[r,o]=a.split(":");return e.slot[r]=o,e.out=null,"step"},unslot(e,t,a){if(!t.done)return e.slot[a]="",e.out=null,"step"},run(e,t){if(t.done)return;let{p:a,r,s:o}=e.slot;if(!r)return t.wrongId="run",t.wrongSay="The machine needs a root word in the middle.","wrong";let i=Md(a,r,o),s=a===e.want.p&&r===e.want.r&&o===e.want.s;return e.out={word:i,real:Sd.has(i)||Bs.includes(i),mean:Ld(a,r,o),ok:s},s?(t.sayNow=`${i}: ${e.ask}.`,"right"):(t.wrongId="run",t.wrongSay=e.out.real?`“${i}” means ${e.out.mean}. The order is “${e.ask}”.`:`“${i}” is not a real word. The order is “${e.ask}”.`,"wrong")}},drop(e,t,a,r){if(!r.startsWith("slot-")||!a.includes(":"))return;let[o]=a.split(":");return r!=="slot-"+o&&(t.sayNow=o==="p"?"A prefix goes at the start.":o==="s"?"A suffix goes at the end.":"The root goes in the middle."),this.act.slot(e,t,a)},praise:e=>`Order complete: “${e.target}”. You built it from its parts.`};var we={find:Yo,sort:Fo,sequence:Zo,build:Uo,place:_o,spy:Ko,ask:ei,calm:ri,count:ii,pairs:si,pattern:di,feel:hi,catch:gi,hunt:bi,follow:wi,track:xi,sounds:yi,pack:ki,social:zi,move:Ni,spot:_i,grid:Ki,help:Ci,story:Hi,model:Pi,tenframe:Ei,retell:Wi,soundbox:Qi,thermo:Vi,turns:Gi,scout:es,raft:as,worries:os,comic:ns,stall:ps,coins:fs,map:us,bridge:ms,scanner:ys,planner:Ms,detective:zs,chat:Is,lostdesk:Ns,budget:Hs,wordcase:Ps,wordlab:Qs};var jd=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`,qs=e=>Ue.map(t=>n`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${t.id}"
        aria-pressed="${e===t.id?"true":"false"}"
        title="${t.about}"
      >
        ${t.name}
      </button>`);function Rs(e){let t=ie(Q().child),a=Ia(e,Q().child),r=a.goals.map(Y);return n`<div class="offer-card ${t!=="3-5"?"band-"+t:""}" data-kid="${e.id}">
    <div class="offer-age" role="group" aria-label="How old is the player? ${e.name}’s games change">
      <span class="offer-age-label">Ages</span>${qs(t)}
    </div>
    <span class="offer-kid" aria-hidden="true">${g(q(e,"happy","",t))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p>
        <b>${e.name}’s games:</b> ${a.title}${t!=="3-5"?n` <span class="offer-band"
              >${t==="5-8"?"Explorer games":"Mission lab"} · ages
              ${Ue.find(o=>o.id===t).name}</span
            >`:""}
        <small class="offer-tip">Tap a game to play just that one.</small>
      </p>
      <ul class="offer-steps" aria-label="${e.name}’s games: tap one to play it now">
        ${r.map(o=>n`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${e.id}/${o.id}"
                aria-label="Play ${o.activity} with ${e.name}"
              >
                <span class="offer-icon" aria-hidden="true">${g(we[o.template].icon)}</span
                ><span>${o.activity}</span><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ Play all with ${e.name}
    </button>
  </div>`}function Id(e){let t=document.createElement("template");return t.innerHTML=e,t.content.firstElementChild}var Ad='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function Jr(){let e=new Set,t=null,a=z[Math.floor(Math.random()*z.length)].id,r=null,o=null;function i(f){let p=f.closest(".ring").getBoundingClientRect(),h=f.getBoundingClientRect();return{x:h.left-p.left+h.width/2,y:h.top-p.top+h.height*.6}}function s(f,p){f.style.left=p.x+"px",f.style.top=p.y+"px"}function l(f,p){return f.querySelector(`.ring-kid[data-arg="${p}"]`)}function d(f,p){let h=f.closest(".ring"),u=h.querySelector(".ball"),w=l(h,a),$=f.dataset.arg;if(!u||!w)return p();r==null||r.finish();let S=i(w),M=i(f),Re=Math.max(40,Math.hypot(M.x-S.x,M.y-S.y)*.45);if(a=$,ye()||w===f)return s(u,M),w===f&&!ye()&&u.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),p();let qe={x:(S.x+M.x)/2,y:Math.min(S.y,M.y)-Re};r=u.animate([{left:S.x+"px",top:S.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:qe.x+"px",top:qe.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:M.x+"px",top:M.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),s(u,M),r.onfinish=()=>{r=null,V.pop(),p()}}function c(f,p){if(ye())return;let h=0,u=()=>{if(!f.isConnected||h++>=z.length)return;let w=l(f,z[(p+h)%z.length].id);d(w,()=>setTimeout(u,60))};u()}return{title:"Welcome",render(){let{child:f}=Q(),p=f.name?`Hi, ${f.name}!`:"Hello, friend!";return n`<section class="entrance">
        ${g(jd)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button
            class="games-btn voice-switch ${f.voice?"":"off"}"
            data-act="voiceSwitch"
            aria-pressed="${f.voice?"true":"false"}"
            aria-label="${f.voice?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
          >
            <span aria-hidden="true">${f.voice?"🔊":"🔇"}</span
            ><span class="wide-only"> ${f.voice?"Voice on":"Voice off"}</span>
          </button>
          <button class="grown-btn ${f.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${f.setUp?"":n`<span class="wide-only">: set up</span>`}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${p}</h1>
          <p class="motto">We are all different — and we all play together.</p>
          <div class="age-pick" role="group" aria-label="Games for ages">
            <span class="age-pick-label">Games for ages</span>
            ${qs(ie(f))}
          </div>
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
            ${z.map((h,u)=>n`<button
                  class="ring-kid ${u>=1&&u<=3?"side-r":u>=5?"side-l":""}"
                  style="--i:${u}"
                  data-act="kid"
                  data-arg="${h.id}"
                  aria-label="Say hello to ${h.name}. ${h.gain}."
                >
                  ${g(q(h,"happy","",ie(f)))}<span class="kid-name">${h.name}</span>
                  <span class="kid-gain" aria-hidden="true"><b>With ${h.name}:</b> ${h.gain}</span>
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
            <span class="ball" aria-hidden="true">${g(Ad)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(f,p){let h=z.find($=>$.id===f),u=z.indexOf(h);e.add(f);let w=p.closest(".circle-wrap").querySelector(".entrance-offer");if(w.innerHTML=String(Rs(h)),setTimeout(()=>{let $=w.querySelector(".offer-card"),S=$==null?void 0:$.getBoundingClientRect();S&&S.bottom>innerHeight&&$.scrollIntoView({block:"nearest",behavior:ye()?"auto":"smooth"})},900),d(p,()=>{V.note(u+1),p.classList.remove("hello-anim"),p.offsetWidth,p.classList.add("hello-anim","met")}),e.size===z.length){e.clear();let $=p.closest(".ring"),S=$.querySelector(".kid-bubble");S.textContent="Everyone is here! We are all different, and we all play together!",S.hidden=!1,clearTimeout(t),t=setTimeout(()=>S.hidden=!0,5200),setTimeout(()=>{$.isConnected&&($.classList.add("party"),V.finish(),c($,u))},800),setTimeout(()=>$.classList.remove("party"),5200),J("Everyone is here! We are all different, and we all play together!")}else J(`${h.hello} ${h.problem} ${h.offer}`)},play(){V.right(),location.hash="#/play"},voiceSwitch(f,p){let h=!Q().child.voice;Je(),te(u=>{u.child.voice=h,u.child.voiceChosen=!0}),p.classList.toggle("off",!h),p.setAttribute("aria-pressed",String(h)),p.setAttribute("aria-label",h?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"),p.innerHTML=`<span aria-hidden="true">${h?"🔊":"🔇"}</span><span class="wide-only"> ${h?"Voice on":"Voice off"}</span>`,h&&J("Voice on.")},ageBand(f,p){var S;te(M=>M.child.band=f),V.right();let h=p.closest(".circle-wrap");h==null||h.querySelectorAll(".ring-kid").forEach(M=>{var qe;let Re=z.find(Ze=>Ze.id===M.dataset.arg);(qe=M.querySelector(".kid-art"))==null||qe.replaceWith(Id(q(Re,"happy","",f)))});let u=h==null?void 0:h.querySelector(".offer-card"),w=u&&z.find(M=>M.id===u.dataset.kid);if(w){let M=u.contains(document.activeElement);u.outerHTML=String(Rs(w)),M&&((S=h.querySelector(`.offer-age .age-btn[data-arg="${f}"]`))==null||S.focus())}h==null||h.querySelectorAll(".age-btn").forEach(M=>M.setAttribute("aria-pressed",String(M.dataset.arg===f)));let $=Ue.find(M=>M.id===f);J(`Games for ages ${$.name.replace("–"," to ")}.`)},games(){V.right(),location.hash="#/games"},withKid(f){V.right(),location.hash="#/with/"+f},kidGame(f){V.right(),location.hash="#/with/"+f},grown(){location.hash=Q().child.setUp?"#/grown/today":"#/setup"}},mounted(f){let p=f.querySelector(".ring"),h=p==null?void 0:p.querySelector(".ball");if(!h)return;let u=()=>s(h,i(l(p,a)));u(),o=new ResizeObserver(u),o.observe(p)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var rt=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],Ge=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],Ct=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],xa=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],Ht=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],Ds=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],ya=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],Ys={"know-things":[xa],"know-food":[xa],"know-animals":[xa],"spy-clues":[xa],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[Ds],"ask-more":[Ds],routines:[rt],letters:[Ct],"build-words":[Ct],"first-sounds":[Ct],"sound-boxes":[Ct],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[rt],"count-5":[Ht],"count-10":[Ht],patterns:[Ht],"spot-diff":[ya,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],ya],pairs:[ya,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],ya],"pack-bag":[rt,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[rt],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[rt,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[rt,Ge],"ten-frame":[Ht,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[Ge],"backpack-hunt":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],ya],"build-plan":[rt,Ge],"worry-jars":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"comic-chat":[Ge],"market-stall":[Ge],"coin-shop":[Ht],"treasure-map":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"sound-bridge":[Ct],"signal-scan":[Ge,["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"]],"day-planner":[rt,Ge],"thought-detective":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"group-chat":[Ge],"lost-desk":[Ge],"party-budget":[Ht],"word-files":[xa],"word-lab":[Ct]};var ka=["On their own","Glow","Point","Show"];function Vs(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function Fs(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),s=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=s.left-i.left+s.width/2+"px",l.style.top=s.top-i.top+s.height*.6+"px",e.append(l)}}var Gs=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function Zs(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${Gs[t%Gs.length]}"><span></span></button>`}var ee={bubbles:{id:"bubbles",name:"Bubbles",icon:v.bubbles,intro:"Pop the bubbles!",view(){let e=y(Date.now());return n`<div
        class="reward bubbles ${ye()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${g(Array.from({length:12},(t,a)=>Zs(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,V.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=y(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=Zs(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:v.music,intro:"Tap your friends to make music!",view(){return P={mode:"free",seq:[],pos:0,busy:!1,level:2},n`<div class="reward music" role="group" aria-label="Music circle">
        <div class="music-modes" role="group" aria-label="How to play">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 Play together
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 Copy the song
          </button>
        </div>
        ${yr()?"":n`<p class="music-off" role="status">
              🔇 Sounds are turned off. A grown-up can turn them on in Settings.
            </p>`}
        <div class="ring small music-ring">
          ${z.map((e,t)=>n`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} plays the ${Od[t]}"
              >
                ${g(q(e))}<span class="band-tag" aria-hidden="true">${Pd[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${g(v.music)}</span>
            <p class="song-status"></p>
            <button class="soft-btn song-again" data-act="songAgain" hidden>▶ Hear it again</button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!P.busy&&(Js(e,a),!(P.mode!=="song"||!P.seq.length))){if(P.seq[P.pos]!==a){Ot(t,"Oops! Listen again."),P.pos=0,setTimeout(()=>eo(t),700);return}if(P.pos++,P.pos<P.seq.length){Ot(t,`Your turn: ${P.pos} of ${P.seq.length}`);return}P.busy=!0,Ot(t,`You copied the song! ${"⭐".repeat(P.seq.length-1)}`),setTimeout(()=>{V.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((r,o)=>setTimeout(()=>Xs(r),o*60))},350),setTimeout(()=>{P.level=Math.min(6,P.level+1),Ks(t)},2200)}},mode(e,t){var r;P.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(o=>{let i=o.dataset.arg===P.mode;o.classList.toggle("on",i),o.setAttribute("aria-pressed",String(i))}),(r=t.querySelector(".music-ring"))==null||r.classList.toggle("song-mode",P.mode==="song");let a=t.querySelector(".song-again");if(P.mode==="free"){P.seq=[],P.busy=!1,Ot(t,""),a&&(a.hidden=!0);return}P.level=2,Ks(t)},replay(e){P.mode==="song"&&!P.busy&&(P.pos=0,eo(e))}},garden:{id:"garden",name:"Flower garden",icon:v.garden,intro:"Plant the seeds and water them!",view(){return $e={tool:"",stage:[0,0,0,0,0]},n`<div class="reward garden" role="group" aria-label="Flower garden">
        <p class="garden-status" aria-live="polite">Take the seeds and plant one in each pot.</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${g(Nd)}<b>Seeds</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${g(Cd)}<b>Water</b>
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
                ${g(_s(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){$e.tool=$e.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let r=a.dataset.arg===$e.tool;a.classList.toggle("held",r),a.setAttribute("aria-pressed",String(r))}),V.tap()},pot(e,t,a=$e.tool){var l;let r=t.querySelector(`.garden-pot[data-arg="${e}"]`),o=d=>{let c=t.querySelector(".garden-status");c&&(c.textContent=d)};if(!r)return;let i=$e.stage[e];if(i===3)return o("That one is in flower!");if(!a)return o(i?"Take the water can.":"Take the seeds first.");if(a==="seeds"&&i>0)return o("This pot has a seed. It needs water.");if(a==="water"&&i===0)return o("Plant a seed first.");if($e.stage[e]=i+1,r.innerHTML=_s($e.stage[e],e)+(a==="water"?Hd:""),r.setAttribute("aria-label",`Pot ${e+1}: ${["empty","a seed","a shoot","a flower"][$e.stage[e]]}`),a==="water"?V.note(e+$e.stage[e]*2,"marimba"):V.tap(),$e.stage[e]===3&&V.right(),!$e.stage.filter(d=>d<3).length){o("Your garden is full of flowers! 🦋"),(l=t.querySelector(".garden"))==null||l.classList.add("bloomed"),V.finish();return}o($e.stage.some(d=>d===0)?a==="seeds"?"Planted! Plant the next one, or water it.":"It’s growing! Water it again.":"Water them until they all flower.")},drop(e,t,a){let r=/^pot-(\d)$/.exec(t||"");r&&(e==="seeds"||e==="water")&&this.pot(Number(r[1]),a,e)}}},Us=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],$e={tool:"",stage:[0,0,0,0,0]},Nd='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',Cd='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',Hd='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function _s(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(i=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${Us[t%Us.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${i} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var Od=["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],Pd=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],Bd=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],Ed=[2,0,5,3,6,4,1,7],P={mode:"free",seq:[],pos:0,busy:!1,level:2};function Xs(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function Js(e,t){V.instrument(Bd[t],mt[Ed[t]]),Xs(e)}function Ot(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function Ks(e){let t=y(Date.now()),a=[];for(;a.length<P.level;){let r=t.int(z.length);r!==a.at(-1)&&a.push(r)}P.seq=a,P.pos=0,eo(e)}function eo(e){P.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),Ot(e,"Listen and watch…");let a=e.querySelectorAll(".music-ring .ring-kid"),r=ye()?900:750;P.seq.forEach((o,i)=>setTimeout(()=>{var s;!((s=a[o])!=null&&s.isConnected)||P.mode!=="song"||(a[o].classList.add("lead"),Js(a[o],o),setTimeout(()=>a[o].classList.remove("lead"),r-150))},400+i*r)),setTimeout(()=>{P.mode==="song"&&(P.busy=!1,Ot(e,`Your turn! Play the song: ${P.seq.length} notes.`),t&&(t.hidden=!1))},400+P.seq.length*r)}var to=e=>location.hash=e;function ao(e,t){let a=xe();return t&&a[Ve(t)]?J(t):J(e)}var en=e=>e!=null&&e.band?` look look-${e.band==="5-8"?"explorer":"lab"}`:"";function Pt({tryGoal:e=null,kid:t=null,game:a=null}={}){var po;let r=Q(),o=!e&&t&&z.find(x=>x.id===t)||null,i=e?Wo(e):o?Tr(r,a?[a]:Ia(o,r.child).goals):a?Tr(r,[a]):Eo(r),s=(r.child.rewards||[]).filter(x=>ee[x]),l=e||o||a||s.length<2?"task":"choose";if(!e&&s.length&&l==="task"){let x=(po=[...r.sessions].reverse().find(T=>T.r))==null?void 0:po.r;i.reward=s[(s.indexOf(x)+1)%s.length]||s[0]}let d=null,c=null,f=!1,p=!1,h=!1,u=!0,w=null,$=()=>i.activities[i.index],S=()=>Y($().goalId),M=()=>we[S().template],Re=()=>Q().goals.find(x=>x.id===$().goalId)||{id:$().goalId,targets:null,learned:[]};function qe(){let x=$(),T=S();d=M().make({goal:T,state:Q(),entry:Re(),round:x.done,seed:x.seed,activity:x});let B=Vs(Q(),T.id,d.target);c={level:B,used:B,wrong:0,wrongId:null,wrongSay:"",done:!1},f=!1}function Ze(){!d||p||ao(M().say(d,c),M().id==="find"&&!d.letter?d.target:null)}function nr(){l="task",qe(),C(!0),Ze()}function mn(x){if(e)return;let T=S();te(B=>{B.trials.push({t:Date.now(),g:T.id,x:String(d.target??""),ok:x,p:c.used,w:c.wrong})})}let so=null,De=()=>!!Q().child.voice,lr=()=>Q().child.talk==="all",dr=x=>lr()||String(x).trim().split(/\s+/).length<=4,no=["Yes!","Well done!","Great!","You did it!"];function ot(x,T=!1){var ho;let B=w==null?void 0:w.querySelector(".stage");if(!B||!x)return;let X=B.querySelector(".say-caption"),ve=((ho=w.querySelector(".say-text"))==null?void 0:ho.textContent)||"";if(!T&&ve.includes(x.trim())){X==null||X.classList.add("gone");return}X||(X=document.createElement("p"),X.className="say-caption",X.setAttribute("aria-hidden","true"),B.append(X)),X.textContent=x,X.classList.remove("gone"),clearTimeout(so);let F=De()?4500:Math.max(6e3,2500+x.length*70);so=setTimeout(()=>X.classList.add("gone"),F)}async function lo(x){var B,X,ve;if(!x||!c||c.done)return;let T=M();if(x==="say"){C(),Ze();return}if(x==="step"){V.tap(),c.wrongId=null,C();let F=c.sayNow||((B=T.stepSay)==null?void 0:B.call(T,d,c));c.sayNow=null,F&&(ot(F),dr(F)&&J(F));return}if(x==="miss"){c.wrong++,V.again(),C();let F=c.sayNow;c.sayNow=null,F&&(ot(F),dr(F)&&J(F));return}if(x==="wrong"){c.wrong++,V.again(),c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),C();let F=c.wrongSay||"Not that one.";c.wrongSay="",ot(c.level>=3?`${F} ${T.model(d,c)}`:F),lr()?await J(c.level>=3?`${F} ${T.model(d,c)}`:`${F} ${T.say(d,c)}`):c.level>=3&&await J(T.model(d,c));return}if(x==="right"){c.done=!0,c.wrongId=null,f=!0,(X=T.after)==null||X.call(T,d,c,$()),mn(!0),$().done++,V.right(),C(),(ve=w==null?void 0:w.querySelector(".stage"))==null||ve.classList.add("cheer");let F=c.sayNow;if(c.sayNow=null,ot(F?`${F} ${T.praise(d)}`:T.praise(d)),lr()?(F&&await J(F),await ao(T.praise(d),xe()[Ve("well done")]?"well done":null)):(F&&dr(F)&&await J(F),await ao(no[$().done%no.length],xe()[Ve("well done")]?"well done":null),await Oa(ye()?600:1400)),await Oa(ye()?300:700),!ye()&&T.linger&&await Oa(T.linger(d)),!u)return;bn()}}function bn(){let x=$();if(x.done<x.trials){qe(),C(),Ze();return}if(V.token(),i.index++,i.index<i.activities.length){l="between",C(!0),J(`Next: ${S().activity}.`),setTimeout(()=>u&&l==="between"&&!p&&nr(),ye()?1200:2200);return}wn()}function wn(){if(e||!i.reward)return co();l="reward",C(!0),V.finish(),J(`All done! Now it’s time for ${ee[i.reward].name.toLowerCase()}. ${ee[i.reward].intro}`)}function co(){l="end",e||te(T=>{T.sessions.push({t:Date.now(),n:i.activities.filter(B=>B.done>=B.trials).length,of:i.activities.length,r:i.reward,...o?{k:o.id}:{}})}),C(!0),V.finish();let x=Q().child.name;J(e?"Finished.":`You did it${x?", "+x:""}! Well done!${o?` Thank you for playing with ${o.name}.`:""}`)}function xn(){let x=i.activities.slice(0,i.index+1);!e&&x.some(T=>T.done)&&te(T=>{T.sessions.push({t:Date.now(),n:i.activities.filter(B=>B.done>=B.trials).length,of:i.activities.length,r:null,stopped:!0})}),to(e?"#/grown/library":"#/")}function cr(){let x=i.activities.map((T,B)=>{let X=Y(T.goalId),ve=B<i.index?"done":B===i.index&&l!=="reward"&&l!=="end"?"now":"later";return n`<li
        class="sched ${ve}"
        aria-label="${X.activity}${ve==="done"?", done":ve==="now"?", now":""}"
      >
        <span class="sched-icon">${g(ve==="done"?v.done:we[X.template].icon)}</span
        ><span class="sched-name">${X.activity}</span>
      </li>`});return i.reward&&x.push(n`<li
          class="sched reward-step ${l==="reward"?"now":"later"}"
          aria-label="Then: ${ee[i.reward].name}"
        >
          <span class="sched-icon">${g(ee[i.reward].icon)}</span
          ><span class="sched-name">${ee[i.reward].name}</span>
        </li>`),n`<ol class="schedule" aria-label="Today’s plan">
      ${x}
    </ol>`}function yn(){let x=$();return x?n`<div class="tokens" role="img" aria-label="${x.done} of ${x.trials} stars">
      ${Array.from({length:x.trials},(T,B)=>n`<span class="token ${B<x.done?"got":""} ${B===x.done-1&&(c!=null&&c.done)?"new":""}"
            >${g(bt(B<x.done))}</span
          >`)}
    </div>`:""}function kn(){return n`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(x=>{let T=Y(x.goalId);return n`<li>
            <span class="choose-game-icon" aria-hidden="true">${g(we[T.template].icon)}</span
            >${T.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${s.map(x=>n`<button class="reward-choice" data-act="reward" data-arg="${x}">
              ${g(ee[x].icon)}<b>${ee[x].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function $n(){let x=S();return n`<section class="play between scan-zone${en(x)}">
      ${cr()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${g(we[x.template].icon)}</span>
        <h1 tabindex="-1">${x.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function vn(){let x=S(),T=M();return n`<section class="play task scan-zone${en(x)}" data-template="${T.id}">
      <header class="play-top">
        ${o?n`<span class="buddy ${c.done?"cheer":""}" aria-label="Playing with ${o.name}"
              >${g(q(o,"happy","",ie(Q().child)))}<b>${o.name}</b></span
            >`:""}
        ${e?n`<p class="trying">
              Trying: <b>${x.activity}</b><span class="wide-only"> (not saved to progress)</span>
            </p>`:cr()}${yn()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${x.activity}</h1>
      <p class="say-line" ${De()?"":n`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true">💬</span><span class="say-text">${T.say(d,c)}</span>
      </p>
      <div class="stage ${c.done?"cheer":""}" data-help="${c.level}">
        ${T.view(d,c,$(),x)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${c.level>=3||c.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again">
          ${De()?n`<span aria-hidden="true">🔊</span> Say again`:n`<span aria-hidden="true">💬</span> Show again`}
        </button>
        <button
          class="tool voice-switch ${De()?"":"off"}"
          data-act="voiceSwitch"
          aria-pressed="${De()?"true":"false"}"
          aria-label="${De()?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
        >
          ${De()?n`<span aria-hidden="true">🔊</span> Voice on`:n`<span aria-hidden="true">🔇</span> Voice off`}
        </button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool why-btn" data-act="why" aria-label="Why this game? Notes for grown-ups">
          <span aria-hidden="true">📖</span> Why?
        </button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${c.level?n`<span class="help-level" aria-live="polite">Help: ${ka[c.level]}</span>`:""}
      </footer>
      ${p?h?Tn():Sn():""}
    </section>`}function Tn(){let x=S(),T=Ys[x.id]||[];return n`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">For grown-ups</p>
        <h2 id="why-title">Why “${x.activity}”?</h2>
        <section>
          <h3>What it practises</h3>
          <p>${x.why}</p>
        </section>
        <section>
          <h3>What the research says</h3>
          <p>${x.evidence}</p>
          ${T.length?n`<ul class="why-sources">
                ${T.map(([B,X])=>n`<li><a href="${X}" target="_blank" rel="noopener noreferrer">${B}</a></li>`)}
              </ul>`:""}
        </section>
        <section>
          <h3>How to help</h3>
          <p>${x.how}</p>
        </section>
        <section>
          <h3>Away from the screen</h3>
          <p>${x.away}</p>
        </section>
        <p class="why-limits">
          The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a
          game helps them; that is for you and the child’s teacher or therapist to judge.
        </p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
      </div>
    </div>`}function Sn(){return n`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function Mn(){return n`<section class="play reward-screen scan-zone">
      ${cr()}
      <h1 tabindex="-1">${ee[i.reward].intro}</h1>
      ${ee[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function Ln(){let x=Q().child.name,T=i.activities.reduce((B,X)=>B+X.done,0);return n`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${z.map((B,X)=>n`<span class="end-kid" style="--i:${X}">${g(q(B))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${x?", "+x:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${T} stars">
        ${Array.from({length:Math.min(T,12)},()=>g(bt(!0)))}
      </p>
      <div class="end-actions">
        ${e?n`<button class="big-btn go" data-act="library">Back to the library</button>`:n`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return l==="task"?S().activity:"Play"},render(){return l==="choose"?kn():l==="between"?$n():l==="reward"?Mn():l==="end"?Ln():(d||qe(),vn())},mounted(x){w=x,l==="task"&&c&&!c.done&&Fs(x.querySelector(".stage"),M().cue(d,c),c.level)},unmount(){u=!1,Je()},on:new Proxy({reward(x){i.reward=x,V.tap(),J(`${ee[x].name} at the end. Let’s play!`),nr()},startNext(){nr()},help(){!c||c.done||(c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),C(),c.level>=3&&(ot(M().model(d,c)),J(M().model(d,c))))},again(){!De()&&d&&ot(M().say(d,c),!0),Ze()},voiceSwitch(){let x=!De();te(T=>{T.child.voice=x,T.child.voiceChosen=!0}),Je(),C(),x?Ze():d&&ot("Voice off. A grown-up can read the words aloud.",!0)},pause(){p=!0,h=!1,Je(),C()},why(){p=!0,h=!0,Je(),C()},resume(){p=!1,h=!1,C(),Ze()},stop(){xn()},pop(x,T){ee.bubbles.pop(T,w)},note(x,T){ee.music.note(T,w)},musicMode(x){ee.music.mode(x,w)},songAgain(){ee.music.replay(w)},gardenTool(x){ee.garden.tool(x,w)},pot(x){ee.garden.pot(Number(x),w)},allDone(){co()},home(){to("#/")},library(){to("#/grown/library")},"again-session"(){Se(Pt({kid:t,game:a}))}},{get(x,T){return T in x?x[T]:(B,X)=>{var F;if(l!=="task"||f||p||!d)return;let ve=(F=M().act)==null?void 0:F[T];ve&&lo(ve.call(M().act,d,c,B,$(),S()))}}}),drop(x,T){var B;if(l==="reward"&&((B=ee[i.reward])!=null&&B.drop))return ee[i.reward].drop(x,T,w);l!=="task"||f||p||!d||!M().drop||lo(M().drop(d,c,x,T,$(),S()))}}}var tn=e=>e.ok&&e.p===0&&e.w===0;function tr(e,t){let a=Y(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:_(a,t,e.child)).map(i=>{var h;let s=r.filter(u=>u.x===i),l=s.slice(-5),d=l.filter(tn).length,c=s.slice(-3),f=(h=t.learned)==null?void 0:h.includes(i),p=!f&&c.length===3&&c.every(tn);return{target:i,tries:s.length,lastFive:l.length,ownOfLastFive:d,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:f?"learned":p?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function an(e,t=14,a=null){let r=[],o=new Date;for(let s=t-1;s>=0;s--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-s);r.push({day:kr(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let l=new Date(s.t),d=kr(l.getTime()-l.getTimezoneOffset()*6e4),c=i.get(d);c&&c.levels[Math.max(0,Math.min(3,s.p|0))]++}return r}function rn(e){let t=[];for(let a of e.goals.filter(r=>r.on&&Y(r.id))){let r=Y(a.id),i=tr(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let s=e.trials.filter(l=>l.g===a.id).slice(-9);s.length>=9&&s.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var on=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],nn=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],ln=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],dn=["On their own","With a glow","With pointing","Shown the answer"],or=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",ro=(e,t)=>e.goals.find(a=>a.id===t),Wd=e=>Xe.find(t=>t.id===e.area);function Qd(e){switch(e.template){case"sort":return Object.keys(Wt).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(Rt);case"spy":return Object.keys(Qt);case"build":return va;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Yt;case"catch":return z.map(t=>t.id);case"sequence":return Object.keys(ht);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(Pe);case"pack":return Object.keys(Tt);case"social":return Object.keys(ta);case"move":return Object.keys(ra);case"help":return Object.keys(ia);case"story":return Object.keys(sa);case"model":return Object.keys(da);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(ca);case"soundbox":return Object.keys(Ye);case"thermo":return Object.keys(ha);case"turns":return Object.keys(fa);case"find":return e.variant==="letter"?Oe:null;default:return null}}function sr(e,t){var a,r,o,i,s,l,d,c,f,p,h;if(e.template==="sort")return t.split("|").map(u=>{var w;return((w=Wt[u])==null?void 0:w.name)||u}).join(" / ");if(e.template==="place")return Rt[t]||t;if(e.template==="sequence")return((a=ht[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((r=Pe[t])==null?void 0:r[0])||""})`;if(e.template==="pack")return((o=Tt[t])==null?void 0:o.name)||t;if(e.template==="social")return((i=ta[t])==null?void 0:i.name)||t;if(e.template==="move")return((s=ra[t])==null?void 0:s.name)||t;if(e.template==="help")return((l=ia[t])==null?void 0:l.name)||t;if(e.template==="story")return((d=sa[t])==null?void 0:d.title)||t;if(e.template==="model")return((c=da[t])==null?void 0:c.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((f=ca[t])==null?void 0:f.title)||t;if(e.template==="soundbox")return`${t} (${(Ye[t]||[]).join("-")})`;if(e.template==="thermo")return((p=ha[t])==null?void 0:p.text)||t;if(e.template==="turns")return`Build ${((h=fa[t])==null?void 0:h.name)||t}`;if(e.variant==="letter")return`${t} (${Ta[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let u=z.find(w=>w.id===t);return e.variant==="clue"?`${(u==null?void 0:u.name)||t} (${vt[t]})`:(u==null?void 0:u.name)||t}return m(t)}var rr=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function ir(e="today"){on.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=Q();return n`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?n` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${on.map(([o,i])=>n`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?n`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${Rd()} ${t.message?n`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Dd[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...cn(t),field(r,o){let i=o.dataset.key;te(s=>{s.child[i]=o.type==="range"||i==="activities"?Number(r):r}),C()},band(r){te(o=>{o.child.band=r||""}),C()},check(r,o){te(i=>{i.child[o.dataset.key]=!!r,o.dataset.key==="voice"&&(i.child.voiceChosen=!0)}),C()},progressGoal(r){t.progressGoal=r||null,C()},query(r){t.query=r,C()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{$o(i),t.message="Practice file restored."}catch(s){t.message=s.message||"That file could not be read."}C()})},photo(r,o){let i=r==null?void 0:r[0];i&&qd(i).then(s=>{Dt(Zt(o.dataset.target),s),t.message="Photo saved on this device.",C()})}}}}function Rd(){var t;let e=yo();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":n`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function cn(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(s=>s.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){te(o=>{let i=a(o,r);i.on=!i.on}),C()},openTarget(r){e.open=e.open===r?null:r,C()},addTarget(r){let[o,i]=r.split("::");te(s=>{var f;let l=a(s,o),d=Y(o),c=(f=l.targets)!=null&&f.length?l.targets:[..._(d,null,s.child)];c.includes(i)||c.push(i),l.targets=c}),e.query="",C()},removeTarget(r){let[o,i]=r.split("::");te(s=>{var f;let l=a(s,o),d=Y(o),c=((f=l.targets)!=null&&f.length?l.targets:[..._(d,null,s.child)]).filter(p=>p!==i);l.targets=c.length?c:null}),e.open=null,C()},resetTargets(r){te(o=>{a(o,r).targets=null}),C()},learned(r){let[o,i]=r.split("::");te(s=>{let l=a(s,o);l.learned=t(l.learned||[],i)}),C()},real(r){te(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),C()},removePhoto(r){Dt(Zt(r),null),C()},async rec(r){e.recording=r,C();try{let o=await Ho(3);Dt(Ve(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,C()},listen(r){J(r,{force:!0})},unrecord(r){Dt(Ve(r),null),C()},access(r){te(o=>{o.child.access=r}),C()},helpStyle(r){te(o=>{o.child.help=r}),C()},reward(r){te(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),C()},letter(r){te(o=>{o.child.taught=Oe.filter(i=>t(o.child.taught,r).includes(i))}),C()},exportFile(){let r=new Blob([ko()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",C()},askReset(){e.confirmReset=!e.confirmReset,C()},reset(){xo(),e.confirmReset=!1,e.message="Everything was cleared from this device.",C()},print(){window.print()},tryVoice(){J("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function qd(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),s=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-s)/2,(o.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var Dd={today(e){let t=vr(e),a=e.sessions.slice(-1)[0],r=rn(e),o=e.trials.filter(s=>s.g==="calm-choose").slice(-1)[0],i=e.trials.filter(s=>new Date(s.t).toDateString()===new Date().toDateString()).length;return n` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(s=>{var l;return(l=ee[s])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(s=>{let l=Y(s.id);return n`<li>
              <span class="plan-icon">${g(we[l.template].icon)}</span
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
            ${a?`Last session: ${or(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?n`<p class="calm-note">
                ${b(o.x)} Last calm choice: <b>${m(o.x)}</b> (${or(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(s=>n`<li><b>${Y(s.id).activity}:</b> ${Y(s.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?n`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(s=>n`<li class="tip-${s.kind}">${s.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=xe(),o=["well done","try again","lets play"];return n` <div class="card">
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
        <h2>Games for ages</h2>
        <p class="hint">
          Older children get harder versions of the same games (more to find and remember, counting on and
          adding) and their own stories (losing a game, a new pupil at lunch, a test tomorrow). The child can
          also choose on the welcome screen.
        </p>
        <div class="options">
          ${[["","Follow the age",a.age?`Now: ${ie(a).replace("-","–")}`:"Without an age: 3–5"],...Ue.map(i=>[i.id,i.name,i.about])].map(([i,s,l])=>n`<button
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
        <h2>How your child uses the screen</h2>
        <div class="options">
          ${nn.map(([i,s,l])=>n`<button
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
          ${Object.values(ee).map(i=>n`<button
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
        ${Yd(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Co()?"":n`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>pn(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${Oe.map(i=>n`<button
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
      ${Xe.map(a=>{let r=Te.filter(o=>o.area===a.id);return n`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>Vd(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=an(e,14,a),o=e.goals.filter(i=>Y(i.id)&&e.trials.some(s=>s.g===i.id));return n` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${Te.map(i=>n`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${Zd(r)}
        <p class="legend">
          ${dn.map((i,s)=>n`<span><i style="background:${ln[s]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>Ud(e,i)):n`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return n` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${Xe.map(t=>n`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${Te.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=ro(e,a.id))==null?void 0:o.on;return n`<article class="lib-card">
                  <span class="lib-icon">${g(we[a.template].icon)}</span>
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
        ${ka.map((e,t)=>n`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function Yd(e){let t=Ha();if(!t.length)return"";let a=No();return n`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(r=>n`<option value="${r.name}" ${e.voiceName===r.name?"selected":""}>
              ${r.name} (${r.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var ar,sn;try{(sn=(ar=globalThis.speechSynthesis)==null?void 0:ar.addEventListener)==null||sn.call(ar,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&C()})}catch{}function pn(e,t,a){let r=!!t[Ve(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return n`<li class="rec-row">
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
  </li>`}function Vd(e,t,a){var f,p;let r=ro(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((f=r.targets)!=null&&f.length),i=_(a,r,e.child),s=new Map(tr(e,r).map(h=>[h.target,h])),l=Qd(a),d=xe(),c=(p=t.open)!=null&&p.startsWith(a.id+"::")?t.open.split("::")[1]:null;return n`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${g(we[a.template].icon)}</span>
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
      ${a.evidence?n`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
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
              ${i.map(h=>{var $;let u=s.get(h),w=($=r.learned)==null?void 0:$.includes(h);return n`<button
                  class="chip target ${w?"learned":""} ${(u==null?void 0:u.status)==="ready"?"ready":""} ${c===h?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${h}"
                  aria-expanded="${String(c===h)}"
                >
                  ${w?"★ ":""}${sr(a,h)}${Ut(h)&&rr(a)?" 📷":""}${d[Ve(h)]?" 🎙":""}
                </button>`})}
            </div>
            ${c?Fd(e,t,a,r,c,s.get(c)):""}
            ${Gd(t,a,i,l)}
          </div>`}
  </article>`}function Fd(e,t,a,r,o,i){var c;let s=(c=r.learned)==null?void 0:c.includes(o),l=`${a.id}::${o}`,d=xe();return n`<div class="target-panel">
    ${rr(a)&&$r(o)?n`<div class="tp-pics">${b(o)}${Ut(o)?b(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${sr(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${or(i.lastTime)}.`:"Not practised yet."}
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
        ${rr(a)&&$r(o)?n`<label class="soft-btn file-btn"
                >📷 ${Ut(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${Ut(o)?n`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${rr(a)?pn(o,d,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Gd(e,t,a,r){if(r){let i=r.filter(s=>!a.includes(s));return i.length?n`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(s=>n`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${sr(t,s)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?Bo(e.query,18).filter(i=>!a.includes(i)):[];return n`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
            ${b(i)}<span>${m(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?n`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function Zd(e){let o=Math.max(4,...e.map(c=>c.levels.reduce((f,p)=>f+p,0))),i=(640-28*2)/e.length,s=e.map((c,f)=>{let p=172,h=28+f*i+i*.18,u=c.levels.map(($,S)=>{if(!$)return"";let M=$/o*(200-28*2);return p-=M,`<rect x="${h.toFixed(1)}" y="${p.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${M.toFixed(1)}" fill="${ln[S]}"><title>${c.date.toLocaleDateString()}: ${$} ${dn[S].toLowerCase()}</title></rect>`}).join(""),w=f%2===0||e.length<10?`<text x="${(h+i*.32).toFixed(1)}" y="192" text-anchor="middle">${c.date.getDate()}</text>`:"";return u+w}).join(""),l=e.reduce((c,f)=>c+f.levels.reduce((p,h)=>p+h,0),0),d=e.reduce((c,f)=>c+f.levels[0],0);return n`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${d} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${g(s)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${d} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Ud(e,t){let a=Y(t.id),r=tr(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return n`<div class="card progress-goal" style="--area:${Wd(a).colour}">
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
                <th scope="row">${sr(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":ka[i.lastHelp]}</td>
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
                    ${i.real?or(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?n`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function hn(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=Q(),o=r.child,i=[()=>n`<p>This helps the app talk to your child. It stays on this device.</p>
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
              ${nn.map(([s,l,d])=>n`<button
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
            ${Xe.map(s=>n`<fieldset class="area-pick" style="--area:${s.colour}">
                  <legend>${s.name}</legend>
                  ${Te.filter(l=>l.area===s.id).map(l=>{var c;let d=!!((c=ro(r,l.id))!=null&&c.on);return n`<button
                      class="pick-goal ${d?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!d)}"
                    >
                      <span class="pg-icon">${g(we[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>n`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(ee).map(s=>n`<button
                    class="reward-choice ${o.rewards.includes(s.id)?"on":""}"
                    data-act="reward"
                    data-arg="${s.id}"
                    aria-pressed="${String(!!o.rewards.includes(s.id))}"
                  >
                    ${g(s.icon)}<b>${s.name}</b>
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
      </section>`},on:{...cn({}),field:ir().on.field,check:ir().on.check,next(){e++,C(!0)},back(){e--,C(!0)},finish(){te(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function fn(e){let t=y(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(n`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(f=>n`<button class="gate-answer" data-n="${f}">${f}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,d=()=>{var f;s.remove(),document.removeEventListener("keydown",c,!0),(f=l==null?void 0:l.focus)==null||f.call(l)},c=f=>f.key==="Escape"&&d();s.addEventListener("click",f=>{let p=f.target.closest("button");if(!p&&f.target===s)return d();if(p){if(p.classList.contains("gate-cancel"))return d();Number(p.dataset.n)===o?(d(),e()):(p.classList.add("nope"),p.disabled=!0)}}),document.addEventListener("keydown",c,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}var un={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function _d(e=Q()){return Te.filter(t=>_(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function gn(){return{title:"All games",render(){let e=_d(),t=ie(Q().child),a=o=>n`<button
          class="game-card ${o.band?"band-"+o.band:""}"
          style="--area:${Xe.find(i=>i.id===o.area).colour}"
          data-act="game"
          data-arg="${o.id}"
        >
          <span class="game-icon" aria-hidden="true">${g(we[o.template].icon)}</span>
          <b>${o.activity}</b>${un[o.id]?n`<small>${un[o.id]}</small>`:""}
        </button>`,r=[{id:"5-8",title:"Explorer games · ages 5–8",list:e.filter(o=>o.band==="5-8")},{id:"8-12",title:"Mission lab · ages 8–12",list:e.filter(o=>o.band==="8-12")},{id:"3-5",title:t==="3-5"?"Games":"Games for everyone",list:Xe.flatMap(o=>e.filter(i=>!i.band&&i.area===o.id))}].sort((o,i)=>(i.id===t)-(o.id===t));return n`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        ${r.map(o=>n`<section class="games-group group-${o.id}" aria-labelledby="games-${o.id}">
              <h2 id="games-${o.id}">${o.title}</h2>
              <div class="games-grid">${o.list.map(a)}</div>
            </section>`)}
      </section>`},on:{game(e){V.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){J("Choose a game.")}}}function Kd(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var oo=!1;function io(){if(Kd())return;let[,e="",t="",a=""]=(location.hash||"#/").split("/"),r=Q().child;if((e==="grown"||e==="setup"||e==="try")&&r.lock&&!oo){Se(Jr()),history.replaceState(null,"","#/"),fn(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),oo=!0,io()});return}if(e==="play")return Se(Pt());if(e==="with"&&z.some(i=>i.id===t))return Se(Pt({kid:t,game:Y(a)?a:null}));if(e==="try"&&Y(t))return Se(Pt({tryGoal:t}));if(e==="games")return Se(gn());if(e==="game"&&Y(t))return Se(Pt({game:t}));if(e==="grown")return oo=!0,Se(ir(t||"today"));if(e==="setup")return Se(hn());Se(Jr())}document.documentElement.dataset.access=Q().child.access;vo(document.getElementById("root"));addEventListener("hashchange",io);io();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
