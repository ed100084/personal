/* globals React */
const { useState, useEffect, createContext, useContext } = React;

// ---------- Primitives ------------------------------------------------------

const Eyebrow = ({ children, mark = false, className = '' }) => (
  <div className={`eyebrow ${mark ? 'eyebrow--mark' : ''} ${className}`}>{children}</div>
);

const Button = ({ variant = 'primary', children, onClick, as = 'button', href, ...rest }) => {
  const cls = `btn btn--${variant}`;
  if (as === 'a') return <a className={cls} href={href} onClick={onClick} {...rest}>{children}</a>;
  return <button className={cls} onClick={onClick} {...rest}>{children}</button>;
};

const Input = ({ ...rest }) => <input className="input" {...rest} />;

const Divider = ({ emph = false }) => (
  <hr style={{ borderTop: `${emph ? 2 : 1}px solid var(${emph ? '--ink' : '--rule'})`, margin: '32px 0' }} />
);

const SectionBreak = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '48px 0',
                fontFamily: 'var(--font-serif)', color: 'var(--faint)', fontSize: 20 }}>
    <div style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
    <span>§</span>
    <div style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
  </div>
);

// ---------- TagChip ---------------------------------------------------------

const TagChip = ({ children, selected = false, onClick }) => (
  <span
    onClick={onClick}
    style={{
      display: 'inline-flex', alignItems: 'center', height: 24, padding: '0 10px',
      fontFamily: 'var(--font-mono)', fontSize: 11,
      color: selected ? 'var(--paper)' : 'var(--muted)',
      background: selected ? 'var(--ink)' : 'transparent',
      border: `1px solid ${selected ? 'var(--ink)' : 'var(--rule)'}`,
      borderRadius: 2, cursor: onClick ? 'pointer' : 'default',
      transition: 'all 120ms var(--ease)',
    }}>{children}</span>
);

// ---------- Export to window ------------------------------------------------

Object.assign(window, { Eyebrow, Button, Input, Divider, SectionBreak, TagChip });
