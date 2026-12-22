import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight, GitBranch, Info } from 'lucide-react';
import { NAPHTHALENE_PATHWAY, PAH_FUNDAMENTALS } from '../data/biodegradationData';
import { MoleculeDiagram } from './MoleculeDiagram';

interface Module1AcquisitionProps {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoToNext: () => void;
}

export const Module1Acquisition: React.FC<Module1AcquisitionProps> = ({
  isCompleted,
  onMarkCompleted,
  onGoToNext,
}) => {
  const [selectedStepId, setSelectedStepId] = useState<string>(NAPHTHALENE_PATHWAY[0].id);
  const [catecholBranch, setCatecholBranch] = useState<'ortho' | 'meta'>('ortho');
  const [visitedSteps, setVisitedSteps] = useState<string[]>([NAPHTHALENE_PATHWAY[0].id]);

  const currentStep =
    NAPHTHALENE_PATHWAY.find((s) => s.id === selectedStepId) ?? NAPHTHALENE_PATHWAY[0];

  const handleSelectStep = (stepId: string) => {
    setSelectedStepId(stepId);
    if (!visitedSteps.includes(stepId)) {
      const updated = [...visitedSteps, stepId];
      setVisitedSteps(updated);
      if (updated.length >= 4 && !isCompleted) {
        onMarkCompleted();
      }
    }
  };

  return (
    <div className="space-y-10">
      {/* Module Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-3xl">
          <div className="text-xs font-mono text-emerald-700 font-medium">
            Módulo 01 · Pilar de Adquisición (Laurillard)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            Química de los HAP y Ruta Oxidativa del Naftaleno en <span className="italic">Pseudomonas</span>
          </h1>
          <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
            Comprende por qué los hidrocarburos aromáticos policíclicos persisten en aguas y suelos
            agroindustriales y cómo las bacterias aeróbicas activan sus anillos resonantes hasta
            alcanzar la mineralización completa a CO₂ y H₂O.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Módulo completado
            </span>
          ) : (
            <button
              type="button"
              onClick={onMarkCompleted}
              className="px-4 py-2 text-sm font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
            >
              Marcar como revisado
            </button>
          )}
        </div>
      </section>

      {/* Section 1: 3-Column Chemical & Food Safety Fundamentals */}
      <section aria-labelledby="fundamentals-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 id="fundamentals-heading" className="text-lg font-bold text-slate-900">
            01. Fundamentos fisicoquímicos e inocuidad alimentaria
          </h2>
          <span className="text-xs font-mono text-slate-500">
            Fuente: Madigan et al. (2021) · Cap. Catabolismo de compuestos orgánicos
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAH_FUNDAMENTALS.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
                  <span className="text-xs font-mono text-slate-500">{item.metricLabel}</span>
                  <span className="text-sm font-mono font-semibold text-emerald-700 tabular-nums">
                    {item.metric}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 mt-4">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Naphthalene Pathway Diagram */}
      <section aria-labelledby="pathway-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 id="pathway-heading" className="text-xl font-bold text-slate-900">
              02. Diagrama Interactivo: Degradación del Naftaleno (Operón <span className="italic">nah</span> / NAH7)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Selecciona cada etapa metabólica para inspeccionar la estructura química, enlace modificado, enzima y cofactores.
            </p>
          </div>
          <div className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
            Pasos explorados: {visitedSteps.length}/{NAPHTHALENE_PATHWAY.length}
          </div>
        </div>

        {/* Interactive Clickable Stepper Chain */}
        <div className="py-6 overflow-x-auto">
          <div className="flex items-stretch gap-2 min-w-[780px]">
            {NAPHTHALENE_PATHWAY.map((step, index) => {
              const isSelected = step.id === selectedStepId;
              const isVisited = visitedSteps.includes(step.id);
              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectStep(step.id)}
                    className={`flex-1 text-left p-3.5 rounded-lg border transition-colors flex flex-col justify-between min-h-[96px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                      isSelected
                        ? 'bg-emerald-50/80 border-emerald-600 text-slate-900'
                        : isVisited
                        ? 'bg-slate-50 border-slate-200 text-slate-800 hover:border-emerald-400'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        Paso 0{step.order}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">
                        {step.formula}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold mt-2 leading-snug">
                      {step.name}
                    </div>
                  </button>
                  {index < NAPHTHALENE_PATHWAY.length - 1 && (
                    <div className="flex items-center text-slate-400 shrink-0" aria-hidden="true">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Selected Step Inspector (2-Column Balanced Split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200 items-start">
          {/* Left Column: Structural Diagram & Formula */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center">
            <div className="w-full flex items-center justify-between text-xs font-mono text-slate-500 pb-4 border-b border-slate-200">
              <span>Estructura molecular</span>
              <span className="font-semibold text-slate-800">{currentStep.formula}</span>
            </div>

            <div className="py-6 w-full flex items-center justify-center">
              <MoleculeDiagram
                molecule={
                  currentStep.branches
                    ? currentStep.branches[catecholBranch].moleculeKey
                    : currentStep.moleculeKey
                }
              />
            </div>

            {currentStep.branches && (
              <div className="w-full pt-4 border-t border-slate-200">
                <div className="text-xs font-medium text-slate-700 mb-2 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Visualizar bifurcación del catecol:</span>
                </div>
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setCatecholBranch('ortho')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      catecholBranch === 'ortho'
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Vía Orto (1,2)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCatecholBranch('meta')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      catecholBranch === 'meta'
                        ? 'bg-white text-amber-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Vía Meta (2,3)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Enzymatic & Chemical Details */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-mono text-emerald-700 font-medium">
                {currentStep.ecNumber} · {currentStep.reactionType}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mt-1">{currentStep.name}</h3>
              <p className="text-sm sm:text-base text-slate-700 mt-2 leading-relaxed">
                {currentStep.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div>
                <div className="text-xs font-mono text-slate-500">Enzima responsable</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">
                  {currentStep.enzyme}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-500">Cofactores y cosustratos</div>
                <div className="text-sm text-slate-800 mt-1">
                  {currentStep.cofactors.join(' · ')}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div>
                <div className="text-xs font-mono text-slate-500">Enlace químico modificado</div>
                <p className="text-sm text-slate-800 mt-1 leading-relaxed">
                  {currentStep.bondModified}
                </p>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-500">Mecanismo químico y contraste fúngico</div>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {currentStep.chemicalDetail}
                </p>
              </div>
            </div>

            {currentStep.branches && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {currentStep.branches[catecholBranch].name}
                  </span>
                  <span className="text-xs font-mono text-slate-600">
                    {currentStep.branches[catecholBranch].ecNumber}
                  </span>
                </div>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Enzima y ruptura:</span>{' '}
                  {currentStep.branches[catecholBranch].enzyme} —{' '}
                  {currentStep.branches[catecholBranch].cleavageType}.
                </p>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Producto y destino TCA:</span>{' '}
                  {currentStep.branches[catecholBranch].product} ({currentStep.branches[catecholBranch].productFormula}) →{' '}
                  {currentStep.branches[catecholBranch].centralMetabolismEntry}.
                </p>
                <p className="text-xs text-slate-600">
                  {currentStep.branches[catecholBranch].diagnosticNote}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 flex items-start gap-2.5 text-sm text-slate-700">
              <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <span className="font-semibold text-slate-900">Relevancia en Ingeniería en Alimentos: </span>
                {currentStep.foodSafetyContext}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Next Action */}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">
          Sugerencia: explora al menos 4 pasos del diagrama para completar automáticamente este módulo.
        </p>
        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onMarkCompleted();
            onGoToNext();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Continuar a Indagación</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
