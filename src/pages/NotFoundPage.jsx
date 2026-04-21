// pages/NotFoundPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Car } from 'lucide-react';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: '1rem',
      textAlign: 'center', padding: '2rem',
      paddingTop: 'calc(var(--header-height) + 2rem)'
    }}>
      <Car size={50} style={{ color: 'var(--color-primary)', opacity: 0.5 }} />
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '5rem', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--color-text-muted)', maxWidth: 340 }}>
        Looks like you took a wrong turn. The page you're looking for doesn't exist.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          <Home size={16} /> Go Home
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('/vehicles')}>
          Browse Vehicles
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
