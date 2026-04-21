// components/booking/CallbackModal.jsx
import React, { useState } from 'react';
import { X, Phone, Loader, CheckCircle } from 'lucide-react';
import { requestCallback } from '../../services/api';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';
import './CallbackModal.css';

const CallbackModal = ({ vehicle, onClose }) => {
  const { user } = useApp();
  const [phone, setPhone] = useState(user.phone);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    if (!phone.trim() || phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setLoading(true);
    try {
      await requestCallback({
        vehicleId: vehicle.id,
        ownerPhone: vehicle.owner.phone,
        userPhone: phone,
        userName: user.name,
      });
      setDone(true);
    } catch {
      toast.error('Failed to send request. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="callback-modal fade-in-up">
        {done ? (
          <div className="callback-modal__done">
            <div className="callback-modal__check">
              <CheckCircle size={40} />
            </div>
            <h3>Request Sent!</h3>
            <p>
              <strong>{vehicle.owner.name}</strong> will call you at <strong>{phone}</strong> shortly.
            </p>
            <button className="btn btn-primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="callback-modal__header">
              <div className="callback-modal__icon">
                <Phone size={20} />
              </div>
              <div>
                <h3>Request Callback</h3>
                <p>Owner: {vehicle.owner.name}</p>
              </div>
              <button className="callback-modal__close" onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <div className="callback-modal__body">
              <label>Your phone number</label>
              <div className="callback-modal__input-wrap">
                <Phone size={16} />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  maxLength={15}
                />
              </div>
              <p className="callback-modal__hint">
                The owner will call you on this number to discuss availability and details.
              </p>
            </div>

            <div className="callback-modal__footer">
              <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                {loading ? <><Loader size={15} className="spin" /> Sending...</> : 'Send Request'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CallbackModal;
