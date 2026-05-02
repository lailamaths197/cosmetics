const btn = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
  let currentSlide = 0;
  const totalSlides = 2;
  const slider = document.getElementById('carousel-slider');

  function moveSlide(step) {
    currentSlide = (currentSlide + step + totalSlides) % totalSlides;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  // --- Automatic Sliding Logic ---
  let autoSlide = setInterval(() => {
    moveSlide(1);
  }, 2000); // Changes image every 3 seconds

  // Optional: Stop auto-sliding when the user clicks a button to prevent jumping
  const stopAuto = () => clearInterval(autoSlide);