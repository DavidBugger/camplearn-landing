export default function TrustBar() {
  const logos = ['UNHCR', 'UNICEF', 'IRC', 'Save the Children', 'World Vision', 'NRC'];
  return (
    <div style={{ background: 'var(--earth)', padding: '1.5rem 6rem', display: 'flex', alignItems: 'center', gap: '4rem', overflow: 'hidden' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'rgba(245,236,215,0.4)', letterSpacing: '0.12em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        Trusted by
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '3.5rem', flex: 1 }}>
        {logos.map(logo => (
          <span key={logo} style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'rgba(245,236,215,0.3)', whiteSpace: 'nowrap', letterSpacing: '-0.02em', cursor: 'default', transition: 'color 0.3s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.7)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(245,236,215,0.3)')}>
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}
