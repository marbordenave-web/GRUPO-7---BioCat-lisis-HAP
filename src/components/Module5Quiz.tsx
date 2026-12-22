import React from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { MODULES, QUIZ_QUESTIONS } from '../data/biodegradationData';
import { ModuleId } from '../types/biodegradation';

interface Module5QuizProps {
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
  onNavigateModule: (moduleId: ModuleId) => void;
  isCompleted: boolean;
}

export const Module5Quiz: React.FC<Module5QuizProps> = ({
  answers,
  onSelectAnswer,
  onResetQuiz,
  onNavigateModule,
  isCompleted,
}) => {
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUIZ_QUESTIONS.length;

  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const missedModules = Array.from(
    new Set(
      QUIZ_QUESTIONS.filter(
        (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex
      ).map((q) => q.relatedModule)
    )
  );

  const scorePct = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-3xl">
          <div className="text-xs font-mono text-emerald-700 font-medium">
            Módulo 05 · Evaluación Rápida
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            Quiz Diagnóstico: Química y Microbiología de la Biodegradación
          </h1>
          <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
            Responde las 6 preguntas universitarias para recibir retroalimentación inmediata y
            conocer qué módulo reforzar antes de tu evaluación de cátedra.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
            Respondidas: {answeredCount}/{QUIZ_QUESTIONS.length}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reintentar quiz</span>
            </button>
          )}
        </div>
      </section>

      {/* Questions List */}
      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const selected = answers[q.id];
          const hasAnswered = selected !== undefined;
          const isCorrect = selected === q.correctIndex;

          return (
            <article
              key={q.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-mono text-slate-500">
                  Pregunta 0{qIdx + 1} · {q.topic}
                </span>
                {hasAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-mono font-semibold ${
                      isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Respuesta correcta</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Respuesta incorrecta</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                {q.question}
              </h2>

              <div className="space-y-2 pt-1">
                {q.options.map((opt, optIdx) => {
                  const isThisSelected = selected === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;

                  let optionClasses =
                    'border-slate-200 bg-slate-50 hover:border-emerald-400 text-slate-800';
                  if (hasAnswered) {
                    if (isThisCorrect) {
                      optionClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                    } else if (isThisSelected && !isThisCorrect) {
                      optionClasses = 'border-rose-400 bg-rose-50 text-rose-950';
                    } else {
                      optionClasses = 'border-slate-200 bg-white text-slate-500 opacity-80';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`w-full text-left p-3.5 rounded-lg border text-sm transition-colors flex items-start gap-3 ${optionClasses}`}
                    >
                      <span className="font-mono text-xs font-bold text-slate-500 shrink-0 mt-0.5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="pt-3 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Justificación bioquímica: </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Final Score Summary */}
      {allAnswered && (
        <section
          aria-labelledby="quiz-summary-heading"
          className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
            <div>
              <div className="text-xs font-mono text-emerald-400">
                Diagnóstico completado {isCompleted ? '· Módulo registrado' : ''}
              </div>
              <h2 id="quiz-summary-heading" className="text-2xl font-bold mt-1">
                Puntaje final: {correctCount}/{QUIZ_QUESTIONS.length} ({scorePct}%)
              </h2>
            </div>

            <div className="font-mono text-sm px-4 py-2 rounded-lg bg-slate-800 text-emerald-300 font-semibold tabular-nums shrink-0">
              {correctCount >= 5
                ? '● Nivel Sobresaliente'
                : correctCount >= 4
                ? '● Nivel Aprobado'
                : '▲ Requiere Repaso'}
            </div>
          </div>

          {missedModules.length === 0 ? (
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Excelente desempeño. Demuestras dominio sólido sobre la reactividad de los HAP, el
              mecanismo de monooxigenasas y dioxigenasas, la bifurcación orto/meta del catecol, la
              vía anaeróbica de Fuchs et al. (2011) y el diseño operativo en plantas de alimentos.
            </p>
          ) : (
            <div className="space-y-3">
              <p className="text-sm sm:text-base text-slate-300">
                Recomendación personalizada: repasa los siguientes módulos vinculados a los ítems que
                requieren refuerzo:
              </p>
              <div className="flex flex-wrap gap-3">
                {missedModules.map((modId) => {
                  const mod = MODULES.find((m) => m.id === modId);
                  if (!mod) return null;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onNavigateModule(mod.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>
                        Repasar Módulo 0{mod.order}: {mod.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
