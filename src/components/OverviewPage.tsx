import {
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Scale,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import { AVIATION_LAW_MODULES } from '../data/aviationLaw';
import { COCKPIT_VIDEO_SCENARIOS } from '../data/cockpitVideos';
import { FLIGHT_PHYSICS_TOPICS } from '../data/flightPhysics';
import { ICAO_CURRICULUM_MODULES } from '../data/icaoCurriculum';
import { PILOT_ETHICS_PRINCIPLES } from '../data/pilotEthics';
import { SUBJECTS } from '../data/subjects';
import { AviationQuestion, ExamConfig, ExamResult, SubjectId } from '../types/aviation';
import { PracticedRecord } from '../utils/storage';

interface OverviewPageProps {
  questions: AviationQuestion[];
  history: ExamResult[];
  bookmarkedIds: string[];
  practicedMap: Record<string, PracticedRecord>;
  onStartExam: (config: ExamConfig) => void;
  onOpenBankWithSubject: (subject: SubjectId | 'ALL') => void;
  onOpenCurriculum: () => void;
  onOpenPhysics: () => void;
  onOpenLaw: () => void;
  onOpenEthics: () => void;
  onOpenCustomSetup: () => void;
  onOpenVideos: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/aviation_cockpit_chart_1795706232460.jpg';

export function OverviewPage({
  questions,
  history,
  bookmarkedIds,
  practicedMap,
  onStartExam,
  onOpenBankWithSubject,
  onOpenCurriculum,
  onOpenPhysics,
  onOpenLaw,
  onOpenEthics,
  onOpenCustomSetup,
  onOpenVideos,
}: OverviewPageProps) {
  const [imageError, setImageError] = useState(false);

  const passedCount = history.filter((item) => item.passed).length;

  const startPresetStandard = (license: 'ALL' | 'PPL' | 'CPL', count: number, minutes: number, title: string) => {
    onStartExam({
      title,
      mode: 'standard',
      subjects: SUBJECTS.map((s) => s.id),
      license,
      questionCount: count,
      durationMinutes: minutes,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  const startSubjectExam = (subjectId: SubjectId, subjectName: string) => {
    const matching = questions.filter((q) => q.subject === subjectId);
    onStartExam({
      title: `Thi chuyên đề: ${subjectName}`,
      mode: 'subject',
      subjects: [subjectId],
      license: 'ALL',
      questionCount: matching.length,
      durationMinutes: 15,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-sky-800">
              Hệ thống ôn luyện chuẩn ICAO · CAAV · PPL / CPL / ATPL / CFI
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Sát hạch lý thuyết hàng không dân dụng trực tuyến
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Luyện tập chuyên sâu với ngân hàng {questions.length} câu hỏi chuẩn mực thuộc 8 môn thi lý thuyết
              hàng không, giải mã bản tin METAR/TAF thực tế và mô phỏng phòng thi tính giờ sát hạch
              chuẩn đạt 75%.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                startPresetStandard(
                  'ALL',
                  40,
                  45,
                  'Đề thi thử chuẩn sát hạch (40 câu · 8 môn)'
                )
              }
              className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <span>Thi thử chuẩn 40 câu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenBankWithSubject('ALL')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <BookOpen className="h-4 w-4" />
              <span>Ngân hàng câu hỏi</span>
            </button>
            <button
              type="button"
              onClick={onOpenCurriculum}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <GraduationCap className="h-4 w-4 text-sky-800" />
              <span>Giáo trình ICAO ({ICAO_CURRICULUM_MODULES.length})</span>
            </button>
            <button
              type="button"
              onClick={onOpenPhysics}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <Atom className="h-4 w-4 text-sky-800" />
              <span>Vật lý Bay ({FLIGHT_PHYSICS_TOPICS.length})</span>
            </button>
            <button
              type="button"
              onClick={onOpenLaw}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <Scale className="h-4 w-4 text-sky-800" />
              <span>Pháp luật HK ({AVIATION_LAW_MODULES.length})</span>
            </button>
            <button
              type="button"
              onClick={onOpenEthics}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
            >
              <ShieldCheck className="h-4 w-4 text-sky-800" />
              <span>Đạo đức Phi công ({PILOT_ETHICS_PRINCIPLES.length})</span>
            </button>
          </div>
        </div>

        <div className="relative min-h-[240px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 lg:col-span-5">
          {!imageError ? (
            <img
              src={HERO_IMAGE_SRC}
              alt="Buồng lái tàu bay thương mại cùng bản đồ dẫn đường hàng không VFR và thước tính bay E6B"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover lg:h-full"
            />
          ) : (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-sky-950 p-6 text-center text-white">
              <Compass className="h-10 w-10 text-sky-300" />
              <p className="mt-3 text-sm font-semibold">Buồng lái & Dẫn đường Hàng không</p>
              <p className="mt-1 text-xs text-slate-300">Chuẩn mực sát hạch lý thuyết ICAO</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/55 to-transparent p-5 pt-10">
            <p className="text-xs font-medium text-white">
              Mô phỏng sát hạch thực tế · Chấm điểm tự động & giải thích tham chiếu ICAO
            </p>
          </div>
        </div>
      </section>

      {/* Full-width 4-Column KPI Strip */}
      <section
        aria-label="Thống kê ngân hàng và tiến độ ôn luyện"
        className="mt-6 grid grid-cols-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Ngân hàng câu hỏi</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {questions.length} <span className="text-sm font-medium text-slate-500">câu · 8 môn</span>
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Chuẩn đạt sát hạch</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            75% <span className="text-sm font-medium text-slate-500">tối thiểu</span>
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Lượt thi đã hoàn thành</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {history.length}{' '}
            <span className="text-sm font-medium text-slate-500">
              ({passedCount} đạt)
            </span>
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Câu hỏi đã lưu</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            {bookmarkedIds.length}{' '}
            <span className="text-sm font-medium text-slate-500">cần ghi nhớ</span>
          </p>
        </div>
      </section>

      {/* Quick Exam Presets */}
      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Bộ đề thi thử trực tuyến nhanh</h2>
            <p className="mt-1 text-sm text-slate-600">
              Chọn nhanh cấu trúc đề thi chuẩn hoặc tùy biến số lượng câu hỏi theo chuyên đề.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCustomSetup}
            className="text-sm font-semibold text-sky-800 hover:text-sky-900 hover:underline whitespace-nowrap shrink-0"
          >
            Tùy chỉnh cấu hình thi →
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Tổng hợp 8 môn · 40 câu · 45 phút
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                Đề sát hạch tiêu chuẩn
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Cấu trúc mô phỏng kỳ thi lý thuyết tổng hợp với đồng hồ đếm ngược và phân tích điểm
                theo từng chuyên đề ICAO.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startPresetStandard(
                  'ALL',
                  40,
                  45,
                  'Đề sát hạch tiêu chuẩn (40 câu · 8 môn)'
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
            >
              <Clock className="h-4 w-4" />
              <span>Làm đề 40 câu</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Hạng bằng PPL / CPL · 20 câu · 20 phút
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                Kiểm tra nhanh kiến thức nền
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tập trung vào Luật bay, Khí tượng cơ bản, Nguyên lý bay và Khai thác sân bay dành cho
                học viên PPL và CPL.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startPresetStandard(
                  'PPL',
                  20,
                  20,
                  'Kiểm tra nhanh kiến thức nền PPL (20 câu)'
                )
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <CheckCircle2 className="h-4 w-4 text-sky-800" />
              <span>Làm đề PPL (20 câu)</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Hạng bằng CPL / ATPL · 20 câu · 25 phút
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                Chuyên đề Vận tải Thương mại
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Các bài toán tải trọng, giải mã TAF, RVSM, Mach tới hạn và dẫn đường PBN chuẩn mực cho
                kỳ thi ATPL.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  title: 'Đề chuyên đề Vận tải Thương mại (ATPL)',
                  mode: 'custom',
                  subjects: SUBJECTS.map((s) => s.id),
                  license: 'ATPL',
                  questionCount: 20,
                  durationMinutes: 25,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                })
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <Compass className="h-4 w-4 text-sky-800" />
              <span>Làm đề ATPL (20 câu)</span>
            </button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Hạng bằng CFI · 16 câu · 20 phút
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                Giáo viên Hướng dẫn bay (CFI)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Sư phạm hàng không (FOI), phê chuẩn bay đơn, kỹ thuật thị phạm P-Factor, PARE thoát xoáy ốc và quản lý rủi ro PAVE/TEM.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  title: 'Đề sát hạch Giáo viên Hướng dẫn bay (CFI · 16 câu)',
                  mode: 'custom',
                  subjects: SUBJECTS.map((s) => s.id),
                  license: 'CFI',
                  questionCount: 16,
                  durationMinutes: 20,
                  shuffleQuestions: true,
                  shuffleOptions: true,
                })
              }
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <GraduationCap className="h-4 w-4 text-sky-800" />
              <span>Làm đề CFI (16 câu)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Cockpit Tutorial Videos Callout Strip */}
      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-sky-800">
            Mô phỏng đồng hồ bay PFD · Giáo trình ICAO eLibrary & YouTube
          </p>
          <h2 className="mt-1 text-lg font-bold text-slate-900">
            Video hướng dẫn xử lý tình huống buồng lái ({COCKPIT_VIDEO_SCENARIOS.length} kịch bản)
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Thực hành {COCKPIT_VIDEO_SCENARIOS.length} tình huống bay chuẩn mực (EFATO, RTO, Windshear, Gió ngang, Mất áp suất, ILS Go-Around, Phục hồi thất tốc UPRT, Bổ nhào xoắn ốc, TCAS RA, Vòng chờ IFR) kèm tài liệu ICAO eLibrary.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCurriculum}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50"
          >
            <GraduationCap className="h-4 w-4 text-sky-800" />
            <span>Giáo trình ICAO</span>
          </button>
          <button
            type="button"
            onClick={onOpenVideos}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-800"
          >
            <Video className="h-4 w-4" />
            <span>Xem video buồng lái</span>
          </button>
        </div>
      </section>

      {/* 8 Aviation Subjects Grid */}
      <section className="mt-10">
        <div>
          <h2 className="text-xl font-bold text-slate-900">8 Chuyên đề Lý thuyết Hàng không</h2>
          <p className="mt-1 text-sm text-slate-600">
            Ôn tập từng môn trong ngân hàng câu hỏi hoặc vào thẳng bài thi thử riêng cho chuyên đề đó.
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUBJECTS.map((subject) => {
            const subjectQuestions = questions.filter((q) => q.subject === subject.id);
            const practicedInSubject = subjectQuestions.filter((q) => practicedMap[q.id]);
            const correctInSubject = practicedInSubject.filter(
              (q) => practicedMap[q.id]?.isCorrect
            );

            return (
              <div
                key={subject.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                    Mã {subject.code} · {subjectQuestions.length} câu hỏi
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    {subject.nameVi}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{subject.icaoAnnex}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {subject.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3">
                  {practicedInSubject.length > 0 && (
                    <p className="mb-3 text-xs text-slate-600 tabular-nums">
                      Đã luyện: {practicedInSubject.length}/{subjectQuestions.length} · Đúng{' '}
                      {correctInSubject.length}/{practicedInSubject.length}
                    </p>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenBankWithSubject(subject.id)}
                      className="text-xs font-semibold text-sky-800 hover:text-sky-900 hover:underline whitespace-nowrap shrink-0"
                    >
                      Ôn câu hỏi
                    </button>
                    <button
                      type="button"
                      onClick={() => startSubjectExam(subject.id, subject.nameVi)}
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
                    >
                      Thi môn này
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
