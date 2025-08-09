import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './About.css';

// Import your WORK SAMPLES
import excelWork from '../assets/work-examples/excel-dashboard.png';
import googleWork from '../assets/work-examples/google-sheets.png';
import canvaWork from '../assets/work-examples/canva-design.png';
import notionWork from '../assets/work-examples/notion-dashboard.png';
import trelloWork from '../assets/work-examples/trello-board.png';
import zoomWork from '../assets/work-examples/zoom-meeting.png';
import reactWork from '../assets/work-examples/react-app.png';
import laravelWork from '../assets/work-examples/laravel-project.png';
import dockerWork from '../assets/work-examples/docker-setup.png';
import vscodeWork from '../assets/work-examples/vscode-coding.png';
import wordPress from '../assets/tool-icons/wordpress.png';

// Import tool icons
import excelIcon from '../assets/tool-icons/excel.jpg';
import googleIcon from '../assets/tool-icons/google.png';
import canvaIcon from '../assets/tool-icons/canva.jpg';
import notionIcon from '../assets/tool-icons/notion.png';
import trelloIcon from '../assets/tool-icons/trello.png';
import zoomIcon from '../assets/tool-icons/zoom.png';
import reactIcon from '../assets/tool-icons/react.png';
import laravelIcon from '../assets/tool-icons/laravel.png';
import dockerIcon from '../assets/tool-icons/docker.jpg';
import vscodeIcon from '../assets/tool-icons/vscode.png';

const About = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);
  const [iconsOffset, setIconsOffset] = useState(0);
  const [isIconsPaused, setIsIconsPaused] = useState(false);
  const iconsIntervalRef = useRef(null);

  const workSamples = [
    {
      tool: "Microsoft Excel",
      image: excelWork,
      description: "Created automated dashboards and financial reports with pivot tables and advanced formulas."
    },
    {
      tool: "Google Workspace",
      image: googleWork,
      description: "Managed collaborative documents, spreadsheets, and presentations for remote teams."
    },
    {
      tool: "Canva",
      image: canvaWork,
      description: "Designed social media graphics, presentations, and marketing materials."
    },
    {
      tool: "Notion",
      image: notionWork,
      description: "Built custom workspaces for project tracking, databases, and knowledge management."
    },
    {
      tool: "Trello",
      image: trelloWork,
      description: "Organized workflows with Kanban boards, automation, and team collaboration."
    },
    {
      tool: "Zoom",
      image: zoomWork,
      description: "Hosted and managed webinars, virtual meetings, and screen-sharing sessions."
    },
    {
      tool: "React.js",
      image: reactWork,
      description: "Developed responsive web applications with modern UI components."
    },
    {
      tool: "Laravel",
      image: laravelWork,
      description: "Built secure backend systems and APIs for web applications."
    },
    {
      tool: "Docker",
      image: dockerWork,
      description: "Containerized applications for consistent development and deployment."
    },
    {
      tool: "VS Code",
      image: vscodeWork,
      description: "Efficient coding environment with extensions for productivity."
    },
    {
      tool: "Wordpress",
      image: wordPress,
      description: "A versatile platform I use to design, build, and manage websites with ease."
    }
  ];

  const toolIcons = [
    { name: "Excel", icon: excelIcon },
    { name: "Google", icon: googleIcon },
    { name: "Canva", icon: canvaIcon },
    { name: "Notion", icon: notionIcon },
    { name: "Trello", icon: trelloIcon },
    { name: "Zoom", icon: zoomIcon },
    { name: "React", icon: reactIcon },
    { name: "Laravel", icon: laravelIcon },
    { name: "Docker", icon: dockerIcon },
    { name: "VS Code", icon: vscodeIcon },
    { name: "Wordpress", icon: wordPress }
  ];

  // Duplicate icons for infinite loop effect
  const duplicatedIcons = [...toolIcons, ...toolIcons];

  // Auto-advance main slides
  useEffect(() => {
    const startInterval = () => {
      intervalRef.current = setInterval(() => {
        if (!isPaused) {
          setCurrentSlide(prev => (prev === workSamples.length - 1 ? 0 : prev + 1));
        }
      }, 5000);
    };

    startInterval();
    return () => clearInterval(intervalRef.current);
  }, [isPaused, workSamples.length]);

  // Auto-advance icons carousel
  useEffect(() => {
    const startIconsInterval = () => {
      iconsIntervalRef.current = setInterval(() => {
        if (!isIconsPaused) {
          setIconsOffset(prev => {
            const newOffset = prev + 1;
            return newOffset >= toolIcons.length ? 0 : newOffset;
          });
        }
      }, 2000);
    };

    startIconsInterval();
    return () => clearInterval(iconsIntervalRef.current);
  }, [isIconsPaused, toolIcons.length]);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev === workSamples.length - 1 ? 0 : prev + 1));
    resetInterval();
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev === 0 ? workSamples.length - 1 : prev - 1));
    resetInterval();
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    resetInterval();
  };

  const resetInterval = () => {
    clearInterval(intervalRef.current);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 10000);
  };

  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Tools Icons Carousel */}
        <motion.div
          className="tools-carousel-container"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>My Go To Tools & Technologies</h2>
          <div 
            className="tools-carousel"
            onMouseEnter={() => setIsIconsPaused(true)}
            onMouseLeave={() => setIsIconsPaused(false)}
          >
            <div 
              className="tools-track"
              style={{ 
                transform: `translateX(-${iconsOffset * 140}px)`,
                width: `${toolIcons.length * 140}px`
              }}
            >
              {duplicatedIcons.map((tool, index) => (
                <motion.div 
                  key={index} 
                  className="tool-item"
                  whileHover={{ y: -5 }}
                >
                  <img 
                    src={tool.icon} 
                    alt={tool.name} 
                    className="tool-icon"
                    title={tool.name}
                  />
                  <span className="tool-name">{tool.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="about-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p>
              I specialize in supporting business owners with admin tasks, customer support, and technical work. Below are <strong>real examples</strong> of what I can do with each tool.
            </p>
            <p>
              My goal is to make your business run smoother. Let's work together!
            </p>
          </motion.div>
          
          <motion.div 
            className="work-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div 
              className="carousel-inner"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {workSamples.map((sample, index) => (
                <div key={index} className="carousel-slide">
                  <div className="slide-content">
                    <button 
                      className="slide-arrow prev"
                      onClick={prevSlide}
                      aria-label="Previous slide"
                    >
                      &lt;
                    </button>
                    <motion.img 
                      src={sample.image} 
                      alt={sample.tool} 
                      className="work-sample"
                      whileHover={{ scale: 1.02 }}
                    />
                    <button 
                      className="slide-arrow next"
                      onClick={nextSlide}
                      aria-label="Next slide"
                    >
                      &gt;
                    </button>
                  </div>
                  <motion.p 
                    className="sample-description"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <strong>{sample.tool}:</strong> {sample.description}
                  </motion.p>
                </div>
              ))}
            </div>
            
            <motion.div 
              className="carousel-indicators"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {workSamples.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;