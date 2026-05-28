document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. GALLERY FILTER SYSTEM ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active classes on filter tabs
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        // Simple fade grid filter logic
        const itemCategory = item.getAttribute('data-category');
        
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'flex';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // --- 2. QUIZ REVIEW DATA & SYSTEM ---
  const quizData = {
    q1: {
      title: "Quiz 1: CSS Layouts & Alignment Systems",
      score: "10 / 10",
      week: "Week 4 Academic Assessment",
      questions: [
        {
          num: 1,
          q: "What is the difference between justify-content and align-items in a Flexbox layout?",
          choices: [
            { text: "justify-content aligns along the main-axis; align-items aligns along the cross-axis.", status: "correct" },
            { text: "justify-content aligns along the cross-axis; align-items aligns along the main-axis.", status: "incorrect" },
            { text: "They perform identical alignments but grid-gap handles spacing.", status: "incorrect" }
          ],
          explanation: "In standard Flexbox, the main-axis corresponds to the flex-direction (default: row). justify-content handles spacing horizontally while align-items aligns vertically on the cross-axis."
        },
        {
          num: 2,
          q: "When defining 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))', what occurs?",
          choices: [
            { text: "The browser limits columns to exactly 250px inside standard grids.", status: "incorrect" },
            { text: "It creates responsive columns that wrap automatically based on viewport size, scaling from 250px to fill empty space.", status: "correct" },
            { text: "Columns require media query overrides to prevent overlap on smaller screens.", status: "incorrect" }
          ],
          explanation: "The minmax and auto-fit keywords create extremely robust fluid column setups, wrapping blocks without any strict media query declarations. A foundational responsive mechanism!"
        }
      ]
    },
    q2: {
      title: "Quiz 2: DOM Operations & Event Interactivity",
      score: "9 / 10",
      week: "Week 9 Academic Assessment",
      questions: [
        {
          num: 1,
          q: "Which method is the most memory-efficient for adding click listeners to 100 separate card elements?",
          choices: [
            { text: "Looping through all elements and attaching individual .addEventListener click nodes to each.", status: "incorrect" },
            { text: "Applying event delegation by attaching a single click listener to their shared parent container and checking e.target.", status: "correct" },
            { text: "Hardcoding onClick attributes inside every individual HTML element in raw layout formats.", status: "incorrect" }
          ],
          explanation: "Event delegation leverages standard browser event propagation. By binding a single listener to the parent element, the system processes child clicks seamlessly, reducing memory allocations."
        },
        {
          num: 2,
          q: "What is the key purpose of e.preventDefault() inside a form's 'submit' event handler?",
          choices: [
            { text: "It clears all inputs inside text fields and redirects parameters back.", status: "incorrect" },
            { text: "It stops the browser's default reload/redirect process, allowing JS validation and async server actions.", status: "correct" },
            { text: "It halts all event bubbling chains across parent elements instantly.", status: "incorrect" }
          ],
          explanation: "Forms by default trigger a page refresh upon submission. Standard modern Single Page App (SPA) dynamics or dynamic form validations require this call to allow smooth JS transmissions."
        }
      ]
    }
  };

  // --- 3. MODAL CONTROLS ---
  const quizModal = document.getElementById('quizModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalInner = document.getElementById('modalInner');

  const openModal = () => {
    quizModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // lock background scroll
  };

  const closeModal = () => {
    quizModal.classList.remove('active');
    document.body.style.overflow = ''; // restore background scroll
    // reset contents after animation transitions
    setTimeout(() => {
      modalInner.innerHTML = '';
    }, 400);
  };

  if (modalOverlay && modalCloseBtn) {
    modalOverlay.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Hook launcher click onto Quiz gallery items
  const quizItems = document.querySelectorAll('.gallery-item[data-category="quiz"]');
  quizItems.forEach(item => {
    item.addEventListener('click', () => {
      const quizId = item.getAttribute('data-quiz-id');
      const data = quizData[quizId];
      if (data) {
        renderQuizReview(quizId, data);
        openModal();
      }
    });
  });

  // --- 4. DYNAMIC MODAL RENDER (REVIEW SCREEN) ---
  const renderQuizReview = (quizId, data) => {
    let questionsHtml = '';
    
    data.questions.forEach(qItem => {
      let choicesHtml = '';
      qItem.choices.forEach(opt => {
        choicesHtml += `
          <div class="modal-ans-option ${opt.status}">
            <i class="fa-solid ${opt.status === 'correct' ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
            ${opt.text}
          </div>
        `;
      });

      questionsHtml += `
        <div class="modal-q-item">
          <div class="modal-q-title">
            <span>Q${qItem.num}.</span>
            <span>${qItem.q}</span>
          </div>
          <div class="modal-answer-grid">
            ${choicesHtml}
          </div>
          <div class="modal-explanation">
            <strong><i class="fa-solid fa-circle-info text-gradient-cyan"></i> Explanation:</strong> ${qItem.explanation}
          </div>
        </div>
      `;
    });

    modalInner.innerHTML = `
      <div class="modal-header">
        <div class="modal-badge-row">
          <span class="category-badge badge-quiz">${data.week}</span>
          <span class="score-badge">Score: ${data.score}</span>
        </div>
        <h2 class="modal-title text-gradient-red">${data.title}</h2>
      </div>
      
      <div class="modal-q-list">
        ${questionsHtml}
      </div>

      <div class="modal-footer">
        <p>Want to test your own responsive frontend capabilities?</p>
        <button class="btn btn-primary modal-action-btn" id="startChallengeBtn">
          <span class="btn-text">Take Humprey's Challenge!</span>
          <span class="btn-icon"><i class="fa-solid fa-gamepad"></i></span>
        </button>
      </div>
    `;

    // Bind event for Mini Game launcher
    const challengeBtn = document.getElementById('startChallengeBtn');
    if (challengeBtn) {
      challengeBtn.addEventListener('click', () => {
        startMiniGame();
      });
    }
  };

  // --- 5. INTERACTIVE MINI QUIZ GAME ---
  const gameQuestions = [
    {
      q: "Which semantic HTML5 tag is the most appropriate wrapper specifically for navigation links?",
      options: [
        { text: "<section>", correct: false },
        { text: "<div class='nav'>", correct: false },
        { text: "<nav>", correct: true },
        { text: "<aside>", correct: false }
      ]
    },
    {
      q: "Which CSS flexbox property is used to align flex items perpendicularly along the cross-axis?",
      options: [
        { text: "justify-content", correct: false },
        { text: "align-items", correct: true },
        { text: "flex-direction", correct: false },
        { text: "align-content", correct: false }
      ]
    },
    {
      q: "What is the correct standard JavaScript method used to attach an event handler to a DOM node?",
      options: [
        { text: "element.setListener()", correct: false },
        { text: "element.addEventListener()", correct: true },
        { text: "element.attachHandler()", correct: false },
        { text: "element.bindEvent()", correct: false }
      ]
    }
  ];

  let gameIndex = 0;
  let gameScore = 0;

  const startMiniGame = () => {
    gameIndex = 0;
    gameScore = 0;
    renderGameQuestion();
  };

  const renderGameQuestion = () => {
    const currentQ = gameQuestions[gameIndex];
    let optionsHtml = '';

    currentQ.options.forEach((opt, idx) => {
      optionsHtml += `
        <button class="game-opt-btn" data-correct="${opt.correct}">
          ${opt.text}
        </button>
      `;
    });

    modalInner.innerHTML = `
      <div class="game-header">
        <div class="game-score-tracker">Challenge Round: ${gameIndex + 1} / ${gameQuestions.length}</div>
        <h2 class="text-gradient-cyan">Humprey's Code Challenge</h2>
      </div>
      
      <div class="game-q-card">
        <h3>${currentQ.q}</h3>
        <div class="game-options-list">
          ${optionsHtml}
        </div>
      </div>
    `;

    // Bind click events on answers
    const optionButtons = document.querySelectorAll('.game-opt-btn');
    optionButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        
        // Block other clicks
        optionButtons.forEach(b => b.disabled = true);

        if (isCorrect) {
          btn.style.borderColor = '#10b981';
          btn.style.backgroundColor = 'rgba(16, 185, 129, 0.15)';
          btn.style.color = '#34d399';
          gameScore++;
        } else {
          btn.style.borderColor = '#ef4444';
          btn.style.backgroundColor = 'rgba(239, 68, 68, 0.15)';
          btn.style.color = '#f87171';
          
          // Outline correct answer
          optionButtons.forEach(b => {
            if (b.getAttribute('data-correct') === 'true') {
              b.style.borderColor = '#10b981';
              b.style.color = '#34d399';
            }
          });
        }

        // Wait 1.2s then proceed
        setTimeout(() => {
          gameIndex++;
          if (gameIndex < gameQuestions.length) {
            renderGameQuestion();
          } else {
            renderGameOver();
          }
        }, 1200);
      });
    });
  };

  const renderGameOver = () => {
    let iconClass = 'fa-solid fa-trophy game-over-icon';
    let title = '';
    let description = '';
    let ratingClass = '';

    if (gameScore === gameQuestions.length) {
      iconClass += ' success';
      title = "Perfect Rank! S-Tier Duelist";
      description = "Outstanding performance! You completed the challenge cleanly without a single error. Humprey salutes your structural expertise!";
      ratingClass = 'text-gradient-cyan';
    } else if (gameScore > 0) {
      iconClass += ' great';
      title = "Excellent Combat Score";
      description = "Great job! You navigated most queries correctly, proving strong familiarity with CSS systems and JS parameters.";
      ratingClass = 'text-gradient-red';
    } else {
      title = "Calibration Required";
      description = "Don't fret! Layout and code elements require constant practice. Try another round to upgrade your compiler score.";
      ratingClass = 'text-gradient-purple';
    }

    modalInner.innerHTML = `
      <div class="game-over-screen">
        <div class="${iconClass}"></div>
        <h2 class="game-score-title ${ratingClass}">${title}</h2>
        <div class="game-score-rating">Your score: <strong>${gameScore} / ${gameQuestions.length}</strong></div>
        <p class="ac-desc" style="margin-bottom: 2.5rem; max-width: 500px; margin-left: auto; margin-right: auto;">
          ${description}
        </p>
        
        <div style="display: flex; gap: 1rem; justify-content: center;">
          <button class="btn btn-secondary" id="restartGameBtn" style="padding: 0.8rem 1.5rem;">
            Play Again
          </button>
          <button class="btn btn-primary" id="returnToReviewBtn" style="padding: 0.8rem 1.5rem;">
            Back to Review
          </button>
        </div>
      </div>
    `;

    // Bind buttons
    document.getElementById('restartGameBtn').addEventListener('click', startMiniGame);
    document.getElementById('returnToReviewBtn').addEventListener('click', closeModal);
  };
});
