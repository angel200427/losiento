const slides = document.querySelector('.slides');
const slide = document.querySelectorAll('.slide');
let index = 0;

document.querySelector('.next').addEventListener('click', () => {
  index = (index + 1) % slide.length;
  updateCarousel();
});

document.querySelector('.prev').addEventListener('click', () => {
  index = (index - 1 + slide.length) % slide.length;
  updateCarousel();
});

function updateCarousel() {
  slides.style.transform = `translateX(${-index * 100}%)`;
}

// Auto-play cada 5 segundos
setInterval(() => {
  index = (index + 1) % slide.length;
  updateCarousel();
}, 5000);
