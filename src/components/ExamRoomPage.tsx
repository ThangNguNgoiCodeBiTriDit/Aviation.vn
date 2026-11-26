import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  LogOut,
  Send,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SUBJECT_MAP } from '../data/subjects';
import { ExamSession } from '../types/aviation';
import { formatTimer } from '../utils/examEngine';

interface ExamRoomPageProps {
  session: ExamSession;
  onUpdateAnswer: (questionIndex: number, optionIndex: number) => void;
  onToggleFlag: (questionIndex: number) => void;
  onSubmitExam: (timeRemainingSeconds: number) => void;
  onAbortExam: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ExamRoomPage({
  session,
  onUpdateAnswer,
  onToggleFlag,
  onSubmitExam,
  onAbortExam,
}: ExamRoomPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(session.durationSeconds);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const submittedRef = useRef(false);
  const secondsLeftRef = useRef(secondsLeft);
  secondsLeftRef.current = secondsLeft;

  const onSubmitRef = useRef(onSubmitExam);
  onSubmitRef.current = onSubmitExam;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          if (!submittedRef.current) {
            submittedRef.current = true;
            onSubmitRef.current(0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [session.id]);

  // Keyboard shortcuts: 1-4 for options, ArrowLeft/ArrowRight for navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showSubmitModal || showExitModal) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => Math.min(session.questions.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        onUpdateAnswer(currentIndex, Number(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, session.questions.length, showSubmitModal, showExitModal, onUpdateAnswer]);

  const totalQuestions = session.questions.length;
  const currentQuestion = session.questions[currentIndex];
  const answeredCount = Object.keys(session.answers).length;
  const unansweredCount = totalQuestions - answeredCount;
  const isFlagged = session.flagged.includes(currentIndex);
  const selectedOption = session.answers[currentIndex];
  const isLowTime = secondsLeft <= 300;

  const handleConfirmSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    onSubmitExam(secondsLeftRef.current);
  };

  if (!currentQuestion) {
    return null;
  }

  const subjectInfo = SUBJECT_MAP[currentQuestion.subject];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Compact Sticky Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              aria-label="Thoát phòng thi"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Thoát</span>
            </button>
            <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base">
              {session.config.title}
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <div className="hidden text-xs font-medium text-slate-600 sm:block tabular-nums">
              Đã làm <strong className="text-slate-900">{answeredCount}</strong>/{totalQuestions}
            </div>

            <div
              aria-live="polite"
              aria-label={`Thời gian còn lại ${formatTimer(secondsLeft)}`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-sm font-semibold tabular-nums ${
                isLowTime
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-900'
              }`}
            >
              <Clock className={`h-4 w-4 ${isLowTime ? 'text-amber-700' : 'text-slate-600'}`} />
              <span>{formatTimer(secondsLeft)}</span>
              {isLowTime && <span className="hidden text-xs font-sans sm:inline">Sắp hết giờ</span>}
            </div>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:text-sm"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Active Question Card */}
          <section
            aria-label={`Câu hỏi ${currentIndex + 1} trên ${totalQuestions}`}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-8 lg:col-span-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    Câu {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalQuestions).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-sky-800">{subjectInfo.nameVi}</span>
                  <span aria-hidden="true">·</span>
                  <span>Hạng {currentQuestion.license}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFlag(currentIndex)}
                  aria-pressed={isFlagged}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isFlagged
                      ? 'border-amber-400 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-600 text-amber-700' : ''}`} />
                  <span>{isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}</span>
                </button>
              </div>

              <h2 className="mt-5 text-lg font-semibold leading-relaxed text-slate-900">
                {currentQuestion.question}
              </h2>

              {currentQuestion.codeSnippet && (
                <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
                  {currentQuestion.codeSnippet}
                </pre>
              )}

              <div className="mt-6 space-y-3" role="radiogroup" aria-label="Các phương án trả lời">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onUpdateAnswer(currentIndex, idx)}
                      className={`flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                        isSelected
                          ? 'border-sky-700 bg-sky-50 text-slate-900 font-medium'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${
                          isSelected
                            ? 'border-sky-800 bg-sky-900 text-white'
                            : 'border-slate-300 bg-slate-50 text-slate-600'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Navigation Controls */}
            <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Câu trước</span>
              </button>

              <span className="hidden text-xs text-slate-500 sm:inline">
                Phím tắt: 1–4 chọn đáp án · ← / → chuyển câu
              </span>

              {currentIndex < totalQuestions - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800"
                >
                  <Send className="h-4 w-4" />
                  <span>Hoàn tất & Nộp bài</span>
                </button>
              )}
            </div>
          </section>

          {/* Question Navigator Sidebar */}
          <aside className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-900">Bảng điều hướng câu hỏi</h2>
              <span className="text-xs font-medium text-slate-600 tabular-nums">
                {answeredCount}/{totalQuestions} đã chọn
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-5">
              {session.questions.map((_, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = session.answers[idx] !== undefined;
                const flagged = session.flagged.includes(idx);

                let tileClass =
                  'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                if (isCurrent) {
                  tileClass = 'border-sky-900 bg-sky-900 text-white';
                } else if (flagged) {
                  tileClass = 'border-amber-400 bg-amber-50 text-amber-900';
                } else if (isAnswered) {
                  tileClass = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Câu ${idx + 1}${isCurrent ? ', đang xem' : ''}${
                      isAnswered ? ', đã trả lời' : ', chưa trả lời'
                    }${flagged ? ', đã đánh dấu xem lại' : ''}`}
                    className={`relative flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${tileClass}`}
                  >
                    <span>{idx + 1}</span>
                    {flagged && !isCurrent && (
                      <Flag
                        aria-hidden="true"
                        className="absolute right-1 top-1 h-2.5 w-2.5 fill-amber-600 text-amber-700"
                      />
                    )}
                    {isAnswered && !flagged && !isCurrent && (
                      <Check
                        aria-hidden="true"
                        className="absolute right-1 top-1 h-2.5 w-2.5 text-emerald-700"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dual-coded legend (color + icon/shape + text label) */}
            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded border border-sky-900 bg-sky-900" />
                  <span>Câu đang xem</span>
                </span>
                <span className="font-mono tabular-nums">#{currentIndex + 1}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex h-3 w-3 items-center justify-center rounded border border-emerald-400 bg-emerald-50">
                    <Check className="h-2 w-2 text-emerald-700" />
                  </span>
                  <span>Đã trả lời</span>
                </span>
                <span className="font-mono tabular-nums">{answeredCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-flex h-3 w-3 items-center justify-center rounded border border-amber-400 bg-amber-50">
                    <Flag className="h-2 w-2 text-amber-700" />
                  </span>
                  <span>Đánh dấu xem lại</span>
                </span>
                <span className="font-mono tabular-nums">{session.flagged.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2">
                  <span className="inline-block h-3 w-3 rounded border border-slate-300 bg-white" />
                  <span>Chưa trả lời</span>
                </span>
                <span className="font-mono tabular-nums">{unansweredCount}</span>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="submit-dialog-title" className="text-lg font-bold text-slate-900">
              Xác nhận nộp bài thi?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Sau khi nộp bài, hệ thống sẽ chấm điểm ngay lập tức và hiển thị đáp án chi tiết cho
              từng câu hỏi.
            </p>

            <dl className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm">
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">Số câu đã trả lời</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {answeredCount} / {totalQuestions}
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">Số câu chưa trả lời</dt>
                <dd
                  className={`font-semibold tabular-nums ${
                    unansweredCount > 0 ? 'text-amber-700' : 'text-slate-900'
                  }`}
                >
                  {unansweredCount} câu
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">Đang đánh dấu xem lại</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {session.flagged.length} câu
                </dd>
              </div>
            </dl>

            {unansweredCount > 0 && (
              <p className="mt-3 flex items-center gap-2 text-xs font-medium text-amber-800">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Bạn vẫn còn {unansweredCount} câu chưa chọn đáp án.</span>
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Abort Confirmation Modal */}
      {showExitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2 id="exit-dialog-title" className="text-lg font-bold text-slate-900">
              Thoát khỏi phòng thi hiện tại?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Lượt thi này sẽ không được chấm điểm hay lưu vào lịch sử thi nếu bạn thoát ngay bây
              giờ.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Ở lại phòng thi
              </button>
              <button
                type="button"
                onClick={onAbortExam}
                className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
              >
                Thoát phòng thi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
