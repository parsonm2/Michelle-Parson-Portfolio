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
    distance: '8px',
    duration: 500,
    easing: 'ease-out',
    origin: 'bottom',
    reset: true,
    viewFactor: 0,
    viewOffset: {
      top: 180,
      right: 0,
      bottom: 180,
      left: 0
    }
  });

  reveal.reveal('#hero-header, #hero-statement, #projects article', {
    duration: 450,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    interval: 60
  });

  reveal.reveal('#about, #contact, #ending-credits, #methods-outcomes, #program-objectives, #about-page-section, #about-page-section .card, #about h2, #about .parent > div, #skills-section, #tools-section, #process-section, #contact-section', {
    interval: 0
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

// ---- Record and volume audio controller ----
const recordAudio = {
  blue: new Audio('MIKE-cut.mp3'),
  red: new Audio('ALICE.mp3'),
  purple: new Audio('JIMIH.mp3')
};

Object.values(recordAudio).forEach((audio) => {
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.85;
});

const syncRecordAudio = () => {
  const recordButton = document.querySelector('.turntable');
  const recordImage = recordButton?.querySelector('.record');
  const volumeButton = document.querySelector('.volume_button');
  const recordIsSpinning = recordButton?.classList.contains('playing');
  const volumeIsOn = volumeButton?.getAttribute('aria-pressed') === 'true';

  let activeColor = null;
  if (recordIsSpinning && volumeIsOn) {
    const recordSource = recordImage?.getAttribute('src');
    if (recordSource === 'record_.png') activeColor = 'blue';
    if (recordSource === 'record_red_.png') activeColor = 'red';
    if (recordSource === 'record_purple_.png') activeColor = 'purple';
  }

  Object.entries(recordAudio).forEach(([color, audio]) => {
    if (color === activeColor) {
      audio.play().catch(() => {
        // Browsers may block playback until a user interaction occurs.
      });
    } else {
      audio.pause();
      audio.currentTime = 0;
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.flip').forEach((button) => {
    button.addEventListener('click', () => {
      const isPressed = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!isPressed));
      button.classList.toggle('playing', !isPressed);
    });
  });

  const recordButton = document.querySelector('.turntable');
  const recordImage = recordButton?.querySelector('.record');
  if (!recordButton || !recordImage) return;

  const recordColors = [
    'record_.png',
    'record_red_.png',
    'record_purple_.png'
  ];
  let colorIndex = 0;
  const playButton = document.querySelector('.play_button');
  const playButtonImage = playButton?.querySelector('img');
  const backwardButton = document.querySelector('.backward_button');
  const forwardButton = document.querySelector('.forward_button');

  const setPlaybackState = (isPlaying) => {
    recordButton.classList.toggle('playing', isPlaying);
    recordButton.setAttribute('aria-pressed', String(isPlaying));
    recordButton.setAttribute('aria-label', isPlaying ? 'Pause record' : 'Play record');

    if (playButton) {
      playButton.setAttribute('aria-pressed', String(isPlaying));
      playButton.setAttribute('aria-label', isPlaying ? 'Pause record' : 'Play record');
    }

    if (playButtonImage) {
      playButtonImage.src = isPlaying
        ? 'pause_36dp_01184E_FILL0_wght400_GRAD0_opsz40.png'
        : 'play_arrow_36dp_01184E_FILL0_wght400_GRAD0_opsz40.png';
    }

    syncRecordAudio();
  };

  const showRecordColor = (index) => {
    colorIndex = (index + recordColors.length) % recordColors.length;
    recordImage.src = recordColors[colorIndex];
    syncRecordAudio();
  };

  recordColors.slice(1).forEach((src) => {
    const image = new Image();
    image.src = src;
  });

  backwardButton?.addEventListener('click', () => {
    showRecordColor(colorIndex - 1);
  });

  forwardButton?.addEventListener('click', () => {
    showRecordColor(colorIndex + 1);
  });

  const togglePlayback = () => {
    setPlaybackState(!recordButton.classList.contains('playing'));
  };

  recordButton.addEventListener('click', togglePlayback);
  playButton?.addEventListener('click', togglePlayback);
});

// ---- Volume button toggle ----
document.addEventListener('DOMContentLoaded', () => {
  const volumeButton = document.querySelector('.volume_button');
  const volumeImage = volumeButton?.querySelector('img');
  if (!volumeButton || !volumeImage) return;

  volumeButton.addEventListener('click', () => {
    const isOn = volumeButton.getAttribute('aria-pressed') === 'true';

    if (isOn) {
      volumeImage.src = 'volume_off.png';
      volumeButton.setAttribute('aria-pressed', 'false');
      volumeButton.setAttribute('aria-label', 'Turn volume on');
    } else {
      volumeImage.src = 'volume_up.png';
      volumeButton.setAttribute('aria-pressed', 'true');
      volumeButton.setAttribute('aria-label', 'Turn volume off');
    }

    syncRecordAudio();
  });
});