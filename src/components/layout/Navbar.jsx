// components/layout/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, X, Car, LayoutDashboard } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './Navbar.css';

const Navbar = () => {
  const { user, unreadCount, markNotificationsRead } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/vehicles', label: 'Browse' },
    { to: '/dashboard', label: 'My Bookings' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <Car size={22} />
          <span>DriveEase</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar__link ${location.pathname === l.to ? 'navbar__link--active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          <button
            className="navbar__icon-btn"
            onClick={() => { navigate('/dashboard'); markNotificationsRead(); }}
            title="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="navbar__badge">{unreadCount}</span>}
          </button>

          <Link to="/dashboard" className="navbar__user">
            <img src={user.avatar} alt={user.name} className="navbar__avatar" />
            <span className="navbar__username">{user.name.split(' ')[0]}</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="navbar__menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`navbar__mobile-link ${location.pathname === l.to ? 'active' : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
