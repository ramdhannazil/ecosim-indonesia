/**
 * Dataset lengkap 5 Modul Krisis Lingkungan Indonesia untuk EcoSim Indonesia.
 * Catatan satuan anggaran: nilai budget & costPerUnit dinyatakan dalam Juta Rupiah (Jt).
 * Contoh: 5000 = Rp5,0 Miliar, 3500 = Rp3,5 Miliar.
 */

export const MODULES_DATA = [
  {
    id: 'jabodetabek-polusi',
    title: 'Jabodetabek: Kabut Polusi Udara',
    category: 'Kualitas Udara & Transportasi',
    region: 'Jabodetabek',
    shortDescription:
      'Kendalikan krisis PM2.5 akibat emisi kendaraan bermotor dan PLTU sekitar dengan kombinasi elektrifikasi transportasi, koridor hijau, dan regulasi industri.',
    cardImage: '/assets/polusi-after.png.png',
    estimatedDuration: '12 menit',
    xpReward: 250,
    mapPosition: { x: 31, y: 69 },
    primaryMetricConfig: {
      key: 'aqi',
      label: 'Indeks Kualitas Udara (AQI)',
      unit: 'AQI',
      betterDirection: 'lower',
      baselineStart: 158,
      statusQuoPeak: 215,
      safeThreshold: 80,
    },
    baseline: {
      riskPercent: 78,
      emissionsKt: 420,
      populationAtRisk: 1200000,
    },
    levels: [
      {
        id: 'level-1',
        levelNumber: 1,
        name: 'Level 1: Pemulihan Dasar',
        description:
          'Musim kemarau awal memicu akumulasi partikulat PM2.5. Turunkan risiko kesehatan warga dengan anggaran memadai.',
        budgetLimit: 5000, // Rp5,0 M
        shockFactor: 1.0,
        shockLabel: 'Inversi Termal Ringan',
        targets: {
          maxRisk: 35,
          maxPrimaryMetric: 95,
          minProtectedCitizens: 720000,
          maxEmissionsKt: 280,
        },
      },
      {
        id: 'level-2',
        levelNumber: 2,
        name: 'Level 2: Krisis & Anggaran Ketat',
        description:
          'Volume komuter meningkat 25% saat anggaran daerah dipangkas. Prioritaskan intervensi paling efektif per rupiah.',
        budgetLimit: 4200, // Rp4,2 M
        shockFactor: 1.25,
        shockLabel: 'Lonjakan Komuter & Angin Lemah',
        targets: {
          maxRisk: 30,
          maxPrimaryMetric: 85,
          minProtectedCitizens: 840000,
          maxEmissionsKt: 240,
        },
      },
      {
        id: 'level-3',
        levelNumber: 3,
        name: 'Level 3: Badai Kejutan Adaptif',
        description:
          'Gelombang panas & pembakaran terbuka serentak memicu lonjakan PM2.5 ekstrem pada pukul 08:00–11:00 dengan dana sangat ketat.',
        budgetLimit: 3600, // Rp3,6 M
        shockFactor: 1.48,
        shockLabel: 'Kubah Panas & Asap Lintas Batas',
        targets: {
          maxRisk: 25,
          maxPrimaryMetric: 75,
          minProtectedCitizens: 930000,
          maxEmissionsKt: 210,
        },
      },
    ],
    sliders: [
      {
        id: 'bus-listrik',
        label: 'Armada Bus Listrik & MRT Pengumpan',
        unit: 'koridor',
        min: 0,
        max: 20,
        step: 1,
        defaultValue: 4,
        costPerUnit: 110,
        pillar: 'tech',
        ecoEffect: {
          riskReduction: 2.35,
          primaryImpact: 3.6,
          emissionReduction: 8.5,
          citizenProtection: 34000,
        },
      },
      {
        id: 'hutan-kota',
        label: 'Koridor Hutan Kota & Penyerap PM2.5',
        unit: 'hektare',
        min: 0,
        max: 120,
        step: 5,
        defaultValue: 20,
        costPerUnit: 14,
        pillar: 'nature',
        ecoEffect: {
          riskReduction: 0.42,
          primaryImpact: 0.58,
          emissionReduction: 1.4,
          citizenProtection: 5200,
        },
      },
      {
        id: 'filter-cerobong',
        label: 'Filter Emisi Industri',
        controlType: 'toggle',
        toggleActionLabel: '+ Aktifkan Filter Industri',
        toggleActiveLabel: '✓ Filter Industri Aktif',
        unit: 'pabrik',
        min: 0,
        max: 40,
        step: 40,
        defaultValue: 0,
        costPerUnit: 28,
        pillar: 'infra',
        ecoEffect: {
          riskReduction: 1.25,
          primaryImpact: 1.95,
          emissionReduction: 5.2,
          citizenProtection: 14500,
        },
      },
    ],
    smartPolicy: {
      id: 'smart-sensor-aqi',
      label: 'Jaringan Sensor IoT & WFH Adaptif Berbasis AQI',
      description:
        'Mengaktifkan peringatan dini kualitas udara real-time dan pengalihan kerja jarak jauh otomatis saat PM2.5 melonjak, menekan paparan warga hingga 18%.',
      cost: 320,
      ecoEffect: {
        riskReduction: 12,
        primaryImpact: 18,
        emissionReduction: 35,
        citizenProtection: 145000,
        synergyBonus: 1.12,
      },
    },
    hypotheses: [
      {
        id: 'h1',
        title: 'Fokus Penyemprotan Jalan & Filter Pabrik Saja',
        description:
          'Mengandalkan penyaringan cerobong pabrik dan rekayasa fisik di jalan protokol tanpa mengubah pola transportasi.',
        tag: 'Pendekatan Teknis Terbatas',
        isRecommended: false,
        briefingFeedback:
          'Filter industri membantu menurunkan emisi titik tetap, namun di Jabodetabek lebih dari 40% PM2.5 berasal dari transportasi darat.',
      },
      {
        id: 'h2',
        title: 'Kombinasi Transportasi Listrik, Zona Rendah Emisi & Hutan Kota',
        description:
          'Mengurangi sumber emisi bergerak sekaligus menambah vegetasi penyerap polutan dan peringatan dini berbasis data.',
        tag: 'Solusi Seimbang',
        isRecommended: true,
        briefingFeedback:
          'Tepat! Menekan emisi dari hulu (transportasi & industri) sambil memperkuat penyerap alami (koridor hijau) menghasilkan penurunan AQI paling berkelanjutan.',
      },
      {
        id: 'h3',
        title: 'Penghijauan Massal Tanpa Regulasi Kendaraan',
        description:
          'Menanam pohon sebanyak mungkin tanpa membatasi emisi kendaraan atau industri.',
        tag: 'Kurang Efektif Jangka Pendek',
        isRecommended: false,
        briefingFeedback:
          'Ruang terbuka hijau sangat penting, tetapi kapasitas serap pohon tidak cukup cepat mengimbangi laju emisi kendaraan jika sumber polusi tidak dikendalikan.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question:
          'Mengapa mengandalkan penyemprotan air di jalan raya saja tidak efektif menurunkan indeks PM2.5 secara permanen?',
        options: [
          'Karena partikel PM2.5 hanya mengendap sementara dan sumber emisi terus memproduksi polutan baru',
          'Karena air menyebabkan polusi udara berubah menjadi hujan asam seketika',
          'Karena pohon kota menyerap air sebelum menyentuh debu jalan',
          'Karena sensor AQI tidak bisa membaca udara yang lembap',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Penyemprotan hanya mengikat debu kasar secara sementara. Tanpa memotong sumber emisi kendaraan dan industri, konsentrasi PM2.5 akan kembali naik.',
        explanationIncorrect:
          'Kurang tepat. Penyemprotan hanya bersifat paliatif sementara; pengendalian di sumber emisi (transportasi & industri) adalah kunci utama.',
      },
      {
        id: 'q2',
        question:
          'Manakah kombinasi kebijakan yang paling efisien dalam skenario anggaran ketat?',
        options: [
          'Membeli filter pabrik maksimal sambil mengabaikan transportasi publik',
          'Memadukan Zona Rendah Emisi, armada bus listrik, koridor hijau, dan sistem peringatan WFH adaptif',
          'Menutup seluruh jalan raya tanpa menyediakan angkutan umum',
          'Hanya mengandalkan pembagian masker gratis tanpa intervensi sumber polusi',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Sinergi antara pengurangan emisi kendaraan, vegetasi penyaring udara, dan proteksi perilaku warga menekan risiko kesehatan paling optimal per rupiah.',
        explanationIncorrect:
          'Belum tepat. Solusi tunggal sering mahal dan tidak menuntaskan akar masalah. Kombinasi regulasi, transisi transportasi, dan ruang hijau jauh lebih efisien.',
      },
      {
        id: 'q3',
        question:
          'Apa peran utama inversi termal yang sering terjadi pada pagi hari di cekungan Jabodetabek?',
        options: [
          'Meniup seluruh polutan langsung ke Samudra Hindia',
          'Menjebak lapisan udara dingin dan polutan di dekat permukaan tanah sehingga AQI melonjak',
          'Mengubah gas CO2 menjadi oksigen murni secara otomatis',
          'Menurunkan suhu mesin kendaraan sehingga emisi berkurang 50%',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Benar! Lapisan udara hangat di atas memerangkap udara dingin yang padat polutan di bawahnya, sehingga konsentrasi PM2.5 meningkat tajam pada jam sibuk pagi.',
        explanationIncorrect:
          'Kurang tepat. Inversi termal justru menahan polutan dekat permukaan tanah karena pergerakan udara vertikal terhambat.',
      },
    ],
  },

  {
    id: 'sumba-energi',
    title: 'Sumba: Pulau Ikonik Transisi Energi',
    category: 'Energi Terbarukan',
    region: 'Pulau Sumba, NTT',
    shortDescription:
      'Gantikan pembangkit diesel mahal dengan mikrogrid surya, turbin angin pesisir, penyimpanan baterai, dan manajemen beban pintar berbasis komunitas.',
    cardImage: '/assets/energi-after.png.png',
    estimatedDuration: '12 menit',
    xpReward: 260,
    mapPosition: { x: 60, y: 76 },
    primaryMetricConfig: {
      key: 'renewableShare',
      label: 'Bauran Energi Terbarukan',
      unit: '%',
      betterDirection: 'higher',
      baselineStart: 24,
      statusQuoPeak: 22,
      safeThreshold: 75,
    },
    baseline: {
      riskPercent: 72,
      emissionsKt: 185,
      populationAtRisk: 320000,
    },
    levels: [
      {
        id: 'level-1',
        levelNumber: 1,
        name: 'Level 1: Pemulihan Dasar',
        description:
          'Ketergantungan solar diesel masih tinggi dan pemadaman bergilir kerap terjadi di desa terpencil.',
        budgetLimit: 5000,
        shockFactor: 1.0,
        shockLabel: 'Fluktuasi Beban Harian Normal',
        targets: {
          maxRisk: 35,
          minPrimaryMetric: 70,
          minProtectedCitizens: 210000,
          maxEmissionsKt: 85,
        },
      },
      {
        id: 'level-2',
        levelNumber: 2,
        name: 'Level 2: Krisis & Anggaran Ketat',
        description:
          'Harga BBM diesel melonjak dan kebutuhan listrik produktif desa meningkat dengan anggaran terbatas.',
        budgetLimit: 4100,
        shockFactor: 1.22,
        shockLabel: 'Lonjakan Harga Diesel & Beban Puncak',
        targets: {
          maxRisk: 30,
          minPrimaryMetric: 76,
          minProtectedCitizens: 245000,
          maxEmissionsKt: 70,
        },
      },
      {
        id: 'level-3',
        levelNumber: 3,
        name: 'Level 3: Badai Kejutan Adaptif',
        description:
          'Cuaca berawan panjang menurunkan output surya sementara angin kencang menguji stabilitas jaringan listrik pulau.',
        budgetLimit: 3550,
        shockFactor: 1.45,
        shockLabel: 'Intermitensi Cuaca Ekstrem',
        targets: {
          maxRisk: 25,
          minPrimaryMetric: 82,
          minProtectedCitizens: 270000,
          maxEmissionsKt: 55,
        },
      },
    ],
    sliders: [
      {
        id: 'plts-komunitas',
        label: 'PLTS Atap & Mikrogrid Desa',
        unit: 'MW',
        min: 0,
        max: 40,
        step: 2,
        defaultValue: 6,
        costPerUnit: 58,
        pillar: 'nature',
        ecoEffect: {
          riskReduction: 1.45,
          primaryImpact: 1.85,
          emissionReduction: 3.2,
          citizenProtection: 6800,
        },
      },
      {
        id: 'pltb-pesisir',
        label: 'Turbin Angin (PLTB) Sabana & Pesisir',
        unit: 'MW',
        min: 0,
        max: 30,
        step: 2,
        defaultValue: 4,
        costPerUnit: 72,
        pillar: 'tech',
        ecoEffect: {
          riskReduction: 1.25,
          primaryImpact: 1.65,
          emissionReduction: 3.1,
          citizenProtection: 5600,
        },
      },
      {
        id: 'baterai-bess',
        label: 'Sistem Baterai BESS',
        controlType: 'toggle',
        toggleActionLabel: '+ Bangun Sistem Baterai BESS',
        toggleActiveLabel: '✓ Sistem Baterai BESS Aktif',
        unit: 'MWh',
        min: 0,
        max: 24,
        step: 24,
        defaultValue: 0,
        costPerUnit: 45,
        pillar: 'infra',
        ecoEffect: {
          riskReduction: 1.35,
          primaryImpact: 1.25,
          emissionReduction: 2.5,
          citizenProtection: 6200,
        },
      },
    ],
    smartPolicy: {
      id: 'smart-grid-sumba',
      label: 'Smart Microgrid & Penyeimbang Beban Otomatis',
      description:
        'Mengatur distribusi daya surya-angin-baterai secara cerdas untuk mencegah pemadaman saat awan tebal dan memangkas kebutuhan cadangan diesel.',
      cost: 300,
      ecoEffect: {
        riskReduction: 11,
        primaryImpact: 12,
        emissionReduction: 22,
        citizenProtection: 42000,
        synergyBonus: 1.15,
      },
    },
    hypotheses: [
      {
        id: 'h1',
        title: 'Bangun PLTS Maksimal Tanpa Baterai Penyimpan',
        description:
          'Menaruh seluruh anggaran pada panel surya tanpa BESS atau diversifikasi turbin angin.',
        tag: 'Rentan Intermitensi',
        isRecommended: false,
        briefingFeedback:
          'Tanpa baterai (BESS) dan sumber pelengkap seperti angin, listrik akan goyah saat mendung atau malam hari sehingga PLTD diesel tetap harus menyala.',
      },
      {
        id: 'h2',
        title: 'Hibrida Surya-Angin, Baterai BESS, & Koperasi Desa',
        description:
          'Memadukan pembangkit terbarukan beragam, penyimpanan energi, dan kesiapan teknisi lokal.',
        tag: 'Solusi Seimbang',
        isRecommended: true,
        briefingFeedback:
          'Tepat! Kombinasi sumber surya (siang) dan angin (sore-malam) yang ditopang BESS serta koperasi desa menciptakan sistem energi bersih yang andal.',
      },
      {
        id: 'h3',
        title: 'Pertahankan Diesel Sebagai Penopang Utama',
        description:
          'Hanya menambah sedikit panel surya agar biaya awal rendah.',
        tag: 'Emisi & Biaya Operasi Tinggi',
        isRecommended: false,
        briefingFeedback:
          'Ketergantungan pada solar diesel membuat emisi karbon dan kerentanan biaya logistik bahan bakar di pulau terpencil tetap tinggi.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question:
          'Mengapa baterai penyimpan energi (BESS) krusial dalam sistem mikrogrid berbasis surya dan angin?',
        options: [
          'Untuk menghasilkan bahan bakar fosil cadangan',
          'Untuk menyimpan kelebihan energi saat puncak produksi dan menjaga stabilitas listrik saat cuaca berubah',
          'Untuk menaikkan tegangan listrik rumah tangga hingga 10 kali lipat',
          'Karena panel surya hanya bekerja jika terhubung dengan generator diesel',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Benar! BESS meredam sifat intermiten energi surya dan angin sehingga pasokan listrik tetap stabil 24 jam tanpa mengandalkan diesel.',
        explanationIncorrect:
          'Kurang tepat. Fungsi utama BESS adalah menyimpan surplus daya dan melepaskannya saat produksi energi terbarukan menurun.',
      },
      {
        id: 'q2',
        question:
          'Apa manfaat pelibatan koperasi teknisi lokal dalam proyek transisi energi di Sumba?',
        options: [
          'Menjamin pemeliharaan jaringan berkelanjutan dan menurunkan risiko sistem mangkrak',
          'Menghapus kebutuhan panel surya dan turbin angin sepenuhnya',
          'Meningkatkan impor BBM bersubsidi ke wilayah pedesaan',
          'Membatasi akses listrik hanya untuk kantor pemerintahan',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Tepat! Kapasitas teknis warga lokal memastikan pemeliharaan cepat, efisiensi pemakaian daya, dan keberlanjutan ekonomi desa.',
        explanationIncorrect:
          'Belum tepat. Koperasi lokal berperan menjaga keandalan operasional serta mendorong kepemilikan masyarakat atas aset energi bersih.',
      },
      {
        id: 'q3',
        question:
          'Mengapa memadukan PLTS (surya) dan PLTB (angin) lebih tangguh dibanding satu jenis pembangkit saja?',
        options: [
          'Karena keduanya memiliki profil waktu produksi yang saling melengkapi',
          'Karena turbin angin hanya berputar saat matahari bersinar terik',
          'Karena biaya perawatannya otomatis menjadi nol rupiah',
          'Karena listrik surya tidak bisa digunakan untuk lampu rumah',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Di banyak wilayah pesisir seperti Sumba, angin sering bertiup kencang saat sore hingga malam ketika produksi surya turun.',
        explanationIncorrect:
          'Kurang tepat. Keunggulan sistem hibrida adalah profil produksi waktu yang saling melengkapi sehingga beban baterai lebih ringan.',
      },
    ],
  },

  {
    id: 'pantura-rob',
    title: 'Pantura: Ancaman Banjir Rob Pesisir',
    category: 'Pesisir & Perubahan Iklim',
    region: 'Pesisir Utara Jawa',
    shortDescription:
      'Lindungi permukiman pesisir dari pasang naik air laut dan penurunan muka tanah dengan sabuk mangrove, tanggul adaptif, dan pengendalian air tanah.',
    cardImage: '/assets/rob-after.png.png',
    estimatedDuration: '12 menit',
    xpReward: 280,
    mapPosition: { x: 40, y: 71 },
    primaryMetricConfig: {
      key: 'inundationCm',
      label: 'Tinggi Genangan Rob',
      unit: 'cm',
      betterDirection: 'lower',
      baselineStart: 62,
      statusQuoPeak: 128,
      safeThreshold: 30,
    },
    baseline: {
      riskPercent: 84,
      emissionsKt: 210,
      populationAtRisk: 850000,
    },
    levels: [
      {
        id: 'level-1',
        levelNumber: 1,
        name: 'Level 1: Pemulihan Dasar',
        description:
          'Pasang purnama rutin merendam jalan utama dan tambak warga. Tekan genangan di bawah ambang aman.',
        budgetLimit: 5000,
        shockFactor: 1.0,
        shockLabel: 'Pasang Purnama Reguler',
        targets: {
          maxRisk: 35,
          maxPrimaryMetric: 38,
          minProtectedCitizens: 520000,
          maxEmissionsKt: 155,
        },
      },
      {
        id: 'level-2',
        levelNumber: 2,
        name: 'Level 2: Krisis & Anggaran Ketat',
        description:
          'Penurunan muka tanah memperparah limpasan air laut sementara anggaran infrastruktur dipangkas.',
        budgetLimit: 4150,
        shockFactor: 1.25,
        shockLabel: 'Pasang Tinggi + Subsidensi Tanah',
        targets: {
          maxRisk: 30,
          maxPrimaryMetric: 32,
          minProtectedCitizens: 610000,
          maxEmissionsKt: 135,
        },
      },
      {
        id: 'level-3',
        levelNumber: 3,
        name: 'Level 3: Badai Kejutan Adaptif',
        description:
          'Gelombang badai siklonik bertemu pasang maksimum pada pukul 09:00–11:00. Solusi harus tangguh dan hemat biaya.',
        budgetLimit: 3500,
        shockFactor: 1.48,
        shockLabel: 'Gelombang Badai & Pasang Ekstrem',
        targets: {
          maxRisk: 25,
          maxPrimaryMetric: 26,
          minProtectedCitizens: 690000,
          maxEmissionsKt: 118,
        },
      },
    ],
    sliders: [
      {
        id: 'sabuk-mangrove',
        label: 'Restorasi Sabuk Hijau Mangrove',
        unit: 'hektare',
        min: 0,
        max: 150,
        step: 5,
        defaultValue: 20,
        costPerUnit: 13,
        pillar: 'nature',
        ecoEffect: {
          riskReduction: 0.42,
          primaryImpact: 0.58,
          emissionReduction: 0.85,
          citizenProtection: 3800,
        },
      },
      {
        id: 'tanggul-beton',
        label: 'Tanggul Laut & Pintu Air',
        controlType: 'toggle',
        toggleActionLabel: '+ Bangun Tanggul Pesisir',
        toggleActiveLabel: '✓ Tanggul Pesisir Aktif',
        unit: 'km',
        min: 0,
        max: 15,
        step: 15,
        defaultValue: 0,
        costPerUnit: 95,
        pillar: 'infra',
        ecoEffect: {
          riskReduction: 1.45,
          primaryImpact: 2.35,
          emissionReduction: -1.2,
          citizenProtection: 16500,
        },
      },
      {
        id: 'pompa-polder',
        label: 'Sistem Drainase & Polder Cerdas',
        unit: 'unit',
        min: 0,
        max: 20,
        step: 1,
        defaultValue: 3,
        costPerUnit: 85,
        pillar: 'tech',
        ecoEffect: {
          riskReduction: 1.75,
          primaryImpact: 2.45,
          emissionReduction: 1.4,
          citizenProtection: 19500,
        },
      },
    ],
    smartPolicy: {
      id: 'smart-early-warning-rob',
      label: 'Peringatan Dini Pasang & Rumah Apung Adaptif',
      description:
        'Sensor elevasi air laut terhubung ke sirine kampung dan adaptasi bangunan panggung/apung warga untuk memangkas kerugian aset saat puncak rob.',
      cost: 310,
      ecoEffect: {
        riskReduction: 12,
        primaryImpact: 16,
        emissionReduction: 14,
        citizenProtection: 115000,
        synergyBonus: 1.14,
      },
    },
    hypotheses: [
      {
        id: 'h1',
        title: 'Bangun Tanggul Beton Setinggi Mungkin Sepanjang Pantai',
        description:
          'Mengandalkan infrastruktur keras beton 100% untuk membendung laut tanpa restorasi pesisir.',
        tag: 'Risiko Biaya & Ekologi Tinggi',
        isRecommended: false,
        briefingFeedback:
          'Tanggul beton sangat mahal, menambah emisi konstruksi, dan bisa amblas jika penurunan muka tanah akibat penyedotan air tanah tidak dihentikan.',
      },
      {
        id: 'h2',
        title: 'Solusi Hibrida: Mangrove, Stop Air Tanah, Polder & Tanggul Terarah',
        description:
          'Memadukan peredam gelombang alami (mangrove), penghentian subsidensi tanah, polder, dan tanggul di titik kritis.',
        tag: 'Solusi Seimbang',
        isRecommended: true,
        briefingFeedback:
          'Tepat! Sabuk mangrove meredam energi gelombang dengan biaya jauh lebih hemat sekaligus menyerap karbon, sementara stop air tanah menahan laju amblasnya daratan.',
      },
      {
        id: 'h3',
        title: 'Hanya Andalkan Pompa Air Tanpa Menahan Pasang Laut',
        description:
          'Membiarkan air laut masuk lalu memompanya keluar terus-menerus.',
        tag: 'Tidak Berkelanjutan',
        isRecommended: false,
        briefingFeedback:
          'Pompa akan kewalahan saat badai pasang ekstrem jika tidak ada sabuk hijau atau penahan alami di garis pantai.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question:
          'Mengapa pembangunan tanggul beton masif tanpa menghentikan penyedotan air tanah berisiko gagal di Pantura?',
        options: [
          'Karena tanah terus mengalami penurunan (land subsidence) sehingga tanggul ikut turun atau terlampaui air laut',
          'Karena beton menyerap air asin lalu berubah menjadi pasir',
          'Karena tanggul beton mengundang gelombang tsunami setiap bulan',
          'Karena air tanah tidak berhubungan dengan ketinggian permukaan daratan',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Penurunan muka tanah (land subsidence) akibat ekstraksi air tanah berlebih membuat elevasi daratan terus merosot di bawah muka laut.',
        explanationIncorrect:
          'Kurang tepat. Akar masalah ganda di Pantura adalah kenaikan muka laut sekaligus penurunan muka tanah akibat penyedotan air tanah dalam.',
      },
      {
        id: 'q2',
        question:
          'Apa keunggulan ekologis dan ekonomis sabuk mangrove dibanding tanggul beton murni?',
        options: [
          'Mangrove meredam energi gelombang, menangkap sedimen alami, menyerap karbon biru, dan berbiaya lebih efisien',
          'Mangrove bisa dipindahkan dalam 1 jam ke kota lain',
          'Mangrove menghilangkan kebutuhan air bersih bagi warga pesisir',
          'Mangrove tidak membutuhkan ruang pantai sama sekali',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Tepat! Ekosistem mangrove berfungsi sebagai pelindung pantai hidup (living shoreline) yang juga menyimpan karbon biru.',
        explanationIncorrect:
          'Belum tepat. Keunggulan utama mangrove adalah meredam ombak, menjebak lumpur pembentuk daratan, dan menyerap karbon.',
      },
      {
        id: 'q3',
        question:
          'Dalam pendekatan Building with Nature di pesisir Pantura, apa fungsi utama kolam retensi/polder?',
        options: [
          'Menampung sementara luapan air hujan dan pasang agar tidak merendam permukiman sebelum dialirkan terkendali',
          'Mengubah air laut asin menjadi bahan bakar kendaraan',
          'Mengeringkan seluruh tambak ikan di sekitar pantai',
          'Menghentikan pasang surut bulan secara permanen',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Polder dan kolam retensi memberi ruang bagi air untuk ditampung sementara sehingga puncak genangan di permukiman berkurang drastis.',
        explanationIncorrect:
          'Kurang tepat. Polder bekerja sebagai penampung penyangga (buffer) agar drainase tidak meluap saat muka laut sedang tinggi.',
      },
    ],
  },

  {
    id: 'bantargebang-sampah',
    title: 'Bantargebang: Krisis Gunung Sampah',
    category: 'Ekonomi Sirkular & Limbah',
    region: 'Bekasi / DKI Jakarta',
    shortDescription:
      'Cegah kolapsnya TPA Bantargebang dan ledakan gas metana melalui pemilahan dari sumber, kompos organik, RDF, serta bank sampah sirkular.',
    cardImage: '/assets/sampah-after.png.png',
    estimatedDuration: '12 menit',
    xpReward: 250,
    mapPosition: { x: 33, y: 70 },
    primaryMetricConfig: {
      key: 'wasteReductionPercent',
      label: 'Reduksi Timbulan ke TPA',
      unit: '%',
      betterDirection: 'higher',
      baselineStart: 18,
      statusQuoPeak: 14,
      safeThreshold: 70,
    },
    baseline: {
      riskPercent: 80,
      emissionsKt: 390,
      populationAtRisk: 640000,
    },
    levels: [
      {
        id: 'level-1',
        levelNumber: 1,
        name: 'Level 1: Pemulihan Dasar',
        description:
          'Lebih dari 7.500 ton sampah masuk setiap hari. Kurangi beban TPA dan tekan emisi gas metana.',
        budgetLimit: 5000,
        shockFactor: 1.0,
        shockLabel: 'Timbulan Harian Reguler',
        targets: {
          maxRisk: 35,
          minPrimaryMetric: 65,
          minProtectedCitizens: 410000,
          maxEmissionsKt: 210,
        },
      },
      {
        id: 'level-2',
        levelNumber: 2,
        name: 'Level 2: Krisis & Anggaran Ketat',
        description:
          'Musim hujan meningkatkan risiko longsor tumpukan sampah dan pencemaran lindi dengan anggaran terbatas.',
        budgetLimit: 4050,
        shockFactor: 1.25,
        shockLabel: 'Hujan Lebat & Tekanan Lindi',
        targets: {
          maxRisk: 30,
          minPrimaryMetric: 72,
          minProtectedCitizens: 470000,
          maxEmissionsKt: 180,
        },
      },
      {
        id: 'level-3',
        levelNumber: 3,
        name: 'Level 3: Badai Kejutan Adaptif',
        description:
          'Lonjakan sampah pasca-libur panjang memicu risiko kebakaran metana dan penutupan zona buang.',
        budgetLimit: 3500,
        shockFactor: 1.46,
        shockLabel: 'Lonjakan Puncak Limbah & Gas Metana',
        targets: {
          maxRisk: 25,
          minPrimaryMetric: 78,
          minProtectedCitizens: 530000,
          maxEmissionsKt: 155,
        },
      },
    ],
    sliders: [
      {
        id: 'kompos-maggot',
        label: 'Sentra Kompos & Biokonversi Maggot BSF',
        unit: 'fasilitas',
        min: 0,
        max: 40,
        step: 2,
        defaultValue: 6,
        costPerUnit: 38,
        pillar: 'nature',
        ecoEffect: {
          riskReduction: 1.35,
          primaryImpact: 1.65,
          emissionReduction: 5.5,
          citizenProtection: 9800,
        },
      },
      {
        id: 'bank-sampah',
        label: 'Pemilahan Rumah Tangga & Bank Sampah',
        unit: 'kelurahan',
        min: 0,
        max: 60,
        step: 2,
        defaultValue: 10,
        costPerUnit: 22,
        pillar: 'social',
        ecoEffect: {
          riskReduction: 0.92,
          primaryImpact: 1.1,
          emissionReduction: 3.5,
          citizenProtection: 8200,
        },
      },
      {
        id: 'rdf-plant',
        label: 'Fasilitas Waste-to-Energy (RDF)',
        controlType: 'toggle',
        toggleActionLabel: '+ Bangun Fasilitas RDF',
        toggleActiveLabel: '✓ Fasilitas RDF Aktif',
        unit: 'unit',
        min: 0,
        max: 8,
        step: 8,
        defaultValue: 0,
        costPerUnit: 135,
        pillar: 'tech',
        ecoEffect: {
          riskReduction: 2.6,
          primaryImpact: 2.9,
          emissionReduction: 10.5,
          citizenProtection: 20500,
        },
      },
    ],
    smartPolicy: {
      id: 'smart-epr-plastic',
      label: 'Skema EPR Kemasan & Insentif Retribusi Pilah',
      description:
        'Mewajibkan produsen menanggung daur ulang kemasan serta memberi diskon retribusi bagi warga yang memilah sampah dari rumah.',
      cost: 290,
      ecoEffect: {
        riskReduction: 12,
        primaryImpact: 14,
        emissionReduction: 42,
        citizenProtection: 88000,
        synergyBonus: 1.15,
      },
    },
    hypotheses: [
      {
        id: 'h1',
        title: 'Tambah Truk & Perluas Zona Penimbunan TPA',
        description:
          'Mengandalkan pengangkutan cepat dan perluasan lahan urug tanpa pemilahan dari rumah tangga.',
        tag: 'Menunda Krisis Saja',
        isRecommended: false,
        briefingFeedback:
          'Memperluas lahan TPA tanpa mengurangi timbulan dari hulu hanya memindahkan masalah; kapasitas akan tetap penuh dan emisi metana tetap tinggi.',
      },
      {
        id: 'h2',
        title: 'Sirkular Hulu-Hilir: Pemilahan, Kompos/BSF, RDF & EPR',
        description:
          'Mengolah sampah organik di tingkat kawasan, memilah anorganik bernilai, dan mengonversi residu dengan teknologi RDF.',
        tag: 'Solusi Seimbang',
        isRecommended: true,
        briefingFeedback:
          'Tepat! Karena >50% sampah perkotaan adalah organik, kombinasi kompos/BSF, pemilahan warga, dan RDF secara drastis memangkas beban TPA dan gas metana.',
      },
      {
        id: 'h3',
        title: 'Bakar Semua Sampah Tercampur Tanpa Pemilahan',
        description:
          'Mengandalkan pengolahan termal langsung tanpa memisahkan sampah basah dan organik.',
        tag: 'Tidak Efisien Secara Energi',
        isRecommended: false,
        briefingFeedback:
          'Sampah Indonesia memiliki kadar air tinggi dari limbah organik sehingga pembakaran langsung tanpa pemilahan boros energi dan berisiko emisi berbahaya.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question:
          'Mengapa pengelolaan sampah organik (sisa makanan) sangat menentukan pengurangan emisi gas rumah kaca di TPA?',
        options: [
          'Karena pembusukan organik tanpa oksigen di TPA menghasilkan gas metana (CH4) yang daya pemanasannya jauh lebih kuat dari CO2',
          'Karena sampah organik berubah menjadi plastik mikro dalam semalam',
          'Karena sampah organik tidak bisa dikomposkan sama sekali',
          'Karena sampah organik menyerap seluruh air hujan di kota',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Sampah organik yang tertimbun anaerobik memproduksi metana (CH4), gas rumah kaca potensial sekaligus pemicu kebakaran di TPA.',
        explanationIncorrect:
          'Kurang tepat. Penimbunan organik secara tertutup tanpa oksigen menghasilkan gas metana yang sangat berbahaya bagi iklim dan keselamatan TPA.',
      },
      {
        id: 'q2',
        question:
          'Apa prinsip utama Extended Producer Responsibility (EPR) dalam pengendalian sampah?',
        options: [
          'Produsen ikut bertanggung jawab atas daur ulang dan pengurangan limbah kemasan produknya pasca-konsumsi',
          'Warga dilarang membeli produk kemasan apa pun',
          'Pemerintah menanggung seluruh biaya penimbunan di TPA tanpa batas',
          'Semua sampah diekspor ke luar negeri secara gratis',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Tepat! EPR mendorong produsen merancang kemasan yang mudah didaur ulang dan mendanai sistem pengumpulannya.',
        explanationIncorrect:
          'Belum tepat. EPR adalah skema tanggung jawab produsen terhadap siklus hidup kemasan setelah dikonsumsi masyarakat.',
      },
      {
        id: 'q3',
        question:
          'Mengapa pemilahan dari sumber (rumah tangga) mempercepat kinerja fasilitas kompos dan RDF?',
        options: [
          'Karena sampah organik basah tidak tercampur residu plastik atau B3 sehingga kualitas kompos dan nilai kalor RDF tetap tinggi',
          'Karena warna kantong sampah menentukan berat timbulan',
          'Karena truk sampah tidak perlu mengangkut sampah sama sekali',
          'Karena sampah yang dipilah otomatis menguap di udara',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Pemilahan di hulu menjaga kemurnian bahan baku daur ulang, mempercepat proses kompos/BSF, dan meningkatkan efisiensi RDF.',
        explanationIncorrect:
          'Kurang tepat. Sampah tercampur menurunkan kualitas kompos dan merusak mesin pengolahan hilir.',
      },
    ],
  },

  {
    id: 'kalimantan-gambut',
    title: 'Kalimantan: Restorasi Lahan Gambut',
    category: 'Kehutanan & Karbon',
    region: 'Kalimantan Tengah',
    shortDescription:
      'Jaga tinggi muka air lahan gambut tropis melalui sekat kanal, revegetasi spesies asli, patroli Masyarakat Peduli Api, dan pengawasan satelit.',
    cardImage: '/assets/gambut-after.png.png',
    estimatedDuration: '12 menit',
    xpReward: 270,
    mapPosition: { x: 47, y: 47 },
    primaryMetricConfig: {
      key: 'waterTableCm',
      label: 'Tinggi Muka Air Gambut',
      unit: 'cm',
      betterDirection: 'higher', // Mendekati 0 atau >= -40 cm (kita ukur dalam skala kelembapan/elevasi relatif 0..100 cm di atas ambang kritis -80cm, atau langsung cm dari -80 ke 0 -> lebih mudah dibaca: indeks kebasahan 0-100 atau cm -80..0; kita pakai cm dari -85 ke -10 atau Indeks Kebasahan? Prompt menyebut Tinggi Genangan cm, Risiko %, Emisi kt CO2e. Untuk gambut, Tinggi Muka Air (cm di atas ambang kritis) atau -cm; pakai 0..80 cm Ketinggian Air Tanah dari Batas Kering!)
      baselineStart: 22,
      statusQuoPeak: 8,
      safeThreshold: 60,
    },
    baseline: {
      riskPercent: 82,
      emissionsKt: 540,
      populationAtRisk: 480000,
    },
    levels: [
      {
        id: 'level-1',
        levelNumber: 1,
        name: 'Level 1: Pemulihan Dasar',
        description:
          'Kanal drainase lama mengeringkan kubah gambut menjelang kemarau. Pulihkan kebasahan gambut agar tahan api.',
        budgetLimit: 5000,
        shockFactor: 1.0,
        shockLabel: 'Kemarau Normal',
        targets: {
          maxRisk: 35,
          minPrimaryMetric: 58,
          minProtectedCitizens: 310000,
          maxEmissionsKt: 260,
        },
      },
      {
        id: 'level-2',
        levelNumber: 2,
        name: 'Level 2: Krisis & Anggaran Ketat',
        description:
          'Musim kering lebih panjang mengancam oksidasi gambut dan kabut asap lintas provinsi.',
        budgetLimit: 4100,
        shockFactor: 1.25,
        shockLabel: 'Kemarau Panjang El Nino Moderat',
        targets: {
          maxRisk: 30,
          minPrimaryMetric: 64,
          minProtectedCitizens: 355000,
          maxEmissionsKt: 220,
        },
      },
      {
        id: 'level-3',
        levelNumber: 3,
        name: 'Level 3: Badai Kejutan Adaptif',
        description:
          'El Nino kuat memicu kekeringan ekstrem dan titik panas serentak di beberapa konsesi dengan anggaran ketat.',
        budgetLimit: 3550,
        shockFactor: 1.48,
        shockLabel: 'El Nino Ekstrem & Angin Kering',
        targets: {
          maxRisk: 25,
          minPrimaryMetric: 70,
          minProtectedCitizens: 395000,
          maxEmissionsKt: 185,
        },
      },
    ],
    sliders: [
      {
        id: 'sekat-kanal',
        label: 'Pembangunan Sekat Kanal (Canal Blocking)',
        unit: 'sekat',
        min: 0,
        max: 60,
        step: 2,
        defaultValue: 8,
        costPerUnit: 42,
        pillar: 'infra',
        ecoEffect: {
          riskReduction: 0.95,
          primaryImpact: 1.1,
          emissionReduction: 5.4,
          citizenProtection: 5800,
        },
      },
      {
        id: 'revegetasi-gambut',
        label: 'Revegetasi Jelutung & Ramin Asli Gambut',
        unit: 'hektare',
        min: 0,
        max: 150,
        step: 5,
        defaultValue: 20,
        costPerUnit: 14,
        pillar: 'nature',
        ecoEffect: {
          riskReduction: 0.38,
          primaryImpact: 0.46,
          emissionReduction: 2.8,
          citizenProtection: 2800,
        },
      },
      {
        id: 'sumur-bor-mpa',
        label: 'Patroli Api & Embung Pemadam',
        controlType: 'toggle',
        toggleActionLabel: '+ Aktifkan Patroli Api & Embung',
        toggleActiveLabel: '✓ Patroli Api & Embung Aktif',
        unit: 'regu',
        min: 0,
        max: 20,
        step: 20,
        defaultValue: 0,
        costPerUnit: 45,
        pillar: 'social',
        ecoEffect: {
          riskReduction: 1.55,
          primaryImpact: 0.95,
          emissionReduction: 6.8,
          citizenProtection: 10500,
        },
      },
    ],
    smartPolicy: {
      id: 'smart-satelit-gambut',
      label: 'Sensor Tinggi Muka Air Real-Time & Patroli Drone',
      description:
        'Memantau kelembapan kubah gambut 24 jam dan mendeteksi titik panas dini sebelum api menjalar ke lapisan gambut dalam.',
      cost: 300,
      ecoEffect: {
        riskReduction: 13,
        primaryImpact: 11,
        emissionReduction: 58,
        citizenProtection: 68000,
        synergyBonus: 1.14,
      },
    },
    hypotheses: [
      {
        id: 'h1',
        title: 'Hanya Siapkan Regu Pemadam Saat Kebakaran Terjadi',
        description:
          'Menunggu titik api muncul baru melakukan pemadaman tanpa menutup kanal drainase.',
        tag: 'Reaktif & Berisiko Kabut Asap',
        isRecommended: false,
        briefingFeedback:
          'Api di lahan gambut kering membakar di bawah permukaan tanah dan sangat sulit dipadamkan; pencegahan dengan pembasahan (rewetting) jauh lebih efektif.',
      },
      {
        id: 'h2',
        title: '3R Gambut: Pembasahan (Sekat Kanal), Revegetasi & Revitalisasi Ekonomi',
        description:
          'Menahan air di kubah gambut, menanam spesies asli rawa, dan mengganti pembukaan lahan bakar dengan paludikultur.',
        tag: 'Solusi Seimbang',
        isRecommended: true,
        briefingFeedback:
          'Tepat! Pendekatan 3R (Rewetting, Revegetation, Revitalization) menjaga gambut tetap basah, menghentikan oksidasi karbon, dan memberi penghidupan warga.',
      },
      {
        id: 'h3',
        title: 'Buka Kanal Lebih Lebar untuk Mengalirkan Air Sungai',
        description:
          'Membuat kanal baru agar perahu pemadam mudah masuk ke tengah hutan.',
        tag: 'Memperparah Kekeringan',
        isRecommended: false,
        briefingFeedback:
          'Membuka kanal baru justru menguras air dari kubah gambut sehingga gambut makin kering dan jauh lebih mudah terbakar!',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question:
          'Mengapa kebakaran lahan gambut menghasilkan kabut asap pekat dan emisi karbon jauh lebih besar daripada kebakaran semak biasa?',
        options: [
          'Karena gambut menyimpan cadangan karbon organik sangat tebal di bawah tanah yang ikut membara saat kering',
          'Karena pohon di Kalimantan mengandung minyak bumi murni',
          'Karena sekat kanal mempercepat angin kencang di hutan',
          'Karena air sungai berubah menjadi asap saat terkena matahari',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Lahan gambut tropis menyimpan karbon ribuan tahun di lapisan tanah basah; jika dikeringkan dan terbakar, karbon masif terlepas sebagai asap dan CO2.',
        explanationIncorrect:
          'Kurang tepat. Kubah gambut adalah penyimpan karbon tanah yang sangat besar dan terbakar di bawah permukaan (smoldering) ketika muka airnya turun.',
      },
      {
        id: 'q2',
        question:
          'Apa tujuan utama pembangunan sekat kanal (canal blocking) pada restorasi gambut?',
        options: [
          'Menahan laju keluarnya air agar tinggi muka air gambut tetap basah dan tidak mudah terbakar',
          'Mengeringkan lahan gambut secepat mungkin untuk jalan tol',
          'Membuang seluruh air hujan ke laut dalam waktu 1 jam',
          'Mengganti seluruh pohon rawa dengan tanaman gurun',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Tepat! Sekat kanal memperlambat aliran air keluar dari kubah gambut sehingga gambut tetap jenuh air selama musim kemarau.',
        explanationIncorrect:
          'Belum tepat. Sekat kanal berfungsi membendung air agar gambut tetap lembap (rewetting) dan mencegah oksidasi karbon.',
      },
      {
        id: 'q3',
        question:
          'Apa yang dimaksud dengan paludikultur dalam revitalisasi ekonomi masyarakat gambut?',
        options: [
          'Budi daya komoditas bernilai ekonomi yang adaptif lahan basah tanpa mengeringkan atau membakar gambut',
          'Pembukaan lahan gambut dengan cara membakar serentak',
          'Penambangan batu bara di tengah cagar alam gambut',
          'Pengeringan total rawa untuk tanaman lahan kering',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar! Paludikultur memadukan kelestarian hidrologi gambut basah dengan penghasilan warga, misalnya lewat jelutung, sagu, atau perikanan rawa.',
        explanationIncorrect:
          'Kurang tepat. Paludikultur adalah pertanian/kehutanan ramah gambut basah tanpa drainase dan tanpa bakar.',
      },
    ],
  },
];

/**
 * Mengembalikan nilai awal slider untuk sebuah modul.
 */
export function getDefaultSliderValues(moduleData) {
  if (!moduleData?.sliders) return {};
  return moduleData.sliders.reduce((acc, slider) => {
    acc[slider.id] = slider.defaultValue;
    return acc;
  }, {});
}
