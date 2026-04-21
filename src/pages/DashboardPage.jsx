// pages/DashboardPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Calendar, CheckCircle, XCircle, Clock, Car,
  Bell, BellOff, Trash2, ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
import './DashboardPage.css';

const statusConfig = {
  confirmed: { icon: CheckCircle, color: 'var(--color-success)', label: 'Confirmed', badgeClass: 'badge-success' },
  cancelled: { icon: XCircle, color: 'var(--color-danger)', label: 'Cancelled', badgeClass: 'badge-danger' },
  pending: { icon: Clock, color: 'var(--color-accent)', label: 'Pending', badgeClass: 'badge-accent' },
};

const DashboardPage = () => {
  const { user, bookings, notifications, unreadCount, cancelBooking, markNotificationsRead } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('bookings');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredBookings = bookings
    .filter((b) => filterStatus === 'all' || b.status === filterStatus)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const handleCancel = (bookingId, vehicleName) => {
    if (window.confirm(`Cancel booking for ${vehicleName}?`)) {
      cancelBooking(bookingId);
      toast.success('Booking cancelled');
    }
  };

  const handleNotificationsTabClick = () => {
    setActiveTab('notifications');
    markNotificationsRead();
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        {/* Profile header */}
        <div className="dashboard-page__profile">
          <img src={user.avatar} alt={user.name} className="dashboard-page__avatar" />
          <div>
            <h1 className="dashboard-page__name">{user.name}</h1>
            <p className="dashboard-page__meta">{user.phone} · {user.email}</p>
          </div>
          <div className="dashboard-page__summary">
            <div className="dashboard-page__stat">
              <span>{bookings.filter(b => b.status === 'confirmed').length}</span>
              <span>Active</span>
            </div>
            <div className="dashboard-page__stat">
              <span>{bookings.length}</span>
              <span>Total</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="dashboard-page__tabs">
          <button
            className={`dashboard-page__tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            <Car size={16} /> My Bookings
            {bookings.length > 0 && <span className="dashboard-page__tab-count">{bookings.length}</span>}
          </button>
          <button
            className={`dashboard-page__tab ${activeTab === 'notifications' ? 'active' : ''}`}
            onClick={handleNotificationsTabClick}
          >
            <Bell size={16} /> Notifications
            {unreadCount > 0 && <span className="dashboard-page__tab-badge">{unreadCount}</span>}
          </button>
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="dashboard-page__content">
            {/* Filter */}
            <div className="dashboard-page__filter">
              {['all', 'confirmed', 'cancelled'].map((s) => (
                <button
                  key={s}
                  className={`dashboard-page__filter-btn ${filterStatus === s ? 'active' : ''}`}
                  onClick={() => setFilterStatus(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>

            {filteredBookings.length === 0 ? (
              <div className="dashboard-page__empty">
                <Car size={40} />
                <h3>No bookings yet</h3>
                <p>Your rental history will appear here.</p>
                <button className="btn btn-primary" onClick={() => navigate('/vehicles')}>
                  Browse Vehicles <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div className="dashboard-page__bookings">
                {filteredBookings.map((booking) => {
                  const config = statusConfig[booking.status] || statusConfig.pending;
                  const StatusIcon = config.icon;
                  return (
                    <div key={booking.bookingId} className="booking-item">
                      {/* Vehicle image */}
                      {booking.vehicleImage && (
                        <div className="booking-item__image">
                          <img src={booking.vehicleImage} alt={booking.vehicleName} />
                        </div>
                      )}

                      <div className="booking-item__info">
                        <div className="booking-item__top">
                          <div>
                            <p className="booking-item__category">{booking.vehicleCategory}</p>
                            <h3 className="booking-item__name">{booking.vehicleName}</h3>
                          </div>
                          <span className={`badge ${config.badgeClass}`}>
                            <StatusIcon size={11} /> {config.label}
                          </span>
                        </div>

                        <div className="booking-item__meta">
                          <span><Calendar size={13} /> {booking.date}</span>
                          <span>Owner: {booking.ownerName}</span>
                          <span className="booking-item__id">#{booking.bookingId}</span>
                        </div>

                        <div className="booking-item__actions">
                          <button
                            className="btn btn-ghost"
                            onClick={() => navigate(`/vehicles/${booking.vehicleId}`)}
                          >
                            View Vehicle
                          </button>
                          {booking.status === 'confirmed' && (
                            <button
                              className="btn btn-danger"
                              onClick={() => handleCancel(booking.bookingId, booking.vehicleName)}
                            >
                              <Trash2 size={14} /> Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="dashboard-page__content">
            {notifications.length === 0 ? (
              <div className="dashboard-page__empty">
                <BellOff size={40} />
                <h3>No notifications</h3>
                <p>Booking confirmations and updates will appear here.</p>
              </div>
            ) : (
              <div className="dashboard-page__notifications">
                {notifications.map((n) => (
                  <div key={n.id} className={`notif-item ${n.read ? '' : 'notif-item--unread'}`}>
                    <div className="notif-item__dot" />
                    <div className="notif-item__body">
                      <p className="notif-item__title">{n.title}</p>
                      <p className="notif-item__msg">{n.message}</p>
                      <span className="notif-item__time">
                        {new Date(n.createdAt).toLocaleString('en-IN', {
                          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
