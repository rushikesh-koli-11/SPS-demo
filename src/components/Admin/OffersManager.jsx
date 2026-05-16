import { useState } from 'react';

const OffersManager = ({ offers, setOffers }) => {
  const [form, setForm] = useState({ title: '', description: '' });

  const addOffer = (event) => {
    event.preventDefault();
    if (!form.title || !form.description) return;
    setOffers((list) => [{ id: `offer-${Date.now()}`, ...form, active: true }, ...list]);
    setForm({ title: '', description: '' });
  };

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Offers Manager</h3>
      <form className='card grid' onSubmit={addOffer}>
        <input className='input' placeholder='Offer title' value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
        <textarea className='textarea' rows={3} placeholder='Offer description' value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} />
        <button className='btn btn-solid' type='submit'>
          Add Offer
        </button>
      </form>

      <div className='grid'>
        {offers.map((offer) => (
          <article className='card' key={offer.id}>
            <h4 style={{ marginTop: 0 }}>{offer.title}</h4>
            <p style={{ color: 'var(--muted)' }}>{offer.description}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className='btn' type='button' onClick={() => setOffers((list) => list.map((item) => (item.id === offer.id ? { ...item, active: !item.active } : item)))}>
                {offer.active ? 'Deactivate' : 'Activate'}
              </button>
              <button className='btn' type='button' onClick={() => setOffers((list) => list.filter((item) => item.id !== offer.id))}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default OffersManager;
