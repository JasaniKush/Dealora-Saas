'use client';

import { useEffect } from 'react';

export default function LandingClient() {
  useEffect(() => {
    // --- Scroll Reveal via IntersectionObserver ---
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate only once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach((el) => observer.observe(el));

    // --- Mobile Hamburger Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    const handleHamburgerClick = () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    };

    const handleLinkClick = () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    };

    if (hamburger && navLinks) {
      hamburger.addEventListener('click', handleHamburgerClick);
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', handleLinkClick);
      });
    }

    // --- Navbar shadow on scroll ---
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (window.scrollY > 10) {
        if (navbar) navbar.style.boxShadow = '0 2px 16px rgba(0,0,0,0.06)';
      } else {
        if (navbar) navbar.style.boxShadow = 'none';
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      if (hamburger) hamburger.removeEventListener('click', handleHamburgerClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return null; // This component only handles side effects
}
