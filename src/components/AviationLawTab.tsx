import {
  BookOpen,
  Compass,
  Layers,
  Play,
  RotateCcw,
  Scale,
  Search,
  Video,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { AVIATION_LAW_MODULES } from '../data/aviationLaw';
import { AviationLawCategory, ExamConfig, SubjectId } from '../types/aviation';
import {
  AirspaceClass,
  filterAviationLawModules,
  getAirspaceRules,
  RIGHT_OF_WAY_RULES,
  RightOfWayScenarioId,
} from '../utils/aviationLawEngine';

interface AviationLawTabProps {
  airLawQuestionCount: number;
  onJumpToSubjectQuestions: (subject: SubjectId) => void;
  onOpenFlashcardsForSubject?: (subject: SubjectId) => void;
  onOpenVideosWithScenario?: (scenarioId?: string) => void;
  onStartAirLawExam?: (config: ExamConfig) => void;
}

const LAW_CATEGORIES: (AviationLawCategory | 'ALL')[] = [
  'ALL',
  'Công ước Quốc tế & Chủ quyền',
  'Luật HKDD Việt Nam & CAAV',
  'Quy tắc Bay & Vùng trời',
  'An ninh, Khai thác & Trách nhiệm',
];

const AIRSPACE_CLASSES: AirspaceClass[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export function AviationLawTab({
  airLawQuestionCount,
  onJumpToSubjectQuestions,
  onOpenFlashcardsForSubject,
  onOpenVideosWithScenario,
  onStartAirLawExam,
}: AviationLawTabProps) {
  const [category, setCategory] = useState<AviationLawCategory | 'ALL'>('ALL');
  const [search, setSearch] = useState('');

  // Interactive Aviation Law Reference Lab state
  const [lookupMode, setLookupMode] = useState<'airspace' | 'right-of-way'>('airspace');
  const [airspaceClass, setAirspaceClass] = useState<AirspaceClass>('C');
  const [aboveFl100, setAboveFl100] = useState<boolean>(false);
  const [rightOfWayId, setRightOfWayId] = useState<RightOfWayScenarioId>('head-on');

  const airspaceRules = useMemo(
    () => getAirspaceRules(airspaceClass, aboveFl100),
    [airspaceClass, aboveFl100]
  );

  const activeRightOfWay = useMemo(
    () => RIGHT_OF_WAY_RULES.find((r) => r.id === rightOfWayId) ?? RIGHT_OF_WAY_RULES[0],
    [rightOfWayId]
  );

  const filteredModules = useMemo(
    () => filterAviationLawModules(AVIATION_LAW_MODULES, category, search),
    [category, search]
  );

  return (
    <div className="mt-6 space-y-6">
      {/* Interactive Aviation Law Lookup Lab */}
      <section
        aria-label="Bảng tra cứu quy tắc pháp luật hàng không"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <Scale className="h-3.5 w-3.5" />
              <span>Tra cứu nhanh Quy chuẩn Pháp lý Buồng lái (ICAO Annex 2 & Annex 11)</span>
            </p>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {lookupMode === 'airspace'
                ? 'Phân loại Vùng trời ATS (A–G) & Tiêu chuẩn Khí tượng VMC'
                : 'Quy tắc Nhường đường & Tránh va chạm trên không (Annex 2)'}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Chọn chế độ tra cứu pháp luật"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => setLookupMode('airspace')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                lookupMode === 'airspace'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Vùng trời A–G
            </button>
            <button
              type="button"
              onClick={() => setLookupMode('right-of-way')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                lookupMode === 'right-of-way'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quy tắc nhường đường
            </button>
          </div>
        </div>

        {lookupMode === 'airspace' ? (
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Hạng vùng trời:</span>
                <div
                  role="group"
                  aria-label="Chọn hạng vùng trời từ A đến G"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
                >
                  {AIRSPACE_CLASSES.map((cls) => {
                    const active = airspaceClass === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setAirspaceClass(cls)}
                        className={`rounded-md px-3 py-1 font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'bg-sky-900 text-white'
                            : 'text-slate-700 hover:bg-white hover:text-slate-900'
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Mực độ cao:</span>
                <div
                  role="group"
                  aria-label="Chọn dải độ cao dưới hoặc trên FL100"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                >
                  <button
                    type="button"
                    onClick={() => setAboveFl100(false)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                      !aboveFl100
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    ≤ 10.000 ft MSL
                  </button>
                  <button
                    type="button"
                    onClick={() => setAboveFl100(true)}
                    className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                      aboveFl100
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    &gt; 10.000 ft (FL100+)
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs font-semibold text-slate-700">
              Lớp {airspaceRules.airspaceClass} · {airspaceRules.classificationLabel}
            </p>

            <dl className="mt-3 grid grid-cols-1 divide-y divide-slate-200 rounded-xl bg-slate-50 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-3">
              <div className="p-4">
                <dt className="text-xs font-medium text-slate-500">Quy tắc bay cho phép</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {airspaceRules.flightRulesAllowed}
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-xs font-medium text-slate-500">Huấn lệnh ATC</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {airspaceRules.atcClearanceRequired}
                </dd>
              </div>
              <div className="p-4">
                <dt className="text-xs font-medium text-slate-500">Dịch vụ phân cách</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900">
                  {airspaceRules.separationProvided}
                </dd>
              </div>
              <div className="border-t border-slate-200 p-4">
                <dt className="text-xs font-medium text-slate-500">Giới hạn tốc độ & Vô tuyến</dt>
                <dd className="mt-1 text-xs leading-relaxed text-slate-800">
                  <strong className="block text-sm text-slate-900">{airspaceRules.speedLimitKt}</strong>
                  {airspaceRules.radioRequirement}
                </dd>
              </div>
              <div className="border-t border-slate-200 p-4 sm:col-span-1 lg:col-span-2">
                <dt className="text-xs font-medium text-slate-500">
                  Chuẩn khí tượng VMC tối thiểu (Tầm nhìn & Khoảng cách mây)
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  Tầm nhìn: {airspaceRules.vfrVisibilityMin} · Mây: {airspaceRules.vfrCloudClearance}
                </dd>
              </div>
            </dl>
          </div>
        ) : (
          <div className="mt-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {RIGHT_OF_WAY_RULES.map((rule) => {
                const active = rightOfWayId === rule.id;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setRightOfWayId(rule.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-sky-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {rule.titleVi.split(' (')[0]}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-sky-900">{activeRightOfWay.legalBasis}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span>{activeRightOfWay.titleVi}</span>
              </p>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Quyền ưu tiên pháp lý
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-900">
                    {activeRightOfWay.priorityRuleVi}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide text-slate-700 uppercase">
                    Thao tác bắt buộc của phi công
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800">
                    {activeRightOfWay.pilotActionVi}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Filter Toolbar */}
      <section
        aria-label="Lọc chuyên đề pháp luật hàng không"
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {LAW_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-sky-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat === 'ALL' ? `Tất cả (${AVIATION_LAW_MODULES.length})` : cat}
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
            placeholder="Tìm Chicago, VARs, CAAV, Annex..."
            aria-label="Tìm kiếm lý thuyết pháp luật hàng không"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20 sm:w-72"
          />
        </div>
      </section>

      {/* Law Modules List */}
      {filteredModules.length === 0 ? (
        <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Compass className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-base font-semibold text-slate-900">
            Không tìm thấy nội dung pháp luật hàng không phù hợp
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('ALL');
              setSearch('');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Hiển thị tất cả học phần luật</span>
          </button>
        </section>
      ) : (
        <section aria-label="Danh sách lý thuyết pháp luật hàng không dân dụng" className="space-y-5">
          {filteredModules.map((mod) => (
            <article
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              {/* Unboxed Metadata Line */}
              <p className="text-xs font-medium text-slate-500">
                <span className="font-mono font-semibold text-sky-900">{mod.code}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span>{mod.category}</span>
                <span className="mx-1.5 text-slate-300">·</span>
                <span className="text-slate-700">{mod.legalSource}</span>
              </p>

              <h2 className="mt-2 text-lg font-bold text-slate-900">{mod.titleVi}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{mod.summaryVi}</p>

              <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                    Quy định pháp lý trọng tâm
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                    {mod.keyProvisionsVi.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                    Tuân thủ thực hành đối với Phi công & Khai thác
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                    {mod.pilotComplianceVi.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-sky-800 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-700">
                    <span className="font-semibold text-amber-800">Lưu ý pháp lý: </span>
                    {mod.legalNoteVi}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">
                  Câu hỏi liên kết:{' '}
                  <span className="font-mono text-slate-700">{mod.linkedQuestionIds.join(', ')}</span>
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToSubjectQuestions(mod.relatedSubject)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-100"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-sky-800" />
                    <span>Ôn câu hỏi Luật HK ({airLawQuestionCount} câu)</span>
                  </button>

                  {onOpenFlashcardsForSubject && (
                    <button
                      type="button"
                      onClick={() => onOpenFlashcardsForSubject(mod.relatedSubject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                    >
                      <Layers className="h-3.5 w-3.5 text-sky-800" />
                      <span>Flashcards</span>
                    </button>
                  )}

                  {onStartAirLawExam && (
                    <button
                      type="button"
                      onClick={() =>
                        onStartAirLawExam({
                          title: 'Thi chuyên đề: Luật Hàng không & Quy tắc bay',
                          mode: 'subject',
                          subjects: ['air-law'],
                          license: 'ALL',
                          questionCount: airLawQuestionCount,
                          durationMinutes: 20,
                          shuffleQuestions: true,
                          shuffleOptions: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-900 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-800"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>Thi thử Luật HK</span>
                    </button>
                  )}

                  {onOpenVideosWithScenario && mod.relatedVideoId && (
                    <button
                      type="button"
                      onClick={() => onOpenVideosWithScenario(mod.relatedVideoId)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                    >
                      <Video className="h-3.5 w-3.5 text-sky-800" />
                      <span>Tình huống buồng lái</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
