import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  FlaskConical,
  Play,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { evaluateSimulation, SEQUENCE_CHALLENGE_CARDS } from '../data/biodegradationData';
import { EnzymeId, SequenceCard, SimulationConfig, SubstrateId } from '../types/biodegradation';

interface Module3PracticeProps {
  isCompleted: boolean;
  onMarkCompleted: () => void;
  onGoToNext: () => void;
}

const DEFAULT_CONFIG: SimulationConfig = {
  substrate: 'naphthalene',
  enzyme: 'naphthalene_dioxygenase',
  oxygenPresent: true,
  cofactorsPresent: true,
  ph: 7.0,
  temperature: 28,
};

const ENZYME_OPTIONS: { id: EnzymeId; label: string; tag: string }[] = [
  { id: 'naphthalene_dioxygenase', label: 'Naftaleno 1,2-dioxigenasa', tag: 'EC 1.14.12.12' },
  { id: 'salicylate_hydroxylase', label: 'Salicilato 1-monooxigenasa', tag: 'EC 1.14.13.1' },
  { id: 'catechol_1_2_dioxygenase', label: 'Catecol 1,2-dioxigenasa (Orto)', tag: 'Fe³⁺ · Intradiol' },
  { id: 'catechol_2_3_dioxygenase', label: 'Catecol 2,3-dioxigenasa (Meta)', tag: 'Fe²⁺ · Extradiol' },
  { id: 'benzoyl_coa_reductase', label: 'Benzoil-CoA reductasa', tag: 'Anaeróbica' },
];

function getInitialShuffledCards(): SequenceCard[] {
  const order = [2, 0, 4, 1, 5, 3];
  return order.map((idx) => SEQUENCE_CHALLENGE_CARDS[idx]);
}

export const Module3Practice: React.FC<Module3PracticeProps> = ({
  isCompleted,
  onMarkCompleted,
  onGoToNext,
}) => {
  const [config, setConfig] = useState<SimulationConfig>(DEFAULT_CONFIG);
  const [hasSimulated, setHasSimulated] = useState<boolean>(false);
  const [cards, setCards] = useState<SequenceCard[]>(getInitialShuffledCards);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [sequenceChecked, setSequenceChecked] = useState<boolean>(false);

  const outcome = useMemo(() => evaluateSimulation(config), [config]);

  const handleRunSimulation = () => {
    setHasSimulated(true);
    if (outcome.status === 'nominal' && !isCompleted) {
      onMarkCompleted();
    }
  };

  const applyPreset = (preset: 'ortho' | 'meta' | 'anoxic') => {
    setHasSimulated(true);
    if (preset === 'ortho') {
      setConfig({
        substrate: 'catechol',
        enzyme: 'catechol_1_2_dioxygenase',
        oxygenPresent: true,
        cofactorsPresent: true,
        ph: 7.1,
        temperature: 28,
      });
    } else if (preset === 'meta') {
      setConfig({
        substrate: 'catechol',
        enzyme: 'catechol_2_3_dioxygenase',
        oxygenPresent: true,
        cofactorsPresent: true,
        ph: 7.2,
        temperature: 30,
      });
    } else {
      setConfig({
        substrate: 'naphthalene',
        enzyme: 'naphthalene_dioxygenase',
        oxygenPresent: false,
        cofactorsPresent: true,
        ph: 7.0,
        temperature: 28,
      });
    }
  };

  const moveCard = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= cards.length) return;
    const copy = [...cards];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    setCards(copy);
    setSequenceChecked(false);
  };

  const handleDrop = (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const copy = [...cards];
    const [removed] = copy.splice(draggedIndex, 1);
    copy.splice(targetIndex, 0, removed);
    setCards(copy);
    setDraggedIndex(null);
    setSequenceChecked(false);
  };

  const shuffleCards = () => {
    const copy = [...SEQUENCE_CHALLENGE_CARDS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setSequenceChecked(false);
  };

  const correctSequenceCount = cards.filter(
    (card, index) => card.correctOrder === index + 1
  ).length;

  const handleCheckSequence = () => {
    setSequenceChecked(true);
    if (correctSequenceCount === cards.length && !isCompleted) {
      onMarkCompleted();
    }
  };

  const statusTone =
    outcome.status === 'nominal'
      ? {
          text: 'text-emerald-700',
          bg: 'bg-emerald-50 border-emerald-200',
          stroke: '#059669',
        }
      : outcome.status === 'warning'
      ? {
          text: 'text-amber-800',
          bg: 'bg-amber-50 border-amber-200',
          stroke: '#D97706',
        }
      : {
          text: 'text-rose-700',
          bg: 'bg-rose-50 border-rose-200',
          stroke: '#DC2626',
        };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-3xl">
          <div className="text-xs font-mono text-emerald-700 font-medium">
            Módulo 03 · Pilar de Práctica (Laurillard)
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            Laboratorio Virtual: Simulador Enzimático y Ruta Catabólica
          </h1>
          <p className="text-slate-600 mt-2.5 text-base leading-relaxed">
            Configura el sustrato, la enzima de <span className="italic">Pseudomonas</span> y las
            variables fisicoquímicas del medio para analizar la viabilidad termodinámica y evitar la
            acumulación de intermediarios tóxicos.
          </p>
        </div>

        <div className="shrink-0">
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Práctica completada
            </span>
          ) : (
            <span className="text-xs font-mono text-slate-500">
              Logra una reacción nominal o completa la secuencia
            </span>
          )}
        </div>
      </section>

      {/* Lab 1: Bioreactor Simulator (2-Zone Sandbox) */}
      <section aria-labelledby="sim-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
            <div>
              <h2 id="sim-heading" className="text-xl font-bold text-slate-900">
                01. Simulador de Biorreacción Enzimática
              </h2>
              <p className="text-sm text-slate-600">
                Ensaya combinaciones válidas e inválidas para observar su fundamento químico.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => applyPreset('ortho')}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md transition-colors whitespace-nowrap"
            >
              Ensayo Orto óptimo
            </button>
            <button
              type="button"
              onClick={() => applyPreset('meta')}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md transition-colors whitespace-nowrap"
            >
              Ensayo Meta óptimo
            </button>
            <button
              type="button"
              onClick={() => applyPreset('anoxic')}
              className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md transition-colors whitespace-nowrap"
            >
              Simular fallo anóxico
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-start">
          {/* Left Control Column */}
          <div className="lg:col-span-5 space-y-6 bg-slate-50 border border-slate-200 rounded-xl p-5">
            {/* Substrate Selector */}
            <div>
              <label className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                1. Sustrato aromático inicial
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-lg">
                {(
                  [
                    { id: 'naphthalene', label: 'Naftaleno (C₁₀H₈)' },
                    { id: 'catechol', label: 'Catecol (C₆H₆O₂)' },
                  ] as { id: SubstrateId; label: string }[]
                ).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setConfig((c) => ({ ...c, substrate: sub.id }));
                      setHasSimulated(true);
                    }}
                    className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      config.substrate === sub.id
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Enzyme Selector */}
            <div>
              <label htmlFor="enzyme-select" className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                2. Sistema enzimático seleccionado
              </label>
              <select
                id="enzyme-select"
                value={config.enzyme}
                onChange={(e) => {
                  setConfig((c) => ({ ...c, enzyme: e.target.value as EnzymeId }));
                  setHasSimulated(true);
                }}
                className="w-full px-3 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-600"
              >
                {ENZYME_OPTIONS.map((enz) => (
                  <option key={enz.id} value={enz.id}>
                    {enz.label} ({enz.tag})
                  </option>
                ))}
              </select>
            </div>

            {/* Oxygen & Cofactors Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                  3. Oxígeno disuelto (O₂)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setConfig((c) => ({ ...c, oxygenPresent: !c.oxygenPresent }));
                    setHasSimulated(true);
                  }}
                  className={`w-full px-3 py-2 text-xs font-semibold rounded-lg border transition-colors text-left ${
                    config.oxygenPresent
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  {config.oxygenPresent ? '● Aeróbico (6.5 mg/L)' : '✖ Anóxico (0.0 mg/L)'}
                </button>
              </div>

              <div>
                <span className="block text-xs font-mono font-semibold text-slate-600 mb-2">
                  4. Cofactores (NADH / Fe)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setConfig((c) => ({ ...c, cofactorsPresent: !c.cofactorsPresent }));
                    setHasSimulated(true);
                  }}
                  className={`w-full px-3 py-2 text-xs font-semibold rounded-lg border transition-colors text-left ${
                    config.cofactorsPresent
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-amber-50 border-amber-300 text-amber-900'
                  }`}
                >
                  {config.cofactorsPresent ? '● Presentes (NADH + Fe)' : '▲ Ausentes (0 mM)'}
                </button>
              </div>
            </div>

            {/* pH Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="ph-slider" className="font-mono font-semibold text-slate-600">
                  5. pH del medio (óptimo 6.5–7.5)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  pH {config.ph.toFixed(1)}
                </span>
              </div>
              <input
                id="ph-slider"
                type="range"
                min={3.5}
                max={10.0}
                step={0.1}
                value={config.ph}
                onChange={(e) => {
                  setConfig((c) => ({ ...c, ph: parseFloat(e.target.value) }));
                  setHasSimulated(true);
                }}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-0.5">
                <span>3.5 (Ácido)</span>
                <span>7.0 (Neutro)</span>
                <span>10.0 (Alcalino)</span>
              </div>
            </div>

            {/* Temperature Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label htmlFor="temp-slider" className="font-mono font-semibold text-slate-600">
                  6. Temperatura (óptimo 25–32 °C)
                </label>
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  {config.temperature} °C
                </span>
              </div>
              <input
                id="temp-slider"
                type="range"
                min={8}
                max={60}
                step={1}
                value={config.temperature}
                onChange={(e) => {
                  setConfig((c) => ({ ...c, temperature: parseInt(e.target.value, 10) }));
                  setHasSimulated(true);
                }}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-0.5">
                <span>8 °C</span>
                <span>28 °C</span>
                <span>60 °C</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Ejecutar Ensayo</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfig(DEFAULT_CONFIG);
                  setHasSimulated(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>

          {/* Right Stage: Live Reaction Schematic + Tabular Telemetry + Intrinsic Feedback */}
          <div className="lg:col-span-7 space-y-6">
            {/* Metric Ribbon */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-mono text-slate-500">Estado de reacción</div>
                <div className={`text-sm font-bold mt-1.5 ${statusTone.text}`}>
                  {outcome.statusLabel}
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-mono text-slate-500">Eficiencia de conversión</div>
                <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums mt-1">
                  {outcome.efficiencyPct}
                  <span className="text-xs text-slate-500 ml-1">%</span>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-mono text-slate-500">Consumo específico O₂</div>
                <div className="text-2xl font-mono font-bold text-slate-900 tabular-nums mt-1">
                  {outcome.oxygenUptakeRate.toFixed(1)}
                  <span className="text-xs text-slate-500 ml-1">mg/L·h</span>
                </div>
              </div>
            </div>

            {/* Interactive SVG Bioreaction Flow Stage */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between text-xs font-mono text-slate-500 pb-3 border-b border-slate-200">
                <span>Cámara de catálisis enzimática</span>
                <span>{outcome.pathwayLabel}</span>
              </div>

              <div className="py-5">
                <svg
                  viewBox="0 0 600 135"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Esquema de flujo de reacción en cámara enzimática"
                >
                  {/* Substrate Box */}
                  <rect x="10" y="30" width="150" height="72" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="85" y="58" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">SUSTRATO</text>
                  <text x="85" y="79" textAnchor="middle" fontSize="13" fill="#0F172A" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                    {config.substrate === 'naphthalene' ? 'Naftaleno (C₁₀H₈)' : 'Catecol (C₆H₆O₂)'}
                  </text>

                  {/* Flow line 1 */}
                  <line
                    x1="165"
                    y1="66"
                    x2="225"
                    y2="66"
                    stroke={statusTone.stroke}
                    strokeWidth="2.5"
                    className={outcome.status === 'nominal' ? 'animate-flow' : ''}
                  />

                  {/* Enzyme Vessel Node */}
                  <rect
                    x="228"
                    y="18"
                    width="154"
                    height="96"
                    rx="10"
                    fill="#FFFFFF"
                    stroke={statusTone.stroke}
                    strokeWidth="2"
                  />
                  <text x="305" y="42" textAnchor="middle" fontSize="10" fill={statusTone.stroke} fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                    {config.oxygenPresent ? 'O₂ DISPONIBLE' : 'SIN O₂'} · pH {config.ph.toFixed(1)}
                  </text>
                  <text x="305" y="64" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                    {ENZYME_OPTIONS.find((e) => e.id === config.enzyme)?.label.split(' ')[0]}{' '}
                    {ENZYME_OPTIONS.find((e) => e.id === config.enzyme)?.label.split(' ')[1] ?? ''}
                  </text>
                  <text x="305" y="83" textAnchor="middle" fontSize="10" fill="#475569" fontFamily="IBM Plex Mono, monospace">
                    {config.temperature} °C · {config.cofactorsPresent ? 'Cofactores OK' : 'Sin cofactores'}
                  </text>

                  {/* Flow line 2 */}
                  <line
                    x1="386"
                    y1="66"
                    x2="436"
                    y2="66"
                    stroke={statusTone.stroke}
                    strokeWidth="2.5"
                    className={outcome.status === 'nominal' ? 'animate-flow' : ''}
                  />

                  {/* Product Box */}
                  <rect x="440" y="30" width="150" height="72" rx="8" fill="#FFFFFF" stroke={statusTone.stroke} strokeWidth="1.5" />
                  <text x="515" y="56" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily="IBM Plex Mono, monospace">
                    {outcome.productFormula}
                  </text>
                  <text x="515" y="77" textAnchor="middle" fontSize="11" fill="#0F172A" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                    {outcome.productName.length > 22
                      ? `${outcome.productName.slice(0, 22)}…`
                      : outcome.productName}
                  </text>
                </svg>
              </div>
            </div>

            {/* Intrinsic Biochemical Feedback Panel */}
            <div className={`border rounded-xl p-5 space-y-3 ${statusTone.bg}`}>
              <div className="flex items-start gap-2.5">
                {outcome.status === 'nominal' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : outcome.status === 'warning' ? (
                  <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    Producto resultante: {outcome.productName} ({outcome.productFormula})
                  </div>
                  <p className="text-sm text-slate-800 mt-1.5 leading-relaxed">
                    {outcome.chemicalExplanation}
                  </p>
                </div>
              </div>

              {outcome.toxicIntermediate && (
                <div className="pt-3 border-t border-slate-900/10 text-xs sm:text-sm text-slate-900">
                  <span className="font-bold">Riesgo / intermediario acumulado: </span>
                  {outcome.toxicIntermediate}
                </div>
              )}

              {!hasSimulated && (
                <div className="text-xs font-mono text-slate-600 pt-1">
                  Modifica cualquier parámetro o pulsa «Ejecutar Ensayo» para registrar tu prueba en el laboratorio.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Lab 2: Order the Catabolic Pathway Challenge */}
      <section aria-labelledby="sequence-heading" className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 id="sequence-heading" className="text-xl font-bold text-slate-900">
              02. Desafío: Ordena la Ruta Catabólica del Naftaleno
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Arrastra las tarjetas o usa las flechas para ordenar los 6 pasos desde el hidrocarburo inicial hasta la mineralización.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
              Puntaje: {sequenceChecked ? `${correctSequenceCount}/${cards.length}` : '—/6'}
            </span>
            <button
              type="button"
              onClick={shuffleCards}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mezclar</span>
            </button>
            <button
              type="button"
              onClick={handleCheckSequence}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
            >
              Verificar orden
            </button>
          </div>
        </div>

        <ol className="mt-6 space-y-2.5">
          {cards.map((card, index) => {
            const isCorrectPos = sequenceChecked && card.correctOrder === index + 1;
            const isWrongPos = sequenceChecked && card.correctOrder !== index + 1;

            return (
              <li
                key={card.id}
                draggable
                onDragStart={() => setDraggedIndex(index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(index)}
                className={`flex items-center justify-between gap-4 p-4 rounded-xl border transition-colors cursor-grab active:cursor-grabbing ${
                  isCorrectPos
                    ? 'bg-emerald-50/70 border-emerald-400'
                    : isWrongPos
                    ? 'bg-rose-50/70 border-rose-300'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-sm font-bold text-slate-500 tabular-nums w-7 shrink-0">
                    0{index + 1}.
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-sm sm:text-base font-bold text-slate-900">
                        {card.label}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{card.formula}</span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{card.enzymeHint}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {sequenceChecked && (
                    <span
                      className={`text-xs font-mono font-semibold mr-2 whitespace-nowrap ${
                        isCorrectPos ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrectPos ? '● Correcto' : `✖ Va en #${card.correctOrder}`}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => moveCard(index, -1)}
                    disabled={index === 0}
                    className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                    aria-label={`Subir ${card.label}`}
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveCard(index, 1)}
                    disabled={index === cards.length - 1}
                    className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-600 hover:text-slate-900 disabled:opacity-35"
                    aria-label={`Bajar ${card.label}`}
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>

        {sequenceChecked && (
          <div className="mt-5 pt-4 border-t border-slate-200 text-sm">
            {correctSequenceCount === cards.length ? (
              <p className="font-semibold text-emerald-800">
                ● Secuencia completa validada (6/6): dominas el flujo desde la activación por naftaleno dioxigenasa hasta la mineralización en el ciclo de Krebs.
              </p>
            ) : (
              <p className="text-slate-700">
                Tienes <span className="font-semibold">{correctSequenceCount} de 6</span> etapas en su posición correcta. Recuerda que primero ocurre la dihidroxilación <span className="italic">cis</span>, luego la rearomatización a 1,2-dihidroxinaftaleno, después la ruptura a salicilato y la descarboxilación a catecol.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Next Action */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={() => {
            if (!isCompleted) onMarkCompleted();
            onGoToNext();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <span>Ir al Caso de Industria Alimentaria</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
