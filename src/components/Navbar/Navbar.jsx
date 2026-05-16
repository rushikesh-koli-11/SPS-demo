import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaXmark } from 'react-icons/fa6';
import { STUDIO } from '../../utils/constants';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', hash: '#services' },
  { label: 'Gallery', hash: '#gallery' },
  { label: 'Packages', hash: '#packages' },
  { label: 'Contact', hash: '#contact' },
  { label: 'Admin', href: '/admin' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const jump = (hash) => {
    if (location.pathname !== '/') return;
    const section = document.querySelector(hash);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const itemStyles = ({ isActive }) => ({
    color: isActive ? 'var(--gold-light)' : 'var(--white)',
    fontWeight: 500,
  });

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        backdropFilter: 'blur(10px)',
        background: 'rgba(8,8,8,0.7)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className='container' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 0' }}>
        <Link to='/' style={{ fontFamily: 'var(--font-display)', letterSpacing: 1.2, fontSize: '1.6rem' }}>
          {STUDIO.name}
        </Link>

        <nav className='desktop-only' style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {navItems.map((item) =>
            item.href ? (
              <NavLink key={item.label} to={item.href} style={itemStyles}>
                {item.label}
              </NavLink>
            ) : (
              <button key={item.label} type='button' onClick={() => jump(item.hash)} style={{ background: 'none', border: 'none', color: 'var(--white)', cursor: 'pointer' }}>
                {item.label}
              </button>
            )
          )}
        </nav>

        <button className='mobile-only btn' type='button' onClick={() => setOpen((value) => !value)} aria-label='Menu'>
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {open ? (
        <div className='mobile-only' style={{ borderTop: '1px solid var(--border)', padding: '0.8rem 1rem', display: 'grid', gap: '0.6rem', background: 'rgba(8,8,8,0.96)' }}>
          {navItems.map((item) =>
            item.href ? (
              <NavLink key={item.label} to={item.href} style={{ color: 'var(--white)' }} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ) : (
              <button key={item.label} type='button' onClick={() => jump(item.hash)} style={{ background: 'none', border: 'none', textAlign: 'left', color: 'var(--white)' }}>
                {item.label}
              </button>
            )
          )}
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
