(()=>{var Hp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Pp=e=>String(e??"").replace(/[&<>"']/g,t=>Hp[t]),Ja=class{constructor(t){this.text=t}toString(){return this.text}},u=e=>new Ja(String(e));function Zs(e){return e==null||e===!1?"":e instanceof Ja?e.text:Array.isArray(e)?e.map(Zs).join(""):Pp(e)}function l(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=Zs(t[r])+e[r+1];return new Ja(a)}var er=(e,t=document)=>[...t.querySelectorAll(e)];var Nt=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"Explorer games with their own look, plus harder versions of the others"},{id:"8-12",name:"8–12",about:"Mission lab games with their own look, plus harder versions of the others"}];function le(e={}){if(Nt.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var H=e=>Nt.findIndex(t=>t.id===le(e));var Gs=(e,t)=>({choices:3,trials:3,band:e,...t}),Ct=e=>Gs("5-8",e),Ht=e=>Gs("8-12",e),Xr=[Ct({id:"backpack-hunt",area:"focus",template:"scout",title:"Looks carefully for shapes (5–8)",activity:"Explorer’s backpack",why:"Finds three listed things, shown only as shapes, in a busy scene where some things are half hidden: careful visual search and matching.",how:"Let the child look for a while before helping. Talk about how they found it: “You looked for the round shape.”",away:"Hide three things in a room and give a list of drawn outlines to find them.",evidence:"Searching for targets among distractors practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015), so practise looking with real things too.",targets:["camp","beach","jungle","attic"]}),Ct({id:"build-plan",area:"focus",template:"raft",title:"Follows a picture plan (5–8)",activity:"Build it, step by step",why:"Builds a raft, a tree house or a go-kart by following a numbered picture plan. A part added too early does not fit, and the game says why.",how:"Point to the plan, not the part: “What does step 3 say?” Praise checking the plan.",away:"Use a picture plan for a real job: making a sandwich, building a model, getting dressed.",evidence:"Visual supports and task analysis (breaking a job into ordered steps) are evidence-based practices for autistic children (NCAEP review, Hume et al., 2021). The benefit comes from using plans in real tasks.",targets:["raft","treehouse","kart"]}),Ct({id:"worry-jars",area:"calm",template:"worries",title:"Sorts worries: act or let go (5–8)",activity:"Worry jars",why:"Decides whether a worry is something to act on or something to let float away, then makes a plan or breathes it away.",how:"Use the child’s own worries too. Accept that some worries are mixed; talk about what part they could do something about.",away:"Keep two real jars, or two pockets in a notebook: “I can do something” and “Let it float away.”",evidence:"Problem solving and learning to let go of worries we cannot change are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["homework","rain","jumper","bus","test","dino","laces"]}),Ct({id:"comic-chat",area:"feel",template:"comic",title:"Stays on topic in a chat (5–8)",activity:"Comic chat",why:"Fills Leo’s speech bubbles in a comic: answers that stay on the topic keep the chat going; off-topic or unkind answers show how the friend feels.",how:"Read the comic aloud together and act it out. Ask: “How does the friend feel now?”",away:"Draw a quick comic of a real chat from the day, with stick figures and speech bubbles.",evidence:"Comic strip conversations are widely used with autistic children but have little controlled research. Teaching social skills directly, with practice, has evidence (NCAEP review, Hume et al., 2021).",targets:["puppy","seaside","match","dragon","tooth"],trials:2}),Ct({id:"market-stall",area:"talk",template:"stall",title:"Asks with describing words (5–8)",activity:"Market stall",why:"Builds a request with size, colour and later number words, and gets exactly what the words say from the stall keeper. In My choice the child asks for the one they want and checks what Teddy brought; in Match the order they ask for what a friend wants.",how:"Offer two real objects. Wait for the child to point, sign, speak or use their communication device. Give them the one they chose. In the game, read the finished request aloud together; the child can answer with their usual way of communicating, and a grown-up may tap the tiles for them.",away:"Play shop with real things that differ in size and colour. Hand over exactly what is asked for, however it is asked (pointing, signing, a device or speech), and let the child change their mind.",evidence:"Teaching requests in play, with natural results, is part of naturalistic interventions with good support (NCAEP review, Hume et al., 2021). Describing-word games are common in speech and language therapy but have little direct research.",targets:["apple","ball","gift"]}),Ct({id:"coin-shop",area:"numbers",template:"coins",title:"Pays exact amounts up to 20 (5–8)",activity:"Coin shop",why:"Makes an exact price with 1, 2, 5 and 10 coins, counting on and checking the total before paying.",how:"Encourage starting with the biggest coin that fits. Count on together: “10… 15, 16, 17.”",away:"Use real coins to pay for small things, or play shop at home with price tags.",evidence:"Number skills grow with concrete materials and clear teaching (Building Blocks, What Works Clearinghouse). Money skills learnt in a game still need practice with real coins in real shops.",targets:["7","9","12","13","15","18","20"]}),Ct({id:"treasure-map",area:"words",template:"map",title:"Understands left, right, above, below, between (5–8)",activity:"Treasure map",why:"Follows a position clue on a map to dig up the treasure; wrong squares show just sand.",how:"Point to the landmark first, then talk through the clue: “The hut… left of the hut.”",away:"Hide a treat and give a clue: “It’s between the two cushions.”",evidence:"Position words are taught directly in early language programmes. There is little research on games like this one; practise with real objects and moving the body too.",targets:["between","left","right","above","below"]}),Ct({id:"sound-bridge",area:"read",template:"bridge",title:"Spells words with sh, ch, ck, ng and blends (5–8)",activity:"Sound bridge",why:"Hears a word and fills a bridge with its sounds in order, including two-letter sounds and blends.",how:"Say the word slowly together and tap a finger for each sound. Let the child hear the word again with the picture button.",away:"Write the words on paper with a line for each sound; read them back together.",evidence:"Systematic phonics teaching helps children learn to read and spell (National Reading Panel). The app saves taps, not reading: check reading with books and with a teacher.",targets:["ship","shell","chest","chips","flag","drum","tent","swing","duck","clock","brick","sled","bench","sock"]}),Ht({id:"signal-scan",area:"focus",template:"scanner",title:"Scans by a rule and checks (8–12)",activity:"Signal scanner",why:"Tags every signal that fits a two- or three-part rule among near misses, then runs a check and fixes misses and wrong tags.",how:"Ask the child to say the rule before starting, and to check before pressing the button.",away:"Use the same habit for homework: do it, then check it against the rule or the instructions.",evidence:"Self-monitoring (checking one’s own work) is an evidence-based practice for autistic children and teenagers (NCAEP review, Hume et al., 2021). Attention training on a screen alone transfers little to everyday life (Melby-Lervåg & Hulme, 2013).",targets:["amber-triangle-up","teal-circle","pink-diamond","teal-triangle-down","amber-square","pink-triangle-up"]}),Ht({id:"day-planner",area:"focus",template:"planner",title:"Plans an afternoon (8–12)",activity:"Afternoon planner",why:"Fits tasks with lengths and rules around fixed events on a timeline; early poor choices can leave no room, so the child moves things.",how:"Talk about which task is hardest to fit and place it first. Use real times from the child’s week.",away:"Plan a real afternoon on paper with the child, then check together how it went.",evidence:"Visual schedules and self-management are evidence-based practices (NCAEP review, Hume et al., 2021). Planning learnt in a game needs to be used with real schedules to help.",targets:["football","swim","party","library"],trials:2}),Ht({id:"thought-detective",area:"calm",template:"detective",title:"Checks the evidence for a worried thought (8–12)",activity:"Thought detective",why:"Sorts clues for and against a hot thought, then picks a balanced thought that fits all the clues.",how:"Use the child’s own situations too. The aim is a fairer thought, not a falsely happy one.",away:"When a worried thought comes up, ask: “What are the clues? Is there another explanation?”",evidence:"Checking the evidence for thoughts is part of CBT, which has helped anxious autistic children in trials when adapted for them (Sukhodolsky et al., 2013; later reviews found smaller effects). This game is practice, not treatment.",targets:["wave","quiz","team","reply","frown"],trials:2}),Ht({id:"group-chat",area:"feel",template:"chat",title:"Replies kindly and includes others online (8–12)",activity:"Group chat",why:"Picks replies in a class group chat; kind, on-topic replies are sent, others are held back by a “think first” check. The second turn asks the child to include or help someone.",how:"Talk about how messages can be read differently from how they were meant.",away:"If the child uses group chats, read some together and talk about replies that help.",evidence:"Teaching conversation skills directly, with practice, has evidence for autistic teenagers (for example the PEERS programme; NCAEP review, Hume et al., 2021). There is little research on online chat practice.",targets:["match","project","film","newkid"],trials:2}),Ht({id:"lost-desk",area:"talk",template:"lostdesk",title:"Describes precisely so a listener can find it (8–12)",activity:"Lost property desk",why:"Fills in a lost-property report so that it fits only their own thing; a vague report brings back the wrong one.",how:"Ask: “Could anything else fit what you said?” Praise adding a detail.",away:"Play a describing game: describe one thing in a room until the other person can find it.",evidence:"Describing games where the listener must find the right object are used in speech and language therapy; they have little direct research. Asking for help with clear details is taught in many social-communication programmes (NCAEP review, Hume et al., 2021).",targets:["bottle","backpack","cap"]}),Ht({id:"party-budget",area:"numbers",template:"budget",title:"Plans a party within a budget (8–12)",activity:"Party budget",why:"Picks one thing from each kind on the list, keeps a running total and pays only when the plan fits the budget.",how:"Ask the child to estimate before adding up, then check with the till.",away:"Give a small real budget for a snack or a gift and plan it together.",evidence:"Number skills grow with clear teaching and practice (Building Blocks, What Works Clearinghouse). Money skills need real practice in shops as well as games.",targets:["10","12","18"]}),Ht({id:"word-files",area:"words",template:"wordcase",title:"Works out new words from context (8–12)",activity:"Word detective files",why:"Uses clues in a sentence to work out a new word’s meaning, then picks a sentence that uses the word correctly.",how:"Ask the child to point to the clue before choosing. Use the word again later in the day.",away:"When reading together, stop at a new word and look for clues in the sentence.",evidence:"Teaching word meanings directly and using them helps vocabulary (Marulis & Neuman, 2010). Learning to use context clues is a common part of reading teaching.",targets:["narrow","exhausted","fragile","ancient","reluctant","soggy","furious","vanish"]}),Ht({id:"word-lab",area:"read",template:"wordlab",title:"Builds words with prefixes and suffixes (8–12)",activity:"Word lab",why:"Builds a word from a prefix, a root and a suffix to fit a meaning; the machine shows what the built word really means.",how:"Say each part aloud: “un… happy… unhappy, not happy.” Find more words with the same parts.",away:"Collect words with un-, re- or -less from books and sort them.",evidence:"Teaching how words are built from parts (morphology) helps reading and spelling, especially for children who find reading hard (National Reading Panel; later reviews of morphology teaching). The app saves taps, not reading.",targets:["unhappy","hopeless","careful","refill","preheat","misspell","disagree","kindness","fearless","reread","player","unhelpful"]})],Jr={"5-8":Xr.filter(e=>e.band==="5-8").map(e=>e.id),"8-12":Xr.filter(e=>e.band==="8-12").map(e=>e.id)};var eo=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],ft="satpinmdgockeurhbfljvwxyz".split(""),to={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},ut={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},ba={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},tr={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},ar={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},rr={in:"in",on:"on",under:"under",next:"next to"},Lt={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var rt=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],A=e=>({choices:3,trials:3,...e}),Me=[A({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),A({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),A({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),A({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:tr}),A({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(rr)}),A({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),A({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),A({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(ba),routines:ba}),A({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(ar),clues:ar}),A({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:ft}),A({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:eo}),A({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),A({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),A({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];Me.push(A({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),A({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),A({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),A({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),A({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),A({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),A({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));Me.push(A({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),A({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),A({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),A({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),A({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),A({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),A({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),A({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),A({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),A({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),A({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),A({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),A({id:"tell-my-day",area:"talk",template:"myday",title:"Tells someone about something that really happened",activity:"Tell Me About My Day",why:"A personal story. The child chooses something that really happened today (the playground, lunch, a bus ride…) and builds the story with picture cards in a story strip: who was there, what happened and, from age 5, how it ended. Then they tell the whole story, pointing to each picture in turn. A friend who was not there asks one follow-up question, and the child answers with a card or in their own way: speech, signing, pointing or their communication aid. Every story is the child’s own, so no answer is wrong.",how:"Tell a short story of your own first with the same three cards (“I was at the shop with Grandma. I dropped the eggs. In the end, we laughed.”). Choose an event your child really did today; you can add a photo of the real place to each event in Goals. While they tell, wait and point to the next picture rather than telling it for them. The listener should be someone who missed it.",away:"At home time or tea time, ask someone who was not there to listen. Let your child show two or three photos or drawings from the day and tell who was there, what happened and how it ended. The listener asks one question.",evidence:"For school-age pupils who can name things but find it hard to tell a connected account, narrative intervention with adult modelling, a visual story structure and chances to tell whole stories has the best support (reviews of school-age narrative intervention, e.g. Favot, Carter & Stephenson, 2021). Personal stories are a common target in these programmes. We know of no trial of this game. The app cannot hear the story; it keeps which event was told, not how well.",targets:["slide","sandwich","bus","cake","paint","book","bicycle","bucket"],trials:2}),A({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),A({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),A({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),A({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));Me.push(A({id:"kind-cafe",area:"feel",template:"kindcafe",title:"Notices what a friend needs and helps",activity:"The Kindness Café",why:"Friends come into the café and say what happened (cold, hungry, a birthday, a scary storm). The child works out what each one needs and gives it; a friend’s face changes only when the help fits. Little children see a clear picture with each sentence; older ones read hints instead of plain statements.",how:"Read what each friend says together and ask: “How does Mia feel? What would help?” Praise the noticing, not only the right answer.",away:"When someone in a story, on TV or at home looks upset, stop and wonder together what they need.",evidence:"Teaching social skills directly, with practice and real situations, is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game practises noticing needs; it cannot tell how a child responds to real people.",targets:["cold","icecream","thirsty","hurt","crying","rain","hungry","lonely","birthday","thunder"]}),A({id:"robo-chef",area:"talk",template:"robochef",title:"Builds a clear request from word cards",activity:"Robo-Chef’s kitchen",why:"The child tells Robo-Chef what a friend ordered by building a message from word cards (“I want 2 apples”). Robo-Chef cooks exactly what the message says, so a missing or wrong word shows up on the plate. Ages 3–5 use “I want” and a food, 5–8 add how many, 8–12 order two things with “and”.",how:"Point to each card as the message is read out. If the plate is wrong, ask: “What did the message say?” Then use the same words at snack time.",away:"At snack time, wait for a full request (with a talker, signs, cards or words) and give exactly what was asked, in a playful way.",evidence:"Aided language (AAC) interventions, where a partner models core words and the child builds requests, have good support (Biggs, Carter & Gilson, 2018). Real requests to real people matter most; the app only practises building the message.",targets:["apple","banana","pizza","cookie","egg","toast","carrot","juice","strawberry","cheese"]}),A({id:"body-clues",area:"calm",template:"bodyclues",title:"Notices body clues of a big feeling",activity:"Body clues",why:"Something happens to Sam (losing a race, a loud fire alarm). The child puts each body clue where Sam feels it (a hot face, tight fists, a fast heartbeat), then helps each clue cool down: slow breaths for the heart, stretching the fingers for tight fists. Sam’s body turns from red to cool blue.",how:"Ask: “Where do you feel it when you are cross?” Try each calming idea together for real, slowly. The pairs in the game are examples; let the child find what helps them.",away:"Make a body outline on paper and mark where the child feels big feelings. Practise one calming idea when the child is already calm.",evidence:"Learning to notice body signs of anger or worry is part of CBT programmes with good support for older children (Sukhodolsky et al., 2013). Body-awareness teaching for young children has little controlled research. The game is pretend and never measures how calm a child is.",targets:["race","alarm","test","line","party"]}),A({id:"fair-share",area:"numbers",template:"fairshare",title:"Shares things out fairly",activity:"Fair share picnic",why:"Treats in a basket are dealt onto friends’ plates until everyone has the same, then the bell rings to eat. A friend with fewer says so. Ages 3–5 share between two, 5–8 between up to three, and 8–12 also meet leftovers, which go to the birds.",how:"Deal out loud: “One for you, one for you…” Count each plate together before ringing the bell.",away:"Share real snacks, toys or cards fairly between family members and count them.",evidence:"Number skills grow with clear teaching and lots of practice with real things (Building Blocks, What Works Clearinghouse). Sharing out by dealing is an early way into division.",targets:["2","4","6"],bands:{"5-8":["6","8","9","10","12"],"8-12":["7","9","10","11","13","14"]}}),A({id:"monster-maker",area:"words",template:"monster",title:"Follows describing words",activity:"Monster workshop",why:"An order card describes a monster (“a green monster with three eyes and no horns”). The child builds it from parts and wakes it up; the monster checks itself and says which part does not match the order. Ages 3–5 follow one describing word, 5–8 two, 8–12 three, including “no”.",how:"Read the order together and point to each word as the part goes on. Let the child make up an order for you, too.",away:"Play “draw what I say” with paper and pens, or build a toy from a spoken description.",evidence:"Teaching word meanings directly and using them in play helps vocabulary (Marulis & Neuman, 2010). Following describing words is part of everyday language understanding.",targets:["colour","eyes","legs","horns","mouth","hat"]}),A({id:"rhyme-pond",area:"read",template:"frogs",title:"Hears and finds rhyming words",activity:"Rhyme pond",why:"Frogs whose words rhyme with the big lily pad’s word hop on; a frog that does not rhyme stays on the bank, and the game says why. Ages 3–5 hear and see pictures, 5–8 see a word family in print (cat, hat, mat), and 8–12 meet rhymes spelled differently (bear, chair, hair) and look-alikes that do not rhyme (bear, ear).",how:"Say the words aloud slowly and stretch the ends: “c-at, h-at”. With voice off, read each frog’s word aloud.",away:"Play rhyming games in the car or at bedtime: “I spy something that rhymes with hat.”",evidence:"Phonological awareness, including rhyme, supports early reading when it is taught clearly and linked to letters (National Reading Panel). The app records taps, not reading skill.",targets:["cat","star","cake","goat","frog","bee"],bands:{"5-8":["hat","sun","sock","ring","moon","bed"],"8-12":["bear","kite","shoe","toast","house","tree"]}}),A({id:"garden-robot",area:"think",template:"robot",title:"Plans a sequence of steps",activity:"Garden robot",why:"The child plans the robot’s way to a thirsty plant with arrow cards, then presses Go. The robot follows the plan exactly and leaves a trail, so a wrong arrow shows where the plan went wrong. Ages 3–5 plan a straight line, 5–8 turn a corner, 8–12 go round rocks.",how:"Before pressing Go, trace the plan together with a finger: “Up, up, right…” After a bump, ask which arrow went wrong.",away:"Play “robot” at home: the child gives step-by-step directions to a grown-up who follows them exactly.",evidence:"Planning step by step and checking a plan are parts of executive function. Programming toys are popular in classrooms, but there is little controlled research on them for children with additional needs, so use this as a fun way to talk about plans.",targets:["a","b","c","d"],bands:{"5-8":["e","f","g","h"],"8-12":["i","j","k","l"]}}),A({id:"window-mosaic",area:"focus",template:"mosaic",title:"Copies a pattern carefully",activity:"Window mosaic",why:"The child copies a small coloured card into a big window, square by square, then lets the sun in: squares that do not match are marked. Every colour also has its own shape. Ages 3–5 copy 2 × 2 squares, 5–8 3 × 3, and 8–12 4 × 4.",how:"Encourage checking row by row: “Look at the card, then the window.” Praise careful checking more than speed; there is no timer.",away:"Copy simple bead, block or sticker patterns from a picture.",evidence:"Copying and checking a pattern practises careful looking. Computer attention and memory training on its own transfers little to everyday attention (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015).",targets:["stripes","checks","diagonal","frame","cross"]}));Me.push(A({id:"snail-race",area:"numbers",template:"snail",title:"Counts on along a number line",activity:"Snail race",trials:2,why:"A snail races along a straight, numbered track to the lettuce. The child spins, then moves the snail square by square while counting on (or taps where it lands). Ages 3–5 race to 10, 5–8 to 20. Ages 8–12 race along an empty number line to 100: a card says how far (+34), and the child makes jumps of ten and steps of one, then stops where the snail lands.",how:"Count out loud together as the snail moves: “4… 5, 6!” For older children ask: “How many tens in 34? And ones?”",away:"Play a simple board game with numbered squares in a line, and say the numbers as the counter moves.",evidence:"Playing a straight, numbered board game improved young children’s number sense, counting and number reading in randomised trials (Siegler & Ramani, 2009; rated by the What Works Clearinghouse), though not every outcome improved in every study. The empty number line is a well-tested model for adding and subtracting to 100 (Klein, Beishuizen & Treffers, 1998).",targets:["a","b","c"]}),A({id:"word-chain",area:"read",template:"wordchain",title:"Changes one sound to make a new word",activity:"Wizard word chain",why:"The wizard turns one thing into another by changing one sound: cat → hat → mat. The child sees the next picture, finds which sound changes and puts the new letter in its place; only then does the picture change. Ages 3–5 change the first sound; 5–8 any sound, with sh and ch; 8–12 add or take away a magic e and change vowel spellings (ai, oa).",how:"Say both words slowly together: “c-a-t… h-a-t. Which sound changed?” Point to each letter as you say it.",away:"Make word chains with magnetic letters on the fridge: change one letter and read the new word.",evidence:"Changing one letter at a time and reading the new word is the heart of Word Building, which improved decoding for children with poor reading skills in a randomised trial (McCandliss et al., 2003). Systematic phonics teaching is well supported (National Reading Panel). A game is practice; it does not replace teaching.",targets:["cat","pan","hen","pin"],bands:{"5-8":["bus","pen","ship","log","net"],"8-12":["tap","cub","not","pail","coat"]}}),A({id:"puppet-show",area:"talk",template:"puppets",title:"Builds sentences that say who did what",activity:"Puppet show",why:"A picture shows what happened (the dog chases the cat). The child builds the sentence from cards in coloured places: orange for who does it, green for the doing word, blue for who it happens to. Then the puppets act out exactly that sentence, so swapping the animals makes the cat chase the dog. Ages 3–5 build “who + doing”, 5–8 “who + doing + who”, and 8–12 also passives (“The cat is chased by the dog”).",how:"Point to each colour as you read the sentence. If the puppets do the wrong thing, ask: “Who is chasing in the picture? Which place is for the one who does it?”",away:"Act out sentences with toys: “The bear tickles the duck.” Then swap: “The duck tickles the bear!”",evidence:"Colour-and-shape coding of sentence parts has helped children with developmental language disorder understand and use sentences, including passives, in small trials, mostly by the approach’s developers (reviewed by Balthazar, Ebbels & Zwitserlood, 2020). This game borrows the visual idea; it is not that therapy.",targets:["sleeps","jumps","dances","sings"],bands:{"5-8":["chases","pushes","tickles","hugs","splashes","washes"],"8-12":["chases","pushes","tickles","hugs","splashes","washes"]}}),A({id:"teddy-look",area:"feel",template:"teddylook",title:"Works out what someone else knows and thinks",activity:"Where will Teddy look?",why:"Teddy put his toy in a box and went out. The child moves the toy, then puts Teddy’s thought bubble where Teddy will look first. Teddy looks where HE thinks it is: if he did not see the move, he looks in the old place, and the child shows him where it is now. Sometimes Teddy watches through the window, and then he knows. At 8–12 the toy moves twice and Teddy sees only the first move.",how:"Ask: “Did Teddy see? What does Teddy think?” Point to the thought bubble: “This is what is in Teddy’s head.”",away:"Play hide-and-seek with a toy: “Daddy was not here when we moved it. Where will he look?”",evidence:"Drawing thoughts as thought bubbles helped autistic children pass false-belief tasks in small studies (Wellman et al., 2002). A Cochrane review found that theory-of-mind skills can be taught, but there is little evidence that they carry over to everyday life, so use the same words in real situations.",targets:["away","peek"],bands:{"5-8":["away","peek"],"8-12":["twice","away","peek"]}}),A({id:"brave-steps",area:"calm",template:"brave",title:"Plans small brave steps to face a fear",activity:"Brave steps",why:"A friend is scared of something (dogs, the dark, the loud hand dryer…). The child builds a brave ladder from the smallest step at the bottom to the biggest at the top. Then the friend climbs: on each rung the child helps them stay and breathe until the worry meter goes down, then moves them up. Ages 3–5 build three rungs, 5–8 four, 8–12 five.",how:"Talk about how the worry gets smaller when we stay a little while. Ask: “What would a small first step be for you?” Never push a child up their own ladder: they choose the pace.",away:"If a child has a fear, make a ladder together on paper, with the child choosing the steps. For strong fears, ask a professional for help.",evidence:"Facing a fear in small planned steps (graded exposure) is the active part of CBT for anxiety; in programmes adapted for autistic children, such as Facing Your Fears, more exposure work went with bigger reductions in anxiety. This game only models the idea with a story; it is not treatment.",targets:["dog","dark","water","food"],bands:{"5-8":["dog","dark","dryer","water","food"],"8-12":["dryer","class","dog","dark","food"]}}),A({id:"switch-sort",area:"think",template:"sorter",title:"Switches rules when the sign changes",activity:"Post office switch",why:"Parcels have a colour and a shape. The sign says how to sort them into the mail bags: by colour or by shape. When the bell rings the sign changes, and the child has to switch rules (a red moon goes to the red bag by colour, but to the moon bag by shape). Ages 3–5 switch once, 5–8 twice; 8–12 follow two rules at once: gold-bordered parcels by shape, the others by colour.",how:"When the sign changes, pause and say the new rule out loud together before posting.",away:"Sort socks or toys one way, then say “Now let’s sort them a different way!”",evidence:"This is the Dimensional Change Card Sort, a classic task for flexible thinking (Zelazo, 2006). Reviews found that practising thinking skills with steadily growing challenge helps, but gains in one game may not carry over to other tasks (Diamond & Lee, 2011).",targets:["colour","shape"]}),A({id:"word-web",area:"words",template:"wordweb",title:"Knows what words mean: group, place, use, parts",activity:"Spider’s word web",why:"A word sits in the middle of a spider’s web. On each thread the child puts what we know about it: its group, what you do with it, where you find it, what it has. A card that does not fit is explained (“Can you ride in a banana? Not really!”). When the web is done, the spider says everything the child found. Ages 3–5 fill two threads, 5–8 three, 8–12 four, including the first sound.",how:"When the web is done, say the whole description together. Then try it with a real object in the room.",away:"Play “What do we know about…?” with things at home: group, where it lives, what we do with it, what it has.",evidence:"Building webs of meaning around words (semantic features and categories) helped children and young people with word-finding difficulties in a randomised trial (Ebbels et al., 2012) and a group study (Best et al., 2021); gains were on the practised words and did not always spread to everyday talk.",targets:["apple","car","duck","ball","bed"],bands:{"5-8":["banana","coat","chair","bus","spoon"],"8-12":["shoe","spoon","duck","chair","car"]}}),A({id:"light-toys",area:"focus",template:"lights",title:"Stops and checks before acting",activity:"Traffic light toys",why:"Teddy asks for a toy to be tidied away (“Put the car on the top shelf”). A traffic light says what to do: green means do it, red means stop and keep still, and for 8–12 purple means do the opposite (top ↔ bottom, box ↔ mat). There is no clock: the skill is stopping to check the light before moving.",how:"Before each move, ask: “What colour is the light?” Praise stopping on red as much as moving on green.",away:"Play Red light, green light (and purple light: do the opposite!) when walking or tidying up.",evidence:"Red Light, Purple Light circle-time games, with rules that change and get harder, improved preschool children’s self-regulation in a randomised trial (Tominey & McClelland, 2011); a later trial found gains in the same direction that were not statistically significant (McClelland et al., 2019). Results in a game may not show in class.",targets:["a","b","c"]}),A({id:"barrier-build",area:"talk",template:"barrier",title:"Tells and listens so we build the same thing",activity:"Barrier Builders",why:"A barrier game for one phone and a handful of real blocks. The child sees a model of 2–4 blocks that the grown-up cannot see, and tells them how to build it: by pointing to the pictures, using the talking board or their own communication device, signing or speaking. Then they compare, and swap: the grown-up builds a second model behind the barrier and tells, and the child builds it on the screen. The child is the expert, so a building that does not match is a real reason to say more (“the red one goes on top”), not a mistake. Ages 3–5 use two blocks, 5–8 three, 8–12 up to four.",how:"Stand a book or box lid between you, both with the same blocks. Build exactly what you understood, even if you can guess what was meant, then compare together. If they differ, ask “What is different?” and let the child tell you what to change. When it is your turn to tell, use the same few words: the colour, “on top”, “next to”.",away:"Play it anywhere with two sets of the same things: blocks, cups, pasta shapes or toy cars. Take turns being the one who tells.",evidence:"Barrier games are a long-standing speech and language therapy activity for practising describing and asking for more information (referential communication). We know of no strong trial evidence for barrier games on their own, and a description that works in the game may not carry over to everyday talk. The app only sees taps: whether the child’s message was clear is for the grown-up to judge.",targets:["tower","row","mixed"],trials:2}),A({id:"something-missing",area:"talk",template:"missing",title:"Solves a problem: asks for it, finds another way, asks for help or says “finished”",activity:"Something’s Missing",why:"Everything is ready to paint, but the brush is missing (or the watering can, when the plants need water). The child decides what to do: ask for it (“Brush, please”), find another way (the sponge on the table, or a cup), or ask for help (Teddy comes and they look for it together). They can also say they are finished, and that is respected. Then they paint the picture or water the plants with what they chose, and the picture shows it: a brush makes strokes and a sponge makes prints. Every answer is a good one. Ages 3–5 have two parts to paint or water, older children three.",how:"Let the child choose, and wait before helping. Asking, finding another way and asking for help all count. Afterwards, name what they did: “You asked for the brush!” or “You found another way!” If they say “finished”, accept it: saying no is communicating too. You can see which way they chose in Progress.",away:"Then offer the same chance with real art materials: paint and paper with the brush left out, and a sponge nearby. Wait. Asking for the brush, using the sponge, asking for help or saying “finished” all count. The same works at snack time: a yoghurt without a spoon.",evidence:"Setting up a small, friendly problem, such as a missing item, is a common way for speech and language therapists and AAC practitioners to give a child a reason to communicate. It is often called a communication temptation. We know of no trial of this game. The app does not judge which answer is better. It records which way the child chose, not whether they understood or would do the same in real life.",targets:["paint","water"],trials:2}),A({id:"enough-for-everyone",area:"numbers",template:"enough",title:"Gives one to each person (one-to-one)",activity:"Make Enough for Everyone",why:"Snack time. Teddy shows first: one cup for each person at his table. Then the child sets the next table, one cup for each person sitting there (an empty chair gets none), and checks: “Does everyone have one?” Anyone still without one says so. Only then does another person sit down, and they need one too. Each turn uses a new thing: cups, then plates, then spoons. Ages 3–5 start with two people, 5–8 with three, 8–12 with four; ages 8–12 count first and take that many from the cupboard. This is an early, simpler step before Fair share picnic.",how:"Show it first with real cups: “One for you, one for you.” Point to each person as the cup goes down. Then let the child do the next table, and ask: “Does everyone have one?” Repeat with real cups at lunch.",away:"At lunch or snack, let the child give out the cups (or plates, or spoons): one for each person at the table. When someone new sits down, ask: “Does everyone have one?”",evidence:"One-to-one correspondence (matching one thing to each person) is an early number skill. For pupils who find maths hard, reviews support explicit teaching: the adult models first, then small steps with real objects, then a new example after practice (What Works Clearinghouse practice guide on assisting students struggling with mathematics). We know of no trial of this game. The app records taps and checks; it cannot tell whether the child can do this at a real table.",targets:["cup","plate","spoon"],trials:3}));Me.push(...Xr);var V=e=>Me.find(t=>t.id===e),wa=["know-things","sort-groups","ask-want","routines"];function de(e,t,a){var r,o;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:(o=e.bands)!=null&&o[le(a)]?e.bands[le(a)]:e.id==="letters"?e.letters.filter(i=>a.taught.includes(i)):e.id==="first-sounds"?Object.keys(ut).filter(i=>a.taught.includes(i)):e.id==="sound-boxes"?Object.keys(Lt).filter(i=>Lt[i].join("").split("").every(s=>a.taught.includes(s))):e.id==="build-words"?e.words.filter(i=>[...i].every(s=>a.taught.includes(s))):e.targets}var ao="spotmatch-next-v1",wi="spotmatch-next-media-v1",bi=3e3;function Op(){return{name:"",age:"",band:"",access:"touch",voice:!1,voiceChosen:!1,rate:.95,talk:"short",sounds:!0,voiceName:"",calm:!1,big:!1,slow:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function Us(){return{version:1,child:Op(),goals:wa.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{},home:{saved:[],done:{}}}}var xi=()=>globalThis.AppStorage;function _s(e){var t;try{let a=(t=xi())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function or(e,t){var a;try{(a=xi())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Ks(e){var a,r,o,i,s;let t=Us();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...[.85,.9].includes((a=e.child)==null?void 0:a.rate)?{rate:.95}:{},...(r=e.child)!=null&&r.voiceChosen?{}:{voice:!1},...String((o=e.child)==null?void 0:o.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(n=>n&&typeof n.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-bi):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{},home:{saved:Array.isArray((i=e.home)==null?void 0:i.saved)?e.home.saved.filter(n=>typeof n=="string"):[],done:(s=e.home)!=null&&s.done&&typeof e.home.done=="object"?e.home.done:{}}}}var Re=Ks(_s(ao)),xa=_s(wi)||{},yi=new Set,mi=!1,Y=()=>Re,Ke=()=>xa;function X(e){e(Re),Re.trials.length>bi&&(Re.trials=Re.trials.slice(-bi)),mi||(mi=!0,queueMicrotask(()=>{mi=!1,or(ao,Re);for(let t of yi)t(Re)}))}function ir(e,t){t?xa[e]=t:delete xa[e],or(wi,xa)}function Xs(){Re=Us(),xa={},or(ao,Re),or(wi,xa);for(let e of yi)e(Re)}function Js(){var e,t;return((t=(e=xi())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var en=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:Re},null,2);function tn(e){let t=JSON.parse(e),a=Ks(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");Re=a,or(ao,Re);for(let r of yi)r(Re)}var ge=null,_=null;function an(e){ge=e,ge.addEventListener("click",Bp),ge.addEventListener("pointerdown",Rp),document.addEventListener("keydown",qp,!0),ge.addEventListener("change",Ep),ge.addEventListener("pointerover",Vp),ge.addEventListener("pointerout",Fp)}function Xe(e){var t;(t=_==null?void 0:_.unmount)==null||t.call(_),nn(),_=e,j(!0)}function j(e=!1){var r,o,i,s,n;if(!_||!ge)return;let t=document.activeElement,a=!e&&t&&ge.contains(t)?Wp(t):null;if(ge.innerHTML=String(_.render()),Zp(),_.title&&(document.title=_.title+" · Spot & Match"),a){let d=(r=_.focusPrefer)==null?void 0:r.call(_),p=d&&ki(ge,d)||ki(ge,a)||ki(ge,(o=_.focusLost)==null?void 0:o.call(_));p==null||p.focus({preventScroll:!0})}else e&&(window.scrollTo(0,0),(s=(i=ge.querySelector("[autofocus], h1"))==null?void 0:i.focus)==null||s.call(i,{preventScroll:!0}));(n=_.mounted)==null||n.call(_,ge),Yp()}function ki(e,t){return t&&[...e.querySelectorAll(t)].find(a=>a.tabIndex>=0&&!a.disabled)||null}function Wp(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var oo=!1;function Bp(e){var r;if(oo){oo=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!ge.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=_==null?void 0:_.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function Ep(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!ge.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=_==null?void 0:_.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var G=null;function Rp(e){var a;let t=e.target.closest("[data-drag]");!t||!(_!=null&&_.drop)||t.disabled||e.button>0||(G={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",rn),t.addEventListener("pointerup",Qp,{once:!0}),t.addEventListener("pointercancel",sn,{once:!0}))}function rn(e){if(!G)return;let t=e.clientX-G.x,a=e.clientY-G.y;if(!G.ghost&&Math.hypot(t,a)<10)return;if(!G.ghost){let o=G.el.getBoundingClientRect();G.ghost=G.el.cloneNode(!0),G.ghost.classList.add("drag-ghost"),G.ghost.removeAttribute("data-act"),Object.assign(G.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(G.ghost),G.el.classList.add("drag-source"),G.offset={x:G.x-o.left,y:G.y-o.top}}G.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=on(e.clientX,e.clientY);er("[data-drop].drop-over",ge).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function on(e,t){var r;G!=null&&G.ghost&&(G.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return G!=null&&G.ghost&&(G.ghost.style.visibility=""),a&&ge.contains(a)?a:null}function Qp(e){var o;if(!G)return;let t=!!G.ghost,a=t?on(e.clientX,e.clientY):null,r=G.el.dataset.drag;sn(),t&&(oo=!0,setTimeout(()=>oo=!1,0),a&&((o=_==null?void 0:_.drop)==null||o.call(_,r,a.dataset.drop,a)))}function sn(){var e;G&&(G.el.removeEventListener("pointermove",rn),G.el.classList.remove("drag-source"),(e=G.ghost)==null||e.remove(),er(".drop-over",ge).forEach(t=>t.classList.remove("drop-over")),G=null)}var io=null,ro=-1,Dp=()=>er(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",ge).filter(e=>e.offsetParent!==null);function Yp(){if(nn(),Y().child.access!=="switch"||!ge.querySelector(".scan-zone"))return;ro=-1;let e=()=>{let t=Dp();er(".scan-on",ge).forEach(a=>a.classList.remove("scan-on")),t.length&&(ro=(ro+1)%t.length,t[ro].classList.add("scan-on"))};e(),io=setInterval(e,Y().child.slow?3e3:1800)}function nn(){clearInterval(io),io=null}function qp(e){if(!io||![" ","Enter"].includes(e.key))return;let t=ge.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var $i=null;function Vp(e){if(Y().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout($i),t.classList.add("dwell-on"),$i=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},Y().child.slow?2200:1300))}function Fp(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout($i)}function Zp(){let e=Y().child,t=document.documentElement.dataset;t.access!==e.access&&(t.access=e.access),e.big?t.big="on":delete t.big}var T=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","kind-cafe","teddy-look","take-turns","catch-names","feelings","catch-clues","body-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","robo-chef","puppet-show","barrier-build","something-missing","ask-help","ask-more","know-food","know-things","kind-cafe"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","body-clues","brave-steps","calm-breathe","feelings","calm-choose","window-mosaic"]},offer:"These games help me notice how big my feelings are, calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","enough-for-everyone","snail-race","fair-share","number-track","count-5","patterns","count-10","garden-robot"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","monster-maker","word-web","story-retell","tell-my-day","in-on-under","spy-clues","know-animals","robo-chef"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","rhyme-pond","word-chain","sound-boxes","letters","build-words","monster-maker"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","garden-robot","switch-sort","watch-do","pack-bag","routines","enough-for-everyone","fair-share"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","window-mosaic","light-toys","spot-diff","remember-plan","star-grid","pairs","rhyme-pond"]},offer:"These games help me look carefully, listen and check my work."}],q="#2e3a3f";function Gp(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var Ti={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},Up={"5-8":{leo:["comic-chat","kind-cafe","teddy-look","market-stall","worry-jars","body-clues"],mia:["market-stall","robo-chef","puppet-show","barrier-build","something-missing","comic-chat","coin-shop","kind-cafe"],sam:["worry-jars","body-clues","brave-steps","comic-chat","build-plan","window-mosaic"],ava:["coin-shop","enough-for-everyone","snail-race","fair-share","treasure-map","build-plan","garden-robot"],noah:["treasure-map","monster-maker","word-web","sound-bridge","tell-my-day","backpack-hunt","robo-chef"],zara:["sound-bridge","rhyme-pond","word-chain","treasure-map","market-stall","monster-maker"],ben:["build-plan","garden-robot","switch-sort","backpack-hunt","coin-shop","enough-for-everyone","fair-share"],lily:["backpack-hunt","window-mosaic","light-toys","build-plan","treasure-map","rhyme-pond"]},"8-12":{leo:["group-chat","kind-cafe","teddy-look","lost-desk","thought-detective","body-clues"],mia:["lost-desk","robo-chef","puppet-show","barrier-build","something-missing","group-chat","party-budget","kind-cafe"],sam:["thought-detective","body-clues","brave-steps","group-chat","day-planner","window-mosaic"],ava:["party-budget","fair-share","snail-race","day-planner","signal-scan","garden-robot"],noah:["word-files","monster-maker","word-web","word-lab","tell-my-day","lost-desk","robo-chef"],zara:["word-lab","rhyme-pond","word-chain","word-files","signal-scan","monster-maker"],ben:["day-planner","garden-robot","switch-sort","signal-scan","party-budget","fair-share"],lily:["signal-scan","window-mosaic","light-toys","day-planner","word-lab","rhyme-pond"]}};function no(e,t){var r;let a=(r=Up[le(t)])==null?void 0:r[e.id];return a?{title:e.course.title,goals:a}:e.course}var sr=Object.keys(Ti);function lo(e,t="happy"){let a=Ti[t]||Ti.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${q}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${q}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${q}" stroke-width="2.5"/>${Gp(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${q}"/><circle cx="81" cy="58" r="${r}" fill="${q}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${q}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function so(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var co=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/>`,_p=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${q}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${q}"/>`;function vi(e,t,a="",r){return`${_p(e)}${co(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${lo(e,r)}${so(e,t)}${a}`}function Je(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${q}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${q}"/></g><circle cx="112" cy="186" r="6" fill="${q}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${q}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${q}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${q}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${q}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${q}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${q}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${q}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${q}"/><circle cx="122" cy="187" r="5" fill="${q}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${q}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${q}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${q}"/></g>`;default:return""}}var Kp={"3-5":{lift:0,head:1,size:.8},"5-8":{lift:12,head:.91,size:.9},"8-12":{lift:26,head:.82,size:1}},Xp=(e,t)=>t===1?e:`<g class="kid-head" transform="translate(70 90) scale(${t}) translate(-70 -90)">${e}</g>`;function B(e,t="happy",a="",r=""){let o=Kp[r];if(o)return Jp(e,t,a,o,r);let i;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let s=e.extra==="spinner"?"":e.extra==="cane"?Je(e).slice(Je(e).indexOf("<g fill")):Je(e);i=`${vi(e,"hold","",t)}${s}`}else e.extra==="wheelchair"?i=`${Je(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${q}"/>${co(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${lo(e,t)}${so(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?i=vi(e,"hold",Je(e),t):i=`${vi(e,"wave","",t)}${Je(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${i}</svg>`}function Jp(e,t,a,{lift:r,head:o,size:i},s){let n=a==="hold"&&e.extra!=="wheelchair",d=f=>Xp(lo(e,t)+f,o),p=`<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>`,h;if(e.extra==="wheelchair"){let f=Math.round(r*.5);h=`${Je(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${q}"/><path d="M46 ${96-f}Q70 ${86-f} 94 ${96-f}L98 140H42Z" fill="${e.shirt}" stroke="${q}" stroke-width="2.5" stroke-linejoin="round"/><g transform="translate(0 ${-f})">${p}${d("")}${so(e,a==="hold"?"hold":"wave")}</g>`}else{let f=`<rect x="50" y="${144-r}" width="16" height="${40+r}" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><rect x="74" y="${144-r}" width="16" height="${40+r}" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${q}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${q}"/>`,g=["ear","glasses","hearing"].includes(e.extra)?Je(e):e.extra==="cane"?Je(e).slice(Je(e).indexOf("<g fill")):"",m=!n&&e.extra==="spinner"?Je(e):"",$=e.extra==="aac"?Je(e):"",z=n||e.extra==="aac"?"hold":"wave",L="";!n&&e.extra==="walker"&&(L=`<path d="M18 ${124-r}V184M122 ${124-r}V184M18 ${124-r}H122M18 ${150-r/2}H32M108 ${150-r/2}H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${q}"/><circle cx="122" cy="187" r="5" fill="${q}"/>`),!n&&e.extra==="cane"&&(L=`<path class="kid-cane" d="M124 ${128-r}L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 ${128-r}L134 190" fill="none" stroke="${q}" stroke-width="1" opacity=".35"/>`),h=`${f}<g class="kid-upper" transform="translate(0 ${-r})">${co(e)}${p}${d(g)}${so(e,z)}${$}${m}</g>${L}`}let c=i===1?h:`<g transform="translate(70 190) scale(${i}) translate(-70 -190)">${h}</g>`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t} kid-age-${s}"><ellipse cx="70" cy="194" rx="${Math.round(46*i)}" ry="5" fill="#2e3a3f" opacity=".12"/>${c}</svg>`}function nr(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',r=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${q}" stroke-width="2"/>`,o=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${q}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${q}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${q}"/>`,i=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${co(e)}${r}${o}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${lo(e,t)}${i}</g></svg>`}var lr=null,Si=0,cn=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),Pt=cn;function Ot(){var e;Si++;try{lr==null||lr.pause()}catch{}lr=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function fe(e,{force:t=!1}={}){let a=Y().child;if(!e||!a.voice&&!t)return Promise.resolve();Ot();let r=Ke()[cn(e)];if(r)return new Promise(s=>{let n=new Audio(r);lr=n,n.onended=n.onerror=()=>s(),n.play().catch(()=>s())});let o=globalThis.speechSynthesis;if(!o||typeof SpeechSynthesisUtterance!="function")return Promise.resolve();let i=Si;return eh().then(()=>new Promise(s=>{if(i!==Si)return s();let n=new SpeechSynthesisUtterance(String(e)),d=pn();d&&(n.voice=d),n.lang=(d==null?void 0:d.lang)||"en-GB",n.rate=a.rate||.95,n.pitch=1,n.volume=.9,n.onend=n.onerror=()=>s();try{o.speak(n)}catch{s()}setTimeout(s,9e3)}))}function eh(){return ho().length?Promise.resolve():new Promise(e=>{var r,o;let t=()=>{var i,s;clearTimeout(a),(s=(i=globalThis.speechSynthesis)==null?void 0:i.removeEventListener)==null||s.call(i,"voiceschanged",t),e()},a=setTimeout(t,1500);try{(o=(r=globalThis.speechSynthesis)==null?void 0:r.addEventListener)==null||o.call(r,"voiceschanged",t)}catch{}})}var th=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,ah=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,rh=/natural|neural|enhanced|premium|online|wavenet|siri/i,oh=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function ho(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!oh.test(t.name))}catch{return[]}}function ln(e){let t=0;return th.test(e.name)&&(t+=40),ah.test(e.name)&&(t-=100),rh.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var ya=null;function pn(e=Y().child.voiceName){let t=ho();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return ya&&t.includes(ya)||(ya=[...t].sort((a,r)=>ln(r)-ln(a))[0]),ya}var hn=()=>{var e;return((e=pn(""))==null?void 0:e.name)||""},po,dn;try{(dn=(po=globalThis.speechSynthesis)==null?void 0:po.addEventListener)==null||dn.call(po,"voiceschanged",()=>ya=null)}catch{}var fn=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function un(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=s=>a.push(s.data);let o=new Promise(s=>r.onstop=s);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(s=>s.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(s=>{let n=new FileReader;n.onload=()=>s(n.result),n.readAsDataURL(i)})}var ot=null,dr=null;function gn(){if(ot)return ot.state==="suspended"&&ot.resume().catch(()=>{}),ot;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}ot=new e;let t=ot.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,dr=ot.createGain(),dr.gain.value=.9,dr.connect(t).connect(ot.destination),ot.state==="suspended"&&ot.resume().catch(()=>{}),ot}function ih(){let e=gn();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{ih(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var Mi=()=>!!Y().child.sounds;function gt(e,t,a,{type:r="sine",gain:o=.3,dur:i=.5,partials:s=[],sweep:n=0}){let d=e.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.exponentialRampToValueAtTime(o,a+.012),d.gain.exponentialRampToValueAtTime(1e-4,a+i),d.connect(dr),[[1,1],...s].forEach(([p,h])=>{let c=e.createOscillator(),f=e.createGain();c.type=r,c.frequency.setValueAtTime(t*p,a),n&&c.frequency.exponentialRampToValueAtTime(Math.max(30,t*p*n),a+i),f.gain.value=h,c.connect(f).connect(d),c.start(a),c.stop(a+i+.05)})}function sh(e,t,{dur:a=.12,gain:r=.25,freq:o=1800}={}){let i=Math.floor(e.sampleRate*a),s=e.createBuffer(1,i,e.sampleRate),n=s.getChannelData(0);for(let c=0;c<i;c++)n[c]=(Math.random()*2-1)*(1-c/i);let d=e.createBufferSource(),p=e.createBiquadFilter(),h=e.createGain();d.buffer=s,p.type="bandpass",p.frequency.value=o,h.gain.value=r,d.connect(p).connect(h).connect(dr),d.start(t)}var nh={marimba:(e,t,a)=>gt(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>gt(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>gt(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>gt(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>gt(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>gt(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>gt(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>gt(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{gt(e,160,a,{gain:.7,dur:.35,sweep:.35}),sh(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>gt(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function Wt(e,t="marimba",a=.09){if(!Mi())return;let r=gn();if(r)try{e.forEach((o,i)=>nh[t](r,o,r.currentTime+.02+i*a))}catch{}}var ka=[262,294,330,392,440,523,587,659,784,880],ee={tap:()=>Wt([880],"flute"),right:()=>Wt([523,659,784],"marimba",.08),again:()=>Wt([392,330],"guitar",.12),token:()=>Wt([784,1047],"bell",.08),finish:()=>Wt([523,659,784,1047,1319],"marimba",.1),pop:()=>Wt([700+Math.random()*500],"flute"),note:(e,t="marimba")=>Wt([ka[(e%ka.length+ka.length)%ka.length]],t),instrument:(e,t)=>Wt([t],e)};var Xt=e=>new Promise(t=>setTimeout(t,e)),Ge=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function x(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let s=Math.floor(a()*(i+1));[o[i],o[s]]=[o[s],o[i]]}return o}}}var Li=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var mn=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},lh=null,fo=()=>lh||(lh=new Map(mn().objects.map(e=>[e.id,e]))),cr=e=>fo().has(e),w=e=>{var t;return(((t=fo().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},pr=e=>"photo:"+e,Jt=e=>!!Ke()[pr(e)];function y(e,{photo:t=!1,cls:a=""}={}){let r=t&&Ke()[pr(e)];if(r)return l`<img class="pic photo ${a}" src="${r}" alt="${w(e)}" draggable="false" />`;let o=fo().get(e);return o?l`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${w(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:l`<span class="pic missing ${a}">${w(e)}</span>`}function $a(e){let t=fo().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function bn(e,t=40){let a=e.trim().toLowerCase();return a?mn().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var dh=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function ji(e){let t=e.child.todayAdd;return t&&t.d===new Date().toDateString()&&Array.isArray(t.ids)?t.ids.filter(a=>V(a)):[]}function zi(e){let t=le(e.child);return e.goals.filter(a=>a.on&&V(a.id)&&(t==="3-5"||!wa.includes(a.id)||a.picked))}function Ai(e){let t=le(e.child),a=Math.max(1,e.child.activities||3),r=s=>de(V(s.id),s,e.child).length>0,o=s=>s.map(n=>({e:n,last:dh(e,n.id)})).sort((n,d)=>n.last-d.last).map(n=>n.e),i=zi(e).filter(r);if(!i.length){let s=[];if(t!=="3-5"){let n=new Set(e.goals.filter(d=>!d.on).map(d=>d.id));s=Jr[t].filter(d=>!n.has(d)).map(d=>e.goals.find(p=>p.id===d)||{id:d,on:!0,targets:null,learned:[]})}s.length||(s=wa.map(n=>({id:n,on:!0,targets:null,learned:[]}))),i=s.filter(r)}i=o(i).slice(0,a);for(let s of ji(e))if(!i.some(n=>n.id===s)){let n=e.goals.find(d=>d.id===s)||{id:s,on:!1,targets:null,learned:[]};r(n)&&i.push(n)}return i}function wn(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Ai(e).map((a,r)=>({goalId:a.id,trials:V(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function Ii(e,t,a=Date.now()){let r=t.filter(i=>{let s=V(i),n=e.goals.find(d=>d.id===i);return s&&de(s,n,e.child).length>0}),o=r.length?r:wa.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,s)=>({goalId:i,trials:V(i).trials,done:0,bag:[],seed:a+s*101}))}}function xn(e,t=Date.now()){let a=V(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function k(e,t,a,r,o,i=[]){let s=de(a,t,e.child),n=((t==null?void 0:t.learned)||[]).filter(g=>s.includes(g)),d=s.filter(g=>!n.includes(g)),p=x(o+r*7),h=g=>e.trials.filter(m=>m.g===a.id&&m.x===g).length,c=r%3===2&&n.length?n:d.length?d:s;return p.shuffle(c.filter(g=>!i.includes(g))).sort((g,m)=>h(g)-h(m))[0]??p.pick(s)}var me="#2e3a3f",uo="#c98f5e";function be({holding:e="",mood:t="happy",arms:a,legs:r,behind:o="",wear:i=""}={}){let s="#c98f5e",n="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${me}" opacity=".12"/>${o}<circle cx="40" cy="30" r="15" fill="${s}" stroke="${me}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${s}" stroke="${me}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${n}"/><circle cx="100" cy="30" r="7" fill="${n}"/>${r??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${me}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${s}" stroke="${me}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${me}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${me}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${s}" stroke="${me}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${n}"/><circle cx="58" cy="54" r="4" fill="${me}"/><circle cx="82" cy="54" r="4" fill="${me}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${me}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${me}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${me}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${me}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${me}" stroke-width="2.5" stroke-linecap="round"/>`}${i}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${s}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var go=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${me}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,yn=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${me}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${me}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${me}" stroke-width="3"/></svg>`,kn=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${me}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${me}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,$n='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',mo=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],vn=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${me}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${me}" stroke-width="2"/></svg>`,va=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,U=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,M={find:U('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:U('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:U('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:U('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:U('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:U('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:U('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:U('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:U('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:U('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:U('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:U('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:U('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:U('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:U('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:U('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:U('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:U('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:U('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:U('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:U('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:U('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:U('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:U('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:U('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:U('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:U('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:U('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:U('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:U('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:U('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:U('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:U('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:U('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Tn={id:"find",icon:M.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag),n=x(o+r*13),d=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)+H(t.child)),p=n.shuffle(de(e,a,t.child).filter(h=>h!==s)).slice(0,d-1);return{target:s,items:n.shuffle([s,...p]),letter:e.variant==="letter",photoTurn:r%2===1,last:r>=(i.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?"Everything is in the basket. Take the basket to the till to pay.":e.letter?`Find the letter ${e.target}. ${e.target}, like ${to[e.target]}.`:`Can you find the ${w(e.target)}?`,model:e=>e.phase==="pay"?"Move the basket to the till.":e.letter?`Here is the letter ${e.target}.`:`Here is the ${w(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?l`<span class="letter-card">${i}</span>`:y(i,{photo:e.photoTurn}),o=e.letter?l`<b class="bubble-letter">${e.target}</b>`:t.level>=3?y(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return l`<div class="shop">
      <div class="shop-shelf">
        ${u(vn)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,s)=>l`<div class="shop-row row-${s}">
              ${i.map(n=>l`<button
                    class="thing ${t.wrongId===n?"nope":""} ${e.phase==="pay"&&n===e.target?"bought":""}"
                    data-act="pick"
                    data-arg="${n}"
                    data-drag="${n}"
                    aria-label="${e.letter?"Letter "+n:w(n)}"
                  >
                    ${r(n)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.phase==="pay"?l`<span class="speech-word">Time to pay!</span>`:l`${e.letter?"Letter":l`<span class="speech-word">${w(e.target)}</span>`} ${o}`}
        </div>
        <div class="teddy-wrap">${u(be())}</div>
        ${e.phase==="pay"?l`<button class="till" data-act="pay" data-drop="till" aria-label="The till: pay here">
              ${y("cash-register")}<b>Till</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?u('data-drag="basket"'):""}
          aria-label="Teddy's basket: ${a.bag.length} things"
        >
          ${u(go)}
          <div class="basket-items">
            ${a.bag.map(i=>l`<span class="in-basket"
                  >${e.letter?l`<span class="letter-card small">${i}</span>`:y(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${w(a)}. Find the ${w(e.target)}.`,"wrong"):(r.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?`Yes! The letter ${e.target}. That is everything!`:`Yes! The ${w(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,r){if(e.phase==="pay")return e.phase="paid",t.sayNow=`Beep! Teddy pays for ${r.bag.length} things.`,"right"}},drop(e,t,a,r,o){return a==="basket"?r==="till"?this.act.pay(e,t,null,o):void 0:r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.phase==="paid"?"Shopping done! Teddy says thank you for helping.":e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${w(e.target)} goes in the basket.`};var ch={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},Sn=(e,t)=>{var a;return ch[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},Mn={id:"sort",icon:M.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=de(e,a,t.child);i.pair||(i.pair=s[Math.floor(o/101)%s.length]||"food|toys");let[n,d]=i.pair.split("|"),p=x(o+r*17),h=r%2?d:n,c=i.bins?Object.values(i.bins).flat():[],f=p.pick(e.groups[h].members.filter(g=>!c.includes(g)));return i.bins||(i.bins={[n]:[],[d]:[]}),{groups:[n,d],item:f,answer:h,answerName:Sn(e,h),target:i.pair}},say:e=>`Where does the ${w(e.item)} go?`,model:e=>`The ${w(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return l`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${w(e.item)}: tap a home for it"
        >
          ${y(e.item)}
        </button>
        <span class="thing-name">${w(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return l`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${y(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(s=>l`<span class="in-home">${y(s)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r,o){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${w(e.item)} does not go with the ${Sn(o,a)}. Where does it go?`,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o,i){return this.act.bin(e,t,r,o,i)},praise:e=>`Yes! The ${w(e.item)} goes with the ${e.answerName}.`};var re=(e,t="card")=>e?t==="gap"?l`disabled aria-hidden="true" data-kept="gap"`:l`disabled data-kept="card"`:"",he=e=>e?l`<i class="kept-tick" aria-hidden="true">✓</i>`:"";var ph=["First","Next","Then","Last"],Ln=(e,t)=>e===0?"First":e===t-1?"Last":ph[e]||"Then",jn={id:"sequence",icon:M.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*23),d=e.routines[s]||Object.values(e.routines)[0],p=d.steps,h=p.map((c,f)=>f);for(let c=0;c<6&&h.every((f,g)=>f===g);c++)h=n.shuffle(h);return{target:s,name:d.name||"",steps:p,order:h,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Ln(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return l`<div class="seq">
      ${e.name?l`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([r,o],i)=>{let s=e.placed.includes(i),n=i===e.placed.length;return l`<li
            class="slot ${s?"filled":""} ${n?"next":""}"
            ${n?l`data-drop="slot"`:""}
          >
            <span class="slot-word">${Ln(i,a)}</span>
            ${s?l`${y(r)}<span class="card-words">${o}</span>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.map(r=>l`<button
              ${re(e.placed.includes(r),"card")}
              class="seq-card ${t.wrongId===String(r)?"nope":""}"
              data-act="card"
              data-arg="${r}"
              data-drag="${r}"
              aria-label="${e.steps[r][1]}"
            >
              ${y(e.steps[r][0])}<span class="card-words">${e.steps[r][1]}</span> ${he(e.placed.includes(r))}
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[r][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(r),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var zn={id:"build",icon:M.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*29),d=[...s],p=t.child.calm?[]:n.shuffle(t.child.taught.filter(c=>!d.includes(c)&&ft.includes(c))).slice(0,1),h=n.shuffle([...d.map((c,f)=>({l:c,i:f})),...p.map(c=>({l:c,i:-1}))]).map((c,f)=>({...c,k:f}));return{target:s,letters:d,tiles:h,placed:[],spoken:de(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return l`<div class="build">
      <div class="build-pic">${y(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,r)=>{let o=r<e.placed.length,i=r===e.placed.length;return l`<span
            class="lslot ${o?"filled":""} ${i?"next":""}"
            ${i?l`data-drop="slot"`:""}
            >${o?a:t.level>=3&&i?l`<i class="hint">${a}</i>`:""}</span
          >`})}
      </div>
      <div class="build-tiles">
        ${e.tiles.map(a=>e.placed.includes(a.k)?l`<span class="tile used" aria-hidden="true"></span>`:l`<button
                class="tile ${t.wrongId===String(a.k)?"nope":""}"
                data-act="tile"
                data-arg="${a.k}"
                data-drag="${a.k}"
                aria-label="Letter ${a.l}"
              >
                ${a.l}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${r.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var et={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},hh='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',fh=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],An={id:"place",icon:M.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),n=x(o+r*31),d=de(e,a,t.child).filter(p=>et[p]);return d.length<2&&(d=[...new Set([...d,"on","in"])].slice(0,2)),i.toys||(i.toys=n.shuffle(fh)),{target:s,spots:d,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${w(e.toy)} ${et[e.target].words}.`,model:e=>`${et[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=l`<span class="toy-pic">${y(e.toy)}</span>`;return l`<div class="place">
      <div class="place-scene">
        ${u(kn)}
        ${e.at?l`<span
              class="placed"
              style="left:${et[e.at].toy[0]-et[e.at].toy[2]/2}%;bottom:${100-et[e.at].toy[1]}%;width:${et[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${u(hh)}
        ${e.spots.map(r=>{let[o,i,s,n]=et[r].box;return l`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${s}%;height:${n}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${et[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":l`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${w(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${et[a].words}. Put the ${w(e.toy)} ${et[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${w(e.toy)} is ${et[e.target].words}.`};var In={id:"spy",icon:M.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*37),d=t.child.calm?3:Math.min(mo.length,5+H(t.child)),p=n.shuffle([s,...n.shuffle(de(e,a,t.child).filter(c=>c!==s&&e.clues[c])).slice(0,d-1)]),h=n.shuffle(mo.map((c,f)=>f)).slice(0,p.length);return{target:s,clue:e.clues[s]||"is here",things:p.map((c,f)=>({id:c,spot:mo[h[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${w(e.target)}. The ${w(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return l`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?l`<span class="clue-pic">${y(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${u($n)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return l`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${w(a)}"
          >
            ${y(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${w(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,r){return r==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${w(e.target)} is something that ${e.clue}.`};var hr=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',we={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}},Sa={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"},Bt={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}},uh=e=>`${w(e)}s`,Hn={id:"ask",icon:M.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=t.child.calm,n=de(e,a,t.child),d=x(o+r*41);if(e.variant==="more"){let g=n.filter(z=>Bt[z]),m=g.length?g:Object.keys(Bt);return{more:!0,target:m[(Math.floor(o/7)+r)%m.length],phase:"ask",count:0,need:s?3:5,strip:[]}}i.played||(i.played=[]);let p=n.filter(g=>we[g]),h=p.filter(g=>!i.played.includes(g)),c=s?Math.min(2,e.choices):e.choices,f=d.shuffle(h.length>=2?h:p).slice(0,c);return{more:!1,target:null,things:f,strip:[],phase:"ask",mixup:r===1&&!s&&f.length>1,room:[...i.played],last:r>=(i.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?Bt[e.target].end:e.count?`Teddy stopped. Ask for more ${uh(e.target)}!`:Bt[e.target].start:e.phase==="check"?`Teddy gave you the ${w(e.given)}. Is that what you wanted?`:e.phase==="play"?we[e.target].go:"Which toy do you want to play with? Ask Teddy with the board."},model(e){return e.more?e.phase==="end"?`${Bt[e.target].endTap}.`:"More. I want more.":e.phase==="check"?`If you wanted the ${w(e.asked)}, tap “No”.`:e.phase==="play"?we[e.target].taps?`Tap the ${w(e.target)}.`:`Move the ${w(e.target)} to the ${Sa[we[e.target].spot]}.`:`I want … ${w(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?we[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${we[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?xh(e):gh(e,t)},undo:e=>e.phase==="ask"&&e.strip.length?["clear"]:null,other:e=>!e.more&&e.phase==="ask"?["askOther"]:null,act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},askOther(e,t){if(e.more||e.phase!=="ask")return;let a=Object.keys(we),r=a.filter(i=>!e.things.includes(i)),o=(e.others=(e.others||0)+1)*e.things.length;return e.things=e.things.map((i,s)=>r[(o+s)%r.length]),e.strip=e.strip.filter(i=>i.core),t.sayNow="Something else? Teddy brings other toys.","step"},speak(e,t){var s;if(e.phase!=="ask")return;let a=e.strip.some(n=>n.core),r=(s=e.strip.find(n=>!n.core))==null?void 0:s.id,o=[a?e.more?"more":"I want":"",r?w(r):""].filter(Boolean).join(" "),i=o?`${o[0].toUpperCase()}${o.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${i} ${Bt[e.target].end}`):t.sayNow=`${i} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&r?(e.asked=r,e.mixup?(e.given=e.things.find(n=>n!==r),e.phase="check",t.sayNow=`${i} Teddy gives you … the ${w(e.given)}?`,"step"):Ni(e,t,r,`${i} Here you are!`)):(t.sayNow=a?`${i} … What do you want?`:`${i} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,Ni(e,t,e.asked,`No, I want the ${w(e.asked)}. Oops! Sorry, here is the ${w(e.asked)}.`)},yes(e,t){if(e.phase==="check")return Ni(e,t,e.given,`Yes, the ${w(e.given)} is fine too. Here you are!`)},pickToy(e,t){if(!(e.phase!=="play"||we[e.target].taps))return e.held=!0,t.sayNow=`Now tap the ${Sa[we[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let r=we[e.target].spot;if(r)return a!==r?(t.sayNow=`The ${w(e.target)} goes to the ${Sa[r]}.`,"miss"):(e.phase="done",t.sayNow=we[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!we[e.target].taps))return e.beats++,e.beats>=we[e.target].taps?(e.phase="done",t.sayNow=we[e.target].done,"right"):(t.sayNow="Boom!","step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=Bt[e.target].done,"right"}},drop(e,t,a,r){if(r==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&r!=="strip")return this.act.playAt(e,t,r)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?"You told Teddy “No” and asked again. That fixed it!":`You asked for the ${w(e.target)}, and you played with it.`;return e.last?`${t} Look at your playroom!`:t}};function Ni(e,t,a,r){return e.target=a,e.phase="play",t.sayNow=`${r} ${we[a].go}`,"step"}function Nn(e,t,a){let r=e.phase==="play"&&we[e.target].spot===t,o=l`${t==="teddy"?l`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${u(be())}</span>`:y(t)}${a.map(i=>l`<span class="room-toy ${i===e.target?"new":""} at-${t}">${y(i)}</span>`)}`;return r?l`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${Sa[t]}"
      >
        ${o}
      </button>`:l`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${Sa[t]}"
        >${o}</span
      >`}function gh(e,t){let a=e.phase==="done",r=[...e.room,...a?[e.target]:[]],o=new Set(r.map(n=>we[n].spot).filter(Boolean));e.phase==="play"&&we[e.target].spot&&o.add(we[e.target].spot),o.delete("teddy");let i=r.filter(n=>we[n].taps),s=e.things.filter(n=>n!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return l`<div class="ask want">
    <div class="ask-room" aria-label="Playroom">
      <div class="ask-shelf" role="img" aria-label="Teddy’s shelf: ${s.map(w).join(", ")}">
        ${s.map(n=>l`<span class="shelf-toy">${y(n)}</span>`)}
      </div>
      <div class="ask-floor">
        ${Nn(e,"teddy",r.filter(n=>we[n].spot==="teddy"))}
        ${[...o].map(n=>Nn(e,n,r.filter(d=>we[d].spot===n)))}
        ${i.length?l`<span class="room-spot spot-drum">${y("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${mh(e,t)}</div>
  </div>`}function mh(e,t){if(e.phase==="check")return l`<div class="ask-given">
        <span class="given-toy" aria-label="Teddy gave you the ${w(e.given)}">${y(e.given)}</span>
        <p>Teddy gave you the <b>${w(e.given)}</b>. You asked for the <b>${w(e.asked)}</b>.</p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${u(hr("no"))}<b>No, I want ${w(e.asked)}</b>
        </button>
        <button class="aac core yes" data-act="yes">${u(hr("yes"))}<b>Yes, that is fine</b></button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=we[e.target];return l`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?l`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="Tap the drum"
              >
                ${y(e.target)}
              </button>
              <span class="beats" aria-label="${e.beats} of ${a.taps}">
                ${Array.from({length:a.taps},(r,o)=>l`<span class="${o<e.beats?"on":""}"></span>`)}
              </span>`:l`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="pickToy"
              data-drag="${e.target}"
              aria-label="${w(e.target)}: pick it up, then tap the ${Sa[a.spot]}"
            >
              ${y(e.target)}
            </button>`}
    </div>`}return l`${Pn(e,"I want")}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">${u(hr("want"))}<b>I want</b></button>
      ${e.things.map(a=>l`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${y(a)}<b>${w(a)}</b>
          </button>`)}
    </div>`}function Pn(e,t){return l`<div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
    ${e.strip.length?e.strip.map(a=>l`<span class="strip-card ${a.core?"core":""}"
              >${a.core?u(hr(e.more?"more":"want")):y(a.id)}<b
                >${a.core?t:w(a.id)}</b
              ></span
            >`):l`<span class="strip-empty">Tap the cards to make a sentence</span>`}
    <button
      class="speak"
      data-act="speak"
      aria-label="Speak the sentence"
      ${e.strip.length?"":"disabled"}
    >
      🔊
    </button>
    ${e.strip.length?l`<button class="clear" data-act="clear" aria-label="Clear the sentence">✕</button>`:""}
  </div>`}var Ta=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],bh=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],wh=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Cn(e,t){if(t==="tower")return l`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(r,o)=>l`<span class="blk" style="--i:${o};--c:${Ta[o%Ta.length]}"></span>`)}</span
    >`;if(t==="bunch"){let r=bh.slice(0,e.count);return u(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true">${r.map(([o,i])=>`<path d="M${o} ${i+22}Q${(o+40)/2+6} ${(i+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}${r.map(([o,i],s)=>`<g class="bln" style="--i:${s}"><ellipse cx="${o}" cy="${i}" rx="16" ry="20" fill="${Ta[s%Ta.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o-3} ${i+20}L${o} ${i+25}L${o+3} ${i+20}Z" fill="${Ta[s%Ta.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${o-6}" cy="${i-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=wh.slice(0,e.count);return u(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([r,o])=>`<g><circle cx="${r}" cy="${o}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${r} ${o-11}L${r+1} ${o-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${r+1} ${o-15}Q${r+7} ${o-19} ${r+9} ${o-14}Q${r+4} ${o-12} ${r+1} ${o-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function xh(e){let t=Bt[e.target],a=e.phase==="end",r=e.phase==="done",o=l`<span class="more-teddy"
      ><span class="teddy-wrap">${u(be())}</span>${t.kind==="bunch"?Cn(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Cn(e,t.kind)}`;return l`<div class="ask more k-${t.kind} ${r?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${e.count} of ${e.need}"><b>${e.count}</b> of ${e.need}</span>
      ${a?l`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${o}
          </button>`:l`<div class="more-play">${o}</div>`}
    </div>
    <div class="ask-board">
      ${a||r?l`<p class="hand-label">${r?t.done:t.end}</p>`:l`${Pn(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${u(hr("more"))}<b>more</b>
              </button>
            </div>`}
    </div>
  </div>`}var fr={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}},On=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]],yh=["happy","ok","upset","upset"],kh='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',Ci=3,$h=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,vh=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Wn={id:"calm",icon:M.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[r,o]=On[(a+t)%On.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:r,worry:o}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?"Breathe slowly with Teddy: tap the breath bubble.":e.picked?`Give the ${w(e.picked)} to Teddy.`:`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.given?"In … and out. Tap the bubble for each slow breath.":e.picked?`Move the ${w(e.picked)} to Teddy.`:"Choose any one. What helps you?":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Th(e,t);let a=e.phase==="out";return l`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${Ci} breaths">
        ${Array.from({length:Ci},(r,o)=>l`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${u($h(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${u(vh(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=Ci?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!fr[a]))return e.picked=a,e.held=!0,t.sayNow=`The ${w(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=`${fr[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?"In … and out. A bit calmer.":"In … and out. Nearly calm.","step"):"right"}},drop(e,t,a,r){if(!(!e.choose||r!=="teddy")&&fr[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`Teddy is calm again. The ${w(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:"Three slow breaths. Well done."};function Th(e,t){let a=e.given?fr[e.picked]:null,r=l`<div class="calm-meter" role="img" aria-label="Teddy’s feelings: ${e.level} of 3">
    ${[3,2,1].map(i=>l`<span class="${i<=e.level?`on l${i}`:""}"></span>`)}
    <b>${e.level>=3?"Big":e.level===2?"Smaller":e.level===1?"Small":"Calm"}</b>
  </div>`,o=l`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${u(be({mood:yh[e.level],holding:(a==null?void 0:a.at)==="wrap"?kh:""}))}
    ${a&&a.at!=="wrap"?l`<span class="calm-used">${y(e.picked)}</span>`:""}
  </span>`;return l`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${y(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?o:l`<button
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
    ${e.given?l`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>Slow breath</b>
          </button>
          <p>${a.use}</p>
        </div>`:l`<div class="calm-grid">
          ${Object.keys(fr).map(i=>l`<button
                class="calm-card ${e.picked===i?"chosen":""}"
                data-act="calm"
                data-arg="${i}"
                data-drag="${i}"
              >
                ${y(i)}<b>${w(i)}</b>
              </button>`)}
        </div>`}
  </div>`}var Le="#2e3a3f",tt=(e,t,a,r,o="")=>`<image class="${o}" href="${$a(e)}" x="${t}" y="${a}" width="${r}" height="${r}"/>`,bo=(e,t)=>e==="r"?t:-t;function Ma(e,t){let[a,r]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],o=r+bo(e,t)*Math.PI/180;return[a+34.5*Math.cos(o),104+34.5*Math.sin(o)]}function W(e,t=0,{hold:a="",motion:r="",sleeve:o="",size:i=38,from:s=0}={}){let[n,d,p]=e==="r"?[100,116,106]:[40,24,34],h=bo(e,t),c=a&&!a.startsWith("<")?tt(a,p-i/2,138-i/2,i,"t-held"):a,f=c?`<g class="t-hold" style="transform-origin:${p}px 138px">${c}</g>`:"";return`<g class="t-arm t-arm-${e} ${h?r:""}" style="--rot:${h}deg;--back:${-h}deg;--from:${bo(e,s)}deg;--from-back:${-bo(e,s)}deg"><path d="M${n} 104Q${d} 122 ${p} 138" fill="none" stroke="${o||uo}" stroke-width="13" stroke-linecap="round"/>${o?`<circle cx="${p}" cy="138" r="6.5" fill="${uo}"/>`:""}${f}</g>`}function La({lift:e=0,close:t=0}={}){let a=(r,o,i)=>`<g class="t-leg ${o}" style="--rot:${i}deg;transform-origin:${r+9}px 152px"><rect x="${r}" y="150" width="18" height="40" rx="8" fill="${uo}" stroke="${Le}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function mt({arms:e,legs:t,wear:a="",behind:r="",holding:o="",back:i="",front:s="",cls:n="",box:d="-10 -14 250 214"}){let p=be({arms:e,legs:t,wear:a,behind:r,holding:o}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${n}" viewBox="${d}" aria-hidden="true">${i}<g class="actor-bear">${p}</g>${s}</svg>`}var Sh={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","The ducks swim away. Quack!"],egg:["bowl","Crack, crack! Teddy makes pancakes."]},Hi=e=>Sh[e]||["eat","Munch, munch! Teddy eats them one by one."],Bn=(e,t)=>`${e} ${w(t)}${e===1||w(t).endsWith("s")?"":"s"}`,Mh=e=>l`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>l`<i></i>`)}</span>`,En={id:"count",icon:M.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*43),[d,p]=String(s).split("+").map(Number),h=p?d:0,c=Math.max(1,Math.min(10,p||d||3)),f=h+c;return{target:s,n:f,have:h,add:c,sum:h>0&&le(t.child)==="8-12",thing:n.pick(e.things),pile:Math.min(12,Math.max(3,c+2+n.int(2))),moved:[]}},say:e=>e.sum?`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:`Teddy wants ${Bn(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?`One more. Count with me: ${e.have+e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?Lh(e):l`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${u(be())}</div>
        <div class="speech count-speech">
          ${e.sum?l`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:l`<b class="count-num">${e.n}</b>`}
          ${y(e.thing,{cls:"speech-thing"})} ${t.level>=3?Mh(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?l`<span class="pile-gap" aria-hidden="true"></span>`:l`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${w(e.thing)}: put on the plate"
                >
                  ${y(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.have+e.moved.length}"
          >
            ${e.have?l`<span class="count-bag" role="img" aria-label="A bag of ${e.have} ${w(e.thing)}"
                  >${y(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,r)=>l`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${w(e.thing)} ${r+1}: take it back"
                >
                  ${y(e.thing)}<span class="count-tag">${e.have+r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>`${e.sum?`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${Bn(e.n,e.thing)}. ${Hi(e.thing)[1]}`};function Lh(e){let[t]=Hi(e.thing),a=Array.from({length:e.n},(o,i)=>i),r=u(mt({arms:t==="eat"?W("l")+W("r",152,{hold:e.thing,motion:"rub",size:30}):W("l",-36)+W("r",-36),box:"-10 -14 160 214"}));return l`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${r}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${Hi(e.thing)[1]}">
      ${t==="bowl"?l`<span class="use-bowl">${y("bowl")}</span>`:""}
      ${a.map(o=>l`<span class="use-thing" style="--k:${o}">${y(e.thing)}</span>`)}
      ${t==="bowl"?l`<span class="use-made">${y("pancake")}</span>`:""}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var Rn={id:"pairs",icon:M.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*47),d=Math.max(2,Math.min(8,Number(s)||3)),p=n.shuffle(e.pool).slice(0,d);return{target:s,cards:n.shuffle([...p,...p]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${w(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return l`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return l`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?w(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${y(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=w(o),"step";let[i,s]=e.open;return e.cards[i]===e.cards[s]?(e.matched.push(i,s),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${w(o)}. A pair!`,"step")):(t.sayNow=`${w(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var Dn={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function Qn(e){let t=Dn[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Yn={id:"pattern",icon:M.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=x(o+r*53),n=s.shuffle(Object.keys(Dn)),d=[...new Set(i)],p=[...i].map(m=>n[d.indexOf(m)]),h=p.length===2?8:Math.max(9,p.length*2+2),c=Array.from({length:h},(m,$)=>p[$%p.length]),f=[...new Set(p)],g=s.shuffle(t.child.calm?f:[...f,n.find(m=>!f.includes(m))]);return{target:i,beads:c,shown:h-2,options:g}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return l`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>l`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?l`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?u(Qn(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>l`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${u(Qn(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var qn={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},ja={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}},ur=(e,t)=>e.replaceAll("{n}",t.friend.name);function Vn(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Fn={id:"feel",icon:M.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*59),d=n.pick(T),[p,h]=n.pick(qn[s]||qn.happy),c=de(e,a,t.child).filter($=>sr.includes($)),f=(c.length>=3?c:sr).filter($=>$!==s),g=n.shuffle([s,...n.shuffle(f).slice(0,t.child.calm?1:2+H(t.child))]),m=n.shuffle(["good","bad"]);return{target:s,friend:d,prop:p,story:h.replace("{n}",d.name),choices:g,kind:m,answered:!1}},say:e=>e.answered?`${e.friend.name} feels ${e.target}. What could you do? Give ${e.friend.name} a kind card.`:`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?`Kind: ${ur(ja[e.target].good[1],e).toLowerCase()}.`:`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return l`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${u(B(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${y(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?l`<p class="feel-question">
              <span class="feel-named">${u(Vn(e.target))}</span> ${e.friend.name} feels
              <b>${e.target}</b>. What could you do?
            </p>
            <div class="feel-kinds" role="group" aria-label="What could you do?">
              ${e.kind.map(a=>{let[r,o]=ja[e.target][a];return l`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${r}</span><b>${ur(o,e)}</b>
                </button>`})}
            </div>`:l`<p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
            <div class="feel-choices">
              ${e.choices.map(a=>l`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${u(Vn(a))}<b>${a}</b>
                  </button>`)}
            </div>`}
      ${e.helped?l`<p class="feel-help" role="status">${ur(ja[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=`Yes, ${e.friend.name} feels ${e.target}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!ja[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=`${ur(ja[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,r){if(r==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>`${ur(ja[e.target].good[2],e)} You were a good friend.`};var za={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},Zn={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},Gn='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',Oe=e=>{var t;return((t=T.find(a=>a.id===e))==null?void 0:t.name)||e},Un={id:"catch",icon:M.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*61),d=t.child.calm?n.shuffle([s,...n.shuffle(T.map(f=>f.id).filter(f=>f!==s)).slice(0,3)]):T.map(f=>f.id),p=e.variant==="clue",h=(p||t.child.calm?2:3)+(t.child.calm?0:H(t.child)),c=[s];for(;c.length<h;){let f=n.pick(d.filter(g=>g!==c.at(-1)&&!c.includes(g)));c.push(f)}return{target:s,clue:p,friends:d,chain:c,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?`${Oe(e.caught)} has the ball!`:Pi(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return`Here is ${Oe(t)}. ${e.clue?Oe(t)+" "+za[t].replace("who ","")+".":""}`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught),o=e.friends.indexOf(e.from),i=e.chain[e.k],s=e.k>=e.chain.length;return l`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${s?l`<b>${Oe(e.caught)}</b> has the ball!`:e.clue?l`${e.caught?l`<b>${Oe(e.caught)}</b> has it. `:""}Throw to the friend
                <b>${za[i]}</b>.`:l`${e.caught?l`<b>${Oe(e.caught)}</b> has it. `:""}Throw to <b>${Oe(i)}</b>.`}
        <span class="catch-dots" aria-label="${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches"
          >${e.chain.map((n,d)=>l`<i class="${d<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((n,d)=>{let p=T.find(h=>h.id===n);return l`<button
            class="ring-kid ${t.wrongId===n?"nope":""} ${e.caught===n?"caught":""}"
            style="--i:${d}"
            data-act="throw"
            data-arg="${n}"
            data-drop="${n}"
            aria-label="${p.name}"
          >
            ${u(B(p,"happy",e.caught===n?"hold":""))}<span class="kid-name">${p.name}</span>
          </button>`})}
        ${e.caught?l`<button
              class="catch-ball flown ${o>=0?"pass":""} ${s?"":"held"}"
              style="--i:${r};--f:${o}"
              ${s?"disabled":l`data-drag="ball" data-act="hear"`}
              aria-label="${Oe(e.caught)} has the ball"
            >
              ${u(Gn)}
            </button>`:l`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${u(Gn)}
            </button>`}
      </div>
      ${e.caught?l`<p class="feel-help" role="status">${Zn[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let r=e.chain[e.k];if(!(!r||!a||a==="ball"))return a===e.caught?(t.sayNow=`${Oe(a)} has the ball now. ${Pi(e,r)}`,"say"):a!==r?(t.wrongId=a,t.wrongSay=e.clue?`That is ${Oe(a)}. Find the friend ${za[r]}.`:`That is ${Oe(a)}. Where is ${Oe(r)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=`${Oe(a)} caught it! ${Pi(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${Oe(e.caught)} caught it! ${Zn[e.caught]}`};function Pi(e,t){return e.clue?`Throw the ball to the friend ${za[t]}.`:`Throw the ball to ${Oe(t)}.`}var Wi={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},_n={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var jh=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],Oi=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${_n[e]}" fill="${Wi[t][0]}" stroke="${Wi[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,ea=(e,t)=>`${e} ${t==="circle"?"ball":t}`,Kn={id:"hunt",icon:M.hunt,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),n=x(o+r*43),d=Number(s)||12;t.child.calm?d=Math.min(d,9):d=Math.min(20,d+4*H(t.child));let p=d<=9?3:d<=16?4:5,h=Math.max(2,Math.round(d/3));i.look||(i.look=n.shuffle(jh));let[c,f]=i.look[r%i.look.length],g=Object.keys(Wi).filter(L=>L!==c),m=Object.keys(_n).filter(L=>L!==f),$=[];for(let L=0;$.length<d-h;L++)$.push(L%2?{shape:f,colour:n.pick(g)}:{shape:n.pick(m),colour:L%4?c:n.pick(g)});let z=n.shuffle([...Array.from({length:h},()=>({shape:f,colour:c,hit:!0})),...$]).map((L,se)=>({...L,i:se,found:!1}));return{target:String(d),size:d,cols:p,colour:c,shape:f,items:z,want:h,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${ea(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${ea(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(r=>r.found).length;return l`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${u(Oi(e.shape,e.colour))}</span>
        <span>Find every <b>${ea(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((r,o)=>{let i=Math.floor(o/e.cols);return l`<button
            class="hunt-item ${r.found?"found":""} ${t.wrongId===String(r.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${r.i}"
            ${r.found?"":l`data-drag="${r.i}"`}
            aria-label="${ea(r.colour,r.shape)}${r.found?", found":""}"
          >
            ${u(Oi(r.shape,r.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(r=>r.found).map(r=>l`<span class="jar-item">${u(Oi(r.shape,r.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let r=e.items[Number(a)];if(!(!r||r.found)){if(!r.hit)return t.wrongId=a,t.wrongSay=`That is a ${ea(r.colour,r.shape)}. We are looking for ${ea(e.colour,e.shape)}s.`,"wrong";if(r.found=!0,e.check!==null){let o=e.items.findIndex(i=>i.hit&&!i.found);e.check=o<0?null:Math.floor(o/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(r=>r.hit&&!r.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,r){return r==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${ea(e.colour,e.shape)}s, and you checked. Great looking!`};var zh=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],ta={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},gr=e=>`${ta[e.place].verb} the ${w(e.thing)} ${ta[e.place].words}`,Bi=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),Xn={id:"follow",icon:M.follow,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=x(o+r*47),n=Math.max(1,Math.min(3,Number(i)||2))+H(t.child),d=s.shuffle(zh).slice(0,n+(t.child.calm?1:2)),p=d.slice(0,n).map(h=>({thing:h,place:s.pick(Object.keys(ta))}));for(let h=1;h<p.length;h++)p[h].place===p[h-1].place&&(p[h].place=s.pick(Object.keys(ta).filter(c=>c!==p[h-1].place)));return{target:String(n),steps:p,mat:s.shuffle(d),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${Bi(e.steps.map(gr))}. What’s next?`:`Listen. Teddy says: ${Bi(e.steps.map(gr))}.`,model:e=>{let t=e.steps[e.done];return t?`${gr(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=r=>r.map(o=>l`<span class="in-it">${y(o)}</span>`);return l`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?l`<ol class="follow-steps">
              ${e.steps.map((r,o)=>l`<li class="${o<e.done?"did":o===e.done?"now":""}">
                    ${y(r.thing)}<span>${gr(r)}</span>
                  </li>`)}
            </ol>`:l`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(ta).map(([r,o])=>l`<button
              class="follow-place place-${r} ${t.wrongId===r?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${r}"
              data-drop="${r}"
              aria-label="${r==="teddy"?"Teddy":"the "+r}${e.at[r].length?", has "+e.at[r].map(w).join(" and "):""}"
            >
              ${r==="teddy"?l`<span class="follow-teddy"
                    >${u(be())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:l`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[r])}</span>${u(r==="box"?yn("#7cc4a4"):go)}</span
                  >`}
              <b>${r==="teddy"?"Teddy":r}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(r=>!Object.values(e.at).flat().includes(r)).map(r=>l`<button
                class="thing follow-thing ${e.held===r?"held":""} ${t.wrongId===r?"nope":""}"
                data-act="thing"
                data-arg="${r}"
                data-drag="${r}"
                aria-pressed="${String(e.held===r)}"
                aria-label="${w(r)}"
              >
                ${y(r)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?w(a):null,"step"},place(e,t,a){let r=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(r){if(e.held!==r.thing||a!==r.place){t.wrongId=e.held!==r.thing?e.held:a;let o=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=o>e.done?`Nearly! The ${w(e.held)} comes later.`:o===e.done?`The ${w(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${ta[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,r){if(ta[r])return e.held=a,this.act.place(e,t,r)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${Bi(e.steps.map(gr))}.`};var Ri='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',Ei=Ri.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),Ah=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,Jn={id:"track",icon:M.track,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=x(o+r*53),n=Number(i)||10,d=Array.from({length:n},()=>s.next()<.5?1:2),p=Array.from({length:n},()=>s.next()<.5?1:2);return{target:String(n),end:n,pos:0,spins:d,tedSpins:p,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`${e.tedRoll?`Teddy spun ${e.tedRoll}, to ${e.ted}. `:""}Your turn: spin!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);if(!e.roll)return"Tap the spinner.";let a=[];for(let r=e.pos+1;r<=t;r++)a.push(r);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(r,o)=>o+1);return l`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?u(Ah(e.roll)):l`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">
          Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${u(Ei)}</span>Teddy:
            ${e.ted||"Start"}</span
          >
        </p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?l`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${u(Ri)}</span
              >`:""}
          ${e.ted===0?l`<span class="track-ted" aria-hidden="true">${u(Ei)}</span>`:""}
          <b>Start</b>
        </li>
        ${a.map(r=>l`<li class="track-cell">
              <button
                class="track-sq ${r<=e.pos?"past":""} ${r===e.pos?"here":""} ${t.wrongId===String(r)?"nope":""} ${r===e.end?"last":""}"
                data-act="square"
                data-arg="${r}"
                data-drop="${r}"
                aria-label="${r}${r===e.pos?", your counter is here":""}"
              >
                <b>${r}</b>
                ${r===e.pos?l`<span class="track-me" data-drag="me" aria-hidden="true">${u(Ri)}</span>`:""}
                ${r===e.ted?l`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${u(Ei)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let r=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let o=Math.min(e.end,e.pos+e.left);if(r===e.pos)return;if(r===e.pos+1&&r<o)return e.pos=r,e.left--,t.sayNow=String(r),"step";if(r!==o){t.wrongId=a;let s=[];for(let n=e.pos+1;n<=o;n++)s.push(n);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${s.join(", ")}.`,"wrong"}let i=[];for(let s=e.pos+1;s<=o;s++)i.push(s);return e.pos=o,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=i.join(", ")+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${i.join(", ")}. ${e.ted>=e.end?"Teddy got to the end! Now you finish too.":`Teddy spins ${e.tedRoll}, to ${e.ted}. Your turn!`}`):(e.tedRoll=0,t.sayNow=`${i.join(", ")}. Spin again!`),"step")}},drop(e,t,a,r){return a==="me"?this.act.square(e,t,r):void 0},praise:e=>`You got to ${e.end}! Well played. Teddy says “Good game!”`};var Ih={c:"k",k:"c"},Qi=e=>e.charAt(0).toUpperCase()+e.slice(1),el={id:"sounds",icon:M.sounds,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*61),d=ut[s]||ut.s,p=d[0],h=t.child.calm,c=Math.min(r,2),f=n.shuffle(d.slice(1)).slice(0,h?2:2+c),g=Object.keys(ut).filter($=>$!==s&&Ih[s]!==$),m=n.shuffle(g).slice(0,h?2:3+c).map($=>n.pick(ut[$]));return{target:s,anchor:p,answers:f,choices:n.shuffle([...f,...m]),found:[]}},say:e=>e.found.length?`${e.answers.length-e.found.length} more!`:`${e.target}, like ${w(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return`${Qi(w(e.anchor))}, ${w(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return l`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${w(e.anchor)}. ${e.found.length} of ${e.answers.length} found."
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${y(e.anchor)}<i>${w(e.anchor)}</i></span>
          ${e.answers.map((a,r)=>e.found[r]?l`<span class="sound-pic new">${y(e.found[r])}<i>${w(e.found[r])}</i></span>`:l`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.map(a=>l`<button
              ${re(e.found.includes(a),"card")}
              class="thing sound-choice ${t.wrongId===a?"nope":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="${w(a)}"
            >
              ${y(a)}<b>${w(a)}</b> ${he(e.found.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${Qi(w(a))}!`,"step")):(t.wrongId=a,t.wrongSay=`${Qi(w(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,r){return r==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`You found them all! ${[e.anchor,...e.answers].map(w).join(", ")}: they all start with ${e.target}.`};var Aa={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},Nh=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Ch='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Hh=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,tl={id:"pack",icon:M.pack,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*67),d=Aa[s]||Aa.school,p=[...Nh,...Object.values(Aa).flatMap(c=>c.need).filter(c=>!d.need.includes(c))].filter((c,f,g)=>g.indexOf(c)===f),h=n.shuffle(p).slice(0,t.child.calm?1:3+H(t.child));return{target:s,name:d.name,for:d.for,need:d.need,shelf:n.shuffle([...d.need,...h]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${w(t)}. Put the ${w(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return l`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>l`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${w(a)}${e.packed.includes(a)?", packed":""}"
              >${y(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.map(a=>l`<button
                ${re(e.packed.includes(a),"gap")}
                class="thing pack-thing ${t.wrongId===a?"nope":""}"
                data-act="pack"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${w(a)}"
              >
                ${y(a)} ${he(e.packed.includes(a))}
              </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(w).join(", "):", empty"}"
        >
          ${u(Ch)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>l`<span class="bag-item">${y(a)}</span>`)}</span
          >
          ${u(Hh(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(r=>!e.packed.includes(r))||null),t.sayNow=`The ${w(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${w(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(r=>!e.packed.includes(r));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${w(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,r){return r==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var P=96,J="#2e3a3f",O=34,C=126,st=.36,yo=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),I=(e,t,a,r="",o=st)=>`<g transform="translate(${a-70*o} ${P-194*o}) scale(${o})">${yo(B(e,t,r))}</g>`,Qe=(e,t,a=st,r=17)=>ce(e,t,P-62*a-1,r),K=(e=st)=>P-172*e,ce=(e,t,a,r,o=0)=>`<image href="${$a(e)}" x="${t-r/2}" y="${a-r/2}" width="${r}" height="${r}"${o?` transform="rotate(${o} ${t} ${a})"`:""}/>`;function oe(e,t,a,{to:r=[e,t+16],w:o=a.length*6.4+12,shout:i=!1}={}){e=Math.min(160-o/2-2,Math.max(o/2+2,e));let s=17,n=e-o/2,d=t-s/2,p=`<path d="M${e-4} ${t+s/2-1}L${r[0]} ${r[1]}L${e+5} ${t+s/2-1}Z" fill="#fff" stroke="${J}" stroke-width="1.6" stroke-linejoin="round"/>`,h=i?`<path d="${Ph(n,d,o,s)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${n}" y="${d}" width="${o}" height="${s}" rx="8" fill="#fff" stroke="${J}" stroke-width="1.6"/>`;return`${p}${h}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${i?"#c03a3a":J}">${a}</text>`}function Ph(e,t,a,r){let o=[],i=Math.max(4,Math.round(a/9));for(let s=0;s<=i;s++)o.push([e+a*s/i,s%2?t-4:t]);o.push([e+a+4,t+r/2]);for(let s=i;s>=0;s--)o.push([e+a*s/i,s%2?t+r+4:t+r]);return o.push([e-4,t+r/2]),"M"+o.map(s=>s.map(n=>n.toFixed(1)).join(" ")).join("L")+"Z"}var bt=(e,t,a=1,r="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${r}" stroke="${J}" stroke-width="1"/>`,nt=(e,t,a=4,r="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${r}" stroke="${J}" stroke-width=".8"/>`,ve=(e,t,a=1,r=10)=>[-5,0,5].map((o,i)=>`<path d="M${e-a*(3+i*2)} ${t+o}H${e-a*(3+i*2+r)}" stroke="${J}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),Vi=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,r,o])=>`<circle cx="${e+a}" cy="${t+r}" r="${o}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),mr=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,Fi=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,ra=(e,t,a="#7cc4e8")=>[0,6,12].map((r,o)=>`<path d="M${e+r} ${t+o%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${J}" stroke-width=".6"/>`).join(""),Ia=(e,t,a,r=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${J}" stroke-width="1.4"${r?` transform="rotate(${r} ${e} ${t})"`:""}/>`,oa=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],al=(e,t=3)=>Array.from({length:t},(a,r)=>Ia(e+(r%2?1:0),P-6-r*12,oa[r])).join(""),Di=e=>`<ellipse cx="${e}" cy="${P-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${J}" stroke-width="1.2"/>${ce("cup",e-12,P-6,13,-90)}`,Yi=e=>`<circle cx="${e-3.9}" cy="${P-29*st}" r="2.2" fill="#e2675b" stroke="${J}" stroke-width=".6"/>`,Oh=e=>`<path d="M${e-30} ${P}L${e-24} ${P-76}H${e+24}L${e+30} ${P}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${P-76})"><path d="M${e-15} ${P-76}V${P-22}M${e+15} ${P-76}V${P-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${P-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${J}" stroke-width="1"/></g>${ve(e+22,P-26,-1,7)}`,rl=(e,t,a)=>`<g transform="translate(${a-70*.34} ${P-204*.34}) scale(${.34})">${yo(nr(e,t))}</g>`,Wh={join:[(e,t)=>`${al(80)}${I(e,"happy",O)}${I(t,"happy",C,"hold")}${Qe("building-block",C)}${oe(O+6,12,"Can I play?",{to:[O+2,K()-2]})}${bt(80,38,.9)}`,(e,t)=>`${Ia(64,P-6,oa[0],20)}${Ia(92,P-5,oa[1],-35)}${Ia(76,30,oa[2],50)}${Ia(100,42,oa[3],-20)}${ve(76,30,1,6)}${ve(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${J}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${I(e,"surprised",O)}${I(t,"angry",C)}${mr(C,K()-6)}`,(e,t)=>`${al(92,2)}${I(e,"scared",24,"",.3)}${oe(26,22,"…",{to:[24,K(.3)-2],w:22})}${I(t,"happy",C,"hold")}${Qe("building-block",C)}${Fi(108,26)}`],turn:[(e,t)=>`${rl(t,"happy",C)}${I(e,"happy",O)}${oe(O+10,12,"Me next?",{to:[O+3,K()-2]})}${bt(84,40,.8)}`,(e,t)=>`${rl(t,"angry",C)}${I(e,"angry",O)}${oe(O+12,12,"MINE!",{to:[O+4,K()-2],shout:!0})}${mr(C,14)}`,(e,t)=>`${Oh(C)}${Vi(86,P-4)}${I(t,"scared",86)}${ra(62,40)}${I(e,"angry",O,"hold")}${ve(O+30,74,-1,8)}`],fall:[(e,t)=>`${ce("ball",82,P-7,14)}${I(t,"sad",C)}${Yi(C)}${I(e,"happy",58,"hold")}${Qe("first-aid-kit",58,st,18)}${ve(34,76,1,9)}${oe(62,12,"Are you OK?",{to:[60,K()-2]})}`,(e,t)=>`${ce("ball",82,P-7,14)}${I(e,"happy",O)}${oe(O+6,12,"HA HA!",{to:[O+2,K()-2],shout:!0})}${I(t,"sad",C)}${Yi(C)}${ra(C-18,46)}`,(e,t)=>`${ce("ball",10,52,14)}${ve(10,52,-1,10)}${I(e,"happy",46)}${ve(72,70,-1,8)}${I(t,"sad",C)}${Yi(C)}<text x="${C}" y="${K()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${I(t,"happy",C,"hold")}${Qe("picture",C,st,19)}${I(e,"happy",O)}${oe(O+10,12,"I like it!",{to:[O+3,K()-2]})}${bt(80,36)}${bt(92,24,.7)}${nt(70,28)}`,(e,t)=>`${I(e,"angry",O)}${oe(O+6,12,"Ugly!",{to:[O+2,K()-2],shout:!0})}${I(t,"sad",C)}${ce("picture",98,P-4,15,80)}`,(e,t)=>`${I(e,"happy",20,"",.3)}${Fi(30,30)}${ve(44,70,-1,8)}${I(t,"sad",C,"hold")}${Qe("picture",C,st,19)}<text x="${C-22}" y="${K()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${Di(90)}${I(t,"happy",C)}${I(e,"happy",62,"hold")}${Qe("sponge",62)}${ve(74,77,-1,6)}${nt(98,74,3)}${nt(84,82,2.5)}${oe(64,12,"Sorry!",{to:[62,K()-2]})}`,(e,t)=>`${Di(88)}${I(t,"angry",C)}${ra(C-6,72,"#f5a83a")}${I(e,"happy",O)}<ellipse cx="${O}" cy="${K()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${oe(O+30,20,"Not me!",{to:[O+10,K()+8]})}`,(e,t)=>`${Di(96)}${I(t,"angry",C)}${ra(C-6,72,"#f5a83a")}${mr(C,K()-6)}${I(e,"scared",26)}${ve(50,66,-1,12)}${Vi(60,P-5)}`],lose:[(e,t)=>`${ce("game-board",80,P-8,26)}${I(e,"happy",O)}${I(t,"happy",C)}${oe(O+10,12,"Good game!",{to:[O+3,K()-2]})}${bt(80,40,.9)}${nt(92,30,3)}`,(e,t)=>`${ce("game-board",80,34,26,35)}${ve(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,r,o])=>`<circle cx="${a}" cy="${r}" r="3.2" fill="${o}" stroke="${J}" stroke-width="1"/>`).join("")}${Ie(80,14,"CRASH!","#e2675b",14,-8)}${I(e,"angry",O)}${I(t,"surprised",C)}`,(e,t)=>`${ce("game-board",80,P-8,26)}${I(e,"angry",O)}${oe(O+10,12,"CHEAT!",{to:[O+3,K()-2],shout:!0})}${I(t,"angry",C)}${mr(C,K()-6)}`],rules:[(e,t)=>`${ce("ball",80,P-7,14)}${I(e,"happy",O)}${I(t,"happy",C)}${oe(O+14,12,"Yours first!",{to:[O+3,K()-2]})}${bt(80,46,.9)}`,(e,t)=>`${ce("ball",80,P-7,14)}${I(e,"angry",O)}${oe(O+16,12,"MY GAME!",{to:[O+4,K()-2],shout:!0})}${I(t,"angry",C)}${mr(C,K()-6)}`,(e,t)=>`${I(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${J}" stroke-width="1"><circle cx="18" cy="${K(.3)-10}" r="6"/><circle cx="26" cy="${K(.3)-12}" r="7"/><circle cx="33" cy="${K(.3)-9}" r="5"/></g>${ra(17,K(.3)-3)}${ve(42,70,-1,8)}${ce("ball",104,P-7,14)}${I(t,"sad",C)}`],newkid:[(e,t)=>`${I(t,"happy",C,"hold")}${Qe("lunchbox",C,st,17)}${I(e,"happy",O)}${oe(O+18,12,"Sit with us?",{to:[O+3,K()-2]})}${bt(84,44,.9)}`,(e,t)=>`${I(e,"happy",O)}${oe(O+4,14,"psst…",{to:[O+2,K()-2]})}${I(t,"sad",C,"hold")}${Qe("lunchbox",C,st,17)}${ra(C-22,44)}`,(e,t)=>`${I(e,"happy",30)}${ve(54,70,-1,10)}${I(t,"sad",C,"hold")}${Qe("lunchbox",C,st,17)}<text x="${C}" y="${K()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${ce("notebook",80,P-9,20)}${I(e,"happy",O)}${I(t,"happy",C)}${qi(O+20,K()+4)}${qi(C-20,K()+4)}${oe(80,12,"Try both!",{to:[70,24]})}`,(e,t)=>`${ce("notebook",80,P-9,20)}${I(e,"angry",O)}${oe(O+14,12,"Bad idea!",{to:[O+3,K()-2],shout:!0})}${I(t,"sad",C)}${qi(C-20,K()+4,!0)}`,(e,t)=>`${I(e,"happy",O,"hold")}${Qe("notebook",O,st,17)}${I(t,"angry",C)}${oe(C-10,12,"Mine too!",{to:[C-3,K()-2]})}`]};function qi(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${J}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${J}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function il(e,t,a,r){var i;let o=(i=Wh[e])==null?void 0:i[t];return o?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${P-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${o(a,r)}</svg>`:""}var ia=.42,aa=(e,t,a,r=ia)=>[e-70*r+t*r,P-194*r+a*r],Bh={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function Ue(e,t,a,r,o=ia){let i=yo(B(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),s=d=>`<path d="${d}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,n;if(r==="ears")n=s("M46 102Q24 94 38 64")+s("M94 102Q116 94 102 64");else if(r==="shakeL")n=s("M46 102Q24 104 6 110")+s("M94 102Q110 116 122 130");else{let d=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";n=s(d)+s(Bh[r]),r==="fist"&&(n+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${J}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*o} ${P-194*o}) scale(${o})">${i}${n}</g>`}var it=(e,t,a,r="")=>I(e,t,a,r,ia),wo=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${P-196*t}) scale(${t})">${yo(be({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,Ie=(e,t,a,r="#6b5bd2",o=11,i=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${o}" font-weight="900" fill="${r}"${i?` transform="rotate(${i} ${e} ${t})"`:""}>${a}</text>`,ol=(e,t,a,r="#ffd34d")=>`<path d="M${Array.from({length:16},(i,s)=>{let n=Math.PI*2*s/16,d=s%2?a*.55:a;return`${(e+Math.cos(n)*d).toFixed(1)} ${(t+Math.sin(n)*d).toFixed(1)}`}).join("L")}Z" fill="${r}" stroke="${J}" stroke-width="1.4" stroke-linejoin="round"/>`,xo=e=>T[(T.indexOf(e)+3)%T.length],Eh={breathe:e=>{let[t,a]=aa(46,70,74),[r,o]=aa(46,124,128);return`${it(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${r} ${o}Q100 70 116 56" fill="none" stroke="${J}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${J}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${J}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${Ie(112,72,"in… out…","#3a7cc2",10)}`},ask:e=>{let[t,a]=aa(46,112,50);return`${Ue(e,"happy",46,"raise")}${nt(t+8,a-6,4)}${nt(t-2,a-12,3)}${wo(128)}${oe(108,12,"Help, please!",{to:[64,24]})}`},corner:e=>`${ce("sofa",116,P-24,58)}${it(e,"happy",50,"hold")}${Qe("pillow",50,ia,22)}${bt(118,26,1.1)}${Ie(92,22,"ahh…","#3a7cc2",11)}`,squeeze:e=>{let[t,a]=aa(46,70,132);return`${it(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${J}" stroke-width="1.4"/>${ve(t-16,a,-1,6)}${ve(t+16,a,1,6)}${Ie(112,46,"squish!","#c0559a",15,-8)}${Ie(122,70,"and let go","#3a7cc2",10)}`},tell:e=>`${it(e,"sad",44)}${wo(124,.4)}${oe(52,12,"I feel upset.",{to:[48,22]})}${bt(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,r)=>{let o=Math.PI*(1.05-r/9*1.1);return Ie(112+Math.cos(o)*40,64-Math.sin(o)*46,r+1,oa[r%4],12)}).join("");return`${Ue(e,"happy",40,"raise")}${t}`},hit:e=>{let t=xo(e),[a,r]=aa(52,130,93);return`${it(t,"sad",128)}${ra(108,40)}${Ue(e,"angry",52,"fist")}${ol(a+10,r,15)}${Ie(a+10,r+4,"POW!","#d64545",9)}`},shout:e=>{let t=xo(e);return`${Ue(t,"scared",130,"ears")}${it(e,"angry",40)}${oe(70,14,"AAARGH!",{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${it(e,"scared",34)}${ve(58,60,-1,14)}${Vi(62,P-5)}${wo(126,.38,"sad")}${oe(126,12,"Where?",{to:[126,22]})}`,throw:e=>`${Ue(e,"angry",40,"throw")}${Ia(92,26,oa[1],30)}${ve(92,26,1,8)}${ce("cup",118,46,18,60)}${ve(118,46,1,8)}${ol(140,78,16,"#ffb3a7")}${Ie(140,82,"CRASH!","#d64545",8)}`,alarm:e=>`${ce("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${Ie(22,52,"RING!","#d64545",10)}${ce("door",138,P-26,52)}${Ue(e,"happy",86,"ears")}${ve(66,66,1,10)}`,lost:e=>{let[t,a]=aa(44,70,132);return`${ce("teddy-bear",124,P-34,30)}${ce("box",124,P-16,36)}${nt(142,52,4)}${it(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${J}" stroke-width="2"/>${Ie(100,26,"Look!","#3a7cc2",12)}`},no:e=>{let[t,a]=aa(44,112,50);return`${ce("ball",12,P-6,13)}${Ue(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${J}" stroke-width="1"/>${ce("kite",132,20,30,-15)}${Fi(96,70)}`},spill:e=>`<ellipse cx="128" cy="${P-1}" rx="14" ry="3" fill="#f5a83a" stroke="${J}" stroke-width="1"/><path d="M120 ${P-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${J}" stroke-width="1.2" stroke-linejoin="round"/>${it(e,"happy",50,"hold")}${Qe("paper",50,ia,24)}${nt(70,56,4)}${nt(30,50,3)}${Ie(118,40,"Again!","#3a7cc2",12)}`,new:e=>`<path d="M104 ${P}L112 56M148 ${P}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${J}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${ce(t,102+a*22,32,18)}${Ie(102+a*22,52,a+1,J,8)}`).join("")}${Ue(e,"happy",44,"point")}`,lose:e=>`${ce("game-board",80,P-7,24)}${Ue(e,"happy",50,"shake")}${Ue(xo(e),"happy",104,"shakeL")}${nt(77,50,4)}${oe(80,12,"Good game!",{to:[56,22]})}`,left:e=>{let t=xo(e),a=T[(T.indexOf(e)+5)%T.length];return`${Ue(e,"happy",36,"raise")}${oe(36,12,"Next game?",{to:[30,22]})}${I(t,"happy",104,"",.32)}${I(a,"happy",140,"",.32)}${ce("ball",122,P-6,12)}`},test:e=>`${it(e,"happy",44,"hold")}${Qe("notebook",44,ia,22)}${Ie(96,40,"A B C ✓","#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${J}" stroke-width="1.2"/>${nt(118,16,3)}${Ie(132,66,"z z z","#6b5bd2",12)}`,chat:e=>`${it(e,"sad",44,"hold")}${e.extra==="aac"?"":Qe("tablet",44,ia,20)}${wo(124,.4)}${oe(70,12,"Look at this.",{to:[50,22]})}${bt(126,6,1)}`,mistake:e=>`<path d="M104 ${P}L112 56M148 ${P}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${J}" stroke-width="2"/>${[0,1,2].map(t=>`${Ie(104,26+t*12,t+1+".",J,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?Ie(146,27+t*12,"✓","#2f8a57",11):""}`).join("")}${Ue(e,"happy",44,"point")}`,wait:e=>`${ce("slide",124,P-30,62)}${Ue(e,"happy",42,"raise")}${oe(88,14,"1, 2, 3…",{to:[70,26]})}`};function sl(e,t){let a=Eh[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${P-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var br={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}},nl={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}},Te=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),ll={id:"social",icon:M.social,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*71),[d,p]=n.shuffle(T),h=br[s]||br.join,c=n.shuffle(h.choices.map((f,g)=>({i:g,words:f[0],mood:f[1],then:f[2]})));return{target:s,a:d,b:p,scene:h,choices:c,chosen:null,good:!1,did:0,task:nl[s]||nl.join}},say:e=>e.good?Te(e.task.say,e):`${Te(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?Te(e.task.say,e):`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return Rh(e);let a=e.chosen===null?null:e.choices.find(r=>r.i===e.chosen);return l`<div class="social">
      <p class="social-story">${Te(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?l`<span class="social-said">${Te(a.words,e)}</span>`:""}
          ${u(B(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${y(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?l`<span class="social-then ${e.good?"good":""}">${Te(a.then,e)}</span>`:""}
          ${u(B(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?l`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${Te(a.words,e)} → ${Te(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(r=>l`<button
              class="social-choice ${t.wrongId===String(r.i)?"nope":""} ${e.good&&r.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${r.i}"
              data-drag="${r.i}"
            >
              <span class="social-words">${Te(r.words,e)}</span>
              ${u(il(e.target,r.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let r=Number(a),o=e.choices.find(i=>i.i===r);if(o)return e.chosen=r,r!==0?(t.wrongId=a,t.wrongSay=`${Te(o.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${Te(o.then,e).replace(/[“”]/g,"")} ${Te(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=Te(e.task.done,e),"right")}},drop(e,t,a,r){if(r==="say")return this.act.choose(e,t,a);if(r==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function Rh(e){let{need:t,tool:a}=e.task,r=e.did,o=r>=t,i=e.target,s=l`<b>${e.a.name}</b>`,n="",d=u(B(e.b,o||i!=="fall"?"happy":"sad")),p=!1;if(i==="join"){let c=[0,1,...Array.from({length:r*2},(f,g)=>g+2)];n=l`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="Tower, ${c.length} blocks"
    >
      ${c.map(f=>l`<span
            class="tb ${f>1?f%2?"theirs":"mine":""} ${f>=r*2&&f>1?"new":""}"
          ></span>`)}
    </div>`}else if(i==="turn")n=l`<div class="social-count" aria-live="polite"><b>${Math.min(r,5)}</b> / 5</div>`,d="";else if(i==="fall")p=!0,n=y("ball");else if(i==="drawing")n=l`<div
      class="social-wall ${o?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Hang the picture here"
    >
      ${o?y("picture"):l`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(i==="bump"){let c=t-r;n=l`<div
      class="social-spill"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Spilled juice"
    >
      <span class="social-cup">${y("cup")}</span>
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
    </div>`}else if(!n){let c={lose:["⚀","⚃","⚅"],group:["Idea 1","Idea 2"]}[i]||[];n=l`<div
      class="social-generic ${o?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${Te(e.task.say,e)}"
    >
      ${y(e.scene.prop)}${o&&!c.length?l`<span class="social-placed">${y(a)}</span>`:""}
      ${c.length?l`<span class="social-marks">${c.slice(0,r).map(f=>l`<b>${f}</b>`)}</span>`:""}
    </div>`}let h=e.choices.find(c=>c.i===0);return l`<div class="social doing social-${i}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${Te(h.words,e)} → ${Te(h.then,e)}</p>
    <p class="social-story">${Te(e.task.say,e)}</p>
    <div class="social-scene">
      ${i==="turn"&&o?l`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${u(B(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${e.a.name} on the swing">
              ${u(nr(e.a,"happy"))}${s}
            </div>`:l`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${u(B(e.a,"happy"))}${s}
          </div>`}
      ${i==="turn"&&!o?l`<button
            class="social-swing ${r?"push"+r%2:""}"
            data-act="doit"
            aria-label="Push ${e.b.name} on the swing"
          >
            ${u(nr(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${i==="turn"?"":l`<span class="social-prop">${n}</span>`}
      ${d?l`<div
            class="social-kid them"
            ${p?l`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${d}${i==="fall"&&o?l`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:n}
    </div>
    ${o?l`<p class="social-result good" role="status">${Te(e.task.done,e)}</p>`:""}
    ${a&&!o?l`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${Te(e.task.say,e)}">
          ${y(a)}
        </button>`:""}
  </div>`}var xr={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},Zi=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,dl=(e,[t,a],[r,o],i,s=40)=>`<g class="t-fly" style="--dx:${Math.round(t-r)}px;--dy:${Math.round(a-o)}px;--lift:${-s}px">${tt(e,r-i/2,o-i/2,i)}</g>`,ko='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',jt="#3f8f5f",Gi=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${jt}" stroke="${Le}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${jt}" stroke="${Le}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${jt}" stroke="${Le}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,cl={throw:[()=>({arms:W("l")+W("r",0,{hold:"beanbag",size:30}),back:Zi(196,168)}),()=>({arms:W("l")+W("r",-160,{hold:"beanbag",size:30})}),()=>({arms:W("l")+W("r",-78,{from:-160}),back:dl("beanbag",Ma("r",-160),[196,170],26,60)})],balance:[()=>({arms:W("l")+W("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+Zi(206,42)}),()=>({arms:W("l",-80)+W("r",-80)}),()=>({arms:W("l",-80)+W("r",-80),legs:La({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:W("l")+W("r"),legs:La({close:4}),back:ko}),()=>({arms:W("l",-35)+W("r",-35),legs:La({close:4}),back:ko,cls:"crouch"}),()=>({arms:W("l",-125)+W("r",-125),legs:La({close:4}),back:ko,cls:"jump"}),()=>({arms:W("l",-35)+W("r",-35),legs:La({close:4}),back:ko,cls:"landed"})],catch:[()=>({arms:W("l",45)+W("r",45)}),()=>({arms:W("l",45)+W("r",45),back:Zi(206,64),front:dl("ball",[224,40],[70,112],30,30)}),()=>({arms:W("l",59)+W("r",59),holding:tt("ball",54,104,32)})],coat:[()=>({arms:W("l",0,{sleeve:jt})+W("r",0,{sleeve:jt}),wear:Gi(!0)}),()=>({arms:W("l",59,{sleeve:jt})+W("r",59,{sleeve:jt}),wear:Gi(!1)}),()=>({arms:W("l",59,{sleeve:jt})+W("r",125,{sleeve:jt,from:59}),wear:Gi(!1,!0)})]};function Qh(e,t){let a=cl[e]||cl.throw,r=t<0?{arms:W("l")+W("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),o=e==="throw"?tt("box",168,148,56):"";return mt({...r,back:o+(r.back||""),cls:r.cls||""})}var hl={id:"move",icon:M.move,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*73),d=xr[s]||xr.throw,p=d.steps.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=n.shuffle(p);return{target:s,m:d,order:p,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`${e.m.goal} What do we do first?`:e.phase==="do"?`Your turn: ${wr(e)[e.doing]}.`:e.phase==="check"?"Did it work?":"What could make it easier?"},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${wr(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(r=>!e.tips.includes(r[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=wr(e,!0);return l`<div class="move">
      <div class="move-goal">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${pl(e)}-${e.tries}"
          >${u(Qh(e.target,pl(e)))}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((r,o)=>l`<b
                class="${o==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${o<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${r}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?l`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([r,o],i)=>l`<li
                    class="move-slot ${i<e.plan.length?"filled":""} ${i===e.plan.length?"next":""}"
                    ${i===e.plan.length?l`data-drop="slot"`:""}
                  >
                    <span class="move-num">${i+1}</span>
                    ${i<e.plan.length?l`<span class="move-icon" aria-hidden="true">${r}</span>${o}`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([r,o,i],s)=>l`<li
                    class="move-slot filled ${i?"tip":""} ${e.phase==="do"&&s===e.doing?"doing":""} ${e.phase==="do"&&s<e.doing?"did":""}"
                  >
                    <span class="move-num">${s+1}</span
                    ><span class="move-icon" aria-hidden="true">${r}</span>${o}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.map(r=>l`<button
                  ${re(e.plan.includes(r),"card")}
                  class="move-card ${t.wrongId===String(r)?"nope":""}"
                  data-act="card"
                  data-arg="${r}"
                  data-drag="${r}"
                >
                  <span class="move-icon" aria-hidden="true">${e.m.steps[r][0]}</span>${e.m.steps[r][1]}
                  ${he(e.plan.includes(r))}
                </button>`):e.phase==="do"?l`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?l`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((r,o)=>[r,o]).filter(([r])=>!e.tips.includes(r[1])).map(([[r,o],i])=>l`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${r}</span>${o}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let r=Number(a);return r!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(r),t.sayNow=e.m.steps[r][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`Your turn: ${wr(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=wr(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier?","step")},tip(e,t,a){if(e.phase!=="tip")return;let r=e.m.tips[Number(a)];if(!(!r||e.tips.includes(r[1])))return e.tips.push(r[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${r[1]}.`,"step"}},drop(e,t,a,r){if(r==="slot")return this.act.card(e,t,a);if(r==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function pl(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function wr(e,t=!1){let a=[...e.tips.map(r=>[e.m.tips.find(i=>i[1]===r)[0],r,!0]),...e.m.steps.map(([r,o])=>[r,o,!1])];return t?a:a.map(r=>r[1])}var kr={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}},yr={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};function Dh(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?mt({arms:W("l",59)+W("r",59),holding:tt(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?mt({arms:W("l")+W("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${Le}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${tt(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):mt({arms:W("l",59,{motion:"rub"})+W("r",59,{motion:"rub"}),holding:tt(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||"Pop!"}</text>`,box:"-10 -14 160 214"})}function Yh(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,r=y(t);return a&&t==="plate"&&(r=l`${y("plate")}<span class="on-plate">${y(e.s.prize)}</span>`),a&&t==="cup"&&(r=l`<span class="pour">${y(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${y("cup")}`),a&&t==="paper"&&(r=l`${y("paper")}${u('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),l`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${r}
  </div>`}var fl={id:"help",icon:M.help,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*79),d=kr[s]||kr.jar,p=["help",...n.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:s,s:d,words:n.shuffle(p),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:"Give Teddy the “Help please” card.",cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return l`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a?l`data-drop="use" data-act="give"`:""}
            role="img"
            aria-label="Teddy"
          >
            ${u(Dh(e))}
          </div>
          ${Yh(e)}
        </div>
        ${e.used?"":l`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${y(e.s.prize)}<b>Your ${w(e.s.prize)}</b>
            </button>`}
      </div>`}return l`<div class="help-game">
      ${e.helped?"":l`<p class="help-want">
            <span class="help-want-pic">${y(e.s.prize)}</span>You want: <b>the ${w(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${y(e.s.thing)} ${e.tried&&!e.helped?l`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">${u(be())}</div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>l`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${yr[a][0]}</span><b>${yr[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!yr[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?yr[a][2].replace("{t}",w(e.s.thing)).replace("{stuck}",e.s.stuck):`${yr[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,r){if(r==="teddy")return this.act.word(e,t,a);if(r==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>"You asked for help, and it worked!"};var $r={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function qh(e){return typeof e=="string"?l`<span class="story-thing">${y(e)}</span>`:e.fly?l`<span class="story-thing flying">${y(e.id)}</span>`:e.in?l`<span class="story-thing big combo"
      >${y(e.in)}<span class="story-in">${y(e.id)}</span></span
    >`:l`<span class="story-thing combo"
    >${y(e.id)}<span class="story-cover">${y(e.under)}</span></span
  >`}var ul={id:"story",icon:M.story,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*83),d=$r[s]||$r.rain,p=d.pages.map(h=>h.prompt[2]?n.shuffle(h.prompt[2]):[]);return{target:s,book:d,kid:T.find(h=>h.id===d.kid)||T[0],page:0,answered:!1,order:p}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${w(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[r,o]=a.prompt,i=e.page===e.book.pages.length-1;return l`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${u(B(e.kid,a.mood))}</span>
            ${a.show.map(qh)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?l`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${o}</b></p>
        ${e.answered?l`<button class="big-btn go" data-act="turn">
              ${i?"✔ The end":"▶ Turn the page"}
            </button>`:r==="talk"?l`<button class="big-btn go" data-act="talked">💬 We talked about it</button>`:l`<div class="story-choices">
                ${e.order[e.page].map(s=>l`<button
                      class="thing story-choice ${t.wrongId===s?"nope":""}"
                      data-act="answer"
                      data-arg="${s}"
                      data-drag="${s}"
                      aria-label="${w(s)}"
                    >
                      ${y(s)}<b>${w(s)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let r=e.book.pages[e.page];if(!(e.answered||r.prompt[0]==="talk"))return r.prompt[0]==="pick"&&a!==r.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${w(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=r.prompt[0]==="guess"?`The ${w(a)}? ${r.more}`:r.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,r){return r==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var $o="#2e3a3f",Na=e=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="action-pic">${e}</svg>`,Ui={help:{word:"Help",pic:Na(`<path d="M11 29C8 27.5 7 25.5 5.6 22.4L3.7 18.6C3.1 17.3 4.5 15.9 5.8 16.7L9 19V8.6C9 6.7 12 6.7 12 8.6V15V5.6C12 3.7 15 3.7 15 5.6V15V6.6C15 4.7 18 4.7 18 6.6V15.5V9.2C18 7.3 21 7.3 21 9.2V20C21 25 18.6 29 15 29Z" fill="#f6d3b3" stroke="${$o}" stroke-width="2" stroke-linejoin="round"/>`)},again:{word:"Again",pic:Na('<path d="M25.5 16.5A9.5 9.5 0 1 1 22 8.8" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round"/><path d="M24.6 3.6L23.6 10.2L17.2 9.4" fill="none" stroke="#2c5aa8" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},break:{word:"Break",pic:Na(`<path d="M8.5 25H24A5.2 5.2 0 0 0 24.4 14.6A7.4 7.4 0 0 0 10.4 12.6A6.2 6.2 0 0 0 8.5 25Z" fill="#fff" stroke="${$o}" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 20H20" stroke="#9ec9e8" stroke-width="2" stroke-linecap="round"/>`)},change:{word:"Change my answer",pic:Na('<path d="M9 13H20A7 7 0 0 1 20 27H13" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round"/><path d="M14 7L8 13L14 19" fill="none" stroke="#b5561c" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>')},else:{word:"Something else",pic:Na(`<path d="M5 7.5A3.5 3.5 0 0 1 8.5 4H23.5A3.5 3.5 0 0 1 27 7.5V18.5A3.5 3.5 0 0 1 23.5 22H14L8 27.5V22H8.5A3.5 3.5 0 0 1 5 18.5Z" fill="#e9e2fb" stroke="${$o}" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="13" r="2" fill="#6a4fb5"/><circle cx="16" cy="13" r="2" fill="#6a4fb5"/><circle cx="21.5" cy="13" r="2" fill="#6a4fb5"/>`)},finished:{word:"Finished",pic:Na(`<circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${$o}" stroke-width="2"/><path d="M9.5 16.5L14 21L22.5 11.8" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`)}},Et=e=>u(Ui[e].pic),De=e=>l`${u(Ui[e].pic)}<span>${Ui[e].word}</span>`;var Sr={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},vr={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},Vh={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},Fh={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},Ca=150,gl="#d9534f",Tr={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${Le}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${Le}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${gl}" stroke="${Le}" stroke-width="2.5"/><path d="M70 92V160" stroke="${Le}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${Le}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${Le}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${Le}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${Le}" stroke-width="2.5"/>`};function Zh(e,t){let a=Vh[e]||[],r=a[t]||{},o=a.slice(0,t+1),i=new Set(o.map(g=>g.wear).filter(Boolean)),s=g=>r.wear===g?"t-new":"",n="";i.has("shoes")&&(n+=`<g class="${s("shoes")}">${Tr.shoes}</g>`),i.has("coat")&&(n+=`<g class="${s("coat")}">${Tr.coat}</g>`),i.has("bag")&&(n+=`<g class="${s("bag")}">${Tr.bagStraps}</g>`),i.has("hat")&&(n+=`<g class="t-hat ${s("hat")}">${Tr.hat}</g>`);let d=i.has("coat")?gl:"",p="";if(r.tap){let[g,m]=Ma("r",vr.tap);p+=`<path d="M${g+22} ${m-44}H${g+2}Q${g-6} ${m-44} ${g-6} ${m-36}V${m-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${g+10}" y="${m-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${g+22}" y="${m-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,p+=[0,1,2].map($=>`<ellipse class="t-drop" style="--i:${$}" cx="${g-6+($-1)*3}" cy="${m-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(r.bubbles){let[g,m]=r.tap?Ma("r",vr.tap):[70,126];p+=[0,1,2,3].map($=>`<circle class="t-bubble" style="--i:${$}" cx="${g-12+$*8}" cy="${m-2+$%2*6}" r="${4+$%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let h=W("l",vr[r.l]||0,{hold:r.hl,motion:r.motion,sleeve:d})+W("r",vr[r.r]||0,{hold:r.hr,motion:r.motion,sleeve:d}),c=i.has("bag")?`<g class="${s("bag")}">${Tr.bagBack}</g>`:"",f="";if(e==="table"){let g=o.map(m=>m.lay).filter(Boolean);f=`<path d="M136 ${Ca+4}V196M220 ${Ca+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${Ca}" width="112" height="8" rx="3" fill="#b8865a" stroke="${Le}" stroke-width="2"/>`+g.map(m=>{let[$,z]=Fh[m];if(m!==r.lay)return tt(m,$-z/2,Ca-z+2,z);let[L,se]=Ma("r",vr.table);return`<g class="t-new t-laid" style="--dx:${Math.round(L-$)}px;--dy:${Math.round(se-(Ca-z/2))}px">${tt(m,$-z/2,Ca-z+2,z)}</g>`}).join("")}return mt({arms:h,wear:n,behind:c,holding:p,front:f,cls:r.hop?"hop":""})}var ml={id:"model",icon:M.model,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*89),d=Sr[s]||Sr.wash,p=d.steps.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=n.shuffle(p);return{target:s,show:d,phase:"watch",seen:0,done:[],order:p}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[r,o]=a[e.seen];return l`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${u(Zh(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${y(r)}</span>
            <b>${o}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((i,s)=>l`<span class="${s<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay" aria-label="Again: watch Teddy again">
            ${De("again")}
          </button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
          </button>
        </div>
      </div>`}return l`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([r,o],i)=>l`<li class="${i<e.done.length?"filled":""} ${i===e.done.length?"next":""}">
              <span class="move-num">${i+1}</span>
              ${i<e.done.length?l`${y(r)}<span>${o}</span><i aria-hidden="true">✔</i>`:l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.map(r=>l`<button
              ${re(e.done.includes(r),"card")}
              class="model-card ${t.wrongId===String(r)?"nope":""}"
              data-act="did"
              data-arg="${r}"
              data-drag="${r}"
            >
              ${y(a[r][0])}<span>${a[r][1]}</span> ${he(e.done.includes(r))}
            </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let r=Number(a);return r!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(r),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[r][1]}.`,"step"))}},drop(e,t,a,r){return r==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var bl=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}],wl={id:"tenframe",icon:M.tenframe,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var p;let s=k(t,a,e,r,o,(i==null?void 0:i.bag)||[]);(p=i==null?void 0:i.bag)==null||p.push(s);let n=Math.max(1,Math.min(9,Number(s)||7)),d=bl[(r+o%3)%bl.length];return{target:String(n),n,th:d,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:r}=e.th;return e.phase==="red"?`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?`Fill the empty spaces with ${r[1]}, to make 10.`:`How many ${r[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?`Put a ${e.th.b[0]} in every empty space.`:`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(s,n)=>n<e.red?"red":n<e.red+e.blue?"blue":""),{a:r,b:o,box:i}=e.th;return l`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${i}: ${e.red} ${r[2].toLowerCase()}, ${e.blue} ${o[2].toLowerCase()}, ${10-e.red-e.blue} empty"
        >
          ${a.map((s,n)=>s==="red"&&e.phase==="red"?l`<button class="tf-cell" data-act="takeRed" aria-label="Take a ${r[0]} out">
                  <span class="tf-counter red"></span>
                </button>`:l`<span class="tf-cell ${!s&&e.phase==="blue"?"empty-glow":""}"
                  >${s?l`<span class="tf-counter ${s}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?l`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:l`<p class="tf-count">
              ${e.phase==="red"?l`${r[2]}: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:l`${o[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?l`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a ${r[0]}">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${r[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?l`<button class="tf-pot blue" data-act="addBlue" data-drag="blue" aria-label="Add a ${o[0]}">
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${o[2]}</b>
              </button>`:l`<div class="tf-many" role="group" aria-label="How many ${o[1]}?">
                ${[1,2,3,4,5,6,7,8,9].map(s=>l`<button
                      class="tf-num ${t.wrongId===String(s)?"nope":""}"
                      data-act="many"
                      data-arg="${s}"
                    >
                      ${s}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>5?`A full row is 5, and ${e.n-5} more. `:e.n===5?"One full row is 5. ":""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){if(r==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var je=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],Mr={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},xl={id:"retell",icon:M.retell,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*101),d=Mr[s]||Mr.kite,p=je.map((h,c)=>c);for(let h=0;h<6&&p.every((c,f)=>c===f);h++)p=n.shuffle(p);return{target:s,tale:d,kid:T.find(h=>h.id===d.kid)||T[0],phase:"listen",heard:0,placed:0,order:p}},say(e){return e.phase==="listen"?e.heard?Ha(e,je[e.heard][0]):`Listen: “${e.tale.title}”. ${Ha(e,"who")}`:e.phase==="build"?`Build the story map. ${je[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${je[e.placed][2]}: ${Ha(e,je[e.placed][0])}`:`Start with: “${Ha(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,r]=je[e.heard];return l`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${_i(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${je.map((o,i)=>l`<span class="${i<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${r})" data-part="${a}">
          ${e.heard<je.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return l`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${je.map(([,a,r],o)=>l`<li
              class="${o<e.placed?"filled":""} ${e.phase==="build"&&o===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${r}</span>
              ${o<e.placed||e.phase==="tell"?_i(e,o):l`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?l`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>l`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${_i(e,a)}
                  </button>`)}
          </div>`:l`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<je.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let r=Number(a);if(r>=e.placed&&r<je.length)return r!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${je[r][2].toLowerCase()}. ${je[e.placed][3]}`,"wrong"):(e.placed++,e.placed===je.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${je[r][2]}: ${Ha(e,je[r][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,r){return r==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function Ha(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function _i(e,t,a=!1){let r=je[t][0],o=r==="who"?l`<span class="retell-kid">${u(B(e.kid,"happy"))}</span>`:y(e.tale[r][0]);return l`<span class="retell-face ${a?"big":""}"
    >${o}<span class="retell-words">${Ha(e,r)}</span></span
  >`}var vo=e=>e.map(t=>`/${t}/`).join(" … "),yl={id:"soundbox",icon:M.soundbox,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var c;let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*97),d=Lt[s]||Lt.sun,p=(c=t.child.taught)!=null&&c.length?t.child.taught:ft.slice(0,12),h=n.shuffle(p.filter(f=>!d.includes(f))).slice(0,t.child.calm?1:2);return{target:s,sounds:d,phase:"push",filled:0,tiles:n.shuffle([...d,...h]),used:[]}},say(e){let t=w(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${vo(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${vo(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${vo(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((r,o)=>r===t&&!e.used.includes(o))}"]`},view(e,t){let a=e.sounds.length;return l`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${y(e.target)}</span>
        <b>${w(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${a} sound boxes">
        ${e.sounds.map((r,o)=>l`<span
              class="sb-box ${e.phase==="push"&&o===e.filled?"next":""} ${e.phase==="letters"&&o===e.used.length?"next":""}"
            >
              ${e.phase==="push"?o<e.filled?l`<span class="sb-counter" aria-label="counter"></span>`:"":o<e.used.length?l`<b class="sb-letter">${r}</b>`:l`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?l`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="Push a counter">
            ${Array.from({length:a-e.filled},()=>l`<span class="sb-counter"></span>`)}
          </button>`:l`<div class="sb-tiles">
            ${e.tiles.map((r,o)=>e.used.includes(o)?l`<span class="sb-tile gone" aria-hidden="true"></span>`:l`<button
                    class="sb-tile ${t.wrongId===String(o)?"nope":""}"
                    data-act="tile"
                    data-arg="${o}"
                    data-drag="${o}"
                  >
                    ${r}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${w(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let r=Number(a),o=e.tiles[r];if(!(o===void 0||e.used.includes(r)))return o!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${o}/. Listen: ${vo(e.sounds)}.`,"wrong"):(e.used.push(r),e.used.length===e.sounds.length?"right":(t.sayNow=`/${o}/`,"step"))}},drop(e,t,a,r){if(r==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=w(e.target),a=e.sounds.filter(o=>o.length>1).map(o=>`“${o}”`),r=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${r}`}};var To=e=>String(e).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function S(e,t=""){if(!e)return"";let a=/^[a-z][a-z0-9-]*$/.test(e)&&cr(e)?`<img src="${To($a(e))}" alt="" draggable="false"/>`:`<span class="tok-emoji">${To(e)}</span>`;return`<span class="tok ${To(t)}" aria-hidden="true">${a}</span>`}var Gh=[[/walks? (away|off)|turns away/i,"🚶"],[/grabs/i,"✋"],[/reading a book/i,"book"],[/\bLOL\b|haha|lol\b/i,"😂"],[/whatever|everyone knows/i,"🙄"],[/boring/i,"🥱"],[/silly|aren’t real/i,"🙄"],[/gross/i,"🤢"],[/who added/i,"🤨"],[/for babies/i,"🍼"],[/only for us|don’t come|doing everything myself/i,"🚫"],[/hates me|doesn’t like me|nobody (will|wants)/i,"💔"],[/loves me/i,"🌍"],[/fights to have me/i,"🥇"],[/best at maths/i,"🏆"],[/angry|ignoring/i,"😠"],[/terrible|in trouble/i,"😰"],[/perfect/i,"💯"],[/fail school/i,"🏫"],[/never playing|never get anything/i,"🚫"],[/maths/i,"➗"],[/concentrat/i,"🤔"],[/frown/i,"🙁"],[/good effort/i,"⭐"],[/didn’t say anything/i,"💬"],[/improving/i,"📈"],[/questions right|more right/i,"✅"],[/questions wrong/i,"❌"],[/new work/i,"workbook"],[/picked second/i,"🥈"],[/picked their best friends/i,"👫"],[/lots of people/i,"🤝"],[/picked last/i,"🙋"],[/asked me to play|play with (me|you)|lots of people/i,"🤝"],[/might not have seen|seen me|can i see/i,"👀"],[/glasses/i,"eyeglasses"],[/pile of books|library book|read a chapter/i,"book"],[/wave|say hi/i,"👋"],[/hasn’t replied|two hours|what time/i,"clock"],[/battery/i,"battery"],[/long message/i,"📜"],[/swim/i,"🏊"],[/fun day/i,"🎡"],[/played really hard|unlucky/i,"💪"],[/score|football|match/i,"soccer-ball"],[/tuesday/i,"📅"],[/film|cinema/i,"🎬"],[/volcano|erupt/i,"🌋"],[/play games/i,"🎮"],[/drawing|draw one/i,"🎨"],[/sit next to me/i,"💺"],[/lunch/i,"🍽️"],[/classroom door/i,"door"],[/🍕|pizza/i,"🍕"],[/its name/i,"🏷️"],[/meet him/i,"🐶"],[/shoes/i,"shoe"],[/sea\b|seaside/i,"🌊"],[/shells/i,"shell"],[/pencil/i,"pencil"],[/hungry/i,"😋"],[/\bcat\b|scaredy/i,"🐱"],[/trains/i,"train"],[/did it hurt/i,"🩹"],[/swings/i,"swing"],[/pillow/i,"pillow"],[/car\b/i,"🚗"],[/snack/i,"apple"],[/homework/i,"workbook"],[/shower/i,"shower"],[/pack bag/i,"backpack"],[/wrap the present/i,"present"],[/make a card/i,"card"],[/tidy/i,"broom"],[/walk the dog/i,"🐕"],[/piano/i,"piano"],[/grandma/i,"👵"],[/birthday party/i,"cake"],[/library/i,"📚"],[/dinner/i,"🍽️"]];function We(e){for(let[t,a]of Gh)if(t.test(e))return a;return""}var Rt=(e,t="",a="0 0 40 40")=>`<span class="tok ${To(t)}" aria-hidden="true"><svg viewBox="${a}">${e}</svg></span>`,kl="#9aa6b2",Pa="#2e3a3f",Oa=(e,t="")=>Rt(Array.from({length:e},(a,r)=>`<circle cx="${20+(r-(e-1)/2)*11}" cy="20" r="4.5" fill="${kl}" stroke="${Pa}" stroke-width="1.5"/>`).join(""),t),$l=(e,t="")=>{let a=e==="big"?13:6;return Rt(`<path d="M4 34H36" stroke="${Pa}" stroke-width="1.5"/><circle cx="20" cy="${34-a}" r="${a}" fill="${kl}" stroke="${Pa}" stroke-width="1.5"/>`,t)},Wa=(e,t="")=>Rt(`<circle cx="20" cy="20" r="13" fill="${e}" stroke="${Pa}" stroke-width="2"/>`,t);function vl(e,t=""){let a="";return e==="stripes"&&(a=[14,20,26].map(r=>`<path d="M9 ${r}H31" stroke="#fff" stroke-width="3"/>`).join("")),e==="dots"&&(a=[[14,14],[26,14],[14,26],[26,26]].map(([r,o])=>`<circle cx="${r}" cy="${o}" r="3" fill="#fff"/>`).join("")),e==="stars"&&(a=[[15,15],[25,26]].map(([r,o])=>`<path d="M${r} ${o-5}L${r+1.6} ${o-1.5}L${r+5} ${o-1.2}L${r+2.4} ${o+1.2}L${r+3.2} ${o+5}L${r} ${o+3}L${r-3.2} ${o+5}L${r-2.4} ${o+1.2}L${r-5} ${o-1.2}L${r-1.6} ${o-1.5}Z" fill="#ffe27a" stroke="${Pa}" stroke-width=".8"/>`).join("")),Rt(`<rect x="6" y="6" width="28" height="28" rx="5" fill="#6f7f8f" stroke="${Pa}" stroke-width="2"/>${a}`,t)}var Ki=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],Ba={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},So={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},jr={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}},Tl={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]},Lr=e=>Tl[e.chosen==="own"?e.target:e.chosen]||Tl.breathe,Ml=["1 2 3","4 5 6","7 8 9 10"],Uh=["bed","box","basket"],Xi=["kite","puzzle","toy-car"],Ll=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]],Sl=e=>Ki[e-1][1].toLowerCase(),_h={1:"😌",2:"😕",3:"😟",4:"😣",5:"😫"},jl={id:"thermo",icon:M.thermo,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*103),d=jr[s]||jr.alarm,p=n.shuffle(Object.keys(Ba).filter(f=>Ba[f][1]!==d.own[1])).slice(0,2),h=n.pick(Object.keys(So)),c=n.shuffle(["own",...p,h]);return{target:s,w:d,kid:T.find(f=>f.id===d.kid)||T[0],level:0,calmed:0,cards:c}},say(e){return e.doing?`${Lr(e)[2]}.`:e.level?`${e.level===1?"Calm, even so":`${Ki[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return l`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${u(B(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${y(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...Ki].reverse().map(([r,o,i])=>l`<button
                class="thermo-step ${a&&r<=a?"lit":""} ${a===r?"here":""}"
                style="--c:${i}"
                data-act="rate"
                data-arg="${r}"
                data-drop="level-${r}"
                aria-pressed="${a===r?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${r}</b>${u(S(_h[r],"sm"))}<span>${o}</span>
              </button>`)}
        ${e.level?"":l`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?Kh(e):""}
      ${e.level&&!e.doing?l`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(r=>{let[o,i]=r==="own"?e.w.own:Ba[r]||So[r];return l`<button
                class="thermo-card ${t.wrongId===r?"nope":""} ${e.calmed&&r===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${r}"
                data-drag="${r}"
              >
                ${u(sl(r==="own"?e.target:r,e.kid)||`<span aria-hidden="true">${o}</span>`)}<b>${i}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let r=Math.max(1,Math.min(5,Number(a)||3));return e.level=r,t.sayNow=r>=4?`${r}: ${Sl(r)}. That is a big feeling. Lots of people would feel like that.`:r===1?"1: calm. Some people stay calm. Others would feel bigger.":`${r}: ${Sl(r)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(So[a])return t.wrongId=a,t.wrongSay=`${So[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!Ba[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${Lr(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[r,o]=Lr(e);return r==="pick"&&e.did===0&&(e.toy=Xi[Number(a)]||Xi[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/o)),e.did<o?(t.sayNow=r==="pick"?`The ${w(e.toy)}! Play with it.`:r==="plan"?Ll[e.did-1][1]+".":r==="count"?Ml[e.did-1]:r==="search"?"Not here.":r==="breathe"?"In… and out.":"","step"):(e.calmed=1,"right")}},drop(e,t,a,r){return e.doing?r==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&r.startsWith("level-")?this.act.rate(e,t,r.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:Ba[e.chosen];return`${(e.chosen==="own"?{test:"Practised! ",mistake:"All fixed! ",lose:"Good game! "}:{})[e.target]||{search:"Found it! ",draw:"A new picture! ",plan:"Now I know what comes next. "}[Lr(e)[0]]||""}${t}. That helps! ${e.kid.name} feels calm again.`}};function Kh(e){let[t,a,r,o]=Lr(e),i=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),s=e.did,n=s>=a,d=l`<span class="th-dots" aria-label="${s} of ${a}"
    >${Array.from({length:a},(f,g)=>l`<i class="${g<s?"on":""}"></i>`)}</span
  >`,p="";t==="breathe"?p=l`<span class="th-balloon ${s?"b"+s%2:""}" aria-hidden="true"></span>`:t==="squeeze"?p=l`<span class="th-hands ${s?"s"+s%2:""}" aria-hidden="true">🤲</span>`:t==="count"?p=l`<span class="th-count">${Ml.slice(0,s).join(" ")||"…"}</span>`:t==="walk"?p=l`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${s/a*70}%"
        >${u(B(e.kid,n?"happy":e.w.mood))}</span
      ><span class="th-dest">${o}</span></span
    >`:t==="search"?p=l`<span class="th-search"
      >${Uh.map((f,g)=>l`<button
            class="th-spot ${g<s?"looked":""}"
            ${g<s?"disabled":l`data-act="calm" data-drop="calm"`}
            aria-label="Look by the ${f}"
          >
            ${y(f)}${g<s?g===a-1?l`<span class="th-found">${y(e.w.pic)}</span>`:l`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?p=s?l`<span class="th-play ${n?"did":""}"
          ><span class="th-walker-still">${u(B(e.kid,n?"happy":"sad"))}</span
          ><span class="th-toy">${y(e.toy)}</span></span
        >`:l`<span class="th-search"
          >${Xi.map((f,g)=>l`<button class="th-spot" data-act="calm" data-arg="${g}" aria-label="${w(f)}">
                ${y(f)}
              </button>`)}</span
        >`:t==="draw"?p=l`<span
      class="th-paper"
      role="img"
      aria-label="${i?`${s} lines written`:`New paper, ${s} lines drawn`}"
      >${y("paper")}${u(`<svg viewBox="0 0 100 100" aria-hidden="true">${(i?[0,1,2].map(f=>`<path d="M22 ${34+f*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+f*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,s).join("")}</svg>`)}</span
    >`:t==="plan"?p=l`<span class="th-plan"
      >${Ll.map(([f,g],m)=>l`<span class="th-step ${m<s?"seen":""} ${m===s-1?"now":""}"
            >${m<s?y(f):l`<b>?</b>`}<small>${m<s?g:""}</small></span
          >`)}</span
    >`:p=l`<span class="th-once ${n?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[h,c]=e.chosen==="own"?e.w.own:Ba[e.chosen];return l`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${h}</span> ${c}</p>
    <div class="th-show">${p}</div>
    ${n||t==="search"||t==="pick"&&!s?"":l`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?"Play":r}"
        >
          ${u(S(h,"sm"))}${t==="pick"?"Play":r}
        </button>`}
    ${a>1?d:""}
  </div>`}var Ji={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},zl={child:"You",adult:"Grown-up"},zr={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},Al={id:"turns",icon:M.turns,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=zr[i]?i:"tower";return{target:s,b:zr[s],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=r=>l`<div
        class="turns-tray ${r} ${e.turn===r?"now":""}"
        data-drop="${r}"
        role="group"
        aria-label="${zl[r]}"
      >
        <b class="turns-who">${zl[r]}</b>
        ${e.turn===r&&e.phase!=="look"?l`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:l`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Ji).map(([o,i])=>l`<button
                class="turns-piece ${e.target}"
                style="--c:${i}"
                data-act="add"
                data-arg="${r}:${o}"
                data-drag="${r}:${o}"
                aria-label="${o} ${e.b.piece}"
                ${e.turn===r&&e.phase==="place"?"":"disabled"}
              ></button>`)}
        </div>
      </div>`;return l`<div class="turns">
      ${a("child")}
      <div
        class="turns-build ${e.target}"
        data-drop="build"
        aria-label="${e.b.name}: ${e.pieces.length} of ${e.size}"
      >
        <span class="turns-count">${e.pieces.length} of ${e.size}</span>
        <div class="turns-stack">
          ${e.pieces.map((r,o)=>l`<button
                class="turns-piece stacked ${e.target} ${r.by} ${e.phase==="look"&&o===e.pieces.length-1?"fresh":""} ${t.wrongId===String(o)?"nope":""}"
                style="--c:${Ji[r.colour]}"
                data-act="look"
                data-arg="${o}"
                aria-label="${r.colour} ${e.b.piece}, added by ${r.by==="child"?"you":"the grown-up"}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?l`<button class="big-btn go turns-pass" data-act="pass">
            ⭐ Pass the star to ${e.turn==="child"?"the grown-up":"the child"}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[r,o]=String(a).split(":");if(!(e.phase!=="place"||!Ji[o]))return r!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:r,colour:o}),e.pieces.length>=e.size?"right":r==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${o} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let r=Number(a);return r!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[r].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,r){if(a==="star")return r!==e.turn&&(r==="child"||r==="adult")?this.act.pass(e):void 0;if(r==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var Il="#2e3a3f",Xh=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${Il}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${Il}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Mo=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),Jh=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],Nl=e=>`${e<4?"top":"bottom"} shelf`,Cl={id:"spot",icon:M.spot,make({goal:e,state:t,entry:a,round:r,seed:o}){k(t,a,e,r,o);let i=x(o+r*97),s=t.child.calm?2:Math.min(4,2+Math.min(r,2)+H(t.child)),n=i.shuffle(Jh),d=n.slice(0,Mo.length),p=n.slice(Mo.length),h=i.shuffle(Mo.map((f,g)=>g)).slice(0,s),c=d.slice();return h.forEach((f,g)=>c[f]=g%3===1?"":p[g]),{target:String(s),left:d,right:c,diffs:h,found:[]}},say:e=>e.found.length?`${e.diffs.length-e.found.length} more!`:`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return`Look at the ${Nl(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(r,o)=>l`<div
        class="spot-pic spot-${o}"
        role="group"
        aria-label="${o==="left"?"First picture":"Second picture"}"
      >
        ${u(Xh)}
        ${Mo.map(({x:i,y:s},n)=>{let d=r[n];return l`<button
            class="spot-place ${e.found.includes(n)?"circled":""} ${t.wrongId===String(n)?"nope":""}"
            style="left:${(i-44)/400*100}%;top:${(s-80)/250*100}%"
            data-act="look"
            data-arg="${n}"
            aria-label="${Nl(n)}, place ${n%4+1}: ${d?w(d):"nothing"}"
          >
            ${d?y(d):""}
          </button>`})}
      </div>`;return l`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((r,o)=>l`<span class="spot-dot ${o<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${e.found.length} of ${e.diffs.length} found</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(r=>!e.found.includes(r))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let r=Number(a);if(!(e.found.includes(r)||e.found.length===e.diffs.length))return e.diffs.includes(r)?(e.found.push(r),e.found.length===e.diffs.length?"right":(t.sayNow=`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(r),t.wrongSay="Those look the same. Look again.","wrong")}},praise:e=>`You found all ${e.diffs.length}! Careful looking.`};var Hl={id:"grid",icon:M.grid,make({goal:e,state:t,entry:a,round:r,seed:o}){k(t,a,e,r,o);let i=x(o+r*53),s=t.child.calm?3:3+Math.min(r,2)+H(t.child),n=s<=4?3:4,d=i.shuffle(Array.from({length:n*n},(p,h)=>h)).slice(0,s).sort((p,h)=>p-h);return{target:String(s),size:n,cells:d,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?"Look again. Tap Hide when you remember.":`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?"Some are in the wrong place.":"Put the stars back.",model:e=>e.phase==="recall"?"Say where they were: “top corner, middle…”. Then tap that square.":"Say where the stars are: “top corner, middle…”. Then tap Hide.",cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return l`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?l`<b>${e.cells.length} stars</b> · look carefully`:l`<b>${e.placed.length} of ${e.cells.length}</b> stars back`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="Grid">
        ${Array.from({length:t},(r,o)=>{let i=a?e.cells.includes(o):e.placed.includes(o),s=e.phase==="check"?e.placed.includes(o)&&!e.cells.includes(o)?"wrong":e.placed.includes(o)?"good":"":"";return l`<button
            class="grid-cell ${i?"on":""} ${s}"
            data-act="cell"
            data-arg="${o}"
            aria-label="Row ${Math.floor(o/e.size)+1}, square ${o%e.size+1}${i?": star":""}"
            aria-pressed="${i?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${i?u(va(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?l`<button class="big-btn go" data-act="hide">🙈 I remember! Hide them</button>`:e.phase==="check"?l`<button class="big-btn go" data-act="lookAgain" aria-label="Again: show the stars again">
              ${De("again")}
            </button>`:l`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>u(va(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let r=Number(a);return e.placed.includes(r)?(e.placed=e.placed.filter(o=>o!==r),"step"):(e.placed.push(r),e.placed.length<e.cells.length?"step":e.placed.every(o=>e.cells.includes(o))?"right":(e.phase="check",t.wrongSay="Some are in the wrong place. Look again.","wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>`All ${e.cells.length} stars in the right place!`};var Pl={jungle:{name:"the jungle",things:["navigation-compass","flashlight","map","rope","water-bottle","sun-hat","camera","headlamp","shovel","banana","feather","pinecone"]},beach:{name:"the beach",things:["shell","bucket","shovel","sunglasses","beach-ball","flip-flop","sand-mold","sun-hat","kite","tiny-crab-shell","umbrella","water-bottle"]},camp:{name:"the camp",things:["lantern","sleeping-bag","pinecone","marshmallow","flashlight","kettle","map","acorn","log","mug","navigation-compass","rope"]},attic:{name:"the attic",things:["teddy-bear","clock","book","lamp","photo-album","suitcase","hat","key","candle","drum","doll","puzzle-box"]}},ef={jungle:"leaf",beach:"rock",camp:"leaf",attic:"cloth"},es='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q16 8 32 8Q48 8 48 22" fill="none" stroke="#2b2118" stroke-width="4"/><rect x="10" y="20" width="44" height="38" rx="10" fill="#e08a3c" stroke="#2b2118" stroke-width="3.5"/><rect x="20" y="34" width="24" height="14" rx="4" fill="#f4c27a" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="16" r="9" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M56 22L61 27" stroke="#2b2118" stroke-width="4" stroke-linecap="round"/></svg>',tf=(e,t)=>{let a=t?' transform="scale(-1 1) translate(-60 0)"':"";return e==="rock"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M4 40Q2 22 16 16Q24 4 38 10Q56 12 58 40Z" fill="#a39886" stroke="#2b2118" stroke-width="3"/></svg>`:e==="cloth"?`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M0 40Q6 8 28 6Q48 4 60 30V40Z" fill="#c9b8e6" stroke="#2b2118" stroke-width="3"/><path${a} d="M14 38Q20 18 30 12M34 38Q38 22 46 16" fill="none" stroke="#9c86c4" stroke-width="3"/></svg>`:`<svg viewBox="0 0 60 40" class="scout-cover" aria-hidden="true"><path${a} d="M2 40Q8 10 40 4Q36 24 58 22Q44 40 20 40Z" fill="#4f9d4a" stroke="#2b2118" stroke-width="3"/><path${a} d="M10 38Q26 24 44 10" fill="none" stroke="#2f6b2c" stroke-width="3"/></svg>`},Ol={id:"scout",icon:es,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=Pl[s]||Pl.camp,d=x(o+r*41),p=d.shuffle(n.things),h=p.slice(0,3),c=d.shuffle(p.slice(0,10)).map((f,g)=>({id:f,tilt:d.int(31)-15,lift:d.int(3),cover:g%3===1?d.int(2)?"l":"r":""}));return{target:s,name:n.name,cover:ef[s]||"leaf",need:h,spread:c,found:[]}},say:e=>e.found.length?`${3-e.found.length} more to find. Look at the shapes on the list.`:`Explorer, we lost three things at ${e.name}! Find the shapes on the list and put them in the backpack.`,model(e){let t=e.need.find(a=>!e.found.includes(a));return`Find the ${w(t)}. Put it in the backpack.`},cue(e){return`[data-act="scout"][data-arg="${e.need.find(a=>!e.found.includes(a))}"]`},view(e,t){return l`<div class="scout scene-${e.target}">
      <div class="scout-scene" role="group" aria-label="Things at ${e.name}">
        ${e.spread.map(a=>l`<span class="scout-spot lift-${a.lift}" style="--tilt:${a.tilt}deg"
              >${e.found.includes(a.id)?l`<span class="scout-gone" aria-hidden="true"></span>`:l`<button
                      class="thing scout-thing ${t.wrongId===a.id?"nope":""}"
                      data-act="scout"
                      data-arg="${a.id}"
                      data-drag="${a.id}"
                      aria-label="${w(a.id)}"
                    >
                      ${y(a.id)}</button
                    >${a.cover?l`<span class="scout-over ${a.cover}"
                          >${u(tf(e.cover,a.cover==="r"))}</span
                        >`:""}`}</span
            >`)}
      </div>
      <div
        class="scout-pack"
        data-drop="pack"
        role="img"
        aria-label="The backpack list: ${e.need.map(a=>w(a)+(e.found.includes(a)?" found":"")).join(", ")}"
      >
        <b>Backpack list</b>
        <span class="scout-list">
          ${e.need.map(a=>l`<span class="scout-need ${e.found.includes(a)?"got":""}"
                >${y(a,{cls:e.found.includes(a)?"":"shape-only"})}<i aria-hidden="true"
                  >${e.found.includes(a)?"✔":"?"}</i
                ></span
              >`)}
        </span>
        <span class="scout-bag" aria-hidden="true">${u(es)}</span>
      </div>
    </div>`},act:{scout(e,t,a){if(!e.found.includes(a))return e.need.includes(a)?(e.found.push(a),e.found.length===e.need.length?"right":(t.sayNow=`The ${w(a)}! Into the backpack.`,"step")):(t.wrongId=a,t.wrongSay=`The ${w(a)} is not on the list. Look at the shapes.`,"wrong")}},drop(e,t,a,r){return r==="pack"?this.act.scout(e,t,a):void 0},doneSay:e=>`All three are packed: the ${w(e.need[0])}, the ${w(e.need[1])} and the ${w(e.need[2])}.`,donePic:()=>es,praise:e=>`All three found at ${e.name}. Great looking, explorer!`};var ie="#2b2118",Wl={raft:{name:"raft",end:"Off it sails!",steps:[{part:"log",words:"Lay the logs"},{part:"rope",words:"Tie them together",needs:"The rope needs logs to tie together."},{part:"stick",words:"Stand up the mast",needs:"The mast needs a raft that is tied together."},{part:"sail",words:"Hang the sail",needs:"The sail needs the mast to hang on."}]},treehouse:{name:"tree house",end:"The tree house is ready. Lights on!",steps:[{part:"wooden-board",words:"Put in the floor"},{part:"wall",words:"Build the walls",needs:"The walls need a floor to stand on."},{part:"toy-roof",words:"Put on the roof",needs:"The roof needs walls to sit on."},{part:"ladder",words:"Lean the ladder",needs:"Finish the house first, then lean the ladder up to it."}]},kart:{name:"go-kart",end:"Down the hill it rolls!",steps:[{part:"wooden-board",words:"Lay the base"},{part:"wheel",words:"Fix the wheels",needs:"The wheels go under the base."},{part:"seat",words:"Add the seat",needs:"The kart needs wheels before the seat."},{part:"steering-wheel",words:"Add the steering",needs:"The steering goes on last, in front of the seat."}]}},af=["hammer","paintbrush","bucket","kite","pillow","umbrella"],rf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="44" width="64" height="20" fill="#5aa9d6"/><rect x="8" y="38" width="48" height="8" rx="4" fill="#b07a45" stroke="${ie}" stroke-width="3"/><path d="M30 38V8" stroke="${ie}" stroke-width="4"/><path d="M32 10L52 34H32Z" fill="#fff4d6" stroke="${ie}" stroke-width="3" stroke-linejoin="round"/></svg>`;function of(e,t,a){let r="";if(e==="raft"){r+='<rect x="-400" y="128" width="1120" height="52" fill="#5aa9d6"/><path d="M-400 132Q-380 124 -360 132T-320 132T-280 132T-240 132T-200 132T-160 132T-120 132T-80 132T-40 132T0 132T40 132T80 132T120 132T160 132T200 132T240 132T280 132T320 132T360 132T400 132T440 132T480 132T520 132T560 132T600 132T640 132T680 132T720 132" fill="none" stroke="#e6f5ff" stroke-width="3"/>';let o="";t===0&&(o+='<rect x="70" y="112" width="180" height="20" rx="10" fill="none" stroke="#2b2118" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>'),t>=1&&(o+=`<rect x="70" y="112" width="180" height="20" rx="10" fill="#b07a45" stroke="${ie}" stroke-width="3"/><path d="M76 122H244" stroke="#8a5a2b" stroke-width="3"/>`),t>=2&&(o+=[100,160,220].map(i=>`<path d="M${i} 110V134" stroke="#e4c27a" stroke-width="7"/><path d="M${i} 110V134" stroke="${ie}" stroke-width="1.5" stroke-dasharray="3 3"/>`).join("")),t>=3&&(o+=`<rect x="156" y="30" width="8" height="82" fill="#8a5a2b" stroke="${ie}" stroke-width="2.5"/>`),t>=4&&(o+=`<path d="M164 36L232 104H164Z" fill="#fff4d6" stroke="${ie}" stroke-width="3" stroke-linejoin="round"/><path d="M164 30L184 24L164 20" fill="#e2675b" stroke="${ie}" stroke-width="2"/>`),r+=`<g class="${a?"build-go":""}">${o}</g>`}else if(e==="treehouse")r+=`<rect x="-400" y="160" width="1120" height="20" fill="#8bc26a"/><rect x="146" y="40" width="28" height="122" fill="#8a5a2b" stroke="${ie}" stroke-width="3"/><path d="M174 104Q200 100 214 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><path d="M146 104Q120 100 106 112" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="96" ry="30" fill="#5fae55" stroke="${ie}" stroke-width="3"/>`,t===0&&(r+=`<rect x="96" y="104" width="128" height="10" fill="none" stroke="${ie}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(r+=`<rect x="96" y="104" width="128" height="10" rx="2" fill="#c8935a" stroke="${ie}" stroke-width="3"/>`),t>=2&&(r+=`<rect x="106" y="64" width="108" height="40" fill="#e6b877" stroke="${ie}" stroke-width="3"/><rect x="120" y="74" width="24" height="20" fill="${a?"#ffe27a":"#9ccbe6"}" stroke="${ie}" stroke-width="2.5"/><rect x="172" y="76" width="22" height="28" fill="#8a5a2b" stroke="${ie}" stroke-width="2.5"/>`),t>=3&&(r+=`<path d="M98 64L160 36L222 64Z" fill="#d9644e" stroke="${ie}" stroke-width="3" stroke-linejoin="round"/>`),t>=4&&(r+=`<g stroke="${ie}" stroke-width="3"><path d="M70 160L98 106M88 160L114 112" stroke="#8a5a2b" stroke-width="5"/><path d="M76 148H94M82 136H100M88 124H106"/></g>`);else{r+=`<path d="M-400 117.5L720 208.5V240H-400Z" fill="#8bc26a"/><path d="M-400 117.5L720 208.5" stroke="${ie}" stroke-width="2.5"/>`;let o="";t<2&&(o+=`<rect x="96" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ie}" stroke-width="2.5"/><rect x="190" y="147" width="20" height="16" fill="#9a8f7e" stroke="${ie}" stroke-width="2.5"/>`);let i="";t===0&&(i+=`<rect x="80" y="126" width="150" height="10" fill="none" stroke="${ie}" stroke-width="3" stroke-dasharray="8 7" opacity=".5"/>`),t>=1&&(i+=`<rect x="80" y="126" width="150" height="10" rx="3" fill="#c8935a" stroke="${ie}" stroke-width="3"/>`),t>=2&&(i+=`<circle cx="104" cy="148" r="15" fill="#3b3b3b" stroke="${ie}" stroke-width="3"/><circle cx="104" cy="148" r="5" fill="#ccc"/><circle cx="206" cy="148" r="15" fill="#3b3b3b" stroke="${ie}" stroke-width="3"/><circle cx="206" cy="148" r="5" fill="#ccc"/>`),t>=3&&(i+=`<path d="M170 126V100Q170 94 176 94H186V126Z" fill="#e2675b" stroke="${ie}" stroke-width="3"/>`),t>=4&&(i+=`<path d="M118 126L132 102" stroke="${ie}" stroke-width="5"/><ellipse cx="134" cy="99" rx="6" ry="11" fill="none" stroke="${ie}" stroke-width="4" transform="rotate(30 134 99)"/>`),o+=`<g transform="translate(0 ${t<2?11:0})"><g class="${a?"build-roll":""}">${i}</g></g>`,o=`<g transform="rotate(4.6 160 150)">${o}</g>`,r+=o}return`<svg viewBox="0 0 320 180" class="build-art" aria-hidden="true">${r}</svg>`}var Bl={id:"raft",icon:rf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=Wl[s]||Wl.raft,d=x(o+r*29),p=n.steps.map(c=>c.part),h=d.shuffle(af.filter(c=>!p.includes(c))).slice(0,2);return{target:s,name:n.name,end:n.end,steps:n.steps,tray:d.shuffle([...p,...h]),n:0}},say:e=>e.n?`Step ${e.n+1}: what does the plan say now?`:`Let’s build a ${e.name}! Follow the plan: step 1, 2, 3, 4.`,model:e=>`Step ${e.n+1}: ${e.steps[e.n].words}. Use the ${w(e.steps[e.n].part)}.`,cue:e=>{var t;return`[data-act="part"][data-arg="${(t=e.steps[e.n])==null?void 0:t.part}"]`},view(e,t){let a=e.n>=e.steps.length;return l`<div class="raft">
      <ol class="raft-plan" aria-label="The plan">
        ${e.steps.map((r,o)=>l`<li class="${o<e.n?"done":""} ${o===e.n?"now":""}">
              <b class="raft-num">${o<e.n?"✔":o+1}</b>${y(r.part)}<span>${r.words}</span>
            </li>`)}
      </ol>
      <div
        class="raft-build ${a?"finished":""}"
        data-drop="build"
        role="img"
        aria-label="The ${e.name}, ${e.n} of ${e.steps.length} steps done"
      >
        ${u(of(e.target,e.n,a))}
      </div>
      <div class="raft-tray" role="group" aria-label="Parts">
        ${e.tray.filter(r=>!e.steps.slice(0,e.n).some(o=>o.part===r)).map(r=>l`<button
                class="thing raft-part ${t.wrongId===r?"nope":""}"
                data-act="part"
                data-arg="${r}"
                data-drag="${r}"
                ${a?"disabled":""}
                aria-label="${w(r)}"
              >
                ${y(r)}
              </button>`)}
      </div>
    </div>`},act:{part(e,t,a){if(e.n>=e.steps.length)return;let r=e.steps[e.n];if(a!==r.part){t.wrongId=a;let o=e.steps.find(i=>i.part===a);return t.wrongSay=o?o.needs||"Not yet.":`We don’t need the ${w(a)} for the ${e.name}.`,"wrong"}return e.n++,e.n===e.steps.length?(t.sayNow=e.end,"right"):(t.sayNow=`${r.words}: done!`,"step")}},drop(e,t,a,r){return r==="build"?this.act.part(e,t,a):void 0},praise:e=>`You followed the plan and built the ${e.name}.`,linger:()=>1400};var Ye="#2b2118",El={homework:{pic:"notebook",text:"I forgot my homework at home.",kind:"do",plans:[{text:"Tell my teacher and bring it tomorrow",ok:!0,pic:"backpack"},{text:"Hide under the desk all day",why:"Hiding keeps the worry. Telling helps fix it.",pic:"desk"}]},rain:{pic:"umbrella",text:"What if it rains on sports day?",kind:"float",why:"Nobody can stop the rain."},jumper:{pic:"sweater",text:"I can’t find my jumper.",kind:"do",plans:[{text:"Look in lost property",ok:!0,pic:"box"},{text:"Never look for it again",why:"Then it stays lost. Looking can fix it.",pic:"eyeglasses"}]},bus:{pic:"bus",text:"What if the bus is a bit late?",kind:"float",why:"We can’t make the bus come faster."},test:{pic:"pencil",text:"There is a spelling test tomorrow.",kind:"do",plans:[{text:"Practise my words tonight",ok:!0,pic:"notebook"},{text:"Stay awake all night worrying",why:"Worrying all night makes you tired. Practising helps.",pic:"pillow"}]},dino:{pic:"dinosaur",text:"What if a dinosaur comes to school?",kind:"float",why:"That can’t really happen, so there is nothing to do."},laces:{pic:"shoelace",text:"My shoelace keeps coming undone.",kind:"do",plans:[{text:"Ask someone to show me a double knot",ok:!0,pic:"shoe"},{text:"Never wear shoes again",why:"That would hurt your feet! Learning a knot fixes it.",pic:"sock"}]}},sf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 22H50V54Q50 60 44 60H20Q14 60 14 54Z" fill="#cfeaf5" stroke="${Ye}" stroke-width="3"/><rect x="12" y="14" width="40" height="9" rx="3" fill="#e08a3c" stroke="${Ye}" stroke-width="3"/><path d="M24 44Q26 34 32 38Q38 32 40 44Q34 50 24 44Z" fill="#9b7fd1" stroke="${Ye}" stroke-width="2.5"/><circle cx="29" cy="41" r="1.8" fill="${Ye}"/><circle cx="35" cy="41" r="1.8" fill="${Ye}"/></svg>`,nf=(e,t)=>{let a=e==="do"?`<path d="M50 6L62 18L56 24L44 12Z" fill="#9aa6ad" stroke="${Ye}" stroke-width="2.5"/><path d="M48 16L30 34" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`:`<ellipse cx="52" cy="14" rx="11" ry="13" fill="#ef8fb0" stroke="${Ye}" stroke-width="2.5"/><path d="M52 27Q48 32 52 36" fill="none" stroke="${Ye}" stroke-width="2"/>`,r=Array.from({length:Math.min(t,4)},(o,i)=>`<rect x="${26+i%2*22}" y="${84-Math.floor(i/2)*16}" width="18" height="12" rx="2" fill="#fff" stroke="${Ye}" stroke-width="2"/>`).join("");return`<svg viewBox="0 0 96 104" aria-hidden="true" class="jar-art"><rect x="14" y="30" width="68" height="70" rx="12" fill="#e6f5fb" stroke="${Ye}" stroke-width="3"/><rect x="10" y="24" width="76" height="12" rx="4" fill="#e08a3c" stroke="${Ye}" stroke-width="3"/>${r}${a}</svg>`},lf=`<svg viewBox="0 0 60 120" aria-hidden="true"><ellipse cx="30" cy="30" rx="24" ry="28" fill="#ef8fb0" stroke="${Ye}" stroke-width="3"/><path d="M26 58L30 64L34 58Z" fill="#ef8fb0" stroke="${Ye}" stroke-width="2"/><path d="M30 64Q24 80 32 94Q38 106 30 120" fill="none" stroke="${Ye}" stroke-width="2"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".6"/></svg>`,Rl={id:"worries",icon:sf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=El[s]||El.homework;i.jars||(i.jars={do:0,float:0});let d=x(o+r*31);return{target:s,...n,plans:n.plans?d.shuffle(n.plans):null,phase:"sort",puffs:0,size:3}},say(e){return e.phase==="plan"?"What could you do? Choose the plan that helps.":e.phase==="float"?"Let it float away: tap the balloon and breathe out slowly.":`“${e.text}” Can you do something about it, or let it float away?`},model(e){return e.phase==="plan"?`This plan helps: ${e.plans.find(t=>t.ok).text}.`:e.phase==="float"?"Tap the balloon. Breathe out slowly, like blowing it up into the sky.":e.kind==="do"?"You can do something about this one.":`${e.why} Let it float away.`},cue(e){return e.phase==="plan"?`[data-act="plan"][data-arg="${e.plans.findIndex(t=>t.ok)}"]`:e.phase==="float"?'[data-act="puff"]':`[data-act="jar"][data-arg="${e.kind}"]`},view(e,t,a){let r=l`<div
      class="worry-card ${e.phase!=="sort"?"sorted":""} ${t.wrongId==="card"?"nope":""}"
      ${e.phase==="sort"?l`data-drag="worry"`:""}
    >
      ${y(e.pic)}<span>${e.text}</span>
    </div>`;return l`<div class="worries phase-${e.phase}">
      <div class="worry-meter" role="img" aria-label="Worry size: ${e.size} of 3">
        <b>Worry size</b>
        <span class="worry-bars"
          >${[3,2,1].map(o=>l`<i class="${e.size>=o?"on":""}"></i>`)}</span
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
              aria-label="The balloon: tap and breathe out slowly"
            >
              ${u(lf)}
            </button>`:""}
        ${r}
      </div>
      ${e.phase==="plan"?l`<div class="worry-plans" role="group" aria-label="Plans">
            ${e.plans.map((o,i)=>l`<button
                  class="worry-plan ${t.wrongId==="p"+i?"nope":""} ${t.done&&o.ok?"chosen":""}"
                  data-act="plan"
                  data-arg="${i}"
                  data-drag="plan-${i}"
                >
                  ${y(o.pic)}<span>${o.text}</span>
                </button>`)}
          </div>`:l`<div class="worry-jars">
            ${["do","float"].map(o=>l`<button
                  class="worry-jar ${t.wrongId===o?"nope":""}"
                  data-act="jar"
                  data-arg="${o}"
                  data-drop="${o}"
                  ${e.phase!=="sort"?"disabled":""}
                >
                  ${u(nf(o,a.jars[o]))}<b
                    >${o==="do"?"I can do something":"I can’t change it: let it float away"}</b
                  >
                </button>`)}
          </div>`}
    </div>`},act:{jar(e,t,a,r){if(e.phase==="sort")return a!==e.kind?(t.wrongId=a,t.wrongSay=e.kind==="do"?"Hmm, you can do something about this one.":`${e.why} This one can float away.`,"wrong"):(r.jars[a]++,e.size=2,e.phase=e.kind==="do"?"plan":"float",t.sayNow=e.kind==="do"?"Yes, you can do something. What could you do?":"Yes. Tap the balloon and breathe out slowly.","step")},plan(e,t,a){if(e.phase!=="plan"||t.done)return;let r=e.plans[+a];if(r)return r.ok?(e.size=0,t.sayNow=`Good plan: ${r.text}.`,"right"):(t.wrongId="p"+a,t.wrongSay=r.why,"wrong")},puff(e,t){if(!(e.phase!=="float"||t.done))return e.puffs++,e.size=Math.max(0,2-e.puffs),e.puffs>=2?(t.sayNow="Whoosh. Bye-bye, worry.","right"):(t.sayNow="Breathe out slowly… once more.","step")}},drop(e,t,a,r,o){if(a==="worry"&&(r==="do"||r==="float"))return this.act.jar(e,t,r,o);if(a.startsWith("plan-"))return this.act.plan(e,t,a.slice(5));if(a==="balloon"&&r==="sky")return this.act.puff(e,t)},praise:e=>e.kind==="do"?"You made a plan. The worry got smaller.":"You let the worry float away.",linger:()=>900};var lt="off",Ea="mean",Ar="away",Ql={puppy:{open:"I got a new puppy!",about:"my puppy",one:[["Wow! What’s its name?"],["I like pizza.",lt],["Puppies are boring.",Ea]],reply:"Biscuit! He chews my socks.",two:[["Ha! Can I meet him one day?"],["Look at my shoes.",lt],["(walks away)",Ar]]},seaside:{open:"We went to the seaside!",about:"the seaside",one:[["Cool! Did you swim in the sea?"],["My pencil is blue.",lt],["The seaside is silly.",Ea]],reply:"Yes! The water was so cold!",two:[["Brrr! Did you find any shells?"],["I’m hungry.",lt],["(starts reading a book)",Ar]]},match:{open:"We won our football match!",about:"football",one:[["Well done! Did you score?"],["I have a cat.",lt],["Football is silly.",Ea]],reply:"I scored one goal!",two:[["Wow! Can I play with you at break?"],["Do you like trains?",lt],["(turns away)",Ar]]},dragon:{open:"I drew a dragon!",about:"my dragon",one:[["Can I see it?"],["It’s Tuesday.",lt],["Dragons aren’t real, so it’s bad.",Ea]],reply:"Here it is! It breathes fire.",two:[["It’s awesome! Shall we draw one together?"],["What’s for lunch?",lt],["(grabs the paper)",Ar]]},tooth:{open:"My tooth fell out!",about:"my tooth",one:[["Whoa! Did it hurt?"],["I like swings.",lt],["Ew, gross!",Ea]],reply:"No, it was wobbly for ages.",two:[["Will you put it under your pillow?"],["My dad has a car.",lt],["(walks off)",Ar]]}},df='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="34" y="6" width="26" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><rect x="4" y="34" width="56" height="24" rx="3" fill="#fff" stroke="#2b2118" stroke-width="3"/><path d="M10 12H24V20H14L10 24Z" fill="#ffd84d" stroke="#2b2118" stroke-width="2"/><path d="M40 12H54V20H50L54 24L44 20H40Z" fill="#8ed1f0" stroke="#2b2118" stroke-width="2"/></svg>';function Dl(e,t){return e===lt?{mood:"surprised",text:`Um… I was talking about ${t}.`}:e===Ea?{mood:"sad",text:"Oh. That makes me sad."}:{mood:"sad",text:"Hey, where are you going?"}}var Yl={id:"comic",icon:df,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=Ql[s]||Ql.puppy,d=x(o+r*23),p=T.filter(f=>f.id!=="leo"),h=p[(o+r)%p.length],c=f=>d.shuffle(f.map(([g,m],$)=>({text:g,kind:m||"ok",i:$})));return{target:s,...n,friend:h.id,one:c(n.one),two:c(n.two),beat:0,said:[],oops:null}},say(e){let t=T.find(a=>a.id===e.friend).name;return e.beat===0?`${t} says: “${e.open}” Help Leo answer. Which bubble keeps the chat going?`:`${t} says: “${e.reply}” What could Leo say next?`},model:e=>`This one stays on the topic: “${(e.beat?e.two:e.one).find(t=>t.kind==="ok").text}”`,cue:e=>`[data-act="bubble"][data-arg="${(e.beat?e.two:e.one).find(t=>t.kind==="ok").i}"]`,view(e,t){let a=T.find(f=>f.id==="leo"),r=T.find(f=>f.id===e.friend),o=e.beat?e.two:e.one,i=()=>l`<span class="comic-bubble me empty" data-drop="say" aria-label="Leo’s empty speech bubble"
        >…</span
      >`,s=(f,g,m,$="")=>l`<div class="comic-panel ${$}">
        ${m}<span class="comic-kid">${u(B(f,g))}</span>
      </div>`,n=f=>l`<span class="comic-bubble">${f}</span>`,d=f=>l`<span class="comic-bubble me">${f}</span>`,p=e.oops?Dl(e.oops,e.about):null,h=e.beat===0&&p?s(r,p.mood,n(p.text),"oops"):e.beat>=1?s(r,"happy",n(e.reply)):s(r,"happy",l`<span class="comic-bubble wait">?</span>`,"later"),c=e.beat===0?s(a,"happy",l`<span class="comic-bubble wait">?</span>`,"later"):e.said[1]?s(a,"happy",d(e.said[1]),"said"):s(a,"happy",i(),"turn");return l`<div class="comic">
      <div class="comic-strip" role="group" aria-label="The comic">
        ${s(r,"happy",n(e.open))}
        ${e.said[0]?s(a,"happy",d(e.said[0]),"said"):s(a,"happy",i(),"turn")} ${h}
        ${c}
        ${e.beat===1&&p?l`<p class="comic-oops" role="status">${r.name}: “${p.text}”</p>`:""}
      </div>
      <div class="comic-options" role="group" aria-label="Speech bubbles for Leo">
        ${t.done?"":o.map(f=>l`<button
                  class="comic-option ${t.wrongId==="o"+f.i?"nope":""}"
                  data-act="bubble"
                  data-arg="${f.i}"
                  data-drag="o${f.i}"
                >
                  ${u(S(We(f.text)))}<span>${f.text}</span>
                </button>`)}
      </div>
    </div>`},act:{bubble(e,t,a){if(t.done)return;let r=(e.beat?e.two:e.one).find(o=>o.i===+a);if(r)return r.kind!=="ok"?(e.oops=r.kind,t.wrongId="o"+r.i,t.wrongSay=Dl(r.kind,e.about).text+" Try another bubble.","wrong"):(e.oops=null,e.said[e.beat]=r.text,e.beat++,e.beat===2?"right":(t.sayNow=e.reply,"step"))}},drop(e,t,a,r){return r==="say"&&a[0]==="o"?this.act.bubble(e,t,a.slice(1)):void 0},praise:()=>"You kept the chat going. Your friend had fun talking!"};var $e="#2b2118",wt={apple:{one:"apple",many:"apples",colours:["red","green"]},ball:{one:"ball",many:"balls",colours:["yellow","blue"]},gift:{one:"present",many:"presents",colours:["purple","orange"]}},Zl={red:"#e0483b",green:"#79b84a",yellow:"#f4c430",blue:"#3f86d6",purple:"#9061c2",orange:"#f08a2c"},Nr=["","one","two","three"],ql=["n","size","colour"],Vl=(e,t,a="")=>e==="n"?Oa(+t,a):e==="size"?$l(t,a):Wa(Zl[t],a),cf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M4 18L12 6H52L60 18Z" fill="#e2675b" stroke="${$e}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18Q12 26 20 18Q28 26 36 18Q44 26 52 18Q56 24 60 18" fill="#fff" stroke="${$e}" stroke-width="2.5"/><rect x="8" y="40" width="48" height="18" fill="#c8935a" stroke="${$e}" stroke-width="3"/><circle cx="22" cy="33" r="7" fill="#e0483b" stroke="${$e}" stroke-width="2.5"/><circle cx="40" cy="35" r="5" fill="#79b84a" stroke="${$e}" stroke-width="2.5"/></svg>`;function ts(e,t,a,r,o){let i=t==="big",s=Zl[a];if(e==="apple"){let d=i?15:9;return`<circle cx="${r}" cy="${o-d}" r="${d}" fill="${s}" stroke="${$e}" stroke-width="2.5"/><path d="M${r} ${o-2*d}V${o-2*d-6}" stroke="#6b4423" stroke-width="3"/><path d="M${r} ${o-2*d-3}Q${r+7} ${o-2*d-9} ${r+9} ${o-2*d-3}Z" fill="#5a9a3a"/>`}if(e==="ball"){let d=i?15:9;return`<circle cx="${r}" cy="${o-d}" r="${d}" fill="${s}" stroke="${$e}" stroke-width="2.5"/><path d="M${r-d} ${o-d}Q${r} ${o-d+d/2} ${r+d} ${o-d}" fill="none" stroke="#fff" stroke-width="2.5"/>`}let n=i?28:18;return`<rect x="${r-n/2}" y="${o-n}" width="${n}" height="${n}" fill="${s}" stroke="${$e}" stroke-width="2.5"/><path d="M${r} ${o-n}V${o}M${r-n/2} ${o-n/2}H${r+n/2}" stroke="#fff" stroke-width="3"/>`}var Gl=(e,t,a,r,o,i)=>{let s=t==="big"?34:24;return Array.from({length:r},(n,d)=>ts(e,t,a,o+(d-(r-1)/2)*s,i)).join("")};function pf(e,t,a=58){let r=8;return{svg:t.map(({size:i,colour:s,ghost:n})=>{let d=i==="big"?34:22;r+=d/2;let p=ts(e,i,s,r,a);return r+=d/2+8,n?`<g class="stall-ghost" opacity="0.28">${p}</g>`:p}).join(""),width:r}}function hf(e,t){let r=wt[e.thing].colours.flatMap(d=>["big","small"].map(p=>({size:p,colour:d}))),o=26,i=r.map(({size:d,colour:p})=>{let h=(d==="big"?32:20)*1.7,c=o+h/2;return o+=h+16,`<g transform="translate(${c} 118) scale(1.7) translate(${-c} -118)">${ts(e.thing,d,p,c,118)}</g>`}).join(""),s=be({mood:e.puzzled?"ok":"happy"}).replace('<svg viewBox="0 0 140 200"','<svg x="286" y="40" width="108" height="154" viewBox="0 0 140 200"'),n=t?`<g transform="translate(150 182) scale(1.7) translate(-150 -182)">${Gl(e.thing,t.size,t.colour,t.n,150,182)}</g>`:"";return`<svg viewBox="0 0 400 236" class="stall-art" aria-hidden="true"><rect x="-400" width="1200" height="236" fill="#fbecc8"/><path d="M0 22L18 0H382L400 22Z" fill="#e2675b" stroke="${$e}" stroke-width="3"/><path d="M0 22Q20 34 40 22T80 22T120 22T160 22T200 22T240 22T280 22T320 22T360 22T400 22" fill="#fff" stroke="${$e}" stroke-width="2.5"/><rect x="14" y="118" width="${o-4}" height="8" fill="#a86f3c" stroke="${$e}" stroke-width="2"/>${i}${s}<rect x="6" y="182" width="388" height="54" fill="#c8935a" stroke="${$e}" stroke-width="3"/><path d="M6 194H394" stroke="#a86f3c" stroke-width="3"/>${n}</svg>`}var ff=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M5 6H27Q29 6 29 8V20Q29 22 27 22H14L8 28V22H5Q3 22 3 20V8Q3 6 5 6Z" fill="#fff" stroke="${$e}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="14" r="2" fill="${$e}"/><circle cx="16" cy="14" r="2" fill="${$e}"/><circle cx="22" cy="14" r="2" fill="${$e}"/></svg>`,uf=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><circle cx="16" cy="16" r="13" fill="#4f9d4a" stroke="${$e}" stroke-width="2.5"/><path d="M9 16L14 21L23 11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,gf=`<svg viewBox="0 0 32 32" aria-hidden="true" class="stall-btn-pic"><path d="M6 26L8 19L22 5L27 10L13 24Z" fill="#f4c430" stroke="${$e}" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 26L8 19L13 24Z" fill="#f1c6a6" stroke="${$e}" stroke-width="2"/><path d="M19 8L24 13" stroke="${$e}" stroke-width="2.5"/></svg>`,mf=[["choice","My choice","The child asks for the one they want; Teddy brings it and they check."],["match","Match the order","A friend’s bubble shows what they want; the child asks for exactly that."]],Ra=(e,t)=>`${Nr[t.n]} ${t.size} ${t.colour} ${t.n>1?wt[e.thing].many:wt[e.thing].one}`,Fl=e=>e.kinds.every(t=>e.put[t]!==void 0),Ir=e=>e.friend||"Your friend",Ul={id:"stall",icon:cf,modes:mf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i,friend:s}){let n=k(t,a,e,r,o,i.bag);i.bag.push(n);let d=wt[n]?n:"apple",p=x(o+r*37),h=(a==null?void 0:a.mode)==="match"?"match":"choice",c={n:r?1+p.int(3):1,size:p.pick(["big","small"]),colour:p.pick(wt[d].colours)},f=[...r?[1,2,3].map(g=>({kind:"n",v:g,w:Nr[g]})):[],...["big","small"].map(g=>({kind:"size",v:g,w:g})),...wt[d].colours.map(g=>({kind:"colour",v:g,w:g}))];return{target:n,thing:d,mode:h,friend:s||"",want:h==="match"?c:null,kinds:r?ql:ql.slice(1),tiles:f,put:{},order:[],given:null,puzzled:!1,changes:0}},say(e){return e.mode==="choice"?e.given?`Teddy brought ${Ra(e,e.given)}. Is that the one you wanted?`:Fl(e)?e.changes?"Change a word if you like, then ask Teddy.":"Now ask Teddy.":e.changes?"Change the words, then ask Teddy again.":"What would you like from Teddy’s stall? Choose the words, then ask Teddy.":e.given?`Is that what ${Ir(e)} wanted? Change a word and ask again.`:`${Ir(e)} wants this one. Can you ask Teddy?`},doneSay:e=>e.mode==="choice"?`Teddy brought the ${Ra(e,e.given).replace(/^one /,"")} you asked for.`:`Teddy brought ${e.friend?e.friend+"’s":"your friend’s"} ${Ra(e,e.given).replace(/^one /,"")}.`,donePic(e){let t=e.given;return`<svg viewBox="0 0 ${t.n*36+8} 40" aria-hidden="true">${Gl(e.thing,t.size,t.colour,t.n,(t.n*36+8)/2,38)}</svg>`},undo(e){if(e.mode==="choice"&&e.given)return["change"];let t=(e.order||[]).at(-1);return t?["clear",t]:null},other:e=>e.mode==="choice"&&!e.given?["stallOther"]:null,focus(e){let t=e.kinds.find(a=>e.put[a]===void 0);return e.mode==="choice"&&e.given?'[data-act="keep"]':e.given||e.justChanged?".stall-tile:not(.on)":t?`[data-act="tile"][data-arg^="${t}:"]`:".stall-ask"},model(e){if(e.mode==="choice"){if(e.given)return"Is it the one you wanted? Tap “Yes, that one” or “Change my words”.";let a=e.kinds.find(r=>e.put[r]===void 0);return a?a==="n"?"Choose how many.":a==="size"?"Choose big or small.":"Choose a colour.":"Now ask Teddy: tap “Ask Teddy”."}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`Put “${t==="n"?Nr[e.want.n]:e.want[t]}” in the gap.`:"Now ask Teddy: tap “Ask Teddy”."},cue(e){if(e.mode==="choice"){if(e.given)return'[data-act="keep"]';let a=e.kinds.find(r=>e.put[r]===void 0);return a?`[data-act="tile"][data-arg^="${a}:"]`:'[data-act="ask"].stall-ask'}let t=e.kinds.find(a=>e.put[a]!==e.want[a]);return t?`[data-act="tile"][data-arg="${t}:${e.want[t]}"]`:'[data-act="ask"].stall-ask'},view(e,t){let a=wt[e.thing],r=e.put.n??(e.kinds.includes("n")?2:1),o=s=>e.put[s]!==void 0?l`<button
            class="stall-slot full"
            data-act="clear"
            data-arg="${s}"
            data-drop="slot-${s}"
            aria-label="${s==="n"?Nr[e.put[s]]:e.put[s]}: tap to take it out"
          >
            ${u(Vl(s,e.put[s],"sm"))}${s==="n"?Nr[e.put[s]]:e.put[s]}
          </button>`:l`<span class="stall-slot" data-drop="slot-${s}" aria-label="An empty gap">?</span>`,i="";if(e.mode==="match"){let s=e.want,n=s.size==="big"?"small":"big",d=[...Array.from({length:s.n},()=>({size:s.size,colour:s.colour})),{size:n,colour:s.colour,ghost:!0}],{svg:p,width:h}=pf(e.thing,d);i=l`<div class="stall-want" role="img" aria-label="${Ir(e)} wants ${Ra(e,s)}">
        <b>${Ir(e)} wants…</b>
        ${u(`<svg viewBox="0 18 ${h} 44" aria-hidden="true">${p}</svg>`)}
        <small>Faint: the other size, to compare</small>
      </div>`}return l`<div class="stall stall-${e.mode}">
      ${i}
      <div class="stall-scene ${t.wrongId==="ask"?"nope":""}">
        <p class="visually-hidden">
          Teddy’s shelf has big and small ${a.many}: ${a.colours.join(" and ")}.
          ${e.given?`On the counter: ${Ra(e,e.given)}.`:""}
        </p>
        <div class="stall-tap" data-act="ask" aria-hidden="true">${u(hf(e,e.given))}</div>
        ${Fl(e)&&!e.given?l`<button class="stall-ask" data-act="ask">${u(ff)} Ask Teddy</button>`:""}
      </div>
      ${e.mode==="choice"&&e.given&&!t.done?l`<div class="stall-check" role="group" aria-label="Is that the one you wanted?">
            <button class="stall-yes" data-act="keep">${u(uf)} Yes, that one</button>
            <button class="stall-change" data-act="change">${u(gf)} Change my words</button>
          </div>`:""}
      <p class="stall-sentence">Can I have ${e.kinds.map(s=>o(s))} ${r>1?a.many:a.one}, please?</p>
      <div class="stall-tiles" role="group" aria-label="Word tiles">
        ${e.tiles.map(s=>{let n=e.put[s.kind]===s.v;return l`<button
            class="stall-tile k-${s.kind} ${n?"on":""}"
            data-act="tile"
            data-arg="${s.kind}:${s.v}"
            data-drag="${s.kind}:${s.v}"
            aria-pressed="${n}"
          >
            ${u(Vl(s.kind,s.v))}<span>${s.w}</span>
            ${n?l`<i class="stall-tick" aria-hidden="true">✓</i>`:""}
          </button>`})}
      </div>
    </div>`},act:{tile(e,t,a){if(t.done)return;let[r,o]=a.split(":"),i=r==="n"?+o:o;return e.given&&e.changes++,e.justChanged=!1,e.put[r]===i?(delete e.put[r],e.order=(e.order||[]).filter(s=>s!==r),e.given=null,"step"):(e.put[r]=i,e.order=[...(e.order||[]).filter(s=>s!==r),r],e.given=null,e.puzzled=!1,e.moveFocus=!0,"step")},clear(e,t,a){if(!t.done)return e.given&&e.changes++,delete e.put[a],e.order=(e.order||[]).filter(r=>r!==a),e.given=null,"step"},stallOther(e,t){if(t.done||e.mode!=="choice")return;let a=Object.keys(wt);return e.thing=a[(a.indexOf(e.thing)+1)%a.length],e.tiles=e.tiles.map((r,o,i)=>{if(r.kind!=="colour")return r;let s=wt[e.thing].colours[i.slice(0,o).filter(n=>n.kind==="colour").length];return{kind:"colour",v:s,w:s}}),e.put={},e.order=[],e.given=null,t.sayNow=`Something else? Teddy has ${wt[e.thing].many} too.`,"step"},ask(e,t){if(t.done||e.given)return;let a=e.kinds.find(r=>e.put[r]===void 0);if(a){e.puzzled=!0;let r=a==="n"?"Teddy asks: “How many?”":a==="size"?"Teddy asks: “Big or small?”":"Teddy asks: “Which colour?”";return e.mode==="choice"?(t.sayNow=r,"step"):(t.wrongId="ask",t.wrongSay=r,"wrong")}return e.given={n:e.put.n||1,size:e.put.size,colour:e.put.colour},e.puzzled=!1,e.mode==="choice"?"say":e.kinds.every(r=>e.put[r]===e.want[r])?"right":(t.wrongId="ask",t.wrongSay=`Teddy gives you ${Ra(e,e.given)}. Is that what ${Ir(e)} wanted?`,"wrong")},keep(e,t){if(!(t.done||!e.given))return"right"},change(e,t){if(!(t.done||!e.given))return e.given=null,e.changes++,e.justChanged=!0,"say"}},drop(e,t,a,r){if(r.startsWith("slot-")&&a.includes(":")){let[o]=a.split(":");return r!=="slot-"+o&&(t.wrongId=null,t.sayNow=o==="n"?"That is a number word. It goes in the number gap.":o==="size"?"That word tells the size.":"That word tells the colour."),this.act.tile(e,t,a)}},praise:e=>e.mode==="choice"?"You asked for the one you wanted, and Teddy brought it.":"You asked clearly, so Teddy brought just what your friend wanted!"};var Qt="#2b2118",Lo=[1,2,5,10],bf=["kite","toy-car","book","teddy-bear","drum","toy-train","ball","toy-boat"],wf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="24" cy="36" r="16" fill="#f4c430" stroke="${Qt}" stroke-width="3"/><text x="24" y="42" font-size="16" font-weight="900" text-anchor="middle" fill="${Qt}">5</text><circle cx="44" cy="24" r="13" fill="#d9dde0" stroke="${Qt}" stroke-width="3"/><text x="44" y="29" font-size="13" font-weight="900" text-anchor="middle" fill="${Qt}">2</text></svg>`,_l=e=>{let t={1:15,2:17,5:20,10:23}[e],a=e>=5?"#f4c430":"#d9dde0",r=e>=5?"#c79a10":"#9aa3a8";return`<svg viewBox="0 0 50 50" aria-hidden="true" class="coin c${e}"><circle cx="25" cy="25" r="${t}" fill="${a}" stroke="${Qt}" stroke-width="2.5"/><circle cx="25" cy="25" r="${t-4}" fill="none" stroke="${r}" stroke-width="2"/><text x="25" y="${25+t*.38}" font-size="${t*1.05}" font-weight="900" text-anchor="middle" fill="${Qt}">${e}</text></svg>`},Cr=e=>e.reduce((t,a)=>t+a,0),Kl={id:"coins",icon:wf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*43);return i.toys||(i.toys=n.shuffle(bf)),{target:s,price:+s||12,toy:i.toys[r%i.toys.length],tray:[],sold:!1}},say:e=>e.tray.length?`The tray has ${Cr(e.tray)}. The ${w(e.toy)} costs ${e.price}.`:`The ${w(e.toy)} costs ${e.price}. Put coins in the tray to make ${e.price}, then tap the till.`,model(e){let t=Cr(e.tray);if(t>e.price)return"That is too much. Take a coin back out of the tray.";if(t===e.price)return"That is just right. Tap the till to pay.";let a=[...Lo].reverse().find(r=>r<=e.price-t);return`You have ${t}. Add a ${a} coin to make ${t+a}.`},cue(e){let t=Cr(e.tray);return t>e.price?'[data-act="back"]':t===e.price?'[data-act="pay"]':`[data-act="coin"][data-arg="${[...Lo].reverse().find(r=>r<=e.price-t)}"]`},view(e,t){let a=Cr(e.tray);return l`<div class="coins">
      <div class="coins-shop">
        <div class="coins-toy ${e.sold?"sold":""}">
          ${y(e.toy)}
          <span class="price-tag" aria-label="Price ${e.price}">${e.price}</span>
        </div>
        <button
          class="coins-till ${t.wrongId==="pay"?"nope":""}"
          data-act="pay"
          data-drop="till"
          aria-label="The till: tap to pay ${a}"
        >
          ${u(`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="34" width="100" height="52" rx="6" fill="#e2675b" stroke="${Qt}" stroke-width="3"/><rect x="24" y="8" width="72" height="30" rx="4" fill="#2b3a44" stroke="${Qt}" stroke-width="3"/><text x="60" y="30" font-size="20" font-weight="900" fill="#7ef0b8" text-anchor="middle">${e.sold?"✔":a}</text><rect x="30" y="50" width="60" height="8" rx="3" fill="#fbd3c4"/><rect x="30" y="64" width="60" height="8" rx="3" fill="#fbd3c4"/></svg>`)}
          <b>Pay</b>
        </button>
      </div>
      <div class="coins-tray" data-drop="tray-zone" aria-label="The tray: ${a}">
        <b>Tray: ${a}</b>
        <span class="coins-in">
          ${e.tray.length?e.tray.map((r,o)=>l`<button
                    class="coin-btn in"
                    data-act="back"
                    data-arg="${o}"
                    aria-label="${r} coin in the tray: tap to take it back"
                  >
                    ${u(_l(r))}
                  </button>`):l`<i class="coins-empty">empty</i>`}
        </span>
      </div>
      <div class="coins-purse" role="group" aria-label="Purse">
        ${Lo.map(r=>l`<button
              class="coin-btn"
              data-act="coin"
              data-arg="${r}"
              data-drag="${r}"
              aria-label="${r} coin"
              ${e.sold?"disabled":""}
            >
              ${u(_l(r))}
            </button>`)}
      </div>
    </div>`},act:{coin(e,t,a){if(!e.sold)return e.tray.push(+a),"step"},back(e,t,a){if(!e.sold)return e.tray.splice(a===void 0||a===""?e.tray.length-1:+a,1),"step"},pay(e,t){if(e.sold)return;let a=Cr(e.tray);return a!==e.price?(t.wrongId="pay",t.wrongSay=a<e.price?`${a} is not enough. The ${w(e.toy)} costs ${e.price}.`:`${a} is too much, and there is no change today. Take a coin back.`,"wrong"):(e.sold=!0,t.sayNow=`${e.price}, just right. The ${w(e.toy)} is yours!`,"right")}},drop(e,t,a,r){if(r==="tray-zone")return Lo.includes(+a)?this.act.coin(e,t,a):void 0},praise:e=>`You paid exactly ${e.price}.`};var Ne="#2b2118",jo=5,zo=4,Qa={between:"between the two rocks",left:"just to the left of the hut",right:"just to the right of the palm tree",above:"just above the lake",below:"just below the hut"},xf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10L22 4L42 10L58 4V54L42 60L22 54L6 60Z" fill="#f3dfae" stroke="${Ne}" stroke-width="3" stroke-linejoin="round"/><path d="M22 4V54M42 10V60" stroke="#c9a96a" stroke-width="2"/><path d="M14 44Q24 30 34 36T48 22" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 4"/><path d="M44 18L52 26M52 18L44 26" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/></svg>`,yf={hut:`<path d="M14 58V34H50V58Z" fill="#e6b877" stroke="${Ne}" stroke-width="3"/><path d="M8 36L32 14L56 36Z" fill="#c9733e" stroke="${Ne}" stroke-width="3" stroke-linejoin="round"/><rect x="26" y="42" width="12" height="16" fill="#8a5a2b" stroke="${Ne}" stroke-width="2.5"/>`,palm:`<path d="M30 58Q28 40 34 22" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M34 22Q20 12 8 20Q20 18 34 24Q46 10 58 16Q46 18 34 24Q38 8 30 4Q30 14 34 22Q48 26 54 36Q42 28 34 24Q22 26 14 36Q22 26 34 22" fill="#4f9d4a" stroke="${Ne}" stroke-width="2.5" stroke-linejoin="round"/>`,lake:`<ellipse cx="32" cy="40" rx="26" ry="16" fill="#5aa9d6" stroke="${Ne}" stroke-width="3"/><path d="M18 38Q24 34 30 38M34 44Q40 40 46 44" fill="none" stroke="#e6f5ff" stroke-width="2.5"/>`,rock:`<path d="M10 58Q8 42 20 36Q28 24 42 30Q56 34 54 58Z" fill="#a39886" stroke="${Ne}" stroke-width="3"/><path d="M24 44Q30 40 36 44" fill="none" stroke="#7d7363" stroke-width="2.5"/>`},kf={hut:"the hut",palm:"the palm tree",lake:"the lake",rock:"a rock"},$f=`<ellipse cx="32" cy="48" rx="18" ry="8" fill="#b8925a" stroke="${Ne}" stroke-width="2.5"/><ellipse cx="32" cy="48" rx="11" ry="4.5" fill="#7a5c33"/>`,vf=`<ellipse cx="32" cy="56" rx="22" ry="5" fill="#b8925a"/><rect x="12" y="34" width="40" height="22" rx="3" fill="#a8652d" stroke="${Ne}" stroke-width="3"/><path d="M12 34Q12 20 32 20Q52 20 52 34Z" fill="#c47a3a" stroke="${Ne}" stroke-width="3"/><rect x="28" y="32" width="8" height="10" fill="#f4c430" stroke="${Ne}" stroke-width="2"/><path d="M18 18L20 12M32 14V8M46 18L44 12" stroke="#f4c430" stroke-width="3" stroke-linecap="round"/>`,as=`<svg viewBox="0 0 64 64" aria-hidden="true" class="map-explorer-art"><path d="M26 44V60M38 44V60" stroke="#5a4632" stroke-width="6" stroke-linecap="round"/><path d="M22 30Q32 24 42 30L40 46H24Z" fill="#6aa86a" stroke="${Ne}" stroke-width="2.5"/><path d="M23 32L16 42M41 32L48 42" stroke="#f1c6a6" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="20" r="9" fill="#f1c6a6" stroke="${Ne}" stroke-width="2.5"/><path d="M18 15H46L40 12Q32 4 24 12Z" fill="#d8b46a" stroke="${Ne}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="21" r="1.5" fill="${Ne}"/><circle cx="35" cy="21" r="1.5" fill="${Ne}"/></svg>`;function Tf(e,t){for(let a=0;a<200;a++){let r=t.int(jo),o=t.int(zo),i={},s=(c,f,g)=>{if(f<0||g<0||f>=jo||g>=zo)return!1;let m=f+","+g;return i[m]||m===r+","+o?!1:(i[m]=c,!0)},n=!0;if(e==="between"&&(n=s("rock",r-1,o)&&s("rock",r+1,o)),e==="left"&&(n=s("hut",r+1,o)),e==="right"&&(n=s("palm",r-1,o)),e==="above"&&(n=s("lake",r,o+1)),e==="below"&&(n=s("hut",r,o-1)),!n)continue;let d=["hut","palm","lake","rock","rock"];for(let c of Object.values(i))d.splice(d.indexOf(c),1);let p=0;for(;d.length&&p++<200;)s(d[0],t.int(jo),t.int(zo))&&d.shift();if(d.length)continue;let h=!i["0,0"]&&r+","+o!="0,0"?0:!i["0,3"]&&r+","+o!="0,3"?3:-1;if(!(h<0))return{place:i,treasure:r+","+o,me:"0,"+h}}return{place:{"0,1":"rock","2,1":"rock","3,0":"hut","4,3":"palm","2,3":"lake"},treasure:"1,1",me:"0,0",clue:"between"}}var Xl={id:"map",icon:xf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*53),d=Tf(Qa[s]?s:"between",n);return{target:d.clue||s,...d,dug:[]}},say:e=>`The treasure is ${Qa[e.target]}. Send the explorer there to dig.`,model:e=>`Look: the treasure is ${Qa[e.target]}. Dig on the glowing square.`,cue:e=>`[data-act="dig"][data-arg="${e.treasure}"]`,view(e,t){let a=[];for(let r=0;r<zo;r++)for(let o=0;o<jo;o++){let i=o+","+r,s=e.place[i],n=e.dug.includes(i),d=t.done&&i===e.treasure,p=s?yf[s]:d?vf:n?$f:"",h=s?kf[s]:d?"the treasure":n?"a hole, just sand":"sand";a.push(s?l`<span class="map-cell land" role="img" aria-label="${h}"
                >${u(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`)}</span
              >`:l`<button
                class="map-cell ${n?"dug":""} ${d?"found":""} ${t.wrongId===i?"nope":""}"
                data-act="dig"
                data-arg="${i}"
                data-drop="${i}"
                aria-label="Row ${r+1}, square ${o+1}: ${h}"
              >
                ${p?u(`<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`):""}
                ${e.me===i?l`<span class="map-me" data-drag="me">${u(as)}</span>`:""}
              </button>`)}return l`<div class="map">
      <p class="map-clue"><b>Clue:</b> The treasure is ${Qa[e.target]}.</p>
      <div class="map-grid" role="group" aria-label="The island map">${a}</div>
    </div>`},act:{dig(e,t,a){if(!(t.done||e.place[a]||e.dug.includes(a)))return e.me=a,a!==e.treasure?(e.dug.push(a),t.wrongId=a,t.wrongSay=`Just sand! Remember: ${Qa[e.target]}.`,"wrong"):(t.sayNow="Treasure!","right")}},drop(e,t,a,r){return a==="me"?this.act.dig(e,t,r):void 0},praise:e=>`You found it, ${Qa[e.target]}!`};var Hr="#2b2118",Jl={ship:["sh","i","p"],shell:["sh","e","ll"],chest:["ch","e","s","t"],chips:["ch","i","p","s"],flag:["f","l","a","g"],drum:["d","r","u","m"],tent:["t","e","n","t"],swing:["s","w","i","ng"],duck:["d","u","ck"],clock:["c","l","o","ck"],brick:["b","r","i","ck"],sled:["s","l","e","d"],bench:["b","e","n","ch"],sock:["s","o","ck"]},Sf=["sh","ch","ck","th","a","e","i","o","u","b","d","m","n","p","s","t","r","l"],Mf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect y="42" width="64" height="22" fill="#5aa9d6"/><path d="M2 34H62" stroke="#8a5a2b" stroke-width="5"/><rect x="6" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${Hr}" stroke-width="2.5"/><rect x="25" y="24" width="14" height="12" rx="2" fill="#d8c7a3" stroke="${Hr}" stroke-width="2.5"/><rect x="44" y="24" width="14" height="12" rx="2" fill="none" stroke="${Hr}" stroke-width="2.5" stroke-dasharray="3 3"/><text x="13" y="34" font-size="9" font-weight="900" text-anchor="middle" fill="${Hr}">sh</text><text x="32" y="34" font-size="10" font-weight="900" text-anchor="middle" fill="${Hr}">i</text></svg>`,ed={id:"bridge",icon:Mf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=Jl[s]||Jl.ship,d=x(o+r*59),p=d.shuffle(Sf.filter(c=>!n.includes(c))).slice(0,2),h=d.shuffle([...n,...p]).map((c,f)=>({s:c,i:f}));return{target:s,sounds:n,stones:h,put:n.map(()=>null),splash:null}},say(e){return e.put.findIndex(a=>a===null)<=0?`Build the word “${e.target}”. Say it slowly. Which sound comes first?`:`“${e.target}”: which sound comes next?`},model(e){let t=e.put.findIndex(a=>a===null);return`“${e.target}”: ${e.sounds.join(" … ")}. Next the letters “${e.sounds[t]}”.`},cue(e){let t=e.put.findIndex(r=>r===null),a=e.stones.find(r=>r.s===e.sounds[t]&&!e.put.includes(r.i));return a?`[data-act="stone"][data-arg="${a.i}"]`:""},view(e,t){let a=e.put.every(r=>r!==null);return l`<div class="bridge">
      <button class="bridge-word" data-act="hear" aria-label="Hear the word ${e.target}">
        ${y(e.target)}<b>🔊</b>
      </button>
      <div class="bridge-river ${a?"crossed":""}">
        <span class="bridge-bank l"></span>
        <div class="bridge-gaps" role="group" aria-label="The bridge">
          ${e.sounds.map((r,o)=>e.put[o]!==null?l`<span class="bridge-plank full" aria-label="${r}">${r}</span>`:l`<span class="bridge-plank" data-drop="gap-${o}" aria-label="An empty gap">?</span>`)}
        </div>
        <span class="bridge-bank r"></span>
        <span class="bridge-walker" aria-hidden="true">${u(as)}</span>
      </div>
      <div class="bridge-stones" role="group" aria-label="Letter stones">
        ${e.stones.map(r=>l`<button
              ${re(e.put.includes(r.i),"gap")}
              class="bridge-stone ${t.wrongId==="st"+r.i?"nope splash":""}"
              data-act="stone"
              data-arg="${r.i}"
              data-drag="st${r.i}"
              aria-label="Letters ${r.s.split("").join(" ")}"
            >
              ${r.s} ${he(e.put.includes(r.i))}
            </button>`)}
      </div>
    </div>`},act:{hear:()=>"say",stone(e,t,a,r,o,i){let s=e.stones.find(d=>d.i===+a);if(!s||e.put.includes(s.i))return;let n=i??e.put.findIndex(d=>d===null);if(!(n<0||e.put[n]!==null))return e.sounds[n]!==s.s?(t.wrongId="st"+s.i,t.wrongSay=`Splash! “${s.s}” does not fit there. Say “${e.target}” slowly.`,"wrong"):(e.put[n]=s.i,e.put.every(d=>d!==null)?(t.sayNow=`${e.sounds.join(", ")}: ${e.target}!`,"right"):"step")}},drop(e,t,a,r,o,i){if(a.startsWith("st")&&r.startsWith("gap-"))return this.act.stone(e,t,a.slice(2),o,i,+r.slice(4))},praise:e=>`The bridge is whole: ${e.target}. Across we go!`,linger:()=>1500};var rs={teal:"#2ec4b6",amber:"#ffb347",pink:"#ff6fa5"},td=["triangle","circle","square","diamond"],ad={"amber-triangle-up":["amber","triangle","up"],"teal-circle":["teal","circle",""],"pink-diamond":["pink","diamond",""],"teal-triangle-down":["teal","triangle","down"],"amber-square":["amber","square",""],"pink-triangle-up":["pink","triangle","up"]},Lf=([e,t,a])=>`${e} ${t}s${a?` pointing ${a}`:""}`,jf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="8" width="56" height="44" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M16 38L22 26L28 38Z" fill="#ffb347"/><circle cx="40" cy="32" r="6" fill="#2ec4b6"/><circle cx="22" cy="33" r="11" fill="none" stroke="#fff" stroke-width="2.5"/><rect x="22" y="54" width="20" height="5" rx="2" fill="#2ec4b6"/></svg>',zf=(e,t,a)=>{let r=rs[t];return`<svg viewBox="0 0 40 40" aria-hidden="true">${e==="circle"?`<circle cx="20" cy="20" r="12" fill="${r}"/>`:e==="square"?`<rect x="9" y="9" width="22" height="22" rx="2" fill="${r}"/>`:e==="diamond"?`<path d="M20 6L34 20L20 34L6 20Z" fill="${r}"/>`:a==="up"?`<path d="M20 7L33 31H7Z" fill="${r}"/>`:`<path d="M20 33L33 9H7Z" fill="${r}"/>`}</svg>`},rd=(e,[t,a,r])=>e.c===t&&e.s===a&&(!r||e.d===r),od={id:"scanner",icon:jf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=ad[s]||ad["teal-circle"],d=x(o+r*61),p=[],h=4+d.int(3);for(let f=0;f<h;f++)p.push({c:n[0],s:n[1],d:n[2]||d.pick(["up","down"])});for(;p.length<24;){let g=p.length<h+10?{c:d.int(2)?n[0]:d.pick(Object.keys(rs)),s:d.int(2)?n[1]:d.pick(td),d:d.pick(["up","down"])}:{c:d.pick(Object.keys(rs)),s:d.pick(td),d:d.pick(["up","down"])};rd(g,n)||p.push(g)}let c=d.shuffle(p).map((f,g)=>({...f,i:g,yes:rd(f,n)}));return{target:s,rule:n,words:Lf(n),list:c,tags:[],checked:!1}},say:e=>e.checked?"Check failed. Fix the flashing signals, then run the check again.":`Mission: tag every ${e.words}. Then run the check.`,model(e){let t=e.list.find(r=>r.yes&&!e.tags.includes(r.i));return e.list.find(r=>!r.yes&&e.tags.includes(r.i))?"That glowing tag does not fit the rule. Tap it to remove the tag.":t?`This one is a ${e.words.replace(/s( |$)/,"$1")}. Tag it.`:"All tagged. Run the check."},cue(e){let t=e.list.find(o=>!o.yes&&e.tags.includes(o.i)),a=e.list.find(o=>o.yes&&!e.tags.includes(o.i)),r=t||a;return r?`[data-act="tag"][data-arg="${r.i}"]`:'[data-act="check"]'},view(e,t){return l`<div class="scanner">
      <div class="lab-brief"><span class="lab-chip">Rule</span> Tag every <b>${e.words}</b></div>
      <div class="scan-grid" role="group" aria-label="Signals">
        ${e.list.map(a=>{let r=e.tags.includes(a.i),o=e.checked&&(a.yes&&!r||!a.yes&&r);return l`<button
            class="scan-sig ${r?"tagged":""} ${o?"flag":""} ${t.done&&a.yes?"ok":""}"
            data-act="tag"
            data-arg="${a.i}"
            aria-pressed="${r?"true":"false"}"
            aria-label="${a.c} ${a.s}${a.s==="triangle"?" pointing "+a.d:""}"
          >
            ${u(zf(a.s,a.c,a.d))}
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
    </div>`},act:{tag(e,t,a){if(t.done)return;let r=+a;return e.tags=e.tags.includes(r)?e.tags.filter(o=>o!==r):[...e.tags,r],"step"},check(e,t){if(t.done)return;let a=e.list.filter(o=>o.yes&&!e.tags.includes(o.i)).length,r=e.list.filter(o=>!o.yes&&e.tags.includes(o.i)).length;return a||r?(e.checked=!0,t.wrongId="check",t.wrongSay=[a?`${a} missed`:"",r?`${r} wrong tag${r>1?"s":""}`:""].filter(Boolean).join(", ")+".","wrong"):(t.sayNow=`Scan complete: all ${e.tags.length} found.`,"right")}},drop(){},praise:()=>"Clean scan. You kept the rule in mind and checked your work."};var xt=["3:00","3:30","4:00","4:30","5:00","5:30","6:00","6:30"],Af=e=>e<xt.length?xt[e]:"7:00",id={football:{fixed:[{name:"Football practice",start:2,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"snack",name:"Snack",len:1,before:2,rule:"before football"},{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"shower",name:"Shower",len:1,after:4,rule:"after football"},{id:"pack",name:"Pack bag for tomorrow",len:1,rule:"any time"}]},swim:{fixed:[{name:"Swimming lesson",start:1,len:2},{name:"Grandma visits",start:5,len:2}],tasks:[{id:"snack",name:"Snack",len:1,before:1,rule:"before swimming"},{id:"homework",name:"Homework",len:2,before:5,rule:"before Grandma comes"},{id:"read",name:"Read a chapter",len:1,after:7,rule:"after Grandma leaves"}]},party:{fixed:[{name:"Birthday party",start:3,len:3}],tasks:[{id:"wrap",name:"Wrap the present",len:1,before:3,rule:"before the party"},{id:"card",name:"Make a card",len:1,before:3,rule:"before the party"},{id:"homework",name:"Homework",len:2,rule:"any time"},{id:"tidy",name:"Tidy room",len:1,rule:"any time"}]},library:{fixed:[{name:"Library",start:0,len:2},{name:"Dinner",start:6,len:1}],tasks:[{id:"homework",name:"Homework",len:2,before:6,rule:"before dinner"},{id:"dog",name:"Walk the dog",len:1,before:6,rule:"before dinner (before dark)"},{id:"piano",name:"Piano practice",len:1,rule:"any time"},{id:"book",name:"Read the new library book",len:1,after:2,rule:"after the library"}]}},If='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="6" width="48" height="54" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="16" y="14" width="32" height="9" rx="2" fill="#ffb347"/><rect x="16" y="27" width="32" height="14" rx="2" fill="#4a6b8a"/><rect x="16" y="45" width="32" height="9" rx="2" fill="#2ec4b6"/></svg>',sd=(e,t)=>`${t.name}, ${xt[t.start]} to ${Af(t.start+t.len)}`;function ld(e,t,a){if(a+t.len>xt.length)return`${t.name} takes ${t.len*30} minutes: it would go past 7:00.`;for(let r=a;r<a+t.len;r++){let o=[...e.fixed,...Object.values(e.placed)].find(i=>r>=i.start&&r<i.start+i.len);if(o)return`${t.name} takes ${t.len*30} minutes and would bump into ${o.name}.`}return t.before!==void 0&&a+t.len>t.before?`${t.name} has to be ${t.rule}.`:t.after!==void 0&&a<t.after?`${t.name} has to be ${t.rule}.`:""}function dd(e,t=!0){let a=t?{...e.placed}:{},r=e.tasks.filter(s=>!a[s.id]),o=(s,n)=>{if(!n.length)return s;let[d,...p]=n,h={...e,placed:s};for(let c=0;c<xt.length;c++)if(!ld(h,d,c)){let f=o({...s,[d.id]:{id:d.id,name:d.name,start:c,len:d.len}},p);if(f)return f}return null},i=o(a,r)||(t?dd(e,!1):null);return i&&Object.fromEntries(Object.values(i).map(s=>[s.id,s.start]))}function nd(e){let t=dd(e)||{},a=Object.values(e.placed).find(o=>t[o.id]!==o.start);if(a)return{unplan:a.id};let r=e.tasks.find(o=>!e.placed[o.id]&&o.id===e.sel)||e.tasks.find(o=>!e.placed[o.id]);return r?{task:r,at:t[r.id]}:{}}var cd={id:"planner",icon:If,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=id[s]||id.football,d=x(o+r*71);return{target:s,fixed:n.fixed,tasks:d.shuffle(n.tasks),placed:{},sel:null}},say(e){let t=e.tasks.filter(a=>!e.placed[a.id]).length;return e.sel?`${e.tasks.find(a=>a.id===e.sel).name}: now tap a start time.`:t===e.tasks.length?"Plan the afternoon. Pick a task, then a start time. Check each task’s rule.":`${t} task${t>1?"s":""} left to plan.`},model(e){let t=nd(e);return t.unplan?`Move ${e.placed[t.unplan].name}: it takes the time another task needs. Tap it.`:t.task?`${t.task.name} can start at ${xt[t.at]}.`:"Every task fits."},cue(e){let t=nd(e);return t.unplan?`[data-act="unplan"][data-arg="${t.unplan}"]`:t.task?e.sel!==t.task.id?`[data-act="pick"][data-arg="${t.task.id}"]`:`[data-act="slot"][data-arg="${t.at}"]`:""},view(e,t){let a=[];for(let r=0;r<xt.length;r++){let o=e.fixed.find(n=>n.start===r),i=Object.values(e.placed).find(n=>n.start===r),s=[...e.fixed,...Object.values(e.placed)].some(n=>r>n.start&&r<n.start+n.len);a.push(l`<span class="plan-time" style="grid-row:${r+1}">${xt[r]}</span>`),o?a.push(l`<span
            class="plan-block fixed"
            style="grid-row:${r+1} / span ${o.len}"
            aria-label="${sd(e,o)}"
            >${u(S(We(o.name),"sm"))}${o.name}</span
          >`):i?a.push(l`<button
            class="plan-block mine"
            style="grid-row:${r+1} / span ${i.len}"
            data-act="unplan"
            data-arg="${i.id}"
            ${t.done?"disabled":""}
            aria-label="${sd(e,i)}: tap to move it"
          >
            ${u(S(We(i.name),"sm"))}${i.name}
          </button>`):s||a.push(l`<button
            class="plan-slot ${e.sel?"ready":""} ${t.wrongId==="slot"+r?"nope":""}"
            style="grid-row:${r+1}"
            data-act="slot"
            data-arg="${r}"
            data-drop="slot-${r}"
            aria-label="Free at ${xt[r]}"
          >
            ${e.sel?"Start here":""}
          </button>`)}return l`<div class="planner ${t.done?"run":""}">
      <div class="plan-day" role="group" aria-label="The afternoon">
        ${a}<span class="plan-end">7:00</span>
      </div>
      <div class="plan-tray" role="group" aria-label="Tasks to plan">
        ${e.tasks.filter(r=>!e.placed[r.id]).map(r=>l`<button
                class="plan-card len-${r.len} ${e.sel===r.id?"sel":""}"
                data-act="pick"
                data-arg="${r.id}"
                data-drag="${r.id}"
                aria-pressed="${e.sel===r.id?"true":"false"}"
              >
                ${u(S(We(r.name)))}<b>${r.name}</b><span>${r.len*30} min · ${r.rule}</span>
              </button>`)}
        ${t.done?l`<p class="plan-done">✔ Every task fits.</p>`:""}
      </div>
    </div>`},act:{pick(e,t,a){if(!t.done)return e.sel=e.sel===a?null:a,"step"},unplan(e,t,a){if(!(t.done||!e.placed[a]))return delete e.placed[a],e.sel=a,"step"},slot(e,t,a,r,o,i){if(t.done)return;let s=e.tasks.find(d=>d.id===(i||e.sel));if(!s)return t.sayNow="First pick a task card.","step";let n=ld(e,s,+a);return n?(t.wrongId="slot"+a,t.wrongSay=n,"wrong"):(e.placed[s.id]={id:s.id,name:s.name,start:+a,len:s.len},e.sel=null,e.tasks.every(d=>e.placed[d.id])?(t.sayNow="Every task fits. Here is your afternoon!","right"):(t.sayNow=`${s.name} at ${xt[+a]}.`,"step"))}},drop(e,t,a,r,o,i){if(r.startsWith("slot-"))return this.act.slot(e,t,r.slice(5),o,i,a)},praise:()=>"A plan that works: every task fits its time and its rule.",linger:()=>1600};var pd={wave:{what:"Your friend Maya walked past you and didn’t wave back.",hot:"Maya doesn’t like me any more.",yes:["She didn’t wave this morning."],no:["She was carrying a huge pile of books.","She sat with me at lunch yesterday.","She wasn’t wearing her glasses."],calm:"Maya might not have seen me. I can say hi at break.",hotter:["Nobody will ever like me.","Everyone in the world loves me, always."]},quiz:{what:"You got 6 out of 10 in a maths quiz.",hot:"I’m useless at maths.",yes:["I got 4 questions wrong."],no:["I got 6 questions right.","Last week I got 5, so I’m improving.","The quiz had new work we only started yesterday."],calm:"I got more right than wrong, and I’m improving. I’ll practise the new work.",hotter:["I’ll never get anything right.","I’m the best at maths in the whole world."]},team:{what:"You were picked last for a team in PE.",hot:"Nobody wants me on their team.",yes:["I was picked last today."],no:["Sam asked me to play at break yesterday.","The captains picked their best friends first.","Last week I was picked second."],calm:"Today I was picked last, but lots of people do play with me.",hotter:["I’m never playing anything again.","Everyone always fights to have me first."]},reply:{what:"Your friend hasn’t answered your message for two hours.",hot:"He’s ignoring me because he’s angry with me.",yes:["He hasn’t replied for two hours."],no:["He said he has swimming tonight.","We had a fun day today, with no argument.","His phone often runs out of battery."],calm:"He’s probably busy at swimming. I can wait, or ask him tomorrow.",hotter:["He hates me and so does everyone.","He must be writing me a very long message."]},frown:{what:"Your teacher frowned while reading your work.",hot:"My work is terrible and I’m in trouble.",yes:["Mr Lee frowned at my page."],no:["He frowns when he concentrates.","He wrote “Good effort” on my last piece.","He didn’t say anything was wrong."],calm:"He might just be concentrating. I can ask him if I want to know.",hotter:["I’m going to fail school.","My work is perfect and can’t be improved."]}},Nf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="10" width="40" height="48" rx="4" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><path d="M14 22H38M14 30H38M14 38H30" stroke="#4a6b8a" stroke-width="3"/><circle cx="42" cy="38" r="12" fill="none" stroke="#ffb347" stroke-width="4"/><path d="M50 46L60 56" stroke="#ffb347" stroke-width="5" stroke-linecap="round"/></svg>',hd={id:"detective",icon:Nf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=pd[s]||pd.wave,d=x(o+r*73),p=d.shuffle([...n.yes.map(c=>({text:c,side:"yes"})),...n.no.map(c=>({text:c,side:"no"}))]).map((c,f)=>({...c,i:f})),h=d.shuffle([{text:n.calm,ok:!0},...n.hotter.map(c=>({text:c}))]).map((c,f)=>({...c,i:f}));return{target:s,what:n.what,hot:n.hot,clues:p,thoughts:h,sorted:{},chosen:null}},say(e){let t=e.clues.filter(a=>!e.sorted[a.i]).length;return t?t===e.clues.length?`Case: ${e.what} Hot thought: “${e.hot}” Does the clue support it? Put it in a column.`:"Next clue: does it support the hot thought?":"All clues sorted. Choose a balanced thought that fits all the clues."},model(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?t.side==="yes"?`“${t.text}” This clue supports the thought.`:`“${t.text}” This clue does not support the thought.`:`This one fits all the clues: “${e.thoughts.find(a=>a.ok).text}”`},cue(e){let t=e.clues.find(a=>!e.sorted[a.i]);return t?`[data-act="side"][data-arg="${t.side}"]`:`[data-act="think"][data-arg="${e.thoughts.find(a=>a.ok).i}"]`},view(e,t){let a=e.clues.filter(s=>e.sorted[s.i]==="no").length,r=e.clues.every(s=>e.sorted[s.i]),o=Math.max(20,95-a*18-(t.done?25:0)),i=s=>l`<div class="case-col ${s} ${t.wrongId===s?"nope":""}" data-drop="${s}">
        <button class="case-col-btn" data-act="side" data-arg="${s}" ${r?"disabled":""}>
          ${u(S(s==="yes"?"👍":"👎"))}${s==="yes"?"Supports the thought":"Doesn’t support it"}
        </button>
        ${e.clues.filter(n=>e.sorted[n.i]===s).map(n=>l`<span class="case-clue placed">${u(S(We(n.text),"sm"))}${n.text}</span>`)}
      </div>`;return l`<div class="detective ${r?"sorted":""}">
      <div class="case-file">
        <p class="case-what"><span class="lab-chip">Case</span> ${u(S(We(e.what)))}${e.what}</p>
        <p class="case-hot">${u(S(We(e.hot)))}Hot thought: <b>“${e.hot}”</b></p>
        <div class="case-meter" role="img" aria-label="How strong the hot thought feels: ${o} percent">
          <span style="width:${o}%"></span><i>${o}%</i>
        </div>
      </div>
      ${r?l`<div class="case-thoughts" role="group" aria-label="Balanced thoughts">
            <b>Which thought fits all the clues?</b>
            ${e.thoughts.map(s=>l`<button
                  class="case-thought ${t.wrongId==="th"+s.i?"nope":""} ${e.chosen===s.i?"chosen":""}"
                  data-act="think"
                  data-arg="${s.i}"
                  ${t.done?"disabled":""}
                >
                  ${u(S(We(s.text)))}${s.text}
                </button>`)}
          </div>`:l`<div
            class="case-clues"
            role="group"
            aria-label="Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}"
          >
            <span class="case-count"
              >Clue ${e.clues.filter(s=>e.sorted[s.i]).length+1} of ${e.clues.length}</span
            >
            ${e.clues.filter(s=>!e.sorted[s.i]).slice(0,1).map(s=>l`<span class="case-clue now" data-drag="c${s.i}"
                    >${u(S(We(s.text),"lg"))}${s.text}</span
                  >`)}
          </div>`}
      <div class="case-cols">${i("yes")}${i("no")}</div>
    </div>`},act:{side(e,t,a,r,o,i){if(t.done)return;let s=e.clues.find(n=>i===void 0?!e.sorted[n.i]:n.i===i);if(!(!s||e.sorted[s.i]))return s.side!==a?(t.wrongId=a,t.wrongSay=s.side==="yes"?"Look again: this clue is the reason for the thought, so it supports it.":"Look again: does this clue really prove the thought? It gives another explanation.","wrong"):(e.sorted[s.i]=a,"step")},think(e,t,a){if(t.done||!e.clues.every(o=>e.sorted[o.i]))return;let r=e.thoughts[+a];return r.ok?(e.chosen=r.i,t.sayNow="Case closed. The hot thought has cooled down.","right"):(t.wrongId="th"+r.i,t.wrongSay="That thought ignores some of the clues. Which one fits all of them?","wrong")}},drop(e,t,a,r,o,i){if(a[0]==="c"&&(r==="yes"||r==="no"))return this.act.side(e,t,r,o,i,+a.slice(1))},praise:()=>"You checked the evidence and found a fairer thought."};var fd={match:{one:{from:"ava",text:"We lost the match 3–0 😞"},replies1:[["Unlucky! You all played really hard. Next time!"],["LOL you were so bad","hurt"],["Anyone seen the new film?","off"]],react:{from:"ava",text:"Thanks, that helps 🙂"},two:{from:"zara",text:"Can I come to practice too? I’ve never played."},replies2:[["Yes! Come on Tuesday, we’ll show you how."],["No, it’s only for us.","left"],["Whatever.","hurt"]],end:{from:"zara",text:"Yay, see you Tuesday! ⚽"}},project:{one:{from:"mia",text:"Ideas for our volcano project?"},replies1:[["We could make it erupt with vinegar and baking soda!"],["Projects are boring.","hurt"],["Who wants to play games tonight?","off"]],react:{from:"mia",text:"Great idea! 🌋"},two:{from:"ben",text:"Can I do the poster? I like drawing."},replies2:[["Sure, you’re great at drawing!"],["No, I’m doing everything myself.","left"],["lol no","hurt"]],end:{from:"ben",text:"Thanks! I’ll start tonight 🎨"}},film:{one:{from:"noah",text:"Cinema on Saturday? 🎬"},replies1:[["Yes! What time?"],["Films are for babies.","hurt"],["My cat sneezed today.","off"]],react:{from:"noah",text:"3 o’clock, at the cinema in town."},two:{from:"lily",text:"I’ve never been to the cinema. Is it scary?"},replies2:[["It’s fun! You can sit next to me."],["Haha, scaredy-cat!","hurt"],["Don’t come then.","left"]],end:{from:"lily",text:"OK, I’ll come! 🍿"}},newkid:{one:{from:"sam",text:"Hi everyone, I’m new in class 5B 👋"},replies1:[["Welcome, Sam! Want to sit with us at lunch?"],["Who added you?","hurt"],["🍕🍕🍕🍕🍕🍕","off"]],react:{from:"sam",text:"Yes please! Thanks 😊"},two:{from:"sam",text:"I don’t know where the lunch hall is…"},replies2:[["I’ll meet you at the classroom door and show you."],["Everyone knows that.","hurt"],["Good luck lol","left"]],end:{from:"sam",text:"That’s so kind, thank you!"}}},Cf=e=>{let t=T.find(a=>a.id===e);return t?B(t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'):""},Pr={ava:"Ava",zara:"Zara",mia:"Mia",ben:"Ben",noah:"Noah",lily:"Lily",sam:"Sam",leo:"Leo"},Hf={ava:"#ffc77a",zara:"#ff9cc4",mia:"#a8d8ff",ben:"#9ef0c0",noah:"#dcc4ff",lily:"#ffe08a",sam:"#9ae8f4"},Pf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="16" y="4" width="32" height="56" rx="6" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="20" y="14" width="18" height="8" rx="3" fill="#4a6b8a"/><rect x="26" y="26" width="18" height="8" rx="3" fill="#2ec4b6"/><rect x="20" y="38" width="16" height="8" rx="3" fill="#4a6b8a"/></svg>',Ao=e=>e.replace(/[\p{Extended_Pictographic}\u{FE0F}]/gu,"").replace(/\s+/g," ").trim();function Of(e,t){let a=Pr[t];return e==="hurt"?`Think first: ${a} might feel hurt by that. 😟`:e==="left"?`Think first: ${a} would feel left out. 😔`:`Think first: that’s not about what ${a} said. They might feel ignored. 😕`}var ud={id:"chat",icon:Pf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=fd[s]||fd.match,d=x(o+r*79),p=h=>d.shuffle(h.map(([c,f],g)=>({text:c,kind:f||"ok",i:g})));return{target:s,...n,replies1:p(n.replies1),replies2:p(n.replies2),log:[n.one],beat:0,draft:null,held:null}},say(e){let t=e.beat?e.two:e.one;return e.draft!==null?"Check your message, then send it.":`${Pr[t.from]}: “${Ao(t.text)}” Choose a reply.`},model(e){return`A kind reply on the topic: “${(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok").text}”`},cue(e){let t=(e.beat?e.replies2:e.replies1).find(a=>a.kind==="ok");return e.draft===t.i?'[data-act="send"]':`[data-act="draft"][data-arg="${t.i}"]`},view(e,t){let a=e.beat?e.replies2:e.replies1,r=a.find(o=>o.i===e.draft);return l`<div class="chat">
      <div class="phone">
        <div class="phone-top"><b>Class 5B</b><span>8 members</span></div>
        <div class="phone-thread" data-drop="thread" role="log" aria-label="Messages">
          ${e.log.map(o=>o.from==="me"?l`<p class="msg me"><span>${o.text}</span></p>`:l`<p class="msg">
                  <span class="msg-face" aria-hidden="true">${u(Cf(o.from))}</span>
                  <b style="color:${Hf[o.from]}">${Pr[o.from]}</b><span>${o.text}</span>
                </p>`)}
          ${e.held?l`<p class="msg-check" role="status">${e.held}</p>`:""}
        </div>
        <div class="phone-compose" data-drop="compose">
          <span class="phone-draft ${r?"":"empty"}"
            >${r?u(S(We(r.text),"sm")):""}${r?r.text:"Message…"}</span
          >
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
        ${t.done?"":a.map(o=>l`<button
                  class="chat-reply ${e.draft===o.i?"sel":""}"
                  data-act="draft"
                  data-arg="${o.i}"
                  data-drag="r${o.i}"
                  aria-pressed="${e.draft===o.i?"true":"false"}"
                >
                  ${u(S(We(o.text)))}<span>${o.text}</span>
                </button>`)}
      </div>
    </div>`},act:{draft(e,t,a){if(!t.done)return e.draft=+a,e.held=null,"step"},send(e,t){if(t.done||e.draft===null)return;let r=(e.beat?e.replies2:e.replies1).find(i=>i.i===e.draft),o=(e.beat?e.two:e.one).from;return r.kind!=="ok"?(e.held=Of(r.kind,o),e.draft=null,t.wrongId="send",t.wrongSay=Ao(e.held)+" Choose another reply.","wrong"):(e.held=null,e.draft=null,e.log.push({from:"me",text:r.text}),e.beat===0?(e.log.push(e.react,e.two),e.beat=1,t.sayNow=`${Pr[e.react.from]}: ${Ao(e.react.text)}`,"step"):(e.log.push(e.end),t.sayNow=`${Pr[e.end.from]}: ${Ao(e.end.text)}`,"right"))}},drop(e,t,a,r){if(a[0]==="r")return this.act.draft(e,t,a.slice(1)),r==="thread"?this.act.send(e,t):"step"},praise:()=>"Kind and on topic. Everyone in the chat felt included."};var os=["bottle","backpack","cap"],Co={blue:"#3f86d6",red:"#e0483b",green:"#4fae63"},gd={stars:"stars",stripes:"stripes",dots:"dots"},sa=["type","colour","mark"],Wf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="38" width="52" height="20" rx="3" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3"/><path d="M22 30Q32 14 42 30Z" fill="#ffb347"/><rect x="20" y="30" width="24" height="4" rx="2" fill="#ffb347"/><circle cx="32" cy="14" r="3" fill="#ffb347"/><rect x="10" y="10" width="10" height="20" rx="3" fill="#3f86d6"/></svg>';function No({type:e,colour:t,mark:a}){let r=Co[t]||"#b9c4cf",o="#0b1626",i,s;e==="bottle"?(i=`<rect x="23" y="4" width="14" height="8" rx="2" fill="#cfd8e0" stroke="${o}" stroke-width="2"/><rect x="18" y="12" width="24" height="44" rx="7" fill="${r}" stroke="${o}" stroke-width="2.5"/>`,s=[20,18,20,34]):e==="backpack"?(i=`<path d="M22 12Q30 2 38 12" fill="none" stroke="${o}" stroke-width="3"/><rect x="10" y="12" width="40" height="44" rx="10" fill="${r}" stroke="${o}" stroke-width="2.5"/><rect x="18" y="40" width="24" height="12" rx="3" fill="rgba(0,0,0,.18)" stroke="${o}" stroke-width="1.5"/>`,s=[14,16,32,22]):(i=`<path d="M10 40Q10 14 32 14Q54 14 54 40Z" fill="${r}" stroke="${o}" stroke-width="2.5"/><path d="M8 40H58Q58 48 44 46H8Z" fill="${r}" stroke="${o}" stroke-width="2.5"/><circle cx="32" cy="14" r="3" fill="${o}"/>`,s=[16,22,32,16]);let[n,d,p,h]=s,c="";if(a==="stripes")for(let f=1;f<=3;f++)c+=`<path d="M${n} ${d+h*f/4}H${n+p}" stroke="#fff" stroke-width="3"/>`;if(a==="dots")for(let f=0;f<4;f++)c+=`<circle cx="${n+p*(.2+.6*(f%2))}" cy="${d+h*(.25+.5*Math.floor(f/2))}" r="2.8" fill="#fff"/>`;if(a==="stars")for(let[f,g]of[[n+p*.3,d+h*.35],[n+p*.7,d+h*.7]])c+=`<path d="M${f} ${g-5}L${f+1.6} ${g-1.5}L${f+5} ${g-1.2}L${f+2.4} ${g+1.2}L${f+3.2} ${g+5}L${f} ${g+3}L${f-3.2} ${g+5}L${f-2.4} ${g+1.2}L${f-5} ${g-1.2}L${f-1.6} ${g-1.5}Z" fill="#ffe27a"/>`;return`<svg viewBox="0 0 60 60" aria-hidden="true">${i}${c}</svg>`}var md=(e,t,a="")=>e==="type"?Rt(No({type:t,colour:"",mark:""}).replace(/^<svg[^>]*>|<\/svg>$/g,""),a,"0 0 60 60"):e==="colour"?Wa(Co[t],a):vl(t,a),Io=e=>`${e.colour} ${e.type} with ${e.mark}`,is=(e,t)=>sa.every(a=>e[a]===t[a]),bd={id:"lostdesk",icon:Wf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*83),d={type:os.includes(s)?s:n.pick(os),colour:n.pick(Object.keys(Co)),mark:n.pick(Object.keys(gd))},p=[],h={type:os,colour:Object.keys(Co),mark:Object.keys(gd)};for(let g of sa)for(let m of n.shuffle(h[g].filter($=>$!==d[g])).slice(0,2))p.push({...d,[g]:m});let c=n.shuffle([d,...p]).map((g,m)=>({...g,i:m})),f=n.shuffle(sa.flatMap(g=>h[g].map(m=>({k:g,v:m}))));return{target:s,mine:d,shelf:c,chips:f,form:{},back:null,note:""}},say:e=>e.back?"That’s not yours. Change the report so it fits only your thing, then ring again.":"You lost the thing in the picture. Fill in the report, then ring the bell.",model(e){let t=sa.find(a=>e.form[a]!==e.mine[a]);return t?`Your ${t==="type"?"thing is a":t+" is"} ${e.mine[t]}. Put “${e.mine[t]}” in the report.`:"The report fits only your thing. Ring the bell."},cue(e){let t=sa.find(a=>e.form[a]!==e.mine[a]);return t?`[data-act="fill"][data-arg="${t}:${e.mine[t]}"]`:'[data-act="ring"]'},view(e,t){let a=r=>e.form[r]?l`<button
            class="form-gap full"
            data-act="unfill"
            data-arg="${r}"
            data-drop="gap-${r}"
            aria-label="${e.form[r]}: tap to take it out"
          >
            ${u(md(r,e.form[r],"sm"))}${e.form[r]}
          </button>`:l`<span class="form-gap" data-drop="gap-${r}" aria-label="Empty gap for the ${r}">${r}</span>`;return l`<div class="lostdesk">
      <div class="lost-mine" role="img" aria-label="What you lost: a ${Io(e.mine)}">
        <span class="lab-chip">Lost</span>${u(No(e.mine))}
      </div>
      <div class="lost-shelf" role="img" aria-label="The lost property shelf">
        ${e.shelf.map(r=>l`<span
              class="lost-item ${e.back&&is(e.back,r)?"out":""} ${t.done&&is(r,e.mine)?"out":""}"
              >${u(No(r))}</span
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
            >${e.back||t.done?u(No(t.done?e.mine:e.back)):"🛎️"}</span
          >
          <b>${t.done?"Found!":e.back?"Is this it?":"Ring"}</b>
        </button>
      </div>
      ${e.note?l`<p class="lost-note" role="status">${e.note}</p>`:""}
      <div class="lost-chips" role="group" aria-label="Words for the report">
        ${e.chips.filter(r=>e.form[r.k]!==r.v).map(r=>l`<button
                class="lost-chip k-${r.k}"
                data-act="fill"
                data-arg="${r.k}:${r.v}"
                data-drag="${r.k}:${r.v}"
              >
                ${u(md(r.k,r.v))}<span>${r.v}</span>
              </button>`)}
      </div>
    </div>`},act:{fill(e,t,a){if(t.done)return;let[r,o]=a.split(":");return e.form[r]=o,e.back=null,e.note="","step"},unfill(e,t,a){if(!t.done)return delete e.form[a],e.back=null,"step"},ring(e,t){if(t.done)return;let a=e.shelf.filter(i=>sa.every(s=>!e.form[s]||e.form[s]===i[s]));if(!sa.filter(i=>e.form[i]).length)return e.note="The desk says: “What did you lose?”",t.wrongId="ring",t.wrongSay=e.note,"wrong";if(!a.length)return e.back=null,e.note="The desk says: “We have nothing like that.”",t.wrongId="ring",t.wrongSay=e.note,"wrong";let o=a.find(i=>!is(i,e.mine));return o?(e.back=o,e.note=a.length>1?`${a.length} things fit that report. The desk brought a ${Io(o)}.`:`The desk brought a ${Io(o)}.`,t.wrongId="ring",t.wrongSay=e.note+" Is that yours?","wrong"):(e.back=null,e.note="",t.sayNow=`Here is your ${Io(e.mine)}!`,"right")}},drop(e,t,a,r){if(r.startsWith("gap-")&&a.includes(":"))return this.act.fill(e,t,a)},praise:()=>"Your report had every detail, so the desk found the right one."};var Ho={food:[["cake","Cake",9],["sandwich","Sandwiches",5],["cupcake","Cupcakes",4],["popcorn","Popcorn",3]],drink:[["smoothie","Smoothies",6],["milkshake","Milkshakes",5],["lemonade","Lemonade",4],["juice","Juice",3]],decoration:[["string-lights","Fairy lights",7],["party-banner","Banner",5],["confetti","Confetti",3],["balloon","Balloons",2]],game:[["piata","Piñata",6],["ring-toss","Ring toss",4],["bingo-card","Bingo",3]]},wd={12:["food","drink","decoration"],10:["food","drink","decoration"],18:["food","drink","decoration","game"]},Or=e=>Object.values(e.basket).reduce((t,a)=>t+a.price,0),Bf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 14H14L20 44H50L56 22H16" fill="none" stroke="#2ec4b6" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="52" r="4" fill="#2ec4b6"/><circle cx="46" cy="52" r="4" fill="#2ec4b6"/><rect x="24" y="26" width="10" height="12" fill="#ffb347"/><rect x="36" y="22" width="10" height="16" fill="#ff6fa5"/></svg>',xd={id:"budget",icon:Bf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=wd[s]?+s:12,d=x(o+r*89),p=wd[n],h=p.flatMap(c=>Ho[c].map(([f,g,m])=>({id:f,name:g,price:m,cat:c})));return{target:String(n),limit:n,need:p,shelf:d.shuffle(h),basket:{},paid:!1}},say(e){let t=Or(e);return Object.keys(e.basket).length?`Total ${t}. Budget ${e.limit}.`:`Party plan! Get one ${e.need.join(", one ")}. Spend ${e.limit} or less.`},model(e){if(Or(e)>e.limit)return`Over budget. Swap the ${Object.values(e.basket).sort((o,i)=>i.price-o.price)[0].name.toLowerCase()} for something cheaper.`;let a=e.need.find(r=>!e.basket[r]);return a?`You still need a ${a}. Try a cheap one.`:"Everything is in and it fits the budget. Pay at the till."},cue(e){if(Or(e)>e.limit){let r=Object.values(e.basket).sort((i,s)=>s.price-i.price)[0];return`[data-act="buy"][data-arg="${Ho[r.cat].map(i=>i[0]).reverse()[0]}"]`}let a=e.need.find(r=>!e.basket[r]);return a?`[data-act="buy"][data-arg="${Ho[a][Ho[a].length-1][0]}"]`:'[data-act="pay"]'},view(e,t){let a=Or(e),r=a>e.limit;return l`<div class="budget ${e.paid?"paid":""}">
      <div class="budget-list">
        <span class="lab-chip">Budget ${e.limit}</span>
        ${e.need.map(o=>l`<span class="budget-need ${e.basket[o]?"got":""}"
              >${e.basket[o]?"✔":"○"} ${o}</span
            >`)}
      </div>
      <div class="budget-shelf" role="group" aria-label="The party shop">
        ${e.shelf.map(o=>{var i;return l`<button
              class="budget-item ${((i=e.basket[o.cat])==null?void 0:i.id)===o.id?"in":""}"
              data-act="buy"
              data-arg="${o.id}"
              data-drag="${o.id}"
              aria-label="${o.name}, ${o.cat}, ${o.price}"
              ${e.paid?"disabled":""}
            >
              ${y(o.id)}<b>${o.name}</b><span class="budget-price">${o.price}</span>
            </button>`})}
      </div>
      <div class="budget-basket" data-drop="basket" aria-label="Basket">
        <b>Basket</b>
        ${Object.values(e.basket).map(o=>l`<button
              class="budget-in"
              data-act="putback"
              data-arg="${o.cat}"
              aria-label="${o.name}: tap to put it back"
            >
              ${y(o.id)}<span>${o.price}</span>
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
    </div>`},act:{buy(e,t,a){var o;if(e.paid)return;let r=e.shelf.find(i=>i.id===a);if(r)return((o=e.basket[r.cat])==null?void 0:o.id)===a?delete e.basket[r.cat]:e.basket[r.cat]=r,"step"},putback(e,t,a){if(!e.paid)return delete e.basket[a],"step"},pay(e,t){if(e.paid)return;let a=Or(e),r=e.need.find(o=>!e.basket[o]);return r||a>e.limit?(t.wrongId="pay",t.wrongSay=r?`The plan still needs a ${r}.`:`That’s ${a}: ${a-e.limit} over the budget. Swap something for a cheaper one.`,"wrong"):(e.paid=!0,t.sayNow=`${a} spent, ${e.limit-a} left over. Party time!`,"right")}},drop(e,t,a,r){var o;if(r==="basket"){let i=e.shelf.find(s=>s.id===a);return!i||((o=e.basket[i.cat])==null?void 0:o.id)===a?void 0:this.act.buy(e,t,a)}},praise:()=>"A party that fits the budget. Smart shopping!"};var yd={narrow:{text:"The bridge was so narrow that we had to walk across one at a time.",clue:"one at a time",mean:["not wide","very long","made of wood"],use:["The narrow gap was only just big enough for the cat.","The narrow elephant ate a whole field of grass.","We narrow our breakfast every morning."],scene:["bridge","🚶","🚶"],meanPic:["🤏","📏","🪵"],usePic:["🐱","elephant","cereal"]},exhausted:{text:"After the long hike up the mountain, Sam was exhausted and fell asleep in the car.",clue:"fell asleep",mean:["very tired","very hungry","very excited"],use:["I was exhausted after running the race.","The exhausted window was made of glass.","She exhausted a sandwich for lunch."],scene:["⛰️","🥾","🚗"],meanPic:["😴","😋","🤩"],usePic:["🏃","window","sandwich"]},fragile:{text:"Carry the box carefully: the glasses inside are fragile.",clue:"carefully",mean:["easy to break","very heavy","brand new"],use:["Eggs are fragile, so don’t drop them.","My fragile dog barked at the postman.","He fragiled the ball over the fence."],scene:["box","drinking-glass"],meanPic:["💥","🏋️","✨"],usePic:["egg","🐕","⚽"]},ancient:{text:"The museum showed ancient coins that were over two thousand years old.",clue:"over two thousand years old",mean:["very old","very shiny","very small"],use:["We visited an ancient castle built long ago.","I ate an ancient banana I bought today.","Please ancient the door."],scene:["🏛️","coin"],meanPic:["🏺","✨","🐜"],usePic:["castle","banana","door"]},reluctant:{text:"Mia was reluctant to jump into the cold pool, so she stood on the edge for ages.",clue:"stood on the edge for ages",mean:["not wanting to do something","very good at something","in a hurry"],use:["He was reluctant to leave the party because he was having fun.","The reluctant sun was yellow.","She reluctant her homework quickly."],scene:["🏊","🥶"],meanPic:["🙅","🏆","🏃"],usePic:["🎉","☀️","book"]},soggy:{text:"My sandwich fell in a puddle and turned soggy.",clue:"fell in a puddle",mean:["wet and soft","dry and crunchy","hot and spicy"],use:["The cereal went soggy in the milk.","The soggy desert had no water at all.","We soggy the car on Saturdays."],scene:["sandwich","💧"],meanPic:["🧽","🥨","🌶️"],usePic:["cereal","🏜️","🚗"]},furious:{text:"When his brother broke his model, Ben was furious and stamped his feet.",clue:"stamped his feet",mean:["very angry","very calm","very sleepy"],use:["The coach was furious when the team cheated.","The furious kitten slept quietly all day.","I furious my bike to school."],scene:["🛩️","👣"],meanPic:["😠","😌","😴"],usePic:["⚽","🐱","🚲"]},vanish:{text:"The magician waved his cloak and made the rabbit vanish. Nobody could see it any more.",clue:"nobody could see it any more",mean:["disappear","jump high","grow bigger"],use:["The sun vanished behind the clouds.","I vanish my teeth every night.","The vanish was blue."],scene:["🎩","🐇","✨"],meanPic:["💨","🦘","🎈"],usePic:["cloud","🪥","🔵"]}},Ef='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 16H24L28 20H58V54H6Z" fill="#4a6b8a" stroke="#2ec4b6" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="28" width="36" height="6" rx="2" fill="#ffb347"/><rect x="14" y="40" width="24" height="5" rx="2" fill="#cfe3f5"/></svg>',kd={id:"wordcase",icon:Ef,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=yd[s]||yd.narrow,d=x(o+r*97);return{target:s,...n,mean:d.shuffle(n.mean.map((p,h)=>({text:p,ok:h===0,i:h,pic:n.meanPic[h]}))),use:d.shuffle(n.use.map((p,h)=>({text:p,ok:h===0,i:h,pic:n.usePic[h]}))),step:0,filed:null,filedPic:null}},say:e=>e.step===0?`New file: “${e.target}”. Read the sentence and use the clues. What does “${e.target}” mean?`:`“${e.target}” means ${e.filed}. Which sentence uses it correctly?`,model:e=>e.step===0?`The clue is “${e.clue}”. So “${e.target}” means ${e.mean.find(t=>t.ok).text}.`:`This one makes sense: “${e.use.find(t=>t.ok).text}”`,cue:e=>e.step===0?`[data-act="mean"][data-arg="${e.mean.find(t=>t.ok).i}"]`:`[data-act="use"][data-arg="${e.use.find(t=>t.ok).i}"]`,view(e,t){let r=e.text.split(new RegExp(`(${e.target}\\w*)`,"i")).map((o,i)=>i%2?l`<mark class="case-word">${o}</mark>`:o);return l`<div class="wordcase step-${e.step}">
      <div class="file-card">
        <span class="lab-chip">File: ${e.target}</span>
        <div class="file-scene" aria-hidden="true">${u(e.scene.map(o=>S(o,"lg")).join(""))}</div>
        <p class="file-text">${r}</p>
        <div class="file-slot ${e.filed?"full":""}" data-drop="meaning">
          <b>Meaning:</b> ${e.filed?u(S(e.filedPic,"sm")):""}${e.filed||l`<i>drop the meaning here</i>`}
        </div>
        ${e.step>=1&&e.filed?l`<p class="file-clue">Clue: “${e.clue}”</p>`:""}
      </div>
      ${e.step===0?l`<div class="file-options" role="group" aria-label="Meanings">
            ${e.mean.map(o=>l`<button
                  class="file-opt ${t.wrongId==="m"+o.i?"nope":""}"
                  data-act="mean"
                  data-arg="${o.i}"
                  data-drag="m${o.i}"
                >
                  ${u(S(o.pic))}<span>${o.text}</span>
                </button>`)}
          </div>`:l`<div class="file-options use" role="group" aria-label="Sentences">
            <b>Which sentence uses “${e.target}” correctly?</b>
            ${e.use.map(o=>l`<button
                  class="file-opt ${t.wrongId==="u"+o.i?"nope":""} ${t.done&&o.ok?"chosen":""}"
                  data-act="use"
                  data-arg="${o.i}"
                  ${t.done?"disabled":""}
                >
                  ${u(S(o.pic))}<span>${o.text}</span>
                </button>`)}
          </div>`}
      ${t.done?l`<p class="file-stamp" aria-hidden="true">SOLVED</p>`:""}
    </div>`},act:{mean(e,t,a){if(e.step!==0)return;let r=e.mean.find(o=>o.i===+a);return r.ok?(e.filed=r.text,e.filedPic=r.pic,e.step=1,t.sayNow=`Filed: ${e.target} means ${r.text}.`,"step"):(t.wrongId="m"+r.i,t.wrongSay=`Check the clue: “${e.clue}”. Does “${r.text}” fit?`,"wrong")},use(e,t,a){if(e.step!==1||t.done)return;let r=e.use.find(o=>o.i===+a);return r.ok?"right":(t.wrongId="u"+r.i,t.wrongSay=`Swap in “${e.filed}”: does the sentence still make sense?`,"wrong")}},drop(e,t,a,r){if(r==="meaning"&&a[0]==="m")return this.act.mean(e,t,a.slice(1))},praise:e=>`Case solved: you worked out “${e.target}” and used it.`};var vd={un:e=>`not ${e}`,re:e=>`${e} again`,pre:e=>`${e} before`,mis:e=>`${e} wrongly`,dis:e=>`not ${e}`},Td={ful:e=>`full of ${e}`,less:e=>`without ${e}`,ness:e=>`being ${e}`,er:e=>`someone who ${e}s`},$d=["happy","kind","hope","care","help","fill","heat","spell","agree","play","read","fear"],ns={unhappy:["un","happy","","not happy"],hopeless:["","hope","less","without hope"],careful:["","care","ful","full of care"],refill:["re","fill","","fill again"],preheat:["pre","heat","","heat before"],misspell:["mis","spell","","spell wrongly"],disagree:["dis","agree","","not agree"],kindness:["","kind","ness","being kind"],unhelpful:["un","help","ful","not full of help (not helpful)"],fearless:["","fear","less","without fear"],reread:["re","read","","read again"],player:["","play","er","someone who plays"]},Rf=new Set([...Object.keys(ns),"happiness","hopeful","careless","helpful","helpless","helper","replay","unkind","fearful","reader","misread","unfill","playful","kindness","reheat","heater","unhappiness","unkindness","carefulness","replayer"]),ss={p:{un:"🚫",re:"🔁",pre:"⏪",mis:"❌",dis:"⛔"},s:{ful:"🍯",less:"🫙",ness:"🧍",er:"🧑"},r:{happy:"😊",kind:"💝",hope:"🌈",care:"🤲",help:"🛟",fill:"🫗",heat:"🔥",spell:"🔤",agree:"👍",play:"🎲",read:"book",fear:"😨"}},Qf=(e,t,a)=>{let r=t;return a&&t==="happy"&&(r="happi"),e+r+a};function Df(e,t,a){let r=t==="happy"&&!a?"happy":t;return a&&(r=Td[a](t==="happy"?"happy":t)),e&&(r=vd[e](a?`(${r})`:r)),r}var Yf='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="24" width="52" height="30" rx="5" fill="#0f2238" stroke="#2ec4b6" stroke-width="3"/><rect x="12" y="32" width="12" height="12" rx="2" fill="#ff6fa5"/><rect x="26" y="32" width="14" height="12" rx="2" fill="#cfe3f5"/><rect x="42" y="32" width="10" height="12" rx="2" fill="#ffb347"/><path d="M32 24V10M26 10H38" stroke="#2ec4b6" stroke-width="4" stroke-linecap="round"/></svg>',Sd={id:"wordlab",icon:Yf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let[n,d,p,h]=ns[s]||ns.unhappy,c=x(o+r*101),f=c.shuffle(Object.keys(vd).filter(z=>z!==n)).slice(0,2),g=c.shuffle(Object.keys(Td).filter(z=>z!==p)).slice(0,2),m=c.shuffle($d.filter(z=>z!==d)).slice(0,2),$=[...c.shuffle([...n?[n]:[],...f]).map(z=>({k:"p",v:z})),...c.shuffle([d,...m]).map(z=>({k:"r",v:z})),...c.shuffle([...p?[p]:[],...g]).map(z=>({k:"s",v:z}))];return{target:s,want:{p:n,r:d,s:p},ask:h,tiles:$,slot:{p:"",r:"",s:""},out:null}},say:e=>e.out?"Not the order yet. Change a part and run the machine again.":`Order: a word that means “${e.ask}”. Build it, then run the machine.`,model(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`Use “${t==="p"?e.want.p+"-":t==="s"?"-"+e.want.s:e.want.r}”.`:`Take the ${t==="p"?"prefix":"suffix"} out: this word does not need one.`:"All parts are right. Run the machine."},cue(e){let t=["r","p","s"].find(a=>e.slot[a]!==e.want[a]);return t?e.want[t]?`[data-act="slot"][data-arg="${t}:${e.want[t]}"]`:`[data-act="unslot"][data-arg="${t}"]`:'[data-act="run"]'},view(e,t){let a=(r,o)=>e.slot[r]?l`<button
            class="lab-slot full k-${r}"
            data-act="unslot"
            data-arg="${r}"
            data-drop="slot-${r}"
            aria-label="${o}: ${e.slot[r]}, tap to take it out"
          >
            ${u(S(ss[r][e.slot[r]],"sm"))}${r==="p"?e.slot[r]+"-":r==="s"?"-"+e.slot[r]:e.slot[r]}
          </button>`:l`<span class="lab-slot k-${r}" data-drop="slot-${r}" aria-label="Empty ${o} slot"
            >${o}</span
          >`;return l`<div class="wordlab">
      <div class="lab-brief">
        <span class="lab-chip">Order</span>${u(S(ss.r[e.want.r]))} A word meaning <b>“${e.ask}”</b>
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
          ${e.out?l`<b>${e.out.word}</b><span>${e.out.real?`= ${e.out.mean}`:"not a real word"}</span>`:l`<span>Output appears here</span>`}
        </div>
      </div>
      <div class="lab-tiles" role="group" aria-label="Word parts">
        ${e.tiles.filter(r=>e.slot[r.k]!==r.v).map(r=>l`<button
                class="lab-tile k-${r.k}"
                data-act="slot"
                data-arg="${r.k}:${r.v}"
                data-drag="${r.k}:${r.v}"
                aria-label="${r.k==="p"?"prefix":r.k==="s"?"suffix":"root word"} ${r.v}"
              >
                ${u(S(ss[r.k][r.v],"sm"))}<span
                  >${r.k==="p"?r.v+"-":r.k==="s"?"-"+r.v:r.v}</span
                >
              </button>`)}
      </div>
    </div>`},act:{slot(e,t,a){if(t.done)return;let[r,o]=a.split(":");return e.slot[r]=o,e.out=null,"step"},unslot(e,t,a){if(!t.done)return e.slot[a]="",e.out=null,"step"},run(e,t){if(t.done)return;let{p:a,r,s:o}=e.slot;if(!r)return t.wrongId="run",t.wrongSay="The machine needs a root word in the middle.","wrong";let i=Qf(a,r,o),s=a===e.want.p&&r===e.want.r&&o===e.want.s;return e.out={word:i,real:Rf.has(i)||$d.includes(i),mean:Df(a,r,o),ok:s},s?(t.sayNow=`${i}: ${e.ask}.`,"right"):(t.wrongId="run",t.wrongSay=e.out.real?`“${i}” means ${e.out.mean}. The order is “${e.ask}”.`:`“${i}” is not a real word. The order is “${e.ask}”.`,"wrong")}},drop(e,t,a,r){if(!r.startsWith("slot-")||!a.includes(":"))return;let[o]=a.split(":");return r!=="slot-"+o&&(t.sayNow=o==="p"?"A prefix goes at the start.":o==="s"?"A suffix goes at the end.":"The root goes in the middle."),this.act.slot(e,t,a)},praise:e=>`Order complete: “${e.target}”. You built it from its parts.`};var Po="#2e3a3f",Dt={cold:{mood:"sad",pic:"🥶",help:"blanket",hint:"is cold",says:["I am cold.","Brrr! I forgot my coat and I am freezing.","My fingers feel like ice cubes and I cannot stop shivering."],thanks:"Warm and cosy now. Thank you!"},icecream:{mood:"sad",pic:"🍦",help:"ice-cream",hint:"dropped their ice cream",says:["My ice cream fell down.","Oh no, I dropped my ice cream on the floor!","My cone is on the ground, and I only had one lick."],thanks:"A new ice cream! Thank you!"},thirsty:{mood:"sad",pic:"🥵",help:"water",hint:"is thirsty",says:["I am thirsty.","I ran all the way here. My mouth is so dry!","After that race, my throat feels like sand."],thanks:"Ahh, cool water. Thank you!"},hurt:{mood:"sad",pic:"🤕",help:"plaster",hint:"hurt their knee",says:["I hurt my knee.","I fell over, and my knee is bleeding a little.","I tripped on the step. Look at my knee."],thanks:"A plaster. That feels better. Thank you!"},crying:{mood:"sad",pic:"😢",help:"tissue",hint:"is crying",says:["I am crying.","I feel sad, and my nose is runny.","My eyes are all wet, and I keep sniffing."],thanks:"Thank you for noticing."},rain:{mood:"sad",pic:"🌧️",help:"umbrella",hint:"is getting wet in the rain",says:["It is raining on me.","It started to rain, and I am getting wet!","Drip, drip. It is pouring, and I still have to walk home."],thanks:"Now I stay dry. Thank you!"},hungry:{mood:"sad",pic:"🍽️",help:"sandwich",hint:"is hungry",says:["I am hungry.","I missed lunch, and my tummy is rumbling.","I have not eaten since breakfast. Grrrumble!"],thanks:"Yum, a sandwich. Thank you!"},lonely:{mood:"sad",pic:"🧍",help:"ball",hint:"has nobody to play with",says:["Nobody plays with me.","Everyone is busy, and I have nobody to play with.","I stood by the wall the whole break."],thanks:"Yes! Let us play ball together."},birthday:{mood:"surprised",pic:"🎉",help:"cake",hint:"has a birthday",says:["It is my birthday!","Guess what? I am seven today!","Today I am one year older than yesterday."],thanks:"A birthday cake! Thank you!"},thunder:{mood:"scared",pic:"⛈️",help:"teddy-bear",hint:"is scared of the thunder",says:["The thunder is scary.","BOOM! The thunder is so loud. I am scared.","Every time the sky rumbles, I want to hide."],thanks:"A teddy to hold. I feel braver. Thank you!"}},yt={blanket:{pic:"blanket",name:"blanket"},"ice-cream":{pic:"ice-cream",name:"ice cream"},water:{pic:"water",name:"glass of water"},plaster:{pic:"🩹",name:"plaster"},tissue:{pic:"tissue",name:"tissue"},umbrella:{pic:"umbrella",name:"umbrella"},sandwich:{pic:"sandwich",name:"sandwich"},ball:{pic:"ball",name:"ball"},cake:{pic:"cake",name:"cake"},"teddy-bear":{pic:"teddy-bear",name:"teddy"}},Wr=e=>T.find(t=>t.id===e),qf=(e,t)=>B(Wr(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Vf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 30H44V44Q44 54 34 54H24Q14 54 14 44Z" fill="#fff" stroke="${Po}" stroke-width="3"/><path d="M44 34Q54 34 54 40Q54 46 44 46" fill="none" stroke="${Po}" stroke-width="3"/><path d="M29 26C29 20 22 18 22 13C22 10 25 8 29 12C33 8 36 10 36 13C36 18 29 20 29 26Z" fill="#e2675b" stroke="${Po}" stroke-width="2"/><path d="M10 56H48" stroke="${Po}" stroke-width="3" stroke-linecap="round"/></svg>`,Md={id:"kindcafe",icon:Vf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*59),d=H(t.child),p=t.child.calm?1:d===2?3:2,h=[Dt[s]?s:"cold",...n.shuffle(Object.keys(Dt).filter(m=>m!==s&&!i.bag.includes(m)))].slice(0,p);for(;h.length<p;)h.push(n.pick(Object.keys(Dt).filter(m=>!h.includes(m))));let c=n.shuffle(T.map(m=>m.id)).slice(0,p),f=h.map(m=>Dt[m].help),g=n.shuffle(Object.keys(yt).filter(m=>!f.includes(m))).slice(0,t.child.calm?1:2);return{target:s,step:d,guests:h.map((m,$)=>({need:m,kid:c[$],helped:!1})),counter:n.shuffle([...f,...g]),held:null}},say(e){return e.held?`Who needs the ${yt[e.held].name}?`:e.guests.some(t=>t.helped)?"Who else needs help? Give them something that helps.":"Friends are at the café. What does each friend need? Give it to them."},model(e){let t=e.guests.find(r=>!r.helped);if(!t)return"Everyone has what they need.";let a=Dt[t.need];return`${Wr(t.kid).name} ${a.hint}. Give ${Wr(t.kid).name} the ${yt[a.help].name}.`},cue(e){let t=e.guests.findIndex(r=>!r.helped);if(t<0)return"";let a=Dt[e.guests[t].need].help;return e.held===a?`[data-act="give"][data-arg="${t}"]`:`[data-act="pick"][data-arg="${a}"]`},view(e,t){return l`<div class="cafe">
      <p class="cafe-sign" aria-hidden="true">☕ Kindness Café</p>
      <div class="cafe-guests">
        ${e.guests.map((a,r)=>{let o=Dt[a.need],i=Wr(a.kid),s=a.helped?o.thanks:o.says[e.step]||o.says[0];return l`<button
            class="cafe-guest ${a.helped?"helped":""} ${t.wrongId===r?"nope":""} ${e.held&&!a.helped?"ready":""}"
            data-act="give"
            data-arg="${r}"
            data-drop="g${r}"
            aria-label="${i.name} says: ${s}${a.helped?"":e.held?` Give the ${yt[e.held].name}.`:""}"
          >
            <span class="cafe-bubble">${u(S(a.helped?"😊":o.pic,"sm"))}<span>${s}</span></span>
            <span class="cafe-face" aria-hidden="true">${u(qf(a.kid,a.helped?"happy":o.mood))}</span>
            <b class="cafe-name">${i.name}</b>
            <span class="cafe-table" aria-hidden="true"
              >${a.helped?u(S(yt[o.help].pic,"cafe-gift")):""}</span
            >
          </button>`})}
      </div>
      <div class="cafe-counter" role="group" aria-label="The café counter">
        ${e.counter.map(a=>l`<button
              class="cafe-item ${e.held===a?"held":""}"
              data-act="pick"
              data-arg="${a}"
              data-drag="${a}"
              aria-pressed="${e.held===a?"true":"false"}"
              aria-label="${yt[a].name}"
            >
              ${u(S(yt[a].pic,"lg"))}<span>${yt[a].name}</span>
            </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(!yt[a]||!e.counter.includes(a)))return e.held=e.held===a?null:a,"say"},give(e,t,a){let r=e.guests[+a];if(!r||r.helped)return;if(!e.held)return t.sayNow="First pick something from the counter.","step";let o=Dt[r.need],i=Wr(r.kid).name;return e.held!==o.help?(t.wrongId=+a,t.wrongSay=`${i} ${o.hint}. A ${yt[e.held].name} does not help with that.`,e.held=null,"wrong"):(r.helped=!0,e.counter=e.counter.filter(s=>s!==e.held),e.held=null,t.sayNow=`${i}: “${o.thanks}”`,e.guests.every(s=>s.helped)?"right":"step")}},drop(e,t,a,r){if(!(!/^g\d$/.test(r)||!e.counter.includes(a)))return e.held=a,this.act.give(e,t,r.slice(1))},praise:()=>"Everyone at the café feels better. You noticed what each friend needed."};var ze="#2e3a3f",dt={apple:{pic:"apple",one:"apple",many:"apples"},banana:{pic:"banana",one:"banana",many:"bananas"},pizza:{pic:"🍕",one:"pizza",many:"pizzas"},cookie:{pic:"cookie",one:"cookie",many:"cookies"},egg:{pic:"egg",one:"egg",many:"eggs"},toast:{pic:"toast",one:"toast",many:"toasts"},carrot:{pic:"carrot",one:"carrot",many:"carrots"},juice:{pic:"juice",one:"juice",many:"juices"},strawberry:{pic:"strawberry",one:"strawberry",many:"strawberries"},cheese:{pic:"cheese",one:"cheese",many:"cheeses"}},zd={want:{text:"I want",pic:"🙋"},and:{text:"and",pic:"➕"}},Oo=e=>T.find(t=>t.id===e),Ff=(e,t)=>B(Oo(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),na=e=>{var t,a;return((t=zd[e])==null?void 0:t.text)||(/^\d$/.test(e)?e:((a=dt[e])==null?void 0:a.one)||e)},Ld=(e,t)=>{var a,r;return/^\d$/.test(e)?Oa(+e,t):S(((a=zd[e])==null?void 0:a.pic)||((r=dt[e])==null?void 0:r.pic),t)},Zf=e=>e.map((t,a)=>dt[t]&&+e[a-1]>1?dt[t].many:na(t)).join(" "),Br=({food:e,n:t})=>t===1?`1 ${dt[e].one}`:`${t} ${dt[e].many}`;function ls(e){if(e[0]!=="want")return null;let t=[],a=null;for(let r of e.slice(1))/^\d$/.test(r)?a=+r:dt[r]&&(t.push({food:r,n:a||1}),a=null);return t}var jd=(e,t)=>["want",...e.flatMap((a,r)=>[...r?["and"]:[],...t?[String(a.n)]:[],a.food])],ds=(e,t)=>e.length===t.length&&e.every(a=>t.some(r=>r.food===a.food&&r.n===a.n)),Gf=`<svg viewBox="0 0 120 130" aria-hidden="true" class="chef-robot"><rect x="57" y="2" width="6" height="14" fill="${ze}"/><circle cx="60" cy="4" r="5" fill="#e2675b" stroke="${ze}" stroke-width="2"/><rect x="24" y="16" width="72" height="50" rx="14" fill="#cfe3ef" stroke="${ze}" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#fff" stroke="${ze}" stroke-width="2.5"/><circle cx="74" cy="40" r="8" fill="#fff" stroke="${ze}" stroke-width="2.5"/><circle cx="46" cy="41" r="3.5" fill="${ze}"/><circle cx="74" cy="41" r="3.5" fill="${ze}"/><rect x="46" y="54" width="28" height="5" rx="2.5" fill="${ze}"/><path d="M30 18Q34 0 60 4Q86 0 90 18Z" fill="#fff" stroke="${ze}" stroke-width="3"/><rect x="30" y="68" width="60" height="56" rx="10" fill="#9cc3dc" stroke="${ze}" stroke-width="3"/><circle cx="60" cy="92" r="9" fill="#ffd76a" stroke="${ze}" stroke-width="2.5"/></svg>`,Uf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M16 22Q18 8 32 10Q46 8 48 22Z" fill="#fff" stroke="${ze}" stroke-width="3"/><rect x="16" y="22" width="32" height="24" rx="8" fill="#cfe3ef" stroke="${ze}" stroke-width="3"/><circle cx="26" cy="33" r="3.5" fill="${ze}"/><circle cx="38" cy="33" r="3.5" fill="${ze}"/><rect x="26" y="39" width="12" height="3" rx="1.5" fill="${ze}"/><rect x="10" y="50" width="44" height="8" rx="4" fill="#ffd76a" stroke="${ze}" stroke-width="2.5"/></svg>`,Ad={id:"robochef",icon:Uf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*61),d=H(t.child),p=dt[s]?s:"apple",h=[p,...n.shuffle(Object.keys(dt).filter(m=>m!==p))],c=d===2&&!t.child.calm?2:1,f=h.slice(0,c).map(m=>({food:m,n:d?1+n.int(3):1})),g=n.shuffle(h.slice(0,c+(t.child.calm?1:2)));return{target:s,step:d,guest:n.pick(T.map(m=>m.id)),order:f,cards:["want",...d?["1","2","3"]:[],...c>1?["and"]:[],...g],msg:[],made:null,served:!1}},say(e){return e.msg.length?`Your message: “${Zf(e.msg)}”. Press Talk when it says the order.`:`${Oo(e.guest).name} is hungry. Look at the order. Tell Robo-Chef: make the message, then press Talk.`},model(e){if(ds(ls(e.msg)||[],e.order))return"The message says the order. Press Talk.";let t=jd(e.order,e.step),a=e.msg.findIndex((r,o)=>r!==t[o]);return a>=0?`Take out “${na(e.msg[a])}”. Tap it in the message.`:e.msg.length<t.length?`Add “${na(t[e.msg.length])}”.`:"The message says the order. Press Talk."},cue(e){if(e.served)return"";if(ds(ls(e.msg)||[],e.order))return'[data-act="talk"]';let t=jd(e.order,e.step),a=e.msg.findIndex((r,o)=>r!==t[o]);return a>=0?`[data-act="unsay"][data-arg="${a}"]`:e.msg.length<t.length?`[data-act="card"][data-arg="${t[e.msg.length]}"]`:'[data-act="talk"]'},view(e,t){var r;let a=Oo(e.guest);return l`<div class="chef">
      <div class="chef-counter">
        <div
          class="chef-guest"
          role="img"
          aria-label="${a.name}’s order: ${e.order.map(Br).join(" and ")}"
        >
          <span class="chef-face" aria-hidden="true"
            >${u(Ff(e.guest,e.served?"happy":t.wrongId==="talk"?"surprised":"happy"))}</span
          >
          <span class="chef-order" aria-hidden="true">
            ${e.order.map(o=>l`<span class="chef-want"
                  >${Array.from({length:o.n},()=>u(S(dt[o.food].pic,"sm")))}</span
                >`)}
          </span>
          <b>${a.name}</b>
        </div>
        <div
          class="chef-plate ${e.served?"served":""}"
          role="img"
          aria-label="${e.made?"Robo-Chef made "+(e.made.length?e.made.map(Br).join(" and "):"nothing"):"An empty plate"}"
        >
          ${(r=e.made)==null?void 0:r.map(o=>Array.from({length:o.n},()=>u(S(dt[o.food].pic))))}
        </div>
        <button
          class="chef-talk ${t.wrongId==="talk"?"nope":""}"
          data-act="talk"
          data-drop="robot"
          aria-label="Robo-Chef. Talk: say the message"
          ${e.served?"disabled":""}
        >
          ${u(Gf)}<span class="chef-talk-btn">🔊 Talk</span>
        </button>
      </div>
      <div class="chef-msg" data-drop="msg" aria-label="The message">
        ${e.msg.length?e.msg.map((o,i)=>l`<button
                  class="chef-card in"
                  data-act="unsay"
                  data-arg="${i}"
                  aria-label="${na(o)}: tap to take it out"
                >
                  ${u(Ld(o,"sm"))}<span>${na(o)}</span>
                </button>`):l`<i class="chef-empty">Message: put word cards here</i>`}
      </div>
      <div class="chef-cards" role="group" aria-label="Word cards">
        ${e.cards.map(o=>l`<button
              class="chef-card ${/^\d$/.test(o)?"num":""}"
              data-act="card"
              data-arg="${o}"
              data-drag="${o}"
              aria-label="${na(o)}"
              ${e.served||e.msg.length>=8?"disabled":""}
            >
              ${u(Ld(o,"sm"))}<span>${na(o)}</span>
            </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(!(e.served||!e.cards.includes(a)||e.msg.length>=8))return e.msg.push(a),e.made=null,"say"},unsay(e,t,a){if(!e.served)return e.msg.splice(+a,1),e.made=null,"say"},talk(e,t){if(e.served)return;let a=ls(e.msg),r=Oo(e.guest).name;return a?(e.made=a,ds(a,e.order)?(e.served=!0,t.sayNow=`Robo-Chef made ${e.order.map(Br).join(" and ")}. ${r} says: “Thank you!”`,"right"):(t.wrongId="talk",t.wrongSay=a.length?`Robo-Chef made ${a.map(Br).join(" and ")}. ${r} says: “I wanted ${e.order.map(Br).join(" and ")}.”`:"Beep? Want what? Add a food card.","wrong")):(e.made=null,t.wrongId="talk",t.wrongSay=e.msg.length?"Beep? Robo-Chef waits for “I want” at the start.":"Beep? The message is empty. Add word cards.","wrong")}},drop(e,t,a,r){if(r==="msg"||r==="robot")return this.act.card(e,t,a)},linger:()=>900,praise:()=>"Robo-Chef did what your message said. Clear message, happy friend!"};var Ce="#2e3a3f",pe={face:{place:"face",name:"hot face",pic:"🥵",calm:"😌",tool:"water",toolName:"cool water"},fists:{place:"hands",name:"tight fists",pic:"✊",calm:"🖐️",tool:"stretch",toolName:"stretch fingers"},heart:{place:"chest",name:"fast heartbeat",pic:"💓",calm:"💙",tool:"breathe",toolName:"slow breaths"},tummy:{place:"tummy",name:"butterflies in the tummy",pic:"🦋",calm:"🌸",tool:"hug",toolName:"hug a teddy"},legs:{place:"legs",name:"wobbly legs",pic:"〰️",calm:"🦶",tool:"sit",toolName:"sit down"}},Wo={water:"💧",stretch:"🖐️",breathe:"🌬️",hug:"teddy-bear",sit:"chair"},Er={face:{name:"face",x:50,y:18},chest:{name:"chest",x:50,y:41},tummy:{name:"tummy",x:50,y:57},hands:{name:"hands",x:15,y:60},legs:{name:"legs",x:50,y:84}},Rr={race:{pic:"🏃",tell:["Sam lost the race. Sam feels angry.","Sam lost the race and feels angry. Where does Sam feel it?","Sam lost the race by one step. What is Sam’s body telling Sam?"],clues:["fists","face","heart","legs"]},alarm:{pic:"🚨",tell:["The fire alarm is loud. Sam feels scared.","The fire alarm rings very loudly. Sam feels scared. Where does Sam feel it?","The fire alarm starts ringing in the middle of a lesson. What is Sam’s body telling Sam?"],clues:["heart","legs","tummy","face"]},test:{pic:"📝",tell:["There is a test today. Sam feels worried.","There is a spelling test today. Sam feels worried. Where does Sam feel it?","The teacher hands out the spelling test. What is Sam’s body telling Sam?"],clues:["tummy","heart","legs","fists"]},line:{pic:"🧍",tell:["Someone pushed in the line. Sam feels cross.","Someone pushed in front of Sam in the line. Sam feels cross. Where does Sam feel it?","Someone pushed in front of Sam in the lunch line. What is Sam’s body telling Sam?"],clues:["face","fists","heart","tummy"]},party:{pic:"🎉",tell:["The party is very noisy. Sam feels too much.","The party is noisy and crowded. Sam feels it is all too much. Where does Sam feel it?","Everyone at the party is shouting and the music is loud. What is Sam’s body telling Sam?"],clues:["heart","tummy","face","legs"]}};function _f(e,t){let a=e>0?["#9fd3e8","#f6c08f","#f49a6e","#ec7756","#e2553f"][Math.min(4,e)]:"#9fd3e8",r=e>1?"M86 74Q100 66 114 74":e>0?"M88 72H112":"M86 68Q100 80 114 68";return`<svg viewBox="0 0 200 300" aria-hidden="true" class="bc-svg${t?" calm":""}"><path d="M8 296H192" stroke="${Ce}" stroke-width="3" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${Ce}" stroke-width="16" stroke-linecap="round"/><path d="M84 196L80 292M116 196L120 292" stroke="${a}" stroke-width="10" stroke-linecap="round"/><path d="M70 290H92M108 290H130" stroke="${Ce}" stroke-width="9" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${Ce}" stroke-width="16" stroke-linecap="round"/><path d="M64 104L36 176M136 104L164 176" stroke="${a}" stroke-width="10" stroke-linecap="round"/><circle cx="34" cy="180" r="11" fill="${a}" stroke="${Ce}" stroke-width="3"/><circle cx="166" cy="180" r="11" fill="${a}" stroke="${Ce}" stroke-width="3"/><rect x="62" y="94" width="76" height="110" rx="30" fill="${a}" stroke="${Ce}" stroke-width="3"/><rect x="92" y="84" width="16" height="14" fill="${a}" stroke="${Ce}" stroke-width="3"/><circle cx="100" cy="54" r="36" fill="${a}" stroke="${Ce}" stroke-width="3"/><path d="M66 44Q70 14 100 16Q130 14 134 44Q118 30 100 32Q82 30 66 44Z" fill="#5a3b28" stroke="${Ce}" stroke-width="2"/><circle cx="87" cy="54" r="4.5" fill="${Ce}"/><circle cx="113" cy="54" r="4.5" fill="${Ce}"/><path d="${r}" fill="none" stroke="${Ce}" stroke-width="3" stroke-linecap="round"/></svg>`}var Kf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><circle cx="32" cy="14" r="9" fill="#f49a6e" stroke="${Ce}" stroke-width="3"/><rect x="21" y="25" width="22" height="22" rx="8" fill="#9fd3e8" stroke="${Ce}" stroke-width="3"/><path d="M27 47L26 60M37 47L38 60" stroke="${Ce}" stroke-width="4" stroke-linecap="round"/><path d="M32 36C32 33 28 32 28 30C28 28 30 27 32 29C34 27 36 28 36 30C36 32 32 33 32 36Z" fill="#e2675b"/></svg>`,Id={id:"bodyclues",icon:Kf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*71),d=H(t.child),p=Rr[s]?s:"race",h=Rr[p].clues.slice(0,t.child.calm?2:2+d),c=n.pick(Object.keys(Wo).filter(f=>!h.some(g=>pe[g].tool===f)));return{target:s,step:d,ev:p,clues:h,tray:n.shuffle([...h]),placed:[],calmed:[],tools:n.shuffle([...h.map(f=>pe[f].tool),c]),held:null}},say(e){let t=Rr[e.ev].tell[e.step]||Rr[e.ev].tell[0];return e.placed.length<e.clues.length?e.held?`Where does Sam feel the ${pe[e.held].name}?`:`${t} Put each body clue where Sam feels it.`:e.held?`Which clue does ${cs(e.held)} help?`:"Now help Sam cool down. Give each clue something that calms it."},model(e){let t=e.clues.find(r=>!e.placed.includes(r));if(t)return`The ${pe[t].name} goes on the ${Er[pe[t].place].name}.`;let a=e.clues.find(r=>!e.calmed.includes(r));return a?`${Bo(pe[a].toolName)} helps the ${pe[a].name}.`:"Sam feels calm."},cue(e){let t=e.clues.find(r=>!e.placed.includes(r));if(t)return e.held===t?`[data-act="place"][data-arg="${pe[t].place}"]`:`[data-act="clue"][data-arg="${t}"]`;let a=e.clues.find(r=>!e.calmed.includes(r));return a?e.held===pe[a].tool?`[data-act="place"][data-arg="${pe[a].place}"]`:`[data-act="tool"][data-arg="${pe[a].tool}"]`:""},view(e,t){let a=Rr[e.ev],r=e.placed.length-e.calmed.length,o=e.placed.length<e.clues.length,i=s=>e.clues.find(n=>pe[n].place===s&&e.placed.includes(n));return l`<div class="bc">
      <p class="bc-story">${u(S(a.pic,"sm"))}<span>${a.tell[e.step]||a.tell[0]}</span></p>
      <div class="bc-main">
        <div class="bc-body ${e.calmed.length===e.clues.length?"all-calm":""}">
          ${u(_f(r,e.calmed.length===e.clues.length))}
          ${Object.entries(Er).map(([s,n])=>{let d=i(s),p=d&&e.calmed.includes(d);return l`<button
              class="bc-place ${d?"has":""} ${p?"cool":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              style="left:${n.x}%;top:${n.y}%"
              data-act="place"
              data-arg="${s}"
              data-drop="p-${s}"
              aria-label="Sam’s ${n.name}${d?": "+pe[d].name+(p?", calm now":""):""}"
            >
              ${d?u(S(p?pe[d].calm:pe[d].pic,"sm")):l`<span>${n.name}</span>`}
            </button>`})}
        </div>
        <div class="bc-tray" role="group" aria-label="${o?"Body clues":"Calming ideas"}">
          ${o?e.tray.map(s=>l`<button
                    ${re(e.placed.includes(s),"card")}
                    class="bc-chip ${e.held===s?"held":""}"
                    data-act="clue"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${u(S(pe[s].pic))}<span>${pe[s].name}</span> ${he(e.placed.includes(s))}
                  </button>`):e.tools.map(s=>l`<button
                    class="bc-chip tool ${e.held===s?"held":""}"
                    data-act="tool"
                    data-arg="${s}"
                    data-drag="${s}"
                    aria-pressed="${e.held===s?"true":"false"}"
                  >
                    ${u(S(Wo[s]))}<span>${cs(s)}</span>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{clue(e,t,a){if(!(!e.clues.includes(a)||e.placed.includes(a)))return e.held=e.held===a?null:a,"say"},tool(e,t,a){if(!(e.placed.length<e.clues.length||!Wo[a]))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(!e.held)return t.sayNow=e.placed.length<e.clues.length?"First pick a body clue.":"First pick a calming idea.","step";if(pe[e.held]){let o=pe[e.held];return o.place!==a?(t.wrongId=a,t.wrongSay=`The ${o.name} is not on the ${Er[a].name}. Where would Sam feel it?`,e.held=null,"wrong"):(e.placed.push(e.held),t.sayNow=`${Bo(o.name)}: on the ${Er[a].name}.`,e.held=null,"step")}let r=e.clues.find(o=>pe[o].place===a&&e.placed.includes(o)&&!e.calmed.includes(o));return!r||pe[r].tool!==e.held?(t.wrongId=a,t.wrongSay=r?`${Bo(cs(e.held))} is for another clue. What helps the ${pe[r].name}?`:`There is no clue on the ${Er[a].name} to calm.`,e.held=null,"wrong"):(e.calmed.push(r),e.held=null,t.sayNow=`${Bo(pe[r].toolName)}. The ${pe[r].name} calms down.`,e.calmed.length===e.clues.length?"right":"step")}},drop(e,t,a,r){if(r.startsWith("p-")){if(pe[a]&&e.placed.length<e.clues.length&&!e.placed.includes(a))e.held=a;else if(Wo[a]&&e.placed.length===e.clues.length)e.held=a;else return;return this.act.place(e,t,r.slice(2))}},praise:()=>"Sam’s body feels calm again. You found the clues and helped them cool down."};function cs(e){var t;return((t=Object.values(pe).find(a=>a.tool===e))==null?void 0:t.toolName)||e}function Bo(e){return e[0].toUpperCase()+e.slice(1)}var Yt="#2e3a3f",ps=[["strawberry","strawberry","strawberries"],["cookie","cookie","cookies"],["🍇","grape","grapes"],["apple","apple","apples"],["🧁","cupcake","cupcakes"],["banana","banana","bananas"]],Vt=e=>T.find(t=>t.id===e),Xf=(e,t)=>B(Vt(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),qt=e=>e.reduce((t,a)=>t+a,0),Jf=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="44" rx="28" ry="12" fill="#e2675b" stroke="${Yt}" stroke-width="3"/><ellipse cx="18" cy="42" rx="9" ry="4" fill="#fff" stroke="${Yt}" stroke-width="2"/><ellipse cx="46" cy="42" rx="9" ry="4" fill="#fff" stroke="${Yt}" stroke-width="2"/><circle cx="16" cy="38" r="3.5" fill="#d94b4b" stroke="${Yt}" stroke-width="1.5"/><circle cx="21" cy="38" r="3.5" fill="#d94b4b" stroke="${Yt}" stroke-width="1.5"/><circle cx="43" cy="38" r="3.5" fill="#d94b4b" stroke="${Yt}" stroke-width="1.5"/><circle cx="48" cy="38" r="3.5" fill="#d94b4b" stroke="${Yt}" stroke-width="1.5"/><path d="M26 10H38L36 24H28Z" fill="#ffd76a" stroke="${Yt}" stroke-width="2.5"/></svg>`;function eu(e,t,a,r){let o=[],i=t===0||a?2:t===1?3:4;for(let n=2;n<=i;n++){let d=e%n;(t<2?d===0:d>0)&&o.push(n)}let s=o.length?r.pick(o):2;return t<2&&(e-=e%s),{total:e,people:s,each:Math.floor(e/s),left:e%s}}var Nd={id:"fairshare",icon:Jf,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*73),d=H(t.child),p=eu(Math.max(2,+s||6),d,t.child.calm,n),h=ps[(r+o%ps.length)%ps.length];return{target:s,step:d,...p,treat:h,who:n.shuffle(T.map(c=>c.id)).slice(0,p.people),plates:Array(p.people).fill(0),birds:0,eaten:!1}},say(e){let t=e.total-qt(e.plates)-e.birds,a=e.treat[2];return qt(e.plates)?`${t} left in the basket. Then ring the bell to eat.`:e.step===2?`Share the ${e.total} ${a} fairly: tap a friend to give them one. Any left over go to the birds. Then ring the bell.`:`Share the ${e.total} ${a} fairly: tap a friend to give them one. Then ring the bell.`},model(e){let t=e.total-qt(e.plates)-e.birds,a=e.plates.findIndex(o=>o>e.each);if(a>=0)return`${Vt(e.who[a]).name} has too many. Put one back.`;let r=e.plates.findIndex(o=>o<e.each);return r>=0&&t>0?`Give ${Vt(e.who[r]).name} one more.`:t>0?`Everyone has ${e.each}. The ${t} left over go to the birds.`:`Everyone has ${e.each}. Ring the bell!`},cue(e){if(e.eaten)return"";let t=e.total-qt(e.plates)-e.birds,a=e.plates.findIndex(o=>o>e.each);if(a>=0)return`[data-act="back"][data-arg="${a}"]`;let r=e.plates.reduce((o,i,s)=>i<e.plates[o]?s:o,0);return e.plates[r]<e.each&&t>0?`[data-act="give"][data-arg="${r}"]`:e.birds>e.left?'[data-act="unbird"]':t>0?'[data-act="bird"]':'[data-act="bell"]'},view(e,t){let a=e.total-qt(e.plates)-e.birds,[r,o,i]=e.treat;return l`<div class="share">
      <div class="share-top">
        <div
          class="share-basket"
          data-drop="basket"
          role="img"
          aria-label="Basket: ${a} ${(n=>n===1?o:i)(a)}"
        >
          <span class="share-treats">
            ${Array.from({length:a},(n,d)=>u(`<span class="share-treat" data-drag="b${d}">${S(r,"sm")}</span>`))}
          </span>
          <b>Basket: ${a}</b>
        </div>
        ${e.step===2?l`<div class="share-birds ${t.wrongId==="birds"?"nope":""}" data-drop="birds">
              <button
                class="share-feed"
                data-act="bird"
                aria-label="The birds have ${e.birds}. Tap to give them one left over."
                ${e.eaten?"disabled":""}
              >
                ${u(S("🐦","sm"))}<b>Birds: ${e.birds}</b>
              </button>
              <span class="share-row">
                ${Array.from({length:e.birds},()=>l`<button class="share-on" data-act="unbird" aria-label="Take one back from the birds">
                      ${u(S(r,"sm"))}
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
        ${e.who.map((n,d)=>l`<div class="share-seat ${t.wrongId===d?"nope":""}">
              <button
                class="share-who"
                data-act="give"
                data-arg="${d}"
                aria-label="Give ${Vt(n).name} one more. ${Vt(n).name} has ${e.plates[d]}."
                ${e.eaten?"disabled":""}
              >
                <span class="share-face" aria-hidden="true"
                  >${u(Xf(n,e.eaten?"happy":t.wrongId===d?"sad":"happy"))}</span
                >
                <b>${Vt(n).name}: ${e.plates[d]}</b>
                <span class="share-plus" aria-hidden="true">+1</span>
              </button>
              <div class="share-dish" data-drop="p${d}">
                <span class="share-plate ${e.eaten?"eaten":""}" aria-hidden="true"></span>
                <span class="share-pile">
                  ${Array.from({length:e.eaten?0:e.plates[d]},()=>l`<button
                        class="share-on"
                        data-act="back"
                        data-arg="${d}"
                        aria-label="Put one of ${Vt(n).name}’s ${i} back in the basket"
                      >
                        ${u(S(r,"sm"))}
                      </button>`)}
                </span>
              </div>
            </div>`)}
      </div>
    </div>`},act:{give(e,t,a){if(!(e.eaten||e.plates[+a]===void 0))return e.total-qt(e.plates)-e.birds<=0?(t.sayNow="The basket is empty.","step"):(e.plates[+a]++,"step")},back(e,t,a){if(!(e.eaten||!e.plates[+a]))return e.plates[+a]--,"step"},bird(e,t){if(!(e.eaten||e.step!==2))return e.total-qt(e.plates)-e.birds<=0?(t.sayNow="The basket is empty.","step"):(e.birds++,"step")},unbird(e){if(!(e.eaten||!e.birds))return e.birds--,"step"},bell(e,t){if(e.eaten)return;let a=e.total-qt(e.plates)-e.birds,r=Math.min(...e.plates),o=Math.max(...e.plates);if(r!==o){let i=e.plates.indexOf(r);return t.wrongId=i,t.wrongSay=`${Vt(e.who[i]).name} says: “I only have ${r}. That is not fair!”`,"wrong"}return a>=e.people?(t.wrongId="bell",t.wrongSay=`There are still ${a} in the basket. Everyone can have more.`,"wrong"):a>0?(t.wrongId="bell",t.wrongSay=e.step===2?`${a} left in the basket. That is not enough for one more each. Give them to the birds.`:`${a} left in the basket.`,"wrong"):e.birds>=e.people?(t.wrongId="birds",t.wrongSay=`The birds have ${e.birds}. That is enough for one more each. Share them with the friends.`,"wrong"):(e.eaten=!0,t.sayNow=`${e.each} each${e.birds?`, and ${e.birds} for the birds`:""}. Fair! Yum!`,"right")}},drop(e,t,a,r){if(/^b\d+$/.test(a)){if(/^p\d$/.test(r))return this.act.give(e,t,r.slice(1));if(r==="birds")return this.act.bird(e,t)}},praise:e=>`${e.total} ${e.treat[2]} shared by ${e.people}: ${e.each} each${e.left?`, ${e.left} for the birds`:""}.`};var te="#2e3a3f",fs={red:"#e2675b",blue:"#5b8fd9",green:"#6cbf6a",purple:"#9b6bd1",grey:"#b9c2c8"},Pd=["","one","two","three"],qe={colour:{values:["red","blue","green","purple"],say:e=>`a ${e} body`},eyes:{values:["1","2","3"],say:e=>e==="1"?"one eye":`${Pd[e]} eyes`},legs:{values:["short","long"],say:e=>`${e} legs`},horns:{values:["none","horns"],say:e=>e==="none"?"no horns":"horns"},mouth:{values:["smile","teeth"],say:e=>e==="smile"?"a big smile":"sharp teeth"},hat:{values:["none","hat"],say:e=>e==="none"?"no hat":"a hat"}},hs={colour:"Colour",eyes:"Eyes",legs:"Legs",horns:"Horns",mouth:"Mouth",hat:"Hat"},Cd=(e,t)=>e==="colour"?t:e==="eyes"?Pd[t]:t==="none"?`no ${e}`:e==="hat"?"hat":t;function Hd(e){let t=e.colour,a=Object.entries(e).filter(([o])=>o!=="colour").map(([o,i])=>qe[o].say(i)),r=a.length>1?`${a.slice(0,-1).join(", ")} and ${a.at(-1)}`:a[0];return`Make a ${t?t+" ":""}monster${r?" with "+r:""}.`}function tu(e,t=""){let r=184-(e.legs==="long"?52:22)-46,o=fs[e.colour]||fs.grey,i=+e.eyes||2,s=i===1?[100]:i===2?[82,118]:[72,100,128],n=r-46*.84;return`<svg viewBox="0 0 200 200" aria-hidden="true" class="monster ${t}"><path d="M10 192H190" stroke="${te}" stroke-width="3" stroke-linecap="round"/>${e.horns==="horns"?`<path d="M64 ${n+8}L58 ${n-26}L80 ${n+2}Z" fill="#f4e3b5" stroke="${te}" stroke-width="3" stroke-linejoin="round"/><path d="M136 ${n+8}L142 ${n-26}L120 ${n+2}Z" fill="#f4e3b5" stroke="${te}" stroke-width="3" stroke-linejoin="round"/>`:""}<rect x="76" y="${r+30}" width="16" height="${190-r-34}" rx="7" fill="${o}" stroke="${te}" stroke-width="3"/><rect x="108" y="${r+30}" width="16" height="${190-r-34}" rx="7" fill="${o}" stroke="${te}" stroke-width="3"/><ellipse cx="80" cy="186" rx="15" ry="6" fill="${o}" stroke="${te}" stroke-width="3"/><ellipse cx="120" cy="186" rx="15" ry="6" fill="${o}" stroke="${te}" stroke-width="3"/><path d="M48 ${r+4}Q26 ${r+14} 30 ${r+34}" fill="none" stroke="${te}" stroke-width="12" stroke-linecap="round"/><path d="M48 ${r+4}Q26 ${r+14} 30 ${r+34}" fill="none" stroke="${o}" stroke-width="7" stroke-linecap="round"/><path d="M152 ${r+4}Q174 ${r+14} 170 ${r+34}" fill="none" stroke="${te}" stroke-width="12" stroke-linecap="round"/><path d="M152 ${r+4}Q174 ${r+14} 170 ${r+34}" fill="none" stroke="${o}" stroke-width="7" stroke-linecap="round"/><ellipse cx="100" cy="${r}" rx="55" ry="46" fill="${o}" stroke="${te}" stroke-width="3"/>${s.map(d=>`<circle cx="${d}" cy="${r-12}" r="11" fill="#fff" stroke="${te}" stroke-width="2.5"/><circle cx="${d+2}" cy="${r-10}" r="5" fill="${te}"/>`).join("")}${e.mouth==="teeth"?`<path d="M76 ${r+16}H124L118 ${r+26}H82Z" fill="${te}"/><path d="M80 ${r+16}L85 ${r+23}L90 ${r+16}L95 ${r+23}L100 ${r+16}L105 ${r+23}L110 ${r+16}L115 ${r+23}L120 ${r+16}Z" fill="#fff"/>`:`<path d="M76 ${r+14}Q100 ${r+34} 124 ${r+14}" fill="#fff" stroke="${te}" stroke-width="3" stroke-linejoin="round"/>`}${e.hat==="hat"?`<rect x="78" y="${r-52}" width="44" height="8" rx="3" fill="#2b2b3a" stroke="${te}" stroke-width="2"/><rect x="86" y="${r-80}" width="28" height="30" rx="3" fill="#2b2b3a" stroke="${te}" stroke-width="2"/><rect x="86" y="${r-60}" width="28" height="6" fill="#e2675b"/>`:""}</svg>`}function au(e,t){if(e==="colour")return Wa(fs[t],"sm");if(e==="eyes")return Oa(+t,"sm");let a={"legs:short":`<path d="M14 14V30M26 14V30" stroke="${te}" stroke-width="5" stroke-linecap="round"/>`,"legs:long":`<path d="M14 4V36M26 4V36" stroke="${te}" stroke-width="5" stroke-linecap="round"/>`,"horns:horns":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${te}" stroke-width="2.5" stroke-linejoin="round"/>`,"horns:none":`<path d="M8 32L10 8L20 28ZM32 32L30 8L20 28Z" fill="#f4e3b5" stroke="${te}" stroke-width="2" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>`,"mouth:smile":`<path d="M8 16Q20 34 32 16Z" fill="#fff" stroke="${te}" stroke-width="2.5"/>`,"mouth:teeth":`<path d="M6 14H34L30 26H10Z" fill="${te}"/><path d="M9 14L12 20L15 14L18 20L21 14L24 20L27 14L30 20L33 14Z" fill="#fff"/>`,"hat:hat":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a"/><rect x="12" y="22" width="16" height="4" fill="#e2675b"/>',"hat:none":'<rect x="8" y="28" width="24" height="5" fill="#2b2b3a" opacity=".45"/><rect x="12" y="10" width="16" height="19" fill="#2b2b3a" opacity=".45"/><path d="M6 6L34 34" stroke="#b3364a" stroke-width="4" stroke-linecap="round"/>'};return Rt(a[`${e}:${t}`]||"","sm")}var ru=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 20L16 6L26 16ZM46 20L48 6L38 16Z" fill="#f4e3b5" stroke="${te}" stroke-width="2.5"/><ellipse cx="32" cy="32" rx="20" ry="17" fill="#6cbf6a" stroke="${te}" stroke-width="3"/><circle cx="24" cy="28" r="5" fill="#fff" stroke="${te}" stroke-width="2"/><circle cx="32" cy="24" r="5" fill="#fff" stroke="${te}" stroke-width="2"/><circle cx="40" cy="28" r="5" fill="#fff" stroke="${te}" stroke-width="2"/><path d="M24 38Q32 45 40 38" fill="none" stroke="${te}" stroke-width="2.5"/><path d="M26 48V58M38 48V58" stroke="${te}" stroke-width="5" stroke-linecap="round"/></svg>`,Od={id:"monster",icon:ru,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*79),d=H(t.child),p=t.child.calm?1:d+1,h=qe[s]?s:"eyes",c=[h,...n.shuffle(Object.keys(qe).filter($=>$!==h))].slice(0,p);d===2&&p===3&&!c.some($=>$==="horns"||$==="hat")&&(c[2]=n.pick(["horns","hat"]));let f={},g={};for(let $ of Object.keys(qe))g[$]=$==="colour"?"grey":n.pick(qe[$].values);for(let $ of c){let z=d===2&&($==="horns"||$==="hat")?"none":n.pick(qe[$].values.filter(L=>L!==g[$]));f[$]=z,g[$]===z&&(g[$]=qe[$].values.find(L=>L!==z))}let m=n.pick(Object.keys(qe).filter($=>!c.includes($)));return{target:s,order:f,monster:g,groups:[...Object.keys(qe).filter($=>c.includes($)||$===m)],awake:!1,complaint:""}},say:e=>`${Hd(e.order)} Then wake it up.`,model(e){let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`The order says ${qe[t].say(e.order[t])}. Change the ${hs[t].toLowerCase()}.`:"It matches the order. Wake it up!"},cue(e){if(e.awake)return"";let t=Object.keys(e.order).find(a=>e.monster[a]!==e.order[a]);return t?`[data-act="part"][data-arg="${t}:${e.order[t]}"]`:'[data-act="wake"]'},view(e,t){return l`<div class="mon">
      <p class="mon-order"><span class="mon-order-tag" aria-hidden="true">📋</span>${Hd(e.order)}</p>
      <div class="mon-main">
        <div
          class="mon-stage ${e.awake?"awake":""} ${t.wrongId==="wake"?"nope":""}"
          data-drop="monster"
        >
          ${u(tu(e.monster,e.awake?"dance":"asleep"))}
          ${e.complaint?l`<p class="mon-says" role="status">${e.complaint}</p>`:""}
          <button class="big-btn go mon-wake" data-act="wake" ${e.awake?"disabled":""}>
            ⚡ Wake up!
          </button>
        </div>
        <div class="mon-parts" role="group" aria-label="Monster parts">
          ${e.groups.map(a=>l`<div class="mon-group">
                <b>${hs[a]}</b>
                ${qe[a].values.map(r=>l`<button
                      class="mon-part ${e.monster[a]===r?"on":""}"
                      data-act="part"
                      data-arg="${a}:${r}"
                      data-drag="${a}:${r}"
                      aria-pressed="${e.monster[a]===r?"true":"false"}"
                      aria-label="${hs[a]}: ${Cd(a,r)}"
                      ${e.awake?"disabled":""}
                    >
                      ${u(au(a,r))}<span>${Cd(a,r)}</span>
                    </button>`)}
              </div>`)}
        </div>
      </div>
    </div>`},act:{part(e,t,a){var i;let[r,o]=String(a).split(":");if(!(e.awake||!((i=qe[r])!=null&&i.values.includes(o))))return e.monster[r]=o,e.complaint="","step"},wake(e,t){if(e.awake)return;let a=Object.keys(e.order).find(r=>e.monster[r]!==e.order[r]);return a?(t.wrongId="wake",e.complaint=`Yawn… The order says ${qe[a].say(e.order[a])}. I have ${qe[a].say(e.monster[a])}.`,t.wrongSay=e.complaint,"wrong"):(e.awake=!0,e.complaint="ROAR! Just like the order!",t.sayNow="ROAR! Just like the order!","right")}},drop(e,t,a,r){if(r==="monster")return this.act.part(e,t,a)},linger:()=>800,praise:()=>"Your monster matches every word of the order."};var He="#2e3a3f",us={cat:"🐱",hat:"hat",bat:"🦇",mat:"mat",sun:"sun",bun:"bun",run:"🏃",cup:"cup",star:"star",car:"car",jar:"jar",moon:"moon",tree:"tree",cake:"cake",rake:"rake",snake:"🐍",ball:"ball",sock:"sock",goat:"🐐",boat:"boat",coat:"coat",bee:"🐝",key:"key",frog:"🐸",log:"log",dog:"🐶",rock:"rock",clock:"clock",ring:"ring",king:"👑",sing:"🎤",spoon:"spoon",balloon:"balloon",bed:"🛏️",red:"🟥",sled:"🛷",bear:"🐻",chair:"chair",pear:"pear",hair:"💇",ear:"👂",kite:"kite",light:"💡",night:"🌙",kit:"🧰",shoe:"shoe",two:"2️⃣",glue:"glue",toe:"🦶",toast:"toast",ghost:"👻",post:"📮",house:"🏠",mouse:"🐭",horse:"🐴",sea:"🌊",ten:"🔟",boot:"boot"},Wd={cat:{rhyme:["hat","bat"],other:["sun","cup"]},star:{rhyme:["car","jar"],other:["moon","tree"]},cake:{rhyme:["rake","snake"],other:["ball","sock"]},goat:{rhyme:["boat","coat"],other:["bee","key"]},frog:{rhyme:["log","dog"],other:["hat","sun"]},bee:{rhyme:["tree","key"],other:["car","boat"]},hat:{rhyme:["cat","mat","bat"],other:["sun","cup"]},sun:{rhyme:["bun","run"],other:["sock","bed"]},sock:{rhyme:["rock","clock"],other:["cake","star"]},ring:{rhyme:["king","sing"],other:["sun","boat"]},moon:{rhyme:["spoon","balloon"],other:["bee","cat"]},bed:{rhyme:["red","sled"],other:["cake","log"]},bear:{rhyme:["chair","pear","hair"],other:["ear","bee"],look:"ear"},kite:{rhyme:["light","night"],other:["kit","key"],look:"kit"},shoe:{rhyme:["two","glue"],other:["toe","star"],look:"toe"},toast:{rhyme:["ghost","post"],other:["boot","frog"]},house:{rhyme:["mouse"],other:["horse","cake"],look:"horse"},tree:{rhyme:["key","sea"],other:["bed","ten"]}},Bd=`<svg viewBox="0 0 80 64" aria-hidden="true" class="frog-svg"><ellipse cx="40" cy="56" rx="36" ry="7" fill="#7cc46a" stroke="${He}" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="24" ry="17" fill="#5fae4e" stroke="${He}" stroke-width="3"/><path d="M18 50Q12 54 16 56H30M62 50Q68 54 64 56H50" fill="#5fae4e" stroke="${He}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="22" r="8" fill="#5fae4e" stroke="${He}" stroke-width="3"/><circle cx="51" cy="22" r="8" fill="#5fae4e" stroke="${He}" stroke-width="3"/><circle cx="29" cy="21" r="4" fill="#fff"/><circle cx="51" cy="21" r="4" fill="#fff"/><circle cx="30" cy="21" r="2" fill="${He}"/><circle cx="52" cy="21" r="2" fill="${He}"/><path d="M30 40Q40 47 50 40" fill="none" stroke="${He}" stroke-width="2.5" stroke-linecap="round"/></svg>`,ou=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><ellipse cx="32" cy="48" rx="28" ry="10" fill="#7cc46a" stroke="${He}" stroke-width="3"/><path d="M32 48L52 42" stroke="${He}" stroke-width="2"/><ellipse cx="32" cy="34" rx="15" ry="11" fill="#5fae4e" stroke="${He}" stroke-width="3"/><circle cx="25" cy="22" r="5.5" fill="#5fae4e" stroke="${He}" stroke-width="2.5"/><circle cx="39" cy="22" r="5.5" fill="#5fae4e" stroke="${He}" stroke-width="2.5"/><circle cx="25" cy="21" r="2" fill="${He}"/><circle cx="39" cy="21" r="2" fill="${He}"/><path d="M26 36Q32 41 38 36" fill="none" stroke="${He}" stroke-width="2"/></svg>`;function iu(e,t,a,r){return a===t?`${e} and ${t} look alike, but they do not sound the same at the end: ${e}… ${t}.`:r?`${e} and ${t} do not rhyme. Listen to the ends: ${e}… ${t}.`:`${e}… ${t}. They do not sound the same at the end.`}var Ed={id:"frogs",icon:ou,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*83),d=Wd[s]?s:"cat",p=Wd[d],h=t.child.calm?p.other.slice(0,1):p.other;return{target:s,step:H(t.child),pad:d,rhyme:p.rhyme,look:p.look||"",bank:n.shuffle([...p.rhyme,...h]),on:[],sung:!1}},say(e){return e.on.length?`${[e.pad,...e.on].join(", ")}… Are there more frogs that rhyme with ${e.pad}?`:`This pad says “${e.pad}”. Which frogs rhyme with ${e.pad}? Help them hop on.`},model(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`${e.pad}, ${t}: they rhyme. Help the ${t} frog hop on.`:"All the rhyming frogs are on."},cue(e){let t=e.rhyme.find(a=>!e.on.includes(a));return t?`[data-act="hop"][data-arg="${t}"]`:""},view(e,t){return l`<div class="pond ${e.sung?"sung":""}">
      <div class="pond-water">
        <div
          class="pond-pad"
          data-drop="pad"
          role="img"
          aria-label="The big pad: ${e.pad}${e.on.length?". On it: "+e.on.join(", "):""}"
        >
          <span class="pond-word">${u(S(us[e.pad],"lg"))}<b>${e.pad}</b></span>
          <span class="pond-on">
            ${e.on.map(a=>l`<span class="pond-sitter"
                  >${u(Bd)}<span class="pond-tag">${u(S(us[a],"sm"))}${a}</span></span
                >`)}
          </span>
        </div>
      </div>
      <div class="pond-bank" role="group" aria-label="Frogs on the bank">
        ${e.bank.map(a=>l`<button
              ${re(e.on.includes(a),"gap")}
              class="pond-frog ${t.wrongId===a?"nope":""}"
              data-act="hop"
              data-arg="${a}"
              data-drag="${a}"
              aria-label="Frog: ${a}"
              ${e.sung?"disabled":""}
            >
              <span class="pond-bubble">${u(S(us[a],"sm"))}<b>${a}</b></span>
              ${u(Bd)} ${he(e.on.includes(a))}
            </button>`)}
      </div>
    </div>`},act:{hop(e,t,a){if(!(e.sung||e.on.includes(a)||!e.bank.includes(a)))return e.rhyme.includes(a)?(e.on.push(a),e.rhyme.every(r=>e.on.includes(r))?(e.sung=!0,t.sayNow=`${[e.pad,...e.on].join(", ")}! Ribbit!`,"right"):(t.sayNow=`${e.pad}, ${a}. Hop!`,"step")):(t.wrongId=a,t.wrongSay=iu(e.pad,a,e.look,e.step),"wrong")}},drop(e,t,a,r){if(r==="pad")return this.act.hop(e,t,a)},linger:()=>700,praise:e=>`${[e.pad,...e.rhyme].join(", ")}: they all rhyme.`};var ke="#2e3a3f",Ft={U:[0,-1,"up"],D:[0,1,"down"],L:[-1,0,"left"],R:[1,0,"right"]},Qr={a:{cols:4,rows:1,start:[0,0],plant:[3,0],rocks:[]},b:{cols:4,rows:1,start:[3,0],plant:[0,0],rocks:[]},c:{cols:1,rows:4,start:[0,3],plant:[0,0],rocks:[]},d:{cols:4,rows:1,start:[0,0],plant:[2,0],rocks:[]},e:{cols:4,rows:4,start:[0,3],plant:[3,0],rocks:[]},f:{cols:4,rows:4,start:[0,0],plant:[2,3],rocks:[[1,1]]},g:{cols:4,rows:4,start:[3,3],plant:[0,1],rocks:[[2,2]]},h:{cols:4,rows:4,start:[1,0],plant:[3,2],rocks:[[2,0]]},i:{cols:5,rows:5,start:[0,4],plant:[4,4],rocks:[[2,4],[2,3]]},j:{cols:5,rows:5,start:[0,0],plant:[4,0],rocks:[[2,0],[2,1]]},k:{cols:5,rows:5,start:[2,4],plant:[2,0],rocks:[[1,2],[2,2],[3,2]]},l:{cols:5,rows:5,start:[0,2],plant:[4,2],rocks:[[2,1],[2,2],[2,3]]}},su=[5,8,10],Ae=([e,t])=>`${e},${t}`;function gs(e,t){let[a,r]=e.start,o=[[a,r]];for(let i=0;i<t.length;i++){let[s,n]=Ft[t[i]],d=[a+s,r+n];if(d[0]<0||d[1]<0||d[0]>=e.cols||d[1]>=e.rows)return{path:o,bump:i,why:"edge"};if(e.rocks.some(p=>Ae(p)===Ae(d)))return{path:o,bump:i,why:"rock"};[a,r]=d,o.push(d)}return{path:o,bump:-1}}function Rd(e,t){let a=new Map([[Ae(t),[]]]),r=[t];for(;r.length;){let o=r.shift();if(Ae(o)===Ae(e.plant))return a.get(Ae(o));for(let[i,[s,n]]of Object.entries(Ft)){let d=[o[0]+s,o[1]+n];d[0]<0||d[1]<0||d[0]>=e.cols||d[1]>=e.rows||e.rocks.some(p=>Ae(p)===Ae(d))||a.has(Ae(d))||(a.set(Ae(d),[...a.get(Ae(o)),i]),r.push(d))}}return null}var Qd=(e,t="")=>{let a={U:0,R:90,D:180,L:270}[e];return`<svg viewBox="0 0 40 40" aria-hidden="true" class="bot-arrow ${t}"><g transform="rotate(${a} 20 20)"><path d="M20 5L33 20H25V35H15V20H7Z" fill="#ffd76a" stroke="${ke}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`},Dd=`<g class="bot"><rect x="-.28" y="-.3" width=".56" height=".46" rx=".1" fill="#cfe3ef" stroke="${ke}" stroke-width=".04"/><circle cx="-.12" cy="-.1" r=".06" fill="${ke}"/><circle cx=".12" cy="-.1" r=".06" fill="${ke}"/><path d="M0 -.3V-.42" stroke="${ke}" stroke-width=".04"/><circle cx="0" cy="-.44" r=".05" fill="#e2675b"/><path d="M.28 -.02H.4V-.16" fill="none" stroke="${ke}" stroke-width=".05" stroke-linecap="round"/><rect x=".34" y="-.28" width=".14" height=".12" rx=".03" fill="#5b8fd9" stroke="${ke}" stroke-width=".03"/><circle cx="-.16" cy=".26" r=".1" fill="${ke}"/><circle cx=".16" cy=".26" r=".1" fill="${ke}"/><rect x="-.22" y=".14" width=".44" height=".08" fill="#9cc3dc" stroke="${ke}" stroke-width=".03"/></g>`,nu=(e,t)=>`<path d="M${e+.14} ${t+.84}Q${e+.12} ${t+.42} ${e+.42} ${t+.3}Q${e+.74} ${t+.24} ${e+.86} ${t+.6}L${e+.88} ${t+.84}Z" fill="#9aa6b2" stroke="${ke}" stroke-width=".04" stroke-linejoin="round"/>`,lu=(e,t,a,r=0)=>`<g class="plant${a?" open":""}" style="animation-delay:${r}s"><path d="M${e+.3} ${t+.66}H${e+.7}L${e+.64} ${t+.9}H${e+.36}Z" fill="#c4613f" stroke="${ke}" stroke-width=".04"/><path d="M${e+.5} ${t+.66}V${t+.36}" stroke="#4f8a3f" stroke-width=".05"/><path d="M${e+.5} ${t+.54}Q${e+.34} ${t+.44} ${e+.3} ${t+.52}Q${e+.38} ${t+.6} ${e+.5} ${t+.54}Z" fill="#6cbf6a" stroke="${ke}" stroke-width=".02"/>${a?[0,72,144,216,288].map(o=>{let i=e+.5+.11*Math.cos(o*Math.PI/180),s=t+.28+.11*Math.sin(o*Math.PI/180);return`<circle cx="${i.toFixed(3)}" cy="${s.toFixed(3)}" r=".08" fill="#ffd76a" stroke="${ke}" stroke-width=".02"/>`}).join("")+`<circle cx="${e+.5}" cy="${t+.28}" r=".07" fill="#e2675b"/>`:`<circle cx="${e+.5}" cy="${t+.32}" r=".06" fill="#6cbf6a" stroke="${ke}" stroke-width=".02"/>`}</g>`,du=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="6" width="52" height="52" rx="8" fill="#bfe3a8" stroke="${ke}" stroke-width="3"/><path d="M6 32H58M32 6V58" stroke="#8cc276" stroke-width="2"/><rect x="11" y="38" width="16" height="13" rx="3" fill="#cfe3ef" stroke="${ke}" stroke-width="2"/><circle cx="16" cy="43" r="1.6" fill="${ke}"/><circle cx="22" cy="43" r="1.6" fill="${ke}"/><circle cx="45" cy="18" r="6" fill="#ffd76a" stroke="${ke}" stroke-width="2"/><circle cx="45" cy="18" r="2.4" fill="#e2675b"/><path d="M27 44H40V26" fill="none" stroke="${ke}" stroke-width="2.5" stroke-dasharray="3 3"/></svg>`,cu=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Yd={id:"robot",icon:du,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=H(t.child),d=Qr[s]?s:"a";return{target:s,step:n,garden:d,plan:[],ran:null,watered:!1,max:su[n]||8}},say(e){return e.plan.length?`Your plan has ${e.plan.length} ${e.plan.length===1?"arrow":"arrows"}. Press Go to try it.`:"Plan the robot’s way to the plant with the arrows. Then press Go."},model(e){let t=Qr[e.garden],a=gs(t,e.plan);if(a.bump>=0)return`Arrow ${a.bump+1} goes into ${a.why==="rock"?"a rock":"the fence"}. Take it out.`;let r=a.path.at(-1);if(Ae(r)===Ae(t.plant))return"The plan reaches the plant. Press Go!";let o=Rd(t,r);return!o||e.plan.length+o.length>e.max?"Take the last arrow out and try another way.":`Next, the robot goes ${Ft[o[0]][2]}. Add that arrow.`},cue(e){if(e.watered)return"";let t=Qr[e.garden],a=gs(t,e.plan);if(a.bump>=0)return`[data-act="unplan"][data-arg="${a.bump}"]`;let r=a.path.at(-1);if(Ae(r)===Ae(t.plant))return'[data-act="go"]';let o=Rd(t,r);return!o||e.plan.length+o.length>e.max?`[data-act="unplan"][data-arg="${e.plan.length-1}"]`:`[data-act="add"][data-arg="${o[0]}"]`},view(e,t){var h,c;let a=Qr[e.garden],r=((h=e.ran)==null?void 0:h.path)||[a.start],o=r.at(-1),i=r.length>1&&!cu(),s=r.map(([f,g])=>`${f+.5} ${g+.5}`),n=Math.max(.4,(r.length-1)*.35),d=i?`<g><animateMotion dur="${n}s" fill="freeze" path="M${s.join("L")}"/>${Dd}</g>`:`<g transform="translate(${o[0]+.5} ${o[1]+.5})">${Dd}</g>`,p=Object.keys(Ft).filter(f=>e.step||(a.rows===1?"LR":"UD").includes(f));return l`<div class="bot-game">
      <div class="bot-board" style="--cols:${a.cols};--rows:${a.rows}">
        ${u(`<svg viewBox="-.05 -.05 ${a.cols+.1} ${a.rows+.1}" role="img" aria-label="The garden: ${a.cols} by ${a.rows} squares. The robot is at column ${a.start[0]+1}, row ${a.start[1]+1}; the plant at column ${a.plant[0]+1}, row ${a.plant[1]+1}${a.rocks.length?`; ${a.rocks.length} rocks`:""}.">${Array.from({length:a.cols*a.rows},(f,g)=>`<rect x="${g%a.cols}" y="${Math.floor(g/a.cols)}" width="1" height="1" fill="${(g%a.cols+Math.floor(g/a.cols))%2?"#bfe3a8":"#b2da98"}" stroke="#8cc276" stroke-width=".03"/>`).join("")}${a.rocks.map(([f,g])=>nu(f,g)).join("")}${lu(a.plant[0],a.plant[1],e.watered,i?n:0)}${r.length>1?`<polyline points="${s.join(" ")}" fill="none" stroke="#7a5a3a" stroke-width=".06" stroke-dasharray=".12 .1" stroke-linecap="round"/>`:""}${((c=e.ran)==null?void 0:c.bump)>=0?`<text x="${o[0]+.5}" y="${o[1]+.16}" font-size=".3" text-anchor="middle">💥</text>`:""}${d}</svg>`)}
      </div>
      <div class="bot-side">
        <div class="bot-plan ${t.wrongId==="go"?"nope":""}" data-drop="plan" aria-label="The plan">
          ${e.plan.length?e.plan.map((f,g)=>{var m;return l`<button
                    class="bot-card in ${((m=e.ran)==null?void 0:m.bump)===g?"bumped":""}"
                    data-act="unplan"
                    data-arg="${g}"
                    aria-label="Arrow ${g+1}: ${Ft[f][2]}. Tap to take it out."
                  >
                    ${u(Qd(f))}
                  </button>`}):l`<i class="bot-empty">Plan: put arrows here</i>`}
        </div>
        <div class="bot-cards" role="group" aria-label="Arrows">
          ${p.map(f=>l`<button
                class="bot-card"
                data-act="add"
                data-arg="${f}"
                data-drag="${f}"
                aria-label="${Ft[f][2]}"
                ${e.watered||e.plan.length>=e.max?"disabled":""}
              >
                ${u(Qd(f))}<span>${Ft[f][2]}</span>
              </button>`)}
        </div>
        <button class="big-btn go bot-go" data-act="go" ${e.watered?"disabled":""}>▶ Go</button>
      </div>
    </div>`},act:{add(e,t,a){if(!(e.watered||!Ft[a]||e.plan.length>=e.max))return e.plan.push(a),e.ran=null,"step"},unplan(e,t,a){if(!(e.watered||e.plan[+a]===void 0))return e.plan.splice(+a,1),e.ran=null,"step"},go(e,t){if(e.watered)return;let a=Qr[e.garden];if(!e.plan.length)return t.sayNow="Put some arrows in the plan first.","step";let r=gs(a,e.plan);if(e.ran=r,r.bump>=0)return t.wrongId="go",t.wrongSay=`Bump! Arrow ${r.bump+1} goes into ${r.why==="rock"?"a rock":"the fence"}.`,"wrong";let o=r.path.at(-1);if(Ae(o)!==Ae(a.plant)){let i=Math.abs(o[0]-a.plant[0])+Math.abs(o[1]-a.plant[1]);return t.wrongId="go",t.wrongSay=`The robot stopped ${i} ${i===1?"square":"squares"} away from the plant. Change the plan.`,"wrong"}return e.watered=!0,t.sayNow="Splash! The plant flowers.","right"}},drop(e,t,a,r){if(r==="plan")return this.act.add(e,t,a)},linger:e=>{var t;return Math.round(Math.max(.4,((((t=e.ran)==null?void 0:t.path.length)||1)-1)*.35)*1e3)+300},praise:e=>`The robot followed your plan of ${e.plan.length} arrows to the plant.`};var qd="#2e3a3f",Da={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#5b8fd9",shape:"triangle"},yellow:{fill:"#f4c430",shape:"star"},green:{fill:"#6cbf6a",shape:"square"}},pu={circle:'<circle cx="20" cy="20" r="7" fill="#fff" opacity=".85"/>',triangle:'<path d="M20 11L29 27H11Z" fill="#fff" opacity=".85"/>',star:'<path d="M20 10L22.6 17H30L24 21.4L26.2 29L20 24.6L13.8 29L16 21.4L10 17H17.4Z" fill="#fff" opacity=".85"/>',square:'<rect x="13" y="13" width="14" height="14" fill="#fff" opacity=".85"/>'},ms=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="glass"><rect x="1" y="1" width="38" height="38" fill="${e?Da[e].fill:"#e9f1f5"}"/>${e?pu[Da[e].shape]:""}</svg>`;function Vd(e,t,a){let r=a.length,o=(s,n)=>{switch(e){case"stripes":return s%r;case"checks":return(s+n)%Math.min(2,r);case"diagonal":return(n-s+t*r)%r;case"frame":return Math.min(s,n,t-1-s,t-1-n)%r;case"cross":return s===n||s+n===t-1?0:1+(s+n)%Math.max(1,r-1);default:return(s*t+n)%r}},i=Array.from({length:t*t},(s,n)=>a[o(Math.floor(n/t),n%t)%r]);return new Set(i).size>1?i:Vd("checks",t,a)}var hu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M10 58V24Q10 6 32 6Q54 6 54 24V58Z" fill="#fff" stroke="${qd}" stroke-width="3"/><rect x="14" y="24" width="17" height="15" fill="#e2675b"/><rect x="33" y="24" width="17" height="15" fill="#5b8fd9"/><rect x="14" y="41" width="17" height="15" fill="#f4c430"/><rect x="33" y="41" width="17" height="15" fill="#6cbf6a"/><path d="M32 6V58M10 40H54M10 24H54" stroke="${qd}" stroke-width="3"/></svg>`,Fd={id:"mosaic",icon:hu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*89),p=(t.child.calm?0:H(t.child))+2,h=n.shuffle(Object.keys(Da)).slice(0,p===2?2:p===3?3:4),c=Vd(s,p,h);return{target:s,n:p,want:c,pots:n.shuffle([...new Set(c)]),glass:Array(p*p).fill(null),held:null,bad:[],lit:!1}},say(e){return e.held?`Paint the squares that are ${e.held} on the card.`:e.glass.some(Boolean)?"Copy the card. When the window matches, let the sun in.":"Copy the card into the window: pick a paint, then tap a square. Then let the sun in."},model(e){let t=e.want.findIndex((a,r)=>e.glass[r]!==a);return t<0?"The window matches the card. Let the sun in!":`Row ${Math.floor(t/e.n)+1}, square ${t%e.n+1} is ${e.want[t]} on the card.`},cue(e){if(e.lit)return"";let t=e.want.findIndex((a,r)=>e.glass[r]!==a);return t<0?'[data-act="sun"]':e.held===e.want[t]?`[data-act="paint"][data-arg="${t}"]`:`[data-act="paintpot"][data-arg="${e.want[t]}"]`},view(e,t){return l`<div class="mos ${e.lit?"lit":""}">
      <div class="mos-card" role="img" aria-label="The card: ${e.want.join(", ")}">
        <b>Copy this</b>
        <span class="mos-grid small" style="--n:${e.n}">${e.want.map(a=>u(ms(a)))}</span>
      </div>
      <div class="mos-window">
        <span class="mos-grid big" style="--n:${e.n}">
          ${e.glass.map((a,r)=>l`<button
                class="mos-pane ${e.bad.includes(r)?"nope":""}"
                data-act="paint"
                data-arg="${r}"
                data-drop="w${r}"
                aria-label="Row ${Math.floor(r/e.n)+1}, square ${r%e.n+1}: ${a||"clear"}"
                ${e.lit?"disabled":""}
              >
                ${u(ms(a))}
              </button>`)}
        </span>
        <span class="mos-light" aria-hidden="true">
          ${e.lit?e.glass.map(a=>u(`<i style="background:${Da[a].fill}"></i>`)):""}
        </span>
      </div>
      <div class="mos-tools">
        <div class="mos-pots" role="group" aria-label="Paint pots">
          ${e.pots.map(a=>l`<button
                class="mos-pot ${e.held===a?"held":""}"
                data-act="paintpot"
                data-arg="${a}"
                data-drag="${a}"
                aria-pressed="${e.held===a?"true":"false"}"
                aria-label="${a} paint"
                ${e.lit?"disabled":""}
              >
                <span class="tok" aria-hidden="true">${u(ms(a))}</span><span>${a}</span>
              </button>`)}
        </div>
        <button class="big-btn go mos-sun" data-act="sun" ${e.lit?"disabled":""}>
          ☀️ Let the sun in
        </button>
      </div>
    </div>`},act:{paintpot(e,t,a){if(!(e.lit||!Da[a]))return e.held=e.held===a?null:a,"say"},paint(e,t,a){if(!(e.lit||e.glass[+a]===void 0))return e.held?(e.glass[+a]=e.held,e.bad=e.bad.filter(r=>r!==+a),"step"):(t.sayNow="First pick a paint pot.","step")},sun(e,t){if(e.lit)return;let a=e.glass.filter(r=>!r).length;return e.bad=e.want.map((r,o)=>e.glass[o]&&e.glass[o]!==r?o:-1).filter(r=>r>=0),a||e.bad.length?(t.wrongId="sun",t.wrongSay=e.bad.length?`${e.bad.length} ${e.bad.length===1?"square is":"squares are"} not like the card. Look again.`:`${a} ${a===1?"square is":"squares are"} still clear.`,"wrong"):(e.lit=!0,e.held=null,t.sayNow="The sun shines through your window!","right")}},drop(e,t,a,r){if(!(!/^w\d+$/.test(r)||!Da[a]))return e.held=a,this.act.paint(e,t,r.slice(1))},linger:()=>700,praise:()=>"Your window matches the card, square by square."};var kt="#2e3a3f",Eo=`<svg viewBox="0 0 64 44" aria-hidden="true" class="snail-svg"><path d="M4 38Q4 32 12 32H52Q60 32 60 38Q60 42 54 42H10Q4 42 4 38Z" fill="#9ccf7c" stroke="${kt}" stroke-width="2.5"/><circle cx="30" cy="22" r="15" fill="#f4b183" stroke="${kt}" stroke-width="2.5"/><path d="M30 22m-8 0a8 8 0 1 1 8 8a4 4 0 1 1-4-4" fill="none" stroke="${kt}" stroke-width="2"/><path d="M50 33L52 18M56 33L60 20" stroke="${kt}" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="17" r="2.6" fill="${kt}"/><circle cx="60" cy="19" r="2.6" fill="${kt}"/><path d="M52 37Q55 39 58 37" fill="none" stroke="${kt}" stroke-width="1.8" stroke-linecap="round"/></svg>`,Zd="🥬",fu=e=>`<svg viewBox="0 0 40 40" aria-hidden="true" class="spin-dots">${[[],[[20,20]],[[12,20],[28,20]],[[10,28],[20,12],[30,28]]][e].map(([t,a])=>`<circle cx="${t}" cy="${a}" r="6" fill="${kt}"/>`).join("")}</svg>`;function uu(e){let t=5+e.int(30),a=21+e.int(25);return{start:t,cards:[a,100-t-a]}}var gu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="40" width="56" height="14" rx="3" fill="#fff" stroke="${kt}" stroke-width="3"/><path d="M18 40V54M32 40V54M46 40V54" stroke="${kt}" stroke-width="2.5"/><g transform="translate(6 10) scale(.62)">${Eo.replace(/<\/?svg[^>]*>/g,"")}</g><text x="52" y="32" font-size="20" text-anchor="middle">🥬</text></svg>`,Gd={id:"snail",icon:gu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*97+String(s).length),d=H(t.child);if(d===2){let f=uu(n);return{target:s,mode:"line",step:d,start:f.start,pos:f.start,cards:f.cards,card:0,trail:[f.start]}}let p=d===0?10:20,h=d===0||t.child.calm?2:3,c=Array.from({length:p},()=>1+n.int(h));return{target:s,mode:"board",step:d,end:p,most:h,pos:0,spins:c,turn:0,spun:0,left:0}},say(e){return e.mode==="line"?`The card says +${e.cards[e.card]}. From ${e.from??e.start}, jump by tens and step by ones, then stop where the snail lands.`:e.left?`You spun ${e.spun}. Move the snail ${e.spun===1?"one square":e.spun+" squares"}: count as you go.`:e.pos?"Spin again!":"Spin the spinner to see how far the snail goes."},model(e){if(e.mode==="line"){let r=e.from??e.start,o=r+e.cards[e.card],i=Math.floor(e.cards[e.card]/10);return`${r} + ${e.cards[e.card]}: ${i} ${i===1?"jump":"jumps"} of ten, then ${e.cards[e.card]%10} steps of one. The snail lands on ${o}.`}if(!e.left)return"Tap the spinner.";let t=Math.min(e.end,e.pos+e.left),a=Array.from({length:t-e.pos},(r,o)=>e.pos+o+1).join(", ");return`The snail is on ${e.pos||"the start"}. Count on: ${a}. It lands on ${t}.`},cue(e){if(e.mode==="line"){let t=(e.from??e.start)+e.cards[e.card];return e.pos===t?'[data-act="land"]':e.pos>t?'[data-act="hop"][data-arg="-1"]':t-e.pos>=10?'[data-act="hop"][data-arg="10"]':'[data-act="hop"][data-arg="1"]'}return e.left?`[data-act="square"][data-arg="${e.pos+1}"]`:'[data-act="spin"]'},view(e,t){if(e.mode==="line"){let o=e.from??e.start;return l`<div class="snail line">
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
          <span class="nl-from" style="left:${o}%" aria-hidden="true"></span>
          ${e.trail.slice(1).map((i,s)=>u(`<span class="nl-jump ${Math.abs(i-e.trail[s])>=10?"ten":"one"}" style="left:${Math.min(i,e.trail[s])}%;width:${Math.abs(i-e.trail[s])}%"></span>`))}
          <span class="nl-snail" style="left:${e.pos}%">${u(Eo)}<b>${e.pos}</b></span>
          <span class="nl-food" aria-hidden="true">${Zd}</span>
        </div>
        <p class="nl-sum" aria-live="polite">${o} → ${e.pos}: you went +${e.pos-o}</p>
        <div class="nl-tools">
          <button class="nl-btn" data-act="hop" data-arg="10" ${e.pos+10>100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">⤼</span></span
            >Jump +10
          </button>
          <button class="nl-btn" data-act="hop" data-arg="1" ${e.pos>=100?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↷</span></span
            >Step +1
          </button>
          <button class="nl-btn back" data-act="hop" data-arg="-1" ${e.pos<=o?"disabled":""}>
            <span class="tok" aria-hidden="true"><span class="tok-emoji">↶</span></span
            >Back −1
          </button>
          <button
            class="big-btn go nl-land"
            data-act="land"
            aria-label="Stop here: the snail lands on ${e.pos}"
          >
            ${u(S("🛑","sm"))}Stop here
          </button>
        </div>
      </div>`}let a=Array.from({length:e.end/10},(o,i)=>Array.from({length:10},(s,n)=>i*10+n+1)),r=o=>e.pos===o?u(`<span class="snail-me" data-drag="snail">${Eo}</span>`):"";return l`<div class="snail board">
      <div class="snail-track" role="group" aria-label="Number track from 1 to ${e.end}">
        <span class="snail-start" data-drop="s0">
          Start ${e.pos===0?u(`<span class="snail-me" data-drag="snail">${Eo}</span>`):""}
        </span>
        ${a.map(o=>l`<div class="snail-row">
              ${o.map(i=>l`<button
                    class="snail-sq ${i<=e.pos?"been":""} ${i===e.end?"lettuce":""} ${t.wrongId===i?"nope":""}"
                    data-act="square"
                    data-arg="${i}"
                    data-drop="s${i}"
                    aria-label="${i}${e.pos===i?": the snail is here":""}${i===e.end?": the lettuce":""}"
                    ${e.left?"":"disabled"}
                  >
                    <b>${i}</b>${i===e.end&&e.pos!==i?u(`<span class="snail-food" aria-hidden="true">${Zd}</span>`):""}${r(i)}
                  </button>`)}
            </div>`)}
      </div>
      <button
        class="snail-spinner ${e.left?"used":""}"
        data-act="spin"
        aria-label="${e.left?`The spinner shows ${e.spun}`:"Spin the spinner"}"
        ${e.left?"disabled":""}
      >
        <span class="spin-face" aria-hidden="true">${u(fu(e.spun||0))}<b>${e.spun||"?"}</b></span>
        <span>${e.left?`Move ${e.left}`:"Spin"}</span>
      </button>
    </div>`},act:{spin(e){if(!(e.mode!=="board"||e.left||e.pos>=e.end))return e.spun=e.spins[e.turn%e.spins.length],e.turn++,e.left=e.spun,"say"},square(e,t,a){if(a=+a,e.mode!=="board"||!e.left)return;let r=Math.min(e.end,e.pos+e.left);if(a===e.pos+1||a===r){let o=a-e.pos;return e.pos=a,e.left-=o,e.pos>=e.end?(e.left=0,t.sayNow=`${a}! The snail reached the lettuce. Munch!`,"right"):e.left>0?(t.sayNow=`${a}…`,"step"):(e.left=0,t.sayNow=`${a}!`,"step")}return t.wrongId=a,t.wrongSay=a<=e.pos?"The snail only goes forward.":`The snail is on ${e.pos||"the start"} and moves ${e.left}: count on to ${r}, not ${a}.`,"wrong"},hop(e,t,a){if(a=+a,e.mode!=="line")return;let r=e.from??e.start;if(!(e.pos+a>100||e.pos+a<r))return e.pos+=a,a===-1?e.trail.pop():e.trail.push(e.pos),a===-1&&e.trail[e.trail.length-1]!==e.pos&&e.trail.push(e.pos),"step"},land(e,t){if(e.mode!=="line")return;let a=e.from??e.start,r=a+e.cards[e.card];return e.pos!==r?(t.wrongId="land",t.wrongSay=e.pos<r?`You went +${e.pos-a}. The card says +${e.cards[e.card]}: keep going.`:`You went +${e.pos-a}. That is too far: the card says +${e.cards[e.card]}.`,"wrong"):e.card===0?(e.card=1,e.from=e.pos,e.trail=[e.pos],t.sayNow=`${a} + ${e.cards[0]} = ${r}. Next card!`,"step"):(t.sayNow=`${a} + ${e.cards[1]} = 100. The snail reached the lettuce!`,"right")}},drop(e,t,a,r){if(!(a!=="snail"||!/^s\d+$/.test(r)))return this.act.square(e,t,r.slice(1))},linger:()=>600,praise:e=>e.mode==="line"?"Two cards, and the snail landed exactly on 100. Tens first, then ones!":`The snail counted all the way to ${e.end}.`};var Ud="#2e3a3f",_d={cat:["c a t","h a t","m a t"],pan:["p a n","f a n","v a n"],hen:["h e n","p e n","t e n"],pin:["p i n","b i n","t i n"],bus:["b u s","b u g","m u g","h u g"],pen:["p i n","p a n","p e n","h e n"],ship:["sh i p","sh o p","ch o p","ch i p"],log:["l o g","d o g","d i g","p i g"],net:["n e t","n u t","h u t","h a t"],tap:["t a p _","t a p e","c a p e","c a p _"],cub:["c u b _","c u b e","t u b e","t u b _"],not:["n o t _","n o t e","n o s e","r o s e"],pail:["p ai l","n ai l","m ai l","s ai l"],coat:["c oa t","b oa t","g oa t","g oa l"]},bs={cat:"🐱",hat:"hat",mat:"mat",pan:"pan",fan:"fan",van:"🚐",hen:"🐔",pen:"pen",ten:"🔟",pin:"📌",bin:"bin",tin:"🥫",bus:"bus",bug:"🐛",mug:"mug",hug:"🫂",ship:"ship",shop:"🏪",chop:"🪓",chip:"🍟",log:"log",dog:"🐶",dig:"⛏️",pig:"🐷",net:"net",nut:"🥜",hut:"🛖",tap:"tap",tape:"tape",cape:"🦸",cap:"🧢",cub:"🐻",cube:"cube",tube:"🧴",tub:"tub",not:"🚫",note:"🎵",nose:"👃",rose:"rose",pail:"🪣",nail:"nail",mail:"✉️",sail:"sail",coat:"coat",boat:"boat",goat:"🐐",goal:"goal"},mu=["b","c","d","f","g","h","l","m","n","p","r","s","t","w","a","e","i","o","u"],bu=e=>e.split(" ").map(t=>t==="_"?"":t),xe=e=>e.join("");function ws(e,t){let a=e.map((r,o)=>r!==t[o]?o:-1).filter(r=>r>=0);return a.length===1?a[0]:-1}var wu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M14 54L32 8L50 54Z" fill="#7c5cbf" stroke="${Ud}" stroke-width="3"/><circle cx="32" cy="30" r="3" fill="#ffd166"/><circle cx="25" cy="44" r="2.5" fill="#ffd166"/><circle cx="40" cy="42" r="2.5" fill="#ffd166"/><path d="M8 54H56" stroke="${Ud}" stroke-width="3" stroke-linecap="round"/></svg>`,Xd={id:"wordchain",icon:wu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=(_d[s]||_d.cat).map(bu),d=x(o+r*61);return{target:s,chain:n,at:0,now:[...n[0]],held:null,tiles:Kd(n,0,d,t.child.calm),r:o+r}},say(e){let t=xe(e.chain[e.at+1]||[]);return t?e.held?e.held==="✕"?"Which letter goes away?":`Where does “${e.held}” go?`:`The wizard wants to make: ${t}. Which sound changes? Put the new letter in its place.`:"The spell is finished!"},model(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let r=ws(t,a);return t[r]?a[r]?`${xe(t)} becomes ${xe(a)}: change “${t[r]}” to “${a[r]}”.`:`${xe(t)} becomes ${xe(a)}: take away the “${t[r]}”.`:`${xe(t)} becomes ${xe(a)}: add “${a[r]}” at the end.`},cue(e){let t=e.chain[e.at],a=e.chain[e.at+1];if(!a)return"";let r=ws(t,a),o=a[r]||"✕";return e.held===o?`[data-act="slot"][data-arg="${r}"]`:`[data-act="letter"][data-arg="${o}"]`},view(e,t){let a=e.chain[e.at+1],r=!a;return l`<div class="chain">
      <div class="chain-stage">
        <div class="chain-now" role="img" aria-label="Now: ${xe(e.now)}">
          <span class="chain-pic ${e.poof?"poof":""}">${u(S(bs[xe(e.now)],"chain-big"))}</span>
          <span class="chain-wizard" aria-hidden="true">🧙</span>
        </div>
        ${r?"":l`<div class="chain-next" role="img" aria-label="Make: ${xe(a)}">
              <small>Make</small>${u(S(bs[xe(a)],"lg"))}
            </div>`}
      </div>
      <div class="chain-word" role="group" aria-label="The word: ${xe(e.now)}">
        ${e.now.map((o,i)=>l`<button
              class="chain-slot ${o?"":"empty"} ${t.wrongId===i?"nope":""} ${e.held?"ready":""}"
              data-act="slot"
              data-arg="${i}"
              data-drop="slot${i}"
              aria-label="${o?`Letter ${o}`:"Empty place at the end"}"
              ${r?"disabled":""}
            >
              ${o||"+"}
            </button>`)}
      </div>
      <div class="chain-trail" aria-label="Words so far">
        ${e.chain.slice(0,e.at+1).map(o=>l`<span>${u(S(bs[xe(o)],"sm"))}${xe(o)}</span>`)}
      </div>
      <div class="chain-tiles" role="group" aria-label="Letter tiles">
        ${e.tiles.map(o=>l`<button
              class="chain-tile ${e.held===o?"held":""} ${o==="✕"?"rub":""}"
              data-act="letter"
              data-arg="${o}"
              data-drag="${o}"
              aria-pressed="${e.held===o?"true":"false"}"
              aria-label="${o==="✕"?"Rub out a letter":"Letter "+o}"
              ${r?"disabled":""}
            >
              ${o==="✕"?"🧽":o}
            </button>`)}
      </div>
    </div>`},act:{letter(e,t,a){if(e.tiles.includes(a))return e.poof=!1,e.held=e.held===a?null:a,"say"},slot(e,t,a){a=+a;let r=e.chain[e.at],o=e.chain[e.at+1];if(!o||e.now[a]===void 0)return;if(!e.held)return t.sayNow="First pick a letter tile.","step";let i=e.held==="✕"?"":e.held,s=e.now.map((n,d)=>d===a?i:n);if(e.held=null,xe(s)!==xe(o)){t.wrongId=a;let n=s.filter(Boolean).join("-");return t.wrongSay=xe(s)===xe(r)?"That is the same word. Which sound is different?":`That makes “${n}”. The picture is ${xe(o)}: say it slowly.`,"wrong"}return e.at++,e.now=[...o],e.poof=!0,e.chain[e.at+1]?(e.tiles=Kd(e.chain,e.at,x(e.r+e.at*7),!1),t.sayNow=`Poof! ${xe(o)}!`,"step"):(t.sayNow=`Poof! ${xe(o)}!`,"right")}},drop(e,t,a,r){if(!(!/^slot\d$/.test(r)||!e.tiles.includes(a)))return e.held=a,this.act.slot(e,t,r.slice(4))},linger:()=>600,praise:e=>`The spell worked: ${e.chain.map(xe).join(" → ")}.`};function Kd(e,t,a,r){let o=e[t],i=e[t+1],s=ws(o,i),n=i[s]||"✕",d=/^[aeiou]/.test(n)&&n.length<=2,p=a.shuffle(mu.filter(h=>h!==n&&h!==o[s]&&/^[aeiou]$/.test(h)===d)).slice(0,r?1:2);return(n==="✕"||!i[s])&&p.splice(0,1,"e"),n==="e"&&p.splice(0,1,"✕"),a.shuffle([...new Set([n,...p])])}var Ro="#2e3a3f",zt={dog:"🐶",cat:"🐱",cow:"🐮",duck:"🦆",pig:"🐷",frog:"🐸",bear:"🐻",mouse:"🐭"},la={sleeps:{pic:"😴",solo:!0},jumps:{pic:"⤴️",solo:!0},dances:{pic:"💃",solo:!0},sings:{pic:"🎵",solo:!0},chases:{pic:"🏃",past:"chased"},pushes:{pic:"👐",past:"pushed"},tickles:{pic:"🪶",past:"tickled"},hugs:{pic:"🤗",past:"hugged"},splashes:{pic:"💦",past:"splashed"},washes:{pic:"🧽",past:"washed"}},xu={doer:"animal",verb:"verb",getter:"animal"},yu=(e,t)=>e?["doer","verb"]:t?["getter","is","verb","by","doer"]:["doer","verb","getter"];function Qo(e,t){return e.getter?t?`The ${e.getter} is ${la[e.verb].past} by the ${e.doer}.`:`The ${e.doer} ${e.verb} the ${e.getter}.`:`The ${e.doer} ${e.verb}.`}function ku(e,t){let a={};for(let[r,o]of t.entries()){if(o==="is"||o==="by")continue;let i=e[r];if(!i)return null;if((zt[i]?"animal":"verb")!==xu[o])return{bad:r};a[o]=i}return a}var $u=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M6 10H58V18Q46 24 32 18Q18 24 6 18Z" fill="#c0392b" stroke="${Ro}" stroke-width="3"/><rect x="6" y="40" width="52" height="14" rx="3" fill="#8a5d3b" stroke="${Ro}" stroke-width="3"/><ellipse cx="22" cy="34" rx="9" ry="7" fill="#f4a259" stroke="${Ro}" stroke-width="2.5"/><path d="M36 28L46 28L50 34L46 40L36 40L32 34Z" fill="#6cbf6a" stroke="${Ro}" stroke-width="2.5"/></svg>`,ec={id:"puppets",icon:$u,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*43),d=H(t.child),p=d===0,h=Object.keys(la).filter(ae=>!!la[ae].solo===p),c=h.includes(s)?s:n.pick(h),[f,g,m]=n.shuffle(Object.keys(zt)),$=d===2&&r%2===0,z=p?{doer:f,verb:c}:{doer:f,verb:c,getter:g},L=n.pick(h.filter(ae=>ae!==c)),se=p?[f,g,c,L]:[f,g,c,L,...d===2&&!t.child.calm?[m]:[]],ye=yu(p,$);return{target:s,step:d,solo:p,passive:$,want:z,places:ye,slots:ye.map(()=>null),cards:n.shuffle(se),held:null,played:null}},say(e){return e.held?`Where does “${Dr(e,e.held)}” go?`:e.passive?`Make the sentence for the picture. It starts with the ${e.want.getter}, the one it happens to. Then press Show.`:"Put the word cards in the places to tell what is in the picture. Then press Show: the puppets do what your sentence says."},model(e){return`The sentence is: “${Qo(e.want,e.passive)}”`},cue(e){let t=e.places.map(r=>r==="is"||r==="by"?null:e.want[r]),a=t.findIndex((r,o)=>r&&e.slots[o]!==r);return a<0?'[data-act="show"]':e.slots[a]&&!e.held?`[data-act="place"][data-arg="${a}"]`:e.held===t[a]?`[data-act="place"][data-arg="${a}"]`:`[data-act="card"][data-arg="${t[a]}"]`},view(e,t){let a=e.played,r=(i,s)=>{let n=a&&a.ok!==void 0?a:null,d=n?n.doer===i?`doer act-${n.verb}`:n.getter===i?`getter act-${n.verb}`:"":"";return u(`<span class="puppet ${d}" aria-hidden="true"><i>${zt[i]}</i>${n&&n.doer===i?`<b>${la[n.verb].pic}</b>`:""}</span>`)},o=a&&a.ok!==void 0?[a.doer,a.getter].filter(Boolean):[];return l`<div class="pup">
      <div class="pup-top">
        <div class="pup-picture" role="img" aria-label="The picture: ${Qo(e.want,!1)}">
          <small>Picture</small>
          <span class="pup-scene"
            ><i>${zt[e.want.doer]}</i><b>${la[e.want.verb].pic}</b>${e.want.getter?u(`<span class="pup-arrow">→</span><i>${zt[e.want.getter]}</i>`):""}</span
          >
        </div>
        <div
          class="pup-theatre ${a!=null&&a.ok?"bravo":""}"
          role="img"
          aria-label="${a?"The puppets show: "+a.text:"The puppet theatre"}"
        >
          <span class="pup-curtain" aria-hidden="true"></span>
          <span class="pup-floor"
            >${o.length?o.map(i=>r(i)):l`<em>Build a sentence, then press Show</em>`}</span
          >
          ${a?l`<span class="pup-says">“${a.text}”</span>`:""}
        </div>
      </div>
      <div class="pup-sentence" role="group" aria-label="The sentence">
        ${e.places.map((i,s)=>i==="is"||i==="by"?l`<span class="pup-fixed">${i}</span>`:l`<button
                class="pup-slot ${i} ${e.slots[s]?"has":""} ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
                data-act="place"
                data-arg="${s}"
                data-drop="w${s}"
                aria-label="${i==="verb"?"Doing word":i==="doer"?"Who does it":"Who it happens to"}${e.slots[s]?": "+Dr(e,e.slots[s]):""}"
              >
                ${e.slots[s]?Jd(e,e.slots[s]):l`<small
                      >${i==="verb"?"doing":i==="doer"?"who does it":"who gets it"}</small
                    >`}
              </button>`)}
      </div>
      <div class="pup-cards" role="group" aria-label="Word cards">
        ${e.cards.map(i=>l`<button
              ${re(e.slots.includes(i),"card")}
              class="pup-card ${zt[i]?"animal":"verb"} ${e.held===i?"held":""}"
              data-act="card"
              data-arg="${i}"
              data-drag="${i}"
              aria-pressed="${e.held===i?"true":"false"}"
            >
              ${Jd(e,i)} ${he(e.slots.includes(i))}
            </button>`)}
        <button class="big-btn go pup-show" data-act="show">▶ Show</button>
      </div>
    </div>`},undo(e){if(e.held)return["card",e.held];let t=(e.moves||[]).filter(a=>e.slots[a]).at(-1);return t===void 0?null:["place",t]},act:{card(e,t,a){if(!(!e.cards.includes(a)||e.slots.includes(a)))return e.held=e.held===a?null:a,"say"},place(e,t,a){if(a=+a,!(!e.places[a]||e.places[a]==="is"||e.places[a]==="by"))return e.played=null,e.held?(e.slots[a]=e.held,e.moves=[...(e.moves||[]).filter(r=>r!==a),a],e.held=null,"step"):e.slots[a]?(e.slots[a]=null,e.moves=(e.moves||[]).filter(r=>r!==a),"step"):(t.sayNow="First pick a word card.","step")},show(e,t){let a=ku(e.slots,e.places);if(!a)return t.sayNow="Fill every place first.","step";if(a.bad!==void 0)return t.wrongId=a.bad,t.wrongSay=zt[e.slots[a.bad]]?`“${Dr(e,e.slots[a.bad])}” is a who card. The green place needs a doing word.`:`“${Dr(e,e.slots[a.bad])}” is a doing word: it goes in the green place.`,"wrong";let r=Qo(a,e.passive),o=a.doer===e.want.doer&&a.verb===e.want.verb&&(e.solo||a.getter===e.want.getter);return e.played={...a,ok:o,text:r},o?(t.sayNow=`“${r}”`,"right"):(t.wrongId="show",t.wrongSay=a.verb!==e.want.verb?`The puppets did it: ${r} In the picture the ${e.want.doer} ${e.want.verb}.`:`The puppets did it: ${r} In the picture the ${e.want.doer} is the one who ${e.want.verb}.`,"wrong")}},drop(e,t,a,r){if(!(!/^w\d$/.test(r)||!e.cards.includes(a)))return e.slots=e.slots.map(o=>o===a?null:o),e.held=a,this.act.place(e,t,r.slice(1))},linger:()=>1200,praise:e=>`The puppets did just what your sentence said: ${Qo(e.want,e.passive)}`};function Dr(e,t){return zt[t]?t:e.passive?la[t].past:t}function Jd(e,t){return u(`<span class="tok" aria-hidden="true"><span class="tok-emoji">${zt[t]||la[t].pic}</span></span><span>${Dr(e,t)}</span>`)}var Zt="#2e3a3f",Yo=[{id:"red",name:"red box",fill:"#e2675b",mark:"circle"},{id:"blue",name:"blue box",fill:"#5b8fd9",mark:"triangle"},{id:"basket",name:"basket",fill:"#c98d4a",mark:"weave"}],tc=[["ball","ball"],["toy-car","car"],["cookie","cookie"]],vu={circle:'<circle cx="40" cy="58" r="7" fill="#fff" opacity=".9"/>',triangle:'<path d="M40 50L48 64H32Z" fill="#fff" opacity=".9"/>',weave:'<path d="M16 52H64M16 62H64M28 44V72M40 44V72M52 44V72" stroke="#8a5d3b" stroke-width="2.5"/>'},Do=e=>{if(!e.length)return null;let t=e.filter(a=>a.seen);return t.length?t[t.length-1].to:e[0].from},Tu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="8" y="36" width="22" height="20" fill="#e2675b" stroke="${Zt}" stroke-width="3"/><rect x="36" y="36" width="22" height="20" fill="#5b8fd9" stroke="${Zt}" stroke-width="3"/><ellipse cx="40" cy="16" rx="18" ry="11" fill="#fff" stroke="${Zt}" stroke-width="3"/><circle cx="24" cy="31" r="3" fill="#fff" stroke="${Zt}" stroke-width="2"/><rect x="33" y="11" width="12" height="9" fill="#e2675b" stroke="${Zt}" stroke-width="2"/></svg>`;function ac(e,t,a){return`<svg viewBox="0 0 80 84" aria-hidden="true" class="tl-box-svg"><path d="M12 36H68V78H12Z" fill="${rc(e.fill)}" stroke="${Zt}" stroke-width="3"/>${t?`<image class="tl-in" href="${t}" x="18" y="4" width="44" height="44"/>`:""}<path d="M10 40H70V80H10Z" fill="${e.fill}" stroke="${Zt}" stroke-width="3"/>${vu[e.mark]}${a?"":`<path d="M8 30H72V40H8Z" fill="${rc(e.fill)}" stroke="${Zt}" stroke-width="3"/>`}</svg>`}var rc=e=>e==="#e2675b"?"#b94d43":e==="#5b8fd9"?"#3f6fb6":"#a2703a",oc={id:"teddylook",icon:Tu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*31),d=H(t.child),p=d===0||t.child.calm?2:3,h=Yo.slice(0,p).map(m=>m.id),c=n.pick(h),f=tc[(r+o)%tc.length],g=["away","peek","twice"].includes(s)?s:"away";return{target:s,step:d,kind:g==="twice"&&p<3?"away":g,places:h,toy:f,at:c,moves:[],teddy:g==="away"?"out":"window",phase:"move",held:!1,guess:null,looked:null}},say(e){let t=e.toy[1],a=$t(e.at);if(e.phase==="move"){let r=e.teddy==="window",o=!e.moves.length;return e.held?`Where will you put Teddy’s ${t}?`:`${o?`Teddy put his ${t} in the ${a} and went out to play. `:""}${r?"Teddy is watching through the window! ":"Teddy cannot see. "}Move the ${t} to another place.`}return e.phase==="think"?`Teddy is back. Where will Teddy look for his ${t} first? Put his thought bubble on a place.`:e.phase==="help"?`Teddy cannot find his ${t}. Show Teddy where it is.`:""},model(e){let t=Do(e.moves);if(e.phase==="move")return`Tap the ${$t(e.at)} to pick up the ${e.toy[1]}, then tap another place.`;let a=e.moves.some(r=>r.seen);return e.phase==="think"?t===e.at?`Teddy saw you put it in the ${$t(t)}. He knows it is there.`:`Teddy last saw his ${e.toy[1]} in the ${$t(t)}${a?"":": he did not see you move it"}. He thinks it is still there.`:`The ${e.toy[1]} is in the ${$t(e.at)}.`},cue(e){return e.phase==="move"?e.held?`[data-act="spot"][data-arg="${e.places.find(a=>a!==e.at)}"]`:`[data-act="spot"][data-arg="${e.at}"]`:e.phase==="think"?`[data-act="spot"][data-arg="${Do(e.moves)}"]`:e.phase==="help"?`[data-act="spot"][data-arg="${e.at}"]`:""},view(e,t){var s;let a=((s=S(e.toy[0]).match(/src="([^"]+)"/))==null?void 0:s[1])||"",r=e.looked?Do(e.moves):null,o=e.phase==="think"?"room":e.looked&&e.phase!=="found"?"at-"+e.looked:e.phase==="found"?"at-"+e.at:e.teddy,i=e.looked?r:e.guess;return l`<div class="tl">
      <div class="tl-room" style="--n:${e.places.length}">
        <div class="tl-wall" aria-hidden="true">
          <span class="tl-window ${e.teddy==="window"&&e.phase==="move"?"watching":""}">
            ${e.teddy==="window"&&e.phase==="move"?u(S("teddy-bear","tl-peek")):""}
          </span>
          <span class="tl-door ${e.teddy==="out"&&e.phase==="move"?"shut":""}"></span>
        </div>
        <div class="tl-floor">
          ${e.places.map((n,d)=>{let p=Yo.find(g=>g.id===n),h=e.at===n,c=e.looked===n||e.phase==="found"&&h,f=h&&e.phase==="move";return l`<button
              class="tl-spot ${t.wrongId===n?"nope":""} ${e.held&&!h?"ready":""} ${f&&e.held?"lifted":""}"
              data-act="spot"
              data-arg="${n}"
              data-drop="p-${n}"
              ${f?u('data-drag="toy"'):""}
              style="--i:${d}"
              aria-label="${p.name}${f?`: Teddy’s ${e.toy[1]} is in it. Tap to pick it up.`:""}"
            >
              ${u(ac(p,h&&(c||e.phase==="move")?a:"",c||e.phase==="move"))}
              <span>${p.name}</span>
            </button>`})}
        </div>
        <span class="tl-teddy ${o}" style="--n:${e.places.length}" aria-hidden="true">
          ${u(S("teddy-bear","tl-bear"))}
          ${i?u(`<span class="tl-bubble ${e.looked?"his":""}"><i></i>${ac(Yo.find(n=>n.id===i),"",!1)}</span>`):""}
          ${e.phase==="found"?u('<b class="tl-yay">😊</b>'):e.looked?u('<b class="tl-yay">😮</b>'):""}
        </span>
      </div>
    </div>`},act:{spot(e,t,a){if(e.places.includes(a)){if(e.phase==="move"){if(a===e.at)return e.held=!e.held,"say";if(!e.held)return t.sayNow=`First pick up the ${e.toy[1]}: tap the ${$t(e.at)}.`,"step";let r=e.teddy==="window";return e.moves.push({from:e.at,to:a,seen:r}),e.at=a,e.held=!1,e.kind==="twice"&&e.moves.length===1?(e.teddy="out",t.sayNow=`Teddy saw that. Now Teddy goes to the swings: he cannot see any more. Move the ${e.toy[1]} again.`,"step"):(e.phase="think",t.sayNow=r?"Teddy saw where you put it. Here he comes!":"Shh! Here comes Teddy.","step")}if(e.phase==="think"){let r=Do(e.moves);return e.guess=a,e.looked=r,r===e.at?a===r?(e.phase="found",t.sayNow="Yes! Teddy saw you move it, so he knows where it is.","right"):(e.guess=null,e.looked=null,t.wrongId=a,t.wrongSay=`Teddy was watching through the window: he saw you put it in the ${$t(r)}. Seeing means knowing.`,"wrong"):(e.phase="help",a===r?(t.sayNow=`Yes! Teddy thinks it is still in the ${$t(r)}: he did not see you move it. Now show him where it is.`,"step"):(t.wrongId=a,t.wrongSay=`Teddy looked in the ${$t(r)}, where he last saw it. He did not see you move it.`,"wrong"))}if(e.phase==="help")return a!==e.at?(t.wrongId=a,t.wrongSay=`Not there: you put it in the ${$t(e.at)}.`,"wrong"):(e.phase="found",t.sayNow="There it is! Thank you for showing Teddy.","right")}}},drop(e,t,a,r){if(!(a!=="toy"||!/^p-/.test(r)||e.phase!=="move"))return e.held=!0,this.act.spot(e,t,r.slice(2))},linger:()=>900,praise:e=>e.moves.some(t=>!t.seen)?"Teddy did not see the toy move, so he thought it was still in the old place. You worked out what Teddy thought!":"Teddy saw where it went, so he knew. Seeing means knowing!"};function $t(e){var t;return((t=Yo.find(a=>a.id===e))==null?void 0:t.name)||e}var ic="#2e3a3f",Gt={dog:{pic:"🐶",fear:"dogs",goal:"stroke a calm dog",steps:[["🖼️","Look at a dog picture"],["🔭","Watch a dog far away"],["🚶","Walk past a dog on a lead"],["🧍","Stand near a calm dog"],["✋","Stroke a calm dog"]]},dark:{pic:"🌙",fear:"the dark",goal:"sleep with the light off",steps:[["💡","Big light on, door open"],["🚪","Big light off, hall light on"],["🌛","Only the night-light on"],["🔦","Light off, torch in hand"],["🌑","Light off, torch away"]]},dryer:{pic:"🔊",fear:"the loud hand dryer",goal:"use the hand dryer",steps:[["🚪","Watch it from the door"],["👀","Watch a grown-up use it"],["🧍","Stand next to it while it blows"],["🙉","Use it with ears covered"],["💨","Use it with ears open"]]},water:{pic:"🏊",fear:"water on my face",goal:"put my face in the water",steps:[["🦶","Dip my feet in"],["🤲","Splash my hands"],["💧","Pour a cup on my arm"],["😮","Wet my chin and cheeks"],["🤿","Put my face in the water"]]},food:{pic:"🥦",fear:"trying new food",goal:"take a bite of broccoli",steps:[["👀","Have it on the table"],["🍽️","Have it on my plate"],["👃","Smell it"],["👅","Lick it"],["🦷","Take a tiny bite"]]},class:{pic:"🗣️",fear:"talking in class",goal:"read a sentence aloud in class",steps:[["🙂","Say hi to one friend"],["👋","Say hello to the teacher"],["✋","Answer one easy question"],["👥","Talk in a small group"],["📖","Read a sentence to the class"]]}};function Su(e,t){let a=Gt[e].steps;return t>=a.length?a.map((r,o)=>o):t===3?[0,2,4]:[0,1,3,4]}var da=e=>T.find(t=>t.id===e),sc=(e,t)=>B(da(e),t).replace('viewBox="0 0 140 200"','viewBox="32 18 76 76"'),Mu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M18 60V6M46 60V6" stroke="${ic}" stroke-width="4" stroke-linecap="round"/><path d="M18 50H46M18 36H46M18 22H46" stroke="#f4a259" stroke-width="5" stroke-linecap="round"/><path d="M32 4L35 10L42 10L36 14L38 21L32 17L26 21L28 14L22 10L29 10Z" fill="#ffd166" stroke="${ic}" stroke-width="2"/></svg>`,nc={id:"brave",icon:Mu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*53),d=H(t.child),p=t.child.calm?3:[3,4,5][d],h=Gt[s]?s:"dog",c=Su(h,p);return{target:s,fear:h,friend:n.pick(T).id,order:c,rungs:c.map(()=>null),cards:n.shuffle([...c]),held:null,climbing:!1,on:-1,worry:0,calm:!1}},say(e){let t=Gt[e.fear],a=da(e.friend).name;return e.climbing?e.on<0?`Ladder ready! Help ${a} climb onto the first rung.`:e.calm?e.on===e.order.length-1?"":`The worry went down. Help ${a} up to the next rung.`:`${a} is on a brave step. Help ${a} stay and breathe until the worry gets smaller.`:e.held!==null?"Which rung does this step go on? Small steps at the bottom.":`${a} is scared of ${t.fear} and wants to ${t.goal}. Build a brave ladder: the smallest step at the bottom, the biggest at the top.`},model(e){if(!e.climbing){let t=e.rungs.findIndex((a,r)=>a!==e.order[r]);return t<0?"":`Rung ${t+1} from the bottom: “${Gt[e.fear].steps[e.order[t]][1]}”.`}return e.on>=0&&!e.calm?"Tap “Stay and breathe”.":`Move ${da(e.friend).name} up one rung.`},cue(e){if(!e.climbing){let t=e.rungs.findIndex((a,r)=>a!==e.order[r]);return t<0?"":e.rungs[t]!==null&&e.held===null?`[data-act="rung"][data-arg="${t}"]`:e.held===e.order[t]?`[data-act="rung"][data-arg="${t}"]`:`[data-act="step"][data-arg="${e.order[t]}"]`}return e.on>=0&&!e.calm?'[data-act="breathe"]':'[data-act="climb"]'},view(e,t){let a=Gt[e.fear],r=da(e.friend).name,o=e.on===e.order.length-1&&e.calm,i=o?"happy":e.on>=0&&!e.calm?"scared":"happy",s=e.on<0?0:e.calm?1:Math.min(5,2+e.on);return l`<div class="brave">
      <div class="brave-left">
        <div class="brave-goal" role="img" aria-label="${r} wants to ${a.goal}">
          ${u(S(a.pic,"sm"))}<span>Goal: ${a.goal}</span>
        </div>
        <div
          class="brave-meter"
          role="img"
          aria-label="Worry meter: ${["none","tiny","small","medium","big","very big"][s]}"
        >
          <span class="brave-fill" style="--lv:${s}"></span><b>Worry</b>
        </div>
        ${e.climbing?l`<button
              class="big-btn go brave-breathe"
              data-act="breathe"
              ${e.on<0||e.calm?"disabled":""}
            >
              ${u(S("🌬️","sm"))}Stay and breathe
            </button>`:""}
      </div>
      <div class="brave-ladder" role="group" aria-label="The brave ladder, bottom rung first">
        ${e.rungs.map((n,d)=>({c:n,i:d})).reverse().map(({c:n,i:d})=>l`<div class="brave-rungrow">
                <button
                  class="brave-rung ${n!==null?"has":""} ${t.wrongId===d?"nope":""} ${e.on===d?"here":""} ${e.on>d?"done":""}"
                  data-act="rung"
                  data-arg="${d}"
                  data-drop="r${d}"
                  aria-label="Rung ${d+1}${n!==null?": "+a.steps[n][1]:": empty"}${e.on===d?`. ${r} is here.`:""}"
                  ${e.climbing?"disabled":""}
                >
                  ${n!==null?u(`${S(a.steps[n][0],"sm")}<span>${a.steps[n][1]}</span>`):l`<small>rung ${d+1}</small>`}
                </button>
                ${e.on===d?u(`<span class="brave-kid ${e.calm?"calm":""}" data-drag="kid" aria-hidden="true">${sc(e.friend,i)}</span>`):""}
              </div>`)}
        <div class="brave-ground">
          ${e.on<0?u(`<span class="brave-kid" data-drag="kid" aria-hidden="true">${sc(e.friend,e.climbing?"happy":"sad")}</span>`):""}
          ${e.climbing&&!o?l`<button class="brave-climb" data-act="climb" ${e.on>=0&&!e.calm?"disabled":""}>
                ${u(S("ladder","sm"))}<span
                  >${e.on<0?`Help ${r} onto rung 1`:`Move ${r} up`}</span
                >
              </button>`:""}
        </div>
      </div>
      ${e.climbing?"":l`<div class="brave-cards" role="group" aria-label="Brave steps">
            ${e.cards.map(n=>l`<button
                  ${re(e.rungs.includes(n),"card")}
                  class="brave-card ${e.held===n?"held":""}"
                  data-act="step"
                  data-arg="${n}"
                  data-drag="c${n}"
                  aria-pressed="${e.held===n?"true":"false"}"
                >
                  ${u(S(a.steps[n][0],"sm"))}<span>${a.steps[n][1]}</span> ${he(e.rungs.includes(n))}
                </button>`)}
          </div>`}
    </div>`},act:{step(e,t,a){if(a=+a,!(e.climbing||!e.order.includes(a)||e.rungs.includes(a)))return e.held=e.held===a?null:a,"say"},rung(e,t,a){if(a=+a,e.climbing||e.rungs[a]===void 0)return;if(e.held===null)return e.rungs[a]!==null?(e.rungs[a]=null,"step"):(t.sayNow="First pick a step card.","step");let r=Gt[e.fear],o=e.rungs.slice(0,a).filter(d=>d!==null),i=e.rungs.slice(a+1).filter(d=>d!==null),s=o.find(d=>d>e.held),n=i.find(d=>d<e.held);if(s!==void 0||n!==void 0||e.held!==e.order[a]){t.wrongId=a;let d=e.order.indexOf(e.held);return t.wrongSay=d>a?`“${r.steps[e.held][1]}” is a bigger step. It goes higher up the ladder.`:`“${r.steps[e.held][1]}” is a smaller step. It goes lower down.`,e.held=null,"wrong"}return e.rungs[a]=e.held,e.held=null,e.rungs.every((d,p)=>d===e.order[p])&&(e.climbing=!0,t.sayNow="The brave ladder is ready!"),"step"},climb(e,t){if(!(!e.climbing||e.on>=0&&!e.calm||e.on>=e.order.length-1))return e.on++,e.calm=!1,t.sayNow=`${da(e.friend).name}: “${Gt[e.fear].steps[e.order[e.on]][1]}. I feel worried.”`,"step"},breathe(e,t){return!e.climbing||e.on<0||e.calm?void 0:(e.calm=!0,e.on===e.order.length-1?(t.sayNow=`${da(e.friend).name} did it: ${Gt[e.fear].goal}! The worry went down by staying.`,"right"):(t.sayNow="Breathe in… and out. The worry is getting smaller.","step"))}},drop(e,t,a,r){if(a==="kid")return this.act.climb(e,t);if(!(!/^c\d$/.test(a)||!/^r\d$/.test(r)))return e.held=+a.slice(1),this.act.rung(e,t,r.slice(1))},linger:()=>800,praise:e=>`Step by step, ${da(e.friend).name} climbed the brave ladder.`};var ca="#2e3a3f",qo=[{colour:"red",shape:"star",fill:"#e2675b"},{colour:"blue",shape:"moon",fill:"#5b8fd9"}],lc={star:"M20 6L24 15L34 16L26.5 22.5L29 32L20 27L11 32L13.5 22.5L6 16L16 15Z",moon:"M26 6A14 14 0 1 0 26 34A11 11 0 1 1 26 6Z"},Lu={red:"#e2675b",blue:"#5b8fd9"},xs=(e,t=40)=>`<svg viewBox="0 0 40 40" width="${t}" height="${t}" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="5" fill="#f3e1c2" stroke="${e.gold?"#d4a017":ca}" stroke-width="${e.gold?5:2.5}"/><path d="${lc[e.shape]}" fill="${Lu[e.colour]}" stroke="${ca}" stroke-width="1.5"/></svg>`;function ys(e,t){let a=t==="border"?e.gold?"shape":"colour":t;return qo.findIndex(r=>r[a]===e[a])}function ju(e,t,a){let r=t==="colour"?"shape":"colour";if(e===2)return Array(a).fill("border");if(e===1){let o=Math.ceil(a/3);return Array.from({length:a},(i,s)=>s<o?t:s<2*o?r:t)}return Array.from({length:a},(o,i)=>i<a/2?t:r)}var zu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="52" height="16" rx="4" fill="#fff8d6" stroke="${ca}" stroke-width="3"/><path d="M16 12L18 16L22 16.5L19 19L20 23L16 21L12 23L13 19L10 16.5L14 16Z" fill="#e2675b"/><path d="M44 11A5 5 0 1 0 44 21A4 4 0 1 1 44 11Z" fill="#5b8fd9"/><path d="M8 34H28L26 58H10Z" fill="#e2675b" stroke="${ca}" stroke-width="3"/><path d="M36 34H56L54 58H38Z" fill="#5b8fd9" stroke="${ca}" stroke-width="3"/></svg>`,dc={id:"sorter",icon:zu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*67),d=H(t.child),p=t.child.calm?6:[6,9,8][d],h=s==="shape"?"shape":"colour",c=Array.from({length:p},(f,g)=>{let m=n.pick(["red","blue"]),z=g%4===3?m==="red"?"star":"moon":m==="red"?"moon":"star";return{colour:m,shape:z,gold:d===2&&n.int(2)===1}});return d===2&&!c.some(f=>f.gold)&&(c[1].gold=!0),{target:s,step:d,parcels:c,rule:ju(d,h,p),at:0,bags:[[],[]],held:!1,switched:!1}},say(e){if(e.at>=e.parcels.length)return"";let t=e.rule[e.at];return t==="border"?"Gold border: sort by SHAPE. No gold border: sort by COLOUR. Post the first parcel.":`${e.at>0&&e.rule[e.at-1]!==t?"Ding! The sign changed. ":""}Sort by ${t.toUpperCase()}. Post the first parcel in the right bag.`},model(e){let t=e.parcels[e.at];if(!t)return"";let a=e.rule[e.at]==="border"?t.gold?"shape":"colour":e.rule[e.at],r=qo[ys(t,e.rule[e.at])];return`${e.rule[e.at]==="border"?t.gold?"It has a gold border, so shape. ":"No gold border, so colour. ":""}This parcel is ${a==="colour"?t.colour:"a "+t.shape}: the ${r.colour} ${r.shape} bag.`},cue(e){let t=e.parcels[e.at];return t?e.held?`[data-act="bag"][data-arg="${ys(t,e.rule[e.at])}"]`:'[data-act="parcel"]':""},view(e,t){let a=e.parcels[e.at],r=e.rule[Math.min(e.at,e.rule.length-1)],o=!a;return l`<div class="post ${o?"gone":""}">
      <div
        class="post-sign ${e.flash?"flash":""}"
        role="status"
        aria-label="The sign: ${r==="border"?"gold border by shape, others by colour":"sort by "+r}"
      >
        ${r==="border"?u('<span class="post-rule"><i class="gold-chip"></i>➜ 🔷 shape</span><span class="post-rule"><i class="plain-chip"></i>➜ 🎨 colour</span>'):r==="colour"?u('<span class="post-rule big">🎨 Sort by COLOUR</span>'):u('<span class="post-rule big">🔷 Sort by SHAPE</span>')}
      </div>
      <div class="post-belt" aria-label="${e.parcels.length-e.at} parcels to post">
        ${e.parcels.slice(e.at,e.at+4).map((i,s)=>s===0?l`<button
                  class="post-parcel first ${e.held?"held":""}"
                  data-act="parcel"
                  data-drag="parcel"
                  aria-pressed="${e.held?"true":"false"}"
                  aria-label="Parcel: ${i.colour} ${i.shape}${i.gold?", gold border":""}"
                >
                  ${u(xs(i,64))}<span>${i.colour} ${i.shape}</span>
                </button>`:u(`<span class="post-parcel wait" aria-hidden="true">${xs(i,34)}</span>`))}
        <span class="post-left">${e.parcels.length-e.at} left</span>
      </div>
      <div class="post-bags">
        ${qo.map((i,s)=>l`<button
              class="post-bag ${t.wrongId===s?"nope":""} ${e.held?"ready":""}"
              data-act="bag"
              data-arg="${s}"
              data-drop="bag${s}"
              aria-label="The ${i.colour} ${i.shape} bag: ${e.bags[s].length} parcels"
            >
              <svg viewBox="0 0 80 70" aria-hidden="true" class="post-bag-svg">
                <path d="M10 14H70L64 66H16Z" fill="${i.fill}" stroke="${ca}" stroke-width="3" />
                <path
                  transform="translate(20 22)"
                  d="${lc[i.shape]}"
                  fill="#fff"
                  stroke="${ca}"
                  stroke-width="1.5"
                />
              </svg>
              <span class="post-in" aria-hidden="true"
                >${e.bags[s].slice(-4).map(n=>u(xs(n,22)))}</span
              >
              <b>${i.colour} · ${i.shape}</b>
            </button>`)}
      </div>
      ${o?u('<span class="post-van" aria-hidden="true">🚚💨</span>'):""}
    </div>`},act:{parcel(e){if(!(e.at>=e.parcels.length))return e.held=!e.held,e.flash=!1,"say"},bag(e,t,a){a=+a;let r=e.parcels[e.at];if(!r||!qo[a])return;if(!e.held)return t.sayNow="First pick up the parcel.","step";let o=e.rule[e.at],i=ys(r,o);if(e.held=!1,a!==i){t.wrongId=a;let s=o==="border"?r.gold?"shape":"colour":o;return t.wrongSay=o==="border"?`${r.gold?"This parcel has a gold border: sort by shape. It has a "+r.shape:"No gold border: sort by colour. It is "+r.colour}.`:`The sign says ${s}. This parcel ${s==="colour"?"is "+r.colour:"has a "+r.shape}.`,"wrong"}return e.bags[a].push(r),e.at++,e.at>=e.parcels.length?(t.sayNow="All posted! Off goes the van.","right"):(e.flash=e.rule[e.at]!==o,e.flash&&(t.sayNow=`Ding! New sign: sort by ${e.rule[e.at].toUpperCase()}.`),"step")}},drop(e,t,a,r){if(!(a!=="parcel"||!/^bag\d$/.test(r)))return e.held=!0,this.act.bag(e,t,r.slice(3))},linger:()=>900,praise:e=>e.step===2?"You kept both rules in mind and switched every time.":"You switched when the sign changed. Flexible thinking!"};var Ya="#2e3a3f",Yr={group:{label:"It is a…",pic:"🗂️"},where:{label:"You find it…",pic:"📍"},does:{label:"You can…",pic:"✋"},has:{label:"It has…",pic:"🔍"},sound:{label:"It starts with…",pic:"🔤"}},hc={fruit:["🍇","a fruit"],animal:["🐾","an animal"],clothes:["👕","clothing"],vehicle:["🚦","a vehicle"],furniture:["🛋️","furniture"],toy:["🧸","a toy"],tool:["🧰","a tool"],tree:["🌳","on a tree"],farm:["🚜","on a farm"],wardrobe:["🚪","in a wardrobe"],road:["🛣️","on the road"],bedroom:["🛏️","in a bedroom"],pond:["🌊","on a pond"],kitchen:["🍳","in the kitchen"],park:["🏞️","in the park"],eat:["😋","eat it"],wear:["🧥","wear it"],ride:["🛞","ride in it"],sit:["🪑","sit on it"],sleep:["😴","sleep in it"],kick:["⚽","kick it"],stir:["🥄","stir with it"],feed:["🍞","feed it"],seeds:["🌱","seeds"],peel:["🍌","a peel"],wheels:["⚙️","wheels"],buttons:["🔘","buttons"],legs:["🦵","four legs"],feathers:["🪶","feathers"],pillow:["☁️","a pillow"],laces:["🎀","laces"],handle:["🫳","a handle"]},Va={apple:{pic:"apple",group:"fruit",where:"tree",does:"eat",has:"seeds",no:["kitchen","farm","park"]},banana:{pic:"banana",group:"fruit",where:"kitchen",does:"eat",has:"peel",no:["tree","farm","seeds"]},car:{pic:"car",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["handle","sit"]},coat:{pic:"coat",group:"clothes",where:"wardrobe",does:"wear",has:"buttons",no:["bedroom"]},chair:{pic:"chair",group:"furniture",where:"kitchen",does:"sit",has:"legs",no:["bedroom","park"]},bed:{pic:"bed",group:"furniture",where:"bedroom",does:"sleep",has:"pillow",no:["sit","legs"]},duck:{pic:"duck",group:"animal",where:"pond",does:"feed",has:"feathers",no:["farm","park","eat","legs"]},ball:{pic:"ball",group:"toy",where:"park",does:"kick",has:null,no:["bedroom","sit"]},shoe:{pic:"shoe",group:"clothes",where:"wardrobe",does:"wear",has:"laces",no:["bedroom"]},spoon:{pic:"spoon",group:"tool",where:"kitchen",does:"stir",has:"handle",no:["eat"]},bus:{pic:"bus",group:"vehicle",where:"road",does:"ride",has:"wheels",no:["sit","handle"]}};function Au(e,t){let a=Va[e];return["group","does","where","has","sound"].filter(o=>o==="sound"||a[o]).slice(0,[2,3,4][t])}var qa=(e,t)=>t==="sound"?"sound:"+e[0]:Va[e][t],cc=e=>e.startsWith("sound:")?"🔤":hc[e][0],ks=e=>e[0].toUpperCase()+e.slice(1),qr=e=>(/^[aeiou]/.test(e)?"an ":"a ")+e,Be=e=>e.startsWith("sound:")?`“${e.slice(6)}”`:hc[e][1],Iu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><path d="M32 4V60M4 32H60M12 12L52 52M52 12L12 52" stroke="${Ya}" stroke-width="2"/><circle cx="32" cy="32" r="9" fill="none" stroke="${Ya}" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="none" stroke="${Ya}" stroke-width="2"/><circle cx="32" cy="32" r="27" fill="none" stroke="${Ya}" stroke-width="2"/><circle cx="46" cy="18" r="5" fill="${Ya}"/></svg>`,fc={id:"wordweb",icon:Iu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*71),d=t.child.calm?0:H(t.child),p=Va[s]?s:"apple",h=Au(p,d),c=h.flatMap(f=>{let g=qa(p,f),m=f==="sound"?["b","c","d","s","m","p","t"].filter($=>$!==p[0]).map($=>"sound:"+$):[...new Set(Object.values(Va).map($=>$[f]))].filter($=>$&&$!==g&&!Va[p].no.includes($));return[g,n.pick(m)]});return{target:s,id:p,spokes:h,cards:n.shuffle([...new Set(c)]),web:h.map(()=>null),held:null}},say(e){return e.held?`Which thread does “${Be(e.held)}” go on?`:`Spin a web for the word “${e.id}”. Put a card that fits on each thread.`},model(e){let t=e.web.findIndex(r=>!r);if(t<0)return"";let a=e.spokes[t];return`${Yr[a].label} ${Be(qa(e.id,a))}.`},cue(e){let t=e.web.findIndex(r=>!r);if(t<0)return"";let a=qa(e.id,e.spokes[t]);return e.held===a?`[data-act="thread"][data-arg="${t}"]`:`[data-act="fact"][data-arg="${a}"]`},view(e,t){let a=e.spokes.length,r=e.web.every(Boolean);return l`<div class="web ${r?"done":""}">
      <div class="web-area">
        <svg class="web-svg" viewBox="0 0 200 200" aria-hidden="true">
          ${u([30,55,80].map(o=>`<polygon points="${Array.from({length:8},(i,s)=>{let n=s/8*Math.PI*2;return`${100+o*Math.cos(n)},${100+o*Math.sin(n)}`}).join(" ")}" fill="none" stroke="#b8c4ca" stroke-width="1.2"/>`).join("")+e.spokes.map((o,i)=>{let s=pc(i,a);return`<line x1="100" y1="100" x2="${100+96*Math.cos(s)}" y2="${100+96*Math.sin(s)}" stroke="${e.web[i]?Ya:"#b8c4ca"}" stroke-width="${e.web[i]?3:1.5}" ${e.web[i]?"":'stroke-dasharray="4 4"'}/>`}).join(""))}
        </svg>
        <span class="web-word" role="img" aria-label="${e.id}"
          >${u(S(Va[e.id].pic,"lg"))}<b>${e.id}</b></span
        >
        ${e.spokes.map((o,i)=>{let s=pc(i,a);return l`<button
            class="web-thread ${e.web[i]?"has":""} ${t.wrongId===i?"nope":""} ${e.held?"ready":""}"
            style="left:${50+40*Math.cos(s)}%;top:${50+40*Math.sin(s)}%"
            data-act="thread"
            data-arg="${i}"
            data-drop="t${i}"
            aria-label="${Yr[o].label} ${e.web[i]?Be(e.web[i]):"empty"}"
          >
            <small>${Yr[o].label}</small>
            ${e.web[i]?u(`${S(cc(e.web[i]),"sm")}<span>${Be(e.web[i])}</span>`):u(S(Yr[o].pic,"sm"))}
          </button>`})}
        <span class="web-spider ${r?"home":""}" aria-hidden="true">🕷️</span>
      </div>
      <div class="web-cards" role="group" aria-label="Cards">
        ${e.cards.map(o=>l`<button
              ${re(e.web.includes(o),"card")}
              class="web-card ${e.held===o?"held":""}"
              data-act="fact"
              data-arg="${o}"
              data-drag="${o}"
              aria-pressed="${e.held===o?"true":"false"}"
              ${r?"disabled":""}
            >
              ${u(S(cc(o),"sm"))}<span>${Be(o)}</span> ${he(e.web.includes(o))}
            </button>`)}
      </div>
    </div>`},act:{fact(e,t,a){if(!(!e.cards.includes(a)||e.web.includes(a)))return e.held=e.held===a?null:a,"say"},thread(e,t,a){a=+a;let r=e.spokes[a];if(!r||e.web[a])return;if(!e.held)return t.sayNow="First pick a card.","step";let o=e.held;e.held=null;let i=qa(e.id,r);if(o!==i){t.wrongId=a;let s=e.spokes.findIndex(n=>qa(e.id,n)===o);return t.wrongSay=s>=0?`“${Be(o)}” is true, but it goes on the thread “${Yr[e.spokes[s]].label}”.`:r==="sound"?`“${e.id}” starts with “${e.id[0]}”, not ${Be(o)}.`:r==="group"?`${ks(qr(e.id))} is not ${Be(o)}.`:r==="where"?`You do not usually find ${qr(e.id)} ${Be(o)}.`:r==="does"?`Can you ${Be(o).replace(/ it$/,"")} ${qr(e.id)}? Not really!`:`${ks(qr(e.id))} does not have ${Be(o)}.`,"wrong"}return e.web[a]=o,e.web.every(Boolean)?(t.sayNow=Nu(e),"right"):"step"}},drop(e,t,a,r){if(!(!/^t\d$/.test(r)||!e.cards.includes(a)))return e.held=a,this.act.thread(e,t,r.slice(1))},linger:()=>900,praise:()=>"The web is finished: you know a lot about that word!"};function pc(e,t){return-Math.PI/2+e/t*Math.PI*2+(t===2?Math.PI/2:0)}function Nu(e){let t=e.id;return e.spokes.map(a=>{let r=qa(t,a);return a==="group"?`${ks(qr(t))} is ${Be(r)}.`:a==="where"?`You find it ${Be(r)}.`:a==="does"?`You can ${Be(r)}.`:a==="has"?`It has ${Be(r)}.`:`“${t}” starts with “${t[0]}”.`}).join(" ")}var Cu="#2e3a3f",Ve={top:{name:"top shelf",say:"on the top shelf",opp:"bottom"},bottom:{name:"bottom shelf",say:"on the bottom shelf",opp:"top"},box:{name:"toy box",say:"in the toy box",opp:"mat"},mat:{name:"mat",say:"on the mat",opp:"box"}},at={ball:{pic:"ball",name:"ball"},car:{pic:"toy-car",name:"car"},teddy:{pic:"teddy-bear",name:"teddy"},duck:{pic:"duck",name:"duck"}},uc={green:{say:"Green: do it.",fill:"#2fa84f",ink:"#1d6b34"},red:{say:"Red: stop! Keep still.",fill:"#d94b4b",ink:"#a8262a"},purple:{say:"Purple: do the opposite!",fill:"#8e5bd1",ink:"#6a35b0"}},Vr=(e,t)=>t==="red"?null:t==="purple"?Ve[e.spot].opp:e.spot;function Hu(e,t,a){let r=a?4:[5,6,7][e],o=e===2?t.shuffle(["green","green","red","red","purple","purple","purple"]).slice(0,r):t.shuffle(["green","green","green","red","red","green"]).slice(0,r),i=o.findIndex(h=>h!=="red");i>0&&o.unshift(...o.splice(i,1));let s={ball:"mat",car:"box",teddy:"top",duck:"bottom"},n=Object.keys(at).slice(0,e===0?3:4),d={...s};return{asks:o.map(h=>{let c=t.pick(n),f=Object.keys(Ve).filter($=>Vr({spot:$},h)!==d[c]),g=t.pick(f),m=Vr({spot:g},h);return m&&(d[c]=m),{toy:c,spot:g,light:h}}),at:Object.fromEntries(n.map(h=>[h,s[h]]))}}var Pu=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="20" y="4" width="24" height="56" rx="8" fill="#3d4a50" stroke="${Cu}" stroke-width="3"/><circle cx="32" cy="16" r="7" fill="#d94b4b"/><circle cx="32" cy="32" r="7" fill="#8e5bd1"/><circle cx="32" cy="48" r="7" fill="#2fa84f"/></svg>`,mc={id:"lights",icon:Pu,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*83+String(s).length),d=H(t.child),p=Hu(d,n,t.child.calm);return{target:s,step:d,asks:p.asks,at:p.at,now:0,held:null}},say(e){let t=e.asks[e.now];return t?e.held?`Where does the ${at[e.held].name} go?`:`Teddy says: “Put the ${at[t.toy].name} ${Ve[t.spot].say}.” Look at the light!`:""},model(e){let t=e.asks[e.now];if(!t)return"";let a=Vr(t,t.light);return a?t.light==="purple"?`Purple means the opposite: not ${Ve[t.spot].say} but ${Ve[a].say}.`:`Green means do it: put the ${at[t.toy].name} ${Ve[a].say}.`:"The light is red: tap “Stay still” and move nothing."},cue(e){let t=e.asks[e.now];if(!t)return"";let a=Vr(t,t.light);return a?e.held===t.toy?`[data-act="spot"][data-arg="${a}"]`:`[data-act="toy"][data-arg="${t.toy}"]`:'[data-act="still"]'},view(e,t){let a=e.asks[e.now]||e.asks[e.asks.length-1],r=e.now>=e.asks.length,o=n=>Object.keys(e.at).filter(d=>e.at[d]===n),i=n=>l`<button
        class="lt-toy ${e.held===n?"held":""}"
        data-act="toy"
        data-arg="${n}"
        data-drag="${n}"
        aria-pressed="${e.held===n?"true":"false"}"
        aria-label="${at[n].name}, ${Ve[e.at[n]].say}"
        ${r?"disabled":""}
      >
        ${u(S(at[n].pic,"lt-pic"))}<span>${at[n].name}</span>
      </button>`,s=(n,d="")=>l`<div
        class="lt-spot lt-${n} ${t.wrongId===n?"nope":""} ${e.held?"ready":""}"
        data-drop="s-${n}"
      >
        <button
          class="lt-target"
          data-act="spot"
          data-arg="${n}"
          aria-label="${Ve[n].name}"
          ${r?"disabled":""}
        ></button>
        <span class="lt-toys">${o(n).map(i)}</span>
        ${u(d)}
        <small aria-hidden="true">${Ve[n].name}</small>
      </div>`;return l`<div class="lt ${r?"done":""}">
      <div class="lt-ask">
        <div
          class="lt-light ${a.light} ${t.wrongId==="still"?"nope":""}"
          role="img"
          aria-label="The light is ${a.light}"
        >
          ${["red","purple","green"].filter(n=>e.step===2||n!=="purple").map(n=>u(`<i class="${n} ${a.light===n&&!r?"on":""}"></i>`))}
        </div>
        <p class="lt-says">
          ${u(S("teddy-bear","sm"))}<span
            >“Put the ${at[a.toy].name} ${Ve[a.spot].say}.”<br /><b style="color:${uc[a.light].ink}"
              >${uc[a.light].say}</b
            ></span
          >
        </p>
        <button
          class="lt-still ${t.wrongId==="still"?"nope":""}"
          data-act="still"
          ${r?"disabled":""}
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
    </div>`},act:{toy(e,t,a){if(!(!at[a]||!e.at[a]||e.now>=e.asks.length))return e.held=e.held===a?null:a,"say"},spot(e,t,a){let r=e.asks[e.now];if(!r||!Ve[a])return;if(!e.held)return t.sayNow="First pick a toy.","step";let o=e.held;e.held=null;let i=Vr(r,r.light);return i?o!==r.toy?(t.wrongId=a,t.wrongSay=`Teddy asked for the ${at[r.toy].name}, not the ${at[o].name}.`,"wrong"):a!==i?(t.wrongId=a,t.wrongSay=r.light==="purple"?`The light is purple: do the opposite. Not ${Ve[r.spot].say}, but ${Ve[i].say}.`:`Teddy said ${Ve[r.spot].say}.`,"wrong"):(e.at[o]=a,gc(e,t,r.light==="purple"?"The opposite, yes!":"Done!")):(t.wrongId="still",t.wrongSay="Stop! The light is red: red means keep still. The toy stays where it was.","wrong")},still(e,t){let a=e.asks[e.now];if(a)return e.held=null,a.light!=="red"?(t.wrongId="still",t.wrongSay=a.light==="green"?"The light is green: green means go. Move the toy.":"Purple means do the opposite: move the toy.","wrong"):gc(e,t,"You stopped. Red means stop!")}},drop(e,t,a,r){if(!(!at[a]||!/^s-/.test(r)))return e.held=a,this.act.spot(e,t,r.slice(2))},linger:()=>600,doneSay:()=>"All tidy! You checked the light before every move.",praise:()=>"You checked the light every time before you moved."};function gc(e,t,a){if(e.now++,e.now>=e.asks.length)return t.sayNow=`${a} All tidy!`,"right";let r=e.asks[e.now];return t.sayNow=`${a} New light: ${r.light}.`,"step"}var E="#2b2118",Fe={red:"#e0483b",blue:"#3f86d6",yellow:"#f4c430",green:"#4f9e3a"},Ou=Object.keys(Fe),At=60,It=34,Fo=8,Zo=3,Vo=4;function Ss(e,t,a){let r=a-It,o=Fe[e],i=e==="blue"?`<path d="M${t+6} ${r+It/2}H${t+At-6}" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`:e==="green"?`<circle cx="${t+At/3}" cy="${r+It/2}" r="3.5" fill="#fff" opacity=".8"/><circle cx="${t+2*At/3}" cy="${r+It/2}" r="3.5" fill="#fff" opacity=".8"/>`:"";return`<g class="bb-block"><rect x="${t+10}" y="${r-6}" width="12" height="8" rx="2" fill="${o}" stroke="${E}" stroke-width="2"/><rect x="${t+At-22}" y="${r-6}" width="12" height="8" rx="2" fill="${o}" stroke="${E}" stroke-width="2"/><rect x="${t}" y="${r}" width="${At}" height="${It}" rx="4" fill="${o}" stroke="${E}" stroke-width="2.5"/>${i}</g>`}var Go=(e,t,a)=>e.map((r,o)=>Ss(r,t,a-o*It)).join(""),pa=e=>e.filter(t=>t.length),$s=(e,t)=>JSON.stringify(pa(e))===JSON.stringify(pa(t));function bc(e,t="bb-model"){let a=pa(e),r=Math.max(2,...a.map(n=>n.length)),o=a.length*At+(a.length-1)*Fo+40,i=r*It+18,s=a.map((n,d)=>Go(n,20+d*(At+Fo),i)).join("");return`<svg viewBox="0 0 ${o} ${i+14}" class="${t}" aria-hidden="true"><rect x="4" y="${i}" width="${o-8}" height="10" rx="3" fill="#c8935a" stroke="${E}" stroke-width="2.5"/>${s}</svg>`}function Wu(e){return pa(e).map(t=>t.length===1?t[0]:[...t].reverse().join(" on top of ")).join(", next to ")}function vs(e,t,a){let r=t.length;if(r<2||e==="tower")return[t];if(e==="row"&&r<=Zo)return t.map(s=>[s]);let o=r===2?a.next()<.5?[2]:[1,1]:r===3?a.pick([[2,1],[1,2]]):a.pick([[2,2],[3,1],[1,3],[2,1,1],[1,2,1],[1,1,2]]),i=0;return o.map(s=>t.slice(i,i+=s))}var Ee=(e,t="0 0 64 64",a="bb-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,wc=Ee(`<rect x="6" y="112" width="148" height="10" rx="3" fill="#c8935a" stroke="${E}" stroke-width="2.5"/>${Go(["red","blue"],50,112)}<path d="M4 76Q18 44 44 26M156 76Q142 44 116 26" stroke="#5b7fbf" stroke-width="14" stroke-linecap="round" fill="none"/>${Ss("yellow",50,32)}<rect x="38" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${E}" stroke-width="2.5"/><rect x="105" y="10" width="17" height="28" rx="7" fill="#f2c7a5" stroke="${E}" stroke-width="2.5"/><path d="M49 18H55M49 25H55M49 32H55M111 18H105M111 25H105M111 32H105" stroke="${E}" stroke-width="2" stroke-linecap="round"/>`,"0 -12 160 136","bb-pic bb-hands"),Bu=e=>{let t=pa(e),a=t.length*At+(t.length-1)*Fo,r=14+a+22;return Ee(`<rect x="4" y="112" width="${r+34}" height="10" rx="3" fill="#c8935a" stroke="${E}" stroke-width="2.5"/><g transform="translate(14 0)">${t.map((o,i)=>Go(o,i*(At+Fo),112)).join("")}</g><path d="M${r} 112V26L${r+14} 18V104Z" fill="#7a5fb0" stroke="${E}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${r+14} 18L${r+26} 22V108L${r+14} 104Z" fill="#efe6cf" stroke="${E}" stroke-width="2.5" stroke-linejoin="round"/>`,`0 0 ${r+42} 128`,"bb-pic bb-barrier")},Eu=Ee(`<path d="M8 12H56Q60 12 60 16V40Q60 44 56 44H26L14 56V44H8Q4 44 4 40V16Q4 12 8 12Z" fill="#fff" stroke="${E}" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="28" r="4" fill="${E}"/><circle cx="32" cy="28" r="4" fill="${E}"/><circle cx="44" cy="28" r="4" fill="${E}"/>`),Ru=Ee(`<circle cx="32" cy="32" r="26" fill="#f2c7a5" stroke="${E}" stroke-width="2.5"/><path d="M18 30Q23 35 28 30M36 30Q41 35 46 30" fill="none" stroke="${E}" stroke-width="2.8" stroke-linecap="round"/><path d="M24 44Q32 48 40 44" fill="none" stroke="${E}" stroke-width="2.5" stroke-linecap="round"/>`),Qu=Ee(`<circle cx="32" cy="32" r="27" fill="#4f7fd1" stroke="${E}" stroke-width="2.5"/><path d="M24 18L44 32L24 46Z" fill="#fff" stroke="${E}" stroke-width="2" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Du=Ee(`<rect x="20" y="6" width="24" height="44" rx="5" fill="#fff" stroke="${E}" stroke-width="3"/><rect x="25" y="14" width="14" height="10" fill="${Fe.red}"/><rect x="25" y="24" width="14" height="10" fill="${Fe.blue}"/><path d="M8 40Q8 58 32 58Q50 58 54 46M48 52L54 46L58 53" fill="none" stroke="${E}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Yu=Ee(`<path d="M6 32Q32 8 58 32Q32 56 6 32Z" fill="#fff" stroke="${E}" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="32" r="8" fill="${E}"/><path d="M10 54L54 10" stroke="#d1453b" stroke-width="5" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),qu=Ee(`<rect x="6" y="6" width="52" height="52" rx="10" fill="#e3f2dc" stroke="${E}" stroke-width="2.5"/><path d="M16 33L28 45L49 20" fill="none" stroke="#3d8a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),$c=Ee('<path d="M12 24H46M38 14L48 24L38 34" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 42H18M26 32L16 42L26 52" fill="none" stroke="#c4613f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',"0 0 64 64","bb-btn-pic"),Vu=Ee(`<path d="M10 40L34 16L50 32L30 52H18Z" fill="#f3b6c6" stroke="${E}" stroke-width="3" stroke-linejoin="round"/><path d="M22 28L38 44M30 52H54" stroke="${E}" stroke-width="3" stroke-linecap="round"/>`,"0 0 64 64","bb-btn-pic"),Fu=Ee(`<rect x="4" y="30" width="22" height="16" rx="2" fill="${Fe.red}" stroke="${E}" stroke-width="2.5"/><rect x="4" y="46" width="22" height="16" rx="2" fill="${Fe.blue}" stroke="${E}" stroke-width="2.5"/><rect x="38" y="30" width="22" height="16" rx="2" fill="${Fe.red}" stroke="${E}" stroke-width="2.5"/><rect x="38" y="46" width="22" height="16" rx="2" fill="${Fe.blue}" stroke="${E}" stroke-width="2.5"/><path d="M26 16H38M30 10L24 16L30 22M34 10L40 16L34 22" fill="none" stroke="${E}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,"0 0 64 64","bb-btn-pic"),Zu={"on top":Ee(`<rect x="4" y="60" width="56" height="3" fill="${E}"/><rect x="16" y="40" width="32" height="20" rx="3" fill="#c9ced6" stroke="${E}" stroke-width="2.5"/><rect x="16" y="20" width="32" height="20" rx="3" fill="#fff" stroke="${E}" stroke-width="2.5"/><path d="M32 4V14M27 9L32 14L37 9" fill="none" stroke="${E}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),"next to":Ee(`<rect x="2" y="56" width="60" height="3" fill="${E}"/><rect x="4" y="34" width="26" height="22" rx="3" fill="#c9ced6" stroke="${E}" stroke-width="2.5"/><rect x="34" y="34" width="26" height="22" rx="3" fill="#fff" stroke="${E}" stroke-width="2.5"/><path d="M20 20H44M38 14L44 20L38 26" fill="none" stroke="${E}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),yes:Ee('<path d="M12 33L26 47L52 18" fill="none" stroke="#3d8a3a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),"change it":$c.replace("bb-btn-pic","bb-pic")},vc=e=>Ee(Ss(e,2,58).replace(/<g class="bb-block">/,"<g>"),"0 0 64 64"),xc=e=>Fe[e]?vc(e):Zu[e],yc=["card1","tell","compare","card2","look","card3","build"],Ts=e=>e.colours.filter(t=>!e.built.some(a=>a.includes(t)));function kc(e){for(let t=0;t<Zo;t++){let a=e.second[t]||[];if(e.built[t].some((o,i)=>a[i]!==o))return{take:t}}for(let t=0;t<Zo;t++){let a=e.second[t]||[],r=e.built[t];if(r.length<a.length){let o=a[r.length];return e.picked===o?{put:t}:{pick:o}}}return null}var Tc={id:"barrier",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="2" y="54" width="60" height="6" rx="2" fill="#c8935a" stroke="${E}" stroke-width="2.5"/><rect x="6" y="38" width="18" height="16" rx="2" fill="${Fe.red}" stroke="${E}" stroke-width="2.5"/><rect x="6" y="22" width="18" height="16" rx="2" fill="${Fe.blue}" stroke="${E}" stroke-width="2.5"/><path d="M30 54V14L36 10V50Z" fill="#7a5fb0" stroke="${E}" stroke-width="2.5" stroke-linejoin="round"/><rect x="40" y="38" width="18" height="16" rx="2" fill="${Fe.red}" stroke="${E}" stroke-width="2.5"/><rect x="40" y="22" width="18" height="16" rx="2" fill="${Fe.blue}" stroke="${E}" stroke-width="2.5"/></svg>`,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=x(o+r*37),d=le(t.child),p=t.child.calm||d==="3-5"?2:d==="8-12"&&r>0?4:3,h=n.shuffle(Ou).slice(0,p),c=vs(s,h,n),f=c;for(let g=0;g<12&&$s(f,c);g++)f=vs(g<6?s:n.pick(["tower","row","mixed"]),n.shuffle(h),n);return $s(f,c)&&(f=vs(s==="tower"?"row":"tower",[...h].reverse(),n)),{kind:s,colours:h,first:c,second:pa(f),phase:"card1",said:[],retell:0,built:Array.from({length:Zo},()=>[]),picked:null,checked:!1}},say(e){switch(e.phase){case"card1":return"Your turn to tell me! You will see some blocks. Tell your grown-up how to build them.";case"tell":return e.retell?"What is different? Tell me what to change.":"Tell your grown-up how to build it: point, sign, say it or use the board.";case"compare":return"Turn the phone round. Is the grown-up’s building the same as the picture?";case"card2":return"My turn to tell you. Look away while the grown-up looks at the picture.";case"look":return"Grown-up: build this with your blocks behind the barrier, then hide the picture.";case"card3":return"Your turn to build! Listen to your grown-up and build it here.";default:return e.checked?"Not the same yet. Talk about what is different, then change it.":"Listen and build. Tap a block, then tap where it goes. Then compare."}},doneSay:()=>"Same! You told me, I built it. I told you, you built it.",donePic:e=>bc(e.second,"bb-done-pic"),model(e){switch(e.phase){case"card1":case"card2":case"card3":return"When you are both ready, tap Ready.";case"tell":return`Start with the bottom block: “${pa(e.first)[0][0]}”. Then say what goes on top or next to it.`;case"compare":return"Look at both. If they match, tap Same. If not, tap Not yet and talk about it.";case"look":return"Grown-up: build it, then tap Hide it.";default:{let t=kc(e);return t?t.take!==void 0?"Tap the top block to take it off.":t.pick?`Find the ${t.pick} block.`:"Now tap where it goes.":"Tap Compare."}}},cue(e){switch(e.phase){case"card1":case"card2":case"card3":return'[data-act="bbReady"]';case"tell":return'[data-act="bbReveal"]';case"compare":return'[data-act="bbSame"]';case"look":return'[data-act="bbHide"]';default:{let t=kc(e);return t?t.pick?`[data-act="bbPick"][data-arg="${t.pick}"]`:`[data-act="bbPut"][data-arg="${t.take??t.put}"]`:'[data-act="bbCheck"]'}}},focus(e){return/^card/.test(e.phase)?'[data-act="bbReady"]':e.phase==="tell"?'[data-act="bbSay"]':e.phase==="compare"?'[data-act="bbSame"]':e.phase==="look"?'[data-act="bbHide"]':e.picked?'[data-act="bbPut"]':Ts(e).length?'[data-act="bbPick"]':'[data-act="bbCheck"]'},view(e,t){let a=l`<button class="bb-ready" data-act="bbReady">${u(Qu)} Ready</button>`,r=(n,d,p,h,c)=>l`<div class="bb bb-card-wrap">
        <div class="bb-card" role="group" aria-label="${n}">
          <p class="bb-card-title">${n}</p>
          <div class="bb-card-pic">${u(d)}</div>
          <p class="bb-card-who">${u(h)}<span>${p}</span></p>
          ${c?l`<p class="bb-card-note">${c}</p>`:""} ${a}
        </div>
      </div>`;if(e.phase==="card1")return r("Your turn to tell me",Bu(e.first),"My turn to build",wc,"Grown-up: sit behind a book or box lid with the same blocks.");if(e.phase==="card2")return r("My turn to tell you",Ru,"Look away until the next card","","Grown-up: the next screen is for you.");if(e.phase==="card3")return r("Your turn to build",wc,"My turn to tell you",Eu,"Grown-up: look at your blocks and tell. Keep them behind the barrier.");let o=(n,d)=>l`<div class="bb-model-box" role="img" aria-label="${d}: ${Wu(n)}">
        ${u(bc(n))}
      </div>`;if(e.phase==="tell"){let n=[...e.colours,"on top","next to","yes","change it"];return l`<div class="bb bb-tell">
        ${o(e.first,"Your blocks")}
        <div class="bb-board" role="group" aria-label="Talking board">
          ${n.map(d=>l`<button class="bb-word ${Fe[d]?"is-colour":""}" data-act="bbSay" data-arg="${d}">
                ${u(xc(d))}<span>${d}</span>
              </button>`)}
        </div>
        <div class="bb-strip" role="group" aria-label="What you said">
          ${e.said.length?e.said.map(d=>l`<span class="bb-said">${u(xc(d))}<span>${d}</span></span>`):l`<span class="bb-strip-empty">Your words show here</span>`}
          ${e.said.length?l`<button class="bb-clear" data-act="bbClear" aria-label="Clear the words">
                ${u(Vu)}<span>Clear</span>
              </button>`:""}
        </div>
        <button class="bb-go" data-act="bbReveal">${u(Du)} Built it? Show the grown-up</button>
      </div>`}if(e.phase==="compare")return l`<div class="bb bb-compare">
        ${o(e.first,"The picture")}
        <p class="bb-note">Grown-up: put your building next to the picture.</p>
        <div class="bb-pair" role="group" aria-label="Is it the same?">
          <button class="bb-same" data-act="bbSame">${u(qu)} Same</button>
          <button class="bb-diff" data-act="bbDiff">${u($c)} Not yet</button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="bb bb-look">
        ${o(e.second,"Grown-up’s blocks")}
        <p class="bb-note">Grown-up: build this with your blocks, behind the barrier.</p>
        <button class="bb-go" data-act="bbHide">${u(Yu)} Hide it</button>
      </div>`;let i=Ts(e),s=n=>{let d=e.built[n],p=["Left","Middle","Right"][n],h=d.length?`${p} place: ${[...d].reverse().join(" on top of ")}.`:`${p} place: empty.`;return e.picked?`${h} Put the ${e.picked} block here.`:d.length?`${h} Take the ${d[d.length-1]} block off.`:h};return l`<div class="bb bb-build ${e.checked?"checked":""}">
      <div class="bb-tray" data-drop="tray" role="group" aria-label="Your blocks">
        ${(i.length?e.colours:[]).map(n=>l`<button
              ${re(!i.includes(n),"gap")}
              class="bb-piece ${e.picked===n?"on":""}"
              data-act="bbPick"
              data-arg="${n}"
              data-drag="b:${n}"
              aria-pressed="${e.picked===n}"
              aria-label="${n} block"
            >
              ${u(vc(n))}
            </button>`)}
        ${i.length?"":l`<span class="bb-tray-empty">All your blocks are on the table</span>`}
      </div>
      <div class="bb-table-row">
        <div class="bb-table" role="group" aria-label="Your building">
          ${e.built.map((n,d)=>l`<button
                class="bb-col ${t.wrongId==="c"+d?"nope":""}"
                data-act="bbPut"
                data-arg="${d}"
                data-drop="c${d}"
                ${n.length?l`data-drag="t${d}"`:""}
                aria-label="${s(d)}"
              >
                ${u(`<svg viewBox="0 0 76 ${Vo*It+30}" aria-hidden="true">${Go(n,8,Vo*It+18)}</svg>`)}
              </button>`)}
        </div>
        ${e.checked?l`<div class="bb-reveal">
              <b>Grown-up’s blocks</b>
              ${o(e.second,"Grown-up’s blocks")}
            </div>`:""}
      </div>
      <button class="bb-go" data-act="bbCheck">${u(Fu)} Compare</button>
    </div>`},undo(e,t){if(t.done||e.phase!=="build")return null;if(e.picked)return["bbPick",e.picked];let a=(e.moves||[]).filter(r=>{var o;return(o=e.built[r])==null?void 0:o.length}).at(-1);return a===void 0?null:["bbPut",String(a)]},act:{bbReady(e,t){if(!(t.done||!/^card/.test(e.phase)))return e.phase=yc[yc.indexOf(e.phase)+1],"say"},bbSay(e,t,a){if(!(t.done||e.phase!=="tell"))return e.said=[...e.said,a].slice(-8),t.sayNow=a,"step"},bbClear(e,t){if(!(t.done||e.phase!=="tell"))return e.said=[],"step"},bbReveal(e,t){if(!(t.done||e.phase!=="tell"))return e.phase="compare","say"},bbSame(e,t){if(!(t.done||e.phase!=="compare"))return e.phase="card2","say"},bbDiff(e,t){if(!(t.done||e.phase!=="compare"))return e.retell++,e.said=[],e.phase="tell","say"},bbHide(e,t){if(!(t.done||e.phase!=="look"))return e.phase="card3","say"},bbPick(e,t,a){if(!(t.done||e.phase!=="build"||!Ts(e).includes(a)))return e.picked=e.picked===a?null:a,"step"},bbPut(e,t,a){if(t.done||e.phase!=="build")return;let r=e.built[+a];if(r){if(e.picked)return r.length>=Vo?(t.sayNow="That tower is tall enough. Try another place.","step"):(r.push(e.picked),e.moves=[...e.moves||[],+a],e.picked=null,"step");if(r.length){r.pop();let o=(e.moves||[]).lastIndexOf(+a);return o>=0&&e.moves.splice(o,1),"step"}return t.sayNow="Tap a block first, then tap here.","step"}},bbCheck(e,t){if(!(t.done||e.phase!=="build"))return $s(e.built,e.second)?"right":(e.checked=!0,"say")}},drop(e,t,a,r){if(!(t.done||e.phase!=="build")){if(a.startsWith("b:")&&/^c\d$/.test(r))return e.picked=a.slice(2),this.act.bbPut(e,t,r.slice(1));if(/^t\d$/.test(a)){let o=e.built[+a.slice(1)];if(!(o!=null&&o.length))return;if(r==="tray")return o.pop(),e.picked=null,"step";if(/^c\d$/.test(r)&&r.slice(1)!==a.slice(1)){let i=e.built[+r.slice(1)];return i.length>=Vo?void 0:(i.push(o.pop()),"step")}}}},praise:()=>"Same! You listened and built it."};var Q="#2b2118",Ko=(e,t="0 0 64 64",a="ms-pic")=>`<svg viewBox="${t}" class="${a}" aria-hidden="true">${e}</svg>`,_o={brush:`<path d="M14 58L40 22" stroke="#c4874f" stroke-width="7" stroke-linecap="round"/><path d="M38 25L44 17" stroke="#9aa3ad" stroke-width="9"/><path d="M42 19Q48 6 56 4Q56 14 46 22Z" fill="#e0483b" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/>`,sponge:`<rect x="10" y="30" width="44" height="28" rx="7" fill="#f6d55c" stroke="${Q}" stroke-width="3"/><circle cx="22" cy="40" r="3" fill="#d9b43a"/><circle cx="36" cy="48" r="3.5" fill="#d9b43a"/><circle cx="44" cy="38" r="2.5" fill="#d9b43a"/><circle cx="18" cy="51" r="2" fill="#d9b43a"/>`,can:`<path d="M14 30H42V58H14Z" fill="#4f9e3a" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><path d="M42 40L58 24" stroke="#4f9e3a" stroke-width="6" stroke-linecap="round"/><path d="M54 20L62 28" stroke="${Q}" stroke-width="3" stroke-linecap="round"/><path d="M18 30Q28 14 38 30" fill="none" stroke="${Q}" stroke-width="3"/>`,cup:`<path d="M18 30H44L41 58H21Z" fill="#fff" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><path d="M44 36Q54 38 50 48Q48 52 42 52" fill="none" stroke="${Q}" stroke-width="3"/><path d="M20 38H42" stroke="#7cc4e8" stroke-width="4"/>`},Uo=(e,t="ms-pic")=>Ko(_o[e],"0 0 64 64",t),ct={paint:{name:"Painting",missing:"brush",other:"sponge",missingWord:"the brush",otherWord:"the sponge",problem:"Time to paint! But the brush is missing.",ask:"Brush, please",use:"Use the sponge",doing:"paint",parts:[{id:"sun",word:"the sun",colour:"#f4c430"},{id:"house",word:"the house",colour:"#e0483b"},{id:"tree",word:"the tree",colour:"#4f9e3a"}],done:{ask:"You asked for the brush. Look at your brush strokes!",other:"You found another way. Look at your sponge prints!",help:"You asked for help, we found the brush together, and you painted it!",finish:"You said you are finished. That is fine: Teddy puts the paints away."}},water:{name:"Watering the plants",missing:"can",other:"cup",missingWord:"the watering can",otherWord:"a cup",problem:"Time to water the plants! But the watering can is missing.",ask:"Watering can, please",use:"Use a cup",doing:"water",parts:[{id:"red",word:"the first plant",colour:"#e0483b"},{id:"yellow",word:"the middle plant",colour:"#f4c430"},{id:"purple",word:"the last plant",colour:"#9061c2"}],done:{ask:"You asked for the watering can. The plants have flowers!",other:"You found another way: a cup works too. The plants have flowers!",help:"You asked for help, we found the watering can together, and the plants have flowers!",finish:"You said you are finished. That is fine: the plants can wait for later."}}},ha={table:{word:"Under the table",pic:`<rect x="6" y="18" width="52" height="7" rx="2" fill="#b8865a" stroke="${Q}" stroke-width="2.5"/><path d="M12 25V58M52 25V58" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/><path d="M20 58H44" stroke="${Q}" stroke-width="2" stroke-dasharray="3 3"/>`},box:{word:"In the box",pic:`<path d="M8 26H56V58H8Z" fill="#d79a55" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><path d="M8 26L16 14H48L56 26" fill="#e7b277" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/>`},curtain:{word:"Behind the curtain",pic:`<path d="M8 6H56" stroke="${Q}" stroke-width="3" stroke-linecap="round"/><path d="M10 6Q14 32 8 58H30Q26 32 30 6Z" fill="#7a5fb0" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M34 6Q38 32 34 58H56Q50 32 54 6Z" fill="#7a5fb0" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/>`}};function Sc(e,t,a){let r=t.colour;if(e==="paint"){let p={sun:`<circle cx="50" cy="52" r="30" fill="${a?r+"55":"#fff"}" stroke="${Q}" stroke-width="3"/><path d="M50 8V16M50 88V96M6 52H14M86 52H94M19 21L25 27M75 77L81 83M81 21L75 27M25 77L19 83" stroke="${Q}" stroke-width="3" stroke-linecap="round"/>`,house:`<path d="M24 50H76V90H24Z" fill="${a?r+"55":"#fff"}" stroke="${Q}" stroke-width="3"/><path d="M18 50L50 18L82 50Z" fill="${a?r+"55":"#fff"}" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><rect x="44" y="68" width="12" height="22" fill="#fff" stroke="${Q}" stroke-width="2.5"/>`,tree:`<rect x="44" y="62" width="12" height="30" fill="${a?"#8a5a2b55":"#fff"}" stroke="${Q}" stroke-width="3"/><circle cx="50" cy="40" r="26" fill="${a?r+"55":"#fff"}" stroke="${Q}" stroke-width="3"/>`}[t.id],h={sun:"M30 42Q50 30 70 42M26 54Q50 42 74 54M30 66Q50 56 70 66",house:"M30 58H70M30 70H42M58 70H70M30 82H42M58 82H70M34 44L50 28L66 44",tree:"M32 32Q50 22 68 32M28 44Q50 34 72 44M34 56Q50 48 66 56"}[t.id],c={sun:[[40,42],[60,42],[50,56],[38,62],[62,62]],house:[[34,60],[66,60],[34,78],[66,78],[50,38]],tree:[[38,32],[60,30],[50,44],[36,50],[64,50]]}[t.id],f=a==="brush"?`<path d="${h}" fill="none" stroke="${r}" stroke-width="7" stroke-linecap="round"/>`:a==="sponge"?c.map(([g,m])=>`<rect x="${g-7}" y="${m-6}" width="14" height="12" rx="3" fill="${r}"/><circle cx="${g-2}" cy="${m-1}" r="1.6" fill="#fff" opacity=".7"/><circle cx="${g+3}" cy="${m+2}" r="1.4" fill="#fff" opacity=".7"/>`).join(""):"";return Ko(p+f,"0 0 100 100","ms-part-art")}let o=`<path d="M28 70H72L66 96H34Z" fill="#c4613f" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><path d="M28 70H72" stroke="${Q}" stroke-width="3"/><ellipse cx="50" cy="71" rx="20" ry="3" fill="${a?"#3e2a1a":"#7a5236"}"/>`,i=`<path d="M50 70V58" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q40 54 38 60Q44 64 50 62ZM50 60Q60 52 62 58Q56 62 50 60Z" fill="#79b84a" stroke="${Q}" stroke-width="1.5"/>`,s=[0,72,144,216,288].map(p=>{let h=p*Math.PI/180;return`<circle cx="${(50+9*Math.sin(h)).toFixed(1)}" cy="${(26-9*Math.cos(h)).toFixed(1)}" r="7" fill="${t.colour}" stroke="${Q}" stroke-width="1.5"/>`}).join(""),n=`<path d="M50 70V30" stroke="#4f9e3a" stroke-width="4" stroke-linecap="round"/><path d="M50 56Q38 46 34 54Q42 60 50 56ZM50 48Q62 38 66 46Q58 52 50 48Z" fill="#79b84a" stroke="${Q}" stroke-width="1.5"/>${s}<circle cx="50" cy="26" r="5" fill="#f6d55c" stroke="${Q}" stroke-width="1.5"/>`,d=a==="can"?'<path d="M84 8Q70 30 62 68M90 12Q78 34 68 68" fill="none" stroke="#7cc4e8" stroke-width="3" stroke-linecap="round" opacity=".9"/>':a==="cup"?'<path d="M58 54Q60 58 58 60Q56 58 58 54ZM66 48Q68 52 66 54Q64 52 66 48ZM62 62Q64 66 62 68Q60 66 62 62Z" fill="#7cc4e8"/><path d="M54 68Q60 64 66 68" fill="none" stroke="#7cc4e8" stroke-width="2.5"/>':"";return Ko(o+(a?n:i)+d,"0 0 100 100","ms-part-art")}function Gu(e){let t=ct[e.scene],a=be({mood:e.how?"happy":"ok"}).replace('<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"','<svg x="300" y="73" width="94" height="134" viewBox="0 0 140 200"'),r=132,o=`<rect x="20" y="${r}" width="230" height="12" rx="4" fill="#b8865a" stroke="${Q}" stroke-width="3"/><path d="M34 144V206M236 144V206" stroke="#8f6a43" stroke-width="10" stroke-linecap="round"/>`,i=(p,h,c=44,f=!1)=>`<svg x="${h}" y="${r-c*58/64}" width="${c}" height="${c}" viewBox="0 0 64 64"${f?' opacity=".8"':""}>${f?_o[p].replace(/stroke="#2b2118"/g,'stroke="#2b2118" stroke-dasharray="4 3"').replace(/fill="[^"]+"/g,'fill="none"'):_o[p]}</svg>`,s;if(e.scene==="paint"){let p=["#f4c430","#e0483b","#4f9e3a"].map((c,f)=>`<path d="M${48+f*30} ${r-18}H${70+f*30}L${68+f*30} ${r}H${50+f*30}Z" fill="#fff" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="${59+f*30}" cy="${r-18}" rx="11" ry="3" fill="${c}" stroke="${Q}" stroke-width="2"/>`).join(""),h=`<path d="M154 ${r-34}H180V${r}H154Z" fill="#dff0f7" stroke="${Q}" stroke-width="2.5"/>`;s=`<rect x="56" y="14" width="130" height="92" fill="#fff" stroke="${Q}" stroke-width="3"/><circle cx="62" cy="20" r="3" fill="#d1453b"/><circle cx="180" cy="20" r="3" fill="#d1453b"/>${p}${h}${e.tool?"":`<svg x="148" y="${r-70}" width="40" height="40" viewBox="0 0 64 64" opacity=".6">${_o.brush.replace(/fill="[^"]+"/g,'fill="none"').replace(/stroke="(#[0-9a-f]+)"/g,'stroke="$1" stroke-dasharray="4 3"')}</svg>`}${e.tool==="sponge"?"":i("sponge",196,46)}`}else{let p=ct.water.parts.map((h,c)=>`<svg x="${30+c*46}" y="${r-59.5}" width="62" height="62" viewBox="0 0 100 100">${Sc("water",h,null).replace(/^<svg[^>]*>|<\/svg>$/g,"")}</svg>`).join("");s=`<path d="M108 34V46Q108 54 116 54" fill="none" stroke="${Q}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="32" r="3" fill="${Q}"/>${e.tool?"":i("can",94,50,!0).replace(/ y="[^"]+"/,' y="46"')}${p}${e.tool==="cup"?"":i("cup",196,40)}`}let n=`<rect x="212" y="18" width="76" height="70" fill="#cfe6f2" stroke="#a88a63" stroke-width="4"/><path d="M250 18V88M212 53H288" stroke="#a88a63" stroke-width="3"/><path d="M204 12H296" stroke="${Q}" stroke-width="3" stroke-linecap="round"/><path d="M206 12Q210 50 204 96H226Q222 50 226 12Z" fill="#7a5fb0" stroke="${Q}" stroke-width="2" stroke-linejoin="round"/><path d="M274 12Q278 50 274 96H294Q290 50 294 12Z" fill="#7a5fb0" stroke="${Q}" stroke-width="2" stroke-linejoin="round"/>`,d=`<path d="M256 176H296V200H256Z" fill="#d79a55" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/><path d="M256 176L262 168H290L296 176" fill="#e7b277" stroke="${Q}" stroke-width="2.5" stroke-linejoin="round"/>`;return`<svg viewBox="0 0 400 214" class="ms-room" aria-hidden="true"><rect width="400" height="214" fill="#f6eedd"/><rect y="200" width="400" height="14" fill="#e3caa1"/><path d="M0 200H400" stroke="#cdb185" stroke-width="3"/>${n}${d}${o}${s}${a}</svg>`}var Mc={id:"missing",icon:`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="6" y="8" width="40" height="32" fill="#fff" stroke="${Q}" stroke-width="3"/><circle cx="20" cy="22" r="7" fill="#f4c430" stroke="${Q}" stroke-width="2"/><path d="M30 40L44 26" stroke="${Q}" stroke-width="2" stroke-dasharray="3 3"/><circle cx="48" cy="46" r="13" fill="#4f7fd1" stroke="${Q}" stroke-width="3"/><path d="M44 42Q44 37 48 37Q53 37 52 42Q51 45 48 46V49M48 53V54" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag),n=ct[s]?s:"paint";i.bag.push(n);let d=x(o+r*41),p=t.child.calm||le(t.child)==="3-5"?2:3;return{target:n,scene:n,parts:ct[n].parts.slice(0,p).map(h=>h.id),phase:"choose",how:null,tool:null,held:!1,hidden:d.pick(Object.keys(ha)),looked:[],done:[]}},say(e){let t=ct[e.scene];if(e.phase==="choose")return`${t.problem} What will you do?`;if(e.phase==="look")return"Teddy: “Let’s look together. Where could it be?”";let a=t.doing==="paint"?"Paint the picture":"Water the plants",r=e.tool==="can"?"watering can":e.tool,o=t.doing==="paint"?"part":"plant";return e.done.length||e.held?`${a}: tap the next ${o}, or drag the ${r} there.`:`${e.how==="ask"?"Teddy: “Here you are!” ":e.how==="help"?"Found it! ":""}${a} with the ${r}: tap it, then tap a ${o}.`},doneSay:e=>ct[e.scene].done[e.how],donePic:e=>e.how==="finish"?Et("finished"):Uo(e.tool,"ms-done-pic"),how:e=>e.how,model(e){let t=ct[e.scene];if(e.phase==="choose")return`Any of these works: “${t.ask}”, ${t.use.toLowerCase()}, ask for help, or say you are finished.`;if(e.phase==="look")return`Look ${ha[e.hidden].word.toLowerCase()}.`;if(!e.held)return`Tap the ${e.tool==="can"?"watering can":e.tool} to pick it up.`;let a=t.parts.find(r=>e.parts.includes(r.id)&&!e.done.includes(r.id));return a?`Now tap ${a.word}.`:""},cue(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return`[data-act="msLook"][data-arg="${e.hidden}"]`;if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:null},focus(e){if(e.phase==="choose")return'[data-act="msAsk"]';if(e.phase==="look")return'[data-act="msLook"]:not([disabled])';if(!e.held)return'[data-act="msTool"]';let t=e.parts.find(a=>!e.done.includes(a));return t?`[data-act="msUse"][data-arg="${t}"]`:'[data-act="msTool"]'},view(e){let t=ct[e.scene],a=l`<div class="ms-room-box">
      <p class="visually-hidden">
        ${t.problem}
        ${e.scene==="paint"?"On the table: paint pots, an empty brush jar and a sponge. A blank sheet of paper is on the wall.":"On the table: three plants in pots and a cup. The hook for the watering can is empty."}
        Teddy is standing by a box on the floor and a window with curtains.
      </p>
      ${u(Gu(e))}
    </div>`;if(e.phase==="choose")return l`<div class="ms ms-choose">
        ${a}
        <div class="ms-choices" role="group" aria-label="What will you do?">
          <button class="ms-choice ms-ask" data-act="msAsk">
            <span class="ms-bubble">${u(Uo(t.missing))}</span><span>${t.ask}</span>
          </button>
          <button class="ms-choice ms-other" data-act="msOther">
            ${u(Uo(t.other))}<span>${t.use}</span>
          </button>
          <button class="ms-choice ms-help" data-act="msHelp">
            ${Et("help")}<span>Help, please</span>
          </button>
          <button class="ms-choice ms-finish" data-act="msFinish">
            ${Et("finished")}<span>I’m finished</span>
          </button>
        </div>
      </div>`;if(e.phase==="look")return l`<div class="ms ms-look">
        ${a}
        <div class="ms-spots" role="group" aria-label="Where could it be?">
          ${Object.entries(ha).map(([o,i])=>{let s=e.looked.includes(o);return l`<button
              class="ms-spot ${s?"empty":""}"
              data-act="msLook"
              data-arg="${o}"
              ${s?l`disabled`:""}
            >
              ${u(Ko(ha[o].pic))}<span>${i.word}</span>${s?l`<small>Not here</small>`:""}
            </button>`})}
        </div>
      </div>`;let r=e.tool==="can"?"watering can":e.tool;return l`<div class="ms ms-use ms-${e.scene}">
      <div class="ms-tray" role="group" aria-label="Your ${r}">
        <button
          class="ms-tool ${e.held?"on":""}"
          data-act="msTool"
          data-drag="tool"
          aria-pressed="${e.held}"
          aria-label="The ${r}"
        >
          ${u(Uo(e.tool))}
        </button>
        ${e.how==="help"?l`<p class="ms-note">Found ${ha[e.hidden].word.toLowerCase()}, together with Teddy.</p>`:""}
      </div>
      <div class="ms-paper" role="group" aria-label="${t.doing==="paint"?"The picture":"The plants"}">
        ${t.parts.filter(o=>e.parts.includes(o.id)).map(o=>{let i=e.done.includes(o.id);return l`<button
              class="ms-part ${i?"done":""}"
              data-act="msUse"
              data-arg="${o.id}"
              data-drop="p:${o.id}"
              aria-label="${o.word}${i?t.doing==="paint"?`: painted with the ${e.tool}`:": watered, it has a flower":""}"
            >
              ${u(Sc(e.scene,o,i?e.tool:null))}
            </button>`})}
      </div>
    </div>`},act:{msAsk(e,t){if(!(t.done||e.phase!=="choose"))return e.how="ask",e.tool=ct[e.scene].missing,e.phase="use","say"},msOther(e,t){if(!(t.done||e.phase!=="choose"))return e.how="other",e.tool=ct[e.scene].other,e.phase="use","say"},msHelp(e,t){if(!(t.done||e.phase!=="choose"))return e.how="help",e.phase="look","say"},msFinish(e,t,a,r){if(!(t.done||e.phase!=="choose"))return e.how="finish",r&&(r.trials=Math.min(r.trials,r.done+1)),"right"},msLook(e,t,a){if(!(t.done||e.phase!=="look"||!ha[a]||e.looked.includes(a)))return a!==e.hidden?(e.looked.push(a),t.sayNow=`Not ${ha[a].word.toLowerCase()}.`,"step"):(e.tool=ct[e.scene].missing,e.phase="use","say")},msTool(e,t){if(!(t.done||e.phase!=="use"))return e.held=!e.held,"step"},msUse(e,t,a){if(!(t.done||e.phase!=="use"||!e.parts.includes(a)))return e.held?(e.done.includes(a)||e.done.push(a),e.done.length===e.parts.length?"right":"step"):(t.sayNow=`Pick up the ${e.tool==="can"?"watering can":e.tool} first.`,"step")}},drop(e,t,a,r){if(!(a!=="tool"||!r.startsWith("p:")||e.phase!=="use"))return e.held=!0,this.act.msUse(e,t,r.slice(2))},praise:()=>"You solved it!"};var Ze="#2e3a3f",fa=e=>T.find(t=>t.id===e),Se={cup:{one:"cup",many:"cups",art:`<path d="M-9 -20H9L7 0H-7Z" fill="#7cc4e8" stroke="${Ze}" stroke-width="2" stroke-linejoin="round"/><path d="M9 -15Q16 -14 14 -8Q13 -5 8 -5" fill="none" stroke="${Ze}" stroke-width="2"/>`},plate:{one:"plate",many:"plates",art:`<ellipse cx="0" cy="-3" rx="16" ry="4" fill="#fff" stroke="${Ze}" stroke-width="2"/><ellipse cx="0" cy="-3.6" rx="8" ry="2" fill="none" stroke="#c9d6dc" stroke-width="1.5"/>`},spoon:{one:"spoon",many:"spoons",art:`<path d="M-15 -1.5H4" stroke="#9aa3ad" stroke-width="3" stroke-linecap="round"/><ellipse cx="10" cy="-2" rx="6" ry="2.6" fill="#c3cad1" stroke="${Ze}" stroke-width="1.5"/>`}},Uu=(e,t="ec-thing-pic")=>`<svg viewBox="-20 -24 40 28" class="${t}" aria-hidden="true"><g>${Se[e].art}</g></svg>`;function _u(e,t){let a=Math.min(t,6),r=Array.from({length:a},(o,i)=>`<g transform="translate(0 ${e==="cup"?-i*5:-i*4})">${Se[e].art}</g>`).join("");return`<svg viewBox="-24 -${a*5+26} 48 ${a*5+30}" class="ec-stack-pic" aria-hidden="true"><path d="M-22 1H22" stroke="${Ze}" stroke-width="2.5" stroke-linecap="round"/>${r}</svg>`}function Lc(e,t){let a=`<path d="M18 34Q18 22 30 22H70Q82 22 82 34V100H18Z" fill="#c98f5e" stroke="${Ze}" stroke-width="2.5"/><path d="M26 32H74" stroke="#a86f42" stroke-width="3"/>`,r=e?`<svg x="8" y="10" width="84" height="100" viewBox="14 0 112 133">${B(fa(e),"happy").replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg>`:"",o=`<rect x="-2" y="96" width="104" height="10" fill="#e9c58f" stroke="${Ze}" stroke-width="2.5"/><rect x="-2" y="106" width="104" height="24" fill="#d2a46a" stroke="${Ze}" stroke-width="2.5"/>`,i=t?`<g transform="translate(50 103)">${Se[t].art}</g>`:"";return`<svg viewBox="0 0 100 130" class="ec-seat-pic" aria-hidden="true">${a}${r}${o}${i}</svg>`}var Ku=`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="38" width="56" height="8" fill="#e9c58f" stroke="${Ze}" stroke-width="2.5"/><rect x="8" y="46" width="6" height="14" fill="#d2a46a" stroke="${Ze}" stroke-width="2"/><rect x="50" y="46" width="6" height="14" fill="#d2a46a" stroke="${Ze}" stroke-width="2"/><g transform="translate(16 40) scale(.7)">${Se.cup.art}</g><g transform="translate(32 40) scale(.7)">${Se.cup.art}</g><g transform="translate(48 40) scale(.7)">${Se.cup.art}</g><circle cx="16" cy="18" r="7" fill="#f2c9a0" stroke="${Ze}" stroke-width="2"/><circle cx="32" cy="18" r="7" fill="#8d5a3b" stroke="${Ze}" stroke-width="2"/><circle cx="48" cy="18" r="7" fill="#f2c9a0" stroke="${Ze}" stroke-width="2"/></svg>`,Fa=(e,t)=>{var a;return((a=fa(e.seats[t]))==null?void 0:a.name)||"Someone"},Fr=e=>e.seats.map((t,a)=>t?a:-1).filter(t=>t>=0),Xo=e=>Fr(e).filter(t=>!e.given[t]),Xu=e=>e.stack,jc={id:"enough",icon:Ku,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let n=Se[s]?s:"cup",d=x(o+r*59),p=H(t.child),h=(t.child.calm?2:2+p)+(r>1?1:0),c=d.shuffle(T.map(m=>m.id)),f=[...c.slice(0,h),null],g=r===0&&!i.watched;return i.watched=!0,{target:n,thing:n,step:p,seats:f,joiner:c[h],given:f.map(()=>!1),moves:[],demo:g?{seats:c.slice(h+1,h+3),given:[!1,!1]}:null,phase:g?"watch":p>=2?"count":"set",joined:!1,stack:p>=2?0:h+3,taken:0,held:!1,checked:!1}},say(e){let t=Se[e.thing];return e.phase==="watch"?e.demo.given.every(Boolean)?`Everyone at Teddy’s table has one ${t.one}. Now you set the next table.`:`Watch Teddy: one ${t.one} for each person.`:e.phase==="count"?`How many ${t.many} do we need? Count the people, then take that many.`:e.joined&&!e.given[e.seats.length-1]?`${Fa(e,e.seats.length-1)} sat down. Does everyone still have one?`:`Give each person one ${t.one}. Then check: does everyone have one?`},doneSay(e){let t=Fr(e).length,a=Se[e.thing];return`Everyone has one ${a.one}: ${t} people, ${t} ${a.many}.`},donePic:e=>Uu(e.thing,"ec-done-pic"),model(e){let t=Se[e.thing];if(e.phase==="watch")return"Tap “Show me” and watch Teddy.";if(e.phase==="count")return`Count the people: ${Fr(e).length}. Take ${Fr(e).length} ${t.many}.`;let a=Xo(e);return a.length?`${Fa(e,a[0])} still needs one ${t.one}.`:"Everyone has one. Tap “Does everyone have one?”."},cue(e){if(e.phase==="watch")return e.demo.given.every(Boolean)?'[data-act="ecNext"]':'[data-act="ecWatch"]';if(e.phase==="count")return`[data-act="ecCount"][data-arg="${Fr(e).length}"]`;let t=Xo(e);return t.length&&!Xu(e)?'[data-act="ecMore"]':t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},focus(e){if(e.phase==="watch")return'[data-act="ecWatch"]:not([disabled]), [data-act="ecNext"]';if(e.phase==="count")return'[data-act="ecCount"]';let t=Xo(e);return t.length?`[data-act="ecGive"][data-arg="${t[0]}"]`:'[data-act="ecCheck"]'},undo(e,t){if(t.done||e.phase!=="set")return null;let a=e.moves.filter(r=>e.given[r]).at(-1);return a===void 0?null:["ecTake",String(a)]},view(e,t){let a=Se[e.thing];if(e.phase==="watch"){let i=e.demo.given.every(Boolean);return l`<div class="ec ec-watch">
        <div class="ec-row">
          <div class="ec-teddy" aria-hidden="true">${u(be({mood:"happy"}))}</div>
          <div class="ec-table ec-demo" role="group" aria-label="Teddy’s table">
            ${e.demo.seats.map((s,n)=>l`<div
                  class="ec-seat"
                  role="img"
                  aria-label="${fa(s).name}${e.demo.given[n]?`: has a ${a.one}`:""}"
                >
                  ${u(Lc(s,e.demo.given[n]?e.thing:null))}<b>${fa(s).name}</b>
                </div>`)}
          </div>
        </div>
        ${i?l`<button class="big-btn go ec-next" data-act="ecNext">Now my table</button>`:l`<button class="big-btn ec-show" data-act="ecWatch">▶ Show me</button>`}
      </div>`}let r=e.seats.length-1,o=l`<div class="ec-table" role="group" aria-label="The snack table">
      ${e.seats.map((i,s)=>{let n=e.given[s],d=i?`${fa(i).name}: ${n?`has a ${a.one}`:`no ${a.one} yet`}`:"Empty chair: nobody is sitting here yet";return l`<button
          class="ec-seat ${i?"":"empty"} ${n?"has":""} ${s===r&&e.joined?"joined":""} ${t.wrongId===String(s)?"nope":""}"
          data-act="ecGive"
          data-arg="${s}"
          data-drop="seat:${s}"
          aria-label="${d}"
          ${e.phase==="count"?l`disabled`:""}
        >
          ${u(Lc(i,n?e.thing:null))}<b>${i?fa(i).name:"Empty chair"}</b>
        </button>`})}
    </div>`;return e.phase==="count"?l`<div class="ec ec-count">
        ${o}
        <div class="ec-numbers" role="group" aria-label="How many ${a.many} to take?">
          ${[2,3,4,5,6,7].map(i=>l`<button class="ec-number" data-act="ecCount" data-arg="${i}">
                <b>${i}</b><span>${i===1?a.one:a.many}</span>
              </button>`)}
        </div>
      </div>`:l`<div class="ec ec-set">
      ${o}
      <div class="ec-side">
        <button
          class="ec-stack ${e.held?"on":""}"
          data-act="ecPick"
          data-drag="thing"
          aria-pressed="${e.held}"
          aria-label="${a.many} in the tray: ${e.stack}"
          ${re(!e.stack,"card")}
        >
          ${u(_u(e.thing,e.stack))}<span>${e.stack} ${e.stack===1?a.one:a.many}</span>
        </button>
        ${e.step>=2?l`<button class="soft-btn ec-more" data-act="ecMore">＋ Get one more</button>
              <button class="soft-btn ec-back" data-act="ecBack" ${e.stack?"":l`disabled`}>
                − Put one back
              </button>`:""}
        <button class="big-btn go ec-check" data-act="ecCheck">✓ Does everyone have one?</button>
      </div>
    </div>`},act:{ecWatch(e,t){if(e.phase!=="watch")return;let a=e.demo.given.indexOf(!1);if(!(a<0))return e.demo.given[a]=!0,t.sayNow=`Teddy: “One ${Se[e.thing].one} for ${fa(e.demo.seats[a]).name}.”`,"step"},ecNext(e,t){if(!(e.phase!=="watch"||!e.demo.given.every(Boolean)))return e.phase=e.step>=2?"count":"set","say"},ecCount(e,t,a){if(e.phase==="count")return e.stack=+a,e.taken=+a,e.phase="set",t.sayNow=`You took ${a} ${Se[e.thing].many}.`,"step"},ecPick(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.held=!e.held,"step"},ecGive(e,t,a){if(t.done||e.phase!=="set")return;let r=+a,o=Se[e.thing];if(r in e.seats)return e.held=!1,e.seats[r]?e.given[r]?(t.sayNow=`${Fa(e,r)} already has a ${o.one}.`,"miss"):e.stack?(e.stack--,e.given[r]=!0,e.moves.push(r),e.checked=!1,t.sayNow=`One ${o.one} for ${Fa(e,r)}.`,"step"):(t.sayNow=`The tray is empty.${e.step>=2?" Get one more from the cupboard.":""}`,"step"):(t.sayNow=`Nobody is sitting there yet. A ${o.one} is for a person.`,"miss")},ecTake(e,t,a){if(t.done||e.phase!=="set")return;let r=+a;if(e.given[r])return e.given[r]=!1,e.stack++,e.moves=e.moves.filter(o=>o!==r),t.sayNow=`The ${Se[e.thing].one} goes back to the tray.`,"step"},ecMore(e,t){if(!(t.done||e.phase!=="set"))return e.stack++,t.sayNow=`One more ${Se[e.thing].one} from the cupboard.`,"step"},ecBack(e,t){if(!(t.done||e.phase!=="set"||!e.stack))return e.stack--,e.held=!1,t.sayNow=`One ${Se[e.thing].one} goes back in the cupboard.`,"step"},ecCheck(e,t){if(t.done||e.phase!=="set")return;let a=Se[e.thing],r=Xo(e);if(r.length)return t.wrongId=String(r[0]),t.wrongSay=`${Fa(e,r[0])}: “I still need a ${a.one}!”`,"wrong";if(!e.joined){let o=e.seats.length-1;return e.joined=!0,e.seats[o]=e.joiner,t.sayNow=`Everyone has one. Look: ${Fa(e,o)} is coming to sit down!`,"step"}return e.step>=2&&e.stack?(t.sayNow=`Everyone has one, and ${e.stack} ${e.stack===1?a.one:a.many} ${e.stack===1?"is":"are"} left in the tray. Put ${e.stack===1?"it":"them"} back in the cupboard.`,"step"):"right"}},drop(e,t,a,r){if(!(a!=="thing"||!r.startsWith("seat:")||e.phase!=="set"))return this.act.ecGive(e,t,r.slice(5))},praise:()=>"Enough for everyone!"};var pt={slide:{name:"At the playground",at:"at the playground",what:[["slide","went down the slide"],["ball","played ball"],["swing","went on the swing"],["sand","played in the sand"]],best:"What was the best bit?"},sandwich:{name:"Lunch",at:"at lunch",what:[["sandwich","ate a sandwich"],["apple","had an apple"],["ice-cream","had ice cream"],["🥤","spilled my drink"]],best:"What did you eat?"},bus:{name:"A bus ride",at:"on the bus",what:[["bus","waited for the bus"],["🎫","showed my ticket"],["🪟","looked out of the window"],["🔔","pressed the bell"]],best:"Where did you go?"},cake:{name:"A birthday party",at:"at a birthday party",what:[["cake","ate birthday cake"],["balloon","got a balloon"],["present","gave a present"],["🎶","sang Happy Birthday"]],best:"Whose birthday was it?"},paint:{name:"Art time",at:"at art time",what:[["paint","painted a picture"],["✂️","cut out shapes"],["🖍️","drew with crayons"],["🧽","cleaned up"]],best:"What did you make?"},book:{name:"Story time",at:"at story time",what:[["book","listened to a story"],["🐻","liked the bear in it"],["🔤","read some words"],["🙋","answered a question"]],best:"What was the story about?"},bicycle:{name:"A bike ride",at:"on a bike ride",what:[["bicycle","rode my bike"],["scooter","rode a scooter"],["🌳","went to the park"],["duck","saw some ducks"]],best:"Where did you ride?"},bucket:{name:"At the beach",at:"at the beach",what:[["bucket","built a sandcastle"],["shell","found a shell"],["🌊","splashed in the sea"],["ice-cream","had ice cream"]],best:"What did you find?"}},Ju=[["👩","Mum"],["👨","Dad"],["👵","Grandma"],["👴","Grandad"],["🧑‍🏫","my teacher"],["🧒","my friend"],["👧","my sister"],["👦","my brother"]],eg=[["😊","it was fun"],["🥱","I was tired"],["😢","I felt sad"],["🩹","I got a plaster"],["🏠","we went home"],["🤗","we had a hug"]],ua=["who","what","end"],Ms={who:"Who was there?",what:"What happened?",end:"How did it end?"},Nc=e=>e[0].toUpperCase()+e.slice(1),Ls=(e,t,a="")=>l`${u(S(e,"lg"))}<span class="md-words ${a}">${Nc(t)}</span>`,zc=e=>Jt(e)?y(e,{photo:!0,cls:"md-photo"}):u(S(e,"lg"));function Za(e,t){let a=pt[e.event];return t==="who"?`I was ${a.at} with ${e.who[1]}.`:t==="what"?`I ${e.what[1]}.`:`In the end, ${e.end[1]}.`}function Ac(e){let t=pt[e.event];return e.step===0?{text:"Was it fun?",answers:[["👍","yes"],["👎","no"],["🤷","a bit"]]}:e.step===1?{text:t.best,answers:t.what.map(([a,r])=>[a,r])}:{text:"Would you do it again?",answers:[["👍","yes, again"],["👎","no thanks"],["🤔","maybe, with a change"]]}}var Ic='<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon"><rect x="4" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="23.5" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><rect x="43" y="14" width="17" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="12.5" cy="22" r="4" fill="#f2c9a0" stroke="#2e3a3f" stroke-width="1.5"/><path d="M27 32L32 20L37 32Z" fill="#4f9e3a"/><path d="M47 25Q51.5 31 56 25" fill="none" stroke="#2e3a3f" stroke-width="2"/><path d="M12 44H52Q56 44 56 48V54Q56 58 52 58H26L18 62V58H12Q8 58 8 54V48Q8 44 12 44Z" fill="#e9e2fb" stroke="#2e3a3f" stroke-width="2.5"/></svg>',Cc={id:"myday",icon:Ic,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i,friend:s}){var g;let n=x(o+r*67),d=H(t.child),p=k(t,a,e,r,o,i.bag),h=((g=a==null?void 0:a.targets)!=null&&g.length?a.targets:e.targets).filter(m=>pt[m]);i.bag.push(p);let c=[p,...n.shuffle(h.filter(m=>m!==p))].filter(m=>pt[m]).slice(0,t.child.calm?2:4),f=n.pick(T.filter(m=>m.id!==(s==null?void 0:s.id)));return{target:null,step:d,events:c,parts:d===0||t.child.calm?["who","what"]:ua,phase:"event",event:null,who:null,what:null,end:null,told:0,listener:f.id,answer:null,people:n.shuffle(Ju).slice(0,4),ends:n.shuffle(eg).slice(0,4)}},say(e){if(e.phase==="event")return"Tell me about your day! What happened? Choose something real.";if(ua.includes(e.phase))return`${Ms[e.phase]} Choose a picture.`;if(e.phase==="tell")return e.told?"Tell the next part: point to the next picture.":"Now tell the whole story. Point to each picture as you tell it.";let t=T.find(a=>a.id===e.listener);return`${t.name} was not there. ${t.name} asks: “${Ac(e).text}”`},doneSay(e){let t=T.find(r=>r.id===e.listener),a=e.answer&&e.answer!=="own"?`${Nc(e.answer)}! `:"";return`${t.name}: “${a}Thank you for telling me about your day.”`},donePic:()=>Ic,model(e){return e.phase==="event"?"Choose what happened today, like the playground or lunch.":e.phase==="who"?`Who was there? For example: “${e.people[0][1]}”.`:e.phase==="what"?"What happened? Choose one picture.":e.phase==="end"?"How did it end? Choose one picture.":e.phase==="tell"?`Point to picture ${e.told+1} and tell it: “${Za(e,e.parts[e.told])}”`:"Answer with a picture, or in your own way."},cue(e){return e.phase==="event"?'[data-act="mdEvent"]':ua.includes(e.phase)?'[data-act="mdPick"]':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},focus(e){return e.phase==="event"?'[data-act="mdEvent"]':ua.includes(e.phase)?'[data-act="mdPick"]:not([disabled])':e.phase==="tell"?`[data-act="mdTell"][data-arg="${e.told}"]`:'[data-act="mdAnswer"]'},undo(e,t){return t.done?null:(ua.includes(e.phase)||e.phase==="tell")&&e.parts.filter(r=>e[r]).length?["mdBack"]:null},view(e,t){if(e.phase==="event")return l`<div class="md md-event">
        <div class="md-cards" role="group" aria-label="What happened today?">
          ${e.events.map(n=>l`<button class="md-card md-event-card" data-act="mdEvent" data-arg="${n}">
                ${zc(n)}<span class="md-words">${pt[n].name}</span>
              </button>`)}
        </div>
      </div>`;let a=pt[e.event],r=l`<ol class="md-strip" aria-label="Your story: ${a.name}">
      ${e.parts.map((n,d)=>{let p=e[n],h=e.phase===n,c=e.phase==="tell",f=p?Ls(p[0],n==="who"?`with ${p[1]}`:p[1]):l`<span class="md-ask">${Ms[n]}</span>`;return l`<li
          class="md-slot ${p?"full":""} ${h?"now":""} ${c&&d<e.told?"told":""}"
        >
          <span class="md-num" aria-hidden="true">${d+1}</span>
          ${c?l`<button
                class="md-tell ${t.wrongId===String(d)?"nope":""}"
                data-act="mdTell"
                data-arg="${d}"
                aria-label="Part ${d+1}: ${Za(e,n)}${d<e.told?" (told)":""}"
              >
                ${f}${he(d<e.told)}
              </button>`:l`<span class="md-slot-in">${f}</span>`}
        </li>`})}
    </ol>`,o=l`<p class="md-where">${zc(e.event)}<b>${a.name}</b></p>`;if(ua.includes(e.phase)){let n=e.phase==="who"?e.people:e.phase==="what"?a.what:e.ends,d=e[e.phase];return l`<div class="md md-build">
        <div class="md-top">${o}${r}</div>
        <div class="md-cards" role="group" aria-label="${Ms[e.phase]}">
          ${n.map(([p,h])=>l`<button
                class="md-card"
                data-act="mdPick"
                data-arg="${h}"
                ${re((d==null?void 0:d[1])===h,"card")}
              >
                ${Ls(p,h)}${he((d==null?void 0:d[1])===h)}
              </button>`)}
        </div>
      </div>`}if(e.phase==="tell")return l`<div class="md md-telling">
        <div class="md-top">${o}${r}</div>
        ${e.told?l`<p class="md-said" aria-live="polite">
              ${e.parts.slice(0,e.told).map(n=>Za(e,n)).join(" ")}
            </p>`:""}
      </div>`;let i=T.find(n=>n.id===e.listener),s=Ac(e);return l`<div class="md md-question">
      <div class="md-top">${r}</div>
      <div class="md-listener">
        <span class="md-face" aria-hidden="true">${u(B(i,"surprised"))}</span>
        <p class="md-bubble"><b>${i.name}</b> wasn’t there. “${s.text}”</p>
      </div>
      <div class="md-cards md-answers" role="group" aria-label="Your answer">
        ${s.answers.map(([n,d])=>l`<button class="md-card" data-act="mdAnswer" data-arg="${d}">
              ${Ls(n,d)}
            </button>`)}
        <button class="md-card md-own" data-act="mdAnswer" data-arg="own">
          ${u(S("💬","lg"))}<span class="md-words">Answered in my own way</span>
        </button>
      </div>
    </div>`},act:{mdEvent(e,t,a){if(!(e.phase!=="event"||!pt[a]))return e.event=a,e.target=a,e.phase=e.parts[0],"say"},mdPick(e,t,a){if(!ua.includes(e.phase))return;let r=e.phase==="who"?e.people:e.phase==="what"?pt[e.event].what:e.ends,o=r.find(s=>s[1]===a);if(!o)return;e[e.phase]=o;let i=e.parts[e.parts.indexOf(e.phase)+1];return t.sayNow=Za(e,e.phase),e.phase=i||"tell","step"},mdBack(e,t){let a=e.parts.filter(o=>e[o]),r=a[a.length-1];if(r)return e[r]=null,e.told=0,e.phase=r,"say"},mdTell(e,t,a){if(e.phase==="tell")return a=+a,a<e.told?(t.sayNow=Za(e,e.parts[a]),"step"):a!==e.told?(t.wrongId=String(a),t.sayNow=e.told?"Tell the next part first.":"Start with picture 1.","miss"):(t.sayNow=Za(e,e.parts[a]),e.told++,e.told===e.parts.length&&(e.phase="question"),"step")},mdAnswer(e,t,a){if(e.phase==="question")return e.answer=a,"right"}},praise:()=>"Thank you for telling me!"};var Pe={find:Tn,sort:Mn,sequence:jn,build:zn,place:An,spy:In,ask:Hn,calm:Wn,count:En,pairs:Rn,pattern:Yn,feel:Fn,catch:Un,hunt:Kn,follow:Xn,track:Jn,sounds:el,pack:tl,social:ll,move:hl,spot:Cl,grid:Hl,help:fl,story:ul,model:ml,tenframe:wl,retell:xl,soundbox:yl,thermo:jl,turns:Al,scout:Ol,raft:Bl,worries:Rl,comic:Yl,stall:Ul,coins:Kl,map:Xl,bridge:ed,scanner:od,planner:cd,detective:hd,chat:ud,lostdesk:bd,budget:xd,wordcase:kd,wordlab:Sd,kindcafe:Md,robochef:Ad,bodyclues:Id,fairshare:Nd,monster:Od,frogs:Ed,robot:Yd,mosaic:Fd,snail:Gd,wordchain:Xd,puppets:ec,teddylook:oc,brave:nc,sorter:dc,wordweb:fc,lights:mc,barrier:Tc,missing:Mc,enough:jc,myday:Cc};var tg=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`,ag=e=>Nt.map(t=>l`<button
        class="age-btn"
        data-act="ageBand"
        data-arg="${t.id}"
        aria-pressed="${e===t.id?"true":"false"}"
        title="${t.about}"
      >
        ${t.name}
      </button>`);function Hc(e){let t=le(Y().child),a=no(e,Y().child),r=a.goals.map(V);return l`<div class="offer-card ${t!=="3-5"?"band-"+t:""}" data-kid="${e.id}">
    <div class="offer-age" role="group" aria-label="How old is the player? ${e.name}’s games change">
      <span class="offer-age-label">Ages</span>${ag(t)}
    </div>
    <span class="offer-kid" aria-hidden="true">${u(B(e,"happy","",t))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p>
        <b>${e.name}’s games:</b> ${a.title}${t!=="3-5"?l` <span class="offer-band"
              >${t==="5-8"?"Explorer games":"Mission lab"} · ages
              ${Nt.find(o=>o.id===t).name}</span
            >`:""}
        <small class="offer-tip">Tap a game to play just that one.</small>
      </p>
      <ul class="offer-steps" aria-label="${e.name}’s games: tap one to play it now">
        ${r.map(o=>l`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${e.id}/${o.id}"
                aria-label="Play ${o.activity} with ${e.name}"
              >
                <span class="offer-icon" aria-hidden="true">${u(Pe[o.template].icon)}</span
                ><span>${o.activity}</span><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ Play all with ${e.name}
    </button>
  </div>`}function rg(e){let t=document.createElement("template");return t.innerHTML=e,t.content.firstElementChild}var og='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function js(){let e=new Set,t=null,a=T[Math.floor(Math.random()*T.length)].id,r=null,o=null;function i(h){let c=h.closest(".ring").getBoundingClientRect(),f=h.getBoundingClientRect();return{x:f.left-c.left+f.width/2,y:f.top-c.top+f.height*.6}}function s(h,c){h.style.left=c.x+"px",h.style.top=c.y+"px"}function n(h,c){return h.querySelector(`.ring-kid[data-arg="${c}"]`)}function d(h,c){let f=h.closest(".ring"),g=f.querySelector(".ball"),m=n(f,a),$=h.dataset.arg;if(!g||!m)return c();r==null||r.finish();let z=i(m),L=i(h),se=Math.max(40,Math.hypot(L.x-z.x,L.y-z.y)*.45);if(a=$,Ge()||m===h)return s(g,L),m===h&&!Ge()&&g.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),c();let ye={x:(z.x+L.x)/2,y:Math.min(z.y,L.y)-se};r=g.animate([{left:z.x+"px",top:z.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:ye.x+"px",top:ye.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:L.x+"px",top:L.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),s(g,L),r.onfinish=()=>{r=null,ee.pop(),c()}}function p(h,c){if(Ge())return;let f=0,g=()=>{if(!h.isConnected||f++>=T.length)return;let m=n(h,T[(c+f)%T.length].id);d(m,()=>setTimeout(g,60))};g()}return{title:"Welcome",render(){let{child:h}=Y();return l`<section class="entrance">
        ${u(tg)}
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
            <span aria-hidden="true">🔑</span> Grown-ups${h.setUp?"":l`<span class="wide-only">: set up</span>`}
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
            ${T.map((c,f)=>l`<button
                  class="ring-kid ${f>=1&&f<=3?"side-r":f>=5?"side-l":""}"
                  style="--i:${f}"
                  data-act="kid"
                  data-arg="${c.id}"
                  aria-label="Say hello to ${c.name}. ${c.gain}."
                >
                  ${u(B(c,"happy","",le(h)))}<span class="kid-name">${c.name}</span>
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
            <span class="ball" aria-hidden="true">${u(og)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(h,c){let f=T.find($=>$.id===h),g=T.indexOf(f);e.add(h);let m=c.closest(".circle-wrap").querySelector(".entrance-offer");if(m.innerHTML=String(Hc(f)),setTimeout(()=>{let $=m.querySelector(".offer-card"),z=$==null?void 0:$.getBoundingClientRect();z&&z.bottom>innerHeight&&$.scrollIntoView({block:"nearest",behavior:Ge()?"auto":"smooth"})},900),d(c,()=>{ee.note(g+1),c.classList.remove("hello-anim"),c.offsetWidth,c.classList.add("hello-anim","met")}),e.size===T.length){e.clear();let $=c.closest(".ring"),z=$.querySelector(".kid-bubble");z.textContent="Everyone is here! We are all different, and we all play together!",z.hidden=!1,clearTimeout(t),t=setTimeout(()=>z.hidden=!0,5200),setTimeout(()=>{$.isConnected&&($.classList.add("party"),ee.finish(),p($,g))},800),setTimeout(()=>$.classList.remove("party"),5200),fe("Everyone is here! We are all different, and we all play together!")}else fe(`${f.hello} ${f.problem} ${f.offer}`)},play(){ee.right(),location.hash="#/play"},voiceSwitch(h,c){let f=!Y().child.voice;Ot(),X(g=>{g.child.voice=f,g.child.voiceChosen=!0}),c.classList.toggle("off",!f),c.setAttribute("aria-pressed",String(f)),c.setAttribute("aria-label",f?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"),c.innerHTML=`<span aria-hidden="true">${f?"🔊":"🔇"}</span><span class="wide-only"> ${f?"Voice on":"Voice off"}</span>`,f&&fe("Voice on.")},ageBand(h,c){var z;X(L=>L.child.band=h),ee.right();let f=c.closest(".circle-wrap");f==null||f.querySelectorAll(".ring-kid").forEach(L=>{var ye;let se=T.find(ae=>ae.id===L.dataset.arg);(ye=L.querySelector(".kid-art"))==null||ye.replaceWith(rg(B(se,"happy","",h)))});let g=f==null?void 0:f.querySelector(".offer-card"),m=g&&T.find(L=>L.id===g.dataset.kid);if(m){let L=g.contains(document.activeElement);g.outerHTML=String(Hc(m)),L&&((z=f.querySelector(`.offer-age .age-btn[data-arg="${h}"]`))==null||z.focus())}f==null||f.querySelectorAll(".age-btn").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.arg===h)));let $=Nt.find(L=>L.id===h);fe(`Games for ages ${$.name.replace("–"," to ")}.`)},games(){ee.right(),location.hash="#/games"},withKid(h){ee.right(),location.hash="#/with/"+h},kidGame(h){ee.right(),location.hash="#/with/"+h},grown(){location.hash=Y().child.setUp?"#/grown/today":"#/setup"}},mounted(h){let c=h.querySelector(".ring"),f=c==null?void 0:c.querySelector(".ball");if(!f)return;let g=()=>s(f,i(n(c,a)));g(),o=new ResizeObserver(g),o.observe(c)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var Ut=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],vt=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],_t=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],Ga=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],Kt=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],zs=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],Ua=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],Pc={"know-things":[Ga],"know-food":[Ga],"know-animals":[Ga],"spy-clues":[Ga],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[zs],"ask-more":[zs],routines:[Ut],letters:[_t],"build-words":[_t],"first-sounds":[_t],"sound-boxes":[_t],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[Ut],"count-5":[Kt],"count-10":[Kt],patterns:[Kt],"spot-diff":[Ua,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Ua],pairs:[Ua,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],Ua],"pack-bag":[Ut,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[Ut],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[Ut,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[Ut,vt],"ten-frame":[Kt,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"tell-my-day":[["Favot, Carter & Stephenson, 2021 (oral narrative intervention review; search)","https://scholar.google.com/scholar?q=Favot+Carter+Stephenson+2021+oral+narrative+intervention"]],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[vt],"backpack-hunt":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Ua],"build-plan":[Ut,vt],"worry-jars":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"comic-chat":[vt],"market-stall":[vt],"coin-shop":[Kt],"treasure-map":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"sound-bridge":[_t],"signal-scan":[vt,["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"]],"kind-cafe":[vt],"robo-chef":[zs],"body-clues":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"]],"fair-share":[Kt],"enough-for-everyone":[["Assisting Students Struggling with Mathematics (What Works Clearinghouse practice guide, 2021)","https://ies.ed.gov/ncee/wwc/PracticeGuide/26"],Kt],"monster-maker":[Ga],"rhyme-pond":[_t],"garden-robot":[],"window-mosaic":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Ua],"snail-race":[["Siegler & Ramani, 2009","https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf"],["What Works Clearinghouse: linear board game trial","https://ies.ed.gov/ncee/WWC/Study/73725"],["Klein, Beishuizen & Treffers, 1998","https://www.fisme.science.uu.nl/publicaties/literatuur/1998_Klein_0-201.pdf"]],"word-chain":[["McCandliss et al., 2003 (Word Building)","https://sites.pitt.edu/~perfetti/PDF/Focusing%20attention%20decoding%20children%20with%20poor%20reading-%20MCandlis%20et%20al..pdf"],_t],"puppet-show":[["Balthazar, Ebbels & Zwitserlood, 2020","https://pmc.ncbi.nlm.nih.gov/articles/PMC7225018"]],"teddy-look":[["Wellman et al., 2002 (thought bubbles)","https://research-portal.st-andrews.ac.uk/en/publications/thought-bubbles-help-children-with-autism-acquire-an-alternative-/"],["Cochrane review: theory-of-mind interventions","https://www.cochrane.org/evidence/CD008785_review-evidence-use-interventions-people-autism-spectrum-disorder-based-psychological-model-theory"]],"brave-steps":[["Review of exposure in CBT for autistic youth","https://link.springer.com/10.1007/s40489-023-00397-z"],["Facing Your Fears evidence summary","https://researchautism.org/wp-content/uploads/2025/09/Evidence-for-FYF.pdf"]],"switch-sort":[["Diamond & Lee, 2011","https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/"]],"word-web":[["Ebbels et al., 2012 (randomised trial)","https://discovery.ucl.ac.uk/id/eprint/1516139/3/Ebbels_accepted%20WFD%20study%20Ebbels%20et%20al.pdf"],["Best et al., 2021","https://discovery.ucl.ac.uk/10115331/3/Best_Cortex%20Best%20et%20al%20accepted%20version%20Nov%202020.pdf"]],"light-toys":[["Red Light, Purple Light (IES project)","https://ies.ed.gov/use-work/awards/red-light-purple-light-developing-self-regulation-intervention-children-risk-school-difficulty"],["McClelland et al., 2019 trial","https://www.frontiersin.org/articles/10.3389/fpsyg.2019.02365/full"]],"day-planner":[Ut,vt],"thought-detective":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"group-chat":[vt],"lost-desk":[vt],"party-budget":[Kt],"word-files":[Ga],"word-lab":[_t]};var Zr=["No in-game hint","Glow","Point","Show"];function Oc(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function Wc(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),s=r.getBoundingClientRect(),n=document.createElement("span");n.className="help-hand",n.setAttribute("aria-hidden","true"),n.textContent="👆",n.style.left=s.left-i.left+s.width/2+"px",n.style.top=s.top-i.top+s.height*.6+"px",e.append(n)}}var Bc=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function Ec(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${Bc[t%Bc.length]}"><span></span></button>`}var ue={bubbles:{id:"bubbles",name:"Bubbles",icon:M.bubbles,intro:"Pop the bubbles!",view(){let e=x(Date.now());return l`<div
        class="reward bubbles ${Ge()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${u(Array.from({length:12},(t,a)=>Ec(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,ee.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=x(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=Ec(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:M.music,intro:"Tap your friends to make music!",view(){return F={mode:"free",seq:[],pos:0,busy:!1,level:2},l`<div class="reward music" role="group" aria-label="Music circle">
        <div class="music-modes" role="group" aria-label="How to play">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 Play together
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 Copy the song
          </button>
        </div>
        ${Mi()?"":l`<p class="music-off" role="status">
              🔇 Sounds are turned off. A grown-up can turn them on in Settings.
            </p>`}
        <div class="ring small music-ring">
          ${T.map((e,t)=>l`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} plays the ${lg[t]}"
              >
                ${u(B(e))}<span class="band-tag" aria-hidden="true">${dg[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${u(M.music)}</span>
            <p class="song-status"></p>
            <button
              class="soft-btn song-again"
              data-act="songAgain"
              aria-label="Again: hear the song again"
              hidden
            >
              ${De("again")}
            </button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!F.busy&&(qc(e,a),!(F.mode!=="song"||!F.seq.length))){if(F.seq[F.pos]!==a){_a(t,"Oops! Listen again."),F.pos=0,setTimeout(()=>As(t),700);return}if(F.pos++,F.pos<F.seq.length){_a(t,`Your turn: ${F.pos} of ${F.seq.length}`);return}F.busy=!0,_a(t,`You copied the song! ${"⭐".repeat(F.seq.length-1)}`),setTimeout(()=>{ee.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((r,o)=>setTimeout(()=>Yc(r),o*60))},350),setTimeout(()=>{F.level=Math.min(6,F.level+1),Dc(t)},2200)}},mode(e,t){var r;F.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(o=>{let i=o.dataset.arg===F.mode;o.classList.toggle("on",i),o.setAttribute("aria-pressed",String(i))}),(r=t.querySelector(".music-ring"))==null||r.classList.toggle("song-mode",F.mode==="song");let a=t.querySelector(".song-again");if(F.mode==="free"){F.seq=[],F.busy=!1,_a(t,""),a&&(a.hidden=!0);return}F.level=2,Dc(t)},replay(e){F.mode==="song"&&!F.busy&&(F.pos=0,As(e))}},garden:{id:"garden",name:"Flower garden",icon:M.garden,intro:"Plant the seeds and water them!",view(){return _e={tool:"",stage:[0,0,0,0,0]},l`<div class="reward garden" role="group" aria-label="Flower garden">
        <p class="garden-status" aria-live="polite">Take the seeds and plant one in each pot.</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${u(ig)}<b>Seeds</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${u(sg)}<b>Water</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0,1,2,3,4].map(e=>l`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${e}"
                data-drop="pot-${e}"
                aria-label="Pot ${e+1}: empty"
              >
                ${u(Qc(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){_e.tool=_e.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let r=a.dataset.arg===_e.tool;a.classList.toggle("held",r),a.setAttribute("aria-pressed",String(r))}),ee.tap()},pot(e,t,a=_e.tool){var n;let r=t.querySelector(`.garden-pot[data-arg="${e}"]`),o=d=>{let p=t.querySelector(".garden-status");p&&(p.textContent=d)};if(!r)return;let i=_e.stage[e];if(i===3)return o("That one is in flower!");if(!a)return o(i?"Take the water can.":"Take the seeds first.");if(a==="seeds"&&i>0)return o("This pot has a seed. It needs water.");if(a==="water"&&i===0)return o("Plant a seed first.");if(_e.stage[e]=i+1,r.innerHTML=Qc(_e.stage[e],e)+(a==="water"?ng:""),r.setAttribute("aria-label",`Pot ${e+1}: ${["empty","a seed","a shoot","a flower"][_e.stage[e]]}`),a==="water"?ee.note(e+_e.stage[e]*2,"marimba"):ee.tap(),_e.stage[e]===3&&ee.right(),!_e.stage.filter(d=>d<3).length){o("Your garden is full of flowers! 🦋"),(n=t.querySelector(".garden"))==null||n.classList.add("bloomed"),ee.finish();return}o(_e.stage.some(d=>d===0)?a==="seeds"?"Planted! Plant the next one, or water it.":"It’s growing! Water it again.":"Water them until they all flower.")},drop(e,t,a){let r=/^pot-(\d)$/.exec(t||"");r&&(e==="seeds"||e==="water")&&this.pot(Number(r[1]),a,e)}}},Rc=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],_e={tool:"",stage:[0,0,0,0,0]},ig='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',sg='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',ng='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function Qc(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(i=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${Rc[t%Rc.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${i} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var lg=["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],dg=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],cg=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],pg=[2,0,5,3,6,4,1,7],F={mode:"free",seq:[],pos:0,busy:!1,level:2};function Yc(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function qc(e,t){ee.instrument(cg[t],ka[pg[t]]),Yc(e)}function _a(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function Dc(e){let t=x(Date.now()),a=[];for(;a.length<F.level;){let r=t.int(T.length);r!==a.at(-1)&&a.push(r)}F.seq=a,F.pos=0,As(e)}function As(e){F.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),_a(e,"Listen and watch…");let a=e.querySelectorAll(".music-ring .ring-kid"),r=Ge()?900:750;F.seq.forEach((o,i)=>setTimeout(()=>{var s;!((s=a[o])!=null&&s.isConnected)||F.mode!=="song"||(a[o].classList.add("lead"),qc(a[o],o),setTimeout(()=>a[o].classList.remove("lead"),r-150))},400+i*r)),setTimeout(()=>{F.mode==="song"&&(F.busy=!1,_a(e,`Your turn! Play the song: ${F.seq.length} notes.`),t&&(t.hidden=!1))},400+F.seq.length*r)}var Is=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","Partner-assisted pointing","The child points, looks, signs, says or uses their communication aid; a grown-up taps that choice."]],Ns=[["big","Large targets: bigger buttons and pictures, with more space between them"],["slow","Extra time: slower switch scanning, a longer rest to choose, longer pauses between turns"],["calm","Fewer choices at once (often two) and a plainer screen"]],Cs=[["touch","Touch or mouse"],["switch","One switch"],["dwell","Look or rest"],["adult","Partner points"]];var Tt={"market-stall":{when:"At snack time",aim:"Practise making a choice",need:"Two snacks your child likes and can have now.",steps:"Put two available snacks where your child can see them. Ask once, “Which would you like?” Give them time to respond. They can look, point, sign, speak, or use their communication device. Give them the one they choose. If they change their mind, you can honour that too.",say:"“Which would you like?” (once, then wait)",answer:"A long look at one snack, a reach or point, a sign, a word or sound, or a button on their device. Any of these is a choice.",stuck:"Hold one snack up in each hand and ask once more. If they are not interested today, that is fine: try again another time."},"backpack-hunt":{when:"Getting ready to go out",aim:"Practise packing two things",need:"Their bag, and two real things they need for the trip (for example a water bottle and a hat).",steps:"Put the bag down where you both can reach it. Name the two things once: “We need your water bottle and your hat.” Give them time to find each one and put it in the bag. Then look in the bag together and check: “Water bottle, yes. Hat, yes. All packed.”",say:"“We need your … and your …” Then, when checking: “… yes. … yes. All packed.”",answer:"They fetch, point to or name one of the things, or put it in the bag. One thing at a time is fine, in either order.",stuck:"Point to where the thing is, or hold it up, then let them be the one who puts it in the bag. Next time, try just one thing."},"barrier-build":{when:"Playing at a table",aim:"Practise telling and listening",need:"Two sets of the same few blocks (start with two each), and a book standing up between you.",steps:"Build something small with your blocks behind the book, where your child cannot see it. Tell them how to build the same thing, one block at a time: the colour, then “on top” or “next to”. Lift the book away and compare together. Then swap: your child builds one in secret and tells you. Build exactly what you understood.",say:"“Red at the bottom. Blue on top.” Then, when comparing: “Same?” or “What is different?”",answer:"Pointing to a block or a picture, a sign, a word, a button on their device, or showing with their hands. Any of these is telling.",stuck:"Use just two blocks, or let the book be lower so they can peek at the first one. If a building does not match, that is fine: talk about what is different and change it together."},"tell-my-day":{when:"At home time or tea time",aim:"Practise telling someone about the day",need:"Two or three photos from today (or quick drawings), and a listener who was not there.",steps:"Lay the pictures out in order: who was there, what happened, how it ended. Tell one of your own first. Then let your child tell theirs, pointing to each picture. The listener asks one question, such as “What was the best bit?”, and waits for the answer.",say:"“Tell Dad about the playground.” … (point to the next picture and wait) … “What was the best bit?”",answer:"Words, signs, pointing to each picture, or their communication aid. A whole story in any of these counts.",stuck:"Point to the next picture and wait. If needed, start the sentence (“I went down…”) and let them finish it in their own way."},"enough-for-everyone":{when:"At lunch or snack time",aim:"Practise giving one to each person",need:"Real cups (or plates, or spoons), a few more than there are people.",steps:"Set the first places yourself, saying “One for you, one for you.” Then let your child give out the rest: one for each person sitting down. Ask “Does everyone have one?” and let them check by looking or pointing at each person. When someone new sits down, ask again.",say:"“One for you.” … “Does everyone have one?” … “Who still needs one?”",answer:"Putting a cup in front of each person, pointing at each person in turn, saying or signing “one”, or showing on their device who still needs one. Any of these counts.",stuck:"Point to the next person without a cup and wait. If two cups land at one place, ask that person “How many do you have?” and let your child take one back."},"something-missing":{when:"At craft time (or snack time)",aim:"Practise solving a small problem",need:"Real art materials with one thing left out: paint and paper without the brush, and a sponge nearby. (At snack time: a yoghurt without a spoon.)",steps:"Put everything out except the one thing. Say “Here you are” and wait, without hinting. If they ask for it, give it straight away. If they find something else that works, let them use it. If they come to you for help, look for it together. If they say they are finished, accept it and tidy up. Otherwise, enjoy the painting.",say:"“Here you are.” (then wait) Afterwards: “You asked for the brush!” or “You found another way!”",answer:"Looking at you or at the missing thing, reaching, pointing, a sign, a word, their device, fetching something else, pulling you along to help, or showing “finished”. Any of these is an answer.",stuck:"Wait a little longer, then hold up the missing thing and say its name once. Keep it light: the point is a small problem with a happy ending, not a test."},"take-turns":{when:"Playing together",aim:"Practise taking turns",need:"About ten blocks (or cups or boxes to stack), on the floor or a table between you.",steps:"Sit near your child. Put one block down and say “My turn.” Slide the next block towards them and say “Your turn.” Wait. Keep going, one block each, until the tower falls or they have had enough. Knocking it down together can be the fun ending.",say:"“My turn.” … “Your turn.” (then wait)",answer:"They add the block, push it towards the tower, hand it back for you to place, or look at where it should go. Any of these is their turn.",stuck:"Slide the block a little closer, point to the tower and wait again. If they take two turns or want to build alone, that is fine: join in with “My turn” next time. If they lose interest, stop and try another day."}};var St={"market-stall":{title:"Offering a choice at snack time",kid:"mia",items:["apple","banana"],chosen:1,wait:10,answerAt:6,steps:[{scene:"set",caption:"Put two snacks your child can have on the table, where they can see both. Sit or crouch at their level."},{scene:"ask",you:"Which would you like?",caption:"Ask once, then stop talking. Keep your hands still, so the snacks stay where they are."},{scene:"wait",caption:"Wait up to ten seconds. Count slowly in your head and look at your child. It will feel long; the quiet gives them time to look, decide and answer. When they answer, stop counting."},{scene:"answer",caption:"Mia points to the banana. A point is an answer. So is a long look, a reach, a sign, a word or a button on their device. They do not need to say the word first."},{scene:"give",you:"Banana.",caption:"Give them the one they chose straight away, and name it once: “Banana.”"},{scene:"change",you:"Apple, then.",caption:"If they reach for the other one, swap it: “Apple, then.” Changing their mind is allowed. If nothing happens after the wait, hold one snack up on each side and ask once more, or try another time."}]}};var R=null,Vc=e=>!!St[e],ei=()=>!!R&&R.hash===location.hash,Fc=e=>T.find(t=>t.id===e.kid)||T[0];function Jo(){R!=null&&R.timer&&clearInterval(R.timer),R&&(R.timer=null)}function hg(){Jo(),R.t=0,R.timer=setInterval(()=>{if(!ei())return ti(!1);R.t++,R.t>=St[R.id].answerAt&&Jo();let e=document.querySelector(".rh-scene"),t=document.querySelector(".rh-status");e&&(e.innerHTML=String(Gc())),t&&(t.textContent=Zc())},1e3)}function Zc(){let e=St[R.id],t=Fc(e);return R.t>=e.answerAt?`${t.name} pointed after ${e.answerAt} seconds. Stop counting and answer the point.`:R.t?`${R.t}… ${t.name} is looking at the snacks.`:"Start counting now."}function Gc(){let e=St[R.id],t=e.steps[R.step],a=Fc(e),r=t.scene,o=r==="answer"||r==="wait"&&R.t>=e.answerAt,i=r==="give"?e.chosen:r==="change"?1-e.chosen:-1;return l`<div class="rh-room">
    <div class="rh-kid">${u(B(a,"happy"))}</div>
    <div class="rh-table"></div>
    ${e.items.map((s,n)=>l`<div
          class="rh-item rh-item-${n} ${n===i?"given":""} ${r==="change"&&n===e.chosen?"back":""} ${o&&n===e.chosen?"chosen":""}"
        >
          ${y(s)}
          ${o&&n===e.chosen?l`<span class="rh-tag"><span aria-hidden="true">👉</span> ${a.name} points</span>`:""}
        </div>`)}
    ${t.you?l`<p class="rh-you"><small>You:</small> “${t.you}”</p>`:""}
    ${r==="wait"?l`<div class="rh-clock ${R.t>=e.answerAt?"stopped":""}" style="--p:${R.t/e.wait}">
          <b>${R.t}</b><small>of ${e.wait} s</small>
        </div>`:""}
  </div>`}function Gr(){if(!R)return"";if(!ei())return ti(!1),"";let e=St[R.id],t=e.steps[R.step],a=R.step===e.steps.length-1;return l`<div class="break rh" role="dialog" aria-modal="true" aria-labelledby="rh-title">
    <div class="break-card rh-card">
      <p class="why-for">For grown-ups · about a minute</p>
      <h2 id="rh-title" tabindex="-1">Show me one turn</h2>
      <p class="rh-sub">${e.title}</p>
      <div class="rh-scene" aria-hidden="true">${Gc()}</div>
      <p class="rh-step-n">Step ${R.step+1} of ${e.steps.length}</p>
      <p class="rh-caption" aria-live="polite">${t.caption}</p>
      ${t.scene==="wait"?l`<p class="rh-status" role="status">${Zc()}</p>`:""}
      <div class="rh-nav">
        <button class="soft-btn" data-act="rhBack" ${R.step?"":"disabled"}>← Back</button>
        ${t.scene==="wait"?l`<button class="soft-btn" data-act="rhWait">↻ Watch the wait again</button>`:""}
        ${a?l`<button class="big-btn go" data-act="rhClose">✓ Done</button>`:l`<button class="big-btn go" data-act="rhNext">Next →</button>`}
      </div>
      ${a?"":l`<button class="soft-btn rh-close" data-act="rhClose">Close</button>`}
    </div>
  </div>`}function Uc(e){e.key==="Escape"&&R&&(e.preventDefault(),ti(!0))}function Hs(e){var t,a;R.step=e,R.t=0,Jo(),j(),St[R.id].steps[e].scene==="wait"&&hg(),(t=document.activeElement)!=null&&t.closest(".rh-card")||(a=document.querySelector('.rh-card [data-act="rhNext"], .rh-card [data-act="rhClose"]'))==null||a.focus()}function ti(e){var r;if(!R)return;let t=R.from;if(Jo(),removeEventListener("keydown",Uc,!0),R=null,!e)return;j();let a=document.querySelector(t);(r=a==null?void 0:a.closest("details"))==null||r.setAttribute("open",""),a==null||a.focus()}var ai={rehearse(e){var t;St[e]&&(R={id:e,step:0,t:0,timer:null,hash:location.hash,from:`[data-act="rehearse"][data-arg="${e}"]`},addEventListener("keydown",Uc,!0),j(),(t=document.getElementById("rh-title"))==null||t.focus())},rhNext(){R&&Hs(Math.min(R.step+1,St[R.id].steps.length-1))},rhBack(){R&&Hs(Math.max(R.step-1,0))},rhWait(){R&&Hs(R.step)},rhClose(){ti(!0)}};function _c(e,t=!0){return St[e]?l`<p class="rh-open">
    <button class="soft-btn" data-act="rehearse" data-arg="${e}">
      <span aria-hidden="true">▶</span> Show me one turn
    </button>
    ${t?l`<span class="small">
          A one-minute example: what to say, how long to wait, and what to do when your child points instead
          of speaking.</span
        >`:""}
  </p>`:""}var Ps=()=>new Date().toDateString(),Kc=()=>Y().home||{saved:[],done:{}},fg=e=>Kc().saved.includes(e),Xc=e=>Kc().done[e]===Ps();function ri(e,t){var i;let a=Tt[e];if(!a)return"";let r=Xc(e),o=fg(e);return l`<article class="home-card" id="home-card-${e}" aria-labelledby="home-card-${e}-h">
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
    <p class="home-game small">Goes with the game ${((i=V(e))==null?void 0:i.activity)||""}.</p>
    <div class="home-actions">
      ${Vc(e)?l`<button class="soft-btn" data-act="rehearse" data-arg="${e}">
            <span aria-hidden="true">▶</span> Show me one turn
          </button>`:""}
      <button class="soft-btn" data-act="homeSave" data-arg="${e}" aria-pressed="${o}">
        <span aria-hidden="true">${o?"✓":"💾"}</span> ${o?"Saved":"Save"}
      </button>
      <button class="soft-btn" data-act="homePrint" data-arg="${e}">
        <span aria-hidden="true">🖨</span> Print
      </button>
      <button class="soft-btn" data-act="homeDone" data-arg="${e}" aria-pressed="${r}">
        <span aria-hidden="true">✓</span> Done for today
      </button>
    </div>
    <p class="home-status small" role="status">
      ${r?"Marked done for today.":o?t==="offer"?"Saved. You can find it again in Grown-ups → Today.":"Saved on this device.":""}
    </p>
  </article>`}var Jc=e=>e.find(t=>Tt[t]&&!Xc(t))||null;function ep(e,t){if(!Tt[e])return"";let a=Tt[e];return l`<section class="home-offer" aria-label="Try it at home">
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
    <div id="home-offer-card" ${t?"":"hidden"}>${t?ri(e,"offer"):""}</div>
  </section>`}var oi={homeSave(e){Tt[e]&&(X(t=>{t.home||(t.home={saved:[],done:{}}),t.home.saved=t.home.saved.includes(e)?t.home.saved.filter(a=>a!==e):[...t.home.saved,e]}),j())},homeDone(e){Tt[e]&&(X(t=>{t.home||(t.home={saved:[],done:{}}),t.home.done[e]===Ps()?delete t.home.done[e]:t.home.done[e]=Ps()}),j())},homePrint(e){let t=document.getElementById("home-card-"+e);if(!t)return;document.documentElement.classList.add("printing-card"),t.classList.add("print-me");let a=()=>{document.documentElement.classList.remove("printing-card"),t.classList.remove("print-me"),removeEventListener("afterprint",a)};addEventListener("afterprint",a);try{window.print()}catch{a()}}};var Os=e=>location.hash=e;function tp(e,t){let a=Ke();return t&&a[Pt(t)]?fe(t):fe(e)}var ap=e=>e!=null&&e.band?` look look-${e.band==="5-8"?"explorer":"lab"}`:"";function Ka({tryGoal:e=null,kid:t=null,game:a=null}={}){var Fs;let r=Y(),o=!e&&t&&T.find(b=>b.id===t)||null,i=e?xn(e):o?Ii(r,a?[a]:no(o,r.child).goals):a?Ii(r,[a]):wn(r),s=(r.child.rewards||[]).filter(b=>ue[b]),n=null,d=!1,p=e||o||a||s.length<2?"task":"choose";if(!e&&s.length&&p==="task"){let b=(Fs=[...r.sessions].reverse().find(v=>v.r))==null?void 0:Fs.r;i.reward=s[(s.indexOf(b)+1)%s.length]||s[0]}let h=null,c=null,f=!1,g=!1,m=!1,$=!0,z=!1,L=null,se=()=>i.activities[i.index],ye=()=>V(se().goalId),ae=()=>Pe[ye().template],Es=()=>{let b=Y().goals.find(v=>v.id===se().goalId)||{id:se().goalId,targets:null,learned:[]};return i.mode?{...b,mode:i.mode}:b};function _r(){let b=se(),v=ye(),N=b.hold!=null;b.cur=N?b.hold:b.done,h=ae().make({goal:v,state:Y(),entry:Es(),round:b.cur,seed:N?b.seed+(b.done+1)*101:b.seed,activity:b,friend:(o==null?void 0:o.name)||""}),z=!0;let D=Oc(Y(),v.id,h.target);c={level:D,used:D,wrong:0,wrongId:null,wrongSay:"",done:!1},f=!1}function ga(){if(!(!h||g)){if(c!=null&&c.done&&c.doneSay)return fe(c.doneSay);tp(ae().say(h,c),ae().id==="find"&&!h.letter?h.target:null)}}let Rs=()=>c!=null&&c.done&&c.doneSay?c.doneSay:ae().say(h,c);function hi(){p="task",_r(),j(!0),ga()}function xp(b){let v=se();if(v.help=Math.max(v.help||0,c.used),e)return;let N=ye();X(D=>{var Mt,Kr;let ne={t:Date.now(),g:N.id,x:String(h.target??""),ok:b,p:c.used,w:c.wrong},Z=(Kr=(Mt=ae()).how)==null?void 0:Kr.call(Mt,h);Z&&(ne.how=Z),D.trials.push(ne)})}let Qs=null,ht=()=>!!Y().child.voice,fi=()=>Y().child.talk==="all",Ds=b=>fi()||String(b).trim().split(/\s+/).length<=4;function ma(b,v=!1){var Mt;let N=L==null?void 0:L.querySelector(".stage");if(!N||!b)return;let D=N.querySelector(".say-caption"),ne=((Mt=L.querySelector(".say-text"))==null?void 0:Mt.textContent)||"";if(!v&&ne.includes(b.trim())){D==null||D.classList.add("gone");return}D||(D=document.createElement("p"),D.className="say-caption",D.setAttribute("aria-hidden","true"),N.append(D)),D.textContent=b,D.classList.remove("gone"),clearTimeout(Qs);let Z=ht()?4500:Math.max(6e3,2500+b.length*70);Qs=setTimeout(()=>D.classList.add("gone"),Z)}async function ui(b){var N,D,ne;if(!b||!c||c.done)return;let v=ae();if(b==="say"){j(),ga();return}if(b==="step"){ee.tap(),c.wrongId=null,j();let Z=c.sayNow||((N=v.stepSay)==null?void 0:N.call(v,h,c));c.sayNow=null,Z&&(ma(Z),Ds(Z)&&fe(Z));return}if(b==="miss"){c.wrong++,ee.again(),j();let Z=c.sayNow;c.sayNow=null,Z&&(ma(Z),Ds(Z)&&fe(Z));return}if(b==="wrong"){c.wrong++,ee.again(),c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),j();let Z=c.wrongSay||"Not that one.";c.wrongSay="",ma(c.level>=3?`${Z} ${v.model(h,c)}`:Z),fi()?await fe(c.level>=3?`${Z} ${v.model(h,c)}`:`${Z} ${v.say(h,c)}`):c.level>=3&&await fe(v.model(h,c));return}if(b==="right"){c.done=!0,c.wrongId=null,f=!0,(D=v.after)==null||D.call(v,h,c,se()),xp(!0),se().done++,ee.right();let Z=c.sayNow;if(c.sayNow=null,c.doneSay=v.doneSay?v.doneSay(h,c):Z?`${Z} ${v.praise(h)}`:v.praise(h),j(),(ne=L==null?void 0:L.querySelector(".stage"))==null||ne.classList.add("cheer"),await fe(c.doneSay),Ke()[Pt("well done")]&&await tp("","well done"),Ge()?await Xt(600):ht()?fi()||await Xt(1400):await Xt(Math.max(1400,Math.min(3e3,c.doneSay.length*35))),await Xt(Ge()?300:700),Y().child.slow&&await Xt(1500),!Ge()&&v.linger&&await Xt(v.linger(h)),!$)return;yp()}}function yp(){let b=se();if(b.done<b.trials){_r(),j(),ga();return}if(ee.token(),i.index++,i.index<i.activities.length){p="between",j(!0),fe(`Next: ${ye().activity}.`),setTimeout(()=>$&&p==="between"&&!g&&hi(),(Ge()?1200:2200)+(Y().child.slow?2e3:0));return}kp()}function kp(){if(e||!i.reward)return qs();p="reward",j(!0),ee.finish(),fe(`All done! Now it’s time for ${ue[i.reward].name.toLowerCase()}. ${ue[i.reward].intro}`)}function Ys(b){return i.activities.slice(0,i.index+1).map((v,N)=>{let D=b&&N===i.index&&v.done<v.trials&&p==="task";return{g:v.goalId,d:v.done,of:v.trials,p:Math.max(v.help||0,D&&c?c.used:0),...D?{at:v.done+1}:{}}})}function qs(){p="end",n=Jc(i.activities.filter(v=>v.done>0).map(v=>v.goalId)),e||X(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(N=>N.done>=N.trials).length,of:i.activities.length,r:i.reward,a:Ys(!1),...o?{k:o.id}:{}})}),j(!0),ee.finish();let b=Y().child.name;fe(e?"Finished.":`You did it${b?", "+b:""}! Well done!${o?` Thank you for playing with ${o.name}.`:""}`)}function Vs(b){var ne;if(p!=="task"||f||g||!h||c.done)return;let[v,N]=(b==null?void 0:b(h,c))||[],D=v&&((ne=ae().act)==null?void 0:ne[v]);D&&ui(D.call(ae().act,h,c,N,se(),ye()))}function $p(){let b=i.activities.slice(0,i.index+1);!e&&(b.some(v=>v.done)||p==="task"&&c)&&X(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(N=>N.done>=N.trials).length,of:i.activities.length,r:null,stopped:!0,a:Ys(!0),...o?{k:o.id}:{}})}),Os(e?"#/grown/library":"#/")}function gi(){let b=i.activities.map((v,N)=>{let D=V(v.goalId),ne=N<i.index?"done":N===i.index&&p!=="reward"&&p!=="end"?"now":"later";return l`<li
        class="sched ${ne}"
        aria-label="${D.activity}${ne==="done"?", done":ne==="now"?", now":""}"
      >
        <span class="sched-icon">${u(ne==="done"?M.done:Pe[D.template].icon)}</span
        ><span class="sched-name">${D.activity}</span>
      </li>`});return i.reward&&b.push(l`<li
          class="sched reward-step ${p==="reward"?"now":"later"}"
          aria-label="Then: ${ue[i.reward].name}"
        >
          <span class="sched-icon">${u(ue[i.reward].icon)}</span
          ><span class="sched-name">${ue[i.reward].name}</span>
        </li>`),l`<ol class="schedule" aria-label="Today’s plan">
      ${b}
    </ol>`}function vp(){let b=se();return b?l`<div class="tokens" role="img" aria-label="${b.done} of ${b.trials} stars">
      ${Array.from({length:b.trials},(v,N)=>l`<span class="token ${N<b.done?"got":""} ${N===b.done-1&&(c!=null&&c.done)?"new":""}"
            >${u(va(N<b.done))}</span
          >`)}
    </div>`:""}function Tp(){return l`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(b=>{let v=V(b.goalId);return l`<li>
            <span class="choose-game-icon" aria-hidden="true">${u(Pe[v.template].icon)}</span
            >${v.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${s.map(b=>l`<button class="reward-choice" data-act="reward" data-arg="${b}">
              ${u(ue[b].icon)}<b>${ue[b].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function Sp(){let b=ye();return l`<section class="play between scan-zone${ap(b)}">
      ${gi()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${u(Pe[b.template].icon)}</span>
        <h1 tabindex="-1">${b.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function Mp(){let b=ye(),v=ae();return l`<section class="play task scan-zone${ap(b)}" data-template="${v.id}">
      <header class="play-top">
        ${o?l`<span class="buddy ${c.done?"cheer":""}" aria-label="Playing with ${o.name}"
              >${u(B(o,"happy","",le(Y().child)))}<b>${o.name}</b></span
            >`:""}
        ${e?l`<p class="trying">
              Trying: <b>${b.activity}</b><span class="wide-only"> (not saved to progress)</span>
            </p>`:gi()}
        <span class="grown-tools">
          <button
            class="top-tool voice-switch ${ht()?"":"off"}"
            data-act="voiceSwitch"
            aria-pressed="${ht()?"true":"false"}"
            aria-label="${ht()?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
          >
            ${ht()?l`<span aria-hidden="true">🔊</span><span class="wide-only"> Voice on</span>`:l`<span aria-hidden="true">🔇</span><span class="wide-only"> Voice off</span>`}
          </button>
          <button class="top-tool why-btn" data-act="why" aria-label="Grown-up notes and controls">
            <span aria-hidden="true">📖</span><span class="wide-only"> Grown-up</span>
          </button>
        </span>
        ${vp()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${b.activity}</h1>
      <p class="say-line" ${ht()?"":l`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true"
          >${c.done&&c.doneSay?v.donePic?u(v.donePic(h,c)):Et("finished"):"💬"}</span
        ><span class="say-text">${Rs()}</span>
      </p>
      <div class="stage ${c.done?"cheer":""}" data-help="${c.level}">
        ${v.view(h,c,se(),b)}
      </div>
      <footer class="play-tools ${v.undo||v.other?"has-choice":""}">
        <button class="tool help-btn" data-act="help" ${c.level>=3||c.done?"disabled":""}>
          ${De("help")}
        </button>
        <button
          class="tool"
          data-act="again"
          aria-label="${ht()?"Again: say the instruction again":"Again: show the instruction again"}"
        >
          ${De("again")}
        </button>
        <button class="tool" data-act="pause">${De("break")}</button>
        <button class="tool stop" data-act="stop" aria-label="Finished: stop playing for now">
          ${De("finished")}
        </button>
        ${v.undo||v.other?Lp(v):""}
        ${c.level?l`<span class="help-level" aria-live="polite">Help: ${Zr[c.level]}</span>`:""}
      </footer>
      ${g?ei()?Gr():m?jp():Ip():""}
    </section>`}function Lp(b){let v=N=>!c.done&&!f&&!!(N!=null&&N(h,c));return l`<span class="choice-tools">
      ${b.undo?l`<button class="tool change-btn" data-act="changeAnswer" ${v(b.undo)?"":"disabled"}>
            ${De("change")}
          </button>`:""}
      ${b.other?l`<button class="tool else-btn" data-act="somethingElse" ${v(b.other)?"":"disabled"}>
            ${De("else")}
          </button>`:""}
    </span>`}function jp(){let b=ye(),v=Pc[b.id]||[];return l`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">For grown-ups</p>
        <h2 id="why-title">Why “${b.activity}”?</h2>
        <section>
          <h3>How to help</h3>
          <p>${b.how}</p>
          ${_c(b.id)}
        </section>
        ${Ap()}
        <section>
          <h3>What it practises</h3>
          <p>${b.why}</p>
        </section>
        <section>
          <h3>Away from the screen</h3>
          <p>${b.away}</p>
        </section>
        <section>
          <h3>What the research says</h3>
          <p>${b.evidence}</p>
          ${v.length?l`<ul class="why-sources">
                ${v.map(([N,D])=>l`<li><a href="${D}" target="_blank" rel="noopener noreferrer">${N}</a></li>`)}
              </ul>`:""}
        </section>
        <p class="why-limits">
          The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a
          game helps them; that is for you and the child’s teacher or therapist to judge.
        </p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
      </div>
    </div>`}function zp(){let b=Y().child;return l`<fieldset class="why-modes why-answer">
      <legend>How does the child answer?</legend>
      ${Cs.map(([v,N])=>l`<label class="why-mode ${b.access===v?"on":""}"
            ><input
              type="radio"
              name="answer-way"
              value="${v}"
              data-act="answerWay"
              data-arg="${v}"
              ${b.access===v?"checked":""}
            /><b>${N}</b></label
          >`)}
      ${[["big","Large targets"],["slow","Extra time"]].map(([v,N])=>l`<label class="why-mode ${b[v]?"on":""}"
            ><input type="checkbox" data-act="answerAid" data-arg="${v}" ${b[v]?"checked":""} /><b
              >${N}</b
            ></label
          >`)}
      <small>Your child keeps the same turn and the same level.</small>
    </fieldset>`}function Ap(){var D,ne;let b=ae(),v=se(),N=Es().mode||((ne=(D=b.modes)==null?void 0:D[0])==null?void 0:ne[0]);return l`<section class="why-controls">
      <h3>Grown-up controls</h3>
      ${zp()}
      ${b.modes?l`<fieldset class="why-modes">
            <legend>How to play</legend>
            ${b.modes.map(([Z,Mt,Kr])=>l`<label class="why-mode ${N===Z?"on":""}"
                  ><input
                    type="radio"
                    name="play-mode"
                    value="${Z}"
                    data-act="mode"
                    data-arg="${Z}"
                    ${N===Z?"checked":""}
                  /><b>${Mt}</b><small>${Kr}</small></label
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
    </section>`}function Ip(){return l`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">${Et("break")}</div>
        <h2>Break</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function Np(){return l`<section class="play reward-screen scan-zone">
      ${gi()}
      <h1 tabindex="-1">${ue[i.reward].intro}</h1>
      ${ue[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">${De("finished")}</button>
    </section>`}function Cp(){let b=Y().child.name,v=i.activities.reduce((N,D)=>N+D.done,0);return l`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${T.map((N,D)=>l`<span class="end-kid" style="--i:${D}">${u(B(N))}</span>`)}
      </div>
      <h1 tabindex="-1">
        ${Et("finished")} ${e?"Finished":`Finished! You did it${b?", "+b:""}!`}
      </h1>
      <p class="end-stars" role="img" aria-label="${v} stars">
        ${Array.from({length:Math.min(v,12)},()=>u(va(!0)))}
      </p>
      <div class="end-actions">
        ${e?l`<button class="big-btn go" data-act="library">Back to the library</button>`:l`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
      ${n?ep(n,d):""} ${Gr()}
    </section>`}return{get title(){return p==="task"?ye().activity:"Play"},render(){return p==="choose"?Tp():p==="between"?Sp():p==="reward"?Np():p==="end"?Cp():(h||_r(),Mp())},mounted(b){L=b,p==="task"&&c&&!c.done&&Wc(b.querySelector(".stage"),ae().cue(h,c),c.level)},unmount(){$=!1,Ot()},focusLost(){var b,v;return p!=="task"||!h?null:!c.done&&((v=(b=ae()).focus)==null?void 0:v.call(b,h,c))||".stage [data-act]"},focusPrefer(){var b,v;return p!=="task"||!h||!(z||h.moveFocus)?null:(z=!1,h.moveFocus=!1,((v=(b=ae()).focus)==null?void 0:v.call(b,h,c))||".stage [data-act]")},on:new Proxy({reward(b){i.reward=b,ee.tap(),fe(`${ue[b].name} at the end. Let’s play!`),hi()},startNext(){hi()},help(){!c||c.done||(c.level=Math.min(3,c.level+1),c.used=Math.max(c.used,c.level),j(),c.level>=3&&(ma(ae().model(h,c)),fe(ae().model(h,c))))},again(){!ht()&&h&&ma(Rs(),!0),ga()},voiceSwitch(){let b=!ht();X(v=>{v.child.voice=b,v.child.voiceChosen=!0}),Ot(),j(),b?ga():h&&ma("Voice off. A grown-up can read the words aloud.",!0)},pause(){g=!0,m=!1,Ot(),j()},why(){g=!0,m=!0,Ot(),j()},resume(){g=!1,m=!1,j(),ga()},changeAnswer(){Vs(ae().undo)},somethingElse(){Vs(ae().other)},answerWay(b){Cs.some(([v])=>v===b)&&(X(v=>{v.child.access=b}),j())},answerAid(b){b!=="big"&&b!=="slow"||(X(v=>{v.child[b]=!v.child[b]}),j())},mode(b){var D;if(!((D=ae().modes)!=null&&D.some(([ne])=>ne===b)))return;let N=ye().id;e?i.mode=b:X(ne=>{let Z=ne.goals.find(Mt=>Mt.id===N);Z||ne.goals.push(Z={id:N,on:!1,targets:null,learned:[]}),Z.mode=b}),c.done||_r(),j()},hold(){let b=se();b.hold=b.hold!=null?null:b.cur??b.done,j()},addTurn(){se().trials++,j()},stop(){$p()},pop(b,v){ue.bubbles.pop(v,L)},note(b,v){ue.music.note(v,L)},musicMode(b){ue.music.mode(b,L)},songAgain(){ue.music.replay(L)},gardenTool(b){ue.garden.tool(b,L)},pot(b){ue.garden.pot(Number(b),L)},allDone(){qs()},...oi,...ai,homeOpen(){d=!d,j()},home(){Os("#/")},library(){Os("#/grown/library")},"again-session"(){Xe(Ka({kid:t,game:a}))}},{get(b,v){return v in b?b[v]:(N,D)=>{var Z;if(p!=="task"||f||g||!h)return;let ne=(Z=ae().act)==null?void 0:Z[v];ne&&ui(ne.call(ae().act,h,c,N,se(),ye()))}}}),drop(b,v){var N;if(p==="reward"&&((N=ue[i.reward])!=null&&N.drop))return ue[i.reward].drop(b,v,L);p!=="task"||f||g||!h||!ae().drop||ui(ae().drop(h,c,b,v,se(),ye()))}}}var rp=e=>e.ok&&e.p===0&&e.w===0;function ii(e,t){let a=V(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:de(a,t,e.child)).map(i=>{var f;let s=r.filter(g=>g.x===i),n=s.slice(-5),d=n.filter(rp).length,p=s.slice(-3),h=(f=t.learned)==null?void 0:f.includes(i),c=!h&&p.length===3&&p.every(rp);return{target:i,tries:s.length,lastFive:n.length,ownOfLastFive:d,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:h?"learned":c?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function op(e,t=14,a=null){let r=[],o=new Date;for(let s=t-1;s>=0;s--){let n=new Date(o.getFullYear(),o.getMonth(),o.getDate()-s);r.push({day:Li(n.getTime()-n.getTimezoneOffset()*6e4),date:n,levels:[0,0,0,0]})}let i=new Map(r.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let n=new Date(s.t),d=Li(n.getTime()-n.getTimezoneOffset()*6e4),p=i.get(d);p&&p.levels[Math.max(0,Math.min(3,s.p|0))]++}return r}function ip(e){let t=[];for(let a of e.goals.filter(r=>r.on&&V(r.id))){let r=V(a.id),i=ii(e,a).filter(n=>n.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let s=e.trials.filter(n=>n.g===a.id).slice(-9);s.length>=9&&s.filter(n=>n.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var sp=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],lp=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],dp=["No in-game hint","Glow hint","Pointing hint","Answer shown"],di=(e,t)=>`${e} ${t}${e===1?"":"s"}`,ug=["no in-game hint used","glow hint used","pointing hint used","answer shown by the game"];function gg(e,t){return Array.isArray(t.a)?t.a.filter(a=>V(a.g)).map(a=>{let r=V(a.g),o=t.k&&T.some(s=>s.id===t.k)?t.k:null,i=[r.activity,di(a.d|0,"turn"),ug[Math.max(0,Math.min(3,a.p|0))],a.at?`stopped during round ${a.at}`:a.d>=a.of?"finished":""].filter(Boolean);return l`<li class="session-line">
        <span>${i.join(" · ")}</span>
        <a class="soft-btn small-btn" href="${o?`#/with/${o}/${r.id}`:`#/game/${r.id}`}"
          ><span aria-hidden="true">🔁</span> Repeat this activity</a
        >
      </li>`}):l`<li>
      ${t.n} of ${t.of} ${t.of===1?"game":"games"} finished${t.stopped?" (stopped early)":""}
    </li>`}function mg(e){let t=e.sessions.slice(-5).reverse();return t.length?l`<div class="card recent-sessions">
    <h2>Recent sessions</h2>
    <ul class="session-list">
      ${t.map(a=>l`<li>
            <b
              >${Ur(a.t)}${a.k&&T.find(r=>r.id===a.k)?` · with ${T.find(r=>r.id===a.k).name}`:""}</b
            >
            <ul>
              ${gg(e,a)}
            </ul>
          </li>`)}
    </ul>
    <p class="small honest">
      “No in-game hint used” describes the game only; a grown-up may still have tapped for the child.
    </p>
  </div>`:""}var Ur=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",Xa=(e,t)=>e.goals.find(a=>a.id===t),bg=e=>rt.find(t=>t.id===e.area);function wg(e){switch(e.template){case"sort":return Object.keys(tr).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(rr);case"spy":return Object.keys(ar);case"build":return eo;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return sr;case"catch":return T.map(t=>t.id);case"sequence":return Object.keys(ba);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(ut);case"pack":return Object.keys(Aa);case"social":return Object.keys(br);case"move":return Object.keys(xr);case"help":return Object.keys(kr);case"story":return Object.keys($r);case"model":return Object.keys(Sr);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(Mr);case"soundbox":return Object.keys(Lt);case"thermo":return Object.keys(jr);case"turns":return Object.keys(zr);case"barrier":return Object.keys(cp);case"missing":return Object.keys(pp);case"enough":return Object.keys(hp);case"myday":return Object.keys(pt);case"find":return e.variant==="letter"?ft:null;default:return null}}var cp={tower:"Towers (on top)",row:"Rows (next to)",mixed:"Both (on top and next to)"},pp={paint:"Painting: the brush is missing",water:"Watering: the can is missing"},hp={cup:"Cups",plate:"Plates",spoon:"Spoons"};function pi(e,t){var a,r,o,i,s,n,d,p,h,c,f,g;if(e.template==="sort")return t.split("|").map(m=>{var $;return(($=tr[m])==null?void 0:$.name)||m}).join(" / ");if(e.template==="place")return rr[t]||t;if(e.template==="sequence")return((a=ba[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((r=ut[t])==null?void 0:r[0])||""})`;if(e.template==="pack")return((o=Aa[t])==null?void 0:o.name)||t;if(e.template==="social")return((i=br[t])==null?void 0:i.name)||t;if(e.template==="move")return((s=xr[t])==null?void 0:s.name)||t;if(e.template==="help")return((n=kr[t])==null?void 0:n.name)||t;if(e.template==="story")return((d=$r[t])==null?void 0:d.title)||t;if(e.template==="model")return((p=Sr[t])==null?void 0:p.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((h=Mr[t])==null?void 0:h.title)||t;if(e.template==="soundbox")return`${t} (${(Lt[t]||[]).join("-")})`;if(e.template==="thermo")return((c=jr[t])==null?void 0:c.text)||t;if(e.template==="turns")return`Build ${((f=zr[t])==null?void 0:f.name)||t}`;if(e.template==="barrier")return cp[t]||t;if(e.template==="missing")return pp[t]||t;if(e.template==="enough")return hp[t]||t;if(e.template==="myday")return((g=pt[t])==null?void 0:g.name)||t;if(e.variant==="letter")return`${t} (${to[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let m=T.find($=>$.id===t);return e.variant==="clue"?`${(m==null?void 0:m.name)||t} (${za[t]})`:(m==null?void 0:m.name)||t}return w(t)}var li=e=>["find","spy","ask","build","myday"].includes(e.template)&&e.variant!=="letter";function ci(e="today"){sp.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=Y();return l`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?l` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${sp.map(([o,i])=>l`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?l`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${xg()} ${t.message?l`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${$g[e](r,t)}</div>
        ${Gr()}
      </section>`},mounted(){t.message=""},on:{...fp(t),...oi,...ai,field(r,o){let i=o.dataset.key;X(s=>{s.child[i]=o.type==="range"||i==="activities"?Number(r):r}),j()},band(r){X(o=>{o.child.band=r||""}),j()},check(r,o){X(i=>{i.child[o.dataset.key]=!!r,o.dataset.key==="voice"&&(i.child.voiceChosen=!0)}),j()},progressGoal(r){t.progressGoal=r||null,j()},query(r){t.query=r,j()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{tn(i),t.message="Practice file restored."}catch(s){t.message=s.message||"That file could not be read."}j()})},photo(r,o){let i=r==null?void 0:r[0];i&&yg(i).then(s=>{ir(pr(o.dataset.target),s),t.message="Photo saved on this device.",j()})}}}}function xg(){var t;let e=Js();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":l`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function fp(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(s=>s.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){X(o=>{let i=a(o,r);i.on=!i.on,i.on&&(i.picked=Date.now())}),j()},todayAdd(r){V(r)&&(X(o=>{var n;let i=new Date().toDateString(),s=((n=o.child.todayAdd)==null?void 0:n.d)===i?o.child.todayAdd.ids||[]:[];o.child.todayAdd={d:i,ids:s.includes(r)?s.filter(d=>d!==r):[...s,r]}}),j())},openTarget(r){e.open=e.open===r?null:r,j()},addTarget(r){let[o,i]=r.split("::");X(s=>{var h;let n=a(s,o),d=V(o),p=(h=n.targets)!=null&&h.length?n.targets:[...de(d,null,s.child)];p.includes(i)||p.push(i),n.targets=p}),e.query="",j()},removeTarget(r){let[o,i]=r.split("::");X(s=>{var h;let n=a(s,o),d=V(o),p=((h=n.targets)!=null&&h.length?n.targets:[...de(d,null,s.child)]).filter(c=>c!==i);n.targets=p.length?p:null}),e.open=null,j()},resetTargets(r){X(o=>{a(o,r).targets=null}),j()},learned(r){let[o,i]=r.split("::");X(s=>{let n=a(s,o);n.learned=t(n.learned||[],i)}),j()},real(r){X(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),j()},removePhoto(r){ir(pr(r),null),j()},async rec(r){e.recording=r,j();try{let o=await un(3);ir(Pt(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,j()},listen(r){fe(r,{force:!0})},unrecord(r){ir(Pt(r),null),j()},access(r){X(o=>{o.child.access=r}),j()},helpStyle(r){X(o=>{o.child.help=r}),j()},reward(r){X(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),j()},letter(r){X(o=>{o.child.taught=ft.filter(i=>t(o.child.taught,r).includes(i))}),j()},exportFile(){let r=new Blob([en()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",j()},askReset(){e.confirmReset=!e.confirmReset,j()},reset(){Xs(),e.confirmReset=!1,e.message="Everything was cleared from this device.",j()},print(){window.print()},tryVoice(){fe("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function yg(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),s=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-s)/2,(o.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}function kg(e){var r;let t=(((r=e.home)==null?void 0:r.saved)||[]).filter(o=>Tt[o]),a=Object.keys(Tt).filter(o=>!t.includes(o));return l`<div class="card home-section">
    <h2>Try it at home</h2>
    <p class="small">
      Short cards for trying a game’s idea away from the screen, with real things. Read one, put the device
      down, and try it when it suits you both.
    </p>
    ${t.length?t.map(o=>ri(o,"today")):l`<p>No saved cards yet.</p>`}
    ${a.length?l`<details
          class="home-more"
          ${a.some(o=>{var i,s;return((s=(i=e.home)==null?void 0:i.done)==null?void 0:s[o])===new Date().toDateString()})?"open":""}
        >
          <summary>${t.length?"More home cards":"See the home cards"} (${a.length})</summary>
          ${a.map(o=>ri(o,"today"))}
        </details>`:""}
  </div>`}var $g={today(e){let t=Ai(e),a=zi(e),r=ji(e),o=le(e.child),i=new Set(t.map(c=>V(c.id).area)),s=[...Me.filter(c=>i.has(c.area)&&(!c.band||c.band===o)),...(Jr[o]||[]).map(V)].filter((c,f,g)=>c&&g.indexOf(c)===f&&!t.some(m=>m.id===c.id)).slice(0,4),n=e.sessions.slice(-1)[0],d=ip(e),p=e.trials.filter(c=>c.g==="calm-choose").slice(-1)[0],h=e.trials.filter(c=>new Date(c.t).toDateString()===new Date().toDateString()).length;return l` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(c=>{var f;return(f=ue[c])==null?void 0:f.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(c=>{let f=V(c.id),g=r.includes(c.id);return l`<li>
              <span class="plan-icon">${u(Pe[f.template].icon)}</span
              ><span><b>${f.activity}</b><small>${f.title}${g?" · added for today":""}</small></span>
              ${g?l`<button class="soft-btn small-btn" data-act="todayAdd" data-arg="${f.id}">
                    Take out
                  </button>`:""}
            </li>`})}
        </ol>
        ${a.length?"":l`<p class="small">
              No goals chosen yet, so these are games for your child’s age. Choose goals in
              <a href="#/grown/goals">Goals</a> and they will lead every session.
            </p>`}
        ${s.length?l`<details class="today-add">
              <summary>Add a game for today only</summary>
              <div class="today-add-list">
                ${s.map(c=>l`<button class="pick-goal" data-act="todayAdd" data-arg="${c.id}">
                      <span class="pg-icon">${u(Pe[c.template].icon)}</span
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
            ${n?`Last session: ${Ur(n.t)}, ${n.n} of ${n.of} activities${n.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${p?l`<p class="calm-note">
                ${y(p.x)} Last calm choice: <b>${w(p.x)}</b> (${Ur(p.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(c=>l`<li><b>${V(c.id).activity}:</b> ${V(c.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${kg(e)}
      ${d.length?l`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${d.map(c=>l`<li class="tip-${c.kind}">${c.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=Ke(),o=["well done","try again","lets play"];return l` <div class="card">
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
            ${Is.map(([i,s,n])=>l`<button
                  class="option ${a.access===i?"on":""}"
                  data-act="access"
                  data-arg="${i}"
                  aria-pressed="${String(a.access===i)}"
                >
                  <b>${s}</b><small>${n}</small>
                </button>`)}
          </div>
          <h3>Make answering easier</h3>
          ${Ns.map(([i,s])=>l`<label class="check"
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
            ${[["","Follow the age",a.age?`Now: ${le(a).replace("-","–")}`:"Without an age: 3–5"],...Nt.map(i=>[i.id,i.name,i.about])].map(([i,s,n])=>l`<button
                  class="option ${(a.band||"")===i?"on":""}"
                  data-act="band"
                  data-arg="${i}"
                  aria-pressed="${String((a.band||"")===i)}"
                >
                  <b>${s}</b><small>${n}</small>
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
              ${[1,2,3,4,5].map(i=>l`<option value="${i}" ${a.activities===i?"selected":""}>${i}</option>`)}
            </select></label
          >
        </div>
        <p class="label">Treats to choose from at the end</p>
        <div class="chips">
          ${Object.values(ue).map(i=>l`<button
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
        ${vg(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${fn()?"":l`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>up(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${ft.map(i=>l`<button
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
        ${t.confirmReset?l`<p class="notice warn">
              This removes the profile, goals, practice, photos and recordings from this device.
              <button class="soft-btn danger" data-act="reset">Yes, clear everything</button>
            </p>`:""}
      </div>`},goals(e,t){return l` <p class="intro">
        Choose what to practise. Each session picks the goals practised least recently. Tap a target to see
        its numbers, add a photo or record the word.
      </p>
      ${rt.map(a=>{let r=Me.filter(o=>o.area===a.id);return l`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>Tg(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=op(e,14,a),o=[...new Set(e.trials.map(i=>i.g))].filter(i=>V(i)).map(i=>Xa(e,i)||{id:i,on:!1,targets:null,learned:[]});return l`${mg(e)}
      <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${Me.map(i=>l`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${Lg(r)}
        <p class="legend">
          ${dp.map((i,s)=>l`<span><i style="background:${lp[s]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>jg(e,i)):e.sessions.length?"":l`<div class="card">
              <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
            </div>`}`},library(e){return l` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${rt.map(t=>l`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${Me.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=Xa(e,a.id))==null?void 0:o.on;return l`<article class="lib-card">
                  <span class="lib-icon">${u(Pe[a.template].icon)}</span>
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
      </div>`},help(){return l`<div class="card prose">
      <h2>How a session works</h2>
      <p>
        Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each
        turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need,
        and use <b>Break</b> whenever it helps.
      </p>
      <h2>The help button</h2>
      <p>
        Help comes in the same steps everywhere:
        ${Zr.map((e,t)=>l`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function vg(e){let t=ho();if(!t.length)return"";let a=hn();return l`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(r=>l`<option value="${r.name}" ${e.voiceName===r.name?"selected":""}>
              ${r.name} (${r.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var ni,np;try{(np=(ni=globalThis.speechSynthesis)==null?void 0:ni.addEventListener)==null||np.call(ni,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&j()})}catch{}function up(e,t,a){let r=!!t[Pt(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return l`<li class="rec-row">
    <span>“${o}”</span> ${a.recording===e?l`<span class="recording" role="status">● Recording… speak now</span>`:l`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${r?"Record again":"Record"}
        </button>`}
    ${r?l`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${o}"
          >
            ✕
          </button>`:""}
  </li>`}function Tg(e,t,a){var h,c;let r=Xa(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((h=r.targets)!=null&&h.length),i=de(a,r,e.child),s=new Map(ii(e,r).map(f=>[f.target,f])),n=wg(a),d=Ke(),p=(c=t.open)!=null&&c.startsWith(a.id+"::")?t.open.split("::")[1]:null;return l`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${u(Pe[a.template].icon)}</span>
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
      ${a.evidence?l`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!o?l`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:l`<div class="targets">
            <p class="label">
              Targets
              ${o?l`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:l`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${i.map(f=>{var $;let g=s.get(f),m=($=r.learned)==null?void 0:$.includes(f);return l`<button
                  class="chip target ${m?"learned":""} ${(g==null?void 0:g.status)==="ready"?"ready":""} ${p===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(p===f)}"
                >
                  ${m?"★ ":""}${pi(a,f)}${Jt(f)&&li(a)?" 📷":""}${d[Pt(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${p?Sg(e,t,a,r,p,s.get(p)):""}
            ${Mg(t,a,i,n)}
          </div>`}
  </article>`}function Sg(e,t,a,r,o,i){var p;let s=(p=r.learned)==null?void 0:p.includes(o),n=`${a.id}::${o}`,d=Ke();return l`<div class="target-panel">
    ${li(a)&&cr(o)?l`<div class="tp-pics">${y(o)}${Jt(o)?y(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${pi(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${di(i.tries,"turn")}. No in-game hint in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${Ur(i.lastTime)}.`:"Not practised yet."}
      </p>
      ${(i==null?void 0:i.status)==="ready"?l`<p class="small ready-note">
            Went well 3 times in a row on the screen. Does your child know it in real life too?
          </p>`:""}
      <div class="row">
        <button
          class="soft-btn ${s?"on":""}"
          data-act="learned"
          data-arg="${n}"
          aria-pressed="${String(!!s)}"
        >
          ${s?"★ Learned (tap to undo)":"☆ Mark as learned"}
        </button>
        ${li(a)&&cr(o)?l`<label class="soft-btn file-btn"
                >📷 ${Jt(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${Jt(o)?l`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${li(a)?up(o,d,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${n}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Mg(e,t,a,r){if(r){let i=r.filter(s=>!a.includes(s));return i.length?l`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(s=>l`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${pi(t,s)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?bn(e.query,18).filter(i=>!a.includes(i)):[];return l`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${o.map(i=>l`<button class="pick" data-act="addTarget" data-arg="${t.id}::${i}">
            ${y(i)}<span>${w(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?l`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function Lg(e){let o=Math.max(4,...e.map(p=>p.levels.reduce((h,c)=>h+c,0))),i=(640-28*2)/e.length,s=e.map((p,h)=>{let c=172,f=28+h*i+i*.18,g=p.levels.map(($,z)=>{if(!$)return"";let L=$/o*(200-28*2);return c-=L,`<rect x="${f.toFixed(1)}" y="${c.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${L.toFixed(1)}" fill="${lp[z]}"><title>${p.date.toLocaleDateString()}: ${$} ${dp[z].toLowerCase()}</title></rect>`}).join(""),m=h%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${p.date.getDate()}</text>`:"";return g+m}).join(""),n=e.reduce((p,h)=>p+h.levels.reduce((c,f)=>c+f,0),0),d=e.reduce((p,h)=>p+h.levels[0],0);return l`<figure class="chart">
    <svg
      viewBox="0 0 ${640} ${200}"
      role="img"
      aria-label="${di(n,"turn")} in two weeks, ${d} with no in-game hint"
    >
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${u(s)}
    </svg>
    <figcaption>
      ${n?`${di(n,"turn")} in the last two weeks; ${d} with no in-game hint.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function jg(e,t){let a=V(t.id),r=ii(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return l`<div class="card progress-goal" style="--area:${bg(a).colour}">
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
          ${r.map(i=>l`<tr>
                <th scope="row">${pi(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":Zr[i.lastHelp]}</td>
                <td class="status-${i.status}">
                  ${a.template==="ask"||a.template==="calm"?"Chosen":a.template==="missing"?"Solved":o[i.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${i.target}"
                      ${i.real?"checked":""}
                    />
                    ${i.real?Ur(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?l`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
    ${a.template==="missing"?zg(e,t.id):""}
  </div>`}var si={ask:"Asked for it",other:"Found another way",help:"Asked for help",finish:"Said “finished”"};function zg(e,t){let a=e.trials.filter(o=>o.g===t&&si[o.how]).map(o=>o.how);if(!a.length)return"";let r=o=>a.filter(i=>i===o).length;return l`<p class="small solved-ways">
    How your child solved it:
    ${Object.keys(si).filter(o=>o!=="finish"||r(o)).map(o=>`${si[o]}: ${r(o)}`).join(" · ")}.
    Last time: ${si[a[a.length-1]].toLowerCase()}. Every way is a good one.
  </p>`}function gp(){let e=0,t="",a=!1;Y().child.setUp||X(i=>{i.goals.forEach(s=>s.on=!1)});let r=["About your child","How they answer","What to practise","The treat"];return{title:"Set up",render(){let i=Y(),s=i.child,n=[()=>l`<p>This helps the app talk to your child. It stays on this device.</p>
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
            </div>`,()=>l`<div class="options">
              ${Is.map(([d,p,h])=>l`<button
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
            ${Ns.map(([d,p])=>l`<label class="check"
                  ><input
                    type="checkbox"
                    id="s-${d}"
                    data-change="check"
                    data-key="${d}"
                    ${s[d]?"checked":""}
                  />
                  ${p}</label
                >`)}`,()=>{let d=le(s),p=Me.filter(g=>{var m;return(m=Xa(i,g.id))==null?void 0:m.on}),h=g=>!g.band||g.band===d,c=t?Me.filter(g=>g.area===t&&h(g)).sort((g,m)=>(m.band===d)-(g.band===d)).slice(0,4):[],f=g=>{var $;let m=!!(($=Xa(i,g.id))!=null&&$.on);return l`<button
              class="pick-goal ${m?"on":""}"
              data-act="goalOn"
              data-arg="${g.id}"
              aria-pressed="${String(!!m)}"
            >
              <span class="pg-icon">${u(Pe[g.template].icon)}</span
              ><span><b>${g.activity}</b><small>${g.title}</small></span>
            </button>`};return l`<p class="setup-ask"><b>What would you like to practise today?</b></p>
            <div class="area-choose" role="group" aria-label="What to practise">
              ${rt.map(g=>l`<button
                    class="area-chip ${t===g.id?"on":""}"
                    style="--area:${g.colour}"
                    data-act="setupArea"
                    data-arg="${g.id}"
                    aria-pressed="${String(t===g.id)}"
                  >
                    ${g.name}
                  </button>`)}
            </div>
            ${t?l`<fieldset class="area-pick" style="--area:${rt.find(g=>g.id===t).colour}">
                  <legend>Games for ${rt.find(g=>g.id===t).name.toLowerCase()}</legend>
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
            ${a?rt.map(g=>l`<fieldset class="area-pick" style="--area:${g.colour}">
                      <legend>${g.name}</legend>
                      ${Me.filter(m=>m.area===g.id).map(m=>{var z;let $=!!((z=Xa(i,m.id))!=null&&z.on);return l`<button
                          class="pick-goal ${$?"on":""}"
                          data-act="goalOn"
                          data-arg="${m.id}"
                          aria-pressed="${String(!!$)}"
                        >
                          <span class="pg-icon">${u(Pe[m.template].icon)}</span
                          ><span><b>${m.title}</b><small>${m.activity}</small></span>
                        </button>`})}
                    </fieldset>`):""}`},()=>l`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(ue).map(d=>l`<button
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
                ${[1,2,3,4,5].map(d=>l`<option value="${d}" ${s.activities===d?"selected":""}>${d}</option>`)}
              </select></label
            >`][e];return l`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">Set up for your child</h1>
        </header>
        <ol class="steps" aria-label="Steps">
          ${r.map((d,p)=>l`<li
                class="${p===e?"on":p<e?"done":""}"
                ${p===e?l`aria-current="step"`:""}
              >
                ${d}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${r[e]}</h2>
          ${n()}
          <div class="row wizard-nav">
            ${e?l`<button class="soft-btn" data-act="back">← Back</button>`:""}
            ${e<r.length-1?l`<button class="big-btn go" data-act="next">Next →</button>`:l`<button class="big-btn go" data-act="finish">Finish</button>`}
          </div>
        </div>
      </section>`},on:{...fp({}),field:ci().on.field,check:ci().on.check,next(){e++,j(!0)},setupArea(i){t=t===i?"":i,j()},setupAll(){a=!a,j()},back(){e--,j(!0)},finish(){X(i=>{i.child.setUp=!0,i.goals.some(s=>s.on)||i.goals.forEach(s=>s.on=!0)}),location.hash="#/grown/today"}}}}function mp(e){let t=x(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(l`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(h=>l`<button class="gate-answer" data-n="${h}">${h}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let n=document.activeElement,d=()=>{var h;s.remove(),document.removeEventListener("keydown",p,!0),(h=n==null?void 0:n.focus)==null||h.call(n)},p=h=>h.key==="Escape"&&d();s.addEventListener("click",h=>{let c=h.target.closest("button");if(!c&&h.target===s)return d();if(c){if(c.classList.contains("gate-cancel"))return d();Number(c.dataset.n)===o?(d(),e()):(c.classList.add("nope"),c.disabled=!0)}}),document.addEventListener("keydown",p,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}var bp={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function Ag(e=Y()){return Me.filter(t=>de(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function wp(){return{title:"All games",render(){let e=Ag(),t=le(Y().child),a=o=>l`<button
          class="game-card ${o.band?"band-"+o.band:""}"
          style="--area:${rt.find(i=>i.id===o.area).colour}"
          data-act="game"
          data-arg="${o.id}"
        >
          <span class="game-icon" aria-hidden="true">${u(Pe[o.template].icon)}</span>
          <b>${o.activity}</b>${bp[o.id]?l`<small>${bp[o.id]}</small>`:""}
        </button>`,r=[{id:"5-8",title:"Explorer games · ages 5–8",list:e.filter(o=>o.band==="5-8")},{id:"8-12",title:"Mission lab · ages 8–12",list:e.filter(o=>o.band==="8-12")},{id:"3-5",title:t==="3-5"?"Games":"Games for everyone",list:rt.flatMap(o=>e.filter(i=>!i.band&&i.area===o.id))}].sort((o,i)=>(i.id===t)-(o.id===t));return l`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        ${r.map(o=>l`<section class="games-group group-${o.id}" aria-labelledby="games-${o.id}">
              <h2 id="games-${o.id}">${o.title}</h2>
              <div class="games-grid">${o.list.map(a)}</div>
            </section>`)}
      </section>`},on:{game(e){ee.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){fe("Choose a game.")}}}function Ig(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var Ws=!1;function Bs(){if(Ig())return;let[,e="",t="",a=""]=(location.hash||"#/").split("/"),r=Y().child;if((e==="grown"||e==="setup"||e==="try")&&r.lock&&!Ws){Xe(js()),history.replaceState(null,"","#/"),mp(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),Ws=!0,Bs()});return}if(e==="play")return Xe(Ka());if(e==="with"&&T.some(i=>i.id===t))return Xe(Ka({kid:t,game:V(a)?a:null}));if(e==="try"&&V(t))return Xe(Ka({tryGoal:t}));if(e==="games")return Xe(wp());if(e==="game"&&V(t))return Xe(Ka({game:t}));if(e==="grown")return Ws=!0,Xe(ci(t||"today"));if(e==="setup")return Xe(gp());Xe(js())}addEventListener("error",e=>{let t=e.target;if(!(t instanceof HTMLImageElement)||!t.classList.contains("pic"))return;if(!t.dataset.retried){t.dataset.retried="1";let r=t.getAttribute("src");setTimeout(()=>t.isConnected&&t.setAttribute("src",r+(r.includes("?")?"&":"?")+"again=1"),600);return}let a=document.createElement("span");a.className=t.className+" missing",a.textContent=t.alt,t.replaceWith(a)},!0);document.documentElement.dataset.access=Y().child.access;an(document.getElementById("root"));addEventListener("hashchange",Bs);Bs();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
