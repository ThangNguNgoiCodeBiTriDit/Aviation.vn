import test from 'node:test';
import assert from 'node:assert/strict';
import { AVIATION_QUESTIONS } from '../data/questions';
import { ExamConfig, ExamResult } from '../types/aviation';
import { computeDashboardMetrics } from './analytics';
import { buildExamSession, gradeExam } from './examEngine';
import {
  buildFlashcardDeck,
  markCardMastered,
  resetMasteredForPool,
  unmarkCardMastered,
} from './flashcards';

function makeExamResult(
  id: string,
  completedAt: string,
  subjects: ExamConfig['subjects'],
  correctIndices: boolean[]
): ExamResult {
  const config: ExamConfig = {
    title: `Bài thi ${id}`,
    mode: 'custom',
    subjects,
    license: 'ALL',
    questionCount: correctIndices.length,
    durationMinutes: 15,
    shuffleQuestions: false,
    shuffleOptions: false,
  };
  const session = buildExamSession(AVIATION_QUESTIONS, config, { sessionId: id });
  session.questions.forEach((q, idx) => {
    session.answers[idx] = correctIndices[idx] ? q.correctIndex : (q.correctIndex + 1) % 4;
  });
  return gradeExam(session, 600, completedAt);
}

test('computeDashboardMetrics handles empty history cleanly', () => {
  const metrics = computeDashboardMetrics([], AVIATION_QUESTIONS, ['AL-001', 'MET-001']);
  assert.equal(metrics.totalExams, 0);
  assert.equal(metrics.passedExams, 0);
  assert.equal(metrics.averageScorePercent, 0);
  assert.equal(metrics.scoreTrend.length, 0);
  assert.equal(metrics.weakSubjects.length, 0);
  assert.equal(metrics.untestedSubjects.length, 8);
  assert.equal(metrics.masteredFlashcardsCount, 2);
});

test('computeDashboardMetrics sorts chronological trend and classifies weak (<75%) vs proficient subjects', () => {
  // Older exam: air-law 2/4 (50% -> fail, needs-review)
  const older = makeExamResult('EX-OLD', '2026-11-20T10:00:00.000Z', ['air-law'], [
    true,
    true,
    false,
    false,
  ]);
  // Newer exam: meteorology 4/4 (100% -> pass, proficient)
  const newer = makeExamResult('EX-NEW', '2026-11-25T10:00:00.000Z', ['meteorology'], [
    true,
    true,
    true,
    true,
  ]);

  // Pass history newest-first (as stored in App)
  const metrics = computeDashboardMetrics([newer, older], AVIATION_QUESTIONS, []);

  assert.equal(metrics.totalExams, 2);
  assert.equal(metrics.passedExams, 1);
  assert.equal(metrics.passRatePercent, 50);
  assert.equal(metrics.averageScorePercent, 75);
  assert.equal(metrics.bestScorePercent, 100);
  assert.equal(metrics.latestScorePercent, 100);
  assert.equal(metrics.scoreDeltaFromPrevious, 50);

  // Trend must be oldest -> newest
  assert.equal(metrics.scoreTrend[0].examId, 'EX-OLD');
  assert.equal(metrics.scoreTrend[0].percentage, 50);
  assert.equal(metrics.scoreTrend[1].examId, 'EX-NEW');
  assert.equal(metrics.scoreTrend[1].percentage, 100);

  // Air law must be in weakSubjects, meteorology in proficientSubjects
  assert.equal(metrics.weakSubjects.length, 1);
  assert.equal(metrics.weakSubjects[0].subject, 'air-law');
  assert.equal(metrics.weakSubjects[0].accuracyPercent, 50);

  assert.equal(metrics.proficientSubjects.length, 1);
  assert.equal(metrics.proficientSubjects[0].subject, 'meteorology');
  assert.equal(metrics.proficientSubjects[0].accuracyPercent, 100);

  assert.equal(metrics.untestedSubjects.length, 6);
});

test('flashcards deck excludes mastered cards in unmastered mode and supports reset', () => {
  let mastered: string[] = [];
  mastered = markCardMastered(mastered, 'AL-001');
  mastered = markCardMastered(mastered, 'AL-001'); // idempotent
  mastered = markCardMastered(mastered, 'AL-002');
  assert.deepEqual(mastered, ['AL-001', 'AL-002']);

  const unmasteredAirLaw = buildFlashcardDeck(
    AVIATION_QUESTIONS,
    { subject: 'air-law', license: 'ALL', mode: 'unmastered' },
    mastered
  );
  assert.equal(unmasteredAirLaw.length, 16);
  assert.equal(
    unmasteredAirLaw.some((q) => q.id === 'AL-001' || q.id === 'AL-002'),
    false
  );

  const masteredAirLaw = buildFlashcardDeck(
    AVIATION_QUESTIONS,
    { subject: 'air-law', license: 'ALL', mode: 'mastered' },
    mastered
  );
  assert.equal(masteredAirLaw.length, 2);

  mastered = unmarkCardMastered(mastered, 'AL-001');
  assert.deepEqual(mastered, ['AL-002']);

  mastered = markCardMastered(mastered, 'MET-001');
  const resetAirLaw = resetMasteredForPool(mastered, ['AL-001', 'AL-002']);
  assert.deepEqual(resetAirLaw, ['MET-001']);
});
