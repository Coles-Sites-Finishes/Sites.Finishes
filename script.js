const navToggle = document.querySelector('.nav-toggle');
const navList = document.getElementById('nav-menu');
const backToTop = document.querySelector('.back-to-top');
const loadingScreen = document.querySelector('.loading-screen');

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  navList.classList.toggle('open');
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 420) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('load', () => {
  loadingScreen?.classList.add('hidden');
  setTimeout(() => {
    loadingScreen?.remove();
  }, 600);
});

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealElements.forEach(el => observer.observe(el));

const buttons = document.querySelectorAll('.button');
buttons.forEach(button => {
  button.addEventListener('pointerdown', () => {
    button.style.transform = 'scale(0.98)';
  });
  button.addEventListener('pointerup', () => {
    button.style.transform = '';
  });
  button.addEventListener('pointerleave', () => {
    button.style.transform = '';
  });
});

const counterElements = document.querySelectorAll('.stat-number');
const animateCounter = (element) => {
  const target = Number(element.dataset.target) || 0;
  let current = 0;
  const duration = 1200;
  const interval = Math.max(Math.floor(duration / target), 10);

  const step = () => {
    current += 1;
    element.textContent = current;
    if (current < target) {
      setTimeout(step, interval);
    } else {
      if (element.dataset.target === '4' || element.dataset.target === '50') {
        element.textContent = `${current}+`;
      } else {
        element.textContent = `${current}%`;
      }
    }
  };
  step();
};

const statObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counterElements.forEach(el => statObserver.observe(el));

const heroMedia = document.querySelector('.hero-media');
window.addEventListener('mousemove', (event) => {
  if (!heroMedia) return;
  const moveX = (event.clientX / window.innerWidth - 0.5) * 12;
  const moveY = (event.clientY / window.innerHeight - 0.5) * 12;
  heroMedia.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
});

const itms = document.querySelectorAll('.stat-card, .service-card, .portfolio-card, .reason-card, .testimonial-card, .faq-item');
itms.forEach(item => {
  item.addEventListener('mouseover', () => item.classList.add('hovered'));
  item.addEventListener('mouseout', () => item.classList.remove('hovered'));
});

const openExtrasBtn = document.querySelector('.open-extras-btn');
const closeExtrasBtns = document.querySelectorAll('.close-extras-btn');
const extrasModal = document.getElementById('extra-services');

if (openExtrasBtn && extrasModal) {
  openExtrasBtn.addEventListener('click', (e) => {
    e.preventDefault();
    extrasModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

if (closeExtrasBtns && extrasModal) {
  closeExtrasBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      extrasModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  });
}

if (extrasModal) {
  extrasModal.addEventListener('click', (e) => {
    if (e.target === extrasModal) {
      extrasModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}
