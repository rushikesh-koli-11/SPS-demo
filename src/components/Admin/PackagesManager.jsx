import { useState } from 'react';
import { formatINR } from '../../utils/helpers';

const PackagesManager = ({ packagesList, setPackagesList }) => {
  const [form, setForm] = useState({ name: '', price: '', duration: '', deliverables: '' });

  const add = (event) => {
    event.preventDefault();
    if (!form.name || !form.price || !form.duration) return;
    const payload = {
      id: `pkg-${Date.now()}`,
      name: form.name,
      price: Number(form.price),
      duration: form.duration,
      deliverables: form.deliverables
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      featured: false,
    };
    setPackagesList((list) => [payload, ...list]);
    setForm({ name: '', price: '', duration: '', deliverables: '' });
  };

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Packages Manager</h3>
      <form className='card grid' onSubmit={add}>
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <input className='input' placeholder='Package Name' value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
          <input className='input' type='number' placeholder='Price' value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))} />
          <input className='input' placeholder='Duration' value={form.duration} onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))} />
          <input className='input' placeholder='Deliverables comma separated' value={form.deliverables} onChange={(e) => setForm((p) => ({ ...p, deliverables: e.target.value }))} />
        </div>
        <button className='btn btn-solid' type='submit'>
          Add Package
        </button>
      </form>

      <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
        {packagesList.map((item) => (
          <article className='card' key={item.id}>
            <h4 style={{ marginTop: 0 }}>{item.name}</h4>
            <p style={{ margin: '0.2rem 0', color: 'var(--gold-light)' }}>{formatINR(item.price)}</p>
            <p style={{ margin: '0.2rem 0', color: 'var(--muted)' }}>{item.duration}</p>
            <button className='btn' type='button' onClick={() => setPackagesList((list) => list.filter((value) => value.id !== item.id))}>
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PackagesManager;
