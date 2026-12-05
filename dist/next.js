(()=>{var Xi={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ji=e=>String(e??"").replace(/[&<>"']/g,t=>Xi[t]),xt=class{constructor(t){this.text=t}toString(){return this.text}},g=e=>new xt(String(e));function jo(e){return e==null||e===!1?"":e instanceof xt?e.text:Array.isArray(e)?e.map(jo).join(""):Ji(e)}function s(e,...t){let a=e[0];for(let o=0;o<t.length;o++)a+=jo(t[o])+e[o+1];return new xt(a)}var yt=(e,t=document)=>[...t.querySelectorAll(e)];var De=[{id:"3-5",name:"3–5",about:"Short, simple games with lots of pictures"},{id:"5-8",name:"5–8",about:"More to find and remember, counting on, school stories"},{id:"8-12",name:"8–12",about:"Harder puzzles, adding, and real-life moments for older children"}];function ze(e={}){if(De.some(a=>a.id===e.band))return e.band;let t=parseInt(e.age,10);return t>=9?"8-12":t>=6?"5-8":"3-5"}var se=e=>De.findIndex(t=>t.id===ze(e));var Xt=["cup","hat","bag","pen","bed","sun","box","bus","fan","jam","bun","map","pan","pot","cap","net","mug","tap","pin","bin","rug","lid","tub","fig","log","mop"],Ae="satpinmdgockeurhbfljvwxyz".split(""),Jt={s:"sun",a:"apple",t:"tap",p:"pen",i:"ink",n:"net",m:"mug",d:"drum",g:"glove",o:"orange",c:"cup",k:"kite",e:"egg",u:"umbrella",r:"rug",h:"hat",b:"bag",f:"fan",l:"lemon",j:"jam",v:"violin",w:"watch",x:"box",y:"yogurt",z:"zucchini"},je={s:["sun","sock","soap","sink","sofa","sandal"],a:["apple","anchor","abacus","atlas"],t:["tap","tent","tub","tie","table","toast"],p:["pen","pan","pot","pear","pillow","pencil","puppy"],n:["net","nail","napkin","necklace","notebook","newspaper"],m:["mug","mop","map","moon","milk","monkey","mitten"],d:["duck","drum","door","doll","dice","desk"],g:["gate","goggles","guitar","grape","garlic","goal"],c:["cup","cap","can","cake","carrot","coat","comb"],k:["kite","key","kettle","kitten","kiwi","kayak"],e:["egg","elephant","envelope","engine"],r:["rug","ring","rope","rocket","rake","rose"],h:["hat","hammer","hook","horn","helmet","hose"],b:["bag","bed","box","book","bus","banana","bell","bucket"],f:["fan","fork","fig","feather","fence","flag"],l:["lemon","lamp","lid","log","lion","leaf","ladder","lock"]},Je={"wash-hands":{name:"Washing hands",steps:[["tap","Turn on the water"],["soap","Rub on the soap"],["towel","Dry your hands"]]},"brush-teeth":{name:"Brushing teeth",steps:[["toothpaste","Put on toothpaste"],["toothbrush","Brush, brush, brush"],["cup","Rinse with water"]]},"get-dressed":{name:"Getting ready to go out",steps:[["sock","Socks on"],["shoe","Shoes on"],["coat","Coat on"]]},breakfast:{name:"Breakfast",steps:[["bowl","Get a bowl"],["cereal","Pour the cereal"],["milk","Add the milk"],["spoon","Eat with a spoon"]]},bedtime:{name:"Bedtime",steps:[["bathtub","Bath time"],["pajamas","Pyjamas on"],["storybook","A story"],["bed","Sleep tight"]]},garden:{name:"Growing a flower",steps:[["seed","Plant a seed"],["watering-can","Give it water"],["flower","It grows!"]]},rain:{name:"A rainy day",steps:[["raincoat","Raincoat on"],["rain-boot","Boots on"],["umbrella","Open the umbrella"]]}},kt={food:{name:"Food",home:"basket",members:["apple","banana","bread","cheese","carrot","orange","cookie","pear","tomato"]},toys:{name:"Toys",home:"toy-box",members:["ball","teddy-bear","toy-car","doll","kite","toy-train","puppet","balloon"]},clothes:{name:"Clothes",home:"closet",members:["sock","shoe","hat","coat","dress","t-shirt","scarf","glove"]},bathroom:{name:"Bath time",home:"bathtub",members:["soap","towel","toothbrush","sponge","shampoo","washcloth"]},kitchen:{name:"Kitchen",home:"cupboard",members:["plate","bowl","spoon","fork","pan","kettle","mug"]}},$t={cup:"we drink from",book:"we read","teddy-bear":"is soft to hug",clock:"tells us the time",lamp:"gives us light",ball:"we kick and throw",apple:"we can eat",umbrella:"keeps us dry in the rain",toothbrush:"cleans our teeth",spoon:"we eat soup with",shoe:"goes on our foot",key:"opens a door",drum:"makes a loud sound",pencil:"we draw with",towel:"dries us after a bath",hat:"goes on our head"},vt={in:"in",on:"on",under:"under",next:"next to"},Pe={sun:["s","u","n"],cup:["c","u","p"],bed:["b","e","d"],pen:["p","e","n"],map:["m","a","p"],hat:["h","a","t"],mug:["m","u","g"],pin:["p","i","n"],rug:["r","u","g"],net:["n","e","t"],bus:["b","u","s"],jam:["j","a","m"],pot:["p","o","t"],mop:["m","o","p"],log:["l","o","g"],ship:["sh","i","p"],sock:["s","o","ck"],duck:["d","u","ck"],bell:["b","e","ll"],shell:["sh","e","ll"],drum:["d","r","u","m"],flag:["f","l","a","g"],lamp:["l","a","m","p"],tent:["t","e","n","t"],desk:["d","e","s","k"],milk:["m","i","l","k"]};var Ve=[{id:"words",name:"Words & understanding",colour:"#4f7fd1"},{id:"talk",name:"Asking & talking",colour:"#d9765b"},{id:"think",name:"Thinking & order",colour:"#7a9f4f"},{id:"read",name:"Letters & reading",colour:"#8c6bc4"},{id:"focus",name:"Attention & plans",colour:"#d1a23b"},{id:"calm",name:"Calm & body",colour:"#3f9e9a"},{id:"numbers",name:"Numbers & patterns",colour:"#c4613f"},{id:"feel",name:"Feelings & friends",colour:"#c4507f"}],O=e=>({choices:3,trials:3,...e}),ve=[O({id:"know-things",area:"words",template:"find",title:"Knows everyday things",activity:"Shopping",why:"Finds a named object among others: understanding words (receptive vocabulary).",how:"Say the word once, then wait. If the child is unsure, the help button shows the way, step by step.",away:"At home, ask for the same things: “Can you give me the cup?”",evidence:"Teaching word meanings directly, with pictures, real things and repeated chances to use them, helps young children learn words (Marulis & Neuman, 2010, a review of 67 studies). The words still need to be used in everyday life.",targets:["cup","ball","shoe","apple","spoon","hat","book","sock","teddy-bear","banana","toothbrush","key"]}),O({id:"know-food",area:"words",template:"find",title:"Knows foods",activity:"Food shopping",why:"Understands the names of everyday foods.",how:"Name the food during snack time too. Offer real foods to touch and taste when it is safe.",away:"Unpack the shopping together and name each food.",evidence:"Teaching word meanings directly, with pictures and real things, helps young children learn words (Marulis & Neuman, 2010). Name the real foods at snack time too.",targets:["apple","banana","bread","cheese","carrot","egg","orange","milk","cookie","strawberry","tomato","pear"]}),O({id:"know-animals",area:"words",template:"find",title:"Knows animals",activity:"Toy shop",why:"Understands the names of common animals (shown as soft toys).",how:"Make the animal’s sound together after each find.",away:"Find the same animals in a picture book or at the park.",evidence:"Teaching word meanings directly, with pictures and repeated use, helps young children learn words (Marulis & Neuman, 2010).",targets:["puppy","kitten","duck","elephant","monkey","lion","toy-cow","toy-horse","toy-sheep","toy-frog"]}),O({id:"sort-groups",area:"words",template:"sort",title:"Sorts things into groups",activity:"Tidy up",why:"Understands categories: food, toys, clothes, bath time, kitchen.",how:"Name the group as each thing goes in: “Banana is food.”",away:"Tidy toys and clothes into different boxes at home.",evidence:"Talking about what things are for and which group they belong to is a common part of vocabulary teaching; there is no study of this game itself.",targets:["food|toys","clothes|food","bathroom|kitchen","toys|clothes"],groups:kt}),O({id:"in-on-under",area:"words",template:"place",trials:5,title:"Understands in, on, under, next to",activity:"Hide the toy",why:"Follows an instruction with a position word.",how:"Start with “in” and “on”. Add “under” and “next to” when those are easy.",away:"Play hide-and-find with a teddy: “Put teddy under the table.”",evidence:"Position words are often taught to children with language difficulties, but the research on how best to teach them is limited and indirect. Act them out with real toys too.",targets:Object.keys(vt)}),O({id:"ask-want",area:"talk",template:"ask",title:"Asks for things: “I want …”",activity:"Ask Teddy",why:"Builds a two-symbol request, like on an AAC device: “I want” + a thing. The toy the child asks for is the toy they get to play with, so asking has a real result. Once, Teddy gives the wrong toy, and the child practises saying “No, I want …”.",how:"Model it first: tap “I want” and a toy while you say it. Any toy the child asks for is right. If Teddy gives the wrong toy, either answer is fine: “No” fixes it, “Yes” keeps it.",away:"Keep favourite things in sight but out of reach, and wait for a request (spoken, signed or pointed).",evidence:"Grown-ups modelling on the child’s own picture board or device while they talk (aided language modelling) helps children use and understand symbols (Biggs et al., 2018; Sennott et al., 2016). Use the child’s real AAC system for real requests.",targets:["ball","teddy-bear","toy-car","balloon","drum","apple","kite","puppet"],choices:4}),O({id:"ask-more",area:"talk",template:"ask",variant:"more",title:"Asks for “more”",activity:"More, more, more!",why:"Uses “more” to keep a game going, one of the most useful early words. Each “more” adds a block, a balloon or an apple until it is full, then the child knocks the tower down, lets Teddy float up or gives the apples away.",how:"Pause the game and wait. Model “more” on the board while you say it. Wait a few seconds before helping.",away:"At snack time, give a little and wait for “more”.",evidence:"Aided language modelling (pointing to symbols while you talk) helps children learn to use them (Sennott et al., 2016). Use the child’s real AAC system in real play.",targets:["building-block","balloon","apple"],choices:3}),O({id:"routines",area:"think",template:"sequence",title:"Puts a routine in order",activity:"What comes next",why:"Understands the order of everyday routines (first, next, last).",how:"Say the steps with “first … then …”. Use the same words at home.",away:"Take photos of a real routine and put them in order together.",evidence:"Visual schedules and other visual supports are an established evidence-based practice for autistic children (NCAEP, 2020). The real routine at home or school matters more than the game.",targets:Object.keys(Je),routines:Je}),O({id:"spy-clues",area:"think",template:"spy",trials:5,title:"Finds things from a clue",activity:"I spy",why:"Understands what things are for (“something we drink from”).",how:"Give the clue, wait, then the help button shows a picture.",away:"Play I spy at home: “I spy something we sit on.”",evidence:"Talking about what things are for builds word knowledge (Marulis & Neuman, 2010); there is no study of this game itself.",targets:Object.keys($t),clues:$t}),O({id:"letters",area:"read",template:"find",variant:"letter",title:"Knows letters",activity:"Letter shop",why:"Finds a letter by its name, with a picture word to help (s, like sun).",how:"Choose the letters already taught in Settings. Say the letter’s sound as well as its name.",away:"Find the same letters on signs and packets.",evidence:"Knowing letters and their sounds is one of the strongest early predictors of reading, and systematic phonics teaching helps (National Reading Panel, 2000).",targets:null,letters:Ae}),O({id:"build-words",area:"read",template:"build",title:"Builds short words",activity:"Word builder",why:"Puts letters in order to make a short word (sounding out and spelling).",how:"Only words made of taught letters are used. Say each sound as a letter goes in, then blend.",away:"Make the same words with magnetic letters on the fridge.",evidence:"Systematic phonics, including building words from letter sounds, helps children learn to read and spell (National Reading Panel, 2000). Use it alongside a full reading programme.",targets:null,words:Xt}),O({id:"remember-plan",area:"focus",template:"follow",title:"Remembers and follows instructions",activity:"Teddy says",why:"Listens to an instruction with 1, 2 or 3 steps, keeps it in mind and does it in order (working memory for classroom instructions).",how:"Say the instruction once, then wait. Start with 1 or 2 steps. If the child is stuck, the help button shows the steps as pictures, then shows the way.",away:"Give real two-step jobs and show them while you say them: “Put your cup in the sink, then get your shoes.”",evidence:"Children remember spoken instructions better when they carry them out or see them shown (Waterman et al., 2017). Computer memory training improves the trained game but has not been shown to improve following instructions in class (Gathercole et al., 2019; Cortese et al., 2015), so practise with real classroom instructions too.",targets:["1","2","3"]}),O({id:"calm-breathe",area:"calm",template:"calm",title:"Calms down with the breathing flower",activity:"Breathe",why:"Practises a slow, comfortable breath with a picture to follow.",how:"Breathe with the child. Stop if it feels uncomfortable; watching is fine too.",away:"Use the same “smell the flower, blow the candle” breath before a hard moment.",evidence:"Slow breathing can lower stress in the moment, but studies show short-term effects only and mixed results for children. Never insist; watching is fine.",targets:["flower"],trials:1}),O({id:"calm-choose",area:"calm",template:"calm",variant:"choose",title:"Chooses what helps me feel calm",activity:"My calm choice",why:"Tells a grown-up what helps when feelings are big. Something hard happens to Teddy; the child chooses what would help, gives it to Teddy, and breathes slowly with Teddy until Teddy’s feeling meter is back to calm.",how:"Any choice is fine: talk about what helps the child. Breathe along slowly. Offer the chosen thing for real when you can.",away:"Keep a small calm-choice card on the fridge.",evidence:"Visual supports help children communicate and cope (NCAEP, 2020). A chosen calm item only helps if it is really available when feelings are big.",targets:["choose"],trials:2})];ve.push(O({id:"count-5",area:"numbers",template:"count",title:"Counts things to 5",activity:"Count for Teddy",why:"Gives an exact number of things: counting with one number for each thing.",how:"Count out loud together as each thing goes on the plate, touching each one. The last number says how many.",away:"Lay the table together: “We need 3 spoons.”",evidence:"Counting games that practise one number for each thing and “the last number says how many” are part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["1","2","3","4","5"],bands:{"5-8":["3+2","4+3","5+2","2+4","6+3"],"8-12":["8+5","9+4","7+6","6+7","11+5"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),O({id:"count-10",area:"numbers",template:"count",title:"Counts things to 10",activity:"Count to 10",why:"Counts larger groups accurately, up to 10.",how:"Move each thing as you count it, so nothing is counted twice.",away:"Count stairs, buttons or grapes together.",evidence:"Counting practice is part of early maths programmes such as Building Blocks, which improved maths in trials (Clements & Sarama, 2008).",targets:["6","7","8","9","10"],bands:{"5-8":["5+4","6+4","7+3","4+5","8+4"],"8-12":["12+5","9+8","14+4","11+7","10+9"]},things:["apple","strawberry","cookie","ball","building-block","orange","carrot","cupcake","duck","egg"]}),O({id:"patterns",area:"numbers",template:"pattern",title:"Continues a pattern",activity:"Bead patterns",why:"Sees what repeats and what comes next (early maths and reasoning).",how:"Say the pattern out loud with a rhythm: “red, blue, red, blue…”. Clap it together.",away:"Make bead strings, or patterns with spoons and forks on the table.",evidence:"Pattern activities are part of early maths programmes such as Building Blocks (Clements & Sarama, 2008); there is no study of this game itself.",targets:["AB","AAB","ABB","ABC"],bands:{"5-8":["ABB","ABC","AABB","ABBC"],"8-12":["ABCD","AABBC","ABCB","AABC"]}}),O({id:"pairs",area:"focus",template:"pairs",title:"Remembers where things are",activity:"Memory pairs",why:"Turns cards to find pairs: visual memory, attention and taking it step by step.",how:"Start with 2 or 3 pairs. Name each picture as it turns over.",away:"Play pairs with real socks or shoes.",evidence:"Memory games make children better at memory games; studies of memory and attention training show little improvement in schoolwork or attention in class (Cortese et al., 2015). Play it for fun and turn-taking.",targets:["2","3","4","6"],bands:{"5-8":["4","5","6"],"8-12":["6","7","8"]},pool:["apple","ball","cup","duck","teddy-bear","banana","hat","drum","flower","star","moon","balloon"]}),O({id:"feelings",area:"feel",template:"feel",title:"Knows feelings",activity:"How do they feel?",why:"Recognises happy, sad, angry, scared and surprised from a face and a little story, and learns what helps.",how:"Make the face together in a mirror. Talk about a time you felt that way too.",away:"Name feelings in the moment: “You look angry. The tower fell down.”",evidence:"Teaching children to recognise feelings improves recognising feelings in pictures, but it carries over to real life only a little (review, 2022). Talk about real feelings when they happen.",targets:["happy","sad","angry","scared","surprised"]}),O({id:"catch-names",area:"feel",template:"catch",title:"Plays catch with friends: names",activity:"Catch!",why:"Listens for a friend’s name and throws the ball to them (listening, turn-taking).",how:"Play the same game with a real soft ball: say a name, then throw.",away:"Roll a ball back and forth, saying “my turn, your turn”.",evidence:"A listening and turn-taking game; there is no study of this game itself. Play it with a real ball too.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}),O({id:"catch-clues",area:"feel",template:"catch",variant:"clue",title:"Knows how friends are different",activity:"Catch the clue",why:"Finds a friend from a clue about them (“who uses a walker”): listening and learning about difference.",how:"Talk about what each thing helps with: the cane helps Ben find the way, the tablet helps Mia talk.",away:"Notice glasses, wheelchairs and hearing aids out and about, and talk about how they help.",evidence:"A game for talking about difference and the aids friends use; there is no study of this game itself.",targets:["leo","mia","sam","ava","noah","zara","ben","lily"]}));ve.push(O({id:"spot-diff",area:"focus",template:"spot",title:"Compares carefully, place by place",activity:"Spot the difference",why:"Finds what has gone or changed between two pictures of Teddy’s shelves, checking one place at a time (careful looking and comparing). Later rounds have more differences.",how:"Teach the strategy out loud: “Left, then right. Same? Next place.” Point along each shelf together. Praise careful checking, not speed. There is no timer.",away:"Copy a short line of letters or a drawing, then check it place by place against the original.",evidence:"Spot-the-difference practises careful visual comparison. Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015); the useful part to carry into class is the checking routine, as in self-monitoring, which improves on-task behaviour for many children with attention difficulties (Bruhn et al., 2020 review).",targets:["2","3","4"],trials:3}),O({id:"star-grid",area:"focus",template:"grid",title:"Holds a picture in mind",activity:"Remember the pattern",why:"Looks at where the stars are for as long as needed, hides them, then puts them back (visual memory, and using a strategy such as naming the places). Later rounds have more stars and a bigger grid.",how:"Before hiding, help the child say where the stars are (“top corner, middle, bottom”): naming helps remembering. The child chooses when to hide; there is no timer.",away:"Hide 3 toys under cups and ask where each one is; or copy a short pattern of blocks from memory.",evidence:"Memory games like this improve the game itself; reviews find little or no transfer to attention or school work (Melby-Lervåg & Hulme, 2013; Cortese et al., 2015). Use it as a short, enjoyable practice of a strategy (naming where things are), not as a treatment.",targets:["3","4","5"],trials:3}),O({id:"star-hunt",area:"focus",template:"hunt",title:"Looks carefully and checks",activity:"Star hunt",why:"Finds every matching picture among look-alikes, then checks row by row before saying “finished” (careful looking and checking your own work).",how:"Teach the check: “Did I look at every row?” Say it together. Praise the checking, not speed. There is no timer.",away:"Use the same check on worksheets: point along each row before saying “finished”.",evidence:"Teaching children to check and record their own work (self-monitoring) improves on-task behaviour in class for many children with attention difficulties (Bruhn et al., 2020 review). Attention games on their own mostly improve the game itself, not attention in class (Cortese et al., 2015), so use the checking routine in real class work.",targets:["9","12","16"],trials:2}),O({id:"pack-bag",area:"focus",template:"pack",title:"Uses a checklist to get ready",activity:"Pack my bag",why:"Follows a picture checklist to pack for a trip, leaves out what is not needed, and checks the list before closing the bag (planning and organising).",how:"Point to each picture on the list and say it. If the child closes the bag too soon, the game checks the list with them.",away:"Make a real picture checklist for the school bag and check it together each evening.",evidence:"Visual supports such as picture checklists and schedules are an established evidence-based practice for autistic children (NCAEP, 2020). Checklists and self-management help organisation in class for children with attention difficulties; results are modest and depend on using them every day.",targets:["school","swim","rain","picnic","snow","art"],trials:2}),O({id:"number-track",area:"numbers",template:"track",title:"Counts on along a number track",activity:"Number track",why:"Plays a board game on a straight, numbered track: spin 1 or 2, move on and say the numbers on the squares (number order and size).",how:"Say the numbers on the squares as the counter moves (“5, 6”), not “1, 2”. Play it as a real board game when you can.",away:"Play snakes and ladders, or draw a 1 to 10 track with chalk and hop along it.",evidence:"Playing a linear number board game for a few short sessions improved preschool children’s number line estimates, counting on and number comparison (Ramani & Siegler, 2008). Effects were measured soon after playing.",targets:["5","10"],trials:1}),O({id:"first-sounds",area:"read",template:"sounds",title:"Hears the first sound in a word",activity:"Sound match",why:"Matches pictures that start with the same sound, with the letter in sight (s, like sun: sock).",how:"Say the words slowly and stretch the first sound: “sss-un, sss-ock”. Only the letters already taught are used.",away:"Play “I spy something that starts with sss” at home, with the letter written down.",evidence:"Teaching children to hear sounds in words, especially together with letters, helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null,trials:3}),O({id:"social-words",area:"feel",template:"social",title:"Knows what to say to friends",activity:"What could I say?",why:"Chooses what to say in a playground moment (joining in, waiting for a turn, saying sorry) and sees how the friend feels.",how:"Read the story together. Talk about the friend’s face after each choice. Then practise the same words in real play.",away:"Before playtime, choose one sentence to try (“Can I play too?”), then talk about how it went.",evidence:"Social narratives and social skills training are established evidence-based practices for autistic children (NCAEP, 2020). Skills learned on a screen do not carry over to the playground by themselves, so practise them in real play with a grown-up nearby.",targets:["join","turn","fall","drawing","bump"],bands:{"5-8":["join","fall","bump","lose","rules","drawing"],"8-12":["lose","rules","newkid","group","fall","bump"]}}),O({id:"move-plan",area:"calm",template:"move",title:"Plans a movement, does it and checks",activity:"Plan it, do it",why:"Learns a real movement (throwing, balancing, jumping, catching, zipping a coat) with Goal, Plan, Do, Check: build the plan, do it for real while saying each step, then check and change the plan if it was tricky.",how:"Have the things ready (a beanbag and a box, a soft ball, a coat). Stay close and do the moves together. The app cannot see the movement: “I did it” is the child’s own check, so watch and talk about it.",away:"Use the same four words for any hard everyday task: “What’s the goal? What’s the plan? Do it. Check: did it work?”",evidence:"For children with coordination difficulties (DCD), practising the real task with a goal–plan–do–check strategy (CO-OP) and other task-oriented approaches are recommended over general exercises (international DCD recommendations; Blank et al., 2019). The real practice happens away from the screen; the game only guides it.",targets:["throw","balance","jump","catch","coat"],trials:2}),O({id:"ask-help",area:"talk",template:"help",title:"Asks for help instead of getting upset",activity:"I need help",why:"Something the child wants is stuck (a jar lid, a high shelf, a stuck zip). The child tries, finds it stuck, and gives Teddy the “Help please” card. Teddy helps right away.",how:"Have a real “help” card or sign ready too. In daily life, set up small stuck moments on purpose and help quickly when the child asks, in any way (card, sign, word or device).",away:"When the child gets upset at a stuck thing, calmly show the help sign, wait a moment for them to use it, and then help straight away.",evidence:"Teaching a child a quick, easy way to ask for help or a break instead of getting upset (functional communication training) is one of the best-supported practices for autistic children and children with challenging behaviour (NCAEP review, Hume et al., 2021). The asking has to work in real life every time.",targets:["jar","shelf","zip","bottle","paint"]}),O({id:"story-time",area:"words",template:"story",title:"Shares a picture book and talks about it",activity:"Story time",why:"A short picture book read together. On each page the child answers a question with a picture, guesses what happens next, or talks about their own life.",how:"Read the words aloud (or let the voice read). After the child answers, add a little more: “Yes, a duck! The duck is swimming.” Wait for the child; then praise and repeat what they said.",away:"With any book: ask “What’s that?”, “What happens next?” and “Have you done that?”, and add a few words to each answer.",evidence:"Shared reading where the grown-up asks questions, expands answers and lets the child do more of the talking (dialogic reading) improves young children’s spoken vocabulary, less so for children at greatest risk (National Early Literacy Panel, 2008; Mol et al., 2008). The talk with the grown-up is the active part.",targets:["rain","picnic","birthday","bedtime","beach"],trials:1}),O({id:"watch-do",area:"calm",template:"model",title:"Watches a routine step by step, then does it",activity:"Watch and do",why:"Teddy shows an everyday routine (washing hands, brushing teeth, getting ready to go out, setting the table) one step at a time. Then the child does it for real and moves each card into the Done row.",how:"Do the “Watch” part on the screen, then go to the sink, the door or the table and do the routine. Keep the device nearby so the child can tick off each step after doing it.",away:"Film yourself or the child doing a routine in short steps on your phone and watch it together before trying it.",evidence:"Video modelling (watching someone do a skill, then doing it) is an evidence-based practice for autistic children (NCAEP review, Hume et al., 2021). This game models with pictures, step by step, rather than with video; a short video of the real routine can be even better.",targets:["wash","teeth","out","table"],trials:2}),O({id:"ten-frame",area:"numbers",template:"tenframe",title:"Makes 10 on a ten-frame",activity:"Ten-frame",why:"Put a number of red counters in the ten-frame, check, fill the rest with blue, and find how many more make 10: “7 and 3 make 10.”",how:"Count out loud together as each counter goes in. Point out the full row of five: “That’s 5, and 2 more is 7.” Use a real egg box or ice-cube tray as a ten-frame too.",away:"Make 10 with real things: 6 spoons on the table, how many more for 10?",evidence:"Early maths programmes that teach seeing amounts in structured patterns (such as five- and ten-frames) and part–whole relations have good trial evidence for young children, including those at risk of maths difficulties (Building Blocks; Jordan et al., 2012).",targets:["3","4","5","6","7","8","9"]}),O({id:"story-retell",area:"talk",template:"retell",title:"Retells a story: who, where, problem, ending",activity:"Tell the story",why:"Listen to a short story told in five picture cards, put each card in the story map (who, where, problem, what they did, ending) and then tell the story to the grown-up.",how:"Read each card aloud. During the retell, point to the cards in order and let the child use their own words. Help with “What was the problem?” rather than telling it for them.",away:"After a trip or a day at school, tell it with the same five questions: who, where, what went wrong, what did you do, how did it end?",evidence:"Teaching story structure with visual story-grammar cards and practising retelling (narrative intervention) is promising for children with language disorders, but the evidence is still emerging (Petersen, 2011). The retelling is done to a person, not to the device.",targets:["kite","sock","hat","cake","bus"],trials:1}),O({id:"sound-boxes",area:"read",template:"soundbox",title:"Hears each sound in a word, then spells it",activity:"Sound boxes",why:"One box for each sound in a picture word. First push a counter into a box for each sound while saying it (“s … u … n”), then put the letters in the boxes.",how:"Say the word slowly, stretching each sound, and push a counter for each one together. Some words have letters that go together for one sound (“sh”, “ck”, “ll”). Only words with taught letters are used.",away:"Use three cups or squares on paper and some coins to push for the sounds in words at home.",evidence:"Teaching children to split words into their sounds, especially together with letters (for example with Elkonin sound boxes), helps early reading and spelling (National Reading Panel, 2000). It works best in short, regular sessions as part of a full reading programme.",targets:null}),O({id:"feelings-scale",area:"feel",template:"thermo",title:"Rates how big a feeling is and picks what helps",activity:"Feelings thermometer",why:"Something hard happens to a friend (a loud alarm, a lost teddy, a friend says no). The child shows how big the feeling would be on the thermometer, then chooses something that helps; the thermometer goes down.",how:"Every rating is fine: talk about why. Practise the helpful choices together when calm (breathe, squeeze hands, ask for help), so they are ready when needed.",away:"Put a simple 1–5 thermometer and the child’s own “what helps” cards on the wall, and use them at calm times first.",evidence:"Recognising how strong a feeling is and planning what to do are parts of CBT programmes for anxiety, which help autistic children in trials (Sukhodolsky et al., 2013; later reviews found smaller effects). Feelings scales on their own are widely used but have little direct research.",targets:["alarm","lost","no","spill","new","wait"],bands:{"5-8":["alarm","lose","left","test","spill","new"],"8-12":["lose","left","test","chat","mistake","alarm"]},trials:2}),O({id:"take-turns",area:"feel",template:"turns",title:"Takes turns with a grown-up",activity:"My turn, your turn",why:"The child and a grown-up build a tower or a train together, one piece each. Whoever has the star adds a piece and passes the star; after the grown-up’s turn the child shows which piece is new.",how:"Sit side by side and really play. Say “My turn… your turn” and wait. When the child shows the new piece, look at it together and talk about it.",away:"Take turns with real blocks, a ball or a toy car, and use the same words: “My turn… your turn.”",evidence:"Play where a grown-up follows the child’s lead and builds turn-taking and shared attention (for example JASPER) has good support for young autistic children (Kasari et al., 2006, 2014; NCAEP review, Hume et al., 2021). The help comes from the grown-up playing along; the app only gives the structure.",targets:["tower","train"],trials:1}));var q=e=>ve.find(t=>t.id===e),Tt=["know-things","sort-groups","ask-want","routines"];function Z(e,t,a){var o,r;return(o=t==null?void 0:t.targets)!=null&&o.length?t.targets:(r=e.bands)!=null&&r[ze(a)]?e.bands[ze(a)]:e.id==="letters"?e.letters.filter(i=>a.taught.includes(i)):e.id==="first-sounds"?Object.keys(je).filter(i=>a.taught.includes(i)):e.id==="sound-boxes"?Object.keys(Pe).filter(i=>Pe[i].join("").split("").every(n=>a.taught.includes(n))):e.id==="build-words"?e.words.filter(i=>[...i].every(n=>a.taught.includes(n))):e.targets}var ea="spotmatch-next-v1",Pa="spotmatch-next-media-v1",Oa=3e3;function es(){return{name:"",age:"",band:"",access:"touch",voice:!0,talk:"short",sounds:!0,rate:.85,voiceName:"",calm:!1,help:"least",rewards:["bubbles","music","garden"],activities:3,taught:["s","a","t","p","i","n","m","d","g","o","c","k","e","u","r","h","b","f","l"],lock:!1,setUp:!1}}function No(){return{version:1,child:es(),goals:Tt.map(e=>({id:e,on:!0,targets:null,learned:[]})),trials:[],sessions:[],real:{}}}var Ha=()=>globalThis.AppStorage;function Co(e){var t;try{let a=(t=Ha())==null?void 0:t.getItem(e);return a?JSON.parse(a):null}catch{return null}}function St(e,t){var a;try{(a=Ha())==null||a.setItem(e,JSON.stringify(t))}catch{}}function Io(e){var a,o;let t=No();return!e||e.version!==1?t:{...t,...e,child:{...t.child,...e.child,...((a=e.child)==null?void 0:a.rate)===.9?{rate:.85}:{},...String((o=e.child)==null?void 0:o.rewards)==="bubbles,music"?{rewards:t.child.rewards}:{}},goals:Array.isArray(e.goals)?e.goals.filter(r=>r&&typeof r.id=="string"):t.goals,trials:Array.isArray(e.trials)?e.trials.slice(-Oa):[],sessions:Array.isArray(e.sessions)?e.sessions.slice(-500):[],real:e.real&&typeof e.real=="object"?e.real:{}}}var he=Io(Co(ea)),et=Co(Pa)||{},Ea=new Set,Ia=!1,D=()=>he,ge=()=>et;function ee(e){e(he),he.trials.length>Oa&&(he.trials=he.trials.slice(-Oa)),Ia||(Ia=!0,queueMicrotask(()=>{Ia=!1,St(ea,he);for(let t of Ea)t(he)}))}function Mt(e,t){t?et[e]=t:delete et[e],St(Pa,et)}function Oo(){he=No(),et={},St(ea,he),St(Pa,et);for(let e of Ea)e(he)}function Po(){var e,t;return((t=(e=Ha())==null?void 0:e.status)==null?void 0:t.call(e))||{persistent:!1,pending:0,damaged:[]}}var Ho=()=>JSON.stringify({app:"spot-and-match-next",exported:new Date().toISOString(),state:he},null,2);function Eo(e){let t=JSON.parse(e),a=Io(t==null?void 0:t.state);if(!(t!=null&&t.state)||a.version!==1)throw Error("This file is not a Spot & Match practice file.");he=a,St(ea,he);for(let o of Ea)o(he)}var oe=null,U=null;function Bo(e){oe=e,oe.addEventListener("click",as),oe.addEventListener("pointerdown",rs),document.addEventListener("keydown",ls,!0),oe.addEventListener("change",os),oe.addEventListener("pointerover",ds),oe.addEventListener("pointerout",cs)}function ye(e){var t;(t=U==null?void 0:U.unmount)==null||t.call(U),qo(),U=e,j(!0)}function j(e=!1){var o,r,i,n;if(!U||!oe)return;let t=document.activeElement,a=!e&&t&&oe.contains(t)?ts(t):null;oe.innerHTML=String(U.render()),U.title&&(document.title=U.title+" · Spot & Match"),a?(o=oe.querySelector(a))==null||o.focus({preventScroll:!0}):e&&(window.scrollTo(0,0),(i=(r=oe.querySelector("[autofocus], h1"))==null?void 0:r.focus)==null||i.call(r,{preventScroll:!0})),(n=U.mounted)==null||n.call(U,oe),ns()}function ts(e){let t=e.closest("[data-act]");if(!t)return e.id?"#"+CSS.escape(e.id):null;let a=t.dataset.arg;return`[data-act="${CSS.escape(t.dataset.act)}"]`+(a!==void 0?`[data-arg="${CSS.escape(a)}"]`:"")}var aa=!1;function as(e){var o;if(aa){aa=!1,e.preventDefault();return}let t=e.target.closest("[data-act]");if(!t||!oe.contains(t)||t.disabled||t.getAttribute("aria-disabled")==="true")return;let a=(o=U==null?void 0:U.on)==null?void 0:o[t.dataset.act];a&&(e.preventDefault(),a(t.dataset.arg,t,e))}function os(e){var o,r;let t=e.target.closest("[data-change]");if(!t||!oe.contains(t))return;let a=t.type==="checkbox"?t.checked:t.type==="file"?t.files:t.value;(r=(o=U==null?void 0:U.on)==null?void 0:o[t.dataset.change])==null||r.call(o,a,t,e)}var E=null;function rs(e){var a;let t=e.target.closest("[data-drag]");!t||!(U!=null&&U.drop)||t.disabled||e.button>0||(E={el:t,x:e.clientX,y:e.clientY,id:e.pointerId,ghost:null},(a=t.setPointerCapture)==null||a.call(t,e.pointerId),t.addEventListener("pointermove",Wo),t.addEventListener("pointerup",is,{once:!0}),t.addEventListener("pointercancel",Qo,{once:!0}))}function Wo(e){if(!E)return;let t=e.clientX-E.x,a=e.clientY-E.y;if(!E.ghost&&Math.hypot(t,a)<10)return;if(!E.ghost){let r=E.el.getBoundingClientRect();E.ghost=E.el.cloneNode(!0),E.ghost.classList.add("drag-ghost"),E.ghost.removeAttribute("data-act"),Object.assign(E.ghost.style,{width:r.width+"px",height:r.height+"px",left:r.left+"px",top:r.top+"px"}),document.body.append(E.ghost),E.el.classList.add("drag-source"),E.offset={x:E.x-r.left,y:E.y-r.top}}E.ghost.style.transform=`translate(${t}px, ${a}px)`;let o=Ro(e.clientX,e.clientY);yt("[data-drop].drop-over",oe).forEach(r=>r!==o&&r.classList.remove("drop-over")),o==null||o.classList.add("drop-over")}function Ro(e,t){var o;E!=null&&E.ghost&&(E.ghost.style.visibility="hidden");let a=(o=document.elementFromPoint(e,t))==null?void 0:o.closest("[data-drop]");return E!=null&&E.ghost&&(E.ghost.style.visibility=""),a&&oe.contains(a)?a:null}function is(e){var r;if(!E)return;let t=!!E.ghost,a=t?Ro(e.clientX,e.clientY):null,o=E.el.dataset.drag;Qo(),t&&(aa=!0,setTimeout(()=>aa=!1,0),a&&((r=U==null?void 0:U.drop)==null||r.call(U,o,a.dataset.drop,a)))}function Qo(){var e;E&&(E.el.removeEventListener("pointermove",Wo),E.el.classList.remove("drag-source"),(e=E.ghost)==null||e.remove(),yt(".drop-over",oe).forEach(t=>t.classList.remove("drop-over")),E=null)}var oa=null,ta=-1,ss=()=>yt(".scan-zone [data-act]:not([disabled]), .scan-zone .scan-extra",oe).filter(e=>e.offsetParent!==null);function ns(){if(qo(),D().child.access!=="switch"||!oe.querySelector(".scan-zone"))return;ta=-1;let e=()=>{let t=ss();yt(".scan-on",oe).forEach(a=>a.classList.remove("scan-on")),t.length&&(ta=(ta+1)%t.length,t[ta].classList.add("scan-on"))};e(),oa=setInterval(e,1800)}function qo(){clearInterval(oa),oa=null}function ls(e){if(!oa||![" ","Enter"].includes(e.key))return;let t=oe.querySelector(".scan-on");t&&(e.preventDefault(),e.stopPropagation(),t.click())}var Ba=null;function ds(e){if(D().child.access!=="dwell")return;let t=e.target.closest(".scan-zone [data-act]");!t||t.disabled||(clearTimeout(Ba),t.classList.add("dwell-on"),Ba=setTimeout(()=>{t.classList.remove("dwell-on"),t.click()},1300))}function cs(e){let t=e.target.closest("[data-act]");t==null||t.classList.remove("dwell-on"),clearTimeout(Ba)}var N=[{id:"leo",name:"Leo",skin:"#8d5a3b",hair:"#1f1b18",style:"curly",shirt:"#f2b134",pants:"#3f6fb5",extra:"wheelchair",hello:"Hi! I’m Leo. Zoom, zoom!",gain:"Practise joining in and taking turns",problem:"I don’t know how to join in at playtime, so I often play on my own.",course:{title:"Joining in",goals:["social-words","take-turns","catch-names","feelings","catch-clues"]},offer:"These games help me practise what to say to friends and how to take turns."},{id:"mia",name:"Mia",skin:"#f1c6a6",hair:"#c8642e",style:"bunches",shirt:"#7cc4a4",pants:"#5b4b8a",extra:"aac",hello:"Hello! I talk with my tablet.",gain:"Practise asking for what you want and for help",problem:"My friends don’t always understand what I want to say.",course:{title:"Asking with my tablet",goals:["ask-want","ask-help","ask-more","know-food","know-things"]},offer:"These games help me ask for what I want, and ask for help when I’m stuck."},{id:"sam",name:"Sam",skin:"#c98d62",hair:"#3b2a20",style:"short",shirt:"#e2675b",pants:"#2f4858",extra:"ear",hello:"Hi! My ear defenders keep it quiet.",gain:"Practise noticing big feelings and calming down",problem:"When the classroom gets loud, my body feels too much and I can’t calm down.",course:{title:"Calm body",goals:["feelings-scale","calm-breathe","feelings","calm-choose"]},offer:"These games help me notice how big my feelings are, calm my body and say how I feel."},{id:"ava",name:"Ava",skin:"#5c3a26",hair:"#0f0d0c",style:"puffs",shirt:"#b98ad9",pants:"#f0a34a",extra:"glasses",hello:"Hello! I can see you!",gain:"Practise seeing numbers and counting on",problem:"Numbers get muddled in my head when we do maths.",course:{title:"Number games",goals:["ten-frame","number-track","count-5","patterns","count-10"]},offer:"These games help me see numbers, make 10 and count on."},{id:"noah",name:"Noah",skin:"#f6d2b8",hair:"#e8c36a",style:"short",shirt:"#4f9fd9",pants:"#5f7d3a",extra:"hearing",hello:"Hi! I hear you with my hearing aids.",gain:"Practise new words, stories and directions",problem:"The teacher says lots of words I don’t know, and then I don’t know what to do.",course:{title:"Words and stories",goals:["story-time","story-retell","in-on-under","spy-clues","know-animals"]},offer:"These games help me learn words, enjoy stories, tell them back and follow directions."},{id:"zara",name:"Zara",skin:"#b97c55",hair:"#2a1b14",style:"long",shirt:"#ef8fb0",pants:"#365f8f",extra:"walker",hello:"Hello! Step, step, step!",gain:"Practise hearing sounds and matching letters",problem:"Letters and sounds are tricky for me when we learn to read.",course:{title:"Sounds and letters",goals:["first-sounds","sound-boxes","letters","build-words"]},offer:"These games help me hear each sound in a word and match it to letters."},{id:"ben",name:"Ben",skin:"#e9b48e",hair:"#6b4128",style:"spiky",shirt:"#55b08a",pants:"#36454f",extra:"cane",hello:"Hi! Tap, tap goes my cane.",gain:"Practise planning moves, step by step",problem:"My body doesn’t do what I plan. Catching, balancing and zipping my coat are hard.",course:{title:"Plan and move",goals:["move-plan","watch-do","pack-bag","routines"]},offer:"These games help me plan a move, do everyday jobs step by step and check them."},{id:"lily",name:"Lily",skin:"#f3cfae",hair:"#2b1d16",style:"bob",shirt:"#f4d35e",pants:"#8a5bb8",extra:"spinner",hello:"Hello! Watch my spinner spin!",gain:"Practise focus: look, listen and check",problem:"In class I keep looking around. I can’t keep my mind on the work the teacher gives me.",course:{title:"Focus games",goals:["star-hunt","spot-diff","remember-plan","star-grid","pairs"]},offer:"These games help me look carefully, listen and check my work."}],R="#2e3a3f";function ps(e){let t=e.hair;switch(e.style){case"curly":return`<g fill="${t}">${[[48,34],[60,26],[74,24],[88,28],[98,38],[42,46],[102,50]].map(([a,o])=>`<circle cx="${a}" cy="${o}" r="12"/>`).join("")}</g>`;case"bunches":return`<path d="M40 56Q40 22 70 22Q100 22 100 56Q92 38 70 36Q48 38 40 56Z" fill="${t}"/><circle cx="32" cy="50" r="11" fill="${t}"/><circle cx="108" cy="50" r="11" fill="${t}"/><circle cx="38" cy="44" r="4" fill="#ef6f8f"/><circle cx="102" cy="44" r="4" fill="#ef6f8f"/>`;case"puffs":return`<circle cx="44" cy="28" r="15" fill="${t}"/><circle cx="96" cy="28" r="15" fill="${t}"/><path d="M40 56Q40 26 70 26Q100 26 100 56Q90 40 70 40Q50 40 40 56Z" fill="${t}"/>`;case"long":return`<path d="M36 100Q30 40 70 24Q110 40 104 100L96 100Q98 52 70 40Q42 52 44 100Z" fill="${t}"/><path d="M40 54Q44 28 70 26Q96 28 100 54Q86 40 70 40Q54 40 40 54Z" fill="${t}"/>`;case"spiky":return`<path d="M40 52L44 30L54 40L60 22L70 36L80 22L86 40L96 30L100 52Q86 38 70 38Q54 38 40 52Z" fill="${t}"/>`;case"bob":return`<path d="M36 74Q32 26 70 24Q108 26 104 74L94 74Q96 46 70 40Q46 42 46 74Z" fill="${t}"/><path d="M42 50Q54 40 66 44L70 34Q52 30 42 50Z" fill="${t}"/>`;default:return`<path d="M40 54Q42 26 70 24Q98 26 100 54Q88 38 70 38Q52 38 40 54Z" fill="${t}"/>`}}var Ra={happy:{mouth:"M60 69Q70 80 80 69",brows:""},sad:{mouth:"M61 76Q70 68 79 76",brows:"M51 51L63 47M77 47L89 51",extra:'<path d="M55 64Q53 69 55 71Q58 71 57 66Z" fill="#7cc4e8"/>'},angry:{mouth:"M61 75Q70 71 79 75",brows:"M51 46L64 51M76 51L89 46"},scared:{mouth:"M62 75Q65 72 68 75T74 75T80 75",brows:"M51 47Q57 42 63 46M77 46Q83 42 89 47",eyes:4.6},surprised:{mouth:"",brows:"M51 45Q57 40 63 44M77 44Q83 40 89 45",eyes:4.4,open:!0}},Lt=Object.keys(Ra);function Qa(e,t="happy"){let a=Ra[t]||Ra.happy,o=a.eyes||3.6,r=a.open?`<ellipse class="kid-smile" cx="70" cy="74" rx="5" ry="6.5" fill="${R}"/>`:`<path class="kid-smile" d="${a.mouth}" fill="none" stroke="${R}" stroke-width="2.6" stroke-linecap="round"/>`;return`<circle cx="70" cy="58" r="31" fill="${e.skin}" stroke="${R}" stroke-width="2.5"/>${ps(e)}<g class="kid-eyes"><circle cx="59" cy="58" r="${o}" fill="${R}"/><circle cx="81" cy="58" r="${o}" fill="${R}"/></g>${a.brows?`<path class="kid-brows" d="${a.brows}" fill="none" stroke="${R}" stroke-width="2.6" stroke-linecap="round"/>`:""}<circle cx="52" cy="68" r="5" fill="#f08a8a" opacity=".35"/><circle cx="88" cy="68" r="5" fill="#f08a8a" opacity=".35"/>${r}${a.extra||""}`}function Do(e,t="wave"){return t==="hold"?`<path d="M46 102Q36 122 52 132M94 102Q104 122 88 132" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`:`<path class="kid-arm-l" d="M46 102Q30 116 16 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/><path class="kid-arm-r" d="M94 102Q110 116 124 128" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`}var qa=e=>`<path d="M46 96Q70 86 94 96L98 146H42Z" fill="${e.shirt}" stroke="${R}" stroke-width="2.5" stroke-linejoin="round"/>`,hs=e=>`<rect x="50" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${R}" stroke-width="2.5"/><rect x="74" y="144" width="16" height="40" rx="6" fill="${e.pants}" stroke="${R}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="12" ry="5" fill="${R}"/><ellipse cx="83" cy="188" rx="12" ry="5" fill="${R}"/>`;function Wa(e,t,a="",o){return`${hs(e)}${qa(e)}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Qa(e,o)}${Do(e,t)}${a}`}function tt(e){switch(e.extra){case"wheelchair":return`<g class="kid-wheel"><circle cx="58" cy="160" r="32" fill="none" stroke="${R}" stroke-width="5"/><circle cx="58" cy="160" r="25" fill="none" stroke="#9aa8ad" stroke-width="2"/><path d="M58 128V192M26 160H90M35 137L81 183M81 137L35 183" stroke="#9aa8ad" stroke-width="2"/><circle cx="58" cy="160" r="5" fill="${R}"/></g><circle cx="112" cy="186" r="6" fill="${R}"/><path d="M38 96V142H102V180H116M102 142L112 180" fill="none" stroke="${R}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M36 92L26 86" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`;case"aac":return`<g class="kid-tablet"><rect x="46" y="110" width="48" height="34" rx="5" fill="#e9eef2" stroke="${R}" stroke-width="2.5"/><g class="kid-tablet-keys">${[0,1,2,3,4,5].map(t=>`<rect x="${51+t%3*14}" y="${115+Math.floor(t/3)*13}" width="10" height="9" rx="2" fill="${["#f2b134","#7cc4a4","#ef8fb0","#4f9fd9","#e2675b","#b98ad9"][t]}"/>`).join("")}</g></g>`;case"ear":return`<path d="M38 56Q38 18 70 18Q102 18 102 56" fill="none" stroke="#3a7cc2" stroke-width="6" stroke-linecap="round"/><rect x="30" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${R}" stroke-width="2"/><rect x="96" y="48" width="14" height="22" rx="7" fill="#3a7cc2" stroke="${R}" stroke-width="2"/>`;case"glasses":return'<g fill="none" stroke="#8a4fbf" stroke-width="3"><circle cx="59" cy="58" r="9"/><circle cx="81" cy="58" r="9"/></g><path d="M68 58H72M50 56L40 54M90 56L100 54" stroke="#8a4fbf" stroke-width="3"/>';case"hearing":return`<path d="M38 54Q32 58 36 68Q40 72 42 66" fill="#f2c36b" stroke="${R}" stroke-width="1.5"/><path d="M102 54Q108 58 104 68Q100 72 98 66" fill="#f2c36b" stroke="${R}" stroke-width="1.5"/>`;case"walker":return`<path d="M18 124V184M122 124V184M18 124H122M18 150H32M108 150H122" fill="none" stroke="#7a8a8f" stroke-width="5" stroke-linecap="round"/><circle cx="18" cy="187" r="5" fill="${R}"/><circle cx="122" cy="187" r="5" fill="${R}"/>`;case"cane":return`<path class="kid-cane" d="M124 128L134 190" stroke="#f4f4f4" stroke-width="5" stroke-linecap="round"/><path d="M131 172L134 190" stroke="#d64545" stroke-width="5" stroke-linecap="round"/><path d="M124 128L134 190" fill="none" stroke="${R}" stroke-width="1" opacity=".35"/><g fill="#2e3a3f"><circle cx="59" cy="58" r="8"/><circle cx="81" cy="58" r="8"/></g><path d="M67 58H73" stroke="${R}" stroke-width="3"/>`;case"spinner":return`<g class="kid-spinner" transform-origin="124 126"><circle cx="124" cy="116" r="6" fill="#4f9fd9"/><circle cx="115" cy="131" r="6" fill="#e2675b"/><circle cx="133" cy="131" r="6" fill="#7cc4a4"/><circle cx="124" cy="126" r="4" fill="${R}"/></g>`;default:return""}}function V(e,t="happy",a=""){let o;if(a==="hold"&&e.extra!=="wheelchair"&&e.extra!=="aac"){let r=e.extra==="spinner"?"":e.extra==="cane"?tt(e).slice(tt(e).indexOf("<g fill")):tt(e);o=`${Wa(e,"hold","",t)}${r}`}else e.extra==="wheelchair"?o=`${tt(e)}<path d="M56 140H100V176" fill="none" stroke="${e.pants}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="104" cy="178" rx="10" ry="4.5" fill="${R}"/>${qa(e).replace("V146","")}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Qa(e,t)}${Do(e,a==="hold"?"hold":"wave")}`:e.extra==="aac"?o=Wa(e,"hold",tt(e),t):o=`${Wa(e,"wave","",t)}${tt(e)}`;return`<svg viewBox="0 0 140 200" aria-hidden="true" class="kid-art kid-${e.extra} mood-${t}"><ellipse cx="70" cy="194" rx="46" ry="5" fill="#2e3a3f" opacity=".12"/>${o}</svg>`}function zt(e,t="happy"){let a='<path d="M26 -2V150M114 -2V150" stroke="#8a6a4a" stroke-width="3"/>',o=`<rect x="20" y="146" width="100" height="9" rx="3" fill="#b8865a" stroke="${R}" stroke-width="2"/>`,r=`<rect x="50" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${R}" stroke-width="2.5"/><rect x="74" y="150" width="16" height="34" rx="6" fill="${e.pants}" stroke="${R}" stroke-width="2.5"/><ellipse cx="57" cy="188" rx="11" ry="5" fill="${R}"/><ellipse cx="83" cy="188" rx="11" ry="5" fill="${R}"/>`,i=`<path d="M46 102Q34 108 28 116M94 102Q106 108 112 116" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`;return`<svg viewBox="-12 -14 164 222" aria-hidden="true" class="kid-art kid-on-swing mood-${t}"><path d="M-6 204L10 -8H130L146 204" fill="none" stroke="#6f7f86" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><g class="kid-swing">${a}${qa(e)}${o}${r}<rect x="62" y="84" width="16" height="12" fill="${e.skin}"/>${Qa(e,t)}${i}</g></svg>`}var At=null,Fo=e=>"voice:"+String(e).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim(),He=Fo;function Be(){var e;try{At==null||At.pause()}catch{}At=null;try{(e=globalThis.speechSynthesis)==null||e.cancel()}catch{}}function X(e,{force:t=!1}={}){let a=D().child;if(!e||!a.voice&&!t)return Promise.resolve();Be();let o=ge()[Fo(e)];if(o)return new Promise(i=>{let n=new Audio(o);At=n,n.onended=n.onerror=()=>i(),n.play().catch(()=>i())});let r=globalThis.speechSynthesis;return!r||typeof SpeechSynthesisUtterance!="function"?Promise.resolve():new Promise(i=>{let n=new SpeechSynthesisUtterance(String(e)),l=Uo();l&&(n.voice=l),n.lang=(l==null?void 0:l.lang)||"en-GB",n.rate=a.rate||.85,n.pitch=.95,n.volume=.9,n.onend=n.onerror=()=>i();try{r.speak(n)}catch{i()}setTimeout(i,9e3)})}var fs=/female|woman|samantha|serena|kate|martha|libby|sonia|maisie|hazel|susan|jenny|aria|emma|ava|allison|karen|moira|tessa|fiona|victoria|zira|catherine|natasha|clara|joanna|amy|olivia|siri.*voice 2|google uk english female|google us english/i,us=/\bmale\b|daniel|alex\b|fred|arthur|oliver|rishi|george|ryan|guy|thomas|aaron|gordon|lee\b|james|david|mark|brian|eddy|reed|rocko|grandpa|ralph|albert|junior/i,gs=/natural|neural|enhanced|premium|online|wavenet|siri/i,ms=/bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|zarvox|bahh|wobble/i;function Da(){var e;try{return(((e=globalThis.speechSynthesis)==null?void 0:e.getVoices())||[]).filter(t=>/^en([-_]|$)/i.test(t.lang)&&!ms.test(t.name))}catch{return[]}}function Vo(e){let t=0;return fs.test(e.name)&&(t+=40),us.test(e.name)&&(t-=60),gs.test(e.name)&&(t+=30),/^en[-_]gb/i.test(e.lang)?t+=8:/^en[-_](us|au|ie|ca|nz)/i.test(e.lang)&&(t+=4),/google/i.test(e.name)&&(t+=6),/compact|espeak/i.test(e.name)&&(t-=20),t}var at=null;function Uo(e=D().child.voiceName){let t=Da();if(!t.length)return null;if(e){let a=t.find(o=>o.name===e);if(a)return a}return at&&t.includes(at)||(at=[...t].sort((a,o)=>Vo(o)-Vo(a))[0]),at}var Go=()=>{var e;return((e=Uo(""))==null?void 0:e.name)||""},ra,Yo;try{(Yo=(ra=globalThis.speechSynthesis)==null?void 0:ra.addEventListener)==null||Yo.call(ra,"voiceschanged",()=>at=null)}catch{}var Zo=()=>typeof SpeechSynthesisUtterance=="function"&&!!globalThis.speechSynthesis;async function _o(e=3){let t=await navigator.mediaDevices.getUserMedia({audio:!0}),a=[],o=new MediaRecorder(t);o.ondataavailable=n=>a.push(n.data);let r=new Promise(n=>o.onstop=n);o.start(),setTimeout(()=>o.stop(),e*1e3),await r,t.getTracks().forEach(n=>n.stop());let i=new Blob(a,{type:o.mimeType||"audio/webm"});return new Promise(n=>{let l=new FileReader;l.onload=()=>n(l.result),l.readAsDataURL(i)})}var Te=null,jt=null;function Ko(){if(Te)return Te.state==="suspended"&&Te.resume().catch(()=>{}),Te;let e=globalThis.AudioContext||globalThis.webkitAudioContext;if(!e)return null;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Te=new e;let t=Te.createDynamicsCompressor();return t.threshold.value=-14,t.ratio.value=4,jt=Te.createGain(),jt.gain.value=.9,jt.connect(t).connect(Te.destination),Te.state==="suspended"&&Te.resume().catch(()=>{}),Te}function bs(){let e=Ko();if(e)try{let t=e.createBuffer(1,1,22050),a=e.createBufferSource();a.buffer=t,a.connect(e.destination),a.start(0)}catch{}}try{let e=()=>{bs(),removeEventListener("pointerdown",e,!0),removeEventListener("keydown",e,!0)};addEventListener("pointerdown",e,!0),addEventListener("keydown",e,!0)}catch{}var Va=()=>!!D().child.sounds;function Ne(e,t,a,{type:o="sine",gain:r=.3,dur:i=.5,partials:n=[],sweep:l=0}){let c=e.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(r,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+i),c.connect(jt),[[1,1],...n].forEach(([d,p])=>{let h=e.createOscillator(),f=e.createGain();h.type=o,h.frequency.setValueAtTime(t*d,a),l&&h.frequency.exponentialRampToValueAtTime(Math.max(30,t*d*l),a+i),f.gain.value=p,h.connect(f).connect(c),h.start(a),h.stop(a+i+.05)})}function ws(e,t,{dur:a=.12,gain:o=.25,freq:r=1800}={}){let i=Math.floor(e.sampleRate*a),n=e.createBuffer(1,i,e.sampleRate),l=n.getChannelData(0);for(let h=0;h<i;h++)l[h]=(Math.random()*2-1)*(1-h/i);let c=e.createBufferSource(),d=e.createBiquadFilter(),p=e.createGain();c.buffer=n,d.type="bandpass",d.frequency.value=r,p.gain.value=o,c.connect(d).connect(p).connect(jt),c.start(t)}var xs={marimba:(e,t,a)=>Ne(e,t,a,{gain:.42,dur:.6,partials:[[4,.25],[10,.06]]}),bell:(e,t,a)=>Ne(e,t*2,a,{gain:.24,dur:1.4,partials:[[2.76,.35],[5.4,.15],[8.9,.06]]}),flute:(e,t,a)=>Ne(e,t*2,a,{type:"sine",gain:.3,dur:.55,partials:[[2,.12]]}),guitar:(e,t,a)=>Ne(e,t,a,{type:"triangle",gain:.4,dur:.8,partials:[[2,.3],[3,.12]]}),trumpet:(e,t,a)=>Ne(e,t,a,{type:"sawtooth",gain:.12,dur:.5,partials:[[2,.3]]}),sax:(e,t,a)=>Ne(e,t,a,{type:"square",gain:.1,dur:.6,partials:[[2,.4],[3,.1]]}),violin:(e,t,a)=>Ne(e,t*2,a,{type:"sawtooth",gain:.09,dur:.8,partials:[[1.003,.8]]}),banjo:(e,t,a)=>Ne(e,t*2,a,{type:"triangle",gain:.4,dur:.35,partials:[[3,.3],[5,.1]]}),drum:(e,t,a)=>{Ne(e,160,a,{gain:.7,dur:.35,sweep:.35}),ws(e,a,{dur:.08,gain:.18,freq:900})},piano:(e,t,a)=>Ne(e,t,a,{type:"triangle",gain:.42,dur:.9,partials:[[2,.4],[3,.15],[4,.08]]})};function We(e,t="marimba",a=.09){if(!Va())return;let o=Ko();if(o)try{e.forEach((r,i)=>xs[t](o,r,o.currentTime+.02+i*a))}catch{}}var ot=[262,294,330,392,440,523,587,659,784,880],Y={tap:()=>We([880],"flute"),right:()=>We([523,659,784],"marimba",.08),again:()=>We([392,330],"guitar",.12),token:()=>We([784,1047],"bell",.08),finish:()=>We([523,659,784,1047,1319],"marimba",.1),pop:()=>We([700+Math.random()*500],"flute"),note:(e,t="marimba")=>We([ot[(e%ot.length+ot.length)%ot.length]],t),instrument:(e,t)=>We([t],e)};var ia=e=>new Promise(t=>setTimeout(t,e)),me=()=>document.documentElement.dataset.motion==="reduce"||typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function $(e=Date.now()){let t=Math.abs(Math.floor(e))%2147483646+1,a=()=>(t=t*16807%2147483647)/2147483647;return{next:a,int:o=>Math.floor(a()*o),pick:o=>o[Math.floor(a()*o.length)],shuffle(o){let r=[...o];for(let i=r.length-1;i>0;i--){let n=Math.floor(a()*(i+1));[r[i],r[n]]=[r[n],r[i]]}return r}}}var Ya=(e=Date.now())=>new Date(e).toISOString().slice(0,10);var Xo=()=>(typeof vocabularyData<"u"?vocabularyData:globalThis.vocabularyData)||{objects:[],categories:[]},ys=null,sa=()=>ys||(ys=new Map(Xo().objects.map(e=>[e.id,e]))),Fa=e=>sa().has(e),u=e=>{var t;return(((t=sa().get(e))==null?void 0:t.label)||String(e)).replace(/-/g," ")},Nt=e=>"photo:"+e,Ct=e=>!!ge()[Nt(e)];function b(e,{photo:t=!1,cls:a=""}={}){let o=t&&ge()[Nt(e)];if(o)return s`<img class="pic photo ${a}" src="${o}" alt="${u(e)}" draggable="false" />`;let r=sa().get(e);return r?s`<img
    class="pic ${a}"
    src="${r.image}?v=${r.revision||1}"
    alt="${u(e)}"
    draggable="false"
    width="240"
    height="240"
  />`:s`<span class="pic missing ${a}">${u(e)}</span>`}function na(e){let t=sa().get(e);return t?`${t.image}?v=${t.revision||1}`:""}function Jo(e,t=40){let a=e.trim().toLowerCase();return a?Xo().objects.filter(o=>{var r;return o.label.toLowerCase().includes(a)||((r=o.aliases)==null?void 0:r.some(i=>i.toLowerCase().includes(a)))}).slice(0,t).map(o=>o.id):[]}var ks=(e,t)=>e.trials.reduce((a,o)=>o.g===t&&o.t>a?o.t:a,0);function Ua(e){let t=e.goals.filter(a=>a.on&&q(a.id));return t.length||(t=Tt.map(a=>({id:a,on:!0,targets:null,learned:[]}))),t=t.filter(a=>Z(q(a.id),a,e.child).length>0),t.map(a=>({e:a,last:ks(e,a.id)})).sort((a,o)=>a.last-o.last).slice(0,Math.max(1,e.child.activities||3)).map(a=>a.e)}function er(e,t=Date.now()){return{seed:t,index:0,reward:null,activities:Ua(e).map((a,o)=>({goalId:a.id,trials:q(a.id).trials,done:0,bag:[],seed:t+o*101}))}}function Ga(e,t,a=Date.now()){let o=t.filter(i=>{let n=q(i),l=e.goals.find(c=>c.id===i);return n&&Z(n,l,e.child).length>0}),r=o.length?o:Tt.slice(0,2);return{seed:a,index:0,reward:null,activities:r.map((i,n)=>({goalId:i,trials:q(i).trials,done:0,bag:[],seed:a+n*101}))}}function tr(e,t=Date.now()){let a=q(e);return{seed:t,index:0,reward:null,single:!0,activities:[{goalId:e,trials:a.trials,done:0,bag:[],seed:t}]}}function S(e,t,a,o,r,i=[]){let n=Z(a,t,e.child),l=((t==null?void 0:t.learned)||[]).filter(m=>n.includes(m)),c=n.filter(m=>!l.includes(m)),d=$(r+o*7),p=m=>e.trials.filter(x=>x.g===a.id&&x.x===m).length,h=o%3===2&&l.length?l:c.length?c:n;return d.shuffle(h.filter(m=>!i.includes(m))).sort((m,x)=>p(m)-p(x))[0]??d.pick(n)}var te="#2e3a3f",la="#c98f5e";function ne({holding:e="",mood:t="happy",arms:a,legs:o,behind:r="",wear:i=""}={}){let n="#c98f5e",l="#efd2b0";return`<svg viewBox="0 0 140 200" class="teddy" aria-hidden="true"><ellipse cx="70" cy="196" rx="44" ry="5" fill="${te}" opacity=".12"/>${r}<circle cx="40" cy="30" r="15" fill="${n}" stroke="${te}" stroke-width="2.5"/><circle cx="100" cy="30" r="15" fill="${n}" stroke="${te}" stroke-width="2.5"/><circle cx="40" cy="30" r="7" fill="${l}"/><circle cx="100" cy="30" r="7" fill="${l}"/>${o??`<rect x="48" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${te}" stroke-width="2.5"/><rect x="74" y="150" width="18" height="40" rx="8" fill="${n}" stroke="${te}" stroke-width="2.5"/>`}<path d="M40 98Q70 84 100 98L104 156H36Z" fill="#5fa8d3" stroke="${te}" stroke-width="2.5"/><path d="M54 104H86V130H54Z" fill="#fff4d8" stroke="${te}" stroke-width="2"/><circle cx="70" cy="58" r="34" fill="${n}" stroke="${te}" stroke-width="2.5"/><ellipse cx="70" cy="70" rx="17" ry="13" fill="${l}"/><circle cx="58" cy="54" r="4" fill="${te}"/><circle cx="82" cy="54" r="4" fill="${te}"/><path d="M64 64Q70 60 76 64L70 70Z" fill="${te}"/>${t==="upset"?`<path d="M62 78Q70 72 78 78" fill="none" stroke="${te}" stroke-width="2.5" stroke-linecap="round"/><path d="M50 47L61 43M90 47L79 43" stroke="${te}" stroke-width="2.5" stroke-linecap="round"/>`:t==="ok"?`<path d="M63 76H77" stroke="${te}" stroke-width="2.5" stroke-linecap="round"/>`:`<path d="M62 74Q70 80 78 74" fill="none" stroke="${te}" stroke-width="2.5" stroke-linecap="round"/>`}${i}${a??`<path d="M40 104Q24 122 34 138M100 104Q116 122 106 138" fill="none" stroke="${n}" stroke-width="13" stroke-linecap="round"/>`}${e}</svg>`}var da=`<svg viewBox="0 0 160 110" aria-hidden="true" class="basket-art"><path d="M30 36Q80 -18 130 36" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M12 40H148L132 104H28Z" fill="#d79a55" stroke="${te}" stroke-width="3" stroke-linejoin="round"/><path d="M20 58H140M24 76H136M28 94H132M46 40L52 104M80 40V104M114 40L108 104" stroke="#b37a3e" stroke-width="3"/></svg>`,ar=e=>`<svg viewBox="0 0 160 120" aria-hidden="true" class="box-art"><path d="M14 40H146V112H14Z" fill="${e}" stroke="${te}" stroke-width="3"/><path d="M14 40L34 18H126L146 40" fill="${e}" stroke="${te}" stroke-width="3" stroke-linejoin="round" opacity=".85"/><path d="M14 40H146" stroke="${te}" stroke-width="3"/></svg>`,or=`<svg viewBox="0 0 600 320" aria-hidden="true" class="place-art"><rect width="600" height="320" rx="24" fill="#eef5fb"/><rect y="250" width="600" height="70" fill="#e3cfa9"/><path d="M0 250H600" stroke="#c9b083" stroke-width="3"/><rect x="290" y="40" width="120" height="90" rx="8" fill="#cfe6f2" stroke="#a88a63" stroke-width="5"/><path d="M350 40V130M290 85H410" stroke="#a88a63" stroke-width="4"/><rect x="50" y="150" width="230" height="18" rx="6" fill="#b8865a" stroke="${te}" stroke-width="3"/><path d="M70 168V296M260 168V296" stroke="#8f6a43" stroke-width="12" stroke-linecap="round"/><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="${te}" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/><path d="M440 214Q490 160 540 214" fill="none" stroke="#8a5a2b" stroke-width="6"/></svg>`,rr='<svg viewBox="0 0 600 380" aria-hidden="true" class="room-art"><rect width="600" height="380" rx="22" fill="#f6eedd"/><rect y="262" width="600" height="118" fill="#e3caa1"/><path d="M0 262H600" stroke="#cdb185" stroke-width="4"/><ellipse cx="304" cy="346" rx="236" ry="26" fill="#a9c4a3"/><rect x="402" y="44" width="136" height="112" rx="8" fill="#cfe6ef" stroke="#a88a63" stroke-width="6"/><path d="M470 44V156M402 100H538" stroke="#a88a63" stroke-width="5"/><rect x="392" y="156" width="156" height="12" rx="4" fill="#b88d5e"/><rect x="40" y="128" width="168" height="12" rx="4" fill="#a97f52"/><rect x="40" y="208" width="168" height="12" rx="4" fill="#a97f52"/><path d="M48 128V262M200 128V262" stroke="#8f6a43" stroke-width="8"/><rect x="226" y="252" width="176" height="14" rx="5" fill="#b8865a"/><path d="M240 266V326M388 266V326" stroke="#94693f" stroke-width="10" stroke-linecap="round"/></svg>',ca=[{x:86,y:128,w:78},{x:164,y:128,w:78},{x:124,y:208,w:70},{x:470,y:156,w:74},{x:276,y:252,w:78},{x:354,y:252,w:78},{x:170,y:352,w:92},{x:440,y:352,w:92}],ir=`<svg viewBox="0 0 600 300" aria-hidden="true" class="shop-art"><rect width="600" height="300" rx="22" fill="#fbf1de"/><path d="M0 28Q75 4 150 28T300 28T450 28T600 28V0H0Z" fill="#ef8f6b"/><path d="M0 28Q75 4 150 28" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="20" y="128" width="560" height="14" rx="5" fill="#b8865a" stroke="${te}" stroke-width="2"/><rect x="20" y="268" width="560" height="14" rx="5" fill="#b8865a" stroke="${te}" stroke-width="2"/></svg>`,rt=(e=!0)=>`<svg viewBox="0 0 48 48" aria-hidden="true" class="token-star ${e?"on":""}"><path d="M24 4l6 13 14 1.6-10.5 9.4 3.1 13.8L24 34.8 11.4 41.8l3.1-13.8L4 18.6 18 17z" fill="${e?"#ffc93c":"#ffffff"}" stroke="${e?"#d99a00":"#c9d3d6"}" stroke-width="2.5" stroke-linejoin="round"/></svg>`,B=e=>`<svg viewBox="0 0 64 64" aria-hidden="true" class="act-icon">${e}</svg>`,y={find:B('<path d="M14 24H50L46 54H18Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3"/><path d="M22 24Q32 6 42 24" fill="none" stroke="#8a5a2b" stroke-width="4"/><circle cx="26" cy="20" r="6" fill="#e2675b"/><circle cx="38" cy="18" r="6" fill="#f2b134"/>'),sort:B('<rect x="6" y="30" width="24" height="24" rx="3" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="30" width="24" height="24" rx="3" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><circle cx="18" cy="20" r="7" fill="#e2675b"/><rect x="40" y="12" width="12" height="12" rx="2" fill="#f2b134"/>'),sequence:B('<rect x="4" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="18" width="16" height="26" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="12" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">1</text><text x="32" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">2</text><text x="52" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">3</text>'),build:B('<rect x="4" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="24" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><rect x="44" y="22" width="17" height="20" rx="4" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><text x="12.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">c</text><text x="32.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">a</text><text x="52.5" y="37" font-size="14" text-anchor="middle" font-weight="700" fill="#2e3a3f">t</text>'),place:B('<rect x="6" y="26" width="34" height="6" rx="2" fill="#b8865a"/><path d="M10 32V54M36 32V54" stroke="#8f6a43" stroke-width="5"/><circle cx="23" cy="47" r="7" fill="#e2675b"/><path d="M44 40H60L57 56H47Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="2"/>'),spy:B('<circle cx="26" cy="26" r="16" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="4"/><path d="M38 38L56 56" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><circle cx="21" cy="21" r="5" fill="#fff"/>'),ask:B('<path d="M6 10H58V42H30L18 54V42H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="12" y="16" width="18" height="20" rx="3" fill="#ef8f6b"/><rect x="34" y="16" width="18" height="20" rx="3" fill="#7cc4a4"/>'),calm:B('<circle cx="32" cy="26" r="8" fill="#f2b134"/>'+[0,60,120,180,240,300].map(e=>`<ellipse cx="32" cy="12" rx="6" ry="10" fill="#ef8fb0" transform="rotate(${e} 32 26)"/>`).join("")+'<circle cx="32" cy="26" r="8" fill="#f2b134"/><path d="M32 34V58M32 48Q42 40 46 44" stroke="#5f9e5f" stroke-width="4" fill="none"/>'),bubbles:B('<circle cx="22" cy="38" r="14" fill="#cdeefc" stroke="#5aa9d6" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#e7d8ff" stroke="#9c7ad6" stroke-width="3"/><circle cx="46" cy="48" r="7" fill="#d8f5e3" stroke="#5fb88a" stroke-width="3"/><circle cx="17" cy="32" r="3" fill="#fff"/>'),music:B('<path d="M22 46V14L50 8V40" fill="none" stroke="#2e3a3f" stroke-width="4"/><ellipse cx="16" cy="46" rx="8" ry="6" fill="#8a5bb8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#e2675b"/>'),count:B('<ellipse cx="32" cy="46" rx="26" ry="9" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="22" cy="38" r="7" fill="#e2675b"/><circle cx="34" cy="36" r="7" fill="#e2675b"/><circle cx="46" cy="38" r="7" fill="#e2675b"/><text x="32" y="20" font-size="16" font-weight="800" text-anchor="middle" fill="#2e3a3f">3</text>'),pairs:B('<rect x="6" y="12" width="22" height="30" rx="4" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="22" width="22" height="30" rx="4" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="47" cy="37" r="6" fill="#f2b134"/><path d="M12 20L22 34M22 20L12 34" stroke="#fff" stroke-width="2"/>'),pattern:B('<path d="M4 34H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="10" cy="34" r="6" fill="#e2675b"/><rect x="18" y="28" width="12" height="12" rx="2" fill="#4f9fd9"/><circle cx="38" cy="34" r="6" fill="#e2675b"/><rect x="46" y="28" width="12" height="12" rx="2" fill="#fff" stroke="#2e3a3f" stroke-width="2" stroke-dasharray="3 2"/>'),feel:B('<circle cx="22" cy="30" r="14" fill="#ffd76a" stroke="#2e3a3f" stroke-width="3"/><path d="M15 33Q22 40 29 33" fill="none" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="44" cy="36" r="14" fill="#9fd3f2" stroke="#2e3a3f" stroke-width="3"/><path d="M37 42Q44 36 51 42" fill="none" stroke="#2e3a3f" stroke-width="2.5"/>'),catch:B('<path d="M10 50Q32 2 54 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="50" cy="40" r="10" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M50 30A10 10 0 0 1 59 36L50 40Z" fill="#e2675b"/><path d="M41 36A10 10 0 0 1 50 30V40Z" fill="#4f9fd9"/><path d="M50 50A10 10 0 0 1 41 44L50 40Z" fill="#ffd76a"/>'),garden:B('<path d="M32 50V24" stroke="#4f9a5a" stroke-width="4"/><path d="M32 40Q22 34 20 38Q24 44 32 42" fill="#6dbb6d"/><circle cx="32" cy="18" r="10" fill="#ef8fb0" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="18" r="4" fill="#f2c53d"/><path d="M18 46H46L42 60H22Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/>'),spot:B('<rect x="4" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><rect x="34" y="12" width="26" height="36" rx="4" fill="#f6eedd" stroke="#2e3a3f" stroke-width="3"/><circle cx="17" cy="26" r="6" fill="#e2675b"/><circle cx="47" cy="26" r="9" fill="none" stroke="#e2675b" stroke-width="3" stroke-dasharray="4 3"/><rect x="11" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/><rect x="41" y="36" width="12" height="8" rx="2" fill="#4f9fd9"/>'),grid:B('<rect x="8" y="8" width="48" height="48" rx="6" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M24 8V56M40 8V56M8 24H56M8 40H56" stroke="#2e3a3f" stroke-width="2.5"/><path d="M16 11L18 15L22 15.5L19 18L20 22L16 20L12 22L13 18L10 15.5L14 15Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M48 27L50 31L54 31.5L51 34L52 38L48 36L44 38L45 34L42 31.5L46 31Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/><path d="M32 43L34 47L38 47.5L35 50L36 54L32 52L28 54L29 50L26 47.5L30 47Z" fill="#f2c53d" stroke="#b98d12" stroke-width="1.2"/>'),hunt:B('<path d="M24 8L28.7 18.5L40 19.6L31.5 27.2L34 38.4L24 32.6L14 38.4L16.5 27.2L8 19.6L19.3 18.5Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="40" r="12" fill="none" stroke="#2e3a3f" stroke-width="4"/><path d="M49 49L58 58" stroke="#2e3a3f" stroke-width="6" stroke-linecap="round"/>'),follow:B('<path d="M6 8H44V30H22L12 40V30H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M13 16H37M13 23H30" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M30 40H58L54 58H34Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="34" r="7" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),track:B('<rect x="2" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="14" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="26" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><rect x="38" y="34" width="12" height="14" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="2.5"/><rect x="50" y="34" width="12" height="14" fill="#ffe08a" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="32" cy="22" r="8" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M26 30H38" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),sounds:B('<rect x="4" y="12" width="26" height="30" rx="5" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><text x="17" y="35" font-size="22" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#8c6bc4">s</text><circle cx="46" cy="27" r="11" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><path d="M46 8V12M46 42V46M27 27H31M61 27H65" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/><path d="M10 52Q32 60 54 52" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),pack:B('<path d="M22 18Q22 8 32 8Q42 8 42 18" fill="none" stroke="#2e3a3f" stroke-width="4"/><rect x="12" y="18" width="40" height="40" rx="9" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="20" y="36" width="24" height="14" rx="3" fill="#86aee8" stroke="#2e3a3f" stroke-width="2.5"/><path d="M47 4L52 10L60 0" fill="none" stroke="#3f9e5a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),social:B('<circle cx="18" cy="40" r="11" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><circle cx="46" cy="40" r="11" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M13 43Q18 47 23 43M41 43Q46 47 51 43" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M6 4H38V20H20L13 27V20H6Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M12 12H32" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'),move:B('<circle cx="30" cy="10" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M30 18L28 36M28 36L18 54M28 36L40 50L46 58M29 24L14 18M29 24L46 16" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="52" cy="10" r="6" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/>'),help:B('<rect x="6" y="22" width="24" height="32" rx="6" fill="#cfe6ef" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="14" width="28" height="10" rx="3" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><path d="M42 58V30M42 30Q42 22 47 22Q52 22 52 30V44M52 32Q52 26 56 26Q60 26 60 32V48Q60 58 50 58H42" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M36 10L40 4M46 12L52 8" stroke="#f2a533" stroke-width="3" stroke-linecap="round"/>'),story:B('<path d="M32 16Q20 8 6 12V52Q20 48 32 56Q44 48 58 52V12Q44 8 32 16Z" fill="#fff" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M32 16V56" stroke="#2e3a3f" stroke-width="3"/><circle cx="19" cy="28" r="6" fill="#f2c53d"/><path d="M10 42L18 34L26 42" fill="#7cc4a4"/><path d="M38 26H52M38 33H52M38 40H48" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/>'),model:B('<circle cx="18" cy="22" r="10" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><circle cx="11" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="25" cy="13" r="4" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M6 56Q6 36 18 36Q30 36 30 56Z" fill="#c68b5e" stroke="#2e3a3f" stroke-width="3"/><path d="M34 30H44" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M40 24L46 30L40 36" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="22" r="7" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M47 56Q47 34 54 34Q61 34 61 56Z" fill="#7cc4a4" stroke="#2e3a3f" stroke-width="3"/>'),tenframe:B('<rect x="4" y="16" width="56" height="32" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><path d="M15 16V48M26 16V48M37 16V48M48 16V48M4 32H60" stroke="#2e3a3f" stroke-width="2"/><circle cx="9.5" cy="24" r="4" fill="#e2675b"/><circle cx="20.5" cy="24" r="4" fill="#e2675b"/><circle cx="31.5" cy="24" r="4" fill="#e2675b"/><circle cx="42.5" cy="24" r="4" fill="#e2675b"/><circle cx="53.5" cy="24" r="4" fill="#e2675b"/><circle cx="9.5" cy="40" r="4" fill="#e2675b"/><circle cx="20.5" cy="40" r="4" fill="#e2675b"/><circle cx="31.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="42.5" cy="40" r="4" fill="#4f9fd9"/><circle cx="53.5" cy="40" r="4" fill="#4f9fd9"/>'),retell:B('<rect x="4" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="8" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="4" y="36" width="24" height="22" rx="3" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="36" y="36" width="24" height="22" rx="3" fill="#ffe08a" stroke="#2e3a3f" stroke-width="3"/><circle cx="16" cy="19" r="5" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2"/><path d="M48 13L49 23M48 26V27" stroke="#e2675b" stroke-width="4" stroke-linecap="round"/><path d="M12 47L16 51L23 42" fill="none" stroke="#3f9e5a" stroke-width="3" stroke-linecap="round"/><path d="M42 54V40H54L50 45L54 50H42" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/>'),soundbox:B('<rect x="4" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="23" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><rect x="42" y="26" width="18" height="20" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="13" cy="36" r="5" fill="#8c6bc4"/><circle cx="32" cy="36" r="5" fill="#8c6bc4"/><text x="51" y="42" font-size="15" font-family="sans-serif" font-weight="700" text-anchor="middle" fill="#2e3a3f">n</text><path d="M14 18Q32 6 50 18" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-dasharray="3 3"/>'),thermo:B('<rect x="22" y="4" width="16" height="42" rx="8" fill="#fff" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="50" r="10" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="26" y="24" width="8" height="22" fill="#e2675b"/><path d="M42 12H50M42 22H50M42 32H50" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20Q8 12 14 12" fill="none" stroke="#7cc4a4" stroke-width="4" stroke-linecap="round"/><path d="M8 30L14 36L8 42" fill="none" stroke="#4f9fd9" stroke-width="3" stroke-linecap="round"/>'),turns:B('<rect x="22" y="44" width="20" height="14" rx="2" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="30" width="20" height="14" rx="2" fill="#4f9fd9" stroke="#2e3a3f" stroke-width="3"/><rect x="22" y="16" width="20" height="14" rx="2" fill="#f2c53d" stroke="#2e3a3f" stroke-width="3"/><circle cx="9" cy="48" r="6" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="2.5"/><circle cx="55" cy="44" r="7" fill="#c68b5e" stroke="#2e3a3f" stroke-width="2.5"/><path d="M52 6L54.4 11L60 11.6L55.8 15.4L57 21L52 18L47 21L48.2 15.4L44 11.6L49.6 11Z" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5" stroke-linejoin="round"/>'),done:B('<circle cx="32" cy="32" r="26" fill="#7cc4a4"/><path d="M20 33L29 42L45 24" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')};var sr={id:"find",icon:y.find,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag),l=$(r+o*13),c=Math.max(2,(t.child.calm?e.choices-1:e.choices)+(o>1&&!t.child.calm?1:0)+se(t.child)),d=l.shuffle(Z(e,a,t.child).filter(p=>p!==n)).slice(0,c-1);return{target:n,items:l.shuffle([n,...d]),letter:e.variant==="letter",photoTurn:o%2===1,last:o>=(i.trials||3)-1,phase:"find"}},say:e=>e.phase==="pay"?"Everything is in the basket. Take the basket to the till to pay.":e.letter?`Find the letter ${e.target}. ${e.target}, like ${Jt[e.target]}.`:`Can you find the ${u(e.target)}?`,model:e=>e.phase==="pay"?"Move the basket to the till.":e.letter?`Here is the letter ${e.target}.`:`Here is the ${u(e.target)}.`,cue:e=>e.phase==="pay"?'[data-act="pay"]':`[data-act="pick"][data-arg="${e.target}"]`,view(e,t,a){let o=i=>e.letter?s`<span class="letter-card">${i}</span>`:b(i,{photo:e.photoTurn}),r=e.letter?s`<b class="bubble-letter">${e.target}</b>`:t.level>=3?b(e.target,{photo:e.photoTurn,cls:"bubble-pic"}):"";return s`<div class="shop">
      <div class="shop-shelf">
        ${g(ir)}
        ${[e.items.slice(0,Math.ceil(e.items.length/2)),e.items.slice(Math.ceil(e.items.length/2))].map((i,n)=>s`<div class="shop-row row-${n}">
              ${i.map(l=>s`<button
                    class="thing ${t.wrongId===l?"nope":""} ${e.phase==="pay"&&l===e.target?"bought":""}"
                    data-act="pick"
                    data-arg="${l}"
                    data-drag="${l}"
                    aria-label="${e.letter?"Letter "+l:u(l)}"
                  >
                    ${o(l)}
                  </button>`)}
            </div>`)}
      </div>
      <div class="shop-counter">
        <div class="speech">
          ${e.phase==="pay"?s`<span class="speech-word">Time to pay!</span>`:s`${e.letter?"Letter":s`<span class="speech-word">${u(e.target)}</span>`} ${r}`}
        </div>
        <div class="teddy-wrap">${g(ne())}</div>
        ${e.phase==="pay"?s`<button class="till" data-act="pay" data-drop="till" aria-label="The till: pay here">
              ${b("cash-register")}<b>Till</b>
            </button>`:""}
        <div
          class="basket ${e.phase==="pay"?"to-pay":""}"
          role="img"
          data-drop="basket"
          ${e.phase==="pay"?g('data-drag="basket"'):""}
          aria-label="Teddy's basket: ${a.bag.length} things"
        >
          ${g(da)}
          <div class="basket-items">
            ${a.bag.map(i=>s`<span class="in-basket"
                  >${e.letter?s`<span class="letter-card small">${i}</span>`:b(i)}</span
                >`)}
          </div>
        </div>
      </div>
    </div>`},act:{pick(e,t,a,o){if(e.phase==="find")return a!==e.target?(t.wrongId=a,t.wrongSay=e.letter?`That is the letter ${a}. Find the letter ${e.target}.`:`That is the ${u(a)}. Find the ${u(e.target)}.`,"wrong"):(o.bag.push(a),e.last?(e.phase="pay",t.sayNow=e.letter?`Yes! The letter ${e.target}. That is everything!`:`Yes! The ${u(e.target)} goes in the basket. That is everything!`,"step"):"right")},pay(e,t,a,o){if(e.phase==="pay")return e.phase="paid",t.sayNow=`Beep! Teddy pays for ${o.bag.length} things.`,"right"}},drop(e,t,a,o,r){return a==="basket"?o==="till"?this.act.pay(e,t,null,r):void 0:o==="basket"?this.act.pick(e,t,a,r):void 0},praise:e=>e.phase==="paid"?"Shopping done! Teddy says thank you for helping.":e.letter?`Yes! The letter ${e.target}.`:`Yes! The ${u(e.target)} goes in the basket.`};var $s={food:"food",toys:"toys",clothes:"clothes",bathroom:"bath things",kitchen:"kitchen things"},nr=(e,t)=>{var a;return $s[t]||((a=e==null?void 0:e.groups[t])==null?void 0:a.name.toLowerCase())||"others"},lr={id:"sort",icon:y.sort,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=Z(e,a,t.child);i.pair||(i.pair=n[Math.floor(r/101)%n.length]||"food|toys");let[l,c]=i.pair.split("|"),d=$(r+o*17),p=o%2?c:l,h=i.bins?Object.values(i.bins).flat():[],f=d.pick(e.groups[p].members.filter(m=>!h.includes(m)));return i.bins||(i.bins={[l]:[],[c]:[]}),{groups:[l,c],item:f,answer:p,answerName:nr(e,p),target:i.pair}},say:e=>`Where does the ${u(e.item)} go?`,model:e=>`The ${u(e.item)} goes with the ${e.answerName}.`,cue:e=>`[data-act="bin"][data-arg="${e.answer}"]`,view(e,t,a,o){return s`<div class="sort">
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
        ${e.groups.map(r=>{let i=o.groups[r];return s`<button
            class="home"
            data-act="bin"
            data-arg="${r}"
            data-drop="${r}"
            aria-label="Put it with ${i.name}"
          >
            <span class="home-pic">${b(i.home)}</span><b>${i.name}</b>
            <span class="home-items"
              >${(a.bins[r]||[]).map(n=>s`<span class="in-home">${b(n)}</span>`)}</span
            >
          </button>`})}
      </div>
    </div>`},act:{bin(e,t,a,o,r){return a!==e.answer?(t.wrongId=a,t.wrongSay=`The ${u(e.item)} does not go with the ${nr(r,a)}. Where does it go?`,"wrong"):(o.bins[a].push(e.item),"right")},hear:()=>"say"},drop(e,t,a,o,r,i){return this.act.bin(e,t,o,r,i)},praise:e=>`Yes! The ${u(e.item)} goes with the ${e.answerName}.`};var vs=["First","Next","Then","Last"],dr=(e,t)=>e===0?"First":e===t-1?"Last":vs[e]||"Then",cr={id:"sequence",icon:y.sequence,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*23),c=e.routines[n]||Object.values(e.routines)[0],d=c.steps,p=d.map((h,f)=>f);for(let h=0;h<6&&p.every((f,m)=>f===m);h++)p=l.shuffle(p);return{target:n,name:c.name||"",steps:d,order:p,placed:[]}},say:e=>`${e.name}. What comes first?`,model:e=>{let t=e.placed.length;return t<e.steps.length?`${dr(t,e.steps.length)}: ${e.steps[t][1]}.`:""},cue:e=>`[data-act="card"][data-arg="${e.placed.length}"]`,view(e,t){let a=e.steps.length;return s`<div class="seq">
      ${e.name?s`<p class="seq-title">${e.name}</p>`:""}
      <ol class="seq-slots">
        ${e.steps.map(([o,r],i)=>{let n=e.placed.includes(i),l=i===e.placed.length;return s`<li
            class="slot ${n?"filled":""} ${l?"next":""}"
            ${l?s`data-drop="slot"`:""}
          >
            <span class="slot-word">${dr(i,a)}</span>
            ${n?s`${b(o)}<span class="card-words">${r}</span>`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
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
                ${b(e.steps[o][0])}<span class="card-words">${e.steps[o][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{card(e,t,a){let o=Number(a);return o!==e.placed.length?(t.wrongId=a,t.wrongSay=`${e.steps[o][1]} comes later. What comes ${e.placed.length?"next":"first"}?`,"wrong"):(e.placed.push(o),e.placed.length===e.steps.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.card(e,t,a):void 0},stepSay:e=>{var t;return(t=e.steps[e.placed.length-1])==null?void 0:t[1]},praise:e=>`Yes! ${e.steps.map((t,a)=>a?t[1].charAt(0).toLowerCase()+t[1].slice(1):t[1]).join(", then ")}.`};var pr={id:"build",icon:y.build,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*29),c=[...n],d=t.child.calm?[]:l.shuffle(t.child.taught.filter(h=>!c.includes(h)&&Ae.includes(h))).slice(0,1),p=l.shuffle([...c.map((h,f)=>({l:h,i:f})),...d.map(h=>({l:h,i:-1}))]).map((h,f)=>({...h,k:f}));return{target:n,letters:c,tiles:p,placed:[],spoken:Z(e,a,t.child).length}},say:e=>e.placed.length?`Next sound in ${e.target}?`:`Let’s build ${e.target}. What sound comes first?`,model:e=>{let t=e.letters[e.placed.length];return t?`${e.target} starts with ${e.placed.length,""}${t}. Find the letter ${t}.`:""},cue(e){let t=e.tiles.find(a=>a.i===e.placed.length);return t?`[data-act="tile"][data-arg="${t.k}"]`:null},view(e,t){return s`<div class="build">
      <div class="build-pic">${b(e.target)}</div>
      <div class="build-slots">
        ${e.letters.map((a,o)=>{let r=o<e.placed.length,i=o===e.placed.length;return s`<span
            class="lslot ${r?"filled":""} ${i?"next":""}"
            ${i?s`data-drop="slot"`:""}
            >${r?a:t.level>=3&&i?s`<i class="hint">${a}</i>`:""}</span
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
    </div>`},act:{tile(e,t,a){let o=e.tiles[Number(a)];if(o)return o.l!==e.letters[e.placed.length]?(t.wrongId=a,t.wrongSay=`That says /${o.l}/. Listen: ${e.letters.join(" … ")}.`,"wrong"):(e.placed.push(o.k),e.placed.length===e.letters.length?"right":"step")}},drop(e,t,a,o){return o==="slot"?this.act.tile(e,t,a):void 0},stepSay:e=>e.letters[e.placed.length-1],praise:e=>`${e.letters.join(" … ")}. ${e.target}! You built ${e.target}.`};var ke={on:{words:"on the table",box:[10,10,36,36],toy:[27,46.9,14]},under:{words:"under the table",box:[14,53,28,40],toy:[27,92.5,14]},in:{words:"in the basket",box:[69,44,26,49],toy:[81.7,78,15]},next:{words:"next to the basket",box:[50,55,18,39],toy:[60,92.5,13]}},Ts='<svg viewBox="0 0 600 320" class="place-front" aria-hidden="true"><path d="M420 214H560L546 296H434Z" fill="#d79a55" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M426 240H554M430 266H550M466 214L470 296M524 214L520 296" stroke="#b37a3e" stroke-width="3"/></svg>',Ss=["ball","teddy-bear","toy-car","duck","doll","toy-train","toy-boat"],hr={id:"place",icon:y.place,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r),l=$(r+o*31),c=Z(e,a,t.child).filter(d=>ke[d]);return c.length<2&&(c=[...new Set([...c,"on","in"])].slice(0,2)),i.toys||(i.toys=l.shuffle(Ss)),{target:n,spots:c,toy:i.toys[o%i.toys.length],at:null}},say:e=>`Put the ${u(e.toy)} ${ke[e.target].words}.`,model:e=>`${ke[e.target].words}. Here.`,cue:e=>`[data-act="spot"][data-arg="${e.target}"]`,view(e,t){let a=s`<span class="toy-pic">${b(e.toy)}</span>`;return s`<div class="place">
      <div class="place-scene">
        ${g(or)}
        ${e.at?s`<span
              class="placed"
              style="left:${ke[e.at].toy[0]-ke[e.at].toy[2]/2}%;bottom:${100-ke[e.at].toy[1]}%;width:${ke[e.at].toy[2]}%"
              >${a}</span
            >`:""}
        ${g(Ts)}
        ${e.spots.map(o=>{let[r,i,n,l]=ke[o].box;return s`<button
            class="spot spot-${o} ${t.wrongId===o?"nope":""}"
            style="left:${r}%;top:${i}%;width:${n}%;height:${l}%"
            data-act="spot"
            data-arg="${o}"
            data-drop="${o}"
            aria-label="${ke[o].words}"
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
    </div>`},act:{spot(e,t,a){if(!e.at)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is ${ke[a].words}. Put the ${u(e.toy)} ${ke[e.target].words}.`,"wrong"):(e.at=a,"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.spot(e,t,o)},praise:e=>`Yes! The ${u(e.toy)} is ${ke[e.target].words}.`};var fr={id:"spy",icon:y.spy,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*37),c=t.child.calm?3:Math.min(ca.length,5+se(t.child)),d=l.shuffle([n,...l.shuffle(Z(e,a,t.child).filter(h=>h!==n&&e.clues[h])).slice(0,c-1)]),p=l.shuffle(ca.map((h,f)=>f)).slice(0,d.length);return{target:n,clue:e.clues[n]||"is here",things:d.map((h,f)=>({id:h,spot:ca[p[f]]})),found:!1}},say:e=>`I spy something that ${e.clue}.`,model:e=>`It is the ${u(e.target)}. The ${u(e.target)} ${e.clue}.`,cue:e=>`[data-act="spy"][data-arg="${e.target}"]`,view(e,t){return s`<div class="spy">
      <div class="spy-clue" data-drop="clue">
        <span class="spy-glass" aria-hidden="true">🔍</span
        ><span>I spy something that <b>${e.clue}</b>.</span>
        ${t.level>=3?s`<span class="clue-pic">${b(e.target)}</span>`:""}
      </div>
      <div class="spy-room">
        ${g(rr)}
        ${e.things.map(({id:a,spot:o})=>{let r=o.w*1.3/600*100;return s`<button
            class="spy-thing ${t.wrongId===a?"nope":""} ${e.found&&a===e.target?"found":""}"
            style="left:${o.x/600*100-r/2}%;bottom:${100-o.y/380*100}%;width:${r}%"
            data-act="spy"
            data-arg="${a}"
            data-drag="${a}"
            aria-label="${u(a)}"
          >
            ${b(a)}
          </button>`})}
      </div>
    </div>`},act:{spy(e,t,a){if(!e.found)return a!==e.target?(t.wrongId=a,t.wrongSay=`That is the ${u(a)}. I spy something that ${e.clue}.`,"wrong"):(e.found=!0,"right")}},drop(e,t,a,o){return o==="clue"?this.act.spy(e,t,a):void 0},praise:e=>`Yes! The ${u(e.target)} is something that ${e.clue}.`};var It=e=>e==="more"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 40Q10 24 24 24H40Q54 24 54 40" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M22 34L32 44L42 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 32 39)"/></svg>':e==="no"?'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="#c4473b" stroke-width="5"/><path d="M17 47L47 17" stroke="#c4473b" stroke-width="5" stroke-linecap="round"/></svg>':e==="yes"?'<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34L27 46L50 20" fill="none" stroke="#2f8a5b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f1c6a6" stroke="#2e3a3f" stroke-width="3"/><path d="M8 52Q8 32 20 32Q30 32 32 40L50 34" fill="none" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 28L54 34L46 40" fill="none" stroke="#2e3a3f" stroke-width="4" stroke-linecap="round"/></svg>',ae={ball:{spot:"hoop",go:"Throw the ball into the hoop!",done:"In the hoop! What a shot!"},"toy-car":{spot:"ramp",go:"Put the car at the top of the ramp!",done:"Wheee! The car zooms down the ramp."},kite:{spot:"cloud",go:"Fly the kite up to the clouds!",done:"Up, up, up! The kite flies in the sky."},"teddy-bear":{spot:"bed",go:"Put the teddy bear in the bed.",done:"Night night, teddy bear. Shh!"},apple:{spot:"plate",go:"Put the apple on Teddy’s plate.",done:"The apple is on Teddy’s plate. Teddy says: “Thank you! Yum!”"},balloon:{spot:"teddy",go:"Give the balloon to Teddy.",done:"Teddy holds the balloon. Teddy is so happy!"},puppet:{spot:"teddy",go:"Show the puppet to Teddy.",done:"The puppet says hello. Teddy laughs!"},drum:{taps:3,go:"Play the drum: tap it 3 times!",done:"Boom, boom, boom! Teddy dances."}},st={hoop:"hoop",ramp:"ramp",cloud:"clouds",bed:"bed",plate:"plate",teddy:"Teddy"},Re={"building-block":{kind:"tower",start:"Let’s build a tower as tall as Teddy! Ask for more blocks.",end:"The tower is as tall as Teddy! Knock it down!",endTap:"Knock the tower down",done:"CRASH! The tower falls down."},balloon:{kind:"bunch",start:"Teddy wants lots of balloons. Ask for more balloons!",end:"Teddy has lots of balloons! Tap Teddy to float up.",endTap:"Let Teddy float up",done:"Whoosh! Teddy floats up with the balloons."},apple:{kind:"basket",start:"Let’s fill Teddy’s basket with apples. Ask for more apples!",end:"The basket is full! Give the basket to Teddy.",endTap:"Give the basket to Teddy",done:"Teddy says: “Thank you! Apples for everyone!”"}},Ms=e=>`${u(e)}s`,mr={id:"ask",icon:y.ask,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=t.child.calm,l=Z(e,a,t.child),c=$(r+o*41);if(e.variant==="more"){let m=l.filter(C=>Re[C]),x=m.length?m:Object.keys(Re);return{more:!0,target:x[(Math.floor(r/7)+o)%x.length],phase:"ask",count:0,need:n?3:5,strip:[]}}i.played||(i.played=[]);let d=l.filter(m=>ae[m]),p=d.filter(m=>!i.played.includes(m)),h=n?Math.min(2,e.choices):e.choices,f=c.shuffle(p.length>=2?p:d).slice(0,h);return{more:!1,target:null,things:f,strip:[],phase:"ask",mixup:o===1&&!n&&f.length>1,room:[...i.played],last:o>=(i.trials||3)-1,beats:0}},say(e){return e.more?e.phase==="end"?Re[e.target].end:e.count?`Teddy stopped. Ask for more ${Ms(e.target)}!`:Re[e.target].start:e.phase==="check"?`Teddy gave you the ${u(e.given)}. Is that what you wanted?`:e.phase==="play"?ae[e.target].go:"Which toy do you want to play with? Ask Teddy with the board."},model(e){return e.more?e.phase==="end"?`${Re[e.target].endTap}.`:"More. I want more.":e.phase==="check"?`If you wanted the ${u(e.asked)}, tap “No”.`:e.phase==="play"?ae[e.target].taps?`Tap the ${u(e.target)}.`:`Move the ${u(e.target)} to the ${st[ae[e.target].spot]}.`:`I want … ${u(e.things[0])}.`},cue(e){return e.more?e.phase==="end"?'[data-act="finish"]':'[data-act="core"]':e.phase==="check"?'[data-act="no"]':e.phase==="play"?ae[e.target].taps?'[data-act="beat"]':`[data-act="playAt"][data-arg="${ae[e.target].spot}"]`:e.strip.some(t=>t.core)?e.strip.some(t=>!t.core)?'[data-act="speak"]':'[data-act="thing"]':'[data-act="core"]'},view(e,t){return e.more?Ns(e):Ls(e,t)},act:{core(e,t){if(e.phase==="ask")return e.strip.some(a=>a.core)||e.strip.unshift({core:!0}),e.more?this.speak(e,t):"step"},thing(e,t,a){if(!(e.more||e.phase!=="ask"||!e.things.includes(a)))return e.strip=[...e.strip.filter(o=>o.core),{id:a}],"step"},clear(e){if(e.phase==="ask")return e.strip=[],"step"},speak(e,t){var n;if(e.phase!=="ask")return;let a=e.strip.some(l=>l.core),o=(n=e.strip.find(l=>!l.core))==null?void 0:n.id,r=[a?e.more?"more":"I want":"",o?u(o):""].filter(Boolean).join(" "),i=r?`${r[0].toUpperCase()}${r.slice(1)}.`:"";return e.more?a?(e.count++,e.strip=[],e.count>=e.need?(e.phase="end",t.sayNow=`${i} ${Re[e.target].end}`):t.sayNow=`${i} ${e.count}! Teddy stopped again.`,"step"):void 0:a&&o?(e.asked=o,e.mixup?(e.given=e.things.find(l=>l!==o),e.phase="check",t.sayNow=`${i} Teddy gives you … the ${u(e.given)}?`,"step"):Za(e,t,o,`${i} Here you are!`)):(t.sayNow=a?`${i} … What do you want?`:`${i} … Say “I want” too.`,t.level=Math.max(t.level,1),"step")},no(e,t){if(e.phase==="check")return e.repaired=!0,Za(e,t,e.asked,`No, I want the ${u(e.asked)}. Oops! Sorry, here is the ${u(e.asked)}.`)},yes(e,t){if(e.phase==="check")return Za(e,t,e.given,`Yes, the ${u(e.given)} is fine too. Here you are!`)},hold(e,t){if(!(e.phase!=="play"||ae[e.target].taps))return e.held=!0,t.sayNow=`Now tap the ${st[ae[e.target].spot]}.`,"step"},playAt(e,t,a){if(e.phase!=="play")return;let o=ae[e.target].spot;if(o)return a!==o?(t.sayNow=`The ${u(e.target)} goes to the ${st[o]}.`,"miss"):(e.phase="done",t.sayNow=ae[e.target].done,"right")},beat(e,t){if(!(e.phase!=="play"||!ae[e.target].taps))return e.beats++,e.beats>=ae[e.target].taps?(e.phase="done",t.sayNow=ae[e.target].done,"right"):(t.sayNow="Boom!","step")},finish(e,t){if(!(!e.more||e.phase!=="end"))return e.phase="done",t.sayNow=Re[e.target].done,"right"}},drop(e,t,a,o){if(o==="strip"&&e.phase==="ask")return a==="core"?this.act.core(e,t):this.act.thing(e,t,a);if(a==="pile"&&e.phase==="end")return this.act.finish(e,t);if(e.phase==="play"&&a===e.target&&o!=="strip")return this.act.playAt(e,t,o)},after(e,t,a){e.more||a.played.push(e.target),a.bag.push(e.target)},praise(e){if(e.more)return`You asked for more ${e.need} times. More, more, more!`;let t=e.repaired?"You told Teddy “No” and asked again. That fixed it!":`You asked for the ${u(e.target)}, and you played with it.`;return e.last?`${t} Look at your playroom!`:t}};function Za(e,t,a,o){return e.target=a,e.phase="play",t.sayNow=`${o} ${ae[a].go}`,"step"}function ur(e,t,a){let o=e.phase==="play"&&ae[e.target].spot===t,r=s`${t==="teddy"?s`<span class="teddy-wrap ${e.beats?`dance d${e.beats%2}`:""}">${g(ne())}</span>`:b(t)}${a.map(i=>s`<span class="room-toy ${i===e.target?"new":""} at-${t}">${b(i)}</span>`)}`;return o?s`<button
        class="room-spot spot-${t} target"
        data-act="playAt"
        data-arg="${t}"
        data-drop="${t}"
        aria-label="${st[t]}"
      >
        ${r}
      </button>`:s`<span class="room-spot spot-${t}" data-drop="${t}" aria-label="${st[t]}"
        >${r}</span
      >`}function Ls(e,t){let a=e.phase==="done",o=[...e.room,...a?[e.target]:[]],r=new Set(o.map(l=>ae[l].spot).filter(Boolean));e.phase==="play"&&ae[e.target].spot&&r.add(ae[e.target].spot),r.delete("teddy");let i=o.filter(l=>ae[l].taps),n=e.things.filter(l=>l!==(e.phase==="check"?e.given:e.phase==="ask"?null:e.target));return s`<div class="ask want">
    <div class="ask-room" aria-label="Playroom">
      <div class="ask-shelf" role="img" aria-label="Teddy’s shelf: ${n.map(u).join(", ")}">
        ${n.map(l=>s`<span class="shelf-toy">${b(l)}</span>`)}
      </div>
      <div class="ask-floor">
        ${ur(e,"teddy",o.filter(l=>ae[l].spot==="teddy"))}
        ${[...r].map(l=>ur(e,l,o.filter(c=>ae[c].spot===l)))}
        ${i.length?s`<span class="room-spot spot-drum">${b("drum")}</span>`:""}
      </div>
    </div>
    <div class="ask-board">${zs(e,t)}</div>
  </div>`}function zs(e,t){if(e.phase==="check")return s`<div class="ask-given">
        <span class="given-toy" aria-label="Teddy gave you the ${u(e.given)}">${b(e.given)}</span>
        <p>Teddy gave you the <b>${u(e.given)}</b>. You asked for the <b>${u(e.asked)}</b>.</p>
      </div>
      <div class="board two">
        <button class="aac core no" data-act="no">
          ${g(It("no"))}<b>No, I want ${u(e.asked)}</b>
        </button>
        <button class="aac core yes" data-act="yes">${g(It("yes"))}<b>Yes, that is fine</b></button>
      </div>`;if(e.phase==="play"||e.phase==="done"){let a=ae[e.target];return s`<div class="ask-hand" data-drop="hand">
      <p class="hand-label">${e.phase==="done"?a.done:a.go}</p>
      ${e.phase==="done"?"":a.taps?s`<button
                class="hand-toy drum ${e.beats?`hit h${e.beats%2}`:""}"
                data-act="beat"
                aria-label="Tap the drum"
              >
                ${b(e.target)}
              </button>
              <span class="beats" aria-label="${e.beats} of ${a.taps}">
                ${Array.from({length:a.taps},(o,r)=>s`<span class="${r<e.beats?"on":""}"></span>`)}
              </span>`:s`<button
              class="hand-toy ${e.held?"held":""}"
              data-act="hold"
              data-drag="${e.target}"
              aria-label="${u(e.target)}: pick it up, then tap the ${st[a.spot]}"
            >
              ${b(e.target)}
            </button>`}
    </div>`}return s`${br(e,"I want")}
    <div class="board">
      <button class="aac core" data-act="core" data-drag="core">${g(It("want"))}<b>I want</b></button>
      ${e.things.map(a=>s`<button class="aac" data-act="thing" data-arg="${a}" data-drag="${a}">
            ${b(a)}<b>${u(a)}</b>
          </button>`)}
    </div>`}function br(e,t){return s`<div class="strip" role="group" data-drop="strip" aria-live="polite" aria-label="Your sentence">
    ${e.strip.length?e.strip.map(a=>s`<span class="strip-card ${a.core?"core":""}"
              >${a.core?g(It(e.more?"more":"want")):b(a.id)}<b
                >${a.core?t:u(a.id)}</b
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
  </div>`}var it=["#e2675b","#4f9fd9","#f2c53d","#7cc4a4","#b48ad6"],As=[[80,40],[48,58],[112,58],[64,18],[98,20],[30,30],[130,32]],js=[[34,40],[56,38],[78,40],[45,26],[67,26],[56,13]];function gr(e,t){if(t==="tower")return s`<span class="more-tower" style="--need:${e.need}"
      >${Array.from({length:e.count},(o,r)=>s`<span class="blk" style="--i:${r};--c:${it[r%it.length]}"></span>`)}</span
    >`;if(t==="bunch"){let o=As.slice(0,e.count);return g(`<svg class="more-bunch" viewBox="0 0 160 200" aria-hidden="true">${o.map(([r,i])=>`<path d="M${r} ${i+22}Q${(r+40)/2+6} ${(i+200)/2} 40 198" fill="none" stroke="#6a7780" stroke-width="1.6"/>`).join("")}${o.map(([r,i],n)=>`<g class="bln" style="--i:${n}"><ellipse cx="${r}" cy="${i}" rx="16" ry="20" fill="${it[n%it.length]}" stroke="#2e3a3f" stroke-width="2"/><path d="M${r-3} ${i+20}L${r} ${i+25}L${r+3} ${i+20}Z" fill="${it[n%it.length]}" stroke="#2e3a3f" stroke-width="1.5"/><ellipse cx="${r-6}" cy="${i-8}" rx="4" ry="6" fill="#fff" opacity=".5"/></g>`).join("")}</svg>`)}let a=js.slice(0,e.count);return g(`<svg class="more-apples" viewBox="0 0 112 96" aria-hidden="true"><path d="M8 40Q56 30 104 40" fill="none" stroke="#9a6a3c" stroke-width="5"/>${a.map(([o,r])=>`<g><circle cx="${o}" cy="${r}" r="11" fill="#e2675b" stroke="#2e3a3f" stroke-width="2"/><path d="M${o} ${r-11}L${o+1} ${r-16}" stroke="#2e3a3f" stroke-width="2"/><path d="M${o+1} ${r-15}Q${o+7} ${r-19} ${o+9} ${r-14}Q${o+4} ${r-12} ${o+1} ${r-15}Z" fill="#7cc4a4"/></g>`).join("")}<path d="M6 46H106L96 90Q56 96 16 90Z" fill="#d9a066" stroke="#2e3a3f" stroke-width="2.5"/><path d="M12 60H100M14 74H98" stroke="#9a6a3c" stroke-width="2"/><path d="M30 48V90M56 48V93M82 48V90" stroke="#9a6a3c" stroke-width="2"/></svg>`)}function Ns(e){let t=Re[e.target],a=e.phase==="end",o=e.phase==="done",r=s`<span class="more-teddy"
      ><span class="teddy-wrap">${g(ne())}</span>${t.kind==="bunch"?gr(e,"bunch"):""}</span
    >${t.kind==="bunch"?"":gr(e,t.kind)}`;return s`<div class="ask more k-${t.kind} ${o?"gone":""}">
    <div class="more-scene">
      <span class="more-goal" aria-label="${e.count} of ${e.need}"><b>${e.count}</b> of ${e.need}</span>
      ${a?s`<button class="more-play" data-act="finish" data-drag="pile" aria-label="${t.endTap}">
            ${r}
          </button>`:s`<div class="more-play">${r}</div>`}
    </div>
    <div class="ask-board">
      ${a||o?s`<p class="hand-label">${o?t.done:t.end}</p>`:s`${br(e,"more")}
            <div class="board">
              <button class="aac core" data-act="core" data-drag="core">
                ${g(It("more"))}<b>more</b>
              </button>
            </div>`}
    </div>
  </div>`}var Ot={headphones:{at:"head",use:"Teddy puts on the headphones. The noise is quieter now."},blanket:{at:"wrap",use:"Teddy wraps up in the blanket. Cosy and warm."},"teddy-bear":{at:"arms",use:"Teddy hugs the teddy bear tight."},"water-bottle":{at:"paw",use:"Teddy has a slow drink of water."},book:{at:"arms",use:"Teddy looks at a favourite book."},pillow:{at:"arms",use:"Teddy squeezes the soft pillow."}},wr=[["drum","It is very noisy in the classroom."],["ball","Teddy lost the game."],["clock","Teddy has to wait a long, long time."],["puzzle","The puzzle is too hard."]],Cs=["happy","ok","upset","upset"],Is='<path d="M30 104Q70 84 110 104L116 170Q70 180 24 170Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="2.5"/><path d="M40 112L36 166M56 104L54 174M84 104L86 174M100 112L104 166" stroke="#f6c1b9" stroke-width="3"/><path d="M58 96Q70 104 82 96" fill="none" stroke="#2e3a3f" stroke-width="2"/>',_a=3,Os=e=>`<svg viewBox="0 0 160 200" aria-hidden="true" class="flower ${e?"open":""}"><path d="M80 110V196" stroke="#5f9e5f" stroke-width="8" stroke-linecap="round"/><path d="M80 160Q50 140 40 156Q58 172 80 166M80 150Q112 128 122 146Q104 162 80 156" fill="#7cc47c" stroke="#3f7a3f" stroke-width="2.5"/><g class="petals">${[0,60,120,180,240,300].map(t=>`<ellipse cx="80" cy="46" rx="20" ry="32" fill="#ef8fb0" stroke="#c45d82" stroke-width="2.5" transform="rotate(${t} 80 78)"/>`).join("")}</g><circle cx="80" cy="78" r="18" fill="#f2b134" stroke="#c98a10" stroke-width="2.5"/></svg>`,Ps=e=>`<svg viewBox="0 0 120 200" aria-hidden="true" class="candle ${e?"lit":"out"}"><rect x="38" y="86" width="44" height="104" rx="6" fill="#f5efe4" stroke="#2e3a3f" stroke-width="3"/><path d="M60 86V70" stroke="#2e3a3f" stroke-width="3"/>${e?'<path class="flame" d="M60 22Q78 46 70 60Q62 72 52 62Q44 50 60 22Z" fill="#ffb02e" stroke="#e0701b" stroke-width="2.5"/><path d="M60 42Q68 54 62 62Q56 64 56 56Q56 50 60 42Z" fill="#fff3b0"/>':'<path class="smoke" d="M60 66Q50 54 60 44Q70 34 60 22" fill="none" stroke="#9aa8ad" stroke-width="4" stroke-linecap="round"/>'}<ellipse cx="60" cy="192" rx="42" ry="6" fill="#2e3a3f" opacity=".12"/></svg>`,xr={id:"calm",icon:y.calm,make({goal:e,round:t,seed:a}){if(e.variant==="choose"){let[o,r]=wr[(a+t)%wr.length];return{choose:!0,target:"choose",picked:null,held:!1,given:!1,level:3,pic:o,worry:r}}return{choose:!1,target:"flower",breath:0,phase:"in"}},say:e=>e.choose?e.given?"Breathe slowly with Teddy: tap the breath bubble.":e.picked?`Give the ${u(e.picked)} to Teddy.`:`${e.worry} Teddy’s feelings are big. What would help Teddy?`:e.phase==="in"?"Tap the flower and smell it. Breathe in slowly.":"Now tap the candle and blow it out. Breathe out slowly.",model:e=>e.choose?e.given?"In … and out. Tap the bubble for each slow breath.":e.picked?`Move the ${u(e.picked)} to Teddy.`:"Choose any one. What helps you?":e.phase==="in"?"Smell the flower.":"Blow out the candle.",cue:e=>e.choose?e.given?'[data-act="breath"]':e.picked?'[data-act="give"]':'[data-act="calm"]':e.phase==="in"?'[data-act="smell"]':'[data-act="blow"]',view(e,t){if(e.choose)return Hs(e,t);let a=e.phase==="out";return s`<div class="breathe">
      <div class="breath-dots" role="img" aria-label="${e.breath} of ${_a} breaths">
        ${Array.from({length:_a},(o,r)=>s`<span class="dot ${r<e.breath?"on":""}"></span>`)}
      </div>
      <div class="breathe-row">
        <button
          class="breathe-btn ${e.phase==="in"?"now":""} ${t.busy?"slow":""}"
          data-act="smell"
          aria-label="Smell the flower"
          ${e.phase==="in"?"":"disabled"}
        >
          ${g(Os(a))}<b>Smell</b>
        </button>
        <button
          class="breathe-btn ${e.phase==="out"?"now":""}"
          data-act="blow"
          aria-label="Blow out the candle"
          ${e.phase==="out"?"":"disabled"}
        >
          ${g(Ps(e.phase==="out"))}<b>Blow</b>
        </button>
      </div>
    </div>`},act:{smell(e){if(e.phase==="in")return e.phase="out","step"},blow(e){if(e.phase==="out")return e.breath++,e.phase="in",e.breath>=_a?"right":"step"},calm(e,t,a){if(!(!e.choose||e.given||!Ot[a]))return e.picked=a,e.held=!0,t.sayNow=`The ${u(a)}. Now give it to Teddy.`,"step"},give(e,t){if(!(!e.picked||e.given))return e.given=!0,e.target=e.picked,t.sayNow=`${Ot[e.picked].use} Now breathe slowly together.`,"step"},breath(e,t){if(!(!e.given||e.level<=0))return e.level--,e.level?(t.sayNow=e.level===2?"In … and out. A bit calmer.":"In … and out. Nearly calm.","step"):"right"}},drop(e,t,a,o){if(!(!e.choose||o!=="teddy")&&Ot[a]&&!e.given)return e.picked=a,this.act.give(e,t)},stepSay:e=>e.choose?null:e.phase==="out"?"Breathe in… smell the flower.":"Breathe out… whoosh.",praise:e=>e.choose?`Teddy is calm again. The ${u(e.picked)} and slow breaths helped. Show your grown-up what helps you.`:"Three slow breaths. Well done."};function Hs(e,t){let a=e.given?Ot[e.picked]:null,o=s`<div class="calm-meter" role="img" aria-label="Teddy’s feelings: ${e.level} of 3">
    ${[3,2,1].map(i=>s`<span class="${i<=e.level?`on l${i}`:""}"></span>`)}
    <b>${e.level>=3?"Big":e.level===2?"Smaller":e.level===1?"Small":"Calm"}</b>
  </div>`,r=s`<span class="calm-teddy ${a?`uses at-${a.at}`:""}">
    ${g(ne({mood:Cs[e.level],holding:(a==null?void 0:a.at)==="wrap"?Is:""}))}
    ${a&&a.at!=="wrap"?s`<span class="calm-used">${b(e.picked)}</span>`:""}
  </span>`;return s`<div class="calm-choose">
    <div class="calm-room">
      <p class="calm-worry"><span class="calm-worry-pic">${b(e.pic)}</span>${e.worry}</p>
      <div class="calm-stage">
        ${e.given?r:s`<button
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
    ${e.given?s`<div class="calm-breaths">
          <button class="breath-bubble ${e.level<3?`b${e.level%2}`:""}" data-act="breath">
            <span aria-hidden="true">🫧</span><b>Slow breath</b>
          </button>
          <p>${a.use}</p>
        </div>`:s`<div class="calm-grid">
          ${Object.keys(Ot).map(i=>s`<button
                class="calm-card ${e.picked===i?"chosen":""}"
                data-act="calm"
                data-arg="${i}"
                data-drag="${i}"
              >
                ${b(i)}<b>${u(i)}</b>
              </button>`)}
        </div>`}
  </div>`}var le="#2e3a3f",$e=(e,t,a,o,r="")=>`<image class="${r}" href="${na(e)}" x="${t}" y="${a}" width="${o}" height="${o}"/>`,pa=(e,t)=>e==="r"?t:-t;function nt(e,t){let[a,o]=e==="r"?[100,Math.atan2(34,6)]:[40,Math.atan2(34,-6)],r=o+pa(e,t)*Math.PI/180;return[a+34.5*Math.cos(r),104+34.5*Math.sin(r)]}function A(e,t=0,{hold:a="",motion:o="",sleeve:r="",size:i=38,from:n=0}={}){let[l,c,d]=e==="r"?[100,116,106]:[40,24,34],p=pa(e,t),h=a&&!a.startsWith("<")?$e(a,d-i/2,138-i/2,i,"t-held"):a,f=h?`<g class="t-hold" style="transform-origin:${d}px 138px">${h}</g>`:"";return`<g class="t-arm t-arm-${e} ${p?o:""}" style="--rot:${p}deg;--back:${-p}deg;--from:${pa(e,n)}deg;--from-back:${-pa(e,n)}deg"><path d="M${l} 104Q${c} 122 ${d} 138" fill="none" stroke="${r||la}" stroke-width="13" stroke-linecap="round"/>${r?`<circle cx="${d}" cy="138" r="6.5" fill="${la}"/>`:""}${f}</g>`}function lt({lift:e=0,close:t=0}={}){let a=(o,r,i)=>`<g class="t-leg ${r}" style="--rot:${i}deg;transform-origin:${o+9}px 152px"><rect x="${o}" y="150" width="18" height="40" rx="8" fill="${la}" stroke="${le}" stroke-width="2.5"/></g>`;return a(48+t,"t-leg-l",0)+a(74-t,`t-leg-r ${e?"lift":""}`,-e)}function Ce({arms:e,legs:t,wear:a="",behind:o="",holding:r="",back:i="",front:n="",cls:l="",box:c="-10 -14 250 214"}){let d=ne({arms:e,legs:t,wear:a,behind:o,holding:r}).replace('<svg viewBox="0 0 140 200" class="teddy"','<svg x="0" y="0" width="140" height="200" overflow="visible" viewBox="0 0 140 200" class="teddy"');return`<svg class="actor ${l}" viewBox="${c}" aria-hidden="true">${i}<g class="actor-bear">${d}</g>${n}</svg>`}var Es={"building-block":["stack","Teddy builds a tower!"],ball:["bounce","Teddy bounces the balls!"],duck:["swim","The ducks swim away. Quack!"],egg:["bowl","Crack, crack! Teddy makes pancakes."]},Ka=e=>Es[e]||["eat","Munch, munch! Teddy eats them one by one."],yr=(e,t)=>`${e} ${u(t)}${e===1||u(t).endsWith("s")?"":"s"}`,Bs=e=>s`<span class="dots" aria-hidden="true">${Array.from({length:e},()=>s`<i></i>`)}</span>`,kr={id:"count",icon:y.count,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*43),[c,d]=String(n).split("+").map(Number),p=d?c:0,h=Math.max(1,Math.min(10,d||c||3)),f=p+h;return{target:n,n:f,have:p,add:h,sum:p>0&&ze(t.child)==="8-12",thing:l.pick(e.things),pile:Math.min(12,Math.max(3,h+2+l.int(2))),moved:[]}},say:e=>e.sum?`Teddy has ${e.have} and wants ${e.n}. How many more? Put them on, then ring.`:e.have?`Teddy has ${e.have} and wants ${e.n}. Count on from ${e.have}, then ring the bell.`:`Teddy wants ${yr(e.n,e.thing)}. ${e.n===1?"Put it":"Put them"} on the plate, then ring the bell.`,model:e=>e.moved.length<e.add?`One more. Count with me: ${e.have+e.moved.length+1}.`:`That is ${e.n}. Ring the bell.`,cue(e){return e.moved.length>e.add?`[data-act="back"][data-arg="${e.moved[e.moved.length-1]}"]`:e.moved.length===e.add?'[data-act="done"]':`[data-act="give"][data-arg="${Array.from({length:e.pile},(a,o)=>o).find(a=>!e.moved.includes(a))}"]`},view(e,t){return e.served?Ws(e):s`<div class="count">
      <div class="count-ask">
        <div class="teddy-wrap">${g(ne())}</div>
        <div class="speech count-speech">
          ${e.sum?s`<b class="count-num count-sum">${e.have} + ? = ${e.n}</b>`:s`<b class="count-num">${e.n}</b>`}
          ${b(e.thing,{cls:"speech-thing"})} ${t.level>=3?Bs(e.n):""}
        </div>
      </div>
      <div class="count-table">
        <div class="pile" aria-label="Things to count">
          ${Array.from({length:e.pile},(a,o)=>e.moved.includes(o)?s`<span class="pile-gap" aria-hidden="true"></span>`:s`<button
                  class="thing count-thing"
                  data-act="give"
                  data-arg="${o}"
                  data-drag="${o}"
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
            aria-label="Teddy’s plate: ${e.have+e.moved.length}"
          >
            ${e.have?s`<span class="count-bag" role="img" aria-label="A bag of ${e.have} ${u(e.thing)}"
                  >${b(e.thing)}<b>${e.have}</b></span
                >`:""}
            ${e.moved.map((a,o)=>s`<button
                  class="thing on-plate"
                  data-act="back"
                  data-arg="${a}"
                  aria-label="${u(e.thing)} ${o+1}: take it back"
                >
                  ${b(e.thing)}<span class="count-tag">${e.have+o+1}</span>
                </button>`)}
          </div>
          <p class="plate-count" aria-live="polite">${e.have+e.moved.length}</p>
          <button class="bell-btn" data-act="done" aria-label="Ring the bell: the plate is ready">
            🔔 Ready
          </button>
        </div>
      </div>
    </div>`},act:{give(e,t,a){let o=Number(a);if(!(e.moved.includes(o)||o>=e.pile))return e.moved.push(o),t.sayNow=String(e.have+e.moved.length),"step"},back(e,t,a){return e.moved=e.moved.filter(o=>o!==Number(a)),t.sayNow=String(e.have+e.moved.length),"step"},done(e,t){return e.moved.length===e.add?(e.served=!0,"right"):(t.wrongId="plate",t.wrongSay=`That is ${e.have+e.moved.length}. Teddy wants ${e.n}.`,"wrong")}},drop(e,t,a,o){return o==="plate"?this.act.give(e,t,a):void 0},linger:e=>Math.min(3600,300*e.n),praise:e=>`${e.sum?`${e.have} plus ${e.add} makes ${e.n}`:Array.from({length:e.add},(t,a)=>e.have+a+1).join(", ")}. Yes! ${yr(e.n,e.thing)}. ${Ka(e.thing)[1]}`};function Ws(e){let[t]=Ka(e.thing),a=Array.from({length:e.n},(r,i)=>i),o=g(Ce({arms:t==="eat"?A("l")+A("r",152,{hold:e.thing,motion:"rub",size:30}):A("l",-36)+A("r",-36),box:"-10 -14 160 214"}));return s`<div class="count served">
    <div class="count-ask"><div class="teddy-wrap actor-wrap">${o}</div></div>
    <div class="count-use use-${t}" style="--n:${e.n}" role="img" aria-label="${Ka(e.thing)[1]}">
      ${t==="bowl"?s`<span class="use-bowl">${b("bowl")}</span>`:""}
      ${a.map(r=>s`<span class="use-thing" style="--k:${r}">${b(e.thing)}</span>`)}
      ${t==="bowl"?s`<span class="use-made">${b("pancake")}</span>`:""}
    </div>
    <p class="plate-count">${e.n}</p>
  </div>`}var $r={id:"pairs",icon:y.pairs,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*47),c=Math.max(2,Math.min(8,Number(n)||3)),d=l.shuffle(e.pool).slice(0,c);return{target:n,cards:l.shuffle([...d,...d]),open:[],matched:[]}},say:e=>e.matched.length?"Find another pair.":"Turn over two cards. Can you find a pair that matches?",model:e=>e.open.length===1?`Where is the other ${u(e.cards[e.open[0]])}? Here.`:"Try this card.",cue(e){let t=e.open.length===1?e.open[0]:null;return`[data-act="flip"][data-arg="${t!==null?e.cards.findIndex((o,r)=>r!==t&&o===e.cards[t]):e.cards.findIndex((o,r)=>!e.matched.includes(r)&&!e.open.includes(r))}"]`},view(e){let t=e.cards.length<=4?2:e.cards.length<=6?3:4;return s`<div
      class="pairs"
      style="--cols:${t};--rows:${Math.max(3,Math.ceil(e.cards.length/t))}"
    >
      ${e.cards.map((a,o)=>{let r=e.open.includes(o)||e.matched.includes(o);return s`<button
          class="pair-card ${r?"up":""} ${e.matched.includes(o)?"matched":""}"
          data-act="flip"
          data-arg="${o}"
          aria-label="${r?u(a):"Card "+(o+1)+", face down"}"
          ${e.matched.includes(o)?'aria-disabled="true"':""}
        >
          <span class="pair-back" aria-hidden="true"></span>
          <span class="pair-front">${b(a)}</span>
        </button>`})}
    </div>`},act:{flip(e,t,a){let o=Number(a);if(e.open.length===2&&(e.open=[]),e.matched.includes(o)||e.open.includes(o))return"step";e.open.push(o);let r=e.cards[o];if(e.open.length===1)return t.sayNow=u(r),"step";let[i,n]=e.open;return e.cards[i]===e.cards[n]?(e.matched.push(i,n),e.open=[],e.matched.length===e.cards.length?"right":(t.sayNow=`${u(r)}. A pair!`,"step")):(t.sayNow=`${u(r)}. Not the same. Look again.`,"miss")}},praise:e=>`You found all ${e.cards.length/2} pairs!`};var Tr={red:{fill:"#e2675b",shape:"circle"},blue:{fill:"#4f9fd9",shape:"square"},yellow:{fill:"#f2c032",shape:"triangle"},green:{fill:"#5fb36f",shape:"heart"},purple:{fill:"#9b6fd1",shape:"star"}};function vr(e){let t=Tr[e],a={circle:'<circle cx="30" cy="30" r="22"/>',square:'<rect x="9" y="9" width="42" height="42" rx="8"/>',triangle:'<path d="M30 6L54 50H6Z" stroke-linejoin="round"/>',heart:'<path d="M30 52C8 36 6 20 16 13C23 8 29 13 30 18C31 13 37 8 44 13C54 20 52 36 30 52Z"/>',star:'<path d="M30 5L37 22L55 23L41 35L46 53L30 43L14 53L19 35L5 23L23 22Z" stroke-linejoin="round"/>'}[t.shape];return`<svg viewBox="0 0 60 60" aria-hidden="true" class="bead-art"><g fill="${t.fill}" stroke="#2e3a3f" stroke-width="3">${a}</g><circle cx="30" cy="30" r="4" fill="#fff" stroke="#2e3a3f" stroke-width="2"/></svg>`}var Sr={id:"pattern",icon:y.pattern,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=S(t,a,e,o,r),n=$(r+o*53),l=n.shuffle(Object.keys(Tr)),c=[...new Set(i)],d=[...i].map(x=>l[c.indexOf(x)]),p=d.length===2?8:Math.max(9,d.length*2+2),h=Array.from({length:p},(x,k)=>d[k%d.length]),f=[...new Set(d)],m=n.shuffle(t.child.calm?f:[...f,l.find(x=>!f.includes(x))]);return{target:i,beads:h,shown:p-2,options:m}},say:e=>`${e.beads.slice(0,e.shown).join(", ")}. What comes next?`,model:e=>`Next comes ${e.beads[e.shown]}.`,cue:e=>`[data-act="bead"][data-arg="${e.beads[e.shown]}"]`,view(e,t){return s`<div class="pattern">
      <div class="string" role="list" aria-label="The bead string">
        <span class="string-line" aria-hidden="true"></span>
        ${e.beads.map((a,o)=>s`<span
              class="string-bead ${o>=e.shown?"empty":""} ${o===e.shown?"next":""} ${o===e.shown-1&&t.lastAdded?"added":""}"
              role="listitem"
              ${o===e.shown?s`data-drop="string"`:""}
              aria-label="${o<e.shown?a:"empty"}"
            >
              ${o<e.shown?g(vr(a)):"?"}
            </span>`)}
      </div>
      <div class="bead-box">
        ${e.options.map(a=>s`<button
              class="bead-choice ${t.wrongId===a?"nope":""}"
              data-act="bead"
              data-arg="${a}"
              data-drag="${a}"
            >
              ${g(vr(a))}<b>${a}</b>
            </button>`)}
      </div>
    </div>`},act:{bead(e,t,a){return a!==e.beads[e.shown]?(t.wrongId=a,t.wrongSay=`Not ${a}. Say the pattern: ${e.beads.slice(0,e.shown).join(", ")}, …`,"wrong"):(e.shown++,t.lastAdded=!0,e.shown===e.beads.length?"right":"step")}},drop(e,t,a,o){return o==="string"?this.act.bead(e,t,a):void 0},stepSay:e=>e.beads[e.shown-1],praise:e=>`${e.beads.join(", ")}. You finished the pattern!`};var Mr={happy:[["present","{n} got a present."],["cake","It is {n}’s birthday party."],["puppy","{n} is playing with a puppy."]],sad:[["ice-cream","{n} wanted an ice cream, but the shop was closed."],["balloon","{n}’s balloon flew away."]],angry:[["ball","Someone took {n}’s ball and will not give it back."],["toy-car","Someone grabbed {n}’s toy car."]],scared:[["moon","{n} woke up in the dark and heard a strange noise."],["drum","Someone banged a big drum right next to {n}."]],surprised:[["bunny","A bunny suddenly hopped up to {n}!"],["party-hat","Everyone jumped out and shouted “Hello, {n}!”"]]},dt={happy:{good:["🙌","Join in and play together","{n} smiles even more. Fun is better together!"],bad:["🙅","Say “Go away!”","That would make {n} sad. Happy times are better shared."]},sad:{good:["🤗","Give a hug and say “Are you okay?”","{n} feels a bit better. A kind friend helps."],bad:["😂","Laugh at {n}","Laughing makes a sad friend feel worse."]},angry:{good:["🌬️","Say “Let’s breathe slowly”","{n} breathes slowly and feels calmer."],bad:["👊","Push and shout","Pushing hurts, and then two people are angry."]},scared:{good:["🤝","Hold hands and find a grown-up","{n} feels safe again."],bad:["👻","Shout “BOO!”","Shouting “boo” makes a scared friend more scared."]},surprised:{good:["❓","Ask “What happened?”","{n} tells you all about it."],bad:["🙈","Look away and say nothing","Then {n} has nobody to share the surprise with."]}},Pt=(e,t)=>e.replaceAll("{n}",t.friend.name);function Lr(e){let t={happy:'<path d="M18 36Q30 48 42 36" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',sad:'<path d="M19 44Q30 35 41 44" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 20L24 16M36 16L46 20" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M19 30Q17 35 19 37Q22 37 21 32Z" fill="#7cc4e8"/>',angry:'<path d="M20 43Q30 38 40 43" fill="none" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/><path d="M14 15L26 21M34 21L46 15" stroke="#2e3a3f" stroke-width="3.5" stroke-linecap="round"/>',scared:'<path d="M20 43Q23 39 26 43T32 43T38 43" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/><path d="M14 17Q19 12 25 16M35 16Q41 12 46 17" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>',surprised:'<ellipse cx="30" cy="42" rx="5" ry="7" fill="#2e3a3f"/><path d="M14 14Q19 9 25 13M35 13Q41 9 46 14" fill="none" stroke="#2e3a3f" stroke-width="3" stroke-linecap="round"/>'}[e],a=e==="scared"||e==="surprised";return`<svg viewBox="0 0 60 60" aria-hidden="true" class="feel-face"><circle cx="30" cy="30" r="27" fill="${{happy:"#ffd76a",sad:"#9fd3f2",angry:"#f29a8a",scared:"#d9c8f2",surprised:"#ffe7a8"}[e]}" stroke="#2e3a3f" stroke-width="3"/><circle cx="21" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/><circle cx="39" cy="26" r="${a?4.5:3.5}" fill="#2e3a3f"/>${t}</svg>`}var zr={id:"feel",icon:y.feel,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*59),c=l.pick(N),[d,p]=l.pick(Mr[n]||Mr.happy),h=Z(e,a,t.child).filter(k=>Lt.includes(k)),f=(h.length>=3?h:Lt).filter(k=>k!==n),m=l.shuffle([n,...l.shuffle(f).slice(0,t.child.calm?1:2+se(t.child))]),x=l.shuffle(["good","bad"]);return{target:n,friend:c,prop:d,story:p.replace("{n}",c.name),choices:m,kind:x,answered:!1}},say:e=>e.answered?`${e.friend.name} feels ${e.target}. What could you do? Give ${e.friend.name} a kind card.`:`${e.story} How does ${e.friend.name} feel?`,model:e=>e.answered?`Kind: ${Pt(dt[e.target].good[1],e).toLowerCase()}.`:`${e.friend.name} feels ${e.target}. Look at the face.`,cue:e=>e.answered?'[data-act="kind"][data-arg="good"]':`[data-act="feeling"][data-arg="${e.target}"]`,view(e,t){return s`<div class="feel">
      <div class="feel-scene">
        <span class="feel-kid ${e.helped?"helped":""}" data-drop="kid"
          >${g(V(e.friend,e.helped?"happy":e.target))}</span
        >
        <span class="feel-prop">${b(e.prop)}</span>
        <p class="feel-story">${e.story}</p>
      </div>
      ${e.answered?s`<p class="feel-question">
              <span class="feel-named">${g(Lr(e.target))}</span> ${e.friend.name} feels
              <b>${e.target}</b>. What could you do?
            </p>
            <div class="feel-kinds" role="group" aria-label="What could you do?">
              ${e.kind.map(a=>{let[o,r]=dt[e.target][a];return s`<button
                  class="feel-kind ${t.wrongId===a?"nope":""} ${e.helped&&a==="good"?"chosen":""}"
                  data-act="kind"
                  data-arg="${a}"
                  data-drag="${a}"
                >
                  <span aria-hidden="true">${o}</span><b>${Pt(r,e)}</b>
                </button>`})}
            </div>`:s`<p class="feel-question">How does <b>${e.friend.name}</b> feel?</p>
            <div class="feel-choices">
              ${e.choices.map(a=>s`<button
                    class="feel-choice ${t.wrongId===a?"nope":""}"
                    data-act="feeling"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${g(Lr(a))}<b>${a}</b>
                  </button>`)}
            </div>`}
      ${e.helped?s`<p class="feel-help" role="status">${Pt(dt[e.target].good[2],e)}</p>`:""}
    </div>`},act:{feeling(e,t,a){if(!e.answered)return a!==e.target?(t.wrongId=a,t.wrongSay=`Look at ${e.friend.name}’s face again.`,"wrong"):(e.answered=!0,t.wrongId=null,t.sayNow=`Yes, ${e.friend.name} feels ${e.target}.`,"step")},kind(e,t,a){if(!(!e.answered||e.helped||!dt[e.target][a]))return a==="bad"?(t.wrongId=a,t.wrongSay=`${Pt(dt[e.target].bad[2],e)} What would be kind?`,"wrong"):(e.helped=!0,"right")}},drop(e,t,a,o){if(o==="kid")return e.answered?this.act.kind(e,t,a):this.act.feeling(e,t,a)},praise:e=>`${Pt(dt[e.target].good[2],e)} You were a good friend.`};var ct={leo:"who uses a wheelchair",mia:"who talks with a tablet",sam:"who wears ear defenders",ava:"who wears purple glasses",noah:"who wears hearing aids",zara:"who walks with a walker",ben:"who uses a white cane",lily:"who has a fidget spinner"},Ar={leo:"Leo’s wheelchair takes Leo everywhere.",mia:"Mia’s tablet speaks the words Mia chooses.",sam:"Sam’s ear defenders make loud places quiet.",ava:"Ava’s glasses help Ava see clearly.",noah:"Noah’s hearing aids help Noah hear.",zara:"Zara’s walker helps Zara walk steadily.",ben:"Ben’s white cane helps Ben find the way.",lily:"Lily’s fidget spinner helps Lily stay calm and ready."},jr='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>',pe=e=>{var t;return((t=N.find(a=>a.id===e))==null?void 0:t.name)||e},Nr={id:"catch",icon:y.catch,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*61),c=t.child.calm?l.shuffle([n,...l.shuffle(N.map(f=>f.id).filter(f=>f!==n)).slice(0,3)]):N.map(f=>f.id),d=e.variant==="clue",p=(d||t.child.calm?2:3)+(t.child.calm?0:se(t.child)),h=[n];for(;h.length<p;){let f=l.pick(c.filter(m=>m!==h.at(-1)&&!h.includes(m)));h.push(f)}return{target:n,clue:d,friends:c,chain:h,k:0,caught:null,from:null}},say:e=>e.k>=e.chain.length?`${pe(e.caught)} has the ball!`:Xa(e,e.chain[e.k]),model:e=>{let t=e.chain[e.k];return`Here is ${pe(t)}. ${e.clue?pe(t)+" "+ct[t].replace("who ","")+".":""}`},cue:e=>`[data-act="throw"][data-arg="${e.chain[e.k]}"]`,view(e,t){let a=360/e.friends.length,o=e.friends.indexOf(e.caught),r=e.friends.indexOf(e.from),i=e.chain[e.k],n=e.k>=e.chain.length;return s`<div class="catch ${e.clue&&!e.caught?"no-names":""}">
      <p class="catch-ask">
        ${n?s`<b>${pe(e.caught)}</b> has the ball!`:e.clue?s`${e.caught?s`<b>${pe(e.caught)}</b> has it. `:""}Throw to the friend
                <b>${ct[i]}</b>.`:s`${e.caught?s`<b>${pe(e.caught)}</b> has it. `:""}Throw to <b>${pe(i)}</b>.`}
        <span class="catch-dots" aria-label="${Math.min(e.k,e.chain.length)} of ${e.chain.length} catches"
          >${e.chain.map((l,c)=>s`<i class="${c<e.k?"on":""}"></i>`)}</span
        >
      </p>
      <div class="ring catch-ring" style="--step:${a}deg">
        ${e.friends.map((l,c)=>{let d=N.find(p=>p.id===l);return s`<button
            class="ring-kid ${t.wrongId===l?"nope":""} ${e.caught===l?"caught":""}"
            style="--i:${c}"
            data-act="throw"
            data-arg="${l}"
            data-drop="${l}"
            aria-label="${d.name}"
          >
            ${g(V(d,"happy",e.caught===l?"hold":""))}<span class="kid-name">${d.name}</span>
          </button>`})}
        ${e.caught?s`<button
              class="catch-ball flown ${r>=0?"pass":""} ${n?"":"held"}"
              style="--i:${o};--f:${r}"
              ${n?"disabled":s`data-drag="ball" data-act="hear"`}
              aria-label="${pe(e.caught)} has the ball"
            >
              ${g(jr)}
            </button>`:s`<button
              class="catch-ball"
              data-drag="ball"
              data-act="hear"
              aria-label="The ball: tap a friend to throw it"
            >
              ${g(jr)}
            </button>`}
      </div>
      ${e.caught?s`<p class="feel-help" role="status">${Ar[e.caught]}</p>`:""}
    </div>`},act:{throw(e,t,a){let o=e.chain[e.k];if(!(!o||!a||a==="ball"))return a===e.caught?(t.sayNow=`${pe(a)} has the ball now. ${Xa(e,o)}`,"say"):a!==o?(t.wrongId=a,t.wrongSay=e.clue?`That is ${pe(a)}. Find the friend ${ct[o]}.`:`That is ${pe(a)}. Where is ${pe(o)}?`,"wrong"):(e.from=e.caught,e.caught=a,e.k++,e.k<e.chain.length?(t.sayNow=`${pe(a)} caught it! ${Xa(e,e.chain[e.k])}`,"step"):"right")},hear:()=>"say"},drop(e,t,a,o){return this.act.throw(e,t,o)},praise:e=>`${pe(e.caught)} caught it! ${Ar[e.caught]}`};function Xa(e,t){return e.clue?`Throw the ball to the friend ${ct[t]}.`:`Throw the ball to ${pe(t)}.`}var eo={yellow:["#f2c53d","#b98d12"],blue:["#5b8fd9","#2f5c9e"],red:["#e0605a","#a5332e"]},Cr={star:"M50 8L61 34L89 36L67 54L75 82L50 66L25 82L33 54L11 36L39 34Z",heart:"M50 84Q14 60 14 36Q14 16 32 16Q44 16 50 30Q56 16 68 16Q86 16 86 36Q86 60 50 84Z",moon:"M62 10Q30 16 28 48Q30 82 64 88Q40 74 40 48Q40 24 62 10Z",circle:"M50 14A36 36 0 1 1 49.9 14Z"};var Rs=[["yellow","star"],["red","heart"],["blue","moon"],["blue","star"],["yellow","moon"],["red","circle"]],Ja=(e,t)=>`<svg viewBox="0 0 100 100" aria-hidden="true" class="hunt-shape"><path d="${Cr[e]}" fill="${eo[t][0]}" stroke="${eo[t][1]}" stroke-width="5" stroke-linejoin="round"/></svg>`,Ye=(e,t)=>`${e} ${t==="circle"?"ball":t}`,Ir={id:"hunt",icon:y.hunt,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r),l=$(r+o*43),c=Number(n)||12;t.child.calm?c=Math.min(c,9):c=Math.min(20,c+4*se(t.child));let d=c<=9?3:c<=16?4:5,p=Math.max(2,Math.round(c/3));i.look||(i.look=l.shuffle(Rs));let[h,f]=i.look[o%i.look.length],m=Object.keys(eo).filter(I=>I!==h),x=Object.keys(Cr).filter(I=>I!==f),k=[];for(let I=0;k.length<c-p;I++)k.push(I%2?{shape:f,colour:l.pick(m)}:{shape:l.pick(x),colour:I%4?h:l.pick(m)});let C=l.shuffle([...Array.from({length:p},()=>({shape:f,colour:h,hit:!0})),...k]).map((I,Qe)=>({...I,i:Qe,found:!1}));return{target:String(c),size:c,cols:d,colour:h,shape:f,items:C,want:p,check:null}},say:e=>e.check!==null?"Let’s check this row, one picture at a time.":`Find every ${Ye(e.colour,e.shape)}. When you have looked everywhere, tap “I’ve looked everywhere”.`,model:e=>e.items.find(a=>a.hit&&!a.found)?`Here is a ${Ye(e.colour,e.shape)}.`:"You found them all. Tap “I’ve looked everywhere”.",cue(e){let t=e.items.find(a=>a.hit&&!a.found);return t?`[data-act="pick"][data-arg="${t.i}"]`:'[data-act="done"]'},view(e,t){let a=e.items.filter(o=>o.found).length;return s`<div class="hunt">
      <div class="hunt-card">
        <span class="hunt-look" aria-hidden="true">${g(Ja(e.shape,e.colour))}</span>
        <span>Find every <b>${Ye(e.colour,e.shape)}</b></span>
      </div>
      <div class="hunt-grid" style="--cols:${e.cols}">
        ${e.items.map((o,r)=>{let i=Math.floor(r/e.cols);return s`<button
            class="hunt-item ${o.found?"found":""} ${t.wrongId===String(o.i)?"nope":""} ${e.check===i?"checking":""}"
            data-act="pick"
            data-arg="${o.i}"
            ${o.found?"":s`data-drag="${o.i}"`}
            aria-label="${Ye(o.colour,o.shape)}${o.found?", found":""}"
          >
            ${g(Ja(o.shape,o.colour))}
          </button>`})}
      </div>
      <div class="hunt-side">
        <div class="hunt-jar" data-drop="jar" role="img" aria-label="${a} found">
          <span class="jar-items"
            >${e.items.filter(o=>o.found).map(o=>s`<span class="jar-item">${g(Ja(o.shape,o.colour))}</span>`)}</span
          >
          <b class="jar-count">${a}</b>
        </div>
        <button class="big-btn go hunt-done" data-act="done">✔ I’ve looked everywhere</button>
      </div>
    </div>`},act:{pick(e,t,a){let o=e.items[Number(a)];if(!(!o||o.found)){if(!o.hit)return t.wrongId=a,t.wrongSay=`That is a ${Ye(o.colour,o.shape)}. We are looking for ${Ye(e.colour,e.shape)}s.`,"wrong";if(o.found=!0,e.check!==null){let r=e.items.findIndex(i=>i.hit&&!i.found);e.check=r<0?null:Math.floor(r/e.cols)}return"step"}},done(e,t){let a=e.items.findIndex(o=>o.hit&&!o.found);return a<0?"right":(e.check=Math.floor(a/e.cols),t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow="One is still hiding. Let’s check, row by row. Look at this row.","step")}},drop(e,t,a,o){return o==="jar"?this.act.pick(e,t,a):void 0},stepSay:e=>`${e.items.filter(t=>t.found).length}.`,praise:e=>`You found all ${e.want} ${Ye(e.colour,e.shape)}s, and you checked. Great looking!`};var Qs=["ball","cup","book","apple","sock","banana","hat","spoon","toy-car","duck"],Fe={box:{words:"in the box",verb:"Put"},basket:{words:"in the basket",verb:"Put"},teddy:{words:"to Teddy",verb:"Give"}},Ht=e=>`${Fe[e.place].verb} the ${u(e.thing)} ${Fe[e.place].words}`,to=e=>e.map((t,a)=>a?t.charAt(0).toLowerCase()+t.slice(1):t).join(", then "),Or={id:"follow",icon:y.follow,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=S(t,a,e,o,r),n=$(r+o*47),l=Math.max(1,Math.min(3,Number(i)||2))+se(t.child),c=n.shuffle(Qs).slice(0,l+(t.child.calm?1:2)),d=c.slice(0,l).map(p=>({thing:p,place:n.pick(Object.keys(Fe))}));for(let p=1;p<d.length;p++)d[p].place===d[p-1].place&&(d[p].place=n.pick(Object.keys(Fe).filter(h=>h!==d[p-1].place)));return{target:String(l),steps:d,mat:n.shuffle(c),done:0,held:null,at:{box:[],basket:[],teddy:[]}}},say:e=>e.done?`Teddy said: ${to(e.steps.map(Ht))}. What’s next?`:`Listen. Teddy says: ${to(e.steps.map(Ht))}.`,model:e=>{let t=e.steps[e.done];return t?`${Ht(t)}. Like this.`:""},cue(e){let t=e.steps[e.done];return t?e.held===t.thing?`[data-act="place"][data-arg="${t.place}"]`:`[data-act="thing"][data-arg="${t.thing}"]`:null},view(e,t){let a=o=>o.map(r=>s`<span class="in-it">${b(r)}</span>`);return s`<div class="follow">
      <div class="follow-says">
        <span class="follow-bubble" aria-hidden="true">💬</span>
        ${t.level>=1?s`<ol class="follow-steps">
              ${e.steps.map((o,r)=>s`<li class="${r<e.done?"did":r===e.done?"now":""}">
                    ${b(o.thing)}<span>${Ht(o)}</span>
                  </li>`)}
            </ol>`:s`<b>Teddy says… do it in order.</b>`}
      </div>
      <div class="follow-places">
        ${Object.entries(Fe).map(([o,r])=>s`<button
              class="follow-place place-${o} ${t.wrongId===o?"nope":""} ${e.held?"ready":""}"
              data-act="place"
              data-arg="${o}"
              data-drop="${o}"
              aria-label="${o==="teddy"?"Teddy":"the "+o}${e.at[o].length?", has "+e.at[o].map(u).join(" and "):""}"
            >
              ${o==="teddy"?s`<span class="follow-teddy"
                    >${g(ne())}<span class="teddy-holds">${a(e.at.teddy)}</span></span
                  >`:s`<span class="follow-cont"
                    ><span class="cont-items">${a(e.at[o])}</span>${g(o==="box"?ar("#7cc4a4"):da)}</span
                  >`}
              <b>${o==="teddy"?"Teddy":o}</b>
            </button>`)}
      </div>
      <div class="follow-mat" role="group" aria-label="Things on the mat">
        ${e.mat.filter(o=>!Object.values(e.at).flat().includes(o)).map(o=>s`<button
                class="thing follow-thing ${e.held===o?"held":""} ${t.wrongId===o?"nope":""}"
                data-act="thing"
                data-arg="${o}"
                data-drag="${o}"
                aria-pressed="${String(e.held===o)}"
                aria-label="${u(o)}"
              >
                ${b(o)}
              </button>`)}
      </div>
    </div>`},act:{thing(e,t,a){return e.held=e.held===a?null:a,e.said=e.held?u(a):null,"step"},place(e,t,a){let o=e.steps[e.done];if(!e.held)return t.sayNow="First pick up a thing.","step";if(o){if(e.held!==o.thing||a!==o.place){t.wrongId=e.held!==o.thing?e.held:a;let r=e.steps.findIndex(i=>i.thing===e.held);return t.wrongSay=r>e.done?`Nearly! The ${u(e.held)} comes later.`:r===e.done?`The ${u(e.held)} goes somewhere else.`:"Listen again.",e.held=null,"wrong"}return e.at[a].push(e.held),e.held=null,e.said=`${Fe[a].words}.`,e.done++,e.done===e.steps.length?"right":"step"}}},drop(e,t,a,o){if(Fe[o])return e.held=a,this.act.place(e,t,o)},stepSay:e=>e.said,praise:e=>`You did it all, in order: ${to(e.steps.map(Ht))}.`};var oo='<svg viewBox="0 0 60 70" aria-hidden="true" class="track-counter"><ellipse cx="30" cy="64" rx="20" ry="5" fill="#2e3a3f" opacity=".15"/><path d="M14 62Q14 44 30 40Q46 44 46 62Z" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15" fill="#e2675b" stroke="#2e3a3f" stroke-width="3"/><circle cx="25" cy="23" r="2.5" fill="#2e3a3f"/><circle cx="35" cy="23" r="2.5" fill="#2e3a3f"/><path d="M24 30Q30 35 36 30" fill="none" stroke="#2e3a3f" stroke-width="2.5" stroke-linecap="round"/></svg>',ao=oo.replace(/#e2675b/g,"#c58b5a").replace('class="track-counter"','class="track-counter ted"').replace('<circle cx="30" cy="26" r="15"','<circle cx="18" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="42" cy="13" r="6" fill="#c58b5a" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="15"'),qs=e=>`<svg viewBox="0 0 60 60" aria-hidden="true" class="spin-dots">${(e===1?[[30,30]]:[[19,30],[41,30]]).map(([t,a])=>`<circle cx="${t}" cy="${a}" r="8" fill="#2e3a3f"/>`).join("")}</svg>`,Pr={id:"track",icon:y.track,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=S(t,a,e,o,r),n=$(r+o*53),l=Number(i)||10,c=Array.from({length:l},()=>n.next()<.5?1:2),d=Array.from({length:l},()=>n.next()<.5?1:2);return{target:String(l),end:l,pos:0,spins:c,tedSpins:d,turn:0,roll:0,left:0,ted:0,tedRoll:0}},say:e=>e.roll?`You spun ${e.roll}. Move ${e.roll} ${e.roll===1?"square":"squares"}. Count the numbers as you go.`:e.pos?`${e.tedRoll?`Teddy spun ${e.tedRoll}, to ${e.ted}. `:""}Your turn: spin!`:`Get your counter to ${e.end}! Spin the spinner.`,model:e=>{let t=Math.min(e.end,e.pos+e.left);if(!e.roll)return"Tap the spinner.";let a=[];for(let o=e.pos+1;o<=t;o++)a.push(o);return`${a.join(", ")}. Put the counter on ${t}.`},cue:e=>e.roll?`[data-act="square"][data-arg="${Math.min(e.end,e.pos+e.left)}"]`:'[data-act="spin"]',view(e,t){let a=Array.from({length:e.end},(o,r)=>r+1);return s`<div class="track">
      <div class="track-top">
        <button
          class="spinner ${e.roll?"spun":""}"
          data-act="spin"
          aria-label="${e.roll?`You spun ${e.roll}`:"Spin the spinner"}"
          ${e.roll?"disabled":""}
        >
          <span class="spin-face">${e.roll?g(qs(e.roll)):s`<b>?</b>`}</span>
          <b>${e.roll?e.roll:"Spin"}</b>
        </button>
        <p class="track-goal">
          Get to <b>${e.end}</b>! <span aria-hidden="true">🏁</span>
          <span class="track-ted-note"
            ><span class="track-key" aria-hidden="true">${g(ao)}</span>Teddy:
            ${e.ted||"Start"}</span
          >
        </p>
      </div>
      <ol class="track-board" style="--n:${e.end}" aria-label="Number track">
        <li class="track-start ${e.pos===0?"here":""}" ${e.pos===0?"":'aria-hidden="true"'}>
          ${e.pos===0?s`<span class="track-me" data-drag="me" aria-label="Your counter, at the start"
                >${g(oo)}</span
              >`:""}
          ${e.ted===0?s`<span class="track-ted" aria-hidden="true">${g(ao)}</span>`:""}
          <b>Start</b>
        </li>
        ${a.map(o=>s`<li class="track-cell">
              <button
                class="track-sq ${o<=e.pos?"past":""} ${o===e.pos?"here":""} ${t.wrongId===String(o)?"nope":""} ${o===e.end?"last":""}"
                data-act="square"
                data-arg="${o}"
                data-drop="${o}"
                aria-label="${o}${o===e.pos?", your counter is here":""}"
              >
                <b>${o}</b>
                ${o===e.pos?s`<span class="track-me" data-drag="me" aria-hidden="true">${g(oo)}</span>`:""}
                ${o===e.ted?s`<span class="track-ted ${e.tedRoll?"hopped":""}" aria-hidden="true"
                      >${g(ao)}</span
                    >`:""}
              </button>
            </li>`)}
      </ol>
    </div>`},act:{spin(e){if(!e.roll)return e.roll=e.spins[e.turn++%e.spins.length],e.left=e.roll,e.tedRoll=0,"say"},square(e,t,a){let o=Number(a);if(!e.roll)return t.sayNow="Spin the spinner first.","step";let r=Math.min(e.end,e.pos+e.left);if(o===e.pos)return;if(o===e.pos+1&&o<r)return e.pos=o,e.left--,t.sayNow=String(o),"step";if(o!==r){t.wrongId=a;let n=[];for(let l=e.pos+1;l<=r;l++)n.push(l);return t.wrongSay=`Count on from ${e.pos||"the start"}: ${n.join(", ")}.`,"wrong"}let i=[];for(let n=e.pos+1;n<=r;n++)i.push(n);return e.pos=r,e.roll=0,e.left=0,e.pos>=e.end?(t.sayNow=i.join(", ")+"!","right"):(e.ted<e.end?(e.tedRoll=e.tedSpins[(e.turn-1)%e.tedSpins.length],e.ted=Math.min(e.end,e.ted+e.tedRoll),t.sayNow=`${i.join(", ")}. ${e.ted>=e.end?"Teddy got to the end! Now you finish too.":`Teddy spins ${e.tedRoll}, to ${e.ted}. Your turn!`}`):(e.tedRoll=0,t.sayNow=`${i.join(", ")}. Spin again!`),"step")}},drop(e,t,a,o){return a==="me"?this.act.square(e,t,o):void 0},praise:e=>`You got to ${e.end}! Well played. Teddy says “Good game!”`};var Ds={c:"k",k:"c"},ro=e=>e.charAt(0).toUpperCase()+e.slice(1),Hr={id:"sounds",icon:y.sounds,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*61),c=je[n]||je.s,d=c[0],p=t.child.calm,h=Math.min(o,2),f=l.shuffle(c.slice(1)).slice(0,p?2:2+h),m=Object.keys(je).filter(k=>k!==n&&Ds[n]!==k),x=l.shuffle(m).slice(0,p?2:3+h).map(k=>l.pick(je[k]));return{target:n,anchor:d,answers:f,choices:l.shuffle([...f,...x]),found:[]}},say:e=>e.found.length?`${e.answers.length-e.found.length} more!`:`${e.target}, like ${u(e.anchor)}. Find ${e.answers.length} more that start with ${e.target}.`,model:e=>{let t=e.answers.find(a=>!e.found.includes(a));return`${ro(u(e.anchor))}, ${u(t)}. They both start with ${e.target}.`},cue:e=>`[data-act="pick"][data-arg="${e.answers.find(t=>!e.found.includes(t))}"]`,view(e,t){return s`<div class="sounds hunt-sounds">
      <div
        class="sound-home"
        data-drop="letter"
        role="group"
        aria-label="Letter ${e.target}, like ${u(e.anchor)}. ${e.found.length} of ${e.answers.length} found."
      >
        <b class="sound-letter">${e.target}</b>
        <span class="sound-pics">
          <span class="sound-pic">${b(e.anchor)}<i>${u(e.anchor)}</i></span>
          ${e.answers.map((a,o)=>e.found[o]?s`<span class="sound-pic new">${b(e.found[o])}<i>${u(e.found[o])}</i></span>`:s`<span class="sound-pic empty" aria-hidden="true">?</span>`)}
        </span>
      </div>
      <div class="sound-choices">
        ${e.choices.filter(a=>!e.found.includes(a)).map(a=>s`<button
                class="thing sound-choice ${t.wrongId===a?"nope":""}"
                data-act="pick"
                data-arg="${a}"
                data-drag="${a}"
                aria-label="${u(a)}"
              >
                ${b(a)}<b>${u(a)}</b>
              </button>`)}
      </div>
    </div>`},act:{pick(e,t,a){if(!(e.found.length===e.answers.length||e.found.includes(a)))return e.answers.includes(a)?(e.found.push(a),e.found.length===e.answers.length?"right":(t.sayNow=`${ro(u(a))}!`,"step")):(t.wrongId=a,t.wrongSay=`${ro(u(a))} starts with ${a[0]}.`,"wrong")}},drop(e,t,a,o){return o==="letter"?this.act.pick(e,t,a):void 0},praise:e=>`You found them all! ${[e.anchor,...e.answers].map(u).join(", ")}: they all start with ${e.target}.`};var pt={school:{name:"School day",for:"school",need:["lunchbox","water-bottle","book","pencil"]},swim:{name:"Swimming",for:"swimming",need:["swimsuit","towel","goggles"]},rain:{name:"Rainy walk",for:"a rainy walk",need:["raincoat","umbrella","boot"]},picnic:{name:"Picnic",for:"a picnic",need:["sandwich","apple","water-bottle","blanket"]},snow:{name:"Snowy day",for:"a snowy day",need:["coat","scarf","mitten"]},art:{name:"Art club",for:"art club",need:["crayon","scissors","glue","paintbrush"]}},Vs=["ball","teddy-bear","drum","kite","toy-car","sun-hat","sunglasses"],Ys='<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-back"><path d="M70 40Q70 12 100 12Q130 12 130 40" fill="none" stroke="#2e3a3f" stroke-width="7" stroke-linecap="round"/><rect x="20" y="36" width="160" height="128" rx="26" fill="#3f6fb5" stroke="#2e3a3f" stroke-width="4"/></svg>',Fs=e=>`<svg viewBox="0 0 200 170" aria-hidden="true" class="bag-front"><path d="M20 ${e?50:84}H180V138Q180 164 154 164H46Q20 164 20 138Z" fill="#5b8fd9" stroke="#2e3a3f" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="${e?92:108}" width="84" height="40" rx="10" fill="#86aee8" stroke="#2e3a3f" stroke-width="3"/>${e?'<path d="M28 50H172" stroke="#e0b23a" stroke-width="5" stroke-dasharray="6 5"/><circle cx="170" cy="50" r="7" fill="#e0b23a" stroke="#2e3a3f" stroke-width="2.5"/>':""}</svg>`,Er={id:"pack",icon:y.pack,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*67),c=pt[n]||pt.school,d=[...Vs,...Object.values(pt).flatMap(h=>h.need).filter(h=>!c.need.includes(h))].filter((h,f,m)=>m.indexOf(h)===f),p=l.shuffle(d).slice(0,t.child.calm?1:3+se(t.child));return{target:n,name:c.name,for:c.for,need:c.need,shelf:l.shuffle([...c.need,...p]),packed:[],check:null,closed:!1}},say:e=>e.packed.length?`Look at your list. What else do we need for ${e.for}?`:`${e.name}! Look at the list and pack the bag. Then close the bag.`,model:e=>{let t=e.need.find(a=>!e.packed.includes(a));return t?`The list says ${u(t)}. Put the ${u(t)} in the bag.`:"Everything is in. Close the bag."},cue(e){let t=e.need.find(a=>!e.packed.includes(a));return t?`[data-act="pack"][data-arg="${t}"]`:'[data-act="close"]'},view(e,t){return s`<div class="pack">
      <div class="pack-list" role="list" aria-label="My list for ${e.name}">
        <b class="pack-title">${e.name}</b>
        ${e.need.map(a=>s`<span
              role="listitem"
              class="pack-need ${e.packed.includes(a)?"ticked":""} ${e.check===a?"checking":""}"
              aria-label="${u(a)}${e.packed.includes(a)?", packed":""}"
              >${b(a)}<i aria-hidden="true">${e.packed.includes(a)?"✔":""}</i></span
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
                  ${b(a)}
                </button>`)}
        </div>
        <div
          class="pack-bag ${e.closed?"closed":""}"
          data-drop="bag"
          role="img"
          aria-label="The bag${e.packed.length?", with "+e.packed.map(u).join(", "):", empty"}"
        >
          ${g(Ys)}
          <span class="bag-items"
            >${e.closed?"":e.packed.map(a=>s`<span class="bag-item">${b(a)}</span>`)}</span
          >
          ${g(Fs(e.closed))}
        </div>
      </div>
      <button class="big-btn go pack-close" data-act="close" ${e.closed?"disabled":""}>
        🎒 Close the bag
      </button>
    </div>`},act:{pack(e,t,a){if(!(e.closed||e.packed.includes(a)))return e.need.includes(a)?(e.packed.push(a),e.check&&(e.check=e.need.find(o=>!e.packed.includes(o))||null),t.sayNow=`The ${u(a)}: tick!`,"step"):(t.wrongId=a,t.wrongSay=`The ${u(a)} is not on the list.`,"wrong")},close(e,t){if(e.closed)return;let a=e.need.find(o=>!e.packed.includes(o));return a?(e.check=a,t.level=Math.max(t.level,1),t.used=Math.max(t.used,t.level),t.sayNow=`Let’s check the list. Is the ${u(a)} in the bag?`,"step"):(e.closed=!0,"right")}},drop(e,t,a,o){return o==="bag"?this.act.pack(e,t,a):void 0},praise:e=>`The bag is ready for ${e.for}. You checked your list!`};var L=96,Q="#2e3a3f",z=34,M=126,Me=.36,ua=e=>e.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"").replace(/<ellipse cx="70" cy="194"[^>]*\/>/,""),T=(e,t,a,o="",r=Me)=>`<g transform="translate(${a-70*r} ${L-194*r}) scale(${r})">${ua(V(e,t,o))}</g>`,fe=(e,t,a=Me,o=17)=>_(e,t,L-62*a-1,o),W=(e=Me)=>L-172*e,_=(e,t,a,o,r=0)=>`<image href="${na(e)}" x="${t-o/2}" y="${a-o/2}" width="${o}" height="${o}"${r?` transform="rotate(${r} ${t} ${a})"`:""}/>`;function G(e,t,a,{to:o=[e,t+16],w:r=a.length*6.4+12,shout:i=!1}={}){e=Math.min(160-r/2-2,Math.max(r/2+2,e));let n=17,l=e-r/2,c=t-n/2,d=`<path d="M${e-4} ${t+n/2-1}L${o[0]} ${o[1]}L${e+5} ${t+n/2-1}Z" fill="#fff" stroke="${Q}" stroke-width="1.6" stroke-linejoin="round"/>`,p=i?`<path d="${Us(l,c,r,n)}" fill="#fff4c2" stroke="#d64545" stroke-width="1.8" stroke-linejoin="round"/>`:`<rect x="${l}" y="${c}" width="${r}" height="${n}" rx="8" fill="#fff" stroke="${Q}" stroke-width="1.6"/>`;return`${d}${p}<text x="${e}" y="${t+4}" text-anchor="middle" font-size="11" font-weight="800" fill="${i?"#c03a3a":Q}">${a}</text>`}function Us(e,t,a,o){let r=[],i=Math.max(4,Math.round(a/9));for(let n=0;n<=i;n++)r.push([e+a*n/i,n%2?t-4:t]);r.push([e+a+4,t+o/2]);for(let n=i;n>=0;n--)r.push([e+a*n/i,n%2?t+o+4:t+o]);return r.push([e-4,t+o/2]),"M"+r.map(n=>n.map(l=>l.toFixed(1)).join(" ")).join("L")+"Z"}var Ie=(e,t,a=1,o="#ef6f8f")=>`<path transform="translate(${e} ${t}) scale(${a})" d="M0 4C-6 -2 -10 2 -6 6L0 11L6 6C10 2 6 -2 0 4Z" fill="${o}" stroke="${Q}" stroke-width="1"/>`,Le=(e,t,a=4,o="#ffd34d")=>`<path d="M${e} ${t-a}L${e+a*.3} ${t-a*.3}L${e+a} ${t}L${e+a*.3} ${t+a*.3}L${e} ${t+a}L${e-a*.3} ${t+a*.3}L${e-a} ${t}L${e-a*.3} ${t-a*.3}Z" fill="${o}" stroke="${Q}" stroke-width=".8"/>`,re=(e,t,a=1,o=10)=>[-5,0,5].map((r,i)=>`<path d="M${e-a*(3+i*2)} ${t+r}H${e-a*(3+i*2+o)}" stroke="${Q}" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>`).join(""),lo=(e,t)=>[[0,0,6],[7,2,5],[-7,2,4.5],[3,-5,4]].map(([a,o,r])=>`<circle cx="${e+a}" cy="${t+o}" r="${r}" fill="#e6e1d8" stroke="#b9b1a4" stroke-width="1"/>`).join(""),Et=(e,t)=>`<path d="M${e-7} ${t}q3 -6 6 0t6 0t6 0" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/><path d="M${e-3} ${t-6}l-3 -4M${e+3} ${t-6}l3 -4" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`,co=(e,t)=>`<text x="${e}" y="${t}" font-size="11" font-weight="800" fill="#6b5bd2">♪</text><text x="${e+8}" y="${t-6}" font-size="9" font-weight="800" fill="#6b5bd2">♫</text>`,Ge=(e,t,a="#7cc4e8")=>[0,6,12].map((o,r)=>`<path d="M${e+o} ${t+r%2*4}q-2 4 0 5q2 -1 0 -5Z" fill="${a}" stroke="${Q}" stroke-width=".6"/>`).join(""),ht=(e,t,a,o=0)=>`<rect x="${e-7}" y="${t-6}" width="14" height="12" rx="2" fill="${a}" stroke="${Q}" stroke-width="1.4"${o?` transform="rotate(${o} ${e} ${t})"`:""}/>`,Ze=["#e2675b","#4f9fd9","#f2b134","#7cc4a4"],Br=(e,t=3)=>Array.from({length:t},(a,o)=>ht(e+(o%2?1:0),L-6-o*12,Ze[o])).join(""),io=e=>`<ellipse cx="${e}" cy="${L-1}" rx="17" ry="3.5" fill="#f5a83a" stroke="${Q}" stroke-width="1.2"/>${_("cup",e-12,L-6,13,-90)}`,so=e=>`<circle cx="${e-3.9}" cy="${L-29*Me}" r="2.2" fill="#e2675b" stroke="${Q}" stroke-width=".6"/>`,Gs=e=>`<path d="M${e-30} ${L}L${e-24} ${L-76}H${e+24}L${e+30} ${L}" fill="none" stroke="#6f7f86" stroke-width="2.4" stroke-linejoin="round"/><g transform="rotate(14 ${e} ${L-76})"><path d="M${e-15} ${L-76}V${L-22}M${e+15} ${L-76}V${L-22}" stroke="#8a6a4a" stroke-width="1.4"/><rect x="${e-18}" y="${L-23}" width="36" height="4" rx="1.5" fill="#b8865a" stroke="${Q}" stroke-width="1"/></g>${re(e+22,L-26,-1,7)}`,Wr=(e,t,a)=>`<g transform="translate(${a-70*.34} ${L-204*.34}) scale(${.34})">${ua(zt(e,t))}</g>`,Zs={join:[(e,t)=>`${Br(80)}${T(e,"happy",z)}${T(t,"happy",M,"hold")}${fe("building-block",M)}${G(z+6,12,"Can I play?",{to:[z+2,W()-2]})}${Ie(80,38,.9)}`,(e,t)=>`${ht(64,L-6,Ze[0],20)}${ht(92,L-5,Ze[1],-35)}${ht(76,30,Ze[2],50)}${ht(100,42,Ze[3],-20)}${re(76,30,1,6)}${re(100,42,-1,6)}<text x="80" y="18" text-anchor="middle" font-size="15" font-weight="900" fill="#e2675b" stroke="${Q}" stroke-width=".8" transform="rotate(-8 80 18)">CRASH!</text>${T(e,"surprised",z)}${T(t,"angry",M)}${Et(M,W()-6)}`,(e,t)=>`${Br(92,2)}${T(e,"scared",24,"",.3)}${G(26,22,"…",{to:[24,W(.3)-2],w:22})}${T(t,"happy",M,"hold")}${fe("building-block",M)}${co(108,26)}`],turn:[(e,t)=>`${Wr(t,"happy",M)}${T(e,"happy",z)}${G(z+10,12,"Me next?",{to:[z+3,W()-2]})}${Ie(84,40,.8)}`,(e,t)=>`${Wr(t,"angry",M)}${T(e,"angry",z)}${G(z+12,12,"MINE!",{to:[z+4,W()-2],shout:!0})}${Et(M,14)}`,(e,t)=>`${Gs(M)}${lo(86,L-4)}${T(t,"scared",86)}${Ge(62,40)}${T(e,"angry",z,"hold")}${re(z+30,74,-1,8)}`],fall:[(e,t)=>`${_("ball",82,L-7,14)}${T(t,"sad",M)}${so(M)}${T(e,"happy",58,"hold")}${fe("first-aid-kit",58,Me,18)}${re(34,76,1,9)}${G(62,12,"Are you OK?",{to:[60,W()-2]})}`,(e,t)=>`${_("ball",82,L-7,14)}${T(e,"happy",z)}${G(z+6,12,"HA HA!",{to:[z+2,W()-2],shout:!0})}${T(t,"sad",M)}${so(M)}${Ge(M-18,46)}`,(e,t)=>`${_("ball",10,52,14)}${re(10,52,-1,10)}${T(e,"happy",46)}${re(72,70,-1,8)}${T(t,"sad",M)}${so(M)}<text x="${M}" y="${W()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],drawing:[(e,t)=>`${T(t,"happy",M,"hold")}${fe("picture",M,Me,19)}${T(e,"happy",z)}${G(z+10,12,"I like it!",{to:[z+3,W()-2]})}${Ie(80,36)}${Ie(92,24,.7)}${Le(70,28)}`,(e,t)=>`${T(e,"angry",z)}${G(z+6,12,"Ugly!",{to:[z+2,W()-2],shout:!0})}${T(t,"sad",M)}${_("picture",98,L-4,15,80)}`,(e,t)=>`${T(e,"happy",20,"",.3)}${co(30,30)}${re(44,70,-1,8)}${T(t,"sad",M,"hold")}${fe("picture",M,Me,19)}<text x="${M-22}" y="${W()+2}" text-anchor="middle" font-size="13" font-weight="900" fill="#5d6b72">?</text>`],bump:[(e,t)=>`${io(90)}${T(t,"happy",M)}${T(e,"happy",62,"hold")}${fe("sponge",62)}${re(74,77,-1,6)}${Le(98,74,3)}${Le(84,82,2.5)}${G(64,12,"Sorry!",{to:[62,W()-2]})}`,(e,t)=>`${io(88)}${T(t,"angry",M)}${Ge(M-6,72,"#f5a83a")}${T(e,"happy",z)}<ellipse cx="${z}" cy="${W()-7}" rx="12" ry="3" fill="none" stroke="#f2b134" stroke-width="2.4"/>${G(z+30,20,"Not me!",{to:[z+10,W()+8]})}`,(e,t)=>`${io(96)}${T(t,"angry",M)}${Ge(M-6,72,"#f5a83a")}${Et(M,W()-6)}${T(e,"scared",26)}${re(50,66,-1,12)}${lo(60,L-5)}`],lose:[(e,t)=>`${_("game-board",80,L-8,26)}${T(e,"happy",z)}${T(t,"happy",M)}${G(z+10,12,"Good game!",{to:[z+3,W()-2]})}${Ie(80,40,.9)}${Le(92,30,3)}`,(e,t)=>`${_("game-board",80,34,26,35)}${re(80,34,1,8)}${[[62,70,"#e2675b"],[96,60,"#4f9fd9"],[74,84,"#f2b134"],[104,86,"#7cc4a4"]].map(([a,o,r])=>`<circle cx="${a}" cy="${o}" r="3.2" fill="${r}" stroke="${Q}" stroke-width="1"/>`).join("")}${ce(80,14,"CRASH!","#e2675b",14,-8)}${T(e,"angry",z)}${T(t,"surprised",M)}`,(e,t)=>`${_("game-board",80,L-8,26)}${T(e,"angry",z)}${G(z+10,12,"CHEAT!",{to:[z+3,W()-2],shout:!0})}${T(t,"angry",M)}${Et(M,W()-6)}`],rules:[(e,t)=>`${_("ball",80,L-7,14)}${T(e,"happy",z)}${T(t,"happy",M)}${G(z+14,12,"Yours first!",{to:[z+3,W()-2]})}${Ie(80,46,.9)}`,(e,t)=>`${_("ball",80,L-7,14)}${T(e,"angry",z)}${G(z+16,12,"MY GAME!",{to:[z+4,W()-2],shout:!0})}${T(t,"angry",M)}${Et(M,W()-6)}`,(e,t)=>`${T(e,"sad",24,"",.3)}<g fill="#c9d3d8" stroke="${Q}" stroke-width="1"><circle cx="18" cy="${W(.3)-10}" r="6"/><circle cx="26" cy="${W(.3)-12}" r="7"/><circle cx="33" cy="${W(.3)-9}" r="5"/></g>${Ge(17,W(.3)-3)}${re(42,70,-1,8)}${_("ball",104,L-7,14)}${T(t,"sad",M)}`],newkid:[(e,t)=>`${T(t,"happy",M,"hold")}${fe("lunchbox",M,Me,17)}${T(e,"happy",z)}${G(z+18,12,"Sit with us?",{to:[z+3,W()-2]})}${Ie(84,44,.9)}`,(e,t)=>`${T(e,"happy",z)}${G(z+4,14,"psst…",{to:[z+2,W()-2]})}${T(t,"sad",M,"hold")}${fe("lunchbox",M,Me,17)}${Ge(M-22,44)}`,(e,t)=>`${T(e,"happy",30)}${re(54,70,-1,10)}${T(t,"sad",M,"hold")}${fe("lunchbox",M,Me,17)}<text x="${M}" y="${W()-4}" text-anchor="middle" font-size="14" font-weight="900" fill="#5d6b72">?</text>`],group:[(e,t)=>`${_("notebook",80,L-9,20)}${T(e,"happy",z)}${T(t,"happy",M)}${no(z+20,W()+4)}${no(M-20,W()+4)}${G(80,12,"Try both!",{to:[70,24]})}`,(e,t)=>`${_("notebook",80,L-9,20)}${T(e,"angry",z)}${G(z+14,12,"Bad idea!",{to:[z+3,W()-2],shout:!0})}${T(t,"sad",M)}${no(M-20,W()+4,!0)}`,(e,t)=>`${T(e,"happy",z,"hold")}${fe("notebook",z,Me,17)}${T(t,"angry",M)}${G(M-10,12,"Mine too!",{to:[M-3,W()-2]})}`]};function no(e,t,a=!1){return`<circle cx="${e}" cy="${t}" r="6" fill="#ffe27a" stroke="${Q}" stroke-width="1.2"/><rect x="${e-3}" y="${t+5}" width="6" height="4" rx="1" fill="#9aa8ad" stroke="${Q}" stroke-width="1"/>${a?`<path d="M${e-8} ${t-8}L${e+8} ${t+10}" stroke="#d64545" stroke-width="2.2" stroke-linecap="round"/>`:""}`}function Qr(e,t,a,o){var i;let r=(i=Zs[e])==null?void 0:i[t];return r?`<svg viewBox="0 0 160 100" class="choice-pic" aria-hidden="true"><rect x="0" y="${L-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${r(a,o)}</svg>`:""}var _e=.42,Ue=(e,t,a,o=_e)=>[e-70*o+t*o,L-194*o+a*o],_s={raise:"M94 102Q114 84 112 50",point:"M94 102Q114 98 134 94",fist:"M94 102Q114 100 128 94",throw:"M94 102Q118 84 110 56",shake:"M94 102Q116 104 134 110"};function be(e,t,a,o,r=_e){let i=ua(V(e,t)).replace(/<path(?: class="kid-arm-[lr]")? d="M(?:46|94) 102[^"]*"[^>]*\/>/g,"").replace(/<g class="kid-spinner"[\s\S]*?<\/g>/,"").replace(/<path class="kid-cane"[^>]*\/>(<path[^>]*\/>){2}/,""),n=c=>`<path d="${c}" fill="none" stroke="${e.skin}" stroke-width="10" stroke-linecap="round"/>`,l;if(o==="ears")l=n("M46 102Q24 94 38 64")+n("M94 102Q116 94 102 64");else if(o==="shakeL")l=n("M46 102Q24 104 6 110")+n("M94 102Q110 116 122 130");else{let c=e.extra==="aac"?"M46 102Q36 122 52 132":"M46 102Q30 116 18 130";l=n(c)+n(_s[o]),o==="fist"&&(l+=`<circle cx="130" cy="93" r="8" fill="${e.skin}" stroke="${Q}" stroke-width="2"/>`)}return`<g transform="translate(${a-70*r} ${L-194*r}) scale(${r})">${i}${l}</g>`}var Se=(e,t,a,o="")=>T(e,t,a,o,_e),ha=(e,t=.36,a="happy")=>`<g transform="translate(${e-70*t} ${L-196*t}) scale(${t})">${ua(ne({mood:a})).replace(/<ellipse cx="70" cy="196"[^>]*\/>/,"")}</g>`,ce=(e,t,a,o="#6b5bd2",r=11,i=0)=>`<text x="${e}" y="${t}" text-anchor="middle" font-size="${r}" font-weight="900" fill="${o}"${i?` transform="rotate(${i} ${e} ${t})"`:""}>${a}</text>`,Rr=(e,t,a,o="#ffd34d")=>`<path d="M${Array.from({length:16},(i,n)=>{let l=Math.PI*2*n/16,c=n%2?a*.55:a;return`${(e+Math.cos(l)*c).toFixed(1)} ${(t+Math.sin(l)*c).toFixed(1)}`}).join("L")}Z" fill="${o}" stroke="${Q}" stroke-width="1.4" stroke-linejoin="round"/>`,fa=e=>N[(N.indexOf(e)+3)%N.length],Ks={breathe:e=>{let[t,a]=Ue(46,70,74),[o,r]=Ue(46,124,128);return`${Se(e,"happy",46)}<circle cx="${t-9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><circle cx="${t+9}" cy="${a-4}" r="4" fill="#f08a8a" opacity=".6"/><path d="M${o} ${r}Q100 70 116 56" fill="none" stroke="${Q}" stroke-width="1.2"/><circle cx="118" cy="34" r="21" fill="#ef6f8f" stroke="${Q}" stroke-width="1.6"/><path d="M110 24q4 -5 10 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M116 55l2 -3 2 3Z" fill="#ef6f8f" stroke="${Q}" stroke-width="1"/><path d="M${t+8} ${a}q8 -6 16 0t16 0t14 -4" fill="none" stroke="#7cc4e8" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="5 4"/>${ce(112,72,"in… out…","#3a7cc2",10)}`},ask:e=>{let[t,a]=Ue(46,112,50);return`${be(e,"happy",46,"raise")}${Le(t+8,a-6,4)}${Le(t-2,a-12,3)}${ha(128)}${G(108,12,"Help, please!",{to:[64,24]})}`},corner:e=>`${_("sofa",116,L-24,58)}${Se(e,"happy",50,"hold")}${fe("pillow",50,_e,22)}${Ie(118,26,1.1)}${ce(92,22,"ahh…","#3a7cc2",11)}`,squeeze:e=>{let[t,a]=Ue(46,70,132);return`${Se(e,"happy",46,"hold")}<ellipse cx="${t}" cy="${a}" rx="10" ry="6" fill="#f2994a" stroke="${Q}" stroke-width="1.4"/>${re(t-16,a,-1,6)}${re(t+16,a,1,6)}${ce(112,46,"squish!","#c0559a",15,-8)}${ce(122,70,"and let go","#3a7cc2",10)}`},tell:e=>`${Se(e,"sad",44)}${ha(124,.4)}${G(52,12,"I feel upset.",{to:[48,22]})}${Ie(126,6,1)}`,count:e=>{let t=Array.from({length:10},(a,o)=>{let r=Math.PI*(1.05-o/9*1.1);return ce(112+Math.cos(r)*40,64-Math.sin(r)*46,o+1,Ze[o%4],12)}).join("");return`${be(e,"happy",40,"raise")}${t}`},hit:e=>{let t=fa(e),[a,o]=Ue(52,130,93);return`${Se(t,"sad",128)}${Ge(108,40)}${be(e,"angry",52,"fist")}${Rr(a+10,o,15)}${ce(a+10,o+4,"POW!","#d64545",9)}`},shout:e=>{let t=fa(e);return`${be(t,"scared",130,"ears")}${Se(e,"angry",40)}${G(70,14,"AAARGH!",{to:[46,26],shout:!0})}<path d="M70 50q6 8 0 16M78 46q8 12 0 24M86 42q10 16 0 32" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>`},run:e=>`${Se(e,"scared",34)}${re(58,60,-1,14)}${lo(62,L-5)}${ha(126,.38,"sad")}${G(126,12,"Where?",{to:[126,22]})}`,throw:e=>`${be(e,"angry",40,"throw")}${ht(92,26,Ze[1],30)}${re(92,26,1,8)}${_("cup",118,46,18,60)}${re(118,46,1,8)}${Rr(140,78,16,"#ffb3a7")}${ce(140,82,"CRASH!","#d64545",8)}`,alarm:e=>`${_("bell",22,24,30)}<path d="M40 14q5 10 0 20M46 10q7 14 0 28" fill="none" stroke="#d64545" stroke-width="2" stroke-linecap="round"/>${ce(22,52,"RING!","#d64545",10)}${_("door",138,L-26,52)}${be(e,"happy",86,"ears")}${re(66,66,1,10)}`,lost:e=>{let[t,a]=Ue(44,70,132);return`${_("teddy-bear",124,L-34,30)}${_("box",124,L-16,36)}${Le(142,52,4)}${Se(e,"happy",44,"hold")}<path d="M${t} ${a}L${t+8} ${a-10}" stroke="#7a5a3a" stroke-width="3" stroke-linecap="round"/><circle cx="${t+13}" cy="${a-16}" r="9" fill="#d8f0ff" fill-opacity=".7" stroke="${Q}" stroke-width="2"/>${ce(100,26,"Look!","#3a7cc2",12)}`},no:e=>{let[t,a]=Ue(44,112,50);return`${_("ball",12,L-6,13)}${be(e,"happy",44,"raise")}<path d="M${t} ${a}Q100 50 122 26" fill="none" stroke="${Q}" stroke-width="1"/>${_("kite",132,20,30,-15)}${co(96,70)}`},spill:e=>`<ellipse cx="128" cy="${L-1}" rx="14" ry="3" fill="#f5a83a" stroke="${Q}" stroke-width="1"/><path d="M120 ${L-2}l3 -9 6 2 4 -5 5 7 -2 5Z" fill="#e8e3da" stroke="${Q}" stroke-width="1.2" stroke-linejoin="round"/>${Se(e,"happy",50,"hold")}${fe("paper",50,_e,24)}${Le(70,56,4)}${Le(30,50,3)}${ce(118,40,"Again!","#3a7cc2",12)}`,new:e=>`<path d="M104 ${L}L112 56M148 ${L}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${Q}" stroke-width="2"/>${["book","paint","sandwich"].map((t,a)=>`${_(t,102+a*22,32,18)}${ce(102+a*22,52,a+1,Q,8)}`).join("")}${be(e,"happy",44,"point")}`,lose:e=>`${_("game-board",80,L-7,24)}${be(e,"happy",50,"shake")}${be(fa(e),"happy",104,"shakeL")}${Le(77,50,4)}${G(80,12,"Good game!",{to:[56,22]})}`,left:e=>{let t=fa(e),a=N[(N.indexOf(e)+5)%N.length];return`${be(e,"happy",36,"raise")}${G(36,12,"Next game?",{to:[30,22]})}${T(t,"happy",104,"",.32)}${T(a,"happy",140,"",.32)}${_("ball",122,L-6,12)}`},test:e=>`${Se(e,"happy",44,"hold")}${fe("notebook",44,_e,22)}${ce(96,40,"A B C ✓","#3a7cc2",12)}<path d="M138 18a10 10 0 1 0 8 16a8 8 0 1 1 -8 -16Z" fill="#ffe27a" stroke="${Q}" stroke-width="1.2"/>${Le(118,16,3)}${ce(132,66,"z z z","#6b5bd2",12)}`,chat:e=>`${Se(e,"sad",44,"hold")}${e.extra==="aac"?"":fe("tablet",44,_e,20)}${ha(124,.4)}${G(70,12,"Look at this.",{to:[50,22]})}${Ie(126,6,1)}`,mistake:e=>`<path d="M104 ${L}L112 56M148 ${L}L140 56" stroke="#8a6a4a" stroke-width="3" stroke-linecap="round"/><rect x="90" y="12" width="68" height="46" rx="4" fill="#fff" stroke="${Q}" stroke-width="2"/>${[0,1,2].map(t=>`${ce(104,26+t*12,t+1+".",Q,9)}<path d="M112 ${23+t*12}H136" stroke="#9aa8ad" stroke-width="2"/>${t<2?ce(146,27+t*12,"✓","#2f8a57",11):""}`).join("")}${be(e,"happy",44,"point")}`,wait:e=>`${_("slide",124,L-30,62)}${be(e,"happy",42,"raise")}${G(88,14,"1, 2, 3…",{to:[70,26]})}`};function qr(e,t){let a=Ks[e];return a?`<svg viewBox="0 0 160 100" class="cope-pic" aria-hidden="true"><rect x="0" y="${L-2}" width="160" height="8" rx="3" fill="#d8edc9"/>${a(t)}</svg>`:""}var Bt={join:{name:"Joining in",story:"{b} is building a tower. {a} wants to play too.",prop:"building-block",choices:[["“Can I play too?”","happy","“Yes! You can put the next block on.”"],["Knock the tower down","angry","“Hey! That was my tower!”"],["Stand and watch, say nothing","happy","{b} does not know that {a} wants to play."]]},turn:{name:"Waiting for a turn",story:"{b} is on the swing. {a} wants a turn.",prop:"swing",choices:[["“Can I have a turn next?”","happy","“OK! Five more swings, then it’s your turn.”"],["“Get off! It’s mine!”","angry","“No! I was here first!”"],["Pull {b} off the swing","scared","{b} is scared and starts to cry."]]},fall:{name:"A friend gets hurt",story:"While playing ball, {b} tripped and hurt a knee.",prop:"ball",choices:[["“Are you OK? I’ll get help.”","happy","“Thank you. That helps.”"],["Laugh","sad","{b} feels sad and alone."],["Keep playing","sad","{b} is still hurting, all alone."]]},drawing:{name:"Saying something kind",story:"{b} drew a picture and shows it to {a}.",prop:"picture",choices:[["“I like your picture!”","happy","“Thanks! I drew my dog.”"],["“That’s ugly.”","sad","{b} puts the drawing away, sad."],["Look the other way","sad","{b} thinks {a} does not care."]]},bump:{name:"Saying sorry",story:"{a} bumped into {b} by accident. The juice spilled.",prop:"cup",choices:[["“Sorry! Let me help.”","happy","“That’s OK. Thanks for helping.”"],["“It wasn’t me!”","angry","“Yes it was! I saw you!”"],["Run away","angry","{b} is cross and wet."]]},lose:{name:"Losing a game",story:"{a} loses a board game against {b}.",prop:"game-board",choices:[["“Good game! Again?”","happy","“Yes! You can start this time.”"],["Throw the game on the floor","angry","“Hey! The pieces are everywhere!”"],["“You cheated!”","angry","“I did not! That’s not fair.”"]]},rules:{name:"Choosing what to play",story:"{a} wants to play tag. {b} wants to play football.",prop:"ball",choices:[["“Let’s play yours first, then mine.”","happy","“Deal! Football, then tag.”"],["“We play MY game or I’m going!”","angry","“That’s bossy!”"],["Walk off and sulk","sad","{b} plays alone, and {a} is alone too."]]},newkid:{name:"Including someone new",story:"{b} is new at school and sits alone at lunch.",prop:"lunchbox",choices:[["“Do you want to sit with us?”","happy","“Yes, please! Thank you.”"],["Whisper about {b} with friends","sad","{b} sees the whispering and feels left out."],["Walk past","sad","{b} eats lunch alone again."]]},group:{name:"Working in a team",story:"In a class project, {b} has a different idea from {a}.",prop:"notebook",choices:[["“Let’s try both ideas and choose.”","happy","“Good plan! Let’s test them.”"],["“Your idea is stupid.”","sad","{b} goes quiet and stops helping."],["Do the whole project alone","angry","{b} is cross: “It’s my project too!”"]]}},Dr={join:{tool:"building-block",say:"Put a block on the tower. Then {b} puts one on.",need:3,done:"What a tall tower you built together!"},turn:{tool:"",say:"Push the swing. Count {b}’s five swings!",need:5,done:"Five! Now it is {a}’s turn on the swing."},fall:{tool:"first-aid-kit",say:"Give the first aid box to {b}.",need:1,done:"A plaster on the knee. {b} feels better."},drawing:{tool:"picture",say:"Hang {b}’s picture on the wall.",need:1,done:"Now everyone can see the picture!"},bump:{tool:"sponge",say:"Wipe up the juice. Rub three times.",need:3,done:"All clean! {b} smiles."},lose:{tool:"dice",say:"Roll the dice to start a new game. Roll three times.",need:3,done:"A new game! {a} and {b} are laughing."},rules:{tool:"timer",say:"Set the timer, so you both get a turn to choose.",need:1,done:"Ten minutes each. Fair for both!"},newkid:{tool:"chair",say:"Bring a chair to the table for {b}.",need:1,done:"Now {b} sits with friends."},group:{tool:"pencil",say:"Write both ideas on the list. Two ideas, two goes.",need:2,done:"Both ideas are on the list. Now choose together!"}},ie=(e,t)=>e.replace(/\{a\}/g,t.a.name).replace(/\{b\}/g,t.b.name),Vr={id:"social",icon:y.social,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*71),[c,d]=l.shuffle(N),p=Bt[n]||Bt.join,h=l.shuffle(p.choices.map((f,m)=>({i:m,words:f[0],mood:f[1],then:f[2]})));return{target:n,a:c,b:d,scene:p,choices:h,chosen:null,good:!1,did:0,task:Dr[n]||Dr.join}},say:e=>e.good?ie(e.task.say,e):`${ie(e.scene.story,e)} What could ${e.a.name} say or do?`,model:e=>e.good?ie(e.task.say,e):`${e.a.name} could say: ${e.scene.choices[0][0].replace(/[“”]/g,"")}`,cue:e=>e.good?e.task.tool?'[data-act="doit"].social-tool':'[data-act="doit"]':'[data-act="choose"][data-arg="0"]',view(e,t){if(e.good)return Xs(e);let a=e.chosen===null?null:e.choices.find(o=>o.i===e.chosen);return s`<div class="social">
      <p class="social-story">${ie(e.scene.story,e)}</p>
      <div class="social-scene">
        <div class="social-kid me" data-drop="say" role="img" aria-label="${e.a.name}">
          ${a?s`<span class="social-said">${ie(a.words,e)}</span>`:""}
          ${g(V(e.a,a&&!e.good?"surprised":"happy"))}<b>${e.a.name}</b>
        </div>
        <span class="social-prop">${b(e.scene.prop)}</span>
        <div
          class="social-kid them"
          role="img"
          aria-label="${e.b.name}${a?", feels "+a.mood:""}"
        >
          ${a?s`<span class="social-then ${e.good?"good":""}">${ie(a.then,e)}</span>`:""}
          ${g(V(e.b,a?a.mood:e.target==="fall"?"sad":"happy"))}<b>${e.b.name}</b>
        </div>
      </div>
      ${a?s`<p class="social-result ${e.good?"good":""}" role="status">
            <b>${e.a.name}:</b> ${ie(a.words,e)} → ${ie(a.then,e)}
          </p>`:""}
      <p class="social-q">What could <b>${e.a.name}</b> say or do?</p>
      <div class="social-choices">
        ${e.choices.map(o=>s`<button
              class="social-choice ${t.wrongId===String(o.i)?"nope":""} ${e.good&&o.i===0?"chosen":""}"
              data-act="choose"
              data-arg="${o.i}"
              data-drag="${o.i}"
            >
              <span class="social-words">${ie(o.words,e)}</span>
              ${g(Qr(e.target,o.i,e.a,e.b))}
            </button>`)}
      </div>
    </div>`},act:{choose(e,t,a){if(e.good)return;let o=Number(a),r=e.choices.find(i=>i.i===o);if(r)return e.chosen=o,o!==0?(t.wrongId=a,t.wrongSay=`${ie(r.then,e).replace(/[“”]/g,"")} Let’s try something else.`,"wrong"):(e.good=!0,t.sayNow=`${ie(r.then,e).replace(/[“”]/g,"")} ${ie(e.task.say,e)}`,"step")},doit(e,t){if(!(!e.good||e.did>=e.task.need))return e.did++,e.did<e.task.need?(t.sayNow=e.target==="turn"?`${e.did}!`:"","step"):(t.sayNow=ie(e.task.done,e),"right")}},drop(e,t,a,o){if(o==="say")return this.act.choose(e,t,a);if(o==="do"&&a==="tool")return this.act.doit(e,t)},praise:e=>`Kind words, kind help. ${e.a.name} and ${e.b.name} are happy.`};function Xs(e){let{need:t,tool:a}=e.task,o=e.did,r=o>=t,i=e.target,n=s`<b>${e.a.name}</b>`,l="",c=g(V(e.b,r||i!=="fall"?"happy":"sad")),d=!1;if(i==="join"){let h=[0,1,...Array.from({length:o*2},(f,m)=>m+2)];l=s`<div
      class="social-tower"
      data-drop="do"
      data-act="doit"
      role="img"
      aria-label="Tower, ${h.length} blocks"
    >
      ${h.map(f=>s`<span
            class="tb ${f>1?f%2?"theirs":"mine":""} ${f>=o*2&&f>1?"new":""}"
          ></span>`)}
    </div>`}else if(i==="turn")l=s`<div class="social-count" aria-live="polite"><b>${Math.min(o,5)}</b> / 5</div>`,c="";else if(i==="fall")d=!0,l=b("ball");else if(i==="drawing")l=s`<div
      class="social-wall ${r?"hung":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="Hang the picture here"
    >
      ${r?b("picture"):s`<span class="social-pin" aria-hidden="true"></span>`}
    </div>`;else if(i==="bump"){let h=t-o;l=s`<div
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
          rx="${8+h*16}"
          ry="${4+h*6}"
          fill="#f2a33a"
          opacity="${h?.85:0}"
        />
        ${h?"":'<path d="M44 26l4-8 4 8-8-4 8 0z M70 22l3-6 3 6-6-3 6 0z" fill="#f2c53d"/>'}
      </svg>
    </div>`}else if(!l){let h={lose:["⚀","⚃","⚅"],group:["Idea 1","Idea 2"]}[i]||[];l=s`<div
      class="social-generic ${r?"done":""}"
      data-drop="do"
      data-act="doit"
      role="button"
      tabindex="0"
      aria-label="${ie(e.task.say,e)}"
    >
      ${b(e.scene.prop)}${r&&!h.length?s`<span class="social-placed">${b(a)}</span>`:""}
      ${h.length?s`<span class="social-marks">${h.slice(0,o).map(f=>s`<b>${f}</b>`)}</span>`:""}
    </div>`}let p=e.choices.find(h=>h.i===0);return s`<div class="social doing social-${i}">
    <p class="social-result good">✔ <b>${e.a.name}:</b> ${ie(p.words,e)} → ${ie(p.then,e)}</p>
    <p class="social-story">${ie(e.task.say,e)}</p>
    <div class="social-scene">
      ${i==="turn"&&r?s`<div class="social-kid them" role="img" aria-label="${e.b.name}">
              ${g(V(e.b,"happy"))}<b>${e.b.name}</b>
            </div>
            <div class="social-swing push1" role="img" aria-label="${e.a.name} on the swing">
              ${g(zt(e.a,"happy"))}${n}
            </div>`:s`<div class="social-kid me" role="img" aria-label="${e.a.name}">
            ${g(V(e.a,"happy"))}${n}
          </div>`}
      ${i==="turn"&&!r?s`<button
            class="social-swing ${o?"push"+o%2:""}"
            data-act="doit"
            aria-label="Push ${e.b.name} on the swing"
          >
            ${g(zt(e.b,"happy"))}<b>${e.b.name}</b>
          </button>`:""}
      ${i==="turn"?"":s`<span class="social-prop">${l}</span>`}
      ${c?s`<div
            class="social-kid them"
            ${d?s`data-drop="do" data-act="doit"`:""}
            role="img"
            aria-label="${e.b.name}"
          >
            ${c}${i==="fall"&&r?s`<span class="social-plaster" aria-hidden="true"></span>`:""}<b>${e.b.name}</b>
          </div>`:l}
    </div>
    ${r?s`<p class="social-result good" role="status">${ie(e.task.done,e)}</p>`:""}
    ${a&&!r?s`<button class="social-tool" data-act="doit" data-drag="tool" aria-label="${ie(e.task.say,e)}">
          ${b(a)}
        </button>`:""}
  </div>`}var Rt={throw:{name:"Throw into the box",goal:"Throw a beanbag into a box.",props:["beanbag","box"],steps:[["👀","Look at the box"],["💪","Swing your arm back"],["🎯","Throw, and point at the box"]],tips:[["👣","Stand closer to the box"],["📦","Use a bigger box"]]},balance:{name:"Stand on one foot",goal:"Stand on one foot and count to 5.",props:[],steps:[["👀","Look at one spot"],["✋","Put your arms out"],["🦶","Lift one foot and count"]],tips:[["🪑","Hold the back of a chair"],["3️⃣","Count to 3 first"]]},jump:{name:"Jump over the rope",goal:"Jump over a rope on the floor, feet together.",props:["rope"],steps:[["🦶","Feet together"],["🔽","Bend your knees, arms back"],["🙌","Swing your arms and jump"],["🪶","Land softly, knees bent"]],tips:[["🤝","Hold a grown-up’s hand"],["〰️","Jump over a line first"]]},catch:{name:"Catch a ball",goal:"Catch a soft ball that a grown-up throws.",props:["ball"],steps:[["👐","Hands out, ready"],["👀","Watch the ball"],["🤗","Squeeze it to your tummy"]],tips:[["🎈","Use a big, soft ball"],["👣","Stand closer together"]]},coat:{name:"Zip up a coat",goal:"Put on your coat and zip it up.",props:["coat"],steps:[["🧥","Arms in the sleeves"],["🔗","Push the zip ends together"],["⬆️","Hold the bottom, pull the zip up"]],tips:[["🪑","Sit down to do it"],["🪞","Watch in a mirror"]]}},po=(e,t)=>`<path class="t-look" d="M82 54L${e} ${t}" stroke="#7aa6c9" stroke-width="2.5" stroke-dasharray="5 6" stroke-linecap="round" fill="none"/>`,Yr=(e,[t,a],[o,r],i,n=40)=>`<g class="t-fly" style="--dx:${Math.round(t-o)}px;--dy:${Math.round(a-r)}px;--lift:${-n}px">${$e(e,o-i/2,r-i/2,i)}</g>`,ga='<path d="M110 193q5 -5 10 0t10 0t10 0" fill="none" stroke="#d9534f" stroke-width="5" stroke-linecap="round"/>',Ee="#3f8f5f",ho=(e,t)=>e?`<path d="M38 98Q54 92 62 92L60 158H32Z" fill="${Ee}" stroke="${le}" stroke-width="2.5"/><path d="M102 98Q86 92 78 92L80 158H108Z" fill="${Ee}" stroke="${le}" stroke-width="2.5"/>`:`<path d="M38 98Q70 86 102 98L108 158H32Z" fill="${Ee}" stroke="${le}" stroke-width="2.5"/><path class="${t?"t-zip":""}" d="M70 156V92" stroke="#d9e3e8" stroke-width="3" stroke-dasharray="3 2"/>`,Fr={throw:[()=>({arms:A("l")+A("r",0,{hold:"beanbag",size:30}),back:po(196,168)}),()=>({arms:A("l")+A("r",-160,{hold:"beanbag",size:30})}),()=>({arms:A("l")+A("r",-78,{from:-160}),back:Yr("beanbag",nt("r",-160),[196,170],26,60)})],balance:[()=>({arms:A("l")+A("r"),back:'<circle cx="214" cy="40" r="9" fill="#ffc93c"/>'+po(206,42)}),()=>({arms:A("l",-80)+A("r",-80)}),()=>({arms:A("l",-80)+A("r",-80),legs:lt({lift:32}),front:[1,2,3,4,5].map(e=>`<text class="t-count" style="--i:${e}" x="${140+e*16}" y="40" font-size="18" font-weight="800" fill="#3f8f5f">${e}</text>`).join("")})],jump:[()=>({arms:A("l")+A("r"),legs:lt({close:4}),back:ga}),()=>({arms:A("l",-35)+A("r",-35),legs:lt({close:4}),back:ga,cls:"crouch"}),()=>({arms:A("l",-125)+A("r",-125),legs:lt({close:4}),back:ga,cls:"jump"}),()=>({arms:A("l",-35)+A("r",-35),legs:lt({close:4}),back:ga,cls:"landed"})],catch:[()=>({arms:A("l",45)+A("r",45)}),()=>({arms:A("l",45)+A("r",45),back:po(206,64),front:Yr("ball",[224,40],[70,112],30,30)}),()=>({arms:A("l",59)+A("r",59),holding:$e("ball",54,104,32)})],coat:[()=>({arms:A("l",0,{sleeve:Ee})+A("r",0,{sleeve:Ee}),wear:ho(!0)}),()=>({arms:A("l",59,{sleeve:Ee})+A("r",59,{sleeve:Ee}),wear:ho(!1)}),()=>({arms:A("l",59,{sleeve:Ee})+A("r",125,{sleeve:Ee,from:59}),wear:ho(!1,!0)})]};function Js(e,t){let a=Fr[e]||Fr.throw,o=t<0?{arms:A("l")+A("r",0,e==="throw"?{hold:"beanbag",size:30}:{})}:a[Math.min(a.length-1,t)](),r=e==="throw"?$e("box",168,148,56):"";return Ce({...o,back:r+(o.back||""),cls:o.cls||""})}var Gr={id:"move",icon:y.move,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*73),c=Rt[n]||Rt.throw,d=c.steps.map((p,h)=>h);for(let p=0;p<6&&d.every((h,f)=>h===f);p++)d=l.shuffle(d);return{target:n,m:c,order:d,plan:[],tips:[],phase:"plan",doing:0,tries:0}},say(e){return e.phase==="plan"?e.plan.length?"What comes next in the plan?":`${e.m.goal} What do we do first?`:e.phase==="do"?`Your turn: ${Wt(e)[e.doing]}.`:e.phase==="check"?"Did it work?":"What could make it easier?"},model(e){var t,a;return e.phase==="plan"?`First: ${((t=e.m.steps[e.plan.length])==null?void 0:t[1])||""}.`:e.phase==="do"?`${Wt(e)[e.doing]}. Then tap Done.`:e.phase==="check"?"Tap how it went.":`Try this: ${((a=e.m.tips.find(o=>!e.tips.includes(o[1])))==null?void 0:a[1])||""}.`},cue(e){if(e.phase==="plan")return`[data-act="card"][data-arg="${e.plan.length}"]`;if(e.phase==="do")return'[data-act="did"]';if(e.phase==="check")return'[data-act="worked"]';let t=e.m.tips.findIndex(a=>!e.tips.includes(a[1]));return`[data-act="tip"][data-arg="${Math.max(0,t)}"]`},view(e,t){let a=Wt(e,!0);return s`<div class="move">
      <div class="move-goal">
        <span class="move-teddy actor-wrap" data-step="${e.phase}-${Ur(e)}-${e.tries}"
          >${g(Js(e.target,Ur(e)))}</span
        >
        <p><b>Goal:</b> ${e.m.goal}</p>
      </div>
      <div class="move-steps">
        <span class="move-phases" aria-label="Goal, plan, do, check">
          ${["Goal","Plan","Do","Check"].map((o,r)=>s`<b
                class="${r==={plan:1,do:2,check:3,tip:3}[e.phase]?"now":""} ${r<{plan:1,do:2,check:3,tip:3}[e.phase]?"past":""}"
                >${o}</b
              >`)}
        </span>
        <ol class="move-plan" ${e.phase==="tip"?s`data-drop="plan"`:""} aria-label="My plan">
          ${e.phase==="plan"?e.m.steps.map(([o,r],i)=>s`<li
                    class="move-slot ${i<e.plan.length?"filled":""} ${i===e.plan.length?"next":""}"
                    ${i===e.plan.length?s`data-drop="slot"`:""}
                  >
                    <span class="move-num">${i+1}</span>
                    ${i<e.plan.length?s`<span class="move-icon" aria-hidden="true">${o}</span>${r}`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
                  </li>`):a.map(([o,r,i],n)=>s`<li
                    class="move-slot filled ${i?"tip":""} ${e.phase==="do"&&n===e.doing?"doing":""} ${e.phase==="do"&&n<e.doing?"did":""}"
                  >
                    <span class="move-num">${n+1}</span
                    ><span class="move-icon" aria-hidden="true">${o}</span>${r}
                  </li>`)}
        </ol>
      </div>
      <div class="move-act">
        ${e.phase==="plan"?e.order.filter(o=>!e.plan.includes(o)).map(o=>s`<button
                    class="move-card ${t.wrongId===String(o)?"nope":""}"
                    data-act="card"
                    data-arg="${o}"
                    data-drag="${o}"
                  >
                    <span class="move-icon" aria-hidden="true">${e.m.steps[o][0]}</span>${e.m.steps[o][1]}
                  </button>`):e.phase==="do"?s`<p class="move-now">
                  Get up and do step ${e.doing+1}:
                  <b>${a[e.doing][1]}</b>
                </p>
                <button class="big-btn go" data-act="did">✔ Done</button>`:e.phase==="check"?s`<p class="move-now">Did you reach the goal?</p>
                  <button class="big-btn go" data-act="worked">😀 Yes, I did it!</button>
                  <button class="soft-btn move-tricky" data-act="tricky">🤔 Not yet, it was tricky</button>`:e.m.tips.map((o,r)=>[o,r]).filter(([o])=>!e.tips.includes(o[1])).map(([[o,r],i])=>s`<button class="move-card tip" data-act="tip" data-arg="${i}" data-drag="${i}">
                        <span class="move-icon" aria-hidden="true">${o}</span>${r}
                      </button>`)}
      </div>
    </div>`},act:{card(e,t,a){if(e.phase!=="plan")return;let o=Number(a);return o!==e.plan.length?(t.wrongId=a,t.wrongSay=`Not yet. First: ${e.m.steps[e.plan.length][1]}.`,"wrong"):(e.plan.push(o),t.sayNow=e.m.steps[o][1]+".",e.plan.length===e.m.steps.length&&(e.phase="do",e.doing=0,t.sayNow=`Your turn: ${Wt(e)[0]}.`),"step")},did(e,t){if(e.phase!=="do")return;let a=Wt(e);return e.doing++,e.doing<a.length?(t.sayNow=`${a[e.doing]}.`,"step"):(e.phase="check",e.tries++,t.sayNow="Did it work?","step")},worked(e){if(e.phase==="check")return"right"},tricky(e,t){if(e.phase==="check")return e.tips.length>=e.m.tips.length?(t.sayNow="Good trying. Practise this plan again another day.",e.gaveUp=!0,"right"):(e.phase="tip",t.sayNow="That’s OK. What could make it easier?","step")},tip(e,t,a){if(e.phase!=="tip")return;let o=e.m.tips[Number(a)];if(!(!o||e.tips.includes(o[1])))return e.tips.push(o[1]),e.phase="do",e.doing=0,t.sayNow=`New plan: ${o[1]}.`,"step"}},drop(e,t,a,o){if(o==="slot")return this.act.card(e,t,a);if(o==="plan")return this.act.tip(e,t,a)},praise:e=>e.gaveUp?"You made a plan, tried it and checked it. That is how moves get easier.":`Goal, plan, do, check: you did it! ${e.m.name}!`};function Ur(e){return e.phase==="plan"?e.plan.length-1:e.phase==="do"?Math.max(0,e.doing-e.tips.length):e.m.steps.length-1}function Wt(e,t=!1){let a=[...e.tips.map(o=>[e.m.tips.find(i=>i[1]===o)[0],o,!0]),...e.m.steps.map(([o,r])=>[o,r,!1])];return t?a:a.map(o=>o[1])}var qt={jar:{name:"The cookie jar",thing:"jar",prize:"cookie",want:"Get a cookie from the jar.",tryIt:"Open the jar",stuck:"The lid is stuck tight!",fixed:"Teddy twists the lid. Pop! Here is your cookie.",act:"twist",pop:"Pop!",use:["plate","Put the cookie on your plate.","Crunch! A yummy cookie."]},shelf:{name:"The high shelf",thing:"shelf",prize:"ball",want:"Get the ball from the high shelf.",tryIt:"Reach for the ball",stuck:"The shelf is too high!",fixed:"Teddy reaches up and lifts it down. Here is your ball.",act:"reach",use:["teddy","Throw the ball to Teddy!","Teddy catches the ball!"]},zip:{name:"The stuck zip",thing:"backpack",prize:"book",want:"Get your book out of the bag.",tryIt:"Open the bag",stuck:"The zip is stuck!",fixed:"Teddy wiggles the zip. It opens. Here is your book.",act:"twist",pop:"Zzzip!",use:["teddy","Give the book to Teddy and read it together.","Teddy opens the book. Story time!"]},bottle:{name:"The tight bottle",thing:"bottle",prize:"juice",want:"Have a drink from the bottle.",tryIt:"Open the bottle",stuck:"The cap is too tight!",fixed:"Teddy turns the cap. It opens. Here is your drink.",act:"twist",pop:"Click!",use:["cup","Pour the juice into the cup.","Glug, glug! A cup of juice."]},paint:{name:"The paint pot",thing:"paint",prize:"paintbrush",want:"Open the paint and start painting.",tryIt:"Open the paint pot",stuck:"The lid will not come off!",fixed:"Teddy pulls off the lid. Now you can paint.",act:"twist",pop:"Pop!",use:["paper","Paint on the paper!","What a lovely painting!"]}},Qt={help:["✋","Help please",""],more:["➕","More","More? Teddy does not know what you need. {stuck}"],done:["🏁","All done","All done? Teddy puts the {t} away… but you still want it!"],look:["👀","Look","Teddy looks. “Yes, I see it.” {stuck}"]};function en(e){let t=e.s.thing,a=e.s.prize;return e.used&&e.s.use[0]==="teddy"?Ce({arms:A("l",59)+A("r",59),holding:$e(a,48,102,44),box:"-10 -14 160 214"}):e.s.act==="reach"?Ce({arms:A("l")+A("r",-150),back:`<rect x="104" y="72" width="44" height="7" rx="2" fill="#b8865a" stroke="${le}" stroke-width="1.5"/>`,front:e.phase==="helping"?`<g class="help-ball">${$e(a,103,50,22)}</g>`:"",box:"-10 -14 170 214"}):Ce({arms:A("l",59,{motion:"rub"})+A("r",59,{motion:"rub"}),holding:$e(t,46,96,48)+`<text class="help-pop" x="96" y="92" font-size="16" font-weight="800" fill="#e2675b">${e.s.pop||"Pop!"}</text>`,box:"-10 -14 160 214"})}function tn(e){let[t]=e.s.use;if(t==="teddy")return"";let a=e.used,o=b(t);return a&&t==="plate"&&(o=s`${b("plate")}<span class="on-plate">${b(e.s.prize)}</span>`),a&&t==="cup"&&(o=s`<span class="pour">${b(e.s.prize)}</span
      ><span class="pour-stream" aria-hidden="true"></span>${b("cup")}`),a&&t==="paper"&&(o=s`${b("paper")}${g('<svg class="painted" viewBox="0 0 100 100" aria-hidden="true"><path d="M20 60Q35 30 50 55T80 45" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="38" r="9" fill="#f2c53d"/><path d="M24 74H76" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/></svg>')}`),s`<div
    class="help-use ${a?"done":""}"
    data-drop="use"
    data-act="use"
    role="button"
    tabindex="0"
    aria-label="${e.s.use[1]}"
  >
    ${o}
  </div>`}var Zr={id:"help",icon:y.help,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*79),c=qt[n]||qt.jar,d=["help",...l.shuffle(["more","done","look"]).slice(0,t.child.calm?1:2)];return{target:n,s:c,words:l.shuffle(d),tried:!1,helped:!1}},say:e=>e.helped?e.s.use[1]:e.tried?`${e.s.stuck} What can you say to Teddy?`:`${e.s.want} ${e.s.tryIt}.`,model:e=>e.helped?e.s.use[1]:"Give Teddy the “Help please” card.",cue:e=>e.helped?e.s.use[0]==="teddy"?'[data-act="give"]':'[data-act="use"]':e.tried?'[data-act="word"][data-arg="help"]':'[data-act="tryit"]',view(e,t){if(e.helped){let a=e.s.use[0]==="teddy";return s`<div class="help-game helped">
        <p class="help-want done">✔ ${e.s.fixed}</p>
        <div class="help-scene">
          <div
            class="help-teddy actor-wrap"
            ${a?s`data-drop="use" data-act="give"`:""}
            role="img"
            aria-label="Teddy"
          >
            ${g(en(e))}
          </div>
          ${tn(e)}
        </div>
        ${e.used?"":s`<button
              class="help-prize-btn"
              data-act="${a?"give":"use"}"
              data-drag="prize"
              aria-label="${e.s.use[1]}"
            >
              ${b(e.s.prize)}<b>Your ${u(e.s.prize)}</b>
            </button>`}
      </div>`}return s`<div class="help-game">
      ${e.helped?"":s`<p class="help-want">
            <span class="help-want-pic">${b(e.s.prize)}</span>You want: <b>the ${u(e.s.prize)}</b>
          </p>`}
      <div class="help-scene">
        <button
          class="help-thing ${e.tried&&!e.helped?"stuck":""} ${e.helped?"open":""} ${t.wobble?"wobble":""}"
          data-act="tryit"
          aria-label="${e.s.tryIt}"
        >
          ${b(e.s.thing)} ${e.tried&&!e.helped?s`<b class="help-stuck">${e.s.stuck}</b>`:""}
        </button>
        <div class="help-teddy" data-drop="teddy" role="img" aria-label="Teddy">${g(ne())}</div>
      </div>
      <div class="help-board" role="group" aria-label="Talking board">
        ${e.words.map(a=>s`<button
              class="aac help-word ${a==="help"?"core":""} ${t.wrongId===a?"nope":""}"
              data-act="word"
              data-arg="${a}"
              data-drag="${a}"
            >
              <span class="help-icon" aria-hidden="true">${Qt[a][0]}</span><b>${Qt[a][1]}</b>
            </button>`)}
      </div>
    </div>`},act:{tryit(e,t){if(!e.helped)return e.tried=!0,t.wobble=!0,t.sayNow=`${e.s.stuck}`,"step"},word(e,t,a){if(!(e.helped||!Qt[a]))return t.wobble=!1,a!=="help"?(t.wrongId=a,t.sayNow=e.tried?Qt[a][2].replace("{t}",u(e.s.thing)).replace("{stuck}",e.s.stuck):`${Qt[a][1]}? First try it yourself: ${e.s.tryIt.toLowerCase()}.`,"miss"):(e.tried=!0,e.helped=!0,e.phase="helping",t.sayNow=`“Help please!” ${e.s.fixed}`,"step")},use(e,t){if(!(!e.helped||e.used))return e.used=!0,e.phase="done",t.sayNow=e.s.use[2],"right"},give(e,t){if(!(!e.helped||e.used||e.s.use[0]!=="teddy"))return this.use(e,t)}},drop(e,t,a,o){if(o==="teddy")return this.act.word(e,t,a);if(o==="use"&&a==="prize")return this.act.use(e,t)},praise:()=>"You asked for help, and it worked!"};var Dt={rain:{title:"A rainy walk",kid:"mia",pages:[{mood:"happy",show:["umbrella","boot"],text:"It is raining. Mia puts on boots and gets ready for a walk.",prompt:["pick","What will keep the rain off Mia?",["umbrella","ball","cake"],"umbrella"],more:"Yes! An umbrella keeps the rain off."},{mood:"surprised",show:["duck"],text:"Splash! Mia jumps in the puddles. Then Mia sees something on the water.",prompt:["pick","What does Mia see on the water?",["duck","bus","kitten"],"duck"],more:"A duck! Ducks like the rain."},{mood:"sad",show:[{id:"umbrella",fly:!0}],text:"Whoosh! The wind blows. The umbrella flies up into the air.",prompt:["guess","What do you think happens next?",["tree","boat","bench"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"umbrella",in:"tree"}],text:"The umbrella lands in a tree. Mia’s dad gets it down. They go home for a warm drink.",prompt:["talk","What do you like to do when it rains? Tell your grown-up."],more:""}]},picnic:{title:"The picnic",kid:"leo",pages:[{mood:"happy",show:["basket","blanket"],text:"Leo and Grandma go to the park for a picnic. They put a blanket on the grass.",prompt:["pick","What do they sit on?",["blanket","boat","bed"],"blanket"],more:"A blanket! A soft blanket on the grass."},{mood:"happy",show:["sandwich","apple","cheese"],text:"In the basket there are sandwiches, apples and cheese.",prompt:["pick","Which one is a fruit?",["apple","sandwich","cheese"],"apple"],more:"Yes, an apple is a fruit. Crunch!"},{mood:"surprised",show:["puppy","sandwich"],text:"A puppy runs up. Sniff, sniff! The puppy wants a sandwich.",prompt:["guess","What do you think the puppy does?",["sandwich","ball","kite"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["puppy","ball"],text:"Leo throws a ball. The puppy runs after it, and the sandwiches are safe!",prompt:["talk","Who would you take on a picnic? What would you eat?"],more:""}]},birthday:{title:"Ava’s birthday",kid:"ava",pages:[{mood:"happy",show:["balloon","present"],text:"It is Ava’s birthday! There are balloons everywhere.",prompt:["pick","What is floating in the air?",["balloon","shoe","spoon"],"balloon"],more:"Balloons! Red, blue and yellow balloons."},{mood:"happy",show:["cake"],text:"Here comes the cake with five candles. Everyone sings.",prompt:["pick","What is on top of the cake?",["candle","hat","book"],"candle"],more:"Candles! Ava blows them out. Whoosh!"},{mood:"surprised",show:["present"],text:"Ava opens a big present. It is soft and cuddly.",prompt:["guess","What do you think is inside?",["teddy-bear","kite","drum"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["teddy-bear"],text:"It is a teddy bear! Ava gives it a hug and says thank you.",prompt:["talk","What would you like for your birthday? Why?"],more:""}]},bedtime:{title:"Where is Teddy?",kid:"noah",pages:[{mood:"happy",show:["toothbrush"],text:"It is bedtime. Noah brushes teeth and puts on pyjamas.",prompt:["pick","What does Noah brush teeth with?",["toothbrush","fork","pen"],"toothbrush"],more:"A toothbrush. Brush, brush, brush!"},{mood:"sad",show:["bed","pillow"],text:"Noah gets into bed. But where is Teddy? Teddy is not on the pillow.",prompt:["pick","Who is missing?",["teddy-bear","duck","kitten"],"teddy-bear"],more:"Teddy is missing. Oh no!"},{mood:"scared",show:["shelf","toy-box"],text:"Noah looks on the shelf and in the toy box. No Teddy.",prompt:["guess","Where do you think Teddy is?",["blanket","bus","tree"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:[{id:"teddy-bear",under:"blanket"}],text:"Teddy is under the blanket! Noah gives Teddy a big hug and goes to sleep.",prompt:["talk","What helps you go to sleep at night?"],more:""}]},beach:{title:"A day at the beach",kid:"zara",pages:[{mood:"happy",show:["bucket","shovel"],text:"Zara goes to the beach with a bucket and a shovel.",prompt:["pick","What can Zara dig with?",["shovel","cup","sock"],"shovel"],more:"A shovel! Dig, dig, dig in the sand."},{mood:"happy",show:["sandcastle","shell"],text:"Zara builds a big sandcastle. Next to it, Zara finds something pretty.",prompt:["pick","What does Zara find on the sand?",["shell","bread","clock"],"shell"],more:"A shell! A pretty shell from the beach."},{mood:"surprised",show:["boat"],text:"A big wave is coming! It is coming right up to the sandcastle.",prompt:["guess","What do you think happens?",["sand","boat","bucket"]],more:"Good guess! Let’s turn the page and see."},{mood:"happy",show:["bucket"],text:"Splash! The wave washes the sandcastle away. Zara laughs and builds another one.",prompt:["talk","Have you been to the beach? What did you do there?"],more:""}]}};function an(e){return typeof e=="string"?s`<span class="story-thing">${b(e)}</span>`:e.fly?s`<span class="story-thing flying">${b(e.id)}</span>`:e.in?s`<span class="story-thing big combo"
      >${b(e.in)}<span class="story-in">${b(e.id)}</span></span
    >`:s`<span class="story-thing combo"
    >${b(e.id)}<span class="story-cover">${b(e.under)}</span></span
  >`}var _r={id:"story",icon:y.story,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*83),c=Dt[n]||Dt.rain,d=c.pages.map(p=>p.prompt[2]?l.shuffle(p.prompt[2]):[]);return{target:n,book:c,kid:N.find(p=>p.id===c.kid)||N[0],page:0,answered:!1,order:d}},say(e){let t=e.book.pages[e.page],a=e.page===e.book.pages.length-1;return e.answered?a?"That is the end of the story. Tap “The end”.":t.prompt[0]==="guess"?t.more:`${t.more} Turn the page.`:`${t.text} ${t.prompt[1]}`},model(e){let t=e.book.pages[e.page];return e.answered?e.page===e.book.pages.length-1?"Tap “The end”.":"Turn the page.":t.prompt[0]==="pick"?`It is the ${u(t.prompt[3])}.`:t.prompt[0]==="guess"?"Any guess is fine. Choose one.":"Talk about it together, then tap “We talked about it”."},cue(e){let t=e.book.pages[e.page];return e.answered?'[data-act="turn"]':t.prompt[0]==="pick"?`[data-act="answer"][data-arg="${t.prompt[3]}"]`:t.prompt[0]==="guess"?'[data-act="answer"]':'[data-act="talked"]'},view(e,t){let a=e.book.pages[e.page],[o,r]=a.prompt,i=e.page===e.book.pages.length-1;return s`<div class="story">
      <div class="story-book">
        <div class="story-page" data-drop="page">
          <p class="story-head"><b>${e.book.title}</b> · page ${e.page+1} of ${e.book.pages.length}</p>
          <div class="story-pic">
            <span class="story-kid">${g(V(e.kid,a.mood))}</span>
            ${a.show.map(an)}
          </div>
          <p class="story-text">${a.text}</p>
          ${e.answered&&a.more?s`<p class="story-more">${a.more}</p>`:""}
        </div>
      </div>
      <div class="story-prompt">
        <p class="story-q"><b>${r}</b></p>
        ${e.answered?s`<button class="big-btn go" data-act="turn">
              ${i?"✔ The end":"▶ Turn the page"}
            </button>`:o==="talk"?s`<button class="big-btn go" data-act="talked">💬 We talked about it</button>`:s`<div class="story-choices">
                ${e.order[e.page].map(n=>s`<button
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
    </div>`},act:{answer(e,t,a){let o=e.book.pages[e.page];if(!(e.answered||o.prompt[0]==="talk"))return o.prompt[0]==="pick"&&a!==o.prompt[3]?(t.wrongId=a,t.wrongSay=`That is the ${u(a)}. Look at the picture again.`,"wrong"):(e.answered=!0,t.sayNow=o.prompt[0]==="guess"?`The ${u(a)}? ${o.more}`:o.more,"step")},talked(e,t){if(!(e.book.pages[e.page].prompt[0]!=="talk"||e.answered))return e.answered=!0,"step"},turn(e,t){if(e.answered)return e.page===e.book.pages.length-1?"right":(e.page++,e.answered=!1,"say")}},drop(e,t,a,o){return o==="page"?this.act.answer(e,t,a):void 0},praise:e=>`The end of “${e.book.title}”. Thank you for reading together!`};var Ft={wash:{name:"Wash your hands",steps:[["tap","Turn on the tap and wet your hands"],["soap","Put on some soap"],["sponge","Rub your hands, front and back"],["sink","Rinse off the bubbles"],["towel","Dry your hands on the towel"]]},teeth:{name:"Brush your teeth",steps:[["toothpaste","Put toothpaste on the brush"],["toothbrush","Brush the top teeth"],["toothbrush","Brush the bottom teeth"],["cup","Rinse with water and spit"]]},out:{name:"Get ready to go out",steps:[["shoe","Put on your shoes"],["coat","Put on your coat"],["hat","Put on your hat"],["backpack","Pick up your bag"]]},table:{name:"Set the table",steps:[["plate","Put a plate on the table"],["fork","Put the fork next to the plate"],["spoon","Put the spoon next to it"],["cup","Put a cup by the plate"]]}},Vt={rest:0,front:59,pair:45,mouth:152,mouthLow:144,tap:-113,table:-36},on={wash:[{r:"tap",tap:!0},{r:"pair",l:"pair",hr:"soap"},{r:"front",l:"front",motion:"rub",bubbles:!0},{r:"tap",tap:!0,bubbles:!0},{r:"front",l:"front",hr:"towel",motion:"rub"}],teeth:[{r:"pair",l:"pair",hr:"toothpaste",hl:"toothbrush"},{r:"mouth",hr:"toothbrush",motion:"scrub"},{r:"mouthLow",hr:"toothbrush",motion:"scrub"},{r:"mouth",hr:"cup"}],out:[{wear:"shoes",hop:!0},{wear:"coat",hop:!0},{wear:"hat",hop:!0},{wear:"bag",hop:!0}],table:[{r:"table",lay:"plate"},{r:"table",lay:"fork"},{r:"table",lay:"spoon"},{r:"table",lay:"cup"}]},rn={plate:[156,26],fork:[130,22],spoon:[186,22],cup:[212,26]},ft=150,Kr="#d9534f",Yt={shoes:`<path d="M44 182Q46 178 58 178Q68 178 70 186V194H42Z" fill="#3d5a80" stroke="${le}" stroke-width="2"/><path d="M72 186Q72 178 84 178Q95 178 98 182V194H70Z" fill="#3d5a80" stroke="${le}" stroke-width="2"/>`,coat:`<path d="M38 98Q70 86 102 98L108 160H32Z" fill="${Kr}" stroke="${le}" stroke-width="2.5"/><path d="M70 92V160" stroke="${le}" stroke-width="2"/><circle cx="76" cy="112" r="3" fill="#fff"/><circle cx="76" cy="128" r="3" fill="#fff"/><circle cx="76" cy="144" r="3" fill="#fff"/>`,hat:`<path d="M37 40Q70 -6 103 40Z" fill="#f2b134" stroke="${le}" stroke-width="2.5"/><rect x="34" y="34" width="72" height="11" rx="5" fill="#e07a2f" stroke="${le}" stroke-width="2"/><circle cx="70" cy="9" r="7" fill="#fff" stroke="${le}" stroke-width="2"/>`,bagStraps:'<path d="M50 96Q48 120 50 142M90 96Q92 120 90 142" stroke="#8a4b1f" stroke-width="6" stroke-linecap="round" fill="none"/>',bagBack:`<rect x="26" y="94" width="88" height="60" rx="14" fill="#e98b3a" stroke="${le}" stroke-width="2.5"/>`};function sn(e,t){let a=on[e]||[],o=a[t]||{},r=a.slice(0,t+1),i=new Set(r.map(m=>m.wear).filter(Boolean)),n=m=>o.wear===m?"t-new":"",l="";i.has("shoes")&&(l+=`<g class="${n("shoes")}">${Yt.shoes}</g>`),i.has("coat")&&(l+=`<g class="${n("coat")}">${Yt.coat}</g>`),i.has("bag")&&(l+=`<g class="${n("bag")}">${Yt.bagStraps}</g>`),i.has("hat")&&(l+=`<g class="t-hat ${n("hat")}">${Yt.hat}</g>`);let c=i.has("coat")?Kr:"",d="";if(o.tap){let[m,x]=nt("r",Vt.tap);d+=`<path d="M${m+22} ${x-44}H${m+2}Q${m-6} ${x-44} ${m-6} ${x-36}V${x-30}" fill="none" stroke="#8d99a6" stroke-width="7" stroke-linecap="round"/><rect x="${m+10}" y="${x-54}" width="8" height="10" rx="3" fill="#8d99a6"/><rect x="${m+22}" y="${x-56}" width="10" height="26" rx="3" fill="#b9c2cc"/>`,d+=[0,1,2].map(k=>`<ellipse class="t-drop" style="--i:${k}" cx="${m-6+(k-1)*3}" cy="${x-24}" rx="2.6" ry="4" fill="#4fa8e0"/>`).join("")}if(o.bubbles){let[m,x]=o.tap?nt("r",Vt.tap):[70,126];d+=[0,1,2,3].map(k=>`<circle class="t-bubble" style="--i:${k}" cx="${m-12+k*8}" cy="${x-2+k%2*6}" r="${4+k%2*2}" fill="#fff" fill-opacity=".85" stroke="#7fc3ec" stroke-width="1.5"/>`).join("")}let p=A("l",Vt[o.l]||0,{hold:o.hl,motion:o.motion,sleeve:c})+A("r",Vt[o.r]||0,{hold:o.hr,motion:o.motion,sleeve:c}),h=i.has("bag")?`<g class="${n("bag")}">${Yt.bagBack}</g>`:"",f="";if(e==="table"){let m=r.map(x=>x.lay).filter(Boolean);f=`<path d="M136 ${ft+4}V196M220 ${ft+4}V196" stroke="#94693f" stroke-width="6" stroke-linecap="round"/><rect x="118" y="${ft}" width="112" height="8" rx="3" fill="#b8865a" stroke="${le}" stroke-width="2"/>`+m.map(x=>{let[k,C]=rn[x];if(x!==o.lay)return $e(x,k-C/2,ft-C+2,C);let[I,Qe]=nt("r",Vt.table);return`<g class="t-new t-laid" style="--dx:${Math.round(I-k)}px;--dy:${Math.round(Qe-(ft-C/2))}px">${$e(x,k-C/2,ft-C+2,C)}</g>`}).join("")}return Ce({arms:p,wear:l,behind:h,holding:d,front:f,cls:o.hop?"hop":""})}var Xr={id:"model",icon:y.model,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*89),c=Ft[n]||Ft.wash,d=c.steps.map((p,h)=>h);for(let p=0;p<6&&d.every((h,f)=>h===f);p++)d=l.shuffle(d);return{target:n,show:c,phase:"watch",seen:0,done:[],order:d}},say(e){let t=e.show.steps;return e.phase==="watch"?`${e.seen?"":e.show.name+". "}${t[e.seen][1]}.`:e.done.length?"What did you do next? Do it, then put the card in the Done row.":"Now you do it for real! Do the first step, then put its card in the Done row."},model:e=>{var t;return e.phase==="watch"?"Tap “Next step” to watch the next one.":`Next: ${((t=e.show.steps[e.done.length])==null?void 0:t[1])||""}.`},cue:e=>e.phase==="watch"?'[data-act="next"]':`[data-act="did"][data-arg="${e.done.length}"]`,view(e,t){let a=e.show.steps;if(e.phase==="watch"){let[o,r]=a[e.seen];return s`<div class="model">
        <p class="model-title"><b>${e.show.name}</b> · Teddy shows you</p>
        <div class="model-stage">
          <span class="model-teddy actor-wrap" data-step="${e.seen}-${e.replays||0}"
            >${g(sn(e.target,e.seen))}</span
          >
          <div class="model-step">
            <span class="model-num">Step ${e.seen+1} of ${a.length}</span>
            <span class="model-pic">${b(o)}</span>
            <b>${r}</b>
          </div>
        </div>
        <div class="model-dots" aria-hidden="true">
          ${a.map((i,n)=>s`<span class="${n<=e.seen?"on":""}"></span>`)}
        </div>
        <div class="model-buttons">
          <button class="soft-btn" data-act="replay">↻ Watch again</button>
          <button class="big-btn go" data-act="next">
            ${e.seen<a.length-1?"▶ Next step":"✔ Now my turn"}
          </button>
        </div>
      </div>`}return s`<div class="model">
      <p class="model-title"><b>${e.show.name}</b> · Your turn: do it for real</p>
      <ol class="model-done" data-drop="done" aria-label="Done">
        ${a.map(([o,r],i)=>s`<li class="${i<e.done.length?"filled":""} ${i===e.done.length?"next":""}">
              <span class="move-num">${i+1}</span>
              ${i<e.done.length?s`${b(o)}<span>${r}</span><i aria-hidden="true">✔</i>`:s`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      <div class="model-cards">
        ${e.order.filter(o=>!e.done.includes(o)).map(o=>s`<button
                class="model-card ${t.wrongId===String(o)?"nope":""}"
                data-act="did"
                data-arg="${o}"
                data-drag="${o}"
              >
                ${b(a[o][0])}<span>${a[o][1]}</span>
              </button>`)}
      </div>
    </div>`},act:{replay(e){if(e.phase==="watch")return e.replays=(e.replays||0)+1,"say"},next(e){if(e.phase==="watch")return e.seen<e.show.steps.length-1?(e.seen++,"say"):(e.phase="do","say")},did(e,t,a){if(e.phase!=="do")return;let o=Number(a);return o!==e.done.length?(t.wrongId=a,t.wrongSay=`Teddy did “${e.show.steps[e.done.length][1]}” first.`,"wrong"):(e.done.push(o),e.done.length===e.show.steps.length?"right":(t.sayNow=`Done: ${e.show.steps[o][1]}.`,"step"))}},drop(e,t,a,o){return o==="done"?this.act.did(e,t,a):void 0},praise:e=>`You did it, just like Teddy: ${e.show.name.toLowerCase()}!`};var Jr=[{id:"egg",box:"egg box",a:["brown egg","brown eggs","Brown"],b:["white egg","white eggs","White"]},{id:"cake",box:"cake tray",a:["pink cake","pink cakes","Pink"],b:["yellow cake","yellow cakes","Yellow"]},{id:"dot",box:"frame",a:["red counter","red counters","Red"],b:["blue counter","blue counters","Blue"]}],ei={id:"tenframe",icon:y.tenframe,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){var d;let n=S(t,a,e,o,r,(i==null?void 0:i.bag)||[]);(d=i==null?void 0:i.bag)==null||d.push(n);let l=Math.max(1,Math.min(9,Number(n)||7)),c=Jr[(o+r%3)%Jr.length];return{target:String(l),n:l,th:c,red:0,blue:0,phase:"red",answered:!1}},say(e){let{box:t,a,b:o}=e.th;return e.phase==="red"?`Put ${e.n} ${e.n===1?a[0]:a[1]} in the ${t}. Then tap “Check”.`:e.phase==="blue"?`Fill the empty spaces with ${o[1]}, to make 10.`:`How many ${o[1]} did you add? ${e.n} and how many make 10?`},model(e){return e.phase==="red"?`Count as you put them in: ${Array.from({length:e.n},(t,a)=>a+1).join(", ")}.`:e.phase==="blue"?`Put a ${e.th.b[0]} in every empty space.`:`Count the ${e.th.b[1]}: ${10-e.n}.`},cue(e){return e.phase==="red"?e.red===e.n?'[data-act="check"]':e.red<e.n?'[data-act="addRed"]':'[data-act="takeRed"]':e.phase==="blue"?'[data-act="addBlue"]':`[data-act="many"][data-arg="${10-e.n}"]`},view(e,t){let a=Array.from({length:10},(n,l)=>l<e.red?"red":l<e.red+e.blue?"blue":""),{a:o,b:r,box:i}=e.th;return s`<div class="tenframe tf-${e.th.id}">
      <div class="tf-main">
        <div
          class="tf-frame"
          data-drop="frame"
          role="img"
          aria-label="${i}: ${e.red} ${o[2].toLowerCase()}, ${e.blue} ${r[2].toLowerCase()}, ${10-e.red-e.blue} empty"
        >
          ${a.map((n,l)=>n==="red"&&e.phase==="red"?s`<button class="tf-cell" data-act="takeRed" aria-label="Take a ${o[0]} out">
                  <span class="tf-counter red"></span>
                </button>`:s`<span class="tf-cell ${!n&&e.phase==="blue"?"empty-glow":""}"
                  >${n?s`<span class="tf-counter ${n}"></span>`:""}</span
                >`)}
        </div>
        ${e.phase==="many"||e.answered?s`<p class="tf-sum">
              <b class="r">${e.n}</b> + <b class="b">${e.answered?10-e.n:"?"}</b> = <b>10</b>
            </p>`:s`<p class="tf-count">
              ${e.phase==="red"?s`${o[2]}: <b>${e.red}</b> · Asked for: <b>${e.n}</b>`:s`${r[2]}: <b>${e.blue}</b>`}
            </p>`}
      </div>
      <div class="tf-side">
        ${e.phase==="red"?s`<button class="tf-pot red" data-act="addRed" data-drag="red" aria-label="Add a ${o[0]}">
                <span class="tf-counter red"></span><span class="tf-counter red"></span
                ><span class="tf-counter red"></span><b>${o[2]}</b>
              </button>
              <button class="big-btn go" data-act="check">✔ Check</button>`:e.phase==="blue"?s`<button class="tf-pot blue" data-act="addBlue" data-drag="blue" aria-label="Add a ${r[0]}">
                <span class="tf-counter blue"></span><span class="tf-counter blue"></span
                ><span class="tf-counter blue"></span><b>${r[2]}</b>
              </button>`:s`<div class="tf-many" role="group" aria-label="How many ${r[1]}?">
                ${[1,2,3,4,5,6,7,8,9].map(n=>s`<button
                      class="tf-num ${t.wrongId===String(n)?"nope":""}"
                      data-act="many"
                      data-arg="${n}"
                    >
                      ${n}
                    </button>`)}
              </div>`}
      </div>
    </div>`},act:{addRed(e,t){if(e.phase==="red")return e.red>=10?(t.sayNow=`The ${e.th.box} is full.`,"step"):(e.red++,t.sayNow=String(e.red),"step")},takeRed(e,t){if(!(e.phase!=="red"||!e.red))return e.red--,t.sayNow=`Back to ${e.red}.`,"step"},check(e,t){if(e.phase==="red")return e.red!==e.n?(t.wrongSay=`That is ${e.red}. We need ${e.n}. ${e.red<e.n?"Put more in.":"Take some off."}`,"wrong"):(e.phase="blue",t.sayNow=`Yes, ${e.n}! ${e.n>5?`A full row is 5, and ${e.n-5} more. `:e.n===5?"One full row is 5. ":""}Now fill the empty spaces with ${e.th.b[1]}.`,"step")},addBlue(e,t){if(e.phase==="blue")return e.blue++,e.red+e.blue>=10?(e.phase="many",t.sayNow=`Full: 10! How many ${e.th.b[1]} did you add?`):t.sayNow=String(e.blue),"step"},many(e,t,a){if(e.phase==="many")return Number(a)!==10-e.n?(t.wrongId=a,t.wrongSay=`Count the ${e.th.b[1]}.`,"wrong"):(e.answered=!0,"right")}},drop(e,t,a,o){if(o==="frame"){if(a==="red")return this.act.addRed(e,t);if(a==="blue")return this.act.addBlue(e,t)}},praise:e=>`${e.n} and ${10-e.n} make 10!`};var de=[["who","🧑","Who","Who is the story about?"],["where","📍","Where","Where does it happen?"],["problem","❗","Problem","What goes wrong?"],["action","🔧","What they did","What do they do about it?"],["end","🏁","Ending","How does it end?"]],Ut={kite:{title:"The kite",kid:"leo",who:"Leo has a new kite.",where:["tree","Leo is in the park."],problem:["kite","The wind blows the kite into a tree. It is stuck!"],action:["ladder","Leo asks the park keeper for help. The park keeper gets a ladder."],end:["kite","The kite comes down. Leo flies it again, far away from the trees."]},sock:{title:"The sock thief",kid:"mia",who:"Mia has a little puppy.",where:["bed","Mia is at home, getting dressed."],problem:["sock","The puppy grabs Mia’s sock and runs away!"],action:["bench","Mia looks everywhere. The sock is under the bench."],end:["ball","Mia gives the puppy a ball to play with instead of the sock."]},hat:{title:"The windy day",kid:"sam",who:"Sam is wearing a new hat.",where:["boat","Sam is by the lake, looking at the boats."],problem:["hat","The wind blows Sam’s hat into the water!"],action:["net","Sam’s mum catches the hat with a fishing net."],end:["bread","The hat dries in the sun, and they feed bread to the ducks."]},cake:{title:"The cake",kid:"ava",who:"Ava wants to bake a cake for Dad.",where:["oven","Ava is in the kitchen with Grandma."],problem:["cake","The cake is in the oven too long. It burns!"],action:["bowl","Ava and Grandma mix a new cake and set a timer."],end:["candle","The new cake is perfect. Dad blows out the candle and smiles."]},bus:{title:"The bus trip",kid:"ben",who:"Ben is going to the zoo.",where:["bus","Ben is on the school bus."],problem:["backpack","Ben left the lunch bag at home. Oh no!"],action:["sandwich","Ben tells the teacher. A friend shares a sandwich."],end:["apple","At the zoo, Ben shares an apple with the friend. Lunch together!"]}},ti={id:"retell",icon:y.retell,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*101),c=Ut[n]||Ut.kite,d=de.map((p,h)=>h);for(let p=0;p<6&&d.every((h,f)=>h===f);p++)d=l.shuffle(d);return{target:n,tale:c,kid:N.find(p=>p.id===c.kid)||N[0],phase:"listen",heard:0,placed:0,order:d}},say(e){return e.phase==="listen"?e.heard?ut(e,de[e.heard][0]):`Listen: “${e.tale.title}”. ${ut(e,"who")}`:e.phase==="build"?`Build the story map. ${de[e.placed][3]} Find that card.`:"Now tell the whole story to your grown-up. Use the cards to help you."},model(e){return e.phase==="listen"?"Listen, then tap “Next”.":e.phase==="build"?`${de[e.placed][2]}: ${ut(e,de[e.placed][0])}`:`Start with: “${ut(e,"who")}”`},cue(e){return e.phase==="listen"?'[data-act="next"]':e.phase==="build"?`[data-act="place"][data-arg="${e.placed}"]`:'[data-act="told"]'},view(e,t){if(e.phase==="listen"){let[a,,o]=de[e.heard];return s`<div class="retell">
        <p class="retell-title"><b>${e.tale.title}</b> · listen</p>
        <div class="retell-big">${fo(e,e.heard,!0)}</div>
        <div class="model-dots" aria-hidden="true">
          ${de.map((r,i)=>s`<span class="${i<=e.heard?"on":""}"></span>`)}
        </div>
        <button class="big-btn go" data-act="next" aria-label="Next (${o})" data-part="${a}">
          ${e.heard<de.length-1?"▶ Next":"✔ Build the story"}
        </button>
      </div>`}return s`<div class="retell">
      <ol class="retell-map ${e.phase}" data-drop="map" aria-label="Story map">
        ${de.map(([,a,o],r)=>s`<li
              class="${r<e.placed?"filled":""} ${e.phase==="build"&&r===e.placed?"next":""}"
            >
              <span class="retell-slot"><span aria-hidden="true">${a}</span> ${o}</span>
              ${r<e.placed||e.phase==="tell"?fo(e,r):s`<span class="slot-empty" aria-hidden="true">?</span>`}
            </li>`)}
      </ol>
      ${e.phase==="build"?s`<div class="retell-cards">
            ${e.order.filter(a=>a>=e.placed).map(a=>s`<button
                    class="retell-card ${t.wrongId===String(a)?"nope":""}"
                    data-act="place"
                    data-arg="${a}"
                    data-drag="${a}"
                  >
                    ${fo(e,a)}
                  </button>`)}
          </div>`:s`<button class="big-btn go" data-act="told">✔ I told the story</button>`}
    </div>`},act:{next(e){if(e.phase==="listen")return e.heard<de.length-1?e.heard++:e.phase="build","say"},place(e,t,a){if(e.phase!=="build")return;let o=Number(a);if(o>=e.placed&&o<de.length)return o!==e.placed?(t.wrongId=a,t.wrongSay=`That card is the ${de[o][2].toLowerCase()}. ${de[e.placed][3]}`,"wrong"):(e.placed++,e.placed===de.length?(e.phase="tell",t.sayNow="The story map is ready! Now tell the whole story to your grown-up."):t.sayNow=`${de[o][2]}: ${ut(e,de[o][0])}`,"step")},told(e){return e.phase==="tell"?"right":void 0}},drop(e,t,a,o){return o==="map"?this.act.place(e,t,a):void 0},praise:e=>`What a storyteller! “${e.tale.title}”: who, where, the problem, what they did and the ending.`};function ut(e,t){return t==="who"?e.tale.who:e.tale[t][1]}function fo(e,t,a=!1){let o=de[t][0],r=o==="who"?s`<span class="retell-kid">${g(V(e.kid,"happy"))}</span>`:b(e.tale[o][0]);return s`<span class="retell-face ${a?"big":""}"
    >${r}<span class="retell-words">${ut(e,o)}</span></span
  >`}var ma=e=>e.map(t=>`/${t}/`).join(" … "),ai={id:"soundbox",icon:y.soundbox,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){var h;let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*97),c=Pe[n]||Pe.sun,d=(h=t.child.taught)!=null&&h.length?t.child.taught:Ae.slice(0,12),p=l.shuffle(d.filter(f=>!c.includes(f))).slice(0,t.child.calm?1:2);return{target:n,sounds:c,phase:"push",filled:0,tiles:l.shuffle([...c,...p]),used:[]}},say(e){let t=u(e.target);return e.phase==="push"?e.filled?`Next sound. Push a counter into the next box. (${ma(e.sounds)})`:`${t[0].toUpperCase()}${t.slice(1)}. How many sounds? Say each sound as you push a counter into a box: ${ma(e.sounds)}.`:`Now the letters. Which letter makes the ${e.used.length===0?"first":e.used.length===e.sounds.length-1?"last":"next"} sound in “${t}”?`},model(e){return e.phase==="push"?`Say it slowly: ${ma(e.sounds)}. One counter for each sound.`:`The next sound is /${e.sounds[e.used.length]}/.`},cue(e){if(e.phase==="push")return'[data-act="push"]';let t=e.sounds[e.used.length];return`[data-act="tile"][data-arg="${e.tiles.findIndex((o,r)=>o===t&&!e.used.includes(r))}"]`},view(e,t){let a=e.sounds.length;return s`<div class="soundbox">
      <div class="sb-word">
        <span class="sb-pic">${b(e.target)}</span>
        <b>${u(e.target)}</b>
      </div>
      <div class="sb-boxes" data-drop="boxes" role="group" aria-label="${a} sound boxes">
        ${e.sounds.map((o,r)=>s`<span
              class="sb-box ${e.phase==="push"&&r===e.filled?"next":""} ${e.phase==="letters"&&r===e.used.length?"next":""}"
            >
              ${e.phase==="push"?r<e.filled?s`<span class="sb-counter" aria-label="counter"></span>`:"":r<e.used.length?s`<b class="sb-letter">${o}</b>`:s`<span class="sb-counter faint" aria-hidden="true"></span>`}
            </span>`)}
      </div>
      ${e.phase==="push"?s`<button class="sb-pot" data-act="push" data-drag="counter" aria-label="Push a counter">
            ${Array.from({length:a-e.filled},()=>s`<span class="sb-counter"></span>`)}
          </button>`:s`<div class="sb-tiles">
            ${e.tiles.map((o,r)=>e.used.includes(r)?s`<span class="sb-tile gone" aria-hidden="true"></span>`:s`<button
                    class="sb-tile ${t.wrongId===String(r)?"nope":""}"
                    data-act="tile"
                    data-arg="${r}"
                    data-drag="${r}"
                  >
                    ${o}
                  </button>`)}
          </div>`}
    </div>`},act:{push(e,t){if(e.phase!=="push")return;let a=e.sounds[e.filled];return e.filled++,e.filled===e.sounds.length?(e.phase="letters",t.sayNow=`/${a}/. ${e.sounds.length} sounds in “${u(e.target)}”! Now the letters.`):t.sayNow=`/${a}/`,"step"},tile(e,t,a){if(e.phase!=="letters")return;let o=Number(a),r=e.tiles[o];if(!(r===void 0||e.used.includes(o)))return r!==e.sounds[e.used.length]?(t.wrongId=a,t.wrongSay=`That says /${r}/. Listen: ${ma(e.sounds)}.`,"wrong"):(e.used.push(o),e.used.length===e.sounds.length?"right":(t.sayNow=`/${r}/`,"step"))}},drop(e,t,a,o){if(o==="boxes")return a==="counter"?this.act.push(e,t):this.act.tile(e,t,a)},praise(e){let t=u(e.target),a=e.sounds.filter(r=>r.length>1).map(r=>`“${r}”`),o=a.length?` ${e.sounds.length} sounds, ${t.length} letters: ${a.join(" and ")} ${a.length>1?"are one sound each":"is one sound"}.`:"";return`${e.sounds.join(" – ")}: ${t}!${o}`}};var uo=[[1,"Calm","#7cc4a4"],[2,"A little upset","#b9d66a"],[3,"Upset","#f2c53d"],[4,"Very upset","#f2994a"],[5,"Too big to think","#e2675b"]],gt={breathe:["🌬️","Breathe slowly"],ask:["✋","Ask for help"],corner:["🛋️","Go to the calm corner"],squeeze:["🤲","Squeeze my hands"],tell:["🗣️","Tell a grown-up"],count:["🔢","Count to 10"]},ba={hit:["👊","Hit someone","Hitting hurts someone, and then two people are upset."],shout:["😠","Shout at someone","Shouting makes everyone upset, and the problem is still there."],run:["🏃","Run away","Running away is not safe, and nobody knows where you are."],throw:["💥","Throw things","Throwing things can hurt someone or break something."]},Zt={alarm:{kid:"lily",mood:"scared",pic:"bell",text:"The fire alarm rings. It is very, very loud.",own:["🙉","Cover my ears and walk out"]},lost:{kid:"mia",mood:"sad",pic:"teddy-bear",text:"Mia cannot find a favourite teddy anywhere.",own:["🔎","Look together with a grown-up"]},no:{kid:"leo",mood:"sad",pic:"ball",text:"Leo asks to play ball, and a friend says “No”.",own:["🤸","Find something else to play"]},spill:{kid:"sam",mood:"angry",pic:"juice",text:"Sam spills juice all over a drawing.",own:["📄","Get a new paper and start again"]},new:{kid:"noah",mood:"scared",pic:"book",text:"There is a new teacher today, and everything is different.",own:["🗓️","Look at my picture schedule"]},wait:{kid:"ava",mood:"angry",pic:"slide",text:"Ava has to wait a long time for a turn on the slide.",own:["🔢","Count while I wait"]},lose:{kid:"leo",mood:"angry",pic:"game-board",text:"Leo loses a game in front of the whole class.",own:["🤝","Say “good game” and play again"]},left:{kid:"zara",mood:"sad",pic:"ball",text:"At break the others pick teams, and Zara is not picked.",own:["🙋","Ask to join the next game"]},test:{kid:"noah",mood:"scared",pic:"notebook",text:"There is a spelling test tomorrow, and Noah’s tummy feels tight.",own:["📝","Practise a little, then rest"]},chat:{kid:"mia",mood:"sad",pic:"tablet",text:"Someone writes something unkind about Mia in the class group chat.",own:["🧑‍🏫","Show a trusted grown-up"]},mistake:{kid:"ben",mood:"angry",pic:"pencil",text:"Ben finds a big mistake in homework that took ages.",own:["✏️","Fix one part at a time"]}},oi={breathe:["breathe",3,"Breathe in… and out"],squeeze:["squeeze",3,"Squeeze… and let go"],count:["count",3,"Count"],corner:["walk",3,"Take a step","🛋️"],ask:["walk",3,"Take a step","🧑‍🏫"],tell:["walk",3,"Take a step","🧑‍🏫"],alarm:["walk",3,"Take a step","🚪"],lost:["search",3,"Look here"],no:["pick",2,"Choose a toy"],spill:["draw",3,"Draw"],new:["plan",3,"Next picture"],wait:["count",3,"Count"],lose:["shake",1,"Shake hands"],left:["walk",3,"Take a step","⚽"],test:["draw",3,"Practise"],chat:["walk",3,"Take a step","🧑‍🏫"],mistake:["draw",3,"Fix a part"]},Gt=e=>oi[e.chosen==="own"?e.target:e.chosen]||oi.breathe,ii=["1 2 3","4 5 6","7 8 9 10"],nn=["bed","box","basket"],go=["kite","puzzle","toy-car"],si=[["book","First: story"],["paint","Then: painting"],["sandwich","Last: lunch"]],ri=e=>uo[e-1][1].toLowerCase(),ni={id:"thermo",icon:y.thermo,make({goal:e,state:t,entry:a,round:o,seed:r,activity:i}){let n=S(t,a,e,o,r,i.bag);i.bag.push(n);let l=$(r+o*103),c=Zt[n]||Zt.alarm,d=l.shuffle(Object.keys(gt).filter(f=>gt[f][1]!==c.own[1])).slice(0,2),p=l.pick(Object.keys(ba)),h=l.shuffle(["own",...d,p]);return{target:n,w:c,kid:N.find(f=>f.id===c.kid)||N[0],level:0,calmed:0,cards:h}},say(e){return e.doing?`${Gt(e)[2]}.`:e.level?`${e.level===1?"Calm, even so":`${uo[e.level-1][1]}`}. What could ${e.kid.name} do that helps?`:`${e.w.text} How big would the feeling be? Put the marker on the thermometer.`},model:e=>e.level?`Something that helps: ${e.w.own[1].toLowerCase()}.`:"Any number is fine. Choose how big it would feel for you.",cue:e=>e.doing?'.th-do [data-act="calm"]':e.level?'[data-act="cope"][data-arg="own"]':'[data-act="rate"]',view(e,t){let a=e.calmed||e.cur||e.level;return s`<div class="thermo ${e.level?"rated":""}">
      <div class="thermo-scene" data-drop="kid">
        <span class="thermo-kid">${g(V(e.kid,e.calmed?"happy":e.w.mood))}</span>
        <span class="thermo-pic">${b(e.w.pic)}</span>
        <p class="thermo-text">${e.w.text}</p>
      </div>
      <div class="thermo-meter" data-drop="meter" role="group" aria-label="Feelings thermometer">
        ${[...uo].reverse().map(([o,r,i])=>s`<button
                class="thermo-step ${a&&o<=a?"lit":""} ${a===o?"here":""}"
                style="--c:${i}"
                data-act="rate"
                data-arg="${o}"
                data-drop="level-${o}"
                aria-pressed="${a===o?"true":"false"}"
                ${e.level?"disabled":""}
              >
                <b>${o}</b><span>${r}</span>
              </button>`)}
        ${e.level?"":s`<span class="thermo-marker" data-drag="marker" aria-hidden="true">👉</span>`}
      </div>
      ${e.doing?ln(e):""}
      ${e.level&&!e.doing?s`<div class="thermo-cards" role="group" aria-label="What could help?">
            ${e.cards.map(o=>{let[r,i]=o==="own"?e.w.own:gt[o]||ba[o];return s`<button
                class="thermo-card ${t.wrongId===o?"nope":""} ${e.calmed&&o===e.chosen?"chosen":""}"
                data-act="cope"
                data-arg="${o}"
                data-drag="${o}"
              >
                ${g(qr(o==="own"?e.target:o,e.kid)||`<span aria-hidden="true">${r}</span>`)}<b>${i}</b>
              </button>`})}
          </div>`:""}
    </div>`},act:{rate(e,t,a){if(e.level)return;let o=Math.max(1,Math.min(5,Number(a)||3));return e.level=o,t.sayNow=o>=4?`${o}: ${ri(o)}. That is a big feeling. Lots of people would feel like that.`:o===1?"1: calm. Some people stay calm. Others would feel bigger.":`${o}: ${ri(o)}. That makes sense.`,"step"},cope(e,t,a){if(!(!e.level||e.calmed)){if(ba[a])return t.wrongId=a,t.wrongSay=`${ba[a][2]} What else could help?`,"wrong";if(!(a!=="own"&&!gt[a]))return e.chosen=a,e.doing=!0,e.did=0,e.cur=e.level,t.sayNow=`${Gt(e)[2]}.`,"step"}},calm(e,t,a){if(!e.doing||e.calmed)return;let[o,r]=Gt(e);return o==="pick"&&e.did===0&&(e.toy=go[Number(a)]||go[0]),e.did++,e.cur=Math.max(1,e.level-Math.ceil((e.level-1)*e.did/r)),e.did<r?(t.sayNow=o==="pick"?`The ${u(e.toy)}! Play with it.`:o==="plan"?si[e.did-1][1]+".":o==="count"?ii[e.did-1]:o==="search"?"Not here.":o==="breathe"?"In… and out.":"","step"):(e.calmed=1,"right")}},drop(e,t,a,o){return e.doing?o==="calm"?this.act.calm(e,t,"0"):void 0:a==="marker"&&o.startsWith("level-")?this.act.rate(e,t,o.slice(6)):this.act.cope(e,t,a)},praise(e){let[,t]=e.chosen==="own"?e.w.own:gt[e.chosen];return`${(e.chosen==="own"?{test:"Practised! ",mistake:"All fixed! ",lose:"Good game! "}:{})[e.target]||{search:"Found it! ",draw:"A new picture! ",plan:"Now I know what comes next. "}[Gt(e)[0]]||""}${t}. That helps! ${e.kid.name} feels calm again.`}};function ln(e){let[t,a,o,r]=Gt(e),i=e.chosen==="own"&&(e.target==="test"||e.target==="mistake"),n=e.did,l=n>=a,c=s`<span class="th-dots" aria-label="${n} of ${a}"
    >${Array.from({length:a},(f,m)=>s`<i class="${m<n?"on":""}"></i>`)}</span
  >`,d="";t==="breathe"?d=s`<span class="th-balloon ${n?"b"+n%2:""}" aria-hidden="true"></span>`:t==="squeeze"?d=s`<span class="th-hands ${n?"s"+n%2:""}" aria-hidden="true">🤲</span>`:t==="count"?d=s`<span class="th-count">${ii.slice(0,n).join(" ")||"…"}</span>`:t==="walk"?d=s`<span class="th-walk" aria-hidden="true"
      ><span class="th-walker" style="left:${n/a*70}%"
        >${g(V(e.kid,l?"happy":e.w.mood))}</span
      ><span class="th-dest">${r}</span></span
    >`:t==="search"?d=s`<span class="th-search"
      >${nn.map((f,m)=>s`<button
            class="th-spot ${m<n?"looked":""}"
            ${m<n?"disabled":s`data-act="calm" data-drop="calm"`}
            aria-label="Look by the ${f}"
          >
            ${b(f)}${m<n?m===a-1?s`<span class="th-found">${b(e.w.pic)}</span>`:s`<b>✗</b>`:""}
          </button>`)}</span
    >`:t==="pick"?d=n?s`<span class="th-play ${l?"did":""}"
          ><span class="th-walker-still">${g(V(e.kid,l?"happy":"sad"))}</span
          ><span class="th-toy">${b(e.toy)}</span></span
        >`:s`<span class="th-search"
          >${go.map((f,m)=>s`<button class="th-spot" data-act="calm" data-arg="${m}" aria-label="${u(f)}">
                ${b(f)}
              </button>`)}</span
        >`:t==="draw"?d=s`<span
      class="th-paper"
      role="img"
      aria-label="${i?`${n} lines written`:`New paper, ${n} lines drawn`}"
      >${b("paper")}${g(`<svg viewBox="0 0 100 100" aria-hidden="true">${(i?[0,1,2].map(f=>`<path d="M22 ${34+f*20}q4 -8 8 0t8 0t8 0t8 0" fill="none" stroke="#3a5a8c" stroke-width="4" stroke-linecap="round"/><path d="M66 ${30+f*20}l5 6 9 -12" fill="none" stroke="#2f8a57" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`):['<path d="M24 66Q38 34 52 60T80 50" fill="none" stroke="#e2675b" stroke-width="7" stroke-linecap="round"/>','<circle cx="34" cy="36" r="10" fill="#f2c53d"/>','<path d="M24 78H78" stroke="#5fb0e8" stroke-width="6" stroke-linecap="round"/>']).slice(0,n).join("")}</svg>`)}</span
    >`:t==="plan"?d=s`<span class="th-plan"
      >${si.map(([f,m],x)=>s`<span class="th-step ${x<n?"seen":""} ${x===n-1?"now":""}"
            >${x<n?b(f):s`<b>?</b>`}<small>${x<n?m:""}</small></span
          >`)}</span
    >`:d=s`<span class="th-once ${l?"did":""}" aria-hidden="true">${e.w.own[0]}</span>`;let[p,h]=e.chosen==="own"?e.w.own:gt[e.chosen];return s`<div class="th-do th-k-${t}">
    <p class="th-do-title"><span aria-hidden="true">${p}</span> ${h}</p>
    <div class="th-show">${d}</div>
    ${l||t==="search"||t==="pick"&&!n?"":s`<button
          class="th-go"
          data-act="calm"
          data-drop="calm"
          aria-label="${t==="pick"?"Play":o}"
        >
          ${t==="pick"?"Play":o}
        </button>`}
    ${a>1?c:""}
  </div>`}var mo={red:"#e2675b",blue:"#4f9fd9",yellow:"#f2c53d",green:"#7cc4a4"},li={child:"You",adult:"Grown-up"},_t={tower:{name:"a tower",piece:"block",where:"on top"},train:{name:"a train",piece:"carriage",where:"at the end"}},di={id:"turns",icon:y.turns,make({goal:e,state:t,entry:a,round:o,seed:r}){let i=S(t,a,e,o,r),n=_t[i]?i:"tower";return{target:n,b:_t[n],size:t.child.calm?4:6,turn:"child",phase:"place",pieces:[]}},say(e){let t=e.b.piece;return e.phase==="look"?`What did your grown-up add? Show the new ${t}.`:e.phase==="pass"?e.turn==="child"?"Now pass the turn star to your grown-up.":"Grown-up: pass the turn star back to the child.":e.turn==="child"?`Your turn! Choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`:`Grown-up’s turn. Grown-up: choose a ${t} and put it ${e.pieces.length?e.b.where:"down"}.`},model(e){return e.phase==="look"?`Point to the ${e.pieces.at(-1).colour} ${e.b.piece}, the last one.`:e.phase==="pass"?"Give the star to the other player.":`${e.turn==="child"?"You":"The grown-up"} can choose any colour.`},cue(e){return e.phase==="look"?`[data-act="look"][data-arg="${e.pieces.length-1}"]`:e.phase==="pass"?'[data-act="pass"]':`.turns-tray.${e.turn} [data-act="add"]`},view(e,t){let a=o=>s`<div
        class="turns-tray ${o} ${e.turn===o?"now":""}"
        data-drop="${o}"
        role="group"
        aria-label="${li[o]}"
      >
        <b class="turns-who">${li[o]}</b>
        ${e.turn===o&&e.phase!=="look"?s`<span
              class="turn-star ${e.phase==="pass"?"go":""}"
              data-drag="star"
              aria-label="Turn star"
              >⭐</span
            >`:s`<span class="turn-star empty" aria-hidden="true"></span>`}
        <div class="turns-pile">
          ${Object.entries(mo).map(([r,i])=>s`<button
                class="turns-piece ${e.target}"
                style="--c:${i}"
                data-act="add"
                data-arg="${o}:${r}"
                data-drag="${o}:${r}"
                aria-label="${r} ${e.b.piece}"
                ${e.turn===o&&e.phase==="place"?"":"disabled"}
              ></button>`)}
        </div>
      </div>`;return s`<div class="turns">
      ${a("child")}
      <div
        class="turns-build ${e.target}"
        data-drop="build"
        aria-label="${e.b.name}: ${e.pieces.length} of ${e.size}"
      >
        <span class="turns-count">${e.pieces.length} of ${e.size}</span>
        <div class="turns-stack">
          ${e.pieces.map((o,r)=>s`<button
                class="turns-piece stacked ${e.target} ${o.by} ${e.phase==="look"&&r===e.pieces.length-1?"fresh":""} ${t.wrongId===String(r)?"nope":""}"
                style="--c:${mo[o.colour]}"
                data-act="look"
                data-arg="${r}"
                aria-label="${o.colour} ${e.b.piece}, added by ${o.by==="child"?"you":"the grown-up"}"
              ></button>`)}
        </div>
        <span class="turns-ground" aria-hidden="true"></span>
      </div>
      ${a("adult")}
      ${e.phase==="pass"?s`<button class="big-btn go turns-pass" data-act="pass">
            ⭐ Pass the star to ${e.turn==="child"?"the grown-up":"the child"}
          </button>`:""}
    </div>`},act:{add(e,t,a){let[o,r]=String(a).split(":");if(!(e.phase!=="place"||!mo[r]))return o!==e.turn?(t.sayNow=`Wait: it is ${e.turn==="child"?"your":"the grown-up’s"} turn. The star shows whose turn it is.`,"miss"):(e.pieces.push({by:o,colour:r}),e.pieces.length>=e.size?"right":o==="adult"?(e.phase="look","say"):(e.phase="pass",t.sayNow=`A ${r} ${e.b.piece}! Now pass the turn star.`,"step"))},look(e,t,a){if(e.phase!=="look")return;let o=Number(a);return o!==e.pieces.length-1?(t.wrongId=a,t.sayNow=`That ${e.b.piece} was already there. Which one is new?`,"miss"):(e.phase="pass",t.sayNow=`Yes! The grown-up added a ${e.pieces[o].colour} ${e.b.piece}.`,"step")},pass(e){if(e.phase==="pass")return e.turn=e.turn==="child"?"adult":"child",e.phase="place","say"}},drop(e,t,a,o){if(a==="star")return o!==e.turn&&(o==="child"||o==="adult")?this.act.pass(e):void 0;if(o==="build")return this.act.add(e,t,a)},praise:e=>`You built ${e.b.name} together, taking turns: ${e.size} ${e.b.piece}s!`};var ci="#2e3a3f",dn=`<svg viewBox="0 0 400 250" aria-hidden="true" class="shelf-art"><rect width="400" height="250" rx="18" fill="#f6eedd"/><rect x="14" y="112" width="372" height="12" rx="4" fill="#b8865a" stroke="${ci}" stroke-width="2"/><rect x="14" y="232" width="372" height="12" rx="4" fill="#b8865a" stroke="${ci}" stroke-width="2"/><path d="M28 124V136M372 124V136" stroke="#8f6a43" stroke-width="6" stroke-linecap="round"/></svg>`,wa=[62,154,246,338].flatMap(e=>[112,232].map(t=>({x:e,y:t}))).sort((e,t)=>e.y-t.y||e.x-t.x),cn=["cup","book","ball","apple","banana","clock","lamp","plant","shoe","hat","jar","drum","bell","key","duck","car","boat","train","teddy-bear","doll","pear","vase","candle","bucket","box","sock","cake","bird","rocket","guitar","trumpet","basket"],pi=e=>`${e<4?"top":"bottom"} shelf`,hi={id:"spot",icon:y.spot,make({goal:e,state:t,entry:a,round:o,seed:r}){S(t,a,e,o,r);let i=$(r+o*97),n=t.child.calm?2:Math.min(4,2+Math.min(o,2)+se(t.child)),l=i.shuffle(cn),c=l.slice(0,wa.length),d=l.slice(wa.length),p=i.shuffle(wa.map((f,m)=>m)).slice(0,n),h=c.slice();return p.forEach((f,m)=>h[f]=m%3===1?"":d[m]),{target:String(n),left:c,right:h,diffs:p,found:[]}},say:e=>e.found.length?`${e.diffs.length-e.found.length} more!`:`Find ${e.diffs.length} things that are different.`,model:e=>{let t=e.diffs.find(a=>!e.found.includes(a));return`Look at the ${pi(t)}. Check one place at a time: left, then right.`},cue:e=>`.spot-right [data-arg="${e.diffs.find(t=>!e.found.includes(t))}"]`,view(e,t){let a=(o,r)=>s`<div
        class="spot-pic spot-${r}"
        role="group"
        aria-label="${r==="left"?"First picture":"Second picture"}"
      >
        ${g(dn)}
        ${wa.map(({x:i,y:n},l)=>{let c=o[l];return s`<button
            class="spot-place ${e.found.includes(l)?"circled":""} ${t.wrongId===String(l)?"nope":""}"
            style="left:${(i-44)/400*100}%;top:${(n-80)/250*100}%"
            data-act="look"
            data-arg="${l}"
            aria-label="${pi(l)}, place ${l%4+1}: ${c?u(c):"nothing"}"
          >
            ${c?b(c):""}
          </button>`})}
      </div>`;return s`<div class="spotdiff">
      <p class="spot-count" aria-live="polite">
        ${e.diffs.map((o,r)=>s`<span class="spot-dot ${r<e.found.length?"on":""}" aria-hidden="true"></span>`)}
        <b>${e.found.length} of ${e.diffs.length} found</b>
      </p>
      <div
        class="spot-pair ${t.level>=2?"hint-"+(e.diffs.find(o=>!e.found.includes(o))<4?"top":"bottom"):""}"
      >
        ${a(e.left,"left")} ${a(e.right,"right")}
      </div>
    </div>`},act:{look(e,t,a){let o=Number(a);if(!(e.found.includes(o)||e.found.length===e.diffs.length))return e.diffs.includes(o)?(e.found.push(o),e.found.length===e.diffs.length?"right":(t.sayNow=`Yes! ${e.diffs.length-e.found.length} more.`,"step")):(t.wrongId=String(o),t.wrongSay="Those look the same. Look again.","wrong")}},praise:e=>`You found all ${e.diffs.length}! Careful looking.`};var fi={id:"grid",icon:y.grid,make({goal:e,state:t,entry:a,round:o,seed:r}){S(t,a,e,o,r);let i=$(r+o*53),n=t.child.calm?3:3+Math.min(o,2)+se(t.child),l=n<=4?3:4,c=i.shuffle(Array.from({length:l*l},(d,p)=>p)).slice(0,n).sort((d,p)=>d-p);return{target:String(n),size:l,cells:c,placed:[],phase:"look",looks:1}},say:e=>e.phase==="look"?e.looks>1?"Look again. Tap Hide when you remember.":`Remember where the ${e.cells.length} stars are. Then tap Hide.`:e.phase==="check"?"Some are in the wrong place.":"Put the stars back.",model:e=>e.phase==="recall"?"Say where they were: “top corner, middle…”. Then tap that square.":"Say where the stars are: “top corner, middle…”. Then tap Hide.",cue:e=>e.phase==="look"?'[data-act="hide"]':e.phase==="check"?'[data-act="lookAgain"]':`[data-act="cell"][data-arg="${e.cells.find(t=>!e.placed.includes(t))}"]`,view(e){let t=e.size*e.size,a=e.phase==="look";return s`<div class="memgrid">
      <p class="grid-count">
        ${e.phase==="look"?s`<b>${e.cells.length} stars</b> · look carefully`:s`<b>${e.placed.length} of ${e.cells.length}</b> stars back`}
      </p>
      <div class="grid-board size-${e.size} ${e.phase}" role="group" aria-label="Grid">
        ${Array.from({length:t},(o,r)=>{let i=a?e.cells.includes(r):e.placed.includes(r),n=e.phase==="check"?e.placed.includes(r)&&!e.cells.includes(r)?"wrong":e.placed.includes(r)?"good":"":"";return s`<button
            class="grid-cell ${i?"on":""} ${n}"
            data-act="cell"
            data-arg="${r}"
            aria-label="Row ${Math.floor(r/e.size)+1}, square ${r%e.size+1}${i?": star":""}"
            aria-pressed="${i?"true":"false"}"
            ${e.phase==="recall"?"":"disabled"}
          >
            ${i?g(rt(!0)):""}
          </button>`})}
      </div>
      ${e.phase==="look"?s`<button class="big-btn go" data-act="hide">🙈 I remember! Hide them</button>`:e.phase==="check"?s`<button class="big-btn go" data-act="lookAgain">👀 Look again</button>`:s`<p class="grid-pile" aria-hidden="true">
              ${e.cells.slice(e.placed.length).map(()=>g(rt(!0)))}
            </p>`}
    </div>`},act:{hide(e){if(e.phase==="look")return e.phase="recall",e.placed=[],"say"},cell(e,t,a){if(e.phase!=="recall")return;let o=Number(a);return e.placed.includes(o)?(e.placed=e.placed.filter(r=>r!==o),"step"):(e.placed.push(o),e.placed.length<e.cells.length?"step":e.placed.every(r=>e.cells.includes(r))?"right":(e.phase="check",t.wrongSay="Some are in the wrong place. Look again.","wrong"))},lookAgain(e){if(e.phase==="check")return e.phase="look",e.looks++,"say"}},praise:e=>`All ${e.cells.length} stars in the right place!`};var ue={find:sr,sort:lr,sequence:cr,build:pr,place:hr,spy:fr,ask:mr,calm:xr,count:kr,pairs:$r,pattern:Sr,feel:zr,catch:Nr,hunt:Ir,follow:Or,track:Pr,sounds:Hr,pack:Er,social:Vr,move:Gr,spot:hi,grid:fi,help:Zr,story:_r,model:Xr,tenframe:ei,retell:ti,soundbox:ai,thermo:ni,turns:di};var pn=`<svg class="sky-art" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs><radialGradient id="sun" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6c9"/><stop offset="1" stop-color="#ffd76a"/></radialGradient></defs>
  <circle class="sun" cx="1040" cy="130" r="70" fill="url(#sun)"/>
  <g class="cloud c1" fill="#fff"><ellipse cx="180" cy="140" rx="90" ry="34"/><ellipse cx="230" cy="118" rx="60" ry="40"/><ellipse cx="140" cy="124" rx="46" ry="30"/></g>
  <g class="cloud c2" fill="#fff" opacity=".85"><ellipse cx="820" cy="250" rx="70" ry="26"/><ellipse cx="860" cy="232" rx="46" ry="30"/></g>
  <path d="M0 640Q300 560 600 620T1200 600V800H0Z" fill="#bfe3a8"/>
  <path d="M0 700Q320 640 640 690T1200 670V800H0Z" fill="#a6d68d"/>
  ${[90,260,980,1120,420,760].map((e,t)=>`<g class="flowerlet" transform="translate(${e} ${700+t%3*26})"><path d="M0 0V-26" stroke="#5f9e5f" stroke-width="4"/><circle cy="-30" r="9" fill="${["#ef8fb0","#ffd76a","#b98ad9"][t%3]}"/><circle cy="-30" r="3.5" fill="#fff6c9"/></g>`).join("")}
</svg>`;function hn(e){let t=e.course.goals.map(q);return s`<div class="offer-card">
    <span class="offer-kid" aria-hidden="true">${g(V(e))}</span>
    <div class="offer-text">
      <p class="offer-hello">${e.hello}</p>
      <p class="offer-problem"><span class="offer-at">At school:</span> “${e.problem}”</p>
      <p>
        <b>${e.name}’s games:</b> ${e.course.title}
        <small class="offer-tip">Tap a game to play just that one.</small>
      </p>
      <ul class="offer-steps" aria-label="${e.name}’s games: tap one to play it now">
        ${t.map(a=>s`<li>
              <button
                class="offer-game"
                data-act="kidGame"
                data-arg="${e.id}/${a.id}"
                aria-label="Play ${a.activity} with ${e.name}"
              >
                <span class="offer-icon" aria-hidden="true">${g(ue[a.template].icon)}</span
                ><span>${a.activity}</span><span class="offer-play" aria-hidden="true">▶</span>
              </button>
            </li>`)}
      </ul>
    </div>
    <button class="big-btn go offer-go" data-act="withKid" data-arg="${e.id}">
      ▶ Play all with ${e.name}
    </button>
  </div>`}var fn='<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#fff" stroke="#2e3a3f" stroke-width="2"/><path d="M20 2A18 18 0 0 1 36 12L20 20Z" fill="#e2675b"/><path d="M36 12A18 18 0 0 1 34 31L20 20Z" fill="#ffd76a"/><path d="M34 31A18 18 0 0 1 14 37L20 20Z" fill="#4f9fd9"/><path d="M14 37A18 18 0 0 1 3 22L20 20Z" fill="#7cc4a4"/><path d="M3 22A18 18 0 0 1 9 6L20 20Z" fill="#b98ad9"/><circle cx="20" cy="20" r="18" fill="none" stroke="#2e3a3f" stroke-width="2"/><circle cx="20" cy="20" r="3.5" fill="#fff" stroke="#2e3a3f" stroke-width="1.5"/></svg>';function bo(){let e=new Set,t=null,a=N[Math.floor(Math.random()*N.length)].id,o=null,r=null;function i(p){let h=p.closest(".ring").getBoundingClientRect(),f=p.getBoundingClientRect();return{x:f.left-h.left+f.width/2,y:f.top-h.top+f.height*.6}}function n(p,h){p.style.left=h.x+"px",p.style.top=h.y+"px"}function l(p,h){return p.querySelector(`.ring-kid[data-arg="${h}"]`)}function c(p,h){let f=p.closest(".ring"),m=f.querySelector(".ball"),x=l(f,a),k=p.dataset.arg;if(!m||!x)return h();o==null||o.finish();let C=i(x),I=i(p),Qe=Math.max(40,Math.hypot(I.x-C.x,I.y-C.y)*.45);if(a=k,me()||x===p)return n(m,I),x===p&&!me()&&m.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,-120%)"},{transform:"translate(-50%,-50%)"}],{duration:420,easing:"ease-out"}),h();let Ke={x:(C.x+I.x)/2,y:Math.min(C.y,I.y)-Qe};o=m.animate([{left:C.x+"px",top:C.y+"px",transform:"translate(-50%,-50%) rotate(0deg)"},{left:Ke.x+"px",top:Ke.y+"px",transform:"translate(-50%,-50%) rotate(200deg) scale(1.15)",offset:.5},{left:I.x+"px",top:I.y+"px",transform:"translate(-50%,-50%) rotate(400deg)"}],{duration:650,easing:"ease-in-out"}),n(m,I),o.onfinish=()=>{o=null,Y.pop(),h()}}function d(p,h){if(me())return;let f=0,m=()=>{if(!p.isConnected||f++>=N.length)return;let x=l(p,N[(h+f)%N.length].id);c(x,()=>setTimeout(m,60))};m()}return{title:"Welcome",render(){let{child:p}=D(),h=p.name?`Hi, ${p.name}!`:"Hello, friend!";return s`<section class="entrance">
        ${g(pn)}
        <header class="entrance-top">
          <p class="brand"><span class="brand-dot" aria-hidden="true"></span>Spot &amp; Match</p>
          <button class="games-btn" data-act="games"><span aria-hidden="true">🎲</span> All games</button>
          <button
            class="games-btn voice-switch ${p.voice?"":"off"}"
            data-act="voiceSwitch"
            aria-pressed="${p.voice?"true":"false"}"
            aria-label="${p.voice?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
          >
            <span aria-hidden="true">${p.voice?"🔊":"🔇"}</span
            ><span class="wide-only"> ${p.voice?"Voice on":"Voice off"}</span>
          </button>
          <button class="grown-btn ${p.setUp?"":"first"}" data-act="grown" aria-label="Grown-ups">
            <span aria-hidden="true">🔑</span> Grown-ups${p.setUp?"":s`<span class="wide-only">: set up</span>`}
          </button>
        </header>
        <div class="circle-wrap scan-zone">
          <h1 class="hello" tabindex="-1">${h}</h1>
          <p class="motto">We are all different — and we all play together.</p>
          <div class="age-pick" role="group" aria-label="Games for ages">
            <span class="age-pick-label">Games for ages</span>
            ${De.map(f=>s`<button
                  class="age-btn"
                  data-act="ageBand"
                  data-arg="${f.id}"
                  aria-pressed="${ze(p)===f.id?"true":"false"}"
                  title="${f.about}"
                >
                  ${f.name}
                </button>`)}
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
            ${N.map((f,m)=>s`<button
                  class="ring-kid"
                  style="--i:${m}"
                  data-act="kid"
                  data-arg="${f.id}"
                  aria-label="Say hello to ${f.name}. ${f.gain}."
                >
                  ${g(V(f))}<span class="kid-name">${f.name}</span>
                  <span class="kid-gain" aria-hidden="true"><b>With ${f.name}:</b> ${f.gain}</span>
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
            <span class="ball" aria-hidden="true">${g(fn)}</span>
            <p class="kid-bubble" aria-live="polite" hidden></p>
          </div>
          <div class="entrance-offer" aria-live="polite">
            <p class="entrance-hint">
              Tap a friend: they catch the ball and show you their games. Or press Play!
            </p>
          </div>
        </div>
      </section>`},on:{kid(p,h){let f=N.find(k=>k.id===p),m=N.indexOf(f);e.add(p);let x=h.closest(".circle-wrap").querySelector(".entrance-offer");if(x.innerHTML=String(hn(f)),setTimeout(()=>{let k=x.querySelector(".offer-card"),C=k==null?void 0:k.getBoundingClientRect();C&&C.bottom>innerHeight&&k.scrollIntoView({block:"nearest",behavior:me()?"auto":"smooth"})},900),c(h,()=>{Y.note(m+1),h.classList.remove("hello-anim"),h.offsetWidth,h.classList.add("hello-anim","met")}),e.size===N.length){e.clear();let k=h.closest(".ring"),C=k.querySelector(".kid-bubble");C.textContent="Everyone is here! We are all different, and we all play together!",C.hidden=!1,clearTimeout(t),t=setTimeout(()=>C.hidden=!0,5200),setTimeout(()=>{k.isConnected&&(k.classList.add("party"),Y.finish(),d(k,m))},800),setTimeout(()=>k.classList.remove("party"),5200),X("Everyone is here! We are all different, and we all play together!")}else X(`${f.hello} ${f.problem} ${f.offer}`)},play(){Y.right(),location.hash="#/play"},voiceSwitch(p,h){let f=!D().child.voice;Be(),ee(m=>m.child.voice=f),h.classList.toggle("off",!f),h.setAttribute("aria-pressed",String(f)),h.setAttribute("aria-label",f?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"),h.innerHTML=`<span aria-hidden="true">${f?"🔊":"🔇"}</span><span class="wide-only"> ${f?"Voice on":"Voice off"}</span>`,f&&X("Voice on.")},ageBand(p,h){ee(m=>m.child.band=p),Y.right(),h.parentElement.querySelectorAll(".age-btn").forEach(m=>m.setAttribute("aria-pressed",String(m.dataset.arg===p)));let f=De.find(m=>m.id===p);X(`Games for ages ${f.name.replace("–"," to ")}.`)},games(){Y.right(),location.hash="#/games"},withKid(p){Y.right(),location.hash="#/with/"+p},kidGame(p){Y.right(),location.hash="#/with/"+p},grown(){location.hash=D().child.setUp?"#/grown/today":"#/setup"}},mounted(p){let h=p.querySelector(".ring"),f=h==null?void 0:h.querySelector(".ball");if(!f)return;let m=()=>n(f,i(l(h,a)));m(),r=new ResizeObserver(m),r.observe(h)},unmount(){r==null||r.disconnect(),o==null||o.cancel(),clearTimeout(t)}}}var mt=["NCAEP report, 2020","https://ncaep.fpg.unc.edu/wp-content/uploads/EBP-Report-2020.pdf"],ui=["Hume et al., 2021 (NCAEP review)","https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/"],xa=["National Reading Panel","https://www.nichd.nih.gov/publications/pubs/nrp/findings"],ya=["Marulis & Neuman, 2010","https://journals.sagepub.com/doi/10.3102/0034654310377087"],ka=["Building Blocks (What Works Clearinghouse)","https://ies.ed.gov/ncee/WWC/Study/63798"],gi=["Biggs, Carter & Gilson, 2018","https://pubs.asha.org/doi/10.1044/2018_JSLHR-L-17-0132"],$a=["Cortese et al., 2015","https://pmc.ncbi.nlm.nih.gov/articles/PMC4382075"],mi={"know-things":[ya],"know-food":[ya],"know-animals":[ya],"spy-clues":[ya],"in-on-under":[["Overview of teaching position words","https://pmc.ncbi.nlm.nih.gov/articles/PMC6198921"]],"ask-want":[gi],"ask-more":[gi],routines:[mt],letters:[xa],"build-words":[xa],"first-sounds":[xa],"sound-boxes":[xa],"remember-plan":[["Waterman et al., 2017","https://pmc.ncbi.nlm.nih.gov/articles/PMC5529483"],["Gathercole et al., 2019","https://pmc.ncbi.nlm.nih.gov/articles/PMC4232921/"]],"calm-breathe":[["Review of slow breathing","https://pubmed.ncbi.nlm.nih.gov/35704507/"]],"calm-choose":[mt],"count-5":[ka],"count-10":[ka],patterns:[ka],"spot-diff":[$a,["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"]],"star-grid":[["Melby-Lervåg & Hulme, 2013","https://doi.org/10.1037/a0028228"],$a],pairs:[$a,["Cortese et al., 2023 update","https://link.springer.com/10.1038/s41380-023-02000-7"]],feelings:[["Review of emotion recognition training","https://pubmed.ncbi.nlm.nih.gov/34974069"]],"star-hunt":[["Bruhn, McDaniel & Kreigh, 2020","https://journals.sagepub.com/doi/10.3102/0034654319857038"],$a],"pack-bag":[mt,["IRIS Center: self-management","https://iris.peabody.vanderbilt.edu/module/ef2/cresource/q1/p08/"]],"number-track":[["Ramani & Siegler, 2008","https://pubmed.ncbi.nlm.nih.gov/18801120/"],["What Works Clearinghouse review","https://ies.ed.gov/ncee/WWC/Study/73725"]],"social-words":[mt],"move-plan":[["Blank et al., 2019 (international DCD recommendations)","https://onlinelibrary.wiley.com/doi/10.1111/dmcn.14132"],["CO-OP review","https://pmc.ncbi.nlm.nih.gov/articles/PMC9082975"]],"ask-help":[mt,["Tiger, Hanley & Bruzek, 2008","https://pmc.ncbi.nlm.nih.gov/articles/PMC2846575/"]],"story-time":[["National Early Literacy Panel, 2008","https://www.nichd.nih.gov/publications/pubs/Documents/NELPReport09.pdf"],["Mol et al., 2008","https://doi.org/10.1080/10409280701838603"]],"watch-do":[mt,ui],"ten-frame":[ka,["Jordan et al., 2012","https://pmc.ncbi.nlm.nih.gov/articles/PMC4389641"]],"story-retell":[],"feelings-scale":[["Sukhodolsky et al., 2013","https://pubmed.ncbi.nlm.nih.gov/24167175/"],["A later review","https://pmc.ncbi.nlm.nih.gov/articles/PMC8487131"]],"take-turns":[ui]};var Kt=["On their own","Glow","Point","Show"];function bi(e,t,a){if(e.child.help!=="errorless")return 0;let o=e.trials.filter(r=>r.g===t&&r.x===a&&r.ok).slice(-3);return o.length?o.length>=2&&o.slice(-2).every(r=>r.p===0)?0:Math.max(0,o[o.length-1].p-1):2}function wi(e,t,a){var r;if(e.querySelectorAll(".help-glow, .help-show").forEach(i=>i.classList.remove("help-glow","help-show")),(r=e.querySelector(".help-hand"))==null||r.remove(),!a||!t)return;let o=e.querySelector(t);if(o&&(o.classList.add("help-glow"),a>=3&&o.classList.add("help-show"),a>=2)){let i=e.getBoundingClientRect(),n=o.getBoundingClientRect(),l=document.createElement("span");l.className="help-hand",l.setAttribute("aria-hidden","true"),l.textContent="👆",l.style.left=n.left-i.left+n.width/2+"px",l.style.top=n.top-i.top+n.height*.6+"px",e.append(l)}}var xi=["#bfe6fb","#e3d4ff","#c8f2d8","#ffe3b8","#ffd0dc"];function yi(e,t){let a=9+e.int(9),o=4+e.int(84),r=-(e.next()*9).toFixed(2),i=9+e.int(6);return`<button class="bubble" data-act="pop" data-arg="${t}" aria-label="Bubble" style="--size:${a}vmin;left:${o}%;--delay:${r}s;--dur:${i}s;--hue:${xi[t%xi.length]}"><span></span></button>`}var J={bubbles:{id:"bubbles",name:"Bubbles",icon:y.bubbles,intro:"Pop the bubbles!",view(){let e=$(Date.now());return s`<div
        class="reward bubbles ${me()?"still":""}"
        role="group"
        aria-label="Bubbles to pop"
      >
        <p class="pop-count" aria-live="polite"><b>0</b> popped</p>
        ${g(Array.from({length:12},(t,a)=>yi(e,a)).join(""))}
      </div>`},pop(e,t){if(e.classList.contains("popped"))return;e.classList.add("popped"),e.setAttribute("aria-hidden","true"),e.disabled=!0,Y.pop();let a=t.querySelector(".pop-count b");a&&(a.textContent=String(Number(a.textContent)+1)),setTimeout(()=>{if(!e.isConnected)return;let o=$(Date.now()+Number(e.dataset.arg)),r=document.createElement("div");r.innerHTML=yi(o,Number(e.dataset.arg)),e.replaceWith(r.firstChild)},600)}},music:{id:"music",name:"Music circle",icon:y.music,intro:"Tap your friends to make music!",view(){return P={mode:"free",seq:[],pos:0,busy:!1,level:2},s`<div class="reward music" role="group" aria-label="Music circle">
        <div class="music-modes" role="group" aria-label="How to play">
          <button class="soft-btn music-mode on" data-act="musicMode" data-arg="free" aria-pressed="true">
            🎶 Play together
          </button>
          <button class="soft-btn music-mode" data-act="musicMode" data-arg="song" aria-pressed="false">
            👂 Copy the song
          </button>
        </div>
        ${Va()?"":s`<p class="music-off" role="status">
              🔇 Sounds are turned off. A grown-up can turn them on in Settings.
            </p>`}
        <div class="ring small music-ring">
          ${N.map((e,t)=>s`<button
                class="ring-kid"
                style="--i:${t};--c:${e.shirt}"
                data-act="note"
                data-arg="${t}"
                aria-label="${e.name} plays the ${bn[t]}"
              >
                ${g(V(e))}<span class="band-tag" aria-hidden="true">${wn[t]}</span
                ><span class="note-float" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
              </button>`)}
          <div class="ring-centre music-centre" aria-live="polite">
            <span class="music-icon">${g(y.music)}</span>
            <p class="song-status"></p>
            <button class="soft-btn song-again" data-act="songAgain" hidden>▶ Hear it again</button>
          </div>
        </div>
      </div>`},note(e,t){let a=Number(e.dataset.arg);if(!P.busy&&(Si(e,a),!(P.mode!=="song"||!P.seq.length))){if(P.seq[P.pos]!==a){bt(t,"Oops! Listen again."),P.pos=0,setTimeout(()=>wo(t),700);return}if(P.pos++,P.pos<P.seq.length){bt(t,`Your turn: ${P.pos} of ${P.seq.length}`);return}P.busy=!0,bt(t,`You copied the song! ${"⭐".repeat(P.seq.length-1)}`),setTimeout(()=>{Y.finish(),t.querySelectorAll(".music-ring .ring-kid").forEach((o,r)=>setTimeout(()=>Ti(o),r*60))},350),setTimeout(()=>{P.level=Math.min(6,P.level+1),vi(t)},2200)}},mode(e,t){var o;P.mode=e==="song"?"song":"free",t.querySelectorAll(".music-mode").forEach(r=>{let i=r.dataset.arg===P.mode;r.classList.toggle("on",i),r.setAttribute("aria-pressed",String(i))}),(o=t.querySelector(".music-ring"))==null||o.classList.toggle("song-mode",P.mode==="song");let a=t.querySelector(".song-again");if(P.mode==="free"){P.seq=[],P.busy=!1,bt(t,""),a&&(a.hidden=!0);return}P.level=2,vi(t)},replay(e){P.mode==="song"&&!P.busy&&(P.pos=0,wo(e))}},garden:{id:"garden",name:"Flower garden",icon:y.garden,intro:"Plant the seeds and water them!",view(){return we={tool:"",stage:[0,0,0,0,0]},s`<div class="reward garden" role="group" aria-label="Flower garden">
        <p class="garden-status" aria-live="polite">Take the seeds and plant one in each pot.</p>
        <div class="garden-tools">
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="seeds"
            data-drag="seeds"
            aria-pressed="false"
          >
            ${g(un)}<b>Seeds</b>
          </button>
          <button
            class="garden-tool"
            data-act="gardenTool"
            data-arg="water"
            data-drag="water"
            aria-pressed="false"
          >
            ${g(gn)}<b>Water</b>
          </button>
        </div>
        <div class="garden-pots">
          ${[0,1,2,3,4].map(e=>s`<button
                class="garden-pot"
                data-act="pot"
                data-arg="${e}"
                data-drop="pot-${e}"
                aria-label="Pot ${e+1}: empty"
              >
                ${g($i(0,e))}
              </button>`)}
        </div>
      </div>`},tool(e,t){we.tool=we.tool===e?"":e,t.querySelectorAll(".garden-tool").forEach(a=>{let o=a.dataset.arg===we.tool;a.classList.toggle("held",o),a.setAttribute("aria-pressed",String(o))}),Y.tap()},pot(e,t,a=we.tool){var l;let o=t.querySelector(`.garden-pot[data-arg="${e}"]`),r=c=>{let d=t.querySelector(".garden-status");d&&(d.textContent=c)};if(!o)return;let i=we.stage[e];if(i===3)return r("That one is in flower!");if(!a)return r(i?"Take the water can.":"Take the seeds first.");if(a==="seeds"&&i>0)return r("This pot has a seed. It needs water.");if(a==="water"&&i===0)return r("Plant a seed first.");if(we.stage[e]=i+1,o.innerHTML=$i(we.stage[e],e)+(a==="water"?mn:""),o.setAttribute("aria-label",`Pot ${e+1}: ${["empty","a seed","a shoot","a flower"][we.stage[e]]}`),a==="water"?Y.note(e+we.stage[e]*2,"marimba"):Y.tap(),we.stage[e]===3&&Y.right(),!we.stage.filter(c=>c<3).length){r("Your garden is full of flowers! 🦋"),(l=t.querySelector(".garden"))==null||l.classList.add("bloomed"),Y.finish();return}r(we.stage.some(c=>c===0)?a==="seeds"?"Planted! Plant the next one, or water it.":"It’s growing! Water it again.":"Water them until they all flower.")},drop(e,t,a){let o=/^pot-(\d)$/.exec(t||"");o&&(e==="seeds"||e==="water")&&this.pot(Number(o[1]),a,e)}}},ki=["#ef8fb0","#f2c53d","#8a7be0","#ef7d57","#5fb0e8"],we={tool:"",stage:[0,0,0,0,0]},un='<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="14" y="8" width="32" height="44" rx="4" fill="#f6e7c1" stroke="#2e3a3f" stroke-width="3"/><circle cx="30" cy="26" r="8" fill="#ef8fb0"/><circle cx="30" cy="26" r="3" fill="#f2c53d"/><path d="M30 34V44" stroke="#4f9a5a" stroke-width="3"/></svg>',gn='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 24H40V50H14Z" fill="#5fb0e8" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><path d="M40 30L54 18" stroke="#2e3a3f" stroke-width="5" stroke-linecap="round"/><path d="M18 24Q27 8 36 24" fill="none" stroke="#2e3a3f" stroke-width="3"/></svg>',mn='<svg class="garden-water" viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="42" cy="30" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="52" cy="22" rx="3" ry="5" fill="#5fb0e8"/><ellipse cx="60" cy="34" rx="3" ry="5" fill="#5fb0e8"/></svg>';function $i(e,t){return`<svg viewBox="0 0 100 120" aria-hidden="true">${["","",'<path d="M50 74V56" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 64Q38 56 36 62Q42 68 50 66M50 60Q62 52 64 58Q58 64 50 62" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/>',`<path d="M50 74V34" stroke="#4f9a5a" stroke-width="4" stroke-linecap="round"/><path d="M50 62Q36 54 34 60Q40 68 50 64M50 54Q64 46 66 52Q60 60 50 56" fill="#6dbb6d" stroke="#3f7f45" stroke-width="1.5"/><g class="bloom">${[0,72,144,216,288].map(i=>`<ellipse cx="50" cy="20" rx="8" ry="12" fill="${ki[t%ki.length]}" stroke="#2e3a3f" stroke-width="1.5" transform="rotate(${i} 50 32)"/>`).join("")}<circle cx="50" cy="32" r="7" fill="#f2c53d" stroke="#2e3a3f" stroke-width="1.5"/></g>`][e]}<path d="M24 76H76L70 116H30Z" fill="#d9774a" stroke="#2e3a3f" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="72" width="60" height="10" rx="3" fill="#e58a5c" stroke="#2e3a3f" stroke-width="3"/><ellipse cx="50" cy="72" rx="27" ry="5" fill="#6b4a2c" stroke="#2e3a3f" stroke-width="2"/>${e===1?'<ellipse cx="50" cy="68" rx="10" ry="5" fill="#7d5634"/><ellipse cx="46" cy="65" rx="2.4" ry="1.6" fill="#f0dca4"/><ellipse cx="53" cy="66" rx="2.4" ry="1.6" fill="#f0dca4"/>':""}</svg>`}var bn=["piano","drum","bells","guitar","trumpet","saxophone","violin","banjo"],wn=["🎹","🥁","🔔","🎸","🎺","🎷","🎻","🪕"],xn=["piano","drum","bell","guitar","trumpet","sax","violin","banjo"],yn=[2,0,5,3,6,4,1,7],P={mode:"free",seq:[],pos:0,busy:!1,level:2};function Ti(e){e.classList.remove("sing"),e.offsetWidth,e.classList.add("sing")}function Si(e,t){Y.instrument(xn[t],ot[yn[t]]),Ti(e)}function bt(e,t){let a=e.querySelector(".song-status");a&&(a.textContent=t)}function vi(e){let t=$(Date.now()),a=[];for(;a.length<P.level;){let o=t.int(N.length);o!==a.at(-1)&&a.push(o)}P.seq=a,P.pos=0,wo(e)}function wo(e){P.busy=!0;let t=e.querySelector(".song-again");t&&(t.hidden=!0),bt(e,"Listen and watch…");let a=e.querySelectorAll(".music-ring .ring-kid"),o=me()?900:750;P.seq.forEach((r,i)=>setTimeout(()=>{var n;!((n=a[r])!=null&&n.isConnected)||P.mode!=="song"||(a[r].classList.add("lead"),Si(a[r],r),setTimeout(()=>a[r].classList.remove("lead"),o-150))},400+i*o)),setTimeout(()=>{P.mode==="song"&&(P.busy=!1,bt(e,`Your turn! Play the song: ${P.seq.length} notes.`),t&&(t.hidden=!1))},400+P.seq.length*o)}var xo=e=>location.hash=e;function yo(e,t){let a=ge();return t&&a[He(t)]?X(t):X(e)}function wt({tryGoal:e=null,kid:t=null,game:a=null}={}){var zo;let o=D(),r=!e&&t&&N.find(w=>w.id===t)||null,i=e?tr(e):r?Ga(o,a?[a]:r.course.goals):a?Ga(o,[a]):er(o),n=(o.child.rewards||[]).filter(w=>J[w]),l=e||r||a||n.length<2?"task":"choose";if(!e&&n.length&&l==="task"){let w=(zo=[...o.sessions].reverse().find(v=>v.r))==null?void 0:zo.r;i.reward=n[(n.indexOf(w)+1)%n.length]||n[0]}let c=null,d=null,p=!1,h=!1,f=!1,m=!0,x=null,k=()=>i.activities[i.index],C=()=>q(k().goalId),I=()=>ue[C().template],Qe=()=>D().goals.find(w=>w.id===k().goalId)||{id:k().goalId,targets:null,learned:[]};function Ke(){let w=k(),v=C();c=I().make({goal:v,state:D(),entry:Qe(),round:w.done,seed:w.seed,activity:w});let H=bi(D(),v.id,c.target);d={level:H,used:H,wrong:0,wrongId:null,wrongSay:"",done:!1},p=!1}function Xe(){!c||h||yo(I().say(c,d),I().id==="find"&&!c.letter?c.target:null)}function Aa(){l="task",Ke(),j(!0),Xe()}function Ri(w){if(e)return;let v=C();ee(H=>{H.trials.push({t:Date.now(),g:v.id,x:String(c.target??""),ok:w,p:d.used,w:d.wrong})})}let To=null,Oe=()=>!!D().child.voice,ja=()=>D().child.talk==="all",Na=w=>ja()||String(w).trim().split(/\s+/).length<=4,So=["Yes!","Well done!","Great!","You did it!"];function qe(w,v=!1){var Ao;let H=x==null?void 0:x.querySelector(".stage");if(!H||!w)return;let K=H.querySelector(".say-caption"),xe=((Ao=x.querySelector(".say-text"))==null?void 0:Ao.textContent)||"";if(!v&&xe.includes(w.trim())){K==null||K.classList.add("gone");return}K||(K=document.createElement("p"),K.className="say-caption",K.setAttribute("aria-hidden","true"),H.append(K)),K.textContent=w,K.classList.remove("gone"),clearTimeout(To);let F=Oe()?4500:Math.max(6e3,2500+w.length*70);To=setTimeout(()=>K.classList.add("gone"),F)}async function Mo(w){var H,K,xe;if(!w||!d||d.done)return;let v=I();if(w==="say"){j(),Xe();return}if(w==="step"){Y.tap(),d.wrongId=null,j();let F=d.sayNow||((H=v.stepSay)==null?void 0:H.call(v,c,d));d.sayNow=null,F&&(qe(F),Na(F)&&X(F));return}if(w==="miss"){d.wrong++,Y.again(),j();let F=d.sayNow;d.sayNow=null,F&&(qe(F),Na(F)&&X(F));return}if(w==="wrong"){d.wrong++,Y.again(),d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),j();let F=d.wrongSay||"Not that one.";d.wrongSay="",qe(d.level>=3?`${F} ${v.model(c,d)}`:F),ja()?await X(d.level>=3?`${F} ${v.model(c,d)}`:`${F} ${v.say(c,d)}`):d.level>=3&&await X(v.model(c,d));return}if(w==="right"){d.done=!0,d.wrongId=null,p=!0,(K=v.after)==null||K.call(v,c,d,k()),Ri(!0),k().done++,Y.right(),j(),(xe=x==null?void 0:x.querySelector(".stage"))==null||xe.classList.add("cheer");let F=d.sayNow;if(d.sayNow=null,qe(F?`${F} ${v.praise(c)}`:v.praise(c)),ja()?(F&&await X(F),await yo(v.praise(c),ge()[He("well done")]?"well done":null)):(F&&Na(F)&&await X(F),await yo(So[k().done%So.length],ge()[He("well done")]?"well done":null),await ia(me()?600:1400)),await ia(me()?300:700),!me()&&v.linger&&await ia(v.linger(c)),!m)return;Qi()}}function Qi(){let w=k();if(w.done<w.trials){Ke(),j(),Xe();return}if(Y.token(),i.index++,i.index<i.activities.length){l="between",j(!0),X(`Next: ${C().activity}.`),setTimeout(()=>m&&l==="between"&&!h&&Aa(),me()?1200:2200);return}qi()}function qi(){if(e||!i.reward)return Lo();l="reward",j(!0),Y.finish(),X(`All done! Now it’s time for ${J[i.reward].name.toLowerCase()}. ${J[i.reward].intro}`)}function Lo(){l="end",e||ee(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(H=>H.done>=H.trials).length,of:i.activities.length,r:i.reward,...r?{k:r.id}:{}})}),j(!0),Y.finish();let w=D().child.name;X(e?"Finished.":`You did it${w?", "+w:""}! Well done!${r?` Thank you for playing with ${r.name}.`:""}`)}function Di(){let w=i.activities.slice(0,i.index+1);!e&&w.some(v=>v.done)&&ee(v=>{v.sessions.push({t:Date.now(),n:i.activities.filter(H=>H.done>=H.trials).length,of:i.activities.length,r:null,stopped:!0})}),xo(e?"#/grown/library":"#/")}function Ca(){let w=i.activities.map((v,H)=>{let K=q(v.goalId),xe=H<i.index?"done":H===i.index&&l!=="reward"&&l!=="end"?"now":"later";return s`<li
        class="sched ${xe}"
        aria-label="${K.activity}${xe==="done"?", done":xe==="now"?", now":""}"
      >
        <span class="sched-icon">${g(xe==="done"?y.done:ue[K.template].icon)}</span
        ><span class="sched-name">${K.activity}</span>
      </li>`});return i.reward&&w.push(s`<li
          class="sched reward-step ${l==="reward"?"now":"later"}"
          aria-label="Then: ${J[i.reward].name}"
        >
          <span class="sched-icon">${g(J[i.reward].icon)}</span
          ><span class="sched-name">${J[i.reward].name}</span>
        </li>`),s`<ol class="schedule" aria-label="Today’s plan">
      ${w}
    </ol>`}function Vi(){let w=k();return w?s`<div class="tokens" role="img" aria-label="${w.done} of ${w.trials} stars">
      ${Array.from({length:w.trials},(v,H)=>s`<span class="token ${H<w.done?"got":""} ${H===w.done-1&&(d!=null&&d.done)?"new":""}"
            >${g(rt(H<w.done))}</span
          >`)}
    </div>`:""}function Yi(){return s`<section class="play choose-reward scan-zone">
      <h1 tabindex="-1">First we play</h1>
      <ol class="choose-games" aria-label="The games">
        ${i.activities.map(w=>{let v=q(w.goalId);return s`<li>
            <span class="choose-game-icon" aria-hidden="true">${g(ue[v.template].icon)}</span
            >${v.activity}
          </li>`})}
      </ol>
      <p class="lead">Then a treat. Which one?</p>
      <div class="reward-choices small">
        ${n.map(w=>s`<button class="reward-choice" data-act="reward" data-arg="${w}">
              ${g(J[w].icon)}<b>${J[w].name}</b>
            </button>`)}
      </div>
      <button class="soft-btn home-btn" data-act="home">🏠 Home</button>
    </section>`}function Fi(){let w=C();return s`<section class="play between scan-zone">
      ${Ca()}
      <div class="between-card">
        <p>Next</p>
        <span class="between-icon">${g(ue[w.template].icon)}</span>
        <h1 tabindex="-1">${w.activity}</h1>
        <button class="big-btn go" data-act="startNext">Let’s go</button>
      </div>
    </section>`}function Ui(){let w=C(),v=I();return s`<section class="play task scan-zone" data-template="${v.id}">
      <header class="play-top">
        ${r?s`<span class="buddy ${d.done?"cheer":""}" aria-label="Playing with ${r.name}"
              >${g(V(r))}<b>${r.name}</b></span
            >`:""}
        ${e?s`<p class="trying">
              Trying: <b>${w.activity}</b><span class="wide-only"> (not saved to progress)</span>
            </p>`:Ca()}${Vi()}
      </header>
      <h1 class="visually-hidden" tabindex="-1">${w.activity}</h1>
      <p class="say-line" ${Oe()?"":s`aria-live="polite"`}>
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
          ${Oe()?s`<span aria-hidden="true">🔊</span> Say again`:s`<span aria-hidden="true">💬</span> Show again`}
        </button>
        <button
          class="tool voice-switch ${Oe()?"":"off"}"
          data-act="voiceSwitch"
          aria-pressed="${Oe()?"true":"false"}"
          aria-label="${Oe()?"Voice on. Turn it off so a grown-up can read aloud":"Voice off: a grown-up reads. Turn the voice on"}"
        >
          ${Oe()?s`<span aria-hidden="true">🔊</span> Voice on`:s`<span aria-hidden="true">🔇</span> Voice off`}
        </button>
        <button class="tool" data-act="pause"><span aria-hidden="true">☁️</span> Break</button>
        <button class="tool why-btn" data-act="why" aria-label="Why this game? Notes for grown-ups">
          <span aria-hidden="true">📖</span> Why?
        </button>
        <button class="tool stop" data-act="stop"><span aria-hidden="true">🏠</span> Stop</button>
        ${d.level?s`<span class="help-level" aria-live="polite">Help: ${Kt[d.level]}</span>`:""}
      </footer>
      ${h?f?Gi():Zi():""}
    </section>`}function Gi(){let w=C(),v=mi[w.id]||[];return s`<div class="break why" role="dialog" aria-modal="true" aria-labelledby="why-title">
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
          ${v.length?s`<ul class="why-sources">
                ${v.map(([H,K])=>s`<li><a href="${K}" target="_blank" rel="noopener noreferrer">${H}</a></li>`)}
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
    </div>`}function Zi(){return s`<div class="break" role="dialog" aria-modal="true" aria-label="Break">
      <div class="break-card">
        <div class="break-cloud" aria-hidden="true">☁️</div>
        <h2>Break time</h2>
        <p>Rest for as long as you need.</p>
        <button class="big-btn go" data-act="resume" autofocus>Back to play</button>
        <button class="soft-btn" data-act="stop">Stop for today</button>
      </div>
    </div>`}function _i(){return s`<section class="play reward-screen scan-zone">
      ${Ca()}
      <h1 tabindex="-1">${J[i.reward].intro}</h1>
      ${J[i.reward].view()}
      <button class="big-btn go all-done" data-act="allDone">✔ All done</button>
    </section>`}function Ki(){let w=D().child.name,v=i.activities.reduce((H,K)=>H+K.done,0);return s`<section class="play end scan-zone">
      <div class="end-ring" aria-hidden="true">
        ${N.map((H,K)=>s`<span class="end-kid" style="--i:${K}">${g(V(H))}</span>`)}
      </div>
      <h1 tabindex="-1">${e?"Finished":`You did it${w?", "+w:""}!`}</h1>
      <p class="end-stars" role="img" aria-label="${v} stars">
        ${Array.from({length:Math.min(v,12)},()=>g(rt(!0)))}
      </p>
      <div class="end-actions">
        ${e?s`<button class="big-btn go" data-act="library">Back to the library</button>`:s`<button class="big-btn go" data-act="home">🏠 Home</button
              ><button class="soft-btn" data-act="again-session">Play again</button>`}
      </div>
    </section>`}return{get title(){return l==="task"?C().activity:"Play"},render(){return l==="choose"?Yi():l==="between"?Fi():l==="reward"?_i():l==="end"?Ki():(c||Ke(),Ui())},mounted(w){x=w,l==="task"&&d&&!d.done&&wi(w.querySelector(".stage"),I().cue(c,d),d.level)},unmount(){m=!1,Be()},on:new Proxy({reward(w){i.reward=w,Y.tap(),X(`${J[w].name} at the end. Let’s play!`),Aa()},startNext(){Aa()},help(){!d||d.done||(d.level=Math.min(3,d.level+1),d.used=Math.max(d.used,d.level),j(),d.level>=3&&(qe(I().model(c,d)),X(I().model(c,d))))},again(){!Oe()&&c&&qe(I().say(c,d),!0),Xe()},voiceSwitch(){let w=!Oe();ee(v=>v.child.voice=w),Be(),j(),w?Xe():c&&qe("Voice off. A grown-up can read the words aloud.",!0)},pause(){h=!0,f=!1,Be(),j()},why(){h=!0,f=!0,Be(),j()},resume(){h=!1,f=!1,j(),Xe()},stop(){Di()},pop(w,v){J.bubbles.pop(v,x)},note(w,v){J.music.note(v,x)},musicMode(w){J.music.mode(w,x)},songAgain(){J.music.replay(x)},gardenTool(w){J.garden.tool(w,x)},pot(w){J.garden.pot(Number(w),x)},allDone(){Lo()},home(){xo("#/")},library(){xo("#/grown/library")},"again-session"(){ye(wt({kid:t,game:a}))}},{get(w,v){return v in w?w[v]:(H,K)=>{var F;if(l!=="task"||p||h||!c)return;let xe=(F=I().act)==null?void 0:F[v];xe&&Mo(xe.call(I().act,c,d,H,k(),C()))}}}),drop(w,v){var H;if(l==="reward"&&((H=J[i.reward])!=null&&H.drop))return J[i.reward].drop(w,v,x);l!=="task"||p||h||!c||!I().drop||Mo(I().drop(c,d,w,v,k(),C()))}}}var Mi=e=>e.ok&&e.p===0&&e.w===0;function va(e,t){let a=q(t.id),o=e.trials.filter(i=>i.g===t.id);return(a.template==="ask"||a.template==="calm"?[...new Set(o.map(i=>i.x))]:Z(a,t,e.child)).map(i=>{var f;let n=o.filter(m=>m.x===i),l=n.slice(-5),c=l.filter(Mi).length,d=n.slice(-3),p=(f=t.learned)==null?void 0:f.includes(i),h=!p&&d.length===3&&d.every(Mi);return{target:i,tries:n.length,lastFive:l.length,ownOfLastFive:c,lastHelp:n.length?n[n.length-1].p:null,lastTime:n.length?n[n.length-1].t:0,status:p?"learned":h?"ready":n.length?"learning":"new",real:e.real[`${t.id}|${i}`]||0}})}function Li(e,t=14,a=null){let o=[],r=new Date;for(let n=t-1;n>=0;n--){let l=new Date(r.getFullYear(),r.getMonth(),r.getDate()-n);o.push({day:Ya(l.getTime()-l.getTimezoneOffset()*6e4),date:l,levels:[0,0,0,0]})}let i=new Map(o.map(n=>[n.day,n]));for(let n of e.trials){if(a&&n.g!==a)continue;let l=new Date(n.t),c=Ya(l.getTime()-l.getTimezoneOffset()*6e4),d=i.get(c);d&&d.levels[Math.max(0,Math.min(3,n.p|0))]++}return o}function zi(e){let t=[];for(let a of e.goals.filter(o=>o.on&&q(o.id))){let o=q(a.id),i=va(e,a).filter(l=>l.status==="ready");i.length&&o.template!=="calm"&&o.template!=="ask"&&t.push({goal:o,kind:"ready",text:`${i.length} ${i.length===1?"target":"targets"} in “${o.title}” went well on the screen 3 times in a row. Check them in real life before you mark them as learned.`});let n=e.trials.filter(l=>l.g===a.id).slice(-9);n.length>=9&&n.filter(l=>l.p>=2).length>=6&&t.push({goal:o,kind:"hard",text:`“${o.title}” needs a lot of help at the moment. Try fewer targets, the errorless help style, or practise with real objects first.`})}return t}var Ai=[["today","Today"],["child","Child"],["goals","Goals"],["progress","Progress"],["library","Library"],["help","Help"]],Ni=[["touch","Touch or mouse","Taps and drags. Every drag also works as tap, then tap."],["switch","One switch","Choices light up one by one; press Space or Enter (or a switch set to it) to choose."],["dwell","Look or rest to choose","Resting the pointer on a choice for about a second chooses it (eye gaze and head pointers)."],["adult","With my help","The child points or looks; a grown-up taps for them."]],Ci=["#2f8f5b","#8cc56e","#f0b54a","#d9765b"],Ii=["On their own","With a glow","With pointing","Shown the answer"],Ma=e=>e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short"}):"—",ko=(e,t)=>e.goals.find(a=>a.id===t),kn=e=>Ve.find(t=>t.id===e.area);function $n(e){switch(e.template){case"sort":return Object.keys(kt).flatMap((t,a,o)=>o.slice(a+1).map(r=>`${t}|${r}`));case"place":return Object.keys(vt);case"spy":return Object.keys($t);case"build":return Xt;case"calm":return[];case"count":return e.targets;case"pairs":return["2","3","4","6"];case"pattern":return["AB","AAB","ABB","ABC"];case"feel":return Lt;case"catch":return N.map(t=>t.id);case"sequence":return Object.keys(Je);case"follow":return["1","2","3"];case"hunt":return["9","12","16"];case"track":return["5","10"];case"sounds":return Object.keys(je);case"pack":return Object.keys(pt);case"social":return Object.keys(Bt);case"move":return Object.keys(Rt);case"help":return Object.keys(qt);case"story":return Object.keys(Dt);case"model":return Object.keys(Ft);case"tenframe":return["3","4","5","6","7","8","9"];case"retell":return Object.keys(Ut);case"soundbox":return Object.keys(Pe);case"thermo":return Object.keys(Zt);case"turns":return Object.keys(_t);case"find":return e.variant==="letter"?Ae:null;default:return null}}function za(e,t){var a,o,r,i,n,l,c,d,p,h,f;if(e.template==="sort")return t.split("|").map(m=>{var x;return((x=kt[m])==null?void 0:x.name)||m}).join(" / ");if(e.template==="place")return vt[t]||t;if(e.template==="sequence")return((a=Je[t])==null?void 0:a.name)||t;if(e.template==="follow")return`${t} ${t==="1"?"step":"steps"}`;if(e.template==="hunt")return`${t} pictures`;if(e.template==="track")return`track to ${t}`;if(e.template==="sounds")return`${t} (like ${((o=je[t])==null?void 0:o[0])||""})`;if(e.template==="pack")return((r=pt[t])==null?void 0:r.name)||t;if(e.template==="social")return((i=Bt[t])==null?void 0:i.name)||t;if(e.template==="move")return((n=Rt[t])==null?void 0:n.name)||t;if(e.template==="help")return((l=qt[t])==null?void 0:l.name)||t;if(e.template==="story")return((c=Dt[t])==null?void 0:c.title)||t;if(e.template==="model")return((d=Ft[t])==null?void 0:d.name)||t;if(e.template==="tenframe")return`${t} and ${10-t} make 10`;if(e.template==="retell")return((p=Ut[t])==null?void 0:p.title)||t;if(e.template==="soundbox")return`${t} (${(Pe[t]||[]).join("-")})`;if(e.template==="thermo")return((h=Zt[t])==null?void 0:h.text)||t;if(e.template==="turns")return`Build ${((f=_t[t])==null?void 0:f.name)||t}`;if(e.variant==="letter")return`${t} (${Jt[t]})`;if(e.template==="build")return t;if(e.template==="count")return`${t} ${t==="1"?"thing":"things"}`;if(e.template==="pairs")return`${t} pairs`;if(e.template==="pattern")return`${t.split("").join("-")} pattern`;if(e.template==="feel")return t;if(e.template==="catch"){let m=N.find(x=>x.id===t);return e.variant==="clue"?`${(m==null?void 0:m.name)||t} (${ct[t]})`:(m==null?void 0:m.name)||t}return u(t)}var Sa=e=>["find","spy","ask","build"].includes(e.template)&&e.variant!=="letter";function La(e="today"){Ai.some(([o])=>o===e)||(e="today");let t={open:null,query:"",message:"",recording:null,confirmReset:!1,progressGoal:null};return{title:"Grown-ups",render(){let o=D();return s`<section class="grown">
        <header class="grown-top">
          <a class="back-play" href="#/"><span aria-hidden="true">←</span> Back to the circle</a>
          <h1 tabindex="-1">
            Grown-ups${o.child.name?s` · <span class="child-name">${o.child.name}</span>`:""}
          </h1>
        </header>
        <nav class="tabs" aria-label="Grown-ups sections">
          ${Ai.map(([r,i])=>s`<a
                href="#/grown/${r}"
                class="tab ${r===e?"on":""}"
                ${r===e?s`aria-current="page"`:""}
                >${i}</a
              >`)}
        </nav>
        ${vn()} ${t.message?s`<p class="notice ok" role="status">${t.message}</p>`:""}
        <div class="grown-body">${Sn[e](o,t)}</div>
      </section>`},mounted(){t.message=""},on:{...Oi(t),field(o,r){let i=r.dataset.key;ee(n=>{n.child[i]=r.type==="range"||i==="activities"?Number(o):o}),j()},band(o){ee(r=>{r.child.band=o||""}),j()},check(o,r){ee(i=>{i.child[r.dataset.key]=!!o}),j()},progressGoal(o){t.progressGoal=o||null,j()},query(o){t.query=o,j()},importFile(o){let r=o==null?void 0:o[0];r&&r.text().then(i=>{try{Eo(i),t.message="Practice file restored."}catch(n){t.message=n.message||"That file could not be read."}j()})},photo(o,r){let i=o==null?void 0:o[0];i&&Tn(i).then(n=>{Mt(Nt(r.dataset.target),n),t.message="Photo saved on this device.",j()})}}}}function vn(){var t;let e=Po();return e.persistent&&!((t=e.damaged)!=null&&t.length)?"":s`<p class="notice warn" role="status">
    ${e.persistent?"Some saved practice could not be read and was kept aside safely. New practice is saving normally.":"This browser is not saving right now (private mode or blocked storage). Practice works, but it will be forgotten when the page closes. Use Child → Save a copy to keep it."}
  </p>`}function Oi(e){let t=(o,r)=>o.includes(r)?o.filter(i=>i!==r):[...o,r],a=(o,r)=>{let i=o.goals.find(n=>n.id===r);return i||o.goals.push(i={id:r,on:!1,targets:null,learned:[]}),i};return{goalOn(o){ee(r=>{let i=a(r,o);i.on=!i.on}),j()},openTarget(o){e.open=e.open===o?null:o,j()},addTarget(o){let[r,i]=o.split("::");ee(n=>{var p;let l=a(n,r),c=q(r),d=(p=l.targets)!=null&&p.length?l.targets:[...Z(c,null,n.child)];d.includes(i)||d.push(i),l.targets=d}),e.query="",j()},removeTarget(o){let[r,i]=o.split("::");ee(n=>{var p;let l=a(n,r),c=q(r),d=((p=l.targets)!=null&&p.length?l.targets:[...Z(c,null,n.child)]).filter(h=>h!==i);l.targets=d.length?d:null}),e.open=null,j()},resetTargets(o){ee(r=>{a(r,o).targets=null}),j()},learned(o){let[r,i]=o.split("::");ee(n=>{let l=a(n,r);l.learned=t(l.learned||[],i)}),j()},real(o){ee(r=>{r.real[o]?delete r.real[o]:r.real[o]=Date.now()}),j()},removePhoto(o){Mt(Nt(o),null),j()},async rec(o){e.recording=o,j();try{let r=await _o(3);Mt(He(o),r),e.message=`Recorded “${o}”.`}catch{e.message="The microphone is not available. Check the browser’s permission for this page."}e.recording=null,j()},listen(o){X(o,{force:!0})},unrecord(o){Mt(He(o),null),j()},access(o){ee(r=>{r.child.access=o}),j()},helpStyle(o){ee(r=>{r.child.help=o}),j()},reward(o){ee(r=>{let i=t(r.child.rewards,o);r.child.rewards=i.length?i:r.child.rewards}),j()},letter(o){ee(r=>{r.child.taught=Ae.filter(i=>t(r.child.taught,o).includes(i))}),j()},exportFile(){let o=new Blob([Ho()],{type:"application/json"}),r=document.createElement("a");r.href=URL.createObjectURL(o),r.download=`spot-and-match-practice-${new Date().toISOString().slice(0,10)}.json`,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1e3),e.message="A copy of the practice was saved to your downloads. Photos and recordings stay on this device.",j()},askReset(){e.confirmReset=!e.confirmReset,j()},reset(){Oo(),e.confirmReset=!1,e.message="Everything was cleared from this device.",j()},print(){window.print()},tryVoice(){X("Hello. Shall we play together? Can you find the cup?",{force:!0})}}}function Tn(e,t=360){return new Promise((a,o)=>{let r=new Image;r.onload=()=>{let i=document.createElement("canvas"),n=Math.min(r.width,r.height);i.width=i.height=t,i.getContext("2d").drawImage(r,(r.width-n)/2,(r.height-n)/2,n,n,0,0,t,t),URL.revokeObjectURL(r.src),a(i.toDataURL("image/jpeg",.82))},r.onerror=o,r.src=URL.createObjectURL(e)})}var Sn={today(e){let t=Ua(e),a=e.sessions.slice(-1)[0],o=zi(e),r=e.trials.filter(n=>n.g==="calm-choose").slice(-1)[0],i=e.trials.filter(n=>new Date(n.t).toDateString()===new Date().toDateString()).length;return s` <div class="card hero-card">
        <h2>Today’s session</h2>
        <p>
          ${t.length} short ${t.length===1?"activity":"activities"}, then
          ${e.child.rewards.map(n=>{var l;return(l=J[n])==null?void 0:l.name.toLowerCase()}).filter(Boolean).join(" or ")}.
          About ${t.length*2}–${t.length*3} minutes.
        </p>
        <ol class="plan-list">
          ${t.map(n=>{let l=q(n.id);return s`<li>
              <span class="plan-icon">${g(ue[l.template].icon)}</span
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
            ${a?`Last session: ${Ma(a.t)}, ${a.n} of ${a.of} activities${a.stopped?" (stopped early, which is fine)":""}.`:""}
          </p>
          ${r?s`<p class="calm-note">
                ${b(r.x)} Last calm choice: <b>${u(r.x)}</b> (${Ma(r.t)}).
                Offer it for real when feelings are big.
              </p>`:""}
          <a href="#/grown/progress">See progress →</a>
        </div>
        <div class="card">
          <h2>Carry it into the day</h2>
          <ul class="away">
            ${t.map(n=>s`<li><b>${q(n.id).activity}:</b> ${q(n.id).away}</li>`)}
          </ul>
        </div>
      </div>
      ${o.length?s`<div class="card">
            <h2>Worth a look</h2>
            <ul class="tips">
              ${o.map(n=>s`<li class="tip-${n.kind}">${n.text}</li>`)}
            </ul>
          </div>`:""}`},child(e,t){let a=e.child,o=ge(),r=["well done","try again","lets play"];return s` <div class="card">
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
          ${[["","Follow the age",a.age?`Now: ${ze(a).replace("-","–")}`:"Without an age: 3–5"],...De.map(i=>[i.id,i.name,i.about])].map(([i,n,l])=>s`<button
                class="option ${(a.band||"")===i?"on":""}"
                data-act="band"
                data-arg="${i}"
                aria-pressed="${String((a.band||"")===i)}"
              >
                <b>${n}</b><small>${l}</small>
              </button>`)}
        </div>
      </div>
      <div class="card">
        <h2>How your child uses the screen</h2>
        <div class="options">
          ${Ni.map(([i,n,l])=>s`<button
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
          ${Object.values(J).map(i=>s`<button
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
        ${Mn(a)}
        <button class="soft-btn" data-act="tryVoice">🔊 Try the voice</button>
        ${Zo()?"":s`<p class="small">This browser has no built-in voice. Your own recordings still play.</p>`}
        <h3>Your own voice</h3>
        <p class="small">
          Record these in your voice; they are used instead of the computer voice. Words for each target can
          be recorded in Goals.
        </p>
        <ul class="rec-list">
          ${r.map(i=>Pi(i,o,t))}
        </ul>
      </div>
      <div class="card">
        <h2>Letters taught so far</h2>
        <p class="small">
          Letter and word games only use these letters. Add a letter when it has been taught away from the
          screen.
        </p>
        <div class="chips letters">
          ${Ae.map(i=>s`<button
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
      ${Ve.map(a=>{let o=ve.filter(r=>r.area===a.id);return s`<section class="area" style="--area:${a.colour}">
          <h2 class="area-name">${a.name}</h2>
          ${o.map(r=>Ln(e,t,r))}
        </section>`})}`},progress(e,t){let a=t.progressGoal,o=Li(e,14,a),r=e.goals.filter(i=>q(i.id)&&e.trials.some(n=>n.g===i.id));return s` <div class="card">
        <h2>The last two weeks</h2>
        <label class="field inline"
          >Show
          <select id="f-pg" data-change="progressGoal">
            <option value="">all goals</option>
            ${ve.map(i=>s`<option value="${i.id}" ${a===i.id?"selected":""}>${i.title}</option>`)}
          </select></label
        >
        ${jn(o)}
        <p class="legend">
          ${Ii.map((i,n)=>s`<span><i style="background:${Ci[n]}"></i>${i}</span>`)}
        </p>
        <p class="small honest">
          These numbers show what happened on the screen. Only you can tell whether your child uses a word or
          skill in everyday life, so “learned” is always your decision.
        </p>
        <button class="soft-btn" data-act="print">🖨 Print or save as PDF</button>
      </div>
      ${r.length?r.map(i=>Nn(e,i)):s`<div class="card">
            <p>No practice yet. Start a session from <a href="#/grown/today">Today</a>.</p>
          </div>`}`},library(e){return s` <p class="intro">
        Every activity uses the same help button, the same stars and the same treat at the end. Try one with
        your child (trying does not change progress), or add it to the plan.
      </p>
      ${Ve.map(t=>s`<section class="area" style="--area:${t.colour}">
            <h2 class="area-name">${t.name}</h2>
            <div class="lib-grid">
              ${ve.filter(a=>a.area===t.id).map(a=>{var r;let o=(r=ko(e,a.id))==null?void 0:r.on;return s`<article class="lib-card">
                  <span class="lib-icon">${g(ue[a.template].icon)}</span>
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
        ${Kt.map((e,t)=>s`<b>${t}. ${e}</b>${t<3?" → ":""}`)}. With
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
    </div>`}};function Mn(e){let t=Da();if(!t.length)return"";let a=Go();return s`<label class="field"
      >Voice
      <select id="f-voice-name" data-change="field" data-key="voiceName">
        <option value="" ${e.voiceName?"":"selected"}>
          Calm woman’s voice (automatic${a?": "+a:""})
        </option>
        ${t.map(o=>s`<option value="${o.name}" ${e.voiceName===o.name?"selected":""}>
              ${o.name} (${o.lang})
            </option>`)}
      </select></label
    >
    <p class="small">
      The voices come from this device. The most natural ones are often called “Natural”, “Enhanced” or
      “Premium”; on iPhone and iPad more can be downloaded in Settings → Accessibility → Spoken Content →
      Voices. For the warmest sound, record your own voice below.
    </p>`}var Ta,ji;try{(ji=(Ta=globalThis.speechSynthesis)==null?void 0:Ta.addEventListener)==null||ji.call(Ta,"voiceschanged",()=>{location.hash.startsWith("#/grown/child")&&j()})}catch{}function Pi(e,t,a){let o=!!t[He(e)],r=e==="lets play"?"Let’s play":e[0].toUpperCase()+e.slice(1);return s`<li class="rec-row">
    <span>“${r}”</span> ${a.recording===e?s`<span class="recording" role="status">● Recording… speak now</span>`:s`<button class="soft-btn" data-act="rec" data-arg="${e}">
          🎙 ${o?"Record again":"Record"}
        </button>`}
    ${o?s`<button class="soft-btn" data-act="listen" data-arg="${e}">▶ Play</button
          ><button
            class="soft-btn danger"
            data-act="unrecord"
            data-arg="${e}"
            aria-label="Delete the recording of ${r}"
          >
            ✕
          </button>`:""}
  </li>`}function Ln(e,t,a){var p,h;let o=ko(e,a.id)||{id:a.id,on:!1,targets:null,learned:[]},r=!!((p=o.targets)!=null&&p.length),i=Z(a,o,e.child),n=new Map(va(e,o).map(f=>[f.target,f])),l=$n(a),c=ge(),d=(h=t.open)!=null&&h.startsWith(a.id+"::")?t.open.split("::")[1]:null;return s`<article class="goal ${o.on?"on":""}">
    <header class="goal-head">
      <span class="goal-icon">${g(ue[a.template].icon)}</span>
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
      ${a.evidence?s`<p class="evidence"><b>What the research says:</b> ${a.evidence}</p>`:""}
    </details>
    ${a.template==="calm"?"":a.variant==="letter"&&!r?s`<p class="small">
            Uses the letters taught so far (Child settings): ${e.child.taught.join(" ")}.
          </p>`:s`<div class="targets">
            <p class="label">
              Targets
              ${r?s`<button class="link" data-act="resetTargets" data-arg="${a.id}">
                    use the defaults
                  </button>`:s`<span class="small">(defaults)</span>`}
            </p>
            <div class="chips">
              ${i.map(f=>{var k;let m=n.get(f),x=(k=o.learned)==null?void 0:k.includes(f);return s`<button
                  class="chip target ${x?"learned":""} ${(m==null?void 0:m.status)==="ready"?"ready":""} ${d===f?"open":""}"
                  data-act="openTarget"
                  data-arg="${a.id}::${f}"
                  aria-expanded="${String(d===f)}"
                >
                  ${x?"★ ":""}${za(a,f)}${Ct(f)&&Sa(a)?" 📷":""}${c[He(f)]?" 🎙":""}
                </button>`})}
            </div>
            ${d?zn(e,t,a,o,d,n.get(d)):""}
            ${An(t,a,i,l)}
          </div>`}
  </article>`}function zn(e,t,a,o,r,i){var d;let n=(d=o.learned)==null?void 0:d.includes(r),l=`${a.id}::${r}`,c=ge();return s`<div class="target-panel">
    ${Sa(a)&&Fa(r)?s`<div class="tp-pics">${b(r)}${Ct(r)?b(r,{photo:!0}):""}</div>`:""}
    <div class="tp-body">
      <h4>${za(a,r)}</h4>
      <p class="small">
        ${i!=null&&i.tries?`${i.tries} turns. On their own in ${i.ownOfLastFive} of the last ${i.lastFive}. Last: ${Ma(i.lastTime)}.`:"Not practised yet."}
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
        ${Sa(a)&&Fa(r)?s`<label class="soft-btn file-btn"
                >📷 ${Ct(r)?"New photo":"Add a photo"}<input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  data-change="photo"
                  data-target="${r}"
                  class="visually-hidden"
              /></label>
              ${Ct(r)?s`<button class="soft-btn danger" data-act="removePhoto" data-arg="${r}">
                    Remove photo
                  </button>`:""}`:""}
        ${Sa(a)?Pi(r,c,t):""}
        <button class="soft-btn danger" data-act="removeTarget" data-arg="${l}">
          Remove from the list
        </button>
      </div>
    </div>
  </div>`}function An(e,t,a,o){if(o){let i=o.filter(n=>!a.includes(n));return i.length?s`<details class="add">
      <summary>+ Add targets</summary>
      <div class="chips">
        ${i.map(n=>s`<button class="chip add-chip" data-act="addTarget" data-arg="${t.id}::${n}">
              + ${za(t,n)}
            </button>`)}
      </div>
    </details>`:""}let r=e.query&&e.open===`search:${t.id}`?Jo(e.query,18).filter(i=>!a.includes(i)):[];return s`<details class="add" ${e.open===`search:${t.id}`?"open":""}>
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
      ${r.map(i=>s`<button class="pick" data-act="addTarget" data-arg="${t.id}::${i}">
            ${b(i)}<span>${u(i)}</span>
          </button>`)}
    </div>
    ${e.query&&!r.length?s`<p class="small">No pictures found for “${e.query}”.</p>`:""}
  </details>`}function jn(e){let r=Math.max(4,...e.map(d=>d.levels.reduce((p,h)=>p+h,0))),i=(640-28*2)/e.length,n=e.map((d,p)=>{let h=172,f=28+p*i+i*.18,m=d.levels.map((k,C)=>{if(!k)return"";let I=k/r*(200-28*2);return h-=I,`<rect x="${f.toFixed(1)}" y="${h.toFixed(1)}" width="${(i*.64).toFixed(1)}" height="${I.toFixed(1)}" fill="${Ci[C]}"><title>${d.date.toLocaleDateString()}: ${k} ${Ii[C].toLowerCase()}</title></rect>`}).join(""),x=p%2===0||e.length<10?`<text x="${(f+i*.32).toFixed(1)}" y="192" text-anchor="middle">${d.date.getDate()}</text>`:"";return m+x}).join(""),l=e.reduce((d,p)=>d+p.levels.reduce((h,f)=>h+f,0),0),c=e.reduce((d,p)=>d+p.levels[0],0);return s`<figure class="chart">
    <svg viewBox="0 0 ${640} ${200}" role="img" aria-label="${l} turns in two weeks, ${c} on their own">
      <path d="M${28} ${172}H${612}" stroke="currentColor" opacity=".3" />
      <text x="${22}" y="${32}" text-anchor="end">${r}</text>
      ${g(n)}
    </svg>
    <figcaption>
      ${l?`${l} turns in the last two weeks; ${c} on their own.`:"No turns in the last two weeks yet."}
    </figcaption>
  </figure>`}function Nn(e,t){let a=q(t.id),o=va(e,t).filter(i=>i.tries),r={new:"New",learning:"Practising",ready:"Check in real life",learned:"★ Learned"};return s`<div class="card progress-goal" style="--area:${kn(a).colour}">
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
          ${o.map(i=>s`<tr>
                <th scope="row">${za(a,i.target)}</th>
                <td>${i.tries}</td>
                <td>
                  <span class="meter" aria-hidden="true"
                    ><i style="width:${i.ownOfLastFive/Math.max(1,i.lastFive)*100}%"></i
                  ></span>
                  ${i.ownOfLastFive} of ${i.lastFive}
                </td>
                <td>${i.lastHelp===null?"—":Kt[i.lastHelp]}</td>
                <td class="status-${i.status}">
                  ${a.template==="ask"||a.template==="calm"?"Chosen":r[i.status]}
                </td>
                <td>
                  <label class="check small"
                    ><input
                      type="checkbox"
                      data-act="real"
                      data-arg="${t.id}|${i.target}"
                      ${i.real?"checked":""}
                    />
                    ${i.real?Ma(i.real):"Not yet"}</label
                  >
                </td>
              </tr>`)}
        </tbody>
      </table>
    </div>
    ${a.template==="ask"?s`<p class="small">
          Any request is right in Ask Teddy, so this shows what your child chose to ask for.
        </p>`:""}
  </div>`}function Hi(){let e=0,t=["About your child","How they play","What to practise","The treat"];return{title:"Set up",render(){let o=D(),r=o.child,i=[()=>s`<p>This helps the app talk to your child. It stays on this device.</p>
            <div class="fields">
              <label class="field"
                >Your child’s name (optional)<input
                  id="s-name"
                  data-change="field"
                  data-key="name"
                  value="${r.name}"
                  maxlength="30"
                  autocomplete="off"
              /></label>
              <label class="field"
                >Age (optional)<input
                  id="s-age"
                  data-change="field"
                  data-key="age"
                  value="${r.age}"
                  maxlength="10"
                  inputmode="numeric"
                  autocomplete="off"
              /></label>
            </div>`,()=>s`<div class="options">
              ${Ni.map(([n,l,c])=>s`<button
                    class="option ${r.access===n?"on":""}"
                    data-act="access"
                    data-arg="${n}"
                    aria-pressed="${String(r.access===n)}"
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
                ${r.voice?"checked":""}
              />
              Speak the instructions out loud</label
            >
            <label class="check"
              ><input
                type="checkbox"
                id="s-calm"
                data-change="check"
                data-key="calm"
                ${r.calm?"checked":""}
              />
              Calm mode: fewer choices, plainer screen</label
            >`,()=>s`<p>
              Pick two to four to start. You can change these any time in Goals, and a therapist or teacher
              can help you choose.
            </p>
            ${Ve.map(n=>s`<fieldset class="area-pick" style="--area:${n.colour}">
                  <legend>${n.name}</legend>
                  ${ve.filter(l=>l.area===n.id).map(l=>{var d;let c=!!((d=ko(o,l.id))!=null&&d.on);return s`<button
                      class="pick-goal ${c?"on":""}"
                      data-act="goalOn"
                      data-arg="${l.id}"
                      aria-pressed="${String(!!c)}"
                    >
                      <span class="pg-icon">${g(ue[l.template].icon)}</span
                      ><span><b>${l.title}</b><small>${l.activity}</small></span>
                    </button>`})}
                </fieldset>`)}`,()=>s`<p>At the end of each session your child chooses a treat. Pick the ones to offer.</p>
            <div class="reward-choices">
              ${Object.values(J).map(n=>s`<button
                    class="reward-choice ${r.rewards.includes(n.id)?"on":""}"
                    data-act="reward"
                    data-arg="${n.id}"
                    aria-pressed="${String(!!r.rewards.includes(n.id))}"
                  >
                    ${g(n.icon)}<b>${n.name}</b>
                  </button>`)}
            </div>
            <label class="field"
              >Activities before the treat
              <select id="s-acts" data-change="field" data-key="activities">
                ${[1,2,3,4,5].map(n=>s`<option value="${n}" ${r.activities===n?"selected":""}>${n}</option>`)}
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
      </section>`},on:{...Oi({}),field:La().on.field,check:La().on.check,next(){e++,j(!0)},back(){e--,j(!0)},finish(){ee(o=>{o.child.setUp=!0,o.goals.some(r=>r.on)||o.goals.forEach(r=>r.on=!0)}),location.hash="#/grown/today"}}}}function Ei(e){let t=$(Date.now()),a=4+t.int(6),o=3+t.int(6),r=a+o,i=t.shuffle([r,r+2,r-3]),n=document.createElement("div");n.className="gate",n.innerHTML=String(s`<div class="gate-card" role="dialog" aria-modal="true" aria-labelledby="gate-q">
      <h2 id="gate-q">For grown-ups: what is ${a} + ${o}?</h2>
      <div class="gate-answers">
        ${i.map(p=>s`<button class="gate-answer" data-n="${p}">${p}</button>`)}
      </div>
      <button class="soft-btn gate-cancel">Cancel</button>
    </div>`);let l=document.activeElement,c=()=>{var p;n.remove(),document.removeEventListener("keydown",d,!0),(p=l==null?void 0:l.focus)==null||p.call(l)},d=p=>p.key==="Escape"&&c();n.addEventListener("click",p=>{let h=p.target.closest("button");if(!h&&p.target===n)return c();if(h){if(h.classList.contains("gate-cancel"))return c();Number(h.dataset.n)===r?(c(),e()):(h.classList.add("nope"),h.disabled=!0)}}),document.addEventListener("keydown",d,!0),document.body.append(n),n.querySelector(".gate-answer").focus()}var Bi={"know-things":"Things at home","know-food":"Food","count-5":"Up to 5","count-10":"Up to 10","catch-names":"Names","catch-clues":"Clues"};function Cn(e=D()){return ve.filter(t=>Z(t,e.goals.find(a=>a.id===t.id),e.child).length>0)}function Wi(){return{title:"All games",render(){let e=Cn();return s`<section class="games scan-zone">
        <header class="games-top">
          <button class="soft-btn" data-act="home">🏠 Home</button>
          <h1 tabindex="-1">Choose a game</h1>
        </header>
        <div class="games-grid">
          ${Ve.flatMap(t=>e.filter(a=>a.area===t.id).map(a=>s`<button
                    class="game-card"
                    style="--area:${t.colour}"
                    data-act="game"
                    data-arg="${a.id}"
                  >
                    <span class="game-icon" aria-hidden="true">${g(ue[a.template].icon)}</span>
                    <b>${a.activity}</b>${Bi[a.id]?s`<small>${Bi[a.id]}</small>`:""}
                  </button>`))}
        </div>
      </section>`},on:{game(e){Y.right(),location.hash="#/game/"+e},home(){location.hash="#/"}},mounted(){X("Choose a game.")}}}function In(){let{search:e,hash:t}=location;return t&&t!=="#"&&!t.startsWith("#/")||/[?&](library|course|studio|reading)\b/.test(e)?(location.replace("classic.html"+e+t),!0):!1}var $o=!1;function vo(){if(In())return;let[,e="",t="",a=""]=(location.hash||"#/").split("/"),o=D().child;if((e==="grown"||e==="setup"||e==="try")&&o.lock&&!$o){ye(bo()),history.replaceState(null,"","#/"),Ei(()=>{history.replaceState(null,"",location.pathname+location.search+"#/"+[e,t].filter(Boolean).join("/")),$o=!0,vo()});return}if(e==="play")return ye(wt());if(e==="with"&&N.some(i=>i.id===t))return ye(wt({kid:t,game:q(a)?a:null}));if(e==="try"&&q(t))return ye(wt({tryGoal:t}));if(e==="games")return ye(Wi());if(e==="game"&&q(t))return ye(wt({game:t}));if(e==="grown")return $o=!0,ye(La(t||"today"));if(e==="setup")return ye(Hi());ye(bo())}document.documentElement.dataset.access=D().child.access;Bo(document.getElementById("root"));addEventListener("hashchange",vo);vo();"serviceWorker"in navigator&&(!navigator.webdriver||/[?&]sw=on\b/.test(location.search))&&/^https?:$/.test(location.protocol)&&addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
