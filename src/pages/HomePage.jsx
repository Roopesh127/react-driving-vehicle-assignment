// pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Shield, Clock, ThumbsUp, Star } from 'lucide-react';
import VehicleCard from '../components/vehicles/VehicleCard';
import CategoryFilter from '../components/vehicles/CategoryFilter';
import { useFeaturedVehicles, useCategories } from '../hooks/useVehicles';
import { fetchTestimonials } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { vehicles: featured, loading } = useFeaturedVehicles();
  const { categories } = useCategories();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchTestimonials().then(setTestimonials).catch(() => {});
  }, []);

  const filteredVehicles = featured.filter((v) => {
    const matchCat = activeCategory === 'all' || v.category === activeCategory;
    const matchSearch =
      !search ||
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="home-page">
      {/* ─── Hero ─── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <div className="badge badge-primary hero__badge">
            🚗 Available in Jabalpur, MP
          </div>
          <h1 className="hero__title">
            Rent Any Vehicle<br />
            <span>On Your Terms</span>
          </h1>
          <p className="hero__desc">
            Browse hundreds of verified vehicles — bikes, cars, SUVs & scooters.
            Instant booking, zero hassle.
          </p>
          <div className="hero__search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by vehicle name or brand…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-primary" onClick={() => navigate('/vehicles')}>
              Explore All
            </button>
          </div>
          <div className="hero__stats">
            {[['200+', 'Vehicles'], ['1.2k+', 'Happy Renters'], ['4.8★', 'Avg Rating']].map(([val, label]) => (
              <div key={label} className="hero__stat">
                <span className="hero__stat-val">{val}</span>
                <span className="hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Vehicles ─── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Vehicles</h2>
          <p className="section-subtitle">Hand-picked top-rated rides available now</p>

          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onChange={setActiveCategory}
          />

          {loading ? (
            <div className="loading-container">
              <div className="spinner" />
              <span>Loading vehicles…</span>
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="home-page__empty">
              <p>No vehicles found. Try a different category or search term.</p>
              <button className="btn btn-ghost" onClick={() => { setSearch(''); setActiveCategory('all'); }}>
                Reset filters
              </button>
            </div>
          ) : (
            <div className="vehicles-grid">
              {filteredVehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          )}

          <div className="home-page__browse-cta">
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/vehicles')}>
              Browse All Vehicles <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* ─── Why Us ─── */}
      <section className="section home-page__why">
        <div className="container">
          <h2 className="section-title">Why DriveEase?</h2>
          <p className="section-subtitle">Everything you need for a smooth rental experience</p>
          <div className="home-page__features">
            {[
              { icon: Shield, title: 'Verified Owners', desc: 'Every vehicle owner is ID-verified and rated by real renters.' },
              { icon: Clock, title: 'Instant Booking', desc: 'Select a date, confirm, and get a WhatsApp notification in seconds.' },
              { icon: ThumbsUp, title: 'No Hidden Charges', desc: 'Transparent pricing. What you see is exactly what you pay.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="home-page__feature-card">
                <div className="home-page__feature-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">What Renters Say</h2>
            <p className="section-subtitle">Real stories from real customers</p>
            <div className="home-page__testimonials">
              {testimonials.map((t) => (
                <div key={t.id} className="home-page__testimonial card">
                  <div className="stars">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p>"{t.text}"</p>
                  <div className="home-page__testimonial-user">
                    <img src={t.avatar} alt={t.name} />
                    <span>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
