import { AlertTriangle, Clock, Play, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SUBJECTS } from '../data/subjects';
import { AviationQuestion, ExamConfig, ExamMode, LicenseLevel, SubjectId } from '../types/aviation';
import { getMatchingExamPool, PASS_THRESHOLD_PERCENT } from '../utils/examEngine';

interface ExamSetupPageProps {
  questions: AviationQuestion[];
  onStartExam: (config: ExamConfig) => void;
}

export function ExamSetupPage({ questions, onStartExam }: ExamSetupPageProps) {
  const [mode, setMode] = useState<ExamMode>('standard');
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>(
    SUBJECTS.map((s) => s.id)
  );
  const [license, setLicense] = useState<LicenseLevel | 'ALL'>('ALL');
  const [questionCount, setQuestionCount] = useState<number>(40);
  const [durationMinutes, setDurationMinutes] = useState<number>(45);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);

  const handleModeChange = (nextMode: ExamMode) => {
    setMode(nextMode);
    if (nextMode === 'standard') {
      setSelectedSubjects(SUBJECTS.map((s) => s.id));
      setLicense('ALL');
      setQuestionCount(40);
      setDurationMinutes(45);
    } else if (nextMode === 'subject') {
      setSelectedSubjects(['air-law']);
      setLicense('ALL');
      setQuestionCount(8);
      setDurationMinutes(15);
    } else {
      setQuestionCount(20);
      setDurationMinutes(25);
    }
  };

  const toggleSubject = (subjectId: SubjectId) => {
    setSelectedSubjects((prev) =>
      prev.includes(subjectId)
        ? prev.filter((id) => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const matchingPool = useMemo(() => {
    if (selectedSubjects.length === 0) return [];
    return getMatchingExamPool(questions, { subjects: selectedSubjects, license });
  }, [questions, selectedSubjects, license]);

  const effectiveCount = Math.min(questionCount, matchingPool.length);

  const handleLaunch = () => {
    if (effectiveCount === 0) return;
    const title =
      mode === 'standard'
        ? `Đề thi chuẩn sát hạch (${effectiveCount} câu)`
        : mode === 'subject' && selectedSubjects.length === 1
          ? `Thi chuyên đề: ${SUBJECTS.find((s) => s.id === selectedSubjects[0])?.nameVi ?? ''}`
          : `Đề thi tùy chỉnh (${effectiveCount} câu)`;

    onStartExam({
      title,
      mode,
      subjects: selectedSubjects,
      license,
      questionCount: effectiveCount,
      durationMinutes,
      shuffleQuestions,
      shuffleOptions,
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Thiết lập phòng thi thử trực tuyến
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Cấu hình chế độ thi chuẩn sát hạch hoặc lựa chọn chuyên đề, hạng bằng và thời gian làm bài.
        </p>
      </div>

      {/* Mode Selector Tabs */}
      <div
        role="tablist"
        aria-label="Chế độ thi thử"
        className="mt-6 inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'standard'}
          onClick={() => handleModeChange('standard')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            mode === 'standard'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Đề chuẩn sát hạch (40 câu)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'subject'}
          onClick={() => handleModeChange('subject')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            mode === 'subject'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Thi theo chuyên đề
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'custom'}
          onClick={() => handleModeChange('custom')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
            mode === 'custom'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Cấu hình tùy chỉnh
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Configuration Column */}
        <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8">
          {/* Subject Selection */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-slate-900">
                1. Chọn chuyên đề thi ({selectedSubjects.length}/8 môn)
              </h2>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSelectedSubjects(SUBJECTS.map((s) => s.id))}
                  className="text-sky-800 hover:underline whitespace-nowrap shrink-0"
                >
                  Chọn tất cả
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSubjects([])}
                  className="text-slate-500 hover:text-slate-800 hover:underline whitespace-nowrap shrink-0"
                >
                  Bỏ chọn hết
                </button>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SUBJECTS.map((s) => {
                const checked = selectedSubjects.includes(s.id);
                const countInSubject = questions.filter(
                  (q) => q.subject === s.id && (license === 'ALL' || q.license === license)
                ).length;

                return (
                  <label
                    key={s.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                      checked
                        ? 'border-sky-600 bg-sky-50/40'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSubject(s.id)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-900 focus:ring-sky-700"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-slate-900">
                        {s.code} · {s.nameVi}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                        {countInSubject} câu khả dụng · {s.icaoAnnex}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* License, Count, Duration */}
          <div className="grid grid-cols-1 gap-5 border-t border-slate-100 pt-6 sm:grid-cols-3">
            <div>
              <label htmlFor="setup-license" className="block text-sm font-semibold text-slate-900">
                2. Hạng bằng sát hạch
              </label>
              <select
                id="setup-license"
                value={license}
                onChange={(e) => setLicense(e.target.value as LicenseLevel | 'ALL')}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              >
                <option value="ALL">Tổng hợp (PPL + CPL + ATPL + CFI)</option>
                <option value="PPL">PPL — Phi công Tư nhân</option>
                <option value="CPL">CPL — Phi công Thương mại</option>
                <option value="ATPL">ATPL — Phi công Vận tải HK</option>
                <option value="CFI">CFI — Giáo viên Hướng dẫn bay</option>
              </select>
            </div>

            <div>
              <label htmlFor="setup-count" className="block text-sm font-semibold text-slate-900">
                3. Số lượng câu hỏi
              </label>
              <select
                id="setup-count"
                value={questionCount}
                onChange={(e) => {
                  const nextCount = Number(e.target.value);
                  setQuestionCount(nextCount);
                  const suggestedDuration: Record<number, number> = {
                    10: 15,
                    15: 20,
                    20: 25,
                    30: 35,
                    40: 45,
                    112: 105,
                  };
                  if (suggestedDuration[nextCount]) {
                    setDurationMinutes(suggestedDuration[nextCount]);
                  }
                }}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              >
                <option value={10}>10 câu hỏi</option>
                <option value={15}>15 câu hỏi</option>
                <option value={20}>20 câu hỏi</option>
                <option value={30}>30 câu hỏi</option>
                <option value={40}>40 câu hỏi (Chuẩn)</option>
                <option value={112}>Tối đa theo bộ lọc (tới {questions.length} câu)</option>
              </select>
            </div>

            <div>
              <label htmlFor="setup-duration" className="block text-sm font-semibold text-slate-900">
                4. Thời gian làm bài
              </label>
              <select
                id="setup-duration"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-700/20"
              >
                <option value={10}>10 phút</option>
                <option value={15}>15 phút</option>
                <option value={20}>20 phút</option>
                <option value={30}>30 phút</option>
                <option value={45}>45 phút (Chuẩn)</option>
                <option value={60}>60 phút</option>
              </select>
            </div>
          </div>

          {/* Shuffle Settings */}
          <div className="flex flex-wrap items-center gap-6 border-t border-slate-100 pt-5">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => setShuffleQuestions(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-900 focus:ring-sky-700"
              />
              <span>Xáo trộn thứ tự câu hỏi</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-900 focus:ring-sky-700"
              />
              <span>Xáo trộn thứ tự đáp án A/B/C/D</span>
            </label>
          </div>
        </section>

        {/* Right Summary & Launch Panel */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <SlidersHorizontal className="h-4 w-4 text-sky-800" />
              <span>Tóm tắt đề thi</span>
            </div>

            <dl className="mt-5 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Chuyên đề đã chọn</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {selectedSubjects.length} / 8 môn
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Hạng bằng</dt>
                <dd className="font-semibold text-slate-900">
                  {license === 'ALL' ? 'Tổng hợp' : license}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Kho câu hỏi phù hợp</dt>
                <dd className="font-semibold text-slate-900 tabular-nums">
                  {matchingPool.length} câu
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Số câu trong đề</dt>
                <dd className="font-semibold text-sky-900 tabular-nums">
                  {effectiveCount} câu
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Thời gian quy định</dt>
                <dd className="inline-flex items-center gap-1.5 font-semibold text-slate-900 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-slate-500" />
                  <span>{durationMinutes} phút</span>
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-slate-600">Điểm đạt tối thiểu</dt>
                <dd className="font-semibold text-emerald-700 tabular-nums">
                  {PASS_THRESHOLD_PERCENT}%
                </dd>
              </div>
            </dl>

            {effectiveCount === 0 && (
              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  Chưa có câu hỏi nào khớp với lựa chọn hiện tại. Vui lòng chọn ít nhất một chuyên đề
                  hoặc đổi hạng bằng.
                </span>
              </div>
            )}
          </div>

          <div className="mt-6">
            <button
              type="button"
              disabled={effectiveCount === 0}
              onClick={handleLaunch}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <Play className="h-4 w-4" />
              <span>Vào phòng thi ngay</span>
            </button>
            <p className="mt-2.5 text-center text-xs text-slate-500">
              Hệ thống tự động nộp bài và chấm điểm khi hết giờ.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
