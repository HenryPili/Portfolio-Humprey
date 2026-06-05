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

  // --- 2. SIMPLE IMAGE VIEWER MODAL ---
  const quizModal = document.getElementById('quizModal');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalInner = document.getElementById('modalInner');

  const openModal = (imgSrc, titleText) => {
    // Inject image directly
    modalInner.innerHTML = `
      <div style="text-align: center;">
        <h2 style="font-family: var(--font-heading); color: var(--leaf-green); margin-bottom: 15px;">${titleText}</h2>
        <img src="${imgSrc}" style="display: block; margin: 0 auto; max-width: 100%; max-height: 65vh; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); object-fit: contain;">
      </div>
    `;
    quizModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // lock background scroll
  };

  const closeModal = () => {
    quizModal.classList.remove('active');
    document.body.style.overflow = ''; // restore background scroll
    setTimeout(() => {
      modalInner.innerHTML = '';
    }, 400);
  };

  if (modalOverlay && modalCloseBtn) {
    modalOverlay.addEventListener('click', closeModal);
    modalCloseBtn.addEventListener('click', closeModal);
  }

  // Hook all gallery items to open the image viewer instead of a quiz challenge
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.card-img');
      const title = item.querySelector('h3');
      if (img && title) {
        openModal(img.src, title.textContent);
      }
    });
  });

});
