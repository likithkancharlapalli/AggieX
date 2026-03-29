import React, { useState } from 'react';
import { FaArrowUp, FaChrome } from 'react-icons/fa';
import Button from '../../components/Button/Button';
import './Hero.css';

const Hero = () => {
  const [selectedNum, setSelectedNum] = useState(10);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content text-center">
          <h1 className="title-xl hero-title">
            Apply Smarter<br/>
            Land roles with <span className="gradient-text italic-accent">Confidence</span>
          </h1>
          <p className="hero-subtitle">
            Auto-apply internships with ATS-ready resumes.
          </p>
          
          <div className="search-module-wrapper">
            <div className="search-module">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search for jobs - enter keywords or a LinkedIn job search URL"
              />
              <div className="search-actions">
                <div className="job-pills">
                  {[5, 10, 15].map(num => (
                    <button 
                      key={num} 
                      className={`job-pill ${selectedNum === num ? 'active' : ''}`}
                      onClick={() => setSelectedNum(num)}
                    >
                      {num} jobs
                    </button>
                  ))}
                </div>
                <button className="submit-btn" aria-label="Submit Search">
                  <FaArrowUp />
                </button>
              </div>
            </div>
            <div className="demo-link">Click here to view a demo.</div>
            
            <div className="hero-ctas" style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <Button variant="primary" size="lg">Sign up for free</Button>
              <Button variant="outline" size="lg">
                <FaChrome style={{marginRight: '8px'}} /> Add to Chrome — It's Free
              </Button>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
