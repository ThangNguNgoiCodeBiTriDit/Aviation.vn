import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  Flag,
  History,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { SUBJECT_MAP } from '../data/subjects';
import { ExamConfig, ExamResult } from '../types/aviation';
import { formatDurationVietnamese } from '../utils/examEngine';

interface ExamResultsPageProps {
  result: ExamResult;
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onRetakeExam: (config: ExamConfig) => void;
  onOpenHistory: () => void;
  onOpenOverview: () => void;
}

type ReviewFilter = 'ALL' | 'WRONG' | 'CORRECT' | 'FLAGGED';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ExamResultsPage({
  result,
  bookmarkedIds,
  onToggleBookmark,
  onRetakeExam,
  onOpenHistory,
  onOpenOverview,
}: ExamResultsPageProps) {
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('ALL');

  const wrongCount = result.details.filter((d) => !d.isCorrect).length;
  const flaggedCount = result.details.filter((d) => d.isFlagged).length;

  const filteredDetails = useMemo(() => {
    switch (reviewFilter) {
      case 'WRONG':
        return result.details.filter((d) => !d.isCorrect);
      case 'CORRECT':
        return result.details.filter((d) => d.isCorrect);
      case 'FLAGGED':
        return result.details.filter((d) => d.isFlagged);
      default:
        return result.details;
    }
  }, [result.details, reviewFilter]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Result Summary Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-bold">
              {result.passed ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  <span className="text-emerald-800">ĐẠT YÊU CẦU SÁT HẠCH</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5 text-red-700" />
                  <span className="text-red-800">CHƯA ĐẠT YÊU CẦU SÁT HẠCH</span>
                </>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {result.title}
            </h1>
            <p className="mt-1.5 text-xs text-slate-500">
              Hoàn thành lúc{' '}
              {new Date(result.completedAt).toLocaleString('vi-VN', {
                dateStyle: 'short',
                timeStyle: 'short',
              })}{' '}
              · Chuẩn đạt tối thiểu {result.passThreshold}%
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onRetakeExam(result.config)}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Thi lại đề tương tự</span>
            </button>
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
            >
              <History className="h-4 w-4" />
              <span>Lịch sử thi</span>
            </button>
            <button
              type="button"
              onClick={onOpenOverview}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 hover:bg-slate-50"
            >
              Về Tổng quan
            </button>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="mt-6 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Tỷ lệ chính xác</p>
            <p
              className={`mt-1 text-2xl font-bold tabular-nums ${
                result.passed ? 'text-emerald-800' : 'text-red-800'
              }`}
            >
              {result.percentage}%
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Số câu đúng</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {result.correctCount} / {result.totalQuestions}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Thời gian làm bài</p>
            <p className="mt-1 text-lg font-bold text-slate-900 tabular-nums sm:text-xl">
              {formatDurationVietnamese(result.timeSpentSeconds)}
            </p>
          </div>
          <div className="p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Câu sai / Chưa làm</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
              {wrongCount}
            </p>
          </div>
        </div>
      </section>

      {/* Subject Breakdown Table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-bold text-slate-900">Phân tích điểm theo chuyên đề</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Chuyên đề</th>
                <th className="px-4 py-2.5 text-right">Số câu đúng</th>
                <th className="px-4 py-2.5 text-right">Tỷ lệ</th>
                <th className="py-2.5 pl-4 text-right">Đánh giá</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.subjectBreakdown.map((item) => {
                const sub = SUBJECT_MAP[item.subject];
                const subPassed = item.percentage >= result.passThreshold;
                return (
                  <tr key={item.subject} className="hover:bg-slate-50/60">
                    <td className="py-3 pr-4 font-medium text-slate-900">
                      <span className="mr-2 font-mono text-xs text-slate-500">{sub.code}</span>
                      {sub.nameVi}
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700">
                      {item.correct} / {item.total}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold tabular-nums text-slate-900">
                      {item.percentage}%
                    </td>
                    <td className="py-3 pl-4 text-right">
                      {subPassed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Đạt</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>Cần ôn thêm</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Answer Review */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900">Chữa bài và giải thích chi tiết</h2>

          <div
            role="group"
            aria-label="Lọc câu hỏi khi xem lại bài thi"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {(
              [
                { id: 'ALL', label: `Tất cả (${result.totalQuestions})` },
                { id: 'WRONG', label: `Câu sai (${wrongCount})` },
                { id: 'CORRECT', label: `Câu đúng (${result.correctCount})` },
                { id: 'FLAGGED', label: `Đã đánh dấu (${flaggedCount})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  reviewFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredDetails.length === 0 ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Không có câu hỏi nào thuộc nhóm lọc này.
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {filteredDetails.map((detail) => {
              const q = detail.question;
              const sub = SUBJECT_MAP[q.subject];
              const isBookmarked = bookmarkedIds.includes(q.originalId);

              return (
                <article
                  key={detail.index}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        Câu {detail.index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{q.originalId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sub.nameVi}</span>
                      <span aria-hidden="true">·</span>
                      {detail.isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Trả lời đúng</span>
                        </span>
                      ) : detail.selectedIndex === null ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-800">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>Chưa chọn đáp án</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Trả lời sai</span>
                        </span>
                      )}
                      {detail.isFlagged && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-amber-800">
                            <Flag className="h-3 w-3" />
                            <span>Đã đánh dấu</span>
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.originalId)}
                      aria-label={
                        isBookmarked
                          ? `Bỏ lưu câu hỏi ${q.originalId}`
                          : `Lưu câu hỏi ${q.originalId}`
                      }
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isBookmarked
                          ? 'bg-amber-50 text-amber-800'
                          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-600' : ''}`}
                      />
                      <span>{isBookmarked ? 'Đã lưu' : 'Lưu câu'}</span>
                    </button>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-slate-900">{q.question}</h3>

                  {q.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs text-slate-800">
                      {q.codeSnippet}
                    </pre>
                  )}

                  <div className="mt-4 space-y-2">
                    {q.options.map((opt, idx) => {
                      const isCorrect = idx === q.correctIndex;
                      const isChosen = detail.selectedIndex === idx;

                      let rowClass = 'border-slate-200 bg-white text-slate-600';
                      if (isCorrect) {
                        rowClass =
                          'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                      } else if (isChosen && !isCorrect) {
                        rowClass = 'border-red-400 bg-red-50/70 text-red-950';
                      }

                      return (
                        <div
                          key={idx}
                          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-2.5 text-sm ${rowClass}`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 font-mono text-xs font-semibold">
                              {OPTION_LETTERS[idx]}.
                            </span>
                            <span>{opt}</span>
                          </div>

                          {isCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Đáp án đúng</span>
                            </span>
                          )}
                          {isChosen && !isCorrect && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
                              <XCircle className="h-4 w-4" />
                              <span>Bạn chọn</span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-800">
                      Giải thích chuyên môn ·{' '}
                      <span className="font-normal text-slate-600">{q.reference}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{q.explanation}</p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
