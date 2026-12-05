(()=>{var us={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},gs=e=>String(e??"").replace(/[&<>"']/g,t=>us[t]),Ue=class{constructor(t){this.text=t}toString(){return this.text}},g=e=>new Ue(String(e));function Za(e){return e==null||e===!1?"":e instanceof Ue?e.text:Array.isArray(e)?e.map(Za).join(""):gs(e)}function i(e,...t){let a=e[0];for(let r=0;r<t.length;r++)a+=Za(t[r])+e[r+1];return new Ue(a)}var Ge=(e,t=document)=>[...t.querySelectorAll(e)];var Mt=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],he="satpinmdgockeurhbfljvwxyz".split(""),Lt={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},fe={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},Le={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},Ze={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},_e={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},Ke={in:"in",on:"on",under:"under",next:"next to"},me={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var $e=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],N=e=>({choices:3,trials:3,...e}),ce=[N({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),N({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),N({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),N({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:Ze}),N({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(Ke)}),N({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),N({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),N({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(Le),routines:Le}),N({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys(_e),clues:_e}),N({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:he}),N({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:Mt}),N({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),N({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),N({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];ce.push(N({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),N({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),N({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"]}),N({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),N({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),N({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),N({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));ce.push(N({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),N({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),N({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),N({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),N({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),N({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),N({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"]}),N({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),N({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),N({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),N({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),N({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),N({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),N({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),N({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],trials:2}),N({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));var H=e=>ce.find(t=>t.id===e),Xe=["know-things","sort-groups","ask-want","routines"];function Q(e,t,a){var r;return(r=t==null?void 0:t.targets)!=null&&r.length?t.targets:e.id==="letters"?e.letters.filter(o=>a.taught.includes(o)):e.id==="first-sounds"?Object.keys(fe).filter(o=>a.taught.includes(o)):e.id==="sound-boxes"?Object.keys(me).filter(o=>me[o].join("").split("").every(s=>a.taught.includes(s))):e.id==="build-words"?e.words.filter(o=>[...o].every(s=>a.taught.includes(s))):e.targets}var zt="spotmatch-next-v1",oa="spotmatch-next-media-v1",ra=3e3;function ms(){return{name:"",age:"",access:"touch",voice:!0,talk:"short",sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function _a(){return{version:1,child:ms(),goals:Xe.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var sa=()=>globalThis.AppStorage;function Ka(e){var t;try{let a=(t=sa())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function Je(e,t){var a;try{(a=sa())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Xa(e){var a,r;let t=_a();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{},...String((r=e.child)==null?void 0:r.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(o=>o&&typeof o.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-ra):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var te=Xa(Ka(zt)),ze=Ka(oa)||{},ia=new Set,aa=!1,E=()=>te,re=()=>ze;function Z(e){e(te),te.trials.length>ra&&(te.trials=te.trials.slice(-ra)),aa||(aa=!0,queueMicrotask(()=>{aa=!1,Je(zt,te);for(let t of ia)t(te)}))}function et(e,t){t?ze[e]=t:delete ze[e],Je(oa,ze)}function Ja(){te=_a(),ze={},Je(zt,te),Je(oa,ze);for(let e of ia)e(te)}function er(){var e,t;return((t=(e=sa())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var tr=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:te},null,2);function ar(e){let t=JSON.parse(e),a=Xa(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");te=a,Je(zt,te);for(let r of ia)r(te)}var G=null,W=null;function rr(e){G=e,G.addEventListener("click",ws),G.addEventListener("pointerdown",ys),document.addEventListener("keydown",Ts,!0),G.addEventListener("change",xs),G.addEventListener("pointerover",Ss),G.addEventListener("pointerout",Ms)}function ne(e){var t;(t=W==null?void 0:W.unmount)==null||t.call(W),nr(),W=e,M(!0)}function M(e=!1){var r,o,s,n;if(!W||!G)return;let t=document.activeElement,a=!e&&t&&G.contains(t)?bs(t):null;G.innerHTML=String(W.render()),W.title&&(document.title=W.title+" · Spot & Match"),a?(r=G.querySelector(a))==null||r.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(s=(o=G.querySelector("[autofocus], h1"))==null?void 0:o.focus)==null||s.call(o,{preventScroll:!0})),(n=W.mounted)==null||n.call(W,G),vs()}function bs(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var Nt=!1;function ws(e){var r;if(Nt){Nt=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!G.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(r=W==null?void 0:W.on)==null?void 0:r[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function xs(e){var r,o;let t=e.target.closest("[data-change]");if(!t||!G.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(o=(r=W==null?void 0:W.on)==null?void 0:r[t.dataset.change])==null||o.call(r,a,t,e)}var C=null;function ys(e){var a;let t=e.target.closest("[data-drag]");!t||!(W!=null&&W.drop)||t.disabled||e.button>0||(C={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",or),t.addEventListener("pointerup",ks,{once:!0}),t.addEventListener("pointercancel",ir,{once:!0}))}function or(e){if(!C)return;let t=e.clientX-C.x,a=e.clientY-C.y;if(!C.ghost&&Math.hypot(t,a)<10)return;if(!C.ghost){let o=C.el.getBoundingClientRect();C.ghost=C.el.cloneNode(!0),C.ghost.classList.add("drag-ghost"),C.ghost.removeAttribute("data-act"),Object.assign(C.ghost.style,{width:o.width+"px",height:o.height+"px",left:o.left+"px",top:o.top+"px"}),document.body.append(C.ghost),C.el.classList.add("drag-source"),C.offset={x:C.x-o.left,y:C.y-o.top}}C.ghost.style.transform=`translate(${t}px, ${a}px)`;let r=sr(e.clientX,e.clientY);Ge("[data-drop].drop-over",G).forEach(o=>o!==r&&o.classList.remove("drop-over")),r==null||r.classList.add("drop-over")}function sr(e,t){var r;C!=null&&C.ghost&&(C.ghost.style.visibility="hidden");let a=(r=document.elementFromPoint(e,t))==null?void 0:r.closest("[data-drop]");return C!=null&&C.ghost&&(C.ghost.style.visibility=""),a&&G.contains(a)?a:null}function ks(e){var o;if(!C)return;let t=!!C.ghost,a=t?sr(e.clientX,e.clientY):null,r=C.el.dataset.drag;ir(),t&&(Nt=!0,setTimeout(()=>Nt=!1,0),a&&((o=W==null?void 0:W.drop)==null||o.call(W,r,a.dataset.drop,a)))}function ir(){var e;C&&(C.el.removeEventListener("pointermove",or),C.el.classList.remove("drag-source"),(e=C.ghost)==null||e.remove(),Ge(".drop-over",G).forEach(t=>t.classList.remove("drop-over")),C=null)}var At=null,jt=-1,$s=()=>Ge(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",G).filter(e=>e.offsetParent!==null);function vs(){if(nr(),E().child.access!=="switch"||!G.querySelector(".scan-zone"))return;jt=-1;let e=()=>{let t=$s();Ge(".scan-on",G).forEach(a=>a.classList.remove("scan-on")),t.length&&(jt=(jt+1)%t.length,t[jt].classList.add("scan-on"))};e(),At=setInterval(e,1800)}function nr(){clearInterval(At),At=null}function Ts(e){if(!At||![" ","Enter"].includes(e.key))return;let t=G.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var na=null;function Ss(e){if(E().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(na),t.classList.add("dwell-on"),na=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function Ms(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(na)}var z=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","take-turns","catch-names","feelings","catch-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","ask-help","ask-more","know-food","know-things"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","calm-breathe","feelings","calm-choose"]},offer:"These games help me notice how big my feelings are, calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","number-track","count-5","patterns","count-10"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","story-retell","in-on-under","spy-clues","know-animals"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","sound-boxes","letters","build-words"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","watch-do","pack-bag","routines"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","spot-diff","remember-plan","star-grid","pairs"]},offer:"These games help me look carefully, listen and check my work."}],P="#2e3a3f";function Ls(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,r])=>`<circle cx="${a}" cy="${r}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var da={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},tt=Object.keys(da);function ca(e,t="happy"){let a=da[t]||da.happy,r=a.eyes||3.6,o=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${P}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${P}" stroke-width="2.5"/>${Ls(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${r}" fill="${P}"/><circle cx="81" cy="58" r="${r}" fill="${P}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${o}${a.extra||""}`}function lr(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var pa=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${P}" stroke-width="2.5" stroke-linejoin="round"/>`,zs=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${P}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${P}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${P}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${P}"/>`;function la(e,t,a="",r){return`${zs(e)}${pa(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${ca(e,r)}${lr(e,t)}${a}`}function je(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${P}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${P}"/></g><circle cx="112" cy="186" r="6" fill="${P}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${P}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${P}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${P}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${P}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${P}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${P}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${P}"/><circle cx="122" cy="187" r="5" fill="${P}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${P}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${P}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${P}"/></g>`;default:return""}}function q(e,t="happy",a=""){let r;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let o=e.extra==="spinner"?"":e.extra==="cane"?je(e).slice(je(e).indexOf("<g fill")):je(e);r=`${la(e,"hold","",t)}${o}`}else e.extra==="wheelchair"?r=`${je(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${P}"/>${pa(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${ca(e,t)}${lr(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?r=la(e,"hold",je(e),t):r=`${la(e,"wave","",t)}${je(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${r}</svg>`}function ha(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',r=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${P}" stroke-width="2"/>`,o=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${P}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${P}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${P}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${P}"/>`,s=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${pa(e)}${r}${o}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${ca(e,t)}${s}</g></svg>`}var at=null,pr=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),be=pr;function rt(){var e;try{at==null||at.pause()}catch{}at=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function F(e,{force:t=!1}={}){let a=E().child;if(!e||!a.voice&&!t)return Promise.resolve();rt();let r=re()[pr(e)];if(r)return new Promise(s=>{let n=new Audio(r);at=n,n.onended=n.onerror=()=>s(),n.play().catch(()=>s())});let o=globalThis.speechSynthesis;return!o||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(s=>{let n=new SpeechSynthesisUtterance(String(e)),l=hr();l&&(n.voice=l),n.lang=(l==null?void 0:l.lang)||"en-GB",n.rate=a.rate||.85,n.pitch=.95,n.volume=.9,n.onend=n.onerror=()=>s();try{o.speak(n)}catch{s()}setTimeout(s,9e3)})}var js=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,Ns=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,As=/natural|neural|enhanced|premium|online|wavenet|siri/i,Is=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function fa(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!Is.test(t.name))}catch{return[]}}function dr(e){let t=0;return js.test(e.name)&&(t+=40),Ns.test(e.name)&&(t-=60),As.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var Ne=null;function hr(e=E().child.voiceName){let t=fa();if(!t.length)return null;if(e){let a=t.find(r=>r.name===e);if(a)return a}return Ne&&t.includes(Ne)||(Ne=[...t].sort((a,r)=>dr(r)-dr(a))[0]),Ne}var fr=()=>{var e;return((e=hr(""))==null?void 0:e.name)||""},It,cr;try{(cr=(It=globalThis.speechSynthesis)==null?void 0:It.addEventListener)==null||cr.call(It,"voiceschanged",()=>Ne=null)}catch{}var ur=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function gr(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],r=new MediaRecorder(t);r.ondataavailable=n=>a.push(n.data);let o=new Promise(n=>r.onstop=n);r.start(),setTimeout(()=>r.stop(),e*1e3),await o,t.getTracks().forEach(n=>n.stop());let s=new Blob(a,{type:r.mimeType||"audio/webm"});return new Promise(n=>{let l=new FileReader;l.onload=()=>n(l.result),l.readAsDataURL(s)})}var pe=null,ot=null;function mr(){if(pe)return pe.state==="suspended"&&pe.resume().catch(()=>{}),pe;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}pe=new e;let t=pe.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,ot=pe.createGain(),ot.gain.value=.9,ot.connect(t).connect(pe.destination),pe.state==="suspended"&&pe.resume().catch(()=>{}),pe}function Cs(){let e=mr();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{Cs(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var ua=()=>!!E().child.sounds;function ue(e,t,a,{type:r="sine",gain:o=.3,dur:s=.5,partials:n=[],sweep:l=0}){let c=e.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(o,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+s),c.connect(ot),[[1,1],...n].forEach(([d,h])=>{let p=e.createOscillator(),f=e.createGain();p.type=r,p.frequency.setValueAtTime(t*d,a),l&&p.frequency.exponentialRampToValueAtTime(Math.max(30,t*d*l),a+s),f.gain.value=h,p.connect(f).connect(c),p.start(a),p.stop(a+s+.05)})}function Os(e,t,{dur:a=.12,gain:r=.25,freq:o=1800}={}){let s=Math.floor(e.sampleRate*a),n=e.createBuffer(1,s,e.sampleRate),l=n.getChannelData(0);for(let p=0;p<s;p++)l[p]=(Math.random()*2-1)*(1-p/s);let c=e.createBufferSource(),d=e.createBiquadFilter(),h=e.createGain();c.buffer=n,d.type="bandpass",d.frequency.value=o,h.gain.value=r,c.connect(d).connect(h).connect(ot),c.start(t)}var Ps={marimba:(e,t,a)=>ue(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>ue(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>ue(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>ue(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>ue(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>ue(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>ue(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>ue(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{ue(e,160,a,{gain:.7,dur:.35,sweep:.35}),Os(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>ue(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function xe(e,t="marimba",a=.09){if(!ua())return;let r=mr();if(r)try{e.forEach((o,s)=>Ps[t](r,o,r.currentTime+.02+s*a))}catch{}}var Ae=[262,294,330,392,440,523,587,659,784,880],R={tap:()=>xe([880],"flute"),right:()=>xe([523,659,784],"marimba",.08),again:()=>xe([392,330],"guitar",.12),token:()=>xe([784,1047],"bell",.08),finish:()=>xe([523,659,784,1047,1319],"marimba",.1),pop:()=>xe([700+Math.random()*500],"flute"),note:(e,t="marimba")=>xe([Ae[(e%Ae.length+Ae.length)%Ae.length]],t),instrument:(e,t)=>xe([t],e)};var Ct=e=>new Promise(t=>setTimeout(t,e)),oe=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function $(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:r=>Math.floor(a()*r),pick:r=>r[Math.floor(a()*r.length)],shuffle(r){let o=[...r];for(let s=o.length-1;s>0;s--){let n=Math.floor(a()*(s+1));[o[s],o[n]]=[o[n],o[s]]}return o}}}var ga=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var br=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},Hs=null,Ot=()=>Hs||(Hs=new Map(br().objects.map(e=>[e.id,e]))),ma=e=>Ot().has(e),u=e=>{var t;return(((t=Ot().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},st=e=>"photo:"+e,it=e=>!!re()[st(e)];function b(e,{photo:t=!1,cls:a=""}={}){let r=t&&re()[st(e)];if(r)return i`<img class="pic photo ${a}" src="${r}" alt="${u(e)}" draggable="false" />`;let o=Ot().get(e);return o?i`<img
    class="pic ${a}"
    src="${o.image}?v=${o.revision||1}"
    alt="${u(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:i`<span class="pic missing ${a}">${u(e)}</span>`}function wr(e){let t=Ot().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function xr(e,t=40){let a=e.trim().toLowerCase();return a?br().objects.filter(r=>{var o;return r.label.toLowerCase().includes(a)||((o=r.aliases)==null?void 0:o.some(s=>s.toLowerCase().includes(a)))}).slice(0,t).map(r=>r.id):[]}var Es=(e,t)=>e.trials.reduce((a,r)=>r.g===t&&r.t>a?r.t:a,0);function ba(e){let t=e.goals.filter(a=>a.on&&H(a.id));return t.length||(t=Xe.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>Q(H(a.id),a,e.child).length>0),t.map(a=>({e:a,last:Es(e,a.id)})).sort((a,r)=>a.last-r.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function yr(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:ba(e).map((a,r)=>({goalId:a.id,trials:H(a.id).trials,done:0,bag:[],seed:t+r*101}))}}function wa(e,t,a=Date.now()){let r=t.filter(s=>{let n=H(s),l=e.goals.find(c=>c.id===s);return n&&Q(n,l,e.child).length>0}),o=r.length?r:Xe.slice(0,2);return{seed:a,index:0,reward:null,activities:o.map((s,n)=>({goalId:s,trials:H(s).trials,done:0,bag:[],seed:a+n*101}))}}function kr(e,t=Date.now()){let a=H(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function T(e,t,a,r,o,s=[]){let n=Q(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(m=>n.includes(m)),c=n.filter(m=>!l.includes(m)),d=$(o+r*7),h=m=>e.trials.filter(x=>x.g===a.id&&x.x===m).length,p=r%3===2&&l.length?l:c.length?c:n;return d.shuffle(p.filter(m=>!s.includes(m))).sort((m,x)=>h(m)-h(x))[0]??d.pick(n)}var V="#2e3a3f",Pt="#c98f5e";function J({holding:e="",mood:t="happy",arms:a,legs:r,behind:o="",wear:s=""}={}){let n="#c98f5e",l="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${V}" opacity=".12"/>${o}<circle cx="40" cy="30" r="15" fill="${n}" stroke="${V}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${n}" stroke="${V}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${l}"/><circle cx="100" cy="30" r="7" fill="${l}"/>${r??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${V}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${V}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${V}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${V}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${n}" stroke="${V}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${l}"/><circle cx="58" cy="54" r="4" fill="${V}"/><circle cx="82" cy="54" r="4" fill="${V}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${V}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${V}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${V}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${V}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${V}" stroke-width="2.5" stroke-linecap="round"/>`}${s}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${n}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var Ht=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${V}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,$r=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${V}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${V}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${V}" stroke-width="3"/></svg>`,vr=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${V}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${V}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,Tr='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',xa=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],Sr=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${V}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${V}" stroke-width="2"/></svg>`,Ie=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,O=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,y={find:O('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:O('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:O('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:O('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:O('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:O('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:O('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:O('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:O('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:O('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:O('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:O('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:O('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:O('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:O('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:O('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:O('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:O('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:O('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:O('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:O('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:O('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:O('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:O('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:O('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:O('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:O('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:O('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:O('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:O('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:O('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:O('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:O('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:O('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var Mr={id:"find",icon:y.find,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag),l=$(o+r*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(r>1&&!t.child.calm?1:0)),d=l.shuffle(Q(e,a,t.child).filter(h=>h!==n)).slice(0,c-1);return{target:n,items:l.shuffle([n,...d]),letter:e.variant==="letter",photoTurn:r%2===1,last:r>=(s.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?"Everything is in the basket. Take the basket to the till to pay.":e.letter?`Find the letter ${e.target}. ${e.target}, like ${Lt[e.target]}.`:`Can you find the ${u(e.target)}?`,model:e=>e.phase==="pay"?"Move the basket to the till.":e.letter?`Here is the letter ${e.target}.`:`Here is the ${u(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let r=s=>e.letter?i`<span class="letter-card">${s}</span>`:b(s,{photo:e.photoTurn}),o=e.letter?i`<b class="bubble-letter">${e.target}</b>`:t.level>=3?b(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return i`<div class="shop">
      <div class="shop-shelf">
        ${g(Sr)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((s,n)=>i`<div class="shop-row row-${n}">
              ${s.map(l=>i`<button
                    class="thing ${t.wrongId===l?"nope":""} ${e.phase==="pay"&&l===e.target?"bought":""}"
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
          ${e.phase==="pay"?i`<span class="speech-word">Time to pay!</span>`:i`${e.letter?"Letter":i`<span class="speech-word">${u(e.target)}</span>`} ${o}`}
        </div>
        <div class="teddy-wrap">${g(J())}</div>
        ${e.phase==="pay"?i`<button class="till" data-act="pay" data-drop="till" aria-label="The till: pay here">
              ${b("cash-register")}<b>Till</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?g('data-drag="basket"'):""}
          aria-label="Teddy's basket: ${a.bag.length} things"
        >
          ${g(Ht)}
          <div class="basket-items">
            ${a.bag.map(s=>i`<span class="in-basket"
                  >${e.letter?i`<span class="letter-card small">${s}</span>`:b(s)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,r){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${u(a)}. Find the ${u(e.target)}.`,"wrong"):(r.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?`Yes! The letter ${e.target}. That is everything!`:`Yes! The ${u(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,r){if(e.phase==="pay")return e.phase="paid",t.sayNow=`Beep! Teddy pays for ${r.bag.length} things.`,"right"}},drop(e,t,a,r,o){return a==="basket"?r==="till"?this.act.pay(e,t,null,o):void 0:r==="basket"?this.act.pick(e,t,a,o):void 0},praise:e=>e.phase==="paid"?"Shopping done! Teddy says thank you for helping.":e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${u(e.target)} goes in the basket.`};var Bs={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},Lr=(e,t)=>{var a;return Bs[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},zr={id:"sort",icon:y.sort,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=Q(e,a,t.child);s.pair||(s.pair=n[Math.floor(o/101)%n.length]||"food|toys");let[l,c]=s.pair.split("|"),d=$(o+r*17),h=r%2?c:l,p=s.bins?Object.values(s.bins).flat():[],f=d.pick(e.groups[h].members.filter(m=>!p.includes(m)));return s.bins||(s.bins={[l]:[],[c]:[]}),{groups:[l,c],item:f,answer:h,answerName:Lr(e,h),target:s.pair}},say:e=>`Where does the ${u(e.item)} go?`,model:e=>`The ${u(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,r){return i`<div class="sort">
      <div class="sort-item">
        <button
          class="thing big ${t.wrongId?"nope":""}"
          data-drag="item"
          data-act="hear"
          aria-label="${u(e.item)}: tap a home for it"
        >
          ${b(e.item)}
        </button>
        <span class="thing-name">${u(e.item)}</span>
      </div>
      <div class="sort-homes">
        ${e.groups.map(o=>{let s=r.groups[o];return i`<button
            class="home"
            data-act="bin"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="Put it with ${s.name}"
          >
            <span class="home-pic">${b(s.home)}</span><b>${s.name}</b>
            <span class="home-items"
              >${(a.bins[o]||[]).map(n=>i`<span class="in-home">${b(n)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,r,o){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${u(e.item)} does not go with the ${Lr(o,a)}. Where does it go?`,"wrong"):(r.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,r,o,s){return this.act.bin(e,t,r,o,s)},praise:e=>`Yes! The ${u(e.item)} goes with the ${e.answerName}.`};var Ws=["First","Next","Then","Last"],jr=(e,t)=>e===0?"First":e===t-1?"Last":Ws[e]||"Then",Nr={id:"sequence",icon:y.sequence,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*23),c=e.routines[n]||Object.values(e.routines)[0],d=c.steps,h=d.map((p,f)=>f);for(let p=0;p<6&&h.every((f,m)=>f===m);p++)h=l.shuffle(h);return{target:n,name:c.name||"",steps:d,order:h,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${jr(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return i`<div class="seq">
      ${e.name?i`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([r,o],s)=>{let n=e.placed.includes(s),l=s===e.placed.length;return i`<li
            class="slot ${n?"filled":""} ${l?"next":""}"
            ${l?i`data-drop="slot"`:""}
          >
            <span class="slot-word">${jr(s,a)}</span>
            ${n?i`${b(r)}<span class="card-words">${o}</span>`:i`<span class="slot-empty" aria-hidden="true">?</span>`}
          </li>`})}
      </ol>
      <div class="seq-cards">
        ${e.order.filter(r=>!e.placed.includes(r)).map(r=>i`<button
                class="seq-card ${t.wrongId===String(r)?"nope":""}"
                data-act="card"
                data-arg="${r}"
                data-drag="${r}"
                aria-label="${e.steps[r][1]}"
              >
                ${b(e.steps[r][0])}<span class="card-words">${e.steps[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let r=Number(a);return r!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[r][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(r),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var Ar={id:"build",icon:y.build,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*29),c=[...n],d=t.child.calm?[]:l.shuffle(t.child.taught.filter(p=>!c.includes(p)&&he.includes(p))).slice(0,1),h=l.shuffle([...c.map((p,f)=>({l:p,i:f})),...d.map(p=>({l:p,i:-1}))]).map((p,f)=>({...p,k:f}));return{target:n,letters:c,tiles:h,placed:[],spoken:Q(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return i`<div class="build">
      <div class="build-pic">${b(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,r)=>{let o=r<e.placed.length,s=r===e.placed.length;return i`<span
            class="lslot ${o?"filled":""} ${s?"next":""}"
            ${s?i`data-drop="slot"`:""}
            >${o?a:t.level>=3&&s?i`<i class="hint">${a}</i>`:""}</span
          >`})}
      </div>
      <div class="build-tiles">
        ${e.tiles.map(a=>e.placed.includes(a.k)?i`<span class="tile used" aria-hidden="true"></span>`:i`<button
                class="tile ${t.wrongId===String(a.k)?"nope":""}"
                data-act="tile"
                data-arg="${a.k}"
                data-drag="${a.k}"
                aria-label="Letter ${a.l}"
              >
                ${a.l}
              </button>`)}
      </div>
    </div>`},act:{tile(e,t,a){let r=e.tiles[Number(a)];if(r)return r.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${r.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(r.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,r){return r==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var le={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Rs='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Qs=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],Ir={id:"place",icon:y.place,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o),l=$(o+r*31),c=Q(e,a,t.child).filter(d=>le[d]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),s.toys||(s.toys=l.shuffle(Qs)),{target:n,spots:c,toy:s.toys[r%s.toys.length],at:null}},say:e=>`Put the ${u(e.toy)} ${le[e.target].words}.`,model:e=>`${le[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=i`<span class="toy-pic">${b(e.toy)}</span>`;return i`<div class="place">
      <div class="place-scene">
        ${g(vr)}
        ${e.at?i`<span
              class="placed"
              style="left:${le[e.at].toy[0]-le[e.at].toy[2]/2}%;bottom:${100-le[e.at].toy[1]}%;width:${le[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${g(Rs)}
        ${e.spots.map(r=>{let[o,s,n,l]=le[r].box;return i`<button
            class="spot spot-${r} ${t.wrongId===r?"nope":""}"
            style="left:${o}%;top:${s}%;width:${n}%;height:${l}%"
            data-act="spot"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="${le[r].words}"
          ></button>`})}
      </div>
      ${e.at?"":i`<div class="place-toy">
            <button
              class="thing big"
              data-drag="toy"
              data-act="hear"
              aria-label="${u(e.toy)}: tap where it goes"
            >
              ${a}
            </button>
          </div>`}
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${le[a].words}. Put the ${u(e.toy)} ${le[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.spot(e,t,r)},praise:e=>`Yes! The ${u(e.toy)} is ${le[e.target].words}.`};var Cr={id:"spy",icon:y.spy,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*37),c=t.child.calm?3:5,d=l.shuffle([n,...l.shuffle(Q(e,a,t.child).filter(p=>p!==n&&e.clues[p])).slice(0,c-1)]),h=l.shuffle(xa.map((p,f)=>f)).slice(0,d.length);return{target:n,clue:e.clues[n]||"is here",things:d.map((p,f)=>({id:p,spot:xa[h[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${u(e.target)}. The ${u(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return i`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?i`<span class="clue-pic">${b(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${g(Tr)}
        ${e.things.map(({id:a,spot:r})=>{let o=r.w*1.3/600*100;return i`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${r.x/600*100-o/2}%;bottom:${100-r.y/380*100}%;width:${o}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${u(a)}"
          >
            ${b(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${u(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,r){return r==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${u(e.target)} is something that ${e.clue}.`};var nt=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',U={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}},Oe={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"},ye={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}},qs=e=>`${u(e)}s`,Hr={id:"ask",icon:y.ask,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=t.child.calm,l=Q(e,a,t.child),c=$(o+r*41);if(e.variant==="more"){let m=l.filter(L=>ye[L]),x=m.length?m:Object.keys(ye);return{more:!0,target:x[(Math.floor(o/7)+r)%x.length],phase:"ask",count:0,need:n?3:5,strip:[]}}s.played||(s.played=[]);let d=l.filter(m=>U[m]),h=d.filter(m=>!s.played.includes(m)),p=n?Math.min(2,e.choices):e.choices,f=c.shuffle(h.length>=2?h:d).slice(0,p);return{more:!1,target:null,things:f,strip:[],phase:"ask",mixup:r===1&&!n&&f.length>1,room:[...s.played],last:r>=(s.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?ye[e.target].end:e.count?`Teddy stopped. Ask for more ${qs(e.target)}!`:ye[e.target].start:e.phase==="check"?`Teddy gave you the ${u(e.given)}. Is that what you wanted?`:e.phase==="play"?U[e.target].go:"Which toy do you want to play with? Ask Teddy with the board."},model(e){return e.more?e.phase==="end"?`${ye[e.target].endTap}.`:"More. I want more.":e.phase==="check"?`If you wanted the ${u(e.asked)}, tap “No”.`:e.phase==="play"?U[e.target].taps?`Tap the ${u(e.target)}.`:`Move the ${u(e.target)} to the ${Oe[U[e.target].spot]}.`:`I want … ${u(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?U[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${U[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?Us(e):Ds(e,t)},act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(r=>r.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},speak(e,t){var n;if(e.phase!=="ask")return;let a=e.strip.some(l=>l.core),r=(n=e.strip.find(l=>!l.core))==null?void 0:n.id,o=[a?e.more?"more":"I want":"",r?u(r):""].filter(Boolean).join(" "),s=o?`${o[0].toUpperCase()}${o.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${s} ${ye[e.target].end}`):t.sayNow=`${s} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&r?(e.asked=r,e.mixup?(e.given=e.things.find(l=>l!==r),e.phase="check",t.sayNow=`${s} Teddy gives you … the ${u(e.given)}?`,"step"):ya(e,t,r,`${s} Here you are!`)):(t.sayNow=a?`${s} … What do you want?`:`${s} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,ya(e,t,e.asked,`No, I want the ${u(e.asked)}. Oops! Sorry, here is the ${u(e.asked)}.`)},yes(e,t){if(e.phase==="check")return ya(e,t,e.given,`Yes, the ${u(e.given)} is fine too. Here you are!`)},hold(e,t){if(!(e.phase!=="play"||U[e.target].taps))return e.held=!0,t.sayNow=`Now tap the ${Oe[U[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let r=U[e.target].spot;if(r)return a!==r?(t.sayNow=`The ${u(e.target)} goes to the ${Oe[r]}.`,"miss"):(e.phase="done",t.sayNow=U[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!U[e.target].taps))return e.beats++,e.beats>=U[e.target].taps?(e.phase="done",t.sayNow=U[e.target].done,"right"):(t.sayNow="Boom!","step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=ye[e.target].done,"right"}},drop(e,t,a,r){if(r==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&r!=="strip")return this.act.playAt(e,t,r)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?"You told Teddy “No” and asked again. That fixed it!":`You asked for the ${u(e.target)}, and you played with it.`;return e.last?`${t} Look at your playroom!`:t}};function ya(e,t,a,r){return e.target=a,e.phase="play",t.sayNow=`${r} ${U[a].go}`,"step"}function Or(e,t,a){let r=e.phase==="play"&&U[e.target].spot===t,o=i`${t==="teddy"?i`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${g(J())}</span>`:b(t)}${a.map(s=>i`<span class="room-toy ${s===e.target?"new":""} at-${t}">${b(s)}</span>`)}`;return r?i`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${Oe[t]}"
      >
        ${o}
      </button>`:i`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${Oe[t]}"
        >${o}</span
      >`}function Ds(e,t){let a=e.phase==="done",r=[...e.room,...a?[e.target]:[]],o=new Set(r.map(l=>U[l].spot).filter(Boolean));e.phase==="play"&&U[e.target].spot&&o.add(U[e.target].spot),o.delete("teddy");let s=r.filter(l=>U[l].taps),n=e.things.filter(l=>l!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return i`<div class="ask want">
    <div class="ask-room" aria-label="Playroom">
      <div class="ask-shelf" role="img" aria-label="Teddy’s shelf: ${n.map(u).join(", ")}">
        ${n.map(l=>i`<span class="shelf-toy">${b(l)}</span>`)}
      </div>
      <div class="ask-floor">
        ${Or(e,"teddy",r.filter(l=>U[l].spot==="teddy"))}
        ${[...o].map(l=>Or(e,l,r.filter(c=>U[c].spot===l)))}
        ${s.length?i`<span class="room-spot spot-drum">${b("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${Ys(e,t)}</div>
  </div>`}function Ys(e,t){if(e.phase==="check")return i`<div class="ask-given">
        <span class="given-toy" aria-label="Teddy gave you the ${u(e.given)}">${b(e.given)}</span>
        <p>Teddy gave you the <b>${u(e.given)}</b>. You asked for the <b>${u(e.asked)}</b>.</p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${g(nt("no"))}<b>No, I want ${u(e.asked)}</b>
        </button>
        <button class="aac core yes" data-act="yes">${g(nt("yes"))}<b>Yes, that is fine</b></button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=U[e.target];return i`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?i`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="Tap the drum"
              >
                ${b(e.target)}
              </button>
              <span class="beats" aria-label="${e.beats} of ${a.taps}">
                ${Array.from({length:a.taps},(r,o)=>i`<span class="${o<e.beats?"on":""}"></span>`)}
              </span>`:i`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="hold"
              data-drag="${e.target}"
              aria-label="${u(e.target)}: pick it up, then tap the ${Oe[a.spot]}"
            >
              ${b(e.target)}
            </button>`}
    </div>`}return i`${Er(e,"I want")}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">${g(nt("want"))}<b>I want</b></button>
      ${e.things.map(a=>i`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${b(a)}<b>${u(a)}</b>
          </button>`)}
    </div>`}function Er(e,t){return i`<div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
    ${e.strip.length?e.strip.map(a=>i`<span class="strip-card ${a.core?"core":""}"
              >${a.core?g(nt(e.more?"more":"want")):b(a.id)}<b
                >${a.core?t:u(a.id)}</b
              ></span
            >`):i`<span class="strip-empty">Tap the cards to make a sentence</span>`}
    <button
      class="speak"
      data-act="speak"
      aria-label="Speak the sentence"
      ${e.strip.length?"":"disabled"}
    >
      🔊
    </button>
    ${e.strip.length?i`<button class="clear" data-act="clear" aria-label="Clear the sentence">✕</button>`:""}
  </div>`}var Ce=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],Vs=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],Fs=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function Pr(e,t){if(t==="tower")return i`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(r,o)=>i`<span class="blk" style="--i:${o};--c:${Ce[o%Ce.length]}"></span>`)}</span
    >`;if(t==="bunch"){let r=Vs.slice(0,e.count);return g(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true">${r.map(([o,s])=>`<path d="M${o} ${s+22}Q${(o+40)/2+6} ${(s+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}${r.map(([o,s],n)=>`<g class="bln" style="--i:${n}"><ellipse cx="${o}" cy="${s}" rx="16" ry="20" fill="${Ce[n%Ce.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o-3} ${s+20}L${o} ${s+25}L${o+3} ${s+20}Z" fill="${Ce[n%Ce.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${o-6}" cy="${s-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=Fs.slice(0,e.count);return g(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([r,o])=>`<g><circle cx="${r}" cy="${o}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${r} ${o-11}L${r+1} ${o-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${r+1} ${o-15}Q${r+7} ${o-19} ${r+9} ${o-14}Q${r+4} ${o-12} ${r+1} ${o-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function Us(e){let t=ye[e.target],a=e.phase==="end",r=e.phase==="done",o=i`<span class="more-teddy"
      ><span class="teddy-wrap">${g(J())}</span>${t.kind==="bunch"?Pr(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":Pr(e,t.kind)}`;return i`<div class="ask more k-${t.kind} ${r?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${e.count} of ${e.need}"><b>${e.count}</b> of ${e.need}</span>
      ${a?i`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${o}
          </button>`:i`<div class="more-play">${o}</div>`}
    </div>
    <div class="ask-board">
      ${a||r?i`<p class="hand-label">${r?t.done:t.end}</p>`:i`${Er(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${g(nt("more"))}<b>more</b>
              </button>
            </div>`}
    </div>
  </div>`}var lt={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}},Br=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]],Gs=["happy","ok","upset","upset"],Zs='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',ka=3,_s=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,Ks=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,Wr={id:"calm",icon:y.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[r,o]=Br[(a+t)%Br.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:r,worry:o}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?"Breathe slowly with Teddy: tap the breath bubble.":e.picked?`Give the ${u(e.picked)} to Teddy.`:`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.given?"In … and out. Tap the bubble for each slow breath.":e.picked?`Move the ${u(e.picked)} to Teddy.`:"Choose any one. What helps you?":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Xs(e,t);let a=e.phase==="out";return i`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${ka} breaths">
        ${Array.from({length:ka},(r,o)=>i`<span class="dot ${o<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${g(_s(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${g(Ks(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=ka?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!lt[a]))return e.picked=a,e.held=!0,t.sayNow=`The ${u(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=`${lt[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?"In … and out. A bit calmer.":"In … and out. Nearly calm.","step"):"right"}},drop(e,t,a,r){if(!(!e.choose||r!=="teddy")&&lt[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`Teddy is calm again. The ${u(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:"Three slow breaths. Well done."};function Xs(e,t){let a=e.given?lt[e.picked]:null,r=i`<div class="calm-meter" role="img" aria-label="Teddy’s feelings: ${e.level} of 3">
    ${[3,2,1].map(s=>i`<span class="${s<=e.level?`on l${s}`:""}"></span>`)}
    <b>${e.level>=3?"Big":e.level===2?"Smaller":e.level===1?"Small":"Calm"}</b>
  </div>`,o=i`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${g(J({mood:Gs[e.level],holding:(a==null?void 0:a.at)==="wrap"?Zs:""}))}
    ${a&&a.at!=="wrap"?i`<span class="calm-used">${b(e.picked)}</span>`:""}
  </span>`;return i`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${b(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?o:i`<button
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
    ${e.given?i`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>Slow breath</b>
          </button>
          <p>${a.use}</p>
        </div>`:i`<div class="calm-grid">
          ${Object.keys(lt).map(s=>i`<button
                class="calm-card ${e.picked===s?"chosen":""}"
                data-act="calm"
                data-arg="${s}"
                data-drag="${s}"
              >
                ${b(s)}<b>${u(s)}</b>
              </button>`)}
        </div>`}
  </div>`}var K="#2e3a3f",de=(e,t,a,r,o="")=>`<image class="${o}" href="${wr(e)}" x="${t}" y="${a}" width="${r}" height="${r}"/>`,Et=(e,t)=>e==="r"?t:-t;function Pe(e,t){let[a,r]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],o=r+Et(e,t)*Math.PI/180;return[a+34.5*Math.cos(o),104+34.5*Math.sin(o)]}function S(e,t=0,{hold:a="",motion:r="",sleeve:o="",size:s=38,from:n=0}={}){let[l,c,d]=e==="r"?[100,116,106]:[40,24,34],h=Et(e,t),p=a&&!a.startsWith("<")?de(a,d-s/2,138-s/2,s,"t-held"):a,f=p?`<g class="t-hold" style="transform-origin:${d}px 138px">${p}</g>`:"";return`<g class="t-arm t-arm-${e} ${h?r:""}" style="--rot:${h}deg;--back:${-h}deg;--from:${Et(e,n)}deg;--from-back:${-Et(e,n)}deg"><path d="M${l} 104Q${c} 122 ${d} 138" fill="none" stroke="${o||Pt}" stroke-width="13" stroke-linecap="round"/>${o?`<circle cx="${d}" cy="138" r="6.5" fill="${Pt}"/>`:""}${f}</g>`}function He({lift:e=0,close:t=0}={}){let a=(r,o,s)=>`<g class="t-leg ${o}" style="--rot:${s}deg;transform-origin:${r+9}px 152px"><rect x="${r}" y="150" width="18" height="40" rx="8" fill="${Pt}" stroke="${K}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function ge({arms:e,legs:t,wear:a="",behind:r="",holding:o="",back:s="",front:n="",cls:l="",box:c="-10 -14 250 214"}){let d=J({arms:e,legs:t,wear:a,behind:r,holding:o}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${l}" viewBox="${c}" aria-hidden="true">${s}<g class="actor-bear">${d}</g>${n}</svg>`}var Js={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","The ducks swim away. Quack!"],egg:["bowl","Crack, crack! Teddy makes pancakes."]},$a=e=>Js[e]||["eat","Munch, munch! Teddy eats them one by one."],Rr=(e,t)=>`${e} ${u(t)}${e===1||u(t).endsWith("s")?"":"s"}`,ei=e=>i`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>i`<i></i>`)}</span>`,Qr={id:"count",icon:y.count,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*43),c=Math.max(1,Math.min(10,Number(n)||3));return{target:n,n:c,thing:l.pick(e.things),pile:Math.min(12,Math.max(3,c+2+l.int(2))),moved:[]}},say:e=>`Teddy wants ${Rr(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.n?`One more. Count with me: ${e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.n?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.n?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,r)=>r).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?ti(e):i`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${g(J())}</div>
        <div class="speech count-speech">
          <b class="count-num">${e.n}</b> ${b(e.thing,{cls:"speech-thing"})}
          ${t.level>=3?ei(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,r)=>e.moved.includes(r)?i`<span class="pile-gap" aria-hidden="true"></span>`:i`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${r}"
                  data-drag="${r}"
                  aria-label="${u(e.thing)}: put on the plate"
                >
                  ${b(e.thing)}
                </button>`)}
        </div>
        <div class="plate-wrap">
          <div
            class="plate ${t.wrongId?"nope":""}"
            data-drop="plate"
            role="group"
            aria-label="Teddy’s plate: ${e.moved.length}"
          >
            ${e.moved.map((a,r)=>i`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${u(e.thing)} ${r+1}: take it back"
                >
                  ${b(e.thing)}<span class="count-tag">${r+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let r=Number(a);if(!(e.moved.includes(r)||r>=e.pile))return e.moved.push(r),t.sayNow=String(e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(r=>r!==Number(a)),t.sayNow=String(e.moved.length),"step"},done(e,t){return e.moved.length===e.n?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=`That is ${e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,r){return r==="plate"?this.act.give(e,t,a):void 0},linger:e=>300*e.n,praise:e=>`${Array.from({length:e.n},(t,a)=>a+1).join(", ")}. Yes! ${Rr(e.n,e.thing)}. ${$a(e.thing)[1]}`};function ti(e){let[t]=$a(e.thing),a=Array.from({length:e.n},(o,s)=>s),r=g(ge({arms:t==="eat"?S("l")+S("r",152,{hold:e.thing,motion:"rub",size:30}):S("l",-36)+S("r",-36),box:"-10 -14 160 214"}));return i`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${r}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${$a(e.thing)[1]}">
      ${t==="bowl"?i`<span class="use-bowl">${b("bowl")}</span>`:""}
      ${a.map(o=>i`<span class="use-thing" style="--k:${o}">${b(e.thing)}</span>`)}
      ${t==="bowl"?i`<span class="use-made">${b("pancake")}</span>`:""}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var qr={id:"pairs",icon:y.pairs,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*47),c=Math.max(2,Math.min(8,Number(n)||3)),d=l.shuffle(e.pool).slice(0,c);return{target:n,cards:l.shuffle([...d,...d]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${u(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((r,o)=>o!==t&&r===e.cards[t]):e.cards.findIndex((r,o)=>!e.matched.includes(o)&&!e.open.includes(o))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return i`<div class="pairs" style="--cols:${t}">
      ${e.cards.map((a,r)=>{let o=e.open.includes(r)||e.matched.includes(r);return i`<button
          class="pair-card ${o?"up":""} ${e.matched.includes(r)?"matched":""}"
          data-act="flip"
          data-arg="${r}"
          aria-label="${o?u(a):"Card "+(r+1)+", face down"}"
          ${e.matched.includes(r)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${b(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let r=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(r)||e.open.includes(r))return"step";e.open.push(r);let o=e.cards[r];if(e.open.length===1)return t.sayNow=u(o),"step";let[s,n]=e.open;return e.cards[s]===e.cards[n]?(e.matched.push(s,n),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${u(o)}. A pair!`,"step")):(t.sayNow=`${u(o)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var Yr={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function Dr(e){let t=Yr[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Vr={id:"pattern",icon:y.pattern,make({goal:e,state:t,entry:a,round:r,seed:o}){let s=T(t,a,e,r,o),n=$(o+r*53),l=n.shuffle(Object.keys(Yr)),c=[...new Set(s)],d=[...s].map(x=>l[c.indexOf(x)]),h=d.length===2?8:9,p=Array.from({length:h},(x,k)=>d[k%d.length]),f=[...new Set(d)],m=n.shuffle(t.child.calm?f:[...f,l.find(x=>!f.includes(x))]);return{target:s,beads:p,shown:h-2,options:m}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return i`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,r)=>i`<span
              class="string-bead ${r>=e.shown?"empty":""} ${r===e.shown?"next":""} ${r===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${r===e.shown?i`data-drop="string"`:""}
              aria-label="${r<e.shown?a:"empty"}"
            >
              ${r<e.shown?g(Dr(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>i`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(Dr(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,r){return r==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var Fr={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},Ee={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}},dt=(e,t)=>e.replaceAll("{n}",t.friend.name);function Ur(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var Gr={id:"feel",icon:y.feel,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*59),c=l.pick(z),[d,h]=l.pick(Fr[n]||Fr.happy),p=Q(e,a,t.child).filter(k=>tt.includes(k)),f=(p.length>=3?p:tt).filter(k=>k!==n),m=l.shuffle([n,...l.shuffle(f).slice(0,t.child.calm?1:2)]),x=l.shuffle(["good","bad"]);return{target:n,friend:c,prop:d,story:h.replace("{n}",c.name),choices:m,kind:x,answered:!1}},say:e=>e.answered?`${e.friend.name} feels ${e.target}. What could you do? Give ${e.friend.name} a kind card.`:`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?`Kind: ${dt(Ee[e.target].good[1],e).toLowerCase()}.`:`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return i`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${g(q(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${b(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?i`<p class="feel-question">
              <span class="feel-named">${g(Ur(e.target))}</span> ${e.friend.name} feels
              <b>${e.target}</b>. What could you do?
            </p>
            <div class="feel-kinds" role="group" aria-label="What could you do?">
              ${e.kind.map(a=>{let[r,o]=Ee[e.target][a];return i`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${r}</span><b>${dt(o,e)}</b>
                </button>`})}
            </div>`:i`<p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
            <div class="feel-choices">
              ${e.choices.map(a=>i`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${g(Ur(a))}<b>${a}</b>
                  </button>`)}
            </div>`}
      ${e.helped?i`<p class="feel-help" role="status">${dt(Ee[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=`Yes, ${e.friend.name} feels ${e.target}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!Ee[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=`${dt(Ee[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,r){if(r==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>`${dt(Ee[e.target].good[2],e)} You were a good friend.`};var Be={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},Zr={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},_r='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',ee=e=>{var t;return((t=z.find(a=>a.id===e))==null?void 0:t.name)||e},Kr={id:"catch",icon:y.catch,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*61),c=t.child.calm?l.shuffle([n,...l.shuffle(z.map(f=>f.id).filter(f=>f!==n)).slice(0,3)]):z.map(f=>f.id),d=e.variant==="clue",h=d||t.child.calm?2:3,p=[n];for(;p.length<h;){let f=l.pick(c.filter(m=>m!==p.at(-1)&&!p.includes(m)));p.push(f)}return{target:n,clue:d,friends:c,chain:p,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?`${ee(e.caught)} has the ball!`:va(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return`Here is ${ee(t)}. ${e.clue?ee(t)+" "+Be[t].replace("who ","")+".":""}`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,r=e.friends.indexOf(e.caught),o=e.friends.indexOf(e.from),s=e.chain[e.k],n=e.k>=e.chain.length;return i`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${n?i`<b>${ee(e.caught)}</b> has the ball!`:e.clue?i`${e.caught?i`<b>${ee(e.caught)}</b> has it. `:""}Throw to the friend
                <b>${Be[s]}</b>.`:i`${e.caught?i`<b>${ee(e.caught)}</b> has it. `:""}Throw to <b>${ee(s)}</b>.`}
        <span class="catch-dots" aria-label="${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches"
          >${e.chain.map((l,c)=>i`<i class="${c<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((l,c)=>{let d=z.find(h=>h.id===l);return i`<button
            class="ring-kid ${t.wrongId===l?"nope":""} ${e.caught===l?"caught":""}"
            style="--i:${c}"
            data-act="throw"
            data-arg="${l}"
            data-drop="${l}"
            aria-label="${d.name}"
          >
            ${g(q(d,"happy",e.caught===l?"hold":""))}<span class="kid-name">${d.name}</span>
          </button>`})}
        ${e.caught?i`<button
              class="catch-ball flown ${o>=0?"pass":""} ${n?"":"held"}"
              style="--i:${r};--f:${o}"
              ${n?"disabled":i`data-drag="ball" data-act="hear"`}
              aria-label="${ee(e.caught)} has the ball"
            >
              ${g(_r)}
            </button>`:i`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${g(_r)}
            </button>`}
      </div>
      ${e.caught?i`<p class="feel-help" role="status">${Zr[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let r=e.chain[e.k];if(!(!r||!a||a==="ball"))return a===e.caught?(t.sayNow=`${ee(a)} has the ball now. ${va(e,r)}`,"say"):a!==r?(t.wrongId=a,t.wrongSay=e.clue?`That is ${ee(a)}. Find the friend ${Be[r]}.`:`That is ${ee(a)}. Where is ${ee(r)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=`${ee(a)} caught it! ${va(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,r){return this.act.throw(e,t,r)},praise:e=>`${ee(e.caught)} caught it! ${Zr[e.caught]}`};function va(e,t){return e.clue?`Throw the ball to the friend ${Be[t]}.`:`Throw the ball to ${ee(t)}.`}var Sa={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Xr={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var ai=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],Ta=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Xr[e]}" fill="${Sa[t][0]}" stroke="${Sa[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,ve=(e,t)=>`${e} ${t==="circle"?"ball":t}`,Jr={id:"hunt",icon:y.hunt,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o),l=$(o+r*43),c=Number(n)||12;t.child.calm&&(c=Math.min(c,9));let d=c<=9?3:4,h=Math.max(2,Math.round(c/3));s.look||(s.look=l.shuffle(ai));let[p,f]=s.look[r%s.look.length],m=Object.keys(Sa).filter(j=>j!==p),x=Object.keys(Xr).filter(j=>j!==f),k=[];for(let j=0;k.length<c-h;j++)k.push(j%2?{shape:f,colour:l.pick(m)}:{shape:l.pick(x),colour:j%4?p:l.pick(m)});let L=l.shuffle([...Array.from({length:h},()=>({shape:f,colour:p,hit:!0})),...k]).map((j,ke)=>({...j,i:ke,found:!1}));return{target:String(c),size:c,cols:d,colour:p,shape:f,items:L,want:h,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${ve(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${ve(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(r=>r.found).length;return i`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${g(Ta(e.shape,e.colour))}</span>
        <span>Find every <b>${ve(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((r,o)=>{let s=Math.floor(o/e.cols);return i`<button
            class="hunt-item ${r.found?"found":""} ${t.wrongId===String(r.i)?"nope":""} ${e.check===s?"checking":""}"
            data-act="pick"
            data-arg="${r.i}"
            ${r.found?"":i`data-drag="${r.i}"`}
            aria-label="${ve(r.colour,r.shape)}${r.found?", found":""}"
          >
            ${g(Ta(r.shape,r.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(r=>r.found).map(r=>i`<span class="jar-item">${g(Ta(r.shape,r.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let r=e.items[Number(a)];if(!(!r||r.found)){if(!r.hit)return t.wrongId=a,t.wrongSay=`That is a ${ve(r.colour,r.shape)}. We are looking for ${ve(e.colour,e.shape)}s.`,"wrong";if(r.found=!0,e.check!==null){let o=e.items.findIndex(s=>s.hit&&!s.found);e.check=o<0?null:Math.floor(o/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(r=>r.hit&&!r.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,r){return r==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${ve(e.colour,e.shape)}s, and you checked. Great looking!`};var ri=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],Te={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},ct=e=>`${Te[e.place].verb} the ${u(e.thing)} ${Te[e.place].words}`,Ma=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),eo={id:"follow",icon:y.follow,make({goal:e,state:t,entry:a,round:r,seed:o}){let s=T(t,a,e,r,o),n=$(o+r*47),l=Math.max(1,Math.min(3,Number(s)||2)),c=n.shuffle(ri).slice(0,l+(t.child.calm?1:2)),d=c.slice(0,l).map(h=>({thing:h,place:n.pick(Object.keys(Te))}));for(let h=1;h<d.length;h++)d[h].place===d[h-1].place&&(d[h].place=n.pick(Object.keys(Te).filter(p=>p!==d[h-1].place)));return{target:String(l),steps:d,mat:n.shuffle(c),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${Ma(e.steps.map(ct))}. What’s next?`:`Listen. Teddy says: ${Ma(e.steps.map(ct))}.`,model:e=>{let t=e.steps[e.done];return t?`${ct(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=r=>r.map(o=>i`<span class="in-it">${b(o)}</span>`);return i`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?i`<ol class="follow-steps">
              ${e.steps.map((r,o)=>i`<li class="${o<e.done?"did":o===e.done?"now":""}">
                    ${b(r.thing)}<span>${ct(r)}</span>
                  </li>`)}
            </ol>`:i`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(Te).map(([r,o])=>i`<button
              class="follow-place place-${r} ${t.wrongId===r?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${r}"
              data-drop="${r}"
              aria-label="${r==="teddy"?"Teddy":"the "+r}${e.at[r].length?", has "+e.at[r].map(u).join(" and "):""}"
            >
              ${r==="teddy"?i`<span class="follow-teddy"
                    >${g(J())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:i`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[r])}</span>${g(r==="box"?$r("#7cc4a4"):Ht)}</span
                  >`}
              <b>${r==="teddy"?"Teddy":r}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(r=>!Object.values(e.at).flat().includes(r)).map(r=>i`<button
                class="thing follow-thing ${e.held===r?"held":""} ${t.wrongId===r?"nope":""}"
                data-act="thing"
                data-arg="${r}"
                data-drag="${r}"
                aria-pressed="${String(e.held===r)}"
                aria-label="${u(r)}"
              >
                ${b(r)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?u(a):null,"step"},place(e,t,a){let r=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(r){if(e.held!==r.thing||a!==r.place){t.wrongId=e.held!==r.thing?e.held:a;let o=e.steps.findIndex(s=>s.thing===e.held);return t.wrongSay=o>e.done?`Nearly! The ${u(e.held)} comes later.`:o===e.done?`The ${u(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${Te[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,r){if(Te[r])return e.held=a,this.act.place(e,t,r)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${Ma(e.steps.map(ct))}.`};var za='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',La=za.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),oi=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,to={id:"track",icon:y.track,make({goal:e,state:t,entry:a,round:r,seed:o}){let s=T(t,a,e,r,o),n=$(o+r*53),l=Number(s)||10,c=Array.from({length:l},()=>n.next()<.5?1:2),d=Array.from({length:l},()=>n.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:c,tedSpins:d,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`${e.tedRoll?`Teddy spun ${e.tedRoll}, to ${e.ted}. `:""}Your turn: spin!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);if(!e.roll)return"Tap the spinner.";let a=[];for(let r=e.pos+1;r<=t;r++)a.push(r);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(r,o)=>o+1);return i`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?g(oi(e.roll)):i`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">
          Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${g(La)}</span>Teddy:
            ${e.ted||"Start"}</span
          >
        </p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?i`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${g(za)}</span
              >`:""}
          ${e.ted===0?i`<span class="track-ted" aria-hidden="true">${g(La)}</span>`:""}
          <b>Start</b>
        </li>
        ${a.map(r=>i`<li class="track-cell">
              <button
                class="track-sq ${r<=e.pos?"past":""} ${r===e.pos?"here":""} ${t.wrongId===String(r)?"nope":""} ${r===e.end?"last":""}"
                data-act="square"
                data-arg="${r}"
                data-drop="${r}"
                aria-label="${r}${r===e.pos?", your counter is here":""}"
              >
                <b>${r}</b>
                ${r===e.pos?i`<span class="track-me" data-drag="me" aria-hidden="true">${g(za)}</span>`:""}
                ${r===e.ted?i`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${g(La)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let r=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let o=Math.min(e.end,e.pos+e.left);if(r===e.pos)return;if(r===e.pos+1&&r<o)return e.pos=r,e.left--,t.sayNow=String(r),"step";if(r!==o){t.wrongId=a;let n=[];for(let l=e.pos+1;l<=o;l++)n.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${n.join(", ")}.`,"wrong"}let s=[];for(let n=e.pos+1;n<=o;n++)s.push(n);return e.pos=o,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=s.join(", ")+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${s.join(", ")}. ${e.ted>=e.end?"Teddy got to the end! Now you finish too.":`Teddy spins ${e.tedRoll}, to ${e.ted}. Your turn!`}`):(e.tedRoll=0,t.sayNow=`${s.join(", ")}. Spin again!`),"step")}},drop(e,t,a,r){return a==="me"?this.act.square(e,t,r):void 0},praise:e=>`You got to ${e.end}! Well played. Teddy says “Good game!”`};var si={c:"k",k:"c"},ja=e=>e.charAt(0).toUpperCase()+e.slice(1),ao={id:"sounds",icon:y.sounds,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*61),c=fe[n]||fe.s,d=c[0],h=t.child.calm,p=Math.min(r,2),f=l.shuffle(c.slice(1)).slice(0,h?2:2+p),m=Object.keys(fe).filter(k=>k!==n&&si[n]!==k),x=l.shuffle(m).slice(0,h?2:3+p).map(k=>l.pick(fe[k]));return{target:n,anchor:d,answers:f,choices:l.shuffle([...f,...x]),found:[]}},say:e=>e.found.length?`${e.answers.length-e.found.length} more!`:`${e.target}, like ${u(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return`${ja(u(e.anchor))}, ${u(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return i`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${u(e.anchor)}. ${e.found.length} of ${e.answers.length} found."
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${b(e.anchor)}<i>${u(e.anchor)}</i></span>
          ${e.answers.map((a,r)=>e.found[r]?i`<span class="sound-pic new">${b(e.found[r])}<i>${u(e.found[r])}</i></span>`:i`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.filter(a=>!e.found.includes(a)).map(a=>i`<button
                class="thing sound-choice ${t.wrongId===a?"nope":""}"
                data-act="pick"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${u(a)}"
              >
                ${b(a)}<b>${u(a)}</b>
              </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${ja(u(a))}!`,"step")):(t.wrongId=a,t.wrongSay=`${ja(u(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,r){return r==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`You found them all! ${[e.anchor,...e.answers].map(u).join(", ")}: they all start with ${e.target}.`};var We={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},ii=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],ni='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',li=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,ro={id:"pack",icon:y.pack,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*67),c=We[n]||We.school,d=[...ii,...Object.values(We).flatMap(p=>p.need).filter(p=>!c.need.includes(p))].filter((p,f,m)=>m.indexOf(p)===f),h=l.shuffle(d).slice(0,t.child.calm?1:3);return{target:n,name:c.name,for:c.for,need:c.need,shelf:l.shuffle([...c.need,...h]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${u(t)}. Put the ${u(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return i`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>i`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${u(a)}${e.packed.includes(a)?", packed":""}"
              >${b(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
            >`)}
      </div>
      <div class="pack-room">
        <div class="pack-shelf" role="group" aria-label="Things to pack">
          ${e.shelf.filter(a=>!e.packed.includes(a)).map(a=>i`<button
                  class="thing pack-thing ${t.wrongId===a?"nope":""}"
                  data-act="pack"
                  data-arg="${a}"
                  data-drag="${a}"
                  aria-label="${u(a)}"
                >
                  ${b(a)}
                </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(u).join(", "):", empty"}"
        >
          ${g(ni)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>i`<span class="bag-item">${b(a)}</span>`)}</span
          >
          ${g(li(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(r=>!e.packed.includes(r))||null),t.sayNow=`The ${u(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${u(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(r=>!e.packed.includes(r));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${u(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,r){return r==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var pt={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]}},oo={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."}},_=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),so={id:"social",icon:y.social,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*71),[c,d]=l.shuffle(z),h=pt[n]||pt.join,p=l.shuffle(h.choices.map((f,m)=>({i:m,words:f[0],mood:f[1],then:f[2]})));return{target:n,a:c,b:d,scene:h,choices:p,chosen:null,good:!1,did:0,task:oo[n]||oo.join}},say:e=>e.good?_(e.task.say,e):`${_(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?_(e.task.say,e):`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return di(e);let a=e.chosen===null?null:e.choices.find(r=>r.i===e.chosen);return i`<div class="social">
      <p class="social-story">${_(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?i`<span class="social-said">${_(a.words,e)}</span>`:""}
          ${g(q(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${b(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?i`<span class="social-then ${e.good?"good":""}">${_(a.then,e)}</span>`:""}
          ${g(q(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?i`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${_(a.words,e)} → ${_(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(r=>i`<button
              class="social-choice ${t.wrongId===String(r.i)?"nope":""} ${e.good&&r.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${r.i}"
              data-drag="${r.i}"
            >
              ${_(r.words,e)}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let r=Number(a),o=e.choices.find(s=>s.i===r);if(o)return e.chosen=r,r!==0?(t.wrongId=a,t.wrongSay=`${_(o.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${_(o.then,e).replace(/[“”]/g,"")} ${_(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=_(e.task.done,e),"right")}},drop(e,t,a,r){if(r==="say")return this.act.choose(e,t,a);if(r==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function di(e){let{need:t,tool:a}=e.task,r=e.did,o=r>=t,s=e.target,n=i`<b>${e.a.name}</b>`,l="",c=g(q(e.b,o||s!=="fall"?"happy":"sad")),d=!1;if(s==="join"){let p=[0,1,...Array.from({length:r*2},(f,m)=>m+2)];l=i`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="Tower, ${p.length} blocks"
    >
      ${p.map(f=>i`<span
            class="tb ${f>1?f%2?"theirs":"mine":""} ${f>=r*2&&f>1?"new":""}"
          ></span>`)}
    </div>`}else if(s==="turn")l=i`<div class="social-count" aria-live="polite"><b>${Math.min(r,5)}</b> / 5</div>`,c="";else if(s==="fall")d=!0,l=b("ball");else if(s==="drawing")l=i`<div
      class="social-wall ${o?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Hang the picture here"
    >
      ${o?b("picture"):i`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(s==="bump"){let p=t-r;l=i`<div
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
    </div>`}let h=e.choices.find(p=>p.i===0);return i`<div class="social doing social-${s}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${_(h.words,e)} → ${_(h.then,e)}</p>
    <p class="social-story">${_(e.task.say,e)}</p>
    <div class="social-scene">
      ${s==="turn"&&o?i`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${g(q(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${e.a.name} on the swing">
              ${g(ha(e.a,"happy"))}${n}
            </div>`:i`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${g(q(e.a,"happy"))}${n}
          </div>`}
      ${s==="turn"&&!o?i`<button
            class="social-swing ${r?"push"+r%2:""}"
            data-act="doit"
            aria-label="Push ${e.b.name} on the swing"
          >
            ${g(ha(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${s==="turn"?"":i`<span class="social-prop">${l}</span>`}
      ${c?i`<div
            class="social-kid them"
            ${d?i`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${c}${s==="fall"&&o?i`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:l}
    </div>
    ${o?i`<p class="social-result good" role="status">${_(e.task.done,e)}</p>`:""}
    ${a&&!o?i`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${_(e.task.say,e)}">
          ${b(a)}
        </button>`:""}
  </div>`}var ft={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},Na=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,io=(e,[t,a],[r,o],s,n=40)=>`<g class="t-fly" style="--dx:${Math.round(t-r)}px;--dy:${Math.round(a-o)}px;--lift:${-n}px">${de(e,r-s/2,o-s/2,s)}</g>`,Bt='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',we="#3f8f5f",Aa=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${we}" stroke="${K}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${we}" stroke="${K}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${we}" stroke="${K}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,no={throw:[()=>({arms:S("l")+S("r",0,{hold:"beanbag",size:30}),back:Na(196,168)}),()=>({arms:S("l")+S("r",-160,{hold:"beanbag",size:30})}),()=>({arms:S("l")+S("r",-78,{from:-160}),back:io("beanbag",Pe("r",-160),[196,170],26,60)})],balance:[()=>({arms:S("l")+S("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+Na(206,42)}),()=>({arms:S("l",-80)+S("r",-80)}),()=>({arms:S("l",-80)+S("r",-80),legs:He({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:S("l")+S("r"),legs:He({close:4}),back:Bt}),()=>({arms:S("l",-35)+S("r",-35),legs:He({close:4}),back:Bt,cls:"crouch"}),()=>({arms:S("l",-125)+S("r",-125),legs:He({close:4}),back:Bt,cls:"jump"}),()=>({arms:S("l",-35)+S("r",-35),legs:He({close:4}),back:Bt,cls:"landed"})],catch:[()=>({arms:S("l",45)+S("r",45)}),()=>({arms:S("l",45)+S("r",45),back:Na(206,64),front:io("ball",[224,40],[70,112],30,30)}),()=>({arms:S("l",59)+S("r",59),holding:de("ball",54,104,32)})],coat:[()=>({arms:S("l",0,{sleeve:we})+S("r",0,{sleeve:we}),wear:Aa(!0)}),()=>({arms:S("l",59,{sleeve:we})+S("r",59,{sleeve:we}),wear:Aa(!1)}),()=>({arms:S("l",59,{sleeve:we})+S("r",125,{sleeve:we,from:59}),wear:Aa(!1,!0)})]};function ci(e,t){let a=no[e]||no.throw,r=t<0?{arms:S("l")+S("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),o=e==="throw"?de("box",168,148,56):"";return ge({...r,back:o+(r.back||""),cls:r.cls||""})}var co={id:"move",icon:y.move,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*73),c=ft[n]||ft.throw,d=c.steps.map((h,p)=>p);for(let h=0;h<6&&d.every((p,f)=>p===f);h++)d=l.shuffle(d);return{target:n,m:c,order:d,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`${e.m.goal} What do we do first?`:e.phase==="do"?`Your turn: ${ht(e)[e.doing]}.`:e.phase==="check"?"Did it work?":"What could make it easier?"},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${ht(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(r=>!e.tips.includes(r[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=ht(e,!0);return i`<div class="move">
      <div class="move-goal">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${lo(e)}-${e.tries}"
          >${g(ci(e.target,lo(e)))}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((r,o)=>i`<b
                class="${o==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${o<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${r}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?i`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([r,o],s)=>i`<li
                    class="move-slot ${s<e.plan.length?"filled":""} ${s===e.plan.length?"next":""}"
                    ${s===e.plan.length?i`data-drop="slot"`:""}
                  >
                    <span class="move-num">${s+1}</span>
                    ${s<e.plan.length?i`<span class="move-icon" aria-hidden="true">${r}</span>${o}`:i`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([r,o,s],n)=>i`<li
                    class="move-slot filled ${s?"tip":""} ${e.phase==="do"&&n===e.doing?"doing":""} ${e.phase==="do"&&n<e.doing?"did":""}"
                  >
                    <span class="move-num">${n+1}</span
                    ><span class="move-icon" aria-hidden="true">${r}</span>${o}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.filter(r=>!e.plan.includes(r)).map(r=>i`<button
                    class="move-card ${t.wrongId===String(r)?"nope":""}"
                    data-act="card"
                    data-arg="${r}"
                    data-drag="${r}"
                  >
                    <span class="move-icon" aria-hidden="true">${e.m.steps[r][0]}</span>${e.m.steps[r][1]}
                  </button>`):e.phase==="do"?i`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?i`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((r,o)=>[r,o]).filter(([r])=>!e.tips.includes(r[1])).map(([[r,o],s])=>i`<button class="move-card tip" data-act="tip" data-arg="${s}" data-drag="${s}">
                        <span class="move-icon" aria-hidden="true">${r}</span>${o}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let r=Number(a);return r!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(r),t.sayNow=e.m.steps[r][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`Your turn: ${ht(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=ht(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier?","step")},tip(e,t,a){if(e.phase!=="tip")return;let r=e.m.tips[Number(a)];if(!(!r||e.tips.includes(r[1])))return e.tips.push(r[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${r[1]}.`,"step"}},drop(e,t,a,r){if(r==="slot")return this.act.card(e,t,a);if(r==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function lo(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function ht(e,t=!1){let a=[...e.tips.map(r=>[e.m.tips.find(s=>s[1]===r)[0],r,!0]),...e.m.steps.map(([r,o])=>[r,o,!1])];return t?a:a.map(r=>r[1])}var gt={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}},ut={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};function pi(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?ge({arms:S("l",59)+S("r",59),holding:de(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?ge({arms:S("l")+S("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${K}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${de(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):ge({arms:S("l",59,{motion:"rub"})+S("r",59,{motion:"rub"}),holding:de(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||"Pop!"}</text>`,box:"-10 -14 160 214"})}function hi(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,r=b(t);return a&&t==="plate"&&(r=i`${b("plate")}<span class="on-plate">${b(e.s.prize)}</span>`),a&&t==="cup"&&(r=i`<span class="pour">${b(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${b("cup")}`),a&&t==="paper"&&(r=i`${b("paper")}${g('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),i`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${r}
  </div>`}var po={id:"help",icon:y.help,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*79),c=gt[n]||gt.jar,d=["help",...l.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:n,s:c,words:l.shuffle(d),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:"Give Teddy the “Help please” card.",cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return i`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a?i`data-drop="use" data-act="give"`:""}
            role="img"
            aria-label="Teddy"
          >
            ${g(pi(e))}
          </div>
          ${hi(e)}
        </div>
        ${e.used?"":i`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${b(e.s.prize)}<b>Your ${u(e.s.prize)}</b>
            </button>`}
      </div>`}return i`<div class="help-game">
      ${e.helped?"":i`<p class="help-want">
            <span class="help-want-pic">${b(e.s.prize)}</span>You want: <b>the ${u(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${b(e.s.thing)} ${e.tried&&!e.helped?i`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">${g(J())}</div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>i`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${ut[a][0]}</span><b>${ut[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!ut[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?ut[a][2].replace("{t}",u(e.s.thing)).replace("{stuck}",e.s.stuck):`${ut[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,r){if(r==="teddy")return this.act.word(e,t,a);if(r==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>"You asked for help, and it worked!"};var mt={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function fi(e){return typeof e=="string"?i`<span class="story-thing">${b(e)}</span>`:e.fly?i`<span class="story-thing flying">${b(e.id)}</span>`:e.in?i`<span class="story-thing big combo"
      >${b(e.in)}<span class="story-in">${b(e.id)}</span></span
    >`:i`<span class="story-thing combo"
    >${b(e.id)}<span class="story-cover">${b(e.under)}</span></span
  >`}var ho={id:"story",icon:y.story,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*83),c=mt[n]||mt.rain,d=c.pages.map(h=>h.prompt[2]?l.shuffle(h.prompt[2]):[]);return{target:n,book:c,kid:z.find(h=>h.id===c.kid)||z[0],page:0,answered:!1,order:d}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${u(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[r,o]=a.prompt,s=e.page===e.book.pages.length-1;return i`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${g(q(e.kid,a.mood))}</span>
            ${a.show.map(fi)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?i`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${o}</b></p>
        ${e.answered?i`<button class="big-btn go" data-act="turn">
              ${s?"✔ The end":"▶ Turn the page"}
            </button>`:r==="talk"?i`<button class="big-btn go" data-act="talked">💬 We talked about it</button>`:i`<div class="story-choices">
                ${e.order[e.page].map(n=>i`<button
                      class="thing story-choice ${t.wrongId===n?"nope":""}"
                      data-act="answer"
                      data-arg="${n}"
                      data-drag="${n}"
                      aria-label="${u(n)}"
                    >
                      ${b(n)}<b>${u(n)}</b>
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{answer(e,t,a){let r=e.book.pages[e.page];if(!(e.answered||r.prompt[0]==="talk"))return r.prompt[0]==="pick"&&a!==r.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${u(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=r.prompt[0]==="guess"?`The ${u(a)}? ${r.more}`:r.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,r){return r==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var xt={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},bt={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},ui={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},gi={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},Re=150,fo="#d9534f",wt={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${K}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${K}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${fo}" stroke="${K}" stroke-width="2.5"/><path d="M70 92V160" stroke="${K}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${K}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${K}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${K}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${K}" stroke-width="2.5"/>`};function mi(e,t){let a=ui[e]||[],r=a[t]||{},o=a.slice(0,t+1),s=new Set(o.map(m=>m.wear).filter(Boolean)),n=m=>r.wear===m?"t-new":"",l="";s.has("shoes")&&(l+=`<g class="${n("shoes")}">${wt.shoes}</g>`),s.has("coat")&&(l+=`<g class="${n("coat")}">${wt.coat}</g>`),s.has("bag")&&(l+=`<g class="${n("bag")}">${wt.bagStraps}</g>`),s.has("hat")&&(l+=`<g class="t-hat ${n("hat")}">${wt.hat}</g>`);let c=s.has("coat")?fo:"",d="";if(r.tap){let[m,x]=Pe("r",bt.tap);d+=`<path d="M${m+22} ${x-44}H${m+2}Q${m-6} ${x-44} ${m-6} ${x-36}V${x-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${m+10}" y="${x-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${m+22}" y="${x-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,d+=[0,1,2].map(k=>`<ellipse class="t-drop" style="--i:${k}" cx="${m-6+(k-1)*3}" cy="${x-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(r.bubbles){let[m,x]=r.tap?Pe("r",bt.tap):[70,126];d+=[0,1,2,3].map(k=>`<circle class="t-bubble" style="--i:${k}" cx="${m-12+k*8}" cy="${x-2+k%2*6}" r="${4+k%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let h=S("l",bt[r.l]||0,{hold:r.hl,motion:r.motion,sleeve:c})+S("r",bt[r.r]||0,{hold:r.hr,motion:r.motion,sleeve:c}),p=s.has("bag")?`<g class="${n("bag")}">${wt.bagBack}</g>`:"",f="";if(e==="table"){let m=o.map(x=>x.lay).filter(Boolean);f=`<path d="M136 ${Re+4}V196M220 ${Re+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${Re}" width="112" height="8" rx="3" fill="#b8865a" stroke="${K}" stroke-width="2"/>`+m.map(x=>{let[k,L]=gi[x];if(x!==r.lay)return de(x,k-L/2,Re-L+2,L);let[j,ke]=Pe("r",bt.table);return`<g class="t-new t-laid" style="--dx:${Math.round(j-k)}px;--dy:${Math.round(ke-(Re-L/2))}px">${de(x,k-L/2,Re-L+2,L)}</g>`}).join("")}return ge({arms:h,wear:l,behind:p,holding:d,front:f,cls:r.hop?"hop":""})}var uo={id:"model",icon:y.model,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*89),c=xt[n]||xt.wash,d=c.steps.map((h,p)=>p);for(let h=0;h<6&&d.every((p,f)=>p===f);h++)d=l.shuffle(d);return{target:n,show:c,phase:"watch",seen:0,done:[],order:d}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[r,o]=a[e.seen];return i`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${g(mi(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${b(r)}</span>
            <b>${o}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((s,n)=>i`<span class="${n<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay">↻ Watch again</button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
          </button>
        </div>
      </div>`}return i`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([r,o],s)=>i`<li class="${s<e.done.length?"filled":""} ${s===e.done.length?"next":""}">
              <span class="move-num">${s+1}</span>
              ${s<e.done.length?i`${b(r)}<span>${o}</span><i aria-hidden="true">✔</i>`:i`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.filter(r=>!e.done.includes(r)).map(r=>i`<button
                class="model-card ${t.wrongId===String(r)?"nope":""}"
                data-act="did"
                data-arg="${r}"
                data-drag="${r}"
              >
                ${b(a[r][0])}<span>${a[r][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let r=Number(a);return r!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(r),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[r][1]}.`,"step"))}},drop(e,t,a,r){return r==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var go=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}],mo={id:"tenframe",icon:y.tenframe,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){var d;let n=T(t,a,e,r,o,(s==null?void 0:s.bag)||[]);(d=s==null?void 0:s.bag)==null||d.push(n);let l=Math.max(1,Math.min(9,Number(n)||7)),c=go[(r+o%3)%go.length];return{target:String(l),n:l,th:c,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:r}=e.th;return e.phase==="red"?`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?`Fill the empty spaces with ${r[1]}, to make 10.`:`How many ${r[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?`Put a ${e.th.b[0]} in every empty space.`:`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(n,l)=>l<e.red?"red":l<e.red+e.blue?"blue":""),{a:r,b:o,box:s}=e.th;return i`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${s}: ${e.red} ${r[2].toLowerCase()}, ${e.blue} ${o[2].toLowerCase()}, ${10-e.red-e.blue} empty"
        >
          ${a.map((n,l)=>n==="red"&&e.phase==="red"?i`<button class="tf-cell" data-act="takeRed" aria-label="Take a ${r[0]} out">
                  <span class="tf-counter red"></span>
                </button>`:i`<span class="tf-cell ${!n&&e.phase==="blue"?"empty-glow":""}"
                  >${n?i`<span class="tf-counter ${n}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?i`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:i`<p class="tf-count">
              ${e.phase==="red"?i`${r[2]}: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:i`${o[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?i`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a ${r[0]}">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${r[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?i`<button class="tf-pot blue" data-act="addBlue" data-drag="blue" aria-label="Add a ${o[0]}">
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${o[2]}</b>
              </button>`:i`<div class="tf-many" role="group" aria-label="How many ${o[1]}?">
                ${[1,2,3,4,5,6,7,8,9].map(n=>i`<button
                      class="tf-num ${t.wrongId===String(n)?"nope":""}"
                      data-act="many"
                      data-arg="${n}"
                    >
                      ${n}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>5?`A full row is 5, and ${e.n-5} more. `:e.n===5?"One full row is 5. ":""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,r){if(r==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var X=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],yt={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},bo={id:"retell",icon:y.retell,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*101),c=yt[n]||yt.kite,d=X.map((h,p)=>p);for(let h=0;h<6&&d.every((p,f)=>p===f);h++)d=l.shuffle(d);return{target:n,tale:c,kid:z.find(h=>h.id===c.kid)||z[0],phase:"listen",heard:0,placed:0,order:d}},say(e){return e.phase==="listen"?e.heard?Qe(e,X[e.heard][0]):`Listen: “${e.tale.title}”. ${Qe(e,"who")}`:e.phase==="build"?`Build the story map. ${X[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${X[e.placed][2]}: ${Qe(e,X[e.placed][0])}`:`Start with: “${Qe(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,r]=X[e.heard];return i`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${Ia(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${X.map((o,s)=>i`<span class="${s<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${r})" data-part="${a}">
          ${e.heard<X.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return i`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${X.map(([,a,r],o)=>i`<li
              class="${o<e.placed?"filled":""} ${e.phase==="build"&&o===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${r}</span>
              ${o<e.placed||e.phase==="tell"?Ia(e,o):i`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?i`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>i`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${Ia(e,a)}
                  </button>`)}
          </div>`:i`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<X.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let r=Number(a);if(r>=e.placed&&r<X.length)return r!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${X[r][2].toLowerCase()}. ${X[e.placed][3]}`,"wrong"):(e.placed++,e.placed===X.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${X[r][2]}: ${Qe(e,X[r][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,r){return r==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function Qe(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function Ia(e,t,a=!1){let r=X[t][0],o=r==="who"?i`<span class="retell-kid">${g(q(e.kid,"happy"))}</span>`:b(e.tale[r][0]);return i`<span class="retell-face ${a?"big":""}"
    >${o}<span class="retell-words">${Qe(e,r)}</span></span
  >`}var Wt=e=>e.map(t=>`/${t}/`).join(" … "),wo={id:"soundbox",icon:y.soundbox,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){var p;let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*97),c=me[n]||me.sun,d=(p=t.child.taught)!=null&&p.length?t.child.taught:he.slice(0,12),h=l.shuffle(d.filter(f=>!c.includes(f))).slice(0,t.child.calm?1:2);return{target:n,sounds:c,phase:"push",filled:0,tiles:l.shuffle([...c,...h]),used:[]}},say(e){let t=u(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${Wt(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${Wt(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${Wt(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((r,o)=>r===t&&!e.used.includes(o))}"]`},view(e,t){let a=e.sounds.length;return i`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${b(e.target)}</span>
        <b>${u(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${a} sound boxes">
        ${e.sounds.map((r,o)=>i`<span
              class="sb-box ${e.phase==="push"&&o===e.filled?"next":""} ${e.phase==="letters"&&o===e.used.length?"next":""}"
            >
              ${e.phase==="push"?o<e.filled?i`<span class="sb-counter" aria-label="counter"></span>`:"":o<e.used.length?i`<b class="sb-letter">${r}</b>`:i`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?i`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="Push a counter">
            ${Array.from({length:a-e.filled},()=>i`<span class="sb-counter"></span>`)}
          </button>`:i`<div class="sb-tiles">
            ${e.tiles.map((r,o)=>e.used.includes(o)?i`<span class="sb-tile gone" aria-hidden="true"></span>`:i`<button
                    class="sb-tile ${t.wrongId===String(o)?"nope":""}"
                    data-act="tile"
                    data-arg="${o}"
                    data-drag="${o}"
                  >
                    ${r}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${u(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let r=Number(a),o=e.tiles[r];if(!(o===void 0||e.used.includes(r)))return o!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${o}/. Listen: ${Wt(e.sounds)}.`,"wrong"):(e.used.push(r),e.used.length===e.sounds.length?"right":(t.sayNow=`/${o}/`,"step"))}},drop(e,t,a,r){if(r==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=u(e.target),a=e.sounds.filter(o=>o.length>1).map(o=>`“${o}”`),r=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${r}`}};var Ca=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],qe={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},Rt={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},$t={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]}},xo={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"]},kt=e=>xo[e.chosen==="own"?e.target:e.chosen]||xo.breathe,ko=["1 2 3","4 5 6","7 8 9 10"],bi=["bed","box","basket"],Oa=["kite","puzzle","toy-car"],$o=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]],yo=e=>Ca[e-1][1].toLowerCase(),vo={id:"thermo",icon:y.thermo,make({goal:e,state:t,entry:a,round:r,seed:o,activity:s}){let n=T(t,a,e,r,o,s.bag);s.bag.push(n);let l=$(o+r*103),c=$t[n]||$t.alarm,d=l.shuffle(Object.keys(qe).filter(f=>qe[f][1]!==c.own[1])).slice(0,2),h=l.pick(Object.keys(Rt)),p=l.shuffle(["own",...d,h]);return{target:n,w:c,kid:z.find(f=>f.id===c.kid)||z[0],level:0,calmed:0,cards:p}},say(e){return e.doing?`${kt(e)[2]}.`:e.level?`${e.level===1?"Calm, even so":`${Ca[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return i`<div class="thermo">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${g(q(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${b(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...Ca].reverse().map(([r,o,s])=>i`<button
                class="thermo-step ${a&&r<=a?"lit":""} ${a===r?"here":""}"
                style="--c:${s}"
                data-act="rate"
                data-arg="${r}"
                data-drop="level-${r}"
                aria-pressed="${a===r?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${r}</b><span>${o}</span>
              </button>`)}
        ${e.level?"":i`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?wi(e):""}
      ${e.level&&!e.doing?i`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(r=>{let[o,s]=r==="own"?e.w.own:qe[r]||Rt[r];return i`<button
                class="thermo-card ${t.wrongId===r?"nope":""} ${e.calmed&&r===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${r}"
                data-drag="${r}"
              >
                <span aria-hidden="true">${o}</span><b>${s}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let r=Math.max(1,Math.min(5,Number(a)||3));return e.level=r,t.sayNow=r>=4?`${r}: ${yo(r)}. That is a big feeling. Lots of people would feel like that.`:r===1?"1: calm. Some people stay calm. Others would feel bigger.":`${r}: ${yo(r)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(Rt[a])return t.wrongId=a,t.wrongSay=`${Rt[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!qe[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${kt(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[r,o]=kt(e);return r==="pick"&&e.did===0&&(e.toy=Oa[Number(a)]||Oa[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/o)),e.did<o?(t.sayNow=r==="pick"?`The ${u(e.toy)}! Play with it.`:r==="plan"?$o[e.did-1][1]+".":r==="count"?ko[e.did-1]:r==="search"?"Not here.":r==="breathe"?"In… and out.":"","step"):(e.calmed=1,"right")}},drop(e,t,a,r){return e.doing?r==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&r.startsWith("level-")?this.act.rate(e,t,r.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:qe[e.chosen];return`${{search:"Found it! ",draw:"A new picture! ",plan:"Now I know what comes next. "}[kt(e)[0]]||""}${t}. That helps! ${e.kid.name} feels calm again.`}};function wi(e){let[t,a,r,o]=kt(e),s=e.did,n=s>=a,l=i`<span class="th-dots" aria-label="${s} of ${a}"
    >${Array.from({length:a},(p,f)=>i`<i class="${f<s?"on":""}"></i>`)}</span
  >`,c="";t==="breathe"?c=i`<span class="th-balloon ${s?"b"+s%2:""}" aria-hidden="true"></span>`:t==="squeeze"?c=i`<span class="th-hands ${s?"s"+s%2:""}" aria-hidden="true">🤲</span>`:t==="count"?c=i`<span class="th-count">${ko.slice(0,s).join(" ")||"…"}</span>`:t==="walk"?c=i`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${s/a*70}%"
        >${g(q(e.kid,n?"happy":e.w.mood))}</span
      ><span class="th-dest">${o}</span></span
    >`:t==="search"?c=i`<span class="th-search"
      >${bi.map((p,f)=>i`<button
            class="th-spot ${f<s?"looked":""}"
            ${f<s?"disabled":i`data-act="calm" data-drop="calm"`}
            aria-label="Look by the ${p}"
          >
            ${b(p)}${f<s?f===a-1?i`<span class="th-found">${b(e.w.pic)}</span>`:i`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?c=s?i`<span class="th-play ${n?"did":""}"
          ><span class="th-walker-still">${g(q(e.kid,n?"happy":"sad"))}</span
          ><span class="th-toy">${b(e.toy)}</span></span
        >`:i`<span class="th-search"
          >${Oa.map((p,f)=>i`<button class="th-spot" data-act="calm" data-arg="${f}" aria-label="${h(p)}">
                ${b(p)}
              </button>`)}</span
        >`:t==="draw"?c=i`<span class="th-paper" role="img" aria-label="New paper, ${s} lines drawn"
      >${b("paper")}${g(`<svg viewBox="0 0 100 100" aria-hidden="true">${['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>'].slice(0,s).join("")}</svg>`)}</span
    >`:t==="plan"?c=i`<span class="th-plan"
      >${$o.map(([p,f],m)=>i`<span class="th-step ${m<s?"seen":""} ${m===s-1?"now":""}"
            >${m<s?b(p):i`<b>?</b>`}<small>${m<s?f:""}</small></span
          >`)}</span
    >`:c=i`<span class="th-once ${n?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[d,h]=e.chosen==="own"?e.w.own:qe[e.chosen];return i`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${d}</span> ${h}</p>
    <div class="th-show">${c}</div>
    ${n||t==="search"||t==="pick"&&!s?"":i`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?"Play":r}"
        >
          ${t==="pick"?"Play":r}
        </button>`}
    ${a>1?l:""}
  </div>`}var Pa={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},To={child:"You",adult:"Grown-up"},vt={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},So={id:"turns",icon:y.turns,make({goal:e,state:t,entry:a,round:r,seed:o}){let s=T(t,a,e,r,o),n=vt[s]?s:"tower";return{target:n,b:vt[n],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=r=>i`<div
        class="turns-tray ${r} ${e.turn===r?"now":""}"
        data-drop="${r}"
        role="group"
        aria-label="${To[r]}"
      >
        <b class="turns-who">${To[r]}</b>
        ${e.turn===r&&e.phase!=="look"?i`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:i`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(Pa).map(([o,s])=>i`<button
                class="turns-piece ${e.target}"
                style="--c:${s}"
                data-act="add"
                data-arg="${r}:${o}"
                data-drag="${r}:${o}"
                aria-label="${o} ${e.b.piece}"
                ${e.turn===r&&e.phase==="place"?"":"disabled"}
              ></button>`)}
        </div>
      </div>`;return i`<div class="turns">
      ${a("child")}
      <div
        class="turns-build ${e.target}"
        data-drop="build"
        aria-label="${e.b.name}: ${e.pieces.length} of ${e.size}"
      >
        <span class="turns-count">${e.pieces.length} of ${e.size}</span>
        <div class="turns-stack">
          ${e.pieces.map((r,o)=>i`<button
                class="turns-piece stacked ${e.target} ${r.by} ${e.phase==="look"&&o===e.pieces.length-1?"fresh":""} ${t.wrongId===String(o)?"nope":""}"
                style="--c:${Pa[r.colour]}"
                data-act="look"
                data-arg="${o}"
                aria-label="${r.colour} ${e.b.piece}, added by ${r.by==="child"?"you":"the grown-up"}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?i`<button class="big-btn go turns-pass" data-act="pass">
            ⭐ Pass the star to ${e.turn==="child"?"the grown-up":"the child"}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[r,o]=String(a).split(":");if(!(e.phase!=="place"||!Pa[o]))return r!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:r,colour:o}),e.pieces.length>=e.size?"right":r==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${o} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let r=Number(a);return r!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[r].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,r){if(a==="star")return r!==e.turn&&(r==="child"||r==="adult")?this.act.pass(e):void 0;if(r==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var Mo="#2e3a3f",xi=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${Mo}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${Mo}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,Qt=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),yi=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],Lo=e=>`${e<4?"top":"bottom"} shelf`,zo={id:"spot",icon:y.spot,make({goal:e,state:t,entry:a,round:r,seed:o}){T(t,a,e,r,o);let s=$(o+r*97),n=t.child.calm?2:2+Math.min(r,2),l=s.shuffle(yi),c=l.slice(0,Qt.length),d=l.slice(Qt.length),h=s.shuffle(Qt.map((f,m)=>m)).slice(0,n),p=c.slice();return h.forEach((f,m)=>p[f]=m%3===1?"":d[m]),{target:String(n),left:c,right:p,diffs:h,found:[]}},say:e=>e.found.length?`${e.diffs.length-e.found.length} more!`:`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return`Look at the ${Lo(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(r,o)=>i`<div
        class="spot-pic spot-${o}"
        role="group"
        aria-label="${o==="left"?"First picture":"Second picture"}"
      >
        ${g(xi)}
        ${Qt.map(({x:s,y:n},l)=>{let c=r[l];return i`<button
            class="spot-place ${e.found.includes(l)?"circled":""} ${t.wrongId===String(l)?"nope":""}"
            style="left:${(s-44)/400*100}%;top:${(n-80)/250*100}%"
            data-act="look"
            data-arg="${l}"
            aria-label="${Lo(l)}, place ${l%4+1}: ${c?u(c):"nothing"}"
          >
            ${c?b(c):""}
          </button>`})}
      </div>`;return i`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((r,o)=>i`<span class="spot-dot ${o<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${e.found.length} of ${e.diffs.length} found</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(r=>!e.found.includes(r))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let r=Number(a);if(!(e.found.includes(r)||e.found.length===e.diffs.length))return e.diffs.includes(r)?(e.found.push(r),e.found.length===e.diffs.length?"right":(t.sayNow=`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(r),t.wrongSay="Those look the same. Look again.","wrong")}},praise:e=>`You found all ${e.diffs.length}! Careful looking.`};var jo={id:"grid",icon:y.grid,make({goal:e,state:t,entry:a,round:r,seed:o}){T(t,a,e,r,o);let s=$(o+r*53),n=t.child.calm?3:3+Math.min(r,2),l=n<=4?3:4,c=s.shuffle(Array.from({length:l*l},(d,h)=>h)).slice(0,n).sort((d,h)=>d-h);return{target:String(n),size:l,cells:c,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?"Look again. Tap Hide when you remember.":`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?"Some are in the wrong place.":"Put the stars back.",model:e=>e.phase==="recall"?"Say where they were: “top corner, middle…”. Then tap that square.":"Say where the stars are: “top corner, middle…”. Then tap Hide.",cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return i`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?i`<b>${e.cells.length} stars</b> · look carefully`:i`<b>${e.placed.length} of ${e.cells.length}</b> stars back`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="Grid">
        ${Array.from({length:t},(r,o)=>{let s=a?e.cells.includes(o):e.placed.includes(o),n=e.phase==="check"?e.placed.includes(o)&&!e.cells.includes(o)?"wrong":e.placed.includes(o)?"good":"":"";return i`<button
            class="grid-cell ${s?"on":""} ${n}"
            data-act="cell"
            data-arg="${o}"
            aria-label="Row ${Math.floor(o/e.size)+1}, square ${o%e.size+1}${s?": star":""}"
            aria-pressed="${s?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${s?g(Ie(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?i`<button class="big-btn go" data-act="hide">🙈 I remember! Hide them</button>`:e.phase==="check"?i`<button class="big-btn go" data-act="lookAgain">👀 Look again</button>`:i`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>g(Ie(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let r=Number(a);return e.placed.includes(r)?(e.placed=e.placed.filter(o=>o!==r),"step"):(e.placed.push(r),e.placed.length<e.cells.length?"step":e.placed.every(o=>e.cells.includes(o))?"right":(e.phase="check",t.wrongSay="Some are in the wrong place. Look again.","wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>`All ${e.cells.length} stars in the right place!`};var ae={find:Mr,sort:zr,sequence:Nr,build:Ar,place:Ir,spy:Cr,ask:Hr,calm:Wr,count:Qr,pairs:qr,pattern:Vr,feel:Gr,catch:Kr,hunt:Jr,follow:eo,track:to,sounds:ao,pack:ro,social:so,move:co,spot:zo,grid:jo,help:po,story:ho,model:uo,tenframe:mo,retell:bo,soundbox:wo,thermo:vo,turns:So};var ki=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function $i(e){let t=e.course.goals.map(H);return i`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${g(q(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p><b>${e.name}’s games:</b> ${e.course.title}</p>
      <ul class="offer-steps" aria-label="In ${e.name}’s course">
        ${t.map(a=>i`<li>
              <span class="offer-icon" aria-hidden="true">${g(ae[a.template].icon)}</span
              >${a.activity}
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">▶ Play with ${e.name}</button>
  </div>`}var vi='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function Ha(){let e=new Set,t=null,a=z[Math.floor(Math.random()*z.length)].id,r=null,o=null;function s(h){let p=h.closest(".ring").getBoundingClientRect(),f=h.getBoundingClientRect();return{x:f.left-p.left+f.width/2,y:f.top-p.top+f.height*.6}}function n(h,p){h.style.left=p.x+"px",h.style.top=p.y+"px"}function l(h,p){return h.querySelector(`.ring-kid[data-arg="${p}"]`)}function c(h,p){let f=h.closest(".ring"),m=f.querySelector(".ball"),x=l(f,a),k=h.dataset.arg;if(!m||!x)return p();r==null||r.finish();let L=s(x),j=s(h),ke=Math.max(40,Math.hypot(j.x-L.x,j.y-L.y)*.45);if(a=k,oe()||x===h)return n(m,j),x===h&&!oe()&&m.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),p();let Se={x:(L.x+j.x)/2,y:Math.min(L.y,j.y)-ke};r=m.animate([{left:L.x+"px",top:L.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:Se.x+"px",top:Se.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:j.x+"px",top:j.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(m,j),r.onfinish=()=>{r=null,R.pop(),p()}}function d(h,p){if(oe())return;let f=0,m=()=>{if(!h.isConnected||f++>=z.length)return;let x=l(h,z[(p+f)%z.length].id);c(x,()=>setTimeout(m,60))};m()}return{title:"Welcome",render(){let{child:h}=E(),p=h.name?`Hi, ${h.name}!`:"Hello, friend!";return i`<section class="entrance">
        ${g(ki)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button class="grown-btn ${h.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${h.setUp?"":i`<span class="wide-only">: set up</span>`}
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
            ${z.map((f,m)=>i`<button
                  class="ring-kid"
                  style="--i:${m}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="Say hello to ${f.name}"
                >
                  ${g(q(f))}<span class="kid-name">${f.name}</span>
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
            <span class="ball" aria-hidden="true">${g(vi)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(h,p){let f=z.find(k=>k.id===h),m=z.indexOf(f);e.add(h);let x=p.closest(".circle-wrap").querySelector(".entrance-offer");if(x.innerHTML=String($i(f)),setTimeout(()=>{let k=x.querySelector(".offer-card"),L=k==null?void 0:k.getBoundingClientRect();L&&L.bottom>innerHeight&&k.scrollIntoView({block:"nearest",behavior:oe()?"auto":"smooth"})},900),c(p,()=>{R.note(m+1),p.classList.remove("hello-anim"),p.offsetWidth,p.classList.add("hello-anim","met")}),e.size===z.length){e.clear();let k=p.closest(".ring"),L=k.querySelector(".kid-bubble");L.textContent="Everyone is here! We are all different, and we all play together!",L.hidden=!1,clearTimeout(t),t=setTimeout(()=>L.hidden=!0,5200),setTimeout(()=>{k.isConnected&&(k.classList.add("party"),R.finish(),d(k,m))},800),setTimeout(()=>k.classList.remove("party"),5200),F("Everyone is here! We are all different, and we all play together!")}else F(`${f.hello} ${f.problem} ${f.offer}`)},play(){R.right(),location.hash="#/play"},games(){R.right(),location.hash="#/games"},withKid(h){R.right(),location.hash="#/with/"+h},grown(){location.hash=E().child.setUp?"#/grown/today":"#/setup"}},mounted(h){let p=h.querySelector(".ring"),f=p==null?void 0:p.querySelector(".ball");if(!f)return;let m=()=>n(f,s(l(p,a)));m(),o=new ResizeObserver(m),o.observe(p)},unmount(){o==null||o.disconnect(),r==null||r.cancel(),clearTimeout(t)}}}var De=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],No=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],qt=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],Dt=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],Yt=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],Ao=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],Vt=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],Io={"know-things":[Dt],"know-food":[Dt],"know-animals":[Dt],"spy-clues":[Dt],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[Ao],"ask-more":[Ao],routines:[De],letters:[qt],"build-words":[qt],"first-sounds":[qt],"sound-boxes":[qt],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[De],"count-5":[Yt],"count-10":[Yt],patterns:[Yt],"spot-diff":[Vt,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],Vt],pairs:[Vt,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],Vt],"pack-bag":[De,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[De],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[De,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[De,No],"ten-frame":[Yt,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[No]};var Tt=["On their own","Glow","Point","Show"];function Co(e,t,a){if(e.child.help!=="errorless")return 0;let r=e.trials.filter(o=>o.g===t&&o.x===a&&o.ok).slice(-3);return r.length?r.length>=2&&r.slice(-2).every(o=>o.p===0)?0:Math.max(0,r[r.length-1].p-1):2}function Oo(e,t,a){var o;if(e.querySelectorAll(".help-glow, .help-show").forEach(s=>s.classList.remove("help-glow","help-show")),(o=e.querySelector(".help-hand"))==null||o.remove(),!a||!t)return;let r=e.querySelector(t);if(r&&(r.classList.add("help-glow"),a>=3&&r.classList.add("help-show"),a>=2)){let s=e.getBoundingClientRect(),n=r.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=n.left-s.left+n.width/2+"px",l.style.top=n.top-s.top+n.height*.6+"px",e.append(l)}}var Po=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function Ho(e,t){let a=9+e.int(9),r=4+e.int(84),o=-(e.next()*9).toFixed(2),s=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${r}%;--delay:${o}s;--dur:${s}s;--hue:${Po[t%Po.length]}"><span></span></button>`}var Y={bubbles:{id:"bubbles",name:"Bubbles",icon:y.bubbles,intro:"Pop the bubbles!",view(){let e=$(Date.now());return i`<div
        class="reward bubbles ${oe()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${g(Array.from({length:12},(t,a)=>Ho(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,R.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let r=$(Date.now()+Number(e.dataset.arg)),o=document.createElement("div");o.innerHTML=Ho(r,Number(e.dataset.arg)),e.replaceWith(o.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:y.music,intro:"Tap your friends to make music!",view(){return A={mode:"free",seq:[],pos:0,busy:!1,level:2},i`<div class="reward music" role="group" aria-label="Music circle">
        <div class="music-modes" role="group" aria-label="How to play">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 Play together
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 Copy the song
          </button>
        </div>
        ${ua()?"":i`<p class="music-off" role="status">
              🔇 Sounds are turned off. A grown-up can turn them on in Settings.
            </p>`}
        <div class="ring small music-ring">
          ${z.map((e,t)=>i`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} plays the ${Li[t]}"
              >
                ${g(q(e))}<span class="band-tag" aria-hidden="true">${zi[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${g(y.music)}</span>
            <p class="song-status"></p>
            <button class="soft-btn song-again" data-act="songAgain" hidden>▶ Hear it again</button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!A.busy&&(Qo(e,a),!(A.mode!=="song"||!A.seq.length))){if(A.seq[A.pos]!==a){Ye(t,"Oops! Listen again."),A.pos=0,setTimeout(()=>Ea(t),700);return}if(A.pos++,A.pos<A.seq.length){Ye(t,`Your turn: ${A.pos} of ${A.seq.length}`);return}A.busy=!0,Ye(t,`You copied the song! ${"⭐".repeat(A.seq.length-1)}`),setTimeout(()=>{R.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((r,o)=>setTimeout(()=>Ro(r),o*60))},350),setTimeout(()=>{A.level=Math.min(6,A.level+1),Wo(t)},2200)}},mode(e,t){var r;A.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(o=>{let s=o.dataset.arg===A.mode;o.classList.toggle("on",s),o.setAttribute("aria-pressed",String(s))}),(r=t.querySelector(".music-ring"))==null||r.classList.toggle("song-mode",A.mode==="song");let a=t.querySelector(".song-again");if(A.mode==="free"){A.seq=[],A.busy=!1,Ye(t,""),a&&(a.hidden=!0);return}A.level=2,Wo(t)},replay(e){A.mode==="song"&&!A.busy&&(A.pos=0,Ea(e))}},garden:{id:"garden",name:"Flower garden",icon:y.garden,intro:"Plant the seeds and water them!",view(){return se={tool:"",stage:[0,0,0,0,0]},i`<div class="reward garden" role="group" aria-label="Flower garden">
        <p class="garden-status" aria-live="polite">Take the seeds and plant one in each pot.</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${g(Ti)}<b>Seeds</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${g(Si)}<b>Water</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0,1,2,3,4].map(e=>i`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${e}"
                data-drop="pot-${e}"
                aria-label="Pot ${e+1}: empty"
              >
                ${g(Bo(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){se.tool=se.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let r=a.dataset.arg===se.tool;a.classList.toggle("held",r),a.setAttribute("aria-pressed",String(r))}),R.tap()},pot(e,t,a=se.tool){var l;let r=t.querySelector(`.garden-pot[data-arg="${e}"]`),o=c=>{let d=t.querySelector(".garden-status");d&&(d.textContent=c)};if(!r)return;let s=se.stage[e];if(s===3)return o("That one is in flower!");if(!a)return o(s?"Take the water can.":"Take the seeds first.");if(a==="seeds"&&s>0)return o("This pot has a seed. It needs water.");if(a==="water"&&s===0)return o("Plant a seed first.");if(se.stage[e]=s+1,r.innerHTML=Bo(se.stage[e],e)+(a==="water"?Mi:""),r.setAttribute("aria-label",`Pot ${e+1}: ${["empty","a seed","a shoot","a flower"][se.stage[e]]}`),a==="water"?R.note(e+se.stage[e]*2,"marimba"):R.tap(),se.stage[e]===3&&R.right(),!se.stage.filter(c=>c<3).length){o("Your garden is full of flowers! 🦋"),(l=t.querySelector(".garden"))==null||l.classList.add("bloomed"),R.finish();return}o(se.stage.some(c=>c===0)?a==="seeds"?"Planted! Plant the next one, or water it.":"It’s growing! Water it again.":"Water them until they all flower.")},drop(e,t,a){let r=/^pot-(\d)$/.exec(t||"");r&&(e==="seeds"||e==="water")&&this.pot(Number(r[1]),a,e)}}},Eo=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],se={tool:"",stage:[0,0,0,0,0]},Ti='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',Si='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',Mi='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function Bo(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(s=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${Eo[t%Eo.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${s} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var Li=["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],zi=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],ji=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],Ni=[2,0,5,3,6,4,1,7],A={mode:"free",seq:[],pos:0,busy:!1,level:2};function Ro(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function Qo(e,t){R.instrument(ji[t],Ae[Ni[t]]),Ro(e)}function Ye(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function Wo(e){let t=$(Date.now()),a=[];for(;a.length<A.level;){let r=t.int(z.length);r!==a.at(-1)&&a.push(r)}A.seq=a,A.pos=0,Ea(e)}function Ea(e){A.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),Ye(e,"Listen and watch…");let a=e.querySelectorAll(".music-ring .ring-kid"),r=oe()?900:750;A.seq.forEach((o,s)=>setTimeout(()=>{var n;!((n=a[o])!=null&&n.isConnected)||A.mode!=="song"||(a[o].classList.add("lead"),Qo(a[o],o),setTimeout(()=>a[o].classList.remove("lead"),r-150))},400+s*r)),setTimeout(()=>{A.mode==="song"&&(A.busy=!1,Ye(e,`Your turn! Play the song: ${A.seq.length} notes.`),t&&(t.hidden=!1))},400+A.seq.length*r)}var Ba=e=>location.hash=e;function Wa(e,t){let a=re();return t&&a[be(t)]?F(t):F(e)}function Ve({tryGoal:e=null,kid:t=null,game:a=null}={}){var Ua;let r=E(),o=!e&&t&&z.find(w=>w.id===t)||null,s=e?kr(e):o?wa(r,o.course.goals):a?wa(r,[a]):yr(r),n=(r.child.rewards||[]).filter(w=>Y[w]),l=e||o||a||n.length<2?"task":"choose";if(!e&&n.length&&l==="task"){let w=(Ua=[...r.sessions].reverse().find(v=>v.r))==null?void 0:Ua.r;s.reward=n[(n.indexOf(w)+1)%n.length]||n[0]}let c=null,d=null,h=!1,p=!1,f=!1,m=!0,x=null,k=()=>s.activities[s.index],L=()=>H(k().goalId),j=()=>ae[L().template],ke=()=>E().goals.find(w=>w.id===k().goalId)||{id:k().goalId,targets:null,learned:[]};function Se(){let w=k(),v=L();c=j().make({goal:v,state:E(),entry:ke(),round:w.done,seed:w.seed,activity:w});let I=Co(E(),v.id,c.target);d={level:I,used:I,wrong:0,wrongId:null,wrongSay:"",done:!1},h=!1}function Fe(){!c||p||Wa(j().say(c,d),j().id==="find"&&!c.letter?c.target:null)}function Xt(){l="task",Se(),M(!0),Fe()}function as(w){if(e)return;let v=L();Z(I=>{I.trials.push({t:Date.now(),g:v.id,x:String(c.target??""),ok:w,p:d.used,w:d.wrong})})}let Da=null,St=()=>!!E().child.voice,Jt=()=>E().child.talk==="all",ea=w=>Jt()||String(w).trim().split(/\s+/).length<=4,Ya=["Yes!","Well done!","Great!","You did it!"];function Me(w,v=!1){var Ga;let I=x==null?void 0:x.querySelector(".stage");if(!I||!w)return;let D=I.querySelector(".say-caption"),ie=((Ga=x.querySelector(".say-text"))==null?void 0:Ga.textContent)||"";if(!v&&ie.includes(w.trim())){D==null||D.classList.add("gone");return}D||(D=document.createElement("p"),D.className="say-caption",D.setAttribute("aria-hidden","true"),I.append(D)),D.textContent=w,D.classList.remove("gone"),clearTimeout(Da);let B=St()?4500:Math.max(6e3,2500+w.length*70);Da=setTimeout(()=>D.classList.add("gone"),B)}async function Va(w){var I,D,ie;if(!w||!d||d.done)return;let v=j();if(w==="say"){M(),Fe();return}if(w==="step"){R.tap(),d.wrongId=null,M();let B=d.sayNow||((I=v.stepSay)==null?void 0:I.call(v,c,d));d.sayNow=null,B&&(Me(B),ea(B)&&F(B));return}if(w==="miss"){d.wrong++,R.again(),M();let B=d.sayNow;d.sayNow=null,B&&(Me(B),ea(B)&&F(B));return}if(w==="wrong"){d.wrong++,R.again(),d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),M();let B=d.wrongSay||"Not that one.";d.wrongSay="",Me(d.level>=3?`${B} ${v.model(c,d)}`:B),Jt()?await F(d.level>=3?`${B} ${v.model(c,d)}`:`${B} ${v.say(c,d)}`):d.level>=3&&await F(v.model(c,d));return}if(w==="right"){d.done=!0,d.wrongId=null,h=!0,(D=v.after)==null||D.call(v,c,d,k()),as(!0),k().done++,R.right(),M(),(ie=x==null?void 0:x.querySelector(".stage"))==null||ie.classList.add("cheer");let B=d.sayNow;if(d.sayNow=null,Me(B?`${B} ${v.praise(c)}`:v.praise(c)),Jt()?(B&&await F(B),await Wa(v.praise(c),re()[be("well done")]?"well done":null)):(B&&ea(B)&&await F(B),await Wa(Ya[k().done%Ya.length],re()[be("well done")]?"well done":null),await Ct(oe()?600:1400)),await Ct(oe()?300:700),!oe()&&v.linger&&await Ct(v.linger(c)),!m)return;rs()}}function rs(){let w=k();if(w.done<w.trials){Se(),M(),Fe();return}if(R.token(),s.index++,s.index<s.activities.length){l="between",M(!0),F(`Next: ${L().activity}.`),setTimeout(()=>m&&l==="between"&&!p&&Xt(),oe()?1200:2200);return}os()}function os(){if(e||!s.reward)return Fa();l="reward",M(!0),R.finish(),F(`All done! Now it’s time for ${Y[s.reward].name.toLowerCase()}. ${Y[s.reward].intro}`)}function Fa(){l="end",e||Z(v=>{v.sessions.push({t:Date.now(),n:s.activities.filter(I=>I.done>=I.trials).length,of:s.activities.length,r:s.reward,...o?{k:o.id}:{}})}),M(!0),R.finish();let w=E().child.name;F(e?"Finished.":`You did it${w?", "+w:""}! Well done!${o?` Thank you for playing with ${o.name}.`:""}`)}function ss(){let w=s.activities.slice(0,s.index+1);!e&&w.some(v=>v.done)&&Z(v=>{v.sessions.push({t:Date.now(),n:s.activities.filter(I=>I.done>=I.trials).length,of:s.activities.length,r:null,stopped:!0})}),Ba(e?"#/grown/library":"#/")}function ta(){let w=s.activities.map((v,I)=>{let D=H(v.goalId),ie=I<s.index?"done":I===s.index&&l!=="reward"&&l!=="end"?"now":"later";return i`<li
        class="sched ${ie}"
        aria-label="${D.activity}${ie==="done"?", done":ie==="now"?", now":""}"
      >
        <span class="sched-icon">${g(ie==="done"?y.done:ae[D.template].icon)}</span
        ><span class="sched-name">${D.activity}</span>
      </li>`});return s.reward&&w.push(i`<li
          class="sched reward-step ${l==="reward"?"now":"later"}"
          aria-label="Then: ${Y[s.reward].name}"
        >
          <span class="sched-icon">${g(Y[s.reward].icon)}</span
          ><span class="sched-name">${Y[s.reward].name}</span>
        </li>`),i`<ol class="schedule" aria-label="Today’s plan">
      ${w}
    </ol>`}function is(){let w=k();return w?i`<div class="tokens" role="img" aria-label="${w.done} of ${w.trials} stars">
      ${Array.from({length:w.trials},(v,I)=>i`<span class="token ${I<w.done?"got":""} ${I===w.done-1&&(d!=null&&d.done)?"new":""}"
            >${g(Ie(I<w.done))}</span
          >`)}
    </div>`:""}function ns(){return i`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${s.activities.map(w=>{let v=H(w.goalId);return i`<li>
            <span class="choose-game-icon" aria-hidden="true">${g(ae[v.template].icon)}</span
            >${v.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${n.map(w=>i`<button class="reward-choice" data-act="reward" data-arg="${w}">
              ${g(Y[w].icon)}<b>${Y[w].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function ls(){let w=L();return i`<section class="play between scan-zone">
      ${ta()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${g(ae[w.template].icon)}</span>
        <h1 tabindex="-1">${w.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function ds(){let w=L(),v=j();return i`<section class="play task scan-zone" data-template="${v.id}">
      <header class="play-top">
        ${o?i`<span class="buddy ${d.done?"cheer":""}" aria-label="Playing with ${o.name}"
              >${g(q(o))}<b>${o.name}</b></span
            >`:""}
        ${e?i`<p class="trying">
              Trying: <b>${w.activity}</b><span class="wide-only"> (not saved to progress)</span>
            </p>`:ta()}${is()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${w.activity}</h1>
      <p class="say-line" ${St()?"":i`aria-live="polite"`}>
        <span class="say-tag" aria-hidden="true">💬</span><span class="say-text">${v.say(c,d)}</span>
      </p>
      <div class="stage ${d.done?"cheer":""}" data-help="${d.level}">
        ${v.view(c,d,k(),w)}
      </div>
      <footer class="play-tools">
        <button class="tool help-btn" data-act="help" ${d.level>=3||d.done?"disabled":""}>
          <span aria-hidden="true">✋</span> Help
        </button>
        <button class="tool" data-act="again">
          ${St()?i`<span aria-hidden="true">🔊</span> Say again`:i`<span aria-hidden="true">💬</span> Show again`}
        </button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool why-btn" data-act="why" aria-label="Why this game? Notes for grown-ups">
          <span aria-hidden="true">📖</span> Why?
        </button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${d.level?i`<span class="help-level" aria-live="polite">Help: ${Tt[d.level]}</span>`:""}
      </footer>
      ${p?f?cs():ps():""}
    </section>`}function cs(){let w=L(),v=Io[w.id]||[];return i`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
      <div class="break-card why-card">
        <p class="why-for">For grown-ups</p>
        <h2 id="why-title">Why “${w.activity}”?</h2>
        <section>
          <h3>What it practises</h3>
          <p>${w.why}</p>
        </section>
        <section>
          <h3>What the research says</h3>
          <p>${w.evidence}</p>
          ${v.length?i`<ul class="why-sources">
                ${v.map(([I,D])=>i`<li><a href="${D}" target="_blank" rel="noopener noreferrer">${I}</a></li>`)}
              </ul>`:""}
        </section>
        <section>
          <h3>How to help</h3>
          <p>${w.how}</p>
        </section>
        <section>
          <h3>Away from the screen</h3>
          <p>${w.away}</p>
        </section>
        <p class="why-limits">
          The app only sees taps and drags. It cannot tell whether a child has learned a skill or whether a
          game helps them; that is for you and the child’s teacher or therapist to judge.
        </p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
      </div>
    </div>`}function ps(){return i`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function hs(){return i`<section class="play reward-screen scan-zone">
      ${ta()}
      <h1 tabindex="-1">${Y[s.reward].intro}</h1>
      ${Y[s.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function fs(){let w=E().child.name,v=s.activities.reduce((I,D)=>I+D.done,0);return i`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${z.map((I,D)=>i`<span class="end-kid" style="--i:${D}">${g(q(I))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${w?", "+w:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${v} stars">
        ${Array.from({length:Math.min(v,12)},()=>g(Ie(!0)))}
      </p>
      <div class="end-actions">
        ${e?i`<button class="big-btn go" data-act="library">Back to the library</button>`:i`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return l==="task"?L().activity:"Play"},render(){return l==="choose"?ns():l==="between"?ls():l==="reward"?hs():l==="end"?fs():(c||Se(),ds())},mounted(w){x=w,l==="task"&&d&&!d.done&&Oo(w.querySelector(".stage"),j().cue(c,d),d.level)},unmount(){m=!1,rt()},on:new Proxy({reward(w){s.reward=w,R.tap(),F(`${Y[w].name} at the end. Let’s play!`),Xt()},startNext(){Xt()},help(){!d||d.done||(d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),M(),d.level>=3&&(Me(j().model(c,d)),F(j().model(c,d))))},again(){!St()&&c&&Me(j().say(c,d),!0),Fe()},pause(){p=!0,f=!1,rt(),M()},why(){p=!0,f=!0,rt(),M()},resume(){p=!1,f=!1,M(),Fe()},stop(){ss()},pop(w,v){Y.bubbles.pop(v,x)},note(w,v){Y.music.note(v,x)},musicMode(w){Y.music.mode(w,x)},songAgain(){Y.music.replay(x)},gardenTool(w){Y.garden.tool(w,x)},pot(w){Y.garden.pot(Number(w),x)},allDone(){Fa()},home(){Ba("#/")},library(){Ba("#/grown/library")},"again-session"(){ne(Ve({kid:t,game:a}))}},{get(w,v){return v in w?w[v]:(I,D)=>{var B;if(l!=="task"||h||p||!c)return;let ie=(B=j().act)==null?void 0:B[v];ie&&Va(ie.call(j().act,c,d,I,k(),L()))}}}),drop(w,v){var I;if(l==="reward"&&((I=Y[s.reward])!=null&&I.drop))return Y[s.reward].drop(w,v,x);l!=="task"||h||p||!c||!j().drop||Va(j().drop(c,d,w,v,k(),L()))}}}var qo=e=>e.ok&&e.p===0&&e.w===0;function Ft(e,t){let a=H(t.id),r=e.trials.filter(s=>s.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(r.map(s=>s.x))]:Q(a,t,e.child)).map(s=>{var f;let n=r.filter(m=>m.x===s),l=n.slice(-5),c=l.filter(qo).length,d=n.slice(-3),h=(f=t.learned)==null?void 0:f.includes(s),p=!h&&d.length===3&&d.every(qo);return{target:s,tries:n.length,lastFive:l.length,ownOfLastFive:c,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:h?"learned":p?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${s}`]||0}})}function Do(e,t=14,a=null){let r=[],o=new Date;for(let n=t-1;n>=0;n--){let l=new Date(o.getFullYear(),o.getMonth(),o.getDate()-n);r.push({day:ga(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let s=new Map(r.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let l=new Date(n.t),c=ga(l.getTime()-l.getTimezoneOffset()*6e4),d=s.get(c);d&&d.levels[Math.max(0,Math.min(3,n.p|0))]++}return r}function Yo(e){let t=[];for(let a of e.goals.filter(r=>r.on&&H(r.id))){let r=H(a.id),s=Ft(e,a).filter(l=>l.status==="ready");s.length&&r.template!=="calm"&&r.template!=="ask"&&t.push({goal:r,kind:"ready",text:`${s.length} ${s.length===1?"target":"targets"} in “${r.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let n=e.trials.filter(l=>l.g===a.id).slice(-9);n.length>=9&&n.filter(l=>l.p>=2).length>=6&&t.push({goal:r,kind:"hard",text:`“${r.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Vo=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],Uo=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Go=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Zo=["On their own","With a glow","With pointing","Shown the answer"],Zt=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",Ra=(e,t)=>e.goals.find(a=>a.id===t),Ai=e=>$e.find(t=>t.id===e.area);function Ii(e){switch(e.template){case"sort":return Object.keys(Ze).flatMap((t,a,r)=>r.slice(a+1).map(o=>`${t}|${o}`));case"place":return Object.keys(Ke);case"spy":return Object.keys(_e);case"build":return Mt;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return tt;case"catch":return z.map(t=>t.id);case"sequence":return Object.keys(Le);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(fe);case"pack":return Object.keys(We);case"social":return Object.keys(pt);case"move":return Object.keys(ft);case"help":return Object.keys(gt);case"story":return Object.keys(mt);case"model":return Object.keys(xt);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(yt);case"soundbox":return Object.keys(me);case"thermo":return Object.keys($t);case"turns":return Object.keys(vt);case"find":return e.variant==="letter"?he:null;default:return null}}function Kt(e,t){var a,r,o,s,n,l,c,d,h,p,f;if(e.template==="sort")return t.split("|").map(m=>{var x;return((x=Ze[m])==null?void 0:x.name)||m}).join(" / ");if(e.template==="place")return Ke[t]||t;if(e.template==="sequence")return((a=Le[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((r=fe[t])==null?void 0:r[0])||""})`;if(e.template==="pack")return((o=We[t])==null?void 0:o.name)||t;if(e.template==="social")return((s=pt[t])==null?void 0:s.name)||t;if(e.template==="move")return((n=ft[t])==null?void 0:n.name)||t;if(e.template==="help")return((l=gt[t])==null?void 0:l.name)||t;if(e.template==="story")return((c=mt[t])==null?void 0:c.title)||t;if(e.template==="model")return((d=xt[t])==null?void 0:d.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((h=yt[t])==null?void 0:h.title)||t;if(e.template==="soundbox")return`${t} (${(me[t]||[]).join("-")})`;if(e.template==="thermo")return((p=$t[t])==null?void 0:p.text)||t;if(e.template==="turns")return`Build ${((f=vt[t])==null?void 0:f.name)||t}`;if(e.variant==="letter")return`${t} (${Lt[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let m=z.find(x=>x.id===t);return e.variant==="clue"?`${(m==null?void 0:m.name)||t} (${Be[t]})`:(m==null?void 0:m.name)||t}return u(t)}var Gt=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function _t(e="today"){Vo.some(([r])=>r===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let r=E();return i`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${r.child.name?i` · <span class="child-name">${r.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Vo.map(([o,s])=>i`<a
                href="#/grown/${o}"
                class="tab ${o===e?"on":""}"
                ${o===e?i`aria-current="page"`:""}
                >${s}</a
              >`)}
        </nav>
        ${Ci()} ${t.message?i`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Pi[e](r,t)}</div>
      </section>`},mounted(){t.message=""},on:{..._o(t),field(r,o){let s=o.dataset.key;Z(n=>{n.child[s]=o.type==="range"||s==="activities"?Number(r):r}),M()},check(r,o){Z(s=>{s.child[o.dataset.key]=!!r}),M()},progressGoal(r){t.progressGoal=r||null,M()},query(r){t.query=r,M()},importFile(r){let o=r==null?void 0:r[0];o&&o.text().then(s=>{try{ar(s),t.message="Practice file restored."}catch(n){t.message=n.message||"That file could not be read."}M()})},photo(r,o){let s=r==null?void 0:r[0];s&&Oi(s).then(n=>{et(st(o.dataset.target),n),t.message="Photo saved on this device.",M()})}}}}function Ci(){var t;let e=er();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":i`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function _o(e){let t=(r,o)=>r.includes(o)?r.filter(s=>s!==o):[...r,o],a=(r,o)=>{let s=r.goals.find(n=>n.id===o);return s||r.goals.push(s={id:o,on:!1,targets:null,learned:[]}),s};return{goalOn(r){Z(o=>{let s=a(o,r);s.on=!s.on}),M()},openTarget(r){e.open=e.open===r?null:r,M()},addTarget(r){let[o,s]=r.split("::");Z(n=>{var h;let l=a(n,o),c=H(o),d=(h=l.targets)!=null&&h.length?l.targets:[...Q(c,null,n.child)];d.includes(s)||d.push(s),l.targets=d}),e.query="",M()},removeTarget(r){let[o,s]=r.split("::");Z(n=>{var h;let l=a(n,o),c=H(o),d=((h=l.targets)!=null&&h.length?l.targets:[...Q(c,null,n.child)]).filter(p=>p!==s);l.targets=d.length?d:null}),e.open=null,M()},resetTargets(r){Z(o=>{a(o,r).targets=null}),M()},learned(r){let[o,s]=r.split("::");Z(n=>{let l=a(n,o);l.learned=t(l.learned||[],s)}),M()},real(r){Z(o=>{o.real[r]?delete o.real[r]:o.real[r]=Date.now()}),M()},removePhoto(r){et(st(r),null),M()},async rec(r){e.recording=r,M();try{let o=await gr(3);et(be(r),o),e.message=`Recorded “${r}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,M()},listen(r){F(r,{force:!0})},unrecord(r){et(be(r),null),M()},access(r){Z(o=>{o.child.access=r}),M()},helpStyle(r){Z(o=>{o.child.help=r}),M()},reward(r){Z(o=>{let s=t(o.child.rewards,r);o.child.rewards=s.length?s:o.child.rewards}),M()},letter(r){Z(o=>{o.child.taught=he.filter(s=>t(o.child.taught,r).includes(s))}),M()},exportFile(){let r=new Blob([tr()],{type:"application/json"}),o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",M()},askReset(){e.confirmReset=!e.confirmReset,M()},reset(){Ja(),e.confirmReset=!1,e.message="Everything was cleared from this device.",M()},print(){window.print()},tryVoice(){F("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function Oi(e,t=360){return new Promise((a,r)=>{let o=new Image;o.onload=()=>{let s=document.createElement("canvas"),n=Math.min(o.width,o.height);s.width=s.height=t,s.getContext("2d").drawImage(o,(o.width-n)/2,(o.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(o.src),a(s.toDataURL("image/jpeg",.82))},o.onerror=r,o.src=URL.createObjectURL(e)})}var Pi={today(e){let t=ba(e),a=e.sessions.slice(-1)[0],r=Yo(e),o=e.trials.filter(n=>n.g==="calm-choose").slice(-1)[0],s=e.trials.filter(n=>new Date(n.t).toDateString()===new Date().toDateString()).length;return i` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(n=>{var l;return(l=Y[n])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(n=>{let l=H(n.id);return i`<li>
              <span class="plan-icon">${g(ae[l.template].icon)}</span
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
            ${s?`${s} turns today.`:"No turns yet today."}
            ${a?`Last session: ${Zt(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${o?i`<p class="calm-note">
                ${b(o.x)} Last calm choice: <b>${u(o.x)}</b> (${Zt(o.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(n=>i`<li><b>${H(n.id).activity}:</b> ${H(n.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${r.length?i`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${r.map(n=>i`<li class="tip-${n.kind}">${n.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,r=re(),o=["well done","try again","lets play"];return i` <div class="card">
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
          ${Uo.map(([s,n,l])=>i`<button
                class="option ${a.access===s?"on":""}"
                data-act="access"
                data-arg="${s}"
                aria-pressed="${String(a.access===s)}"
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
              ${[1,2,3,4,5].map(s=>i`<option value="${s}" ${a.activities===s?"selected":""}>${s}</option>`)}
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
          ${Object.values(Y).map(s=>i`<button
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
        ${Hi(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${ur()?"":i`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${o.map(s=>Ko(s,r,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${he.map(s=>i`<button
                class="chip letter ${a.taught.includes(s)?"on":""}"
                data-act="letter"
                data-arg="${s}"
                aria-pressed="${String(!!a.taught.includes(s))}"
              >
                ${s}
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
        ${t.confirmReset?i`<p class="notice warn">
              This removes the profile, goals, practice, photos and recordings from this device.
              <button class="soft-btn danger" data-act="reset">Yes, clear everything</button>
            </p>`:""}
      </div>`},goals(e,t){return i` <p class="intro">
        Choose what to practise. Each session picks the goals practised least recently. Tap a target to see
        its numbers, add a photo or record the word.
      </p>
      ${$e.map(a=>{let r=ce.filter(o=>o.area===a.id);return i`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${r.map(o=>Ei(e,t,o))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,r=Do(e,14,a),o=e.goals.filter(s=>H(s.id)&&e.trials.some(n=>n.g===s.id));return i` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${ce.map(s=>i`<option value="${s.id}" ${a===s.id?"selected":""}>${s.title}</option>`)}
          </select></label
        >
        ${Ri(r)}
        <p class="legend">
          ${Zo.map((s,n)=>i`<span><i style="background:${Go[n]}"></i>${s}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${o.length?o.map(s=>Qi(e,s)):i`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return i` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${$e.map(t=>i`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${ce.filter(a=>a.area===t.id).map(a=>{var o;let r=(o=Ra(e,a.id))==null?void 0:o.on;return i`<article class="lib-card">
                  <span class="lib-icon">${g(ae[a.template].icon)}</span>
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
      </div>`},help(){return i`<div class="card prose">
      <h2>How a session works</h2>
      <p>
        Your child chooses a treat, sees the picture plan at the top, and does a few short activities. Each
        turn earns a star. At the end comes the treat. There is no timer anywhere: take as long as you need,
        and use <b>Break</b> whenever it helps.
      </p>
      <h2>The help button</h2>
      <p>
        Help comes in the same steps everywhere:
        ${Tt.map((e,t)=>i`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function Hi(e){let t=fa();if(!t.length)return"";let a=fr();return i`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(r=>i`<option value="${r.name}" ${e.voiceName===r.name?"selected":""}>
              ${r.name} (${r.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var Ut,Fo;try{(Fo=(Ut=globalThis.speechSynthesis)==null?void 0:Ut.addEventListener)==null||Fo.call(Ut,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&M()})}catch{}function Ko(e,t,a){let r=!!t[be(e)],o=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return i`<li class="rec-row">
    <span>“${o}”</span> ${a.recording===e?i`<span class="recording" role="status">● Recording… speak now</span>`:i`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${r?"Record again":"Record"}
        </button>`}
    ${r?i`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${o}"
          >
            ✕
          </button>`:""}
  </li>`}function Ei(e,t,a){var h,p;let r=Ra(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},o=!!((h=r.targets)!=null&&h.length),s=Q(a,r,e.child),n=new Map(Ft(e,r).map(f=>[f.target,f])),l=Ii(a),c=re(),d=(p=t.open)!=null&&p.startsWith(a.id+"::")?t.open.split("::")[1]:null;return i`<article class="goal ${r.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${g(ae[a.template].icon)}</span>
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
      ${a.evidence?i`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!o?i`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:i`<div class="targets">
            <p class="label">
              Targets
              ${o?i`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:i`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${s.map(f=>{var k;let m=n.get(f),x=(k=r.learned)==null?void 0:k.includes(f);return i`<button
                  class="chip target ${x?"learned":""} ${(m==null?void 0:m.status)==="ready"?"ready":""} ${d===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(d===f)}"
                >
                  ${x?"★ ":""}${Kt(a,f)}${it(f)&&Gt(a)?" 📷":""}${c[be(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${d?Bi(e,t,a,r,d,n.get(d)):""}
            ${Wi(t,a,s,l)}
          </div>`}
  </article>`}function Bi(e,t,a,r,o,s){var d;let n=(d=r.learned)==null?void 0:d.includes(o),l=`${a.id}::${o}`,c=re();return i`<div class="target-panel">
    ${Gt(a)&&ma(o)?i`<div class="tp-pics">${b(o)}${it(o)?b(o,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${Kt(a,o)}</h4>
      <p class="small">
        ${s!=null&&s.tries?`${s.tries} turns. On their own in ${s.ownOfLastFive} of the last ${s.lastFive}. Last: ${Zt(s.lastTime)}.`:"Not practised yet."}
      </p>
      ${(s==null?void 0:s.status)==="ready"?i`<p class="small ready-note">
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
        ${Gt(a)&&ma(o)?i`<label class="soft-btn file-btn"
                >📷 ${it(o)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${o}"
                  class="visually-hidden"
              /></label>
              ${it(o)?i`<button class="soft-btn danger" data-act="removePhoto" data-arg="${o}">
                    Remove photo
                  </button>`:""}`:""}
        ${Gt(a)?Ko(o,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function Wi(e,t,a,r){if(r){let s=r.filter(n=>!a.includes(n));return s.length?i`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${s.map(n=>i`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${Kt(t,n)}
            </button>`)}
      </div>
    </details>`:""}let o=e.query&&e.open===`search:${t.id}`?xr(e.query,18).filter(s=>!a.includes(s)):[];return i`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${o.map(s=>i`<button class="pick" data-act="addTarget" data-arg="${t.id}::${s}">
            ${b(s)}<span>${u(s)}</span>
          </button>`)}
    </div>
    ${e.query&&!o.length?i`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function Ri(e){let o=Math.max(4,...e.map(d=>d.levels.reduce((h,p)=>h+p,0))),s=(640-28*2)/e.length,n=e.map((d,h)=>{let p=172,f=28+h*s+s*.18,m=d.levels.map((k,L)=>{if(!k)return"";let j=k/o*(200-28*2);return p-=j,`<rect x="${f.toFixed(1)}" y="${p.toFixed(1)}" width="${(s*.64).toFixed(1)}" height="${j.toFixed(1)}" fill="${Go[L]}"><title>${d.date.toLocaleDateString()}: ${k} ${Zo[L].toLowerCase()}</title></rect>`}).join(""),x=h%2===0||e.length<10?`<text x="${(f+s*.32).toFixed(1)}" y="192" text-anchor="middle">${d.date.getDate()}</text>`:"";return m+x}).join(""),l=e.reduce((d,h)=>d+h.levels.reduce((p,f)=>p+f,0),0),c=e.reduce((d,h)=>d+h.levels[0],0);return i`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${o}</text>
      ${g(n)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Qi(e,t){let a=H(t.id),r=Ft(e,t).filter(s=>s.tries),o={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return i`<div class="card progress-goal" style="--area:${Ai(a).colour}">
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
          ${r.map(s=>i`<tr>
                <th scope="row">${Kt(a,s.target)}</th>
                <td>${s.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${s.ownOfLastFive/Math.max(1,s.lastFive)*100}%"></i
                  ></span>
                  ${s.ownOfLastFive} of ${s.lastFive}
                </td>
                <td>${s.lastHelp===null?"—":Tt[s.lastHelp]}</td>
                <td class="status-${s.status}">
                  ${a.template==="ask"||a.template==="calm"?"Chosen":o[s.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${s.target}"
                      ${s.real?"checked":""}
                    />
                    ${s.real?Zt(s.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?i`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function Xo(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let r=E(),o=r.child,s=[()=>i`<p>This helps the app talk to your child. It stays on this device.</p>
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
            </div>`,()=>i`<div class="options">
              ${Uo.map(([n,l,c])=>i`<button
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
            >`,()=>i`<p>
              Pick two to four to start. You can change these any time in Goals, and a therapist or teacher
              can help you choose.
            </p>
            ${$e.map(n=>i`<fieldset class="area-pick" style="--area:${n.colour}">
                  <legend>${n.name}</legend>
                  ${ce.filter(l=>l.area===n.id).map(l=>{var d;let c=!!((d=Ra(r,l.id))!=null&&d.on);return i`<button
                      class="pick-goal ${c?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!c)}"
                    >
                      <span class="pg-icon">${g(ae[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>i`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(Y).map(n=>i`<button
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
                ${[1,2,3,4,5].map(n=>i`<option value="${n}" ${o.activities===n?"selected":""}>${n}</option>`)}
              </select></label
            >`][e];return i`<section class="grown setup">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">Set up for your child</h1>
        </header>
        <ol class="steps" aria-label="Steps">
          ${t.map((n,l)=>i`<li
                class="${l===e?"on":l<e?"done":""}"
                ${l===e?i`aria-current="step"`:""}
              >
                ${n}
              </li>`)}
        </ol>
        <div class="card">
          <h2>${t[e]}</h2>
          ${s()}
          <div class="row wizard-nav">
            ${e?i`<button class="soft-btn" data-act="back">← Back</button>`:""}
            ${e<t.length-1?i`<button class="big-btn go" data-act="next">Next →</button>`:i`<button class="big-btn go" data-act="finish">Finish</button>`}
          </div>
        </div>
      </section>`},on:{..._o({}),field:_t().on.field,check:_t().on.check,next(){e++,M(!0)},back(){e--,M(!0)},finish(){Z(r=>{r.child.setUp=!0,r.goals.some(o=>o.on)||r.goals.forEach(o=>o.on=!0)}),location.hash="#/grown/today"}}}}function Jo(e){let t=$(Date.now()),a=4+t.int(6),r=3+t.int(6),o=a+r,s=t.shuffle([o,o+2,o-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(i`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${r}?</h2>
      <div class="gate-answers">
        ${s.map(h=>i`<button class="gate-answer" data-n="${h}">${h}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var h;n.remove(),document.removeEventListener("keydown",d,!0),(h=l==null?void 0:l.focus)==null||h.call(l)},d=h=>h.key==="Escape"&&c();n.addEventListener("click",h=>{let p=h.target.closest("button");if(!p&&h.target===n)return c();if(p){if(p.classList.contains("gate-cancel"))return c();Number(p.dataset.n)===o?(c(),e()):(p.classList.add("nope"),p.disabled=!0)}}),document.addEventListener("keydown",d,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}var es={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function qi(e=E()){return ce.filter(t=>Q(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function ts(){return{title:"All games",render(){let e=qi();return i`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        <div class="games-grid">
          ${$e.flatMap(t=>e.filter(a=>a.area===t.id).map(a=>i`<button
                    class="game-card"
                    style="--area:${t.colour}"
                    data-act="game"
                    data-arg="${a.id}"
                  >
                    <span class="game-icon" aria-hidden="true">${g(ae[a.template].icon)}</span>
                    <b>${a.activity}</b>${es[a.id]?i`<small>${es[a.id]}</small>`:""}
                  </button>`))}
        </div>
      </section>`},on:{game(e){R.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){F("Choose a game.")}}}function Di(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var Qa=!1;function qa(){if(Di())return;let[,e="",t=""]=(location.hash||"#/").split("/"),a=E().child;if((e==="grown"||e==="setup"||e==="try")&&a.lock&&!Qa){ne(Ha()),history.replaceState(null,"","#/"),Jo(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),Qa=!0,qa()});return}if(e==="play")return ne(Ve());if(e==="with"&&z.some(o=>o.id===t))return ne(Ve({kid:t}));if(e==="try"&&H(t))return ne(Ve({tryGoal:t}));if(e==="games")return ne(ts());if(e==="game"&&H(t))return ne(Ve({game:t}));if(e==="grown")return Qa=!0,ne(_t(t||"today"));if(e==="setup")return ne(Xo());ne(Ha())}document.documentElement.dataset.access=E().child.access;rr(document.getElementById("root"));addEventListener("hashchange",qa);qa();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
