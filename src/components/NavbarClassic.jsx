import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ui } from '../lib/theme';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: "الرئيسية", path: "/" },
  { name: "المسيرة الفنية", path: "/legacy" },
  { name: "الأرشيف الغنائي", path: "/discography" },
  { name: "معرض الصور", path: "/gallery" },
  { name: "الرحلات الخارجية", path: "/tours" },
  { name: "تواصل", path: "/contact" },
];

const NavbarClassic = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeLinkStyle = {
    color: 'var(--accent-1)',
    textShadow: '0 0 10px var(--accent-1)',
    fontWeight: 'bold',
  };

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-[var(--border)]">
      <div className={`${ui.container} flex items-center justify-between h-20 px-4 sm:px-6`}>
        <Link to="/" className="flex items-center gap-3">
          <img src="https://images.pexels.com/photos/595699/pexels-photo-595699.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="Gramophone Icon" className="h-10 w-10 filter grayscale brightness-200 invert" />
          <h1 className="text-2xl font-cairo font-bold text-[var(--accent-3)] tracking-wider">كوكب الشرق</h1>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              style={({ isActive }) => isActive ? activeLinkStyle : {}}
              className="text-lg font-medium text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors duration-300 font-cairo"
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-[var(--accent-3)]">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[var(--surface)] shadow-lg">
          <nav className="flex flex-col items-center p-6 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={({ isActive }) => isActive ? activeLinkStyle : {}}
                className="text-xl font-cairo text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors w-full text-center py-2"
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default NavbarClassic;
