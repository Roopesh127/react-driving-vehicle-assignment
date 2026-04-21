// components/vehicles/VehicleCard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, MapPin, Fuel, Users, Zap } from 'lucide-react';
import './VehicleCard.css';

const VehicleCard = ({ vehicle }) => {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/vehicles/${vehicle.id}`);

  return (
    <div className="vehicle-card card" onClick={handleClick} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}>
      {/* Image */}
      <div className="vehicle-card__image-wrap">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="vehicle-card__image"
          loading="lazy"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x240?text=Vehicle'; }}
        />
        <div className="vehicle-card__category-badge">
          {vehicle.category}
        </div>
        {!vehicle.available && (
          <div className="vehicle-card__unavailable-overlay">
            <span>Unavailable</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="vehicle-card__content">
        <div className="vehicle-card__top">
          <div>
            <p className="vehicle-card__brand">{vehicle.brand}</p>
            <h3 className="vehicle-card__name">{vehicle.name}</h3>
          </div>
          <div className="vehicle-card__rating">
            <Star size={13} fill="currentColor" />
            <span>{vehicle.rating}</span>
          </div>
        </div>

        <div className="vehicle-card__meta">
          <span><Fuel size={13} /> {vehicle.fuel}</span>
          <span><Users size={13} /> {vehicle.seats} seats</span>
          <span><Zap size={13} /> {vehicle.transmission}</span>
        </div>

        <div className="vehicle-card__location">
          <MapPin size={13} />
          <span>{vehicle.location}</span>
        </div>

        <div className="vehicle-card__footer">
          <div className="vehicle-card__price">
            <span className="vehicle-card__price-amount">₹{vehicle.price.toLocaleString()}</span>
            <span className="vehicle-card__price-unit">/{vehicle.priceUnit}</span>
          </div>
          <button className={`btn btn-primary ${!vehicle.available ? 'btn--disabled' : ''}`}
            onClick={(e) => { e.stopPropagation(); handleClick(); }}
            disabled={!vehicle.available}>
            {vehicle.available ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
