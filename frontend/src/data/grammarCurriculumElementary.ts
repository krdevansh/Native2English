import { GrammarChapter } from './grammarCurriculumBeginner';

const elementary: GrammarChapter[] = [
  {
    id: 't1-simple-present',
    title: 'T-1: Simple Present Tense',
    desc: 'Habits, routines, general truths, and scheduled events.',
    notes: 'Form: I/You/We/They + base verb (I walk) | He/She/It + verb-s/es (She walks)\n\nSpelling: eat->eats, watch->watches, study->studies, go->goes, play->plays\n\nNegative: I/You/We/They + don\'t + base verb | He/She/It + doesn\'t + base verb\n\nQuestions: Do/Does + subject + base verb?\n\nUses: habits (I brush daily), general truths (Sun rises in east), fixed schedules (Train departs at 6 PM), feelings (I believe you are right).'
  },
  {
    id: 't2-present-continuous',
    title: 'T-2: Present Continuous Tense',
    desc: 'Actions happening now or around the present time.',
    notes: 'Form: Subject + is/am/are + verb-ing\nI am reading. She is cooking. They are playing.\n\nSpelling: eat->eating, dance->dancing, run->running, die->dying\n\nNegative: I am not sleeping. She isn\'t coming.\n\nQuestions: Am I disturbing you? Is he sleeping?\n\nUses: right now (I am eating), temporary (She is staying with her aunt), near future (I am meeting him tomorrow), trends (More people are using electric cars).\n\nState verbs (rarely continuous): know, believe, love, hate, want, need, belong.'
  },
  {
    id: 't3-present-perfect',
    title: 'T-3: Present Perfect Tense',
    desc: 'Past actions with present relevance, experiences.',
    notes: 'Form: Subject + have/has + past participle (V3)\nI have visited Jaipur. She has finished her homework.\n\nRegular V3: add -ed. Irregular: learn by heart (gone, eaten, seen, written, bought, taught)\n\nNegative: I have not (haven\'t) seen that movie. She has not (hasn\'t) called yet.\n\nQuestions: Have you ever been to Goa? Has she finished?\n\nUses:\n1. Life experiences: I have been to Japan. (no specific time)\n2. Recent past (result now): I have lost my keys.\n3. Duration: I have lived here for 5 years.\n4. With just/already/yet: She has just left. Have you eaten yet?\n\nSignal words: ever, never, just, already, yet, recently, lately, since, for, so far\n\nDifference from Simple Past: I have seen that movie (experience) vs I saw that movie yesterday (specific time).'
  },
  {
    id: 't4-present-perfect-continuous',
    title: 'T-4: Present Perfect Continuous Tense',
    desc: 'Actions started in past and continuing or just stopped.',
    notes: 'Form: Subject + have/has + been + verb-ing\nI have been studying for two hours. She has been working here since January.\n\nNegative: I haven\'t been sleeping well lately. She hasn\'t been feeling well.\n\nQuestions: How long have you been waiting? Has it been raining?\n\nUses:\n1. Action continuing to now: I have been waiting since 2 PM.\n2. Action just stopped (visible result): You are wet. Have you been walking in rain?\n3. Emphasis on duration: They have been building this bridge for years.\n\nDifference: I have read that book (completed) vs I have been reading that book (still reading).\n\nFor + duration (for 2 hours) | Since + starting point (since Monday).'
  },
  {
    id: 't5-simple-past',
    title: 'T-5: Simple Past Tense',
    desc: 'Completed actions at a definite time in the past.',
    notes: 'Regular: base + -ed (walked, studied, stopped, danced)\n\nIrregular groups:\n1. No change: put-put, cut-cut, let-let\n2. Vowel change: sing-sang, drink-drank, swim-swam\n3. Vowel + -t: buy-bought, bring-brought, think-thought\n4. Completely: go-went, be-was/were\n\nNegative: Subject + didn\'t + base verb (I didn\'t go.)\n\nQuestions: Did + subject + base verb? (Did you call him?)\n\nTime markers: yesterday, last night/week/month, in 2020, two days ago, when I was young.'
  },
  {
    id: 't6-past-continuous',
    title: 'T-6: Past Continuous Tense',
    desc: 'Actions in progress at a specific past time.',
    notes: 'Form: Subject + was/were + verb-ing\nI was sleeping at 10 PM. She was cooking when I arrived.\n\nNegative: I wasn\'t listening. They weren\'t working.\n\nQuestions: Was he sleeping when you called? What were you doing at 5 PM?\n\nUses:\n1. Interrupted: I was reading when the phone rang.\n2. Background: The sun was shining, birds were singing.\n3. Parallel: I was cooking while she was cleaning.\n4. Specific past time: At 8 PM yesterday, I was watching TV.\n\nCompare: I read a book (complete) vs I was reading a book at 8 PM (in progress at that time).'
  },
  {
    id: 't7-past-perfect',
    title: 'T-7: Past Perfect Tense',
    desc: 'The "past before the past" - earlier of two past actions.',
    notes: 'Form: Subject + had + past participle (V3)\nI had finished dinner when she arrived. They had already left before I called.\n\nNegative: I hadn\'t eaten anything before the party.\n\nQuestions: Had you ever visited Jaipur before? Had she finished when you arrived?\n\nUses:\n1. Action before another past action: When I reached, the train had left.\n2. Cause of past situation: She was tired because she had worked all day.\n\nSignal words: already, just, never, ever, before, by the time, after, when, because\n\nCompare: I ate lunch then I went out (one after another) vs After I had eaten lunch, I went out (earlier action marked).'
  },
  {
    id: 't8-past-perfect-continuous',
    title: 'T-8: Past Perfect Continuous Tense',
    desc: 'Duration of action before another point in the past.',
    notes: 'Form: Subject + had been + verb-ing\nI had been waiting for an hour when the bus arrived. She had been working there for 10 years before she quit.\n\nNegative: I hadn\'t been feeling well before the doctor came.\n\nQuestions: How long had you been studying when the power went out?\n\nUses:\n1. Duration before past event: I had been driving for 6 hours when I stopped to rest.\n2. Cause of past situation: He was exhausted because he had been working all day.\n\nCompare: I had finished the book (completed action) vs I had been reading the book (in progress, emphasises duration).'
  },
  {
    id: 't9-simple-future',
    title: 'T-9: Simple Future Tense - Will & Shall',
    desc: 'Predictions, promises, offers, spontaneous decisions.',
    notes: 'Form: Subject + will + base verb\nI will call you tomorrow. She will arrive at 6 PM.\n\nShall (formal, I/We): I shall be there. Shall I open the window? (offer)\n\nNegative: will not (won\'t) + base verb (I won\'t forget you.)\n\nQuestions: Will + subject + base verb? (Will you help me?)\n\nUses: predictions (It will rain), promises (I will help), offers (I\'ll carry your bag), spontaneous decisions (I\'ll get it!), requests (Will you be quiet?).\n\nTime words: tomorrow, next week, soon, later, in the future, tonight.'
  },
  {
    id: 't10-future-continuous',
    title: 'T-10: Future Continuous Tense',
    desc: 'Actions that will be in progress at a specific future time.',
    notes: 'Form: Subject + will be + verb-ing\nThis time tomorrow, I will be flying to London. Don\'t call at 8 PM; I will be having dinner.\n\nNegative: I won\'t be working at that time.\n\nQuestions: Will you be using the car tomorrow? What will you be doing at 5 PM?\n\nUses:\n1. Action in progress at specific future time: At midnight, we will be sleeping.\n2. Polite questions about plans: Will you be joining us for dinner?\n3. Predicting the present: Don\'t call her now; she will be putting the baby to sleep.\n\nCompare: I will work tomorrow (intention) vs I will be working at 10 AM (in progress at that time).'
  },
  {
    id: 't11-future-perfect',
    title: 'T-11: Future Perfect Tense',
    desc: 'Actions that will be completed by a certain future time.',
    notes: 'Form: Subject + will have + past participle (V3)\nBy next year, I will have graduated. She will have finished the report by 5 PM.\n\nNegative: I won\'t have completed the project by Friday.\n\nQuestions: Will you have finished by tomorrow? How many chapters will you have read?\n\nUses:\n1. Completed before a future time: By 2026, I will have been here for 5 years.\n2. Completed before another future action: When you arrive, I will have already cooked dinner.\n\nSignal words: by (by next week, by Friday), by the time, before, when\n\nCompare: I will finish the work (just saying) vs I will have finished by 6 PM (completed before 6).'
  },
  {
    id: 't12-future-perfect-continuous',
    title: 'T-12: Future Perfect Continuous Tense',
    desc: 'Duration of action up to a specific future time.',
    notes: 'Form: Subject + will have been + verb-ing\nBy December, I will have been working here for 5 years. Next month, we will have been living here for a decade.\n\nNegative (less common): I won\'t have been studying that long.\n\nQuestions: How long will you have been living here by next year?\n\nUses:\n1. Duration up to a future time: By 2026, she will have been teaching for 20 years.\n2. Cause of future situation: He will be tired because he will have been working all day.\n\nCompare: I will have finished by 5 PM (completed action) vs I will have been working for 6 hours by 5 PM (duration emphasis).'
  },
  {
    id: 'modals-can-could-may-might',
    title: 'Modals - Can, Could, May, Might',
    desc: 'Ability, permission, possibility, polite requests.',
    notes: 'Can: ability (I can swim), permission informal (Can I go out?), possibility (This can be dangerous)\nCould: past ability (I could run fast), polite request (Could you help me?), possibility (It could rain)\nMay: permission formal (May I come in?), possibility 50% (It may rain)\nMight: possibility less than may (It might rain ~30%), past form of may (He said he might come)\n\nCommon errors:\n- Wrong: He can to swim. (never use "to" after modals)\n- Wrong: He cans swim. (no -s for third person)\n- Correct: He can swim.'
  },
  {
    id: 'modals-should-must-ought',
    title: 'Modals - Should, Must, Ought To, Would, Shall',
    desc: 'Obligation, advice, necessity, offers.',
    notes: 'Should (advice): You should see a doctor. You shouldn\'t eat too much sugar.\n\nMust (strong obligation - internal): I must finish this today. You must not (mustn\'t) smoke here. (prohibition)\n\nHave to (obligation - external): I have to wear a uniform at work.\n\nMust vs Have to: I must study (my decision) vs I have to study (teacher required it).\n\nOught to (moral obligation): You ought to help your parents.\n\nWould: polite request (Would you open the door?), preference (I would rather stay home), imaginary (If I were rich, I would travel).\n\nShall (formal): Shall I carry your bag? Shall we go?'
  },
  {
    id: 'prepositions-place-deep',
    title: 'Prepositions of Place - Deep Dive',
    desc: 'Detailed usage of prepositions for location.',
    notes: 'IN (enclosed): in a room, in a city, in a country, in the sky, in bed, in a book\n\nON (surface/line): on the table, on the wall, on a page, on a bus, on the left, on the coast\n\nAT (specific point): at the door, at the bus stop, at the desk, at the top, at home, at work, at school\n\nOther:\nABOVE/OVER (higher), BELOW/UNDER (lower), BETWEEN (middle of two)\nAMONG (group of 3+), BESIDE/NEXT TO (at side)\nOPPOSITE (across), BEHIND (back), IN FRONT OF (front)\nNEAR (close), FAR FROM (distant)'
  },
  {
    id: 'prepositions-time-deep',
    title: 'Prepositions of Time - Deep Dive',
    desc: 'Detailed usage of prepositions for time.',
    notes: 'AT (specific time): at 5 o\'clock, at midnight, at noon, at night, at the moment, at Diwali, at the weekend\n\nIN (longer periods): in the morning/afternoon/evening, in January, in 2024, in summer, in the 21st century, in a few minutes\n\nON (specific days): on Monday, on January 1st, on Monday morning, on Diwali day\n\nOther: BEFORE (before exam), AFTER (after school), BY (by Friday - deadline)\nUNTIL/TILL (until 10 PM), SINCE (since morning - starting point)\nFOR (for 2 hours - duration), DURING (during class), WITHIN (within a week)'
  },
  {
    id: 'prepositions-movement',
    title: 'Prepositions of Movement & Direction',
    desc: 'To, into, onto, through, across, along, around.',
    notes: 'TO (destination): go to school\nTOWARDS (direction): walk towards the station\nINTO (entering): jump into the pool\nONTO (moving onto): climb onto the roof\nOUT OF (exiting): run out of the house\nTHROUGH (from end to end): drive through the tunnel\nACROSS (side to side): swim across the river\nALONG (following): walk along the beach\nAROUND (circling): walk around the lake\nUP/DOWN: climb up, walk down\nOVER (above and across): jump over the fence\nUNDER (below): crawl under the table\nPAST (beyond): walk past the bank\nOFF (away from): fall off the chair\nFROM (starting): come from Delhi'
  },
  {
    id: 'coordinating-conjunctions',
    title: 'Coordinating & Subordinating Conjunctions',
    desc: 'Joining equal ideas and connecting clauses.',
    notes: 'Coordinating (FANBOYS):\nFor (reason), And (addition), Nor (negative addition)\nBut (contrast), Or (choice), Yet (contrast), So (result)\n\nSubordinating conjunctions join dependent + independent clauses.\n\nTime: after, before, when, while, as, since, until, as soon as\nCause: because, since, as\nCondition: if, unless, provided that, as long as\nContrast: although, though, even though, while, whereas\nPurpose: so that, in order that\n\nExamples:\nI stayed home because it was raining.\nAlthough it rained, we went out.\nIf you study, you will pass.'
  },
  {
    id: 'correlative-conjunctions',
    title: 'Correlative Conjunctions',
    desc: 'Paired: either...or, neither...nor, both...and, not only...but also.',
    notes: 'Both...and: Both Ravi and Sita are coming. She is both intelligent and hardworking.\n\nEither...or (one of two): You can have either tea or coffee. Either you come or I go alone.\n\nNeither...nor (none of two): Neither John nor Peter was there. I like neither tea nor coffee.\n\nNot only...but also: She not only sings but also dances. Not only did she come, but she also brought a gift.\n\nWhether...or: I don\'t know whether to go or stay.\n\nSubject-verb agreement: verb agrees with nearest subject.\nNeither the teacher nor the students were present.\nNeither the students nor the teacher was present.'
  },
  {
    id: 'noun-phrase-verb-phrase',
    title: 'Noun Phrase & Verb Phrase',
    desc: 'Groups of words acting as a noun or verb.',
    notes: 'Noun Phrase = noun + modifiers (acts as noun):\nThe tall man, A beautiful red flower, My best friend\'s brother\nThe boy in the blue shirt, A book of great value\n\nFunction as: Subject (The tall man is my father), Object (I saw a beautiful flower), Complement (He is my best friend)\n\nVerb Phrase = main verb + helping verbs:\nis sleeping, has been waiting, will have finished\ncan speak, should have been studying\n\nExamples:\nShe is cooking dinner. (VP = is cooking)\nThey have been working all day. (VP = have been working)\nI will call you tomorrow. (VP = will call)'
  },
  {
    id: 'adjective-adverb-phrases',
    title: 'Adjective Phrase & Adverb Phrase',
    desc: 'Groups of words describing a noun or modifying a verb.',
    notes: 'Adjective Phrase (acts as adjective):\nSingle word: The wealthy man -> Phrase: The man of great wealth\nSingle word: A pretty girl -> Phrase: A girl with pretty features\n\nExamples:\nThe dress with blue flowers is beautiful.\nA man full of courage saved the child.\nThe house at the end of the street is ours.\n\nAdverb Phrase (acts as adverb):\nSingle word: She spoke politely -> Phrase: She spoke in a polite manner\nSingle word: He arrived late -> Phrase: He arrived at a late hour\n\nExamples:\nHe ran as fast as possible.\nThey searched in every corner.\nThe train arrived on time.\nI go to the gym twice a week.'
  },
  {
    id: 'prepositional-phrase',
    title: 'Prepositional Phrase',
    desc: 'Preposition + its object and modifiers.',
    notes: 'Structure: Preposition + (modifiers) + noun/pronoun (object)\nIn the box | On the table | Under the big tree | With my best friend | After the long journey\n\nFunction 1 - As adjective (modifies noun):\nThe book on the table is mine. (which book?)\nA man from Delhi came here.\n\nFunction 2 - As adverb (modifies verb):\nShe walked to the park. (where?)\nHe arrived after lunch. (when?)\nThey worked with great effort. (how?)\n\nCommon: in the morning (time), at school (place), with care (manner), because of rain (cause)\n\nNote: A preposition always has an object. No object = adverb particle.\nHe ran up the stairs. (preposition) vs He looked up. (adverb particle)'
  },
  {
    id: 'clauses-independent-dependent',
    title: 'Clauses - Independent & Dependent',
    desc: 'Understanding main and subordinate clauses.',
    notes: 'Clause = group of words with subject + verb.\n\nIndependent (makes complete sense alone):\nI went to school. She likes ice cream. The sun is shining.\n\nDependent (incomplete alone):\nBecause it was raining | When she arrived | Who lives next door\n\nCombined:\nI stayed home because it was raining.\n(Independent: I stayed home) + (Dependent: because it was raining)\n\nTypes of dependent clauses:\n1. Noun clause (acts as noun): I know that he is honest.\n2. Adjective clause (describes noun): The man who lives next door is kind.\n3. Adverb clause (modifies verb): I will come if you invite me.\n\nSignal words: when, while, because, if, although, who, which, that, where'
  },
  {
    id: 'noun-clause',
    title: 'Noun Clause',
    desc: 'A clause that functions as a noun.',
    notes: 'Noun clause acts as a noun - subject, object, or complement.\n\nStart with: that, what, whatever, whether, if, who, whom, which, why, how, where, when\n\nAs subject:\nWhat he said surprised me.\nWhether she comes or not doesn\'t matter.\nThat he passed the exam is great news.\n\nAs object:\nI know that he is honest.\nShe said what she felt.\nI wonder if she will come.\n\nAs complement:\nThe truth is that he was lying.\nMy question is whether you agree.\nThat is what I wanted.\n\nDifference from relative clause:\nNoun clause: I know what he said. (the clause = the thing I know)\nRelative clause: I know the words that he said. (describes "the words")'
  },
  {
    id: 'adjective-clause',
    title: 'Adjective (Relative) Clause',
    desc: 'A clause that describes or identifies a noun.',
    notes: 'Relative clause modifies a noun/pronoun.\n\nRelative pronouns:\nWHO (people, subject), WHOM (people, object, formal), WHICH (things/animals)\nTHAT (people/things, defining only), WHOSE (possession), WHERE (places), WHEN (times), WHY (reasons)\n\nDefining (essential, no commas):\nThe man who lives next door is a doctor.\nThe book that I read was amazing.\n\nNon-defining (extra info, commas needed):\nMy brother, who lives in Delhi, is a lawyer.\nThe Eiffel Tower, which is in Paris, is beautiful.\n\nWhose: The girl whose bag was stolen is crying.\n\nWhere: The house where I was born is now sold.\n\nWhen: I remember the day when we first met.\n\nImportant: NEVER use "that" in non-defining clauses.'
  },
  {
    id: 'adverb-clause',
    title: 'Adverb Clause',
    desc: 'A clause that modifies a verb, adjective, or adverb.',
    notes: 'Adverb clauses tell how, when, where, why, under what condition.\n\nTime: When I arrived, they were eating. While I was walking, I saw a snake.\nI will wait until you come back. As soon as she saw me, she smiled.\n\nPlace: I will go wherever you go. She sat where I could see her.\n\nReason: I stayed home because it was raining. Since you are tired, you should rest.\n\nPurpose: I studied hard so that I could pass.\n\nResult: She was so tired that she fell asleep. It was such a hot day that we stayed indoors.\n\nCondition: If you study, you will pass. Unless you hurry, you will be late.\n\nContrast: Although it rained, we played. Even though he tried, he failed.'
  },
  {
    id: 'degrees-of-comparison',
    title: 'Degrees of Comparison',
    desc: 'Positive, comparative, superlative forms.',
    notes: 'Positive (describes one): Tina is tall. The car is fast.\n\nComparative (compares two): Tina is taller than Ravi. More + adj.\n\nSuperlative (compares 3+): Tina is the tallest girl in class.\n\nFormation:\n1 syllable: add -er/-est (tall->taller->tallest)\n- CVC double: big->bigger->biggest, hot->hotter->hottest\n- e: cute->cuter->cutest\n- y: happy->happier->happiest\n\n2+ syllables: more/most (beautiful->more beautiful->most beautiful)\n\nIrregular:\ngood->better->best | bad->worse->worst\nfar->farther/further->farthest/furthest\nlittle->less->least | much/many->more->most'
  },
  {
    id: 'order-of-adjectives',
    title: 'Order of Adjectives',
    desc: 'Correct sequence when using multiple adjectives.',
    notes: 'OSASCOMP order: Opinion -> Size -> Age -> Shape -> Colour -> Origin -> Material -> Purpose + Noun\n\nO: beautiful, ugly, nice, horrible, lovely\nS: big, small, tiny, huge, tall\nA: old, new, young, ancient, modern\nS: round, square, flat, triangular\nC: red, blue, green, dark, bright\nO: Indian, Chinese, American, European\nM: wooden, plastic, cotton, silk, gold\nP: sleeping (bag), racing (car), cooking (oil)\n\nExamples:\nA beautiful small old round red Indian wooden gardening table.\nA lovely young French singer.\nAn expensive new black leather jacket.\n\nComma between same type: She is a kind, intelligent woman. (both opinions)'
  },
  {
    id: 'active-passive-present',
    title: 'Active & Passive Voice - Present Tenses',
    desc: 'Converting active to passive in present tenses.',
    notes: 'Passive: Subject + be (conjugated) + past participle (V3) + (by agent)\n\nSimple Present:\nActive: She writes a letter. | Passive: A letter is written by her.\nActive: The cat chases the mouse. | Passive: The mouse is chased by the cat.\n\nPresent Continuous:\nActive: She is writing a letter. | Passive: A letter is being written by her.\nActive: They are building a house. | Passive: A house is being built.\n\nPresent Perfect:\nActive: She has written a letter. | Passive: A letter has been written by her.\nActive: Someone has stolen my bag. | Passive: My bag has been stolen.\n\nRules:\n1. Object of active -> Subject of passive\n2. Verb changes to be (same tense) + V3\n3. Subject of active -> optional "by + agent"\n\nOmit agent when doer is unknown (My bag has been stolen) or obvious (Rice is grown in India).'
  },
  {
    id: 'active-passive-past-future',
    title: 'Active & Passive Voice - Past & Future Tenses',
    desc: 'Passive forms for past and future tenses with modals.',
    notes: 'Simple Past:\nActive: Shakespeare wrote Hamlet. | Passive: Hamlet was written by Shakespeare.\n\nPast Continuous:\nActive: They were building a bridge. | Passive: A bridge was being built.\n\nPast Perfect:\nActive: They had finished the work. | Passive: The work had been finished.\n\nSimple Future (will):\nActive: She will deliver the package. | Passive: The package will be delivered.\n\nFuture (going to):\nActive: They are going to open a new store. | Passive: A new store is going to be opened.\n\nPassive with Modals: modal + be + V3\nActive: You must finish this. | Passive: This must be finished.\nActive: She can solve this. | Passive: This can be solved.\nActive: Someone must have stolen it. | Passive: It must have been stolen.'
  },
  {
    id: 'direct-indirect-statements',
    title: 'Direct & Indirect Speech - Statements',
    desc: 'Reporting statements with tense and pronoun changes.',
    notes: 'Direct: exact words in quotes. He said, "I am tired."\nIndirect: reported without quotes. He said that he was tired.\n\nTense changes (backshift):\n"eat" -> ate | "am eating" -> was eating | "have eaten" -> had eaten\n"ate" -> had eaten | "will eat" -> would eat | "can" -> could\n"may" -> might | "must" -> had to\n\nNo change if:\n- Universal truth: "Earth is round." -> He said earth is round.\n- Reporting verb present tense: "I am happy" -> She says she is happy.\n- Past perfect already: "I had finished." -> He said he had finished.\n\nTime/place changes:\nhere->there, now->then, today->that day\nyesterday->the day before, tomorrow->the next day\nthis->that, come->go'
  },
  {
    id: 'subject-verb-agreement-basic',
    title: 'Subject-Verb Agreement - Basic Rules',
    desc: 'Verb matching the subject in number and person.',
    notes: 'Rule 1: Singular subject -> singular verb (He plays. The dog barks.)\nRule 2: Plural subject -> plural verb (They play. The dogs bark.)\nRule 3: I + am (I am a student.)\nRule 4: You + are/do (You are my friend.)\nRule 5: Subjects joined by "and" -> plural verb (Ram and Shyam are brothers.)\nBUT: Bread and butter is my breakfast. (single idea)\nRule 6: Either/or, neither/nor -> verb agrees with nearest subject\nNeither the teacher nor the students were present.\nNeither the students nor the teacher was present.\nRule 7: Each, every, everyone -> singular verb (Each student has a book. Everyone is here.)\nRule 8: Collective nouns - The team is strong (unit) vs The team are divided (individuals).'
  },
  {
    id: 'subject-verb-agreement-special',
    title: 'Subject-Verb Agreement - Special Cases',
    desc: 'Advanced cases: indefinites, amounts, fractions, titles.',
    notes: 'Indefinite pronouns (always singular):\nsomeone, anybody, everyone, nobody, each, either, neither\nEveryone is welcome. Neither of the answers is correct.\n\nAmounts (singular): Ten dollars is too much. Five kilometres is a long distance.\n\nFractions: 2/3 of the work is done. (uncountable) vs 2/3 of the students are present. (countable)\n\nThe number vs A number:\nThe number of students is increasing. (singular)\nA number of students are absent. (plural)\n\nTitles: The Adventures of Tom Sawyer is a classic. (singular)\n\nThere is/There are:\nThere is a book on the table. (singular first noun)\n\nPhrases like "along with", "as well as" do NOT change the subject number.\nThe teacher, along with the students, is going on a trip.'
  },
  {
    id: 'determiners',
    title: 'Determiners',
    desc: 'Words that introduce and specify nouns.',
    notes: 'Articles: a/an (indefinite), the (definite)\n\nDemonstratives: this (near singular), that (far singular), these (near plural), those (far plural)\n\nPossessives: my, your, his, her, its, our, their\n\nQuantifiers: some, any, no, every, each, all, both, half, many, much, few, little, several\n\nNumbers: one, two (cardinal) | first, second (ordinal)\n\nDistributives: each, every, either, neither\n\nOrder of determiners:\n1. Predeterminers: all, both, half, double\n2. Central: a/an, the, this, that, my, your, some, any\n3. Postdeterminers: many, much, few, several, two, first\n\nCannot use two central determiners together.\nWrong: my that book | Correct: that book of mine'
  },
  {
    id: 'quantifiers-deep',
    title: 'Quantifiers - Some, Any, Much, Many, Few, Little',
    desc: 'Expressing quantity for countable and uncountable nouns.',
    notes: 'Countable: many (How many books?), a few/few (A few people came vs Few people came - almost none), several, a number of\n\nUncountable: much (How much water?), a little/little (A little sugar left vs Little time remains - almost none), a bit of, a great deal of\n\nBoth:\nsome (positive): I have some money and some friends.\nany (negative/question): I don\'t have any money. Do you have any?\nno/none: I have no money. None of us knew.\na lot of / lots of: A lot of people came. Lots of water was wasted.\nplenty of: We have plenty of time.\nenough: We have enough chairs.\n\nDifference: Few people came (disappointing) vs A few people came (some came).\nLittle time left (worried) vs A little time left (okay).'
  },
  {
    id: 'distributives',
    title: 'Distributives - Each, Every, Either, Neither, Both, All, None',
    desc: 'Words referring to individual members of a group.',
    notes: 'Each (every single one, individually - 2+): Each student must submit a project. Each of the boys was given a prize.\n\nEvery (all members of group - 3+): Every student passed. Every cloud has a silver lining.\n\nEach vs Every: Each focuses on individuals, Every focuses on whole group. Use "each" for two.\n\nEither (one of two): Either road leads to the station. Either of the two answers is correct.\n\nNeither (not one of two): Neither answer is correct. Neither of them was present.\n\nBoth (the two together): Both students are intelligent. I like both options.\n\nAll (3+ together): All students are present. All is well.\n\nNone (not any of 3+): None of the students was/were absent. None of this is true.'
  },
  {
    id: 'question-tags-deep',
    title: 'Question Tags',
    desc: 'Short questions at end of statements for confirmation.',
    notes: 'Positive statement -> negative tag:\nYou are Indian, aren\'t you?\nShe speaks English, doesn\'t she?\nThey have arrived, haven\'t they?\nHe can swim, can\'t he?\nYou will come, won\'t you?\n\nNegative statement -> positive tag:\nYou aren\'t tired, are you?\nHe doesn\'t smoke, does he?\nShe hasn\'t left, has she?\nThey can\'t swim, can they?\n\nSpecial cases:\nI am right, aren\'t I? (NOT amn\'t I)\nLet\'s go, shall we?\nOpen the door, will you? (imperative)\nNobody came, did they? (indefinite -> they)\nNothing is wrong, is it? (nothing -> it)\nEveryone is here, aren\'t they?\n\nIntonation: rising (genuine question) vs falling (expecting agreement).'
  },
  {
    id: 'punctuation-commas-apostrophes',
    title: 'Punctuation - Commas, Apostrophes, Capitalisation',
    desc: 'Using commas, apostrophes, and capitalisation rules.',
    notes: 'Comma: lists (apples, bananas, oranges), after intro phrases (After dinner, we went out), before conjunctions in compound sentences, with non-defining clauses (My brother, who lives in Delhi, is a doctor), direct address (Ravi, come here), question tags, adjectives (a dark, cold night).\n\nApostrophe:\nPossession singular: the boy\'s book, Ravi\'s car\nPossession plural: the boys\' books, the teachers\' room\nIrregular plural: the children\'s toys, the men\'s club\nContractions: don\'t, can\'t, I\'ll, she\'s\nTime: a day\'s work, two weeks\' notice\n\nCapitalisation: start of sentence, proper nouns, "I", titles (Mr, Dr), important words in titles (The Great Gatsby), direct quotes (He said, "Hello.")'
  },
  {
    id: 'punctuation-colons-semicolons',
    title: 'Punctuation - Colons, Semicolons, Quotation Marks',
    desc: 'Advanced punctuation for formal writing.',
    notes: 'Colon (:):\nIntroducing a list (I need: a pen, paper, ruler), explanation (I was late: the traffic was terrible), quote (The teacher said: "Work hard."), between clauses where second explains first (The plan was simple: we would surprise her), time (5:30 PM), titles (Grammar: A Beginner\'s Guide)\n\nSemicolon (;):\nJoining related independent clauses (I love music; I listen every day), lists with internal commas (Delhi, India; London, UK; Sydney, Australia)\n\nQuotation Marks:\nDirect speech (She said, "I am coming."), titles of short works (poem "The Road Not Taken"), scare quotes (His "solution" didn\'t work)\n\nSingle vs Double:\nBritish: single quotes first. American: double quotes first.\nPunctuation with quotes: AmE puts comma/period inside quotes.'
  }
];

export default elementary;
