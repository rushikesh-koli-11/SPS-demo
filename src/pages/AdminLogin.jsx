import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { STORAGE_KEYS } from '../utils/constants';
import AdminAuthCard from '../components/Admin/AdminAuthCard';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });

  const submit = (event) => {
    event.preventDefault();
    if (form.username === 'admin' && form.password === 'studio@2025') {
      sessionStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify({ username: 'admin' }));
      navigate('/admin/dashboard');
      return;
    }
    toast.error('Invalid admin credentials');
  };

  return (
    <AdminAuthCard title='Admin Login' subtitle='Authorized access for studio operations management.'>
      <form className='grid' onSubmit={submit}>
        <input className='input' placeholder='Username' value={form.username} onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))} />
        <input className='input' type='password' placeholder='Password' value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} />
        <button className='btn btn-solid' type='submit'>
          Login
        </button>
      </form>
      <small style={{ color: 'var(--muted)' }}>Demo credentials are configured as specified for this project.</small>
    </AdminAuthCard>
  );
};

export default AdminLogin;
