document.addEventListener('DOMContentLoaded', () => {

  // --- 1. DYNAMIC SVG GROWTH CHART TOOLTIPS ---
  const chartDots = document.querySelectorAll('.chart-dot');
  const chartTooltip = document.getElementById('chartTooltip');

  const timelineData = [
    {
      title: "🌱 Day 1: First Seeds",
      desc: "Started learning basic HTML tags and how web pages are structured. Everything was new and exciting!",
      score: "50% Growth"
    },
    {
      title: "🌿 Quiz Results",
      desc: "Passed quizzes on CSS layouts, flexbox, DOM manipulation, and JavaScript fundamentals.",
      score: "85% Growth"
    },
    {
      title: "🌻 Midterm Exams",
      desc: "Completed both written and lab midterm exams, demonstrating solid web development foundations.",
      score: "96% Growth"
    },
    {
      title: "🌼 Portfolio Bloom",
      desc: "Built this complete portfolio website — the full bloom of everything I've learned this semester.",
      score: "98% Growth"
    }
  ];

  if (chartDots.length > 0 && chartTooltip) {
    chartDots.forEach(dot => {
      dot.addEventListener('mouseenter', (e) => {
        const nodeIdx = parseInt(dot.getAttribute('data-node'));
        const info = timelineData[nodeIdx];
        
        // Highlight active dot
        chartDots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');

        // Populate tooltip contents
        chartTooltip.querySelector('.tooltip-title').textContent = info.title;
        chartTooltip.querySelector('.tooltip-desc').textContent = `"${info.desc}"`;
        chartTooltip.querySelector('.tooltip-score').innerHTML = `Growth: <strong>${info.score}</strong>`;

        // Position tooltip dynamically near node
        const dotRect = dot.getBoundingClientRect();
        const wrapperRect = dot.ownerSVGElement.parentNode.getBoundingClientRect();
        
        const topPos = dotRect.top - wrapperRect.top - 120; // 120px above dot
        const leftPos = dotRect.left - wrapperRect.left - 130 + dotRect.width / 2; // centered
        
        chartTooltip.style.top = `${topPos}px`;
        chartTooltip.style.left = `${leftPos}px`;
        chartTooltip.classList.add('active');
      });

      dot.addEventListener('mouseleave', () => {
        chartTooltip.classList.remove('active');
        dot.classList.remove('active');
      });
    });

    // Auto highlight last node (Portfolio) as initial state
    chartDots[chartDots.length - 1].classList.add('active');
  }

  // --- 2. SKILL BLOOM PERFORMANCE EVALUATOR ---
  const sliders = {
    html: document.getElementById('htmlSlider'),
    css: document.getElementById('cssSlider'),
    js: document.getElementById('jsSlider'),
    ui: document.getElementById('uiSlider')
  };

  const values = {
    html: document.getElementById('htmlVal'),
    css: document.getElementById('cssVal'),
    js: document.getElementById('jsVal'),
    ui: document.getElementById('uiVal')
  };

  const resultsAvg = document.getElementById('resultsAvg');
  const resultsRankName = document.getElementById('resultsRankName');
  const resultsComment = document.getElementById('resultsComment');
  const rankIcon = document.getElementById('rankIcon');
  const rankHexagon = document.querySelector('.rank-hexagon');

  const updateSimulation = () => {
    const htmlVal = parseInt(sliders.html.value);
    const cssVal = parseInt(sliders.css.value);
    const jsVal = parseInt(sliders.js.value);
    const uiVal = parseInt(sliders.ui.value);

    // Update real-time label values
    values.html.textContent = `${htmlVal}%`;
    values.css.textContent = `${cssVal}%`;
    values.js.textContent = `${jsVal}%`;
    values.ui.textContent = `${uiVal}%`;

    // Compute average
    const average = (htmlVal + cssVal + jsVal + uiVal) / 4;
    resultsAvg.textContent = `${average.toFixed(1)}%`;

    // Compute growth rank
    let rankName = 'GROWING SEEDLING 🌱';
    let iconClass = 'fa-solid fa-seedling';
    let comment = '';
    let themeColor = 'var(--text-muted)';
    let glowShadow = 'none';

    if (average >= 95) {
      rankName = 'FULL BLOOM DAISY 🌼';
      iconClass = 'fa-solid fa-sun';
      comment = "Absolutely flourishing! Your skills are in magnificent full bloom — a stunning daisy in the garden of web development!";
      themeColor = 'var(--daisy-gold)';
      glowShadow = 'var(--shadow-glow-yellow)';
    } else if (average >= 85) {
      rankName = 'BLOOMING FLOWER 🌻';
      iconClass = 'fa-solid fa-leaf';
      comment = "Blooming beautifully! Your skills are opening up like a sunflower reaching for the sky. Keep growing!";
      themeColor = 'var(--leaf-green)';
      glowShadow = 'var(--shadow-glow-green)';
    } else if (average >= 70) {
      rankName = 'GROWING STEM 🌿';
      iconClass = 'fa-solid fa-spa';
      comment = "Strong and growing! Your stem is sturdy and your leaves are spreading. You're well on your way to blooming.";
      themeColor = 'var(--leaf-light)';
      glowShadow = 'var(--shadow-glow-green)';
    } else {
      rankName = 'YOUNG SEEDLING 🌱';
      iconClass = 'fa-solid fa-seedling';
      comment = "Every great garden starts with a seed! Keep watering your skills with practice and watch yourself grow.";
      themeColor = 'var(--text-muted)';
      glowShadow = 'none';
    }

    // Apply styles dynamically
    resultsRankName.textContent = rankName;
    resultsRankName.style.color = themeColor;
    resultsComment.textContent = `"${comment}"`;
    
    // Change Icon & Hexagon glows
    if (rankIcon) {
      rankIcon.className = iconClass;
      rankIcon.style.color = themeColor;
    }
    if (rankHexagon) {
      rankHexagon.style.borderColor = themeColor;
      rankHexagon.style.boxShadow = glowShadow;
      rankHexagon.style.background = `rgba(${average >= 95 ? '245, 200, 66' : average >= 85 ? '90, 143, 78' : '139, 195, 74'}, 0.12)`;
    }
  };

  // Bind input listeners on sliders
  if (sliders.html && sliders.css && sliders.js && sliders.ui) {
    Object.keys(sliders).forEach(key => {
      sliders[key].addEventListener('input', updateSimulation);
    });
    
    // Initial run
    updateSimulation();
  }

  // --- 3. EXAM IMAGE VIEWER MODAL ---
  const quizModal = document.getElementById('quizModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalInner = document.getElementById('modalInner');

  const openModal = (imgSrc, titleText) => {
    if(!quizModal) return;
    modalInner.innerHTML = `
      <div style="text-align: center;">
        <h2 style="font-family: var(--font-heading); color: var(--leaf-green); margin-bottom: 15px;">${titleText}</h2>
        <img src="${imgSrc}" style="display: block; margin: 0 auto; max-width: 100%; max-height: 65vh; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); object-fit: contain;">
      </div>
    `;
    quizModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if(!quizModal) return;
    quizModal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalInner.innerHTML = '';
    }, 400);
  };

  if (modalOverlay && modalCloseBtn) {
    modalOverlay.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Hook all mock browsers to open the viewer
  const examBrowsers = document.querySelectorAll('.mock-browser');
  examBrowsers.forEach(browser => {
    browser.style.cursor = 'pointer'; // add pointer cursor
    browser.addEventListener('click', (e) => {
      // Don't open modal if clicking carousel controls
      if (e.target.closest('.carousel-btn') || e.target.closest('.carousel-dots')) {
        return;
      }
      
      const activeSlide = browser.querySelector('.carousel-slide.active');
      const standardImg = browser.querySelector('.browser-body > img');
      const img = activeSlide || standardImg;
      
      const titleContainer = browser.closest('.t-card-body');
      const title = titleContainer ? titleContainer.querySelector('h2').textContent : 'Exam Document';
      
      if (img) {
        openModal(img.src, title);
      }
    });
  });

  // --- CAROUSEL LOGIC ---
  const carousel = document.getElementById('midtermLabCarousel');
  if (carousel) {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.dot');
    const nextBtn = carousel.querySelector('.next');
    const prevBtn = carousel.querySelector('.prev');
    let currentIndex = 0;
    let autoPlayInterval;

    const showSlide = (index) => {
      slides.forEach((slide, i) => {
        if (i === index) {
          slide.style.opacity = '1';
          slide.classList.add('active');
          dots[i].style.background = 'rgba(255,255,255,0.9)';
          dots[i].classList.add('active');
        } else {
          slide.style.opacity = '0';
          slide.classList.remove('active');
          dots[i].style.background = 'rgba(255,255,255,0.4)';
          dots[i].classList.remove('active');
        }
      });
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    };

    const prevSlide = () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    };

    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      autoPlayInterval = setInterval(nextSlide, 3500); // 3.5s autoplay
    };

    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      nextSlide();
      resetAutoPlay();
    });

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      prevSlide();
      resetAutoPlay();
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = index;
        showSlide(currentIndex);
        resetAutoPlay();
      });
    });

    // Start autoplay
    resetAutoPlay();
  }

});
