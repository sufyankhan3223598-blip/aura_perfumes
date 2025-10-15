// Enhanced Animation System for NeuroNex

class EnhancedAnimationSystem {
  constructor() {
    this.init();
  }

  init() {
    this.setupEnhancedLoader();
    this.setupScrollAnimations();
    this.setupCardConnections();
    this.setupParticleSystem();
    this.setupHoverEffects();
    this.setupIntersectionObserver();
    this.setupEnhancedNavigation();
  }

  // Enhanced Premium Loader
  setupEnhancedLoader() {
    const loader = document.querySelector('.enhanced-loader');
    if (!loader) return;

    const progressFill = loader.querySelector('.progress-fill');
    const loadingText = loader.querySelector('.loading-text');
    const steps = [
      'INITIALIZING NEURAL NETWORKS...',
      'LOADING AI MODULES...',
      'CONNECTING TO QUANTUM PROCESSORS...',
      'PREMIUM EXPERIENCE READY'
    ];

    let progress = 0;
    let stepIndex = 0;

    const loadingInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress > 100) progress = 100;

      progressFill.style.width = `${progress}%`;

      if (progress >= 25 && stepIndex === 0) {
        loadingText.textContent = steps[++stepIndex];
      } else if (progress >= 50 && stepIndex === 1) {
        loadingText.textContent = steps[++stepIndex];
      } else if (progress >= 75 && stepIndex === 2) {
        loadingText.textContent = steps[++stepIndex];
      }

      if (progress >= 100) {
        clearInterval(loadingInterval);
        setTimeout(() => {
          this.hideLoader();
        }, 500);
      }
    }, 100);
  }

  hideLoader() {
    const loader = document.querySelector('.enhanced-loader');
    if (loader) {
      loader.classList.add('loader-hide');
      setTimeout(() => {
        loader.style.display = 'none';
      }, 800);
    }
  }

  // Enhanced Scroll Animations
  setupScrollAnimations() {
    window.addEventListener('scroll', () => {
      const scrollProgress = window.pageYOffset / (document.body.scrollHeight - window.innerHeight);
      document.querySelector('.scroll-progress').style.width = `${scrollProgress * 100}%`;
      
      // Parallax effects
      this.updateParallaxElements();
    });
  }

  updateParallaxElements() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-element');
    
    parallaxElements.forEach(element => {
      const speed = parseFloat(element.dataset.speed) || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }

  // Enhanced Card Connections
  setupCardConnections() {
    const cards = document.querySelectorAll('.enhanced-card');
    if (cards.length < 2) return;

    // Create connection lines between cards
    cards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        this.highlightConnectedCards(index);
      });

      card.addEventListener('mouseleave', () => {
        this.resetCardConnections();
      });
    });
  }

  highlightConnectedCards(activeIndex) {
    const cards = document.querySelectorAll('.enhanced-card');
    cards.forEach((card, index) => {
      if (index !== activeIndex) {
        card.style.transform = 'scale(0.95)';
        card.style.opacity = '0.7';
      }
    });
  }

  resetCardConnections() {
    const cards = document.querySelectorAll('.enhanced-card');
    cards.forEach(card => {
      card.style.transform = '';
      card.style.opacity = '';
    });
  }

  // Enhanced Particle System
  setupParticleSystem() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    `;
    document.body.appendChild(particleContainer);

    this.createParticles(particleContainer);
  }

  createParticles(container) {
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
      setTimeout(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
          position: absolute;
          width: 2px;
          height: 2px;
          background: #00ffff;
          border-radius: 50%;
          left: ${Math.random() * 100}%;
          animation: particle-float ${5 + Math.random() * 5}s linear infinite;
          animation-delay: ${Math.random() * 2}s;
        `;
        container.appendChild(particle);
      }, i * 100);
    }
  }

  // Enhanced Hover Effects
  setupHoverEffects() {
    // Enhanced card hover effects
    const cards = document.querySelectorAll('.enhanced-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // Enhanced button hover effects
    const buttons = document.querySelectorAll('.enhanced-btn');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
      });

      button.addEventListener('mouseleave', () => {
        button.style.transform = '';
      });
    });
  }

  // Enhanced Intersection Observer
  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Add staggered animation for child elements
          const children = entry.target.querySelectorAll('.stagger-item');
          children.forEach((child, index) => {
            setTimeout(() => {
              child.style.animationDelay = `${index * 0.1}s`;
              child.classList.add('visible');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    // Observe all animation elements
    const animationElements = document.querySelectorAll('.fade-in-up, .slide-in-left, .slide-in-right');
    animationElements.forEach(el => observer.observe(el));
  }

  // Enhanced Navigation
  setupEnhancedNavigation() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Enhanced scroll spy
    window.addEventListener('scroll', () => {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-link');
      
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }

  // Enhanced loading states
  showLoadingState(element) {
    element.classList.add('loading-shimmer');
    element.style.pointerEvents = 'none';
  }

  hideLoadingState(element) {
    element.classList.remove('loading-shimmer');
    element.style.pointerEvents = '';
  }

  // Enhanced smooth transitions
  smoothTransition(from, to) {
    from.style.opacity = '0';
    setTimeout(() => {
      from.style.display = 'none';
      to.style.display = 'block';
      to.style.opacity = '0';
      setTimeout(() => {
        to.style.opacity = '1';
      }, 50);
    }, 300);
  }
}

// Enhanced typing effect
class EnhancedTypingEffect {
  constructor(element, text, speed = 100) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.index = 0;
    this.type();
  }

  type() {
    if (this.index < this.text.length) {
      this.element.textContent += this.text.charAt(this.index);
      this.index++;
      setTimeout(() => this.type(), this.speed);
    }
  }
}

// Initialize enhanced animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new EnhancedAnimationSystem();
  
  // Initialize typing effects
  const typingElements = document.querySelectorAll('.typing-effect');
  typingElements.forEach(element => {
    const text = element.textContent;
    element.textContent = '';
    new EnhancedTypingEffect(element, text, 150);
  });
});

// Enhanced utility functions
const EnhancedUtils = {
  scrollToSection: (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  },

  animateCounter: (element, start, end, duration) => {
    const startTime = performance.now();
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }
};

// Export for global use
window.EnhancedUtils = EnhancedUtils;