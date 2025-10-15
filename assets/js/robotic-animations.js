// NeuroNex Premium Robotic Animations 2025
class RoboticAnimations {
  constructor() {
    this.init();
  }

  init() {
    this.setupLoadingScreen();
    this.setupNeuralNetwork();
    this.setupScrollAnimations();
    this.setupInteractiveEffects();
    this.setupParticleSystem();
    this.setupTypingEffects();
    this.setupScrollProgress();
  }

  // Loading Screen
  setupLoadingScreen() {
    window.addEventListener('load', () => {
      const loadingScreen = document.querySelector('.loading-screen');
      if (loadingScreen) {
        setTimeout(() => {
          loadingScreen.style.opacity = '0';
          setTimeout(() => {
            loadingScreen.style.display = 'none';
          }, 500);
        }, 2000);
      }
    });
  }

  // Neural Network Animation
  setupNeuralNetwork() {
    const neuralContainer = document.querySelector('.neural-network');
    if (!neuralContainer) return;

    // Create neural nodes
    const nodes = [];
    const connections = [];
    const numNodes = 50;

    for (let i = 0; i < numNodes; i++) {
      const node = document.createElement('div');
      node.className = 'neural-node';
      node.style.left = Math.random() * 100 + '%';
      node.style.top = Math.random() * 100 + '%';
      node.style.animationDelay = Math.random() * 2 + 's';
      
      neuralContainer.appendChild(node);
      nodes.push(node);
    }

    // Create connections between nodes
    setInterval(() => {
      this.createNeuralConnection(nodes);
    }, 1000);
  }

  createNeuralConnection(nodes) {
    const neuralContainer = document.querySelector('.neural-network');
    if (!neuralContainer || nodes.length < 2) return;

    const node1 = nodes[Math.floor(Math.random() * nodes.length)];
    const node2 = nodes[Math.floor(Math.random() * nodes.length)];

    if (node1 === node2) return;

    const connection = document.createElement('div');
    connection.className = 'neural-connection';

    const rect1 = node1.getBoundingClientRect();
    const rect2 = node2.getBoundingClientRect();
    const containerRect = neuralContainer.getBoundingClientRect();

    const x1 = rect1.left + rect1.width / 2 - containerRect.left;
    const y1 = rect1.top + rect1.height / 2 - containerRect.top;
    const x2 = rect2.left + rect2.width / 2 - containerRect.left;
    const y2 = rect2.top + rect2.height / 2 - containerRect.top;

    const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

    connection.style.width = length + 'px';
    connection.style.left = x1 + 'px';
    connection.style.top = y1 + 'px';
    connection.style.transform = `rotate(${angle}deg)`;
    connection.style.transformOrigin = '0 50%';

    neuralContainer.appendChild(connection);

    setTimeout(() => {
      if (connection.parentNode) {
        connection.parentNode.removeChild(connection);
      }
    }, 3000);
  }

  // Scroll Animations
  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.card-premium, .holographic-card, .btn-premium').forEach(el => {
      observer.observe(el);
    });
  }

  // Interactive Effects
  setupInteractiveEffects() {
    // Mouse move glow effect
    document.addEventListener('mousemove', (e) => {
      const cursor = document.querySelector('.cursor-glow');
      if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'cursor-glow';
        newCursor.style.cssText = `
          position: fixed;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,255,255,0.3) 0%, transparent 70%);
          pointer-events: none;
          z-index: 9998;
          transition: transform 0.1s ease;
        `;
        document.body.appendChild(newCursor);
      }

      const cursorGlow = document.querySelector('.cursor-glow');
      cursorGlow.style.left = e.clientX - 10 + 'px';
      cursorGlow.style.top = e.clientY - 10 + 'px';
    });

    // Parallax effect for hero sections
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-element');
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    });
  }

  // Particle System
  setupParticleSystem() {
    const particleContainer = document.querySelector('.particle-system');
    if (!particleContainer) return;

    const particles = [];
    const maxParticles = 50;

    for (let i = 0; i < maxParticles; i++) {
      this.createParticle(particleContainer, particles);
    }

    setInterval(() => {
      particles.forEach(particle => {
        particle.y -= particle.speed;
        particle.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
        
        if (particle.y < -10) {
          particle.y = window.innerHeight + 10;
          particle.x = Math.random() * window.innerWidth;
        }
      });
    }, 50);
  }

  createParticle(container, particles) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: 2px;
      height: 2px;
      background: rgba(0, 255, 255, 0.6);
      border-radius: 50%;
      box-shadow: 0 0 6px rgba(0, 255, 255, 0.6);
    `;
    
    particle.x = Math.random() * window.innerWidth;
    particle.y = Math.random() * window.innerHeight;
    particle.speed = Math.random() * 2 + 0.5;
    
    particle.style.transform = `translate(${particle.x}px, ${particle.y}px)`;
    
    container.appendChild(particle);
    particles.push(particle);
  }

  // Typing Effects
  setupTypingEffects() {
    const typingElements = document.querySelectorAll('.typing-effect');
    
    typingElements.forEach(element => {
      const text = element.textContent;
      element.textContent = '';
      
      let index = 0;
      const typeInterval = setInterval(() => {
        element.textContent += text[index];
        index++;
        
        if (index >= text.length) {
          clearInterval(typeInterval);
        }
      }, 100);
    });
  }

  // Scroll Progress Bar
  setupScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.body.offsetHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      progressBar.style.width = scrollPercent + '%';
    });
  }

  // Robotic Glitch Effect
  addGlitchEffect(element) {
    const originalText = element.textContent;
    const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    setInterval(() => {
      let glitchedText = '';
      for (let i = 0; i < originalText.length; i++) {
        if (Math.random() > 0.9) {
          glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        } else {
          glitchedText += originalText[i];
        }
      }
      element.textContent = glitchedText;
      
      setTimeout(() => {
        element.textContent = originalText;
      }, 100);
    }, 3000);
  }

  // Energy Beam Animation
  createEnergyBeam(parent) {
    const beam = document.createElement('div');
    beam.className = 'energy-beam';
    beam.style.cssText = `
      position: absolute;
      width: 2px;
      height: 100px;
      background: linear-gradient(to bottom, transparent, #00ffff, transparent);
      animation: beam-pulse 2s ease-in-out infinite;
      opacity: 0.7;
    `;
    
    parent.appendChild(beam);
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes beam-pulse {
        0%, 100% { opacity: 0.3; transform: scaleY(0.5); }
        50% { opacity: 1; transform: scaleY(1); }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new RoboticAnimations();
});

// Additional utility functions
const RoboticUtils = {
  // Smooth scroll to section
  scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  },

  // Toggle dark mode (if needed)
  toggleTheme() {
    document.body.classList.toggle('light-theme');
  },

  // Add loading state to buttons
  addLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'PROCESSING...';
    button.disabled = true;
    button.style.opacity = '0.7';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      button.style.opacity = '1';
    }, 2000);
  }
};

// Export for global use
window.RoboticAnimations = RoboticAnimations;
window.RoboticUtils = RoboticUtils;