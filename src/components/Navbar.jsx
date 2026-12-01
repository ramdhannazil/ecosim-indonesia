import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Contrast,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'simulasi', label: 'Simulasi', icon: Compass },
  { id: 'metodologi', label: 'Metodologi', icon: BookOpen },
  { id: 'kuis', label: 'Kuis Ekosistem', icon: ClipboardCheck },
];

export default function Navbar({
  activePage,
  onNavigate,
  userProfile,
  highContrast,
  fontScale,
  onDecreaseFont,
  onIncreaseFont,
  onToggleHighContrast,
  isSpeaking,
  onToggleSpeech,
  onOpenGuide,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          highContrast
            ? 'hc-surface border-yellow-400/40 bg-[#09090B]/95'
            : 'border-slate-200/80 bg-white/95'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
          >
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-[10px] shadow-sm ${
                highContrast
                  ? 'bg-yellow-400 text-zinc-950'
                  : 'bg-primary text-white'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="font-heading text-base font-extrabold tracking-tight">
                EcoSim{' '}
                <span className={highContrast ? 'text-yellow-400' : 'text-primary'}>
                  INDONESIA
                </span>
              </span>
              <p
                className={`hidden text-[10px] font-medium sm:block ${
                  highContrast ? 'text-zinc-400' : 'text-slate-500'
                }`}
              >
                SDG 4 + SDG 13
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-xs font-semibold transition-all lg:text-sm ${
                    isActive
                      ? highContrast
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'bg-emerald-50 text-primary ring-1 ring-emerald-200'
                      : highContrast
                        ? 'text-zinc-200 hover:bg-zinc-800 hover:text-yellow-300'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Compact Accessibility + Profile Badge */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* A- / A+ */}
            <div
              className={`hidden items-center rounded-[10px] border p-0.5 sm:flex ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-900'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <button
                type="button"
                onClick={onDecreaseFont}
                disabled={fontScale <= 0.85}
                title="Perkecil teks"
                className="rounded-[8px] px-2 py-1 text-[11px] font-bold hover:bg-white disabled:opacity-40 dark:hover:bg-zinc-800"
              >
                A-
              </button>
              <button
                type="button"
                onClick={onIncreaseFont}
                disabled={fontScale >= 1.25}
                title="Perbesar teks"
                className="rounded-[8px] px-2 py-1 text-[11px] font-bold hover:bg-white disabled:opacity-40 dark:hover:bg-zinc-800"
              >
                A+
              </button>
            </div>

            {/* High Contrast Icon */}
            <button
              type="button"
              onClick={onToggleHighContrast}
              aria-pressed={highContrast}
              title="Kontras Tinggi"
              aria-label="Toggle Kontras Tinggi"
              className={`flex h-8 w-8 items-center justify-center rounded-[10px] border transition ${
                highContrast
                  ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Contrast className="h-4 w-4" />
            </button>

            {/* Audio Narration Icon */}
            <button
              type="button"
              onClick={onToggleSpeech}
              aria-pressed={isSpeaking}
              title={isSpeaking ? 'Hentikan Narasi Audio' : 'Narasi Audio'}
              aria-label="Toggle Narasi Audio"
              className={`flex h-8 w-8 items-center justify-center rounded-[10px] border transition ${
                isSpeaking
                  ? highContrast
                    ? 'border-yellow-400 bg-yellow-400/20 text-yellow-300'
                    : 'border-secondary bg-sky-50 text-secondary'
                  : highContrast
                    ? 'border-yellow-400/40 bg-zinc-900 text-zinc-200 hover:bg-zinc-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {isSpeaking ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>

            {/* Guide ? Icon */}
            <button
              type="button"
              onClick={onOpenGuide}
              title="Panduan (?)"
              aria-label="Buka Panduan"
              className={`hidden h-8 w-8 items-center justify-center rounded-[10px] border sm:flex ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            {/* Compact Mission Progress Badge (No XP) */}
            <div
              className={`hidden items-center gap-1.5 rounded-[10px] border px-2.5 py-1 lg:flex ${
                highContrast
                  ? 'border-yellow-400/50 bg-zinc-900 text-zinc-100'
                  : 'border-emerald-200 bg-emerald-50/70 text-slate-800'
              }`}
            >
              <CheckCircle2
                className={`h-4 w-4 shrink-0 ${highContrast ? 'text-yellow-400' : 'text-primary'}`}
              />
              <span className="whitespace-nowrap font-mono text-xs font-bold tabular-nums">
                {userProfile.completedMissions}/5 Misi
              </span>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              className={`flex h-8 w-8 items-center justify-center rounded-[10px] border md:hidden ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-900 text-yellow-400'
                  : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`border-t px-4 py-3 md:hidden ${
              highContrast
                ? 'border-yellow-400/30 bg-zinc-950'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between text-xs font-bold">
              <span>{userProfile.rankTitle}</span>
              <span
                className={`font-mono tabular-nums ${
                  highContrast ? 'text-yellow-400' : 'text-primary'
                }`}
              >
                {userProfile.completedMissions}/5 Misi
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`flex items-center gap-2 rounded-[10px] px-3 py-2 text-xs font-semibold ${
                      isActive
                        ? highContrast
                          ? 'bg-yellow-400 text-zinc-950'
                          : 'bg-primary text-white'
                        : highContrast
                          ? 'bg-zinc-900 text-zinc-200'
                          : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Bawah Seluler"
        className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t py-2 backdrop-blur-md md:hidden ${
          highContrast
            ? 'border-yellow-400/40 bg-[#09090B]/95 text-zinc-200'
            : 'border-slate-200 bg-white/95 text-slate-600'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className={`flex flex-col items-center gap-0.5 rounded-[10px] px-3 py-1 text-[11px] font-semibold ${
                isActive
                  ? highContrast
                    ? 'text-yellow-400'
                    : 'text-primary'
                  : ''
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
