import React from 'react';
import Button from '../../components/Button/Button';
import { FaChrome } from 'react-icons/fa';
import './ExtensionCTA.css';

const ExtensionCTA = () => {
  return (
    <section className="extension-cta">
      <div className="container">
        <div className="cta-card">
          <div className="cta-content">
            <h2 className="title-lg">Ready to land your next role?</h2>
            <p className="text-lead">
              Join thousands of students applying smarter with Finch. Download the Chrome extension and start auto-applying today.
            </p>
            <div className="cta-actions">
              <Button variant="primary" size="lg">
                <FaChrome style={{marginRight: '8px'}} /> Download Chrome Extension
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExtensionCTA;
