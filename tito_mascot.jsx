// tito_mascot.jsx — Tito mejorado v2
// Sistema de 5 etapas basado en horas acumuladas sin apps no esenciales
// Etapa 0 (Sofá): 0h
// Etapa 1 (Starter): 2h acumuladas
// Etapa 2 (Mental): 10h acumuladas
// Etapa 3 (Pro): 15h acumuladas
// Etapa 4 (Advanced): 30h acumuladas

const TITO_STAGES = [
  { 
    id: 0, 
    name: 'Sofá', 
    title: 'Tito sofá',
    sub: 'Atrapado en el sofá.',
    hoursRequired: 0
  },
  { 
    id: 1, 
    name: 'Starter', 
    title: 'Tito Starter',
    sub: 'Levanta la vista del feed.',
    hoursRequired: 2
  },
  { 
    id: 2, 
    name: 'Mental', 
    title: 'Tito Mental',
    sub: 'La mente se aclara.',
    hoursRequired: 10
  },
  { 
    id: 3, 
    name: 'Pro', 
    title: 'Tito Pro',
    sub: 'Enfoque profesional.',
    hoursRequired: 15
  },
  { 
    id: 4, 
    name: 'Advanced', 
    title: 'Tito Advanced',
    sub: 'Maestría total.',
    hoursRequired: 30
  }
];

// Colores por etapa
const SKIN     = ['#D6A878', '#D8AB7C', '#DAAE80', '#DCB184', '#DEB488'];
const SKIN_DK  = ['#A87852', '#AA7B56', '#AC7E5A', '#AE815E', '#B08462'];
const SKIN_HI  = ['#EEC9A0', '#F0CCA4', '#F1CFA8', '#F2D2AC', '#F3D5B0'];
const BLUSH    = '#F19E92';
const LEAF     = '#8FB28C';
const LEAF_DK  = '#6E9170';
const MOUTH_BG = '#7A3A2E';
const INK      = '#2A2520';

function Tito({ stage = 0, size = 200 }) {
  const s = Math.max(0, Math.min(4, stage));
  const skin   = SKIN[s];
  const skinDk = SKIN_DK[s];
  const skinHi = SKIN_HI[s];

  // ── Body: round blob con sombra suave ──────────
  const body = (
    <g>
      {/* ground shadow */}
      <ellipse cx="100" cy="178" rx="58" ry="6" fill={INK} opacity="0.1"/>
      {/* stubby legs */}
      <ellipse cx="78"  cy="172" rx="9" ry="6" fill={skinDk}/>
      <ellipse cx="122" cy="172" rx="9" ry="6" fill={skinDk}/>
      {/* main blob */}
      <ellipse cx="100" cy="100" rx="64" ry="68" fill={skin} stroke={skinDk} strokeWidth="1.8"/>
      {/* soft top highlight */}
      <ellipse cx="78" cy="62" rx="32" ry="18" fill={skinHi} opacity="0.65"/>
      {/* tiny freckles */}
      <g fill={skinDk} opacity="0.35">
        <ellipse cx="58"  cy="118" rx="1.6" ry="1.1"/>
        <ellipse cx="142" cy="124" rx="1.6" ry="1.1"/>
      </g>
    </g>
  );

  // ── Eyes with white sclera + pupils ──
  const eyes = (cx1, cx2, cy, rx = 16, ry = 18, pupilOffset = { x: 0, y: 0 }, lid = 0) => (
    <g>
      {/* sclera */}
      <ellipse cx={cx1} cy={cy} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth="2"/>
      <ellipse cx={cx2} cy={cy} rx={rx} ry={ry} fill="#fff" stroke={INK} strokeWidth="2"/>
      {/* pupils */}
      <ellipse cx={cx1 + pupilOffset.x} cy={cy + pupilOffset.y} rx={rx * 0.42} ry={ry * 0.5} fill={INK}/>
      <ellipse cx={cx2 + pupilOffset.x} cy={cy + pupilOffset.y} rx={rx * 0.42} ry={ry * 0.5} fill={INK}/>
      {/* sparkles */}
      <circle cx={cx1 + pupilOffset.x + 2} cy={cy + pupilOffset.y - 4} r="2.4" fill="#fff"/>
      <circle cx={cx1 + pupilOffset.x - 2} cy={cy + pupilOffset.y + 3} r="1.2" fill="#fff"/>
      <circle cx={cx2 + pupilOffset.x + 2} cy={cy + pupilOffset.y - 4} r="2.4" fill="#fff"/>
      <circle cx={cx2 + pupilOffset.x - 2} cy={cy + pupilOffset.y + 3} r="1.2" fill="#fff"/>
      {/* sleepy lid */}
      {lid > 0 && (
        <g>
          <path d={`M${cx1 - rx} ${cy} a${rx} ${ry} 0 0 1 ${rx*2} 0 Z`} fill={skin}/>
          <path d={`M${cx2 - rx} ${cy} a${rx} ${ry} 0 0 1 ${rx*2} 0 Z`} fill={skin}/>
          <path d={`M${cx1 - rx} ${cy} a${rx} ${ry} 0 0 1 ${rx*2} 0`} fill="none" stroke={INK} strokeWidth="2"/>
          <path d={`M${cx2 - rx} ${cy} a${rx} ${ry} 0 0 1 ${rx*2} 0`} fill="none" stroke={INK} strokeWidth="2"/>
        </g>
      )}
    </g>
  );

  // ── Smile/mouth ─────────────────────────────────────────
  const openSmile = (cx = 100, cy = 130, w = 18, h = 12) => (
    <g>
      <path
        d={`M${cx - w} ${cy} Q${cx} ${cy + h + 6} ${cx + w} ${cy} Z`}
        fill={MOUTH_BG} stroke={INK} strokeWidth="2" strokeLinejoin="round"
      />
      {/* little tongue */}
      <ellipse cx={cx} cy={cy + h - 1} rx={w * 0.55} ry={h * 0.35} fill="#E27A6C"/>
    </g>
  );
  const tinySmile = (cx = 100, cy = 128, w = 8) => (
    <path d={`M${cx - w} ${cy} q${w} ${w * 0.6} ${w * 2} 0`}
          stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
  );
  const sleepyMouth = (cx = 100, cy = 130) => (
    <ellipse cx={cx} cy={cy} rx="6" ry="3" fill={MOUTH_BG} stroke={INK} strokeWidth="1.6"/>
  );

  // Cheeks
  const cheeks = (y = 122) => (
    <g opacity="0.65">
      <ellipse cx="56"  cy={y} rx="6" ry="3.5" fill={BLUSH}/>
      <ellipse cx="144" cy={y} rx="6" ry="3.5" fill={BLUSH}/>
    </g>
  );

  // Leaf sprout que evoluciona
  const sprout = (variant) => {
    if (variant === 0) return null;
    if (variant === 1) return (
      <g transform="translate(100 30)">
        <path d="M0 12 Q0 0 4 0" stroke={LEAF_DK} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="4" cy="-2" rx="5" ry="3" fill={LEAF} transform="rotate(20 4 -2)"/>
      </g>
    );
    if (variant === 2) return (
      <g transform="translate(100 26)">
        <path d="M0 16 Q0 0 4 0" stroke={LEAF_DK} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="5"  cy="-3" rx="6" ry="3.5" fill={LEAF} transform="rotate(20 5 -3)"/>
        <ellipse cx="-5" cy="6"  rx="5" ry="3"   fill={LEAF} transform="rotate(-30 -5 6)"/>
      </g>
    );
    if (variant === 3) return (
      <g transform="translate(100 22)">
        <path d="M0 20 Q0 0 4 0" stroke={LEAF_DK} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="6"  cy="-3" rx="7" ry="4"   fill={LEAF} transform="rotate(20 6 -3)"/>
        <ellipse cx="-6" cy="8"  rx="6" ry="3.5" fill={LEAF} transform="rotate(-30 -6 8)"/>
        <ellipse cx="10" cy="14" rx="5" ry="3"   fill={LEAF} transform="rotate(40 10 14)"/>
      </g>
    );
    return (
      <g transform="translate(100 16)">
        <path d="M0 26 Q0 0 4 0" stroke={LEAF_DK} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <ellipse cx="-6" cy="12" rx="7" ry="3.5" fill={LEAF} transform="rotate(-30 -6 12)"/>
        <ellipse cx="10" cy="18" rx="6" ry="3"   fill={LEAF} transform="rotate(40 10 18)"/>
        <g transform="translate(4 -2)">
          <circle r="3.5" cx="0"  cy="-5" fill="#F2BBA9"/>
          <circle r="3.5" cx="5"  cy="-2" fill="#F2BBA9"/>
          <circle r="3.5" cx="3"  cy="3"  fill="#F2BBA9"/>
          <circle r="3.5" cx="-3" cy="3"  fill="#F2BBA9"/>
          <circle r="3.5" cx="-5" cy="-2" fill="#F2BBA9"/>
          <circle r="2.2" fill="#E8B45C"/>
        </g>
      </g>
    );
  };

  // Stubby arms
  const armLeft  = (variant) => (
    <ellipse cx="36" cy={variant === 'up' ? 96 : 124} rx="9" ry="11"
             fill={skinDk} transform={variant === 'up' ? 'rotate(-35 36 96)' : ''}/>
  );
  const armRight = (variant) => (
    <ellipse cx="164" cy={variant === 'up' ? 96 : 124} rx="9" ry="11"
             fill={skinDk} transform={variant === 'up' ? 'rotate(35 164 96)' : ''}/>
  );

  // Stage-specific overlays
  const overlay = () => {
    switch (s) {
      case 0: // Sofá — sleepy
        return (
          <g>
            {sprout(0)}
            {armLeft()}
            {armRight()}
            {eyes(76, 124, 102, 16, 18, { x: 0, y: 3 }, 0.5)}
            {cheeks(126)}
            {sleepyMouth(100, 132)}
            {/* cozy blanket */}
            <path
              d="M40 148 Q100 178 160 148 L160 172 Q100 188 40 172 Z"
              fill="#B8956A" opacity="0.9" stroke={INK} strokeWidth="1.4"
            />
            <path d="M50 156 Q100 180 150 156" stroke={INK} strokeWidth="1" fill="none" opacity="0.4"/>
            {/* z's */}
            <g fontFamily='"Instrument Serif", ui-serif' fill={INK} opacity="0.5" fontStyle="italic">
              <text x="158" y="52" fontSize="18">z</text>
              <text x="170" y="36" fontSize="12">z</text>
              <text x="178" y="24" fontSize="8">z</text>
            </g>
          </g>
        );

      case 1: // Starter — waking up
        return (
          <g>
            {sprout(1)}
            {armLeft()}
            {armRight()}
            {eyes(76, 124, 100, 16, 18)}
            {cheeks(126)}
            {tinySmile(100, 132, 9)}
          </g>
        );

      case 2: // Mental — focused, reading
        return (
          <g>
            {sprout(2)}
            {armLeft()}
            {armRight()}
            {eyes(76, 124, 100, 16, 18, { x: 0, y: 4 })}
            {cheeks(128)}
            {openSmile(100, 134, 16, 10)}
            {/* open book under */}
            <g transform="translate(70 152)">
              <path d="M0 4 L30 0 L30 20 L0 24 Z" fill="#FFFCF5" stroke={INK} strokeWidth="1.4"/>
              <path d="M60 4 L30 0 L30 20 L60 24 Z" fill="#FFFCF5" stroke={INK} strokeWidth="1.4"/>
              <line x1="6"  y1="10" x2="24" y2="8"  stroke={INK} strokeWidth="0.7" opacity="0.5"/>
              <line x1="6"  y1="14" x2="22" y2="12" stroke={INK} strokeWidth="0.7" opacity="0.5"/>
              <line x1="36" y1="8"  x2="54" y2="10" stroke={INK} strokeWidth="0.7" opacity="0.5"/>
              <line x1="36" y1="12" x2="52" y2="14" stroke={INK} strokeWidth="0.7" opacity="0.5"/>
            </g>
          </g>
        );

      case 3: // Pro — glasses + confidence
        return (
          <g>
            {sprout(3)}
            {armLeft()}
            {armRight()}
            {/* glasses */}
            <g stroke={INK} strokeWidth="2.4" fill="rgba(255,255,255,0.2)">
              <circle cx="76"  cy="100" r="20"/>
              <circle cx="124" cy="100" r="20"/>
              <line x1="96" y1="100" x2="104" y2="100" strokeLinecap="round"/>
            </g>
            {eyes(76, 124, 100, 15, 17)}
            {cheeks(128)}
            {openSmile(100, 134, 17, 10)}
          </g>
        );

      case 4: // Advanced — enlightened
        return (
          <g>
            {sprout(4)}
            {armLeft('up')}
            {armRight()}
            {/* glasses */}
            <g stroke={INK} strokeWidth="2.4" fill="rgba(255,255,255,0.2)">
              <circle cx="76"  cy="92" r="20"/>
              <circle cx="124" cy="92" r="20"/>
              <line x1="96" y1="92" x2="104" y2="92" strokeLinecap="round"/>
            </g>
            {eyes(76, 124, 92, 15, 17, { x: 0, y: 0 })}
            {cheeks(120)}
            {/* eyebrows */}
            <path d="M60 70 q14 -5 28 0"  stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
            <path d="M112 70 q14 -5 28 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round"/>
            {/* fluffy beard */}
            <path
              d="M70 128 Q86 142 100 142 Q114 142 130 128
                 Q132 156 100 162 Q68 156 70 128 Z"
              fill="#F5EFE2" stroke={INK} strokeWidth="1.6"
            />
            <path d="M88 132 Q100 138 112 132" stroke={INK} strokeWidth="1.4" fill="none" opacity="0.5"/>
            {/* mouth in beard */}
            <ellipse cx="100" cy="142" rx="6" ry="3" fill={MOUTH_BG} stroke={INK} strokeWidth="1.4"/>
            {/* aura de iluminación */}
            <circle cx="100" cy="100" r="85" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.15" strokeDasharray="3,3"/>
          </g>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: 'block' }}>
      {body}
      {overlay()}
    </svg>
  );
}

// Tiny inline Tito for chips
function TitoChip({ stage = 0, size = 28 }) {
  const s = Math.max(0, Math.min(4, stage));
  const skin = SKIN[s];
  const skinDk = SKIN_DK[s];
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ display: 'block' }}>
      <ellipse cx="16" cy="29" rx="10" ry="1.4" fill="#2A2520" opacity="0.1"/>
      <ellipse cx="16" cy="16" rx="11" ry="12" fill={skin} stroke={skinDk} strokeWidth="1"/>
      <ellipse cx="13" cy="9" rx="5" ry="3" fill="#fff" opacity="0.35"/>
      {/* eyes */}
      <ellipse cx="12" cy="16" rx="3" ry="3.4" fill="#fff" stroke="#2A2520" strokeWidth="0.7"/>
      <ellipse cx="20" cy="16" rx="3" ry="3.4" fill="#fff" stroke="#2A2520" strokeWidth="0.7"/>
      <ellipse cx="12" cy={s === 0 ? 17 : 16} rx="1.3" ry="1.7" fill="#2A2520"/>
      <ellipse cx="20" cy={s === 0 ? 17 : 16} rx="1.3" ry="1.7" fill="#2A2520"/>
      <circle cx="12.6" cy="15.3" r="0.5" fill="#fff"/>
      <circle cx="20.6" cy="15.3" r="0.5" fill="#fff"/>
      {/* cheeks */}
      <ellipse cx="7"  cy="20" rx="1.2" ry="0.8" fill="#F19E92" opacity="0.7"/>
      <ellipse cx="25" cy="20" rx="1.2" ry="0.8" fill="#F19E92" opacity="0.7"/>
      {/* glasses for 3+ */}
      {s >= 3 && (
        <g stroke="#2A2520" strokeWidth="0.7" fill="none">
          <circle cx="12" cy="16" r="3.6"/>
          <circle cx="20" cy="16" r="3.6"/>
        </g>
      )}
      {/* smile */}
      {s === 0
        ? <ellipse cx="16" cy="22" rx="1.4" ry="0.8" fill="#7A3A2E"/>
        : s >= 2
          ? <path d="M13 21 q3 3 6 0 Z" fill="#7A3A2E" stroke="#2A2520" strokeWidth="0.6"/>
          : <path d="M14 21 q2 1.2 4 0" stroke="#2A2520" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
      }
      {/* sprout */}
      {s >= 1 && (
        <g>
          <path d={`M16 ${5 - s} Q16 3 18 3`} stroke="#6E9170" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <ellipse cx="18" cy="3" rx={1 + s * 0.3} ry="0.9" fill="#8FB28C"/>
        </g>
      )}
    </svg>
  );
}

Object.assign(window, { Tito, TitoChip, TITO_STAGES });
