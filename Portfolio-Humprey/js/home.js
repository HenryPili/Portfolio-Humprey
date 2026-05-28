document.addEventListener('DOMContentLoaded', () => {
  // 1. TYPING SUBTITLE EFFECT
  const typingElement = document.getElementById('typingText');
  if (typingElement) {
    const words = ["Junior Web Developer", "Valorant Duelist", "Anime Enthusiast", "Creative Builder"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    const type = () => {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Delete faster
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 120; // Normal typing speed
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 1500; // Pause at the end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before starting next word
      }

      setTimeout(type, typeSpeed);
    };

    setTimeout(type, 1000); // Initial delay
  }

  // 2. VALORANT AGENT TAB SELECTOR
  const agentTabs = document.querySelectorAll('.v-tab');
  const agentContents = document.querySelectorAll('.v-agent-content');

  agentTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetAgent = tab.getAttribute('data-agent');
      
      // Reset active tabs
      agentTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Reset and trigger content display
      agentContents.forEach(content => {
        content.classList.remove('active');
        // Reset stat bar animations
        const bars = content.querySelectorAll('.v-bar-fill');
        bars.forEach(bar => {
          const widthVal = bar.style.width;
          bar.style.width = '0px'; // temporary reset
          setTimeout(() => {
            bar.style.width = widthVal; // re-trigger filling animation
          }, 50);
        });
      });

      const activeAgentElement = document.getElementById(`agent-${targetAgent}`);
      if (activeAgentElement) {
        activeAgentElement.classList.add('active');
      }
    });
  });

  // 3. ANIME SLIDER CAROUSEL
  const slides = document.querySelectorAll('.anime-slide');
  const arrowPrev = document.querySelector('.anime-arrow.prev');
  const arrowNext = document.querySelector('.anime-arrow.next');
  let currentSlide = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) {
        slide.classList.add('active');
      }
    });
  };

  if (arrowPrev && arrowNext && slides.length > 0) {
    arrowPrev.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    });

    arrowNext.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    });
    
    // Auto cycle anime slides every 10 seconds
    setInterval(() => {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }, 10000);
  }

  // 4. ANIMATED SKILLS METERS ON SCROLL
  const skillsSection = document.querySelector('.skills-section');
  const skillFills = document.querySelectorAll('.skill-fill');

  if (skillsSection && skillFills.length > 0) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-width');
            fill.style.width = targetWidth;
          });
          observer.unobserve(entry.target); // Animate once
        }
      });
    }, {
      threshold: 0.2
    });

    skillsObserver.observe(skillsSection);
  }

  // 5. CONTACT FORM VALIDATION & SIMULATION
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const submitBtnText = submitBtn.querySelector('.btn-text');
      const submitBtnIcon = submitBtn.querySelector('.btn-icon');
      
      const originalText = submitBtnText.textContent;
      const originalIcon = submitBtnIcon.innerHTML;

      // Loading state
      submitBtn.disabled = true;
      submitBtnText.textContent = "Transmitting...";
      submitBtnIcon.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i>`;
      formStatus.className = "form-status";
      formStatus.textContent = "";

      // Simulate a server transmitting lag (1.5 seconds)
      setTimeout(() => {
        const nameVal = document.getElementById('formName').value.trim();
        
        // Dynamic success prompt
        formStatus.classList.add('success');
        formStatus.innerHTML = `<i class="fa-solid fa-circle-check"></i> Transmission successful! Thank you, Agent <strong>${nameVal}</strong>. Humprey has received your signal.`;
        
        // Reset form inputs
        contactForm.reset();

        // Restore button state
        submitBtn.disabled = false;
        submitBtnText.textContent = originalText;
        submitBtnIcon.innerHTML = originalIcon;
      }, 1500);
    });
  }
});
