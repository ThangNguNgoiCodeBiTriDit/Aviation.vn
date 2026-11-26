import { Atom, BookOpen, Layers, RotateCcw, Search, SlidersHorizontal, Video } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FLIGHT_PHYSICS_TOPICS } from '../data/flightPhysics';
import { SUBJECT_MAP } from '../data/subjects';
import { FlightPhysicsBranch, SubjectId } from '../types/aviation';
import {
  computeDensityAndTas,
  computeDragBreakdown,
  computeTurnPhysics,
} from '../utils/flightPhysicsEngine';

interface FlightPhysicsTabProps {
  onJumpToSubjectQuestions: (subject: SubjectId) => void;
  onOpenFlashcardsForSubject?: (subject: SubjectId) => void;
  onOpenVideosWithScenario?: (scenarioId?: string) => void;
}

const BRANCHES: (FlightPhysicsBranch | 'ALL')[] = [
  'ALL',
  'Khí động học & Lực nâng',
  'Cơ học & Năng lượng',
  'Khí quyển & Khí nén',
];

export function FlightPhysicsTab({
  onJumpToSubjectQuestions,
  onOpenFlashcardsForSubject,
  onOpenVideosWithScenario,
}: FlightPhysicsTabProps) {
  const [branch, setBranch] = useState<FlightPhysicsBranch | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  // Interactive Flight Physics Lab state (baseline trainer: Vs1 = 55 kt, V_MD = 85 kt)
  const [bankDeg, setBankDeg] = useState<number>(45);
  const [densityAltFt, setDensityAltFt] = useState<number>(3000);
  const [iasKt, setIasKt] = useState<number>(95);

  const turnMetrics = useMemo(() => computeTurnPhysics(bankDeg, 55), [bankDeg]);
  const densityMetrics = useMemo(
    () => computeDensityAndTas(iasKt, densityAltFt),
    [iasKt, densityAltFt]
  );
  const dragMetrics = useMemo(() => computeDragBreakdown(iasKt, 85), [iasKt]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FLIGHT_PHYSICS_TOPICS.filter((topic) => {
      if (branch !== 'ALL' && topic.branch !== branch) return false;
      if (!q) return true;
      const text = [
        topic.code,
        topic.titleVi,
        topic.lawOrPrincipleEn,
        topic.formula,
        topic.physicsExplanationVi,
        ...topic.cockpitApplicationVi,
      ]
        .join(' ')
        .toLowerCase();
      return text.includes(q);
    });
  }, [branch, search]);

  const isStallWarning = iasKt <= turnMetrics.stallSpeedKt;

  return (
    <div className="mt-6 space-y-6">
      {/* Interactive Flight Physics Simulator Lab */}
      <section
        aria-label="Phòng thí nghiệm mô phỏng Vật lý Bay"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Thực hành tính toán Vật lý Bay (Tàu bay mẫu: Vs1 = 55 kt · L/D max = 85 kt)</span>
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              Mô phỏng tác động của Góc nghiêng, Độ cao Mật độ & Tốc độ bay
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setBankDeg(45);
              setDensityAltFt(3000);
              setIasKt(95);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Mặc định</span>
          </button>
        </div>

        {/* 3 Sliders */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="phy-bank-slider">Góc nghiêng cánh (Bank φ)</label>
              <span className="font-mono text-sky-900 tabular-nums">{bankDeg}°</span>
            </div>
            <input
              id="phy-bank-slider"
              type="range"
              min={0}
              max={65}
              step={5}
              value={bankDeg}
              onChange={(e) => setBankDeg(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-sky-800"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Ảnh hưởng tới lực hướng tâm và hệ số tải n = 1/cos(φ).
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="phy-da-slider">Độ cao mật độ (Density Alt)</label>
              <span className="font-mono text-sky-900 tabular-nums">
                {densityAltFt.toLocaleString('vi-VN')} ft
              </span>
            </div>
            <input
              id="phy-da-slider"
              type="range"
              min={0}
              max={12000}
              step={500}
              value={densityAltFt}
              onChange={(e) => setDensityAltFt(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-sky-800"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              Không khí loãng (ρ giảm) làm tăng TAS và kéo dài chạy đà.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="phy-ias-slider">Tốc độ chỉ thị (IAS)</label>
              <span className="font-mono text-sky-900 tabular-nums">{iasKt} kt</span>
            </div>
            <input
              id="phy-ias-slider"
              type="range"
              min={60}
              max={160}
              step={5}
              value={iasKt}
              onChange={(e) => setIasKt(Number(e.target.value))}
              className="mt-2 h-1.5 w-full cursor-pointer accent-sky-800"
            />
            <p className="mt-1 text-[11px] text-slate-500">
              So sánh với tốc độ thất tốc trong vòng ngoặt & vùng cản.
            </p>
          </div>
        </div>

        {/* Live Calculated Metrics Strip */}
        <div className="mt-5 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="text-xs font-medium text-slate-500">Hệ số tải (Load Factor)</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {turnMetrics.loadFactorG.toFixed(2)} G
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 tabular-nums">
              Thất tốc mới: <strong className="text-slate-900">{turnMetrics.stallSpeedKt} kt</strong> (+
              {turnMetrics.stallIncreasePercent}%)
            </p>
          </div>

          <div className="p-4">
            <p className="text-xs font-medium text-slate-500">Mật độ ρ & Tốc độ thực</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {densityMetrics.tasKt} kt <span className="text-xs font-medium text-slate-500">TAS</span>
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 tabular-nums">
              ρ/ρ₀ = {densityMetrics.densityRatioPercent}% · Chạy đà ×{densityMetrics.takeoffRunMultiplier}
            </p>
          </div>

          <div className="p-4">
            <p className="text-xs font-medium text-slate-500">Tỷ lệ Lực cản D_i / D_p</p>
            <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums">
              {dragMetrics.inducedSharePercent}% / {dragMetrics.parasiteSharePercent}%
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600">
              {dragMetrics.isBacksideOfPowerCurve
                ? 'Vùng Backside (< 85 kt)'
                : 'Vùng Frontside (≥ 85 kt)'}
            </p>
          </div>

          <div className="p-4">
            <p className="text-xs font-medium text-slate-500">Trạng thái buồng lái</p>
            <p
              className={`mt-1 text-sm font-bold ${
                isStallWarning
                  ? 'text-red-700'
                  : dragMetrics.isBacksideOfPowerCurve || turnMetrics.loadFactorG >= 1.5
                    ? 'text-amber-700'
                    : 'text-emerald-700'
              }`}
            >
              {isStallWarning
                ? 'NGUY CƠ THẤT TỐC GIA TỐC!'
                : dragMetrics.isBacksideOfPowerCurve
                  ? 'Cần tăng lực đẩy giữ cao độ'
                  : turnMetrics.loadFactorG >= 1.5
                    ? 'Tải trọng G cao khi ngoặt'
                    : 'Biên độ khí động ổn định'}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-600 tabular-nums">
              {isStallWarning
                ? `IAS (${iasKt} kt) ≤ Vs_turn (${turnMetrics.stallSpeedKt} kt)`
                : `Biên độ trên Vs_turn: +${iasKt - turnMetrics.stallSpeedKt} kt`}
            </p>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section
        aria-label="Lọc chuyên đề vật lý bay"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {BRANCHES.map((b) => {
            const active = branch === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBranch(b)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-sky-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {b === 'ALL' ? `Tất cả (${FLIGHT_PHYSICS_TOPICS.length})` : b}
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
            placeholder="Tìm Bernoulli, lực cản, G-load, Mach..."
            aria-label="Tìm kiến thức vật lý bay"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20 sm:w-64"
          />
        </div>
      </section>

      {/* Physics Topics Cards */}
      {filteredTopics.length === 0 ? (
        <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Atom className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-base font-semibold text-slate-900">
            Không tìm thấy chuyên đề vật lý bay phù hợp
          </p>
          <button
            type="button"
            onClick={() => {
              setBranch('ALL');
              setSearch('');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Hiển thị tất cả chuyên đề</span>
          </button>
        </section>
      ) : (
        <section aria-label="Danh sách kiến thức vật lý bay thực hành" className="space-y-5">
          {filteredTopics.map((topic) => {
            const subj = SUBJECT_MAP[topic.relatedSubject];
            return (
              <article
                key={topic.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-medium text-slate-500">
                  <span className="font-mono font-semibold text-sky-900">{topic.code}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{topic.branch}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{topic.lawOrPrincipleEn}</span>
                </p>

                <h2 className="mt-2 text-lg font-bold text-slate-900">{topic.titleVi}</h2>

                {/* Formula strip */}
                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <p className="font-mono text-xs font-semibold text-sky-950 whitespace-nowrap sm:text-sm">
                    {topic.formula}
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1 text-xs text-slate-600 sm:grid-cols-2">
                    {topic.variablesVi.map((v) => (
                      <li key={v}>• {v}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                      Bản chất vật lý
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {topic.physicsExplanationVi}
                    </p>
                    <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700">
                      <span className="font-semibold text-amber-800">Lưu ý thực hành: </span>
                      {topic.pilotPitfallVi}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                      Ứng dụng trực tiếp trong buồng lái
                    </h3>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
                      {topic.cockpitApplicationVi.map((item, idx) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-sky-800 tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    Câu hỏi liên kết: <span className="font-mono text-slate-700">{topic.linkedQuestionIds.join(', ')}</span>
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToSubjectQuestions(topic.relatedSubject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-100"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-sky-800" />
                      <span>Ôn câu hỏi {subj.code}</span>
                    </button>

                    {onOpenFlashcardsForSubject && (
                      <button
                        type="button"
                        onClick={() => onOpenFlashcardsForSubject(topic.relatedSubject)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                      >
                        <Layers className="h-3.5 w-3.5 text-sky-800" />
                        <span>Flashcards</span>
                      </button>
                    )}

                    {onOpenVideosWithScenario && topic.relatedVideoId && (
                      <button
                        type="button"
                        onClick={() => onOpenVideosWithScenario(topic.relatedVideoId)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-900 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-800"
                      >
                        <Video className="h-3.5 w-3.5" />
                        <span>Xem mô phỏng buồng lái</span>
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
