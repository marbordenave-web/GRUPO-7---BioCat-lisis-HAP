import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { MODULES } from '../data/biodegradationData';
import { ModuleId } from '../types/biodegradation';

interface HeaderAndProgressProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  completedModules: ModuleId[];
  onOpenReferences: () => void;
}

export const HeaderAndProgress: React.FC<HeaderAndProgressProps> = ({
  activeModule,
  onSelectModule,
  completedModules,
  onOpenReferences,
}) => {
  const progressPct = Math.round((completedModules.length / MODULES.length) * 100);

  return (
    <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <button
          type="button"
          onClick={() => onSelectModule('adquisicion')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
        >
          BioCatálisis HAP
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Módulos del curso">
          {MODULES.map((mod) => {
            const isActive = mod.id === activeModule;
            const isDone = completedModules.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${
                  isActive
                    ? 'text-emerald-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  0{mod.order}.
                </span>
                <span>{mod.shortLabel}</span>
                {isDone && (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                    aria-label="Completado"
                  />
                )}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenReferences}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Referencias</span>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Horizontal Tab Strip */}
      <nav
        className="lg:hidden border-t border-slate-100 bg-slate-50 px-4 py-2 flex items-center gap-2 overflow-x-auto"
        aria-label="Navegación móvil de módulos"
      >
        {MODULES.map((mod) => {
          const isActive = mod.id === activeModule;
          const isDone = completedModules.includes(mod.id);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                isActive
                  ? 'bg-white text-emerald-700 border border-slate-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="font-mono tabular-nums">0{mod.order}.</span>
              <span>{mod.shortLabel}</span>
              {isDone && <CheckCircle2 className="w-3 h-3 text-emerald-600" aria-hidden="true" />}
            </button>
          );
        })}
      </nav>

      {/* Slim Global Progress Strip */}
      <div className="border-t border-slate-100 bg-slate-50/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-600 flex items-center gap-2 truncate">
            <span className="font-medium text-slate-800">Ingeniería en Alimentos · 3.er Año</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="truncate">Biodegradación de HAP y Xenobióticos</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="w-28 sm:w-40 h-1.5 bg-slate-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full bg-emerald-600 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="font-mono text-xs font-medium text-slate-700 tabular-nums whitespace-nowrap">
              {completedModules.length}/{MODULES.length} módulos ({progressPct}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
