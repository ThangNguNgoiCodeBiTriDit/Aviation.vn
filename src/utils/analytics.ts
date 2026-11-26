import { SUBJECTS } from '../data/subjects';
import { AviationQuestion, ExamResult, SubjectId } from '../types/aviation';
import { PASS_THRESHOLD_PERCENT } from './examEngine';

export interface ScoreTrendPoint {
  examId: string;
  attemptNumber: number;
  title: string;
  completedAt: string;
  shortLabel: string;
  percentage: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
}

export type SubjectMasteryStatus = 'needs-review' | 'borderline' | 'proficient' | 'untested';

export interface SubjectAnalyticsItem {
  subject: SubjectId;
  code: string;
  nameVi: string;
  totalQuestionsInBank: number;
  totalAttemptedInExams: number;
  correctInExams: number;
  accuracyPercent: number | null;
  status: SubjectMasteryStatus;
}

export interface DashboardMetrics {
  totalExams: number;
  passedExams: number;
  passRatePercent: number;
  averageScorePercent: number;
  bestScorePercent: number;
  latestScorePercent: number | null;
  scoreDeltaFromPrevious: number | null;
  totalExamQuestionsAnswered: number;
  masteredFlashcardsCount: number;
  totalQuestionsCount: number;
  scoreTrend: ScoreTrendPoint[];
  subjectAnalytics: SubjectAnalyticsItem[];
  weakSubjects: SubjectAnalyticsItem[];
  proficientSubjects: SubjectAnalyticsItem[];
  untestedSubjects: SubjectAnalyticsItem[];
}

export function computeDashboardMetrics(
  history: ExamResult[],
  questions: AviationQuestion[],
  masteredFlashcardIds: string[]
): DashboardMetrics {
  const totalExams = history.length;
  const passedExams = history.filter((item) => item.passed).length;
  const passRatePercent = totalExams > 0 ? Math.round((passedExams / totalExams) * 100) : 0;

  // Sort chronologically ascending (oldest -> newest) for time progression chart
  const chronological = [...history].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  const scoreTrend: ScoreTrendPoint[] = chronological.map((exam, idx) => {
    const dt = new Date(exam.completedAt);
    const day = String(dt.getDate()).padStart(2, '0');
    const month = String(dt.getMonth() + 1).padStart(2, '0');
    return {
      examId: exam.id,
      attemptNumber: idx + 1,
      title: exam.title,
      completedAt: exam.completedAt,
      shortLabel: `Lần ${idx + 1} (${day}/${month})`,
      percentage: exam.percentage,
      correctCount: exam.correctCount,
      totalQuestions: exam.totalQuestions,
      passed: exam.passed,
    };
  });

  const averageScorePercent =
    totalExams > 0
      ? Math.round(chronological.reduce((sum, item) => sum + item.percentage, 0) / totalExams)
      : 0;

  const bestScorePercent =
    totalExams > 0 ? Math.max(...chronological.map((item) => item.percentage)) : 0;

  const latestScorePercent =
    chronological.length > 0 ? chronological[chronological.length - 1].percentage : null;

  const scoreDeltaFromPrevious =
    chronological.length >= 2
      ? chronological[chronological.length - 1].percentage -
        chronological[chronological.length - 2].percentage
      : null;

  // Aggregate per-subject performance across all completed mock exams
  const subjectTotals = new Map<SubjectId, { attempted: number; correct: number }>();
  let totalExamQuestionsAnswered = 0;

  for (const exam of history) {
    totalExamQuestionsAnswered += exam.totalQuestions;
    for (const subItem of exam.subjectBreakdown) {
      const current = subjectTotals.get(subItem.subject) ?? { attempted: 0, correct: 0 };
      current.attempted += subItem.total;
      current.correct += subItem.correct;
      subjectTotals.set(subItem.subject, current);
    }
  }

  const subjectAnalytics: SubjectAnalyticsItem[] = SUBJECTS.map((subjectInfo) => {
    const bankCount = questions.filter((q) => q.subject === subjectInfo.id).length;
    const stats = subjectTotals.get(subjectInfo.id);
    const attempted = stats?.attempted ?? 0;
    const correct = stats?.correct ?? 0;
    const accuracyPercent = attempted > 0 ? Math.round((correct / attempted) * 100) : null;

    let status: SubjectMasteryStatus = 'untested';
    if (accuracyPercent !== null) {
      if (accuracyPercent < PASS_THRESHOLD_PERCENT) {
        status = 'needs-review';
      } else if (accuracyPercent < 85) {
        status = 'borderline';
      } else {
        status = 'proficient';
      }
    }

    return {
      subject: subjectInfo.id,
      code: subjectInfo.code,
      nameVi: subjectInfo.nameVi,
      totalQuestionsInBank: bankCount,
      totalAttemptedInExams: attempted,
      correctInExams: correct,
      accuracyPercent,
      status,
    };
  });

  const weakSubjects = subjectAnalytics
    .filter((item) => item.status === 'needs-review')
    .sort((a, b) => (a.accuracyPercent ?? 0) - (b.accuracyPercent ?? 0));

  const proficientSubjects = subjectAnalytics
    .filter((item) => item.status === 'borderline' || item.status === 'proficient')
    .sort((a, b) => (b.accuracyPercent ?? 0) - (a.accuracyPercent ?? 0));

  const untestedSubjects = subjectAnalytics.filter((item) => item.status === 'untested');

  const validQuestionIds = new Set(questions.map((q) => q.id));
  const masteredFlashcardsCount = masteredFlashcardIds.filter((id) =>
    validQuestionIds.has(id)
  ).length;

  return {
    totalExams,
    passedExams,
    passRatePercent,
    averageScorePercent,
    bestScorePercent,
    latestScorePercent,
    scoreDeltaFromPrevious,
    totalExamQuestionsAnswered,
    masteredFlashcardsCount,
    totalQuestionsCount: questions.length,
    scoreTrend,
    subjectAnalytics,
    weakSubjects,
    proficientSubjects,
    untestedSubjects,
  };
}
