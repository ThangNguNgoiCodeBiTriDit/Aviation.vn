import { AviationQuestion, LicenseLevel, SubjectId } from '../types/aviation';
import { shuffleArray } from './examEngine';

export type FlashcardDeckMode = 'unmastered' | 'all' | 'mastered';

export interface FlashcardDeckFilter {
  subject: SubjectId | 'ALL';
  license: LicenseLevel | 'ALL';
  mode: FlashcardDeckMode;
}

export function getMatchingPoolForFlashcards(
  questions: AviationQuestion[],
  subject: SubjectId | 'ALL',
  license: LicenseLevel | 'ALL'
): AviationQuestion[] {
  return questions.filter((q) => {
    if (subject !== 'ALL' && q.subject !== subject) return false;
    if (license !== 'ALL' && q.license !== license) return false;
    return true;
  });
}

export function buildFlashcardDeck(
  questions: AviationQuestion[],
  filter: FlashcardDeckFilter,
  masteredIds: string[],
  options?: { shuffle?: boolean; randomFn?: () => number }
): AviationQuestion[] {
  const masteredSet = new Set(masteredIds);
  const pool = getMatchingPoolForFlashcards(questions, filter.subject, filter.license);

  const filteredByMastery = pool.filter((q) => {
    const isMastered = masteredSet.has(q.id);
    if (filter.mode === 'unmastered') return !isMastered;
    if (filter.mode === 'mastered') return isMastered;
    return true;
  });

  if (options?.shuffle) {
    return shuffleArray(filteredByMastery, options.randomFn);
  }
  return filteredByMastery;
}

export function markCardMastered(masteredIds: string[], questionId: string): string[] {
  if (masteredIds.includes(questionId)) return masteredIds;
  return [...masteredIds, questionId];
}

export function unmarkCardMastered(masteredIds: string[], questionId: string): string[] {
  return masteredIds.filter((id) => id !== questionId);
}

export function resetMasteredForPool(
  masteredIds: string[],
  poolQuestionIds: string[]
): string[] {
  const removeSet = new Set(poolQuestionIds);
  return masteredIds.filter((id) => !removeSet.has(id));
}
