import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  TrendingUp,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SUBJECTS } from '../data/subjects';
import { AviationQuestion, ExamConfig, ExamResult, SubjectId } from '../types/aviation';
import { computeDashboardMetrics, SubjectAnalyticsItem } from '../utils/analytics';

interface DashboardPageProps {
  history: ExamResult[];
  questions: AviationQuestion[];
  masteredFlashcardIds: string[];
  onStartExam: (config: ExamConfig) => void;
  onOpenExamSetup: () => void;
  onOpenFlashcardsForSubject: (subject: SubjectId) => void;
  onOpenHistory: () => void;
}

const CHART_WIDTH = 760;
const CHART_HEIGHT = 256;
const PAD_LEFT = 54;
const PAD_RIGHT = 56;
const PAD_TOP = 26;
const PAD_BOTTOM = 38;

export function DashboardPage({
  history,
  questions,
  masteredFlashcardIds,
  onStartExam,
  onOpenExamSetup,
  onOpenFlashcardsForSubject,
  onOpenHistory,
}: DashboardPageProps) {
  const metrics = useMemo(
    () => computeDashboardMetrics(history, questions, masteredFlashcardIds),
    [history, questions, masteredFlashcardIds]
  );

  const [selectedPointIndex, setSelectedPointIndex] = useState<number>(() =>
    Math.max(0, metrics.scoreTrend.length - 1)
  );

  useEffect(() => {
    setSelectedPointIndex(Math.max(0, metrics.scoreTrend.length - 1));
  }, [metrics.scoreTrend.length]);

  const startSubjectPracticeExam = (item: SubjectAnalyticsItem) => {
    onStartExam({
      title: `Ôn thi chuyên đề: ${item.nameVi}`,
      mode: 'subject',
      subjects: [item.subject],
      license: 'ALL',
      questionCount: item.totalQuestionsInBank,
      durationMinutes: 15,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  const startWeakSubjectsExam = () => {
    const targetSubjects =
      metrics.weakSubjects.length > 0
        ? metrics.weakSubjects.map((w) => w.subject)
        : SUBJECTS.map((s) => s.id);

    const poolCount = questions.filter((q) => targetSubjects.includes(q.subject)).length;
    const count = Math.min(20, poolCount);

    onStartExam({
      title:
        metrics.weakSubjects.length > 0
          ? `Đề củng cố chuyên đề yếu (${count} câu)`
          : `Đề kiểm tra tổng hợp (${count} câu)`,
      mode: 'custom',
      subjects: targetSubjects,
      license: 'ALL',
      questionCount: count,
      durationMinutes: Math.max(15, Math.round(count * 1.2)),
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  // Chart geometry helpers
  const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;

  const chartPoints = useMemo(() => {
    const pts = metrics.scoreTrend;
    if (pts.length === 0) return [];
    return pts.map((pt, idx) => {
      const x =
        pts.length === 1
          ? PAD_LEFT + plotWidth / 2
          : PAD_LEFT + (idx / (pts.length - 1)) * plotWidth;
      const y = PAD_TOP + ((100 - pt.percentage) / 100) * plotHeight;
      return { ...pt, x, y, idx };
    });
  }, [metrics.scoreTrend, plotWidth, plotHeight]);

  const polylinePath = chartPoints.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath =
    chartPoints.length > 1
      ? `M ${chartPoints[0].x},${PAD_TOP + plotHeight} L ${chartPoints
          .map((p) => `${p.x},${p.y}`)
          .join(' L ')} L ${chartPoints[chartPoints.length - 1].x},${PAD_TOP + plotHeight} Z`
      : '';

  const passLineY = PAD_TOP + ((100 - 75) / 100) * plotHeight;
  const activePoint = chartPoints[selectedPointIndex] ?? chartPoints[chartPoints.length - 1];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Bảng điều khiển thống kê ôn luyện
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Theo dõi biểu đồ tiến độ điểm số qua các lần thi thử và xác định chuyên đề cần củng cố.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {metrics.weakSubjects.length > 0 && (
            <button
              type="button"
              onClick={startWeakSubjectsExam}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800"
            >
              <Play className="h-4 w-4" />
              <span>Thi củng cố môn yếu</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenExamSetup}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
          >
            <span>Tạo đề thi mới</span>
          </button>
        </div>
      </div>

      {/* Top 4-Column KPI Strip */}
      <section
        aria-label="Chỉ số tổng hợp quá trình ôn thi"
        className="mt-6 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {metrics.totalExams > 0 ? `${metrics.averageScorePercent}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {metrics.totalExams > 0
              ? `Cao nhất: ${metrics.bestScorePercent}%`
              : 'Chưa có bài thi thử'}
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Tỷ lệ đạt chuẩn (≥ 75%)</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {metrics.totalExams > 0 ? `${metrics.passRatePercent}%` : '—'}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {metrics.passedExams} / {metrics.totalExams} lượt thi đạt
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Chuyên đề cần ôn thêm</p>
          <p
            className={`mt-1.5 text-2xl font-bold tabular-nums ${
              metrics.weakSubjects.length > 0 ? 'text-amber-800' : 'text-slate-900'
            }`}
          >
            {metrics.weakSubjects.length}{' '}
            <span className="text-sm font-medium text-slate-500">/ 8 môn</span>
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {metrics.proficientSubjects.length} môn đạt · {metrics.untestedSubjects.length} môn chưa
            thi
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Thẻ Flashcard đã thuộc</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {metrics.masteredFlashcardsCount}{' '}
            <span className="text-sm font-medium text-slate-500">
              / {metrics.totalQuestionsCount}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Còn {metrics.totalQuestionsCount - metrics.masteredFlashcardsCount} thẻ cần ôn
          </p>
        </div>
      </section>

      {/* Score Progression Chart + Exam Summary */}
      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <TrendingUp className="h-5 w-5 text-sky-800" />
                <span>Biểu đồ tiến độ điểm số theo thời gian</span>
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Theo dõi tỷ lệ trả lời đúng (%) qua từng lượt thi thử trực tuyến (đường nét đứt là
                ngưỡng đạt 75%).
              </p>
            </div>
            {metrics.totalExams > 0 && (
              <button
                type="button"
                onClick={onOpenHistory}
                className="text-xs font-semibold text-sky-800 hover:underline whitespace-nowrap shrink-0"
              >
                Xem toàn bộ lịch sử →
              </button>
            )}
          </div>

          {metrics.scoreTrend.length === 0 ? (
            <div className="mt-6 flex min-h-[240px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
              <Award className="h-8 w-8 text-slate-400" />
              <p className="mt-3 text-sm font-semibold text-slate-900">
                Chưa có dữ liệu điểm số để vẽ biểu đồ
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-600">
                Hãy hoàn thành ít nhất một bài thi thử trực tuyến. Hệ thống sẽ ghi nhận điểm số theo
                thời gian và tự động phân loại các chủ đề bạn cần ôn tập thêm.
              </p>
              <button
                type="button"
                onClick={onOpenExamSetup}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Làm bài thi thử đầu tiên</span>
              </button>
            </div>
          ) : (
            <div className="mt-5">
              <div className="overflow-x-auto">
                <svg
                  viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                  role="img"
                  aria-label="Biểu đồ đường thể hiện phần trăm điểm số qua các lượt thi thử"
                  className="h-auto w-full min-w-[480px]"
                >
                  {/* Horizontal Gridlines 0%, 25%, 50%, 75%, 100% */}
                  {[0, 25, 50, 75, 100].map((val) => {
                    const y = PAD_TOP + ((100 - val) / 100) * plotHeight;
                    const isPassThreshold = val === 75;
                    return (
                      <g key={val}>
                        <line
                          x1={PAD_LEFT}
                          y1={y}
                          x2={CHART_WIDTH - PAD_RIGHT}
                          y2={y}
                          stroke={isPassThreshold ? '#059669' : '#E2E8F0'}
                          strokeWidth={isPassThreshold ? 1.5 : 1}
                          strokeDasharray={isPassThreshold ? '5 4' : undefined}
                        />
                        <text
                          x={PAD_LEFT - 10}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-500 font-mono text-[11px]"
                        >
                          {val}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Threshold label */}
                  <text
                    x={PAD_LEFT + 8}
                    y={passLineY - 7}
                    textAnchor="start"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    paintOrder="stroke"
                    className="fill-emerald-700 text-[11px] font-semibold"
                  >
                    Chuẩn đạt 75%
                  </text>

                  {/* Area fill */}
                  {areaPath && <path d={areaPath} fill="#0369A1" fillOpacity="0.08" />}

                  {/* Connecting line */}
                  {chartPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#0C4A6E"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={polylinePath}
                    />
                  )}

                  {/* Data points + X labels */}
                  {chartPoints.map((pt) => {
                    const isSelected = activePoint?.idx === pt.idx;
                    const showXLabel =
                      chartPoints.length <= 8 ||
                      pt.idx === 0 ||
                      pt.idx === chartPoints.length - 1 ||
                      pt.idx % 2 === 0;

                    return (
                      <g key={pt.examId}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 7 : 5}
                          fill={pt.passed ? '#059669' : '#DC2626'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          className="cursor-pointer transition-all"
                          tabIndex={0}
                          role="button"
                          aria-label={`${pt.shortLabel}: ${pt.title}, đạt ${pt.percentage}% (${pt.correctCount}/${pt.totalQuestions})`}
                          onClick={() => setSelectedPointIndex(pt.idx)}
                          onMouseEnter={() => setSelectedPointIndex(pt.idx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedPointIndex(pt.idx);
                            }
                          }}
                        />

                        <text
                          x={pt.x}
                          y={pt.y - 11}
                          textAnchor="middle"
                          className="fill-slate-800 font-mono text-[11px] font-semibold"
                        >
                          {pt.percentage}%
                        </text>

                        {showXLabel && (
                          <text
                            x={pt.x}
                            y={CHART_HEIGHT - 10}
                            textAnchor="middle"
                            className="fill-slate-500 text-[11px]"
                          >
                            {pt.shortLabel}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {activePoint && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
                  <div className="flex flex-wrap items-center gap-2 text-slate-700">
                    <span className="font-mono font-semibold text-slate-900">
                      {activePoint.shortLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-slate-900">{activePoint.title}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activePoint.correctCount}/{activePoint.totalQuestions} câu (
                      {activePoint.percentage}%)
                    </span>
                  </div>
                  {activePoint.passed ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Đạt yêu cầu</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>Chưa đạt</span>
                    </span>
                  )}
                </div>
              )}

              {metrics.scoreTrend.length === 1 && (
                <p className="mt-2.5 text-xs text-slate-500">
                  Hoàn thành thêm lượt thi thử để theo dõi đường xu hướng tiến bộ qua các ngày.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Focus Recommendations */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Chủ đề cần ưu tiên ôn tập</h2>
            <p className="mt-1 text-xs text-slate-500">
              Tự động phân loại từ kết quả các chuyên đề có tỷ lệ đúng dưới 75% trong bài thi thử.
            </p>

            {metrics.totalExams === 0 ? (
              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                Sau khi bạn hoàn thành bài thi thử, các môn có điểm dưới 75% sẽ được liệt kê tại
                đây kèm nút luyện Flashcards và thi lại nhanh.
              </div>
            ) : metrics.weakSubjects.length === 0 ? (
              <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Không có chuyên đề nào dưới chuẩn</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                  Tất cả các môn bạn đã kiểm tra qua bài thi thử đều đạt từ 75% trở lên.
                  {metrics.untestedSubjects.length > 0
                    ? ` Hãy tiếp tục kiểm tra ${metrics.untestedSubjects.length} môn còn lại để phủ kín kiến thức.`
                    : ''}
                </p>
              </div>
            ) : (
              <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {metrics.weakSubjects.slice(0, 3).map((item) => (
                  <div key={item.subject} className="py-3.5 first:pt-3 last:pb-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-xs text-slate-500">Mã {item.code}</p>
                        <h3 className="text-sm font-semibold text-slate-900">{item.nameVi}</h3>
                      </div>
                      <span className="font-mono text-sm font-bold text-red-700 tabular-nums">
                        {item.accuracyPercent}%
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-slate-600 tabular-nums">
                      Đúng {item.correctInExams}/{item.totalAttemptedInExams} câu trong các bài thi
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenFlashcardsForSubject(item.subject)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                      >
                        <Layers className="h-3 w-3 text-sky-800" />
                        <span>Ôn Flashcards</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startSubjectPracticeExam(item)}
                        className="inline-flex items-center gap-1 rounded-md bg-sky-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-800"
                      >
                        <span>Thi lại môn này</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
                {metrics.weakSubjects.length > 3 && (
                  <p className="pt-2.5 text-xs text-slate-500">
                    Cùng {metrics.weakSubjects.length - 3} chuyên đề khác cần ôn thêm trong bảng bên dưới.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() =>
                onOpenFlashcardsForSubject(
                  metrics.weakSubjects[0]?.subject ?? SUBJECTS[0].id
                )
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <BookOpen className="h-3.5 w-3.5 text-sky-800" />
              <span>Mở bộ Flashcards ôn tập</span>
            </button>
          </div>
        </aside>
      </section>

      {/* Full 8-Subject Classification Table */}
      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Phân loại năng lực chi tiết theo 8 chuyên đề
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Tổng hợp toàn bộ câu hỏi đã làm trong các lượt thi thử trực tuyến.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1 text-red-700 font-medium">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Cần ôn thêm (&lt; 75%)</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Đạt yêu cầu (≥ 75%)</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <Clock className="h-3.5 w-3.5" />
              <span>Chưa kiểm tra</span>
            </span>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-2.5 pr-4">Chuyên đề lý thuyết</th>
                <th className="px-4 py-2.5 text-right">Đã thi</th>
                <th className="px-4 py-2.5 text-right">Tỷ lệ đúng</th>
                <th className="px-4 py-2.5">Phân loại</th>
                <th className="py-2.5 pl-4 text-right">Luyện tập</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {metrics.subjectAnalytics.map((item) => (
                <tr key={item.subject} className="hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <span className="mr-2 font-mono text-xs text-slate-500">{item.code}</span>
                    <span className="font-medium text-slate-900">{item.nameVi}</span>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono tabular-nums text-slate-700">
                    {item.totalAttemptedInExams > 0
                      ? `${item.correctInExams}/${item.totalAttemptedInExams}`
                      : '0'}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-slate-900">
                    {item.accuracyPercent !== null ? `${item.accuracyPercent}%` : '—'}
                  </td>
                  <td className="px-4 py-3.5">
                    {item.status === 'needs-review' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>Cần ôn tập thêm</span>
                      </span>
                    )}
                    {item.status === 'borderline' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Đạt mức cơ bản</span>
                      </span>
                    )}
                    {item.status === 'proficient' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Nắm vững</span>
                      </span>
                    )}
                    {item.status === 'untested' && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Chưa thi thử</span>
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenFlashcardsForSubject(item.subject)}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Flashcards
                      </button>
                      <button
                        type="button"
                        onClick={() => startSubjectPracticeExam(item)}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-sky-800 hover:bg-sky-50"
                      >
                        Thi thử
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
