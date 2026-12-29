export type Subject = 'basic_elec' | 'electronics';

export interface TimelineItem {
  time: string;
  seconds: number;
  title: string;
  tag: 'core' | 'example' | 'formula' | 'exam_tip' | 'review';
  summary: string;
}

export interface FormulaItem {
  latex: string;
  label: string;
  note?: string;
}

export interface MicroCheck {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ConceptStep {
  id: string;
  title: string;
  timestamp: string;
  seconds: number;
  intuition: string;
  details: string[];
  formulas?: FormulaItem[];
  teacherTip?: string;
  checkQuestion?: MicroCheck;
}

export interface ExampleStep {
  hint: string;
  derivation: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  timestamp: string;
  seconds: number;
  difficulty: '基礎' | '統測必考' | '進階陷阱';
  problem: string;
  given: string[];
  steps: ExampleStep[];
  finalAnswer: string;
  shortcut?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  relatedConcept?: string;
}

export interface Lesson {
  id: string;
  slug: string;
  date: string;
  displayDate: string;
  dateNote?: string;
  subject: Subject;
  subjectLabel: string;
  partLabel: string;
  videoId: string;
  videoTitle: string;
  durationMinutes: number;
  isCurrentPriority: boolean;
  priorityRank: number;
  chapterTag: string;
  oneLineSummary: string;
  prerequisites: string[];
  keyTakeaways: string[];
  timeline: TimelineItem[];
  concepts: ConceptStep[];
  examples: WorkedExample[];
  quiz: QuizQuestion[];
  interactiveToolId?: string;
}
