// screens.jsx — All screens for the Cápsula prototype.
// Uses Tito + TitoChip from window (mascot.jsx).
// Each screen receives ({ go, state, setState, tweaks }) and returns the content
// that fills the iOS frame body (status bar / home indicator handled by frame).

const { Tito, TitoChip, TITO_STAGES } = window;

// ── design tokens ──────────────────────────────────────────────
const C = {
  bg:      '#F4EFE6',
  surface: '#FAF7F1',
  card:    '#FFFFFF',
  ink:     '#1F1B16',
  ink70:   'rgba(31,27,22,0.7)',
  ink50:   'rgba(31,27,22,0.5)',
  ink30:   'rgba(31,27,22,0.3)',
  ink10:   'rgba(31,27,22,0.08)',
  hairline:'rgba(31,27,22,0.10)',
  terra:   '#C97A5C',
  terraD:  '#9D5A40',
  sage:    '#7A9577',
  sageD:   '#5A7458',
  blue:    '#6B8EB8',
  amber:   '#E0B65C',
  rose:    '#E8B5A0',
};

const FONT_SERIF = '"Instrument Serif", ui-serif, Georgia, serif';
const FONT_SANS  = '"Inter", -apple-system, system-ui, sans-serif';
const FONT_MONO  = '"JetBrains Mono", ui-monospace, "SF Mono", monospace';

// Brand icons (simple, original silhouettes — not exact copies)
function AppIcon({ kind, size = 56 }) {
  const r = size * 0.245;
  const base = (bg, content) => (
    <div style={{
      width: size, height: size, borderRadius: r, background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0, overflow: 'hidden', position: 'relative',
      boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
    }}>{content}</div>
  );

  switch (kind) {
    case 'phone':
      return base('#34C759',
        <svg width={size*0.55} height={size*0.55} viewBox="0 0 24 24">
          <path d="M20 17l-3-2-3 2-5-5 2-3-2-3-2 2c-1 5 4 12 9 13l4-2z" fill="#fff"/>
        </svg>);
    case 'whatsapp':
      return base('#25D366',
        <svg width={size*0.6} height={size*0.6} viewBox="0 0 24 24">
          <path d="M3 21l1.4-4A8 8 0 1 1 12 20a8 8 0 0 1-4.2-1.2L3 21z" fill="#fff" stroke="none"/>
          <path d="M9 9c0-.5 1-1 1.5-.5l.8 1.2c.2.3 0 .6-.2.8-.4.4.2 1.4.9 2.1.7.7 1.7 1.3 2.1.9.2-.2.5-.4.8-.2l1.2.8c.5.5 0 1.5-.5 1.5-2 0-6.7-4.7-6.7-6.7z" fill="#25D366"/>
        </svg>);
    case 'safari':
      return base('linear-gradient(180deg, #C5E1F4 0%, #4E9CD9 100%)',
        <svg width={size*0.85} height={size*0.85} viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="17" fill="#fff"/>
          <circle cx="20" cy="20" r="14" fill="none" stroke="#4E9CD9" strokeWidth="0.6"/>
          <path d="M20 8L22 18L20 32L18 22Z" fill="#E14B3C"/>
          <path d="M20 8L18 22L20 32L22 18Z" fill="#fff"/>
          <circle cx="20" cy="20" r="1.4" fill="#1F1B16"/>
        </svg>);
    case 'maps':
      return base('linear-gradient(180deg, #E8F4D8 0%, #B8D88E 100%)',
        <svg width={size*0.7} height={size*0.7} viewBox="0 0 24 24">
          <path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z" fill="#fff" stroke="#7A9577" strokeWidth="0.8"/>
          <path d="M9 3v16M15 5v16" stroke="#7A9577" strokeWidth="0.6"/>
          <path d="M12 9c-1.5 0-3 1.2-3 3 0 2 3 5 3 5s3-3 3-5c0-1.8-1.5-3-3-3z" fill="#E14B3C"/>
          <circle cx="12" cy="12" r="1" fill="#fff"/>
        </svg>);
    case 'wallet':
      return base('#1F1B16',
        <svg width={size*0.65} height={size*0.65} viewBox="0 0 24 24">
          <rect x="3" y="6" width="18" height="13" rx="2.5" fill="none" stroke="#fff" strokeWidth="1.6"/>
          <rect x="3" y="9.5" width="18" height="2.5" fill="#fff"/>
          <rect x="13" y="14" width="6" height="2" rx="0.5" fill="#fff"/>
        </svg>);
    case 'ig':
      return base('linear-gradient(135deg, #FFD75E 0%, #F35F3F 40%, #C13584 70%, #6B3FB7 100%)',
        <svg width={size*0.55} height={size*0.55} viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="1.8"/>
          <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="1.8"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="#fff"/>
        </svg>);
    case 'tt':
      return base('#1F1B16',
        <svg width={size*0.55} height={size*0.55} viewBox="0 0 24 24">
          <path d="M14 3v10.5a3.5 3.5 0 1 1-3.5-3.5h1V7h-1A6.5 6.5 0 1 0 17 13.5V8a6.7 6.7 0 0 0 4 1.4V6a4 4 0 0 1-4-3h-3z" fill="#fff"/>
        </svg>);
    case 'x':
      return base('#1F1B16',
        <svg width={size*0.5} height={size*0.5} viewBox="0 0 24 24">
          <path d="M3 3l8 10L4 21h2l6-7 5 7h4l-8.5-11L20 3h-2l-5 6-4-6H3z" fill="#fff"/>
        </svg>);
    case 'yt':
      return base('#FF0000',
        <svg width={size*0.65} height={size*0.65} viewBox="0 0 24 24">
          <rect x="2" y="6" width="20" height="12" rx="3" fill="#fff"/>
          <path d="M10 9.5v5l5-2.5z" fill="#FF0000"/>
        </svg>);
    case 'reddit':
      return base('#FF4500',
        <svg width={size*0.7} height={size*0.7} viewBox="0 0 24 24">
          <circle cx="12" cy="13" r="8" fill="#fff"/>
          <circle cx="9" cy="13" r="1.2" fill="#1F1B16"/>
          <circle cx="15" cy="13" r="1.2" fill="#1F1B16"/>
          <path d="M9 16c1 1 4 1 6 0" stroke="#1F1B16" strokeWidth="1" fill="none" strokeLinecap="round"/>
        </svg>);
    case 'mail':
      return base('linear-gradient(180deg, #7AB8FF 0%, #2A6FDB 100%)',
        <svg width={size*0.6} height={size*0.6} viewBox="0 0 24 24">
          <rect x="3" y="6" width="18" height="13" rx="2" fill="#fff"/>
          <path d="M4 7l8 6 8-6" stroke="#2A6FDB" strokeWidth="1.6" fill="none"/>
        </svg>);
    case 'cam':
      return base('#A0A0A5',
        <svg width={size*0.65} height={size*0.65} viewBox="0 0 24 24">
          <rect x="3" y="7" width="18" height="12" rx="2.5" fill="#1F1B16"/>
          <circle cx="12" cy="13" r="3.5" fill="none" stroke="#fff" strokeWidth="1.4"/>
          <rect x="8" y="5" width="5" height="2.5" rx="0.5" fill="#1F1B16"/>
        </svg>);
    case 'notes':
      return base('#FFD75E',
        <svg width={size*0.7} height={size*0.7} viewBox="0 0 24 24">
          <rect x="4" y="4" width="16" height="16" rx="1" fill="#fff"/>
          <line x1="7" y1="9"  x2="17" y2="9"  stroke="#E0B65C" strokeWidth="0.8"/>
          <line x1="7" y1="12" x2="17" y2="12" stroke="#E0B65C" strokeWidth="0.8"/>
          <line x1="7" y1="15" x2="14" y2="15" stroke="#E0B65C" strokeWidth="0.8"/>
        </svg>);
    case 'music':
      return base('linear-gradient(180deg, #FF8FA3 0%, #FF4D7E 100%)',
        <svg width={size*0.55} height={size*0.55} viewBox="0 0 24 24">
          <path d="M9 17V6l9-2v11" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="7" cy="17" r="2.5" fill="#fff"/>
          <circle cx="16" cy="15" r="2.5" fill="#fff"/>
        </svg>);
    case 'capsula': // our app icon
      return base('#1F1B16',
        <svg width={size*0.7} height={size*0.7} viewBox="0 0 32 32">
          <ellipse cx="16" cy="16" rx="9" ry="13" fill="#C9A074"/>
          <ellipse cx="16" cy="16" rx="9" ry="13" fill="none" stroke="#fff" strokeWidth="0.8" opacity="0.5"/>
          <circle cx="13" cy="14" r="1.3" fill="#1F1B16"/>
          <circle cx="19" cy="14" r="1.3" fill="#1F1B16"/>
          <path d="M13 19 q3 2 6 0" stroke="#1F1B16" strokeWidth="1" fill="none" strokeLinecap="round"/>
        </svg>);
  }
  return base('#ddd', null);
}

// Status pill component
function Pill({ children, color = C.ink, bg = 'rgba(0,0,0,0.05)', size = 12 }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px', borderRadius: 999,
      background: bg, color, fontSize: size, fontWeight: 500,
      letterSpacing: 0.1, fontFamily: FONT_SANS,
    }}>{children}</span>
  );
}

// Soft section card
function Card({ children, style }) {
  return (
    <div style={{
      background: C.card, borderRadius: 22,
      padding: 18, ...style,
    }}>{children}</div>
  );
}

// ──────────────────────────────────────────────────────────────
// SCREEN: HOME (inactive — ready to start a session)
// ──────────────────────────────────────────────────────────────
function HomeScreen({ go, state, accent }) {
  const stage = state.currentStage;
  const meta = TITO_STAGES[stage];
  return (
    <div style={{ background: C.bg, minHeight: '100%', paddingBottom: 60 }}>
      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '56px 22px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8, background: C.ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ width: 14, height: 18, borderRadius: '50%', background: '#C9A074' }}/>
          </div>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 22, color: C.ink, letterSpacing: -0.3 }}>
            Cápsula
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => go('stats')} style={iconBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8">
              <line x1="5"  y1="20" x2="5"  y2="10"/>
              <line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="19" y1="20" x2="19" y2="14"/>
            </svg>
          </button>
          <button onClick={() => go('lab')} style={iconBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="1.8">
              <path d="M9 3v6L4 19a2 2 0 002 2h12a2 2 0 002-2L15 9V3"/>
              <line x1="8" y1="3" x2="16" y2="3"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Hero card */}
      <div style={{
        margin: '0 18px 18px', borderRadius: 28, overflow: 'hidden',
        background: 'linear-gradient(180deg, #FAF7F1 0%, #EEE6D5 100%)',
        border: `0.5px solid ${C.hairline}`,
      }}>
        <div style={{ padding: '22px 22px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontFamily: FONT_MONO, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Estado de Tito · esta semana
          </span>
          <div style={{ marginTop: -4 }}>
            <Tito stage={stage} size={210} />
          </div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 30, color: C.ink, letterSpacing: -0.5, marginTop: -10 }}>
            {meta.title}
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: C.ink70, marginTop: 4, marginBottom: 18 }}>
            {meta.sub}
          </div>
          {/* Progress ladder */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 22 }}>
            {TITO_STAGES.map(s => (
              <div key={s.id} style={{
                width: 38, height: 6, borderRadius: 3,
                background: s.id <= stage ? accent : C.ink10,
                transition: 'background 0.3s',
              }}/>
            ))}
          </div>
        </div>
      </div>

      {/* Primary CTA */}
      <div style={{ padding: '0 18px 14px' }}>
        <button onClick={() => go('tap')} style={{
          width: '100%', padding: '18px 22px', borderRadius: 20,
          background: C.ink, color: '#FAF7F1', border: 0,
          fontFamily: FONT_SANS, fontSize: 16, fontWeight: 600,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          letterSpacing: 0.1,
        }}>
          <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
            <span>Empezar sesión</span>
            <span style={{ fontSize: 12, fontWeight: 400, color: 'rgba(255,255,255,0.55)' }}>
              Apoyá tu tarjeta · {state.sessionMinutes} min
            </span>
          </span>
          <span style={{
            width: 36, height: 36, borderRadius: 12,
            background: accent, display: 'grid', placeItems: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </span>
        </button>
      </div>

      {/* Today's stats strip */}
      <div style={{ padding: '0 18px 14px' }}>
        <Card style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', padding: 14 }}>
          <Stat label="Hoy"  value="2h 14m" sub="bloqueadas"/>
          <Divider/>
          <Stat label="Racha" value="6"      sub="días"/>
          <Divider/>
          <Stat label="Apps" value="7"      sub="vetadas"/>
        </Card>
      </div>

      {/* Allowed list */}
      <div style={{ padding: '8px 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Permitido en sesión
        </span>
        <button style={textBtn} onClick={() => go('config')}>Editar</button>
      </div>
      <div style={{ padding: '0 18px' }}>
        <Card style={{ padding: 14 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'space-between' }}>
            {[
              { k: 'phone',    n: 'Llamadas' },
              { k: 'whatsapp', n: 'WhatsApp' },
              { k: 'safari',   n: 'Safari'   },
              { k: 'maps',     n: 'Maps'     },
              { k: 'wallet',   n: 'Wallet'   },
            ].map(a => (
              <div key={a.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: 56 }}>
                <AppIcon kind={a.k} size={48}/>
                <span style={{ fontSize: 10.5, color: C.ink70, fontFamily: FONT_SANS }}>{a.n}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Cards */}
      <div style={{ padding: '14px 18px 4px' }}>
        <Card style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 42, height: 60, borderRadius: 8,
              background: 'linear-gradient(135deg, #C97A5C, #E0B65C)',
              border: `1px dashed rgba(255,255,255,0.6)`,
              boxShadow: '0 4px 12px rgba(201,122,92,0.35)',
              display: 'grid', placeItems: 'center',
            }}>
              <span style={{ fontFamily: FONT_SERIF, fontSize: 22, color: '#fff', fontStyle: 'italic' }}>C</span>
            </div>
            <div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 14, fontWeight: 600, color: C.ink }}>Tarjeta del escritorio</div>
              <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: C.ink50 }}>NFC · vinculada hace 3 días</div>
            </div>
          </div>
          <span style={{
            fontFamily: FONT_SANS, fontSize: 11, color: C.sageD,
            display: 'flex', alignItems: 'center', gap: 4,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: C.sage }}/>
            activa
          </span>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: C.ink50, letterSpacing: 1.2, textTransform: 'uppercase' }}>{label}</span>
      <span style={{ fontFamily: FONT_SERIF, fontSize: 26, color: C.ink, lineHeight: 1, letterSpacing: -0.3 }}>{value}</span>
      <span style={{ fontFamily: FONT_SANS, fontSize: 11, color: C.ink50 }}>{sub}</span>
    </div>
  );
}
function Divider() { return <div style={{ width: 0.5, background: C.hairline, margin: '4px 0' }}/>; }

const iconBtn = {
  width: 36, height: 36, borderRadius: 12, border: 0, background: C.card,
  display: 'grid', placeItems: 'center', cursor: 'pointer',
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
};
const textBtn = {
  border: 0, background: 'transparent', color: C.terraD,
  fontFamily: FONT_SANS, fontSize: 12, fontWeight: 600,
  cursor: 'pointer', padding: 0,
};

// ──────────────────────────────────────────────────────────────
// SCREEN: TAP / SCAN — hold phone near card
// ──────────────────────────────────────────────────────────────
function TapScreen({ go, state, accent }) {
  const [phase, setPhase] = React.useState('waiting'); // waiting → reading → success
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('reading'), 1600);
    const t2 = setTimeout(() => setPhase('success'), 3000);
    const t3 = setTimeout(() => go('active'), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const headline =
    phase === 'waiting' ? 'Acercá la tarjeta' :
    phase === 'reading' ? 'Leyendo Cápsula…' :
                          'Sesión iniciada';
  const sub =
    phase === 'waiting' ? 'Apoyá el dorso del teléfono sobre la tarjeta' :
    phase === 'reading' ? 'No despegues por un segundo' :
                          `${state.sessionMinutes} minutos en cápsula`;

  return (
    <div style={{
      background: C.ink, minHeight: '100%', color: '#FAF7F1',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      paddingTop: 90, paddingBottom: 60, position: 'relative', overflow: 'hidden',
    }}>
      {/* Close */}
      <button onClick={() => go('home')} style={{
        position: 'absolute', top: 60, left: 22,
        width: 36, height: 36, borderRadius: 12, border: 0,
        background: 'rgba(255,255,255,0.08)', color: '#FAF7F1',
        display: 'grid', placeItems: 'center', cursor: 'pointer',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FAF7F1" strokeWidth="2">
          <path d="M6 6l12 12M18 6L6 18"/>
        </svg>
      </button>

      <span style={{ fontFamily: FONT_MONO, fontSize: 10.5, color: 'rgba(255,255,255,0.55)', letterSpacing: 2, textTransform: 'uppercase' }}>
        NFC · iniciar sesión
      </span>

      {/* Animation stage */}
      <div style={{
        marginTop: 38, marginBottom: 38, width: 280, height: 280,
        position: 'relative', display: 'grid', placeItems: 'center',
      }}>
        {/* Ripples */}
        {phase !== 'success' && [0, 1, 2].map(i => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            border: `1.5px solid ${accent}`,
            width: 80, height: 80,
            animation: `tapRipple 2s ${i * 0.6}s infinite ease-out`,
            opacity: 0,
          }}/>
        ))}
        {/* Success ring */}
        {phase === 'success' && (
          <div style={{
            position: 'absolute', width: 250, height: 250, borderRadius: '50%',
            border: `2px solid ${C.sage}`, opacity: 0.4,
          }}/>
        )}
        {/* Card */}
        <div style={{
          position: 'absolute',
          width: 110, height: 156, borderRadius: 14,
          background: phase === 'success'
            ? `linear-gradient(135deg, ${C.sage}, #95B492)`
            : `linear-gradient(135deg, ${accent}, ${C.amber})`,
          boxShadow: phase === 'success'
            ? `0 8px 40px ${C.sage}AA`
            : `0 8px 40px ${accent}AA`,
          transform: phase === 'reading' ? 'translateY(-8px) rotate(-3deg)' : 'rotate(-6deg)',
          transition: 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          padding: 14, boxSizing: 'border-box',
        }}>
          <span style={{ fontFamily: FONT_SERIF, fontSize: 34, color: '#fff', fontStyle: 'italic', lineHeight: 0.9 }}>C</span>
          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 8, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.5 }}>CÁPSULA</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: 8, color: 'rgba(255,255,255,0.6)', letterSpacing: 1.5 }}>{state.cardId}</div>
          </div>
          {/* NFC waves icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" style={{ position: 'absolute', top: 14, right: 14 }} fill="none" stroke="#fff" strokeWidth="1.6">
            <path d="M8 8c2 1 2 7 0 8M12 6c4 1.5 4 10.5 0 12M16 4c6 2 6 14 0 16"/>
          </svg>
        </div>
        {/* Sparkle on success */}
        {phase === 'success' && (
          <svg width="320" height="320" viewBox="0 0 320 320" style={{ position: 'absolute', pointerEvents: 'none' }}>
            {[0, 60, 120, 180, 240, 300].map(a => (
              <line key={a}
                x1={160 + Math.cos(a*Math.PI/180)*100} y1={160 + Math.sin(a*Math.PI/180)*100}
                x2={160 + Math.cos(a*Math.PI/180)*130} y2={160 + Math.sin(a*Math.PI/180)*130}
                stroke={C.sage} strokeWidth="2" strokeLinecap="round"
                style={{ animation: 'sparkle 0.6s ease-out forwards' }}
              />
            ))}
          </svg>
        )}
      </div>

      <div style={{ fontFamily: FONT_SERIF, fontSize: 34, letterSpacing: -0.5, marginBottom: 8, textAlign: 'center', padding: '0 24px' }}>
        {headline}
      </div>
      <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: 'rgba(255,255,255,0.6)', textAlign: 'center', padding: '0 32px' }}>
        {sub}
      </div>

      {/* Bottom dot indicator */}
      <div style={{ position: 'absolute', bottom: 80, display: 'flex', gap: 8 }}>
        {['waiting', 'reading', 'success'].map((p, i) => (
          <div key={p} style={{
            width: phase === p ? 28 : 6, height: 6, borderRadius: 3,
            background: ['waiting','reading','success'].indexOf(phase) >= i ? accent : 'rgba(255,255,255,0.2)',
            transition: 'all 0.3s',
          }}/>
        ))}
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SCREEN: ACTIVE SESSION — live status, timer, allowed apps
// ──────────────────────────────────────────────────────────────
function ActiveScreen({ go, state, setState, accent }) {
  const [elapsed, setElapsed] = React.useState(0);
  React.useEffect(() => {
    const i = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(i);
  }, []);
  const totalSec = state.sessionMinutes * 60;
  const remaining = Math.max(0, totalSec - elapsed);
  const pct = elapsed / totalSec;
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');

  const stage = state.currentStage;
  const meta = TITO_STAGES[stage];

  return (
    <div style={{ background: C.bg, minHeight: '100%', paddingBottom: 60 }}>
      {/* Glass header */}
      <div style={{
        padding: '56px 22px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <Pill bg={C.sage + '22'} color={C.sageD}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: C.sage, animation: 'pulse 2s infinite' }}/>
          en cápsula
        </Pill>
        <button onClick={() => go('end')} style={{
          ...iconBtn, width: 'auto', padding: '0 12px', height: 32,
          fontFamily: FONT_SANS, fontSize: 12, fontWeight: 500, color: C.ink70,
        }}>
          Terminar antes
        </button>
      </div>

      {/* Tito + timer */}
      <div style={{
        margin: '0 18px 18px',
        borderRadius: 28,
        background: 'linear-gradient(180deg, #FAF7F1 0%, #F4EFE6 100%)',
        border: `0.5px solid ${C.hairline}`,
        padding: '14px 22px 22px',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Tito stage={stage} size={120}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Restante
          </div>
          <div style={{ fontFamily: FONT_SERIF, fontSize: 48, color: C.ink, lineHeight: 1, letterSpacing: -1, fontVariantNumeric: 'tabular-nums' }}>
            {mm}:{ss}
          </div>
          <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: C.ink70, marginTop: 6, fontStyle: 'italic' }}>
            “{meta.sub}”
          </div>
          {/* Bar */}
          <div style={{ marginTop: 10, height: 4, background: C.ink10, borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              width: `${Math.min(100, pct*100)}%`, height: '100%',
              background: accent, transition: 'width 0.5s',
            }}/>
          </div>
        </div>
      </div>

      {/* Allowed grid */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Permitidas
        </span>
        <span style={{ fontFamily: FONT_SANS, fontSize: 11, color: C.ink50 }}>5</span>
      </div>
      <div style={{ padding: '0 18px 14px' }}>
        <Card style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {[
              { k: 'phone',    n: 'Llamadas' },
              { k: 'whatsapp', n: 'WhatsApp' },
              { k: 'safari',   n: 'Safari'   },
              { k: 'maps',     n: 'Maps'     },
              { k: 'wallet',   n: 'Wallet'   },
            ].map(a => (
              <div key={a.k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <AppIcon kind={a.k} size={44}/>
                <span style={{ fontSize: 10, color: C.ink70, textAlign: 'center', fontFamily: FONT_SANS }}>{a.n}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Blocked grid */}
      <div style={{ padding: '0 22px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Bloqueadas
        </span>
        <span style={{ fontFamily: FONT_SANS, fontSize: 11, color: C.ink50 }}>7</span>
      </div>
      <div style={{ padding: '0 18px 14px' }}>
        <Card style={{ padding: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {[
              { k: 'ig',     n: 'Instagram' },
              { k: 'tt',     n: 'TikTok'    },
              { k: 'x',      n: 'X'         },
              { k: 'yt',     n: 'YouTube'   },
              { k: 'reddit', n: 'Reddit'    },
            ].map(a => (
              <button key={a.k} onClick={() => go('blocked', { blockedApp: a })}
                style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{ position: 'relative' }}>
                  <AppIcon kind={a.k} size={44}/>
                  <div style={{
                    position: 'absolute', inset: 0, borderRadius: 11,
                    background: 'rgba(31,27,22,0.55)',
                    display: 'grid', placeItems: 'center',
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                      <rect x="5" y="10" width="14" height="10" rx="2"/>
                      <path d="M8 10V7a4 4 0 018 0v3"/>
                    </svg>
                  </div>
                </div>
                <span style={{ fontSize: 10, color: C.ink50, textAlign: 'center', fontFamily: FONT_SANS }}>{a.n}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* End early */}
      <div style={{ padding: '6px 22px 12px', textAlign: 'center' }}>
        <span style={{ fontFamily: FONT_SANS, fontSize: 11, color: C.ink50, fontStyle: 'italic' }}>
          Para terminar antes, apoyá la tarjeta de nuevo
        </span>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SCREEN: BLOCKED ATTEMPT — full-bleed interception
// ──────────────────────────────────────────────────────────────
function BlockedScreen({ go, state, accent }) {
  const app = state.blockedApp || { k: 'ig', n: 'Instagram' };
  const stage = state.currentStage;
  return (
    <div style={{
      background: C.bg, minHeight: '100%', position: 'relative',
      display: 'flex', flexDirection: 'column', paddingTop: 70, paddingBottom: 60,
    }}>
      {/* faux opening screenshot — pixelated */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '46%',
        background: `linear-gradient(180deg, ${C.ink}EE 0%, ${C.bg} 100%)`,
        zIndex: 0,
      }}/>
      <div style={{ position: 'relative', zIndex: 1, padding: '0 22px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div style={{ position: 'relative' }}>
            <AppIcon kind={app.k} size={68}/>
            {/* lock badge */}
            <div style={{
              position: 'absolute', bottom: -4, right: -4,
              width: 28, height: 28, borderRadius: 8, background: C.ink,
              display: 'grid', placeItems: 'center',
              border: '2px solid #FAF7F1',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FAF7F1" strokeWidth="2.2">
                <rect x="5" y="10" width="14" height="10" rx="2"/>
                <path d="M8 10V7a4 4 0 018 0v3"/>
              </svg>
            </div>
          </div>
        </div>
        <div style={{ fontFamily: FONT_MONO, fontSize: 10.5, color: 'rgba(250,247,241,0.65)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
          {app.n} · bloqueada
        </div>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 34, color: '#FAF7F1', letterSpacing: -0.5, lineHeight: 1.05, marginBottom: 10, textWrap: 'pretty' }}>
          Tito no te deja.
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 13, color: 'rgba(250,247,241,0.7)', maxWidth: 280, margin: '0 auto', lineHeight: 1.5 }}>
          Estás en sesión. Quedan <b style={{ color: '#FAF7F1' }}>{state.sessionMinutes - 8} min</b> · para abrir, apoyá la tarjeta otra vez.
        </div>
      </div>

      {/* Tito card */}
      <div style={{
        position: 'relative', zIndex: 1, margin: '32px 18px 0',
        background: C.card, borderRadius: 28, padding: 18,
        boxShadow: '0 12px 40px rgba(31,27,22,0.18)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Tito stage={stage} size={110}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_SERIF, fontSize: 22, color: C.ink, letterSpacing: -0.3 }}>
              {stage < 3 ? '“Mejor leé algo.”' : '“Te invito a pensar.”'}
            </div>
            <div style={{ fontFamily: FONT_SANS, fontSize: 12, color: C.ink70, marginTop: 6, lineHeight: 1.5, textWrap: 'pretty' }}>
              {stage <= 1
                ? 'Cada vez que resistís, Tito evoluciona un poquito.'
                : 'Vas por buen camino. Una página más y dormís mejor.'}
            </div>
          </div>
        </div>

        <div style={{ height: 0.5, background: C.hairline, margin: '16px -2px' }}/>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { i: 'book',   t: 'Abrir un libro', s: 'que dejaste en página 42' },
            { i: 'walk',   t: 'Salir a caminar', s: '12 min cerca tuyo' },
            { i: 'breath', t: 'Respirar 60 seg', s: 'sin pantalla' },
          ].map(o => (
            <button key={o.i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 14,
              background: C.bg, border: 0, cursor: 'pointer', textAlign: 'left',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: '#FFF',
                display: 'grid', placeItems: 'center',
              }}>
                {o.i === 'book' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.terraD} strokeWidth="1.8"><path d="M4 5a2 2 0 012-2h5v18H6a2 2 0 01-2-2zM20 5a2 2 0 00-2-2h-5v18h5a2 2 0 002-2z"/></svg>}
                {o.i === 'walk' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.sageD} strokeWidth="1.8"><circle cx="13" cy="4" r="2"/><path d="M9 21l2-6 2 2 3-3-2-3 2-3-5-1-3 3 1 5"/></svg>}
                {o.i === 'breath' && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: C.ink, fontWeight: 500 }}>{o.t}</div>
                <div style={{ fontFamily: FONT_SANS, fontSize: 11.5, color: C.ink50 }}>{o.s}</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.ink30} strokeWidth="2">
                <path d="M9 6l6 6-6 6"/>
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1 }}/>

      <div style={{ padding: '14px 18px 0' }}>
        <button onClick={() => go('active')} style={{
          width: '100%', padding: '14px 22px', borderRadius: 16,
          background: 'rgba(31,27,22,0.06)', color: C.ink, border: 0,
          fontFamily: FONT_SANS, fontSize: 14, fontWeight: 500,
        }}>
          Volver a la cápsula
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SCREEN: STATS
// ──────────────────────────────────────────────────────────────
function StatsScreen({ go, state, accent }) {
  const days = [
    { d: 'L', m: 45,  active: true  },
    { d: 'M', m: 92,  active: true  },
    { d: 'M', m: 30,  active: true  },
    { d: 'J', m: 134, active: true  },
    { d: 'V', m: 78,  active: true  },
    { d: 'S', m: 168, active: true  },
    { d: 'D', m: 110, active: true  },
  ];
  const max = Math.max(...days.map(d => d.m));
  return (
    <div style={{ background: C.bg, minHeight: '100%', paddingBottom: 60 }}>
      <div style={{ padding: '56px 22px 4px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <button onClick={() => go('home')} style={{
          ...iconBtn, width: 32, height: 32,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2.2">
            <path d="M15 6l-6 6 6 6"/>
          </svg>
        </button>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Semana en cápsula
        </span>
      </div>
      <div style={{ padding: '6px 22px 18px' }}>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 44, color: C.ink, letterSpacing: -0.7, lineHeight: 1 }}>
          11h 17m
        </div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 13, color: C.ink70, marginTop: 4 }}>
          fuera del scroll · <span style={{ color: C.sageD, fontWeight: 600 }}>+18%</span> vs semana pasada
        </div>
      </div>

      {/* chart card */}
      <div style={{ padding: '0 18px 16px' }}>
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: 140, gap: 10 }}>
            {days.map((d, i) => {
              const h = (d.m / max) * 130;
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    height: h, width: '70%', borderRadius: 6,
                    background: i === 5 ? accent : i === days.length - 1 ? C.ink : C.ink10,
                    position: 'relative',
                  }}>
                    {i === 5 && <div style={{
                      position: 'absolute', top: -22, left: '50%', transform: 'translateX(-50%)',
                      fontFamily: FONT_MONO, fontSize: 10, color: C.terraD,
                    }}>{d.m}m</div>}
                  </div>
                  <span style={{ fontFamily: FONT_SANS, fontSize: 11, color: C.ink50 }}>{d.d}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Apps blocked */}
      <div style={{ padding: '0 22px 8px' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Apps interceptadas
        </span>
      </div>
      <div style={{ padding: '0 18px 14px' }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { k: 'ig',     n: 'Instagram', c: 47 },
            { k: 'tt',     n: 'TikTok',    c: 31 },
            { k: 'x',      n: 'X',         c: 18 },
            { k: 'yt',     n: 'YouTube',   c: 9  },
          ].map((a, i, arr) => (
            <div key={a.k} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 16px',
              borderBottom: i < arr.length - 1 ? `0.5px solid ${C.hairline}` : 0,
            }}>
              <AppIcon kind={a.k} size={36}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_SANS, fontSize: 14, color: C.ink }}>{a.n}</div>
                <div style={{
                  marginTop: 4, height: 3, background: C.ink10, borderRadius: 2,
                  width: `${(a.c / 47) * 100}%`, maxWidth: 160, position: 'relative',
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: accent, borderRadius: 2 }}/>
                </div>
              </div>
              <span style={{ fontFamily: FONT_MONO, fontSize: 13, color: C.ink, fontVariantNumeric: 'tabular-nums' }}>
                {a.c}
              </span>
            </div>
          ))}
        </Card>
      </div>

      {/* Tito growth */}
      <div style={{ padding: '0 22px 8px' }}>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: C.ink50, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Evolución de Tito
        </span>
      </div>
      <div style={{ padding: '0 18px' }}>
        <Card style={{ padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            {TITO_STAGES.map(s => (
              <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <div style={{
                  filter: s.id > state.currentStage ? 'grayscale(1) opacity(0.35)' : 'none',
                  transition: 'filter 0.4s',
                }}>
                  <Tito stage={s.id} size={50}/>
                </div>
                <span style={{
                  fontFamily: FONT_MONO, fontSize: 9, color: s.id <= state.currentStage ? C.ink : C.ink30,
                  letterSpacing: 0.5, textTransform: 'uppercase',
                }}>{s.name}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, height: 4, background: C.ink10, borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
            <div style={{
              position: 'absolute', inset: 0,
              width: `${((state.currentStage + 1) / 5) * 100}%`,
              background: `linear-gradient(90deg, ${accent}, ${C.sage})`,
            }}/>
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT_SANS, fontSize: 12, color: C.ink70, lineHeight: 1.5, textWrap: 'pretty' }}>
            {state.currentStage < 4
              ? <>Te faltan <b>3h 42m</b> en cápsula para que Tito pase a <b>{TITO_STAGES[state.currentStage + 1]?.name}</b>.</>
              : <>Tito alcanzó la iluminación. Cuidalo.</>}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────
// SCREEN: MASCOT LAB — full Tito gallery
// ──────────────────────────────────────────────────────────────
function LabScreen({ go, state, setState }) {
  const [focus, setFocus] = React.useState(state.currentStage);
  const m = TITO_STAGES[focus];
  return (
    <div style={{ background: C.ink, minHeight: '100%', color: '#FAF7F1', paddingBottom: 60 }}>
      <div style={{ padding: '56px 22px 4px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={() => go('home')} style={{
          ...iconBtn, background: 'rgba(255,255,255,0.08)', width: 32, height: 32,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FAF7F1" strokeWidth="2.2">
            <path d="M15 6l-6 6 6 6"/>
          </svg>
        </button>
        <span style={{ fontFamily: FONT_MONO, fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Laboratorio · Tito
        </span>
        <div style={{ width: 32 }}/>
      </div>

      <div style={{ textAlign: 'center', padding: '8px 22px 0' }}>
        <div style={{ fontFamily: FONT_SERIF, fontSize: 36, letterSpacing: -0.5, lineHeight: 1 }}>{m.title}</div>
        <div style={{ fontFamily: FONT_SANS, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 6, fontStyle: 'italic' }}>
          “{m.sub}”
        </div>
      </div>

      <div style={{
        margin: '12px 18px 18px', height: 280,
        borderRadius: 28, background: 'rgba(255,255,255,0.04)',
        border: '0.5px solid rgba(255,255,255,0.08)',
        display: 'grid', placeItems: 'center',
      }}>
        <Tito stage={focus} size={240}/>
      </div>

      {/* Stage selector */}
      <div style={{ padding: '0 18px 14px' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {TITO_STAGES.map(s => (
            <button key={s.id} onClick={() => setFocus(s.id)} style={{
              flex: 1, padding: '10px 4px 8px', borderRadius: 14, border: 0,
              background: focus === s.id ? 'rgba(255,255,255,0.12)' : 'transparent',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              cursor: 'pointer',
              border: focus === s.id ? '0.5px solid rgba(255,255,255,0.2)' : '0.5px solid transparent',
            }}>
              <Tito stage={s.id} size={36}/>
              <span style={{
                fontFamily: FONT_MONO, fontSize: 8.5,
                color: focus === s.id ? '#FAF7F1' : 'rgba(255,255,255,0.4)',
                letterSpacing: 0.5, textTransform: 'uppercase',
              }}>{s.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lore card */}
      <div style={{ padding: '0 18px 14px' }}>
        <div style={{
          background: 'rgba(255,255,255,0.04)', borderRadius: 22,
          border: '0.5px solid rgba(255,255,255,0.08)', padding: 18,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: 'rgba(255,255,255,0.4)', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Nivel
            </span>
            <span style={{ fontFamily: FONT_MONO, fontSize: 9.5, color: 'rgba(255,255,255,0.4)', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              0{focus + 1} / 05
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              ['Tiempo en cápsula', ['0h', '2h', '6h', '14h', '30h'][focus]],
              ['Apps resistidas',   ['—', '5+', '15+', '40+', '100+'][focus]],
              ['Páginas leídas',    ['0', '3', '20', '80', '∞'][focus]],
              ['Estado mental',     ['ansioso', 'curioso', 'enfocado', 'lúcido', 'sereno'][focus]],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: FONT_SANS, fontSize: 13, color: 'rgba(255,255,255,0.55)' }}>{k}</span>
                <span style={{ fontFamily: FONT_SERIF, fontSize: 18, color: '#FAF7F1', fontStyle: 'italic' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: '0 18px' }}>
        <button onClick={() => { setState(s => ({ ...s, currentStage: focus })); go('home'); }} style={{
          width: '100%', padding: '14px 22px', borderRadius: 16,
          background: '#FAF7F1', color: C.ink, border: 0,
          fontFamily: FONT_SANS, fontSize: 14, fontWeight: 600,
        }}>
          Usar este nivel
        </button>
      </div>
    </div>
  );
}

Object.assign(window, {
  HomeScreen, TapScreen, ActiveScreen, BlockedScreen, StatsScreen, LabScreen,
  C, FONT_SERIF, FONT_SANS, FONT_MONO,
});
