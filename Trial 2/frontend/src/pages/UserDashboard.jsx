import React, { useState } from 'react';
import './UserDashboard.css';

const UserDashboard = () => {
  const [bookings, setBookings] = useState([
    { id: 1, date: '2025-09-17', status: 'Upcoming' },
    { id: 2, date: '2025-09-15', status: 'Past' },
  ]);
  const [favorites, setFavorites] = useState(['Sateesh Reddy', 'Mohan Patil']);
  const [notifications, setNotifications] = useState([
    "Your booking with Sateesh is confirmed!",
    "New contractor added in your area"
  ]);
  const [darkMode, setDarkMode] = useState(false);
  const [search, setSearch] = useState("");

  const currentDate = new Date('2025-09-17T23:04:00+05:30');

  const handleCancelBooking = (id) => {
    setBookings(bookings.filter(booking => booking.id !== id));
    setNotifications(prev => [`Booking with ID ${id} cancelled`, ...prev]);
  };

  const handleRemoveFavorite = (contractor) => {
    setFavorites(favorites.filter(fav => fav !== contractor));
    setNotifications(prev => [`Removed ${contractor} from favorites`, ...prev]);
  };

  const filteredFavorites = favorites.filter(fav =>
    fav.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`dashboard-container ${darkMode ? "dark" : ""}`}>
      <header className="dashboard-header">
        <h1 className="dashboard-title">My Dashboard</h1>
        <button className="darkmode-btn" onClick={() => setDarkMode(!darkMode)}>
          <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i> 
          {darkMode ? " Light Mode" : " Dark Mode"}
        </button>
      </header>

      <div className="dashboard-content">

        {/* Profile Section */}
        <section className="dashboard-card">
          <h2 className="section-title">My Profile</h2>
          <div className="profile-info">
            <p><strong>Name:</strong> Vikram</p>
            <p><strong>Email:</strong> vikram@example.com</p>
          </div>
        </section>

        {/* Summary Section */}
        <section className="dashboard-card">
          <h2 className="section-title">Summary</h2>
          <div className="dashboard-summary">
            <p>Total Bookings: {bookings.length}</p>
            <p>Upcoming: {bookings.filter(b => b.status === 'Upcoming').length}</p>
            <p>Past: {bookings.filter(b => b.status === 'Past').length}</p>
            <p>Favorites: {favorites.length}</p>
          </div>
        </section>

        {/* Bookings Section */}
        <section className="dashboard-card">
          <h2 className="section-title">My Bookings</h2>
          <ul className="booking-list">
            {bookings.map((booking) => (
              <li key={booking.id} className="booking-item">
                <span className="booking-details">
                  {booking.date} - <span className={booking.status === 'Upcoming' ? 'status-upcoming' : 'status-past'}>{booking.status}</span>
                </span>
                {booking.status === 'Upcoming' && new Date(booking.date) >= currentDate && (
                  <button className="action-btn cancel-btn" onClick={() => handleCancelBooking(booking.id)}>
                    <i className="fas fa-times"></i> Cancel
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Favorites Section */}
        <section className="dashboard-card">
          <h2 className="section-title">Favorites</h2>
          <input
            type="text"
            className="search-input"
            placeholder="Search favorites..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul className="favorite-list">
            {filteredFavorites.map((contractor, index) => (
              <li key={index} className="favorite-item">
                <span className="favorite-name">{contractor}</span>
                <button className="action-btn remove-btn" onClick={() => handleRemoveFavorite(contractor)}>
                  <i className="fas fa-trash"></i> Remove
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Notifications Section */}
        <section className="dashboard-card">
          
          <h2 className="section-title">Notifications</h2>
          {notifications.length > 0 ? (
            <ul className="notification-list">
              {notifications.map((note, i) => (
                <li key={i} className="notification-item">{note}</li>
              ))}
            </ul>
          ) : (
            <p className="notification-text">No new notifications</p>
          )}
        </section>
      </div>
    </div>
  );
};

export default UserDashboard;
