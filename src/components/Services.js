import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Services.css';
import administrative from '../assets/service-offer/administrative1.jpg';
import social from '../assets/service-offer/social1.jpg';
import content from '../assets/service-offer/content2.jpg';
import customer from '../assets/service-offer/customer.jpg';
import research from '../assets/service-offer/research1.jpg';
import project from '../assets/service-offer/project.jpg';

const Services = () => {
  const services = [
    {
      title: "Administrative Support",
      items: [
        "Email management & inbox organization",
        "Calendar scheduling & appointment setting",
        "Data entry & database management",
        "File organization & document preparation",
        "Travel arrangements & itinerary planning"
      ],
      img: administrative,
      icon: "📋"
    },
    {
      title: "Social Media Management",
      items: [
        "Creating and scheduling posts",
        "Social media engagement",
        "Content research & curation",
        "Analytics tracking & reporting",
        "Hashtag research"
      ],
      img: social,
      icon: "📱"
    },
    {
      title: "Content & Design",
      items: [
        "Creating graphics using Canva",
        "Basic photo editing",
        "Blog post formatting in WordPress",
        "Presentation creation",
        "Simple video editing"
      ],
      img: content,
      icon: "🎨"
    },
    {
      title: "Customer Support",
      items: [
        "Responding to customer inquiries",
        "Order processing & tracking",
        "Handling refunds or complaints",
        "Live chat support"
      ],
      img: customer,
      icon: "💬"
    },
    {
      title: "Research & Data",
      items: [
        "Market research",
        "Competitor analysis",
        "Lead generation",
        "Product sourcing"
      ],
      img: research,
      icon: "🔍"
    },
    {
      title: "Project Management",
      items: [
        "Trello/Notion/Asana coordination",
        "Progress tracking and reporting",
        "Organizing meeting notes"
      ],
      img: project,
      icon: "✅"
    }
  ];

   const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  return (
    <section className="services-section" id="services">
      <div className="services-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
         Services I Offer
        </motion.h2>
        <div className="service-indicator">
          {currentIndex + 1}/{services.length}
        </div>
      </div>

      <div className="service-carousel">
        <button className="nav-arrow prev" onClick={prevSlide}>&#10094;</button>
        
        <motion.div 
          className="service-slide"
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div 
            className="slide-image" 
            style={{ backgroundImage: `url(${services[currentIndex].img})` }}
          />
          <div className="slide-content">
            <h3>
              <span className="service-icon">{services[currentIndex].icon}</span>
              {services[currentIndex].title}
            </h3>
            <ul>
              {services[currentIndex].items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </motion.div>

        <button className="nav-arrow next" onClick={nextSlide}>&#10095;</button>
      </div>
    </section>
  );
};

export default Services;