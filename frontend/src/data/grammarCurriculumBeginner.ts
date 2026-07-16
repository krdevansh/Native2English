export interface GrammarChapter {
  id: string;
  title: string;
  desc: string;
  notes: string;
}

const beginner: GrammarChapter[] = [
  {
    id: 'alphabet-vowels-consonants',
    title: 'Alphabet - Vowels & Consonants',
    desc: '26 letters: 5 vowels (A, E, I, O, U) and 21 consonants.',
    notes: 'The English alphabet has 26 letters.\n\nVowels (5): A, E, I, O, U - sounds made with open mouth.\nEvery word must have at least one vowel.\n\nConsonants (21): B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Y, Z - sounds made by blocking airflow.\n\nY can sometimes act as a vowel (myth, gym).\n\nPractice: Say each letter aloud. Group them into vowels and consonants.'
  },
  {
    id: 'word-formation',
    title: 'Word Formation - Letters to Words',
    desc: 'Joining letters to form meaningful words.',
    notes: 'Words are formed by joining letters.\n\nTwo-letter: in, on, at, it, is, am, an, by, my, up, go, no, to, we, he, be, do, as\nThree-letter: cat, dog, run, sit, bat, hat, pen, cup, bus, sun, red, big, hot, fun, map\nFour-letter: book, star, fish, tree, door, bird, hand, milk, rain, song\nFive-letter: apple, mango, table, chair, happy, house, water, river\n\nTip: Every word has at least one vowel. Say letters aloud to sound out the word.'
  },
  {
    id: 'rhyming-words',
    title: 'Rhyming Words',
    desc: 'Words that end with the same sound pattern.',
    notes: 'Rhyming words have the same ending sound.\n\nExamples:\ncat, bat, hat, mat, sat, rat, fat, pat\nsun, fun, run, bun, gun, stun\nbell, well, tell, sell, fell, shell, yell\nking, ring, sing, wing, thing, swing, spring\npen, hen, ten, men, then, when\nball, tall, call, fall, wall, small\n\nRhyming helps in poetry, songs, and learning to read. Change the first letter to make new rhymes.'
  },
  {
    id: 'word-meanings-vocabulary',
    title: 'Word Meanings - Building Vocabulary',
    desc: 'Learning new words and their meanings every day.',
    notes: 'Common words:\nBeautiful = very pretty | Brave = not afraid\nClever = smart | Difficult = not easy\nEnormous = very big | Gentle = soft and kind\nHonest = truthful | Important = of great value\nJourney = a long trip | Kind = caring\n\nTips: Learn 5 new words every day. Use the word in a sentence. Keep a vocabulary notebook.'
  },
  {
    id: 'opposites-antonyms',
    title: 'Opposites (Antonyms)',
    desc: 'Words with opposite meanings.',
    notes: 'Common opposites:\nbig-small, tall-short, hot-cold, fast-slow, happy-sad, day-night, up-down, in-out\nopen-close, push-pull, wet-dry, old-new, clean-dirty, full-empty, light-dark\nhard-soft, rich-poor, young-old, thick-thin, high-low, begin-end, laugh-cry\nstart-stop, give-take, buy-sell, win-lose, quiet-noisy, sweet-sour\n\nPractice: What is the opposite of love? (hate)'
  },
  {
    id: 'nouns-naming-words',
    title: 'Naming Words (Nouns)',
    desc: 'Words that name a person, place, animal, or thing.',
    notes: 'Nouns are naming words.\n\nPerson: boy, girl, mother, father, teacher, doctor, baby, friend\nPlace: school, park, home, city, market, temple, hospital, river\nAnimal: dog, cat, lion, elephant, bird, fish, horse, cow\nThing: book, chair, table, pen, bag, ball, car, tree\n\nExamples: The boy is playing. We go to school. The cat is sleeping. This is my book.\n\nA noun is anything you can see, touch, or think about.'
  },
  {
    id: 'common-proper-nouns',
    title: 'Common & Proper Nouns',
    desc: 'Common nouns are general; proper nouns are specific names.',
    notes: 'Common nouns name general things (not capitalised unless starting sentence).\ncity, country, river, boy, day, month\n\nProper nouns name specific things (always capitalised).\nLondon, India, Ganga, Rahul, Monday, January\n\nExamples:\nI live in a city. -> I live in Mumbai.\nShe is a girl. -> She is Priya.\nI read a book. -> I read Harry Potter.'
  },
  {
    id: 'singular-plural-s-es',
    title: 'Singular & Plural - Adding -s/-es',
    desc: 'One vs many: adding -s or -es to make plurals.',
    notes: 'Singular = one. Plural = more than one.\n\nRule 1: Add -s to most words -> book-books, pen-pens, cat-cats, tree-trees\nRule 2: Add -es to words ending in -s, -ss, -sh, -ch, -x, -o -> bus-buses, glass-glasses, brush-brushes, watch-watches, box-boxes, mango-mangoes\nRule 3: consonant + y -> ies: baby-babies, candy-candies, BUT boy-boys (vowel before y)'
  },
  {
    id: 'irregular-plurals',
    title: 'Irregular Plurals',
    desc: 'Plurals that do not follow the -s/-es rules.',
    notes: 'Some words change completely in plural.\n\nman-men, woman-women, child-children, person-people\ntooth-teeth, foot-feet, mouse-mice, goose-geese, ox-oxen\n\nSame form: sheep-sheep, fish-fish, deer-deer, aircraft-aircraft\n\nAlways plural: trousers, scissors, glasses, jeans, pyjamas\n\nPractice: One child, many ___. (children)'
  },
  {
    id: 'gender-masculine-feminine',
    title: 'Gender - Masculine & Feminine',
    desc: 'Identifying male and female nouns.',
    notes: 'Masculine vs Feminine:\n\nPeople: boy-girl, man-woman, king-queen, prince-princess, uncle-aunt\nfather-mother, brother-sister, son-daughter, husband-wife\nwaiter-waitress, actor-actress, host-hostess, hero-heroine\n\nAnimals: lion-lioness, tiger-tigress, horse-mare, cock-hen\n\nNeuter (no gender): table, tree, book, chair, water, sky'
  },
  {
    id: 'one-many',
    title: 'One & Many',
    desc: 'Understanding singular and plural concept.',
    notes: 'One = singular, Many = plural.\n\nOne apple, many apples | One bird, many birds\nOne flower, many flowers | One star, many stars\n\nSpecial: one child-many children, one man-many men\none woman-many women, one mouse-many mice\none tooth-many teeth\n\nPractice: I have one ___ (book) / I have many ___ (books).'
  },
  {
    id: 'collective-nouns',
    title: 'Collective Nouns',
    desc: 'Words that name a group of people, animals, or things.',
    notes: 'People: a class of students, a team of players, a family, a crowd, a band, a crew\n\nAnimals: a flock of birds/sheep, a herd of cows/elephants, a pack of wolves\na pride of lions, a school of fish, a swarm of bees, a colony of ants\n\nThings: a bunch of flowers/grapes, a collection of stamps\na set of tools, a bundle of sticks, a pile of books'
  },
  {
    id: 'countable-uncountable-basic',
    title: 'Countable & Uncountable Nouns (Basic)',
    desc: 'Nouns you can count vs nouns you cannot count.',
    notes: 'Countable (have plural): one apple-two apples, a book-many books, a chair-chairs\n\nUncountable (no plural): water, milk, rice, sugar, information, advice, music, weather, furniture, homework, news\n\nUse with uncountable: some water, a glass of water, much water\nNOT a water, two waters\n\nCorrect: I need some water. Wrong: I need a water.'
  },
  {
    id: 'personal-pronouns',
    title: 'Personal Pronouns - I, You, He, She, It, We, They',
    desc: 'Words that replace names of people or things.',
    notes: 'Subject Pronouns (before verb):\nI am happy. | You are kind. | He is a boy.\nShe is a girl. | It is a cat. | We are friends. | They are students.\n\nExamples:\nRam is tall. -> He is tall.\nSita is smart. -> She is smart.\nThe book is new. -> It is new.'
  },
  {
    id: 'this-that-these-those',
    title: 'This, That, These, Those - Demonstratives',
    desc: 'Pointing to things near and far, singular and plural.',
    notes: 'This (singular, near): This is my book.\nThat (singular, far): That is your bag.\nThese (plural, near): These are my pencils.\nThose (plural, far): Those are mountains.\n\nPractice:\n(holding a pen) ___ is my pen. (This)\n(pointing to sky) ___ is the moon. (That)'
  },
  {
    id: 'possessive-words',
    title: 'Possessive Words - My, Your, His, Her, Its, Our, Their',
    desc: 'Words that show ownership or belonging.',
    notes: 'My (I): This is my bag.\nYour (you): That is your seat.\nHis (he): He is playing with his ball.\nHer (she): She loves her doll.\nIts (it): The dog wagged its tail.\nOur (we): We love our school.\nTheir (they): They live in their house.\n\nI have a pet. It is my pet.\nYou have a book. It is your book.'
  },
  {
    id: 'question-words',
    title: 'Question Words - What, Who, Where, When, Why, How',
    desc: 'Words used to ask different types of questions.',
    notes: 'What (thing): What is your name?\nWho (person): Who is your teacher?\nWhere (place): Where do you live?\nWhen (time): When is your birthday?\nWhy (reason): Why are you late?\nHow (manner): How are you?\n\nPractice: "___ is your favourite colour?" (What) "___ is the bathroom?" (Where)'
  },
  {
    id: 'articles-a-an',
    title: 'Articles - A & An',
    desc: 'Using "a" before consonant sounds and "an" before vowel sounds.',
    notes: 'A and An are indefinite articles (non-specific).\n\nUse A before consonant sounds:\na book, a cat, a dog, a house\na university (yoo sound), a one-rupee coin (wun sound)\n\nUse An before vowel sounds:\nan apple, an egg, an igloo, an orange, an umbrella\nan hour (h silent), an honest man\nan M.A. degree (em sound)\n\nRemember: It is about the SOUND, not the letter!'
  },
  {
    id: 'articles-the',
    title: 'Articles - The',
    desc: 'Using "the" for specific or unique things.',
    notes: 'The is the definite article (specific).\n\nUse The when:\n1. Only one: the sun, the moon, the sky\n2. Both know which: Close the door.\n3. Mentioned before: I saw a bird. The bird was singing.\n4. Superlatives: the best, the tallest\n5. Ordinals: the first, the second\n\nNo article: My mother is a teacher. I like music. Go to school.'
  },
  {
    id: 'action-words-verbs',
    title: 'Action Words (Verbs)',
    desc: 'Words that show an action or a state of being.',
    notes: 'Verbs are doing words.\n\nAction verbs: run, jump, eat, drink, sleep, walk, talk, sing, dance, read, write, draw, play, cook, swim, fly, climb, push, pull, kick, throw\n\nExamples:\nThe boy runs fast. She sings a song. They play cricket. The bird flies high.\n\nA sentence must have a verb!\nCorrect: The dog barks. Wrong: The dog.'
  },
  {
    id: 'verb-to-be-present',
    title: 'Verb "To Be" - Is, Am, Are (Present)',
    desc: 'Present tense of "to be" for describing states.',
    notes: 'I am (a student / happy)\nYou are (my friend / kind)\nHe/She/It is (a doctor / busy)\nWe are (friends / ready)\nThey are (players / good)\n\nNegative: I am not tired. She is not (isn\'t) here. They are not (aren\'t) ready.\n\nQuestions: Am I late? Is he your brother? Are you okay?\n\nShort answers: "Are you happy?" "Yes, I am." / "No, I\'m not."'
  },
  {
    id: 'verb-to-be-past',
    title: 'Verb "To Be" - Was, Were (Past)',
    desc: 'Past tense of "to be" for describing past states.',
    notes: 'I/He/She/It was (happy / a student / tired)\nYou/We/They were (friends / ready / there)\n\nExamples:\nI was at home yesterday. She was ill last week. They were very happy.\n\nNegative: I was not (wasn\'t) there. You were not (weren\'t) late.\n\nQuestions: Were you at school? Was she happy?\n\nShort answers: "Was he tired?" "Yes, he was." / "No, he wasn\'t."'
  },
  {
    id: 'verb-to-have',
    title: 'Verb "To Have" - Has, Have, Had',
    desc: 'Showing possession and ownership.',
    notes: 'Present: I/You/We/They have | He/She/It has\nI have a new bag. She has a pet dog. It has a long tail.\n\nPast: had (for all subjects)\nI had a bicycle when I was young. She had a cold yesterday.\n\nNegative: I don\'t have a car. She doesn\'t have a sister.\n\nQuestions: Do you have a pencil? Does he have a brother?'
  },
  {
    id: 'simple-present-tense',
    title: 'Simple Present Tense',
    desc: 'Habits, routines, general truths, and regular actions.',
    notes: 'Form: I/You/We/They + base verb (I play)\nHe/She/It + verb-s/es (She plays)\n\nSpelling: eat->eats, watch->watches, study->studies, go->goes\n\nNegative: I/You/We/They + don\'t + base verb\nHe/She/It + doesn\'t + base verb\n\nQuestions: Do/Does + subject + base verb?\n\nUses: habits (I walk daily), facts (Water boils at 100C), schedules (The train leaves at 6).'
  },
  {
    id: 'present-continuous-tense',
    title: 'Present Continuous Tense',
    desc: 'Actions happening right now or around this time.',
    notes: 'Form: Subject + is/am/are + verb-ing\nI am reading. She is cooking. They are playing.\n\nSpelling: eat->eating, dance->dancing, run->running, lie->lying\n\nNegative: I am not sleeping. She isn\'t coming.\n\nQuestions: Am I disturbing you? Is he sleeping?\n\nUses: now (I am eating), temporary (She is staying with her aunt), near future (I am meeting him tomorrow).'
  },
  {
    id: 'simple-past-regular',
    title: 'Simple Past Tense - Regular Verbs',
    desc: 'Actions that finished in the past using -ed verbs.',
    notes: 'Regular verbs add -ed: walk->walked, play->played, work->worked\n\nSpelling: clean->cleaned, dance->danced, cry->cried, stop->stopped\n\nNegative: Subject + didn\'t + base verb (I didn\'t walk.)\n\nQuestions: Did + subject + base verb? (Did you watch TV?)\n\nTime words: yesterday, last night, last week, in 2020, an hour ago'
  },
  {
    id: 'simple-past-irregular',
    title: 'Simple Past Tense - Irregular Verbs',
    desc: 'Irregular past forms that do not follow -ed pattern.',
    notes: 'Common irregular verbs:\ngo-went, eat-ate, see-saw, buy-bought, come-came, take-took\nsay-said, make-made, give-gave, get-got, do-did, have-had\nknow-knew, think-thought, tell-told\n\nGroups: sing-sang, ring-rang, drink-drank, swim-swam\nbreak-broke, speak-spoke, steal-stole\nbring-brought, buy-bought, think-thought, catch-caught\ncut-cut, put-put, set-set (no change)\n\nNegative: didn\'t + base verb (I didn\'t go)'
  },
  {
    id: 'future-time-will',
    title: 'Future Time - Will & Shall',
    desc: 'Talking about future actions and making promises.',
    notes: 'Form: Subject + will + base verb\nI will go tomorrow. She will call later.\n\nNegative: will not (won\'t) + base verb (I won\'t be late.)\n\nQuestions: Will + subject + base verb? (Will you help me?)\n\nUses: predictions (It will rain), promises (I will help), spontaneous decisions (I\'ll get it!), offers (I\'ll carry your bag.)\n\nShall (formal): Shall I open the window?\n\nTime words: tomorrow, next week, soon, later, in the future'
  },
  {
    id: 'modal-can',
    title: 'Can & Cannot - Ability and Permission',
    desc: 'Using "can" to show ability and ask for permission.',
    notes: 'Ability: I can swim. She can speak two languages. Birds can fly.\n\nNegative: cannot (can\'t) - I can\'t ride a bicycle.\n\nPermission: Can I go to the bathroom? You can sit here.\n\nQuestions: Can you help me? Can she dance?\n\nShort answers: "Can you sing?" "Yes, I can." / "No, I can\'t."\n\nNote: He can swim. NOT He can swims.'
  },
  {
    id: 'describing-words-adjectives',
    title: 'Describing Words (Adjectives)',
    desc: 'Words that tell us more about a noun.',
    notes: 'Adjectives describe nouns.\n\nSize: big, small, tall, short, long, tiny, huge\nColour: red, blue, green, yellow, black, white, pink\nShape: round, square, flat, straight, curved\nQuality: good, bad, happy, sad, kind, brave, clever\nQuantity: one, two, some, many, few, all\n\nPosition: before noun (a red car) OR after be verb (The car is red.)\n\nI have a red balloon. She is a kind girl. It is a big elephant.'
  },
  {
    id: 'colours-shapes',
    title: 'Colours & Shapes',
    desc: 'Names of colours and basic shapes.',
    notes: 'Colours: Red, Blue, Green, Yellow, Orange, Purple, Pink, Black, White, Brown, Grey, Gold, Silver\n\nShapes: Circle (round), Square (4 equal sides), Triangle (3 sides), Rectangle (4 sides), Oval (egg-shaped), Star, Heart, Diamond\n\nThe sun is yellow and round (a circle). A book is usually a rectangle.\nWhat shape is a coin? (circle) What colour is the sky? (blue)'
  },
  {
    id: 'numbers-quantity',
    title: 'Numbers & Quantity Words',
    desc: 'Using number words and basic quantity expressions.',
    notes: 'Cardinal: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, twenty, hundred\n\nOrdinal: first, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth\n\nQuantity: All students are here. Many people came. I have some books. There are no apples. Many stars. Few children were absent.'
  },
  {
    id: 'comparison-basic',
    title: 'Comparison - Big, Bigger, Biggest (Basic)',
    desc: 'Comparing things using -er and -est.',
    notes: 'For short adjectives (1 syllable):\nAdd -er to compare two: tall->taller than\nAdd -est for the most: tall->the tallest\n\nExamples:\nTom is tall. Tom is taller than Sam. Tom is the tallest boy in class.\n\nSpelling: small->smaller->smallest, cute->cuter->cutest, big->bigger->biggest, hot->hotter->hottest, happy->happier->happiest'
  },
  {
    id: 'adverbs-manner',
    title: 'Adverbs of Manner - How Actions Happen',
    desc: 'Words that describe how an action is done.',
    notes: 'Most formed: adjective + -ly\nslow->slowly (He walks slowly.)\nquiet->quietly (She speaks quietly.)\ncareful->carefully (Drive carefully.)\nbeautiful->beautifully (She sings beautifully.)\nhappy->happily (They play happily.)\n\nIrregular: good->well (She sings well.), fast->fast (He runs fast.), hard->hard (Work hard.)\n\nPosition: after verb (She dances gracefully.) or after object (He reads the book carefully.)'
  },
  {
    id: 'adverbs-time',
    title: 'Adverbs of Time - When Actions Happen',
    desc: 'Words that tell when an action happens.',
    notes: 'Common time adverbs:\nnow, then, today, yesterday, tomorrow, soon, early, late\nalways, never, sometimes, usually, often, rarely\n\nI am eating now. I went to school yesterday. We will go tomorrow.\nThe sun always rises in the east. I never tell lies.\nSometimes it rains in summer. I usually walk to school.\n\nPosition: end or beginning of sentence.'
  },
  {
    id: 'prepositions-place-basic',
    title: 'Prepositions of Place - In, On, Under, Behind, Next To',
    desc: 'Words that show where something is located.',
    notes: 'IN (inside): The pencil is in the box.\nON (surface): The book is on the table.\nUNDER (below): The ball is under the chair.\nBEHIND (at back): The boy is behind the door.\nNEXT TO / BESIDE (beside): I sit next to my friend.\nIN FRONT OF (facing): The car is in front of the house.\nBETWEEN (middle): The shop is between the bank and the hospital.\nNEAR (close): The school is near my house.'
  },
  {
    id: 'prepositions-time-basic',
    title: 'Prepositions of Time - In, On, At',
    desc: 'Using in, on, and at to talk about time.',
    notes: 'IN: months (in January), years (in 2024), seasons (in summer), parts of day (in the morning)\nBUT: at night\n\nON: days (on Monday), dates (on January 1st), day parts (on Monday morning)\n\nAT: clock time (at 5 o\'clock), points (at midnight, at noon, at night), festivals (at Diwali)\n\nI wake up at 6 AM. We go to school on Monday. It is hot in summer.'
  },
  {
    id: 'conjunctions-and-but-or',
    title: 'Conjunctions - And, But, Or',
    desc: 'Joining words and sentences.',
    notes: 'And (addition): I like cats and dogs. She is smart and kind.\nBut (contrast): I am small but strong. She is rich but unhappy. He tried but failed.\nOr (choice): Tea or coffee? Do you want to play or study?\n\nPractice: I like apples ___ oranges. (and) | She is tired ___ she keeps working. (but) | Is this yours ___ mine? (or)'
  },
  {
    id: 'simple-sentences',
    title: 'Simple Sentences - Subject & Predicate',
    desc: 'Every sentence has subject and predicate.',
    notes: 'Subject (who/what) + Predicate (what about them)\n\nThe boy / is playing. | Birds / fly in the sky.\nMy mother / cooks delicious food. | The sun / shines brightly.\n\nRules: Start with capital letter, end with full stop, has complete thought, has verb.\n\nComplete: The dog is barking.\nIncomplete: The dog. (missing verb)'
  },
  {
    id: 'capital-letters-full-stops',
    title: 'Capital Letters & Full Stops',
    desc: 'Starting sentences with capitals and ending with full stops.',
    notes: 'Capital letters for: start of sentence, word "I", proper nouns (Rahul, India, Monday, Diwali), titles (Mr, Dr)\n\nFull Stop (.): ends a telling sentence. (I like ice cream. She is reading.)\nQuestion Mark (?): ends a question. (What is your name?)\nExclamation Mark (!): shows strong feeling. (Wow! That\'s amazing! Help!)\n\nPractice: Where are you going _ (?) | What a lovely day _ (!)'
  },
  {
    id: 'jumbled-words',
    title: 'Jumbled Words - Making Sentences',
    desc: 'Arranging scrambled words into correct sentences.',
    notes: 'Steps: Find subject, find verb, arrange Subject+Verb+Object, add capital letter and punctuation.\n\nis / my / this / book -> This is my book.\nplaying / boy / the / is -> The boy is playing.\nto / I / school / go / every day -> I go to school every day.\nlikes / she / ice cream -> She likes ice cream.\n\nPractice: apples / like / I -> I like apples.'
  },
  {
    id: 'framing-questions',
    title: 'Framing Questions',
    desc: 'Making questions from statements.',
    notes: 'Method 1: Use question words\nShe is at home. -> Where is she?\n\nMethod 2: Yes/No questions\nShe is happy. -> Is she happy?\nThey can swim. -> Can they swim?\nHe likes pizza. -> Does he like pizza?\n\nPractice: She is a teacher. -> Is she a teacher?\nThey live in Delhi. -> Where do they live?'
  },
  {
    id: 'polite-words',
    title: 'Polite Words - Please, Sorry, Thank You, Excuse Me',
    desc: 'Using polite expressions in daily conversations.',
    notes: 'Please (requests): Please pass the salt. Can I have some water, please?\n\nThank you (gratitude): Thank you for the gift. Thanks for helping me.\n\nSorry (apologising): Sorry, I\'m late. I\'m sorry for breaking the vase.\n\nExcuse me (attention/passing): Excuse me, where is the library?\n\nYou\'re welcome (replying to thank you)'
  },
  {
    id: 'picture-reading',
    title: 'Picture Reading / Picture Comprehension',
    desc: 'Looking at a picture and describing what you see.',
    notes: 'What to look for: People (who, how many), Place (where), Action (what are they doing), Objects (what do you see), Colours, Time (day or night)\n\nUseful sentences: I can see a... / There is/are... / The boy/girl is... / The picture shows...\n\nExample: I can see a park. There is a boy playing with a ball. A girl is sitting on a bench reading a book. The sky is blue. It looks like a sunny day.'
  },
  {
    id: 'picture-composition',
    title: 'Picture Composition - Describing a Scene',
    desc: 'Writing a short paragraph based on a picture.',
    notes: 'Format: Introduction (what is the picture about?), Details (who, what, where), Actions (what is happening), Conclusion (how does it end/fee)\n\nExample "A Park Scene":\nThis is a park. It is a sunny morning. I can see many children playing. Some boys are playing football. A little girl is swinging. An old man is walking his dog. There are big green trees and pretty flowers. Everyone looks happy.\n\nUseful words: morning/evening, boy/girl/man/woman, playing/sitting/walking/running'
  },
  {
    id: 'story-sequencing',
    title: 'Story Sequencing - First, Next, Then, Finally',
    desc: 'Arranging events in correct order to tell a story.',
    notes: 'Sequence words: First, Next/Then/After that, Finally/In the end\n\n"Getting Ready for School":\nFirst, I wake up at 6 AM. Next, I brush my teeth and take a bath. Then, I eat breakfast. After that, I put on my uniform. Finally, I go to school.\n\n"A Trip to the Zoo":\nFirst, we reached the zoo. Next, we saw lions and tigers. Then, we watched the monkey show. After that, we ate lunch. Finally, we came home tired but happy.\n\nPractice: Arrange - [2] Finally ate cake [1] First mixed ingredients [3] Then baked it'
  },
  {
    id: 'comprehension-basic',
    title: 'Comprehension - Read and Answer',
    desc: 'Reading a short passage and answering questions.',
    notes: 'Steps: Read passage 2-3 times, understand main idea, read questions, find answers in passage, write complete sentences.\n\nSample:\n"Ravi is a little boy. He is seven years old. He lives in Delhi. Every morning, Ravi goes to school with his best friend, Aman. They walk to school together. Ravi loves to read story books."\n\nQuestions:\n1. How old is Ravi? -> Ravi is seven years old.\n2. Where does Ravi live? -> Ravi lives in Delhi.\n3. Who is Ravi\'s best friend? -> Ravi\'s best friend is Aman.\n4. How do they go to school? -> They walk to school.'
  },
  {
    id: 'comprehension-story',
    title: 'Story-Based Comprehension',
    desc: 'Reading short stories and answering questions.',
    notes: 'Stories have: Characters, Setting, Plot (beginning-middle-end), Moral.\n\n"The Ant and the Dove":\nAn ant fell into a river. A dove dropped a leaf. The ant climbed on and was safe. Later, a hunter tried to catch the dove. The ant bit the hunter\'s foot. The dove flew away.\n\nMoral: One good turn deserves another.\n\nQuestions:\n1. Who fell into the river? (The ant)\n2. How did the dove help? (It dropped a leaf)\n3. How did the ant help? (It bit the hunter)'
  },
  {
    id: 'paragraph-myself',
    title: 'Writing - Myself',
    desc: 'Writing a short paragraph introducing yourself.',
    notes: 'Include: name, age, where you live, school/class, favourite things, dream.\n\n"My name is Aarav Sharma. I am eight years old. I live in Delhi with my family. I study in class 3 at Delhi Public School. My favourite colour is blue. I love to play cricket. My best friend is Rohan. I want to become a doctor when I grow up."\n\nSentence starters: My name is... / I am ___ years old. / I live in... / I study in... / My favourite... is... / I want to become...'
  },
  {
    id: 'paragraph-my-family',
    title: 'Writing - My Family',
    desc: 'Writing about your family members.',
    notes: 'Include: number of members, relationships, what they do, why you love them.\n\n"I have a small family. There are four people: my father, my mother, my younger sister, and me. My father is a doctor. My mother is a teacher. My sister is in class 1. We play together every evening. I love my family very much."\n\nVocabulary: father, mother, brother, sister, grandfather, grandmother, uncle, aunt, cousin'
  },
  {
    id: 'paragraph-my-school',
    title: 'Writing - My School',
    desc: 'Writing about your school and what makes it special.',
    notes: 'Include: name, location, facilities, teachers, friends, favourite subject.\n\n"My school is Delhi Public School. It is near my house. My school is very big and beautiful. There is a large playground and a library. I study in class 3. My teacher, Mrs Priya, is very kind. I have many friends. My favourite subject is English. I love my school."\n\nVocabulary: classroom, playground, library, teacher, principal, friend'
  },
  {
    id: 'paragraph-my-pet',
    title: 'Writing - My Pet / My Favourite Animal',
    desc: 'Describing a pet or favourite animal.',
    notes: 'Include: name, what it looks like, what it eats, what it likes, why you like it.\n\nPet dog:\n"I have a pet dog. His name is Bruno. He is brown and white. He has big eyes and a long tail. Bruno loves to eat biscuits and meat. He likes to play with me every evening. He is very loyal and friendly. I love my dog very much."\n\nAnimal: "My favourite animal is the elephant. It has big ears, a long trunk, and white tusks. They eat grass, fruits, and leaves."'
  },
  {
    id: 'paragraph-my-best-friend',
    title: 'Writing - My Best Friend',
    desc: 'Describing your best friend and your friendship.',
    notes: 'Include: name, how you met, personality, what you do together, why they are your best friend.\n\n"My best friend\'s name is Rohan. He is my classmate. We sit together in school. Rohan has a kind smile and is always helpful. He is very good at Maths. We play cricket together every evening. During lunch, we share our food. Rohan never lets me feel sad. He is my best friend because he is honest and caring. I am lucky to have a friend like him."'
  },
  {
    id: 'paragraph-my-favourite-game',
    title: 'Writing - My Favourite Game',
    desc: 'Describing a game you love to play.',
    notes: 'Include: name, players, rules, where you play, why you like it.\n\nCricket:\n"My favourite game is cricket. Two teams play with eleven players each. One team bats and the other bowls. The bowler throws the ball and the batsman hits it. Players run to score runs. The team with more runs wins. I play cricket with my friends in the park every Sunday. I love cricket because it is exciting and fun."\n\nIndoor: chess, carrom, ludo. Outdoor: cricket, football, hockey, badminton.'
  },
  {
    id: 'my-daily-routine',
    title: 'My Daily Routine',
    desc: 'Writing about what you do from morning to night.',
    notes: '"I wake up at 6 o\'clock every morning. First, I brush my teeth and wash my face. Then I eat my breakfast. I go to school at 8 o\'clock. I study at school until 2 PM. After coming home, I have lunch. Then I play with my friends. In the evening, I do my homework. I watch TV for some time. I have dinner with my family at 8 PM. Finally, I go to bed at 9 PM."\n\nTime words: in the morning/afternoon/evening, at night, first, then, after that, finally'
  },
  {
    id: 'days-months',
    title: 'Days of the Week & Months of the Year',
    desc: 'Learning the names of days and months.',
    notes: 'Days: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday\nWeekdays: Mon-Fri | Weekend: Sat-Sun\n\nMonths: Jan (31), Feb (28/29), Mar (31), Apr (30), May (31), Jun (30), Jul (31), Aug (31), Sep (30), Oct (31), Nov (30), Dec (31)\n\n"Thirty days have September, April, June, and November. All the rest have thirty-one, except February alone."\n\nSeasons: Spring (Mar-May), Summer (Jun-Aug), Autumn (Sep-Nov), Winter (Dec-Feb)'
  },
  {
    id: 'animals-babies-sounds',
    title: 'Animals - Names, Young Ones & Sounds',
    desc: 'Animal names, babies, and sounds.',
    notes: 'Young ones: Dog->Puppy, Cat->Kitten, Cow->Calf, Horse->Foal\nSheep->Lamb, Goat->Kid, Lion->Cub, Tiger->Cub, Hen->Chick, Duck->Duckling\n\nSounds: Dog barks, Cat meows, Cow moos, Horse neighs, Lion roars\nHen clucks, Duck quacks, Snake hisses, Bee buzzes, Frog croaks\nBird chirps, Wolf howls, Monkey chatters\n\nPractice: A baby dog is called a ___. (puppy) A cow ___. (moos)'
  },
  {
    id: 'community-helpers',
    title: 'People Who Help Us - Community Helpers',
    desc: 'Learning about different professions.',
    notes: 'Doctor (treats sick), Teacher (teaches), Police (keeps safe), Firefighter (puts out fires)\nFarmer (grows food), Postman (delivers letters), Driver (drives vehicles)\nPilot (flies planes), Chef (cooks food), Tailor (stitches clothes)\nCarpenter (makes furniture), Sweeper (keeps clean)\n\n"My mother is a teacher. The doctor helped the sick boy. The postman brings letters."'
  },
  {
    id: 'means-of-transport',
    title: 'Means of Transport',
    desc: 'Different ways people and goods move.',
    notes: 'Land: Car, Bus, Bicycle, Motorcycle, Truck, Auto-rickshaw, Train, Metro\nWater: Boat, Ship, Ferry\nAir: Aeroplane, Helicopter, Hot air balloon\n\nSpecial: Ambulance (takes sick to hospital), Fire engine (carries firefighters), School bus (picks up students)\n\nI go to school by bus. Ships sail on the sea. Aeroplanes fly high.'
  },
  {
    id: 'body-parts-senses',
    title: 'Our Body Parts & Senses',
    desc: 'Learning about the human body and five senses.',
    notes: 'Body parts: Head, Hair, Face, Eyes, Ears, Nose, Mouth, Arms, Hands, Fingers, Legs, Feet, Toes, Shoulders, Knees\n\nThe Five Senses:\n1. Eyes -> Sight: I see the rainbow.\n2. Ears -> Hearing: I hear music.\n3. Nose -> Smell: I smell flowers.\n4. Tongue -> Taste: I taste ice cream.\n5. Skin -> Touch: I feel the soft cat.\n\nI see the sun with my eyes. I hear the bird with my ears.'
  },
  {
    id: 'use-of-lets',
    title: 'Use of "Let\'s" - Making Suggestions',
    desc: 'Using "let\'s" to suggest doing something together.',
    notes: 'Let\'s = Let us. Form: Let\'s + base verb\n\nLet\'s go to the park. Let\'s play a game. Let\'s eat lunch now.\nLet\'s sing a song. Let\'s read a story. Let\'s clean the room.\n\nNegative: Let\'s not be late. Let\'s not fight.\n\nAlternative: Shall we go now? Shall we play?\n\n"It\'s hot. Let\'s go swimming." "I\'m bored. Let\'s play a game."'
  },
  {
    id: 'diary-entry-basics',
    title: 'Diary Entry Basics',
    desc: 'Writing about personal experiences and feelings.',
    notes: 'Format: Date at top, "Dear Diary", write about your day, share feelings, end with "Goodnight".\n\n"Monday, 15th January 2025\nDear Diary,\nToday was a great day! My friend Rohan came to my house. We played cricket in the park. Our team won the match. I scored the winning run! I was very happy. My mother made delicious snacks. Goodnight!"\n\nUseful phrases: Today I... / I felt... / The best part was... / Tomorrow I will...'
  },
  {
    id: 'my-house',
    title: 'Writing - My House / My Home',
    desc: 'Describing your house and the rooms in it.',
    notes: 'Include: type of house, location, rooms, favourite room, why you love it.\n\n"I live in a beautiful house in Delhi. It is a two-bedroom apartment on the third floor. There is a living room, a kitchen, two bedrooms, and one bathroom. My favourite room is my bedroom. It has blue walls and a big window. I have my books and toys there. My house is near a park. I love my home because my family is there."\n\nRooms: living room, bedroom, kitchen, bathroom, balcony, garden'
  }
];

export default beginner;
