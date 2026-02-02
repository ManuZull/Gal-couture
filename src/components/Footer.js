// src/components/Footer.js
import React from 'react';
import '../styles/Footer.css'; // Updated import path

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <p>&copy; {new Date().getFullYear()} GAL Couture. All rights reserved.</p>        
      </div>
    </footer>
  );
}