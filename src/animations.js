import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  console.log("🍏 Apple-Level GSAP Animations initialized!");

  // 1. Navbar Glassmorphism scroll effect
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('shadow-md', 'backdrop-blur-xl', 'bg-cream/90');
      nav.classList.remove('bg-cream/95');
    } else {
      nav.classList.remove('shadow-md', 'backdrop-blur-xl', 'bg-cream/90');
      nav.classList.add('bg-cream/95');
    }
  });

  // 2. Hero Section - Parallax and Floating Fade In
  gsap.from("h2", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    delay: 0.2
  });
  
  gsap.from(".hero-tagline", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    delay: 0.4
  });

  gsap.from(".hero-btn", {
    y: 30,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    stagger: 0.2,
    delay: 0.6
  });

  gsap.to(".animate-float", {
    y: -30,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // 3. Trust Section - Staggered ScrollTrigger
  const trustBoxes = gsap.utils.toArray('.trust-box');
  if(trustBoxes.length) {
    gsap.from(trustBoxes, {
      scrollTrigger: {
        trigger: "#trust",
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out"
    });
  }

  // 4. Cakes Gallery ScrollTrigger
  // Wait for cakes to be injected into DOM by script.js
  setTimeout(() => {
      const cakes = gsap.utils.toArray('.cake-card');
      if(cakes.length) {
        gsap.from(cakes, {
          scrollTrigger: {
            trigger: "#cakes-grid",
            start: "top 80%"
          },
          y: 60,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.2)"
        });
      }
  }, 500);

  // 4. Contact Form - Entrance
  gsap.from("#contact h3, #contact p, #contact a", {
    scrollTrigger: {
      trigger: "#contact",
      start: "top 85%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power2.out"
  });
}

// Call immediately if DOM is ready, otherwise wait for load
if (document.readyState === 'loading') {    
    window.addEventListener('load', () => setTimeout(initAnimations, 100));
} else {
    setTimeout(initAnimations, 100);
}
