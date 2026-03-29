import React from 'react';
import { FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import Button from '../Button/Button';
import LogoImg from '../../logo/Logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <a href="/" className="footer-brand-logo">
            <img src={LogoImg} alt="Finch Logo" className="logo-img" style={{ height: '40px', objectFit: 'contain', marginBottom: '1rem' }} />
          </a>
          <p className="footer-tagline">Fewer Applications. More Interviews.</p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>

        <div className="footer-links">
          <div className="link-col">
            <h4>Product</h4>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#extension">Chrome Extension</a>
          </div>
          <div className="link-col">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#share" className="share-link" onClick={(e) => {
              e.preventDefault();
              navigator.clipboard.writeText(window.location.href);
              alert("Copied link to share with friends!");
            }}>Share with friends</a>
          </div>
          <div className="link-col newsletter">
            <h4>Stay Updated</h4>
            <p>Get the latest on smarter applying.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <Button variant="primary" type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Finch. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
