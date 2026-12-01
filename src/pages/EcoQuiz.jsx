import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Droplets,
  HelpCircle,
  Recycle,
  RotateCcw,
  Sparkles,
  Trees,
  Wind,
  XCircle,
} from 'lucide-react';

const QUIZ_TOPICS = [
  {
    id: 'udara',
    title: 'Kualitas Udara & Transportasi Kota',
    subtitle: 'Polusi PM2.5, ruang terbuka hijau, dan mobilitas bersih perkotaan.',
    icon: Wind,
    accent: 'text-secondary bg-sky-50 border-sky-200',
    questions: [
      {
        id: 'u1',
        question:
          'Sumber utama partikulat PM2.5 di wilayah perkotaan padat seperti Jabodetabek adalah...',
        options: [
          'Emisi kendaraan berbahan bakar fosil dan aktivitas industri/pembangkit sekitar',
          'Penguapan air laut dari Teluk Jakarta pada malam hari',
          'Penanaman pohon rindang di sepanjang trotoar',
          'Penggunaan bus listrik dan jalur sepeda',
        ],
        correctIndex: 0,
        explanation:
          'Transportasi darat berbahan bakar fosil dan emisi industri menyumbang porsi terbesar polusi partikulat halus PM2.5.',
      },
      {
        id: 'u2',
        question:
          'Mengapa Ruang Terbuka Hijau (RTH) perlu dipadukan dengan peralihan ke transportasi publik listrik?',
        options: [
          'RTH membantu menyerap polutan dan menurunkan suhu kota sementara bus listrik memotong sumber emisi',
          'Bus listrik membutuhkan daun pohon sebagai bahan bakar',
          'RTH menghentikan angin agar asap tetap diam di satu tempat',
          'Bus listrik tidak bisa beroperasi tanpa hutan kota',
        ],
        correctIndex: 0,
        explanation:
          'Memotong emisi di hulu sambil memperluas penyerap alami memberikan pemulihan kualitas udara yang berkelanjutan.',
      },
      {
        id: 'u3',
        question:
          'Tindakan sederhana apa yang dapat dilakukan warga kota untuk ikut menekan polusi udara harian?',
        options: [
          'Menggunakan angkutan umum, berjalan kaki/bersepeda jarak dekat, dan rutin uji emisi',
          'Menyalakan mesin kendaraan diam di garasi selama 30 menit',
          'Membakar sampah daun di halaman rumah setiap sore',
          'Memilih kendaraan pribadi untuk perjalanan 200 meter',
        ],
        correctIndex: 0,
        explanation:
          'Peralihan ke angkutan umum dan perawatan mesin kendaraan langsung menurunkan emisi harian masyarakat.',
      },
    ],
  },
  {
    id: 'energi',
    title: 'Transisi Energi Bersih & Terbarukan',
    subtitle: 'Pemanfaatan surya, angin, dan penyimpanan baterai untuk kemandirian energi.',
    icon: Sparkles,
    accent: 'text-amber-700 bg-amber-50 border-amber-200',
    questions: [
      {
        id: 'e1',
        question:
          'Apa fungsi utama sistem baterai (BESS) dalam transisi energi surya dan angin di Pulau Sumba?',
        options: [
          'Menyimpan kelebihan listrik saat puncak produksi agar pasokan tetap stabil saat mendung atau malam',
          'Menghasilkan bahan bakar solar tambahan untuk generator diesel',
          'Mempercepat putaran angin di malam hari',
          'Menggantikan fungsi tiang transmisi listrik desa',
        ],
        correctIndex: 0,
        explanation:
          'Energi surya dan angin bersifat fluktuatif; BESS memastikan listrik bersih tetap stabil 24 jam.',
      },
      {
        id: 'e2',
        question:
          'Mengapa menggabungkan PLTS (surya) dan PLTB (angin) lebih andal daripada satu sumber saja?',
        options: [
          'Karena waktu puncak produksi surya (siang) dan angin (sore/malam) saling melengkapi',
          'Karena turbin angin hanya berputar jika panel surya dimatikan',
          'Karena keduanya tidak membutuhkan perawatan sama sekali',
          'Karena listrik angin hanya bisa dipakai untuk lampu jalan',
        ],
        correctIndex: 0,
        explanation:
          'Sistem hibrida menjaga pasokan listrik lebih merata sepanjang hari dan meringankan kapasitas baterai.',
      },
      {
        id: 'e3',
        question:
          'Kebiasaan hemat energi di rumah yang paling berdampak menurunkan emisi pembangkit fosil adalah...',
        options: [
          'Mematikan peralatan listrik saat tidak dipakai dan memilih perangkat hemat daya',
          'Menyalakan pendingin ruangan dengan jendela terbuka lebar',
          'Membiarkan lampu teras menyala sepanjang siang hari',
          'Mengisi daya ponsel tanpa henti selama 24 jam',
        ],
        correctIndex: 0,
        explanation:
          'Efisiensi penggunaan listrik di rumah mengurangi beban puncak jaringan dan penggunaan bahan bakar fosil.',
      },
    ],
  },
  {
    id: 'pesisir',
    title: 'Perlindungan Pesisir & Ekosistem Laut',
    subtitle: 'Sabuk mangrove, drainase adaptif, dan ketahanan terhadap banjir rob.',
    icon: Droplets,
    accent: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    questions: [
      {
        id: 'p1',
        question:
          'Mengapa kombinasi sabuk mangrove dan drainase polder lebih tangguh menahan banjir rob dibanding beton saja?',
        options: [
          'Mangrove meredam energi gelombang pantai secara alami sementara polder mengalirkan genangan dari daratan',
          'Mangrove mengubah air laut menjadi air tawar siap minum',
          'Tanggul beton selalu larut terkena air hujan dalam seminggu',
          'Polder menghentikan pasang surut bulan secara permanen',
        ],
        correctIndex: 0,
        explanation:
          'Pendekatan hibrida alam dan rekayasa meredam ombak di garis pantai sekaligus menjaga jalan dan permukiman tetap kering.',
      },
      {
        id: 'p2',
        question:
          'Apa manfaat desain rumah panggung atau fondasi tinggi di kawasan rawan rob pesisir?',
        options: [
          'Melindungi lantai hunian dan aset warga dari limpasan air pasang saat puncak rob',
          'Membuat rumah lebih mudah tenggelam ke dalam lumpur',
          'Mengurangi kebutuhan cahaya matahari di dalam rumah',
          'Meningkatkan laju penurunan muka tanah',
        ],
        correctIndex: 0,
        explanation:
          'Elevasi lantai rumah memberi ruang aman terhadap kenaikan muka air laut saat pasang ekstrem.',
      },
      {
        id: 'p3',
        question:
          'Selain kenaikan muka air laut, faktor lokal apa yang memperparah banjir rob di Pesisir Utara Jawa?',
        options: [
          'Penurunan muka tanah akibat penyedotan air tanah dalam secara berlebihan',
          'Penanaman terumbu karang di lepas pantai',
          'Penggunaan perahu nelayan bertenaga surya',
          'Curah hujan yang terlalu rendah sepanjang tahun',
        ],
        correctIndex: 0,
        explanation:
          'Pengambilan air tanah berlebih membuat elevasi daratan pesisir turun, sehingga air pasang lebih mudah melimpas.',
      },
    ],
  },
  {
    id: 'sampah',
    title: 'Pengelolaan Sampah & Ekonomi Sirkular',
    subtitle: 'Pemilahan dari rumah, kompos organik, dan fasilitas Waste-to-Energy.',
    icon: Recycle,
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    questions: [
      {
        id: 's1',
        question:
          'Gas berbahaya apa yang muncul dari tumpukan sampah organik tercampur di TPA dan memicu pemanasan global?',
        options: [
          'Gas Metana (CH4)',
          'Gas Oksigen (O2)',
          'Gas Helium (He)',
          'Uap Air Murni (H2O)',
        ],
        correctIndex: 0,
        explanation:
          'Pembusukan anaerobik sampah organik menghasilkan gas metana (CH4) yang mudah terbakar dan berdampak besar pada iklim.',
      },
      {
        id: 's2',
        question:
          'Kebiasaan rumah tangga paling efektif untuk mengurangi beban TPA seperti Bantargebang adalah...',
        options: [
          'Memilah sampah organik untuk kompos serta mendaur ulang kemasan bersih sejak dari rumah',
          'Membakar sampah plastik di halaman rumah setiap sore',
          'Mencampur baterai bekas dengan sisa makanan basah',
          'Membuang sampah ke saluran air saat hujan turun',
        ],
        correctIndex: 0,
        explanation:
          'Pemilahan dari rumah memangkas timbulan sampah organik di TPA sekaligus menjaga nilai ekonomi bahan daur ulang.',
      },
      {
        id: 's3',
        question:
          'Mengapa fasilitas Waste-to-Energy (RDF) tetap membutuhkan pemilahan sampah dari masyarakat?',
        options: [
          'Agar sampah basah tidak menurunkan nilai kalor dan bahan daur ulang bernilai bisa dimanfaatkan kembali',
          'Agar truk sampah tidak perlu mengangkut sampah sama sekali',
          'Agar sampah plastik berubah menjadi air bersih secara otomatis',
          'Karena mesin RDF hanya menerima sampah daun basah',
        ],
        correctIndex: 0,
        explanation:
          'Pemilahan di hulu meningkatkan efisiensi pemrosesan hilir dan memaksimalkan ekonomi sirkular.',
      },
    ],
  },
  {
    id: 'hutan',
    title: 'Konservasi Hutan & Lahan Gambut',
    subtitle: 'Sekat kanal pembasahan gambut, pencegahan karhutla, dan revegetasi.',
    icon: Trees,
    accent: 'text-teal-700 bg-teal-50 border-teal-200',
    questions: [
      {
        id: 'h1',
        question:
          'Apa tujuan utama pembangunan sekat kanal (canal blocking) pada lahan gambut di Kalimantan?',
        options: [
          'Menahan air agar lahan gambut tetap basah sehingga tidak mudah terbakar dan tidak melepas karbon',
          'Mengeringkan rawa gambut secepat mungkin untuk jalan raya',
          'Membuang seluruh air hujan langsung ke laut',
          'Membuka jalur api agar kebakaran cepat menyebar',
        ],
        correctIndex: 0,
        explanation:
          'Gambut yang basah mencegah kebakaran bawah permukaan dan menjaga cadangan karbon raksasa tetap tersimpan.',
      },
      {
        id: 'h2',
        question:
          'Mengapa revegetasi gambut lebih efektif menggunakan tanaman asli rawa seperti jelutung dan ramin?',
        options: [
          'Karena beradaptasi alami di tanah basah gambut dan membantu menjaga kelembapan ekosistem',
          'Karena tanaman rawa hanya tumbuh di daerah gurun kering',
          'Karena tanaman asli rawa tidak membutuhkan air sama sekali',
          'Karena akar jelutung menyerap plastik dari sungai',
        ],
        correctIndex: 0,
        explanation:
          'Spesies endemik rawa mampu bertahan di lahan basah sekaligus memulihkan keanekaragaman hayati hutan gambut.',
      },
      {
        id: 'h3',
        question:
          'Bagaimana peran masyarakat sekitar dalam mencegah kebakaran hutan dan lahan (karhutla)?',
        options: [
          'Membuka lahan tanpa bakar dan ikut patroli deteksi dini titik panas bersama Masyarakat Peduli Api',
          'Membakar semak kering di siang hari saat angin kencang',
          'Membuat kanal baru untuk menguras air rawa gambut',
          'Menunggu kabut asap tebal baru melapor',
        ],
        correctIndex: 0,
        explanation:
          'Pencegahan berbasis komunitas tanpa bakar jauh lebih efektif daripada pemadaman saat api sudah masuk ke lapisan gambut.',
      },
    ],
  },
];

export default function EcoQuiz({ highContrast }) {
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const [answers, setAnswers] = useState({});

  const activeTopic = QUIZ_TOPICS.find((t) => t.id === selectedTopicId) || null;

  if (!activeTopic) {
    return (
      <div className="space-y-6">
        <section
          className={`hc-surface rounded-[12px] border p-6 shadow-sm ${
            highContrast
              ? 'border-yellow-400/40 bg-zinc-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${
              highContrast ? 'text-yellow-400' : 'text-primary'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Kuis Ekosistem Nusantara</span>
          </span>
          <h1 className="mt-1 font-heading text-2xl font-extrabold">
            Pilih Topik Pembelajaran Kesadaran Lingkungan
          </h1>
          <p className="mt-1 text-xs text-slate-600 hc-text-muted sm:text-sm">
            Klik salah satu dari 5 topik di bawah ini untuk menguji pemahaman Anda secara bertahap.
          </p>
        </section>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZ_TOPICS.map((topic) => {
            const Icon = topic.icon;
            const answeredInTopic = topic.questions.filter(
              (q) => answers[q.id] !== undefined
            ).length;
            const correctInTopic = topic.questions.filter(
              (q) => answers[q.id] === q.correctIndex
            ).length;

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => {
                  setSelectedTopicId(topic.id);
                  window.scrollTo(0, 0);
                }}
                className={`hc-surface group flex h-full flex-col justify-between rounded-[12px] border-2 p-5 text-left transition hover:shadow-md ${
                  highContrast
                    ? 'border-yellow-400/35 bg-zinc-900 hover:border-yellow-400'
                    : 'border-slate-200 bg-white hover:border-primary'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-[10px] border ${
                        highContrast
                          ? 'border-yellow-400/50 bg-zinc-950 text-yellow-400'
                          : topic.accent
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-500 hc-text-muted">
                      {answeredInTopic}/{topic.questions.length} Soal
                    </span>
                  </div>
                  <div>
                    <h2 className="font-heading text-base font-bold">
                      {topic.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 hc-text-muted">
                      {topic.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 text-xs font-bold">
                  <span className="text-primary hc-accent">
                    {answeredInTopic === topic.questions.length
                      ? `Skor: ${correctInTopic}/${topic.questions.length} benar`
                      : 'Mulai Kuis Topik'}
                  </span>
                  <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1 hc-accent" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const TopicIcon = activeTopic.icon;
  const topicCorrect = activeTopic.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const topicAnswered = activeTopic.questions.filter(
    (q) => answers[q.id] !== undefined
  ).length;

  return (
    <div className="space-y-6">
      {/* Topic Header */}
      <section
        className={`hc-surface rounded-[12px] border p-6 shadow-sm ${
          highContrast
            ? 'border-yellow-400/40 bg-zinc-900'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedTopicId(null);
                window.scrollTo(0, 0);
              }}
              className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-[10px] border px-3 py-2 text-xs font-bold transition ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-950 text-yellow-400 hover:bg-zinc-800'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar Topik</span>
            </button>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-primary hc-accent">
                <TopicIcon className="h-4 w-4" />
                <span>Topik Kuis</span>
              </div>
              <h1 className="mt-0.5 font-heading text-xl font-extrabold sm:text-2xl">
                {activeTopic.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`rounded-[10px] border px-3.5 py-1.5 font-mono text-xs font-bold tabular-nums ${
                highContrast
                  ? 'border-yellow-400/40 bg-zinc-950 text-yellow-300'
                  : 'border-emerald-200 bg-emerald-50 text-primary'
              }`}
            >
              Benar: {topicCorrect}/{activeTopic.questions.length}
            </div>
            {topicAnswered > 0 && (
              <button
                type="button"
                onClick={() =>
                  setAnswers((prev) => {
                    const next = { ...prev };
                    activeTopic.questions.forEach((q) => delete next[q.id]);
                    return next;
                  })
                }
                className={`inline-flex items-center gap-1 rounded-[10px] border px-3 py-1.5 text-xs font-bold ${
                  highContrast
                    ? 'border-yellow-400/40 bg-zinc-950 text-yellow-400'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Topic Questions */}
      <div className="space-y-4">
        {activeTopic.questions.map((q, idx) => {
          const chosen = answers[q.id];
          const isAnswered = chosen !== undefined;
          const isCorrect = chosen === q.correctIndex;

          return (
            <article
              key={q.id}
              className={`hc-surface rounded-[12px] border p-5 shadow-sm ${
                highContrast
                  ? 'border-yellow-400/35 bg-zinc-900'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Pertanyaan {idx + 1}</span>
                <span className="font-mono">
                  0{idx + 1}/0{activeTopic.questions.length}
                </span>
              </div>
              <h2 className="mt-1.5 font-heading text-base font-bold">
                {q.question}
              </h2>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex w-full items-start gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-xs transition ${
                        selected
                          ? optIdx === q.correctIndex
                            ? highContrast
                              ? 'border-yellow-400 bg-yellow-400/20 text-yellow-200 font-bold'
                              : 'border-primary bg-emerald-50 text-emerald-950 font-bold'
                            : 'border-crisis bg-red-50 text-red-900 font-bold'
                          : highContrast
                            ? 'border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-yellow-400/50'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0 font-mono text-[11px] font-bold">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-[10px] border p-3 text-xs ${
                    isCorrect
                      ? highContrast
                        ? 'border-yellow-400/40 bg-zinc-950 text-yellow-300'
                        : 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>
                    <strong>{isCorrect ? 'Benar!' : 'Kurang tepat.'}</strong>{' '}
                    {q.explanation}
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => {
            setSelectedTopicId(null);
            window.scrollTo(0, 0);
          }}
          className={`inline-flex items-center gap-2 rounded-[12px] border px-4 py-2.5 text-xs font-bold transition ${
            highContrast
              ? 'border-yellow-400/40 bg-zinc-900 text-yellow-400 hover:bg-zinc-800'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Daftar Topik</span>
        </button>
      </div>
    </div>
  );
}
