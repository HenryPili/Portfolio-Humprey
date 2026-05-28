document.addEventListener('DOMContentLoaded', () => {

  // --- 1. DYNAMIC SVG GROWTH CHART TOOLTIPS ---
  const chartDots = document.querySelectorAll('.chart-dot');
  const chartTooltip = document.getElementById('chartTooltip');

  const timelineData = [
    {
      title: "Day 1: Structural Basics",
      desc: "Discovered semantic layouts, learning how elements align logically inside templates.",
      score: "50% Competency"
    },
    {
      title: "Quiz Milestones: Flex & DOM",
      desc: "Mastered 2D grid systems, bubbling event captures, and real-time form inputs.",
      score: "85% Competency"
    },
    {
      title: "Midterms: Flight Booking",
      desc: "Engineered multi-page booking flows and an interactive plane seating module.",
      score: "96% Competency"
    },
    {
      title: "Finals: Gamer Analytics Hub",
      desc: "Architected modern stat dashboards using pure CSS vector structures.",
      score: "98% Competency"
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
        chartTooltip.querySelector('.tooltip-score').innerHTML = `Competency: <strong>${info.score}</strong>`;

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

    // Auto highlight last node (Finals) as initial state, but hide tooltip until hover
    chartDots[chartDots.length - 1].classList.add('active');
  }

  // --- 2. VALORANT TACTICAL PERFORMANCE SIMULATOR ---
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

    // Compute Valorant developer rank stats
    let rankName = 'PLATINUM INITIATE';
    let iconClass = 'fa-solid fa-user-gear';
    let comment = '';
    let themeColor = 'var(--text-muted)';
    let glowShadow = 'none';

    if (average >= 95) {
      rankName = 'S-TIER RADIANT DEVELOPER';
      iconClass = 'fa-solid fa-crown';
      comment = "God-Tier execution! Structural logic and responsive layers operate at unmatched optimization. Master status secured!";
      themeColor = 'var(--accent-red)';
      glowShadow = 'var(--glow-red)';
    } else if (average >= 85) {
      rankName = 'IMMORTAL FRONTEND DUELIST';
      iconClass = 'fa-solid fa-shield-halved';
      comment = "Sensational coding caliber! Combines robust asynchronous mechanics with gorgeous cinematic animations smoothly.";
      themeColor = 'var(--accent-purple)';
      glowShadow = 'var(--glow-purple)';
    } else if (average >= 70) {
      rankName = 'DIAMOND ANALYST';
      iconClass = 'fa-solid fa-star';
      comment = "Highly capable front-end architect. Solid structural responsiveness across complex device viewports.";
      themeColor = 'var(--accent-cyan)';
      glowShadow = 'var(--glow-cyan)';
    } else {
      rankName = 'GOLD CALIBRATOR';
      iconClass = 'fa-solid fa-bolt';
      comment = "Core calibration mode. Practice flex alignments and JavaScript async loop scopes to upgrade your developer rank.";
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
      rankHexagon.style.background = `rgba(${average >= 95 ? '255, 70, 85' : average >= 85 ? '123, 44, 183' : '0, 245, 212'}, 0.12)`;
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
});
