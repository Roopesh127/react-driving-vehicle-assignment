// utils/helpers.js

/**
 * Format a date object to Indian locale string
 */
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/**
 * Format price in Indian Rupees
 */
export const formatPrice = (amount) =>
  `₹${Number(amount).toLocaleString('en-IN')}`;

/**
 * Truncate text to given length
 */
export const truncate = (str, maxLength = 80) =>
  str.length > maxLength ? `${str.slice(0, maxLength)}…` : str;

/**
 * Generate WhatsApp URL for a vehicle inquiry
 */
export const getWhatsAppUrl = (whatsappNumber, vehicleName) => {
  const msg = encodeURIComponent(
    `Hi! I'm interested in renting your ${vehicleName}. Could you please share the availability?`
  );
  return `https://wa.me/${whatsappNumber}?text=${msg}`;
};

/**
 * Debounce utility
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Generate star array for a rating value
 */
export const getStars = (rating, max = 5) =>
  Array.from({ length: max }, (_, i) => i + 1 <= Math.round(rating));
