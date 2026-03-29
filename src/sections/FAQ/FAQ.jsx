import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './FAQ.css';

const faqs = [
  {
    question: "Do I have to manually copy and paste my information?",
    answer: "No. Once you connect your LinkedIn profile, Finch's Chrome extension automatically detects applications on ATS platforms and fills everything in for you in one click."
  },
  {
    question: "Which platforms does Finch support?",
    answer: "Finch currently supports major ATS platforms including Greenhouse, Lever, and Workday, which cover the vast majority of tech and engineering roles."
  },
  {
    question: "Does Finch auto-submit applications without me knowing?",
    answer: "No. Finch is not an auto-apply bot. It stops at the final review page so you remain in complete control before submitting."
  },
  {
    question: "Is the generated resume ATS-friendly?",
    answer: "Yes. Finch uses high-signal data to generate clean, professional, ATS-optimized materials specifically tailored to each job description, increasing your interview odds."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section section-bg">
      <div className="container faq-container">
        <div className="faq-header text-center">
          <h2 className="title-lg">Frequently Asked <span className="gradient-text">Questions</span></h2>
          <p className="text-lead">Everything you need to know about optimizing your application process.</p>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              className={`faq-item glass ${activeIndex === index ? 'active' : ''}`} 
              key={index}
            >
              <button 
                className="faq-question" 
                onClick={() => toggleAccordion(index)}
              >
                <span>{faq.question}</span>
                <FaChevronDown className="faq-icon" />
              </button>
              <div 
                className="faq-answer-wrapper"
                style={{ 
                  maxHeight: activeIndex === index ? '500px' : '0',
                  opacity: activeIndex === index ? 1 : 0
                }}
              >
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
