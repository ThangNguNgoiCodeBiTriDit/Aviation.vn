import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Layers,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PILOT_ETHICS_DILEMMAS, PILOT_ETHICS_PRINCIPLES } from '../data/pilotEthics';
import { SUBJECT_MAP } from '../data/subjects';
import { ExamConfig, PilotEthicsPillar, SubjectId } from '../types/aviation';
import {
  computeEthicsProgress,
  evaluateEthicsDilemma,
  filterPilotEthicsPrinciples,
} from '../utils/pilotEthicsEngine';

interface PilotEthicsTabProps {
  onJumpToSubjectQuestions: (subject: SubjectId) => void;
  onOpenFlashcardsForSubject?: (subject: SubjectId) => void;
  onOpenVideosWithScenario?: (scenarioId?: string) => void;
  onStartEthicsExam?: (config: ExamConfig) => void;
}

const ETHICS_PILLARS: (PilotEthicsPillar | 'ALL')[] = [
  'ALL',
  'An toàn & Trung thực',
  'Kỷ luật & Tự đánh giá',
  'CRM & Trách nhiệm Đồng đội',
  'Trách nhiệm Xã hội & Môi trường',
];

const OPTION_LETTERS = ['A', 'B', 'C'] as const;

export function PilotEthicsTab({
  onJumpToSubjectQuestions,
  onOpenFlashcardsForSubject,
  onOpenVideosWithScenario,
  onStartEthicsExam,
}: PilotEthicsTabProps) {
  const [pillar, setPillar] = useState<PilotEthicsPillar | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  // Interactive Dilemma Simulator state
  const [activeDilemmaId, setActiveDilemmaId] = useState<string>(PILOT_ETHICS_DILEMMAS[0].id);
  const [selections, setSelections] = useState<Record<string, number>>({});

  const activeDilemma = useMemo(
    () => PILOT_ETHICS_DILEMMAS.find((d) => d.id === activeDilemmaId) ?? PILOT_ETHICS_DILEMMAS[0],
    [activeDilemmaId]
  );

  const selectedOptionIdx = selections[activeDilemma.id];
  const evaluation =
    selectedOptionIdx !== undefined
      ? evaluateEthicsDilemma(activeDilemma, selectedOptionIdx)
      : null;

  const progress = useMemo(
    () => computeEthicsProgress(PILOT_ETHICS_DILEMMAS, selections),
    [selections]
  );

  const filteredPrinciples = useMemo(
    () => filterPilotEthicsPrinciples(PILOT_ETHICS_PRINCIPLES, pillar, search),
    [pillar, search]
  );

  return (
    <div className="mt-6 space-y-6">
      {/* Interactive Cockpit Ethical Dilemma Lab */}
      <section
        aria-label="Mô phỏng xử lý tình huống đạo đức nghề phi công"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Thực hành Phán đoán Đạo đức Nghề nghiệp trong Buồng lái (Aeronautical Ethics)</span>
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Mô phỏng Xử lý Tình huống Tiến thoái lưỡng nan (Ethical Dilemmas)
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              Đã xử lý:{' '}
              <strong className="text-slate-900">
                {progress.completedCount}/{progress.totalCount}
              </strong>{' '}
              · Chuẩn mực: <strong className="text-emerald-700">{progress.exemplaryCount}</strong>
            </span>
            {Object.keys(selections).length > 0 && (
              <button
                type="button"
                onClick={() => setSelections({})}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Làm lại</span>
              </button>
            )}
          </div>
        </div>

        {/* Dilemma Selector Buttons */}
        <div
          role="group"
          aria-label="Chọn tình huống đạo đức nghề phi công"
          className="mt-4 flex flex-wrap items-center gap-1.5"
        >
          {PILOT_ETHICS_DILEMMAS.map((d) => {
            const isSelected = d.id === activeDilemma.id;
            const answeredIdx = selections[d.id];
            const answeredCorrect = answeredIdx !== undefined && d.options[answeredIdx]?.isExemplary;

            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveDilemmaId(d.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'bg-sky-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{d.code}</span>
                {answeredIdx !== undefined && (
                  <span className="font-mono text-[11px]">
                    {answeredCorrect ? '✓' : '!'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Dilemma Content */}
        <div className="mt-4 rounded-xl bg-slate-50 p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">
            <span className="font-mono font-semibold text-sky-900">{activeDilemma.code}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span>{activeDilemma.principleRef}</span>
          </p>
          <h3 className="mt-1.5 text-base font-bold text-slate-900">{activeDilemma.titleVi}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{activeDilemma.contextVi}</p>

          <div className="mt-4 grid grid-cols-1 gap-2.5">
            {activeDilemma.options.map((opt, idx) => {
              const isChosen = selectedOptionIdx === idx;
              let btnClass =
                'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
              if (selectedOptionIdx !== undefined) {
                if (opt.isExemplary) {
                  btnClass = 'border-emerald-500 bg-emerald-50/80 text-emerald-950 font-medium';
                } else if (isChosen) {
                  btnClass = 'border-red-400 bg-red-50/80 text-red-950';
                } else {
                  btnClass = 'border-slate-200 bg-white/60 text-slate-500';
                }
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() =>
                    setSelections((prev) => ({
                      ...prev,
                      [activeDilemma.id]: idx,
                    }))
                  }
                  className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${btnClass}`}
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-slate-500">
                      {OPTION_LETTERS[idx]}.
                    </span>
                    <span className="leading-relaxed">{opt.label}</span>
                  </div>

                  {selectedOptionIdx !== undefined && opt.isExemplary && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Chuẩn mực</span>
                    </span>
                  )}
                  {selectedOptionIdx !== undefined && isChosen && !opt.isExemplary && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Rủi ro</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {evaluation && (
            <div className="mt-4 border-t border-slate-200 pt-3.5">
              <p
                className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                  evaluation.isExemplary ? 'text-emerald-800' : 'text-red-800'
                }`}
              >
                {evaluation.isExemplary ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                )}
                <span>{evaluation.verdictLabel}</span>
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{evaluation.feedbackVi}</p>
            </div>
          )}
        </div>
      </section>

      {/* Filter Toolbar */}
      <section
        aria-label="Lọc trụ cột đạo đức nghề phi công"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {ETHICS_PILLARS.map((p) => {
            const active = pillar === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPillar(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-sky-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {p === 'ALL' ? `Tất cả (${PILOT_ETHICS_PRINCIPLES.length})` : p}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-auto">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm Just Culture, IMSAFE, CRM, SOP..."
            aria-label="Tìm kiếm chuẩn mực đạo đức phi công"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20 sm:w-72"
          />
        </div>
      </section>

      {/* Ethics Principles List */}
      {filteredPrinciples.length === 0 ? (
        <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <ShieldCheck className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-base font-semibold text-slate-900">
            Không tìm thấy chuẩn mực đạo đức phù hợp
          </p>
          <button
            type="button"
            onClick={() => {
              setPillar('ALL');
              setSearch('');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Hiển thị tất cả 6 chuẩn mực</span>
          </button>
        </section>
      ) : (
        <section aria-label="Danh sách chuẩn mực đạo đức nghề phi công" className="space-y-5">
          {filteredPrinciples.map((item) => {
            const subj = SUBJECT_MAP[item.relatedSubject];
            return (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-medium text-slate-500">
                  <span className="font-mono font-semibold text-sky-900">{item.code}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{item.pillar}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span className="text-slate-700">{item.standardRef}</span>
                </p>

                <h2 className="mt-2 text-lg font-bold text-slate-900">{item.titleVi}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.summaryVi}</p>

                <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                      Giá trị đạo đức cốt lõi
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                      {item.coreValuesVi.map((val) => (
                        <li key={val} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" />
                          <span>{val}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                      Thực hành hàng ngày trong buồng lái
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                      {item.cockpitPracticeVi.map((prac, idx) => (
                        <li key={prac} className="flex items-start gap-2">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-sky-800 tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{prac}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-red-700">Ranh giới đỏ không được vượt: </span>
                      {item.redLineVi}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    Câu hỏi liên kết:{' '}
                    <span className="font-mono text-slate-700">
                      {item.linkedQuestionIds.join(', ')}
                    </span>
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToSubjectQuestions(item.relatedSubject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-100"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-sky-800" />
                      <span>Ôn câu hỏi {subj.code}</span>
                    </button>

                    {onOpenFlashcardsForSubject && (
                      <button
                        type="button"
                        onClick={() => onOpenFlashcardsForSubject(item.relatedSubject)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                      >
                        <Layers className="h-3.5 w-3.5 text-sky-800" />
                        <span>Flashcards</span>
                      </button>
                    )}

                    {onStartEthicsExam && (
                      <button
                        type="button"
                        onClick={() =>
                          onStartEthicsExam({
                            title: 'Thi chuyên đề: Yếu tố Con người, Đạo đức & Khai thác',
                            mode: 'subject',
                            subjects: ['human-performance', 'operational-procedures', 'air-law'],
                            license: 'ALL',
                            questionCount: 15,
                            durationMinutes: 20,
                            shuffleQuestions: true,
                            shuffleOptions: true,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-900 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-800"
                      >
                        <Play className="h-3.5 w-3.5" />
                        <span>Thi thử CRM & Đạo đức</span>
                      </button>
                    )}

                    {onOpenVideosWithScenario && item.relatedVideoId && (
                      <button
                        type="button"
                        onClick={() => onOpenVideosWithScenario(item.relatedVideoId)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                      >
                        <Video className="h-3.5 w-3.5 text-sky-800" />
                        <span>Mô phỏng buồng lái</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
