import {
  AlertTriangle,
  BookOpen,
  Captions,
  CheckCircle2,
  ChevronRight,
  Compass,
  ExternalLink,
  GraduationCap,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { SUBJECT_MAP } from '../data/subjects';
import {
  AviationQuestion,
  CockpitScenarioCategory,
  CockpitVideoScenario,
  ExamConfig,
  LicenseLevel,
  SubjectId,
} from '../types/aviation';
import { playCockpitCue } from '../utils/cockpitAudio';
import {
  clampTime,
  filterCockpitScenarios,
  formatVideoTime,
  getActiveChapter,
  interpolateTelemetry,
} from '../utils/cockpitVideoEngine';
import { CockpitCanvasStage } from './CockpitCanvasStage';

interface CockpitVideosPageProps {
  questions: AviationQuestion[];
  initialScenarioId?: string;
  watchedVideoIds: string[];
  onMarkWatched: (videoId: string) => void;
  onToggleWatched: (videoId: string) => void;
  onOpenFlashcardsForSubject: (subject: SubjectId) => void;
  onStartRelatedExam: (config: ExamConfig) => void;
  onOpenCurriculum?: () => void;
}

const CATEGORIES: (CockpitScenarioCategory | 'ALL')[] = [
  'ALL',
  'Khẩn nguy động cơ',
  'Cất & Hạ cánh',
  'Thời tiết & Khí động',
  'Dẫn đường & Áp suất',
];

const SPEEDS = [0.75, 1, 1.25, 1.5];

export function CockpitVideosPage({
  questions,
  initialScenarioId,
  watchedVideoIds,
  onMarkWatched,
  onToggleWatched,
  onOpenFlashcardsForSubject,
  onStartRelatedExam,
  onOpenCurriculum,
}: CockpitVideosPageProps) {
  const [category, setCategory] = useState<CockpitScenarioCategory | 'ALL'>('ALL');
  const [license, setLicense] = useState<LicenseLevel | 'ALL'>('ALL');
  const [searchText, setSearchText] = useState('');

  const filteredScenarios = useMemo(
    () => filterCockpitScenarios(COCKPIT_VIDEO_SCENARIOS, category, license, searchText),
    [category, license, searchText]
  );

  const [selectedId, setSelectedId] = useState<string>(
    initialScenarioId || COCKPIT_VIDEO_SCENARIOS[0].id
  );

  const activeScenario: CockpitVideoScenario = useMemo(() => {
    const found = filteredScenarios.find((s) => s.id === selectedId);
    if (found) return found;
    return filteredScenarios[0] ?? COCKPIT_VIDEO_SCENARIOS[0];
  }, [filteredScenarios, selectedId]);

  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const lastAlertLevelRef = useRef<'nominal' | 'caution' | 'warning'>('nominal');
  const lastChapterIdRef = useRef<string>('');

  // Reset playback state when scenario changes
  const handleSelectScenario = (scenarioId: string, autoPlay = false) => {
    setSelectedId(scenarioId);
    setCurrentTime(0);
    setIsPlaying(autoPlay);
    lastAlertLevelRef.current = 'nominal';
    lastChapterIdRef.current = '';
  };

  // Animation loop only while playing
  useEffect(() => {
    if (!isPlaying) return;

    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      setCurrentTime((prev) => {
        const next = prev + dt * playbackSpeed;
        if (next >= activeScenario.durationSeconds) {
          setIsPlaying(false);
          onMarkWatched(activeScenario.id);
          return activeScenario.durationSeconds;
        }
        return next;
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, playbackSpeed, activeScenario.durationSeconds, activeScenario.id, onMarkWatched]);

  const { chapter: activeChapter, index: activeChapterIndex } = useMemo(
    () => getActiveChapter(activeScenario.chapters, currentTime),
    [activeScenario.chapters, currentTime]
  );

  const currentTelemetry = useMemo(
    () => interpolateTelemetry(activeScenario.keyframes, currentTime),
    [activeScenario.keyframes, currentTime]
  );

  // Play optional cockpit audio cues on transitions during active playback
  useEffect(() => {
    if (!isPlaying || !soundEnabled) return;

    if (currentTelemetry.alertLevel !== lastAlertLevelRef.current) {
      if (currentTelemetry.alertLevel === 'warning' || currentTelemetry.alertLevel === 'caution') {
        playCockpitCue(currentTelemetry.alertLevel);
      }
      lastAlertLevelRef.current = currentTelemetry.alertLevel;
    }

    if (activeChapter && activeChapter.id !== lastChapterIdRef.current) {
      if (lastChapterIdRef.current !== '') {
        playCockpitCue('nominal');
      }
      lastChapterIdRef.current = activeChapter.id;
    }
  }, [isPlaying, soundEnabled, currentTelemetry.alertLevel, activeChapter]);

  const relatedQuestions = useMemo(
    () => questions.filter((q) => activeScenario.relatedQuestionIds.includes(q.id)),
    [questions, activeScenario.relatedQuestionIds]
  );

  const handleTogglePlay = () => {
    if (currentTime >= activeScenario.durationSeconds) {
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (targetSeconds: number, autoStart = false) => {
    const clamped = clampTime(targetSeconds, activeScenario.durationSeconds);
    setCurrentTime(clamped);
    if (clamped >= activeScenario.durationSeconds) {
      onMarkWatched(activeScenario.id);
    }
    if (autoStart) {
      setIsPlaying(true);
    }
  };

  const handleStartRelatedQuiz = () => {
    const subjectInfo = SUBJECT_MAP[activeScenario.subject];
    const subjectPool = questions.filter((q) => q.subject === activeScenario.subject);
    onStartRelatedExam({
      title: `Kiểm tra chuyên đề: ${subjectInfo.nameVi}`,
      mode: 'subject',
      subjects: [activeScenario.subject],
      license: 'ALL',
      questionCount: subjectPool.length,
      durationMinutes: 15,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  const isWatched = watchedVideoIds.includes(activeScenario.id);
  const subjectInfo = SUBJECT_MAP[activeScenario.subject];
  const progressPercent =
    activeScenario.durationSeconds > 0
      ? Math.round((currentTime / activeScenario.durationSeconds) * 100)
      : 0;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Video hướng dẫn tình huống trong buồng lái
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Quan sát diễn biến đồng hồ bay PFD, khẩu lệnh tổ bay và quy trình xử lý chuẩn SOP theo từng giai đoạn.
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs font-medium text-slate-500">Tiến độ hoàn thành</p>
          <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 tabular-nums">
            {watchedVideoIds.length} / {COCKPIT_VIDEO_SCENARIOS.length}{' '}
            <span className="font-sans text-xs font-medium text-slate-500">tình huống</span>
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <section
        aria-label="Lọc tình huống buồng lái"
        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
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
                {cat === 'ALL' ? 'Tất cả chuyên đề' : cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="video-license-filter">
            Lọc theo hạng bằng
          </label>
          <select
            id="video-license-filter"
            value={license}
            onChange={(e) => setLicense(e.target.value as LicenseLevel | 'ALL')}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 focus-visible:outline-2 focus-visible:outline-sky-700"
          >
            <option value="ALL">Mọi hạng bằng</option>
            <option value="PPL">Hạng PPL</option>
            <option value="CPL">Hạng CPL</option>
            <option value="ATPL">Hạng ATPL</option>
            <option value="CFI">Hạng CFI</option>
          </select>

          <div className="relative w-full sm:w-auto">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm tình huống (EFATO, RTO...)"
              aria-label="Tìm tình huống buồng lái"
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-sky-700 sm:w-52"
            />
          </div>
        </div>
      </section>

      {filteredScenarios.length === 0 ? (
        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Compass className="mx-auto h-9 w-9 text-slate-400" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            Không tìm thấy video tình huống phù hợp
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Hãy đặt lại bộ lọc chuyên đề hoặc từ khóa tìm kiếm để xem toàn bộ thư viện mô phỏng.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('ALL');
              setLicense('ALL');
              setSearchText('');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Hiển thị tất cả tình huống</span>
          </button>
        </section>
      ) : (
        <section className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Stage: Video Player + Transport + Active Step Checklist */}
          <div className="space-y-6 lg:col-span-8">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
              {/* Video Canvas */}
              <CockpitCanvasStage
                scenario={activeScenario}
                currentTime={currentTime}
                isPlaying={isPlaying}
              />

              {/* Caption / Narration Bar (below canvas so instruments are never occluded on mobile) */}
              {showSubtitles && activeChapter && (
                <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 sm:px-5">
                  <p className="text-[11px] font-semibold text-sky-300">
                    {activeChapter.title}
                    {activeChapter.radioCallout ? ` · ${activeChapter.radioCallout}` : ''}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed font-medium text-slate-100 sm:text-sm">
                    {activeChapter.narrationVi}
                  </p>
                </div>
              )}

              {/* Custom Video Transport Controls */}
              <div className="border-t border-slate-800 bg-slate-900 px-4 py-3 text-slate-100">
                {/* Timeline Scrubber */}
                <div className="relative flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={activeScenario.durationSeconds}
                    step={0.5}
                    value={currentTime}
                    aria-label="Thanh tua thời gian video hướng dẫn"
                    onChange={(e) => handleSeek(Number(e.target.value), false)}
                    className="h-1.5 w-full cursor-pointer accent-sky-400"
                  />
                </div>

                {/* Chapter quick jump markers */}
                <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {activeScenario.chapters.map((ch, idx) => {
                    const isActiveCh = idx === activeChapterIndex;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => handleSeek(ch.startTime, true)}
                        className={`truncate rounded px-2 py-1 text-left text-[11px] font-medium transition-colors ${
                          isActiveCh
                            ? 'bg-sky-700 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {ch.phaseBadge}
                      </button>
                    );
                  })}
                </div>

                {/* Buttons Bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-500 focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Tạm dừng</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>{currentTime >= activeScenario.durationSeconds ? 'Phát lại' : 'Phát'}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSeek(currentTime - 5, isPlaying)}
                      aria-label="Lùi lại 5 giây"
                      className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:bg-slate-700"
                    >
                      -5s
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setCurrentTime(0);
                        setIsPlaying(false);
                      }}
                      aria-label="Đưa video về đầu"
                      title="Về đầu bài"
                      className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-200 shrink-0 hover:bg-slate-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>

                    <span
                      aria-label={`Thời gian phát ${formatVideoTime(currentTime)} trên ${formatVideoTime(activeScenario.durationSeconds)}, ${progressPercent}%`}
                      className="ml-1 font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap"
                    >
                      {formatVideoTime(currentTime)} / {formatVideoTime(activeScenario.durationSeconds)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <div
                      role="group"
                      aria-label="Tốc độ phát"
                      className="flex items-center rounded-lg border border-slate-700 bg-slate-800 p-0.5"
                    >
                      {SPEEDS.map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`rounded-md px-1.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            playbackSpeed === spd
                              ? 'bg-sky-600 text-white'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowSubtitles((prev) => !prev)}
                      aria-pressed={showSubtitles}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        showSubtitles
                          ? 'border-sky-500 bg-sky-900/60 text-sky-200'
                          : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      <Captions className="h-3.5 w-3.5" />
                      <span>Phụ đề</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setSoundEnabled((prev) => !prev)}
                      aria-pressed={soundEnabled}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        soundEnabled
                          ? 'border-sky-500 bg-sky-900/60 text-sky-200'
                          : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {soundEnabled ? (
                        <Volume2 className="h-3.5 w-3.5" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5" />
                      )}
                      <span>Âm thanh</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Scenario Overview, Current Step Checklist & Linked Theory */}
            <article className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {activeScenario.code} · {activeScenario.category} · Hạng {activeScenario.license} ·{' '}
                    {activeScenario.aircraftType} · {activeScenario.reference}
                  </p>
                  <h2 className="mt-1.5 text-xl font-bold text-slate-900">
                    {activeScenario.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {activeScenario.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleWatched(activeScenario.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isWatched
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isWatched ? 'Đã hoàn thành' : 'Đánh dấu đã xem'}</span>
                </button>
              </div>

              {activeChapter && (
                <div className="mt-5 border-t border-slate-100 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      Hành động buồng lái giai đoạn hiện tại: {activeChapter.title}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {formatVideoTime(activeChapter.startTime)} –{' '}
                      {formatVideoTime(activeChapter.endTime)}
                    </span>
                  </div>

                  {activeChapter.radioCallout && (
                    <p className="mt-2 font-mono text-xs text-sky-900">
                      Khẩu lệnh / ATC: {activeChapter.radioCallout}
                    </p>
                  )}

                  <ul className="mt-3 space-y-2">
                    {activeChapter.checklistActions.map((action, idx) => (
                      <li
                        key={action}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 font-mono text-xs font-semibold text-sky-800 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-900">Điểm ghi nhớ thi sát hạch: </span>
                    {activeChapter.keyTakeaway}
                  </p>
                </div>
              )}

              {/* ICAO eLibrary & YouTube Practice Sources */}
              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Tài liệu giáo trình ICAO & Video tham khảo thực hành
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {activeScenario.icaoSource.docCode} · {activeScenario.icaoSource.title}
                    </p>
                  </div>
                  {onOpenCurriculum && (
                    <button
                      type="button"
                      onClick={onOpenCurriculum}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 whitespace-nowrap shrink-0 hover:underline"
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      <span>Mở giáo trình ICAO eLibrary</span>
                    </button>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={activeScenario.icaoSource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-sky-800" />
                    <span>Tra cứu {activeScenario.icaoSource.docCode} (ICAO eLibrary)</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                  </a>
                  <a
                    href={activeScenario.youtubeRef.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <Play className="h-3.5 w-3.5 shrink-0 text-red-700" />
                    <span>Video thực hành YouTube: {activeScenario.code}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                  </a>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Gợi ý chủ đề YouTube: {activeScenario.youtubeRef.topicTitle}
                </p>
              </div>

              {/* Linked Theory Questions & Practice CTAs */}
              <div className="mt-5 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Liên kết lý thuyết chuyên đề {subjectInfo.code}: {subjectInfo.nameVi}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {relatedQuestions.length} câu hỏi trong ngân hàng gắn trực tiếp với tình huống này.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenFlashcardsForSubject(activeScenario.subject)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:bg-slate-50"
                    >
                      <Layers className="h-3.5 w-3.5 text-sky-800" />
                      <span>Ôn Flashcards môn này</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleStartRelatedQuiz}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-900 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-sky-800"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Thi thử môn {subjectInfo.code}</span>
                    </button>
                  </div>
                </div>

                {relatedQuestions.length > 0 && (
                  <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                    {relatedQuestions.map((q) => (
                      <div key={q.id} className="py-2.5 text-xs">
                        <span className="font-mono font-semibold text-slate-500">{q.id}</span>
                        <span className="mx-1.5 text-slate-300">·</span>
                        <span className="text-slate-700">{q.question}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </div>

          {/* Right Deck: Chapters in Current Video + Full Scenario Playlist */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Chapters List */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-base font-bold text-slate-900">Phân đoạn bài hướng dẫn</h2>
              <p className="mt-1 text-xs text-slate-500">
                Chọn mốc thời gian để tua nhanh tới bước xử lý tương ứng.
              </p>

              <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {activeScenario.chapters.map((ch, idx) => {
                  const isCurrent = idx === activeChapterIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSeek(ch.startTime, true)}
                      className={`flex w-full items-start justify-between gap-3 py-3 text-left transition-colors ${
                        isCurrent ? 'text-sky-900' : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-semibold ${isCurrent ? 'text-sky-800' : 'text-slate-900'}`}>
                          {ch.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{ch.phaseBadge}</p>
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-500 tabular-nums shrink-0">
                        {formatVideoTime(ch.startTime)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scenario Library Playlist */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  Danh sách tình huống ({filteredScenarios.length})
                </h2>
                <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
              </div>

              <div className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {filteredScenarios.map((item) => {
                  const isSelected = item.id === activeScenario.id;
                  const done = watchedVideoIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectScenario(item.id, false)}
                      className={`flex w-full items-start justify-between gap-3 rounded-lg px-2.5 py-3.5 text-left transition-colors ${
                        isSelected ? 'bg-sky-50/80' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-slate-500">
                          {item.code} · {item.license} · {formatVideoTime(item.durationSeconds)}
                          {done ? ' · Đã xem' : ''}
                        </p>
                        <p
                          className={`mt-0.5 text-sm font-semibold ${
                            isSelected ? 'text-sky-900' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                          {item.subtitle}
                        </p>
                      </div>
                      <div className="mt-1 shrink-0 text-slate-400">
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </section>
      )}
    </main>
  );
}
