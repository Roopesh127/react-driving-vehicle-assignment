// components/layout/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <Car size={20} />
            <span>DriveEase</span>
          </Link>
          <p>Your trusted vehicle rental platform in Jabalpur. Book your ride in minutes.</p>
        </div>
        <div className="footer__col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/vehicles">Browse Vehicles</Link>
          <Link to="/dashboard">My Bookings</Link>
        </div>
        <div className="footer__col">
          <h4>Contact</h4>
          <span><MapPin size={14} /> Jabalpur, MP</span>
          <span><Phone size={14} /> +91 98765 43210</span>
          <span><Mail size={14} /> hello@driveease.in</span>
        </div>
      </div>
      <div className="footer__bottom">
        <p>© 2026 DriveEase. Built & Developed by Roopesh with React.js</p>
      </div>
    </div>
  </footer>
);

export default Footer;
