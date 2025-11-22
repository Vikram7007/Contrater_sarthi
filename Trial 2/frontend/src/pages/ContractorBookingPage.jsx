// src/pages/ContractorBookingPage.jsx
import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import BookingFlow from './BookingFlow'; // Adjust path if needed
import './ContractorBookingPage.css';

const ContractorBookingPage = () => {
  const { id } = useParams();
  const location = useLocation(); // Fixed: properly call the hook
  const state = location.state;   // Now safe to use

  const contractor = state?.contractor || {
    name: 'Rajesh Kumar',
    role: 'Master Plumber & Electrician',
    image: 'https://via.placeholder.com/400x400/2c3e50/ffffff?text=Rajesh+Pro',
    rating: 4.9,
    reviews: 528,
    price: '₹799 onwards',
    description: '12+ years of excellence. Trusted by 1000+ families in Mumbai. Same-day service guaranteed.',
    experience: '12+ Years',
    certifications: ['Government Licensed', 'ISO Certified', '5-Star Rated Pro', 'Background Verified'],
    services: [
      { name: 'Pipe Leak Repair', price: '₹799' },
      { name: 'Full House Wiring', price: '₹5,999' },
      { name: 'Bathroom Fitting', price: '₹12,999+' },
      { name: 'Geyser/AC Service', price: '₹999' },
    ],
    availability: ['Mon–Sat: 7 AM – 9 PM', 'Sunday: 9 AM – 6 PM', 'Emergency 24×7 Available'],
  };

  return (
    <div className="contractor-booking-master">
      <div className="contractor-booking-page">
        {/* LEFT: Contractor Profile Card */}
        <div className="contractor-details-card">
          <div className="contractor-header">
            <div className="photo-wrapper">
              <img src={contractor.image} alt={contractor.name} className="contractor-photo" />
              <div className="online-pulse"></div>
            </div>

            <div className="contractor-info">
              <h1 className="contractor-name">
                {contractor.name}
                <span className="verified-badge">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  Verified Pro
                </span>
              </h1>
              <p className="contractor-role">{contractor.role}</p>

              <div className="rating-price-row">
                <div className="rating-box">
                  <span className="stars">★★★★★</span>
                  <span className="rating-value">{contractor.rating}</span>
                  <span className="reviews">({contractor.reviews}+ reviews)</span>
                </div>
                <div className="price-tag">{contractor.price}</div>
              </div>
            </div>
          </div>

          <div className="contractor-body">
            <p className="description">{contractor.description}</p>

            <div className="info-grid">
              <div className="info-item">
                <strong>Experience</strong>
                <p className="highlight">{contractor.experience}</p>
              </div>
              <div className="info-item">
                <strong>Service Area</strong>
                <p className="highlight">Mumbai & Navi Mumbai</p>
              </div>
            </div>

            <div className="certifications">
              {contractor.certifications.map((cert, i) => (
                <span key={i} className="cert-badge">{cert}</span>
              ))}
            </div>

            <div className="services-section">
              <h3>Services Offered</h3>
              <div className="services-list">
                {contractor.services.map((service, i) => (
                  <div key={i} className="service-item">
                    <span className="service-name">{service.name}</span>
                    <span className="service-price">{service.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="availability-section">
              <h3>Availability</h3>
              <div className="availability-list">
                {contractor.availability.map((slot, i) => (
                  <p key={i}>Available {slot}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Booking Flow Card */}
        <div className="booking-card">
          <div className="booking-header">
            <h2>Book Service Now</h2>
            <p>100% Safe • Instant Confirmation • Best Price</p>
          </div>
          <BookingFlow contractor={contractor} />
        </div>
      </div>
    </div>
  );
};

export default ContractorBookingPage;