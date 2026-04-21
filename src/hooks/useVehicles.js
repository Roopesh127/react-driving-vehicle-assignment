// hooks/useVehicles.js
import { useState, useEffect, useCallback } from 'react';
import { fetchVehicles, fetchVehicleById, fetchCategories, fetchFeaturedVehicles } from '../services/api';

export const useVehicles = (categoryFilter = 'all') => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchVehicles()
      .then((data) => {
        const filtered = categoryFilter === 'all'
          ? data
          : data.filter((v) => v.category === categoryFilter);
        setVehicles(filtered);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [categoryFilter]);

  return { vehicles, loading, error };
};

export const useVehicle = (id) => {
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchVehicleById(id)
      .then((data) => {
        setVehicle(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { vehicle, loading, error };
};

export const useFeaturedVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedVehicles()
      .then((data) => { setVehicles(data); setError(null); })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { vehicles, loading, error };
};

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading };
};
