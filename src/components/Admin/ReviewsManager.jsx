import { useState } from 'react';

const ReviewsManager = ({ reviews, setReviews }) => {
  const [form, setForm] = useState({ name: '', message: '', rating: 5 });

  const addReview = (event) => {
    event.preventDefault();
    if (!form.name || !form.message) return;
    setReviews((list) => [{ id: `r-${Date.now()}`, ...form, visible: true }, ...list]);
    setForm({ name: '', message: '', rating: 5 });
  };

  return (
    <section className='grid'>
      <h3 style={{ margin: 0 }}>Reviews Manager</h3>
      <form className='card grid' onSubmit={addReview}>
        <input className='input' placeholder='Reviewer Name' value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
        <textarea className='textarea' rows={3} placeholder='Review message' value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} />
        <button className='btn btn-solid' type='submit'>
          Add Review
        </button>
      </form>

      <div className='grid'>
        {reviews.map((item) => (
          <article className='card' key={item.id}>
            <h4 style={{ margin: 0 }}>{item.name}</h4>
            <p style={{ color: 'var(--muted)' }}>{item.message}</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                className='btn'
                type='button'
                onClick={() => setReviews((list) => list.map((review) => (review.id === item.id ? { ...review, visible: !review.visible } : review)))}
              >
                {item.visible ? 'Hide' : 'Show'}
              </button>
              <button className='btn' type='button' onClick={() => setReviews((list) => list.filter((review) => review.id !== item.id))}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ReviewsManager;
