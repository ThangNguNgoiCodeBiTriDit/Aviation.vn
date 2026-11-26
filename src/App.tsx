import { useCallback, useEffect, useState } from 'react';
import { CockpitVideosPage } from './components/CockpitVideosPage';
import { DashboardPage } from './components/DashboardPage';
import { ExamResultsPage } from './components/ExamResultsPage';
import { ExamRoomPage } from './components/ExamRoomPage';
import { ExamSetupPage } from './components/ExamSetupPage';
import { FlashcardsPage } from './components/FlashcardsPage';
import { Header } from './components/Header';
import { HistoryPage } from './components/HistoryPage';
import { OverviewPage } from './components/OverviewPage';
import { QuestionBankPage } from './components/QuestionBankPage';
import { AVIATION_QUESTIONS } from './data/questions';
import { SUBJECTS } from './data/subjects';
import { AppRoute, ExamConfig, ExamResult, ExamSession, SubjectId } from './types/aviation';
import { markVideoWatched, toggleVideoWatched } from './utils/cockpitVideoEngine';
import { buildExamSession, gradeExam } from './utils/examEngine';
import {
  markCardMastered,
  resetMasteredForPool,
  unmarkCardMastered,
} from './utils/flashcards';
import {
  loadBookmarkedIds,
  loadExamHistory,
  loadMasteredFlashcardIds,
  loadPracticedMap,
  loadWatchedVideoIds,
  PracticedRecord,
  saveBookmarkedIds,
  saveExamHistory,
  saveMasteredFlashcardIds,
  savePracticedMap,
  saveWatchedVideoIds,
} from './utils/storage';

const HASH_ROUTES: AppRoute[] = [
  'overview',
  'dashboard',
  'flashcards',
  'videos',
  'bank',
  'exam-setup',
  'history',
];

function getInitialRouteFromHash(): AppRoute {
  const raw = window.location.hash.replace(/^#/, '') as AppRoute;
  return HASH_ROUTES.includes(raw) ? raw : 'overview';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => getInitialRouteFromHash());
  const [bankInitialSubject, setBankInitialSubject] = useState<SubjectId | 'ALL'>('ALL');
  const [bankInitialTab, setBankInitialTab] = useState<
    'questions' | 'curriculum' | 'physics' | 'law' | 'ethics'
  >('questions');
  const [videoInitialId, setVideoInitialId] = useState<string | undefined>(undefined);
  const [flashcardInitialSubject, setFlashcardInitialSubject] = useState<SubjectId | 'ALL'>('ALL');
  const [history, setHistory] = useState<ExamResult[]>(() => loadExamHistory());
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => loadBookmarkedIds());
  const [masteredFlashcardIds, setMasteredFlashcardIds] = useState<string[]>(() =>
    loadMasteredFlashcardIds()
  );
  const [watchedVideoIds, setWatchedVideoIds] = useState<string[]>(() =>
    loadWatchedVideoIds()
  );
  const [practicedMap, setPracticedMap] = useState<Record<string, PracticedRecord>>(() =>
    loadPracticedMap()
  );

  const [activeSession, setActiveSession] = useState<ExamSession | null>(null);
  const [activeResult, setActiveResult] = useState<ExamResult | null>(null);

  useEffect(() => {
    if (HASH_ROUTES.includes(route)) {
      const targetHash = `#${route}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRouteFromHash();
      setRoute((current) => (current === 'exam-live' ? current : next));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleStartExam = useCallback((config: ExamConfig) => {
    const session = buildExamSession(AVIATION_QUESTIONS, config);
    if (session.questions.length === 0) return;
    setActiveSession(session);
    setRoute('exam-live');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Support ?autostart=1 to jump directly to a 20-question mock exam
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      handleStartExam({
        title: 'Đề thi thử nhanh (20 câu)',
        mode: 'standard',
        subjects: SUBJECTS.map((s) => s.id),
        license: 'ALL',
        questionCount: 20,
        durationMinutes: 20,
        shuffleQuestions: true,
        shuffleOptions: true,
      });
    }
  }, [handleStartExam]);

  const handleNavigate = (nextRoute: AppRoute) => {
    if (nextRoute === 'bank') {
      setBankInitialSubject('ALL');
      setBankInitialTab('questions');
    }
    if (nextRoute === 'videos') {
      setVideoInitialId(undefined);
    }
    if (nextRoute === 'flashcards') {
      setFlashcardInitialSubject('ALL');
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenBankWithSubject = (subject: SubjectId | 'ALL') => {
    setBankInitialSubject(subject);
    setBankInitialTab('questions');
    setRoute('bank');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenCurriculum = () => {
    setBankInitialSubject('ALL');
    setBankInitialTab('curriculum');
    setRoute('bank');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenPhysics = () => {
    setBankInitialSubject('ALL');
    setBankInitialTab('physics');
    setRoute('bank');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenLaw = () => {
    setBankInitialSubject('ALL');
    setBankInitialTab('law');
    setRoute('bank');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenEthics = () => {
    setBankInitialSubject('ALL');
    setBankInitialTab('ethics');
    setRoute('bank');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenVideosWithScenario = (scenarioId?: string) => {
    setVideoInitialId(scenarioId);
    setRoute('videos');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenFlashcardsWithSubject = (subject: SubjectId | 'ALL') => {
    setFlashcardInitialSubject(subject);
    setRoute('flashcards');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleBookmark = useCallback((questionId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId];
      saveBookmarkedIds(next);
      return next;
    });
  }, []);

  const handleMarkFlashcardMastered = useCallback((questionId: string) => {
    setMasteredFlashcardIds((prev) => {
      const next = markCardMastered(prev, questionId);
      saveMasteredFlashcardIds(next);
      return next;
    });
  }, []);

  const handleUnmarkFlashcardMastered = useCallback((questionId: string) => {
    setMasteredFlashcardIds((prev) => {
      const next = unmarkCardMastered(prev, questionId);
      saveMasteredFlashcardIds(next);
      return next;
    });
  }, []);

  const handleResetMasteredForIds = useCallback((questionIds: string[]) => {
    setMasteredFlashcardIds((prev) => {
      const next = resetMasteredForPool(prev, questionIds);
      saveMasteredFlashcardIds(next);
      return next;
    });
  }, []);

  const handleMarkVideoWatched = useCallback((videoId: string) => {
    setWatchedVideoIds((prev) => {
      const next = markVideoWatched(prev, videoId);
      if (next !== prev) {
        saveWatchedVideoIds(next);
      }
      return next;
    });
  }, []);

  const handleToggleVideoWatched = useCallback((videoId: string) => {
    setWatchedVideoIds((prev) => {
      const next = toggleVideoWatched(prev, videoId);
      saveWatchedVideoIds(next);
      return next;
    });
  }, []);

  const handleRecordPractice = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setPracticedMap((prev) => {
        const next = {
          ...prev,
          [questionId]: { selectedIndex, isCorrect },
        };
        savePracticedMap(next);
        return next;
      });
    },
    []
  );

  const handleUpdateExamAnswer = useCallback((questionIndex: number, optionIndex: number) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionIndex]: optionIndex,
        },
      };
    });
  }, []);

  const handleToggleExamFlag = useCallback((questionIndex: number) => {
    setActiveSession((prev) => {
      if (!prev) return prev;
      const exists = prev.flagged.includes(questionIndex);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((idx) => idx !== questionIndex)
          : [...prev.flagged, questionIndex],
      };
    });
  }, []);

  const handleSubmitExam = useCallback(
    (timeRemainingSeconds: number) => {
      if (!activeSession) return;
      const result = gradeExam(activeSession, timeRemainingSeconds);
      setHistory((prev) => {
        const next = [result, ...prev];
        saveExamHistory(next);
        return next;
      });
      setActiveResult(result);
      setActiveSession(null);
      setRoute('results');
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeSession]
  );

  const handleAbortExam = useCallback(() => {
    setActiveSession(null);
    setRoute('exam-setup');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleDeleteResult = useCallback((resultId: string) => {
    setHistory((prev) => {
      const next = prev.filter((r) => r.id !== resultId);
      saveExamHistory(next);
      return next;
    });
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    saveExamHistory([]);
  }, []);

  if (route === 'exam-live' && activeSession) {
    return (
      <ExamRoomPage
        session={activeSession}
        onUpdateAnswer={handleUpdateExamAnswer}
        onToggleFlag={handleToggleExamFlag}
        onSubmitExam={handleSubmitExam}
        onAbortExam={handleAbortExam}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        currentRoute={route}
        onNavigate={handleNavigate}
        onQuickStartExam={() => handleNavigate('exam-setup')}
      />

      <div className="flex-1">
        {route === 'overview' && (
          <OverviewPage
            questions={AVIATION_QUESTIONS}
            history={history}
            bookmarkedIds={bookmarkedIds}
            practicedMap={practicedMap}
            onStartExam={handleStartExam}
            onOpenBankWithSubject={handleOpenBankWithSubject}
            onOpenCurriculum={handleOpenCurriculum}
            onOpenPhysics={handleOpenPhysics}
            onOpenLaw={handleOpenLaw}
            onOpenEthics={handleOpenEthics}
            onOpenCustomSetup={() => handleNavigate('exam-setup')}
            onOpenVideos={() => handleNavigate('videos')}
          />
        )}

        {route === 'dashboard' && (
          <DashboardPage
            history={history}
            questions={AVIATION_QUESTIONS}
            masteredFlashcardIds={masteredFlashcardIds}
            onStartExam={handleStartExam}
            onOpenExamSetup={() => handleNavigate('exam-setup')}
            onOpenFlashcardsForSubject={(subjectId) => handleOpenFlashcardsWithSubject(subjectId)}
            onOpenHistory={() => handleNavigate('history')}
          />
        )}

        {route === 'flashcards' && (
          <FlashcardsPage
            key={flashcardInitialSubject}
            questions={AVIATION_QUESTIONS}
            initialSubject={flashcardInitialSubject}
            masteredIds={masteredFlashcardIds}
            onMarkMastered={handleMarkFlashcardMastered}
            onUnmarkMastered={handleUnmarkFlashcardMastered}
            onResetMasteredForIds={handleResetMasteredForIds}
          />
        )}

        {route === 'videos' && (
          <CockpitVideosPage
            key={videoInitialId ?? 'default'}
            questions={AVIATION_QUESTIONS}
            initialScenarioId={videoInitialId}
            watchedVideoIds={watchedVideoIds}
            onMarkWatched={handleMarkVideoWatched}
            onToggleWatched={handleToggleVideoWatched}
            onOpenFlashcardsForSubject={(subjectId) => handleOpenFlashcardsWithSubject(subjectId)}
            onStartRelatedExam={handleStartExam}
            onOpenCurriculum={handleOpenCurriculum}
          />
        )}

        {route === 'bank' && (
          <QuestionBankPage
            key={`${bankInitialTab}-${bankInitialSubject}`}
            questions={AVIATION_QUESTIONS}
            initialSubject={bankInitialSubject}
            initialTab={bankInitialTab}
            bookmarkedIds={bookmarkedIds}
            practicedMap={practicedMap}
            onToggleBookmark={handleToggleBookmark}
            onRecordPractice={handleRecordPractice}
            onStartExamFromFilter={handleStartExam}
            onOpenFlashcardsForSubject={(subjectId) => handleOpenFlashcardsWithSubject(subjectId)}
            onOpenVideosWithScenario={handleOpenVideosWithScenario}
          />
        )}

        {route === 'exam-setup' && (
          <ExamSetupPage questions={AVIATION_QUESTIONS} onStartExam={handleStartExam} />
        )}

        {route === 'results' && activeResult && (
          <ExamResultsPage
            result={activeResult}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onRetakeExam={handleStartExam}
            onOpenHistory={() => handleNavigate('history')}
            onOpenOverview={() => handleNavigate('overview')}
          />
        )}

        {route === 'history' && (
          <HistoryPage
            history={history}
            questions={AVIATION_QUESTIONS}
            bookmarkedIds={bookmarkedIds}
            onViewResult={(res) => {
              setActiveResult(res);
              setRoute('results');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onDeleteResult={handleDeleteResult}
            onClearHistory={handleClearHistory}
            onToggleBookmark={handleToggleBookmark}
            onGoToSetup={() => handleNavigate('exam-setup')}
          />
        )}
      </div>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6">
          <p>
            AeroExam VN · Hệ thống ôn luyện và sát hạch lý thuyết hàng không dân dụng tham chiếu
            ICAO Annexes
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="hover:text-slate-800 hover:underline"
            >
              Thống kê
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('flashcards')}
              className="hover:text-slate-800 hover:underline"
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('videos')}
              className="hover:text-slate-800 hover:underline"
            >
              Video buồng lái
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('bank')}
              className="hover:text-slate-800 hover:underline"
            >
              Ngân hàng câu hỏi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('exam-setup')}
              className="hover:text-slate-800 hover:underline"
            >
              Thi thử trực tuyến
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('history')}
              className="hover:text-slate-800 hover:underline"
            >
              Lịch sử thi
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
