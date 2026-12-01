import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import BriefingModal from './components/BriefingModal';
import GuideModal from './components/GuideModal';
import Navbar from './components/Navbar';
import ReportModal from './components/ReportModal';
import { MODULES_DATA } from './data/modulesData';
import Dashboard from './pages/Dashboard';
import EcoQuiz from './pages/EcoQuiz';
import EcosystemMap from './pages/EcosystemMap';
import Methodology from './pages/Methodology';
import SimulationLab from './pages/SimulationLab';
import { formatRupiah } from './utils/simulationEngine';

const STORAGE_KEY = 'ecosim_indonesia_state_v1';

const ZERO_PROGRESS = {
  'jabodetabek-polusi': { completedLevels: [] },
  'sumba-energi': { completedLevels: [] },
  'pantura-rob': { completedLevels: [] },
  'bantargebang-sampah': { completedLevels: [] },
  'kalimantan-gambut': { completedLevels: [] },
};

const ZERO_PROFILE = {
  rankTitle: 'Peneliti Muda',
  level: 1,
  xp: 0,
  completedMissions: 0,
  explorationSeconds: 0,
  knowledgePoints: 0,
};

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadInitialState(), []);

  const [activePage, setActivePage] = useState('dashboard');
  const [simViewMode, setSimViewMode] = useState('map'); // 'map' | 'lab'
  const [selectedModuleId, setSelectedModuleId] = useState('pantura-rob');
  const [selectedLevelId, setSelectedLevelId] = useState('level-1');
  const [labMode, setLabMode] = useState('campaign'); // 'campaign' | 'sandbox'
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [briefingTarget, setBriefingTarget] = useState(null);
  const [lockedHypotheses, setLockedHypotheses] = useState(
    () => saved?.lockedHypotheses || {}
  );
  const [moduleProgress, setModuleProgress] = useState(
    () => saved?.moduleProgress || ZERO_PROGRESS
  );
  const [userProfile, setUserProfile] = useState(
    () => saved?.userProfile || ZERO_PROFILE
  );
  const [evaluationData, setEvaluationData] = useState(null);

  // Accessibility states
  const [fontScale, setFontScale] = useState(1);
  const [highContrast, setHighContrast] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);

  const activeModule = useMemo(
    () => MODULES_DATA.find((m) => m.id === selectedModuleId) || MODULES_DATA[0],
    [selectedModuleId]
  );

  const activeLevel = useMemo(
    () =>
      activeModule.levels.find((l) => l.id === selectedLevelId) ||
      activeModule.levels[0],
    [activeModule, selectedLevelId]
  );

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ userProfile, moduleProgress, lockedHypotheses })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [userProfile, moduleProgress, lockedHypotheses]);

  // Real-time exploration timer while user is in SimulationLab
  useEffect(() => {
    if (activePage !== 'simulasi' || simViewMode !== 'lab') return;
    const timer = setInterval(() => {
      setUserProfile((prev) => ({
        ...prev,
        explorationSeconds: (prev.explorationSeconds || 0) + 1,
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [activePage, simViewMode]);

  const validCompletedMissions = useMemo(
    () =>
      Math.min(
        MODULES_DATA.filter(
          (m) => (moduleProgress[m.id]?.completedLevels?.length ?? 0) > 0
        ).length,
        5
      ),
    [moduleProgress]
  );

  const enrichedProfile = useMemo(
    () => ({
      ...userProfile,
      completedMissions: validCompletedMissions,
      explorationMinutes: Math.floor((userProfile.explorationSeconds || 0) / 60),
    }),
    [userProfile, validCompletedMissions]
  );

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  // Keyboard shortcut '?' to open GuideModal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.key === '?' &&
        !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault();
        setGuideOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-scroll to top ONLY on page or view mode change (not on card/level click in EcosystemMap)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage, simViewMode]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const getActivePageSummaryText = () => {
    if (activePage === 'dashboard') {
      return `Anda berada di Dashboard EcoSim Indonesia. Saat ini Anda Level ${enrichedProfile.level} dengan ${enrichedProfile.xp} poin XP.`;
    }
    if (activePage === 'simulasi' && simViewMode === 'map') {
      return `Halaman Peta Ekosistem. Modul terpilih: ${activeModule.title}.`;
    }
    if (activePage === 'simulasi' && simViewMode === 'lab') {
      return `Ruang Simulasi ${activeModule.title}, batas anggaran ${formatRupiah(activeLevel.budgetLimit)}.`;
    }
    if (activePage === 'metodologi') {
      return 'Halaman Metodologi menampilkan rumus fisika lingkungan dan kalkulator interaktif.';
    }
    return 'Halaman Kuis Ekosistem untuk menguji pemahaman krisis lingkungan Indonesia.';
  };

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(getActivePageSummaryText());
    utterance.lang = 'id-ID';
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleNavigate = (pageId) => {
    stopSpeech();
    setActivePage(pageId);
    if (pageId === 'simulasi') {
      setSimViewMode('map');
    }
  };

  const handleSelectModuleFromDashboard = (moduleId) => {
    stopSpeech();
    setSelectedModuleId(moduleId);
    setSelectedLevelId('level-1');
    setActivePage('simulasi');
    setSimViewMode('map');
  };

  const handleStartLevel = (moduleData, levelData) => {
    stopSpeech();
    setSelectedModuleId(moduleData.id);
    setSelectedLevelId(levelData.id);
    if (labMode === 'sandbox') {
      setSimViewMode('lab');
    } else {
      setBriefingTarget({ module: moduleData, level: levelData });
    }
  };

  const handleLockAndEnterLab = (hypothesis) => {
    if (!briefingTarget) return;
    stopSpeech();
    const key = `${briefingTarget.module.id}:${briefingTarget.level.id}`;
    setLockedHypotheses((prev) => ({
      ...prev,
      [key]: hypothesis,
    }));
    setBriefingTarget(null);
    setActivePage('simulasi');
    setSimViewMode('lab');
  };

  const handleAdvanceNextLevel = ({ xpEarned }) => {
    const alreadyCompleted =
      moduleProgress[activeModule.id]?.completedLevels?.includes(activeLevel.id) ??
      false;

    setModuleProgress((prev) => {
      const existing = prev[activeModule.id]?.completedLevels || [];
      const updated = existing.includes(activeLevel.id)
        ? existing
        : [...existing, activeLevel.id];
      return {
        ...prev,
        [activeModule.id]: { completedLevels: updated },
      };
    });

    setUserProfile((prev) => {
      const gainedXp = alreadyCompleted ? Math.round(xpEarned * 0.25) : xpEarned;
      const nextXp = prev.xp + gainedXp;
      const nextLevel = Math.max(1, 1 + Math.floor(nextXp / 300));
      return {
        ...prev,
        xp: nextXp,
        level: nextLevel,
        completedMissions: alreadyCompleted
          ? prev.completedMissions
          : Math.min(5, prev.completedMissions + 1),
        knowledgePoints: prev.knowledgePoints + 3,
      };
    });

    setEvaluationData(null);
    setSimViewMode('map');
  };

  const handleResetProgress = () => {
    setUserProfile(ZERO_PROFILE);
    setModuleProgress(ZERO_PROGRESS);
    setLockedHypotheses({});
    setSelectedLevelId('level-1');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const currentHypothesisKey = `${activeModule.id}:${activeLevel.id}`;
  const activeHypothesis = lockedHypotheses[currentHypothesisKey];

  return (
    <div
      style={{ fontSize: `${fontScale}rem` }}
      className={`flex min-h-screen flex-col pb-16 transition-colors md:pb-0 ${
        highContrast
          ? 'high-contrast bg-[#09090B] text-zinc-100'
          : 'bg-background text-slate-900'
      }`}
    >
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        userProfile={enrichedProfile}
        highContrast={highContrast}
        fontScale={fontScale}
        onDecreaseFont={() =>
          setFontScale((prev) => Math.max(0.85, Number((prev - 0.05).toFixed(2))))
        }
        onIncreaseFont={() =>
          setFontScale((prev) => Math.min(1.25, Number((prev + 0.05).toFixed(2))))
        }
        onToggleHighContrast={() => setHighContrast((prev) => !prev)}
        isSpeaking={isSpeaking}
        onToggleSpeech={handleToggleSpeech}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activePage === 'dashboard' && (
          <Dashboard
            modules={MODULES_DATA}
            userProfile={enrichedProfile}
            onSelectModuleFromMap={handleSelectModuleFromDashboard}
            onOpenSimulationPage={() => handleNavigate('simulasi')}
            highContrast={highContrast}
          />
        )}

        {activePage === 'simulasi' && simViewMode === 'map' && (
          <EcosystemMap
            modules={MODULES_DATA}
            selectedModuleId={selectedModuleId}
            onSelectModule={(id) => {
              setSelectedModuleId(id);
              setSelectedLevelId('level-1');
            }}
            labMode={labMode}
            onChangeLabMode={setLabMode}
            categoryFilter={categoryFilter}
            onChangeCategoryFilter={setCategoryFilter}
            moduleProgress={moduleProgress}
            onStartLevel={handleStartLevel}
            highContrast={highContrast}
          />
        )}

        {activePage === 'simulasi' && simViewMode === 'lab' && (
          <SimulationLab
            key={`${activeModule.id}-${activeLevel.id}-${labMode}`}
            modules={MODULES_DATA}
            moduleData={activeModule}
            levelData={activeLevel}
            labMode={labMode}
            lockedHypothesis={activeHypothesis}
            onBackToMap={() => setSimViewMode('map')}
            onSwitchModule={(newId) => {
              setSelectedModuleId(newId);
              setSelectedLevelId('level-1');
            }}
            onEvaluateMission={(data) => setEvaluationData(data)}
            highContrast={highContrast}
          />
        )}

        {activePage === 'metodologi' && (
          <Methodology highContrast={highContrast} />
        )}

        {activePage === 'kuis' && (
          <EcoQuiz
            highContrast={highContrast}
            onBackToDashboard={() => handleNavigate('dashboard')}
          />
        )}
      </main>

      <footer
        className={`mt-8 border-t py-4 ${
          highContrast
            ? 'border-yellow-400/25 bg-zinc-950 text-zinc-400'
            : 'border-slate-200 bg-white/80 text-slate-500'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 text-xs sm:px-6 lg:px-8">
          <span>
            EcoSim Indonesia · Laboratorium Simulasi Kebijakan Lingkungan (SDG 4 &amp; SDG 13)
          </span>
          <button
            type="button"
            onClick={handleResetProgress}
            className={`inline-flex items-center gap-1.5 rounded-[10px] border px-2.5 py-1 text-[11px] font-semibold transition ${
              highContrast
                ? 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-yellow-400'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset Progres</span>
          </button>
        </div>
      </footer>

      <BriefingModal
        key={`${briefingTarget?.module?.id || 'none'}-${briefingTarget?.level?.id || 'none'}-${Boolean(briefingTarget)}`}
        isOpen={Boolean(briefingTarget)}
        moduleData={briefingTarget?.module}
        levelData={briefingTarget?.level}
        onClose={() => setBriefingTarget(null)}
        onLockAndEnterLab={handleLockAndEnterLab}
        highContrast={highContrast}
      />

      <ReportModal
        key={`${activeModule.id}-${activeLevel.id}-${Boolean(evaluationData)}`}
        isOpen={Boolean(evaluationData)}
        moduleData={activeModule}
        levelData={activeLevel}
        evaluationData={evaluationData}
        onClose={() => setEvaluationData(null)}
        onAdvanceNextLevel={handleAdvanceNextLevel}
        highContrast={highContrast}
      />

      <GuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        highContrast={highContrast}
      />
    </div>
  );
}
