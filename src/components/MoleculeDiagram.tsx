import React from 'react';
import { MoleculeKey } from '../types/biodegradation';

interface MoleculeDiagramProps {
  molecule: MoleculeKey;
  className?: string;
}

/**
 * Clean, crisp skeletal chemical structure diagrams rendered in inline SVG.
 * Uses consistent stroke weights, clear functional group labels, and emerald/slate scientific styling.
 */
export const MoleculeDiagram: React.FC<MoleculeDiagramProps> = ({ molecule, className = '' }) => {
  const strokeMain = '#0F172A';
  const strokeAccent = '#059669';
  const strokeCleavage = '#DC2626';

  switch (molecule) {
    case 'naphthalene':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura química del naftaleno">
          {/* Left benzene ring */}
          <polygon
            points="50,40 85,20 120,40 120,80 85,100 50,80"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Right benzene ring */}
          <polygon
            points="120,40 155,20 190,40 190,80 155,100 120,80"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Conjugated double bonds */}
          <line x1="57" y1="45" x2="57" y2="75" stroke={strokeMain} strokeWidth="2" />
          <line x1="85" y1="28" x2="112" y2="44" stroke={strokeMain} strokeWidth="2" />
          <line x1="85" y1="92" x2="112" y2="76" stroke={strokeMain} strokeWidth="2" />
          <line x1="127" y1="44" x2="155" y2="28" stroke={strokeMain} strokeWidth="2" />
          <line x1="183" y1="45" x2="183" y2="75" stroke={strokeMain} strokeWidth="2" />
          <line x1="127" y1="76" x2="155" y2="92" stroke={strokeMain} strokeWidth="2" />
          <text x="196" y="34" fontSize="11" fill={strokeAccent} fontWeight="600" fontFamily="IBM Plex Mono, monospace">C1</text>
          <text x="196" y="88" fontSize="11" fill={strokeAccent} fontWeight="600" fontFamily="IBM Plex Mono, monospace">C2</text>
          <text x="120" y="122" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">C₁₀H₈ · Bicíclico planar (10 e⁻ π)</text>
        </svg>
      );

    case 'cis-dihydrodiol':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura química del cis-1,2-dihidroxi-1,2-dihidronaftaleno">
          {/* Left aromatic ring */}
          <polygon
            points="45,40 80,20 115,40 115,80 80,100 45,80"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="60" r="19" fill="none" stroke={strokeMain} strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Right non-aromatic cyclohexadiene ring */}
          <polygon
            points="115,40 150,20 185,40 185,80 150,100 115,80"
            fill="none"
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="122" y1="76" x2="148" y2="92" stroke={strokeMain} strokeWidth="2" />
          {/* cis-OH wedges */}
          <polygon points="185,40 212,26 215,32" fill={strokeAccent} />
          <polygon points="185,80 212,92 215,86" fill={strokeAccent} />
          <text x="219" y="31" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="219" y="95" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="125" y="122" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">cis-Dihidrodiol (C₁₀H₁₀O₂)</text>
        </svg>
      );

    case 'dihydroxynaphthalene':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura química del 1,2-dihidroxinaftaleno">
          <polygon points="45,40 80,20 115,40 115,80 80,100 45,80" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="115,40 150,20 185,40 185,80 150,100 115,80" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="52" y1="45" x2="52" y2="75" stroke={strokeMain} strokeWidth="2" />
          <line x1="80" y1="28" x2="107" y2="44" stroke={strokeMain} strokeWidth="2" />
          <line x1="80" y1="92" x2="107" y2="76" stroke={strokeMain} strokeWidth="2" />
          <line x1="122" y1="44" x2="150" y2="28" stroke={strokeMain} strokeWidth="2" />
          <line x1="178" y1="45" x2="178" y2="75" stroke={strokeMain} strokeWidth="2" />
          <line x1="122" y1="76" x2="150" y2="92" stroke={strokeMain} strokeWidth="2" />
          <line x1="185" y1="40" x2="210" y2="28" stroke={strokeAccent} strokeWidth="2.5" />
          <line x1="185" y1="80" x2="210" y2="92" stroke={strokeAccent} strokeWidth="2.5" />
          <text x="215" y="31" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="215" y="96" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="125" y="122" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">1,2-Dihidroxinaftaleno (Rearomatizado)</text>
        </svg>
      );

    case 'salicylate':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura química del salicilato">
          <polygon points="65,42 100,22 135,42 135,82 100,102 65,82" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="100" cy="62" r="19" fill="none" stroke={strokeMain} strokeWidth="1.8" />
          {/* Carboxylate */}
          <line x1="135" y1="42" x2="165" y2="28" stroke={strokeAccent} strokeWidth="2.5" />
          <text x="170" y="32" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">COO⁻</text>
          {/* Hydroxyl */}
          <line x1="135" y1="82" x2="165" y2="95" stroke={strokeAccent} strokeWidth="2.5" />
          <text x="170" y="100" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="130" y="122" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">Salicilato (C₇H₅O₃⁻) + Piruvato liberado</text>
        </svg>
      );

    case 'catechol':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura química del catecol con sitios de escisión orto y meta">
          <polygon points="65,42 100,22 135,42 135,82 100,102 65,82" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="100" cy="62" r="19" fill="none" stroke={strokeMain} strokeWidth="1.8" />
          <line x1="135" y1="42" x2="165" y2="28" stroke={strokeAccent} strokeWidth="2.5" />
          <line x1="135" y1="82" x2="165" y2="95" stroke={strokeAccent} strokeWidth="2.5" />
          <text x="170" y="32" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <text x="170" y="100" fontSize="13" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          {/* Ortho cleavage marker between C1-C2 */}
          <line x1="125" y1="62" x2="148" y2="62" stroke={strokeCleavage} strokeWidth="2" strokeDasharray="3 2" />
          <text x="152" y="65" fontSize="10" fill={strokeCleavage} fontWeight="600" fontFamily="IBM Plex Mono, monospace">orto</text>
          {/* Meta cleavage marker between C2-C3 */}
          <line x1="112" y1="85" x2="128" y2="103" stroke="#D97706" strokeWidth="2" strokeDasharray="3 2" />
          <text x="131" y="109" fontSize="10" fill="#B45309" fontWeight="600" fontFamily="IBM Plex Mono, monospace">meta</text>
          <text x="120" y="124" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">Catecol (C₆H₆O₂) · Nodo de convergencia</text>
        </svg>
      );

    case 'muconate':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura del ácido cis,cis-mucónico">
          <polyline points="55,40 85,22 120,40 120,78 85,96 55,78" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="88" y1="29" x2="114" y2="44" stroke={strokeAccent} strokeWidth="2" />
          <line x1="88" y1="89" x2="114" y2="74" stroke={strokeAccent} strokeWidth="2" />
          <text x="20" y="42" fontSize="11" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">⁻OOC</text>
          <text x="20" y="84" fontSize="11" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">⁻OOC</text>
          <text x="135" y="122" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">cis,cis-Muconato (vía β-cetoadipato)</text>
        </svg>
      );

    case 'hmsa':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Estructura del semialdehído 2-hidroximucónico">
          <polyline points="55,75 88,52 124,72 158,48 194,68" fill="none" stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="90" y1="59" x2="120" y2="76" stroke="#D97706" strokeWidth="2" />
          <line x1="160" y1="55" x2="190" y2="72" stroke="#D97706" strokeWidth="2" />
          <text x="20" y="82" fontSize="11" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">⁻OOC</text>
          <text x="198" y="72" fontSize="12" fill="#B45309" fontWeight="700" fontFamily="IBM Plex Mono, monospace">CHO</text>
          <text x="82" y="38" fontSize="11" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">OH</text>
          <line x1="88" y1="52" x2="88" y2="41" stroke={strokeAccent} strokeWidth="2" />
          <text x="130" y="116" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">Semialdehído 2-hidroximucónico (375 nm)</text>
        </svg>
      );

    case 'krebs':
      return (
        <svg viewBox="0 0 260 130" className={`w-full max-w-[260px] h-auto ${className}`} role="img" aria-label="Mineralización en ciclo de Krebs">
          <circle cx="130" cy="58" r="34" fill="none" stroke={strokeAccent} strokeWidth="2.5" strokeDasharray="8 4" />
          <polygon points="161,50 169,58 159,62" fill={strokeAccent} />
          <polygon points="99,66 91,58 101,54" fill={strokeAccent} />
          <text x="130" y="55" textAnchor="middle" fontSize="11" fill={strokeMain} fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Ciclo TCA</text>
          <text x="130" y="70" textAnchor="middle" fontSize="10" fill="#475569" fontFamily="IBM Plex Mono, monospace">NADH · ATP</text>
          <text x="42" y="54" textAnchor="middle" fontSize="11" fill={strokeMain} fontWeight="600" fontFamily="IBM Plex Mono, monospace">Acetil-CoA</text>
          <text x="218" y="54" textAnchor="middle" fontSize="11" fill={strokeAccent} fontWeight="700" fontFamily="IBM Plex Mono, monospace">CO₂ + H₂O</text>
          <text x="130" y="118" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono, monospace">Mineralización total inocua</text>
        </svg>
      );
  }
};
