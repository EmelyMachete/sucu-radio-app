import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

const links = [
  ['/', 'Home'],
  ['/listen', 'Listen Live'],
  ['/shows', 'Weekly Shows'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-shell">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <img src={logo} alt="SUCU Radio SA" />
      </NavLink>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}
