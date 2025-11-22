import React from 'react';
import { useParams } from 'react-router-dom';
import './ContractorProfilePage.css';

const ContractorProfilePage = () => {
  const { id } = useParams();
  const contractor = {
    id,
    name: 'Sateesh Reddy',
    role: 'Electrician',
    photo: 'https://via.placeholder.com/150',
    description: 'Experienced electrician with over ten years of experience.',
    experience: '10 years',
    certifications: ['Certified Electrician', 'Safety Expert'],
    services: [
      { name: 'Electrical Repairs', price: '₹500' },
      { name: 'Wiring Installation', price: '₹1000' },
    ],
    reviews: [{ rating: 4.5, comment: 'Great service!' }],
    availability: ['2025-09-17', '2025-09-18'],
  };

  return (
    <div className="contractor-profile">
      <div className="card-container">
        <div className="mla-card profile-card">
          <img src={contractor.photo} alt={contractor.name} className="profile-photo" />
          <h2>
            {contractor.name} <span className="mla-verified">MLA Verified</span>
          </h2>
          <p className="role">{contractor.role}</p>
          <p>{contractor.description}</p>
          <p><strong>Experience:</strong> {contractor.experience}</p>
          <p><strong>Certifications:</strong> {contractor.certifications.join(', ')}</p>
        </div>
        <div className="mla-card services-card">
          <h3>Services</h3>
          <ul>
            {contractor.services.map((service, index) => (
              <li key={index}>{service.name} - {service.price}</li>
            ))}
          </ul>
          <h3>Reviews & Ratings</h3>
          <p>{'★'.repeat(Math.floor(contractor.reviews[0].rating)) + '☆'.repeat(5 - Math.floor(contractor.reviews[0].rating))} ({contractor.reviews[0].rating}/5)</p>
          <p>{contractor.reviews[0].comment}</p>
        </div>
        <div className="mla-card availability-card">
          <h3>Availability</h3>
          <div className="calendar">{contractor.availability.join(', ')}</div>
          <div className="buttons">
            <button className="call-btn">Call</button>
            <button className="message-btn">Message</button>
            <button className="book-btn">Book</button>
          </div>
        </div>
        <div className="mla-card booking-card">
          <h3>Book Ravi Sharma</h3>
          <p className="step">Step 2: Enter Details</p>
          <form className="booking-form">
            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input type="text" id="location" placeholder="Enter your location" />
            </div>
            <div className="form-group">
              <label htmlFor="requirement">Requirement</label>
              <textarea id="requirement" placeholder="Describe your requirement"></textarea>
            </div>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContractorProfilePage;