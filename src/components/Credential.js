import React from 'react';
import './Credentials.css';
import diplomaImg from '../assets/service-offer/diploma.jpg'; // Your actual image paths
import ojtCertImg from '../assets//service-offer/ojt-certificate.jpg';

const Credentials = () => {
  const credentials = [
    {
      title: "Bachelor of Science in Computer Science",
      issuer: "University of Cebu Main Campus",
      year: "2024-2025",
      relevance: "Problem-solving foundation for technical VA tasks",
      image: diplomaImg
    },
    {
      title: "Full Stack Development OJT Certification",
      issuer: "Sprobe Inc",
      year: "September 2024 - December 2024",
      relevance: "Hands-on experience with web systems and databases",
      image: ojtCertImg
    }
  ];

  return (
    <section className="credentials-section" id="credentials">
      <div className="credentials-container">
        <h2>My Credentials</h2>
        <p className="subtitle">Verified qualifications that enhance my services</p>
        
        <div className="credentials-grid">
          {credentials.map((cred, index) => (
            <div key={index} className="credential-card">
              <div className="credential-image">
                <img 
                  src={cred.image} 
                  alt={cred.title} 
                  className="credential-document"
                />
              </div>
              <div className="credential-details">
                <h3>{cred.title}</h3>
                <div className="credential-meta">
                  <span>{cred.issuer}</span>
                  <span>{cred.year}</span>
                </div>
                <p>{cred.relevance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Credentials;