document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const navbar = document.querySelector('.navbar-collapse');
        if (navbar && navbar.classList.contains('show')) {
          navbar.classList.remove('show');
        }
      }
    });
  });

  // Form submission handling
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // In a real implementation, you would send the form data to a server here
      alert('Спасибо за ваше сообщение! Я свяжусь с вами в ближайшее время.');
      form.reset();
    });
  }

  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Add animation to elements when they come into view
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.skill-category, .project-card, .about-content');
    
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  };

  // Set initial state for animated elements
  const setInitialAnimationState = () => {
    const elements = document.querySelectorAll('.skill-category, .project-card, .about-content');
    elements.forEach(element => {
      element.style.transition = "all 0.6s ease";
      element.style.opacity = "0";
      element.style.transform = "translateY(30px)";
    });
  };

  // Initialize animations
  setInitialAnimationState();
  window.addEventListener('scroll', animateOnScroll);
  // Trigger once on load
  animateOnScroll();

  // Add hover effects to buttons and cards
  const addHoverEffects = () => {
    const buttons = document.querySelectorAll('.btn');
    const cards = document.querySelectorAll('.project-card, .skill-category');
    
    buttons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
      });
    });
    
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  };

  // Initialize hover effects
  addHoverEffects();
});