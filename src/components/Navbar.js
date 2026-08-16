import React from 'react';
import './Navbar.css';

function Navbar() {
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <header className="navbar">
      <a className="navbar-brand" href="#home">G Parasuraman</a>
      <nav className="navbar-links" aria-label="Portfolio navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
