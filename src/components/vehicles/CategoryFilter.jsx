// components/vehicles/CategoryFilter.jsx
import React from 'react';
import { Grid, Car, Truck, Bike, Zap } from 'lucide-react';
import './CategoryFilter.css';

const iconMap = {
  grid: Grid,
  car: Car,
  truck: Truck,
  bike: Bike,
  zap: Zap,
};

const CategoryFilter = ({ categories, activeCategory, onChange }) => {
  return (
    <div className="category-filter">
      {categories.map((cat) => {
        const Icon = iconMap[cat.icon] || Grid;
        return (
          <button
            key={cat.id}
            className={`category-filter__btn ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => onChange(cat.id)}
          >
            <Icon size={16} />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
