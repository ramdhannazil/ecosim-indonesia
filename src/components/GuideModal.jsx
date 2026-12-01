import { BookOpenCheck, Compass, FlaskConical, Keyboard, ShieldCheck, X } from 'lucide-react';

export default function GuideModal({ isOpen, onClose, highContrast }) {
  if (!isOpen) return null;

  const steps = [
    {
      icon: Compass,
      title: '1. Pilih Wilayah Krisis',
      desc: 'Klik pin pada Peta Indonesia di Dashboard atau buka halaman Simulasi untuk memilih 5 studi kasus krisis lingkungan.',
    },
    {
      icon: BookOpenCheck,
      title: '2. Briefing & Kunci Hipotesis',
      desc: 'Pada Mode Kampanye, tinjau anggaran dan target risiko level, lalu kunci hipotesis awal sebelum masuk laboratorium.',
    },
    {
      icon: FlaskConical,
      title: '3. Eksperimen Kebijakan',
      desc: 'Atur 4 slider kebijakan dan toggle Kebijakan Pintar. Pantau grafik Skenario A (Status Quo) vs Skenario B (Intervensi).',
    },
    {
      icon: ShieldCheck,
      title: '4. Rapor Dampak & Kuis',
      desc: 'Capai seluruh target level tanpa defisit anggaran, lalu selesaikan kuis diagnostik untuk meraih XP dan lencana.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div
        className={`w-full max-w-2xl rounded-[12px] border p-6 shadow-2xl ${
          highContrast
            ? 'border-yellow-400/60 bg-zinc-950 text-zinc-100'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b pb-4 border-slate-200/70">
          <div>
            <span
              className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                highContrast
                  ? 'bg-yellow-400/20 text-yellow-300'
                  : 'bg-emerald-50 text-primary'
              }`}
            >
              05 · Panduan Laboratorium
            </span>
            <h2 id="guide-modal-title" className="mt-1.5 text-xl font-bold">
              Cara Menggunakan EcoSim Indonesia
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className={`rounded-[12px] p-2 transition ${
              highContrast
                ? 'bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`rounded-[12px] border p-4 ${
                  highContrast
                    ? 'border-yellow-400/30 bg-zinc-900'
                    : 'border-slate-200 bg-slate-50/70'
                }`}
              >
                <div
                  className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg ${
                    highContrast
                      ? 'bg-yellow-400/20 text-yellow-400'
                      : 'bg-emerald-100 text-primary'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-bold">{step.title}</h3>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    highContrast ? 'text-zinc-300' : 'text-slate-600'
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-xs ${
            highContrast
              ? 'border-yellow-400/30 bg-zinc-900 text-zinc-200'
              : 'border-sky-200 bg-sky-50 text-slate-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Keyboard className="h-4 w-4 text-secondary" />
            <span>
              <strong>Pintasan Cepat:</strong> Tekan tombol <kbd className="rounded border px-1.5 py-0.5 font-mono">?</kbd> kapan saja untuk membuka panduan ini, atau aktifkan <strong>Kontras Tinggi</strong> untuk visibilitas maksimal.
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`rounded-[12px] px-4 py-2 text-xs font-bold transition ${
              highContrast
                ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                : 'bg-primary text-white hover:bg-emerald-700'
            }`}
          >
            Mengerti, Lanjutkan
          </button>
        </div>
      </div>
    </div>
  );
}
