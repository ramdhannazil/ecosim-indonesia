/**
 * Mesin Simulasi Deterministik EcoSim Indonesia (Non-AI).
 * Menghitung anggaran, indikator krisis, deret waktu 00:00-12:00,
 * keseimbangan solusi ekologis, dan evaluasi peringatan otomatis.
 */

const HOURS = Array.from({ length: 13 }, (_, i) => i);

/**
 * Memformat angka dalam Juta Rupiah menjadi string Rupiah ringkas.
 * Contoh: 4250 -> "Rp4,25 M", 750 -> "Rp750 Jt"
 */
export function formatRupiah(amountInMillion) {
  if (amountInMillion === 0) return 'Rp0';
  const absVal = Math.abs(amountInMillion);
  const sign = amountInMillion < 0 ? '-' : '';
  if (absVal >= 1000) {
    const miliar = (absVal / 1000).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
    return `${sign}Rp${miliar} M`;
  }
  return `${sign}Rp${Math.round(absVal)} Jt`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function roundTo(value, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/**
 * Menentukan status siaga berdasarkan persentase risiko.
 */
export function getAlertStatus(riskPercent) {
  if (riskPercent <= 25) {
    return { label: 'Aman', level: 'safe', color: 'emerald' };
  }
  if (riskPercent <= 45) {
    return { label: 'Waspada', level: 'moderate', color: 'sky' };
  }
  if (riskPercent <= 68) {
    return { label: 'Siaga', level: 'warning', color: 'amber' };
  }
  return { label: 'Darurat', level: 'crisis', color: 'red' };
}

/**
 * Menghitung keseimbangan antar pilar kebijakan (nature, tech, infra, social).
 */
function analyzePolicyBalance(sliders, sliderValues, smartPolicyEnabled) {
  const pillarTotals = { nature: 0, tech: 0, infra: 0, social: 0 };
  const pillarCounts = { nature: 0, tech: 0, infra: 0, social: 0 };

  for (const slider of sliders) {
    const val = Number(sliderValues[slider.id] ?? slider.defaultValue ?? 0);
    const ratio = slider.max > 0 ? clamp(val / slider.max, 0, 1) : 0;
    const pillar = slider.pillar || 'tech';
    pillarTotals[pillar] = (pillarTotals[pillar] || 0) + ratio;
    pillarCounts[pillar] = (pillarCounts[pillar] || 0) + 1;
  }

  const normalized = {
    nature: pillarCounts.nature ? pillarTotals.nature / pillarCounts.nature : 0,
    tech: pillarCounts.tech ? pillarTotals.tech / pillarCounts.tech : 0,
    infra: pillarCounts.infra ? pillarTotals.infra / pillarCounts.infra : 0,
    social: pillarCounts.social ? pillarTotals.social / pillarCounts.social : 0,
  };

  const activePillars = Object.values(normalized).filter((v) => v >= 0.2).length;
  const totalEffort =
    normalized.nature + normalized.tech + normalized.infra + normalized.social;

  let imbalanceType = null;
  let balanceMultiplier = 1.0;

  if (totalEffort > 0.35) {
    if (normalized.infra >= 0.6 && normalized.nature < 0.22 && normalized.social < 0.25) {
      imbalanceType = 'infra-heavy';
      balanceMultiplier = 0.88;
    } else if (normalized.nature >= 0.65 && normalized.tech < 0.15 && normalized.infra < 0.15) {
      imbalanceType = 'nature-only';
      balanceMultiplier = 0.93;
    } else if (normalized.social < 0.12 && totalEffort > 1.0) {
      imbalanceType = 'low-social';
      balanceMultiplier = 0.94;
    } else if (activePillars >= 3 && normalized.nature >= 0.25) {
      balanceMultiplier = smartPolicyEnabled ? 1.08 : 1.04;
    }
  }

  return {
    pillars: normalized,
    activePillars,
    isBalanced: imbalanceType === null && activePillars >= 3,
    imbalanceType,
    balanceMultiplier,
  };
}

/**
 * Menghasilkan deret waktu deterministik 00:00 sampai 12:00 untuk grafik
 * perbandingan Skenario A (Status Quo/Beton) vs Skenario B (Intervensi Pengguna).
 */
function buildTimeSeries({
  moduleData,
  level,
  finalPrimaryValue,
  finalRisk,
  shockFactor,
}) {
  const { primaryMetricConfig, baseline } = moduleData;
  const { baselineStart, statusQuoPeak, betterDirection } = primaryMetricConfig;

  const isLowerBetter = betterDirection === 'lower';
  const baseRisk = baseline.riskPercent;
  const peakRiskA = clamp(Math.round(baseRisk + (shockFactor - 0.85) * 18), 55, 98);

  return HOURS.map((hour) => {
    const label = `${String(hour).padStart(2, '0')}:00`;
    // Kurva tekanan diurnal/pasang-surut: memuncak sekitar jam 09:00-10:00
    const progress = hour / 12;
    const diurnalWave = Math.sin((hour / 12) * Math.PI * 0.92);
    const adaptiveSpike =
      level.levelNumber === 3 && hour >= 8 && hour <= 11
        ? 0.16 * Math.sin(((hour - 7) / 4) * Math.PI)
        : 0;

    const pressureWeight = clamp(0.25 * progress + 0.75 * diurnalWave + adaptiveSpike, 0, 1.15);

    // Skenario A: Status Quo / Beton (kondisi memburuk saat puncak)
    const deltaA = statusQuoPeak - baselineStart;
    const rawA = isLowerBetter
      ? baselineStart + deltaA * pressureWeight * (0.85 + 0.15 * shockFactor)
      : baselineStart + deltaA * pressureWeight;
    const scenarioA = roundTo(
      isLowerBetter ? Math.max(baselineStart * 0.9, rawA) : clamp(rawA, 5, 100),
      1
    );

    // Skenario B: Intervensi Pengguna (bertransisi dari baselineStart menuju finalPrimaryValue)
    const mitigationCurve = Math.pow(progress, 0.85);
    const spikeDrag = adaptiveSpike * (isLowerBetter ? 12 : -7);
    const rawB =
      baselineStart + (finalPrimaryValue - baselineStart) * mitigationCurve + spikeDrag;
    const scenarioB = roundTo(
      isLowerBetter ? Math.max(0, rawB) : clamp(rawB, 0, 100),
      1
    );

    const riskA = Math.round(
      clamp(baseRisk + (peakRiskA - baseRisk) * pressureWeight, 10, 99)
    );
    const riskB = Math.round(
      clamp(
        baseRisk + (finalRisk - baseRisk) * mitigationCurve + adaptiveSpike * 15,
        5,
        99
      )
    );

    return {
      time: label,
      hour,
      scenarioA,
      scenarioB,
      riskA,
      riskB,
    };
  });
}

/**
 * Menghasilkan daftar peringatan & evaluasi otomatis berdasarkan kondisi anggaran,
 * keseimbangan kebijakan, dan pencapaian target misi.
 */
function buildWarningsAndSummary({
  budget,
  balanceAnalysis,
  indicators,
  missionStatus,
  smartPolicyEnabled,
}) {
  const warnings = [];

  if (budget.isOverBudget) {
    warnings.push({
      type: 'error',
      title: 'Anggaran Melebihi Batas!',
      message: `Total biaya (${budget.formattedSpent}) melampaui batas misi (${budget.formattedLimit}) sebesar ${formatRupiah(Math.abs(budget.remaining))}. Kurangi intervensi berbiaya tinggi atau alihkan ke solusi berbasis alam.`,
    });
  } else if (budget.isWasteful) {
    warnings.push({
      type: 'warning',
      title: 'Efisiensi Anggaran Rendah',
      message:
        'Penggunaan anggaran sudah di atas 90%, namun risiko krisis masih tinggi. Evaluasi ulang alokasi dana ke intervensi yang memiliki dampak ekologis lebih besar per rupiah.',
    });
  }

  if (balanceAnalysis.imbalanceType === 'infra-heavy') {
    warnings.push({
      type: 'warning',
      title: 'Solusi Terlalu Bertumpu pada Infrastruktur Keras',
      message:
        'Mengandalkan beton/infrastruktur fisik tanpa restorasi ekosistem dan peran masyarakat membuat biaya membengkak serta rentan terhadap kejutan iklim.',
    });
  } else if (balanceAnalysis.imbalanceType === 'nature-only') {
    warnings.push({
      type: 'warning',
      title: 'Butuh Dukungan Teknis & Pengendalian Hulu',
      message:
        'Pendekatan ekologis sangat baik, tetapi perlu ditopang infrastruktur/teknologi dan regulasi agar dampak pemulihan cukup cepat menahan puncak krisis.',
    });
  } else if (balanceAnalysis.imbalanceType === 'low-social') {
    warnings.push({
      type: 'info',
      title: 'Partisipasi Masyarakat Masih Minim',
      message:
        'Kebijakan teknis akan jauh lebih berkelanjutan jika didukung edukasi, regulasi lokal, atau pemberdayaan komunitas warga.',
    });
  }

  if (!smartPolicyEnabled && indicators.riskPercent > 30) {
    warnings.push({
      type: 'info',
      title: 'Pertimbangkan Kebijakan Pintar',
      message:
        'Mengaktifkan toggle Kebijakan Pintar dapat memberikan bonus sinergi sistemik dan menekan risiko puncak secara signifikan.',
    });
  }

  let evaluationSummary = '';
  if (missionStatus.passed) {
    evaluationSummary =
      'Strategi kebijakan seimbang dan efisien! Seluruh target pemulihan krisis berhasil dicapai tanpa melampaui batas anggaran.';
  } else if (budget.isOverBudget) {
    evaluationSummary =
      'Intervensi belum dapat disetujui karena anggaran defisit. Pangkas porsi infrastruktur mahal dan optimalkan sinergi ekosistem serta kebijakan pintar.';
  } else {
    evaluationSummary =
      'Anggaran masih terkendali, namun indikator risiko atau perlindungan warga belum memenuhi target level. Sesuaikan kombinasi slider untuk menekan puncak krisis.';
  }

  return { warnings, evaluationSummary };
}

/**
 * Fungsi utama simulasi deterministik EcoSim Indonesia.
 *
 * @param {Object} params
 * @param {Object} params.moduleData - Objek modul dari MODULES_DATA
 * @param {string|number} params.levelId - ID level ('level-1' | 'level-2' | 'level-3') atau nomor level (1|2|3)
 * @param {Object} params.sliderValues - Peta nilai slider { [sliderId]: number }
 * @param {boolean} params.smartPolicyEnabled - Status toggle kebijakan pintar
 */
export function runSimulation({
  moduleData,
  levelId = 'level-1',
  sliderValues = {},
  smartPolicyEnabled = false,
}) {
  if (!moduleData) {
    throw new Error('moduleData wajib disediakan untuk menjalankan simulasi.');
  }

  const level =
    moduleData.levels.find(
      (lvl) => lvl.id === levelId || lvl.levelNumber === levelId
    ) || moduleData.levels[0];

  const { sliders, smartPolicy, baseline, primaryMetricConfig } = moduleData;

  // 1. Hitung Anggaran Real-Time
  let sliderCost = 0;
  let rawRiskReduction = 0;
  let rawPrimaryImpact = 0;
  let rawEmissionReduction = 0;
  let rawCitizenProtection = 0;

  for (const slider of sliders) {
    const rawVal = Number(sliderValues[slider.id] ?? slider.defaultValue ?? 0);
    const val = clamp(rawVal, slider.min, slider.max);

    sliderCost += val * slider.costPerUnit;
    rawRiskReduction += val * slider.ecoEffect.riskReduction;
    rawPrimaryImpact += val * slider.ecoEffect.primaryImpact;
    rawEmissionReduction += val * slider.ecoEffect.emissionReduction;
    rawCitizenProtection += val * slider.ecoEffect.citizenProtection;
  }

  const smartCost = smartPolicyEnabled ? smartPolicy.cost : 0;
  const spent = Math.round(sliderCost + smartCost);
  const limit = level.budgetLimit;
  const remaining = Math.max(0, limit - spent);
  const utilizationPercent = roundTo((spent / limit) * 100, 1);
  const isOverBudget = spent > limit;

  // 2. Analisis Keseimbangan Ekologis & Sinergi
  const balanceAnalysis = analyzePolicyBalance(
    sliders,
    sliderValues,
    smartPolicyEnabled
  );

  const synergyMultiplier = smartPolicyEnabled
    ? smartPolicy.ecoEffect.synergyBonus * balanceAnalysis.balanceMultiplier
    : balanceAnalysis.balanceMultiplier;

  const smartRiskBonus = smartPolicyEnabled ? smartPolicy.ecoEffect.riskReduction : 0;
  const smartPrimaryBonus = smartPolicyEnabled ? smartPolicy.ecoEffect.primaryImpact : 0;
  const smartEmissionBonus = smartPolicyEnabled
    ? smartPolicy.ecoEffect.emissionReduction
    : 0;
  const smartCitizenBonus = smartPolicyEnabled
    ? smartPolicy.ecoEffect.citizenProtection
    : 0;

  // 3. Hitung Indikator Utama dengan Tekanan Level (shockFactor)
  const shock = level.shockFactor;
  const effectiveBaseRisk = clamp(baseline.riskPercent + (shock - 1) * 26, 40, 96);
  const totalRiskReduction =
    (rawRiskReduction * synergyMultiplier + smartRiskBonus) / Math.pow(shock, 0.35);

  const riskPercent = Math.round(clamp(effectiveBaseRisk - totalRiskReduction, 5, 98));
  const alertStatus = getAlertStatus(riskPercent);

  const isLowerBetter = primaryMetricConfig.betterDirection === 'lower';
  const effectivePrimaryStart = isLowerBetter
    ? primaryMetricConfig.baselineStart * (1 + (shock - 1) * 0.28)
    : primaryMetricConfig.baselineStart / (1 + (shock - 1) * 0.18);

  const effectivePrimaryDelta =
    (rawPrimaryImpact * synergyMultiplier + smartPrimaryBonus) / Math.pow(shock, 0.3);

  const primaryValue = roundTo(
    isLowerBetter
      ? clamp(effectivePrimaryStart - effectivePrimaryDelta, 8, 350)
      : clamp(effectivePrimaryStart + effectivePrimaryDelta, 5, 98),
    1
  );

  const effectiveBaseEmissions = baseline.emissionsKt * (1 + (shock - 1) * 0.22);
  const totalEmissionReduction =
    (rawEmissionReduction * synergyMultiplier + smartEmissionBonus) /
    Math.pow(shock, 0.22);
  const emissionsKt = Math.round(
    clamp(effectiveBaseEmissions - totalEmissionReduction, 12, 999)
  );

  const totalCitizenProtection =
    (rawCitizenProtection * synergyMultiplier + smartCitizenBonus) /
    Math.pow(shock, 0.25);
  const protectedCitizens = Math.round(
    clamp(totalCitizenProtection, 0, baseline.populationAtRisk)
  );

  const isWasteful = !isOverBudget && utilizationPercent >= 90 && riskPercent > level.targets.maxRisk + 8;

  const budget = {
    limit,
    spent,
    remaining,
    utilizationPercent,
    isOverBudget,
    isWasteful,
    formattedLimit: formatRupiah(limit),
    formattedSpent: formatRupiah(spent),
    formattedRemaining: formatRupiah(remaining),
  };

  const indicators = {
    riskPercent,
    alertStatus,
    emissionsKt,
    protectedCitizens,
    populationAtRisk: baseline.populationAtRisk,
    primaryMetric: {
      ...primaryMetricConfig,
      value: primaryValue,
    },
  };

  // 4. Verifikasi Target Misi Level
  const targets = level.targets;
  const primaryCheckPassed = isLowerBetter
    ? primaryValue <= targets.maxPrimaryMetric
    : primaryValue >= targets.minPrimaryMetric;

  const checks = [
    {
      id: 'budget',
      label: `Anggaran ≤ ${formatRupiah(limit)}`,
      passed: !isOverBudget,
      current: budget.formattedSpent,
      target: budget.formattedLimit,
    },
    {
      id: 'risk',
      label: `Risiko Krisis ≤ ${targets.maxRisk}%`,
      passed: riskPercent <= targets.maxRisk,
      current: `${riskPercent}%`,
      target: `≤ ${targets.maxRisk}%`,
    },
    {
      id: 'primary',
      label: isLowerBetter
        ? `${primaryMetricConfig.label} ≤ ${targets.maxPrimaryMetric} ${primaryMetricConfig.unit}`
        : `${primaryMetricConfig.label} ≥ ${targets.minPrimaryMetric} ${primaryMetricConfig.unit}`,
      passed: primaryCheckPassed,
      current: `${primaryValue} ${primaryMetricConfig.unit}`,
      target: isLowerBetter
        ? `≤ ${targets.maxPrimaryMetric} ${primaryMetricConfig.unit}`
        : `≥ ${targets.minPrimaryMetric} ${primaryMetricConfig.unit}`,
    },
    {
      id: 'citizens',
      label: `Warga Terlindungi ≥ ${targets.minProtectedCitizens.toLocaleString('id-ID')}`,
      passed: protectedCitizens >= targets.minProtectedCitizens,
      current: protectedCitizens.toLocaleString('id-ID'),
      target: targets.minProtectedCitizens.toLocaleString('id-ID'),
    },
    {
      id: 'emissions',
      label: `Emisi ≤ ${targets.maxEmissionsKt} kt CO2e`,
      passed: emissionsKt <= targets.maxEmissionsKt,
      current: `${emissionsKt} kt CO2e`,
      target: `≤ ${targets.maxEmissionsKt} kt CO2e`,
    },
  ];

  const missionStatus = {
    passed: checks.every((c) => c.passed),
    passedCount: checks.filter((c) => c.passed).length,
    totalCount: checks.length,
    checks,
  };

  // 5. Deret Waktu 00:00 - 12:00
  const timeSeries = buildTimeSeries({
    moduleData,
    level,
    finalPrimaryValue: primaryValue,
    finalRisk: riskPercent,
    shockFactor: shock,
  });

  // 6. Peringatan & Evaluasi Otomatis
  const { warnings, evaluationSummary } = buildWarningsAndSummary({
    budget,
    balanceAnalysis,
    indicators,
    missionStatus,
    smartPolicyEnabled,
  });

  return {
    moduleId: moduleData.id,
    level,
    budget,
    indicators,
    timeSeries,
    balanceAnalysis,
    missionStatus,
    warnings,
    evaluationSummary,
  };
}
