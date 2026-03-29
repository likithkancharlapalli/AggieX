import React, { useState, useEffect, useRef } from 'react';
import { FaLinkedinIn, FaMagic, FaFileAlt, FaDownload, FaExternalLinkAlt, FaArrowUp } from 'react-icons/fa';
import './HowItWorks.css';

const StepCard = ({ icon, title, badge, desc, active, onClick }) => (
  <div 
    className={`step-card ${active ? 'active' : ''}`}
    onClick={onClick}
  >
    <div className="step-icon-wrapper">
      {icon}
    </div>
    <div className="step-content text-left">
      <div className="step-header">
        <h3 className="step-title">{title}</h3>
        <span className="step-badge">{badge}</span>
      </div>
      <p className="step-desc">{desc}</p>
    </div>
  </div>
);

const JobMockCard = ({ title, company, location, ats, color, date }) => (
  <div className="job-mock-card">
    <div className="job-mock-header">
      <div className="job-mock-main">
        <h4>{title}</h4>
        <div className="job-mock-meta">{company}</div>
        <div className="job-mock-meta mute">{location}</div>
      </div>
      <div className="job-mock-ats">
        <span className={`ats-score ${color}`}>{ats}</span>
        <span className="ats-label">ATS</span>
      </div>
    </div>
    
    <div className="job-mock-footer">
      <div className="job-mock-actions">
        <button className="job-btn ghost"><FaDownload /> Resume</button>
        <button className="job-btn ghost"><FaDownload /> Cover Letter</button>
        <button className="job-btn solid"><FaExternalLinkAlt /> Apply</button>
      </div>
      <div className="job-mock-date">{date}</div>
    </div>
  </div>
);

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const [parallaxY, setParallaxY] = useState(0);
  
  // Interactive Mobile State
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(0);
  const [isAutoTyping, setIsAutoTyping] = useState(true);
  
  const contentRef = useRef(null);

  useEffect(() => {
    const fullText = "software engineer intern";
    let typeIndex = 0;
    let typeInterval;
    let sequenceTimeout;
    let isMounted = true; 

    const runSequence = () => {
      if (!isMounted || !isAutoTyping) return;
      setQuery('');
      setShowResults(0);
      typeIndex = 0;

      sequenceTimeout = setTimeout(() => {
        typeInterval = setInterval(() => {
          if (!isMounted || !isAutoTyping) return clearInterval(typeInterval);
          
          if (typeIndex <= fullText.length) {
            setQuery(fullText.substring(0, typeIndex));
            typeIndex++;
          } else {
            clearInterval(typeInterval);
            
            setTimeout(() => {
              if (!isMounted || !isAutoTyping) return;
              setShowResults(1);
              if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
              
              setTimeout(() => {
                if (!isMounted || !isAutoTyping) return;
                setShowResults(2);
                if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
                
                setTimeout(() => {
                  if (!isMounted || !isAutoTyping) return;
                  setShowResults(3);
                  if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
                }, 200);
              }, 200);
            }, 400);
          }
        }, 70); 
      }, 1000);
    };

    if (isAutoTyping) {
      runSequence();
      const loop = setInterval(runSequence, 7500);
      return () => {
        isMounted = false;
        clearInterval(typeInterval);
        clearInterval(loop);
        clearTimeout(sequenceTimeout);
      };
    }
  }, [isAutoTyping]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === '') return;
    setIsAutoTyping(false); // Stop auto animation if user interacts
    setShowResults(0); // Reset
    
    // Fast manual reveal
    setTimeout(() => {
      setShowResults(1);
      if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
      setTimeout(() => {
        setShowResults(2);
        if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
        setTimeout(() => {
          setShowResults(3);
          if (contentRef.current) contentRef.current.scrollTop = contentRef.current.scrollHeight;
        }, 150);
      }, 150);
    }, 100);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const { top } = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // As top goes from windowHeight to 0, progress goes from 0 to 1.
      // We'll map progress into a percentage for parallax.
      if (top < windowHeight && top > -windowHeight) {
        // Start animation when the section header is near the middle of the screen
        const startTop = windowHeight * 0.7; 
        let distance = (startTop - top) / startTop;
        if (distance < 0) distance = 0;
        if (distance > 1) distance = 1;
        setParallaxY(distance); 
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="how-it-works" className="hiw-section" ref={sectionRef}>
      <div className="container">
        
        <div className="hiw-header">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2 className="title-lg">A cleaner workflow from<br/>search to apply</h2>
        </div>

        <div className="hiw-grid">
          
          <div className="hiw-left">
            <div style={{
              opacity: Math.min(1, Math.max(0, parallaxY * 3)),
              transform: `translateX(${Math.min(0, -100 + (parallaxY * 300))}px)`,
              transition: 'opacity 0.1s ease-out, transform 0.1s ease-out'
            }}>
              <StepCard 
                active={activeStep === 0}
                onClick={() => setActiveStep(0)}
                icon={<FaLinkedinIn />}
                title="Start from one search prompt"
                badge="10 SEC"
                desc="Paste a LinkedIn search URL or role keywords in the dashboard chat bar, choose how many jobs to run, and launch."
              />
            </div>
            
            <div style={{
              opacity: Math.min(1, Math.max(0, (parallaxY - 0.33) * 3)),
              transform: `translateX(${Math.min(0, -100 + ((parallaxY - 0.33) * 300))}px)`,
              transition: 'opacity 0.1s ease-out, transform 0.1s ease-out'
            }}>
              <StepCard 
                active={activeStep === 1}
                onClick={() => setActiveStep(1)}
                icon={<FaMagic />}
                title="Track generation in one place"
                badge="REAL-TIME"
                desc="Your dashboard keeps generation status, completed applications, and history in a single clean thread."
              />
            </div>

            <div style={{
              opacity: Math.min(1, Math.max(0, (parallaxY - 0.66) * 3)),
              transform: `translateX(${Math.min(0, -100 + ((parallaxY - 0.66) * 300))}px)`,
              transition: 'opacity 0.1s ease-out, transform 0.1s ease-out'
            }}>
              <StepCard 
                active={activeStep === 2}
                onClick={() => setActiveStep(2)}
                icon={<FaFileAlt />}
                title="Review and apply from cards"
                badge="ALL IN ONE"
                desc="Each generated application includes ATS score, resume, cover letter, and direct apply link in the same card layout."
              />
            </div>
          </div>

          <div className="hiw-right">
            <div className="macbook-wrapper">
              <div className="macbook-screen">
                <div className="macbook-notch"></div>
                
                <div className="macbook-display" ref={contentRef}>
                  
                  {/* Dynamic Island Window Controls */}
                  <div className="mac-window-topbar">
                    <span className="mac-dot red"></span>
                    <span className="mac-dot yellow"></span>
                    <span className="mac-dot blue"></span>
                  </div>

                  <div className="macbook-scroll-content">
                    <div style={{ opacity: showResults >= 3 ? 1 : 0, transform: `translateY(${showResults >= 3 ? 0 : 20}px)`, transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                      <JobMockCard 
                        title={query ? `${query.charAt(0).toUpperCase() + query.slice(1)}` : "Software Engineer Intern"}
                        company="Notion"
                        location="San Francisco, CA"
                        ats="83"
                        color="green"
                        date="2/4/2026"
                      />
                    </div>
                    <div style={{ opacity: showResults >= 2 ? 1 : 0, transform: `translateY(${showResults >= 2 ? 0 : 20}px)`, transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                      <JobMockCard 
                        title="Frontend Developer"
                        company="Figma"
                        location="New York, NY"
                        ats="79"
                        color="blue"
                        date="2/3/2026"
                      />
                    </div>
                    <div style={{ opacity: showResults >= 1 ? 1 : 0, transform: `translateY(${showResults >= 1 ? 0 : 20}px)`, transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}>
                      <JobMockCard 
                        title="Product Engineer"
                        company="Linear"
                        location="Remote"
                        ats="86"
                        color="green"
                        date="2/1/2026"
                      />
                    </div>
                  </div>
                  
                  <form className="job-mock-search" onSubmit={handleManualSubmit}>
                    <div className="search-m-title">
                      <input 
                        type="text" 
                        value={query}
                        onChange={(e) => {
                          setIsAutoTyping(false);
                          setQuery(e.target.value);
                        }}
                        placeholder="Message Finch..."
                        style={{ 
                          background: 'transparent', 
                          border: 'none', 
                          color: 'var(--primary-navy)', 
                          width: '90%', 
                          outline: 'none',
                          fontSize: '0.8rem',
                          fontWeight: '600'
                        }}
                      />
                      {isAutoTyping && <span style={{ animation: 'blink 1s step-end infinite', marginLeft: '2px', borderRight: '2px solid var(--primary-orange)' }}></span>}
                    </div>
                    <div className="search-m-bar">
                      <div className="smf-pills">
                        <span>5 jobs</span>
                        <span className="active">10 jobs</span>
                        <span>15 jobs</span>
                      </div>
                      <button type="submit" className="smf-btn" style={{ background: showResults > 0 ? 'var(--primary-orange)' : 'rgba(247, 148, 29, 0.4)', transform: showResults > 0 ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.2s', cursor: 'pointer' }}>
                        <FaArrowUp />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              
              <div className="macbook-base">
                <div className="macbook-thumb"></div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
