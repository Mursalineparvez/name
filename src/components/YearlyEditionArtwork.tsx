import type {
  BdjsoYearEditionArchive,
  YearlyStageDispatch,
  YearlyStageType,
} from '../data/bdjsoYearlyBlogData';

interface YearSceneSpec {
  skyTop: string;
  skyBottom: string;
  accent: string;
  highlight: string;
  surface: string;
  hostLabel: string;
  medalSummary: string;
  themeKind:
    | 'bogota_return'
    | 'digital_launch'
    | 'doha_silver'
    | 'gaborone_prism'
    | 'arnhem_grid'
    | 'lab_archival';
}

const YEAR_SCENE_MAP: Record<string, YearSceneSpec> = {
  '2024': {
    skyTop: '#0b2520',
    skyBottom: '#133d33',
    accent: '#34d399',
    highlight: '#bef264',
    surface: '#081b17',
    hostLabel: '10th BdJSO · Dhaka Unified Assessment',
    medalSummary: '15,000+ Contestants · 64 Districts',
    themeKind: 'lab_archival',
  },
  '2023': {
    skyTop: '#0b2236',
    skyBottom: '#133c59',
    accent: '#38bdf8',
    highlight: '#fde047',
    surface: '#071724',
    hostLabel: '20th IJSO Bangkok · Agargaon Science Complex',
    medalSummary: '3 Silver · 3 Bronze (6/6 Sweep)',
    themeKind: 'arnhem_grid',
  },
  '2022': {
    skyTop: '#171b36',
    skyBottom: '#23315c',
    accent: '#818cf8',
    highlight: '#fbbf24',
    surface: '#0f1328',
    hostLabel: '19th IJSO Bogotá · IUBAT In-Person Return',
    medalSummary: '4 Bronze · Post-COVID Campus Revival',
    themeKind: 'bogota_return',
  },
  '2021': {
    skyTop: '#161b30',
    skyBottom: '#123b3c',
    accent: '#2dd4bf',
    highlight: '#c4b5fd',
    surface: '#0d1420',
    hostLabel: '18th IJSO Dubai Hybrid · Khulna 3-Medalist Feat',
    medalSummary: '2 Silver · 4 Bronze (Monitored Wet-Lab)',
    themeKind: 'gaborone_prism',
  },
  '2020': {
    skyTop: '#0c2029',
    skyBottom: '#133840',
    accent: '#2dd4bf',
    highlight: '#fbbf24',
    surface: '#08161c',
    hostLabel: '6th BdJSO · online.bdjso.org Digital Launch',
    medalSummary: 'First 100% Online National E-Olympiad',
    themeKind: 'digital_launch',
  },
  '2019': {
    skyTop: '#2a121f',
    skyBottom: '#422031',
    accent: '#fda4af',
    highlight: '#facc15',
    surface: '#1b0b14',
    hostLabel: '16th IJSO Doha · Milestone College National',
    medalSummary: 'Record 4 Silver · 2 Bronze (6/6 Sweep)',
    themeKind: 'doha_silver',
  },
  '2018': {
    skyTop: '#112618',
    skyBottom: '#1c4228',
    accent: '#84cc16',
    highlight: '#fde047',
    surface: '#0b1a10',
    hostLabel: '15th IJSO Gaborone · ULAB Dhanmondi',
    medalSummary: '2 Silver · 4 Bronze (44 Nations)',
    themeKind: 'gaborone_prism',
  },
  '2017': {
    skyTop: '#0b2038',
    skyBottom: '#123b59',
    accent: '#60a5fa',
    highlight: '#5eead4',
    surface: '#081626',
    hostLabel: '14th IJSO Netherlands · 9 Regional Hubs',
    medalSummary: '1 Silver · 3 Bronze (4 Divisions)',
    themeKind: 'arnhem_grid',
  },
  '2016': {
    skyTop: '#291e0c',
    skyBottom: '#3d2f14',
    accent: '#fbbf24',
    highlight: '#4ade80',
    surface: '#191307',
    hostLabel: '13th IJSO Bali · UAP National Round',
    medalSummary: 'Historic First 6/6 Sweep (3S · 3B)',
    themeKind: 'doha_silver',
  },
  '2015': {
    skyTop: '#0f291e',
    skyBottom: '#18402e',
    accent: '#4ade80',
    highlight: '#fbbf24',
    surface: '#0a1c14',
    hostLabel: '12th IJSO Daegu · Teachers’ Training College',
    medalSummary: 'Inaugural Aug 20 · Maiden IJSO Bronze',
    themeKind: 'lab_archival',
  },
};

function renderHistoricalScene(spec: YearSceneSpec, stage: YearlyStageType) {
  const { accent, highlight, surface, themeKind } = spec;

  if (themeKind === 'bogota_return') {
    // Layered Andes mountain ridge + IUBAT campus arch + 4 Bronze medals
    return (
      <g>
        <path
          d="M0 295 L130 205 L245 255 L385 165 L520 235 L640 185 L640 360 L0 360 Z"
          fill={surface}
          opacity="0.82"
        />
        <path
          d="M0 318 L180 245 L330 290 L470 220 L640 275 L640 360 L0 360 Z"
          fill={accent}
          opacity="0.16"
        />
        {/* IUBAT Campus Arch */}
        <path
          d="M420 265 L420 145 Q495 85 570 145 L570 265"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          opacity="0.85"
        />
        <line x1="402" y1="265" x2="588" y2="265" stroke={highlight} strokeWidth="1.5" opacity="0.7" />
        {/* 4 Bronze Medal Emblems */}
        {[442, 478, 514, 550].map((cx, i) => (
          <g key={i}>
            <line x1={cx} y1="138" x2={cx} y2="178" stroke={accent} strokeWidth="1.6" opacity="0.7" />
            <circle cx={cx} cy="192" r="12" fill="#d97706" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="1.6" />
            <circle cx={cx} cy="192" r="5" fill="#fbbf24" />
          </g>
        ))}
      </g>
    );
  }

  if (themeKind === 'digital_launch') {
    // 2020 Lockdown study window + glowing laptop exam grid across Bangladesh
    return (
      <g>
        <rect x="372" y="76" width="218" height="148" rx="12" fill={surface} stroke={accent} strokeWidth="1.8" />
        <rect x="386" y="92" width="190" height="96" rx="6" fill="#0d2b33" stroke={accent} strokeOpacity="0.35" />
        {/* Live problem waveform & terminal bars */}
        <path
          d="M398 150 Q426 112 454 146 T510 134 T562 126"
          fill="none"
          stroke={highlight}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="454" cy="146" r="4" fill={highlight} />
        <circle cx="510" cy="134" r="4" fill={accent} />
        <rect x="398" y="102" width="76" height="6" rx="3" fill={accent} opacity="0.6" />
        <rect x="398" y="114" width="110" height="4" rx="2" fill="#ffffff" opacity="0.25" />
        {/* Laptop base */}
        <path d="M352 228 L610 228 L595 246 L367 246 Z" fill={accent} opacity="0.28" stroke={accent} strokeWidth="1.2" />
        {/* 64-district connecting constellation below */}
        {[405, 442, 480, 518, 556].map((x, idx) => (
          <circle key={idx} cx={x} cy={274 + (idx % 2) * 14} r="4.5" fill={idx % 2 === 0 ? highlight : accent} />
        ))}
      </g>
    );
  }

  if (themeKind === 'doha_silver') {
    // 2019 Doha skyline silhouette + 4 Silver & 2 Bronze medallion row
    return (
      <g>
        <path
          d="M340 278 L365 210 L388 278 L412 155 L438 278 L465 182 L492 278 L528 130 L558 278 L590 198 L620 278 Z"
          fill={surface}
          opacity="0.88"
        />
        <path d="M0 278 L640 278" stroke={accent} strokeOpacity="0.45" strokeWidth="1.4" />
        {/* 6 Medals (4 Silver + 2 Bronze) */}
        {[378, 418, 458, 498, 538, 578].map((cx, idx) => {
          const isSilver = idx < 4;
          return (
            <g key={cx}>
              <line x1={cx} y1="78" x2={cx} y2="128" stroke={isSilver ? '#e2e8f0' : '#f59e0b'} strokeWidth="2" opacity="0.8" />
              <circle
                cx={cx}
                cy="146"
                r="15"
                fill={isSilver ? 'rgba(226,232,240,0.2)' : 'rgba(245,158,11,0.22)'}
                stroke={isSilver ? '#f8fafc' : '#fbbf24'}
                strokeWidth="2"
              />
              <circle cx={cx} cy="146" r="6" fill={isSilver ? '#f8fafc' : '#fbbf24'} />
            </g>
          );
        })}
      </g>
    );
  }

  if (themeKind === 'gaborone_prism') {
    // 2018 / 2021 Optical Prism dispersion + precision meniscus flask
    return (
      <g>
        <polygon
          points="488,88 418,224 558,224"
          fill="rgba(255,255,255,0.06)"
          stroke={accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Incoming white ray */}
        <line x1="340" y1="168" x2="452" y2="154" stroke="#ffffff" strokeWidth="2.6" opacity="0.9" />
        {/* Refracted spectral beams */}
        <line x1="522" y1="150" x2="626" y2="112" stroke={highlight} strokeWidth="2.4" />
        <line x1="528" y1="162" x2="626" y2="152" stroke={accent} strokeWidth="2.4" />
        <line x1="534" y1="174" x2="626" y2="192" stroke="#38bdf8" strokeWidth="2.4" />
        <line x1="540" y1="186" x2="626" y2="230" stroke="#c084fc" strokeWidth="2" opacity="0.85" />
        <circle cx="488" cy="176" r="24" fill="none" stroke={highlight} strokeDasharray="4 4" strokeOpacity="0.6" />
      </g>
    );
  }

  // arnhem_grid or lab_archival: 9-hub Bangladesh constellation + wet-lab glassware
  const nodes: [number, number][] = [
    [418, 108],
    [478, 86],
    [546, 104],
    [438, 168],
    [504, 152],
    [568, 174],
    [452, 224],
    [522, 212],
    [584, 232],
  ];
  return (
    <g>
      {nodes.map(([x, y], i) => {
        const next = nodes[(i + 1) % nodes.length];
        return (
          <line
            key={`edge-${i}`}
            x1={x}
            y1={y}
            x2={next[0]}
            y2={next[1]}
            stroke={accent}
            strokeWidth="1.4"
            opacity="0.48"
          />
        );
      })}
      <line x1="418" y1="108" x2="504" y2="152" stroke={highlight} strokeWidth="1.5" opacity="0.7" />
      <line x1="504" y1="152" x2="522" y2="212" stroke={highlight} strokeWidth="1.5" opacity="0.7" />
      {nodes.map(([x, y], i) => (
        <g key={`hub-${i}`}>
          <circle cx={x} cy={y} r="13" fill="none" stroke={accent} strokeOpacity="0.32" />
          <circle
            cx={x}
            cy={y}
            r={stage === 'National' && i === 4 ? 8 : 5.5}
            fill={i % 2 === 0 ? highlight : accent}
          />
        </g>
      ))}
    </g>
  );
}

export function YearlyEditionArtwork({
  dispatch,
  edition,
}: {
  dispatch: YearlyStageDispatch;
  edition?: BdjsoYearEditionArchive;
}) {
  const spec = YEAR_SCENE_MAP[dispatch.year] ?? YEAR_SCENE_MAP['2022'];
  const gradId = `scene-grad-${dispatch.id}`;
  const gridId = `scene-grid-${dispatch.id}`;

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        role="img"
        aria-label={`${dispatch.year} ${dispatch.edition} ${dispatch.stage} editorial scene illustration`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={spec.skyTop} />
            <stop offset="100%" stopColor={spec.skyBottom} />
          </linearGradient>
          <pattern id={gridId} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="640" height="360" fill={`url(#${gradId})`} />
        <rect width="640" height="360" fill={`url(#${gridId})`} />

        {/* Soft ambient horizon glow */}
        <circle cx="495" cy="155" r="145" fill={spec.accent} opacity="0.09" />

        {/* Year-specific historical scene */}
        {renderHistoricalScene(spec, dispatch.stage)}

        {/* Crisp museum archival placard on left (zero watermark ghosts) */}
        <text
          x="36"
          y="64"
          fill={spec.accent}
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
          fontWeight="700"
          letterSpacing="2"
        >
          {`${dispatch.year} · ${dispatch.edition.toUpperCase()} · ${dispatch.stage.toUpperCase()}`}
        </text>

        <text
          x="36"
          y="124"
          fill="#ffffff"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontWeight="800"
          fontSize="26"
        >
          {spec.hostLabel.split(' · ')[0]}
        </text>

        <text
          x="36"
          y="156"
          fill="rgba(255,255,255,0.82)"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontWeight="600"
          fontSize="16"
        >
          {spec.hostLabel.split(' · ')[1] ?? dispatch.venueOrScope}
        </text>

        <line
          x1="36"
          y1="184"
          x2="290"
          y2="184"
          stroke={spec.accent}
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        <text
          x="36"
          y="214"
          fill={spec.highlight}
          fontFamily="JetBrains Mono, monospace"
          fontSize="14"
          fontWeight="700"
        >
          {spec.medalSummary}
        </text>

        <text
          x="36"
          y="242"
          fill="rgba(255,255,255,0.68)"
          fontFamily="JetBrains Mono, monospace"
          fontSize="12"
        >
          {edition ? edition.reachLabel.slice(0, 48) : dispatch.dateLabel}
        </text>
      </svg>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
    </div>
  );
}
