import React from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ACADEMIC_REFERENCES } from '../data/biodegradationData';

interface ReferencesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReferencesModal: React.FC<ReferencesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="refs-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 sm:p-8 shadow-lg">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-mono text-emerald-700 font-medium">
              Base bibliográfica y curricular
            </p>
            <h2 id="refs-modal-title" className="text-xl font-bold text-slate-900 mt-1">
              Referencias Académicas Fundamentales
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Cerrar referencias"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="divide-y divide-slate-200 mt-2">
          {ACADEMIC_REFERENCES.map((ref, idx) => (
            <article key={ref.id} className="py-5">
              <div className="text-xs font-mono text-slate-500 mb-1.5">
                Fuente 0{idx + 1} · Formato APA 7.ª ed.
              </div>
              <p className="text-sm sm:text-base font-medium text-slate-900 leading-relaxed">
                {ref.citation}
              </p>
              {ref.doiOrUrl && (
                <a
                  href={ref.doiOrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-700 hover:underline mt-1.5"
                >
                  <span>{ref.doiOrUrl}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
              <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                {ref.contribution}
              </p>
            </article>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            Diseño instruccional basado en el Marco Conversacional de Diana Laurillard.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Volver al módulo
          </button>
        </div>
      </div>
    </div>
  );
};
