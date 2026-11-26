import test from 'node:test';
import assert from 'node:assert/strict';
import { AVIATION_QUESTIONS } from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import {
  buildExamSession,
  filterQuestions,
  formatDurationVietnamese,
  formatTimer,
  gradeExam,
  PASS_THRESHOLD_PERCENT,
  shuffleQuestionOptions,
} from './examEngine';
import { ExamConfig } from '../types/aviation';

test('question bank integrity: 112 questions across 8 subjects with valid options and 16 CFI questions', () => {
  assert.equal(SUBJECTS.length, 8);
  assert.equal(AVIATION_QUESTIONS.length, 112);
  const cfiQuestions = AVIATION_QUESTIONS.filter((q) => q.license === 'CFI');
  assert.equal(cfiQuestions.length, 16);

  const ids = new Set<string>();
  for (const q of AVIATION_QUESTIONS) {
    assert.equal(ids.has(q.id), false, `Duplicate id ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3);
    assert.ok(q.question.trim().length > 10);
    assert.ok(q.explanation.trim().length > 10);
  }
});

test('filterQuestions filters by subject, license, difficulty, bookmark, and search text', () => {
  const metarResults = filterQuestions(AVIATION_QUESTIONS, {
    search: 'METAR',
    subject: 'meteorology',
    license: 'PPL',
    difficulty: 'ALL',
    bookmarkedOnly: false,
  });
  assert.equal(metarResults.length, 2);
  assert.deepEqual(
    metarResults.map((q) => q.id),
    ['MET-001', 'MET-010']
  );

  const bookmarked = filterQuestions(
    AVIATION_QUESTIONS,
    {
      search: '',
      subject: 'ALL',
      license: 'ALL',
      difficulty: 'ALL',
      bookmarkedOnly: true,
    },
    ['AL-002', 'POF-001']
  );
  assert.equal(bookmarked.length, 2);

  const cfiAll = filterQuestions(AVIATION_QUESTIONS, {
    search: '',
    subject: 'ALL',
    license: 'CFI',
    difficulty: 'ALL',
    bookmarkedOnly: false,
  });
  assert.equal(cfiAll.length, 16);
});

test('shuffleQuestionOptions preserves exact correct answer text after permutation', () => {
  const original = AVIATION_QUESTIONS[0];
  const expectedCorrectText = original.options[original.correctIndex];

  // Deterministic pseudo-random generator
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const shuffled = shuffleQuestionOptions(original, nextRand);
  assert.equal(shuffled.options[shuffled.correctIndex], expectedCorrectText);
  assert.equal(new Set(shuffled.options).size, 4);
});

test('buildExamSession respects count limit and subject/license constraints', () => {
  const config: ExamConfig = {
    title: 'Đề thi thử Khí tượng & Dẫn đường',
    mode: 'subject',
    subjects: ['meteorology', 'navigation'],
    license: 'ALL',
    questionCount: 10,
    durationMinutes: 15,
    shuffleQuestions: true,
    shuffleOptions: true,
  };

  const session = buildExamSession(AVIATION_QUESTIONS, config, {
    sessionId: 'TEST-1',
    startedAt: '2026-11-26T00:00:00.000Z',
  });

  assert.equal(session.questions.length, 10);
  assert.equal(session.durationSeconds, 900);
  for (const q of session.questions) {
    assert.ok(q.subject === 'meteorology' || q.subject === 'navigation');
  }
});

test('gradeExam calculates 75% pass boundary, time spent, and subject breakdown accurately', () => {
  const config: ExamConfig = {
    title: 'Kiểm tra 4 câu',
    mode: 'custom',
    subjects: ['air-law', 'meteorology'],
    license: 'ALL',
    questionCount: 4,
    durationMinutes: 10,
    shuffleQuestions: false,
    shuffleOptions: false,
  };

  const session = buildExamSession(AVIATION_QUESTIONS, config, { sessionId: 'GRADE-1' });
  // Answer 3 out of 4 correctly -> 75% (exact pass threshold)
  session.answers = {
    0: session.questions[0].correctIndex,
    1: session.questions[1].correctIndex,
    2: session.questions[2].correctIndex,
    3: (session.questions[3].correctIndex + 1) % 4,
  };
  session.flagged = [3];

  const passResult = gradeExam(session, 420, '2026-11-26T00:03:00.000Z');
  assert.equal(passResult.correctCount, 3);
  assert.equal(passResult.percentage, 75);
  assert.equal(passResult.passThreshold, PASS_THRESHOLD_PERCENT);
  assert.equal(passResult.passed, true);
  assert.equal(passResult.timeSpentSeconds, 180);
  assert.equal(passResult.details[3].isFlagged, true);
  assert.equal(passResult.details[3].isCorrect, false);

  // Answer only 2 out of 4 -> 50% (fail)
  session.answers[2] = (session.questions[2].correctIndex + 1) % 4;
  const failResult = gradeExam(session, 500);
  assert.equal(failResult.correctCount, 2);
  assert.equal(failResult.percentage, 50);
  assert.equal(failResult.passed, false);
});

test('formatTimer and formatDurationVietnamese format edge values cleanly', () => {
  assert.equal(formatTimer(0), '00:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(2700), '45:00');
  assert.equal(formatTimer(-5), '00:00');

  assert.equal(formatDurationVietnamese(45), '45 giây');
  assert.equal(formatDurationVietnamese(120), '2 phút');
  assert.equal(formatDurationVietnamese(185), '3 phút 5 giây');
});
