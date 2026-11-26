import {
  Atom,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Layers,
  Play,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  Video,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { AVIATION_LAW_MODULES } from '../data/aviationLaw';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { FLIGHT_PHYSICS_TOPICS } from '../data/flightPhysics';
import { ICAO_CURRICULUM_MODULES, ICAO_ELIBRARY_EXPLORE_URL } from '../data/icaoCurriculum';
import { PILOT_ETHICS_PRINCIPLES } from '../data/pilotEthics';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { AviationLawTab } from './AviationLawTab';
import { FlightPhysicsTab } from './FlightPhysicsTab';
import { PilotEthicsTab } from './PilotEthicsTab';
import {
  AviationQuestion,
  DifficultyLevel,
  ExamConfig,
  IcaoCurriculumModule,
  LicenseLevel,
  QuestionFilters,
  SubjectId,
} from '../types/aviation';
import { filterQuestions } from '../utils/examEngine';
import { PracticedRecord } from '../utils/storage';

interface QuestionBankPageProps {
  questions: AviationQuestion[];
  initialSubject?: SubjectId | 'ALL';
  initialTab?: 'questions' | 'curriculum' | 'physics' | 'law' | 'ethics';
  bookmarkedIds: string[];
  practicedMap: Record<string, PracticedRecord>;
  onToggleBookmark: (questionId: string) => void;
  onRecordPractice: (questionId: string, selectedIndex: number, isCorrect: boolean) => void;
  onStartExamFromFilter: (config: ExamConfig) => void;
  onOpenFlashcardsForSubject?: (subject: SubjectId) => void;
  onOpenVideosWithScenario?: (scenarioId?: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const CURRICULUM_CATEGORIES: (IcaoCurriculumModule['category'] | 'ALL')[] = [
  'ALL',
  'ICAO Annex',
  'PANS & Procedures',
  'Training & Safety',
];

export function QuestionBankPage({
  questions,
  initialSubject = 'ALL',
  initialTab = 'questions',
  bookmarkedIds,
  practicedMap,
  onToggleBookmark,
  onRecordPractice,
  onStartExamFromFilter,
  onOpenFlashcardsForSubject,
  onOpenVideosWithScenario,
}: QuestionBankPageProps) {
  const [activeTab, setActiveTab] = useState<
    'questions' | 'curriculum' | 'physics' | 'law' | 'ethics'
  >(initialTab);
  const [curriculumCategory, setCurriculumCategory] = useState<
    IcaoCurriculumModule['category'] | 'ALL'
  >('ALL');
  const [curriculumSearch, setCurriculumSearch] = useState('');

  const [filters, setFilters] = useState<QuestionFilters>({
    search: '',
    subject: initialSubject,
    license: 'ALL',
    difficulty: 'ALL',
    bookmarkedOnly: false,
  });

  // Track local selections in current browse session (falls back to persisted practicedMap)
  const [localSelections, setLocalSelections] = useState<Record<string, number>>({});

  const filteredCurriculum = useMemo(() => {
    const query = curriculumSearch.trim().toLowerCase();
    return ICAO_CURRICULUM_MODULES.filter((mod) => {
      if (curriculumCategory !== 'ALL' && mod.category !== curriculumCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        mod.docCode,
        mod.titleEn,
        mod.titleVi,
        mod.summaryVi,
        SUBJECT_MAP[mod.subject].nameVi,
        ...mod.keyTheoryPoints,
        ...mod.practicalScenarios,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [curriculumCategory, curriculumSearch]);

  const filteredQuestions = useMemo(
    () => filterQuestions(questions, filters, bookmarkedIds),
    [questions, filters, bookmarkedIds]
  );

  const resetFilters = () => {
    setFilters({
      search: '',
      subject: 'ALL',
      license: 'ALL',
      difficulty: 'ALL',
      bookmarkedOnly: false,
    });
  };

  const handleSelectOption = (q: AviationQuestion, optionIdx: number) => {
    setLocalSelections((prev) => ({ ...prev, [q.id]: optionIdx }));
    onRecordPractice(q.id, optionIdx, optionIdx === q.correctIndex);
  };

  const handleStartFilteredExam = () => {
    if (filteredQuestions.length === 0) return;
    const subjects =
      filters.subject === 'ALL'
        ? SUBJECTS.map((s) => s.id)
        : [filters.subject];
    const count = Math.min(filteredQuestions.length, 40);
    onStartExamFromFilter({
      title:
        filters.subject === 'ALL'
          ? `Đề thi theo bộ lọc (${count} câu)`
          : `Thi chuyên đề: ${SUBJECT_MAP[filters.subject].nameVi}`,
      mode: filters.subject === 'ALL' ? 'custom' : 'subject',
      subjects,
      license: filters.license,
      questionCount: count,
      durationMinutes: Math.max(10, Math.round(count * 1.2)),
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  const handleJumpToModuleQuestions = (subject: SubjectId) => {
    setFilters({
      search: '',
      subject,
      license: 'ALL',
      difficulty: 'ALL',
      bookmarkedOnly: false,
    });
    setActiveTab('questions');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const findMatchingVideoScenarioId = (mod: IcaoCurriculumModule): string | undefined => {
    const exactQuestionMatch = COCKPIT_VIDEO_SCENARIOS.find((vid) =>
      vid.relatedQuestionIds.some((qid) => mod.linkedQuestionIds.includes(qid))
    );
    if (exactQuestionMatch) return exactQuestionMatch.id;
    const subjectMatch = COCKPIT_VIDEO_SCENARIOS.find((vid) => vid.subject === mod.subject);
    return subjectMatch?.id;
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {activeTab === 'questions'
              ? 'Ngân hàng câu hỏi lý thuyết hàng không'
              : activeTab === 'curriculum'
                ? 'Giáo trình ICAO eLibrary & Thực hành bay'
                : activeTab === 'physics'
                  ? 'Lý thuyết Vật lý Bay & Thực hành Buồng lái'
                  : activeTab === 'law'
                    ? 'Lý thuyết Pháp luật Hàng không Dân dụng'
                    : 'Đạo đức Nghề nghiệp & Văn hóa An toàn Phi công'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            {activeTab === 'questions'
              ? 'Chọn trực tiếp đáp án để kiểm tra kết quả ngay và xem giải thích tham chiếu tài liệu ICAO.'
              : activeTab === 'curriculum'
                ? 'Tổng hợp lý thuyết trọng tâm từ ICAO eLibrary (Annexes, PANS-OPS, PANS-ATM, UPRT, EBT) gắn liền bài tập và tình huống buồng lái YouTube.'
                : activeTab === 'physics'
                  ? 'Hệ thống công thức vật lý cốt lõi (Bernoulli, lực cản, bảo toàn năng lượng, tải trọng G, khí nén & khí quyển) áp dụng trực tiếp vào kỹ năng lái máy bay.'
                  : activeTab === 'law'
                    ? 'Hệ thống công ước quốc tế (Chicago 1944, Tokyo, Montreal 1999), Luật Hàng không Dân dụng Việt Nam, quy chế VARs/CAAV và quy tắc vùng trời ICAO.'
                    : 'Chuẩn mực đạo đức nghề phi công (Safety Primacy, Just Culture, tự đánh giá sức khỏe IMSAFE, kỷ luật SOP, CRM và trách nhiệm xã hội/môi trường).'}
          </p>
        </div>

        {activeTab === 'questions' && filteredQuestions.length > 0 && (
          <button
            type="button"
            onClick={handleStartFilteredExam}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <Play className="h-4 w-4" />
            <span>
              Thi thử bộ lọc ({Math.min(filteredQuestions.length, 40)} câu)
            </span>
          </button>
        )}

        {activeTab === 'curriculum' && (
          <a
            href={ICAO_ELIBRARY_EXPLORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800"
          >
            <BookOpen className="h-4 w-4" />
            <span>Mở ICAO eLibrary Explore</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {/* Mode Switcher: Question Bank vs ICAO Curriculum */}
      <div
        role="tablist"
        aria-label="Chuyển đổi Ngân hàng câu hỏi và Giáo trình ICAO"
        className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'questions'}
          onClick={() => setActiveTab('questions')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'questions'
              ? 'bg-sky-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Ngân hàng câu hỏi ({questions.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'curriculum'}
          onClick={() => setActiveTab('curriculum')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'curriculum'
              ? 'bg-sky-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Giáo trình ICAO eLibrary ({ICAO_CURRICULUM_MODULES.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'physics'}
          onClick={() => setActiveTab('physics')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'physics'
              ? 'bg-sky-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Atom className="h-3.5 w-3.5" />
          <span>Vật lý Bay thực hành ({FLIGHT_PHYSICS_TOPICS.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'law'}
          onClick={() => setActiveTab('law')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'law'
              ? 'bg-sky-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Scale className="h-3.5 w-3.5" />
          <span>Pháp luật Hàng không ({AVIATION_LAW_MODULES.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'ethics'}
          onClick={() => setActiveTab('ethics')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            activeTab === 'ethics'
              ? 'bg-sky-900 text-white'
              : 'text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Đạo đức Phi công ({PILOT_ETHICS_PRINCIPLES.length})</span>
        </button>
      </div>

      {activeTab === 'ethics' ? (
        <PilotEthicsTab
          onJumpToSubjectQuestions={handleJumpToModuleQuestions}
          onOpenFlashcardsForSubject={onOpenFlashcardsForSubject}
          onOpenVideosWithScenario={onOpenVideosWithScenario}
          onStartEthicsExam={onStartExamFromFilter}
        />
      ) : activeTab === 'law' ? (
        <AviationLawTab
          airLawQuestionCount={questions.filter((q) => q.subject === 'air-law').length}
          onJumpToSubjectQuestions={handleJumpToModuleQuestions}
          onOpenFlashcardsForSubject={onOpenFlashcardsForSubject}
          onOpenVideosWithScenario={onOpenVideosWithScenario}
          onStartAirLawExam={onStartExamFromFilter}
        />
      ) : activeTab === 'physics' ? (
        <FlightPhysicsTab
          onJumpToSubjectQuestions={handleJumpToModuleQuestions}
          onOpenFlashcardsForSubject={onOpenFlashcardsForSubject}
          onOpenVideosWithScenario={onOpenVideosWithScenario}
        />
      ) : activeTab === 'curriculum' ? (
        <div className="mt-6 space-y-6">
          {/* Curriculum Filter Bar */}
          <section
            aria-label="Lọc giáo trình ICAO"
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {CURRICULUM_CATEGORIES.map((cat) => {
                const isSelected = curriculumCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCurriculumCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-sky-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'ALL' ? `Tất cả (${ICAO_CURRICULUM_MODULES.length})` : cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-auto">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={curriculumSearch}
                onChange={(e) => setCurriculumSearch(e.target.value)}
                placeholder="Tìm Annex 1, Doc 8168, UPRT, TEM..."
                aria-label="Tìm kiếm tài liệu giáo trình ICAO"
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20 sm:w-64"
              />
            </div>
          </section>

          {filteredCurriculum.length === 0 ? (
            <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-900">
                Không tìm thấy chuyên đề giáo trình phù hợp
              </p>
              <button
                type="button"
                onClick={() => {
                  setCurriculumCategory('ALL');
                  setCurriculumSearch('');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Hiển thị tất cả tài liệu</span>
              </button>
            </section>
          ) : (
            <section aria-label="Danh sách giáo trình ICAO eLibrary" className="space-y-5">
              {filteredCurriculum.map((mod) => {
                const subj = SUBJECT_MAP[mod.subject];
                const matchedVideoId = findMatchingVideoScenarioId(mod);

                return (
                  <article
                    key={mod.id}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    {/* Unboxed Metadata Line */}
                    <p className="text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-sky-900">{mod.docCode}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span>{mod.titleEn}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span>{mod.category}</span>
                      <span className="mx-1.5 text-slate-300">·</span>
                      <span className="text-slate-700">{subj.nameVi}</span>
                    </p>

                    <h2 className="mt-2 text-lg font-bold text-slate-900">{mod.titleVi}</h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {mod.summaryVi}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                          Lý thuyết trọng tâm theo giáo trình
                        </h3>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                          {mod.keyTheoryPoints.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-700" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold tracking-wide text-slate-800 uppercase">
                          Tình huống thực hành lái máy bay
                        </h3>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
                          {mod.practicalScenarios.map((sc, idx) => (
                            <li key={sc} className="flex items-start gap-2">
                              <span className="mt-0.5 font-mono text-xs font-semibold text-sky-800 tabular-nums">
                                {idx + 1}.
                              </span>
                              <span>{sc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Links & Practice Actions */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={mod.elibraryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-sky-800" />
                          <span>Đọc trên ICAO eLibrary</span>
                          <ExternalLink className="h-3 w-3 text-slate-400" />
                        </a>

                        <a
                          href={mod.youtubeSearchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50"
                        >
                          <Play className="h-3.5 w-3.5 text-red-700" />
                          <span>Video thực hành YouTube</span>
                          <ExternalLink className="h-3 w-3 text-slate-400" />
                        </a>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleJumpToModuleQuestions(mod.subject)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-100"
                        >
                          <span>Ôn câu hỏi {subj.code} ({mod.linkedQuestionIds.length} câu gắn kết)</span>
                        </button>

                        {onOpenFlashcardsForSubject && (
                          <button
                            type="button"
                            onClick={() => onOpenFlashcardsForSubject(mod.subject)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 hover:bg-slate-50"
                          >
                            <Layers className="h-3.5 w-3.5 text-sky-800" />
                            <span>Flashcards</span>
                          </button>
                        )}

                        {onOpenVideosWithScenario && matchedVideoId && (
                          <button
                            type="button"
                            onClick={() => onOpenVideosWithScenario(matchedVideoId)}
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
      ) : (
        <>
          {/* Filter Bar */}
          <section
            aria-label="Bộ lọc ngân hàng câu hỏi"
            className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label htmlFor="bank-search" className="block text-xs font-semibold text-slate-700">
              Tìm kiếm từ khóa, mã câu hỏi hoặc METAR
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="bank-search"
                type="search"
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                placeholder="Ví dụ: METAR, QNH, thất tốc, 7600..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label htmlFor="bank-subject" className="block text-xs font-semibold text-slate-700">
              Chuyên đề (Môn thi)
            </label>
            <select
              id="bank-subject"
              value={filters.subject}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  subject: e.target.value as SubjectId | 'ALL',
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            >
              <option value="ALL">Tất cả 8 chuyên đề ({questions.length} câu)</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} · {s.nameVi}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="bank-difficulty" className="block text-xs font-semibold text-slate-700">
              Mức độ câu hỏi
            </label>
            <select
              id="bank-difficulty"
              value={filters.difficulty}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  difficulty: e.target.value as DifficultyLevel | 'ALL',
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
            >
              <option value="ALL">Tất cả mức độ</option>
              <option value="Cơ bản">Cơ bản</option>
              <option value="Trung bình">Trung bình</option>
              <option value="Nâng cao">Nâng cao</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          {/* Interactive segmented filter for License level */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-slate-600">Hạng bằng:</span>
            <div
              role="group"
              aria-label="Lọc theo hạng bằng lái"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
            >
              {(['ALL', 'PPL', 'CPL', 'ATPL', 'CFI'] as const).map((lvl) => {
                const active = filters.license === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, license: lvl as LicenseLevel | 'ALL' }))
                    }
                    className={`rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl === 'ALL' ? 'Tất cả' : lvl}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setFilters((prev) => ({ ...prev, bookmarkedOnly: !prev.bookmarkedOnly }))
              }
              aria-pressed={filters.bookmarkedOnly}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                filters.bookmarkedOnly
                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Đã lưu ({bookmarkedIds.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums">
            <span>
              Hiển thị <strong className="text-slate-900">{filteredQuestions.length}</strong> /{' '}
              {questions.length} câu hỏi
            </span>
            {(filters.search ||
              filters.subject !== 'ALL' ||
              filters.license !== 'ALL' ||
              filters.difficulty !== 'ALL' ||
              filters.bookmarkedOnly) && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold text-sky-800 hover:underline whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Xóa bộ lọc</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Question List */}
      {filteredQuestions.length === 0 ? (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-slate-900">
            Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Hãy thử bỏ bớt điều kiện lọc hoặc tìm kiếm bằng từ khóa khác.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Đặt lại bộ lọc</span>
          </button>
        </section>
      ) : (
        <section aria-label="Danh sách câu hỏi" className="mt-6 space-y-4">
          {filteredQuestions.map((q) => {
            const subjectInfo = SUBJECT_MAP[q.subject];
            const isBookmarked = bookmarkedIds.includes(q.id);
            const selectedIndex =
              localSelections[q.id] !== undefined
                ? localSelections[q.id]
                : practicedMap[q.id]?.selectedIndex;
            const hasAnswered = selectedIndex !== undefined;

            return (
              <article
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                {/* Unboxed metadata row with typographic separators */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-slate-700">{q.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-sky-800">{subjectInfo.nameVi}</span>
                    <span aria-hidden="true">·</span>
                    <span>Hạng {q.license}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.difficulty}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-pressed={isBookmarked}
                    aria-label={
                      isBookmarked
                        ? `Bỏ lưu câu hỏi ${q.id}`
                        : `Lưu câu hỏi ${q.id} để ôn lại`
                    }
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isBookmarked
                        ? 'bg-amber-50 text-amber-800'
                        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                    }`}
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-600' : ''}`} />
                    <span>{isBookmarked ? 'Đã lưu' : 'Lưu câu'}</span>
                  </button>
                </div>

                <h2 className="mt-3 text-base font-semibold leading-relaxed text-slate-900">
                  {q.question}
                </h2>

                {q.codeSnippet && (
                  <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs leading-relaxed text-slate-800">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  {q.options.map((opt, idx) => {
                    const isSelected = selectedIndex === idx;
                    const isCorrectOption = idx === q.correctIndex;

                    let buttonStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/40';
                    if (hasAnswered) {
                      if (isCorrectOption) {
                        buttonStyle =
                          'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                      } else if (isSelected && !isCorrectOption) {
                        buttonStyle = 'border-red-400 bg-red-50/70 text-red-950';
                      } else {
                        buttonStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectOption(q, idx)}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${buttonStyle}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 font-mono text-xs font-semibold text-slate-500">
                            {OPTION_LETTERS[idx]}.
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                        </div>

                        {hasAnswered && isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Đáp án đúng</span>
                          </span>
                        )}
                        {hasAnswered && isSelected && !isCorrectOption && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 whitespace-nowrap shrink-0">
                            <XCircle className="h-4 w-4" />
                            <span>Bạn chọn</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-800">
                      Giải thích chuyên môn ·{' '}
                      <span className="font-normal text-slate-600">{q.reference}</span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
        </>
      )}
    </main>
  );
}
