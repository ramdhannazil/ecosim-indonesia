import { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  CloudRainWind,
  Lock,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { formatRupiah } from '../utils/simulationEngine';

export default function BriefingModal({
  isOpen,
  moduleData,
  levelData,
  onClose,
  onLockAndEnterLab,
  highContrast,
}) {
  const [selectedHypothesisId, setSelectedHypothesisId] = useState(null);

  if (!isOpen || !moduleData || !levelData) return null;

  const selectedHypothesis = moduleData.hypotheses.find(
    (h) => h.id === selectedHypothesisId
  );

  const handleConfirm = () => {
    if (!selectedHypothesis) return;
    onLockAndEnterLab(selectedHypothesis);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="briefing-modal-title"
    >
      <div
        className={`w-full max-w-2xl rounded-[12px] border p-4 shadow-2xl sm:p-5 ${
          highContrast
            ? 'border-yellow-400/60 bg-zinc-950 text-zinc-100'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/70 pb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider hc-badge-accent border-emerald-200 bg-emerald-50 text-primary">
              <Sparkles className="h-3 w-3" />
              <span>Briefing Misi · {moduleData.region}</span>
            </div>
            <h2
              id="briefing-modal-title"
              className="mt-1 font-heading text-lg font-extrabold sm:text-xl"
            >
              {moduleData.title}
            </h2>
            <p
              className={`text-xs font-semibold ${
                highContrast ? 'text-yellow-400' : 'text-secondary'
              }`}
            >
              {levelData.name} — {levelData.shockLabel}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup briefing"
            className={`rounded-[10px] p-1.5 transition ${
              highContrast
                ? 'bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Parameter Awal Misi */}
        <div className="mt-3">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 hc-text-muted">
            Parameter Awal Misi
          </h3>
          <div className="mt-1.5 grid gap-2.5 sm:grid-cols-3">
            <div
              className={`hc-surface-muted rounded-[10px] border px-3 py-2.5 ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-900'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hc-text-muted">
                <CloudRainWind className="h-3.5 w-3.5 text-secondary" />
                <span>Tekanan Awal</span>
              </div>
              <p className="mt-0.5 font-mono text-sm font-bold tabular-nums">
                {moduleData.primaryMetricConfig.baselineStart}{' '}
                {moduleData.primaryMetricConfig.unit}
              </p>
            </div>

            <div
              className={`hc-surface-muted rounded-[10px] border px-3 py-2.5 ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-900'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hc-text-muted">
                <Banknote className="h-3.5 w-3.5 text-primary" />
                <span>Batas Anggaran</span>
              </div>
              <p className="mt-0.5 font-mono text-sm font-bold tabular-nums">
                {formatRupiah(levelData.budgetLimit)}
              </p>
            </div>

            <div
              className={`hc-surface-muted rounded-[10px] border px-3 py-2.5 ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-900'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hc-text-muted">
                <ShieldAlert className="h-3.5 w-3.5 text-crisis" />
                <span>Target Risiko Maks</span>
              </div>
              <p className="mt-0.5 font-mono text-sm font-bold tabular-nums">
                ≤ {levelData.targets.maxRisk}%
              </p>
            </div>
          </div>
        </div>

        {/* 3 Pilihan Hipotesis Awal (Kartu Radio) */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-500 hc-text-muted">
              Pilih & Kunci Hipotesis Awal
            </h3>
            <span className="text-[11px] font-medium text-slate-500 hc-text-muted">
              Wajib pilih 1 sebelum masuk lab
            </span>
          </div>

          <div
            className="mt-1.5 space-y-2"
            role="radiogroup"
            aria-label="Pilihan Hipotesis Awal"
          >
            {moduleData.hypotheses.map((hyp) => {
              const isSelected = selectedHypothesisId === hyp.id;
              return (
                <label
                  key={hyp.id}
                  className={`flex cursor-pointer items-start gap-2.5 rounded-[10px] border px-3 py-2.5 transition ${
                    isSelected
                      ? highContrast
                        ? 'border-yellow-400 bg-zinc-900 ring-2 ring-yellow-400/40'
                        : 'border-primary bg-emerald-50/60 ring-2 ring-primary/25'
                      : highContrast
                        ? 'border-yellow-400/25 bg-zinc-900/60 hover:border-yellow-400/60'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="briefing-hypothesis"
                    value={hyp.id}
                    checked={isSelected}
                    onChange={() => setSelectedHypothesisId(hyp.id)}
                    className="mt-0.5 h-4 w-4 accent-emerald-600"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold sm:text-sm">
                        {hyp.title}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          highContrast
                            ? 'bg-zinc-800 text-yellow-300'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {hyp.tag}
                      </span>
                    </div>
                    <p
                      className={`hc-text-muted mt-0.5 text-[11px] leading-snug ${
                        highContrast ? 'text-zinc-300' : 'text-slate-600'
                      }`}
                    >
                      {hyp.description}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3">
          <button
            type="button"
            onClick={onClose}
            className={`rounded-[10px] border px-4 py-2 text-xs font-bold transition ${
              highContrast
                ? 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Kembali
          </button>

          <button
            type="button"
            disabled={!selectedHypothesis}
            onClick={handleConfirm}
            className={`hc-btn-primary inline-flex items-center gap-2 rounded-[10px] px-4 py-2 text-xs font-bold shadow-sm transition disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm ${
              highContrast
                ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                : 'bg-primary text-white hover:bg-emerald-700'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Kunci Hipotesis &amp; Masuk Lab</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
