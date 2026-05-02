const slider = document.getElementById('slider');
    const carousel = document.getElementById('carousel');
    let index = 0;
    const slides = slider.children.length;
    let interval;

    function updateSlide() {
      slider.style.transform = `translateX(-${index * 100}%)`;
    }

    function nextSlide() {
      index = (index + 1) % slides;
      updateSlide();
    }

    function prevSlide() {
      index = (index - 1 + slides) % slides;
      updateSlide();
    }

    function startAutoPlay() {
      interval = setInterval(nextSlide, 2000);
    }

    // Pause automation when user hovers
    carousel.addEventListener('mouseenter', () => clearInterval(interval));
    carousel.addEventListener('mouseleave', startAutoPlay);

    startAutoPlay();
     const carousel1 = document.querySelector('.carousel-container');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');

  nextBtn.addEventListener('click', () => {
    carousel1.scrollBy({ left: carousel1.offsetWidth, behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    carousel1.scrollBy({ left: -carousel1.offsetWidth, behavior: 'smooth' });
  });
  const carousel2 = document.getElementById('carousel1');
  const container1 = carousel2.parentElement;
  let index1 = 0;
  let interval1;

  const moveSlide1 = (newIndex) => {
    index1 = (newIndex + 2) % 2; 
    carousel2.style.transform = `translateX(-${index1 * 100}%)`;
  };

  // Automatic Sliding Logic
  const startAutoSlide = () => {
    interval1 = setInterval(() => {
      moveSlide1(index1 + 1);
    }, 2000); // Change slide every 3 seconds
  };

  const stopAutoSlide = () => clearInterval(interval1);

  // Event Listeners
  document.getElementById('next1').onclick = () => { moveSlide(index + 1); stopAutoSlide(); startAutoSlide(); };
  document.getElementById('prev1').onclick = () => { moveSlide(index - 1); stopAutoSlide(); startAutoSlide(); };

  // Pause on hover
  container1.addEventListener('mouseenter', stopAutoSlide);
  container1.addEventListener('mouseleave', startAutoSlide);

  // Initialize
  startAutoSlide();