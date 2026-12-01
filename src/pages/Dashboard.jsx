import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';

const MODULE_CARD_THEME = {
  'jabodetabek-polusi': {
    bg: 'bg-slate-100/90',
    statusLabel: 'Kritis',
    badgeClass: 'border-red-200 bg-white/95 text-crisis',
    dotClass: 'bg-crisis',
  },
  'sumba-energi': {
    bg: 'bg-emerald-50/90',
    statusLabel: 'Transisi',
    badgeClass: 'border-sky-200 bg-white/95 text-secondary',
    dotClass: 'bg-secondary',
  },
  'pantura-rob': {
    bg: 'bg-cyan-50/90',
    statusLabel: 'Siaga',
    badgeClass: 'border-amber-200 bg-white/95 text-accent',
    dotClass: 'bg-accent',
  },
  'bantargebang-sampah': {
    bg: 'bg-amber-50/90',
    statusLabel: 'Darurat',
    badgeClass: 'border-red-200 bg-white/95 text-crisis',
    dotClass: 'bg-crisis',
  },
  'kalimantan-gambut': {
    bg: 'bg-teal-50/90',
    statusLabel: 'Kritis',
    badgeClass: 'border-red-200 bg-white/95 text-crisis',
    dotClass: 'bg-crisis',
  },
};

export default function Dashboard({
  modules,
  userProfile,
  onSelectModuleFromMap,
  onOpenSimulationPage,
  highContrast,
}) {
  const [hoveredPinId, setHoveredPinId] = useState(null);

  return (
    <div className="space-y-10 py-2">
      {/* Hero + Peta Interaktif 5 Lokasi */}
      <section
        className={`hc-surface rounded-[16px] border p-6 shadow-sm sm:p-10 ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left: Hero Singkat + Tombol Mulai */}
          <div className="space-y-6 lg:col-span-5">
            <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              Perubahan besar dimulai dari{' '}
              <span className={highContrast ? 'text-yellow-400' : 'text-primary'}>
                eksperimen kecil.
              </span>
            </h1>

            <p
              className={`hc-text-muted text-sm leading-relaxed sm:text-base ${
                highContrast ? 'text-zinc-300' : 'text-slate-600'
              }`}
            >
              Pilih lokasi krisis di peta dan uji kebijakan sains terbaik Anda.
            </p>

            {/* Ringkasan Progres 1 Baris */}
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs font-bold tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className={`h-4 w-4 ${highContrast ? 'text-yellow-400' : 'text-primary'}`}
                />
                {userProfile.completedMissions}/5 Misi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className={`h-4 w-4 ${highContrast ? 'text-yellow-400' : 'text-secondary'}`}
                />
                {userProfile.explorationMinutes} mnt eksplorasi
              </span>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenSimulationPage}
                className={`hc-btn-primary inline-flex items-center gap-2 rounded-[12px] px-6 py-3.5 text-sm font-bold shadow-sm transition ${
                  highContrast
                    ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                    : 'bg-primary text-white hover:bg-emerald-700'
                }`}
              >
                <span>Mulai Simulasi</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right: Peta Indonesia Interaktif 5 Pin (/assets/peta.png.png) */}
          <div className="lg:col-span-7">
            <div
              className={`relative overflow-hidden rounded-[12px] border p-4 ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-950'
                  : 'border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50/40'
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px]">
                <img
                  src="/assets/peta.png"
                  alt="Peta Indonesia Interaktif 5 Lokasi Krisis"
                  className={`h-full w-full object-contain ${
                    highContrast ? 'brightness-90 contrast-125' : ''
                  }`}
                />

                {modules.map((mod) => {
                  const isHovered = hoveredPinId === mod.id;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => onSelectModuleFromMap(mod.id)}
                      onMouseEnter={() => setHoveredPinId(mod.id)}
                      onMouseLeave={() => setHoveredPinId(null)}
                      onFocus={() => setHoveredPinId(mod.id)}
                      onBlur={() => setHoveredPinId(null)}
                      style={{
                        left: `${mod.mapPosition.x}%`,
                        top: `${mod.mapPosition.y}%`,
                      }}
                      aria-label={`Buka modul ${mod.region}`}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      <span
                        className={`absolute -inset-2 animate-ping rounded-full opacity-60 ${
                          highContrast ? 'bg-yellow-400' : 'bg-crisis'
                        }`}
                      />
                      <span
                        className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 shadow-md transition-transform group-hover:scale-125 ${
                          highContrast
                            ? 'border-zinc-950 bg-yellow-400'
                            : 'border-white bg-crisis'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>
                      <span
                        className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-lg transition-all ${
                          isHovered
                            ? 'scale-100 opacity-100'
                            : 'scale-95 opacity-90 sm:opacity-0 sm:group-hover:opacity-100'
                        } ${
                          highContrast
                            ? 'border border-yellow-400 bg-zinc-900 text-yellow-300'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        {mod.region}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Kartu Studi Kasus — Grid 5 Kolom Sejajar */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-xl font-extrabold">
            5 Studi Kasus Nusantara
          </h2>
          <button
            type="button"
            onClick={onOpenSimulationPage}
            className={`text-xs font-bold hover:underline ${
              highContrast ? 'text-yellow-400' : 'text-primary'
            }`}
          >
            Semua Level →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {modules.map((mod) => {
            const theme = MODULE_CARD_THEME[mod.id] || MODULE_CARD_THEME['pantura-rob'];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModuleFromMap(mod.id)}
                className={`hc-surface group flex h-full flex-col overflow-hidden rounded-[12px] border-2 text-left transition-colors hover:shadow-md ${
                  highContrast
                    ? 'border-yellow-400/35 bg-zinc-900 hover:border-yellow-400'
                    : 'border-slate-200 bg-white hover:border-emerald-400'
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    highContrast ? 'bg-zinc-950' : theme.bg
                  }`}
                >
                  <span
                    className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold shadow-xs ${
                      highContrast
                        ? 'border-yellow-400/60 bg-zinc-900 text-yellow-300'
                        : theme.badgeClass
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        highContrast ? 'bg-yellow-400' : theme.dotClass
                      }`}
                    />
                    {theme.statusLabel}
                  </span>
                  <img
                    src={mod.cardImage}
                    alt={mod.title}
                    className="h-28 w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-2 p-4">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide">
                      <span className={highContrast ? 'text-yellow-400' : 'text-secondary'}>
                        {mod.region}
                      </span>
                      <span className="font-mono text-slate-500 hc-text-muted">
                        {mod.estimatedDuration}
                      </span>
                    </div>
                    <h3 className="mt-1 font-heading text-sm font-bold leading-snug">
                      {mod.title}
                    </h3>
                  </div>
                  <p
                    className={`hc-text-muted line-clamp-2 text-[11px] leading-relaxed ${
                      highContrast ? 'text-zinc-300' : 'text-slate-600'
                    }`}
                  >
                    {mod.shortDescription}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
