/* globals React, Eyebrow */
const { useState, useEffect } = React;

// ---------- Masthead -------------------------------------------------------

const Masthead = ({ route, onNavigate }) => {
  const [inked, setInked] = useState(false);
  useEffect(() => { const t = setTimeout(() => setInked(true), 400); return () => clearTimeout(t); }, []);
  const items = [
    { key: 'home',     label: 'Home' },
    { key: 'writing',  label: 'Writing' },
    { key: 'speaking', label: 'Speaking' },
    { key: 'about',    label: 'About' },
    { key: 'contact',  label: 'Contact' },
  ];
  return (
    <header style={{ borderBottom: '1px solid var(--rule)', background: 'var(--paper)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '28px 32px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}
           style={{ display: 'flex', alignItems: 'center', gap: 4,
                    fontFamily: 'var(--font-serif)', textDecoration: 'none',
                    letterSpacing: '-0.01em' }}>
          <span style={{ fontSize: 28, fontWeight: 600,
                         color: inked ? 'var(--ink)' : 'var(--accent-mark)',
                         transition: 'color 400ms var(--ease)' }}>／</span>
          <span style={{ fontSize: 22, fontWeight: 500, color: 'var(--ink)' }}>Slash</span>
        </a>
        <nav style={{ display: 'flex', gap: 28 }}>
          {items.map(i => (
            <a key={i.key} href="#"
               onClick={(e) => { e.preventDefault(); onNavigate(i.key); }}
               style={{
                 fontFamily: 'var(--font-sans)', fontSize: 14,
                 color: route === i.key ? 'var(--ink)' : 'var(--fg-2)',
                 fontWeight: route === i.key ? 500 : 400,
                 textDecoration: 'none',
               }}>{i.label}</a>
          ))}
        </nav>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none', marginRight: 10 }}>RSS</a>
          <span style={{ color: 'var(--faint)' }}>EN · 中</span>
        </div>
      </div>
    </header>
  );
};

// ---------- Footer ---------------------------------------------------------

const Footer = () => (
  <footer style={{ borderTop: '1px solid var(--rule)', marginTop: 96, padding: '40px 32px 48px',
                   background: 'var(--paper)' }}>
    <div style={{ maxWidth: 1120, margin: '0 auto',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                  flexWrap: 'wrap', gap: 24,
                  fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, color: 'var(--ink)',
                      marginBottom: 6, fontWeight: 500 }}>／ Slash</div>
        <div>Slash Lin · 林志聰 · Kaohsiung</div>
        <div style={{ color: 'var(--faint)' }}>© 2026 · 以 Source Serif & Inter 排版</div>
      </div>
      <div style={{ display: 'flex', gap: 24 }}>
        <a href="#" style={{ color: 'inherit' }}>RSS</a>
        <a href="#" style={{ color: 'inherit' }}>Email</a>
        <a href="#" style={{ color: 'inherit' }}>LinkedIn</a>
        <a href="#" style={{ color: 'inherit' }}>GitHub</a>
      </div>
    </div>
  </footer>
);

// ---------- EssayCard (list row) -------------------------------------------

const EssayCard = ({ essay, onOpen }) => (
  <article
    onClick={() => onOpen?.(essay)}
    style={{
      display: 'grid', gridTemplateColumns: '110px 1fr 90px', gap: 24,
      padding: '24px 0', borderBottom: '1px solid var(--rule)',
      alignItems: 'baseline', cursor: 'pointer',
      transition: 'background 120ms var(--ease), padding 120ms var(--ease)',
    }}
    onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-hover)';
                          e.currentTarget.style.padding = '24px 16px';
                          e.currentTarget.style.margin = '0 -16px'; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.padding = '24px 0';
                          e.currentTarget.style.margin = '0'; }}>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--faint)' }}>
      {essay.date}
    </div>
    <div>
      <div style={{ fontFamily: 'var(--font-sans)', fontSize: 11, fontWeight: 600,
                    letterSpacing: '0.14em', textTransform: 'uppercase',
                    color: essay.category === 'Opinion' ? 'var(--accent-mark)' : 'var(--muted)',
                    marginBottom: 8 }}>
        {essay.category}
      </div>
      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 500,
                   color: 'var(--ink)', margin: 0, marginBottom: 6,
                   letterSpacing: '-0.005em', lineHeight: 1.25 }}>
        {essay.title}
      </h3>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--muted)',
                   lineHeight: 1.55, margin: 0 }}>
        {essay.dek}
      </p>
    </div>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--faint)',
                  textAlign: 'right' }}>
      {essay.readTime}
    </div>
  </article>
);

// ---------- ArticleMeta ---------------------------------------------------

const ArticleMeta = ({ author, date, readTime, location }) => (
  <div style={{
    display: 'flex', gap: 16, flexWrap: 'wrap',
    paddingTop: 16, borderTop: '1px solid var(--rule)',
    fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--muted)',
  }}>
    <span>{author}</span><span>{date}</span><span>{readTime}</span>{location && <span>{location}</span>}
  </div>
);

// ---------- PullQuote -----------------------------------------------------

const PullQuote = ({ children, attribution }) => (
  <blockquote style={{
    margin: '32px 0', padding: '0 0 0 24px',
    borderLeft: '2px solid var(--ink)',
    fontFamily: 'var(--font-serif)', fontSize: 22,
    lineHeight: 1.35, color: 'var(--ink)',
  }}>
    <div>{children}</div>
    {attribution && (
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12,
                    color: 'var(--muted)', marginTop: 10 }}>
        — {attribution}
      </div>
    )}
  </blockquote>
);

// ---------- SubscribeBlock ------------------------------------------------

const SubscribeBlock = () => (
  <div style={{
    boxShadow: '0 2px 0 var(--rule), 0 0 0 1px var(--rule)',
    borderRadius: 2, padding: '28px 28px', background: 'var(--paper-plus)',
  }}>
    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 22, color: 'var(--ink)',
                  fontWeight: 500, marginBottom: 6 }}>
      訂閱 Slash 的通訊
    </div>
    <div style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--muted)',
                  marginBottom: 16, lineHeight: 1.55, maxWidth: 460 }}>
      每月一封。醫療 IT、資安治理、雲端架構、AI 應用。無追蹤、可一鍵退訂。
    </div>
    <form style={{ display: 'flex', gap: 8 }} onSubmit={(e) => e.preventDefault()}>
      <input
        placeholder="your@email.com"
        style={{ flex: 1, height: 40, padding: '0 12px',
                 fontFamily: 'var(--font-sans)', fontSize: 15,
                 background: 'var(--paper)', border: '1px solid var(--rule)',
                 borderRadius: 2, color: 'var(--ink)', outline: 'none' }}/>
      <button type="submit"
        style={{ height: 40, padding: '0 16px', background: 'var(--ink)',
                 color: 'var(--paper)', border: 0, borderRadius: 2,
                 fontFamily: 'var(--font-sans)', fontSize: 15, fontWeight: 500,
                 cursor: 'pointer' }}>
        訂閱
      </button>
    </form>
  </div>
);

// ---------- Export --------------------------------------------------------

Object.assign(window, { Masthead, Footer, EssayCard, ArticleMeta, PullQuote, SubscribeBlock });
