import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  Sparkles,
} from 'lucide-react';

export interface ReportDraft {
  chemistry: string;
  enzymeStrategy: string;
  bioprocessControl: string;
}

interface Module4ProductionProps {
  draft: ReportDraft;
  onChangeDraft: (next: ReportDraft) => void;
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoToNext: () => void;
}

interface RubricCriterion {
  id: string;
  section: string;
  title: string;
  patterns: RegExp[];
  missingHint: string;
  passed: boolean;
}

const SAMPLE_DRAFT: ReportDraft = {
  chemistry:
    'Los HAP presentes en la balsa (naftaleno, fenantreno) poseen anillos aromáticos fusionados con electrones π deslocalizados por resonancia y enlaces covalentes apolares C–C y C–H de alta energía de disociación. Su elevada hidrofobicidad (log Kow alto) dificulta la disolución acuosa y vuelve ineficaces a las enzimas hidrolíticas espontáneas, generando riesgo de bioacumulación en hortalizas y granos.',
  enzymeStrategy:
    'Se propone bioaumentación aeróbica con Pseudomonas spp. Mediante la naftaleno 1,2-dioxigenasa (con O₂ y NADH), los anillos se activan formando cis-dihidrodiol, luego salicilato y finalmente el intermediario central catecol (por salicilato 1-monooxigenasa). Dada la mezcla con pesticidas aromáticos sustituidos, conviene activar la escisión meta (catecol 2,3-dioxigenasa) o la vía orto (catecol 1,2-dioxigenasa) para abrir el anillo hacia el ciclo de Krebs hasta alcanzar la mineralización completa a CO₂ y H₂O.',
  bioprocessControl:
    'Para sostener el flujo oxidativo en la balsa se debe mantener aireación continua con oxígeno disuelto (O₂ > 2–4 mg/L), pH neutro controlado entre 6.5 y 7.5, temperatura mesófila de 25–30 °C, suplementación equilibrada de nutrientes (relación C:N:P cercana a 100:10:1 para síntesis de biomasa y cofactores como NADH/Fe) y adición controlada de biosurfactantes (ramnolípidos) para biodisponibilizar los aceites lubricantes.',
};

function evaluateRubric(draft: ReportDraft): RubricCriterion[] {
  const fullText = `${draft.chemistry} ${draft.enzymeStrategy} ${draft.bioprocessControl}`.toLowerCase();
  const chemText = draft.chemistry.toLowerCase();
  const enzText = draft.enzymeStrategy.toLowerCase();
  const bioText = draft.bioprocessControl.toLowerCase();

  return [
    {
      id: 'rub-1',
      section: 'Consigna 1',
      title: 'Estabilidad por resonancia y enlaces covalentes C–C / C–H',
      patterns: [/resonancia|aromátic|anillo/i, /covalente|c-c|c–c|c-h|c–h|hidrofobic/i],
      missingHint:
        'Especifica el papel de los enlaces covalentes apolares C–C/C–H, la energía de resonancia del anillo aromático o la hidrofobicidad.',
      passed:
        (/resonancia|aromátic|anillo/i.test(chemText) &&
          /covalente|c-c|c–c|c-h|c–h|hidrofobic|apolar/i.test(chemText)) ||
        (/resonancia|aromátic/i.test(fullText) && /covalente/i.test(fullText)),
    },
    {
      id: 'rub-2',
      section: 'Consigna 2',
      title: 'Activación enzimática inicial mediante dioxigenasas',
      patterns: [/dioxigenasa/i],
      missingHint:
        'Menciona explícitamente el ataque inicial por dioxigenasas (p. ej. naftaleno dioxigenasa) y/o monooxigenasas.',
      passed: /dioxigenasa/i.test(enzText) || /dioxigenasa/i.test(fullText),
    },
    {
      id: 'rub-3',
      section: 'Consigna 2',
      title: 'Intermediario catecol y apertura del anillo (vía orto o meta)',
      patterns: [/catecol/i, /orto|meta|intradiol|extradiol/i],
      missingHint:
        'Incluye al catecol como nodo de convergencia y especifica la vía de escisión del anillo (orto y/o meta).',
      passed: /catecol/i.test(fullText) && /orto|meta|intradiol|extradiol/i.test(fullText),
    },
    {
      id: 'rub-4',
      section: 'Consigna 2',
      title: 'Mineralización completa hasta CO₂ y H₂O',
      patterns: [/co2|co₂|dióxido de carbono/i, /h2o|h₂o|agua|mineraliz/i],
      missingHint:
        'Indica que la ruta culmina en el ciclo de Krebs logrando la mineralización completa a CO₂ y H₂O.',
      passed:
        (/co2|co₂|dióxido de carbono/i.test(fullText) && /h2o|h₂o|agua|mineraliz/i.test(fullText)) ||
        /mineraliz/i.test(enzText),
    },
    {
      id: 'rub-5',
      section: 'Consigna 3',
      title: 'Control de aireación y oxígeno disuelto (O₂)',
      patterns: [/o2|o₂|oxígeno|aireaci/i],
      missingHint:
        'Define el requerimiento crítico de aireación y oxígeno disuelto (O₂ > 2–4 mg/L) como cosustrato de las oxigenasas.',
      passed: /o2|o₂|oxígeno|aireaci/i.test(bioText),
    },
    {
      id: 'rub-6',
      section: 'Consigna 3',
      title: 'Variables operativas de pH, temperatura y nutrientes/cofactores',
      patterns: [/ph/i, /temperatura|°c/i, /nitrógeno|fósforo|n\/p|c:n:p|nutriente|cofactor|nadh|fe/i],
      missingHint:
        'Especifica rangos operativos de pH (6.5–7.5), temperatura (25–30 °C) y balance nutricional N/P o cofactores.',
      passed:
        /ph/i.test(bioText) &&
        /temperatura|°c/i.test(bioText) &&
        /nitrógeno|fósforo|n\/p|c:n:p|nutriente|cofactor|nadh|fe/i.test(fullText),
    },
  ];
}

export const Module4Production: React.FC<Module4ProductionProps> = ({
  draft,
  onChangeDraft,
  isCompleted,
  onMarkCompleted,
  onGoToNext,
}) => {
  const [showRubric, setShowRubric] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const rubricResults = evaluateRubric(draft);
  const passedCount = rubricResults.filter((r) => r.passed).length;

  const handleEvaluateRubric = () => {
    setShowRubric(true);
    if (passedCount >= 5 && !isCompleted) {
      onMarkCompleted();
    }
  };

  const buildPlainReport = () => {
    return [
      'INFORME TÉCNICO DE BIORREMEDIACIÓN AGROINDUSTRIAL',
      'Caso: Balsa de recirculación de agua de lavado (Planta procesadora de hortalizas y granos)',
      'Agente biológico: Consorcio bacteriano del género Pseudomonas',
      '',
      '1. QUÍMICA DEL CONTAMINANTE (HAP Y PESTICIDAS AROMÁTICOS)',
      draft.chemistry.trim() || '[Sin completar]',
      '',
      '2. ESTRATEGIA ENZIMÁTICA Y RUTA CATABÓLICA',
      draft.enzymeStrategy.trim() || '[Sin completar]',
      '',
      '3. CONTROL OPERATIVO DEL BIOPROCESO',
      draft.bioprocessControl.trim() || '[Sin completar]',
      '',
      'Referencias base: Madigan et al. (2021) Brock Biology of Microorganisms (16.ª ed.); Fuchs, Boll & Heider (2011) Nat. Rev. Microbiol. 9(11), 803–816.',
    ].join('\n');
  };

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainReport());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  const handleDownloadReport = () => {
    const content = buildPlainReport();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Informe_Biorremediacion_HAP_Pseudomonas.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-3xl">
          <div className="text-xs font-mono text-emerald-700 font-medium">
            Módulo 04 · Pilar de Producción (Laurillard)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            Caso Práctico en Planta de Alimentos: Tratamiento de Efluentes con <span className="italic">Pseudomonas</span>
          </h1>
          <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
            Integra los fundamentos de química orgánica y microbiología para diseñar una propuesta
            técnica de descontaminación biológica antes del riego o descarga segura.
          </p>
        </div>

        <div className="shrink-0">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Informe validado
            </span>
          ) : (
            <span className="text-xs font-mono text-slate-500">
              Aprueba ≥ 5/6 criterios de la rúbrica
            </span>
          )}
        </div>
      </section>

      {/* Scenario Brief */}
      <section className="bg-slate-900 text-slate-100 rounded-xl p-6 sm:p-8">
        <div className="text-xs font-mono text-emerald-400 font-medium">
          Escenario real de Ingeniería en Alimentos
        </div>
        <h2 className="text-xl font-bold text-white mt-1.5">
          Planta Procesadora de Hortalizas y Granos — Balsa de Recirculación
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed max-w-4xl">
          En una planta procesadora de hortalizas y granos, se detectó contaminación con trazas de
          hidrocarburos aromáticos policíclicos (provenientes de aceites lubricantes industriales y
          combustión de secadores) junto con residuos de pesticidas aromáticos en una balsa de
          recirculación de agua de lavado previa al riego agrícola y descarga a cauce superficial. El
          efluente requiere un tratamiento biológico aerobio con cepas de <span className="italic">Pseudomonas</span>{' '}
          para garantizar la inocuidad alimentaria y cumplir límites ambientales antes de su vertido seguro.
        </p>
      </section>

      {/* Guided 3-Part Technical Report */}
      <section aria-labelledby="report-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <div>
              <h2 id="report-heading" className="text-xl font-bold text-slate-900">
                Mini-Informe Técnico Guiado
              </h2>
              <p className="text-sm text-slate-600">
                Redacta las tres consignas técnicas con terminología bioquímica precisa.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onChangeDraft(SAMPLE_DRAFT);
              setShowRubric(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>Cargar ejemplo orientativo</span>
          </button>
        </div>

        <div className="space-y-6">
          {/* Consigna 1 */}
          <div>
            <label htmlFor="report-chem" className="block text-sm font-bold text-slate-900">
              1. Química del contaminante
            </label>
            <p className="text-xs text-slate-600 mt-0.5 mb-2">
              Explica por qué los enlaces covalentes C–C / C–H, la aromaticidad (resonancia) y la hidrofobicidad dificultan la degradación espontánea en el agua de lavado.
            </p>
            <textarea
              id="report-chem"
              rows={4}
              value={draft.chemistry}
              onChange={(e) => onChangeDraft({ ...draft, chemistry: e.target.value })}
              placeholder="Ej.: Los HAP presentan anillos bencénicos estabilizados por resonancia y enlaces covalentes apolares C–C y C–H..."
              className="w-full p-3.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-600 leading-relaxed"
            />
          </div>

          {/* Consigna 2 */}
          <div>
            <label htmlFor="report-enz" className="block text-sm font-bold text-slate-900">
              2. Estrategia enzimática
            </label>
            <p className="text-xs text-slate-600 mt-0.5 mb-2">
              Propón la ruta oxidativa inicial (dioxigenasas), la convergencia en catecol y la vía de apertura del anillo (orto vs. meta) hasta mineralización (CO₂ y H₂O).
            </p>
            <textarea
              id="report-enz"
              rows={4}
              value={draft.enzymeStrategy}
              onChange={(e) => onChangeDraft({ ...draft, enzymeStrategy: e.target.value })}
              placeholder="Ej.: Pseudomonas inicia el catabolismo mediante naftaleno 1,2-dioxigenasa incorporando O₂ hasta formar catecol y abrirlo por vía..."
              className="w-full p-3.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-600 leading-relaxed"
            />
          </div>

          {/* Consigna 3 */}
          <div>
            <label htmlFor="report-bio" className="block text-sm font-bold text-slate-900">
              3. Control de bioproceso en la balsa
            </label>
            <p className="text-xs text-slate-600 mt-0.5 mb-2">
              Define variables operativas críticas: aireación / O₂ disuelto, pH, temperatura, cofactores (NADH/Fe) y relación de nutrientes N/P.
            </p>
            <textarea
              id="report-bio"
              rows={4}
              value={draft.bioprocessControl}
              onChange={(e) => onChangeDraft({ ...draft, bioprocessControl: e.target.value })}
              placeholder="Ej.: Se requiere mantener aireación continua (O₂ disuelto > 2–4 mg/L), pH entre 6.5 y 7.5, temperatura entre 25 y 30 °C..."
              className="w-full p-3.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-emerald-600 leading-relaxed"
            />
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleEvaluateRubric}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
          >
            <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
            <span>Evaluar con Rúbrica</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Informe copiado</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copiar informe</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exportar (.txt)</span>
            </button>
          </div>
        </div>

        {/* Rubric Assessment Matrix */}
        {showRubric && (
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Resultado de Autoevaluación por Rúbrica
              </h3>
              <span
                className={`font-mono text-sm font-bold tabular-nums ${
                  passedCount >= 5 ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                {passedCount}/{rubricResults.length} criterios cubiertos ·{' '}
                {passedCount === 6
                  ? 'Logrado'
                  : passedCount >= 4
                  ? 'En desarrollo'
                  : 'Requiere ampliación'}
              </span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-slate-50">
              {rubricResults.map((crit) => (
                <div key={crit.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-slate-500">{crit.section}</div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">{crit.title}</div>
                    {!crit.passed && (
                      <p className="text-xs text-amber-800 mt-1">{crit.missingHint}</p>
                    )}
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${
                      crit.passed ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {crit.passed ? '● Presente' : '▲ Faltante'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Next Action */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => {
            if (passedCount >= 5 && !isCompleted) onMarkCompleted();
            onGoToNext();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Ir a Evaluación Diagnóstica</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
