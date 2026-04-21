// components/booking/BookingModal.jsx
import React, { useState } from 'react';
import { X, Calendar, CheckCircle, Loader } from 'lucide-react';
import { createBooking, sendBookingNotification } from '../../services/api';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';
import './BookingModal.css';

const BookingModal = ({ vehicle, onClose }) => {
  const { user, addBooking } = useApp();
  const [selectedDate, setSelectedDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Generate next 30 days
  const dates = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });

  const formatDate = (date) =>
    date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  const formatDay = (date) =>
    date.toLocaleDateString('en-IN', { weekday: 'short' });

  const isSameDay = (a, b) =>
    a && b && a.toDateString() === b.toDateString();

  const handleBook = async () => {
    if (!selectedDate) {
      toast.error('Please select a date first');
      return;
    }
    setLoading(true);
    try {
      const booking = await createBooking({
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        ownerId: vehicle.owner.id,
        ownerName: vehicle.owner.name,
        date: formatDate(selectedDate),
        userPhone: user.phone,
        userName: user.name,
      });

      await sendBookingNotification({
        ownerPhone: vehicle.owner.phone,
        ownerName: vehicle.owner.name,
        vehicleName: vehicle.name,
        date: formatDate(selectedDate),
        userPhone: user.phone,
      });

      addBooking({ ...booking, vehicleImage: vehicle.image, vehicleCategory: vehicle.category });
      setConfirmed(true);
    } catch (err) {
      toast.error('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && !confirmed && onClose()}>
      <div className="booking-modal fade-in-up">
        {confirmed ? (
          // ─── Confirmation View ───
          <div className="booking-modal__confirmed">
            <div className="booking-modal__check">
              <CheckCircle size={48} />
            </div>
            <h2>Booking Confirmed!</h2>
            <p>
              Your <strong>{vehicle.name}</strong> is booked for{' '}
              <strong>{formatDate(selectedDate)}</strong>.
            </p>
            <p className="booking-modal__sub">
              A notification has been sent to {vehicle.owner.name}. You'll be contacted shortly.
            </p>
            <div className="booking-modal__confirmed-actions">
              <button className="btn btn-primary btn-lg" onClick={onClose}>
                Back to Vehicle
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="booking-modal__header">
              <div>
                <h2>Select a Date</h2>
                <p>{vehicle.name} · ₹{vehicle.price.toLocaleString()}/{vehicle.priceUnit}</p>
              </div>
              <button className="booking-modal__close" onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="booking-modal__calendar">
              <div className="booking-modal__month">
                <Calendar size={16} />
                <span>
                  {new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' })} – Next 30 days
                </span>
              </div>
              <div className="booking-modal__dates">
                {dates.map((date) => (
                  <button
                    key={date.toISOString()}
                    className={`booking-modal__date-btn ${isSameDay(date, selectedDate) ? 'selected' : ''}`}
                    onClick={() => setSelectedDate(date)}
                  >
                    <span className="booking-modal__date-day">{formatDay(date)}</span>
                    <span className="booking-modal__date-num">{date.getDate()}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Summary */}
            {selectedDate && (
              <div className="booking-modal__summary">
                <span>📅 {formatDate(selectedDate)}</span>
                <span>Total: ₹{vehicle.price.toLocaleString()}</span>
              </div>
            )}

            {/* Action */}
            <div className="booking-modal__footer">
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleBook}
                disabled={!selectedDate || loading}
              >
                {loading ? <><Loader size={16} className="spin" /> Confirming...</> : 'Confirm Booking'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
