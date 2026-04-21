// pages/VehiclesPage.jsx
import React, { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import VehicleCard from '../components/vehicles/VehicleCard';
import CategoryFilter from '../components/vehicles/CategoryFilter';
import { useVehicles, useCategories } from '../hooks/useVehicles';
import './VehiclesPage.css';

const VehiclesPage = () => {
  const { categories } = useCategories();
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const { vehicles, loading, error } = useVehicles(activeCategory);

  const filtered = vehicles
    .filter((v) => {
      const matchSearch =
        !search ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.brand.toLowerCase().includes(search.toLowerCase());
      const matchAvail = !showAvailableOnly || v.available;
      return matchSearch && matchAvail;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setSortBy('default');
    setShowAvailableOnly(false);
  };

  const hasFilters = search || activeCategory !== 'all' || sortBy !== 'default' || showAvailableOnly;

  return (
    <div className="vehicles-page">
      <div className="container">
        {/* Header */}
        <div className="vehicles-page__header">
          <div>
            <h1 className="section-title">Browse Vehicles</h1>
            <p className="section-subtitle">
              {loading ? 'Loading…' : `${filtered.length} vehicle${filtered.length !== 1 ? 's' : ''} found`}
            </p>
          </div>
        </div>

        {/* Search + Sort Bar */}
        <div className="vehicles-page__toolbar">
          <div className="vehicles-page__search">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search name or brand…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} className="vehicles-page__clear-input">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="vehicles-page__controls">
            <label className="vehicles-page__toggle">
              <input
                type="checkbox"
                checked={showAvailableOnly}
                onChange={(e) => setShowAvailableOnly(e.target.checked)}
              />
              <span>Available only</span>
            </label>

            <div className="vehicles-page__sort">
              <SlidersHorizontal size={15} />
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {hasFilters && (
              <button className="btn btn-ghost" onClick={clearFilters} title="Clear all filters">
                <X size={14} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        {/* Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner" />
            <span>Loading vehicles…</span>
          </div>
        ) : error ? (
          <div className="vehicles-page__error">
            <p>⚠️ {error}</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="vehicles-page__empty">
            <p>No vehicles match your filters.</p>
            <button className="btn btn-ghost" onClick={clearFilters}>Reset Filters</button>
          </div>
        ) : (
          <div className="vehicles-grid">
            {filtered.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VehiclesPage;
