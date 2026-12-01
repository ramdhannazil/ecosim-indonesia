/**
 * Kanvas Vektor SVG Isometrik 30° Real-Time (Tanpa PNG).
 * Menggunakan proyeksi isometrik 30 derajat presisi:
 *   x = 400 + (u - v) * 0.866
 *   y = 118 + (u + v) * 0.5 - z
 * Mendukung pembatas geser BEFORE | AFTER via <clipPath> dan animasi halus saat Play aktif.
 */

const COS30 = 0.8660254;
const SIN30 = 0.5;

function iso(u, v, z = 0) {
  return {
    x: Number((400 + (u - v) * COS30).toFixed(1)),
    y: Number((118 + (u + v) * SIN30 - z).toFixed(1)),
  };
}

function pts(coords) {
  return coords.map((p) => `${p.x},${p.y}`).join(' ');
}

const SPRING_STYLE = {
  transformBox: 'fill-box',
  transformOrigin: 'center bottom',
  transition: 'transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1)',
};

export default function IsometricSimulationCanvas({
  moduleId,
  sliderValues = {},
  smartPolicyEnabled = false,
  comparePosition = 50,
  isPlaying = false,
  simHour = 6,
}) {
  const splitX = (comparePosition / 100) * 800;

  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Simulasi Isometrik ${moduleId}`}
    >
      <defs>
        <clipPath id="clip-before">
          <rect x="0" y="0" width={splitX} height="450" />
        </clipPath>
        <clipPath id="clip-after">
          <rect x={splitX} y="0" width={800 - splitX} height="450" />
        </clipPath>
        <filter id="iso-soft-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* SISI KIRI (BEFORE): Kondisi Awal Rusak (Slider = 0) */}
      <g clipPath="url(#clip-before)">
        <ModuleScene
          moduleId={moduleId}
          sliderValues={{}}
          smartPolicyEnabled={false}
          isBefore={true}
          isPlaying={isPlaying}
          simHour={simHour}
        />
      </g>

      {/* SISI KANAN (AFTER): Kondisi Dinamis Real-Time Sesuai Slider */}
      <g clipPath="url(#clip-after)">
        <ModuleScene
          moduleId={moduleId}
          sliderValues={sliderValues}
          smartPolicyEnabled={smartPolicyEnabled}
          isBefore={false}
          isPlaying={isPlaying}
          simHour={simHour}
        />
      </g>
    </svg>
  );
}

function ModuleScene(props) {
  switch (props.moduleId) {
    case 'jabodetabek-polusi':
      return <JabodetabekScene {...props} />;
    case 'sumba-energi':
      return <SumbaScene {...props} />;
    case 'pantura-rob':
      return <PanturaScene {...props} />;
    case 'bantargebang-sampah':
      return <BantargebangScene {...props} />;
    case 'kalimantan-gambut':
      return <KalimantanScene {...props} />;
    default:
      return <PanturaScene {...props} />;
  }
}

/* -------------------------------------------------------------------------- */
/* HELPER: 3D ISOMETRIC ISLAND SLAB & BOXES (30° PROJECTION)                  */
/* -------------------------------------------------------------------------- */
function IsoIslandSlab({ topFill, leftFill, rightFill, stroke = '#CBD5E1', size = 280 }) {
  const p0 = iso(0, 0, 0);
  const p1 = iso(size, 0, 0);
  const p2 = iso(size, size, 0);
  const p3 = iso(0, size, 0);
  const p1b = iso(size, 0, -24);
  const p2b = iso(size, size, -24);
  const p3b = iso(0, size, -24);

  return (
    <g>
      <polygon points={pts([p3, p2, p2b, p3b])} fill={leftFill} stroke={stroke} strokeWidth="1" />
      <polygon points={pts([p2, p1, p1b, p2b])} fill={rightFill} stroke={stroke} strokeWidth="1" />
      <polygon points={pts([p0, p1, p2, p3])} fill={topFill} stroke={stroke} strokeWidth="1.2" />
    </g>
  );
}

function IsoBox({ u, v, du, dv, h, topFill, leftFill, rightFill, stroke = 'none' }) {
  const t0 = iso(u, v, h);
  const t1 = iso(u + du, v, h);
  const t2 = iso(u + du, v + dv, h);
  const t3 = iso(u, v + dv, h);
  const b1 = iso(u + du, v, 0);
  const b2 = iso(u + du, v + dv, 0);
  const b3 = iso(u, v + dv, 0);

  return (
    <g>
      <polygon points={pts([t3, t2, b2, b3])} fill={leftFill} stroke={stroke} strokeWidth="0.7" />
      <polygon points={pts([t2, t1, b1, b2])} fill={rightFill} stroke={stroke} strokeWidth="0.7" />
      <polygon points={pts([t0, t1, t2, t3])} fill={topFill} stroke={stroke} strokeWidth="0.7" />
    </g>
  );
}

function PastelTree({ u, v, z = 0, scale = 1, crownColor = '#34D399', highlightColor = '#6EE7B7' }) {
  const pos = iso(u, v, z);
  return (
    <g
      style={{
        ...SPRING_STYLE,
        transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
      }}
    >
      <ellipse cx="0" cy="3" rx="10" ry="4.5" fill="#0F172A" opacity="0.1" />
      <rect x="-2" y="-12" width="4" height="14" rx="1.5" fill="#92400E" opacity="0.75" />
      <circle cx="0" cy="-21" r="13" fill={crownColor} />
      <circle cx="-4" cy="-24" r="8" fill={highlightColor} />
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* MODUL 1: JABODETABEK - POLUSI UDARA (30° INTERSECTION & WINDOWS)           */
/* -------------------------------------------------------------------------- */
function JabodetabekScene({ sliderValues, smartPolicyEnabled, isBefore, isPlaying, simHour }) {
  const treeCount = isBefore ? 0 : Math.round(((sliderValues['hutan-kota'] ?? 0) / 120) * 10);
  const busCount = isBefore ? 0 : Math.round(((sliderValues['bus-listrik'] ?? 0) / 20) * 3);
  const carCount = isBefore ? 4 : Math.max(1, 4 - busCount);
  const filterRatio = isBefore ? 0 : (sliderValues['filter-cerobong'] ?? 0) / 40;
  const smokeScale = isBefore ? 1.1 : Math.max(0.15, 1.05 - filterRatio * 0.9);
  const smokeOpacity = isBefore ? 0.78 : Math.max(0.08, 0.72 - filterRatio * 0.62);

  // Motion offset along 30° road axis when Play is active
  const laneShift = isPlaying ? ((simHour * 26) % 120) - 60 : 0;

  // All trees strictly on park/sidewalk quadrants (never touching road u:112..168, v:112..168 or building footprints)
  const treeCoords = [
    [24, 96], [62, 96], [190, 96], [234, 96],
    [24, 186], [62, 186], [182, 186], [234, 186],
    [96, 26], [96, 234],
  ];

  // Multi-row glass windows on left & right facades
  const tower1LeftWins = [
    [iso(54, 87, 74), iso(66, 87, 74), iso(66, 87, 62), iso(54, 87, 62)],
    [iso(72, 87, 74), iso(84, 87, 74), iso(84, 87, 62), iso(72, 87, 62)],
    [iso(54, 87, 54), iso(66, 87, 54), iso(66, 87, 42), iso(54, 87, 42)],
    [iso(72, 87, 54), iso(84, 87, 54), iso(84, 87, 42), iso(72, 87, 42)],
  ];
  const tower1RightWins = [
    [iso(90, 52, 74), iso(90, 64, 74), iso(90, 64, 62), iso(90, 52, 62)],
    [iso(90, 70, 74), iso(90, 82, 74), iso(90, 82, 62), iso(90, 70, 62)],
    [iso(90, 52, 54), iso(90, 64, 54), iso(90, 64, 42), iso(90, 52, 42)],
    [iso(90, 70, 54), iso(90, 82, 54), iso(90, 82, 42), iso(90, 70, 42)],
  ];
  const tower2LeftWins = [
    [iso(194, 87, 90), iso(206, 87, 90), iso(206, 87, 78), iso(194, 87, 78)],
    [iso(212, 87, 90), iso(224, 87, 90), iso(224, 87, 78), iso(212, 87, 78)],
    [iso(194, 87, 70), iso(206, 87, 70), iso(206, 87, 58), iso(194, 87, 58)],
    [iso(212, 87, 70), iso(224, 87, 70), iso(224, 87, 58), iso(212, 87, 58)],
  ];

  const stackTop = iso(225, 220, 72);

  return (
    <g>
      <rect width="800" height="450" fill={isBefore ? '#E2E8F0' : '#F0F9FF'} />
      <IsoIslandSlab
        topFill={isBefore ? '#E2E8F0' : '#DCFCE7'}
        leftFill="#CBD5E1"
        rightFill="#94A3B8"
      />

      {/* Pedestrian Sidewalks (Trotoar) bordering 30° road intersection */}
      <polygon
        points={pts([iso(0, 112), iso(280, 112), iso(280, 168), iso(0, 168)])}
        fill="#CBD5E1"
      />
      <polygon
        points={pts([iso(112, 0), iso(168, 0), iso(168, 280), iso(112, 280)])}
        fill="#CBD5E1"
      />

      {/* 30° Isometric Road Intersection */}
      <polygon
        points={pts([iso(0, 120), iso(280, 120), iso(280, 160), iso(0, 160)])}
        fill="#64748B"
      />
      <polygon
        points={pts([iso(120, 0), iso(160, 0), iso(160, 280), iso(120, 280)])}
        fill="#64748B"
      />
      {/* Dashed centerlines along 30° axes */}
      <line
        x1={iso(10, 140).x} y1={iso(10, 140).y}
        x2={iso(270, 140).x} y2={iso(270, 140).y}
        stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" opacity="0.8"
      />
      <line
        x1={iso(140, 10).x} y1={iso(140, 10).y}
        x2={iso(140, 270).x} y2={iso(140, 270).y}
        stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" opacity="0.8"
      />

      {/* Office Towers with Isometric Glass Windows */}
      <IsoBox u={45} v={45} du={45} dv={42} h={88} topFill="#E2E8F0" leftFill="#94A3B8" rightFill="#CBD5E1" />
      {tower1LeftWins.map((w, i) => (
        <polygon key={`t1l-${i}`} points={pts(w)} fill="#BAE6FD" />
      ))}
      {tower1RightWins.map((w, i) => (
        <polygon key={`t1r-${i}`} points={pts(w)} fill="#E0F2FE" />
      ))}

      <IsoBox u={185} v={45} du={45} dv={42} h={104} topFill="#E0F2FE" leftFill="#0284C7" rightFill="#7DD3FC" />
      {tower2LeftWins.map((w, i) => (
        <polygon key={`t2l-${i}`} points={pts(w)} fill="#E0F2FE" />
      ))}

      {/* Halte / Stasiun Bus Listrik sejajar tepi trotoar */}
      <IsoBox u={176} v={98} du={36} dv={14} h={16} topFill="#10B981" leftFill="#047857" rightFill="#059669" />

      {/* Factory & Smokestack */}
      <IsoBox u={195} v={195} du={55} dv={48} h={42} topFill="#CBD5E1" leftFill="#475569" rightFill="#64748B" />
      <IsoBox u={218} v={212} du={14} dv={14} h={72} topFill="#334155" leftFill="#1E293B" rightFill="#475569" />

      {/* Smoke puffs shrinking with filter slider */}
      <g
        transform={`translate(${stackTop.x}, ${stackTop.y}) scale(${smokeScale})`}
        opacity={smokeOpacity}
        className={isPlaying ? 'animate-float-smoke' : ''}
        style={{ ...SPRING_STYLE, transformOrigin: 'center bottom' }}
      >
        <ellipse cx="0" cy="-14" rx="26" ry="14" fill="#64748B" filter="url(#iso-soft-blur)" />
        <ellipse cx="22" cy="-28" rx="32" ry="16" fill="#94A3B8" filter="url(#iso-soft-blur)" />
      </g>

      {/* Vehicles moving straight on 30° asphalt lanes with front windshield */}
      {[
        { u: 70 + laneShift, v: 132, isBus: busCount >= 1 },
        { u: 195 + laneShift * 0.7, v: 146, isBus: busCount >= 2 },
        { u: 132, v: 75 + laneShift * 0.8, isBus: busCount >= 3, isTruck: true },
        { u: 148, v: 210 - laneShift * 0.6, isBus: false },
      ].map((veh, idx) => {
        if (!veh.isBus && idx >= busCount + carCount) return null;
        const uClamped = Math.max(20, Math.min(245, veh.u));
        const vClamped = Math.max(20, Math.min(245, veh.v));
        const du = veh.isBus ? 26 : 18;
        const dv = 11;
        const h = veh.isBus || veh.isTruck ? 14 : 9;
        const glass = [
          iso(uClamped + du, vClamped + 2, h - 2),
          iso(uClamped + du, vClamped + dv - 2, h - 2),
          iso(uClamped + du, vClamped + dv - 2, 4),
          iso(uClamped + du, vClamped + 2, 4),
        ];
        return (
          <g key={idx}>
            <IsoBox
              u={uClamped}
              v={vClamped}
              du={du}
              dv={dv}
              h={h}
              topFill={veh.isBus ? '#34D399' : veh.isTruck ? '#FBBF24' : '#FCA5A5'}
              leftFill={veh.isBus ? '#059669' : veh.isTruck ? '#D97706' : '#DC2626'}
              rightFill={veh.isBus ? '#10B981' : veh.isTruck ? '#F59E0B' : '#F87171'}
            />
            <polygon points={pts(glass)} fill="#E0F2FE" />
          </g>
        );
      })}

      {/* RTH Trees growing 1-by-1 */}
      {treeCoords.map(([u, v], idx) => (
        <PastelTree key={idx} u={u} v={v} scale={idx < treeCount ? 1 : 0} />
      ))}

      {smartPolicyEnabled && !isBefore && (
        <circle cx={iso(140, 140, 45).x} cy={iso(140, 140, 45).y} r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* MODUL 2: SUMBA - TRANSISI ENERGI (GROUNDED HOUSES & 30° SOLAR)             */
/* -------------------------------------------------------------------------- */
function SumbaScene({ sliderValues, smartPolicyEnabled, isBefore, isPlaying }) {
  const solarCount = isBefore ? 0 : Math.round(((sliderValues['plts-komunitas'] ?? 0) / 40) * 6);
  const turbineCount = isBefore ? 0 : Math.round(((sliderValues['pltb-pesisir'] ?? 0) / 30) * 3);
  const bessVisible = !isBefore && (sliderValues['baterai-bess'] ?? 0) >= 4;
  const ebtLevel = isBefore
    ? 0
    : Math.min(1, ((sliderValues['plts-komunitas'] ?? 0) / 40 + (sliderValues['pltb-pesisir'] ?? 0) / 30) / 2);

  const dieselScale = isBefore ? 1 : Math.max(0.35, 1 - ebtLevel * 0.65);
  const dieselSmokeOpacity = isBefore ? 0.8 : Math.max(0, 0.7 - ebtLevel * 1.1);
  const spinDuration = isPlaying
    ? Math.max(0.55, Number((2.2 - ebtLevel * 1.5).toFixed(2)))
    : 5.5;

  const turbineCoords = [
    [65, 65],
    [130, 55],
    [195, 70],
  ];

  const solarCoords = [
    [110, 145], [150, 145], [190, 145],
    [110, 185], [150, 185], [190, 185],
  ];

  // Grounded village house helper
  const hPos = [205, 195];
  const roofPeak = iso(hPos[0] + 22, hPos[1] + 20, 46);
  const r0 = iso(hPos[0], hPos[1], 28);
  const r1 = iso(hPos[0] + 44, hPos[1], 28);
  const r2 = iso(hPos[0] + 44, hPos[1] + 40, 28);
  const r3 = iso(hPos[0], hPos[1] + 40, 28);

  return (
    <g>
      <rect width="800" height="450" fill={isBefore ? '#F1F5F9' : '#FFFBEB'} />
      <IsoIslandSlab
        topFill={isBefore ? '#E7E5E4' : '#DCFCE7'}
        leftFill="#D6D3D1"
        rightFill="#A8A29E"
      />

      <circle cx="675" cy="70" r="26" fill={isBefore ? '#CBD5E1' : '#FCD34D'} opacity="0.9" />

      {/* Old Fossil Diesel Generator (grounded at z=0) */}
      <g
        style={{
          ...SPRING_STYLE,
          transform: `translate(${iso(65, 195).x}px, ${iso(65, 195).y}px) scale(${dieselScale})`,
        }}
      >
        <g transform={`translate(${-iso(65, 195).x}, ${-iso(65, 195).y})`}>
          <IsoBox u={45} v={175} du={42} dv={36} h={28} topFill="#94A3B8" leftFill="#475569" rightFill="#64748B" />
          <IsoBox u={68} v={185} du={8} dv={8} h={46} topFill="#334155" leftFill="#1E293B" rightFill="#334155" />
        </g>
        {dieselSmokeOpacity > 0.04 && (
          <g opacity={dieselSmokeOpacity} className={isPlaying ? 'animate-float-smoke' : ''}>
            <ellipse cx="10" cy="-62" rx="22" ry="12" fill="#64748B" filter="url(#iso-soft-blur)" />
            <ellipse cx="26" cy="-76" rx="26" ry="14" fill="#94A3B8" filter="url(#iso-soft-blur)" />
          </g>
        )}
      </g>

      {/* Village House seated solidly on ground z=0 */}
      <IsoBox u={hPos[0]} v={hPos[1]} du={44} dv={40} h={28} topFill="#FEF3C7" leftFill="#D97706" rightFill="#F59E0B" />
      <polygon points={pts([r3, r2, roofPeak])} fill="#B45309" />
      <polygon points={pts([r2, r1, roofPeak])} fill="#D97706" />
      <polygon points={pts([r0, r1, roofPeak])} fill="#92400E" />

      {/* Layered Lush Trees */}
      {!isBefore && (
        <>
          <PastelTree u={45} v={115} scale={ebtLevel > 0.25 ? 1 : 0} />
          <PastelTree u={235} v={125} scale={ebtLevel > 0.45 ? 1.1 : 0} />
          <PastelTree u={155} v={235} scale={ebtLevel > 0.65 ? 0.95 : 0} />
        </>
      )}

      {/* 3 Wind Turbines with spinning 3-blade rotors */}
      {turbineCoords.map(([u, v], idx) => {
        const active = idx < turbineCount;
        const pos = iso(u, v, 0);
        return (
          <g
            key={idx}
            style={{ ...SPRING_STYLE, transform: `translate(${pos.x}px, ${pos.y}px) scale(${active ? 1 : 0})` }}
          >
            <line x1="0" y1="0" x2="0" y2="-86" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="0" y2="-86" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
            <g transform="translate(0, -86)">
              <g>
                {isPlaying && active && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 0 0"
                    to="360 0 0"
                    dur={`${spinDuration}s`}
                    repeatCount="indefinite"
                  />
                )}
                {[0, 120, 240].map((angle) => (
                  <path
                    key={angle}
                    d="M 0 0 L -4 -35 L 4 -31 Z"
                    fill="#FFFFFF"
                    stroke="#0284C7"
                    strokeWidth="1"
                    transform={`rotate(${angle})`}
                  />
                ))}
              </g>
              <circle cx="0" cy="0" r="4.5" fill="#0284C7" />
            </g>
          </g>
        );
      })}

      {/* Tilted Solar Panels aligned to 30° isometric grid */}
      {solarCoords.map(([u, v], idx) => {
        const pA = iso(u, v, 2);
        const pB = iso(u + 28, v, 2);
        const pC = iso(u + 28, v + 22, 12);
        const pD = iso(u, v + 22, 12);
        return (
          <g
            key={idx}
            style={{
              ...SPRING_STYLE,
              transform: `scale(${idx < solarCount ? 1 : 0})`,
              transformOrigin: `${pA.x}px ${pA.y}px`,
            }}
          >
            <polygon points={pts([pA, pB, pC, pD])} fill="#0284C7" stroke="#E0F2FE" strokeWidth="1.4" />
          </g>
        );
      })}

      {/* BESS Battery */}
      <g style={{ ...SPRING_STYLE, transform: `scale(${bessVisible ? 1 : 0})`, transformOrigin: `${iso(110, 225).x}px ${iso(110, 225).y}px` }}>
        <IsoBox u={100} v={218} du={32} dv={24} h={18} topFill="#34D399" leftFill="#059669" rightFill="#10B981" />
      </g>

      {smartPolicyEnabled && !isBefore && (
        <circle cx={iso(150, 165, 50).x} cy={iso(150, 165, 50).y} r="7" fill="#FACC15" stroke="#0284C7" strokeWidth="2" />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* MODUL 3: PANTURA - BANJIR ROB (STILT HOUSES & WATER DRAINAGE)              */
/* -------------------------------------------------------------------------- */
function PanturaScene({ sliderValues, smartPolicyEnabled, isBefore, isPlaying, simHour }) {
  const mangroveCount = isBefore ? 0 : Math.round(((sliderValues['sabuk-mangrove'] ?? 0) / 150) * 8);
  const seawallRatio = isBefore ? 0 : (sliderValues['tanggul-beton'] ?? 0) / 25;
  const polderRatio = isBefore ? 0 : (sliderValues['pompa-polder'] ?? 0) / 20;

  // Floodwater elevation z: high on BEFORE (floods road), drops to 0 on AFTER as drainage/seawall rise
  const tidalWave = Math.sin((simHour / 12) * Math.PI) * 5;
  const waterZ = isBefore
    ? 16 + tidalWave
    : Math.max(0, Math.round(14 - (seawallRatio * 8 + polderRatio * 8) + tidalWave * 0.4));
  const waterReachU = isBefore ? 205 : Math.max(85, Math.round(185 - (seawallRatio * 55 + polderRatio * 55)));
  const seawallH = isBefore ? 0 : Math.round(seawallRatio * 24);

  const mangroveSlots = [
    [95, 30], [95, 62], [95, 94], [95, 126],
    [95, 158], [95, 190], [95, 222], [95, 252],
  ];

  const stiltHouses = [
    [170, 65],
    [205, 130],
    [165, 200],
  ];

  return (
    <g>
      <rect width="800" height="450" fill={isBefore ? '#E2E8F0' : '#F0F9FF'} />
      <IsoIslandSlab topFill="#DCFCE7" leftFill="#CBD5E1" rightFill="#94A3B8" />

      {/* Coastal Road along v-axis */}
      <polygon
        points={pts([iso(138, 15), iso(162, 15), iso(162, 265), iso(138, 265)])}
        fill="#94A3B8"
      />

      {/* Dynamic Floodwater Sheet */}
      <polygon
        points={pts([
          iso(0, 0, waterZ),
          iso(waterReachU, 0, waterZ),
          iso(waterReachU, 280, waterZ),
          iso(0, 280, waterZ),
        ])}
        fill={isBefore ? '#0284C7' : '#38BDF8'}
        opacity={isBefore ? '0.8' : '0.68'}
        className={isPlaying ? 'animate-wave-shimmer' : ''}
        style={{ transition: 'all 350ms ease-out' }}
      />

      {/* Seawall behind mangroves */}
      {seawallH > 0 && (
        <IsoBox
          u={114}
          v={15}
          du={10}
          dv={250}
          h={seawallH}
          topFill="#CBD5E1"
          leftFill="#64748B"
          rightFill="#94A3B8"
        />
      )}

      {/* Mangrove trees along shoreline */}
      {mangroveSlots.map(([u, v], idx) => (
        <PastelTree
          key={idx}
          u={u}
          v={v}
          scale={idx < mangroveCount ? 0.95 : 0}
          crownColor="#059669"
          highlightColor="#34D399"
        />
      ))}

      {/* Coastal Houses on Raised Stilt Foundations (never cut off by water) */}
      {stiltHouses.map(([u, v], idx) => {
        const p0 = iso(u + 4, v + 4, 0);
        const p0t = iso(u + 4, v + 4, 12);
        const p1 = iso(u + 36, v + 32, 0);
        const p1t = iso(u + 36, v + 32, 12);
        const b0 = iso(u, v, 36);
        const b1 = iso(u + 40, v, 36);
        const b2 = iso(u + 40, v + 36, 36);
        const b3 = iso(u, v + 36, 36);
        const peak = iso(u + 20, v + 18, 52);

        return (
          <g key={idx}>
            {/* Stilts / Fondasi */}
            <line x1={p0.x} y1={p0.y} x2={p0t.x} y2={p0t.y} stroke="#78350F" strokeWidth="3.5" />
            <line x1={p1.x} y1={p1.y} x2={p1t.x} y2={p1t.y} stroke="#78350F" strokeWidth="3.5" />
            {/* House body elevated at z=12 */}
            <polygon points={pts([b3, b2, iso(u + 40, v + 36, 12), iso(u, v + 36, 12)])} fill="#E2E8F0" />
            <polygon points={pts([b2, b1, iso(u + 40, v, 12), iso(u + 40, v + 36, 12)])} fill="#CBD5E1" />
            <polygon points={pts([b3, b2, peak])} fill={smartPolicyEnabled && !isBefore ? '#059669' : '#D97706'} />
            <polygon points={pts([b2, b1, peak])} fill={smartPolicyEnabled && !isBefore ? '#10B981' : '#F59E0B'} />
            <polygon points={pts([b0, b1, peak])} fill="#B45309" />
          </g>
        );
      })}

      {smartPolicyEnabled && !isBefore && (
        <circle cx={iso(160, 140, 62).x} cy={iso(160, 140, 62).y} r="7" fill="#FACC15" stroke="#0284C7" strokeWidth="2" />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* MODUL 4: BANTARGEBANG - SAMPAH (RDF SOLAR ROOF & TRUCK)                    */
/* -------------------------------------------------------------------------- */
function BantargebangScene({ sliderValues, smartPolicyEnabled, isBefore, isPlaying, simHour }) {
  const sortingRatio = isBefore
    ? 0
    : Math.min(1, ((sliderValues['bank-sampah'] ?? 0) / 60 + (sliderValues['kompos-maggot'] ?? 0) / 40) / 2);
  const wteCount = isBefore ? 0 : Math.round(((sliderValues['rdf-plant'] ?? 0) / 16) * 2);

  const moundH = isBefore ? 88 : Math.max(18, Math.round(88 - sortingRatio * 68));
  const methaneOpacity = isBefore ? 0.8 : Math.max(0, 0.75 - (sortingRatio * 0.5 + (wteCount / 2) * 0.5) * 1.1);

  const mPeak = iso(95, 130, moundH);
  const m0 = iso(45, 80, 0);
  const m1 = iso(145, 80, 0);
  const m2 = iso(145, 180, 0);
  const m3 = iso(45, 180, 0);

  // RDF Facility with 30° pitched roof + solar panels on top
  const rdfActive = wteCount >= 1;
  const rBase = [175, 85];
  const r0 = iso(rBase[0], rBase[1], 36);
  const r1 = iso(rBase[0] + 58, rBase[1], 36);
  const r2 = iso(rBase[0] + 58, rBase[1] + 52, 36);
  const r3 = iso(rBase[0], rBase[1] + 52, 36);
  const rPeak1 = iso(rBase[0] + 29, rBase[1], 54);
  const rPeak2 = iso(rBase[0] + 29, rBase[1] + 52, 54);

  // Garbage truck moves smoothly along sorting lane when Play is active
  const trU = isPlaying ? 132 + Math.sin((simHour / 12) * Math.PI * 2) * 24 : 142;
  const w1 = iso(trU + 6, 222, 0);
  const w2 = iso(trU + 24, 222, 0);

  return (
    <g>
      <rect width="800" height="450" fill={isBefore ? '#E2E8F0' : '#ECFDF5'} />
      <IsoIslandSlab
        topFill={isBefore ? '#E7E5E4' : '#DCFCE7'}
        leftFill="#D6D3D1"
        rightFill="#A8A29E"
      />

      {/* Textured Layered Waste Mound */}
      <g style={{ transition: 'all 350ms ease-out' }}>
        <polygon points={pts([m3, m2, mPeak])} fill="#78716C" />
        <polygon points={pts([m2, m1, mPeak])} fill="#A8A29E" />
        <polygon points={pts([m0, m1, mPeak])} fill="#D6D3D1" />
        {/* Texture strata lines */}
        <line
          x1={iso(65, 155, moundH * 0.4).x} y1={iso(65, 155, moundH * 0.4).y}
          x2={iso(125, 155, moundH * 0.45).x} y2={iso(125, 155, moundH * 0.45).y}
          stroke="#57534E" strokeWidth="2" opacity="0.5"
        />
      </g>

      {/* Methane Smoke */}
      {methaneOpacity > 0.04 && (
        <g opacity={methaneOpacity} className={isPlaying ? 'animate-float-smoke' : ''}>
          <ellipse cx={mPeak.x} cy={mPeak.y - 16} rx="34" ry="16" fill="#64748B" filter="url(#iso-soft-blur)" />
          <ellipse cx={mPeak.x + 28} cy={mPeak.y - 30} rx="28" ry="14" fill="#94A3B8" filter="url(#iso-soft-blur)" />
        </g>
      )}

      {/* RDF Waste-to-Energy Building with 30° Pitched Roof & Solar Panels */}
      <g
        style={{
          ...SPRING_STYLE,
          transform: `scale(${rdfActive ? 1 : 0})`,
          transformOrigin: `${iso(204, 111).x}px ${iso(204, 111).y}px`,
        }}
      >
        <IsoBox u={rBase[0]} v={rBase[1]} du={58} dv={52} h={36} topFill="#BAE6FD" leftFill="#0284C7" rightFill="#38BDF8" />
        <polygon points={pts([r3, r2, rPeak2])} fill="#0369A1" />
        <polygon points={pts([r2, r1, rPeak1, rPeak2])} fill="#0284C7" />
        <polygon points={pts([r0, r3, rPeak2, rPeak1])} fill="#38BDF8" />
        {/* Solar panel aligned on roof */}
        <polygon
          points={pts([
            iso(rBase[0] + 34, rBase[1] + 8, 44),
            iso(rBase[0] + 52, rBase[1] + 8, 38),
            iso(rBase[0] + 52, rBase[1] + 42, 38),
            iso(rBase[0] + 34, rBase[1] + 42, 44),
          ])}
          fill="#1E3A8A"
          stroke="#E0F2FE"
          strokeWidth="1.2"
        />
      </g>

      {/* Garbage Truck with Cab & Wheels */}
      <g>
        <IsoBox u={trU} v={205} du={24} dv={16} h={16} topFill="#34D399" leftFill="#059669" rightFill="#10B981" />
        <IsoBox u={trU + 24} v={206} du={11} dv={14} h={12} topFill="#E0F2FE" leftFill="#0284C7" rightFill="#38BDF8" />
        <circle cx={w1.x} cy={w1.y} r="4.5" fill="#1E293B" />
        <circle cx={w2.x} cy={w2.y} r="4.5" fill="#1E293B" />
      </g>

      {!isBefore && (
        <>
          <PastelTree u={45} v={220} scale={sortingRatio > 0.25 ? 0.95 : 0} />
          <PastelTree u={235} v={180} scale={sortingRatio > 0.5 ? 1 : 0} />
        </>
      )}

      {smartPolicyEnabled && !isBefore && (
        <circle cx={iso(204, 111, 68).x} cy={iso(204, 111, 68).y} r="7" fill="#FACC15" stroke="#059669" strokeWidth="2" />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* MODUL 5: KALIMANTAN - RESTORASI GAMBUT (SEKAT KAYU & HUTAN BERVARIASI)     */
/* -------------------------------------------------------------------------- */
function KalimantanScene({ sliderValues, smartPolicyEnabled, isBefore, isPlaying }) {
  const sekatRatio = isBefore ? 0 : (sliderValues['sekat-kanal'] ?? 0) / 60;
  const mpaRatio = isBefore ? 0 : (sliderValues['sumur-bor-mpa'] ?? 0) / 30;
  const treeCount = isBefore ? 0 : Math.round(((sliderValues['revegetasi-gambut'] ?? 0) / 150) * 10);

  const waterFill = isBefore ? 0 : Math.min(1, sekatRatio * 0.75 + mpaRatio * 0.25);
  const fireScale = isBefore ? 1 : Math.max(0, 1 - waterFill * 1.25);
  const blockCount = isBefore ? 0 : Math.round(sekatRatio * 4);

  const treeCoords = [
    [55, 55, 1.15], [105, 50, 0.85], [160, 55, 1.05], [215, 60, 0.9], [235, 100, 1.1],
    [55, 200, 1.0], [105, 215, 1.2], [165, 210, 0.85], [215, 215, 1.05], [240, 175, 0.9],
  ];

  const firePos = iso(215, 138, 8);

  return (
    <g>
      <rect width="800" height="450" fill={isBefore ? '#FEF3C7' : '#ECFDF5'} />
      <IsoIslandSlab
        topFill={isBefore ? '#D6D3D1' : '#BBF7D0'}
        leftFill="#A8A29E"
        rightFill="#78716C"
      />

      {/* Central Canal Bed along u-axis */}
      <polygon
        points={pts([iso(20, 122), iso(260, 122), iso(260, 158), iso(20, 158)])}
        fill="#92400E"
        opacity="0.65"
      />

      {/* Blue Water filling canal */}
      {waterFill > 0.02 && (
        <polygon
          points={pts([
            iso(20, 124),
            iso(20 + 240 * waterFill, 124),
            iso(20 + 240 * waterFill, 156),
            iso(20, 156),
          ])}
          fill="#0284C7"
          opacity="0.88"
          className={isPlaying ? 'animate-wave-shimmer' : ''}
          style={{ transition: 'all 350ms ease-out' }}
        />
      )}

      {/* Timber Canal Blockings (Sekat Kanal) */}
      {Array.from({ length: blockCount }).map((_, idx) => (
        <IsoBox
          key={idx}
          u={65 + idx * 52}
          v={122}
          du={8}
          dv={36}
          h={10}
          topFill="#B45309"
          leftFill="#78350F"
          rightFill="#92400E"
        />
      ))}

      {/* Fire & Smoke Hotspots extinguishing as canal fills */}
      {fireScale > 0.05 && (
        <g
          transform={`translate(${firePos.x}, ${firePos.y}) scale(${fireScale})`}
          opacity={fireScale}
          style={{ ...SPRING_STYLE, transformOrigin: 'center bottom' }}
        >
          <ellipse
            cx="0"
            cy="-32"
            rx="34"
            ry="18"
            fill="#64748B"
            filter="url(#iso-soft-blur)"
            className={isPlaying ? 'animate-float-smoke' : ''}
          />
          <circle cx="0" cy="0" r="18" fill="#DC2626" opacity="0.25" />
          <path d="M 0 -16 C 8 -4 8 6 0 12 C -8 6 -8 -4 0 -16 Z" fill="#F97316" />
        </g>
      )}

      {/* Varied-size Lush Peatland Trees */}
      {treeCoords.map(([u, v, s], idx) => (
        <PastelTree
          key={idx}
          u={u}
          v={v}
          scale={idx < treeCount ? s : 0}
          crownColor="#059669"
          highlightColor="#34D399"
        />
      ))}

      {smartPolicyEnabled && !isBefore && (
        <circle cx={iso(140, 140, 58).x} cy={iso(140, 140, 58).y} r="7" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
      )}
    </g>
  );
}
