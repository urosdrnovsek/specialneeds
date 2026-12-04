(()=>{var Vr={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Yr=e=>String(e??"").replace(/[&<>"']/g,t=>Vr[t]),Se=class{constructor(t){this.text=t}toString(){return this.text}},m=e=>new Se(String(e));function Zt(e){return e==null||e===!1?"":e instanceof Se?e.text:Array.isArray(e)?e.map(Zt).join(""):Yr(e)}function n(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=Zt(t[r])+e[r+1];return new Se(a)}var Te=(e,t=document)=>[...t.querySelectorAll(e)];var Ke=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],ae="satpinmdgockeurhbfljvwxyz".split(""),_e={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},re={s:["sun","sock","soap","sink","sofa"],a:["apple","anchor"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten"],e:["egg","elephant","envelope"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},be={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},Me={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},Le={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},ze={in:"in",on:"on",under:"under",next:"next to"},ie={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var pe=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],L=e=>({choices:3,trials:3,...e}),te=[L({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),L({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),L({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),L({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:Me}),L({id:"in-on-under",area:"words",template:"place",title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(ze)}),L({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),L({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More blocks",why:"Uses “more” to keep a game going, one of the most useful early words.",how:"Pause the game and wait. Model “more” on the board while you say it.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","ball","apple","balloon"],choices:3}),L({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(be),routines:be}),L({id:"spy-clues",area:"think",template:"spy",title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(Le),clues:Le}),L({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:ae}),L({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:Ke}),L({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),L({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),L({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big.",how:"Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:1})];te.push(L({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),L({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count for Teddy",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),L({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"]}),L({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),L({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),L({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),L({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch!",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));te.push(L({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),L({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),L({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),L({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),L({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"]}),L({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:1}),L({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),L({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),L({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:1}),L({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),L({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),L({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),L({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],trials:2}),L({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));var N=e=>te.find(t=>t.id===e),je=["know-things","sort-groups","ask-want","routines"];function P(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="first-sounds"?Object.keys(re).filter(o=>a.taught.includes(o)):e.id==="sound-boxes"?Object.keys(ie).filter(o=>ie[o].join("").split("").every(i=>a.taught.includes(i))):e.id==="build-words"?e.words.filter(o=>[...o].every(i=>a.taught.includes(i))):e.targets}var Xe="spotmatch-next-v1",bt="spotmatch-next-media-v1",gt=3e3;function Gr(){return{name:"",age:"",access:"touch",voice:!0,sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function Kt(){return{version:1,child:Gr(),goals:je.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var wt=()=>globalThis.AppStorage;function _t(e){var t;try{let a=(t=wt())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function Ie(e,t){var a;try{(a=wt())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Xt(e){var a;let t=Kt();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{}},goals:Array.isArray(e.goals)?e.goals.filter(r=>r&&typeof r.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-gt):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var Z=Xt(_t(Xe)),we=_t(bt)||{},xt=new Set,mt=!1,C=()=>Z,X=()=>we;function U(e){e(Z),Z.trials.length>gt&&(Z.trials=Z.trials.slice(-gt)),mt||(mt=!0,queueMicrotask(()=>{mt=!1,Ie(Xe,Z);for(let t of xt)t(Z)}))}function Ae(e,t){t?we[e]=t:delete we[e],Ie(bt,we)}function Jt(){Z=Kt(),we={},Ie(Xe,Z),Ie(bt,we);for(let e of xt)e(Z)}function ea(){var e,t;return((t=(e=wt())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var ta=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:Z},null,2);function aa(e){let t=JSON.parse(e),a=Xt(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");Z=a,Ie(Xe,Z);for(let r of xt)r(Z)}var R=null,O=null;function ra(e){R=e,R.addEventListener("click",Kr),R.addEventListener("pointerdown",Xr),document.addEventListener("keydown",ao,!0),R.addEventListener("change",_r),R.addEventListener("pointerover",ro),R.addEventListener("pointerout",oo)}function J(e){var t;(t=O==null?void 0:O.unmount)==null||t.call(O),sa(),O=e,S(!0)}function S(e=!1){var r,o,i,s;if(!O||!R)return;let t=document.activeElement,a=!e&&t&&R.contains(t)?Zr(t):null;R.innerHTML=String(O.render()),O.title&&(document.title=O.title+" · Spot & Match"),a?(r=R.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(o=R.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||i.call(o,{preventScroll:!0})),(s=O.mounted)==null||s.call(O,R),to()}function Zr(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var et=!1;function Kr(e){var r;if(et){et=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!R.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=O==null?void 0:O.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function _r(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!R.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=O==null?void 0:O.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var z=null;function Xr(e){var a;let t=e.target.closest("[data-drag]");!t||!(O!=null&&O.drop)||t.disabled||e.button>0||(z={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",oa),t.addEventListener("pointerup",Jr,{once:!0}),t.addEventListener("pointercancel",na,{once:!0}))}function oa(e){if(!z)return;let t=e.clientX-z.x,a=e.clientY-z.y;if(!z.ghost&&Math.hypot(t,a)<10)return;if(!z.ghost){let o=z.el.getBoundingClientRect();z.ghost=z.el.cloneNode(!0),z.ghost.classList.add("drag-ghost"),z.ghost.removeAttribute("data-act"),Object.assign(z.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(z.ghost),z.el.classList.add("drag-source"),z.offset={x:z.x-o.left,y:z.y-o.top}}z.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=ia(e.clientX,e.clientY);Te("[data-drop].drop-over",R).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function ia(e,t){var r;z!=null&&z.ghost&&(z.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return z!=null&&z.ghost&&(z.ghost.style.visibility=""),a&&R.contains(a)?a:null}function Jr(e){var o;if(!z)return;let t=!!z.ghost,a=t?ia(e.clientX,e.clientY):null,r=z.el.dataset.drag;na(),t&&(et=!0,setTimeout(()=>et=!1,0),a&&((o=O==null?void 0:O.drop)==null||o.call(O,r,a.dataset.drop,a)))}function na(){var e;z&&(z.el.removeEventListener("pointermove",oa),z.el.classList.remove("drag-source"),(e=z.ghost)==null||e.remove(),Te(".drop-over",R).forEach(t=>t.classList.remove("drop-over")),z=null)}var tt=null,Je=-1,eo=()=>Te(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",R).filter(e=>e.offsetParent!==null);function to(){if(sa(),C().child.access!=="switch"||!R.querySelector(".scan-zone"))return;Je=-1;let e=()=>{let t=eo();Te(".scan-on",R).forEach(a=>a.classList.remove("scan-on")),t.length&&(Je=(Je+1)%t.length,t[Je].classList.add("scan-on"))};e(),tt=setInterval(e,1800)}function sa(){clearInterval(tt),tt=null}function ao(e){if(!tt||![" ","Enter"].includes(e.key))return;let t=R.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var yt=null;function ro(e){if(C().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(yt),t.classList.add("dwell-on"),yt=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function oo(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(yt)}var T=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","take-turns","catch-names"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","ask-help","ask-more"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","calm-breathe","feelings"]},offer:"These games help me notice how big my feelings are, calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","number-track","count-5"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","story-retell","in-on-under"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","sound-boxes","build-words"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","watch-do","pack-bag"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","remember-plan","pairs"]},offer:"These games help me look carefully, listen and check my work."}],H="#2e3a3f";function io(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var vt={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},Ne=Object.keys(vt);function da(e,t="happy"){let a=vt[t]||vt.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${H}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${H}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${H}" stroke-width="2.5"/>${io(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${H}"/><circle cx="81" cy="58" r="${r}" fill="${H}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${H}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function ca(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var pa=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${H}" stroke-width="2.5" stroke-linejoin="round"/>`,no=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${H}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${H}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${H}"/>`;function la(e,t,a="",r){return`${no(e)}${pa(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${da(e,r)}${ca(e,t)}${a}`}function kt(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${H}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${H}"/></g><circle cx="112" cy="186" r="6" fill="${H}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${H}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${H}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${H}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${H}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${H}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${H}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${H}"/><circle cx="122" cy="187" r="5" fill="${H}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${H}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${H}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${H}"/></g>`;default:return""}}function Q(e,t="happy"){let a;return e.extra==="wheelchair"?a=`${kt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${H}"/>${pa(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${da(e,t)}${ca(e)}`:e.extra==="aac"?a=la(e,"hold",kt(e),t):a=`${la(e,"wave","",t)}${kt(e)}`,`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${a}</svg>`}var Ce=null,ua=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),le=ua;function rt(){var e;try{Ce==null||Ce.pause()}catch{}Ce=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function q(e,{force:t=!1}={}){let a=C().child;if(!e||!a.voice&&!t)return Promise.resolve();rt();let r=X()[ua(e)];if(r)return new Promise(i=>{let s=new Audio(r);Ce=s,s.onended=s.onerror=()=>i(),s.play().catch(()=>i())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let s=new SpeechSynthesisUtterance(String(e)),l=ma();l&&(s.voice=l),s.lang=(l==null?void 0:l.lang)||"en-GB",s.rate=a.rate||.85,s.pitch=.95,s.volume=.9,s.onend=s.onerror=()=>i();try{o.speak(s)}catch{i()}setTimeout(i,9e3)})}var so=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,lo=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,co=/natural|neural|enhanced|premium|online|wavenet|siri/i,po=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function $t(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!po.test(t.name))}catch{return[]}}function ha(e){let t=0;return so.test(e.name)&&(t+=40),lo.test(e.name)&&(t-=60),co.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var xe=null;function ma(e=C().child.voiceName){let t=$t();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return xe&&t.includes(xe)||(xe=[...t].sort((a,r)=>ha(r)-ha(a))[0]),xe}var ga=()=>{var e;return((e=ma(""))==null?void 0:e.name)||""},at,fa;try{(fa=(at=globalThis.speechSynthesis)==null?void 0:at.addEventListener)==null||fa.call(at,"voiceschanged",()=>xe=null)}catch{}var ba=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function wa(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=s=>a.push(s.data);let o=new Promise(s=>r.onstop=s);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(s=>s.stop());let i=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(s=>{let l=new FileReader;l.onload=()=>s(l.result),l.readAsDataURL(i)})}var he=null;function fe(e,{dur:t=.14,gap:a=.08,type:r="sine",gain:o=.12}={}){if(C().child.sounds)try{he||(he=new(globalThis.AudioContext||globalThis.webkitAudioContext)),he.state==="suspended"&&he.resume(),e.forEach((i,s)=>{let l=he.createOscillator(),c=he.createGain(),d=he.currentTime+s*a;l.type=r,l.frequency.value=i,c.gain.setValueAtTime(1e-4,d),c.gain.exponentialRampToValueAtTime(o,d+.02),c.gain.exponentialRampToValueAtTime(1e-4,d+t),l.connect(c).connect(he.destination),l.start(d),l.stop(d+t+.03)})}catch{}}var xa=[262,294,330,392,440,523,587,659,784,880],D={tap:()=>fe([660],{dur:.05,gain:.05,type:"triangle"}),right:()=>fe([523,659,784],{dur:.16,gap:.07}),again:()=>fe([392,349],{dur:.14,gap:.1,gain:.07,type:"triangle"}),token:()=>fe([784,1047],{dur:.12,gap:.06}),finish:()=>fe([523,659,784,1047,1319],{dur:.22,gap:.09}),pop:()=>fe([900+Math.random()*300],{dur:.06,gain:.08,type:"triangle"}),note:e=>fe([xa[e%xa.length]],{dur:.35,gain:.1,type:"triangle"})};var ya=e=>new Promise(t=>setTimeout(t,e)),oe=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function y(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let i=o.length-1;i>0;i--){let s=Math.floor(a()*(i+1));[o[i],o[s]]=[o[s],o[i]]}return o}}}var St=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var ka=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},ho=null,Tt=()=>ho||(ho=new Map(ka().objects.map(e=>[e.id,e]))),Mt=e=>Tt().has(e),f=e=>{var t;return(((t=Tt().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},Oe=e=>"photo:"+e,He=e=>!!X()[Oe(e)];function g(e,{photo:t=!1,cls:a=""}={}){let r=t&&X()[Oe(e)];if(r)return n`<img class="pic photo ${a}" src="${r}" alt="${f(e)}" draggable="false" />`;let o=Tt().get(e);return o?n`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${f(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:n`<span class="pic missing ${a}">${f(e)}</span>`}function va(e,t=40){let a=e.trim().toLowerCase();return a?ka().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var fo=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function Lt(e){let t=e.goals.filter(a=>a.on&&N(a.id));return t.length||(t=je.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>P(N(a.id),a,e.child).length>0),t.map(a=>({e:a,last:fo(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function $a(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Lt(e).map((a,r)=>({goalId:a.id,trials:N(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function zt(e,t,a=Date.now()){let r=t.filter(i=>{let s=N(i),l=e.goals.find(c=>c.id===i);return s&&P(s,l,e.child).length>0}),o=r.length?r:je.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((i,s)=>({goalId:i,trials:N(i).trials,done:0,bag:[],seed:a+s*101}))}}function Sa(e,t=Date.now()){let a=N(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function k(e,t,a,r,o,i=[]){let s=P(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(b=>s.includes(b)),c=s.filter(b=>!l.includes(b)),d=y(o+r*7),p=b=>e.trials.filter($=>$.g===a.id&&$.x===b).length,h=r%3===2&&l.length?l:c.length?c:s;return d.shuffle(h.filter(b=>!i.includes(b))).sort((b,$)=>p(b)-p($))[0]??d.pick(s)}var F="#2e3a3f";function G({holding:e=""}={}){let t="#c98f5e",a="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${F}" opacity=".12"/><circle cx="40" cy="30" r="15" fill="${t}" stroke="${F}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${t}" stroke="${F}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${a}"/><circle cx="100" cy="30" r="7" fill="${a}"/><rect x="48" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${F}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${t}" stroke="${F}" stroke-width="2.5"/><path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${F}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${F}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${t}" stroke="${F}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${a}"/><circle cx="58" cy="54" r="4" fill="${F}"/><circle cx="82" cy="54" r="4" fill="${F}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${F}"/><path d="M62 74Q70 80 78 74" fill="none" stroke="${F}" stroke-width="2.5" stroke-linecap="round"/><path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${t}" stroke-width="13" stroke-linecap="round"/>${e}</svg>`}var ot=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,Ta=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${F}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${F}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${F}" stroke-width="3"/></svg>`,Ma=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${F}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${F}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,La='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',jt=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],za=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${F}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${F}" stroke-width="2"/></svg>`,It=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,I=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,x={find:I('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:I('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:I('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:I('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:I('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:I('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:I('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:I('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:I('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:I('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:I('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:I('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:I('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:I('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:I('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),hunt:I('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:I('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:I('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:I('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:I('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:I('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:I('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:I('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:I('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:I('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:I('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:I('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:I('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:I('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:I('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:I('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var ja={id:"find",icon:x.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag),l=y(o+r*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),d=l.shuffle(P(e,a,t.child).filter(p=>p!==s)).slice(0,c-1);return{target:s,items:l.shuffle([s,...d]),letter:e.variant==="letter",photoTurn:r%2===1}},say:e=>e.letter?`Find the letter ${e.target}. ${e.target}, like ${_e[e.target]}.`:`Can you find the ${f(e.target)}?`,model:e=>e.letter?`Here is the letter ${e.target}.`:`Here is the ${f(e.target)}.`,cue:e=>`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=i=>e.letter?n`<span class="letter-card">${i}</span>`:g(i,{photo:e.photoTurn}),o=e.letter?n`<b class="bubble-letter">${e.target}</b>`:t.level>=3?g(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return n`<div class="shop">
      <div class="shop-shelf">
        ${m(za)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,s)=>n`<div class="shop-row row-${s}">
              ${i.map(l=>n`<button
                    class="thing ${t.wrongId===l?"nope":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:f(l)}"
                  >
                    ${r(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.letter?"Letter":n`<span class="speech-word">${f(e.target)}</span>`} ${o}
        </div>
        <div class="teddy-wrap">${m(G())}</div>
        <div class="basket" role="img" data-drop="basket" aria-label="Teddy's basket">
          ${m(ot)}
          <div class="basket-items">
            ${a.bag.map(i=>n`<span class="in-basket"
                  >${e.letter?n`<span class="letter-card small">${i}</span>`:g(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${f(a)}. Find the ${f(e.target)}.`,"wrong"):(r.bag.push(a),"right")}},drop(e,t,a,r,o){return r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${f(e.target)} goes in the basket.`};var uo={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},Ia=(e,t)=>{var a;return uo[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},Aa={id:"sort",icon:x.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=P(e,a,t.child);i.pair||(i.pair=s[Math.floor(o/101)%s.length]||"food|toys");let[l,c]=i.pair.split("|"),d=y(o+r*17),p=r%2?c:l,h=i.bins?Object.values(i.bins).flat():[],u=d.pick(e.groups[p].members.filter(b=>!h.includes(b)));return i.bins||(i.bins={[l]:[],[c]:[]}),{groups:[l,c],item:u,answer:p,answerName:Ia(e,p),target:i.pair}},say:e=>`Where does the ${f(e.item)} go?`,model:e=>`The ${f(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return n`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${f(e.item)}: tap a home for it"
        >
          ${g(e.item)}
        </button>
        <span class="thing-name">${f(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let i=r.groups[o];return n`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${g(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(s=>n`<span class="in-home">${g(s)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r,o){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${f(e.item)} does not go with the ${Ia(o,a)}. Where does it go?`,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o,i){return this.act.bin(e,t,r,o,i)},praise:e=>`Yes! The ${f(e.item)} goes with the ${e.answerName}.`};var mo=["First","Next","Then","Last"],Na=(e,t)=>e===0?"First":e===t-1?"Last":mo[e]||"Then",Ca={id:"sequence",icon:x.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*23),c=e.routines[s]||Object.values(e.routines)[0],d=c.steps,p=d.map((h,u)=>u);for(let h=0;h<6&&p.every((u,b)=>u===b);h++)p=l.shuffle(p);return{target:s,name:c.name||"",steps:d,order:p,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${Na(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return n`<div class="seq">
      ${e.name?n`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([r,o],i)=>{let s=e.placed.includes(i),l=i===e.placed.length;return n`<li
            class="slot ${s?"filled":""} ${l?"next":""}"
            ${l?n`data-drop="slot"`:""}
          >
            <span class="slot-word">${Na(i,a)}</span>
            ${s?n`${g(r)}<span class="card-words">${o}</span>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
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
                ${g(e.steps[r][0])}<span class="card-words">${e.steps[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[r][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(r),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var Oa={id:"build",icon:x.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*29),c=[...s],d=t.child.calm?[]:l.shuffle(t.child.taught.filter(h=>!c.includes(h)&&ae.includes(h))).slice(0,1),p=l.shuffle([...c.map((h,u)=>({l:h,i:u})),...d.map(h=>({l:h,i:-1}))]).map((h,u)=>({...h,k:u}));return{target:s,letters:c,tiles:p,placed:[],spoken:P(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return n`<div class="build">
      <div class="build-pic">${g(e.target)}</div>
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
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${r.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var ee={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},go='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',bo=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Ha={id:"place",icon:x.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),l=y(o+r*31),c=P(e,a,t.child).filter(d=>ee[d]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(bo)),{target:s,spots:c,toy:i.toys[r%i.toys.length],at:null}},say:e=>`Put the ${f(e.toy)} ${ee[e.target].words}.`,model:e=>`${ee[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=n`<span class="toy-pic">${g(e.toy)}</span>`;return n`<div class="place">
      <div class="place-scene">
        ${m(Ma)}
        ${e.at?n`<span
              class="placed"
              style="left:${ee[e.at].toy[0]-ee[e.at].toy[2]/2}%;bottom:${100-ee[e.at].toy[1]}%;width:${ee[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${m(go)}
        ${e.spots.map(r=>{let[o,i,s,l]=ee[r].box;return n`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${i}%;width:${s}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${ee[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":n`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${f(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${ee[a].words}. Put the ${f(e.toy)} ${ee[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${f(e.toy)} is ${ee[e.target].words}.`};var Pa={id:"spy",icon:x.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*37),c=t.child.calm?3:5,d=l.shuffle([s,...l.shuffle(P(e,a,t.child).filter(h=>h!==s&&e.clues[h])).slice(0,c-1)]),p=l.shuffle(jt.map((h,u)=>u)).slice(0,d.length);return{target:s,clue:e.clues[s]||"is here",things:d.map((h,u)=>({id:h,spot:jt[p[u]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${f(e.target)}. The ${f(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return n`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?n`<span class="clue-pic">${g(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${m(La)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return n`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${f(a)}"
          >
            ${g(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${f(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,r){return r==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${f(e.target)} is something that ${e.clue}.`};var Ea=e=>e?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',Wa={id:"ask",icon:x.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=e.variant==="more",l=P(e,a,t.child),c=y(o+r*41);if(s)return i.thing||(i.thing=l[Math.floor(o/7)%l.length]),{more:s,target:i.thing,things:[i.thing],strip:[]};let d=t.child.calm?Math.min(2,e.choices):e.choices;return{more:s,target:null,things:c.shuffle(l).slice(0,d),strip:[]}},say:e=>e.more?`Teddy stopped. Ask for more ${f(e.target)}s!`:"What do you want? Tell Teddy with the board.",model:e=>e.more?"More. I want more.":`I want … ${f(e.things[0])}.`,cue(e){return e.strip.some(a=>a.core)?!e.more&&!e.strip.some(a=>!a.core)?'[data-act="thing"]':'[data-act="speak"]':'[data-act="core"]'},view(e,t,a){let r=e.more?"more":"I want",o=e.more?a.bag:[];return n`<div class="ask">
      <div class="ask-teddy">
        <div class="teddy-wrap ${t.giving?"giving":""}">${m(G())}</div>
        ${e.more?n`<div class="tower" role="group" aria-label="${o.length} in the tower">
              ${o.map((i,s)=>n`<span class="tower-block" style="--i:${s}">${g(i)}</span>`)}
            </div>`:n`<div class="my-things" role="group" aria-label="Things Teddy gave you">
              ${a.bag.map(i=>n`<span class="my-thing">${g(i)}</span>`)}
            </div>`}
      </div>
      <div class="ask-board">
        <div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
          ${e.strip.length?e.strip.map(i=>n`<span class="strip-card ${i.core?"core":""}"
                    >${i.core?m(Ea(e.more)):g(i.id)}<b
                      >${i.core?r:f(i.id)}</b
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
            ${m(Ea(e.more))}<b>${r}</b>
          </button>
          ${e.more?"":e.things.map(i=>n`<button class="aac" data-act="thing" data-arg="${i}" data-drag="${i}">
                    ${g(i)}<b>${f(i)}</b>
                  </button>`)}
        </div>
      </div>
    </div>`},act:{core(e,t){return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){return e.strip=[],"step"},speak(e,t){var i;let a=e.strip.some(s=>s.core),r=(i=e.strip.find(s=>!s.core))==null?void 0:i.id,o=[a?e.more?"more":"I want":"",r?f(r):""].filter(Boolean).join(" ");return t.sayNow=o?`${o[0].toUpperCase()}${o.slice(1)}.`:"",(e.more?a:a&&r)?(e.more||(e.target=r),t.giving=!0,"right"):(t.level=Math.max(t.level,1),"step")}},drop(e,t,a,r){if(r==="strip")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a)},after(e,t,a){a.bag.push(e.target)},praise:e=>e.more?`Here are more ${f(e.target)}s!`:`You want the ${f(e.target)}. Here you are!`};var wo=["blanket","headphones","teddy-bear","water-bottle","book","swing","pillow","tent"],At=3,xo=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,yo=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Ba={id:"calm",icon:x.calm,make({goal:e}){return e.variant==="choose"?{choose:!0,target:"choose",picked:null,given:!1,things:wo}:{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.picked?`Give the ${f(e.picked)} card to Teddy.`:"When feelings are big, what helps you?":e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.picked?"Give the card to Teddy.":"Choose one.":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return n`<div class="calm-choose">
        ${e.picked?n`<div class="give-row">
                <button
                  class="calm-card chosen"
                  data-act="give"
                  data-drag="card"
                  aria-label="Give the ${f(e.picked)} card to Teddy"
                >
                  ${g(e.picked)}<b>${f(e.picked)} helps me</b>
                </button>
                <div class="teddy-hands" role="img" data-drop="teddy" aria-label="Teddy">
                  ${m(`<div class="teddy-wrap ${e.given?"giving":""}">${G()}</div>`)}
                </div>
              </div>
              <button class="soft-btn" data-act="unpick">Choose a different one</button>`:n`<div class="calm-grid">
              ${e.things.map(r=>n`<button class="calm-card" data-act="calm" data-arg="${r}">
                    ${g(r)}<b>${f(r)}</b>
                  </button>`)}
            </div>`}
      </div>`;let a=e.phase==="out";return n`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${At} breaths">
        ${Array.from({length:At},(r,o)=>n`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${m(xo(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${m(yo(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=At?"right":"step"},calm(e,t,a){return e.picked=a,"step"},unpick(e){return e.picked=null,"step"},give(e){if(e.picked)return e.given=!0,e.target=e.picked,"right"}},drop(e,t,a,r){return r==="teddy"?this.act.give(e):void 0},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`The ${f(e.picked)} helps you feel calm. Teddy will tell your grown-up.`:"Three slow breaths. Well done."};var Ra=(e,t)=>`${e} ${f(t)}${e===1||f(t).endsWith("s")?"":"s"}`,ko=e=>n`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>n`<i></i>`)}</span>`,Qa={id:"count",icon:x.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*43),c=Math.max(1,Math.min(10,Number(s)||3));return{target:s,n:c,thing:l.pick(e.things),pile:Math.min(12,Math.max(3,c+2+l.int(2))),moved:[]}},say:e=>`Teddy wants ${Ra(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.n?`One more. Count with me: ${e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.n?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.n?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return n`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${m(G())}</div>
        <div class="speech count-speech">
          <b class="count-num">${e.n}</b> ${g(e.thing,{cls:"speech-thing"})}
          ${t.level>=3?ko(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?n`<span class="pile-gap" aria-hidden="true"></span>`:n`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${f(e.thing)}: put on the plate"
                >
                  ${g(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.moved.length}"
          >
            ${e.moved.map((a,r)=>n`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${f(e.thing)} ${r+1}: take it back"
                >
                  ${g(e.thing)}<span class="count-tag">${r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.moved.length),"step"},done(e,t){return e.moved.length===e.n?"right":(t.wrongId="plate",t.wrongSay=`That is ${e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},praise:e=>`${Array.from({length:e.n},(t,a)=>a+1).join(", ")}. Yes! ${Ra(e.n,e.thing)} for Teddy. Thank you!`};var Da={id:"pairs",icon:x.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*47),c=Math.max(2,Math.min(8,Number(s)||3)),d=l.shuffle(e.pool).slice(0,c);return{target:s,cards:l.shuffle([...d,...d]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${f(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return n`<div class="pairs" style="--cols:${t}">
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return n`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?f(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${g(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=f(o),"step";let[i,s]=e.open;return e.cards[i]===e.cards[s]?(e.matched.push(i,s),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${f(o)}. A pair!`,"step")):(t.sayNow=`${f(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var Fa={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function qa(e){let t=Fa[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Ua={id:"pattern",icon:x.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*53),l=s.shuffle(Object.keys(Fa)),c=[...new Set(i)],d=[...i].map($=>l[c.indexOf($)]),p=d.length===2?8:9,h=Array.from({length:p},($,M)=>d[M%d.length]),u=[...new Set(d)],b=s.shuffle(t.child.calm?u:[...u,l.find($=>!u.includes($))]);return{target:i,beads:h,shown:p-2,options:b}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return n`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>n`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?n`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?m(qa(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>n`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${m(qa(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var Va={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},Ya={happy:"Happy feels good. Let’s smile together!",sad:"When we are sad, a hug and a kind word help.",angry:"When we are angry, slow breaths help. Smell the flower, blow the candle.",scared:"When we are scared, holding a grown-up’s hand helps.",surprised:"Wow! A surprise can make us jump."};function vo(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Ga={id:"feel",icon:x.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*59),c=l.pick(T),[d,p]=l.pick(Va[s]||Va.happy),h=P(e,a,t.child).filter($=>Ne.includes($)),u=(h.length>=3?h:Ne).filter($=>$!==s),b=l.shuffle([s,...l.shuffle(u).slice(0,t.child.calm?1:2)]);return{target:s,friend:c,prop:d,story:p.replace("{n}",c.name),choices:b,answered:!1}},say:e=>`${e.story} How does ${e.friend.name} feel?`,model:e=>`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return n`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid" data-drop="kid">${m(Q(e.friend,e.target))}</span>
        <span class="feel-prop">${g(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      <p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
      <div class="feel-choices">
        ${e.choices.map(a=>n`<button
              class="feel-choice ${t.wrongId===a?"nope":""} ${e.answered&&a===e.target?"chosen":""}"
              data-act="feeling"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${m(vo(a))}<b>${a}</b>
            </button>`)}
      </div>
      ${e.answered?n`<p class="feel-help" role="status">${Ya[e.target]}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){return r==="kid"?this.act.feeling(e,t,a):void 0},praise:e=>`Yes. ${e.friend.name} feels ${e.target}. ${Ya[e.target]}`};var ye={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},Za={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},Ka='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',de=e=>{var t;return((t=T.find(a=>a.id===e))==null?void 0:t.name)||e},_a={id:"catch",icon:x.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*61),c=t.child.calm?l.shuffle([s,...l.shuffle(T.map(d=>d.id).filter(d=>d!==s)).slice(0,3)]):T.map(d=>d.id);return{target:s,clue:e.variant==="clue",friends:c,caught:null}},say:e=>e.clue?`Throw the ball to the friend ${ye[e.target]}.`:`Throw the ball to ${de(e.target)}.`,model:e=>`Here is ${de(e.target)}. ${e.clue?de(e.target)+" "+ye[e.target].replace("who ","")+".":""}`,cue:e=>`[data-act="throw"][data-arg="${e.target}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught);return n`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${e.clue?n`Throw the ball to the friend <b>${ye[e.target]}</b>.`:n`Throw the ball to <b>${de(e.target)}</b>.`}
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((o,i)=>{let s=T.find(l=>l.id===o);return n`<button
            class="ring-kid ${t.wrongId===o?"nope":""} ${e.caught===o?"caught":""}"
            style="--i:${i}"
            data-act="throw"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${s.name}"
          >
            ${m(Q(s))}<span class="kid-name">${s.name}</span>
          </button>`})}
        ${e.caught?n`<span class="catch-ball flown" style="--i:${r}" aria-hidden="true">${m(Ka)}</span>`:n`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${m(Ka)}
            </button>`}
      </div>
      ${e.caught?n`<p class="feel-help" role="status">${Za[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){if(!e.caught)return a!==e.target?(t.wrongId=a,t.wrongSay=e.clue?`That is ${de(a)}. Find the friend ${ye[e.target]}.`:`That is ${de(a)}. Where is ${de(e.target)}?`,"wrong"):(e.caught=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${de(e.target)} caught it! ${Za[e.target]}`};var Ct={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Xa={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var $o=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],Nt=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Xa[e]}" fill="${Ct[t][0]}" stroke="${Ct[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,ue=(e,t)=>`${e} ${t==="circle"?"ball":t}`,Ja={id:"hunt",icon:x.hunt,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o),l=y(o+r*43),c=Number(s)||12;t.child.calm&&(c=Math.min(c,9));let d=c<=9?3:4,p=Math.max(2,Math.round(c/3));i.look||(i.look=l.shuffle($o));let[h,u]=i.look[r%i.look.length],b=Object.keys(Ct).filter(E=>E!==h),$=Object.keys(Xa).filter(E=>E!==u),M=[];for(let E=0;M.length<c-p;E++)M.push(E%2?{shape:u,colour:l.pick(b)}:{shape:l.pick($),colour:E%4?h:l.pick(b)});let j=l.shuffle([...Array.from({length:p},()=>({shape:u,colour:h,hit:!0})),...M]).map((E,ce)=>({...E,i:ce,found:!1}));return{target:String(c),size:c,cols:d,colour:h,shape:u,items:j,want:p,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${ue(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${ue(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(r=>r.found).length;return n`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${m(Nt(e.shape,e.colour))}</span>
        <span>Find every <b>${ue(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((r,o)=>{let i=Math.floor(o/e.cols);return n`<button
            class="hunt-item ${r.found?"found":""} ${t.wrongId===String(r.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${r.i}"
            ${r.found?"":n`data-drag="${r.i}"`}
            aria-label="${ue(r.colour,r.shape)}${r.found?", found":""}"
          >
            ${m(Nt(r.shape,r.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(r=>r.found).map(r=>n`<span class="jar-item">${m(Nt(r.shape,r.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let r=e.items[Number(a)];if(!(!r||r.found)){if(!r.hit)return t.wrongId=a,t.wrongSay=`That is a ${ue(r.colour,r.shape)}. We are looking for ${ue(e.colour,e.shape)}s.`,"wrong";if(r.found=!0,e.check!==null){let o=e.items.findIndex(i=>i.hit&&!i.found);e.check=o<0?null:Math.floor(o/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(r=>r.hit&&!r.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,r){return r==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${ue(e.colour,e.shape)}s, and you checked. Great looking!`};var So=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],me={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},Pe=e=>`${me[e.place].verb} the ${f(e.thing)} ${me[e.place].words}`,Ot=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),er={id:"follow",icon:x.follow,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*47),l=Math.max(1,Math.min(3,Number(i)||2)),c=s.shuffle(So).slice(0,l+(t.child.calm?1:2)),d=c.slice(0,l).map(p=>({thing:p,place:s.pick(Object.keys(me))}));for(let p=1;p<d.length;p++)d[p].place===d[p-1].place&&(d[p].place=s.pick(Object.keys(me).filter(h=>h!==d[p-1].place)));return{target:String(l),steps:d,mat:s.shuffle(c),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${Ot(e.steps.map(Pe))}. What’s next?`:`Listen. Teddy says: ${Ot(e.steps.map(Pe))}.`,model:e=>{let t=e.steps[e.done];return t?`${Pe(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=r=>r.map(o=>n`<span class="in-it">${g(o)}</span>`);return n`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?n`<ol class="follow-steps">
              ${e.steps.map((r,o)=>n`<li class="${o<e.done?"did":o===e.done?"now":""}">
                    ${g(r.thing)}<span>${Pe(r)}</span>
                  </li>`)}
            </ol>`:n`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(me).map(([r,o])=>n`<button
              class="follow-place place-${r} ${t.wrongId===r?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${r}"
              data-drop="${r}"
              aria-label="${r==="teddy"?"Teddy":"the "+r}${e.at[r].length?", has "+e.at[r].map(f).join(" and "):""}"
            >
              ${r==="teddy"?n`<span class="follow-teddy"
                    >${m(G())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:n`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[r])}</span>${m(r==="box"?Ta("#7cc4a4"):ot)}</span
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
                aria-label="${f(r)}"
              >
                ${g(r)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?f(a):null,"step"},place(e,t,a){let r=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(r){if(e.held!==r.thing||a!==r.place){t.wrongId=e.held!==r.thing?e.held:a;let o=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=o>e.done?`Nearly! The ${f(e.held)} comes later.`:o===e.done?`The ${f(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${me[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,r){if(me[r])return e.held=a,this.act.place(e,t,r)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${Ot(e.steps.map(Pe))}.`};var tr='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',To=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,ar={id:"track",icon:x.track,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=y(o+r*53),l=Number(i)||10,c=Array.from({length:l},()=>s.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:c,turn:0,roll:0,spinning:!1}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`You are on ${e.pos}. Spin again!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.roll);if(!e.roll)return"Tap the spinner.";let a=[];for(let r=e.pos+1;r<=t;r++)a.push(r);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.roll)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(r,o)=>o+1);return n`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?m(To(e.roll)):n`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span></p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?n`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${m(tr)}</span
              >`:""}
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
                ${r===e.pos?n`<span class="track-me" data-drag="me" aria-hidden="true">${m(tr)}</span>`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],"say"},square(e,t,a){let r=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let o=Math.min(e.end,e.pos+e.roll);if(r===e.pos)return;if(r===e.pos+1&&r<o)return e.pos=r,e.roll--,t.sayNow=String(r),"step";if(r!==o){t.wrongId=a;let s=[];for(let l=e.pos+1;l<=o;l++)s.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${s.join(", ")}.`,"wrong"}let i=[];for(let s=e.pos+1;s<=o;s++)i.push(s);return e.pos=o,e.roll=0,t.sayNow=i.join(", ")+(e.pos>=e.end?"!":". Spin again!"),e.pos>=e.end?"right":"step"}},drop(e,t,a,r){return a==="me"?this.act.square(e,t,r):void 0},praise:e=>`You got to ${e.end}! Well played.`};var Mo={c:"k",k:"c"},Ht=e=>e.charAt(0).toUpperCase()+e.slice(1),rr={id:"sounds",icon:x.sounds,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*61),c=re[s]||re.s,d=c[0],p=l.pick(c.slice(1)),h=Object.keys(re).filter(b=>b!==s&&Mo[s]!==b),u=l.shuffle(h).slice(0,t.child.calm?1:2).map(b=>l.pick(re[b]));return{target:s,anchor:d,answer:p,choices:l.shuffle([p,...u]),matched:!1}},say:e=>`${e.target}, like ${f(e.anchor)}. Which one starts like ${f(e.anchor)}: ${e.choices.map(f).join(", or ")}?`,model:e=>`${Ht(f(e.anchor))}, ${f(e.answer)}. They both start with ${e.target}.`,cue:e=>`[data-act="pick"][data-arg="${e.answer}"]`,view(e,t){return n`<div class="sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${f(e.anchor)}"
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${g(e.anchor)}<i>${f(e.anchor)}</i></span>
          ${e.matched?n`<span class="sound-pic new">${g(e.answer)}<i>${f(e.answer)}</i></span>`:n`<span class="sound-pic empty" aria-hidden="true">?</span>`}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.filter(a=>!(e.matched&&a===e.answer)).map(a=>n`<button
                class="thing sound-choice ${t.wrongId===a?"nope":""}"
                data-act="pick"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${f(a)}"
              >
                ${g(a)}<b>${f(a)}</b>
              </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!e.matched)return a!==e.answer?(t.wrongId=a,t.wrongSay=`${Ht(f(a))} starts with ${a[0]}.`,"wrong"):(e.matched=!0,"right")}},drop(e,t,a,r){return r==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`Yes! ${Ht(f(e.anchor))}, ${f(e.answer)}. They both start with ${e.target}.`};var ke={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},Lo=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],zo='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',jo=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,or={id:"pack",icon:x.pack,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*67),c=ke[s]||ke.school,d=[...Lo,...Object.values(ke).flatMap(h=>h.need).filter(h=>!c.need.includes(h))].filter((h,u,b)=>b.indexOf(h)===u),p=l.shuffle(d).slice(0,t.child.calm?1:3);return{target:s,name:c.name,for:c.for,need:c.need,shelf:l.shuffle([...c.need,...p]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${f(t)}. Put the ${f(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return n`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>n`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${f(a)}${e.packed.includes(a)?", packed":""}"
              >${g(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.filter(a=>!e.packed.includes(a)).map(a=>n`<button
                  class="thing pack-thing ${t.wrongId===a?"nope":""}"
                  data-act="pack"
                  data-arg="${a}"
                  data-drag="${a}"
                  aria-label="${f(a)}"
                >
                  ${g(a)}
                </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(f).join(", "):", empty"}"
        >
          ${m(zo)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>n`<span class="bag-item">${g(a)}</span>`)}</span
          >
          ${m(jo(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(r=>!e.packed.includes(r))||null),t.sayNow=`The ${f(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${f(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(r=>!e.packed.includes(r));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${f(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,r){return r==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var Ee={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]}},ne=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),ir={id:"social",icon:x.social,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*71),[c,d]=l.shuffle(T),p=Ee[s]||Ee.join,h=l.shuffle(p.choices.map((u,b)=>({i:b,words:u[0],mood:u[1],then:u[2]})));return{target:s,a:c,b:d,scene:p,choices:h,chosen:null,good:!1}},say:e=>`${ne(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:()=>'[data-act="choose"][data-arg="0"]',view(e,t){let a=e.chosen===null?null:e.choices.find(r=>r.i===e.chosen);return n`<div class="social">
      <p class="social-story">${ne(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?n`<span class="social-said">${ne(a.words,e)}</span>`:""}
          ${m(Q(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${g(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?n`<span class="social-then ${e.good?"good":""}">${ne(a.then,e)}</span>`:""}
          ${m(Q(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?n`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${ne(a.words,e)} → ${ne(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(r=>n`<button
              class="social-choice ${t.wrongId===String(r.i)?"nope":""} ${e.good&&r.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${r.i}"
              data-drag="${r.i}"
            >
              ${ne(r.words,e)}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let r=Number(a),o=e.choices.find(i=>i.i===r);if(o)return e.chosen=r,r!==0?(t.wrongId=a,t.wrongSay=`${ne(o.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=ne(o.then,e).replace(/[“”]/g,""),"right")}},drop(e,t,a,r){return r==="say"?this.act.choose(e,t,a):void 0},praise:e=>`That was kind and clear. ${e.a.name} and ${e.b.name} are happy.`};var Be={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},nr={id:"move",icon:x.move,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*73),c=Be[s]||Be.throw,d=c.steps.map((p,h)=>h);for(let p=0;p<6&&d.every((h,u)=>h===u);p++)d=l.shuffle(d);return{target:s,m:c,order:d,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`Goal: ${e.m.goal} Let’s make a plan. What do we do first?`:e.phase==="do"?`Now do it for real! ${We(e)[e.doing]}. Tap “Done” when you have.`:e.phase==="check"?"Check: did it work?":"What could make it easier? Choose one thing to change in the plan."},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${We(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(r=>!e.tips.includes(r[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=We(e,!0);return n`<div class="move">
      <div class="move-goal">
        <span class="move-teddy">${m(G())}</span>
        <span class="move-props"
          >${e.m.props.map(r=>n`<span class="move-prop">${g(r)}</span>`)}</span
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
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let r=Number(a);return r!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(r),t.sayNow=e.m.steps[r][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`That’s the plan! Now do it for real. Step 1: ${We(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=We(e);return e.doing++,e.doing<a.length?(t.sayNow=`Step ${e.doing+1}: ${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Check: did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier? Choose one thing to change.","step")},tip(e,t,a){if(e.phase!=="tip")return;let r=e.m.tips[Number(a)];if(!(!r||e.tips.includes(r[1])))return e.tips.push(r[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${r[1]}. Then try again, step by step.`,"step"}},drop(e,t,a,r){if(r==="slot")return this.act.card(e,t,a);if(r==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function We(e,t=!1){let a=[...e.tips.map(r=>[e.m.tips.find(i=>i[1]===r)[0],r,!0]),...e.m.steps.map(([r,o])=>[r,o,!1])];return t?a:a.map(r=>r[1])}var Qe={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie."},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball."},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book."},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink."},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint."}},Re={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]},sr={id:"help",icon:x.help,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*79),c=Qe[s]||Qe.jar,d=["help",...l.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:s,s:c,words:l.shuffle(d),tried:!1,helped:!1}},say:e=>e.helped?e.s.fixed:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:()=>"Give Teddy the “Help please” card.",cue:e=>e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){return n`<div class="help-game">
      ${e.helped?"":n`<p class="help-want">
            <span class="help-want-pic">${g(e.s.prize)}</span>You want: <b>the ${f(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${g(e.s.thing)} ${e.tried&&!e.helped?n`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">
          ${m(G())} ${e.helped?n`<span class="help-prize">${g(e.s.prize)}</span>`:""}
        </div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>n`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${Re[a][0]}</span><b>${Re[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!Re[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?Re[a][2].replace("{t}",f(e.s.thing)).replace("{stuck}",e.s.stuck):`${Re[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,t.sayNow="“Help please!”","right")}},drop(e,t,a,r){return r==="teddy"?this.act.word(e,t,a):void 0},praise:e=>`${e.s.fixed} Asking for help works!`};var De={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function Io(e){return typeof e=="string"?n`<span class="story-thing">${g(e)}</span>`:e.fly?n`<span class="story-thing flying">${g(e.id)}</span>`:e.in?n`<span class="story-thing big combo"
      >${g(e.in)}<span class="story-in">${g(e.id)}</span></span
    >`:n`<span class="story-thing combo"
    >${g(e.id)}<span class="story-cover">${g(e.under)}</span></span
  >`}var lr={id:"story",icon:x.story,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*83),c=De[s]||De.rain,d=c.pages.map(p=>p.prompt[2]?l.shuffle(p.prompt[2]):[]);return{target:s,book:c,kid:T.find(p=>p.id===c.kid)||T[0],page:0,answered:!1,order:d}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${f(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[r,o]=a.prompt,i=e.page===e.book.pages.length-1;return n`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${m(Q(e.kid,a.mood))}</span>
            ${a.show.map(Io)}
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
                      aria-label="${f(s)}"
                    >
                      ${g(s)}<b>${f(s)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let r=e.book.pages[e.page];if(!(e.answered||r.prompt[0]==="talk"))return r.prompt[0]==="pick"&&a!==r.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${f(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=r.prompt[0]==="guess"?`The ${f(a)}? ${r.more}`:r.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,r){return r==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var qe={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},dr={id:"model",icon:x.model,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*89),c=qe[s]||qe.wash,d=c.steps.map((p,h)=>h);for(let p=0;p<6&&d.every((h,u)=>h===u);p++)d=l.shuffle(d);return{target:s,show:c,phase:"watch",seen:0,done:[],order:d}},say(e){let t=e.show.steps;return e.phase==="watch"?`Watch Teddy: ${e.show.name}. Step ${e.seen+1}: ${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[r,o]=a[e.seen];return n`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy">${m(G())}</span>
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${g(r)}</span>
            <b>${o}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((i,s)=>n`<span class="${s<=e.seen?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next">
          ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
        </button>
      </div>`}return n`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([r,o],i)=>n`<li class="${i<e.done.length?"filled":""} ${i===e.done.length?"next":""}">
              <span class="move-num">${i+1}</span>
              ${i<e.done.length?n`${g(r)}<span>${o}</span><i aria-hidden="true">✔</i>`:n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.filter(r=>!e.done.includes(r)).map(r=>n`<button
                class="model-card ${t.wrongId===String(r)?"nope":""}"
                data-act="did"
                data-arg="${r}"
                data-drag="${r}"
              >
                ${g(a[r][0])}<span>${a[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let r=Number(a);return r!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(r),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[r][1]}.`,"step"))}},drop(e,t,a,r){return r==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var cr={id:"tenframe",icon:x.tenframe,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=Math.max(1,Math.min(9,Number(i)||7));return{target:String(s),n:s,red:0,blue:0,phase:"red",answered:!1}},say(e){return e.phase==="red"?`Put ${e.n} red counters in the frame. Then tap “Check”.`:e.phase==="blue"?"Now fill the empty boxes with blue counters, to make 10.":`How many blue counters did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?"Put a blue counter in every empty box.":`Count the blue ones: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(r,o)=>o<e.red?"red":o<e.red+e.blue?"blue":"");return n`<div class="tenframe">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="Ten-frame: ${e.red} red, ${e.blue} blue, ${10-e.red-e.blue} empty"
        >
          ${a.map((r,o)=>r==="red"&&e.phase==="red"?n`<button class="tf-cell" data-act="takeRed" aria-label="Take a red counter off">
                  <span class="tf-counter red"></span>
                </button>`:n`<span class="tf-cell ${!r&&e.phase==="blue"?"empty-glow":""}"
                  >${r?n`<span class="tf-counter ${r}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?n`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:n`<p class="tf-count">
              ${e.phase==="red"?n`Red: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:n`Blue: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?n`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a red counter">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>Red</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?n`<button
                class="tf-pot blue"
                data-act="addBlue"
                data-drag="blue"
                aria-label="Add a blue counter"
              >
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>Blue</b>
              </button>`:n`<div class="tf-many" role="group" aria-label="How many blue?">
                ${[1,2,3,4,5,6,7,8,9].map(r=>n`<button
                      class="tf-num ${t.wrongId===String(r)?"nope":""}"
                      data-act="many"
                      data-arg="${r}"
                    >
                      ${r}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow="The frame is full.","step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>=5?`A full row is 5, and ${e.n-5} more.`:""} Now fill the empty boxes with blue.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow="The frame is full: 10! How many blue did you add?"):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay="Count the blue counters.","wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){if(r==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var Y=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],Fe={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},pr={id:"retell",icon:x.retell,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*101),c=Fe[s]||Fe.kite,d=Y.map((p,h)=>h);for(let p=0;p<6&&d.every((h,u)=>h===u);p++)d=l.shuffle(d);return{target:s,tale:c,kid:T.find(p=>p.id===c.kid)||T[0],phase:"listen",heard:0,placed:0,order:d}},say(e){return e.phase==="listen"?e.heard?ve(e,Y[e.heard][0]):`Listen: “${e.tale.title}”. ${ve(e,"who")}`:e.phase==="build"?`Build the story map. ${Y[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${Y[e.placed][2]}: ${ve(e,Y[e.placed][0])}`:`Start with: “${ve(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,r]=Y[e.heard];return n`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${Pt(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${Y.map((o,i)=>n`<span class="${i<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${r})" data-part="${a}">
          ${e.heard<Y.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return n`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${Y.map(([,a,r],o)=>n`<li
              class="${o<e.placed?"filled":""} ${e.phase==="build"&&o===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${r}</span>
              ${o<e.placed||e.phase==="tell"?Pt(e,o):n`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?n`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>n`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${Pt(e,a)}
                  </button>`)}
          </div>`:n`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<Y.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let r=Number(a);if(r>=e.placed&&r<Y.length)return r!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${Y[r][2].toLowerCase()}. ${Y[e.placed][3]}`,"wrong"):(e.placed++,e.placed===Y.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${Y[r][2]}: ${ve(e,Y[r][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,r){return r==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function ve(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function Pt(e,t,a=!1){let r=Y[t][0],o=r==="who"?n`<span class="retell-kid">${m(Q(e.kid,"happy"))}</span>`:g(e.tale[r][0]);return n`<span class="retell-face ${a?"big":""}"
    >${o}<span class="retell-words">${ve(e,r)}</span></span
  >`}var it=e=>e.map(t=>`/${t}/`).join(" … "),hr={id:"soundbox",icon:x.soundbox,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){var h;let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*97),c=ie[s]||ie.sun,d=(h=t.child.taught)!=null&&h.length?t.child.taught:ae.slice(0,12),p=l.shuffle(d.filter(u=>!c.includes(u))).slice(0,t.child.calm?1:2);return{target:s,sounds:c,phase:"push",filled:0,tiles:l.shuffle([...c,...p]),used:[]}},say(e){let t=f(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${it(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${it(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${it(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((r,o)=>r===t&&!e.used.includes(o))}"]`},view(e,t){let a=e.sounds.length;return n`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${g(e.target)}</span>
        <b>${f(e.target)}</b>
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
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${f(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let r=Number(a),o=e.tiles[r];if(!(o===void 0||e.used.includes(r)))return o!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${o}/. Listen: ${it(e.sounds)}.`,"wrong"):(e.used.push(r),e.used.length===e.sounds.length?"right":(t.sayNow=`/${o}/`,"step"))}},drop(e,t,a,r){if(r==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=f(e.target),a=e.sounds.filter(o=>o.length>1).map(o=>`“${o}”`),r=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${r}`}};var Wt=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],Ue={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},nt={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},Ve={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]}},Et=e=>Wt[e-1][1].toLowerCase(),fr={id:"thermo",icon:x.thermo,make({goal:e,state:t,entry:a,round:r,seed:o,activity:i}){let s=k(t,a,e,r,o,i.bag);i.bag.push(s);let l=y(o+r*103),c=Ve[s]||Ve.alarm,d=l.shuffle(Object.keys(Ue).filter(u=>Ue[u][1]!==c.own[1])).slice(0,2),p=l.pick(Object.keys(nt)),h=l.shuffle(["own",...d,p]);return{target:s,w:c,kid:T.find(u=>u.id===c.kid)||T[0],level:0,calmed:0,cards:h}},say(e){return e.level?`${e.level===1?"Calm, even so":`${Wt[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.level;return n`<div class="thermo">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${m(Q(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${g(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...Wt].reverse().map(([r,o,i])=>n`<button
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
      ${e.level?n`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(r=>{let[o,i]=r==="own"?e.w.own:Ue[r]||nt[r];return n`<button
                class="thermo-card ${t.wrongId===r?"nope":""} ${e.calmed&&r===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${r}"
                data-drag="${r}"
              >
                <span aria-hidden="true">${o}</span><b>${i}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let r=Math.max(1,Math.min(5,Number(a)||3));return e.level=r,t.sayNow=r>=4?`${r}: ${Et(r)}. That is a big feeling. Lots of people would feel like that.`:r===1?"1: calm. Some people stay calm. Others would feel bigger.":`${r}: ${Et(r)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(nt[a])return t.wrongId=a,t.wrongSay=`${nt[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!Ue[a]))return e.chosen=a,e.calmed=Math.max(1,e.level-2),"right"}}},drop(e,t,a,r){return a==="marker"&&r.startsWith("level-")?this.act.rate(e,t,r.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:Ue[e.chosen];return`${t}. That helps! ${e.kid.name} feels ${e.calmed===1?"calm again":`calmer now: down to ${e.calmed}, ${Et(e.calmed)}`}.`}};var Bt={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},ur={child:"You",adult:"Grown-up"},Ye={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},mr={id:"turns",icon:x.turns,make({goal:e,state:t,entry:a,round:r,seed:o}){let i=k(t,a,e,r,o),s=Ye[i]?i:"tower";return{target:s,b:Ye[s],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=r=>n`<div
        class="turns-tray ${r} ${e.turn===r?"now":""}"
        data-drop="${r}"
        role="group"
        aria-label="${ur[r]}"
      >
        <b class="turns-who">${ur[r]}</b>
        ${e.turn===r&&e.phase!=="look"?n`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:n`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Bt).map(([o,i])=>n`<button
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
                style="--c:${Bt[r.colour]}"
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
    </div>`},act:{add(e,t,a){let[r,o]=String(a).split(":");if(!(e.phase!=="place"||!Bt[o]))return r!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:r,colour:o}),e.pieces.length>=e.size?"right":r==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${o} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let r=Number(a);return r!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[r].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,r){if(a==="star")return r!==e.turn&&(r==="child"||r==="adult")?this.act.pass(e):void 0;if(r==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var K={find:ja,sort:Aa,sequence:Ca,build:Oa,place:Ha,spy:Pa,ask:Wa,calm:Ba,count:Qa,pairs:Da,pattern:Ua,feel:Ga,catch:_a,hunt:Ja,follow:er,track:ar,sounds:rr,pack:or,social:ir,move:nr,help:sr,story:lr,model:dr,tenframe:cr,retell:pr,soundbox:hr,thermo:fr,turns:mr};var Ao=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function No(e){let t=e.course.goals.map(N);return n`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${m(Q(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p><b>${e.name}’s games:</b> ${e.course.title}</p>
      <ul class="offer-steps" aria-label="In ${e.name}’s course">
        ${t.map(a=>n`<li>
              <span class="offer-icon" aria-hidden="true">${m(K[a.template].icon)}</span
              >${a.activity}
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">▶ Play with ${e.name}</button>
  </div>`}var Co='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function Rt(){let e=new Set,t=null,a=T[Math.floor(Math.random()*T.length)].id,r=null,o=null;function i(p){let h=p.closest(".ring").getBoundingClientRect(),u=p.getBoundingClientRect();return{x:u.left-h.left+u.width/2,y:u.top-h.top+u.height*.6}}function s(p,h){p.style.left=h.x+"px",p.style.top=h.y+"px"}function l(p,h){return p.querySelector(`.ring-kid[data-arg="${h}"]`)}function c(p,h){let u=p.closest(".ring"),b=u.querySelector(".ball"),$=l(u,a),M=p.dataset.arg;if(!b||!$)return h();r==null||r.finish();let j=i($),E=i(p),ce=Math.max(40,Math.hypot(E.x-j.x,E.y-j.y)*.45);if(a=M,oe()||$===p)return s(b,E),$===p&&!oe()&&b.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),h();let se={x:(j.x+E.x)/2,y:Math.min(j.y,E.y)-ce};r=b.animate([{left:j.x+"px",top:j.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:se.x+"px",top:se.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:E.x+"px",top:E.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),s(b,E),r.onfinish=()=>{r=null,D.pop(),h()}}function d(p,h){if(oe())return;let u=0,b=()=>{if(!p.isConnected||u++>=T.length)return;let $=l(p,T[(h+u)%T.length].id);c($,()=>setTimeout(b,60))};b()}return{title:"Welcome",render(){let{child:p}=C(),h=p.name?`Hi, ${p.name}!`:"Hello, friend!";return n`<section class="entrance">
        ${m(Ao)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button class="grown-btn ${p.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${p.setUp?"":n`<span class="wide-only">: set up</span>`}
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
            ${T.map((u,b)=>n`<button
                  class="ring-kid"
                  style="--i:${b}"
                  data-act="kid"
                  data-arg="${u.id}"
                  aria-label="Say hello to ${u.name}"
                >
                  ${m(Q(u))}<span class="kid-name">${u.name}</span>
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
            <span class="ball" aria-hidden="true">${m(Co)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(p,h){let u=T.find(M=>M.id===p),b=T.indexOf(u);e.add(p);let $=h.closest(".circle-wrap").querySelector(".entrance-offer");if($.innerHTML=String(No(u)),setTimeout(()=>{let M=$.querySelector(".offer-card"),j=M==null?void 0:M.getBoundingClientRect();j&&j.bottom>innerHeight&&M.scrollIntoView({block:"nearest",behavior:oe()?"auto":"smooth"})},900),c(h,()=>{D.note(b+1),h.classList.remove("hello-anim"),h.offsetWidth,h.classList.add("hello-anim","met")}),e.size===T.length){e.clear();let M=h.closest(".ring"),j=M.querySelector(".kid-bubble");j.textContent="Everyone is here! We are all different, and we all play together!",j.hidden=!1,clearTimeout(t),t=setTimeout(()=>j.hidden=!0,5200),setTimeout(()=>{M.isConnected&&(M.classList.add("party"),D.finish(),d(M,b))},800),setTimeout(()=>M.classList.remove("party"),5200),q("Everyone is here! We are all different, and we all play together!")}else q(`${u.hello} ${u.problem} ${u.offer}`)},play(){D.right(),location.hash="#/play"},games(){D.right(),location.hash="#/games"},withKid(p){D.right(),location.hash="#/with/"+p},grown(){location.hash=C().child.setUp?"#/grown/today":"#/setup"}},mounted(p){let h=p.querySelector(".ring"),u=h==null?void 0:h.querySelector(".ball");if(!u)return;let b=()=>s(u,i(l(h,a)));b(),o=new ResizeObserver(b),o.observe(h)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var Ge=["On their own","Glow","Point","Show"];function gr(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function br(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),s=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=s.left-i.left+s.width/2+"px",l.style.top=s.top-i.top+s.height*.6+"px",e.append(l)}}var wr=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function xr(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${i}s;--hue:${wr[t%wr.length]}"><span></span></button>`}var V={bubbles:{id:"bubbles",name:"Bubbles",icon:x.bubbles,intro:"Pop the bubbles!",view(){let e=y(Date.now());return n`<div
        class="reward bubbles ${oe()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${m(Array.from({length:12},(t,a)=>xr(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,D.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=y(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=xr(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:x.music,intro:"Tap your friends to make music!",view(){return n`<div class="reward music" role="group" aria-label="Music circle">
        <div class="ring small">
          ${T.map((e,t)=>n`<button
                class="ring-kid"
                style="--i:${t}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} sings a note"
              >
                ${m(Q(e))}<span class="note-float" aria-hidden="true">♪</span>
              </button>`)}
          <div class="ring-centre"><span class="music-icon">${m(x.music)}</span></div>
        </div>
      </div>`},note(e){let t=Number(e.dataset.arg);D.note(t+2),e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}}};var Qt=e=>location.hash=e;function yr(e,t){let a=X();return t&&a[le(t)]?q(t):q(e)}function $e({tryGoal:e=null,kid:t=null,game:a=null}={}){let r=C(),o=!e&&t&&T.find(w=>w.id===t)||null,i=e?Sa(e):o?zt(r,o.course.goals):a?zt(r,[a]):$a(r),s=(r.child.rewards||[]).filter(w=>V[w]),l=e||o||a||s.length<2?"task":"choose";!e&&s.length&&l==="task"&&(i.reward=s[(i.seed??Date.now())%s.length]||s[0]);let c=null,d=null,p=!1,h=!1,u=!0,b=null,$=()=>i.activities[i.index],M=()=>N($().goalId),j=()=>K[M().template],E=()=>C().goals.find(w=>w.id===$().goalId)||{id:$().goalId,targets:null,learned:[]};function ce(){let w=$(),v=M();c=j().make({goal:v,state:C(),entry:E(),round:w.done,seed:w.seed,activity:w});let A=gr(C(),v.id,c.target);d={level:A,used:A,wrong:0,wrongId:null,wrongSay:"",done:!1},p=!1}function se(){!c||h||yr(j().say(c,d),j().id==="find"&&!c.letter?c.target:null)}function ft(){l="task",ce(),S(!0),se()}function Hr(w){if(e)return;let v=M();U(A=>{A.trials.push({t:Date.now(),g:v.id,x:String(c.target??""),ok:w,p:d.used,w:d.wrong})})}let Ut=null,Ze=()=>!!C().child.voice;function ge(w,v=!1){var Gt;let A=b==null?void 0:b.querySelector(".stage");if(!A||!w)return;let W=A.querySelector(".say-caption"),_=((Gt=b.querySelector(".say-text"))==null?void 0:Gt.textContent)||"";if(!v&&_.includes(w.trim())){W==null||W.classList.add("gone");return}W||(W=document.createElement("p"),W.className="say-caption",W.setAttribute("aria-hidden","true"),A.append(W)),W.textContent=w,W.classList.remove("gone"),clearTimeout(Ut);let B=Ze()?4500:Math.max(6e3,2500+w.length*70);Ut=setTimeout(()=>W.classList.add("gone"),B)}async function Vt(w){var A,W,_;if(!w||!d||d.done)return;let v=j();if(w==="say"){S(),se();return}if(w==="step"){D.tap(),d.wrongId=null,S();let B=d.sayNow||((A=v.stepSay)==null?void 0:A.call(v,c,d));d.sayNow=null,B&&(ge(B),q(B));return}if(w==="miss"){d.wrong++,D.again(),S();let B=d.sayNow;d.sayNow=null,B&&(ge(B),q(B));return}if(w==="wrong"){d.wrong++,D.again(),d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),S();let B=d.wrongSay||"Not that one.";d.wrongSay="",ge(d.level>=3?`${B} ${v.model(c,d)}`:B),await q(d.level>=3?`${B} ${v.model(c,d)}`:`${B} ${v.say(c,d)}`);return}if(w==="right"){d.done=!0,d.wrongId=null,p=!0,(W=v.after)==null||W.call(v,c,d,$()),Hr(!0),$().done++,D.right(),S(),(_=b==null?void 0:b.querySelector(".stage"))==null||_.classList.add("cheer");let B=d.sayNow;if(d.sayNow=null,ge(B?`${B} ${v.praise(c)}`:v.praise(c)),B&&await q(B),await yr(v.praise(c),X()[le("well done")]?"well done":null),await ya(oe()?300:700),!u)return;Pr()}}function Pr(){let w=$();if(w.done<w.trials){ce(),S(),se();return}if(D.token(),i.index++,i.index<i.activities.length){l="between",S(!0),q(`Next: ${M().activity}.`),setTimeout(()=>u&&l==="between"&&!h&&ft(),oe()?1200:2200);return}Er()}function Er(){if(e||!i.reward)return Yt();l="reward",S(!0),D.finish(),q(`All done! Now it’s time for ${V[i.reward].name.toLowerCase()}. ${V[i.reward].intro}`)}function Yt(){l="end",e||U(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(A=>A.done>=A.trials).length,of:i.activities.length,r:i.reward,...o?{k:o.id}:{}})}),S(!0),D.finish();let w=C().child.name;q(e?"Finished.":`You did it${w?", "+w:""}! Well done!${o?` Thank you for playing with ${o.name}.`:""}`)}function Wr(){let w=i.activities.slice(0,i.index+1);!e&&w.some(v=>v.done)&&U(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(A=>A.done>=A.trials).length,of:i.activities.length,r:null,stopped:!0})}),Qt(e?"#/grown/library":"#/")}function ut(){let w=i.activities.map((v,A)=>{let W=N(v.goalId),_=A<i.index?"done":A===i.index&&l!=="reward"&&l!=="end"?"now":"later";return n`<li
        class="sched ${_}"
        aria-label="${W.activity}${_==="done"?", done":_==="now"?", now":""}"
      >
        <span class="sched-icon">${m(_==="done"?x.done:K[W.template].icon)}</span
        ><span class="sched-name">${W.activity}</span>
      </li>`});return i.reward&&w.push(n`<li
          class="sched reward-step ${l==="reward"?"now":"later"}"
          aria-label="Then: ${V[i.reward].name}"
        >
          <span class="sched-icon">${m(V[i.reward].icon)}</span
          ><span class="sched-name">${V[i.reward].name}</span>
        </li>`),n`<ol class="schedule" aria-label="Today’s plan">
      ${w}
    </ol>`}function Br(){let w=$();return w?n`<div class="tokens" role="img" aria-label="${w.done} of ${w.trials} stars">
      ${Array.from({length:w.trials},(v,A)=>n`<span class="token ${A<w.done?"got":""} ${A===w.done-1&&(d!=null&&d.done)?"new":""}"
            >${m(It(A<w.done))}</span
          >`)}
    </div>`:""}function Rr(){return n`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(w=>{let v=N(w.goalId);return n`<li>
            <span class="choose-game-icon" aria-hidden="true">${m(K[v.template].icon)}</span
            >${v.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${s.map(w=>n`<button class="reward-choice" data-act="reward" data-arg="${w}">
              ${m(V[w].icon)}<b>${V[w].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function Qr(){let w=M();return n`<section class="play between scan-zone">
      ${ut()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${m(K[w.template].icon)}</span>
        <h1 tabindex="-1">${w.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function Dr(){let w=M(),v=j();return n`<section class="play task scan-zone" data-template="${v.id}">
      <header class="play-top">
        ${o?n`<span class="buddy ${d.done?"cheer":""}" aria-label="Playing with ${o.name}"
              >${m(Q(o))}<b>${o.name}</b></span
            >`:""}
        ${e?n`<p class="trying">
              Trying: <b>${w.activity}</b><span class="wide-only"> (not saved to progress)</span>
            </p>`:ut()}${Br()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${w.activity}</h1>
      <p class="say-line" ${Ze()?"":n`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true">💬</span><span class="say-text">${v.say(c,d)}</span>
      </p>
      <div class="stage ${d.done?"cheer":""}" data-help="${d.level}">
        ${v.view(c,d,$(),w)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${d.level>=3||d.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again">
          ${Ze()?n`<span aria-hidden="true">🔊</span> Say again`:n`<span aria-hidden="true">💬</span> Show again`}
        </button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${d.level?n`<span class="help-level" aria-live="polite">Help: ${Ge[d.level]}</span>`:""}
      </footer>
      ${h?qr():""}
    </section>`}function qr(){return n`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function Fr(){return n`<section class="play reward-screen scan-zone">
      ${ut()}
      <h1 tabindex="-1">${V[i.reward].intro}</h1>
      ${V[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function Ur(){let w=C().child.name,v=i.activities.reduce((A,W)=>A+W.done,0);return n`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${T.map((A,W)=>n`<span class="end-kid" style="--i:${W}">${m(Q(A))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${w?", "+w:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${v} stars">
        ${Array.from({length:Math.min(v,12)},()=>m(It(!0)))}
      </p>
      <div class="end-actions">
        ${e?n`<button class="big-btn go" data-act="library">Back to the library</button>`:n`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return l==="task"?M().activity:"Play"},render(){return l==="choose"?Rr():l==="between"?Qr():l==="reward"?Fr():l==="end"?Ur():(c||ce(),Dr())},mounted(w){b=w,l==="task"&&d&&!d.done&&br(w.querySelector(".stage"),j().cue(c,d),d.level)},unmount(){u=!1,rt()},on:new Proxy({reward(w){i.reward=w,D.tap(),q(`${V[w].name} at the end. Let’s play!`),ft()},startNext(){ft()},help(){!d||d.done||(d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),S(),d.level>=3&&(ge(j().model(c,d)),q(j().model(c,d))))},again(){!Ze()&&c&&ge(j().say(c,d),!0),se()},pause(){h=!0,rt(),S()},resume(){h=!1,S(),se()},stop(){Wr()},pop(w,v){V.bubbles.pop(v,b)},note(w,v){V.music.note(v)},allDone(){Yt()},home(){Qt("#/")},library(){Qt("#/grown/library")},"again-session"(){J($e({kid:t,game:a}))}},{get(w,v){return v in w?w[v]:(A,W)=>{var B;if(l!=="task"||p||h||!c)return;let _=(B=j().act)==null?void 0:B[v];_&&Vt(_.call(j().act,c,d,A,$(),M()))}}}),drop(w,v){l!=="task"||p||h||!c||!j().drop||Vt(j().drop(c,d,w,v,$(),M()))}}}var kr=e=>e.ok&&e.p===0&&e.w===0;function st(e,t){let a=N(t.id),r=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(i=>i.x))]:P(a,t,e.child)).map(i=>{var u;let s=r.filter(b=>b.x===i),l=s.slice(-5),c=l.filter(kr).length,d=s.slice(-3),p=(u=t.learned)==null?void 0:u.includes(i),h=!p&&d.length===3&&d.every(kr);return{target:i,tries:s.length,lastFive:l.length,ownOfLastFive:c,lastHelp:s.length?s[s.length-1].p:null,lastTime:s.length?s[s.length-1].t:0,status:p?"learned":h?"ready":s.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function vr(e,t=14,a=null){let r=[],o=new Date;for(let s=t-1;s>=0;s--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-s);r.push({day:St(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(r.map(s=>[s.day,s]));for(let s of e.trials){if(a&&s.g!==a)continue;let l=new Date(s.t),c=St(l.getTime()-l.getTimezoneOffset()*6e4),d=i.get(c);d&&d.levels[Math.max(0,Math.min(3,s.p|0))]++}return r}function $r(e){let t=[];for(let a of e.goals.filter(r=>r.on&&N(r.id))){let r=N(a.id),i=st(e,a).filter(l=>l.status==="ready");i.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let s=e.trials.filter(l=>l.g===a.id).slice(-9);s.length>=9&&s.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Sr=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],Mr=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Lr=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],zr=["On their own","With a glow","With pointing","Shown the answer"],ct=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",Dt=(e,t)=>e.goals.find(a=>a.id===t),Oo=e=>pe.find(t=>t.id===e.area);function Ho(e){switch(e.template){case"sort":return Object.keys(Me).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(ze);case"spy":return Object.keys(Le);case"build":return Ke;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Ne;case"catch":return T.map(t=>t.id);case"sequence":return Object.keys(be);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(re);case"pack":return Object.keys(ke);case"social":return Object.keys(Ee);case"move":return Object.keys(Be);case"help":return Object.keys(Qe);case"story":return Object.keys(De);case"model":return Object.keys(qe);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(Fe);case"soundbox":return Object.keys(ie);case"thermo":return Object.keys(Ve);case"turns":return Object.keys(Ye);case"find":return e.variant==="letter"?ae:null;default:return null}}function ht(e,t){var a,r,o,i,s,l,c,d,p,h,u;if(e.template==="sort")return t.split("|").map(b=>{var $;return(($=Me[b])==null?void 0:$.name)||b}).join(" / ");if(e.template==="place")return ze[t]||t;if(e.template==="sequence")return((a=be[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((r=re[t])==null?void 0:r[0])||""})`;if(e.template==="pack")return((o=ke[t])==null?void 0:o.name)||t;if(e.template==="social")return((i=Ee[t])==null?void 0:i.name)||t;if(e.template==="move")return((s=Be[t])==null?void 0:s.name)||t;if(e.template==="help")return((l=Qe[t])==null?void 0:l.name)||t;if(e.template==="story")return((c=De[t])==null?void 0:c.title)||t;if(e.template==="model")return((d=qe[t])==null?void 0:d.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((p=Fe[t])==null?void 0:p.title)||t;if(e.template==="soundbox")return`${t} (${(ie[t]||[]).join("-")})`;if(e.template==="thermo")return((h=Ve[t])==null?void 0:h.text)||t;if(e.template==="turns")return`Build ${((u=Ye[t])==null?void 0:u.name)||t}`;if(e.variant==="letter")return`${t} (${_e[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let b=T.find($=>$.id===t);return e.variant==="clue"?`${(b==null?void 0:b.name)||t} (${ye[t]})`:(b==null?void 0:b.name)||t}return f(t)}var dt=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function pt(e="today"){Sr.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=C();return n`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?n` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Sr.map(([o,i])=>n`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?n`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${Po()} ${t.message?n`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Wo[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{...jr(t),field(r,o){let i=o.dataset.key;U(s=>{s.child[i]=o.type==="range"||i==="activities"?Number(r):r}),S()},check(r,o){U(i=>{i.child[o.dataset.key]=!!r}),S()},progressGoal(r){t.progressGoal=r||null,S()},query(r){t.query=r,S()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(i=>{try{aa(i),t.message="Practice file restored."}catch(s){t.message=s.message||"That file could not be read."}S()})},photo(r,o){let i=r==null?void 0:r[0];i&&Eo(i).then(s=>{Ae(Oe(o.dataset.target),s),t.message="Photo saved on this device.",S()})}}}}function Po(){var t;let e=ea();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":n`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function jr(e){let t=(r,o)=>r.includes(o)?r.filter(i=>i!==o):[...r,o],a=(r,o)=>{let i=r.goals.find(s=>s.id===o);return i||r.goals.push(i={id:o,on:!1,targets:null,learned:[]}),i};return{goalOn(r){U(o=>{let i=a(o,r);i.on=!i.on}),S()},openTarget(r){e.open=e.open===r?null:r,S()},addTarget(r){let[o,i]=r.split("::");U(s=>{var p;let l=a(s,o),c=N(o),d=(p=l.targets)!=null&&p.length?l.targets:[...P(c,null,s.child)];d.includes(i)||d.push(i),l.targets=d}),e.query="",S()},removeTarget(r){let[o,i]=r.split("::");U(s=>{var p;let l=a(s,o),c=N(o),d=((p=l.targets)!=null&&p.length?l.targets:[...P(c,null,s.child)]).filter(h=>h!==i);l.targets=d.length?d:null}),e.open=null,S()},resetTargets(r){U(o=>{a(o,r).targets=null}),S()},learned(r){let[o,i]=r.split("::");U(s=>{let l=a(s,o);l.learned=t(l.learned||[],i)}),S()},real(r){U(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),S()},removePhoto(r){Ae(Oe(r),null),S()},async rec(r){e.recording=r,S();try{let o=await wa(3);Ae(le(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,S()},listen(r){q(r,{force:!0})},unrecord(r){Ae(le(r),null),S()},access(r){U(o=>{o.child.access=r}),S()},helpStyle(r){U(o=>{o.child.help=r}),S()},reward(r){U(o=>{let i=t(o.child.rewards,r);o.child.rewards=i.length?i:o.child.rewards}),S()},letter(r){U(o=>{o.child.taught=ae.filter(i=>t(o.child.taught,r).includes(i))}),S()},exportFile(){let r=new Blob([ta()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",S()},askReset(){e.confirmReset=!e.confirmReset,S()},reset(){Jt(),e.confirmReset=!1,e.message="Everything was cleared from this device.",S()},print(){window.print()},tryVoice(){q("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function Eo(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let i=document.createElement("canvas"),s=Math.min(o.width,o.height);i.width=i.height=t,i.getContext("2d").drawImage(o,(o.width-s)/2,(o.height-s)/2,s,s,0,0,t,t),URL.revokeObjectURL(o.src),a(i.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var Wo={today(e){let t=Lt(e),a=e.sessions.slice(-1)[0],r=$r(e),o=e.trials.filter(s=>s.g==="calm-choose").slice(-1)[0],i=e.trials.filter(s=>new Date(s.t).toDateString()===new Date().toDateString()).length;return n` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(s=>{var l;return(l=V[s])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(s=>{let l=N(s.id);return n`<li>
              <span class="plan-icon">${m(K[l.template].icon)}</span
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
            ${a?`Last session: ${ct(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?n`<p class="calm-note">
                ${g(o.x)} Last calm choice: <b>${f(o.x)}</b> (${ct(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(s=>n`<li><b>${N(s.id).activity}:</b> ${N(s.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?n`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(s=>n`<li class="tip-${s.kind}">${s.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=X(),o=["well done","try again","lets play"];return n` <div class="card">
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
          ${Mr.map(([i,s,l])=>n`<button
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
          ${Object.values(V).map(i=>n`<button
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
        ${Bo(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${ba()?"":n`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(i=>Ir(i,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${ae.map(i=>n`<button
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
      ${pe.map(a=>{let r=te.filter(o=>o.area===a.id);return n`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>Ro(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=vr(e,14,a),o=e.goals.filter(i=>N(i.id)&&e.trials.some(s=>s.g===i.id));return n` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${te.map(i=>n`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${qo(r)}
        <p class="legend">
          ${zr.map((i,s)=>n`<span><i style="background:${Lr[s]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(i=>Fo(e,i)):n`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return n` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${pe.map(t=>n`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${te.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=Dt(e,a.id))==null?void 0:o.on;return n`<article class="lib-card">
                  <span class="lib-icon">${m(K[a.template].icon)}</span>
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
        ${Ge.map((e,t)=>n`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function Bo(e){let t=$t();if(!t.length)return"";let a=ga();return n`<label class="field"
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
    </p>`}var lt,Tr;try{(Tr=(lt=globalThis.speechSynthesis)==null?void 0:lt.addEventListener)==null||Tr.call(lt,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&S()})}catch{}function Ir(e,t,a){let r=!!t[le(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return n`<li class="rec-row">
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
  </li>`}function Ro(e,t,a){var p,h;let r=Dt(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((p=r.targets)!=null&&p.length),i=P(a,r,e.child),s=new Map(st(e,r).map(u=>[u.target,u])),l=Ho(a),c=X(),d=(h=t.open)!=null&&h.startsWith(a.id+"::")?t.open.split("::")[1]:null;return n`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${m(K[a.template].icon)}</span>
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
              ${i.map(u=>{var M;let b=s.get(u),$=(M=r.learned)==null?void 0:M.includes(u);return n`<button
                  class="chip target ${$?"learned":""} ${(b==null?void 0:b.status)==="ready"?"ready":""} ${d===u?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${u}"
                  aria-expanded="${String(d===u)}"
                >
                  ${$?"★ ":""}${ht(a,u)}${He(u)&&dt(a)?" 📷":""}${c[le(u)]?" 🎙":""}
                </button>`})}
            </div>
            ${d?Qo(e,t,a,r,d,s.get(d)):""}
            ${Do(t,a,i,l)}
          </div>`}
  </article>`}function Qo(e,t,a,r,o,i){var d;let s=(d=r.learned)==null?void 0:d.includes(o),l=`${a.id}::${o}`,c=X();return n`<div class="target-panel">
    ${dt(a)&&Mt(o)?n`<div class="tp-pics">${g(o)}${He(o)?g(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${ht(a,o)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${ct(i.lastTime)}.`:"Not practised yet."}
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
        ${dt(a)&&Mt(o)?n`<label class="soft-btn file-btn"
                >📷 ${He(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${He(o)?n`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${dt(a)?Ir(o,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Do(e,t,a,r){if(r){let i=r.filter(s=>!a.includes(s));return i.length?n`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(s=>n`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${s}">
              + ${ht(t,s)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?va(e.query,18).filter(i=>!a.includes(i)):[];return n`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
            ${g(i)}<span>${f(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?n`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function qo(e){let o=Math.max(4,...e.map(d=>d.levels.reduce((p,h)=>p+h,0))),i=(640-28*2)/e.length,s=e.map((d,p)=>{let h=172,u=28+p*i+i*.18,b=d.levels.map((M,j)=>{if(!M)return"";let E=M/o*(200-28*2);return h-=E,`<rect x="${u.toFixed(1)}" y="${h.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${E.toFixed(1)}" fill="${Lr[j]}"><title>${d.date.toLocaleDateString()}: ${M} ${zr[j].toLowerCase()}</title></rect>`}).join(""),$=p%2===0||e.length<10?`<text x="${(u+i*.32).toFixed(1)}" y="192" text-anchor="middle">${d.date.getDate()}</text>`:"";return b+$}).join(""),l=e.reduce((d,p)=>d+p.levels.reduce((h,u)=>h+u,0),0),c=e.reduce((d,p)=>d+p.levels[0],0);return n`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${m(s)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Fo(e,t){let a=N(t.id),r=st(e,t).filter(i=>i.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return n`<div class="card progress-goal" style="--area:${Oo(a).colour}">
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
                <th scope="row">${ht(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":Ge[i.lastHelp]}</td>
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
                    ${i.real?ct(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?n`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function Ar(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=C(),o=r.child,i=[()=>n`<p>This helps the app talk to your child. It stays on this device.</p>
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
              ${Mr.map(([s,l,c])=>n`<button
                    class="option ${o.access===s?"on":""}"
                    data-act="access"
                    data-arg="${s}"
                    aria-pressed="${String(o.access===s)}"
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
            >`,()=>n`<p>
              Pick two to four to start. You can change these any time in Goals, and a therapist or teacher
              can help you choose.
            </p>
            ${pe.map(s=>n`<fieldset class="area-pick" style="--area:${s.colour}">
                  <legend>${s.name}</legend>
                  ${te.filter(l=>l.area===s.id).map(l=>{var d;let c=!!((d=Dt(r,l.id))!=null&&d.on);return n`<button
                      class="pick-goal ${c?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!c)}"
                    >
                      <span class="pg-icon">${m(K[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>n`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(V).map(s=>n`<button
                    class="reward-choice ${o.rewards.includes(s.id)?"on":""}"
                    data-act="reward"
                    data-arg="${s.id}"
                    aria-pressed="${String(!!o.rewards.includes(s.id))}"
                  >
                    ${m(s.icon)}<b>${s.name}</b>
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
      </section>`},on:{...jr({}),field:pt().on.field,check:pt().on.check,next(){e++,S(!0)},back(){e--,S(!0)},finish(){U(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function Nr(e){let t=y(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,i=t.shuffle([o,o+2,o-3]),s=document.createElement("div");s.className="gate",s.innerHTML=String(n`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${i.map(p=>n`<button class="gate-answer" data-n="${p}">${p}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var p;s.remove(),document.removeEventListener("keydown",d,!0),(p=l==null?void 0:l.focus)==null||p.call(l)},d=p=>p.key==="Escape"&&c();s.addEventListener("click",p=>{let h=p.target.closest("button");if(!h&&p.target===s)return c();if(h){if(h.classList.contains("gate-cancel"))return c();Number(h.dataset.n)===o?(c(),e()):(h.classList.add("nope"),h.disabled=!0)}}),document.addEventListener("keydown",d,!0),document.body.append(s),s.querySelector(".gate-answer").focus()}var Cr={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function Uo(e=C()){return te.filter(t=>P(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function Or(){return{title:"All games",render(){let e=Uo();return n`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        <div class="games-grid">
          ${pe.flatMap(t=>e.filter(a=>a.area===t.id).map(a=>n`<button
                    class="game-card"
                    style="--area:${t.colour}"
                    data-act="game"
                    data-arg="${a.id}"
                  >
                    <span class="game-icon" aria-hidden="true">${m(K[a.template].icon)}</span>
                    <b>${a.activity}</b>${Cr[a.id]?n`<small>${Cr[a.id]}</small>`:""}
                  </button>`))}
        </div>
      </section>`},on:{game(e){D.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){q("Choose a game.")}}}function Vo(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var qt=!1;function Ft(){if(Vo())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=C().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!qt){J(Rt()),history.replaceState(null,"","#/"),Nr(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),qt=!0,Ft()});return}if(e==="play")return J($e());if(e==="with"&&T.some(o=>o.id===t))return J($e({kid:t}));if(e==="try"&&N(t))return J($e({tryGoal:t}));if(e==="games")return J(Or());if(e==="game"&&N(t))return J($e({game:t}));if(e==="grown")return qt=!0,J(pt(t||"today"));if(e==="setup")return J(Ar());J(Rt())}document.documentElement.dataset.access=C().child.access;ra(document.getElementById("root"));addEventListener("hashchange",Ft);Ft();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
