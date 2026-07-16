import { GrammarChapter } from './grammarCurriculumBeginner';

const intermediate: GrammarChapter[] = [
  {
    id: 'sentence-reordering-assertive',
    title: 'Sentence Reordering - Assertive Sentences',
    desc: 'Rearranging jumbled words to form correct declarative sentences.',
    notes: 'Rules: Identify subject, identify verb, arrange Subject+Verb+Object+Adverbials. Start with capital letter, end with full stop.\n\nStructure: Subject + Verb + (Object) + (Manner) + (Place) + (Time)\nI met my friend at the park yesterday.\n\nExamples:\nis / the / shining / sun -> The sun is shining.\nlive / in / I / Delhi -> I live in Delhi.\nvery / she / beautifully / sings -> She sings very beautifully.\nevery day / his / he / homework / completes -> He completes his homework every day.\n\na / of / is / helpful / friend / true / God / boon -> A true friend is a boon of God.\n\nTips: Articles (a, an, the) come before nouns. Prepositions start phrases. Time adverbs at end/beginning.'
  },
  {
    id: 'sentence-reordering-interrogative',
    title: 'Sentence Reordering - Interrogative & Exclamatory',
    desc: 'Rearranging jumbled words into questions and exclamations.',
    notes: 'Questions: Question word + Helping verb + Subject + Main verb + (?)\nyou / where / do / live -> Where do you live?\nshe / is / who -> Who is she?\nlike / you / do / coffee -> Do you like coffee?\n\nYes/No: Helping verb + Subject + Main verb + (?)\nis / he / coming -> Is he coming?\nyou / speak / can / English -> Can you speak English?\n\nExclamatory: What/How + Adjective/Noun phrase + Subject + Verb + (!)\nbeautiful / is / she / how -> How beautiful she is!\na / day / what / lovely -> What a lovely day!\nfast / runs / he / how -> How fast he runs!\n\n"What" followed by noun phrase. "How" followed by adjective/adverb.'
  },
  {
    id: 'gap-filling-grammar',
    title: 'Gap Filling - Grammar Based',
    desc: 'Filling blanks with correct grammatical forms.',
    notes: 'Tenses:\nShe ___ (go) to school every day. -> goes\nThey ___ (play) when it started raining. -> were playing\nI ___ (finish) before dinner. -> had finished\nHe ___ (live) here since 2020. -> has been living\n\nModals:\nYou ___ (should/must) respect elders.\n___ (Can/May) I use your phone?\n\nArticles:\none-eyed man -> a (w sound)\nhonest woman -> an (h silent)\n___ sun rises in ___ east. -> The, the\n\nPrepositions:\ndied ___ cancer -> of | good ___ Maths -> at\ninterested ___ this -> in | arrived ___ the station -> at\n\nSubject-verb:\nNeither the teacher nor the students ___ (was/were) present. -> were\nEach of the boys ___ (has/have) a book. -> has\nThe news ___ (is/are) good. -> is'
  },
  {
    id: 'gap-filling-prepositions',
    title: 'Gap Filling - Prepositions & Conjunctions',
    desc: 'Filling blanks with prepositions and conjunctions.',
    notes: 'Prepositions:\n1. fond ___ music (of)\n2. interested ___ French (in)\n3. famous ___ novels (for)\n4. died ___ hunger (of)\n5. proud ___ country (of)\n6. married ___ doctor (to)\n7. suffering ___ cold (from)\n8. agree ___ you ___ this (with, on)\n9. train is ___ time (on)\n10. prefers tea ___ coffee (to)\n11. boast ___ wealth (of/about)\n12. accused ___ theft (of)\n13. angry ___ students (with)\n14. good ___ painting (at)\n15. look forward ___ meeting (to)\n\nConjunctions:\n1. rich ___ unhappy (but)\n2. waited ___ he arrived (until)\n3. worked hard ___ she could pass (so that)\n4. ___ you work hard, you won\'t succeed (Unless)\n5. ___ cute ___ everyone loves her (so...that)\n6. like ___ tea ___ coffee (neither...nor)\n7. ___ he is rich, he is humble (Although)'
  },
  {
    id: 'reported-speech-commands',
    title: 'Reported Speech - Commands, Requests, Suggestions',
    desc: 'Reporting orders, requests, advice, and suggestions.',
    notes: 'Commands: Reporting verb + person + to + base verb\n"Sit down." -> He ordered me to sit down.\n"Don\'t move." -> He ordered me not to move.\n"Leave the room." -> The teacher commanded him to leave.\n\nRequests:\n"Please help me." -> He requested me to help him.\n"Please don\'t go." -> She begged me not to go.\n\nAdvice:\n"You should see a doctor." -> He advised me to see a doctor.\n"Don\'t smoke." -> The doctor advised me not to smoke.\n\nSuggestions:\n"Let\'s go out." -> He suggested going out. / He suggested that we go out.\n"Why don\'t we eat?" -> She suggested eating.\n\nProhibitions:\n"Don\'t run." -> The teacher forbade us to run.\n"No smoking." -> The notice forbade smoking.\n\nReporting verbs: told, ordered, commanded, instructed, directed, forbade, requested, begged, advised, suggested'
  },
  {
    id: 'reported-speech-questions',
    title: 'Reported Speech - Questions',
    desc: 'Reporting yes/no and wh- questions.',
    notes: 'Yes/No Questions:\nDirect: "Are you coming?"\nIndirect: He asked if/whether I was coming.\n\nStructure: asked + if/whether + statement (NOT question order)\n"Do you like coffee?" -> She asked if I liked coffee.\n"Have you finished?" -> She asked if I had finished.\n"Will you help me?" -> He asked whether I would help him.\n\nWh- Questions:\nDirect: "Where do you live?"\nIndirect: He asked where I lived.\n\nStructure: asked + wh-word + statement (NOT question order!)\n\nCommon error: He asked where did I live. (WRONG)\nCorrect: He asked where I lived.\n\n"What is your name?" -> She asked what my name was.\n"When will you arrive?" -> He asked when I would arrive.\n"Why did you leave?" -> He asked why I had left.\n\nKey rule: In reported questions, subject ALWAYS comes before verb. No do/does/did.'
  },
  {
    id: 'passive-all-tenses',
    title: 'Passive Voice - All Tenses Review',
    desc: 'Comprehensive review of passive forms across tenses.',
    notes: 'Simple Present: is/am/are + V3 (A letter is written)\nPresent Continuous: is/am/are + being + V3 (A letter is being written)\nPresent Perfect: has/have + been + V3 (A letter has been written)\n\nSimple Past: was/were + V3 (A letter was written)\nPast Continuous: was/were + being + V3 (A letter was being written)\nPast Perfect: had + been + V3 (A letter had been written)\n\nSimple Future: will + be + V3 (A letter will be written)\nGoing to: is/am/are + going to + be + V3 (A letter is going to be written)\n\nModal: modal + be + V3 (A letter must be written)\nModal + have: modal + have + been + V3 (A letter must have been written)\n\nPresent Infinitive: wants + to be + V3 (She wants a letter to be written)\nGerund: insists on + being + V3 (She insists on the letter being written)'
  },
  {
    id: 'passive-modals',
    title: 'Passive Voice - With Modals & Infinitives',
    desc: 'Passive constructions with modals and infinitive forms.',
    notes: 'Passive with modals: Modal + be + V3\ncan: This can be done easily.\ncould: It could be finished by tomorrow.\nmay: The meeting may be postponed.\nmight: The letter might be lost.\nmust: The work must be completed.\nshould: Children should be taught manners.\nought to: This ought to be reported.\nhave to: The form has to be signed.\n\nModal + have + V3:\nmust have: It must have been stolen.\nshould have: The work should have been finished.\ncould have: The problem could have been solved.\nmight have: The letter might have been misplaced.\n\nPassive with infinitive:\nActive: We need to fix this. -> Passive: This needs to be fixed.\n\nPassive with gerund:\nActive: The car needs washing. (= needs to be washed)\nThe report needs rewriting. (= needs to be rewritten)\n\nCausative passive:\nI had my car repaired. I got my hair cut. She had her house painted.'
  },
  {
    id: 'modals-certainty',
    title: 'Modals Deep Dive - Degrees of Certainty',
    desc: 'Expressing certainty, probability, and possibility.',
    notes: 'CERTAINTY (100%): must be / can\'t be\nShe must be at home. She can\'t be at home. (I\'m sure)\nPast: She must have been at home. She couldn\'t have been.\n\nPROBABILITY (~90%): should, ought to\nShe should be at home now. She should arrive soon.\n\nLIKELY (~70%): be likely to\nShe is likely to be at home. It is likely to rain.\n\nPOSSIBILITY (~50%): may, might, could\nShe may be at home. It might rain. We could go out.\nPast: She may have left. She might have forgotten.\n\nIMPOSSIBLE (0%): can\'t\nShe can\'t be at home. (I know she is not)\nShe can\'t have left already.\n\nCommon expressions: I\'m sure/certain that... / I think/expect that... / It\'s possible/likely that... / I doubt if...'
  },
  {
    id: 'modals-past-forms',
    title: 'Modals - Past Forms (Modal + Have + V3)',
    desc: 'Must have, could have, should have, might have, needn\'t have.',
    notes: 'Must have (certainty): The lights are off. He must have left. She must have forgotten.\n\nCould have (possibility that didn\'t happen):\nI could have become a doctor. (but I didn\'t)\nHe could have won the race. He could have told me earlier.\n\nMight/May have (possibility - less certain):\nShe might have missed the train. He may have already heard.\n\nCan\'t have (certainty it didn\'t happen):\nHe can\'t have finished already! It\'s only 10 AM.\nShe can\'t have said that. She\'s too polite.\n\nShould have (past regret/criticism):\nI should have studied harder. You shouldn\'t have lied.\n\nWould have (imagined past result):\nI would have helped, but I was busy. She would have loved the party.\n\nNeedn\'t have (unnecessary past action):\nI needn\'t have brought an umbrella. It didn\'t rain.\nvs didn\'t need to: I didn\'t need to go. (= I didn\'t go)'
  },
  {
    id: 'phrasal-verbs',
    title: 'Phrasal Verbs',
    desc: 'Verb + particle combinations with meaning changes.',
    notes: 'Separable (object between or after):\nTurn off the light / Turn the light off.\nPut on your shoes / Put your shoes on.\nPick up the book / Pick the book up.\n\nInseparable (object after particle):\nLook after the children (NOT look the children after)\nRun into an old friend. Get over an illness.\n\nCommon phrasal verbs:\ngive up = quit | look for = search | find out = discover\ncome across = encounter | break down = stop working\nbring up = raise (children/topic) | carry on = continue\nput off = postpone | take off = remove/leave\nturn up = arrive/increase\n\nThree-part: put up with = tolerate\nlook forward to = anticipate\nrun out of = deplete'
  },
  {
    id: 'idioms-phrases',
    title: 'Idioms & Phrases',
    desc: 'Common idiomatic expressions with meanings.',
    notes: 'Idioms are phrases with figurative meanings.\n\nCommon idioms:\nA piece of cake = very easy\nOnce in a blue moon = rarely\nHit the nail on the head = be exactly right\nBreak the ice = start conversation\nCost an arm and a leg = very expensive\nLet the cat out of the bag = reveal a secret\nBurn the midnight oil = study/work late\nKill two birds with one stone = achieve two things at once\nWhen pigs fly = never\nSpill the beans = tell a secret\nHit the sack = go to sleep\nUnder the weather = feeling ill\nCall it a day = stop working\nBite the bullet = face something difficult\nGo the extra mile = do more than expected\n\nUse in sentences:\nThe exam was a piece of cake.\nShe visits me once in a blue moon.\nLet\'s break the ice by introducing ourselves.'
  },
  {
    id: 'transformation-affirmative-negative',
    title: 'Transformation - Affirmative to Negative',
    desc: 'Converting affirmative sentences to negative without changing meaning.',
    notes: 'Using opposite words:\nHe is honest. -> He is not dishonest.\nShe was present. -> She was not absent.\n\nUsing "fail to":\nHe succeeded. -> He did not fail to succeed.\n\nUsing "never":\nI always remember. -> I never forget.\nHe always comes. -> He never fails to come.\n\nUsing "none but" / "nothing but":\nOnly the brave deserve the fair. -> None but the brave deserve the fair.\nHe asked only for water. -> He asked for nothing but water.\n\nUsing "no sooner...than":\nAs soon as he saw me, he ran. -> No sooner did he see me than he ran.\n\nUsing "too...to":\nHe is so weak that he cannot walk. -> He is too weak to walk.\n\nUsing "hardly/scarcely":\nHe had just arrived when it rained. -> He had hardly arrived when it rained.'
  },
  {
    id: 'transformation-assertive-interrogative',
    title: 'Transformation - Assertive to Interrogative',
    desc: 'Converting statements into questions without changing meaning.',
    notes: 'Using negative question for positive statement:\nShe is honest. -> Is she not honest?\nHe will come. -> Will he not come?\n\nUsing positive question for negative statement:\nHe is not honest. -> Is he dishonest?\nShe never lies. -> Does she ever lie?\n\nUsing question words:\nNobody knows the answer. -> Who knows the answer?\nThere is no use of crying. -> What is the use of crying?\n\nUsing "can...but" / "what...if":\nWe must obey rules. -> Can we not obey rules?\n\nRules:\n1. No one/None -> Who\n2. Never -> Ever\n3. No/None/Not -> use opposite\n\nExamples:\nNo one could solve the puzzle. -> Who could solve the puzzle?\nThere is no smoke without fire. -> Is there any smoke without fire?'
  },
  {
    id: 'transformation-exclamatory',
    title: 'Transformation - Exclamatory to Assertive',
    desc: 'Converting between exclamatory and assertive sentences.',
    notes: 'Exclamatory to Assertive:\nAdd "very" or "great" and remove exclamation.\n\nWhat a beautiful flower! -> It is a very beautiful flower.\nHow kind of you! -> You are very kind.\nWhat a shame! -> It is a great shame.\nHow fast he runs! -> He runs very fast.\nAlas! He is dead. -> It is sad that he is dead.\nHurrah! We won. -> It is a matter of joy that we won.\n\nAssertive to Exclamatory:\nRemove "very" / "great", add What/How + adjective + subject + verb + !\n\nIt is a very beautiful flower. -> What a beautiful flower!\nYou are very kind. -> How kind of you!\nIt is a great shame. -> What a shame!\nHe runs very fast. -> How fast he runs!\n\n"What" is followed by a noun phrase. "How" is followed by an adjective/adverb.'
  },
  {
    id: 'synthesis-sentences',
    title: 'Synthesis - Combining Sentences',
    desc: 'Combining simple sentences into complex or compound sentences.',
    notes: 'Using a participle:\nHe saw a snake. He ran away. -> Seeing a snake, he ran away.\nShe finished her work. She went home. -> Having finished her work, she went home.\n\nUsing a preposition with a noun/gerund:\nHe worked hard. He succeeded. -> By working hard, he succeeded.\nShe is intelligent. I am sure of it. -> I am sure of her intelligence.\n\nUsing infinitive:\nHe wants to learn. He joined a class. -> He joined a class to learn.\nShe has no money. She cannot buy food. -> She has no money to buy food.\n\nUsing a noun or phrase in apposition:\nThis is Ravi. He is my best friend. -> This is Ravi, my best friend.\n\nUsing an adverb or adverbial phrase:\nHe spoke rudely. Everyone disliked him. -> His rude speech made everyone dislike him.\n\nUsing conjunction:\nWork hard. You will pass. -> If you work hard, you will pass.'
  },
  {
    id: 'synthesis-complex-compound',
    title: 'Synthesis - Complex & Compound Sentences',
    desc: 'Combining sentences using subordination and coordination.',
    notes: 'Compound sentences (coordinating conjunctions - FANBOYS):\nI went to Delhi. I met my friend. -> I went to Delhi and met my friend.\nHe tried hard. He failed. -> He tried hard but he failed.\nHurry up. You will miss the bus. -> Hurry up or you will miss the bus.\nHe studied hard. He passed. -> He studied hard, so he passed.\n\nComplex sentences (subordinating conjunctions):\nHe is honest. Everyone trusts him. -> Because he is honest, everyone trusts him.\nI know the man. He lives next door. -> I know the man who lives next door.\nThis is the house. I was born here. -> This is the house where I was born.\n\nUsing noun clause:\nHe said something. I didn\'t believe it. -> I didn\'t believe what he said.\n\nUsing adverb clause:\nWork hard. You will succeed. -> If you work hard, you will succeed.'
  },
  {
    id: 'conditionals-zero-first-second',
    title: 'Conditionals - Zero, First, Second',
    desc: 'Real situations, possible futures, and hypothetical present.',
    notes: 'Zero Conditional (general truth): If + present simple, present simple\nIf you heat ice, it melts. If it rains, the ground gets wet.\n\nFirst Conditional (real/possible future): If + present simple, will + base verb\nIf I study, I will pass the exam.\nIf it rains, we will stay home.\nUnless you hurry, you will miss the bus. (unless = if not)\n\nSecond Conditional (unlikely/hypothetical now): If + past simple, would + base verb\nIf I won the lottery, I would travel the world.\nIf I were you, I would accept the offer. (USE "were" for all subjects!)\nIf she knew the answer, she would tell us.\n\nDifference:\nFirst: If it rains, I will stay home. (real possibility)\nSecond: If I were rich, I would buy a house. (unlikely now)'
  },
  {
    id: 'conditionals-third-mixed',
    title: 'Conditionals - Third & Mixed',
    desc: 'Past regrets, impossible past situations, and mixed time.',
    notes: 'Third Conditional (impossible past - regret):\nIf + past perfect, would have + past participle\nIf I had studied harder, I would have passed.\nIf she had left earlier, she wouldn\'t have missed the train.\nIf you had told me, I would have helped you.\n\nMixed Conditional (past condition -> present result):\nIf + past perfect, would + base verb\nIf I had studied medicine, I would be a doctor now.\nIf she hadn\'t missed the bus, she wouldn\'t be late now.\n\nMixed Conditional (present condition -> past result):\nIf + past simple, would have + past participle\nIf I were more careful, I wouldn\'t have made that mistake.\nIf she wasn\'t afraid of flying, she would have visited us.\n\nNote: Third conditional is ONLY about the past. Mixed connects past condition to present result.'
  },
  {
    id: 'error-detection-tenses',
    title: 'Error Detection - Tenses',
    desc: 'Identifying and correcting tense-related errors.',
    notes: 'Common tense errors:\n\n1. Wrong tense:\nWrong: I am going to Delhi yesterday.\nCorrect: I went to Delhi yesterday.\n\n2. Present Perfect with specific time:\nWrong: I have seen him yesterday.\nCorrect: I saw him yesterday.\n\n3. Since/For confusion:\nWrong: I am here since morning.\nCorrect: I have been here since morning.\n\n4. Sequence of tenses:\nWrong: If he will come, I will go.\nCorrect: If he comes, I will go.\n\n5. Past tense after "did":\nWrong: I didn\'t went there.\nCorrect: I didn\'t go there.\n\n6. Continuous with state verbs:\nWrong: I am knowing him.\nCorrect: I know him.\n\n7. Wrong continuous form:\nWrong: He is go to school.\nCorrect: He is going to school. OR He goes to school.'
  },
  {
    id: 'error-detection-subject-verb',
    title: 'Error Detection - Subject-Verb Agreement',
    desc: 'Identifying and correcting subject-verb agreement errors.',
    notes: 'Common errors:\n\n1. Singular subject with plural verb:\nWrong: The list of items are on the table.\nCorrect: The list of items is on the table. (subject = list)\n\n2. Each/every with plural verb:\nWrong: Each of the students are ready.\nCorrect: Each of the students is ready.\n\n3. Either/or, neither/nor:\nWrong: Neither the teacher nor the students was present.\nCorrect: Neither the teacher nor the students were present.\n(verb agrees with nearest subject)\n\n4. Collective noun:\nWrong: The team are strong. (if considered as unit)\nCorrect: The team is strong.\n\n5. Indefinite pronoun:\nWrong: Everyone are welcome.\nCorrect: Everyone is welcome.\n\n6. The number vs A number:\nWrong: The number of students are increasing.\nCorrect: The number of students is increasing.\n\n7. Distances/amounts:\nWrong: Ten kilometres are a long walk.\nCorrect: Ten kilometres is a long walk.'
  },
  {
    id: 'error-detection-articles-prepositions',
    title: 'Error Detection - Articles & Prepositions',
    desc: 'Identifying and correcting article and preposition errors.',
    notes: 'Article errors:\n1. Missing article:\nWrong: I saw elephant.\nCorrect: I saw an elephant.\n\n2. Wrong article:\nWrong: She is a honest woman.\nCorrect: She is an honest woman. (h silent)\nWrong: I have an university degree.\nCorrect: I have a university degree. (yoo sound)\n\n3. Unnecessary article:\nWrong: The honesty is the best policy.\nCorrect: Honesty is the best policy. (abstract noun - no article)\n\nPreposition errors:\n1. Wrong preposition after verb:\nWrong: He is suffering with fever.\nCorrect: He is suffering from fever.\n\n2. Missing preposition:\nWrong: I look forward meeting you.\nCorrect: I look forward to meeting you.\n\n3. Extra preposition:\nWrong: She told to me a story.\nCorrect: She told me a story.\n\n4. Wrong preposition:\nWrong: He is good in Maths.\nCorrect: He is good at Maths.\n\nThe train arrived on time. -> correct\nWe discussed about the matter. -> We discussed the matter. (extra "about")'
  },
  {
    id: 'error-detection-modals-conjunctions',
    title: 'Error Detection - Modals & Conjunctions',
    desc: 'Identifying and correcting modal and conjunction errors.',
    notes: 'Modal errors:\n1. Wrong form after modal:\nWrong: He can to swim. / He can swims.\nCorrect: He can swim. (modal + base verb, no -s)\n\n2. Double modal:\nWrong: I might can come.\nCorrect: I might come. / I can come.\n\n3. Wrong modal for meaning:\nWrong: You mustn\'t worry. (if not necessary)\nCorrect: You needn\'t worry. / You don\'t have to worry.\n\n4. Must in past:\nWrong: I must go yesterday.\nCorrect: I had to go yesterday.\n\nConjunction errors:\n1. Wrong conjunction:\nWrong: Because he was tired, so he slept. (double conjunction)\nCorrect: Because he was tired, he slept. / He was tired, so he slept.\n\n2. Missing conjunction:\nWrong: I like coffee, I like tea.\nCorrect: I like coffee and tea. / I like coffee, but I like tea.\n\n3. Wrong pair:\nWrong: Neither he came or he called.\nCorrect: Neither did he come nor did he call.'
  },
  {
    id: 'omission',
    title: 'Omission - Finding Missing Words',
    desc: 'Identifying words that have been omitted from a passage.',
    notes: 'Omission involves finding words that are missing from a passage.\n\nCommon omissions:\n1. Articles: a, an, the\n2. Prepositions: in, on, at, for, to, with, of\n3. Conjunctions: and, but, or, because, although\n4. Pronouns: I, you, he, she, it, we, they\n5. Auxiliary verbs: is, are, am, was, were, have, has, had, will\n6. Relative pronouns: who, which, that\n\nExample:\nOmitted text: I ___ going to school. -> am\nOmitted text: He is taller ___ me. -> than\nOmitted text: She ___ not like coffee. -> does\n\nPractice passage:\n"Ravi ___ student. He studies ___ Delhi Public School. ___ is very intelligent."\nAnswers: is / at / He\n\nTip: Read the passage aloud. If it sounds incomplete, a word is missing. Check grammar rules.'
  },
  {
    id: 'editing-error-correction',
    title: 'Editing - Correcting Errors in a Passage',
    desc: 'Identifying and correcting grammatical errors in text.',
    notes: 'Editing involves finding and correcting errors in a given passage.\n\nCommon error types:\n1. Wrong word: "He are going." -> "He is going."\n2. Missing word: "She is ___ teacher." -> "She is a teacher."\n3. Extra word: "He returned back home." -> "He returned home."\n4. Wrong form: "She go there daily." -> "She goes there daily."\n\nExample editing:\nBefore: "Ravi are a student. He study in class 10th. His favourite subject are English. He goes to school by a bus everyday."\nAfter: "Ravi is a student. He studies in class 10. His favourite subject is English. He goes to school by bus every day."\n\nCommon errors to spot:\n- Subject-verb agreement\n- Tense consistency\n- Article usage\n- Prepositions\n- Redundancy (return back, repeat again, enter into)\n- Wrong collocation (do a mistake -> make a mistake)'
  },
  {
    id: 'vocabulary-prefixes-suffixes',
    title: 'Vocabulary Building - Prefixes & Suffixes',
    desc: 'Adding prefixes and suffixes to change word meanings.',
    notes: 'Prefixes (added BEFORE root word):\nun- (not): unhappy, unable, unclear, unfair\nin-/im-/il-/ir- (not): incorrect, impossible, illegal, irregular\ndis- (not/opposite): disagree, disappear, dishonest\nre- (again): rewrite, rebuild, reconsider, revisit\nmis- (wrongly): misunderstand, mislead, misplace\npre- (before): preview, preheat, prepaid\npost- (after): post-war, postgraduate, postpone\nauto- (self): automatic, autobiography, autograph\nbi- (two): bicycle, bilingual, biannual\ntri- (three): triangle, tricycle, trilogy\n\nSuffixes (added AFTER root word):\n-er/-or (person who does): teacher, worker, actor, doctor\n-ness (state/quality): happiness, darkness, kindness, sadness\n-tion/-sion (action/state): education, decision, information\n-ful (full of): beautiful, helpful, careful, wonderful\n-less (without): homeless, careless, hopeless, useless\n-ly (in a manner): quickly, happily, carefully, beautifully\n-ment (action/result): development, movement, enjoyment\n-able/-ible (capable): comfortable, possible, readable'
  },
  {
    id: 'vocabulary-root-words',
    title: 'Vocabulary Building - Root Words',
    desc: 'Understanding root words to decipher unfamiliar vocabulary.',
    notes: 'Root words carry the core meaning. Learning roots helps guess meanings of unknown words.\n\nLatin roots:\ndict (say): dictate, predict, dictionary, contradict\nport (carry): transport, export, import, portable\nspect (look): inspect, spectator, respect, prospect\nstruct (build): construct, destroy, structure, instruction\nvoc (call): vocal, voice, vocation, advocate\nfact (make): factory, manufacture, factor, artifact\nmit/miss (send): submit, mission, missile, transmit\nped (foot): pedal, pedestrian, biped, centipede\n\nGreek roots:\nbio (life): biology, biography, antibiotic\ngeo (earth): geography, geology, geometry\nphoto (light): photograph, photosynthesis, photon\nphon (sound): telephone, symphony, microphone\nauto (self): automatic, automobile, autonomy\nchron (time): chronic, chronology, synchronise\n\nKnowing one root can help you understand 5-10 words!\nExample: "spect" helps with: inspect, spectator, respect, prospect, suspect, retrospect.'
  },
  {
    id: 'one-word-substitutions',
    title: 'One-Word Substitutions',
    desc: 'Replacing phrases with a single word.',
    notes: 'One-word substitutions make writing concise.\n\nPeople:\nOne who cannot read or write -> illiterate\nOne who loves mankind -> philanthropist\nOne who hates mankind -> misanthrope\nOne who looks at the bright side -> optimist\nOne who looks at the dark side -> pessimist\nOne who knows everything -> omniscient\nOne who is all powerful -> omnipotent\nOne who is present everywhere -> omnipresent\nOne who speaks many languages -> multilingual\nOne who walks in sleep -> somnambulist\nOne who talks too much -> loquacious\n\nActions/Things:\nThat which cannot be seen -> invisible\nThat which cannot be heard -> inaudible\nThat which cannot be believed -> incredible\nThat which cannot be conquered -> invincible\nThat which cannot be read -> illegible\nThat which lasts forever -> eternal\nThat which destroys bacteria -> antiseptic\nA handwriting that cannot be read -> illegible\nA life history written by oneself -> autobiography\nA life history written by someone else -> biography'
  },
  {
    id: 'reading-comprehension-factual',
    title: 'Reading Comprehension - Factual Passages',
    desc: 'Understanding factual passages and answering questions.',
    notes: 'Steps:\n1. Skim the passage for main idea (topic sentence of each paragraph).\n2. Read questions carefully (underline keywords).\n3. Scan passage for answers (look for keywords from questions).\n4. Write answers in complete sentences (in your own words where possible).\n5. Check spelling, grammar, and relevance.\n\nTypes of questions:\n- Factual: Directly from passage (who, what, when, where)\n- Vocabulary: Meaning of words in context\n- Reference: What does "it"/"this"/"they" refer to\n- Inference: What can you conclude from the passage\n- Main idea: What is the passage about\n\nTips:\n- Don\'t bring outside knowledge - answer from passage only\n- For vocabulary, look at surrounding words for clues\n- If unsure, eliminate wrong options first\n- Manage time - don\'t spend too long on one question'
  },
  {
    id: 'reading-comprehension-discursive',
    title: 'Reading Comprehension - Discursive Passages',
    desc: 'Understanding argumentative/opinion-based passages.',
    notes: 'Discursive passages present arguments, opinions, or discussions.\n\nWhat to identify:\n- Main argument/thesis: What is the author\'s main point?\n- Supporting points: What evidence/examples are given?\n- Tone: Is the author for, against, or neutral?\n- Conclusion: What does the author conclude?\n- Style: Is it persuasive, narrative, analytical?\n\nQuestion types:\n- Author\'s purpose: Why did the author write this?\n- Author\'s attitude: What is the tone? (critical, supportive, neutral, sarcastic)\n- Inference: What does the author imply?\n- Summary: Which option best summarises the passage?\n- Word meaning in context\n- Contrast/compare points\n\nTips:\n- Identify the author\'s stance early\n- Look for transition words (however, therefore, moreover, on the other hand)\n- Distinguish between fact and opinion\n- The main idea is often in the first or last paragraph'
  },
  {
    id: 'note-making',
    title: 'Note-Making & Summarising',
    desc: 'Creating structured notes and summaries from passages.',
    notes: 'Note-making helps organise information.\n\nFormat:\n1. Title (main topic)\n2. Headings (main ideas - use Roman numerals: I, II, III)\n3. Sub-headings (supporting points - use A, B, C)\n4. Sub-points (details - use 1, 2, 3)\n5. Indentation shows hierarchy\n\nAbbreviations:\n& (and), = (equal), -> (leads to), vs (against)\ne.g. (for example), i.e. (that is), etc. (and so on)\nw/ (with), w/o (without), b/c (because)\ninfo (information), edu (education), govt (government)\nmax (maximum), min (minimum), approx (approximately)\n\nSummary writing:\n- Use your own words\n- Include only main points\n- Omit examples, details, repetitions\n- Keep proportional (follow passage structure)\n- Usually 1/3 of the original length\n\nBoth notes and summary test: ability to identify key information and present it concisely.'
  },
  {
    id: 'letter-writing-formal',
    title: 'Letter Writing - Formal (Complaint, Enquiry, Editor)',
    desc: 'Writing formal letters for various purposes.',
    notes: 'Format:\nSender\'s address\nDate\nReceiver\'s address\nSubject line\nSalutation (Dear Sir/Madam,)\nBody (3-4 paragraphs)\nClosing (Yours faithfully,)\nSignature (Full name)\n\nBody structure:\nPara 1: Introduction (who you are, why you are writing)\nPara 2: Details (explain the issue/enquiry in detail)\nPara 3: Action expected (what you want the receiver to do)\nPara 4: Closing (Thank you, hope for prompt action)\n\nTypes:\n1. Letter of Complaint: problem with product/service, polite but firm\n2. Letter of Enquiry: asking for information, details needed\n3. Letter to Editor: public issue, suggestion, complaint for awareness\n4. Application for Leave: reason, duration, request for approval\n5. Order Letter: placing order for goods, specific details\n\nTone: Formal, polite, clear, concise. No contractions (I\'m, don\'t).'
  },
  {
    id: 'letter-writing-informal',
    title: 'Letter Writing - Informal (Personal)',
    desc: 'Writing personal letters to friends and family.',
    notes: 'Format:\nSender\'s address\nDate\nSalutation (Dear [Name],)\nBody (friendly, conversational)\nClosing (Your loving friend/son/daughter,)\nName\n\nBody structure:\nPara 1: Opening (How are you? I hope this letter finds you well.)\nPara 2: Main message (news, experience, invitation)\nPara 3: Closing (Convey my regards to family. Write back soon.)\n\nCommon topics:\n1. Inviting a friend to an event (birthday, wedding, function)\n2. Thanking someone for a gift/hospitality\n3. Apologising for something\n4. Sharing news/experiences (trip, exam results)\n5. Asking about someone\'s health/wellbeing\n6. Congratulating on success\n\nTone: Friendly, warm, personal. Can use contractions and informal language.\n\nExample salutations: Dear Rohan, My dear Rohan, Dearest Rohan\nExample closings: Yours lovingly, With love, Your loving friend'
  },
  {
    id: 'paragraph-writing',
    title: 'Paragraph Writing - Descriptive & Narrative',
    desc: 'Writing well-structured descriptive and narrative paragraphs.',
    notes: 'A paragraph is a group of sentences about one main idea.\n\nStructure:\n1. Topic sentence (states the main idea)\n2. Supporting sentences (details, examples, facts)\n3. Concluding sentence (sums up the idea)\n\nDescriptive paragraph (describes a person, place, thing):\n- Use sensory details: sight, sound, smell, taste, touch\n- Use vivid adjectives and adverbs\n- Organise: general impression -> specific details -> overall feeling\n\nExample: "The old library was a magical place. Tall wooden shelves lined the walls, filled with books of every colour. The smell of old pages and dust filled the air. Sunlight streamed through tall windows, creating golden patterns on the floor. A peaceful silence was broken only by the turning of pages."\n\nNarrative paragraph (tells a story):\n- Use chronological order (first, next, then, finally)\n- Include: characters, setting, conflict, resolution\n- Keep a clear sequence of events'
  },
  {
    id: 'story-writing',
    title: 'Story Writing - With Hints',
    desc: 'Writing stories using given outlines or hints.',
    notes: 'Story structure:\n1. Beginning: Introduce characters and setting\n2. Middle: Main events/conflict (what happens)\n3. End: Resolution/climax and moral\n\nUsing hints:\n- Expand each hint into 2-3 sentences\n- Add details (names, places, dialogues)\n- Maintain logical flow\n- End with a moral or lesson\n\nExample hints:\n"Old farmer - four sons - always quarrelling - farmer ill - calls sons - gives bundle of sticks - asks to break - each tries - cannot break - unties bundle - breaks single sticks - moral"\n\nStory:\n"Once there was an old farmer. He had four sons who always quarrelled. The farmer fell ill. He called his sons and gave them a bundle of sticks. He asked each son to break it. Each son tried but failed. Then the farmer untied the bundle and asked them to break single sticks. They broke them easily. The farmer said, "United we stand, divided we fall." The sons understood the value of unity."\n\nMoral: United we stand, divided we fall.'
  },
  {
    id: 'article-writing',
    title: 'Article Writing - Expressing Views',
    desc: 'Writing articles on given topics for publication.',
    notes: 'Article format:\nTitle/Heading (catchy, relevant)\nBy [Author Name]\n\nBody:\nPara 1: Introduction (hook + topic + thesis)\nPara 2-3: Main points (reasons, evidence, examples)\nPara 4: Counter-argument (optional)\nPara 5: Conclusion (summary + call to action)\n\nStructure:\n- Introduction: Grab attention (quote, question, fact). State the issue.\n- Body: Present arguments with examples, statistics, or anecdotes.\n- Conclusion: Summarise main point, give opinion, suggest solution.\n\nTopics:\n- Social issues (pollution, education, health)\n- Current affairs (technology, environment)\n- Value-based (honesty, hard work, discipline)\n\nTone: Formal, persuasive, clear. Title should be catchy (e.g., "Pollution: A Growing Threat", "The Power of Education").\n\nWrite in paragraphs, not bullet points. Use transition words (however, therefore, moreover, consequently, in conclusion).'
  },
  {
    id: 'speech-writing',
    title: 'Speech Writing - Public Speaking',
    desc: 'Writing speeches for formal occasions.',
    notes: 'Speech format:\nSalutation (Respected Chief Guest, Principal, Teachers, and my dear friends - Good morning!)\n\nBody:\nPara 1: Introduction (topic + why it matters)\nPara 2-3: Main points (arguments/information with examples)\nPara 4: Conclusion (summary + call to action + thank you)\n\nKey features of a good speech:\n1. Opening catchphrase: "Good morning to one and all."\n2. Clear introduction of topic\n3. Simple, spoken language (not too complex sentences)\n4. Rhetorical questions: "Do we really want this?"\n5. Repetition for emphasis: "We must act. We must act now."\n6. Emotional appeal\n7. Strong conclusion and thank you\n\nExample opening:\n"Respected Principal, Teachers, and my dear friends - Good morning! Today, I stand before you to speak about the importance of discipline in our lives."\n\nExample closing:\n"In conclusion, discipline is the bridge between goals and achievement. Let us all make discipline a part of our daily lives. Thank you."'
  },
  {
    id: 'dialogue-writing',
    title: 'Dialogue Writing - Conversation',
    desc: 'Writing natural conversations between two or more people.',
    notes: 'Dialogue format:\n- Each new speaker on a new line\n- Speaker\'s name followed by a colon or in quotes\n- Use natural, conversational language\n- Include emotions, pauses, interruptions\n\nExample (formal - teacher and student):\nTeacher: Why were you absent yesterday?\nStudent: I was not feeling well, ma\'am.\nTeacher: Do you have a medical certificate?\nStudent: Yes, ma\'am. Here it is.\nTeacher: Take your seat. Don\'t miss classes again.\nStudent: I won\'t, ma\'am. Thank you.\n\nExample (informal - two friends):\nRavi: Hey, are you coming to the match?\nRohan: Which match?\nRavi: The cricket match! India vs Pakistan, remember?\nRohan: Oh yes! What time does it start?\nRavi: 2 PM. I\'ll pick you up at 1:30.\nRohan: Perfect! See you then.\n\nTips: Use contractions (I\'ll, won\'t, can\'t), exclamations (Wow!, Oh!), and interjections (well, um, you know) to make dialogue natural.'
  },
  {
    id: 'notice-writing',
    title: 'Notice Writing',
    desc: 'Writing formal notices for school, office, or public information.',
    notes: 'Notice format:\nNAME OF ORGANISATION/SCHOOL\nNOTICE\nDate: [Date]\n\nTitle (catchy, in caps)\n\nBody: What, When, Where, Who, How (5 Ws)\nContact details / Signature\nName and Designation\n\nKey points:\n- Word limit: 50 words typically\n- Box around the notice\n- Use passive voice: "A meeting will be held..."\n- No personal language (avoid "I", "we")\n- Be precise and clear\n\nExample:\n"GREEN VALLEY SCHOOL\nNOTICE\n15th January 2025\n\nANNUAL SPORTS DAY\n\nThe school is organising its Annual Sports Day on 25th January 2025 from 9 AM to 4 PM in the school playground. Students who wish to participate must give their names to their class teachers by 18th January. All students must report in sports uniform.\n\nRavi Sharma\nHead Boy"\n\nCommon topics: events, competitions, meetings, lost & found, tours, holidays.'
  },
  {
    id: 'message-writing',
    title: 'Message Writing',
    desc: 'Writing short messages from phone conversations.',
    notes: 'Message format:\nMESSAGE\nDate: [Date]\nTime: [Time]\n\nTo: [Name of person the message is for]\n\nBody: Who called, what they said, action needed\n\nFrom: [Your name]\n\nKey points:\n- Word limit: 50 words\n- Always include date and time\n- Use indirect speech for the message\n- Do not write both sides of the conversation\n- Include contact number if needed\n\nExample from phone conversation:\n"Mr Mehta called at 10 AM. He said that the parent-teacher meeting scheduled for tomorrow has been postponed to Friday. He requested you to call him back at 9876543210 to confirm."\n\nFormatted:\nMESSAGE\n12th January 2025\n10:15 AM\n\nTo: Mother\n\nMr Mehta called. He said the parent-teacher meeting has been postponed from tomorrow to Friday. He asked you to call him at 9876543210.\n\nFrom: Ravi'
  },
  {
    id: 'email-writing',
    title: 'Email Writing',
    desc: 'Writing professional and personal emails.',
    notes: 'Email format:\nTo: [recipient@email.com]\nSubject: [Clear, concise subject]\n\nSalutation:\n- Formal: Dear Sir/Madam, / Dear Mr Sharma,\n- Informal: Hi Rohan, / Hello Priya,\n\nBody:\n- Formal: Clear, concise paragraphs. State purpose immediately.\n- Informal: Friendly, conversational.\n\nClosing:\n- Formal: Yours sincerely/faithfully, [Full name]\n- Informal: Thanks, / Best, / Regards, [First name]\n\nFormal email example:\nTo: principal@school.edu\nSubject: Request for Leave\n\nDear Sir/Madam,\nI am Ravi Sharma of Class X-A. I am writing to request leave from 12th to 14th January due to my sister\'s wedding. I will complete all pending work before leaving.\n\nThank you for your understanding.\n\nYours faithfully,\nRavi Sharma\nClass X-A\n\nInformal email example:\nTo: rohan@email.com\nSubject: Match tomorrow!\n\nHey Rohan,\nAre you coming for the match tomorrow? It\'s at 2 PM in the park. I\'ll bring the bat and ball. Let me know if you\'re in!\n\nCheers,\nRavi'
  },
  {
    id: 'report-writing',
    title: 'Report Writing',
    desc: 'Writing reports on events, incidents, or activities.',
    notes: 'Report format for newspapers:\nHEADLINE (catchy, in bold)\nBy [Reporter Name]\n[Date], [Place]\n\nBody:\nPara 1 - Lead: What happened, when, where (5 Ws)\nPara 2 - Details: How it happened, sequence of events\nPara 3 - Quotations: What people said\nPara 4 - Conclusion: Outcome, significance\n\nReport format for school/office:\nSubject: Report on [Event Name]\nDate: [Date]\n\nIntroduction: Background and purpose\nBody: Detailed description of event\nConclusion: Outcomes and recommendations\n\nSignature\nName & Designation\n\nExample lead:\n"Annual Sports Day was celebrated at Green Valley School on 25th January with great enthusiasm. The Chief Guest, Mr Anil Sharma, inaugurated the event at 9 AM."\n\nTips:\n- Write in past tense (generally)\n- Use reported speech for quotations\n- Be factual and objective\n- Include statistics where relevant (number of participants, winners)'
  }
];

export default intermediate;
