import offersData from '../../data/offers.json';

const OffersBanner = () => {
  const activeOffers = offersData.filter((offer) => offer.active);
  const track = [...activeOffers, ...activeOffers];

  return (
    <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: '#121212', overflow: 'hidden' }}>
      <div style={{ display: 'flex', width: 'max-content', animation: 'marquee 25s linear infinite' }}>
        {track.map((offer, index) => (
          <p key={`${offer.id}-${index}`} style={{ margin: 0, padding: '0.8rem 1.5rem', color: 'var(--gold-light)', whiteSpace: 'nowrap' }}>
            {offer.title}: {offer.description}
          </p>
        ))}
      </div>
    </section>
  );
};

export default OffersBanner;
