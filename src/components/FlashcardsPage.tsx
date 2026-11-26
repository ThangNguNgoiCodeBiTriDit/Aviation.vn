import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { AviationQuestion, LicenseLevel, SubjectId } from '../types/aviation';
import { shuffleArray } from '../utils/examEngine';
import {
  buildFlashcardDeck,
  FlashcardDeckMode,
  getMatchingPoolForFlashcards,
} from '../utils/flashcards';

interface FlashcardsPageProps {
  questions: AviationQuestion[];
  initialSubject?: SubjectId | 'ALL';
  masteredIds: string[];
  onMarkMastered: (questionId: string) => void;
  onUnmarkMastered: (questionId: string) => void;
  onResetMasteredForIds: (questionIds: string[]) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function FlashcardsPage({
  questions,
  initialSubject = 'ALL',
  masteredIds,
  onMarkMastered,
  onUnmarkMastered,
  onResetMasteredForIds,
}: FlashcardsPageProps) {
  const [subject, setSubject] = useState<SubjectId | 'ALL'>(initialSubject);
  const [license, setLicense] = useState<LicenseLevel | 'ALL'>('ALL');
  const [deckMode, setDeckMode] = useState<FlashcardDeckMode>('unmastered');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledOrderIds, setShuffledOrderIds] = useState<string[] | null>(null);

  const matchingPool = useMemo(
    () => getMatchingPoolForFlashcards(questions, subject, license),
    [questions, subject, license]
  );

  const masteredInPoolCount = useMemo(() => {
    const masteredSet = new Set(masteredIds);
    return matchingPool.filter((q) => masteredSet.has(q.id)).length;
  }, [matchingPool, masteredIds]);

  const deck = useMemo(() => {
    const baseDeck = buildFlashcardDeck(
      questions,
      { subject, license, mode: deckMode },
      masteredIds
    );

    if (!shuffledOrderIds) return baseDeck;

    const orderMap = new Map(shuffledOrderIds.map((id, idx) => [id, idx]));
    return [...baseDeck].sort((a, b) => {
      const rankA = orderMap.get(a.id) ?? Number.MAX_SAFE_INTEGER;
      const rankB = orderMap.get(b.id) ?? Number.MAX_SAFE_INTEGER;
      return rankA - rankB;
    });
  }, [questions, subject, license, deckMode, masteredIds, shuffledOrderIds]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  // Reset flip state when switching filters
  const handleSubjectChange = (nextSubject: SubjectId | 'ALL') => {
    setSubject(nextSubject);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledOrderIds(null);
  };

  const handleLicenseChange = (nextLicense: LicenseLevel | 'ALL') => {
    setLicense(nextLicense);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledOrderIds(null);
  };

  const handleModeChange = (nextMode: FlashcardDeckMode) => {
    setDeckMode(nextMode);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleShuffleDeck = () => {
    const ids = shuffleArray(deck.map((q) => q.id));
    setShuffledOrderIds(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleNext = () => {
    if (safeIndex < deck.length - 1) {
      setCurrentIndex(safeIndex + 1);
      setIsFlipped(false);
    }
  };

  const handleToggleMastered = () => {
    if (!currentCard) return;
    const isCurrentlyMastered = masteredIds.includes(currentCard.id);
    if (isCurrentlyMastered) {
      onUnmarkMastered(currentCard.id);
      setIsFlipped(false);
    } else {
      onMarkMastered(currentCard.id);
      setIsFlipped(false);
      // In 'unmastered' mode the card disappears from deck; clamp index cleanly
      if (deckMode === 'unmastered' && safeIndex >= deck.length - 1) {
        setCurrentIndex(Math.max(0, deck.length - 2));
      }
    }
  };

  // Keyboard shortcuts: Space to flip, ArrowLeft/Right to step cards
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!currentCard) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === 'ArrowRight') {
        if (safeIndex < deck.length - 1) {
          setCurrentIndex(safeIndex + 1);
          setIsFlipped(false);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safeIndex > 0) {
          setCurrentIndex(safeIndex - 1);
          setIsFlipped(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentCard, safeIndex, deck.length]);

  const progressPercent =
    matchingPool.length > 0
      ? Math.round((masteredInPoolCount / matchingPool.length) * 100)
      : 0;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Flashcards ôn tập lý thuyết hàng không
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Lật thẻ để xem đáp án và giải thích kỹ thuật. Đánh dấu "Đã thuộc" để loại khỏi các lần
            ôn tiếp theo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={deck.length < 2}
            onClick={handleShuffleDeck}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Xáo trộn thẻ</span>
          </button>

          {masteredInPoolCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onResetMasteredForIds(matchingPool.map((q) => q.id));
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Đặt lại đã thuộc ({masteredInPoolCount})</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter & Mode Toolbar */}
      <section
        aria-label="Tùy chỉnh bộ thẻ Flashcards"
        className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label htmlFor="fc-subject" className="block text-xs font-semibold text-slate-700">
              Chuyên đề ôn tập
            </label>
            <select
              id="fc-subject"
              value={subject}
              onChange={(e) => handleSubjectChange(e.target.value as SubjectId | 'ALL')}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            >
              <option value="ALL">Tất cả 8 chuyên đề ({questions.length} thẻ)</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.nameVi}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <span className="block text-xs font-semibold text-slate-700">Hạng bằng</span>
            <div
              role="group"
              aria-label="Lọc Flashcards theo hạng bằng"
              className="mt-1.5 inline-flex w-full flex-wrap items-center justify-between gap-1 rounded-lg bg-slate-100 p-1"
            >
              {(['ALL', 'PPL', 'CPL', 'ATPL', 'CFI'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleLicenseChange(lvl)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    license === lvl
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl === 'ALL' ? 'Tất cả' : lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <span className="block text-xs font-semibold text-slate-700">Chế độ lọc thẻ</span>
            <div
              role="group"
              aria-label="Chế độ hiển thị thẻ"
              className="mt-1.5 inline-flex w-full items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {(
                [
                  { id: 'unmastered', label: 'Cần ôn' },
                  { id: 'all', label: 'Tất cả' },
                  { id: 'mastered', label: 'Đã thuộc' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeChange(m.id)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    deckMode === m.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="mt-4 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
            <span>
              Tiến độ ghi nhớ bộ lọc hiện tại:{' '}
              <strong className="text-slate-900">
                {masteredInPoolCount} / {matchingPool.length} thẻ đã thuộc
              </strong>{' '}
              ({progressPercent}%)
            </span>
            <span>
              Đang hiển thị:{' '}
              <strong className="text-slate-900">
                {deck.length > 0 ? `${safeIndex + 1} / ${deck.length}` : '0 / 0'}
              </strong>{' '}
              thẻ
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full bg-emerald-600 transition-all duration-200"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Main Flashcard Stage */}
      {!currentCard ? (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          {deckMode === 'unmastered' && matchingPool.length > 0 ? (
            <>
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
              <h2 className="mt-3 text-lg font-bold text-slate-900">
                Bạn đã đánh dấu thuộc toàn bộ {matchingPool.length} thẻ trong bộ lọc này
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Các thẻ đã thuộc sẽ không xuất hiện lại trong chế độ ôn tập mặc định. Bạn có thể xem
                lại thẻ đã thuộc hoặc đặt lại tiến độ để ôn từ đầu.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleModeChange('mastered')}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Xem thẻ đã thuộc ({masteredInPoolCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetMasteredForIds(matchingPool.map((q) => q.id));
                    setCurrentIndex(0);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ôn lại từ đầu</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-base font-bold text-slate-900">
                Chưa có thẻ nào trong chế độ hiển thị này
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Hãy chuyển sang chế độ "Cần ôn" hoặc chọn bộ lọc chuyên đề khác.
              </p>
              <button
                type="button"
                onClick={() => handleModeChange('unmastered')}
                className="mt-4 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
              >
                Xem thẻ cần ôn
              </button>
            </>
          )}
        </section>
      ) : (
        <section aria-label="Thẻ ghi nhớ lý thuyết hàng không" className="mt-6">
          <div className="flex min-h-[380px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            {/* Card Header Metadata */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-bold text-slate-800">
                    {currentCard.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-sky-800">
                    {SUBJECT_MAP[currentCard.subject].nameVi}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Hạng {currentCard.license}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentCard.difficulty}</span>
                </div>

                <span className="text-xs font-semibold text-slate-500">
                  {isFlipped ? 'Mặt sau · Đáp án & Giải thích' : 'Mặt trước · Câu hỏi'}
                </span>
              </div>

              {!isFlipped ? (
                /* FRONT SIDE: Question */
                <div className="mt-6">
                  <h2 className="text-lg font-semibold leading-relaxed text-slate-900 sm:text-xl">
                    {currentCard.question}
                  </h2>

                  {currentCard.codeSnippet && (
                    <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
                      {currentCard.codeSnippet}
                    </pre>
                  )}

                  <p className="mt-6 text-sm text-slate-500">
                    Hãy tự nhẩm câu trả lời trước khi nhấn nút bên dưới để lật sang mặt đáp án và
                    giải thích kỹ thuật.
                  </p>
                </div>
              ) : (
                /* BACK SIDE: Correct Answer & Detailed Technical Explanation */
                <div className="mt-6 space-y-5">
                  <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>
                        ĐÁP ÁN ĐÚNG · PHƯƠNG ÁN {OPTION_LETTERS[currentCard.correctIndex]}
                      </span>
                    </div>
                    <p className="mt-2 text-base font-semibold leading-relaxed text-emerald-950">
                      {currentCard.options[currentCard.correctIndex]}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-xs font-semibold text-slate-800">
                      Giải thích kỹ thuật ·{' '}
                      <span className="font-normal text-slate-600">{currentCard.reference}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {currentCard.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Flip Button inside Card Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <span className="text-xs text-slate-500">
                Phím tắt: Space để lật thẻ · ← / → để chuyển thẻ
              </span>
              <button
                type="button"
                onClick={handleFlip}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800"
              >
                <Eye className="h-4 w-4" />
                <span>{isFlipped ? 'Quay lại mặt câu hỏi' : 'Lật xem đáp án'}</span>
              </button>
            </div>
          </div>

          {/* Navigation & Mastery Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={handlePrev}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Thẻ trước</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMastered}
              className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                masteredIds.includes(currentCard.id)
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  : 'bg-sky-900 text-white hover:bg-sky-800'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {masteredIds.includes(currentCard.id)
                  ? 'Đã thuộc (Nhấn để bỏ đánh dấu)'
                  : 'Đánh dấu đã thuộc'}
              </span>
            </button>

            <button
              type="button"
              disabled={safeIndex >= deck.length - 1}
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>Thẻ tiếp theo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
