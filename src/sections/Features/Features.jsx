import React from 'react';
import { FaMagic, FaFileAlt, FaSearch, FaArrowRight } from 'react-icons/fa';
import './Features.css';

const Features = () => {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="features-header">
          <span className="section-eyebrow">FEATURE SHOWCASE</span>
          <h2 className="title-lg">Everything you need to land your<br/>next role</h2>
        </div>

        <div className="features-grid">
          
          {/* Feature 1 */}
          <div className="feature-card">
            <div className="feature-content">
              <div className="feature-badge">
                <FaMagic /> AUTOFILL APPLICATIONS
              </div>
              <h3 className="feature-title">Autofill repetitive job<br/>application questions</h3>
              <p className="feature-desc">
                Install the Finch browser extension and finish repetitive forms in seconds with profile-aware answers.
              </p>
              <button className="feature-btn disabled">Coming Soon</button>
            </div>
            <div className="feature-visual">
              <div className="mock-window">
                <div className="mock-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="mock-pill-top">AUTOFILL APPLICATIONS</div>
                <div className="mock-pill-top sub">AI RESUME BUILDER</div>
                
                <div className="mock-main">
                  <h4>SARAH J. MILLER</h4>
                  <p>Product Manager</p>
                  
                  <div className="mock-lines">
                    <div className="m-line"></div>
                    <div className="m-line thick"></div>
                    <div className="m-line short"></div>
                  </div>
                  
                  <div className="mock-tags">
                    <span className="m-tag green">Tailored</span>
                    <span className="m-tag blue">ATS</span>
                    <span className="m-tag purple">Keyword</span>
                    <span className="m-tag yellow">Roadmap</span>
                  </div>
                  
                  <div className="mock-stats">
                    <div className="m-stat-box">
                      <div className="m-stat-label">ROLE FIT</div>
                      <div className="m-stat-val">Senior PM</div>
                      <div className="m-stat-sub">Top recommendations</div>
                    </div>
                    <div className="m-stat-box">
                      <div className="m-stat-label">ATS SCORE</div>
                      <div className="m-stat-val">94%</div>
                      <div className="m-progress"><div className="m-fill" style={{width: '94%'}}></div></div>
                    </div>
                    <div className="m-stat-box">
                      <div className="m-stat-label">GAP CLOSURE</div>
                      <div className="m-stat-val">8 Keywords</div>
                      <div className="m-stat-sub blue-text">Auto-filled</div>
                    </div>
                  </div>
                  
                  <div className="mock-bottom-tags">
                    <span>Senior prioritization</span>
                    <span>Resume metrics</span>
                    <span>Product strategy</span>
                    <span>ATS alignment</span>
                    <span>Keyword coverage</span>
                    <span>Project outcomes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="feature-card">
            <div className="feature-content">
              <div className="feature-badge">
                <FaFileAlt /> AI RESUME BUILDER
              </div>
              <h3 className="feature-title">Craft a tailored resume for<br/>every role</h3>
              <p className="feature-desc">
                Generate role-specific resume versions, improve ATS alignment, and close keyword gaps before you submit.
              </p>
              <button className="feature-btn outline">
                Get a Free Resume <FaArrowRight className="btn-icon" />
              </button>
            </div>
            <div className="feature-visual">
              <div className="mock-window">
                <div className="mock-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="mock-pill-top">AI RESUME BUILDER</div>
                
                <div className="mock-main">
                  <h4>SARAH J. MILLER</h4>
                  <p>Product Manager</p>
                  <div className="mock-resume-text">
                    <div className="m-text-line"></div>
                    <div className="m-text-line"></div>
                    <div className="m-text-line short"></div>
                  </div>
                  
                  <div className="mock-stats three-col mt-4">
                    <div className="m-stat-box">
                      <div className="m-stat-label">ROLE-SPECIFIC OPTIMIZATION</div>
                      <div className="m-dropdown">[SENIOR PRODUCT MANAGER]</div>
                      <ul className="m-list">
                        <li>Senior prioritization</li>
                        <li>Revenue Metrics</li>
                        <li>Product Strategy</li>
                        <li>Achievements</li>
                      </ul>
                    </div>
                    <div className="m-stat-box center">
                      <div className="m-stat-label">ATS ALIGNMENT SCORE</div>
                      <div className="m-dial">
                        <span className="dial-val">94%</span>
                      </div>
                      <ul className="m-list check">
                        <li>Formatting</li>
                        <li>Keywords</li>
                        <li>Structure</li>
                      </ul>
                    </div>
                    <div className="m-stat-box">
                      <div className="m-stat-label">KEYWORD GAP CLOSURE</div>
                      <div className="m-gap-row">
                        <span className="gap-item red">project mgmt</span> → <span className="gap-item green">product roadmap</span>
                      </div>
                      <div className="m-gap-row">
                        <span className="gap-item red">project mgmt</span> → <span className="gap-item green">project skills</span>
                      </div>
                      <div className="m-gap-row">
                        <span className="gap-item red">SaaS metric</span> → <span className="gap-item green">product roadmap</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="feature-card">
            <div className="feature-content">
              <div className="feature-badge">
                <FaSearch /> JOB MATCHES
              </div>
              <h3 className="feature-title">Get matched to relevant<br/>jobs, personalized to you</h3>
              <p className="feature-desc">
                Set your preferences once and discover high-fit opportunities instead of searching endlessly across job boards.
              </p>
              <button className="feature-btn outline">
                Get Matched Now <FaArrowRight className="btn-icon" />
              </button>
            </div>
            <div className="feature-visual">
              <div className="mock-window" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', justifyContent: 'center' }}>
                <div className="mock-dots">
                  <span></span><span></span><span></span>
                </div>
                <div className="job-match-card-mini" style={{ width: '80%', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white' }}>Product Marketing Manager</h5>
                    <span style={{ color: '#58CC02', fontWeight: '800' }}>92% Match</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>Stripe • San Francisco, CA</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.65rem', padding: '4px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}>B2B SaaS</span>
                    <span style={{ fontSize: '0.65rem', padding: '4px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}>GTM Strategy</span>
                  </div>
                </div>
                
                <div className="job-match-card-mini" style={{ width: '80%', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'white' }}>Growth Product Manager</h5>
                    <span style={{ color: '#1CB0F6', fontWeight: '800' }}>88% Match</span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>Airbnb • Remote</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.65rem', padding: '4px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}>A/B Testing</span>
                    <span style={{ fontSize: '0.65rem', padding: '4px 10px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px' }}>User Acquisition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
