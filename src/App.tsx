import { useEffect, useState } from 'react';
import { HeaderAndProgress } from './components/HeaderAndProgress';
import { Module1Acquisition } from './components/Module1Acquisition';
import { Module2Inquiry } from './components/Module2Inquiry';
import { Module3Practice } from './components/Module3Practice';
import { Module4Production, ReportDraft } from './components/Module4Production';
import { Module5Quiz } from './components/Module5Quiz';
import { ReferencesModal } from './components/ReferencesModal';
import { QUIZ_QUESTIONS } from './data/biodegradationData';
import { ModuleId } from './types/biodegradation';

const STORAGE_KEY_PROGRESS = 'biocatalisis_hap_completed_v1';
const STORAGE_KEY_REPORT = 'biocatalisis_hap_report_v1';
const STORAGE_KEY_QUIZ = 'biocatalisis_hap_quiz_v1';

const EMPTY_REPORT: ReportDraft = {
  chemistry: '',
  enzymeStrategy: '',
  bioprocessControl: '',
};

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>('adquisicion');
  const [isRefsOpen, setIsRefsOpen] = useState<boolean>(false);

  const [completedModules, setCompletedModules] = useState<ModuleId[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
      return saved ? (JSON.parse(saved) as ModuleId[]) : [];
    } catch {
      return [];
    }
  });

  const [reportDraft, setReportDraft] = useState<ReportDraft>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_REPORT);
      return saved ? (JSON.parse(saved) as ReportDraft) : EMPTY_REPORT;
    } catch {
      return EMPTY_REPORT;
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_QUIZ);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(completedModules));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedModules]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REPORT, JSON.stringify(reportDraft));
    } catch {
      // Ignore storage quota errors
    }
  }, [reportDraft]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_QUIZ, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizAnswers]);

  const markModuleCompleted = (moduleId: ModuleId) => {
    setCompletedModules((prev) => (prev.includes(moduleId) ? prev : [...prev, moduleId]));
  };

  const handleSelectModule = (moduleId: ModuleId) => {
    setActiveModule(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => {
      const next = { ...prev, [questionId]: optionIndex };
      if (Object.keys(next).length === QUIZ_QUESTIONS.length) {
        markModuleCompleted('evaluacion');
      }
      return next;
    });
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setCompletedModules((prev) => prev.filter((id) => id !== 'evaluacion'));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <HeaderAndProgress
        activeModule={activeModule}
        onSelectModule={handleSelectModule}
        completedModules={completedModules}
        onOpenReferences={() => setIsRefsOpen(true)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeModule === 'adquisicion' && (
          <Module1Acquisition
            isCompleted={completedModules.includes('adquisicion')}
            onMarkCompleted={() => markModuleCompleted('adquisicion')}
            onGoToNext={() => handleSelectModule('indagacion')}
          />
        )}

        {activeModule === 'indagacion' && (
          <Module2Inquiry
            isCompleted={completedModules.includes('indagacion')}
            onMarkCompleted={() => markModuleCompleted('indagacion')}
            onGoToNext={() => handleSelectModule('practica')}
          />
        )}

        {activeModule === 'practica' && (
          <Module3Practice
            isCompleted={completedModules.includes('practica')}
            onMarkCompleted={() => markModuleCompleted('practica')}
            onGoToNext={() => handleSelectModule('produccion')}
          />
        )}

        {activeModule === 'produccion' && (
          <Module4Production
            draft={reportDraft}
            onChangeDraft={setReportDraft}
            isCompleted={completedModules.includes('produccion')}
            onMarkCompleted={() => markModuleCompleted('produccion')}
            onGoToNext={() => handleSelectModule('evaluacion')}
          />
        )}

        {activeModule === 'evaluacion' && (
          <Module5Quiz
            answers={quizAnswers}
            onSelectAnswer={handleSelectQuizAnswer}
            onResetQuiz={handleResetQuiz}
            onNavigateModule={handleSelectModule}
            isCompleted={completedModules.includes('evaluacion')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            BioCatálisis HAP · Unidad didáctica basada en el Marco Conversacional de Diana Laurillard
          </div>
          <div className="flex items-center gap-4">
            <span>Fuentes: Madigan et al. (2021) · Fuchs et al. (2011)</span>
            <button
              type="button"
              onClick={() => setIsRefsOpen(true)}
              className="font-semibold text-emerald-700 hover:underline whitespace-nowrap"
            >
              Ver citas completas
            </button>
          </div>
        </div>
      </footer>

      <ReferencesModal isOpen={isRefsOpen} onClose={() => setIsRefsOpen(false)} />
    </div>
  );
}
