// services/api.js
// Mock API using local data.json + JSONPlaceholder for simulated server calls

const BASE_URL = '/data.json';
const PLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com';

// Simulate network delay for realistic feel
const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

// ─── Vehicles ───────────────────────────────────────────────────────────────

export const fetchVehicles = async () => {
  await delay();
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch vehicles');
  const data = await res.json();
  return data.vehicles;
};

export const fetchVehicleById = async (id) => {
  await delay();
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch vehicle');
  const data = await res.json();
  const vehicle = data.vehicles.find((v) => v.id === parseInt(id));
  if (!vehicle) throw new Error('Vehicle not found');
  return vehicle;
};

export const fetchCategories = async () => {
  await delay(200);
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch categories');
  const data = await res.json();
  return data.categories;
};

export const fetchFeaturedVehicles = async () => {
  await delay();
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch featured vehicles');
  const data = await res.json();
  return data.vehicles.filter((v) => v.featured);
};

export const fetchTestimonials = async () => {
  await delay(200);
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error('Failed to fetch testimonials');
  const data = await res.json();
  return data.testimonials;
};

// ─── Bookings (simulated via JSONPlaceholder POST) ───────────────────────────

export const createBooking = async ({ vehicleId, vehicleName, ownerId, ownerName, date, userPhone, userName }) => {
  await delay(600);
  // Simulate sending booking to server
  const res = await fetch(`${PLACEHOLDER_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Booking: ${vehicleName}`,
      body: `User ${userName} booked ${vehicleName} on ${date}. Contact: ${userPhone}`,
      userId: ownerId,
    }),
  });
  if (!res.ok) throw new Error('Booking failed');
  const result = await res.json();
  return {
    bookingId: result.id,
    vehicleId,
    vehicleName,
    ownerId,
    ownerName,
    date,
    userPhone,
    userName,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };
};

// ─── Callback Request ────────────────────────────────────────────────────────

export const requestCallback = async ({ vehicleId, ownerPhone, userPhone, userName }) => {
  await delay(500);
  // Simulate sending callback notification to owner
  const res = await fetch(`${PLACEHOLDER_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Callback Request',
      body: `${userName} (${userPhone}) wants a callback about vehicle #${vehicleId}`,
      userId: 1,
    }),
  });
  if (!res.ok) throw new Error('Callback request failed');
  return { success: true, message: 'Callback request sent to owner' };
};

// ─── Notifications ────────────────────────────────────────────────────────────

export const sendBookingNotification = async ({ ownerPhone, ownerName, vehicleName, date, userPhone }) => {
  await delay(300);
  // Simulate notification to owner via JSONPlaceholder
  await fetch(`${PLACEHOLDER_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `New Booking Alert: ${vehicleName}`,
      body: `Owner ${ownerName}, your vehicle ${vehicleName} has been booked for ${date}. Customer: ${userPhone}`,
      userId: 1,
    }),
  });
  return { success: true };
};
