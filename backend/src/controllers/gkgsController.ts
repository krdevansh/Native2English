import { Response } from 'express';
import GKGSProfile from '../models/GKGSProfile';
import CurrentAffairs from '../models/CurrentAffairs';
import PYQ from '../models/PYQ';
import GKGSNote from '../models/GKGSNote';
import GKGSQuizHistory from '../models/GKGSQuizHistory';
import { AuthRequest } from '../middlewares/authMiddleware';
import { explainGKGSConcept, chatWithMentor, generateGKAIQuiz } from '../services/gkgsAIService';
import { fetchAndProcessCurrentAffairs } from '../services/newsService';

// Get or Create GK/GS user profile
export const getGKGSProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let profile = await GKGSProfile.findOne({ userId: req.user!._id });
    if (!profile) {
      profile = await GKGSProfile.create({ userId: req.user!._id });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Retrieve Current Affairs articles list
export const getCurrentAffairsList = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { category, timePeriod } = req.query;
    const filter: any = {};
    if (category && category !== 'All') {
      filter.category = new RegExp(category as string, 'i');
    }
    if (timePeriod && timePeriod !== 'All') {
      filter.timePeriod = timePeriod as string;
    }
    const articles = await CurrentAffairs.find(filter).sort({ publishedAt: -1 }).limit(30);
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Retrieve single Current Affairs details
export const getCurrentAffairsDetail = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const article = await CurrentAffairs.findById(req.params.id);
    if (!article) {
      res.status(404).json({ message: 'Article not found' });
      return;
    }
    res.json(article);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Save/update student notes
export const getNotes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const notes = await GKGSNote.find({ userId: req.user!._id }).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const saveNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id, title, content, tags } = req.body;
    let note;
    if (id) {
      note = await GKGSNote.findOneAndUpdate(
        { _id: id, userId: req.user!._id },
        { title, content, tags },
        { new: true }
      );
    } else {
      note = await GKGSNote.create({
        userId: req.user!._id,
        title,
        content,
        tags
      });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await GKGSNote.findOneAndDelete({ _id: req.params.id, userId: req.user!._id });
    res.json({ message: 'Note deleted' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Query PYQs list by categories
export const queryPYQs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subject, year, difficulty } = req.query;
    const filter: any = {};
    if (subject && subject !== 'All') filter.subject = subject;
    if (year) filter.year = Number(year);
    if (difficulty && difficulty !== 'All') filter.difficulty = difficulty;

    let questions = await PYQ.find(filter).limit(30);
    if (questions.length === 0) {
      await seedPYQsIfEmpty();
      questions = await PYQ.find(filter).limit(30);
    }
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Manually trigger current affairs refresh for a specific time period
export const refreshCurrentAffairs = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { timePeriod } = req.body;
    const validPeriods = ['last2days', 'thisweek', 'thismonth', 'last3months'];
    const period = validPeriods.includes(timePeriod) ? timePeriod : 'thismonth';
    const count = await fetchAndProcessCurrentAffairs(period);
    res.json({ message: `Generated ${count} new current affairs articles for ${period}`, count });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Explain selected GK/GS topic dynamically using Gemini AI
export const fetchConceptExplanation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subject, topic } = req.query;
    if (!subject || !topic) {
      res.status(400).json({ message: 'Subject and Topic are required' });
      return;
    }
    const explanation = await explainGKGSConcept(subject as string, topic as string);
    res.json(explanation);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Generate AI-powered quiz for GK or GS
export const generateAIGKQuiz = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { type, subject, topic, count } = req.body;
    if (!type || !subject || !topic) {
      res.status(400).json({ message: 'type, subject, and topic are required' });
      return;
    }
    const quiz = await generateGKAIQuiz(type, subject, topic, count || 5);
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// AI Mentor chat response
export const postMentorQuery = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ message: 'Message is required' });
      return;
    }
    const reply = await chatWithMentor(message, history || []);
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Submit Quiz and Mock results
export const submitGKGSQuizResult = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { type, title, score, accuracy, totalQuestions, correctAnswers, timeSpentSeconds, weakTopics, strongTopics, questionsAttempted } = req.body;
    
    // Save history
    const history = await GKGSQuizHistory.create({
      userId: req.user!._id,
      type,
      title,
      score,
      accuracy,
      totalQuestions,
      correctAnswers,
      timeSpentSeconds,
      weakTopics,
      strongTopics,
      questionsAttempted
    });

    // Update GKGSProfile XP, Coins, Streak
    let profile = await GKGSProfile.findOne({ userId: req.user!._id });
    if (!profile) {
      profile = await GKGSProfile.create({ userId: req.user!._id });
    }

    const xpEarned = correctAnswers * 10;
    const coinsEarned = Math.round(score / 10);

    profile.xp += xpEarned;
    profile.coins += coinsEarned;
    profile.totalLessonsCompleted += 1;
    profile.totalTimeSpent += timeSpentSeconds;

    // Check level up
    const newLevel = Math.floor(profile.xp / 500) + 1;
    if (newLevel > profile.level) {
      profile.level = newLevel;
    }

    await profile.save();

    res.json({
      history,
      profile: {
        xp: profile.xp,
        coins: profile.coins,
        level: profile.level
      }
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Get user scores analytics
export const getGKGSAnalytics = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const history = await GKGSQuizHistory.find({ userId: req.user!._id }).sort({ completedAt: 1 });
    const profile = await GKGSProfile.findOne({ userId: req.user!._id }) || await GKGSProfile.create({ userId: req.user!._id });
    
    res.json({
      history,
      profile: {
        xp: profile.xp,
        coins: profile.coins,
        level: profile.level,
        streak: profile.streak,
        totalLessonsCompleted: profile.totalLessonsCompleted,
        totalTimeSpent: profile.totalTimeSpent
      }
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Generate CGL-style Mock Test (20 questions)
export const generateGKGSMock = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { exam } = req.query;
    // Pull random seeded PYQs
    let questions = await PYQ.aggregate([{ $sample: { size: 10 } }]);
    
    // If PYQ database is still thin, we fallback to seeding
    if (questions.length === 0) {
      await seedPYQsIfEmpty();
      questions = await PYQ.aggregate([{ $sample: { size: 10 } }]);
    }
    
    res.json({
      title: `${exam || 'SSC CGL'} Bilingual Mock Test`,
      exam: exam || 'SSC CGL',
      questions
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// Previous Year Questions (PYQs) Database Seeder
export const seedPYQsIfEmpty = async (): Promise<void> => {
  const count = await PYQ.countDocuments();
  if (count > 0) return;

  console.log('Seeding bilingual Previous Year Questions (PYQs)...');

  const defaultPYQs = [
    {
      exam: 'SSC CGL',
      year: 2023,
      shift: 'Shift 1',
      subject: 'History',
      chapter: 'Ancient History',
      topic: 'Indus Valley Civilization',
      difficulty: 'medium',
      question: {
        english: 'Which of the following Indus Valley Civilization sites is located in Gujarat?',
        hindi: 'निम्नलिखित में से कौन-सा सिंधु घाटी सभ्यता स्थल गुजरात में स्थित है?'
      },
      options: {
        english: ['A) Kalibangan', 'B) Lothal', 'C) Ropar', 'D) Banawali'],
        hindi: ['A) कालीबंगा', 'B) लोथल', 'C) रोपड़', 'D) बनावली']
      },
      correctAnswer: 1,
      explanationEnglish: 'Lothal was one of the most prominent cities of the ancient Indus Valley Civilization, located in the Bhālay region of Gujarat. It was a major port city with a massive dockyard.',
      explanationHindi: 'लोथल प्राचीन सिंधु घाटी सभ्यता के सबसे प्रमुख शहरों में से एक था, जो गुजरात के भाल क्षेत्र में स्थित था। यह एक विशाल डॉकयार्ड (बंदरगाह) वाला प्रमुख बंदरगाह शहर था।',
      importantFacts: ['Lothal was discovered by S.R. Rao in 1954.', 'Known for the world\'s earliest known dockyard.'],
      memoryTrick: 'Lothal has "Port" connection. Think of "Loha" (Iron) anchoring ships at "Lothal" port of Gujarat.',
      tags: ['Gujarat', 'IVC', 'Lothal']
    },
    {
      exam: 'SSC CGL',
      year: 2023,
      shift: 'Shift 2',
      subject: 'Polity',
      chapter: 'Constitution',
      topic: 'Fundamental Rights',
      difficulty: 'easy',
      question: {
        english: 'Which Article of the Indian Constitution guarantees Right to Equality before Law?',
        hindi: 'भारतीय संविधान का कौन-सा अनुच्छेद कानून के समक्ष समानता के अधिकार की गारंटी देता है?'
      },
      options: {
        english: ['A) Article 14', 'B) Article 19', 'C) Article 21', 'D) Article 32'],
        hindi: ['A) अनुच्छेद 14', 'B) अनुच्छेद 19', 'C) अनुच्छेद 21', 'D) अनुच्छेद 32']
      },
      correctAnswer: 0,
      explanationEnglish: 'Article 14 of the Constitution of India provides for equality before the law or the equal protection of the laws within the territory of India.',
      explanationHindi: 'भारत के संविधान का अनुच्छेद 14 भारत के क्षेत्र के भीतर कानून के समक्ष समानता या कानूनों के समान संरक्षण का प्रावधान करता है।',
      importantFacts: ['Part III of Constitution deals with Fundamental Rights.', 'Article 14 covers Equality before Law.'],
      memoryTrick: 'Article 1-4 is Union; but Article 14 starts the basic right to equal status (E = 14th letter of Alphabet? No, just associate 14 with legal fair play).',
      tags: ['Equality', 'Article 14', 'Polity']
    },
    {
      exam: 'SSC CGL',
      year: 2022,
      shift: 'Shift 1',
      subject: 'Science',
      chapter: 'Biology',
      topic: 'Cell Biology',
      difficulty: 'easy',
      question: {
        english: 'Which cell organelle is known as the powerhouse of the cell?',
        hindi: 'किस कोशिकांग को कोशिका का पावरहाउस कहा जाता है?'
      },
      options: {
        english: ['A) Ribosome', 'B) Mitochondria', 'C) Golgi Apparatus', 'D) Lysosome'],
        hindi: ['A) राइबोसोम', 'B) माइटोकॉन्ड्रिया', 'C) गॉल्जी उपकरण', 'D) लाइसोसोम']
      },
      correctAnswer: 1,
      explanationEnglish: 'Mitochondria are rod-shaped organelles that can be considered the power generators of the cell, converting oxygen and nutrients into adenosine triphosphate (ATP).',
      explanationHindi: 'माइटोकॉन्ड्रिया छड़ के आकार के अंगक होते हैं जिन्हें कोशिका के बिजली उत्पादक (पावरहाउस) के रूप में माना जा सकता है, जो ऑक्सीजन और पोषक तत्वों को एडेनोसिन ट्राइफॉस्फेट (ATP) में बदलते हैं।',
      importantFacts: ['Mitochondria have their own DNA.', 'ATP is the chemical energy currency.'],
      memoryTrick: 'Mito-chondria = "Might" (Power) chondria.',
      tags: ['Cell', 'Science', 'Mitochondria']
    },
    {
      exam: 'SSC CGL',
      year: 2022,
      shift: 'Shift 3',
      subject: 'Geography',
      chapter: 'Indian Geography',
      topic: 'Rivers of India',
      difficulty: 'medium',
      question: {
        english: 'Which river is also known as "Dakshin Ganga"?',
        hindi: 'किस नदी को "दक्षिण गंगा" के नाम से भी जाना जाता है?'
      },
      options: {
        english: ['A) Krishna', 'B) Cauvery', 'C) Godavari', 'D) Narmada'],
        hindi: ['A) कृष्णा', 'B) कावेरी', 'C) गोदावरी', 'D) नर्मदा']
      },
      correctAnswer: 2,
      explanationEnglish: 'Godavari is the second longest river in India after the Ganga and is often referred to as Dakshin Ganga (Ganga of the South) due to its size and length.',
      explanationHindi: 'गोदावरी गंगा के बाद भारत की दूसरी सबसे लंबी नदी है और इसके आकार और लंबाई के कारण इसे अक्सर दक्षिण गंगा (दक्षिण की गंगा) कहा जाता है।',
      importantFacts: ['Godavari originates from Trimbakeshwar, Maharashtra.', 'Length of Godavari is 1,465 km.'],
      memoryTrick: 'Godavari starts with "God". In south, "God"avari is revered just like Ganga in North.',
      tags: ['Rivers', 'Geography', 'Godavari']
    }
  ];

  await PYQ.insertMany(defaultPYQs);
  console.log('Seeded initial Previous Year Questions (PYQs) successfully.');
};
