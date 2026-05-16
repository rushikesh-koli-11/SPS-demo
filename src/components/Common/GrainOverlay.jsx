const GrainOverlay = () => (
  <div
    aria-hidden='true'
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      opacity: 0.16,
      backgroundImage:
        'radial-gradient(circle, rgba(255,255,255,0.09) 0.5px, transparent 0.6px)',
      backgroundSize: '3px 3px',
      mixBlendMode: 'soft-light',
    }}
  />
);

export default GrainOverlay;
