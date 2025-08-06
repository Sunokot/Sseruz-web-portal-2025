document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Navigation Toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // --- Smooth Scrolling for all internal links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetElement = document.querySelector(this.getAttribute('href'));
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
      
      // Close mobile menu after clicking a link
      if (navLinks && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
      }
    });
  });

  // --- Testimonial Slider Script ---
  const slider = document.querySelector('.testimonial-slider');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  
  if (slider && prevBtn && nextBtn) {
      const cards = document.querySelectorAll('.testimonial-card');
      const cardCount = cards.length;
      let currentIndex = 0;
      let intervalId;

      const goToNextSlide = () => {
        currentIndex = (currentIndex + 1) % cardCount;
        updateSliderPosition();
      };
      
      const goToPrevSlide = () => {
        currentIndex = (currentIndex === 0) ? cardCount - 1 : currentIndex - 1;
        updateSliderPosition();
      };

      const updateSliderPosition = () => {
        const cardWidth = cards[0].offsetWidth;
        slider.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
      };
      
      prevBtn.addEventListener('click', goToPrevSlide);
      nextBtn.addEventListener('click', goToNextSlide);

      // Auto-slide functionality
      const startAutoSlide = () => {
          intervalId = setInterval(goToNextSlide, 8000);
      };
      
      const stopAutoSlide = () => {
          clearInterval(intervalId);
      };

      // Pause auto-slide on hover
      slider.addEventListener('mouseenter', stopAutoSlide);
      slider.addEventListener('mouseleave', startAutoSlide);

      // Initial positioning and start auto-slide
      updateSliderPosition();
      startAutoSlide();
  }

  // --- Loader Script ---
  const loaderWrapper = document.getElementById('loader-wrapper');
  const phrasesContainer = document.getElementById('phrases');
  
  if (loaderWrapper && phrasesContainer) {
      const phrases = [
        'Every mile is a smile',
        'Discovering the heart of Uganda',
        'Your adventure awaits',
        'The journey of a lifetime'
      ];
    
      phrases.forEach(phrase => {
        const p = document.createElement('p');
        p.textContent = phrase;
        phrasesContainer.appendChild(p);
      });
  }

  // Hide the loader once all content is loaded
  window.addEventListener('load', () => {
    if (loaderWrapper) {
      setTimeout(() => {
        loaderWrapper.classList.add('loaded');
      }, 500); 
    }
  });

});
