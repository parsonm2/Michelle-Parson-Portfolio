/* function Contact_button() {
          alert("Success!");
        }


    let Contact_button = function() {
        alert("Success!");
    }
    


    let Contact_button = () => alert("Success!");



 window.onload = function() {

};
    const Contact_button = document.getElementById('Contact_button');

   Contact_button.addEventListener("click", (event) => {
    Contact_button();
   });

window.onload = function() {
    let Conntact_button = ""
}   
*/
/* carosuel pictures 

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

let currentIndex = 0;

function updateCarousel() {
    track.computedStyleMap.transform = `translateX(-${currentIndex * 100}%)`;
}

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
});

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
});



*/

/*
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

let currentIndex = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
});

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
});

*/




/*
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

let currentIndex = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
});

prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
});


*/
/*
<div 
id="carousel-1"
class="carousel"
role="region"
aria-labelledby="carousel=1-title"
> 
<h2 id="carosuel-1-title">...</h2> 

<div
    class="slide"
    role="tabpanel"
    aria-labelledby="carousel-1-slide-1-title"

>
    <div class="slide-content">
        <h3 id="carousel-1-slide-1-title:" class="slide-caption">...</h3>
    </div>
</div>
*/





// ---- ThirdSpace image and video carousel ----
// ---- Optional ScrollReveal animations ----
document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.ScrollReveal !== 'function') return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const reveal = window.ScrollReveal({
    distance: '18px',
    duration: 500,
    easing: 'ease-out',
    origin: 'bottom',
    reset: true,
    viewFactor: 0.15
  });

  reveal.reveal('#hero-header, #hero-statement, #about, #projects article, #contact, #ending-credits, #methods-outcomes, #program-objectives', {
    interval: 80
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.carousel[aria-label="Photo Gallery"]');
  if (!carousel) return;

  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
  const nextButton = carousel.querySelector('.carousel-btn.next');
  const prevButton = carousel.querySelector('.carousel-btn.prev');

  if (!track || slides.length === 0 || !nextButton || !prevButton) return;

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') nextButton.click();
    if (event.key === 'ArrowLeft') prevButton.click();
  });

  updateCarousel();
});

// ---- ThirdSpace wireframe carousel ----
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.wireframe-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.wireframe-carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.wireframe-carousel-slide'));
  const nextButton = carousel.querySelector('.carousel-btn.next');
  const prevButton = carousel.querySelector('.carousel-btn.prev');

  if (!track || slides.length === 0 || !nextButton || !prevButton) return;

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') nextButton.click();
    if (event.key === 'ArrowLeft') prevButton.click();
  });

  updateCarousel();
});

// ---- Best Dressed image and video carousel ----
document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.querySelector('.bestdressed-carousel');
  if (!carousel) return;

  const track = carousel.querySelector('.bestdressed-carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.bestdressed-carousel-slide'));
  const nextButton = carousel.querySelector('.carousel-btn.next');
  const prevButton = carousel.querySelector('.carousel-btn.prev');

  if (!track || slides.length === 0 || !nextButton || !prevButton) return;

  let currentIndex = 0;

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  nextButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  prevButton.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  carousel.setAttribute('tabindex', '0');
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') nextButton.click();
    if (event.key === 'ArrowLeft') prevButton.click();
  });

  updateCarousel();
});





const table = document.getElementById('turntable');

function toggle() {
  table.classList.toggle('playing');
}

table.addEventListener('click', toggle);
table.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventEvent();
    toggle();
  }
});





// ---- Record turntable ----
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.flip, .turntable').forEach((button) => {
    button.addEventListener('click', () => {
      const isPressed = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!isPressed));
      button.classList.toggle('playing', !isPressed);
    });
  });
});