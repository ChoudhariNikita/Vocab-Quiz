// let questions = [
//   {
//     numb: 1,
//     question: "つけます",
//     answer: "turn on",
//     options: ["turn on", "turn off", "wait", "hold"]
//   },
//   {
//     numb: 2,
//     question: "けします",
//     answer: "turn off",
//     options: ["turn off", "turn on", "open", "start"]
//   },
//   {
//     numb: 3,
//     question: "あけます",
//     answer: "open",
//     options: ["open", "close", "hurry", "show"]
//   },
//   {
//     numb: 4,
//     question: "しめます",
//     answer: "close, shut",
//     options: ["close, shut", "open", "wait", "use"]
//   },
//   {
//     numb: 5,
//     question: "いそぎます",
//     answer: "hurry",
//     options: ["hurry", "wait", "rain", "copy"]
//   },
//   {
//     numb: 6,
//     question: "まちます",
//     answer: "wait",
//     options: ["wait", "hold", "sell", "put"]
//   },
//   {
//     numb: 7,
//     question: "とめます",
//     answer: "stop, park",
//     options: ["stop, park", "turn", "help", "remember"]
//   },
//   {
//     numb: 8,
//     question: "まがります",
//     answer: "turn",
//     options: ["turn", "hold", "sell", "go out"]
//   },
//   {
//     numb: 9,
//     question: "もちます",
//     answer: "hold",
//     options: ["hold", "take, pass", "rain", "live"]
//   },
//   {
//     numb: 10,
//     question: "とります",
//     answer: "take, pass",
//     options: ["take, pass", "hold", "speak", "push"]
//   },
//   {
//     numb: 11,
//     question: "てつだいます",
//     answer: "help",
//     options: ["help", "cut", "sell", "remember"]
//   },
//   {
//     numb: 12,
//     question: "よびます",
//     answer: "call",
//     options: ["call", "speak", "open", "quit"]
//   },
//   {
//     numb: 13,
//     question: "はなします",
//     answer: "speak, talk",
//     options: ["speak, talk", "call", "sell", "wait"]
//   },
//   {
//     numb: 14,
//     question: "みせます",
//     answer: "show",
//     options: ["show", "rain", "teach", "help"]
//   },
//   {
//     numb: 15,
//     question: "おしえます",
//     answer: "tell",
//     options: ["tell", "remember", "open", "quit"]
//   },
//   {
//     numb: 16,
//     question: "はじめます",
//     answer: "start, begin",
//     options: ["start, begin", "stop", "wait", "call"]
//   },
//   {
//     numb: 17,
//     question: "ふります",
//     answer: "rain",
//     options: ["rain", "copy", "sell", "use"]
//   },
//   {
//     numb: 18,
//     question: "コピーします",
//     answer: "copy",
//     options: ["copy", "take", "return", "wait"]
//   },
//   {
//     numb: 19,
//     question: "エアコン",
//     answer: "air conditioner",
//     options: ["air conditioner", "jacket", "sugar", "bath"]
//   },
//   {
//     numb: 20,
//     question: "パスポート",
//     answer: "passport",
//     options: ["passport", "address", "name", "map"]
//   },
//   {
//     numb: 21,
//     question: "なまえ",
//     answer: "name",
//     options: ["name", "map", "salt", "fever"]
//   },
//   {
//     numb: 22,
//     question: "じゅうしょ",
//     answer: "address",
//     options: ["address", "map", "doctor", "rain"]
//   },
//   {
//     numb: 23,
//     question: "ちず",
//     answer: "map",
//     options: ["map", "name", "passport", "underwear"]
//   },
//   {
//     numb: 24,
//     question: "しお",
//     answer: "salt",
//     options: ["salt", "sugar", "medicine", "clothes"]
//   },
//   {
//     numb: 25,
//     question: "さとう",
//     answer: "sugar",
//     options: ["sugar", "salt", "service", "jogging"]
//   },
//   {
//     numb: 26,
//     question: "よみかた",
//     answer: "how to read",
//     options: ["how to read", "how to write", "slowly", "later"]
//   },
//   {
//     numb: 27,
//     question: "ゆっくり",
//     answer: "slowly",
//     options: ["slowly", "immediately", "again", "a little more"]
//   },
//   {
//     numb: 28,
//     question: "すぐ",
//     answer: "immediately",
//     options: ["immediately", "again", "slowly", "later"]
//   },
//   {
//     numb: 29,
//     question: "また",
//     answer: "again",
//     options: ["again", "later", "more", "slowly"]
//   },
//   {
//     numb: 30,
//     question: "あとで",
//     answer: "later",
//     options: ["later", "again", "now", "soon"]
//   },
//   {
//     numb: 31,
//     question: "もうすこし",
//     answer: "a little more",
//     options: ["a little more", "more", "again", "later"]
//   },
//   {
//     numb: 32,
//     question: "まっすぐ",
//     answer: "straight",
//     options: ["straight", "left", "right", "back"]
//   },
//   {
//     numb: 33,
//     question: "おつり",
//     answer: "change (money)",
//     options: ["change (money)", "bath", "salt", "fever"]
//   },
//   {
//     numb: 34,
//     question: "たちます",
//     answer: "stand up",
//     options: ["stand up", "sit down", "wait", "run"]
//   },
//   {
//     numb: 35,
//     question: "すわります",
//     answer: "sit down",
//     options: ["sit down", "stand up", "use", "open"]
//   },
//   {
//     numb: 36,
//     question: "つかいます",
//     answer: "use",
//     options: ["use", "put", "sell", "wait"]
//   },
//   {
//     numb: 37,
//     question: "おきます",
//     answer: "put",
//     options: ["put", "use", "sell", "make"]
//   },
//   {
//     numb: 38,
//     question: "つくります",
//     answer: "make, produce",
//     options: ["make, produce", "use", "sell", "remember"]
//   },
//   {
//     numb: 39,
//     question: "うります",
//     answer: "sell",
//     options: ["sell", "make", "use", "open"]
//   },
//   {
//     numb: 40,
//     question: "しります",
//     answer: "get to know",
//     options: ["get to know", "know", "remember", "call"]
//   },
//   {
//     numb: 41,
//     question: "すみます",
//     answer: "live",
//     options: ["live", "know", "remember", "quit"]
//   },
//   {
//     numb: 42,
//     question: "けんきゅうします",
//     answer: "do research",
//     options: ["do research", "study", "remember", "sell"]
//   },
//   {
//     numb: 43,
//     question: "しっています",
//     answer: "know",
//     options: ["know", "get to know", "remember", "teach"]
//   },
//   {
//     numb: 44,
//     question: "すんでいます",
//     answer: "live (at)",
//     options: ["live (at)", "live", "remember", "quit"]
//   }
// ];

// questions.push(
//   {
//     numb: 45,
//     question: "materials, data",
//     answer: "しりょう",
//     options: ["しりょう", "せいひん", "ふく", "ソフト"]
//   },
//   {
//     numb: 46,
//     question: "catalog",
//     answer: "カタログ",
//     options: ["カタログ", "しりょう", "ちず", "ソフト"]
//   },
//   {
//     numb: 47,
//     question: "timetable",
//     answer: "じこくひょう",
//     options: ["じこくひょう", "とけい", "プレイガイド", "じんじゃ"]
//   },
//   {
//     numb: 48,
//     question: "clothes",
//     answer: "ふく",
//     options: ["ふく", "くつ", "かみ", "め"]
//   },
//   {
//     numb: 49,
//     question: "products",
//     answer: "せいひん",
//     options: ["せいひん", "しりょう", "カタログ", "うわぎ"]
//   },
//   {
//     numb: 50,
//     question: "software",
//     answer: "ソフト",
//     options: ["ソフト", "せいひん", "はがき", "シャワー"]
//   },
//   {
//     numb: 51,
//     question: "speciality, field of study",
//     answer: "せんもん",
//     options: ["せんもん", "がくもん", "ふく", "はなし"]
//   },
//   {
//     numb: 52,
//     question: "dentist",
//     answer: "はいしゃ",
//     options: ["はいしゃ", "いしゃ", "かぞく", "とこや"]
//   },
//   {
//     numb: 53,
//     question: "barber",
//     answer: "とこや",
//     options: ["とこや", "はいしゃ", "がっこう", "じんじゃ"]
//   },
//   {
//     numb: 54,
//     question: "ticket agency",
//     answer: "プレイガイド",
//     options: ["プレイガイド", "とけい", "ソフト", "じこくひょう"]
//   },
//   {
//     numb: 55,
//     question: "single, unmarried",
//     answer: "どくしん",
//     options: ["どくしん", "がくせい", "しんぱい", "けっこん"]
//   },
//   {
//     numb: 56,
//     question: "especially",
//     answer: "とくに",
//     options: ["とくに", "ときどき", "すこし", "ゆっくり"]
//   },
//   {
//     numb: 57,
//     question: "remember",
//     answer: "おもいだします",
//     options: ["おもいだします", "わすれます", "おきます", "まちます"]
//   },
//   {
//     numb: 58,
//     question: "your family (honorific)",
//     answer: "ごかぞく",
//     options: ["ごかぞく", "かぞく", "ともだち", "りょうしん"]
//   },
//   {
//     numb: 59,
//     question: "be (honorific います)",
//     answer: "いらっしゃいます",
//     options: ["いらっしゃいます", "います", "いきます", "あります"]
//   },
//   {
//     numb: 60,
//     question: "senior high school",
//     answer: "こうこう",
//     options: ["こうこう", "がっこう", "だいがく", "しょうがっこう"]
//   },
//   {
//     numb: 61,
//     question: "ride, get on (train)",
//     answer: "のります",
//     options: ["のります", "おります", "のりかえます", "あびます"]
//   },
//   {
//     numb: 62,
//     question: "get off (train)",
//     answer: "おります",
//     options: ["おります", "のります", "あびます", "でます"]
//   },
//   {
//     numb: 63,
//     question: "change (trains)",
//     answer: "のりかえます",
//     options: ["のりかえます", "でます", "のります", "はいります"]
//   },
//   {
//     numb: 64,
//     question: "take a shower",
//     answer: "あびます",
//     options: ["あびます", "はいります", "のります", "やめます"]
//   },
//   {
//     numb: 65,
//     question: "put in, insert",
//     answer: "いれます",
//     options: ["いれます", "だします", "おします", "つかいます"]
//   },
//   {
//     numb: 66,
//     question: "take out, withdraw",
//     answer: "だします",
//     options: ["だします", "いれます", "でます", "おします"]
//   },
//   {
//     numb: 67,
//     question: "enter (university)",
//     answer: "はいります",
//     options: ["はいります", "でます", "やめます", "のりかえます"]
//   },
//   {
//     numb: 68,
//     question: "graduate from",
//     answer: "でます",
//     options: ["でます", "はいります", "やめます", "のります"]
//   },
//   {
//     numb: 69,
//     question: "quit, retire, stop",
//     answer: "やめます",
//     options: ["やめます", "でます", "とめます", "まちます"]
//   },
//   {
//     numb: 70,
//     question: "press, push",
//     answer: "おします",
//     options: ["おします", "ひきます", "とめます", "もちます"]
//   },
//   {
//     numb: 71,
//     question: "young",
//     answer: "わかい",
//     options: ["わかい", "おいしい", "あたらしい", "くらい"]
//   },
//   {
//     numb: 72,
//     question: "long",
//     answer: "ながい",
//     options: ["ながい", "みじかい", "おおきい", "くらい"]
//   },
//   {
//     numb: 73,
//     question: "short",
//     answer: "みじかい",
//     options: ["みじかい", "ながい", "せがたかい", "わかい"]
//   },
//   {
//     numb: 74,
//     question: "bright, light",
//     answer: "あかるい",
//     options: ["あかるい", "くらい", "わかい", "おもい"]
//   },
//   {
//     numb: 75,
//     question: "dark",
//     answer: "くらい",
//     options: ["くらい", "あかるい", "みじかい", "せがたかい"]
//   },
//   {
//     numb: 76,
//     question: "tall (person)",
//     answer: "せがたかい",
//     options: ["せがたかい", "あたまがいい", "わかい", "ながい"]
//   },
//   {
//     numb: 77,
//     question: "clever, smart",
//     answer: "あたまがいい",
//     options: ["あたまがいい", "からだ", "くち", "め"]
//   },
//   {
//     numb: 78,
//     question: "body",
//     answer: "からだ",
//     options: ["からだ", "あたま", "め", "くち"]
//   },
//   {
//     numb: 79,
//     question: "head",
//     answer: "あたま",
//     options: ["あたま", "かみ", "は", "あし"]
//   },
//   {
//     numb: 80,
//     question: "hair",
//     answer: "かみ",
//     options: ["かみ", "は", "みみ", "くち"]
//   },
//   {
//     numb: 81,
//     question: "face",
//     answer: "かお",
//     options: ["かお", "め", "みみ", "くび"]
//   },
//   {
//     numb: 82,
//     question: "eye",
//     answer: "め",
//     options: ["め", "みみ", "くち", "は"]
//   },
//   {
//     numb: 83,
//     question: "ear",
//     answer: "みみ",
//     options: ["みみ", "め", "くち", "は"]
//   },
//   {
//     numb: 84,
//     question: "mouth",
//     answer: "くち",
//     options: ["くち", "は", "あし", "かみ"]
//   },
//   {
//     numb: 85,
//     question: "tooth",
//     answer: "は",
//     options: ["は", "くち", "め", "あたま"]
//   },
//   {
//     numb: 86,
//     question: "stomach",
//     answer: "おなか",
//     options: ["おなか", "あし", "くち", "かみ"]
//   },
//   {
//     numb: 87,
//     question: "leg, foot",
//     answer: "あし",
//     options: ["あし", "おなか", "は", "かみ"]
//   },
//   {
//     numb: 88,
//     question: "service",
//     answer: "サービス",
//     options: ["サービス", "ジョギング", "シャワー", "くすり"]
//   },
//   {
//     numb: 89,
//     question: "jogging",
//     answer: "ジョギング",
//     options: ["ジョギング", "サービス", "シャワー", "くすり"]
//   },
//   {
//     numb: 90,
//     question: "shower",
//     answer: "シャワー",
//     options: ["シャワー", "ジョギング", "サービス", "おふろ"]
//   }
// );

// questions.push({
//   numb: 91,
//   question: "いたい",
//   answer: "painful",
//   options: ["いたい", "つよい", "よわい", "あかるい"]
// });

// questions.push({
//   numb: 92,
//   question: "つよい",
//   answer: "strong",
//   options: ["つよい", "よわい", "くらい", "はじまります"]
// });

// questions.push({
//   numb: 93,
//   question: "よわい",
//   answer: "weak",
//   options: ["よわい", "つよい", "あかるい", "くらい"]
// });

// questions.push({
//   numb: 94,
//   question: "あかるい",
//   answer: "bright",
//   options: ["あかるい", "くらい", "いたい", "おわります"]
// });

// questions.push({
//   numb: 95,
//   question: "くらい",
//   answer: "dark",
//   options: ["くらい", "あかるい", "つよい", "よわい"]
// });

// questions.push({
//   numb: 96,
//   question: "はじまります",
//   answer: "begin",
//   options: ["はじまります", "おわります", "あつめます", "すてます"]
// });

// questions.push({
//   numb: 97,
//   question: "おわります",
//   answer: "finish",
//   options: ["おわります", "はじまります", "かちます", "まけます"]
// });

// questions.push({
//   numb: 98,
//   question: "あつめます",
//   answer: "collect",
//   options: ["あつめます", "すてます", "かちます", "しらべます"]
// });

// questions.push({
//   numb: 99,
//   question: "すてます",
//   answer: "throw away",
//   options: ["すてます", "あつめます", "なおします", "つかれます"]
// });

// questions.push({
//   numb: 100,
//   question: "かちます",
//   answer: "win",
//   options: ["かちます", "まけます", "はしります", "おります"]
// });

// questions.push({
//   numb: 101,
//   question: "まけます",
//   answer: "lose",
//   options: ["まけます", "かちます", "とまります", "いります"]
// });

// questions.push({
//   numb: 102,
//   question: "やくにたちます",
//   answer: "be useful",
//   options: ["やくにたちます", "いります", "なおします", "つよく"]
// });

// questions.push({
//   numb: 103,
//   question: "いります",
//   answer: "need",
//   options: ["いります", "しらべます", "おします", "ひきます"]
// });

// questions.push({
//   numb: 104,
//   question: "しらべます",
//   answer: "investigate",
//   options: ["しらべます", "なおします", "あびます", "のります"]
// });

// questions.push({
//   numb: 105,
//   question: "なおします",
//   answer: "repair",
//   options: ["なおします", "こわします", "よごします", "まがります"]
// });

// questions.push({
//   numb: 106,
//   question: "つかれます",
//   answer: "get tired",
//   options: ["つかれます", "はしります", "とまります", "まがります"]
// });

// questions.push({
//   numb: 107,
//   question: "ひっこし",
//   answer: "moving (house)",
//   options: ["ひっこし", "じこ", "ニュース", "しゅみ"]
// });

// questions.push({
//   numb: 108,
//   question: "とまります",
//   answer: "stay (hotel)",
//   options: ["とまります", "おします", "ひきます", "かわります"]
// });

// questions.push({
//   numb: 109,
//   question: "そうじします",
//   answer: "clean",
//   options: ["そうじします", "れんしゅうします", "せんたくします", "えらびます"]
// });

// questions.push({
//   numb: 110,
//   question: "せんたくします",
//   answer: "do laundry",
//   options: ["せんたくします", "そうじします", "つかれます", "じゅんび"]
// });

// questions.push({
//   numb: 111,
//   question: "れんしゅうします",
//   answer: "practice",
//   options: ["れんしゅうします", "けんぶつします", "えらびます", "おれます"]
// });

// questions.push({
//   numb: 112,
//   question: "けんぶつします",
//   answer: "sightsee",
//   options: ["けんぶつします", "れんしゅうします", "せんたくします", "すばらしい"]
// });

// questions.push({
//   numb: 113,
//   question: "つよく",
//   answer: "strongly",
//   options: ["つよく", "よごれます", "こわい", "せいかつ"]
// });

// questions.push({
//   numb: 114,
//   question: "じゅんび",
//   answer: "preparation",
//   options: ["じゅんび", "けいけん", "こわします", "やくそく"]
// });

// questions.push({
//   numb: 115,
//   question: "えらびます",
//   answer: "choose",
//   options: ["えらびます", "います", "のぼります", "かわります"]
// });

// questions.push({
//   numb: 116,
//   question: "のります",
//   answer: "ride",
//   options: ["のります", "おります", "あびます", "はしります"]
// });

// questions.push({
//   numb: 117,
//   question: "おります",
//   answer: "get off",
//   options: ["おります", "のります", "ひきます", "まがります"]
// });

// questions.push({
//   numb: 118,
//   question: "のりかえます",
//   answer: "transfer",
//   options: ["のりかえます", "のります", "おします", "かわります"]
// });

// questions.push({
//   numb: 119,
//   question: "あびます",
//   answer: "take a shower",
//   options: ["あびます", "のります", "えらびます", "こたえ"]
// });

// questions.push({
//   numb: 120,
//   question: "はしります",
//   answer: "run",
//   options: ["はしります", "つかれます", "ひっこし", "しゅっちょう"]
// });

// questions.push({
//   numb: 121,
//   question: "とまります",
//   answer: "stop",
//   options: ["とまります", "はしります", "かちます", "こわい"]
// });

// questions.push({
//   numb: 122,
//   question: "おします",
//   answer: "push",
//   options: ["おします", "ひきます", "わたります", "よごします"]
// });

// questions.push({
//   numb: 123,
//   question: "ひきます",
//   answer: "pull",
//   options: ["ひきます", "おします", "まがります", "なおします"]
// });

// questions.push({
//   numb: 124,
//   question: "かわります",
//   answer: "change",
//   options: ["かわります", "まがります", "よごれます", "こわします"]
// });

// questions.push({
//   numb: 125,
//   question: "まがります",
//   answer: "turn",
//   options: ["まがります", "わたります", "はしります", "こわします"]
// });

// questions.push({
//   numb: 126,
//   question: "わたります",
//   answer: "cross",
//   options: ["わたります", "まがります", "おします", "ひっこし"]
// });

// questions.push({
//   numb: 127,
//   question: "きをつけます",
//   answer: "be careful",
//   options: ["きをつけます", "わたります", "とまります", "すばらしい"]
// });

// questions.push({
//   numb: 128,
//   question: "かたづけます",
//   answer: "tidy up",
//   options: ["かたづけます", "なおします", "しらべます", "かちます"]
// });

// questions.push({
//   numb: 129,
//   question: "こわい",
//   answer: "scary",
//   options: ["こわい", "すばらしい", "しゅみ", "けいけん"]
// });

// questions.push({
//   numb: 130,
//   question: "すばらしい",
//   answer: "wonderful",
//   options: ["すばらしい", "こわい", "のぼります", "けんぶつします"]
// });

// questions.push({
//   numb: 131,
//   question: "せいかつ",
//   answer: "life; living",
//   options: ["せいかつ", "けいけん", "ニュース", "じこ"]
// });

// questions.push({
//   numb: 132,
//   question: "やくそく",
//   answer: "promise",
//   options: ["やくそく", "せいかつ", "じゅんび", "こわします"]
// });

// questions.push({
//   numb: 133,
//   question: "じこ",
//   answer: "accident",
//   options: ["じこ", "ニュース", "せいかつ", "すばらしい"]
// });

// questions.push({
//   numb: 134,
//   question: "ニュース",
//   answer: "news",
//   options: ["ニュース", "じこ", "けいけん", "しゅみ"]
// });

// questions.push({
//   numb: 135,
//   question: "しゅみ",
//   answer: "hobby",
//   options: ["しゅみ", "けいけん", "ニュース", "こわい"]
// });

// questions.push({
//   numb: 136,
//   question: "けいけん",
//   answer: "experience",
//   options: ["けいけん", "しゅみ", "じこ", "すばらしい"]
// });

// questions.push({
//   numb: 137,
//   question: "こわします",
//   answer: "break (something)",
//   options: ["こわします", "おれます", "よごします", "かわります"]
// });

// questions.push({
//   numb: 138,
//   question: "おれます",
//   answer: "break (bend)",
//   options: ["おれます", "こわします", "よごれます", "わたります"]
// });

// questions.push({
//   numb: 139,
//   question: "よごします",
//   answer: "make dirty",
//   options: ["よごします", "よごれます", "かちます", "おします"]
// });

// questions.push({
//   numb: 140,
//   question: "よごれます",
//   answer: "become dirty",
//   options: ["よごれます", "よごします", "こわします", "なおします"]
// });

let questions = [
  {
    numb: 1,
    question: "つけます",
    answer: "turn on",
    options: ["turn on", "turn off", "wait", "hold"]
  },
  {
    numb: 2,
    question: "けします",
    answer: "turn off",
    options: ["turn off", "turn on", "open", "start"]
  }
]
