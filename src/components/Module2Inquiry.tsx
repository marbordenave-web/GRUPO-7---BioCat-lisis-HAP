import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { COMPARISON_AXES, GLOSSARY_ITEMS, INQUIRY_QUESTIONS } from '../data/biodegradationData';
import { ComparisonAxis, GlossaryCategory } from '../types/biodegradation';

interface Module2InquiryProps {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoToNext: () => void;
}

const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Todos',
  'HAP',
  'Pesticidas',
  'Plásticos',
  'Enzimología',
];

export const Module2Inquiry: React.FC<Module2InquiryProps> = ({
  isCompleted,
  onMarkCompleted,
  onGoToNext,
}) => {
  const [openQuestionIds, setOpenQuestionIds] = useState<string[]>([INQUIRY_QUESTIONS[0].id]);
  const [activeAxis, setActiveAxis] = useState<ComparisonAxis>('oxygenases');
  const [exploredAxes, setExploredAxes] = useState<ComparisonAxis[]>(['oxygenases']);
  const [glossaryCategory, setGlossaryCategory] = useState<GlossaryCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const currentAxisData =
    COMPARISON_AXES.find((axis) => axis.id === activeAxis) ?? COMPARISON_AXES[0];

  const toggleQuestion = (id: string) => {
    setOpenQuestionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAxis = (axisId: ComparisonAxis) => {
    setActiveAxis(axisId);
    if (!exploredAxes.includes(axisId)) {
      const next = [...exploredAxes, axisId];
      setExploredAxes(next);
      if (next.length === COMPARISON_AXES.length && !isCompleted) {
        onMarkCompleted();
      }
    }
  };

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const matchesCat = glossaryCategory === 'Todos' || item.category === glossaryCategory;
      const matchesText =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q) ||
        item.agroFoodRelevance.toLowerCase().includes(q);
      return matchesCat && matchesText;
    });
  }, [glossaryCategory, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-3xl">
          <div className="text-xs font-mono text-emerald-700 font-medium">
            Módulo 02 · Pilar de Indagación (Laurillard)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            Exploración Mecanística y Comparador Metabólico
          </h1>
          <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
            Contrasta estrategias catalíticas bacterianas y fúngicas, evalúa las rutas de ruptura de
            anillo y analiza el marco anaeróbico descrito por Fuchs et al. (2011).
          </p>
        </div>

        <div className="shrink-0">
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
              Marcar como explorado
            </button>
          )}
        </div>
      </section>

      {/* Section 1: Guided Inquiry Questions */}
      <section aria-labelledby="inquiry-questions-heading">
        <h2 id="inquiry-questions-heading" className="text-lg font-bold text-slate-900 mb-4">
          01. Preguntas disparadoras de investigación guiada
        </h2>

        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {INQUIRY_QUESTIONS.map((item, idx) => {
            const isOpen = openQuestionIds.includes(item.id);
            return (
              <div key={item.id} className="p-5 sm:p-6">
                <button
                  type="button"
                  onClick={() => toggleQuestion(item.id)}
                  className="w-full flex items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-emerald-600 rounded"
                  aria-expanded={isOpen}
                >
                  <div>
                    <div className="text-xs font-mono text-slate-500">
                      Pregunta 0{idx + 1} · {item.chemicalFocus}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{item.question}</h3>
                  </div>
                  <span className="p-1 text-slate-500 shrink-0 mt-1">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                    <p className="text-xs font-medium text-amber-800 bg-amber-50/70 px-3 py-2 rounded-md">
                      Pista de análisis: {item.guidedHint}
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      <span className="font-semibold text-slate-900">Fundamento bioquímico: </span>
                      {item.evidenceAnswer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Interactive 3-Axis Comparator */}
      <section aria-labelledby="comparator-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 id="comparator-heading" className="text-xl font-bold text-slate-900">
              02. Comparador Interactivo de Estrategias Enzimáticas
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Alterna entre los tres ejes comparativos clave para tu formación en bioprocesos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {COMPARISON_AXES.map((axis) => (
              <button
                key={axis.id}
                type="button"
                onClick={() => handleSelectAxis(axis.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeAxis === axis.id
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {axis.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-base font-bold text-slate-900">{currentAxisData.title}</h3>
          <p className="text-sm text-slate-600 mt-1">{currentAxisData.subtitle}</p>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="py-3 px-4 text-xs font-mono font-semibold text-slate-600 w-1/5">
                    Criterio bioquímico
                  </th>
                  <th className="py-3 px-4 text-xs font-semibold text-emerald-800 w-2/5">
                    {currentAxisData.leftHeader}
                  </th>
                  <th className="py-3 px-4 text-xs font-semibold text-slate-800 w-2/5">
                    {currentAxisData.rightHeader}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentAxisData.rows.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="py-4 px-4 text-sm font-semibold text-slate-900">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm font-semibold text-emerald-800">
                        {row.leftTitle}
                      </div>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {row.leftDetail}
                      </p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-sm font-semibold text-slate-900">
                        {row.rightTitle}
                      </div>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {row.rightDetail}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 text-sm text-slate-700">
            <span className="font-semibold text-slate-900">Síntesis operativa: </span>
            {currentAxisData.takeaway}
          </div>
        </div>
      </section>

      {/* Section 3: Agro-industrial Technical Glossary */}
      <section aria-labelledby="glossary-heading">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h2 id="glossary-heading" className="text-lg font-bold text-slate-900">
              03. Mini-glosario técnico agroindustrial
            </h2>
            <p className="text-sm text-slate-600">
              Conceptos aplicados a pesticidas, plásticos y HAP en la industria alimentaria.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar término..."
                className="pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 w-full sm:w-52"
                aria-label="Buscar en glosario"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
              {GLOSSARY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGlossaryCategory(cat)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    glossaryCategory === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredGlossary.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-600">
            No se encontraron términos que coincidan con tu búsqueda.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((item) => (
              <article
                key={item.term}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">{item.term}</h3>
                  <span className="text-xs font-mono text-emerald-700 shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{item.definition}</p>
                <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
                  <span className="font-semibold text-slate-800">En agroindustria: </span>
                  {item.agroFoodRelevance}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Footer Action */}
      <div className="flex items-center justify-between pt-2">
        <p className="text-xs text-slate-500">
          Ejes comparativos revisados: {exploredAxes.length}/{COMPARISON_AXES.length}
        </p>
        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onMarkCompleted();
            onGoToNext();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Ir al Laboratorio Virtual</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
