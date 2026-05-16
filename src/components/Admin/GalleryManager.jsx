import { useState } from 'react';

const GalleryManager = ({ gallery, setGallery }) => {
  const [form, setForm] = useState({ title: '', category: '', image: '', album: '' });

  const addItem = (event) => {
    event.preventDefault();
    if (!form.title || !form.category || !form.image || !form.album) return;
    setGallery((list) => [{ id: `gal-${Date.now()}`, ...form }, ...list]);
    setForm({ title: '', category: '', image: '', album: '' });
  };

  const remove = (id) => setGallery((list) => list.filter((item) => item.id !== id));

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Gallery Manager</h3>
      <form className='card grid' onSubmit={addItem}>
        <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          <input className='input' placeholder='Title' value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
          <input className='input' placeholder='Category' value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))} />
          <input className='input' placeholder='Album' value={form.album} onChange={(e) => setForm((p) => ({ ...p, album: e.target.value }))} />
          <input className='input' placeholder='Image URL' value={form.image} onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))} />
        </div>
        <button className='btn btn-solid' type='submit'>
          Add Gallery Item
        </button>
      </form>

      <div className='grid' style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))' }}>
        {gallery.map((item) => (
          <article className='card' key={item.id}>
            <img src={item.image} alt={item.title} style={{ aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 10 }} />
            <p style={{ marginBottom: '0.35rem' }}>{item.title}</p>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: 12 }}>{item.category}</p>
            <button className='btn' type='button' style={{ marginTop: '0.6rem' }} onClick={() => remove(item.id)}>
              Remove
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default GalleryManager;
