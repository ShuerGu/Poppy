// STORY DATA: edit text, thoughts and choices here.
// All positions are % of the picture: x = from left, y = from top, w = width, h = height.
//
// text / aside : main narration (a paper label on the picture) and an optional italic line
// textPos      : where the narration sits {x, y, w}. Pick an empty part of the picture.
// hotspots     : objects in the picture the player can tap. Each shows a thought label at `at`.
// require      : how many hotspots must be tapped before "Next" appears (default 0 = optional)
// choices      : if present, they replace the Next button. flame = +1/-1, set = remember an answer
// image        : file in /images (a plain wall colour shows if missing); sound: file in /sounds

const STORY = {
  start: "wake",
  scenes: {
    wake: {
      progress: 0,
      image: "room.png",
      sound: "alarm.mp3",
      text: "Buzz, buzz, buzz. You reach over to shut the alarm off and open your eyes, staring up at the ceiling for a second.",
      textPos: { x: 3, y: 4, w: 44 },
      require: 3,
      // DRAFT thoughts below are placeholders. Replace them with Poppy's real voice.
      hotspots: [
        { name: "painting", x: 56.5, y: 20, w: 10.5, h: 19, at: { x: 50, y: 42 }, text: "Aqua Valley. Finally, I'm coming!" },
        { name: "laptop",   x: 80,   y: 41, w: 15.5, h: 26, at: { x: 62, y: 32 }, text: "I've read the interview email three times last night. I got this." },
        { name: "paper",    x: 70.5, y: 54, w: 9.5, h: 17, at: { x: 52, y: 32 }, text: "Don't forget to bring my résumé. Maybe bring two, just in case." },
        { name: "bed",      x: 0,    y: 50, w: 48, h: 50, at: { x: 3, y: 30 },  text: "Today’s the day." }
      ],
      next: "mom"
    },
    mom: {
      image: "room.png",
      text: "“Poppy? Poprynxa? Honey, are you up? Breakfast is ready. You don’t want to be late today!” Your mom’s voice comes from downstairs.",
      textPos: { x: 3, y: 4, w: 44 },
      choices: [{ label: "“I’m up, Mom. Just getting ready.”", next: "outfit" }]
    },
    outfit: {
      image: "room.png",
      text: "You make your way to the closet, trying to figure out a proper outfit for today.",
      textPos: { x: 3, y: 4, w: 44 },
      choices: [
        { label: "White Shirt", next: "stairs", set: { outfit: "A" } },
        { label: "Blue Shirt", next: "stairs", set: { outfit: "B" } },
        { label: "Red Shirt", next: "stairs", set: { outfit: "C" } }
      ]
    },

    stairs: {
      image: "stairs.png",
      text: "“There’s my pretty girl. Are you ready for your big day? I made a traditional breakfast for a day like this.” Mum smiles as you come downstairs.",
      textPos: { x: 3, y: 52, w: 29 },
      next: "breakfast"
    },
    breakfast: {
      image: "food.png",
      text: "On the table, there’s bark salad with fresh balls of grass.",
      textPos: { x: 3, y: 4, w: 44 },
      require: 1,
      hotspots: [
        { name: "food", x: 62.8, y: 39.4, w: 19.6, h: 23.9, at: { x: 28, y: 50 }, text: "In the fire language, their name sounds like landing your dream job easily." }
      ],
      next: "eat"
    },

    eat: {
    textPos: { x: 3, y: 4, w: 44 },
      image: "food.png",
      choices: [
        { label: "“Thanks, Mum… I’m not really feeling up to eating right now.”", next: "leaving", set: { eat: "No" }},
        { label: "“I don’t know, Mum… maybe I’ll just take one grass ball.”", next: "leaving", set: { eat: "No" } },
        { label: "“Aww. Thank you, Mum. This is perfect.”", next: "leaving", set: { eat: "Yes" }}
      ],
    },

    leaving: {
      image: "goodbye.png",
      text: "You head out and turn around, seeing your parents standing by the door, waving you goodbye. ",
      textPos: { x: 3, y: 52, w: 29 },
      next: "mumanddad"
    },
    
    mumanddad: {
        image: "goodbye.png",
        text: "“Be careful, sweetie. You’ve got this. We love you.” Dad looks like he's about to cry as you leave, and Mum pats his shoulder, comforting him.",
        textPos: { x: 60, y: 32, w: 29 },
        next: "onyourown"
    },
    onyourown: {
        image: "firedale1.png",
        text: "You turn back for a moment, a strange sadness rising in your chest.",
        textPos: { x: 5, y: 15, w: 50 },
        choices:[{label: "You are on your own", next: "onyourway"}] 
    },

    onyourway: {
        image: "firedale.png",
        text: "On your way to the train station, you run into a few neighbors and friends.",
        require: 3,
        textPos: { x: 5, y: 2, w: 50 },
        hotspots: [
            { name: "neighbor 1", x: 3.8,  y: 20,   w: 31,   h: 18,  at: { x: 3.8, y: 20 }, text: "“Poprynxa! Haven’t seen you in a while. You good?”" },
            { name: "neighbor 2", x: 62.8, y: 34.5, w: 34,   h: 30.5, at: { x: 62.8, y: 40 }, text: "“Poppy? Hi! Is today the big day? How are you feeling?”" },
            { name: "neighbor 3", x: 16.5, y: 62,   w: 22.5, h: 30,  at: { x: 16.5, y: 62 }, text: "“Moving to the other side, huh? That’s impressive. Well, good luck!”" }
        ],
        //choices: [{ label: "Everyone is pretty nice, until...", next: "argument" }]
        next: "ontimetrain"
    },
    
    ontimetrain: {
        image:"ontimetrain.png",
        text: "When you get to the station, you are right on time. The train is pulling into the station. ",
        textPos: { x: 5, y: 40, w: 50 },
        //require: 0,
        //hotspots: [
            //{ name: "train", x: 55,  y: 50,   w: 31,   h: 18,  at: { x: 60, y: 70 }, text: "See? That's a good sign." },
        //],
        choices: [{ label: "You step onto the train.", next: "seat" }]
    },

    seat: {
        image:"seatingchart.png",
        text: "The moment you step into the carriage, you notice there are only a few people inside, and none of them are fire people. Some of them look up as you walk in. " , 
        aside: "You look away uncomfortably and...",
        textPos: { x: 5, y: 60, w: 50 }, 
        next: "chooseseat"
    },
    
    chooseseat: {
        image:"seatingchart.png",
        choices: [
        { label: "take a seat in the corner, a little farther from the others.", next: "window", set: { close: "No" }  },
        { label: "take a seat behind one air person, closer to the crowd.", next: "window", set: { close: "Yes" } }
        ]
    },

    window: {
        image:"window.png",
        text: "As the train moves, you look out the window. It leaves Firedale behind and slowly enters the merged city, 'the other side'. ",
        aside: "Watching water people, earth people, and air people living together, seeing the city they’ve built, you start to calm down. It finally feels real. You’re actually here. It’s... even more beautiful than you remembered.",
        aside: "And you can’t wait for the opportunity to add your own color to the city and bring a little spark to it.",
        textPos: { x: 5, y: 60, w: 50 }, 
        next: "crowd"
    },

    crowd: {
        image: (a) => a.close === "Yes" ? "closer.png" : "corner.png",
        text: "The train slowly fills up. Crowded, shoulder to shoulder. Except around you. It’s like there’s an unspoken rule that no one should sit next to you.",
        textPos: { x: 50, y: 10, w: 45 },
        require: 1,
        hotspots: (a) => a.close === "Yes"
    ? [{ name: "Poppy", x: 23.5, y: 23, w: 8, h: 14, at: { x: 14, y: 4 }, text: "This is really weird. Please stop. Please look away." }]
    : [{ name: "Poppy", x: 11.5, y: 24, w: 7, h: 13, at: { x: 3, y: 4 },  text: "This is really weird. Please stop. Please look away." }],
        next: "platform"
    },

    platform: {
        image: "platform.png",
        text: "Just before you can’t take it anymore, the train finally reaches your stop—Aqua Valley. You step out quickly, careful not to burn anyone.",
        aside: "Whew… that wasn’t easy. I need to get used to that.",
        textPos: { x: 20, y: 50, w: 60 },
        next: "cityscape"
    },

    cityscape: {
        image: "trainhall.png",   // use the file name of your picture
        text: "As you walk out of the train station, the semi-open platform reveals the beautiful cityscape right in front of you. You can’t take your eyes off it. Without realizing it, a small smile appears on your face.",
        textPos: { x: 3, y: 4, w: 40 },
        next: "rain"
    },

    rain: {
        image: "trainhall.png",   // same picture, or a rainy version if you have one
        sound: "rain.mp3",
        text: "A drop hits you. “Ouch! What was that?” You look up, and suddenly the rain starts pouring down. You rush under a nearby roof, but you’re still slightly 'dimmed' from the rain. ",
        textPos: { x: 50, y: 40, w: 40 },
        next: "hide"              // the scene that comes after
    },

    hide: {
        image: "bathroom.png",
        text: "You duck into the bathroom to dry off. After finally getting yourself together, you pull your umbrella out of your purse.",
        textPos: { x: 5, y: 5, w: 30 },
        require: 1,
        hotspots: [
        { name: "selfblame", x: 40, y: 0, w: 20, h: 20, at: { x:55, y: 30 }, text: "Come on, Poppy. Be smart. You’re not at home anymore. You should’ve seen that coming."}
      ],
        choices: [ {label:"Head out again", next: "street"}]
    },

    street: {
        image: "street.png",
        ambient: "city.mp3",
        text: "As you walk outside, the rain slowly stops. After you put away your umbrella, rows of modern high-rises come into view, getting taller and more crowded. ",
        textPos: { x: 5, y: 5, w: 30 },
        next: "busy"
    },

    busy: {
        image: "crowd.png",
        text: "The streets are much busier here. People rush past you, heading to work. And you even spot a few fire people.",
        textPos: { x: 40, y: 70, w: 40 },
        require: 1,
        hotspots: [
            {name: "excited1", x: 25, y: 60, w: 10, h: 10, at: { x: 15, y: 45 }, text: "There we go. Fire people!"},
            {name: "excited2", x: 75, y: 20, w: 10, h: 10, at: { x: 65, y: 5 }, text: "There we go. Fire people!"}
        ],
        next: "coffeeshop"
    },

    coffeeshop: {
        ambient: null,
        image: "coffeeshop.png",
        text: "As you keep walking, you pass by a small coffee shop. The sign says: Best Fusion Coffee.",
        textPos: {x: 5, y: 70, w: 40},
        require: 1,
        hotspots: [
            {name: "coffeeshop", x: 25, y: 15, w: 70, h: 50, at: { x: 60, y: 45 }, text: "Ooh, this looks good. I could use something to freshen up."},
        ],
       choices: [ {label:"Let's see what they have to offer!", next: "inside"}]
    }, 

    inside: {
        image: "inside.png",
        ambient: "coffee.mp3",
        text: "You pull open the door. The moment you step inside, the noise hits you first.",
        textPos: {x: 5, y: 5, w: 40},
        next: "careful"
    },

    careful: {
        image: "careful.png",
        text: "You carefully squeeze past a few customers who are apparently in a hurry, not noticing someone coming quickly from the other side. You nearly knock the coffee out of his hand.",
        textPos: {x: 5, y: 5, w: 30},
        require: 1,
        hotspots: [
            {name: "angry", x: 55, y: 35, w: 20, h: 50, at: { x: 60, y: 20 }, text: "“Careful, fire!”"},
        ],
        next: "line"
    },

    line: {
        image: "careful.png",
        text: "“So sorry!” I'm so clumsy... but does he really have to get so angry? Ugh, let's just get in line before anything else happens.",
        textPos: {x: 15, y: 65, w: 40},
        next: "menu"
    },

    menu: {
        image: "menu.png",
        text: "You look up at the menu.",
        textPos: {x: 2, y: 80, w: 30},
        require: 1,
        hotspots: [
            {name: "confused", x: 20, y: 5, w: 60, h: 70, at: { x: 70, y: 40 }, text: "Kafi… Kafi Kafi… Kafi X… What are these?"},
        ],
        choices: [ {label:"“Hey—it’s your turn.”", next: "yourturn"}]
    },

    yourturn: {
        image: "yourturn.png",
        text: "You look over. The barista is already waiting. “Hi… um, what’s Kafi?” you ask.",
        textPos: {x: 5, y: 35, w: 40},
        require: 1,
        hotspots: [
            {name: "answer", x: 50, y: 30, w: 20, h: 30, at: { x: 70, y: 50 }, text: "Black coffee."},
        ],
        next: "randompick"
    },

    randompick: {
        image: "yourturn.png",
        text: "His cold attitude makes you stop asking anything else. So you just pick something randomly. “Yeah… I’ll have…”",
        textPos: {x: 5, y: 10, w: 28},
        choices: [
        { label: "Kafi Kafi", next: "regularwater", set: { place: "kafi" }  },
        { label: "MoK", next: "regularwater", set: { place: "mok" } },
        { label: "KaC", next: "regularwater", set: { place: "kac" } }
        ]
    },

    regularwater: {
        image: "yourturn.png",
        text: "“Is regular water okay?”",
        textPos: {x: 70, y: 50, w: 28},
        choices: [
            { label: "(You’re not sure what it means, but…) “Yes.”", next: "name"}
        ]  
},

    name: {
        image: "yourturn.png",
        text: "“What’s your name?”",
        textPos: {x: 70, y: 50, w: 28},
        choices: [
            { label: "“Poprynxa.”", next: "waiting"}
        ]  
},

    waiting: {
        image: "yourturn.png",
        text: "“…Okay. You’re all set. Please wait over there. We’ll call your name when your drink is ready.”",
        textPos: {x: 70, y: 50, w: 28},
        next: "waitlong"
},

    waitlong: {
        image: "waitlong.png",
        text: "You wait in the corner, tightly gripping the receipt in your hand, listening carefully in case you miss your name being called. Ten minutes pass.",
        textPos: {x: 2, y: 50, w: 35},
        require: 1,
        hotspots: [
            {name: "ask", x: 45, y: 52, w: 15, h: 10, at: { x: 60, y: 20 }, text: "This doesn’t feel right. People behind me already got their drinks. Should I ask? Ugh, five more minutes. If nothing, I’ll ask."},
        ],
        next: "waitlonger"
},
    waitlonger: {
        image: "waitlong.png",
        text: "Five more minutes pass. Still nothing.",
        textPos: {x: 40, y: 20, w: 40},
        choices: [
            { label: "Ok. That's it. You can do this, Poppy.", next: "ask"}
        ]
},

    ask: {
        image: "waitlong.png",
        text: "“Hi, I’m wondering if my drink is ready. My name is Poprynxa.”",
        textPos: {x: 5, y: 15, w: 40},
        choices: [
            { label: "“Oh—yeah, that must be yours.”", next: "wrongname"}
        ]
    },

    wrongname: {
        image: "coffee.png",
        text: "You finally get your drink and check the name on the cup.",
        textPos: {x: 10, y: 10, w: 35},
        choices: [
            { label: "…Okay. That’s why.", next: "taste"}
        ]
    },

    taste: {
        image: "coffee.png",
        text: "You take a sip with some excitement.",
        textPos: {x: 10, y: 10, w: 35},
        require: 1,
        hotspots: (a) => [
        { name: "cup", x: 60, y: 25, w: 18, h: 45, at: { x: 20, y: 35 }, text: ({ kafi: "…Not bad. This is actually good. I kind of like it. ", mok: "…(ugh) Oh my god. What is this? It’s so gross. I can’t believe I paid $8 for it. Today just keeps getting worse. I really shouldn’t go inside.", kac: "…Okay. This is kind of weird. Not bad, just weird. I don’t like it. Yeah. Probably shouldn’t go inside." })[a.place] }
        ],
        choices: [
            { label: "Let's keep going.", next: "keepmoving"}
        ]
    },

    keepmoving: {
        ambient: null,
        image: "office.png",
        text: "Across the street, you see it. The office you’re interviewing at.",
        textPos: {x: 3, y: 5, w: 30},
        require: 1,
        hotspots: [
            {name: "building", x: 35, y: 0, w: 30, h: 60, at: { x: 65, y: 25 }, text: "A glass building, with water flowing around the outside."},
        ],
        choices: [
            { label: "Check watch.", next: "late"}
        ]
    },

    late: {
        image: "watch.png",
        require: 1,
        hotspots: [
            {name: "time", x: 35, y: 15, w: 25, h: 55, at: { x: 65, y: 30 }, text: "Damn it! I'm late. "},
        ],
        choices: [
            { label: "You quickly cross the street and rush into the building.", next: "reception"}
        ]
    },

    reception: {
        image: "reception.png",
        text: "You take the elevator to the 3rd floor. The moment the doors open, you rush toward the receptionist.",
        textPos: {x: 3, y: 5, w: 35},
        choices: [
            { label: "“Hi, sorry I'm late. I'm here for the interview.”", next: "reaction"}
        ]
    },

    reaction: {
        image: "reaction.png",
        text: "You can see her pause for a second when she looks up at you, then quickly put on a professional smile.",
        textPos: {x: 3, y: 30, w: 35},
        require: 1,
        hotspots: [
            {name: "reaction", x: 45, y: 10, w: 22, h: 50, at: { x: 65, y: 22 }, text: "“Oh, yes. What’s your name?”"},
        ],
        choices: [
            { label: "“Poprynxa.”", next: "what"}
        ]
    },

    what: {
        image: "reception.png",
        text: "“Pop… I’m sorry, what?”",
        textPos: {x: 65, y: 22, w: 25},
        choices: [
            { label: "“Poprynxa.”", next: "spell"}
        ]
    },

    spell: {
        image: "reception.png",
        text: "“Could you spell that for me?”",
        textPos: {x: 65, y: 22, w: 25},
        choices: [
            { label: "“It’s P-O-P-R-Y-N-X-A.”", next: "find"}
        ]
    },

    find: {
        image: "reception.png",
        text: "“Oh, yes. Here you are. We’re actually running a little behind, so you’re good! Please take a seat in the waiting area and I’ll call your name when it’s your turn, Pop…ry…”",
        textPos: {x: 65, y: 15, w: 28},
        choices: [
            { label: "“Great. You can just call me Poppy.”", next: "relief"}
        ]
    },

    relief: {
        image: "reaction.png",
        text: "“Oh, perfect!”",
        textPos: {x: 65, y: 22, w: 20},
        require: 1,
        hotspots: [
            {name: "relief", x: 45, y: 10, w: 22, h: 50, at: {x: 8, y: 55}, text: "You catch a small look of relief on her face."},
            ],
        next: "waitingarea"
    },

    waitingarea: {
        image: "waitingarea.png",
        text: "You see two other candidates waiting for their turn. Both are water people. ",
        textPos: {x: 55, y: 10, w: 37},
        next: "sitwhere"
    },

    sitwhere: {
        image: "waitingarea.png",
        text: "You want to go over to say hi, but they seem distant, not as approachable as the fire people who you are familiar with. You hesitate.",
        textPos: {x: 52, y: 15, w: 40},
        choices: [
        { label: "You sit closer.", next: "argue", set: { argue: "Yes" } },
        { label: "You stay away.", next: "peace", set: { argue: "No" } }
        ]
    },

    argue: {
        image: "argue.png",
        text: "You decide to sit a little closer, maybe to start a conversation. Just as you’re about to sit down—",
        textPs: {x: 3, y: 5, w: 30},
        require: 1,
        hotspots: [
            {name: "argue", x: 40, y: 7, w: 30, h: 70, at: {x: 65, y: 40}, text: "“Excuse me, can you not sit next to me? I don’t want to get burned.”"},
            ],
        choices: [
        { label: "“Oh… I’m sorry.”", next: "jump" },
        ]  
    },

    jump: {
        image: "peace.png",
        text: "You jump a little and quickly move to the other side, choosing a different seat.",
        textPos: {x: 55, y: 5, w: 40},
        next: "anotherseat"
        },

    anotherseat:{
        image: "anotherseat.png",
        text: "As you sit down again, you feel your face suddenly burns. You feel so embarrassed, even though you didn’t do anything wrong.",
        textPos: {x: 3, y: 5, w: 40},
        require: 1,
        hotspots: [
            {name: "angry", x: 35, y: 53, w: 35, h: 47, at: {x: 60, y: 10}, text: "Wait, she did not seriously just say that. I should've said something back! Why did I even apologize?  Ugh, Poppy, come on…"},
            ],
        choices: [
        { label: "She’s called in for her turn", next: "nexttoyou1" },
        ]  
    },

    peace: {
        image: "peace.png",
        text: "You decide to sit a little farther away, just to be safe.",
        textPos: {x: 55, y: 5, w: 40},
        next: "move"
    },

    move: {
        image: "argue.png",
        text: "You notice one of the water people glance at you as you sit down.",
        textPos: {x: 3, y: 5, w: 40},
        next: "problem"
    },

    problem:{
        image: "problem.png",
        text: "She quietly move slightly in the opposite direction. You frown. ",
        aside: "Okay, girl. I get it. You've got a problem with Fire people. You don't have to show it.",
        textPos: {x: 3, y: 5, w: 40},
        choices: [
        { label: "She’s called in for her turn", next: "nexttoyou2" },
        ]
    },

    nexttoyou1:{
        image: "nexttoyou.png",
        text: "After she leaves, the other water person stands up… and sits down next to you.",
        textPos: {x: 3, y: 5, w: 40},
        require: 1,
        hotspots: [
            {name: "apology", x: 40, y: 5, w: 30, h: 70, at: {x: 65, y: 30}, text: "“Hey, are you okay? I’m sorry she said that. That’s really not okay. I can promise you most people here are pretty friendly.”"},
            ],
        choices: [
        { label: "“Yeah… thanks. She kind of scared me.”", next: "convo1" },
        ]
    },

    convo1: {
        image: "nexttoyou.png",
        text: "“I'm Kai. What’s your name?”",
        textPos: {x: 65, y: 30, w: 30},
        choices: [
        { label: "“Poppy. Nice to meet you.”", next: "convo11" },
        ]
    },

    convo11: {
        image: "nexttoyou.png",
        text: "“That’s a beautiful name. You feel good about the interview?”",
        textPos: {x: 65, y: 30, w: 30},
        choices: [
        { label: "“I don’t know. It’s my first time doing something like this.”", next: "convo3" },
        ]
    },

    nexttoyou2:{
        image: "nexttoyou.png",
        text: "Once she leaves, the other water person looks over at you curiously… then, he gets up and sits down next to you.",
        textPos: {x: 3, y: 5, w: 40},
        require: 1,
        hotspots: [
            {name: "reachout", x: 40, y: 5, w: 30, h: 70, at: {x: 65, y: 30}, text: "“Hi! I'm Kai. What’s your name?”"},
            ],
        choices: [
        { label: "“I'm Poppy. Nice to meet you.”", next: "convo2" },
        ]
    },

    convo2: {
        image: "nexttoyou.png",
        text: "“That’s a beautiful name. So you are like from Firedale?”",
        textPos: {x: 65, y: 30, w: 30},
        choices: [
        { label: "“Yes I am.”", next: "convo21" },
        ]
    },
    
    convo21: {
        image: "nexttoyou.png",
        text: "“Cool! You feel good about the interview?”",
        textPos: {x: 65, y: 30, w: 30},
        choices: [
        { label: "“I don’t know. It’s actually my first time doing something like this.”", next: "convo3" },
        ]
    },

    convo3: {
       image: "nexttoyou.png",
        text: "“Oh, it’s okay. Don’t worry too much. I’ve been through interviews like this a lot of times. One of the interviewers here is my uncle. Just share your story and your ideas. I'm sure they’re going to love you—”",
        textPos: {x: 60, y: 20, w: 35},
        require: 1,
        hotspots: [
            {name: "callin", x: 35, y: 5, w: 35, h: 75, at: {x: 15, y: 35}, text: "“Kai?”"},
            ],
        next: "convo4"
    },

    convo4: {
        image: "nexttoyou2.png",
        text: "“Oh, this is me. I hope I'll see you in the office!”",
        textPos: {x: 65, y: 30, w: 30},
        choices: [
        { label: "“Yeah… hope so!”", next: "callin" },
        ]
    },

    callin: {
        image: "callin.png",
        text: "Seeing Kai walk into the interview room, you feel a little relieved... You know he meant what he said. But the way he talked...",
        textPos: {x: 58, y: 10, w: 35},
        next: "thoughts"
    },

    thoughts: {
        image: "anotherseat.png",
        require: 1,
        hotspots: [
            {name: "selfdoubt", x: 35, y: 53, w: 35, h: 47, at: {x: 10, y: 5}, text: "“Who am I kidding? I don’t have any experience in this industry. I don’t know anyone here. This is my job first interview. How am I supposed to compete with people like that?”"},
            ],
        next: "getcalled"
    },

    getcalled: {
        image: "getcalled.png",
        require: 1,
        hotspots: [
            {name: "callin", x: 27, y: 20, w: 29, h: 50, at: {x: 62, y: 30}, text: "“Poppy?”"},
            ],
        choices: [
        { label: "“Yes!”", next: "enter" },
        ]
    },

    enter: {
        image: "getcalled.png",
        text: "You pull yourself together and walk into the interview room, trying to look confident.",
        textPos: {x: 58, y: 40, w: 35},
        next: "interviewroom"
    },

    interviewroom: {
        image: "standing.png",
        text: "The moment you step into the interview room, you see a panel of four. All water people. They look up as you walk in.",
        textPos: {x: 5, y: 60, w: 40},
        require: 1,
        hotspots: [
            {name: "interviewer", x: 55, y: 10, w: 15, h: 25, at: {x: 65, y: 50}, text: "“Please, have a seat.”"},
            ],
        choices: [
        { label: "You take the chair in the middle.", next: "interviewbegin" },
        ]
    },

    interviewbegin: {
        image: "poppyinterview.png",
        text: "You hold a small, slightly stiff smile, trying to hide your nervousness",
        textPos: {x: 5, y: 45, w: 32},
        next: "interview0"
    },

    interview0: {
        image: "interviewroom.png",
        text: "“It’s really nice to have you here… (pause) Poprynxa? We’re always looking to be more inclusive in how we design different spaces, so we’re excited to hear your ideas.”",
        textPos: {x: 17, y: 5, w: 38},
        choices: [
            { label: "She mispronounces your name.", next: "interview1"}
        ]
    },

    interview1: {
        image: "interviewroom.png",
        text: "But you let it go because you don't want to offend her by correcting her.",
        aside: "“Yeah, you can just call me Poppy. I’m really honored to be here. Should I start?”",
        textPos: {x: 5, y: 70, w: 55},
        require: 1,
        hotspots: [
            {name: "interviewer", x: 57, y: 20, w: 18, h: 30, at: {x: 48, y: 5}, text: "“Whenever you’re ready, Poppy.”"},
            ],
        next: "interview2"
    },

    interview2: {
        image: "poppyinterview2.png",
        text: "“Okay. Hi everyone, my name is Poprynxa. I’m from Firedale, as you can probably tell.” You smile a little.",
        textPos: {x: 65, y: 40, w: 35},
        choices: [
        { label: "No one reacts.", next: "interview3"}
        ]
    },

    interview3: {
        image: "poppyinterview3.png",
        text: "“...I really agree with what you said about making the city more inclusive. I think that’s very important. But from my experience, fire people have been kind of overlooked for a long time.”",
        textPos: {x: 2, y: 15, w: 38},
        next: "interview4"
    },

    interview4: {
        image: "poppyinterview4.png",
        text: "“And this city belongs to us too. I believe we should feel welcome here.”",
        textPos: {x: 60, y: 27, w: 35},
        next: "interview5"
    },

    interview5: {
        image: "poppyinterview3.png",
        text: "“So as a fire person, my idea is—”",
        textPos: {x: 5, y: 10, w: 30},
        choices: [
        { label: "Introducing a brand new temperature control design...", next: "interview6" },
        { label: "Integrating fire features into current designs...", next: "interview6" },
        { label: "Incorporating fire-friendly structures with bricks...", next: "interview6" }
        ]
    },

    interview6: {
        image: "interviewroom3.png",
        text: "As you speak, you notice that some of them don't seem to have any interest in your ideas. You try not to let it get to you and keep going.",
        textPos: {x: 7, y: 3, w: 50},
        choices: [
        { label: "“Actually, let me show you what they are going to look like—”", next: "interview7" },
        ]
    },

    interview7: {
        image: "demo.png",
        text: "You take a deep breath and gently blow forward.",
        aside: "A thin stream of smoke slowly begins to take shape. A detailed, floating 3D model of your design appears, slightly unstable as the smoke builds up.",
        textPos: {x: 2, y: 55, w:38},
        next: "lookup"
    },

    lookup: {
        image: "lookup.png",
        text: "A couple of them finally look up. They seem genuinely impressed. But soon, their eyes drift away again.",
        textPos: {x: 58, y: 45, w: 35},
        choices: [
        { label: "“...That’s all. Thank you for listening.”", next: "end" },
        ]
    },

    end:{
        image: "end1.png",
        text: "“Okay, that was great. Thank you very much for sharing. Anyone have any questions?”",
        textPos: {x: 48, y: 55, w: 35},
        require: 2,
        hotspots:[
            {name: "interviewer1", x: 2, y: 23, w: 15, h: 31, at: {x: 1, y: 55}, text: "“Yeah, it was really impressive, thank you! I really appreciate the thought you put into your design. It's just...very different from what we usually do.”"},
            {name: "interviewer2", x: 30, y: 21, w: 15, h: 29, at: {x: 22, y: 7}, text: "“We usually use water-based designs since it’s, you know, safer for everybody.”"},
            ],
        next: "differentoppinion"
        
    },

    differentoppinion: {
        image: "end2.png",
        text: "“And your ultimate goal is to bring more fire people into the city, together with other elements, right? I’m just not really sure if it’s actually safe.”",
        textPos: {x: 55, y: 52, w: 40},
        next: "offended"
    },

    offended: {
        image: "offended.png",
        text: "You get offended but try to stay calm and answer professionally: “Yes I understand you might have this concern but...”",
        textPos: {x: 5, y: 5, w: 35},
        choices: [
        { label: "“it's just a stereotype.”", next: "demographic" },
        { label: "“we are not monsters. Fire people don’t harm other elements!”", next: "demographic" }
        ]
    },

    demographic: {
        image: "interviewroom2.png",
        text: "“...Many researches show that other elements don't actually get hurt when they interact with fire people.”",
        textPos: {x: 50, y: 70, w: 40},
        require: 1,
        hotspots: [
            {name: "interviewer4", x: 83, y: 21, w: 12, h: 29, at: {x: 75, y: 15}, text: "“...Right. Thank you for answering that.”"},
            ],
        choices: [
        { label: "You can’t tell if they are convinced or not.", next: "niche" },
        ]
    },

    niche: {
        image: "end3.png",
        text: "“Still, fire people. I don't actually see them quite often here. It’s a very… niche demographic, isn’t it?”",
        textPos: {x: 20, y: 2, w: 45},
        choices: [
        { label: "You feel your body warming up.", next: "warmup" },
        ]
    },

    warmup: {
        image: "warmup.png",
        require: 1,
        hotspots: [
            {name: "poppy", x: 37, y: 5, w: 26, h: 73, at: {x: 63, y: 20}, text: "It’s just another harmless question. Keep it down. It’s okay. It’s okay."},
            ],
        choices: [
        { label: "“Well, I don't think so.”", next: "fightback" },
        ]
    },

    fightback: {
        image: "offended.png",
        text: "“I think it's because, like I said, there aren't enough places that accommodate them, so they tend to stay within their own communities. But this is a city built by all of us. We build it because we believe that working together makes it a better place for everyone. ”",
        textPos: {x: 2, y: 5, w: 38},
        next: "fightback2" 
    },

    fightback2: {
        image: "offended2.png",
        text: "“I strongly believe that if we can make an effort to include this important population in future city planning, they will help shape the city alongside everyone else.”",
        textPos: {x: 64, y: 18, w: 34},
        choices: [
        { label: "No one responds for a while after you finish.", next: "closing" },
        ]
    },

    closing: {
        image: "finishing.png",
        text: "“Okay, great. I think that's all the time we have. Thank you so much for coming in today. As you can imagine, it’s a very competitive position, so we’ll be in touch.”",
        textPos: {x: 30, y: 58, w: 35},
        next: "out"
    },

    out: {
        image: "out.png",
        text: "You try to sustain the smile on your face, but their reactions give you a strong sense of failure.",
        textPos: {x: 60, y: 15, w: 35},
        choices: [
        { label: "You’re not sure how you make it out of the room.", next: "outsidebuilding" },
        ]
    },

    outsidebuilding: {
        image: "outsidebuilding.png",
        text: "Now that it’s over, you feel it—your stomach tightening. You sit down on the steps in front of the building.",
        textPos: {x: 3, y: 2, w: 40},
        require: 6,
        hotspots: [
  { name: "thought1", x: 2.6,  y: 20.2, w: 29.3, h: 28.4, at: { x: 8,  y: 29 }, text: "God… it hurts." },
  { name: "thought2", x: 37.6, y: 11.4, w: 33.9, h: 24.5, at: { x: 40, y: 16 }, text: "They didn't even ask a question about the design." },
  { name: "thought3", x: 66.3, y: 34.9, w: 27.1, h: 17.2, at: { x: 67, y: 38 }, text: "That look on their faces…" },
  { name: "thought4", x: 31.4, y: 40.2, w: 32.3, h: 16.9, at: { x: 32, y: 43 }, text: "What’s the point of trying to convince people who don't even want to listen?" },
  { name: "thought5", x: 1.1,  y: 55.5, w: 28.9, h: 21.5, at: { x: 3,  y: 60 }, text: "Are they all like this?" },
  { name: "thought6", x: 63.9, y: 58.4, w: 30.6, h: 23.1, at: { x: 65, y: 63 }, text: "…Should I keep trying?" }
],
        choices: [
        { label: "“Are you okay, honey?”", next: "Sia" },
        ]
    },

    Sia: {
        image: "sia0.png",
        text: "You look up. A fire person is standing there, looking concerned.",
        textPos: {x: 3, y: 17, w: 30},
        choices: [
        { label: "“Yeah, I'm good, thanks.”", next: "normal" },
        { label: "“Oh, yeah. I’m okay. Just… a bad day, that’s all.”", next: "normal" },
        { label: "“(You immediately wanted to lie, but...) Actually... no. I had a pretty bad day.”", next: "comfort" },
        ]
    },

    normal: {
       image: "sia.png",
        text: "“You sure? Alright. You don’t look so good. Here, this is my card. Just in case, okay?”",
        textPos: {x: 67, y: 30, w: 30},
        choices: [
        { label: "“Oh, that’s really kind of you. Thank you so much.”", next: "card" },
        ] 
    },

    card: {
       image: "card.png",
       text: "You feel a warmth you haven’t felt in a while as you stand up and take the card.",
       textPos: {x: 3, y: 35, w: 30},
       choices: [
        { label: "“Wait! You work here?”", next: "workhere" },
        ] 
    },

    workhere: {
       image: "sia1.png",
       text: "“Oh yes, I do.”",
       textPos: {x: 67, y: 25, w: 20},
       choices: [
        { label: "“I just had a interview here.”", next: "position" },
        ] 
    },

    position: {
        image: "sia1.png",
        text: "“Oh really? For what position?”",
        textPos: {x: 67, y: 25, w: 30},
        choices: [
        { label: "“Urban Designer… Do you mind if I ask how you did it? I mean, got the job? Sorry, I’m sure you’re—”", next: "nodoubt" },
        ] 
    },

    comfort: {
        image: "sia2.png",
        text: "“Oh, I'm so sorry. What happened?”",
        textPos: {x: 67, y: 25, w: 25},
        choices: [
            { label: "“I just had a interview here...”", next: "workhere2" },
        ] 
    },

    workhere2: {
        image: "sia1.png",
        text: "“Oh yeah? Tell me about it. I work here. I might be able to help.”",
        textPos: {x: 67, y: 30, w: 30},
        choices: [
            { label: "“Wait, really?! You work here?”", next: "position2" },
        ] 
    },

    position2: {
        image: "sia1.png",
        text: "“Mm-hm. I’m in marketing. Here's...my card. What position were you interviewing for?”",
        textPos: {x: 67, y: 30, w: 30},
        choices: [
        { label: "“Urban Designer… Do you mind if I ask how you did it? I mean, got the job? Sorry, I’m sure you’re—”", next: "nodoubt" },
        ] 
    },

    nodoubt: {
        image: "sia.png",
        text: "“No, no. You must’ve had a tough time, huh? I get it. Urban planning is one of the hardest departments to get into in our company. Don’t doubt yourself. You’re already doing great just getting the interview.”",
        textPos: {x: 20, y: 65, w: 60},
        next: "siastory"
    },

    siastory: {
        image: "siastory.png",
        text: "“I was actually the first fire person in the company. It took me a lot more effort than all of my colleagues, to get here. I’m working with people much younger than me, with far less experience. ”",
        textPos: {x: 21, y: 70, w: 55},
        next: "siastory2"
    },

    siastory2: {
        image: "siastory.png",
        text: "“I’m not going to lie to you. It’s hard. You just have to keep trying. Time is really all we have. But if this is really what you want, don’t give up.”",
        textPos: {x: 21, y: 70, w: 55},
        next: "light"
    },

    light: {
        image: "sia.png",
        text: "“...And I’d love to see more fire people find their place here. I should get back to work now, but let me know if you need anything, okay? We can talk more.”",
        textPos: {x: 67, y: 25, w: 30},
        choices: [
        { label: "“Of course… thank you so much for saying that. It really means a lot.”", next: "hope" },
        ] 
    },

    hope: {
        image: "watchher.png",
        text: "Watching her walk back into the building lights something up in you again.",
        textPos: {x: 5, y: 55, w: 35},
        next: "possible"
    },

    possible: {
        image: "watchher2.png",
        text: "Okay… see? It’s possible. It's possible!",
        textPos: {x: 65, y: 30, w: 30},
        require: 1,
        hotspots: [
            {name: "gohome", x: 85, y: 55, w: 7, h: 14, at: {x: 15, y: 30}, text: "Alright, I guess that’s good enough for today. Let’s just go home first and…"},
            ],
        choices: [
        { label: "take a nap.", next: "nap" },
        { label: "keep applying for more openings.", next: "apply" },
        { label: "celebrate surviving the interview.", next: "celebrate" },
        ]
    },

    nap: {
        image: "nap.png",
        choices: [
            { label: "Tomorrow is another day.", next: "ending"}
        ]
    },

    apply: {
        image: "apply.png",
        choices: [
            { label: "Tomorrow is another day.", next: "ending"}
        ]
    },

    celebrate: {
        image: "celebrate.png",
        choices: [
            { label: "Tomorrow is another day.", next: "ending"}
        ]
    },


ending: {
  closing: true,
  end: true
},
}

}
