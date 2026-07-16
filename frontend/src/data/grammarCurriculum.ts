import { GrammarChapter } from './grammarCurriculumBeginner';
import beginner from './grammarCurriculumBeginner';
import elementary from './grammarCurriculumElementary';
import intermediate from './grammarCurriculumIntermediate';
import advanced from './grammarCurriculumAdvanced';

export type { GrammarChapter };
export type Level = 'beginner' | 'elementary' | 'intermediate' | 'advanced';

export const levelNames: Record<Level, string> = {
  beginner: 'Beginner (Class 3-5)',
  elementary: 'Elementary (Class 6-8)',
  intermediate: 'Intermediate (Class 9-10)',
  advanced: 'Advanced (Class 11-12 & Competitive Exams)'
};

const grammarCurriculum: Record<Level, GrammarChapter[]> = {
  beginner,
  elementary,
  intermediate,
  advanced
};

export default grammarCurriculum;
