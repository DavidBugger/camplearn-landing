'use client';
import { useState } from 'react';

export default function NewsletterBar() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <div style={{ background: 'var(--ochre)', padding: '4rem 0' }}>
      <div className="section-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '3rem', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: '0.5rem' }}>Stay informed</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            Field updates, research & impact reports<br />
            <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.75)' }}>straight to your inbox.</em>
          </h3>
        </div>

        {submitted ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.18)', borderRadius: 14, padding: '1rem 2rem' }}>
            <span style={{ fontSize: '1.4rem' }}>✓</span>
            <span style={{ color: 'white', fontWeight: 600, fontSize: '0.95rem' }}>You're on the list. Thank you.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              type="email"
              placeholder="your@organisation.org"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{ padding: '0.9rem 1.5rem', borderRadius: 12, border: 'none', background: 'rgba(255,255,255,0.18)', color: 'white', fontSize: '0.9rem', fontFamily: 'var(--font-body)', outline: 'none', minWidth: 260, backdropFilter: 'blur(8px)' }}
            />
            <button type="submit" style={{ padding: '0.9rem 2rem', borderRadius: 12, background: 'var(--earth)', color: 'var(--sand)', fontWeight: 700, fontSize: '0.9rem', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--deep)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--earth)'; e.currentTarget.style.transform = 'none'; }}>
              Subscribe →
            </button>
          </form>
        )}
      </div>

      <style>{`
        input::placeholder { color: rgba(255,255,255,0.55); }
        input:focus { background: rgba(255,255,255,0.25) !important; }
      `}</style>
    </div>
  );
}
