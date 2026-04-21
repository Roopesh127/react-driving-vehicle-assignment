// pages/VehicleDetailPage.jsx
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Star, MapPin, Fuel, Users, Zap, Calendar,
  Phone, MessageCircle, Shield, CheckCircle, AlertCircle
} from 'lucide-react';
import { useVehicle } from '../hooks/useVehicles';
import BookingModal from '../components/booking/BookingModal';
import CallbackModal from '../components/booking/CallbackModal';
import './VehicleDetailPage.css';

const VehicleDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { vehicle, loading, error } = useVehicle(id);

  const [showBooking, setShowBooking] = useState(false);
  const [showCallback, setShowCallback] = useState(false);

  if (loading) {
    return (
      <div className="loading-container" style={{ minHeight: '100vh' }}>
        <div className="spinner" />
        <span>Loading vehicle details…</span>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="vd-error">
        <AlertCircle size={40} />
        <h2>Vehicle Not Found</h2>
        <p>{error || `The vehicle you are looking for doesn't exist.`}</p>
        <button className="btn btn-primary" onClick={() => navigate('/vehicles')}>
          Browse Vehicles
        </button>
      </div>
    );
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi! I'm interested in renting your ${vehicle.name}. Could you please share availability details?`
    );
    window.open(`https://wa.me/${vehicle.owner.whatsapp}?text=${msg}`, '_blank');
  };

  return (
    <>
      <div className="vd-page">
        <div className="container">
          {/* Breadcrumb */}
          <nav className="vd-breadcrumb">
            <button className="btn btn-ghost" onClick={() => navigate(-1)}>
              <ArrowLeft size={16} /> Back
            </button>
            <span>/</span>
            <Link to="/vehicles">Vehicles</Link>
            <span>/</span>
            <span className="vd-breadcrumb__current">{vehicle.name}</span>
          </nav>

          <div className="vd-layout">
            {/* Left Column */}
            <div className="vd-main">
              {/* Hero Image */}
              <div className="vd-image">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/800x480?text=Vehicle'; }}
                />
                <div className="vd-image__badges">
                  <span className="badge badge-primary">{vehicle.category}</span>
                  <span className={`badge ${vehicle.available ? 'badge-success' : 'badge-danger'}`}>
                    {vehicle.available ? (
                      <><CheckCircle size={11} /> Available</>
                    ) : (
                      <><AlertCircle size={11} /> Unavailable</>
                    )}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="vd-info">
                <div className="vd-info__top">
                  <div>
                    <p className="vd-info__brand">{vehicle.brand} · {vehicle.year}</p>
                    <h1 className="vd-info__title">{vehicle.name}</h1>
                  </div>
                  <div className="vd-info__rating">
                    <Star size={15} fill="currentColor" />
                    <span>{vehicle.rating}</span>
                    <span className="vd-info__review-count">({vehicle.reviewCount} reviews)</span>
                  </div>
                </div>

                <p className="vd-info__location">
                  <MapPin size={14} /> {vehicle.location}
                </p>

                <p className="vd-info__description">{vehicle.description}</p>

                {/* Specs */}
                <div className="vd-specs">
                  <h3>Specifications</h3>
                  <div className="vd-specs__grid">
                    {[
                      { icon: Fuel, label: 'Fuel Type', value: vehicle.fuel },
                      { icon: Zap, label: 'Transmission', value: vehicle.transmission },
                      { icon: Users, label: 'Seating', value: `${vehicle.seats} Seats` },
                      { icon: Calendar, label: 'Model Year', value: vehicle.year },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="vd-spec-item">
                        <Icon size={16} />
                        <div>
                          <span className="vd-spec-item__label">{label}</span>
                          <span className="vd-spec-item__value">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Booking Card */}
            <div className="vd-sidebar">
              <div className="vd-booking-card">
                {/* Price */}
                <div className="vd-booking-card__price">
                  <span className="vd-booking-card__amount">₹{vehicle.price.toLocaleString()}</span>
                  <span className="vd-booking-card__unit">/{vehicle.priceUnit}</span>
                </div>

                {/* Owner */}
                <div className="vd-owner">
                  <img src={vehicle.owner.avatar} alt={vehicle.owner.name} className="vd-owner__avatar" />
                  <div className="vd-owner__info">
                    <span className="vd-owner__name">{vehicle.owner.name}</span>
                    <div className="stars" style={{ fontSize: '0.75rem' }}>
                      <Star size={11} fill="currentColor" />
                      <span style={{ color: 'var(--color-text-muted)' }}>{vehicle.owner.rating} owner rating</span>
                    </div>
                  </div>
                  <Shield size={16} style={{ color: 'var(--color-success)', marginLeft: 'auto' }} />
                </div>

                {/* Action Buttons */}
                <div className="vd-booking-card__actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={() => setShowBooking(true)}
                    disabled={!vehicle.available}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <Calendar size={17} />
                    {vehicle.available ? 'Request Booking' : 'Currently Unavailable'}
                  </button>

                  <button
                    className="btn btn-secondary btn-lg"
                    onClick={() => setShowCallback(true)}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <Phone size={17} />
                    Request Callback
                  </button>

                  <button
                    className="btn btn-whatsapp btn-lg"
                    onClick={handleWhatsApp}
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    <MessageCircle size={17} />
                    WhatsApp Owner
                  </button>
                </div>

                <p className="vd-booking-card__note">
                  <Shield size={12} /> Secure booking — no payment required upfront
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showBooking && (
        <BookingModal vehicle={vehicle} onClose={() => setShowBooking(false)} />
      )}
      {showCallback && (
        <CallbackModal vehicle={vehicle} onClose={() => setShowCallback(false)} />
      )}
    </>
  );
};

export default VehicleDetailPage;
