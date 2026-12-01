import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Sparkles,
  Users,
  X,
  XCircle,
} from 'lucide-react';

function computeGrade(score) {
  if (score >= 85) return { grade: 'A', label: 'Peneliti Ekosistem Andal' };
  if (score >= 70) return { grade: 'B', label: 'Analis Kebijakan Tangguh' };
  if (score >= 55) return { grade: 'C', label: 'Perintis Pemulihan' };
  return { grade: 'D', label: 'Perlu Kalibrasi Ulang' };
}

export default function ReportModal({
  isOpen,
  moduleData,
  levelData,
  evaluationData,
  onClose,
  onAdvanceNextLevel,
  highContrast,
}) {
  const [quizAnswers, setQuizAnswers] = useState({});
  const modalBackdropRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      window.scrollTo(0, 0);
      modalBackdropRef.current?.scrollTo(0, 0);
    }
  }, [isOpen]);

  const simResult = evaluationData?.simResult;
  const lockedHypothesis = evaluationData?.lockedHypothesis;

  const quizStats = useMemo(() => {
    if (!moduleData?.quiz) return { answered: 0, correct: 0, total: 0 };
    const total = moduleData.quiz.length;
    let answered = 0;
    let correct = 0;
    for (const q of moduleData.quiz) {
      if (quizAnswers[q.id] !== undefined) {
        answered += 1;
        if (quizAnswers[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
    }
    return { answered, correct, total };
  }, [moduleData, quizAnswers]);

  if (!isOpen || !moduleData || !levelData || !simResult) return null;

  const { indicators, budget, missionStatus } = simResult;

  // Deterministic score (0 - 100)
  const missionRatio = missionStatus.passedCount / missionStatus.totalCount;
  const quizBonus = quizStats.total > 0 ? (quizStats.correct / quizStats.total) * 25 : 0;
  const budgetBonus = budget.isOverBudget ? 0 : 15;
  const score = Math.min(
    100,
    Math.round(missionRatio * 60 + quizBonus + budgetBonus)
  );
  const gradeInfo = computeGrade(score);

  const hypothesisMatched = lockedHypothesis
    ? lockedHypothesis.isRecommended && missionStatus.passed
    : missionStatus.passed;

  const protectedFamilies = Math.round(indicators.protectedCitizens / 4);

  const handleDownloadReport = () => {
    const lines = [
      '=== RAPOR DAMPAK ECOSIM INDONESIA ===',
      `Modul: ${moduleData.title} (${moduleData.region})`,
      `Level: ${levelData.name}`,
      `Skor Akhir: ${score}/100 (Grade ${gradeInfo.grade} - ${gradeInfo.label})`,
      `Status Target Misi: ${missionStatus.passed ? 'TERCAPAI' : 'BELUM TERCAPAI'}`,
      `Risiko: ${moduleData.baseline.riskPercent}% -> ${indicators.riskPercent}%`,
      `${indicators.primaryMetric.label}: ${moduleData.primaryMetricConfig.baselineStart} -> ${indicators.primaryMetric.value} ${indicators.primaryMetric.unit}`,
      `Anggaran Terpakai: ${budget.formattedSpent} / ${budget.formattedLimit}`,
      `Warga Terlindungi: ${indicators.protectedCitizens.toLocaleString('id-ID')} jiwa (~${protectedFamilies.toLocaleString('id-ID')} keluarga)`,
      `Kuis Diagnostik: ${quizStats.correct}/${quizStats.total} benar`,
      lockedHypothesis
        ? `Hipotesis Awal: ${lockedHypothesis.title}`
        : 'Hipotesis Awal: Mode Sandbox',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rapor-ecosim-${moduleData.id}-${levelData.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      ref={modalBackdropRef}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/65 p-6 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div
        className={`my-4 w-full max-w-[920px] rounded-[12px] border p-6 shadow-2xl md:my-8 md:p-8 ${
          highContrast
            ? 'border-yellow-400/60 bg-zinc-950 text-zinc-100'
            : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                  missionStatus.passed
                    ? highContrast
                      ? 'bg-yellow-400/20 text-yellow-300'
                      : 'bg-emerald-100 text-primary'
                    : highContrast
                      ? 'bg-zinc-800 text-yellow-400'
                      : 'bg-amber-100 text-accent'
                }`}
              >
                {moduleData.region} · {missionStatus.passed ? 'TUNTAS' : 'EVALUASI'}
              </span>
            </div>
            <h2
              id="report-modal-title"
              className="mt-1.5 font-heading text-2xl font-extrabold"
            >
              Keputusanmu, dampak nyata.
            </h2>
            <p className="text-xs text-slate-500 hc-text-muted">
              Refleksikan eksperimenmu pada modul {moduleData.title}.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup rapor dampak"
            className={`rounded-[12px] p-2 transition ${
              highContrast
                ? 'bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 2 Columns Desktop, 1 Column Mobile */}
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* KOLOM KIRI: Pencocokan Hipotesis + 3 Soal Kuis Diagnostik */}
          <div className="space-y-4 lg:col-span-7">
            {/* Kotak Status Pencocokan Hipotesis Awal */}
            <div
              className={`rounded-[12px] border p-4 ${
                highContrast
                  ? 'border-yellow-400/50 bg-zinc-900'
                  : hypothesisMatched
                    ? 'border-emerald-200 bg-emerald-50/80'
                    : 'border-amber-200 bg-amber-50/80'
              }`}
            >
              <span className="block text-[10px] font-bold uppercase tracking-wider text-primary hc-accent">
                Status Pencocokan Hipotesis Awal
              </span>
              <p className="mt-1 text-sm font-bold">
                {lockedHypothesis
                  ? `Hipotesis Awalmu: ${lockedHypothesis.title} — ${
                      hypothesisMatched
                        ? 'Terbukti Efektif!'
                        : 'Perlu Penyesuaian Strategi'
                    }`
                  : 'Mode Sandbox: Eksperimen bebas tanpa penguncian hipotesis.'}
              </p>
              {lockedHypothesis && (
                <p className="mt-1 text-xs text-slate-600 hc-text-muted">
                  {lockedHypothesis.briefingFeedback}
                </p>
              )}
            </div>

            {/* 3 Soal Kuis Diagnostik */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-sm font-bold">
                  Kuis Diagnostik Adaptif
                </h3>
                <span className="font-mono text-xs font-semibold text-slate-500 hc-text-muted">
                  {quizStats.answered}/{quizStats.total} terjawab
                </span>
              </div>

              {moduleData.quiz.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                const isAnswered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`hc-surface-muted rounded-[12px] border p-4 ${
                      highContrast
                        ? 'border-yellow-400/30 bg-zinc-900'
                        : 'border-slate-200 bg-slate-50/60'
                    }`}
                  >
                    <p className="text-xs font-bold">
                      <span className="mr-1.5 font-mono text-primary hc-accent">
                        0{qIdx + 1}
                      </span>
                      {q.question}
                    </p>

                    <div className="mt-2.5 space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`flex w-full items-center gap-2 rounded-[10px] border px-3 py-2 text-left text-xs transition ${
                              selected
                                ? optIdx === q.correctIndex
                                  ? highContrast
                                    ? 'border-yellow-400 bg-yellow-400/20 text-yellow-200'
                                    : 'border-primary bg-emerald-50 text-emerald-950 font-semibold'
                                  : 'border-crisis bg-red-50 text-red-900 font-semibold'
                                : highContrast
                                  ? 'border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-yellow-400/50'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <span
                              className={`h-3 w-3 shrink-0 rounded-full border ${
                                selected
                                  ? 'border-current bg-current'
                                  : 'border-slate-400'
                              }`}
                            />
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {isAnswered && (
                      <div
                        className={`mt-2.5 flex items-start gap-2 text-xs ${
                          isCorrect
                            ? highContrast
                              ? 'text-yellow-300'
                              : 'text-primary'
                            : 'text-crisis'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        )}
                        <span>
                          {isCorrect
                            ? q.explanationCorrect
                            : q.explanationIncorrect}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* KOLOM KANAN: Kartu Rapor Dampak */}
          <div className="space-y-4 lg:col-span-5">
            {/* Skor Besar & Predikat Grade A-D */}
            <div
              className={`rounded-[12px] p-5 text-white shadow-sm ${
                highContrast
                  ? 'border border-yellow-400 bg-zinc-900 text-zinc-100'
                  : 'bg-gradient-to-br from-emerald-800 to-primary'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-85">
                  Rapor Dampak · Grade
                </span>
                <Award
                  className={`h-5 w-5 ${
                    highContrast ? 'text-yellow-400' : 'text-emerald-200'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-baseline justify-between">
                <span
                  className={`font-heading text-5xl font-extrabold ${
                    highContrast ? 'text-yellow-400' : 'text-white'
                  }`}
                >
                  {gradeInfo.grade}
                </span>
                <div className="text-right">
                  <span className="font-mono text-3xl font-extrabold tabular-nums">
                    {score}
                  </span>
                  <span className="text-sm opacity-80"> / 100</span>
                  <p className="text-xs font-semibold opacity-90">
                    {gradeInfo.label}
                  </p>
                </div>
              </div>

              <p className="mt-3 border-t border-white/20 pt-2.5 text-xs font-semibold">
                {missionStatus.passed
                  ? '✓ Target misi tercapai dengan anggaran terkendali'
                  : '• Sebagian target misi masih perlu optimasi'}
              </p>
            </div>

            {/* Ringkasan Perbandingan Before vs After */}
            <div
              className={`hc-surface-muted rounded-[12px] border p-4 ${
                highContrast
                  ? 'border-yellow-400/30 bg-zinc-900'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 hc-text-muted">
                Perbandingan Before vs After
              </h3>
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span>Risiko Krisis</span>
                  <span className="font-mono font-bold tabular-nums">
                    {moduleData.baseline.riskPercent}% → {indicators.riskPercent}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{indicators.primaryMetric.label}</span>
                  <span className="font-mono font-bold tabular-nums">
                    {moduleData.primaryMetricConfig.baselineStart} →{' '}
                    {indicators.primaryMetric.value}{' '}
                    {indicators.primaryMetric.unit}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Emisi Karbon</span>
                  <span className="font-mono font-bold tabular-nums">
                    {moduleData.baseline.emissionsKt} → {indicators.emissionsKt}{' '}
                    kt CO2e
                  </span>
                </div>
              </div>
            </div>

            {/* Konversi Dampak Dunia Nyata */}
            <div
              className={`rounded-[12px] border p-4 ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-900'
                  : 'border-sky-200 bg-sky-50/70'
              }`}
            >
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-secondary hc-accent">
                <Users className="h-3.5 w-3.5" />
                <span>Konversi Dampak Dunia Nyata</span>
              </div>
              <p className="mt-1.5 font-mono text-base font-extrabold tabular-nums">
                {indicators.protectedCitizens.toLocaleString('id-ID')} jiwa ≈{' '}
                {protectedFamilies.toLocaleString('id-ID')} keluarga
              </p>
              <p className="mt-1 text-[11px] text-slate-600 hc-text-muted">
                terlindungi dalam model skenario ini (asumsi 4 jiwa/keluarga).
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  onAdvanceNextLevel({
                    score,
                    grade: gradeInfo.grade,
                    passed: missionStatus.passed,
                    xpEarned: moduleData.xpReward,
                  })
                }
                className={`hc-btn-primary flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-sm font-bold shadow-sm transition ${
                  highContrast
                    ? 'bg-yellow-400 text-zinc-950 hover:bg-yellow-300'
                    : 'bg-primary text-white hover:bg-emerald-700'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span>Selesai Misi &amp; Simpan Skor</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleDownloadReport}
                className={`flex w-full items-center justify-center gap-2 rounded-[12px] border px-4 py-2.5 text-xs font-bold transition ${
                  highContrast
                    ? 'border-yellow-400/50 bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Download className="h-4 w-4" />
                <span>Unduh Rapor</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
