import { useState, useEffect, useMemo } from 'react';
import {
  Flame,
  Calendar,
  Zap,
  Cpu,
  BookOpen,
  PenTool,
  FlaskConical,
  CheckSquare,
  Clock,
  PlayCircle,
  Moon,
  Sun,
  Menu,
  X,
  BookmarkCheck,
  GraduationCap,
} from 'lucide-react';
import { LESSONS } from './data/lessons';
import { GuidedConceptViewer } from './components/GuidedConceptViewer';
import { WorkedExamplesPanel } from './components/WorkedExamplesPanel';
import { QuizPanel } from './components/QuizPanel';
import { TimelinePanel } from './components/TimelinePanel';
import { InteractiveLabPanel } from './components/InteractiveLabPanel';
import { MathText } from './components/MathText';

type FilterMode = 'priority' | 'date' | 'basic_elec' | 'electronics';
type StudyTab = 'guided' | 'examples' | 'lab' | 'quiz' | 'timeline';

interface ProgressState {
  masteredSteps: string[];
  quizAnswers: Record<string, number>;
}

const STORAGE_KEY = 'tongce_ee_progress_v1';

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { masteredSteps: [], quizAnswers: {} };
}

export function App() {
  const [filterMode, setFilterMode] = useState<FilterMode>('priority');
  const [selectedId, setSelectedId] = useState<string>(() => {
    const sorted = [...LESSONS].sort((a, b) => a.priorityRank - b.priorityRank);
    return sorted[0]?.id ?? '';
  });
  const [studyTab, setStudyTab] = useState<StudyTab>('guided');
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('tongce_theme') === 'dark';
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState<ProgressState>(loadProgress);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('tongce_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const basicCount = useMemo(() => LESSONS.filter((l) => l.subject === 'basic_elec').length, []);
  const elecCount = useMemo(() => LESSONS.filter((l) => l.subject === 'electronics').length, []);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = LESSONS;
    if (filterMode === 'basic_elec') {
      list = LESSONS.filter((l) => l.subject === 'basic_elec');
    } else if (filterMode === 'electronics') {
      list = LESSONS.filter((l) => l.subject === 'electronics');
    }
    if (q) {
      list = list.filter(
        (l) =>
          l.chapterTag.toLowerCase().includes(q) ||
          l.oneLineSummary.toLowerCase().includes(q) ||
          l.displayDate.toLowerCase().includes(q) ||
          l.keyTakeaways.some((t) => t.toLowerCase().includes(q)) ||
          l.concepts.some((c) => c.title.toLowerCase().includes(q))
      );
    }
    if (filterMode === 'priority') {
      return [...list].sort((a, b) => a.priorityRank - b.priorityRank);
    }
    return [...list].sort((a, b) => a.slug.localeCompare(b.slug));
  }, [filterMode, searchQuery]);

  const currentLesson = useMemo(() => {
    return LESSONS.find((l) => l.id === selectedId) ?? filteredLessons[0] ?? LESSONS[0];
  }, [selectedId, filteredLessons]);

  const totalSteps = useMemo(
    () => LESSONS.reduce((acc, l) => acc + l.concepts.length, 0),
    []
  );
  const masteredCount = progress.masteredSteps.length;
  const overallPct = totalSteps > 0 ? Math.round((masteredCount / totalSteps) * 100) : 0;

  const toggleMastered = (stepId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredSteps.includes(stepId);
      return {
        ...prev,
        masteredSteps: exists
          ? prev.masteredSteps.filter((id) => id !== stepId)
          : [...prev.masteredSteps, stepId],
      };
    });
  };

  const handleSelectQuizAnswer = (qId: string, optionIdx: number) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [qId]: optionIdx },
    }));
  };

  const handleResetQuiz = (lessonId: string) => {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    if (!lesson) return;
    setProgress((prev) => {
      const next = { ...prev.quizAnswers };
      for (const q of lesson.quiz) {
        delete next[q.id];
      }
      return { ...prev, quizAnswers: next };
    });
  };

  const isElec = currentLesson.subject === 'electronics';

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-row">
            <div className="brand-title">
              <div className="brand-icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <div>統測基電 ＆ 電子學</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--text-subtle)' }}>
                  鎰嘉補課指導式互動站
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className="theme-btn"
                title="切換深色／淺色模式"
                onClick={() => setDarkMode((d) => !d)}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              {mobileOpen && (
                <button className="theme-btn" onClick={() => setMobileOpen(false)}>
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          <div className="overall-progress">
            <div className="progress-meta">
              <span>總補課掌握度</span>
              <span>
                {masteredCount} / {totalSteps} 觀念 ({overallPct}%)
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
          <button
            className="btn btn-primary"
            style={{ width: '100%', justifyContent: 'center', marginTop: 10, padding: '8px 12px', fontSize: '0.84rem' }}
            onClick={() => {
              setStudyTab('lab');
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <FlaskConical size={15} />
            一鍵開啟 8 大 3D／電路互動實驗室
          </button>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 搜尋觀念、口訣（如：密爾門、CMOS、暫態）"
            style={{
              width: '100%',
              marginTop: 8,
              padding: '7px 10px',
              borderRadius: 9,
              border: '1px solid var(--border)',
              background: 'var(--surface-2)',
              color: 'var(--text)',
              fontSize: '0.82rem',
              outline: 'none',
            }}
          />
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filterMode === 'priority' ? 'active' : ''}`}
            onClick={() => setFilterMode('priority')}
          >
            <Flame size={14} />
            正在上優先
          </button>
          <button
            className={`filter-tab ${filterMode === 'date' ? 'active' : ''}`}
            onClick={() => setFilterMode('date')}
          >
            <Calendar size={14} />
            依日期排序
          </button>
          <button
            className={`filter-tab ${filterMode === 'basic_elec' ? 'active' : ''}`}
            onClick={() => setFilterMode('basic_elec')}
          >
            <Zap size={14} />
            基本電學 ({basicCount})
          </button>
          <button
            className={`filter-tab ${filterMode === 'electronics' ? 'active' : ''}`}
            onClick={() => setFilterMode('electronics')}
          >
            <Cpu size={14} />
            電子學 ({elecCount})
          </button>
        </div>

        {/* Lesson List */}
        <div className="lesson-list">
          {filteredLessons.map((lesson) => {
            const doneCount = lesson.concepts.filter((c) =>
              progress.masteredSteps.includes(c.id)
            ).length;
            const pct =
              lesson.concepts.length > 0
                ? Math.round((doneCount / lesson.concepts.length) * 100)
                : 0;
            const isSel = lesson.id === currentLesson.id;

            return (
              <button
                key={lesson.id}
                className={`lesson-card ${isSel ? 'selected' : ''} ${lesson.subject}`}
                onClick={() => {
                  setSelectedId(lesson.id);
                  setStudyTab('guided');
                  setMobileOpen(false);
                }}
              >
                <div className="lesson-card-top">
                  <div className="badge-row">
                    <span className="badge badge-date">{lesson.displayDate}</span>
                    <span
                      className={`badge ${
                        lesson.subject === 'basic_elec' ? 'badge-basic' : 'badge-elec'
                      }`}
                    >
                      {lesson.subjectLabel} · {lesson.partLabel}
                    </span>
                    {lesson.isCurrentPriority && (
                      <span className="badge badge-priority">
                        <Flame size={11} />
                        優先
                      </span>
                    )}
                  </div>
                </div>
                <div className="lesson-card-title">
                  <MathText text={lesson.chapterTag} />
                </div>
                <div className="lesson-card-sub">
                  <span>{lesson.dateNote ?? `${lesson.durationMinutes} 分鐘精華`}</span>
                  <span>
                    {doneCount}/{lesson.concepts.length} 步
                  </span>
                </div>
                <div className="mini-bar">
                  <div className="mini-bar-fill" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-area">
        <button className="btn mobile-menu-btn" onClick={() => setMobileOpen(true)}>
          <Menu size={17} />
          切換課程清單（{currentLesson.displayDate} {currentLesson.subjectLabel}）
        </button>

        {/* Lesson Hero */}
        <section className="lesson-hero">
          <div className="hero-top">
            <div>
              <div className="badge-row">
                <span className="badge badge-date">📅 {currentLesson.displayDate}</span>
                <span className={`badge ${isElec ? 'badge-elec' : 'badge-basic'}`}>
                  {currentLesson.subjectLabel} · {currentLesson.partLabel}
                </span>
                {currentLesson.dateNote && (
                  <span className="badge badge-priority">📌 {currentLesson.dateNote}</span>
                )}
                {currentLesson.isCurrentPriority && (
                  <span className="badge badge-priority">🔥 最新進度優先</span>
                )}
              </div>
              <h1 className="hero-title">
                <MathText text={currentLesson.chapterTag} />
              </h1>
              <p className="hero-summary">
                <MathText text={currentLesson.oneLineSummary} />
              </p>
            </div>

            <a
              href={`https://www.youtube.com/watch?v=${currentLesson.videoId}`}
              target="_blank"
              rel="noreferrer"
              className="yt-btn"
            >
              <PlayCircle size={18} />
              開啟原影片（{currentLesson.durationMinutes} 分）
            </a>
          </div>

          <div className="takeaways-box">
            <div className="takeaways-title">
              <BookmarkCheck size={15} />
              沒時間看影片？這堂課你一定要帶走的 {currentLesson.keyTakeaways.length} 個核心結論
            </div>
            <ul className="takeaways-list">
              {currentLesson.keyTakeaways.map((t, i) => (
                <li key={i}>
                  <MathText text={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Study Mode Tabs */}
        <nav className="mode-tabs">
          <button
            className={`mode-tab ${studyTab === 'guided' ? 'active' : ''} ${isElec ? 'electronics' : ''}`}
            onClick={() => setStudyTab('guided')}
          >
            <BookOpen size={16} />
            指導式導讀
            <span className="tab-count">{currentLesson.concepts.length}</span>
          </button>

          <button
            className={`mode-tab ${studyTab === 'examples' ? 'active' : ''} ${isElec ? 'electronics' : ''}`}
            onClick={() => setStudyTab('examples')}
          >
            <PenTool size={16} />
            例題逐步引導
            <span className="tab-count">{currentLesson.examples.length}</span>
          </button>

          <button
            className={`mode-tab ${studyTab === 'lab' ? 'active' : ''} ${isElec ? 'electronics' : ''}`}
            onClick={() => setStudyTab('lab')}
          >
            <FlaskConical size={16} />
            互動實驗室
          </button>

          <button
            className={`mode-tab ${studyTab === 'quiz' ? 'active' : ''} ${isElec ? 'electronics' : ''}`}
            onClick={() => setStudyTab('quiz')}
          >
            <CheckSquare size={16} />
            隨堂統測檢核
            <span className="tab-count">{currentLesson.quiz.length}</span>
          </button>

          <button
            className={`mode-tab ${studyTab === 'timeline' ? 'active' : ''} ${isElec ? 'electronics' : ''}`}
            onClick={() => setStudyTab('timeline')}
          >
            <Clock size={16} />
            影片精華時間軸
            <span className="tab-count">{currentLesson.timeline.length}</span>
          </button>
        </nav>

        {/* Active Study Panel */}
        {studyTab === 'guided' && (
          <GuidedConceptViewer
            lesson={currentLesson}
            masteredSteps={progress.masteredSteps}
            onToggleMastered={toggleMastered}
            onGoToExamples={() => {
              setStudyTab('examples');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {studyTab === 'examples' && <WorkedExamplesPanel lesson={currentLesson} />}

        {studyTab === 'lab' && <InteractiveLabPanel lesson={currentLesson} />}

        {studyTab === 'quiz' && (
          <QuizPanel
            lesson={currentLesson}
            savedAnswers={progress.quizAnswers}
            onSelectAnswer={handleSelectQuizAnswer}
            onResetQuiz={handleResetQuiz}
          />
        )}

        {studyTab === 'timeline' && <TimelinePanel lesson={currentLesson} />}
      </main>
    </div>
  );
}

export default App;
