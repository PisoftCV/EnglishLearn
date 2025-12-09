import { UnitData } from './types';

export const UNITS: UnitData[] = [
  {
    id: 1,
    title: "Unit 1",
    subtitle: "Where do people live?",
    description: "Learn about cities, countryside, and describing places.",
    vocabulary: [
      { en: "city", cn: "城市", phonetic: "/ˈsɪti/", phonics: "ci-ty", category: "core" },
      { en: "street", cn: "街道", phonetic: "/striːt/", phonics: "str-eet", category: "core" },
      { en: "house", cn: "房屋", phonetic: "/haʊs/", phonics: "hou-se", category: "core" },
      { en: "many", cn: "许多", phonetic: "/ˈmeni/", phonics: "ma-ny", category: "core" },
      { en: "all kinds of", cn: "各种各样的", phonetic: "/ɔːl kaɪndz ɒv/", phonics: "all kinds of", category: "core" },
      { en: "building", cn: "建筑物", phonetic: "/ˈbɪldɪŋ/", phonics: "build-ing", category: "core" },
      { en: "country", cn: "乡村", phonetic: "/ˈkʌntri/", phonics: "coun-try", category: "core" },
      { en: "people", cn: "人们", phonetic: "/ˈpiːpl/", phonics: "peo-ple", category: "core" },
      { en: "place", cn: "地方", phonetic: "/pleɪs/", phonics: "pla-ce", category: "core" },
      { en: "a lot of", cn: "许多", phonetic: "/ə lɒt ɒv/", phonics: "a lot of", category: "core" },
      { en: "flat", cn: "公寓", phonetic: "/flæt/", phonics: "fl-at", category: "core" },
      { en: "farm", cn: "农场", phonetic: "/fɑːm/", phonics: "f-ar-m", category: "core" },
      { en: "live", cn: "住；居住", phonetic: "/lɪv/", phonics: "li-ve", category: "core" },
      { en: "quiet", cn: "安静的", phonetic: "/ˈkwaɪət/", phonics: "qui-et", category: "core" },
      { en: "where", cn: "哪里", phonetic: "/weə(r)/", phonics: "wh-ere", category: "supplementary" },
      { en: "Star Village", cn: "星之村", phonetic: "/stɑː ˈvɪlɪdʒ/", phonics: "Star Vil-lage", category: "supplementary" },
      { en: "Green Farm", cn: "绿色农场", phonetic: "/ɡriːn fɑːm/", phonics: "Green Farm", category: "supplementary" },
      { en: "New York", cn: "纽约", phonetic: "/njuː jɔːk/", phonics: "New York", category: "supplementary" },
      { en: "Singapore", cn: "新加坡", phonetic: "/ˌsɪŋəˈpɔː(r)/", phonics: "Sin-ga-pore", category: "supplementary" },
      { en: "trip", cn: "短途旅行", phonetic: "/trɪp/", phonics: "tr-ip", category: "supplementary" },
      { en: "fruit tree", cn: "水果树", phonetic: "/fruːt triː/", phonics: "fruit tree", category: "supplementary" },
      { en: "around", cn: "在...周围", phonetic: "/əˈraʊnd/", phonics: "a-round", category: "supplementary" },
      { en: "boat", cn: "船", phonetic: "/bəʊt/", phonics: "b-oa-t", category: "supplementary" },
      { en: "near", cn: "在...旁边", phonetic: "/nɪə(r)/", phonics: "n-ear", category: "supplementary" },
      { en: "mouse (mice)", cn: "老鼠(复数)", phonetic: "/maʊs/ (/maɪs/)", phonics: "mouse (mi-ce)", category: "supplementary" },
      { en: "visit", cn: "参观", phonetic: "/ˈvɪzɪt/", phonics: "vis-it", category: "supplementary" },
      { en: "welcome", cn: "欢迎", phonetic: "/ˈwelkəm/", phonics: "wel-come", category: "supplementary" },
      { en: "dinner", cn: "晚餐", phonetic: "/ˈdɪnə(r)/", phonics: "din-ner", category: "supplementary" },
      { en: "cheese", cn: "芝士；奶酪", phonetic: "/tʃiːz/", phonics: "ch-ee-se", category: "supplementary" },
      { en: "yummy", cn: "美味的", phonetic: "/ˈjʌmi/", phonics: "yum-my", category: "supplementary" },
      { en: "safe", cn: "安全的", phonetic: "/seɪf/", phonics: "sa-fe", category: "supplementary" },
      { en: "go back", cn: "返回", phonetic: "/ɡəʊ bæk/", phonics: "go back", category: "supplementary" },
      { en: "be good about", cn: "在...方面有好处", phonetic: "/bi ɡʊd əˈbaʊt/", phonics: "be good a-bout", category: "supplementary" },
    ],
    sentences: [
      { en: "Where do you live?", cn: "你住在哪里？" },
      { en: "I live in the country.", cn: "我住在乡村。" },
      { en: "There is a farm near my home.", cn: "我家附近有一个农场。" },
      { en: "There are a lot of people, streets and big buildings in cities.", cn: "城市里有大量人、街道和高楼。" },
      { en: "Where's your home?", cn: "你的家在哪里？" },
      { en: "People live in all kinds of homes.", cn: "人们居住在各种各样的家里。" },
      { en: "Some live in flats and some live in houses.", cn: "有些人住公寓里，有些人住在独栋房子里。" },
      { en: "Some homes are big, and some are small.", cn: "有些人的家是大的，有些人的家是小的。" },
      { en: "Some homes are in cities, and some are in the country.", cn: "有些家在城市里，有些家在乡村。" },
      { en: "There are a lot of people, streets and big buildings in cities.", cn: "城市里有大量人、街道和高楼。" },
      { en: "Many people live in flats.", cn: "很多人住在公寓里。" },
      { en: "In the country, there are farms.", cn: "乡村里有农场。" },
      { en: "People live in houses.", cn: "人们住在独栋房子里。" },
      { en: "Where do you live, Ningning?", cn: "你住在哪里，宁宁？" },
      { en: "I live in Shenzhen. Shenzhen is a big city.", cn: "我住在深圳。深圳是个大城市。" },
      { en: "I live on a farm in the country.", cn: "我住在乡村里的一个农场里。" },
      { en: "City Mouse lives in a city.", cn: "城市老鼠住在一个城市里。" },
      { en: "There are too many people and cars here.", cn: "这儿（城市）有很多人和车。" },
      { en: "Let me visit my friend in the country.", cn: "让我拜访一下我在城市里的朋友。" },
      { en: "City Mouse goes to visit his friend, Country Mouse.", cn: "城市老鼠去拜访他的朋友，乡村之鼠。" },
      { en: "Welcome to my home!", cn: "欢迎来我的家！" },
      { en: "In the country, they eat apples for dinner.", cn: "在乡村，它们吃苹果作为晚餐。" },
      { en: "It's quiet here, but it's not fun.", cn: "这儿很安静，但是不有趣。" },
      { en: "Come with me to the city!", cn: "和我一起去城市！" },
      { en: "In the city, they eat some nice food.", cn: "在城里，它们吃一些好食物。" },
      { en: "Have some cheese.", cn: "吃点芝士吧。" },
      { en: "Yummy, yummy! Listen! What can you hear?", cn: "美味，美味！听！你能听到什么？" },
      { en: "Now they are safe.", cn: "现在他们很安全。" },
      { en: "Come with me to the country.", cn: "和我一起去城市吧。" },
      { en: "The country is good for you, but the city is good for me.", cn: "乡村对你来说好，但是城市对我来说好。" },
      { en: "Two mice say goodbye.", cn: "两只老鼠互道再见。" },
      { en: "They go back to their homes.", cn: "他们返回了他们的家。" },
    ],
    grammar: [
      {
        title: "Where do you live?",
        content: [
          "Asking location: Where do you live?",
          "Answer: I live in the country / a city.",
          "Third person: Where does she live? -> She lives in Shenzhen."
        ]
      },
      {
        title: "There is / There are",
        content: [
          "There is + singular/uncountable noun (e.g., There is a farm).",
          "There are + plural noun (e.g., There are a lot of people)."
        ]
      },
      {
        title: "Prepositions with 'live'",
        content: [
          "I live in a city.",
          "I live in the country.",
          "I live in a beautiful flat.",
          "I live in a big and quiet house."
        ]
      },
      {
        title: "Word Usage: country",
        content: [
          "Meaning 1: 'Nation' (Countable) - There are many countries in the world. I live in China.",
          "Meaning 2: 'Countryside' (Uncountable) - I live in the country. This is my new house."
        ]
      },
      {
        title: "Usage of 'Some'",
        content: [
          "Use in first clause, can omit noun in second clause.",
          "Example: Some people live in flats and some (people) live in houses.",
          "Example: Some homes are in cities, and some are in the country."
        ]
      },
      {
        title: "Many vs Much vs A lot of",
        content: [
          "many + countable nouns (many people)",
          "much + uncountable nouns (much water)",
          "a lot of / lots of + countable OR uncountable nouns",
          "Example: There are a lot of people in cities. There is a lot of water in the bottle."
        ]
      }
    ],
    cloze: [
      {
        question: "I live in the _____. It is quiet but not fun.",
        options: ["country", "city", "street", "car"],
        answer: "country"
      },
      {
        question: "There _____ a lot of big buildings in the city.",
        options: ["are", "is", "am", "be"],
        answer: "are"
      },
      {
        question: "Some people live in flats, and _____ live in houses.",
        options: ["some", "any", "one", "that"],
        answer: "some"
      },
      {
        question: "Where _____ you live? I live in Star Village.",
        options: ["do", "does", "are", "is"],
        answer: "do"
      },
      {
        question: "There is a _____ near my home.",
        options: ["farm", "people", "streets", "cars"],
        answer: "farm"
      },
      {
        question: "City Mouse lives in a city. There are too many _____ and cars.",
        options: ["people", "cows", "sheep", "quiet"],
        answer: "people"
      }
    ],
    comprehension: [
      {
        passage: "City Mouse goes to visit his friend, Country Mouse. In the country, they eat apples for dinner. City Mouse thinks it is quiet but not fun.",
        question: "What do the mice eat for dinner in the country?",
        options: ["Apples", "Cheese", "Cake", "Bread"],
        answer: "Apples"
      },
      {
        passage: "City Mouse says: 'Come with me to the city! In the city, they eat some nice food.' So they go to the city. They eat cheese.",
        question: "What nice food do they eat in the city?",
        options: ["Cheese", "Apples", "Grass", "Rice"],
        answer: "Cheese"
      },
      {
        passage: "There are a lot of people, streets and big buildings in cities. Many people live in flats.",
        question: "What can you see in cities?",
        options: ["Big buildings", "Many farms", "Small houses", "Quiet places"],
        answer: "Big buildings"
      },
      {
        passage: "In the city, there is a cat. The mice are afraid. Country Mouse says: 'The country is good for you, but the city is good for me.' He goes back home.",
        question: "Why does Country Mouse go back home?",
        options: ["Because the city is not safe", "Because he hates cheese", "Because he likes cars", "Because he is tired"],
        answer: "Because the city is not safe"
      }
    ]
  },
  {
    id: 2,
    title: "Unit 2",
    subtitle: "Where do animals live?",
    description: "Explore animal habitats and possessives.",
    vocabulary: [
      { en: "eagle", cn: "老鹰", phonetic: "/ˈiːɡl/", phonics: "ea-gle", category: "core" },
      { en: "nest", cn: "巢穴", phonetic: "/nest/", phonics: "n-est", category: "core" },
      { en: "safe", cn: "安全的", phonetic: "/seɪf/", phonics: "sa-fe", category: "core" },
      { en: "hive", cn: "蜂巢", phonetic: "/haɪv/", phonics: "hi-ve", category: "core" },
      { en: "make honey", cn: "酿蜜", phonetic: "/meɪk ˈhʌni/", phonics: "make hon-ey", category: "core" },
      { en: "owl", cn: "猫头鹰", phonetic: "/aʊl/", phonics: "ow-l", category: "core" },
      { en: "their", cn: "他/她/它们的", phonetic: "/ðeə(r)/", phonics: "th-eir", category: "core" },
      { en: "there", cn: "那里；在那里", phonetic: "/ðeə(r)/", phonics: "th-ere", category: "core" },
      { en: "under", cn: "在...下面", phonetic: "/ˈʌndə(r)/", phonics: "un-der", category: "core" },
      { en: "honeybee", cn: "蜜蜂", phonetic: "/ˈhʌnibiː/", phonics: "hon-ey-bee", category: "core" },
      { en: "tree hole", cn: "树洞", phonetic: "/triː həʊl/", phonics: "tree ho-le", category: "core" },
      { en: "snake", cn: "蛇", phonetic: "/sneɪk/", phonics: "sna-ke", category: "core" },
      { en: "at night", cn: "晚上", phonetic: "/ət naɪt/", phonics: "at ni-ght", category: "core" },
      { en: "goldfish", cn: "金鱼", phonetic: "/ˈɡəʊldfɪʃ/", phonics: "gold-fish", category: "supplementary" },
      { en: "baby eagle", cn: "雏鹰", phonetic: "/ˈbeɪbi ˈiːɡl/", phonics: "ba-by ea-gle", category: "supplementary" },
      { en: "take care of", cn: "照顾", phonetic: "/teɪk keə(r) ɒv/", phonics: "take care of", category: "supplementary" },
      { en: "amazing", cn: "令人惊奇的", phonetic: "/əˈmeɪzɪŋ/", phonics: "a-ma-zing", category: "supplementary" },
      { en: "other", cn: "其它的", phonetic: "/ˈʌðə(r)/", phonics: "o-ther", category: "supplementary" },
      { en: "pond", cn: "池塘", phonetic: "/pɒnd/", phonics: "p-o-nd", category: "supplementary" },
      { en: "up in a tree", cn: "在树上", phonetic: "/ʌp ɪn ə triː/", phonics: "up in a tree", category: "supplementary" },
      { en: "come out", cn: "出来", phonetic: "/kʌm aʊt/", phonics: "co-me out", category: "supplementary" },
      { en: "panda centre", cn: "熊猫中心", phonetic: "/ˈpændə ˈsentə(r)/", phonics: "pan-da cen-tre", category: "supplementary" },
      { en: "in the wild", cn: "在野外", phonetic: "/ɪn ðə waɪld/", phonics: "in the wi-ld", category: "supplementary" },
    ],
    sentences: [
      { en: "Where is Ms Fang?", cn: "方女士在哪里？ She's in the office." },
      { en: "Where are the honeybees?", cn: "蜜蜂在哪里？ They are in the hive." },
      { en: "Eagles live in big nests.", cn: "老鹰住在大的巢穴里。" },
      { en: "Where are their nests?", cn: "它们的窝在哪里？" },
      { en: "They are in the trees.", cn: "它们在树上。" },
      { en: "Some eagles are white and brown.", cn: "一些老鹰是白色和棕色的。" },
      { en: "They eat rabbits, frogs and birds.", cn: "它们吃兔子、青蛙和鸟。" },
      { en: "Where do owls live?", cn: "猫头鹰们住在哪里？" },
      { en: "They live in tree holes.", cn: "它们住在树洞里。" },
      { en: "They are safe there.", cn: "它们在那里很安全。" },
      { en: "Owls come out at night.", cn: "猫头鹰晚上出来（活动）。" },
      { en: "They eat mice and snakes.", cn: "它们捕食老鼠和蛇。" },
      { en: "Honeybees live in a hive.", cn: "蜜蜂们住在蜂巢中。" },
      { en: "There, they make honey.", cn: "在那里，它们酿造蜂蜜。" },
      { en: "They have food in winter.", cn: "它们在冬天有了食物。" },
      { en: "Honeybees have five eyes.", cn: "蜜蜂有五只眼睛。" },
      { en: "They can't see the colour red.", cn: "它们无法辨识红色。" },
      { en: "A panda mum has a baby in a panda centre.", cn: "一只熊猫妈妈在熊猫中心生了一只宝宝。" },
      { en: "People take care of him.", cn: "人们精心照顾他。" },
      { en: "They call him Taotao.", cn: "他们叫他淘淘。" },
      { en: "Taotao is one year old.", cn: "淘淘一岁了。" },
      { en: "He loves his mum.", cn: "他爱他的妈妈。" },
      { en: "Wow! Taotao is now a big strong panda.", cn: "哇！淘淘现在是一只高大强壮的熊猫了。" },
      { en: "Where is Taotao?", cn: "淘淘在哪里？" },
      { en: "He is up in a tree.", cn: "他在一棵高高的树上。" },
      { en: "Taotao now lives in the wild.", cn: "淘淘现在生活在野外。" },
      { en: "That is amazing!", cn: "那真是太棒了！" },
    ],
    grammar: [
      {
        title: "Where is / Where are",
        content: [
          "Singular: Where is...? -> It/He/She is... (Where is Ms Fang? She's in the office)",
          "Plural: Where are...? -> They are... (Where are the honeybees? They are in the hive)"
        ]
      },
      {
        title: "Possessives ('s)",
        content: [
          "Singular noun: the eagle's home (老鹰的家)",
          "Plural noun ending in s: the animals' home (动物们的家)",
          "Joint possession: Lily and Lucy's room (shared)",
          "Separate possession: Lily's and Lucy's rooms (separate)"
        ]
      },
      {
        title: "Animal Habitats",
        content: [
          "Eagles -> big nests",
          "Owls / Squirrels -> tree holes",
          "Honeybees -> hive",
          "Frogs -> ponds",
          "Rabbits -> caves",
          "Fish -> water",
          "Mice -> green grass"
        ]
      }
    ],
    cloze: [
      {
        question: "Owls live in tree _____.",
        options: ["holes", "nests", "water", "grass"],
        answer: "holes"
      },
      {
        question: "Honeybees make _____ in the hive.",
        options: ["honey", "milk", "tea", "cake"],
        answer: "honey"
      },
      {
        question: "Owls come out at _____.",
        options: ["night", "morning", "noon", "lunch"],
        answer: "night"
      },
      {
        question: "The eagle's nest is big. It is _____ in a tree.",
        options: ["up", "down", "under", "with"],
        answer: "up"
      },
      {
        question: "A panda mum has a baby in a panda _____.",
        options: ["centre", "school", "shop", "hive"],
        answer: "centre"
      },
      {
        question: "Honeybees have _____ eyes.",
        options: ["five", "two", "ten", "one"],
        answer: "five"
      }
    ],
    comprehension: [
      {
        passage: "A panda mum has a baby in a panda centre. People take care of him. They call him Taotao.",
        question: "Who takes care of the baby panda?",
        options: ["People", "Eagles", "Owls", "Mice"],
        answer: "People"
      },
      {
        passage: "Taotao is one year old. He is big and strong. Taotao now lives in the wild.",
        question: "Where does Taotao live now?",
        options: ["In the wild", "In a house", "In a flat", "In a box"],
        answer: "In the wild"
      },
      {
        passage: "Some eagles are white and brown. They eat rabbits, frogs and birds. They live in big nests.",
        question: "What do eagles eat?",
        options: ["Rabbits and birds", "Apples and bananas", "Grass and trees", "Rice and noodles"],
        answer: "Rabbits and birds"
      },
      {
        passage: "Honeybees have five eyes. They can't see the colour red. They live in a hive.",
        question: "What colour can honeybees NOT see?",
        options: ["Red", "Yellow", "Blue", "Black"],
        answer: "Red"
      }
    ]
  },
  {
    id: 3,
    title: "Unit 3",
    subtitle: "How do we use numbers?",
    description: "Maths, counting, and odd/even numbers.",
    vocabulary: [
      { en: "plus", cn: "加；加号", phonetic: "/plʌs/", phonics: "pl-us", category: "core" },
      { en: "minus", cn: "减；减号", phonetic: "/ˈmaɪnəs/", phonics: "mi-nus", category: "core" },
      { en: "use", cn: "使用", phonetic: "/juːz/", phonics: "u-se", category: "core" },
      { en: "thing", cn: "东西；事物", phonetic: "/θɪŋ/", phonics: "th-ing", category: "core" },
      { en: "how many", cn: "多少", phonetic: "/haʊ ˈmeni/", phonics: "how ma-ny", category: "core" },
      { en: "equal", cn: "等于", phonetic: "/ˈiːkwəl/", phonics: "e-qual", category: "core" },
      { en: "odd numbers", cn: "奇数", phonetic: "/ɒd ˈnʌmbəz/", phonics: "odd num-bers", category: "core" },
      { en: "help", cn: "帮助", phonetic: "/help/", phonics: "h-el-p", category: "core" },
      { en: "say", cn: "说", phonetic: "/seɪ/", phonics: "s-ay", category: "core" },
      { en: "answer", cn: "答案；回答", phonetic: "/ˈɑːnsə(r)/", phonics: "an-swer", category: "core" },
      { en: "even numbers", cn: "偶数", phonetic: "/ˈiːvn ˈnʌmbəz/", phonics: "e-ven num-bers", category: "core" },
      { en: "count", cn: "数数", phonetic: "/kaʊnt/", phonics: "c-ou-nt", category: "core" },
      { en: "every day", cn: "每天", phonetic: "/ˈevri deɪ/", phonics: "ev-ery day", category: "core" },
      { en: "Maths", cn: "数学", phonetic: "/mæθs/", phonics: "ma-ths", category: "supplementary" },
      { en: "guess", cn: "猜测", phonetic: "/ɡes/", phonics: "gu-ess", category: "supplementary" },
      { en: "life(lives)", cn: "生活", phonetic: "/laɪf/ (/lɪvz/)", phonics: "li-fe", category: "supplementary" },
      { en: "fruit salad", cn: "水果沙拉", phonetic: "/fruːt ˈsæləd/", phonics: "fruit sal-ad", category: "supplementary" },
      { en: "know", cn: "知道", phonetic: "/nəʊ/", phonics: "kn-ow", category: "supplementary" },
      { en: "everything", cn: "每件事", phonetic: "/ˈevriθɪŋ/", phonics: "ev-ery-thing", category: "supplementary" },
      { en: "correct answer", cn: "正确答案", phonetic: "/kəˈrekt ˈɑːnsə(r)/", phonics: "cor-rect an-swer", category: "supplementary" },
      { en: "favourite", cn: "最喜欢的", phonetic: "/ˈfeɪvərɪt/", phonics: "fa-vou-rite", category: "supplementary" },
      { en: "daily lives", cn: "日常生活", phonetic: "/ˈdeɪli lɪvz/", phonics: "dai-ly lives", category: "supplementary" },
      { en: "tell the time", cn: "辨认时间", phonetic: "/tel ðə taɪm/", phonics: "tell the ti-me", category: "supplementary" },
      { en: "phone numbers", cn: "电话号码", phonetic: "/fəʊn ˈnʌmbəz/", phonics: "pho-ne num-bers", category: "supplementary" },
      { en: "price", cn: "价格", phonetic: "/praɪs/", phonics: "pr-i-ce", category: "supplementary" },
      { en: "heading", cn: "标题", phonetic: "/ˈhedɪŋ/", phonics: "head-ing", category: "supplementary" },
      { en: "think", cn: "思考；认为", phonetic: "/θɪŋk/", phonics: "th-ink", category: "supplementary" },
      { en: "together", cn: "一起", phonetic: "/təˈɡeðə(r)/", phonics: "to-ge-ther", category: "supplementary" },
      { en: "clock", cn: "闹钟", phonetic: "/klɒk/", phonics: "cl-ock", category: "supplementary" },
      { en: "supermarket", cn: "超市", phonetic: "/ˈsuːpəmɑːkɪt/", phonics: "su-per-mar-ket", category: "supplementary" },
      { en: "without", cn: "没有", phonetic: "/wɪˈðaʊt/", phonics: "with-out", category: "supplementary" },
    ],
    sentences: [
      { en: "Twelve plus seven equals nineteen.", cn: "12 + 7 = 19" },
      { en: "Fourteen minus one equals thirteen.", cn: "14 - 1 = 13" },
      { en: "The answer is an odd number.", cn: "答案是个奇数。" },
      { en: "One, three, five, seven and nine are odd numbers.", cn: "1, 3, 5, 7, 9 都是奇数。" },
      { en: "The answer is an even number.", cn: "答案是个偶数。" },
      { en: "Two, four, six, eight and ten are even numbers.", cn: "2, 4, 6, 8, 10 都是偶数。" },
      { en: "How many apples do we have?", cn: "我们有多少个苹果？" },
      { en: "We have ten apples.", cn: "我们有十个苹果。" },
      { en: "We don't have ten apples. We have two.", cn: "我们没有十个苹果。我们有两个。" },
      { en: "Look at the numbers.", cn: "看看这些数字。" },
      { en: "Some numbers are even, and some numbers are odd.", cn: "一些数字是偶数，一些数字是奇数。" },
      { en: "The even numbers are blue, and the odd numbers are red.", cn: "偶数是蓝色的，奇数是红色的。" },
      { en: "We use numbers every day. They help us count things.", cn: "我们每天都使用数字。它们帮我们数东西。" },
      { en: "You have five orange pencils. I have six green pencils.", cn: "你有五个橙色的铅笔。我有六只绿色的铅笔。" },
      { en: "How many pencils do we have together?", cn: "我们一共有多少只铅笔？" },
      { en: "We have eleven pencils.", cn: "我们有十一只铅笔。" },
      { en: "We say, \"Five plus six equals eleven.\"", cn: "我们说：“五加六等于十一。”" },
      { en: "You have five apples. Your sister comes and eats one apple.", cn: "你有五个苹果。你的姐姐来吃掉了一个苹果。" },
      { en: "Now how many apples do you have?", cn: "现在你有几个苹果？" },
      { en: "I have four apples now.", cn: "我现在有四个苹果。" },
      { en: "We say, \"Five minus one equals four.\"", cn: "我们说：“五减一等于四。”" },
      { en: "Numbers help us count things.", cn: "数字帮我们计数。" },
      { en: "Numbers in our lives", cn: "生活中的数字" },
      { en: "What's the time?", cn: "几点了？" },
      { en: "We use numbers all the time.", cn: "我们一直在使用数字。" },
      { en: "We use numbers to tell the time.", cn: "我们用数字来辨别时间。" },
      { en: "The numbers on the clock help us know the time.", cn: "钟上的数字帮助我们知晓时间。" },
      { en: "We call people on their phone numbers.", cn: "我们用他们的电话号码呼叫人们。" },
      { en: "Then we can talk to them on the phone.", cn: "然后我们在电话上和他们交谈。" },
      { en: "We use numbers in the supermarket.", cn: "我们在超市里使用数字。" },
      { en: "Everything in the supermarket has a price.", cn: "超市里的每件物品都有一个标价。" },
    ],
    grammar: [
      {
        title: "How questions",
        content: [
          "How: 如何；怎样 (How do we use numbers?)",
          "How many + countable noun: How many apples do we have?",
          "How much + uncountable noun: How much water is there...?",
          "How old: Age (How old is Mingming?)"
        ]
      },
      {
        title: "Negative Forms",
        content: [
          "be + not (am not, isn't, aren't): I am not a girl.",
          "can + not (cannot): He cannot count.",
          "do + not (don't) - before verbs: We don't have ten apples."
        ]
      }
    ],
    cloze: [
      {
        question: "Five plus six _____ eleven.",
        options: ["equals", "minus", "live", "count"],
        answer: "equals"
      },
      {
        question: "Numbers help us _____ things every day.",
        options: ["count", "eat", "fly", "sleep"],
        answer: "count"
      },
      {
        question: "The _____ numbers are red, and even numbers are blue.",
        options: ["odd", "bad", "tall", "short"],
        answer: "odd"
      },
      {
        question: "We use numbers to tell the _____. Look at the clock.",
        options: ["time", "water", "food", "dog"],
        answer: "time"
      },
      {
        question: "Everything in the supermarket has a _____.",
        options: ["price", "nest", "face", "time"],
        answer: "price"
      },
      {
        question: "Fourteen _____ one equals thirteen.",
        options: ["minus", "plus", "and", "with"],
        answer: "minus"
      }
    ],
    comprehension: [
      {
        passage: "We use numbers all the time. The numbers on the clock help us know the time.",
        question: "What helps us know the time?",
        options: ["Numbers on the clock", "Numbers on the phone", "Numbers in the book", "Numbers in the sky"],
        answer: "Numbers on the clock"
      },
      {
        passage: "We use numbers in the supermarket. Everything in the supermarket has a price.",
        question: "Where do we use numbers to see the price?",
        options: ["In the supermarket", "In the park", "In the bedroom", "In the forest"],
        answer: "In the supermarket"
      },
      {
        passage: "One, three, five are odd numbers. Two, four, six are even numbers.",
        question: "Is 'five' an odd or even number?",
        options: ["Odd", "Even", "Big", "Small"],
        answer: "Odd"
      },
      {
        passage: "You have five apples. Your sister eats one. Five minus one equals four.",
        question: "How many apples do you have now?",
        options: ["Four", "Five", "Six", "One"],
        answer: "Four"
      }
    ]
  },
  {
    id: 4,
    title: "Unit 4",
    subtitle: "What do we buy?",
    description: "Shopping, prices, and quantities.",
    vocabulary: [
      { en: "supermarket", cn: "超市", phonetic: "/ˈsuːpəmɑːkɪt/", phonics: "su-per-mar-ket", category: "core" },
      { en: "a bottle of juice", cn: "一瓶果汁", phonetic: "/ə ˈbɒtl ɒv dʒuːs/", phonics: "a bot-tle of juice", category: "core" },
      { en: "need", cn: "需要", phonetic: "/niːd/", phonics: "n-eed", category: "core" },
      { en: "team", cn: "队；组", phonetic: "/tiːm/", phonics: "t-ea-m", category: "core" },
      { en: "bread", cn: "面包", phonetic: "/bred/", phonics: "br-ea-d", category: "core" },
      { en: "share", cn: "分享", phonetic: "/ʃeə(r)/", phonics: "sh-are", category: "core" },
      { en: "a bar of chocolate", cn: "一块巧克力", phonetic: "/ə bɑː(r) ɒv ˈtʃɒklət/", phonics: "a bar of choc-o-late", category: "core" },
      { en: "All right", cn: "好的", phonetic: "/ɔːl raɪt/", phonics: "all right", category: "core" },
      { en: "a bag of rice", cn: "一袋米", phonetic: "/ə bæɡ ɒv raɪs/", phonics: "a bag of rice", category: "core" },
      { en: "buy", cn: "购买", phonetic: "/baɪ/", phonics: "b-uy", category: "core" },
      { en: "shopping list", cn: "购物单", phonetic: "/ˈʃɒpɪŋ lɪst/", phonics: "shop-ping list", category: "core" },
      { en: "faster", cn: "更快的", phonetic: "/ˈfɑːstə(r)/", phonics: "fas-ter", category: "core" },
      { en: "win", cn: "获胜", phonetic: "/wɪn/", phonics: "w-in", category: "core" },
      { en: "water", cn: "水；给...浇水", phonetic: "/ˈwɔːtə(r)/", phonics: "wa-ter", category: "core" },
      { en: "a box of eggs", cn: "一盒鸡蛋", phonetic: "/ə bɒks ɒv eɡz/", phonics: "a box of eggs", category: "core" },
      { en: "sell", cn: "出售", phonetic: "/sel/", phonics: "s-ell", category: "core" },
      { en: "each", cn: "每个", phonetic: "/iːtʃ/", phonics: "ea-ch", category: "core" },
      { en: "candy", cn: "糖果", phonetic: "/ˈkændi/", phonics: "can-dy", category: "core" },
      { en: "still", cn: "还；仍然", phonetic: "/stɪl/", phonics: "st-ill", category: "core" },
      { en: "how much", cn: "多少钱；多少", phonetic: "/haʊ mʌtʃ/", phonics: "how much", category: "core" },
      { en: "Here they are", cn: "它们在这里", phonetic: "/hɪə(r) ðeɪ ɑː(r)/", phonics: "here they are", category: "core" },
      { en: "What would you like?", cn: "你想要什么？", phonetic: "/wɒt wʊd ju laɪk/", phonics: "what would you like", category: "core" },
      { en: "shop", cn: "商店", phonetic: "/ʃɒp/", phonics: "sh-op", category: "supplementary" },
      { en: "game", cn: "游戏", phonetic: "/ɡeɪm/", phonics: "ga-me", category: "supplementary" },
      { en: "picnic", cn: "野餐", phonetic: "/ˈpɪknɪk/", phonics: "pic-nic", category: "supplementary" },
      { en: "cow", cn: "奶牛", phonetic: "/kaʊ/", phonics: "c-ow", category: "supplementary" },
      { en: "dance", cn: "跳舞；舞会", phonetic: "/dɑːns/", phonics: "dan-ce", category: "supplementary" },
      { en: "go shopping", cn: "购物", phonetic: "/ɡəʊ ˈʃɒpɪŋ/", phonics: "go shop-ping", category: "supplementary" },
      { en: "yuan", cn: "元（人民币）", phonetic: "/juˈɑːn/", phonics: "yu-an", category: "supplementary" },
      { en: "usually", cn: "通常", phonetic: "/ˈjuːʒuəli/", phonics: "u-su-al-ly", category: "supplementary" },
      { en: "give milk", cn: "产奶", phonetic: "/ɡɪv mɪlk/", phonics: "give milk", category: "supplementary" },
      { en: "have an idea", cn: "有个主意", phonetic: "/hæv ən aɪˈdɪə/", phonics: "have an i-de-a", category: "supplementary" },
      { en: "sell", cn: "卖", phonetic: "/sel/", phonics: "s-ell", category: "supplementary" },
      { en: "all", cn: "所有的", phonetic: "/ɔːl/", phonics: "a-ll", category: "supplementary" },
      { en: "farmer", cn: "农民", phonetic: "/ˈfɑːmə(r)/", phonics: "far-mer", category: "supplementary" },
      { en: "wife", cn: "妻子", phonetic: "/waɪf/", phonics: "wi-fe", category: "supplementary" },
      { en: "buy ...back", cn: "买回...", phonetic: "/baɪ ... bæk/", phonics: "buy back", category: "supplementary" },
    ],
    sentences: [
      { en: "What would you like?", cn: "你想要什么？" },
      { en: "I'd like some apples.", cn: "我想要些苹果。" },
      { en: "How much is the milk?", cn: "牛奶多少钱？ It's thirteen yuan." },
      { en: "How much is this watch?", cn: "这块表多少钱？ It's five hundred yuan." },
      { en: "How much are the apples?", cn: "苹果多少钱？ They are twenty yuan." },
      { en: "Let's go shopping.", cn: "让我们去购物吧。" },
      { en: "We need to buy some food.", cn: "我们需要买一些食物。" },
      { en: "Let's play a game. We have 60 yuan.", cn: "我们玩一个游戏吧。我们有60元。" },
      { en: "Here's the shopping list for each team.", cn: "这是每个小组的购物清单。" },
      { en: "The faster team can buy some candy.", cn: "更快的小组可以买一些糖果。" },
      { en: "We need some bread and a box of eggs.", cn: "我们需要一些面包和一盒鸡蛋。" },
      { en: "Here they are.", cn: "它们在这里。" },
      { en: "How much are the eggs?", cn: "鸡蛋多少钱？" },
      { en: "They're 15 yuan. And the bread is 12 yuan.", cn: "它们15元。面包12元。" },
      { en: "This bag of apples is 12 yuan.", cn: "这袋苹果12元。" },
      { en: "This bag of carrots is 5 yuan.", cn: "这袋胡萝卜5元。" },
      { en: "We win, Mum!", cn: "我们赢了，妈妈！" },
      { en: "We still have 16 yuan.", cn: "我们还有16元。" },
      { en: "What would you like, Chen Lei?", cn: "你想要什么，陈磊？" },
      { en: "I'd like a bar of chocolate.", cn: "我想要一块巧克力。" },
      { en: "I can share it with you all.", cn: "我可以和你们一起分享它。" },
      { en: "Farmer Thomas has a cow.", cn: "农夫托马斯有一头奶牛。" },
      { en: "It gives milk every day.", cn: "它每天产奶。" },
      { en: "His wife Rosa sells the milk.", cn: "他的妻子罗莎把牛奶卖出去。" },
      { en: "One day, Thomas asks Rosa to go to a dance.", cn: "有一天，托马斯邀请罗莎去参加舞会。" },
      { en: "\"No,\" says Rosa, \"I don't have a dress.\"", cn: "“不，”罗莎说，“我没有连衣裙。”" },
      { en: "Thomas has an idea.", cn: "托马斯有个主意。" },
      { en: "He sells the cow and buys a beautiful dress for Rosa.", cn: "他卖了奶牛，为罗莎买了一条漂亮的连衣裙。" },
      { en: "\"Look at the new dress, Rosa. We can go to the dance now,\" he says.", cn: "“看这条新裙子，罗莎。我们现在可以去舞会了，”他说。" },
      { en: "Rosa is angry!", cn: "罗莎生气了！" },
      { en: "Our cow gives us milk every day.", cn: "我们的奶牛每天给我们产奶。" },
      { en: "We sell the milk and buy food!", cn: "我们卖了这些牛奶才可以买食物！" },
      { en: "We can't eat the dress.", cn: "我们总不能吃裙子吧。" },
      { en: "We need our cow!", cn: "我们需要我们的奶牛！" },
      { en: "Thomas buys his cow back.", cn: "托马斯买回了他的奶牛。" },
    ],
    grammar: [
      {
        title: "Asking Price (How much...?)",
        content: [
          "Singular/Uncountable: How much is...? -> It's...",
          "Plural: How much are...? -> They are...",
          "Quantity check: How much water is there? -> There is only a little."
        ]
      },
      {
        title: "Measure Words",
        content: [
          "a bag of apples, a bottle of milk, a box of tomatoes",
          "a bar of chocolate, a pair of gloves, a piece of cake",
          "a cup of tea, a glass of water, a packet of cookies, a loaf of bread"
        ]
      },
      {
        title: "Plural Measure Words",
        content: [
          "two bags of rice",
          "two boxes of eggs",
          "three bottles of juice",
          "four glasses of water",
          "two loaves of bread"
        ]
      }
    ],
    cloze: [
      {
        question: "I'd like a _____ of chocolate.",
        options: ["bar", "bag", "bottle", "pair"],
        answer: "bar"
      },
      {
        question: "How _____ are the apples?",
        options: ["much", "many", "old", "big"],
        answer: "much"
      },
      {
        question: "We need to _____ some food from the supermarket.",
        options: ["buy", "fly", "sing", "dance"],
        answer: "buy"
      },
      {
        question: "How _____ is the milk? It's five yuan.",
        options: ["much", "many", "tall", "long"],
        answer: "much"
      },
      {
        question: "A _____ of milk is on the table.",
        options: ["bottle", "bar", "loaf", "pair"],
        answer: "bottle"
      },
      {
        question: "The eggs are 15 yuan. The bread is 12 yuan. They are _____ yuan.",
        options: ["27", "12", "15", "3"],
        answer: "27"
      }
    ],
    comprehension: [
      {
        passage: "Farmer Thomas has a cow. It gives milk every day. His wife Rosa sells the milk.",
        question: "What does the cow give every day?",
        options: ["Milk", "Juice", "Water", "Eggs"],
        answer: "Milk"
      },
      {
        passage: "Thomas sells the cow and buys a beautiful dress for Rosa. Rosa is angry! 'We can't eat the dress. We need our cow!'",
        question: "Why is Rosa angry?",
        options: ["She needs the cow", "She doesn't like the dress", "She is tired", "She is hungry"],
        answer: "She needs the cow"
      },
      {
        passage: "We have a shopping list. We need some bread and a box of eggs. The eggs are 15 yuan.",
        question: "What do they need to buy?",
        options: ["Bread and eggs", "Cars and bikes", "Toys and games", "Milk and tea"],
        answer: "Bread and eggs"
      },
      {
        passage: "This bag of carrots is 5 yuan. This bag of apples is 12 yuan.",
        question: "How much are the carrots?",
        options: ["5 yuan", "12 yuan", "17 yuan", "7 yuan"],
        answer: "5 yuan"
      }
    ]
  },
  {
    id: 5,
    title: "Unit 5",
    subtitle: "How are the seasons different?",
    description: "Seasons, weather patterns, and nature.",
    vocabulary: [
      { en: "spring", cn: "春天", phonetic: "/sprɪŋ/", phonics: "spr-ing", category: "core" },
      { en: "hot", cn: "炎热的", phonetic: "/hɒt/", phonics: "h-ot", category: "core" },
      { en: "winter", cn: "冬天", phonetic: "/ˈwɪntə(r)/", phonics: "win-ter", category: "core" },
      { en: "season", cn: "季节", phonetic: "/ˈsiːzn/", phonics: "sea-son", category: "core" },
      { en: "get", cn: "变得", phonetic: "/ɡet/", phonics: "g-et", category: "core" },
      { en: "fall", cn: "落下", phonetic: "/fɔːl/", phonics: "f-all", category: "core" },
      { en: "snow", cn: "下雪", phonetic: "/snəʊ/", phonics: "sn-ow", category: "core" },
      { en: "warm", cn: "温暖的", phonetic: "/wɔːm/", phonics: "w-ar-m", category: "core" },
      { en: "autumn", cn: "秋天", phonetic: "/ˈɔːtəm/", phonics: "au-tumn", category: "core" },
      { en: "cold", cn: "寒冷的", phonetic: "/kəʊld/", phonics: "c-old", category: "core" },
      { en: "year", cn: "年", phonetic: "/jɪə(r)/", phonics: "y-ear", category: "core" },
      { en: "usually", cn: "通常", phonetic: "/ˈjuːʒuəli/", phonics: "u-su-al-ly", category: "core" },
      { en: "turn", cn: "（使）变成", phonetic: "/tɜːn/", phonics: "t-urn", category: "core" },
      { en: "then", cn: "然后", phonetic: "/ðen/", phonics: "th-en", category: "core" },
      { en: "summer", cn: "夏天", phonetic: "/ˈsʌmə(r)/", phonics: "sum-mer", category: "core" },
      { en: "cool", cn: "凉爽的", phonetic: "/kuːl/", phonics: "c-ool", category: "core" },
      { en: "parent", cn: "父亲或母亲", phonetic: "/ˈpeərənt/", phonics: "pa-rent", category: "core" },
      { en: "grow", cn: "（使）生长", phonetic: "/ɡrəʊ/", phonics: "gr-ow", category: "core" },
      { en: "after", cn: "在...之后", phonetic: "/ˈɑːftə(r)/", phonics: "af-ter", category: "core" },
      { en: "often", cn: "经常", phonetic: "/ˈɒfn/", phonics: "of-ten", category: "core" },
      { en: "begin", cn: "开始", phonetic: "/bɪˈɡɪn/", phonics: "be-gin", category: "core" },
      { en: "different", cn: "不同的", phonetic: "/ˈdɪfrənt/", phonics: "dif-fer-ent", category: "supplementary" },
      { en: "take a trip", cn: "短途旅行", phonetic: "/teɪk ə trɪp/", phonics: "take a trip", category: "supplementary" },
      { en: "each", cn: "每个", phonetic: "/iːtʃ/", phonics: "ea-ch", category: "supplementary" },
      { en: "until", cn: "直到", phonetic: "/ənˈtɪl/", phonics: "un-til", category: "supplementary" },
      { en: "activity", cn: "活动", phonetic: "/ækˈtɪvəti/", phonics: "ac-tiv-i-ty", category: "supplementary" },
      { en: "caption", cn: "文字说明", phonetic: "/ˈkæpʃn/", phonics: "cap-tion", category: "supplementary" },
      { en: "leaf (leaves)", cn: "树叶", phonetic: "/liːf/ (/liːvz/)", phonics: "l-ea-f", category: "supplementary" },
      { en: "favourite", cn: "最喜欢的", phonetic: "/ˈfeɪvərɪt/", phonics: "fa-vou-rite", category: "supplementary" },
      { en: "outside", cn: "在外面", phonetic: "/ˌaʊtˈsaɪd/", phonics: "out-side", category: "supplementary" },
      { en: "build", cn: "建造", phonetic: "/bɪld/", phonics: "bui-ld", category: "supplementary" },
      { en: "kid", cn: "孩子", phonetic: "/kɪd/", phonics: "k-id", category: "supplementary" },
      { en: "change", cn: "改变", phonetic: "/tʃeɪndʒ/", phonics: "ch-an-ge", category: "supplementary" },
      { en: "wait", cn: "等待", phonetic: "/weɪt/", phonics: "w-ai-t", category: "supplementary" },
      { en: "weather", cn: "天气", phonetic: "/ˈweðə(r)/", phonics: "wea-ther", category: "supplementary" },
    ],
    sentences: [
      { en: "What season is it?", cn: "现在是什么季节？ It's spring." },
      { en: "How's the weather in spring?", cn: "春天天气怎么样？ It's warm and rainy." },
      { en: "It gets hot. / It doesn't get hot.", cn: "天气变热。/ 天气没变热。" },
      { en: "It snows in winter. / It doesn't snow in summer.", cn: "冬天下雪。/ 夏天不下雪。" },
      { en: "There are four seasons in a year: spring, summer, autumn and winter.", cn: "一年有四季：春夏秋冬。" },
      { en: "Plants grow in spring.", cn: "植物在春天生长。" },
      { en: "Spring is a season for growing. It gets warm.", cn: "春天是生长的季节。天变暖了。" },
      { en: "It usually rains a lot.", cn: "天气（春天）通常下很多雨。" },
      { en: "The rain helps plants grow.", cn: "雨水帮助植物生长。" },
      { en: "Summer days are long and hot.", cn: "夏天的白天又长又热。" },
      { en: "Summer comes after spring. It gets hot.", cn: "夏天在春天之后到来。天变热了。" },
      { en: "The days are long and nights are short.", cn: "（夏天）白天很长晚上很短。" },
      { en: "The sun helps fruit and flowers grow.", cn: "太阳帮助果实和花朵生长。" },
      { en: "Leaves fall in autumn.", cn: "树叶在秋天凋落。" },
      { en: "Autumn comes after summer. It gets cool.", cn: "秋天在夏天之后到来。天变凉快了。" },
      { en: "Leaves turn red, yellow and orange.", cn: "树叶变红、变黄或变橙色。" },
      { en: "Winter days are short and cold.", cn: "冬天的白天又短又冷。" },
      { en: "Winter comes after autumn.", cn: "冬天在秋天之后到来。" },
      { en: "The days are short and the nights are long.", cn: "（冬天）白天很短晚上很长。" },
      { en: "It gets cold and and it often snows!", cn: "天变冷并且经常下雪。" },
      { en: "Many trees don't have leaves.", cn: "许多树没了树叶。" },
      { en: "The seasons begin again.", cn: "四季（循环）又开始了。" },
      { en: "I have an apple tree.", cn: "我有一颗苹果树。" },
      { en: "There are lots of flowers on my apple tree.", cn: "我的苹果树上有大量的花。" },
      { en: "Honeybees look for food.", cn: "蜜蜂寻找食物。" },
      { en: "I build a tree house in my apple tree.", cn: "我在我的苹果树上建造了一座树屋。" },
      { en: "I watch small apples grow.", cn: "我观看小苹果的生长。" },
      { en: "My apple tree now has big, red apples.", cn: "我的苹果树现在结了有大又红的苹果。" },
      { en: "My family and I make apple pies.", cn: "我的家人和我一起制作苹果派。" },
      { en: "There is lots of snow.", cn: "（地上）有好多的雪。" },
      { en: "I make a snowman.", cn: "我做了个雪人。" },
      { en: "There are no leaves on the apple tree now.", cn: "苹果树上现在没有树叶了。" },
    ],
    grammar: [
      {
        title: "help sb/sth do sth",
        content: [
          "The rain helps plants grow.",
          "The sun helps fruit and flowers grow."
        ]
      },
      {
        title: "Third Person Singular (Present Simple)",
        content: [
          "Rule 1: Add 's' (get -> gets, rain -> rains)",
          "Rule 2: Add 'es' for endings s, x, sh, ch (watch -> watches, pass -> passes)",
          "Rule 3: 'o' endings add 'es' (do -> does, go -> goes)",
          "Rule 4: Consonant + y -> ies (study -> studies, fly -> flies)",
          "Irregular: have -> has"
        ]
      }
    ],
    cloze: [
      {
        question: "Leaves _____ in autumn.",
        options: ["fall", "jump", "run", "swim"],
        answer: "fall"
      },
      {
        question: "It is _____ in winter. It often snows.",
        options: ["cold", "hot", "warm", "green"],
        answer: "cold"
      },
      {
        question: "Summer comes _____ spring.",
        options: ["after", "before", "with", "in"],
        answer: "after"
      },
      {
        question: "Plants _____ in spring because it is warm.",
        options: ["grow", "sleep", "run", "fly"],
        answer: "grow"
      },
      {
        question: "The rain _____ plants grow.",
        options: ["helps", "make", "let", "see"],
        answer: "helps"
      },
      {
        question: "In summer, the days are _____ and the nights are short.",
        options: ["long", "short", "small", "cold"],
        answer: "long"
      }
    ],
    comprehension: [
      {
        passage: "I have an apple tree. I build a tree house in my apple tree. I watch small apples grow.",
        question: "What does the boy build in the apple tree?",
        options: ["A tree house", "A car", "A boat", "A nest"],
        answer: "A tree house"
      },
      {
        passage: "There is lots of snow in winter. I make a snowman. There are no leaves on the apple tree now.",
        question: "What does the boy make with the snow?",
        options: ["A snowman", "A cake", "A ball", "A house"],
        answer: "A snowman"
      },
      {
        passage: "Autumn comes after summer. It gets cool. Leaves turn red, yellow and orange.",
        question: "What happens to the leaves in autumn?",
        options: ["They turn red, yellow and orange", "They turn blue", "They grow big", "They stay green"],
        answer: "They turn red, yellow and orange"
      },
      {
        passage: "My apple tree now has big, red apples. My family and I make apple pies.",
        question: "What do they make with the apples?",
        options: ["Apple pies", "Apple juice", "Apple jam", "Apple cake"],
        answer: "Apple pies"
      }
    ]
  },
  {
    id: 6,
    title: "Unit 6",
    subtitle: "What's amazing about plants?",
    description: "Plant life cycles, parts, and growing vegetables.",
    vocabulary: [
      { en: "flower", cn: "花", phonetic: "/ˈflaʊə(r)/", phonics: "flow-er", category: "core" },
      { en: "soil", cn: "土壤", phonetic: "/sɔɪl/", phonics: "s-oi-l", category: "core" },
      { en: "put", cn: "放", phonetic: "/pʊt/", phonics: "p-u-t", category: "core" },
      { en: "tall", cn: "高的", phonetic: "/tɔːl/", phonics: "t-all", category: "core" },
      { en: "amazing", cn: "令人惊叹的", phonetic: "/əˈmeɪzɪŋ/", phonics: "a-ma-zing", category: "core" },
      { en: "fruit", cn: "果实；水果", phonetic: "/fruːt/", phonics: "fr-ui-t", category: "core" },
      { en: "sunflower", cn: "向日葵", phonetic: "/ˈsʌnflaʊə(r)/", phonics: "sun-flow-er", category: "core" },
      { en: "plant", cn: "植物；种植", phonetic: "/plɑːnt/", phonics: "pl-ant", category: "core" },
      { en: "round", cn: "圆形的", phonetic: "/raʊnd/", phonics: "r-ou-nd", category: "core" },
      { en: "leaf", cn: "叶子", phonetic: "/liːf/", phonics: "l-ea-f", category: "core" },
      { en: "seed", cn: "种子", phonetic: "/siːd/", phonics: "s-ee-d", category: "core" },
      { en: "root", cn: "根", phonetic: "/ruːt/", phonics: "r-oo-t", category: "core" },
      { en: "oil", cn: "食用油", phonetic: "/ɔɪl/", phonics: "oi-l", category: "core" },
      { en: "stem", cn: "茎", phonetic: "/stem/", phonics: "st-em", category: "supplementary" },
      { en: "water", cn: "给...浇水；水", phonetic: "/ˈwɔːtə(r)/", phonics: "wa-ter", category: "supplementary" },
      { en: "useful", cn: "有用的", phonetic: "/ˈjuːsfl/", phonics: "use-ful", category: "supplementary" },
      { en: "mint", cn: "薄荷", phonetic: "/mɪnt/", phonics: "m-in-t", category: "supplementary" },
      { en: "more", cn: "更多的", phonetic: "/mɔː(r)/", phonics: "m-ore", category: "supplementary" },
      { en: "grow down", cn: "向下生长", phonetic: "/ɡrəʊ daʊn/", phonics: "grow down", category: "supplementary" },
      { en: "be good for", cn: "对...有好处", phonetic: "/bi ɡʊd fɔː(r)/", phonics: "be good for", category: "supplementary" },
      { en: "taste", cn: "味道；品尝", phonetic: "/teɪst/", phonics: "ta-ste", category: "supplementary" },
      { en: "put... in ...", cn: "把...放入", phonetic: "/pʊt ɪn/", phonics: "put in", category: "supplementary" },
      { en: "make oil from", cn: "从...榨油", phonetic: "/meɪk ɔɪl frɒm/", phonics: "make oil from", category: "supplementary" },
      { en: "at home", cn: "在家", phonetic: "/ət həʊm/", phonics: "at ho-me", category: "supplementary" },
    ],
    sentences: [
      { en: "The plant grows.", cn: "植物生长。" },
      { en: "It has some roots.", cn: "它有一些根。" },
      { en: "It doesn't have roots.", cn: "它没有根。" },
      { en: "It has a flower.", cn: "它有一朵花。" },
      { en: "It doesn't have a flower.", cn: "它没有花。" },
      { en: "3rd May. I have some small black sunflower seeds.", cn: "5月3日。我有一些小小的黑色向日葵种子。" },
      { en: "I put a seed in the soil.", cn: "我把一颗种子放进土里。" },
      { en: "Mum waters it.", cn: "妈妈给它浇水。" },
      { en: "22nd May. Now the plant has some green leaves.", cn: "5月22日。现在向日葵有了一些绿叶。" },
      { en: "But I can't see the roots.", cn: "但是我看不见它的根。" },
      { en: "They grow down.", cn: "它们向下生长了。" },
      { en: "21st July. Now my sunflower is tall with a big yellow flower.", cn: "7月21日。现在我的向日葵长高了，有一朵大大的黄色花朵。" },
      { en: "The flower is round.", cn: "花朵是圆形的。" },
      { en: "My family love it.", cn: "我的家人都喜欢它。" },
      { en: "3rd September. My sunflower has a lot of seeds.", cn: "9月3日。我的向日葵结了很多种子。" },
      { en: "People can make oil from the seeds.", cn: "人们可以用这些种子榨油。" },
      { en: "Sunflowers are amazing!", cn: "向日葵真神奇！" },
      { en: "Carrots are good to eat.", cn: "胡萝卜很好吃。" },
      { en: "We can make carrot juice and carrot cake.", cn: "我们可以做胡萝卜汁和胡萝卜蛋糕。" },
      { en: "Carrots are good for our eyes.", cn: "胡萝卜对我们的眼睛有好处。" },
      { en: "Many people like tomatoes.", cn: "很多人喜欢西红柿。" },
      { en: "Some people grow them at home.", cn: "有些人在家里种植它们。" },
      { en: "We can use tomatoes to make soup and salad.", cn: "我们可以用西红柿做汤和沙拉。" },
      { en: "Mint has a special taste.", cn: "薄荷有独特的味道。" },
      { en: "We can drink mint tea or eat mint candy.", cn: "我们可以喝薄荷茶或吃薄荷糖。" },
      { en: "We also have mint ice cream.", cn: "我们还可以吃薄荷冰淇淋。" },
    ],
    grammar: [
      {
        title: "A lot of usage",
        content: [
          "a lot of = many (countable): The plant has a lot of leaves.",
          "a lot of = much (uncountable): There is a lot of water.",
          "Verb phrase: rain a lot (雨下得多)"
        ]
      },
      {
        title: "Dates & Ordinal Numbers",
        content: [
          "one -> first (1st)",
          "two -> second (2nd)",
          "three -> third (3rd)",
          "five -> fifth (5th)",
          "twelve -> twelfth (12th)",
          "twenty -> twentieth (20th)",
          "twenty-one -> twenty-first (21st)"
        ]
      },
      {
        title: "Pronunciation: a and e",
        content: [
          "a: [æ] (sad), [eɪ] (Kate), [ɑː] (grass), [ɒ] (wash), [ə] (about)",
          "e: [e] (stem), [i:] (we), silent at end (house)"
        ]
      }
    ],
    cloze: [
      {
        question: "The plant has green _____.",
        options: ["leaves", "cats", "cars", "shoes"],
        answer: "leaves"
      },
      {
        question: "I put a _____ in the soil to grow a plant.",
        options: ["seed", "book", "phone", "hat"],
        answer: "seed"
      },
      {
        question: "The sunflower has a big yellow _____.",
        options: ["flower", "fish", "dog", "nose"],
        answer: "flower"
      },
      {
        question: "Carrots are good for our _____.",
        options: ["eyes", "ears", "hair", "feet"],
        answer: "eyes"
      },
      {
        question: "Roots grow _____ into the soil.",
        options: ["down", "up", "fly", "jump"],
        answer: "down"
      },
      {
        question: "Mint has a special _____.",
        options: ["taste", "sound", "look", "time"],
        answer: "taste"
      }
    ],
    comprehension: [
      {
        passage: "3rd May. I have some small black sunflower seeds. I put a seed in the soil. Mum waters it.",
        question: "What does the person put in the soil?",
        options: ["A seed", "A flower", "A leaf", "A root"],
        answer: "A seed"
      },
      {
        passage: "People can make oil from the seeds. Sunflowers are amazing!",
        question: "What can people make from sunflower seeds?",
        options: ["Oil", "Milk", "Juice", "Water"],
        answer: "Oil"
      },
      {
        passage: "Mint has a special taste. We can drink mint tea or eat mint candy.",
        question: "What can we make with mint?",
        options: ["Mint tea", "Orange juice", "Apple pie", "Bread"],
        answer: "Mint tea"
      },
      {
        passage: "22nd May. Now the plant has some green leaves. But I can't see the roots. They grow down.",
        question: "Why can't he see the roots?",
        options: ["Because they grow down in the soil", "Because they are green", "Because they are small", "Because they are gone"],
        answer: "Because they grow down in the soil"
      }
    ]
  }
];