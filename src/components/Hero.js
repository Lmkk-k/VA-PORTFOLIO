// src/components/Hero.js
import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import myPhoto from '../assets/Lemark Profile.jpg';

const Hero = () => {
  return (
    <section className="hero-section" id="home">
      <motion.div
        className="hero-image"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src={myPhoto} alt="Lemark" />
      </motion.div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1>Hello, I'm <span>Lemark</span> 👋</h1>
        <p>
          A professional <strong>Virtual Assistant</strong> and <strong>Web Developer</strong> dedicated to optimizing your business operations through efficient admin support, seamless CMS management, and custom technical solutions.
        </p>
        <div className="hero-buttons">
          <a href="#contact" className="hero-button primary-button">Get In Touch</a>
          <a href="#portfolio" className="hero-button secondary-button">View Portfolio</a>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;