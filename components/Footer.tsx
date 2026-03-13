const cols = [
  { title: 'Platform', links: ['Features', 'Curriculum Library', 'Teacher Tools', 'Security & Privacy', 'Open Source'] },
  { title: 'Organization', links: ['Our Mission', 'Impact Reports', 'Press & Media', 'Careers', 'Contact'] },
  { title: 'Resources', links: ['Field Guide', 'Research Papers', 'Blog', 'Developer API', 'Help Centre'] },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--deep)', padding: 'clamp(3rem, 5vw, 5rem) clamp(1.5rem, 6vw, 6rem) clamp(2rem, 3vw, 3rem)', color: 'rgba(245,236,215,0.45)' }}>
      <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '4rem', marginBottom: '4rem', paddingBottom: '4rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>

        {/* Brand col */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <div style={{ width: 34, height: 34, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', fontSize: 13, fontFamily: 'var(--font-display)', fontWeight: 900 }}>▲</div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.25rem', color: 'var(--sand)', letterSpacing: '-0.02em' }}>
              Camp<span style={{ color: 'var(--ochre)' }}>Learn</span>
            </span>
          </div>
          <p style={{ fontSize: '0.875rem', lineHeight: 1.75, color: 'rgba(245,236,215,0.35)', marginBottom: '1.75rem' }}>
            An offline-first digital learning platform designed to bring high-quality education to the world's displaced and underserved communities.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
              <a key={s} href="#" style={{ color: 'rgba(245,236,215,0.35)', textDecoration: 'none', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.35)')}>
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Link cols */}
        {cols.map(col => (
          <div key={col.title}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.63rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>{col.title}</div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {col.links.map(link => (
                <li key={link}>
                  <a href="#" style={{ textDecoration: 'none', fontSize: '0.875rem', color: 'rgba(245,236,215,0.4)', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.4)')}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}>© 2025 CampLearn. All rights reserved.</span>
          <a href="#" style={{ fontSize: '0.78rem', color: 'rgba(245,236,215,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.3)')}>Privacy Policy</a>
          <a href="#" style={{ fontSize: '0.78rem', color: 'rgba(245,236,215,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.3)')}>Terms of Use</a>
        </div>
        <span style={{ fontSize: '0.78rem', fontStyle: 'italic', color: 'rgba(245,236,215,0.25)' }}>Education is a right, not a privilege.</span>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2.5rem !important; }
        }
        @media (max-width: 540px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </footer>
  );
}
