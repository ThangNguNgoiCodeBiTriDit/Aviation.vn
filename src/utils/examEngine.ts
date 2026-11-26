import {
  AviationQuestion,
  ExamConfig,
  ExamQuestionInstance,
  ExamResult,
  ExamSession,
  GradedQuestionDetail,
  QuestionFilters,
  SubjectBreakdown,
  SubjectId,
} from '../types/aviation';

export const PASS_THRESHOLD_PERCENT = 75;

export function filterQuestions(
  questions: AviationQuestion[],
  filters: QuestionFilters,
  bookmarkedIds: string[] = []
): AviationQuestion[] {
  const normalizedSearch = filters.search.trim().toLowerCase();
  const bookmarkSet = new Set(bookmarkedIds);

  return questions.filter((q) => {
    if (filters.subject !== 'ALL' && q.subject !== filters.subject) {
      return false;
    }
    if (filters.license !== 'ALL' && q.license !== filters.license) {
      return false;
    }
    if (filters.difficulty !== 'ALL' && q.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.bookmarkedOnly && !bookmarkSet.has(q.id)) {
      return false;
    }
    if (normalizedSearch.length > 0) {
      const haystack = [
        q.id,
        q.question,
        q.codeSnippet ?? '',
        q.reference,
        q.explanation,
        ...q.options,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedSearch)) {
        return false;
      }
    }
    return true;
  });
}

export function shuffleArray<T>(items: readonly T[], randomFn: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleQuestionOptions(
  question: AviationQuestion,
  randomFn: () => number = Math.random
): ExamQuestionInstance {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleArray(indexed, randomFn);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;

  return {
    originalId: question.id,
    subject: question.subject,
    license: question.license,
    difficulty: question.difficulty,
    question: question.question,
    codeSnippet: question.codeSnippet,
    options: [shuffled[0].text, shuffled[1].text, shuffled[2].text, shuffled[3].text],
    correctIndex: newCorrectIndex,
    explanation: question.explanation,
    reference: question.reference,
  };
}

export function toExamQuestionInstance(question: AviationQuestion): ExamQuestionInstance {
  return {
    originalId: question.id,
    subject: question.subject,
    license: question.license,
    difficulty: question.difficulty,
    question: question.question,
    codeSnippet: question.codeSnippet,
    options: [...question.options] as [string, string, string, string],
    correctIndex: question.correctIndex,
    explanation: question.explanation,
    reference: question.reference,
  };
}

export function getMatchingExamPool(
  allQuestions: AviationQuestion[],
  config: Pick<ExamConfig, 'subjects' | 'license'>
): AviationQuestion[] {
  const subjectSet = new Set(config.subjects);
  return allQuestions.filter((q) => {
    if (subjectSet.size > 0 && !subjectSet.has(q.subject)) {
      return false;
    }
    if (config.license !== 'ALL' && q.license !== config.license) {
      return false;
    }
    return true;
  });
}

export function buildExamSession(
  allQuestions: AviationQuestion[],
  config: ExamConfig,
  options?: {
    randomFn?: () => number;
    startedAt?: string;
    sessionId?: string;
  }
): ExamSession {
  const randomFn = options?.randomFn ?? Math.random;
  const pool = getMatchingExamPool(allQuestions, config);
  const orderedPool = config.shuffleQuestions ? shuffleArray(pool, randomFn) : [...pool];
  const selected = orderedPool.slice(0, Math.max(0, Math.min(config.questionCount, orderedPool.length)));

  const questions: ExamQuestionInstance[] = selected.map((q) =>
    config.shuffleOptions ? shuffleQuestionOptions(q, randomFn) : toExamQuestionInstance(q)
  );

  return {
    id: options?.sessionId ?? `EX-${Date.now()}`,
    config,
    questions,
    answers: {},
    flagged: [],
    startedAt: options?.startedAt ?? new Date().toISOString(),
    durationSeconds: config.durationMinutes * 60,
  };
}

export function gradeExam(
  session: ExamSession,
  timeRemainingSeconds: number,
  completedAt: string = new Date().toISOString()
): ExamResult {
  const totalQuestions = session.questions.length;
  const flaggedSet = new Set(session.flagged);
  let correctCount = 0;

  const subjectMap = new Map<SubjectId, { total: number; correct: number }>();

  const details: GradedQuestionDetail[] = session.questions.map((question, index) => {
    const rawSelected = session.answers[index];
    const selectedIndex = typeof rawSelected === 'number' ? rawSelected : null;
    const isCorrect = selectedIndex === question.correctIndex;
    if (isCorrect) {
      correctCount += 1;
    }

    const bucket = subjectMap.get(question.subject) ?? { total: 0, correct: 0 };
    bucket.total += 1;
    if (isCorrect) {
      bucket.correct += 1;
    }
    subjectMap.set(question.subject, bucket);

    return {
      index,
      question,
      selectedIndex,
      isCorrect,
      isFlagged: flaggedSet.has(index),
    };
  });

  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = totalQuestions > 0 && percentage >= PASS_THRESHOLD_PERCENT;

  const subjectBreakdown: SubjectBreakdown[] = Array.from(subjectMap.entries()).map(
    ([subject, stats]) => ({
      subject,
      total: stats.total,
      correct: stats.correct,
      percentage: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    })
  );

  const clampedRemaining = Math.max(0, Math.min(session.durationSeconds, timeRemainingSeconds));
  const timeSpentSeconds = Math.max(0, session.durationSeconds - clampedRemaining);

  return {
    id: session.id,
    title: session.config.title,
    mode: session.config.mode,
    license: session.config.license,
    completedAt,
    durationLimitSeconds: session.durationSeconds,
    timeSpentSeconds,
    totalQuestions,
    correctCount,
    percentage,
    passThreshold: PASS_THRESHOLD_PERCENT,
    passed,
    subjectBreakdown,
    details,
    config: session.config,
  };
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function formatDurationVietnamese(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) {
    return `${secs} giây`;
  }
  if (secs === 0) {
    return `${mins} phút`;
  }
  return `${mins} phút ${secs} giây`;
}
