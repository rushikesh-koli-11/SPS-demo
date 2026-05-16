const AdminAuthCard = ({ children, title, subtitle }) => (
  <section style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '5rem 1rem', background: 'radial-gradient(circle at top,#211a0d,#090909 50%)' }}>
    <article className='card' style={{ width: 'min(440px,100%)' }}>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', letterSpacing: 1 }}>{title}</h1>
      <p style={{ color: 'var(--muted)' }}>{subtitle}</p>
      {children}
    </article>
  </section>
);

export default AdminAuthCard;
