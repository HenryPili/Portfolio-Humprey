document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking outside or on a link
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      }
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // 2. Header Scroll Effect
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 3. Highlight Active Nav Link
  const currentPath = window.location.pathname;
  const pageName = currentPath.split('/').pop() || 'index.html';
  const navItems = document.querySelectorAll('.nav-links li');
  
  navItems.forEach(item => {
    const link = item.querySelector('a');
    if (link) {
      const linkPath = link.getAttribute('href');
      if (linkPath === pageName || (pageName === '' && linkPath === 'index.html')) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    }
  });

  // 4. Custom Mouse Cursor Follower (Lerp Interpolation)
  const cursor = document.querySelector('.custom-cursor');
  const cursorDot = document.querySelector('.custom-cursor-dot');
  
  if (cursor && cursorDot && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0; // Target coordinates
    let cursorX = 0, cursorY = 0; // Current cursor coordinates
    let dotX = 0, dotY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Make cursor visible
      cursor.style.opacity = '1';
      cursorDot.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });

    // Animate cursor using linear interpolation (lerp) for smooth trailing
    const animateCursor = () => {
      // Lerp calculations: current + (target - current) * speed
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      dotX += (mouseX - dotX) * 0.35;
      dotY += (mouseY - dotY) * 0.35;

      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      cursorDot.style.left = `${dotX}px`;
      cursorDot.style.top = `${dotY}px`;

      requestAnimationFrame(animateCursor);
    };
    
    animateCursor();

    // Scale cursor on interactive elements hover
    const interactables = 'a, button, input, textarea, select, .gallery-item, .filter-btn';
    document.querySelectorAll(interactables).forEach(element => {
      element.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.6)';
        cursor.style.backgroundColor = 'rgba(245, 200, 66, 0.1)';
        cursor.style.borderColor = 'var(--leaf-green)';
      });
      element.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.borderColor = 'var(--daisy-gold)';
      });
    });
  }

  // 5. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal only once
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }

  // 6. Floating Daisy Particles Generator
  const particleContainer = document.getElementById('daisyParticles');
  if (particleContainer) {
    const daisyEmojis = ['🌼', '🌸', '🌿', '🍃', '✿', '❀', '🌻', '💮'];
    const particleCount = 12;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('daisy-particle');
      particle.textContent = daisyEmojis[Math.floor(Math.random() * daisyEmojis.length)];
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
      particle.style.animationDuration = `${10 + Math.random() * 15}s`;
      particle.style.animationDelay = `${Math.random() * 12}s`;
      particle.style.opacity = '0';
      particleContainer.appendChild(particle);
    }
  }
});
