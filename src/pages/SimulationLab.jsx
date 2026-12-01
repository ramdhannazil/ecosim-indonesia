import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronRight,
  Clock,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import IsometricSimulationCanvas from '../components/IsometricSimulationCanvas';
import { getDefaultSliderValues } from '../data/modulesData';
import { formatRupiah, getAlertStatus, runSimulation } from '../utils/simulationEngine';

export default function SimulationLab({
  modules,
  moduleData,
  levelData,
  labMode,
  lockedHypothesis,
  onBackToMap,
  onSwitchModule,
  onEvaluateMission,
  highContrast,
}) {
  const [sliderValues, setSliderValues] = useState(() =>
    getDefaultSliderValues(moduleData)
  );
  const [smartPolicyEnabled, setSmartPolicyEnabled] = useState(false);
  const [comparePosition, setComparePosition] = useState(50); // 0..100%

  // Time simulation controls (0..12 hours, auto-running smoothly from the start)
  const [simHour, setSimHour] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1 or 0.5

  // Level 3 countdown timer (00:45)
  const [shockCountdown, setShockCountdown] = useState(45);

  const compareBoxRef = useRef(null);
  const isDraggingRef = useRef(false);

  // Force scroll to top when entering or switching module/level
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [moduleData.id, levelData.id]);

  // Smooth auto-playback loop (00:00 -> 12:00)
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = playbackSpeed === 0.5 ? 380 : 190;
    const timer = setInterval(() => {
      setSimHour((prev) => {
        if (prev >= 12) {
          return 0;
        }
        return Math.min(12, Number((prev + 0.25).toFixed(2)));
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  // Global mouse/touch drag listeners for Before vs After divider
  useEffect(() => {
    const handleGlobalMove = (clientX) => {
      if (!isDraggingRef.current || !compareBoxRef.current) return;
      const rect = compareBoxRef.current.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setComparePosition(Math.min(95, Math.max(5, Math.round(pct))));
    };
    const onMouseMove = (e) => handleGlobalMove(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches?.[0]) handleGlobalMove(e.touches[0].clientX);
    };
    const stopDrag = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopDrag);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', stopDrag);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDrag);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', stopDrag);
    };
  }, []);

  // Level 3 emergency countdown timer
  useEffect(() => {
    if (levelData.levelNumber !== 3 || labMode === 'sandbox') return;
    const timer = setInterval(() => {
      setShockCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [levelData.levelNumber, labMode]);

  const simResult = useMemo(
    () =>
      runSimulation({
        moduleData,
        levelId: levelData.id,
        sliderValues,
        smartPolicyEnabled,
      }),
    [moduleData, levelData.id, sliderValues, smartPolicyEnabled]
  );

  const wholeHour = Math.floor(simHour);
  const mins = Math.round((simHour - wholeHour) * 60);
  const currentHourLabel = `${String(wholeHour).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;

  const floorIdx = Math.min(12, Math.floor(simHour));
  const ceilIdx = Math.min(12, Math.ceil(simHour));
  const frac = simHour - floorIdx;
  const pFloor = simResult.timeSeries[floorIdx] || simResult.timeSeries[0];
  const pCeil = simResult.timeSeries[ceilIdx] || pFloor;

  const currentPoint = {
    scenarioA: Number((pFloor.scenarioA + (pCeil.scenarioA - pFloor.scenarioA) * frac).toFixed(1)),
    scenarioB: Number((pFloor.scenarioB + (pCeil.scenarioB - pFloor.scenarioB) * frac).toFixed(1)),
    riskB: Math.round(pFloor.riskB + (pCeil.riskB - pFloor.riskB) * frac),
  };

  const livePrimaryValue =
    isPlaying || simHour < 12
      ? currentPoint.scenarioB
      : simResult.indicators.primaryMetric.value;
  const liveRiskPercent =
    isPlaying || simHour < 12 ? currentPoint.riskB : simResult.indicators.riskPercent;
  const liveAlertStatus = getAlertStatus(liveRiskPercent);

  const updateCompareFromClientX = (clientX) => {
    const el = compareBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setComparePosition(Math.min(95, Math.max(5, Math.round(pct))));
  };

  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    updateCompareFromClientX(e.clientX);
  };

  const handleTouchStart = (e) => {
    if (e.touches?.[0]) {
      isDraggingRef.current = true;
      updateCompareFromClientX(e.touches[0].clientX);
    }
  };

  // SVG Chart geometry
  const chartWidth = 640;
  const chartHeight = 180;
  const padX = 40;
  const padY = 18;
  const plotW = chartWidth - padX * 2;
  const plotH = chartHeight - padY * 2;

  const allSeriesVals = simResult.timeSeries.flatMap((d) => [
    d.scenarioA,
    d.scenarioB,
  ]);
  const minChartVal = Math.max(0, Math.floor(Math.min(...allSeriesVals) * 0.85));
  const maxChartVal = Math.max(
    minChartVal + 10,
    Math.ceil(Math.max(...allSeriesVals) * 1.12)
  );

  const toX = (idx) => padX + (idx / 12) * plotW;
  const toY = (val) =>
    padY + plotH - ((val - minChartVal) / (maxChartVal - minChartVal)) * plotH;

  const pathA = simResult.timeSeries
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.scenarioA).toFixed(1)}`)
    .join(' ');
  const pathBFull = simResult.timeSeries
    .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(d.scenarioB).toFixed(1)}`)
    .join(' ');
  const pathBActive = [
    ...simResult.timeSeries
      .filter((d) => d.hour <= floorIdx)
      .map((d, i) => `${i === 0 ? 'M' : 'L'} ${toX(d.hour).toFixed(1)} ${toY(d.scenarioB).toFixed(1)}`),
    `L ${toX(simHour).toFixed(1)} ${toY(currentPoint.scenarioB).toFixed(1)}`,
  ].join(' ');

  const statusPillClass = highContrast
    ? 'bg-yellow-400/20 text-yellow-300'
    : liveAlertStatus.color === 'emerald'
      ? 'bg-emerald-100 text-primary'
      : liveAlertStatus.color === 'sky'
        ? 'bg-sky-100 text-secondary'
        : liveAlertStatus.color === 'amber'
          ? 'bg-amber-100 text-accent'
          : 'bg-red-100 text-crisis';

  return (
    <div className="space-y-4">
      {/* Header Konteks Ringkas */}
      <section
        className={`hc-surface flex flex-col gap-3 rounded-[12px] border px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            aria-label="Kembali ke Peta Level"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border transition ${
              highContrast
                ? 'border-yellow-400/40 bg-zinc-950 text-yellow-400 hover:bg-zinc-800'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-500 hc-text-muted">
              <span>Simulasi</span>
              <ChevronRight className="h-3 w-3" />
              <span>{moduleData.region}</span>
              <span>·</span>
              <span className="text-primary hc-accent">
                {labMode === 'sandbox' ? 'Mode Sandbox' : levelData.name}
              </span>
            </div>
            <h1 className="font-heading text-lg font-extrabold sm:text-xl">
              {moduleData.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Ganti skenario modul cepat"
            value={moduleData.id}
            onChange={(e) => onSwitchModule(e.target.value)}
            className={`rounded-[10px] border px-3 py-1.5 text-xs font-semibold focus:outline-none ${
              highContrast
                ? 'border-yellow-400/50 bg-zinc-950 text-zinc-100'
                : 'border-slate-200 bg-slate-50 text-slate-700'
            }`}
          >
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.region} · {m.category}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Split-Screen 65:35 */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* KOLOM KIRI (Visual & Data Inti) */}
        <div className="space-y-4 lg:col-span-8">
          {/* Floating Alert Darurat Khusus Level 3 */}
          {levelData.levelNumber === 3 && labMode !== 'sandbox' && (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-[12px] border px-4 py-2.5 ${
                highContrast
                  ? 'border-yellow-400 bg-yellow-400/15 text-yellow-200'
                  : 'border-red-300 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                <AlertTriangle
                  className={`h-4 w-4 shrink-0 ${
                    highContrast ? 'text-yellow-400' : 'text-crisis'
                  }`}
                />
                <span>
                  KEJUTAN EKSTREM: {levelData.shockLabel} — Sesuaikan kebijakan
                  segera!
                </span>
              </div>
              <span
                className={`font-mono text-sm font-extrabold tabular-nums ${
                  highContrast ? 'text-yellow-400' : 'text-crisis'
                }`}
              >
                00:{String(shockCountdown).padStart(2, '0')}
              </span>
            </div>
          )}

          {/* Kanvas Interaktif Before vs After */}
          <div
            className={`hc-surface overflow-hidden rounded-[12px] border p-4 shadow-sm ${
              highContrast
                ? 'border-yellow-400/40 bg-zinc-900'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div
              ref={compareBoxRef}
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
              className="relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[12px] border border-slate-200/70 bg-slate-50 touch-none"
            >
              <IsometricSimulationCanvas
                moduleId={moduleData.id}
                sliderValues={sliderValues}
                smartPolicyEnabled={smartPolicyEnabled}
                comparePosition={comparePosition}
                isPlaying={isPlaying}
                simHour={simHour}
              />

              <span className="pointer-events-none absolute left-3 top-3 z-30 rounded-lg bg-red-600/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                BEFORE · STATUS QUO
              </span>
              <span className="pointer-events-none absolute right-3 top-3 z-30 rounded-lg bg-emerald-600/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
                AFTER · KEBIJAKANMU
              </span>

              <div
                className="pointer-events-none absolute inset-y-0 z-30 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
                style={{ left: `${comparePosition}%` }}
              >
                <div
                  className={`absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 shadow-lg ${
                    highContrast
                      ? 'border-zinc-950 bg-yellow-400 text-zinc-950'
                      : 'border-white bg-primary text-white'
                  }`}
                >
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* 3 Kartu Indikator Utama */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div
                className={`hc-surface-muted rounded-[12px] border p-3.5 ${
                  highContrast
                    ? 'border-yellow-400/30 bg-zinc-950'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <span className="block text-[11px] font-semibold text-slate-500 hc-text-muted">
                  Kondisi Lingkungan ({moduleData.primaryMetricConfig.unit})
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                  {livePrimaryValue}{' '}
                  <span className="text-xs font-semibold">
                    {moduleData.primaryMetricConfig.unit}
                  </span>
                </p>
              </div>

              <div
                className={`hc-surface-muted rounded-[12px] border p-3.5 ${
                  highContrast
                    ? 'border-yellow-400/30 bg-zinc-950'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500 hc-text-muted">
                    Tingkat Risiko
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${statusPillClass}`}
                  >
                    {liveAlertStatus.label}
                  </span>
                </div>
                <p className="mt-1 font-mono text-2xl font-extrabold tabular-nums">
                  {liveRiskPercent}%
                </p>
              </div>

              <div
                className={`hc-surface-muted rounded-[12px] border p-3.5 ${
                  highContrast
                    ? 'border-yellow-400/30 bg-zinc-950'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <span className="block text-[11px] font-semibold text-slate-500 hc-text-muted">
                  Sisa Anggaran
                </span>
                <p
                  className={`mt-1 font-mono text-2xl font-extrabold tabular-nums ${
                    simResult.budget.isOverBudget ? 'text-crisis' : ''
                  }`}
                >
                  {simResult.budget.formattedRemaining}
                </p>
              </div>
            </div>

            {/* Kontrol Play / Pause + Reset */}
            <div
              className={`hc-surface-muted mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border px-3.5 py-2.5 ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-950'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (isPlaying) {
                      setIsPlaying(false);
                    } else {
                      if (simHour >= 12) setSimHour(0);
                      setIsPlaying(true);
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-1.5 text-xs font-bold transition ${
                    isPlaying
                      ? highContrast
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'bg-amber-500 text-white'
                      : highContrast
                        ? 'bg-yellow-400 text-zinc-950'
                        : 'bg-primary text-white hover:bg-emerald-700'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setSimHour(0);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-bold ${
                    highContrast
                      ? 'border-zinc-700 bg-zinc-900 text-zinc-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPlaybackSpeed((s) => (s === 1 ? 0.5 : 1))}
                  className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-1.5 text-xs font-bold ${
                    playbackSpeed === 0.5
                      ? highContrast
                        ? 'border-yellow-400 bg-yellow-400/20 text-yellow-300'
                        : 'border-secondary bg-sky-50 text-secondary'
                      : highContrast
                        ? 'border-zinc-700 bg-zinc-900 text-zinc-300'
                        : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>0,5×</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={0.25}
                  value={simHour}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setSimHour(Number(e.target.value));
                  }}
                  aria-label="Waktu simulasi"
                  className="w-24 cursor-pointer accent-emerald-600 sm:w-32"
                />
                <span className="font-mono text-sm font-extrabold tabular-nums">
                  {currentHourLabel}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    / 12:00
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* 1 Grafik Tren Live */}
          <div
            className={`hc-surface rounded-[12px] border p-4 shadow-sm sm:p-5 ${
              highContrast
                ? 'border-yellow-400/40 bg-zinc-900'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-sm font-bold">
                Grafik Tren Live · {moduleData.primaryMetricConfig.label}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-slate-400" />
                  Skenario A ({currentPoint.scenarioA})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`inline-block h-1 w-4 rounded ${
                      highContrast ? 'bg-yellow-400' : 'bg-primary'
                    }`}
                  />
                  Kebijakanmu ({currentPoint.scenarioB})
                </span>
              </div>
            </div>

            <div className="mt-2 w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="h-44 w-full min-w-[460px]"
                role="img"
                aria-label="Grafik Tren Live Skenario A vs Kebijakanmu"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padY + plotH * frac;
                  const valLabel = Math.round(
                    maxChartVal - (maxChartVal - minChartVal) * frac
                  );
                  return (
                    <g key={frac}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={chartWidth - padX}
                        y2={y}
                        stroke={highContrast ? '#3f3f46' : '#e2e8f0'}
                        strokeWidth="1"
                      />
                      <text
                        x={padX - 8}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="10"
                        className="font-mono"
                        fill={highContrast ? '#d4d4d8' : '#64748b'}
                      >
                        {valLabel}
                      </text>
                    </g>
                  );
                })}

                <line
                  x1={toX(simHour)}
                  y1={padY}
                  x2={toX(simHour)}
                  y2={padY + plotH}
                  stroke={highContrast ? '#facc15' : '#0284c7'}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />

                <path
                  d={pathA}
                  fill="none"
                  stroke={highContrast ? '#a1a1aa' : '#64748b'}
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
                <path
                  d={pathBFull}
                  fill="none"
                  stroke={highContrast ? '#facc15' : '#059669'}
                  strokeWidth="1.5"
                  opacity="0.22"
                />
                <path
                  d={pathBActive}
                  fill="none"
                  stroke={highContrast ? '#facc15' : '#059669'}
                  strokeWidth="3"
                />

                <circle
                  cx={toX(simHour)}
                  cy={toY(currentPoint.scenarioA)}
                  r="4"
                  fill={highContrast ? '#a1a1aa' : '#64748b'}
                />
                <circle
                  cx={toX(simHour)}
                  cy={toY(currentPoint.scenarioB)}
                  r="5"
                  fill={highContrast ? '#facc15' : '#059669'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />

                {simResult.timeSeries
                  .filter((_, i) => i % 2 === 0)
                  .map((d) => (
                    <text
                      key={d.time}
                      x={toX(d.hour)}
                      y={chartHeight - 3}
                      textAnchor="middle"
                      fontSize="10"
                      className="font-mono"
                      fill={highContrast ? '#d4d4d8' : '#64748b'}
                    >
                      {d.time}
                    </text>
                  ))}
              </svg>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (35% — Panel Aksi Bertahap 3 Langkah) */}
        <aside className="lg:col-span-4">
          <div
            className={`hc-surface space-y-4 rounded-[12px] border p-5 shadow-sm ${
              highContrast
                ? 'border-yellow-400/40 bg-zinc-900'
                : 'border-slate-200 bg-white'
            }`}
          >
            {/* Langkah 1 */}
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${
                  highContrast
                    ? 'bg-yellow-400/20 text-yellow-300'
                    : 'bg-emerald-50 text-primary'
                }`}
              >
                Langkah 1: Atur Kebijakan
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-500 hc-text-muted">
                Target ≤ {levelData.targets.maxRisk}%
              </span>
            </div>

            {/* Compact Budget Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Anggaran Terpakai</span>
                <span
                  className={`font-mono tabular-nums ${
                    simResult.budget.isOverBudget ? 'text-crisis' : ''
                  }`}
                >
                  {simResult.budget.formattedSpent} / {simResult.budget.formattedLimit}
                </span>
              </div>
              <div
                className={`h-2 w-full overflow-hidden rounded-full ${
                  highContrast ? 'bg-zinc-800' : 'bg-slate-100'
                }`}
              >
                <div
                  className={`h-full rounded-full transition-all ${
                    simResult.budget.isOverBudget
                      ? 'bg-crisis'
                      : simResult.budget.utilizationPercent > 85
                        ? 'bg-accent'
                        : highContrast
                          ? 'bg-yellow-400'
                          : 'bg-primary'
                  }`}
                  style={{
                    width: `${Math.min(100, simResult.budget.utilizationPercent)}%`,
                  }}
                />
              </div>
            </div>

            {/* Kebijakan Inti: Slider Kuantitatif & Tombol Fasilitas Tunggal */}
            <div className="space-y-3">
              {moduleData.sliders.map((slider) => {
                const value = sliderValues[slider.id] ?? slider.defaultValue;
                if (slider.controlType === 'toggle') {
                  const isActive = value > 0;
                  const facilityCost = slider.max * slider.costPerUnit;
                  return (
                    <button
                      key={slider.id}
                      type="button"
                      onClick={() =>
                        setSliderValues((prev) => ({
                          ...prev,
                          [slider.id]: isActive ? 0 : slider.max,
                        }))
                      }
                      className={`flex w-full items-center justify-between gap-2 rounded-[10px] border px-3 py-2.5 text-left text-xs font-bold transition ${
                        isActive
                          ? highContrast
                            ? 'border-yellow-400 bg-yellow-400 text-zinc-950'
                            : 'border-primary bg-emerald-50 text-primary ring-1 ring-emerald-200'
                          : highContrast
                            ? 'border-yellow-400/40 bg-zinc-950 text-yellow-300 hover:bg-zinc-800'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">
                        {isActive ? slider.toggleActiveLabel : slider.toggleActionLabel}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums">
                        {formatRupiah(facilityCost)}
                      </span>
                    </button>
                  );
                }

                return (
                  <div key={slider.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <label htmlFor={`slider-${slider.id}`} className="font-bold">
                        {slider.label}
                      </label>
                      <span
                        className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${
                          highContrast
                            ? 'bg-zinc-800 text-yellow-400'
                            : 'bg-emerald-50 text-primary'
                        }`}
                      >
                        {value} {slider.unit}
                      </span>
                    </div>
                    <input
                      id={`slider-${slider.id}`}
                      type="range"
                      min={slider.min}
                      max={slider.max}
                      step={slider.step}
                      value={value}
                      onChange={(e) =>
                        setSliderValues((prev) => ({
                          ...prev,
                          [slider.id]: Number(e.target.value),
                        }))
                      }
                      className="h-1.5 w-full cursor-pointer accent-emerald-600"
                    />
                  </div>
                );
              })}
            </div>

            {/* 1 Toggle Kebijakan Pintar */}
            <div
              className={`hc-surface-muted flex items-center justify-between gap-3 rounded-[10px] border px-3 py-2.5 ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-950'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div className="text-xs">
                <div className="flex items-center gap-1.5 font-bold">
                  <Zap
                    className={`h-3.5 w-3.5 ${
                      highContrast ? 'text-yellow-400' : 'text-primary'
                    }`}
                  />
                  <span>{moduleData.smartPolicy.label}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-500 hc-text-muted">
                  Biaya {formatRupiah(moduleData.smartPolicy.cost)}
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={smartPolicyEnabled}
                onClick={() => setSmartPolicyEnabled((prev) => !prev)}
                className={`relative flex h-6 w-11 shrink-0 items-center rounded-full p-1 transition-colors ${
                  smartPolicyEnabled
                    ? highContrast
                      ? 'bg-yellow-400'
                      : 'bg-primary'
                    : 'bg-slate-300'
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                    smartPolicyEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Langkah 2 */}
            <button
              type="button"
              onClick={() =>
                onEvaluateMission({
                  simResult,
                  sliderValues,
                  smartPolicyEnabled,
                  lockedHypothesis,
                })
              }
              className={`hc-btn-primary flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-sm font-bold shadow-sm transition ${
                highContrast
                  ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                  : 'bg-primary text-white hover:bg-emerald-700'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              <span>Langkah 2: Evaluasi Misi →</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
