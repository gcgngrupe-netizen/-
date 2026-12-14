export type Language = 'en' | 'ka';

export type SubjectId = 'history' | 'math' | 'literature';

export type ActiveView = 'home' | 'study' | 'quizzes' | 'api' | 'progress' | 'settings';

export interface LocalizedText {
  en: string;
  ka: string;
}

export interface TimelineEvent {
  id: string;
  year: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  keyFigures: LocalizedText;
  significance: LocalizedText;
}

export interface WorkedStep {
  stepNumber: number;
  title: LocalizedText;
  expression: string;
  explanation: LocalizedText;
}

export interface LiteraryPassage {
  id: string;
  title: LocalizedText;
  originalKa: string;
  translationEn: string;
  meterOrForm: LocalizedText;
  analysis: LocalizedText;
}

export interface KeyConcept {
  term: LocalizedText;
  detail: LocalizedText;
}

export interface DeepNoteItem {
  heading: LocalizedText;
  body: LocalizedText;
  highlight?: string;
}

export interface GlossaryTerm {
  term: string;
  meaning: LocalizedText;
}

export interface HagiographyChapter {
  id: string;
  chapterLabel: LocalizedText;
  title: LocalizedText;
  oldGeorgianText: string;
  parallelModernKa: string;
  englishTranslation: string;
  contextNote: LocalizedText;
  glossaryTerms: GlossaryTerm[];
}

export type GrammarBranch = 'phonetics' | 'morphology' | 'syntax' | 'orthography';

export interface GrammarRule {
  id: string;
  title: LocalizedText;
  formulaOrPattern: string;
  explanation: LocalizedText;
  correctExample: string;
  incorrectExample: string;
  naecTip: LocalizedText;
}

export interface GrammarSection {
  id: string;
  branch: GrammarBranch;
  title: LocalizedText;
  summary: LocalizedText;
  rules: GrammarRule[];
  quickCheck: {
    prompt: LocalizedText;
    options: LocalizedText[];
    correctIndex: number;
    explanation: LocalizedText;
  };
}

export type MathVisualizerKind = 'quadratic' | 'wave' | 'derivative';

export interface StudyTopic {
  id: string;
  subjectId: SubjectId;
  title: LocalizedText;
  subtitle: LocalizedText;
  eraOrDomain: LocalizedText;
  readingMinutes: number;
  overview: LocalizedText;
  keyConcepts: KeyConcept[];
  deepNotes: DeepNoteItem[];
  naecFocus: LocalizedText;
  timeline?: TimelineEvent[];
  mathModel?: {
    kind: MathVisualizerKind;
    formulaLabel: string;
    workedSteps: WorkedStep[];
  };
  passages?: LiteraryPassage[];
  hagiographyChapters?: HagiographyChapter[];
  grammarSections?: GrammarSection[];
}

export interface SubjectInfo {
  id: SubjectId;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  topicCountLabel: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface NaecQuestion {
  id: string;
  subjectId: SubjectId;
  sectionTag: LocalizedText;
  points: number;
  sourceExcerpt?: LocalizedText;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface NaecExamMeta {
  subjectId: SubjectId;
  title: LocalizedText;
  officialMaxPoints: number;
  officialDuration: LocalizedText;
  passingThresholdPct: number;
  passingThresholdPoints: string;
  practiceMinutes: number;
  structureSummary: LocalizedText;
}

export interface StudentProfile {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: Language;
  completedTopicIds: string[];
  updatedAt?: unknown;
}

export interface QuizAttempt {
  id: string;
  uid: string;
  subjectId: SubjectId;
  topicId: string;
  score: number;
  totalQuestions: number;
  accuracyPct: number;
  language: Language;
  createdAtMs: number;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  keyTakeaways?: string[];
  followUpPrompts?: string[];
  model?: string;
}
