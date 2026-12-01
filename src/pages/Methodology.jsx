import { useState } from 'react';
import { BookOpen, Calculator, FlaskConical } from 'lucide-react';

const NATURAL_CONSTANTS = [
  {
    param: 'Koefisien limpasan · lahan terbangun (C)',
    value: '0,68',
    unit: 'tanpa satuan',
    context: 'Permukaan kedap air mempercepat limpasan permukaan.',
  },
  {
    param: 'Fraksi serapan air · area bervegetasi',
    value: '0,80',
    unit: 'tanpa satuan',
    context: 'Pendekatan 1 − C untuk ruang terbuka hijau.',
  },
  {
    param: 'Faktor emisi pembangkit fosil (EF)',
    value: '0,85',
    unit: 'tCO2e/MWh',
    context: 'Rujukan faktor jaringan listrik ESDM.',
  },
  {
    param: 'Koefisien redaman mangrove (k)',
    value: '0,01',
    unit: 'm⁻¹',
    context: 'Bergantung kerapatan dan lebar sabuk mangrove.',
  },
  {
    param: 'Laju emisi sumber PM2.5 contoh (E)',
    value: '900.000',
    unit: 'µg/s',
    context: 'Inventaris emisi lokal KLHK.',
  },
];

export default function Methodology({ highContrast }) {
  // Mini Calculator 1: PM2.5
  const [emissionRate, setEmissionRate] = useState(900000);
  const [efficiency, setEfficiency] = useState(20); // %
  const [windSpeed, setWindSpeed] = useState(3); // m/s
  const pmResult = Math.round(
    20 + (emissionRate * (1 - efficiency / 100)) / (windSpeed * 200 * 50)
  );

  // Mini Calculator 2: CO2e
  const [powerMwh, setPowerMwh] = useState(1000);
  const [ebtShare, setEbtShare] = useState(40); // %
  const co2Result = Math.round(powerMwh * ((1 - ebtShare / 100) * 0.85));

  // Mini Calculator 3: Q = C * I * A & Mangrove H(x)
  const [rainMm, setRainMm] = useState(50); // mm/jam
  const [mangroveWidth, setMangroveWidth] = useState(100); // m
  const qDebit = (0.6 * (rainMm / 3600000) * 100000).toFixed(2);
  const waveHeight = (2 * Math.exp(-0.01 * mangroveWidth)).toFixed(2);

  return (
    <div className="space-y-6">
      {/* Header */}
      <section
        className={`hc-surface rounded-[12px] border p-6 shadow-sm ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span
              className={`text-xs font-bold uppercase tracking-wider ${
                highContrast ? 'text-yellow-400' : 'text-primary'
              }`}
            >
              Ensiklopedia Sains · Metodologi
            </span>
            <h1 className="mt-1 font-heading text-2xl font-extrabold sm:text-3xl">
              Metodologi Ilmiah & Model Matematis Simulasi
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600 hc-text-muted">
              Seluruh simulasi dihitung secara deterministik (non-AI). Uji langsung
              angka di setiap kartu rumus di bawah ini.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-[11px] font-bold">
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-secondary hc-badge-accent">
              KLHK · BMKG · ESDM
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-primary hc-badge-accent">
              Model Terbuka & Reproducible
            </span>
          </div>
        </div>
      </section>

      {/* 3 Kartu Rumus Fisika + Mini Kalkulator Interaktif */}
      <section className="grid gap-5 lg:grid-cols-3">
        {/* Card 1: PM2.5 */}
        <article
          className={`hc-surface flex flex-col justify-between rounded-[12px] border p-5 shadow-sm ${
            highContrast
              ? 'border-yellow-400/40 bg-zinc-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-secondary hc-badge-accent">
              01 / ATMOSFER · PM2.5
            </span>
            <h2 className="mt-2 font-heading text-lg font-bold">
              Dispersi Polusi Udara
            </h2>
            <p className="mt-1 text-xs text-slate-500 hc-text-muted">
              Estimasi konsentrasi PM2.5 dalam model kotak pencampuran merata.
            </p>

            <div
              className={`mt-3 rounded-[10px] border p-3 font-mono text-xs font-bold ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-950 text-yellow-300'
                  : 'border-sky-100 bg-sky-50/70 text-slate-900'
              }`}
            >
              C = Cbg + E(1 − η) / (u · W · H)
            </div>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-slate-200/70 pt-3 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-secondary hc-accent">
              <Calculator className="h-3.5 w-3.5" />
              <span>Mini Kalkulator Interaktif</span>
            </div>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Emisi (E)</span>
                <span>{emissionRate.toLocaleString('id-ID')} µg/s</span>
              </span>
              <input
                type="range"
                min={300000}
                max={1500000}
                step={50000}
                value={emissionRate}
                onChange={(e) => setEmissionRate(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Efisiensi Filter (η)</span>
                <span>{efficiency}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={85}
                step={5}
                value={efficiency}
                onChange={(e) => setEfficiency(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Kecepatan Angin (u)</span>
                <span>{windSpeed} m/s</span>
              </span>
              <input
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={windSpeed}
                onChange={(e) => setWindSpeed(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <div className="rounded-[10px] bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-slate-900 hc-surface-muted">
              Hasil C = <span className="text-secondary hc-accent">{pmResult} µg/m³</span>
            </div>
          </div>
        </article>

        {/* Card 2: CO2e */}
        <article
          className={`hc-surface flex flex-col justify-between rounded-[12px] border p-5 shadow-sm ${
            highContrast
              ? 'border-yellow-400/40 bg-zinc-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary hc-badge-accent">
              02 / ENERGI · CO2e
            </span>
            <h2 className="mt-2 font-heading text-lg font-bold">
              Bauran EBT & Emisi Karbon
            </h2>
            <p className="mt-1 text-xs text-slate-500 hc-text-muted">
              Menghitung emisi operasional pembangkitan listrik tahunan.
            </p>

            <div
              className={`mt-3 rounded-[10px] border p-3 font-mono text-xs font-bold ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-950 text-yellow-300'
                  : 'border-emerald-100 bg-emerald-50/70 text-slate-900'
              }`}
            >
              Em = P × Σ(si × EFi)
            </div>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-slate-200/70 pt-3 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-primary hc-accent">
              <Calculator className="h-3.5 w-3.5" />
              <span>Mini Kalkulator Interaktif</span>
            </div>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Produksi Listrik (P)</span>
                <span>{powerMwh.toLocaleString('id-ID')} MWh</span>
              </span>
              <input
                type="range"
                min={200}
                max={2000}
                step={100}
                value={powerMwh}
                onChange={(e) => setPowerMwh(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Porsi EBT (s_ebt)</span>
                <span>{ebtShare}%</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={ebtShare}
                onChange={(e) => setEbtShare(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </label>
            <div className="rounded-[10px] bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-slate-900 hc-surface-muted">
              Emisi = <span className="text-primary hc-accent">{co2Result} tCO2e</span> (turun {ebtShare}%)
            </div>
          </div>
        </article>

        {/* Card 3: Q = C * I * A */}
        <article
          className={`hc-surface flex flex-col justify-between rounded-[12px] border p-5 shadow-sm ${
            highContrast
              ? 'border-yellow-400/40 bg-zinc-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-accent hc-badge-accent">
              03 / HIDROLOGI & PESISIR
            </span>
            <h2 className="mt-2 font-heading text-lg font-bold">
              Limpasan & Redaman Mangrove
            </h2>
            <p className="mt-1 text-xs text-slate-500 hc-text-muted">
              Debit puncak metode rasional dan redaman gelombang eksponensial.
            </p>

            <div
              className={`mt-3 rounded-[10px] border p-3 font-mono text-xs font-bold ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-950 text-yellow-300'
                  : 'border-amber-100 bg-amber-50/70 text-slate-900'
              }`}
            >
              Q = C · I · A &nbsp;|&nbsp; H(x) = H0 · e^(−k·x)
            </div>
          </div>

          <div className="mt-4 space-y-2.5 border-t border-slate-200/70 pt-3 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-accent hc-accent">
              <Calculator className="h-3.5 w-3.5" />
              <span>Mini Kalkulator Interaktif</span>
            </div>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Intensitas Hujan (I)</span>
                <span>{rainMm} mm/jam</span>
              </span>
              <input
                type="range"
                min={10}
                max={240}
                step={10}
                value={rainMm}
                onChange={(e) => setRainMm(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>
            <label className="block">
              <span className="flex justify-between font-mono text-[11px]">
                <span>Lebar Mangrove (x)</span>
                <span>{mangroveWidth} m</span>
              </span>
              <input
                type="range"
                min={0}
                max={200}
                step={10}
                value={mangroveWidth}
                onChange={(e) => setMangroveWidth(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>
            <div className="rounded-[10px] bg-slate-100 px-3 py-2 font-mono text-xs font-bold text-slate-900 hc-surface-muted">
              Q ≈ {qDebit} m³/s · H ≈ <span className="text-accent hc-accent">{waveHeight} m</span>
            </div>
          </div>
        </article>
      </section>

      {/* Tabel Konstanta Parameter Alam */}
      <section
        className={`hc-surface rounded-[12px] border p-6 shadow-sm ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex items-center gap-2">
          <FlaskConical
            className={`h-5 w-5 ${highContrast ? 'text-yellow-400' : 'text-primary'}`}
          />
          <h2 className="font-heading text-lg font-bold">
            Konstanta & Parameter Alam
          </h2>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[580px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 text-slate-500 hc-text-muted">
                <th className="py-2.5 pr-4 font-bold">Parameter</th>
                <th className="py-2.5 pr-4 font-bold">Nilai Contoh</th>
                <th className="py-2.5 pr-4 font-bold">Satuan</th>
                <th className="py-2.5 font-bold">Konteks Rujukan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60">
              {NATURAL_CONSTANTS.map((row) => (
                <tr key={row.param}>
                  <td className="py-3 pr-4 font-semibold">{row.param}</td>
                  <td className="py-3 pr-4 font-mono font-bold tabular-nums">
                    {row.value}
                  </td>
                  <td className="py-3 pr-4 text-slate-500 hc-text-muted">
                    {row.unit}
                  </td>
                  <td className="py-3 text-slate-600 hc-text-muted">
                    {row.context}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div
          className={`mt-4 flex items-center gap-2 rounded-[10px] border px-4 py-2.5 text-xs ${
            highContrast
              ? 'border-yellow-400/30 bg-zinc-950 text-zinc-300'
              : 'border-amber-200 bg-amber-50/70 text-amber-950'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0 text-accent" />
          <span>
            Model disederhanakan untuk pembelajaran, bukan prakiraan cuaca resmi BMKG atau inventaris resmi KLHK.
          </span>
        </div>
      </section>
    </div>
  );
}
