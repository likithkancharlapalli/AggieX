import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  return (
    <button 
      className={`finch-btn finch-btn-${variant} finch-btn-${size} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
