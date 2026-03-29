import React, { useState } from 'react';
import Button from '../../components/Button/Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="title-lg">Let's build a smarter <span className="gradient-text">future.</span></h2>
          <p className="text-lead">
            Have questions about Finch? Want to partner with us or bring our platform to your university? Drop us a line.
          </p>
          <div className="contact-emails">
            <div className="contact-email">
              <strong>Nicanor Garza-Zazueta</strong>
              <a href="mailto:nicanor14gz@tamu.edu">nicanor14gz@tamu.edu</a>
            </div>
            <div className="contact-email">
              <strong>Jose Tirado</strong>
              <a href="mailto:jmtirador@tamu.edu">jmtirador@tamu.edu</a>
            </div>
            <div className="contact-email">
              <strong>Carlos Luna Pena</strong>
              <a href="mailto:carlunpen@tamu.edu">carlunpen@tamu.edu</a>
            </div>
          </div>
        </div>
        
        <div className="contact-form-card glass">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h3>Message Sent!</h3>
              <p>We've received your request and will get back to you shortly.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  required 
                  value={formData.name} 
                  onChange={e => setFormData({...formData, name: e.target.value})} 
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  required 
                  rows="4"
                  value={formData.message} 
                  onChange={e => setFormData({...formData, message: e.target.value})} 
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <Button variant="primary" size="lg" type="submit" className="submit-btn" style={{width: '100%'}}>Send Message</Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
