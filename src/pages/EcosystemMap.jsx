import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  Layers,
  ShieldAlert,
  Target,
} from 'lucide-react';
import { formatRupiah } from '../utils/simulationEngine';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'perkotaan', label: 'Perkotaan' },
  { id: 'energi', label: 'Energi' },
  { id: 'pesisir', label: 'Pesisir' },
  { id: 'hutan', label: 'Hutan' },
];

const MODULE_META = {
  'jabodetabek-polusi': {
    filterGroup: 'perkotaan',
    statusLabel: 'Kritis',
    statusTone: 'red',
    pastelBg: 'bg-slate-100/90',
  },
  'sumba-energi': {
    filterGroup: 'energi',
    statusLabel: 'Transisi',
    statusTone: 'sky',
    pastelBg: 'bg-emerald-50/90',
  },
  'pantura-rob': {
    filterGroup: 'pesisir',
    statusLabel: 'Siaga',
    statusTone: 'amber',
    pastelBg: 'bg-cyan-50/90',
  },
  'bantargebang-sampah': {
    filterGroup: 'perkotaan',
    statusLabel: 'Darurat',
    statusTone: 'red',
    pastelBg: 'bg-amber-50/90',
  },
  'kalimantan-gambut': {
    filterGroup: 'hutan',
    statusLabel: 'Kritis',
    statusTone: 'red',
    pastelBg: 'bg-teal-50/90',
  },
};

function getStatusBadgeClasses(tone, highContrast) {
  if (highContrast) {
    return 'border-yellow-400/60 bg-yellow-400/20 text-yellow-300';
  }
  switch (tone) {
    case 'red':
      return 'border-red-200 bg-red-50 text-crisis';
    case 'amber':
      return 'border-amber-200 bg-amber-50 text-accent';
    case 'sky':
      return 'border-sky-200 bg-sky-50 text-secondary';
    default:
      return 'border-emerald-200 bg-emerald-50 text-primary';
  }
}

export default function EcosystemMap({
  modules,
  selectedModuleId,
  onSelectModule,
  labMode,
  onChangeLabMode,
  categoryFilter,
  onChangeCategoryFilter,
  moduleProgress,
  onStartLevel,
  highContrast,
}) {
  const filteredModules = modules.filter((mod) => {
    if (categoryFilter === 'all') return true;
    return MODULE_META[mod.id]?.filterGroup === categoryFilter;
  });

  const activeModule =
    modules.find((m) => m.id === selectedModuleId) || modules[0];
  const mainMission = activeModule.levels[0];
  const isMissionDone =
    (moduleProgress[activeModule.id]?.completedLevels?.length ?? 0) >= 1;

  return (
    <div className="space-y-6">
      {/* Header & Mode Toggle + Filter Pills */}
      <section
        className={`hc-surface rounded-[12px] border p-5 shadow-sm sm:p-6 ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                highContrast ? 'text-yellow-400' : 'text-primary'
              }`}
            >
              Peta Ekosistem Nusantara
            </span>
            <h1 className="mt-1 font-heading text-2xl font-extrabold tracking-tight">
              Pilih Misi Pembelajaran Ekosistem
            </h1>
          </div>

          <div
            className={`inline-flex rounded-[12px] border p-1 ${
              highContrast
                ? 'border-yellow-400/40 bg-zinc-950'
                : 'border-slate-200 bg-slate-100'
            }`}
            role="tablist"
            aria-label="Mode Laboratorium"
          >
            <button
              type="button"
              role="tab"
              aria-selected={labMode === 'campaign'}
              onClick={() => onChangeLabMode('campaign')}
              className={`flex items-center gap-2 rounded-[10px] px-4 py-2 text-xs font-bold transition ${
                labMode === 'campaign'
                  ? highContrast
                    ? 'bg-yellow-400 text-zinc-950 shadow-sm'
                    : 'bg-white text-primary shadow-sm'
                  : highContrast
                    ? 'text-zinc-300 hover:text-yellow-300'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>Mode Misi (Dengan Briefing)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={labMode === 'sandbox'}
              onClick={() => onChangeLabMode('sandbox')}
              className={`flex items-center gap-2 rounded-[10px] px-4 py-2 text-xs font-bold transition ${
                labMode === 'sandbox'
                  ? highContrast
                    ? 'bg-yellow-400 text-zinc-950 shadow-sm'
                    : 'bg-white text-secondary shadow-sm'
                  : highContrast
                    ? 'text-zinc-300 hover:text-yellow-300'
                    : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              <span>Mode Sandbox (Langsung Lab)</span>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeCategoryFilter(cat.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? highContrast
                      ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                      : 'border-primary bg-primary text-white'
                    : highContrast
                      ? 'border-yellow-400/30 bg-zinc-950 text-zinc-300 hover:border-yellow-400'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid 5 Kolom Sejajar Kartu Modul Studi Kasus */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {filteredModules.map((mod) => {
          const isSelected = mod.id === activeModule.id;
          const meta = MODULE_META[mod.id] || {
            statusLabel: 'Siaga',
            statusTone: 'amber',
            pastelBg: 'bg-slate-50',
          };
          const modDone =
            (moduleProgress[mod.id]?.completedLevels?.length ?? 0) >= 1;

          return (
            <article
              key={mod.id}
              onClick={() => onSelectModule(mod.id)}
              className={`hc-surface group flex h-full cursor-pointer flex-col overflow-hidden rounded-[12px] border-2 transition-colors ${
                isSelected
                  ? highContrast
                    ? 'border-yellow-400 bg-zinc-900 shadow-md'
                    : 'border-primary bg-white shadow-md'
                  : highContrast
                    ? 'border-yellow-400/25 bg-zinc-900 hover:border-yellow-400/70'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  highContrast ? 'bg-zinc-950' : meta.pastelBg
                }`}
              >
                <img
                  src={mod.cardImage}
                  alt={mod.title}
                  className="h-28 w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm ${getStatusBadgeClasses(
                      meta.statusTone,
                      highContrast
                    )}`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {meta.statusLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-2.5 p-4">
                <div>
                  <p
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      highContrast ? 'text-yellow-400' : 'text-secondary'
                    }`}
                  >
                    {mod.region}
                  </p>
                  <h2 className="mt-1 font-heading text-sm font-bold leading-snug">
                    {mod.title}
                  </h2>
                  <p
                    className={`hc-text-muted mt-1 line-clamp-2 text-[11px] leading-relaxed ${
                      highContrast ? 'text-zinc-300' : 'text-slate-600'
                    }`}
                  >
                    {mod.shortDescription}
                  </p>
                </div>

                <div
                  className={`flex items-center justify-between border-t pt-2.5 text-[11px] ${
                    highContrast ? 'border-zinc-800' : 'border-slate-100'
                  }`}
                >
                  <span className="inline-flex items-center gap-1 text-slate-500 hc-text-muted">
                    <Clock className="h-3 w-3" />
                    {mod.estimatedDuration}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-bold ${
                      modDone || isSelected
                        ? highContrast
                          ? 'text-yellow-400'
                          : 'text-primary'
                        : highContrast
                          ? 'text-zinc-300'
                          : 'text-slate-700'
                    }`}
                  >
                    {modDone ? (
                      <>
                        <CheckCircle2 className="h-3 w-3" />
                        Selesai
                      </>
                    ) : isSelected ? (
                      'Dipilih ✓'
                    ) : (
                      'Pilih'
                    )}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Panel Misi Pembelajaran Utama (1 Misi per Ekosistem) */}
      <section
        className={`hc-surface rounded-[12px] border p-6 shadow-sm ${
          highContrast
            ? 'border-yellow-400/50 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                  highContrast
                    ? 'bg-yellow-400/20 text-yellow-300'
                    : 'bg-emerald-50 text-primary'
                }`}
              >
                Misi Utama · {activeModule.region}
              </span>
              {isMissionDone && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary hc-accent">
                  <CheckCircle2 className="h-4 w-4" />
                  Misi Selesai
                </span>
              )}
            </div>
            <h2 className="font-heading text-xl font-extrabold">
              {activeModule.title}
            </h2>
            <p className="max-w-2xl text-xs text-slate-600 hc-text-muted sm:text-sm">
              {activeModule.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5">
                <Target className="h-4 w-4 text-primary hc-accent" />
                Anggaran:{' '}
                <strong className="font-mono">
                  {formatRupiah(mainMission.budgetLimit)}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 text-crisis" />
                Target Risiko:{' '}
                <strong className="font-mono">
                  ≤ {mainMission.targets.maxRisk}%
                </strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStartLevel(activeModule, mainMission)}
            className={`hc-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm font-bold shadow-sm transition ${
              highContrast
                ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                : 'bg-primary text-white hover:bg-emerald-700'
            }`}
          >
            <span>
              {labMode === 'sandbox' ? 'Buka Lab Sandbox' : 'Mulai Misi'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
