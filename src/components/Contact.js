import React from 'react';
import './Contact.css';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Left Side - Contact Form */}
        <motion.div 
          className="contact-form"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>Get In Touch</h2>
          <p className="subtitle">Need a reliable virtual assistant? Let's talk!</p>
          
          <form 
            action="https://formspree.io/f/xeozvewe" 
            method="POST"
          >
            <div className="form-group">
              <input type="text" name="name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" name="_replyto" placeholder="Email Address" required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            </div>
            <motion.button
              type="submit"
              className="submit-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

        {/* Right Side - Contact Info */}
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3>Contact Me</h3>
          <ul>
            <li>
              <span>📧</span>
              <a href="mailto:lemarkrosales123@gmail.com">lemarkrosales123@gmail.com</a>
            </li>
            <li>
              <span>📱</span>
              <a href="tel:+639608522397">+63 960 852 2397</a>
            </li>
            <li>
              <span>📍</span>
              <p>Cebu City, Philippines</p>
            </li>
          </ul>

          <div className="social-links">
            <a href="https://www.linkedin.com/in/lemark-rosales-919291300/" target="_blank" rel="noopener noreferrer">
              <span>🔗</span> LinkedIn
            </a>
            <a href="https://www.upwork.com/freelancers/~0168fac3b349496ccb" target="_blank" rel="noopener noreferrer">
              <span>👔</span> Upwork
            </a>
            <a href="https://github.com/Lmkk-k" target="_blank" rel="noopener noreferrer">
              <span>💻</span> GitHub
            </a>
            <a href="https://www.instagram.com/lemarkkkk_/" target="_blank" rel="noopener noreferrer">
              <span>📸</span> Instagram
            </a>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;