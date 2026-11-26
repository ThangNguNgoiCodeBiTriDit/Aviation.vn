export type SubjectId =
  | 'air-law'
  | 'meteorology'
  | 'navigation'
  | 'principles-of-flight'
  | 'aircraft-general'
  | 'performance-planning'
  | 'human-performance'
  | 'operational-procedures';

export type LicenseLevel = 'PPL' | 'CPL' | 'ATPL' | 'CFI';

export type DifficultyLevel = 'Cơ bản' | 'Trung bình' | 'Nâng cao';

export interface SubjectInfo {
  id: SubjectId;
  code: string;
  nameVi: string;
  nameEn: string;
  description: string;
  icaoAnnex: string;
}

export interface AviationQuestion {
  id: string;
  subject: SubjectId;
  license: LicenseLevel;
  difficulty: DifficultyLevel;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
}

export type ExamMode = 'standard' | 'subject' | 'custom';

export interface ExamConfig {
  title: string;
  mode: ExamMode;
  subjects: SubjectId[];
  license: LicenseLevel | 'ALL';
  questionCount: number;
  durationMinutes: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface ExamQuestionInstance {
  originalId: string;
  subject: SubjectId;
  license: LicenseLevel;
  difficulty: DifficultyLevel;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: string;
}

export interface ExamSession {
  id: string;
  config: ExamConfig;
  questions: ExamQuestionInstance[];
  answers: Record<number, number>;
  flagged: number[];
  startedAt: string;
  durationSeconds: number;
}

export interface SubjectBreakdown {
  subject: SubjectId;
  total: number;
  correct: number;
  percentage: number;
}

export interface GradedQuestionDetail {
  index: number;
  question: ExamQuestionInstance;
  selectedIndex: number | null;
  isCorrect: boolean;
  isFlagged: boolean;
}

export interface ExamResult {
  id: string;
  title: string;
  mode: ExamMode;
  license: LicenseLevel | 'ALL';
  completedAt: string;
  durationLimitSeconds: number;
  timeSpentSeconds: number;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  passThreshold: number;
  passed: boolean;
  subjectBreakdown: SubjectBreakdown[];
  details: GradedQuestionDetail[];
  config: ExamConfig;
}

export interface QuestionFilters {
  search: string;
  subject: SubjectId | 'ALL';
  license: LicenseLevel | 'ALL';
  difficulty: DifficultyLevel | 'ALL';
  bookmarkedOnly: boolean;
}

export type AppRoute =
  | 'overview'
  | 'dashboard'
  | 'flashcards'
  | 'videos'
  | 'bank'
  | 'exam-setup'
  | 'exam-live'
  | 'results'
  | 'history';

export type CockpitScenarioCategory =
  | 'Khẩn nguy động cơ'
  | 'Cất & Hạ cánh'
  | 'Thời tiết & Khí động'
  | 'Dẫn đường & Áp suất';

export interface CockpitTelemetryKeyframe {
  time: number; // seconds
  airspeedKt: number;
  altitudeFt: number;
  vsiFpm: number;
  pitchDeg: number;
  rollDeg: number;
  headingDeg: number;
  eng1N1: number; // 0..105
  eng2N1: number; // 0..105
  flapsLabel: string;
  gearDown: boolean;
  speedbrake: boolean;
  fmaMode: string;
  alertLevel: 'nominal' | 'caution' | 'warning';
  alertText: string;
  runwayProgress: number; // 0..1 visual position along profile
  glideslopeDev: number; // -1..1
  localizerDev: number; // -1..1
  windVectorKt: number; // crosswind/shear indicator
}

export interface CockpitVideoChapter {
  id: string;
  startTime: number;
  endTime: number;
  title: string;
  phaseBadge: string;
  narrationVi: string;
  radioCallout?: string;
  checklistActions: string[];
  keyTakeaway: string;
}

export interface CockpitSourceLink {
  docCode: string;
  title: string;
  url: string;
}

export interface YoutubePracticeLink {
  topicTitle: string;
  channelHint: string;
  url: string;
}

export interface CockpitVideoScenario {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: CockpitScenarioCategory;
  subject: SubjectId;
  license: LicenseLevel;
  durationSeconds: number;
  aircraftType: string;
  summary: string;
  reference: string;
  icaoSource: CockpitSourceLink;
  youtubeRef: YoutubePracticeLink;
  keyframes: CockpitTelemetryKeyframe[];
  chapters: CockpitVideoChapter[];
  relatedQuestionIds: string[];
}

export interface IcaoCurriculumModule {
  id: string;
  docCode: string;
  titleEn: string;
  titleVi: string;
  subject: SubjectId;
  category: 'ICAO Annex' | 'PANS & Procedures' | 'Training & Safety';
  elibraryUrl: string;
  youtubeSearchUrl: string;
  summaryVi: string;
  keyTheoryPoints: string[];
  practicalScenarios: string[];
  linkedQuestionIds: string[];
}

export type FlightPhysicsBranch =
  | 'Khí động học & Lực nâng'
  | 'Cơ học & Năng lượng'
  | 'Khí quyển & Khí nén';

export interface FlightPhysicsTopic {
  id: string;
  code: string;
  branch: FlightPhysicsBranch;
  titleVi: string;
  lawOrPrincipleEn: string;
  formula: string;
  variablesVi: string[];
  physicsExplanationVi: string;
  cockpitApplicationVi: string[];
  pilotPitfallVi: string;
  linkedQuestionIds: string[];
  relatedSubject: SubjectId;
  relatedVideoId?: string;
}

export type AviationLawCategory =
  | 'Công ước Quốc tế & Chủ quyền'
  | 'Luật HKDD Việt Nam & CAAV'
  | 'Quy tắc Bay & Vùng trời'
  | 'An ninh, Khai thác & Trách nhiệm';

export interface AviationLawModule {
  id: string;
  code: string;
  category: AviationLawCategory;
  legalSource: string;
  titleVi: string;
  summaryVi: string;
  keyProvisionsVi: string[];
  pilotComplianceVi: string[];
  legalNoteVi: string;
  linkedQuestionIds: string[];
  relatedSubject: SubjectId;
  relatedVideoId?: string;
}

export type PilotEthicsPillar =
  | 'An toàn & Trung thực'
  | 'Kỷ luật & Tự đánh giá'
  | 'CRM & Trách nhiệm Đồng đội'
  | 'Trách nhiệm Xã hội & Môi trường';

export interface PilotEthicsPrinciple {
  id: string;
  code: string;
  pillar: PilotEthicsPillar;
  standardRef: string;
  titleVi: string;
  summaryVi: string;
  coreValuesVi: string[];
  cockpitPracticeVi: string[];
  redLineVi: string;
  linkedQuestionIds: string[];
  relatedSubject: SubjectId;
  relatedVideoId?: string;
}

export interface EthicsDilemmaOption {
  label: string;
  isExemplary: boolean;
  consequenceVi: string;
}

export interface EthicsDilemmaScenario {
  id: string;
  code: string;
  titleVi: string;
  contextVi: string;
  options: [EthicsDilemmaOption, EthicsDilemmaOption, EthicsDilemmaOption];
  principleRef: string;
}

