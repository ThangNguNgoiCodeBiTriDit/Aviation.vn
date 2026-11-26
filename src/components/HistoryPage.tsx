import { AlertCircle, Bookmark, CheckCircle2, Eye, Play, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SUBJECT_MAP } from '../data/subjects';
import { AviationQuestion, ExamResult } from '../types/aviation';
import { formatDurationVietnamese } from '../utils/examEngine';

interface HistoryPageProps {
  history: ExamResult[];
  questions: AviationQuestion[];
  bookmarkedIds: string[];
  onViewResult: (result: ExamResult) => void;
  onDeleteResult: (resultId: string) => void;
  onClearHistory: () => void;
  onToggleBookmark: (questionId: string) => void;
  onGoToSetup: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function HistoryPage({
  history,
  questions,
  bookmarkedIds,
  onViewResult,
  onDeleteResult,
  onClearHistory,
  onToggleBookmark,
  onGoToSetup,
}: HistoryPageProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'bookmarks'>('history');

  const bookmarkedQuestions = questions.filter((q) => bookmarkedIds.includes(q.id));

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Lịch sử sát hạch & Câu hỏi đã lưu
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Theo dõi tiến bộ qua các bài thi thử trực tuyến và ôn lại những câu hỏi quan trọng.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Phân mục lịch sử và lưu trữ"
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'history'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lịch sử lượt thi ({history.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'bookmarks'}
            onClick={() => setActiveTab('bookmarks')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'bookmarks'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Câu hỏi đã lưu ({bookmarkedQuestions.length})
          </button>
        </div>
      </div>

      {activeTab === 'history' ? (
        history.length === 0 ? (
          <section className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-slate-900">
              Bạn chưa hoàn thành bài thi thử trực tuyến nào
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Kết quả, tỷ lệ đạt theo từng chuyên đề và đáp án chi tiết sẽ được lưu tại đây sau khi
              bạn nộp bài.
            </p>
            <button
              type="button"
              onClick={onGoToSetup}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800"
            >
              <Play className="h-4 w-4" />
              <span>Bắt đầu bài thi đầu tiên</span>
            </button>
          </section>
        ) : (
          <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-slate-900">
                Danh sách bài thi đã hoàn thành
              </h2>
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs font-semibold text-red-700 hover:underline whitespace-nowrap shrink-0"
              >
                Xóa toàn bộ lịch sử
              </button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                    <th className="py-2.5 pr-4">Bài thi</th>
                    <th className="px-4 py-2.5">Ngày giờ</th>
                    <th className="px-4 py-2.5 text-right">Điểm số</th>
                    <th className="px-4 py-2.5 text-right">Thời gian</th>
                    <th className="px-4 py-2.5 text-right">Kết quả</th>
                    <th className="py-2.5 pl-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 pr-4">
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Hạng {item.license === 'ALL' ? 'Tổng hợp' : item.license} ·{' '}
                          {item.totalQuestions} câu
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {new Date(item.completedAt).toLocaleString('vi-VN', {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {item.correctCount}/{item.totalQuestions} ({item.percentage}%)
                      </td>
                      <td className="px-4 py-3.5 text-right text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatDurationVietnamese(item.timeSpentSeconds)}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        {item.passed ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Đạt</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>Chưa đạt</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onViewResult(item)}
                            aria-label={`Xem chi tiết bài thi ${item.title}`}
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Xem lại</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteResult(item.id)}
                            aria-label={`Xóa kết quả bài thi ${item.title}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )
      ) : bookmarkedQuestions.length === 0 ? (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">Chưa có câu hỏi nào được lưu</p>
          <p className="mt-1.5 text-sm text-slate-600">
            Nhấn nút "Lưu câu" trong Ngân hàng câu hỏi hoặc màn hình Chữa bài để ghi nhớ các câu
            hỏi khó.
          </p>
        </section>
      ) : (
        <section className="mt-6 space-y-4">
          {bookmarkedQuestions.map((q) => (
            <article key={q.id} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-slate-800">{q.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-sky-800">
                    {SUBJECT_MAP[q.subject].nameVi}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Hạng {q.license}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleBookmark(q.id)}
                  aria-label={`Bỏ lưu câu hỏi ${q.id}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                >
                  <Bookmark className="h-3.5 w-3.5 fill-amber-600" />
                  <span>Bỏ lưu</span>
                </button>
              </div>

              <h2 className="mt-3 text-base font-semibold text-slate-900">{q.question}</h2>

              {q.codeSnippet && (
                <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs text-slate-800">
                  {q.codeSnippet}
                </pre>
              )}

              <p className="mt-3 text-sm font-medium text-emerald-800">
                Đáp án đúng: {OPTION_LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">{q.explanation}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
