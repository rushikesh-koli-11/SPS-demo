const SectionHeader = ({ title, subtitle, align = 'left' }) => (
  <div style={{ textAlign: align }}>
    <h2 className='section-title'>{title}</h2>
    {subtitle ? <p className='section-subtitle'>{subtitle}</p> : null}
  </div>
);

export default SectionHeader;
