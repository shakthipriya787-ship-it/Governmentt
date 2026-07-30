document.addEventListener('DOMContentLoaded', function () {

  // ===== PRELOADER =====
  window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
    }
  });

  // ===== MOBILE HAMBURGER =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('open');
      navLinks.classList.toggle('open');
      const isOpen = this.classList.contains('open');
      this.setAttribute('aria-expanded', String(isOpen));
      this.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open navigation menu');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        hamburger.setAttribute('aria-label', 'Open navigation menu');
        document.body.style.overflow = '';
      }
    });
  }

  // ===== BACK TO TOP =====
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startSlider() {
    if (slides.length > 1) {
      slideInterval = setInterval(nextSlide, 5000);
    }
  }

  if (dots.length) {
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', function () {
        clearInterval(slideInterval);
        goToSlide(idx);
        startSlider();
      });
    });
    startSlider();
  }

  // ===== STATS COUNTER =====
  function animateCounter(element, target) {
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = current.toLocaleString();
    }, 25);
  }

  const statsSection = document.querySelector('.stats-section');
  let statsAnimated = false;

  if (statsSection) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
          statsAnimated = true;
          document.querySelectorAll('.stat-item .number').forEach(function (el) {
            const target = parseInt(el.getAttribute('data-target'));
            animateCounter(el, target);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
  }

  // ===== SCROLL ANIMATIONS =====
  const fadeElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // ===== TESTIMONIAL SLIDER =====
  const testimonialSlider = document.querySelector('.testimonial-slider');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const testimonialDots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let currentTestimonial = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  if (testimonialCards.length) {
    function showTestimonial(index) {
      testimonialCards.forEach(c => c.classList.remove('active'));
      testimonialCards[index].classList.add('active');
      testimonialDots.forEach(d => d.classList.remove('active'));
      if (testimonialDots[index]) {
        testimonialDots[index].classList.add('active');
      }
      currentTestimonial = index;
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        showTestimonial((currentTestimonial + 1) % testimonialCards.length);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        showTestimonial((currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length);
      });
    }

    testimonialDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        showTestimonial(parseInt(this.getAttribute('data-index')));
      });
    });

    if (testimonialSlider) {
      testimonialSlider.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      testimonialSlider.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            showTestimonial((currentTestimonial + 1) % testimonialCards.length);
          } else {
            showTestimonial((currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length);
          }
        }
      }, { passive: true });
    }

    setInterval(function () {
      showTestimonial((currentTestimonial + 1) % testimonialCards.length);
    }, 6000);
  }

  // ===== FAQ ACCORDION =====
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(function (q) {
    q.addEventListener('click', function () {
      const item = this.parentElement;
      item.classList.toggle('active');
    });
  });

  // ===== CURRENT YEAR IN FOOTER =====
  const yearSpan = document.querySelector('.current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== AUTH STATE IN NAV =====
  const user = JSON.parse(localStorage.getItem('govUser'));
  const loginBtn = document.querySelector('.btn-nav-login');
  const signupBtn = document.querySelector('.btn-nav-signup');

  if (user && loginBtn && signupBtn) {
    loginBtn.textContent = 'Dashboard';
    loginBtn.href = user.role === 'admin' ? 'dashboard-admin.html' : 'dashboard-user.html';
    loginBtn.classList.remove('btn-nav-login');
    loginBtn.classList.add('btn-nav-signup');
    signupBtn.textContent = 'Logout';
    signupBtn.href = '#';
    signupBtn.classList.remove('btn-nav-signup');
    signupBtn.classList.add('btn-nav-login');
    signupBtn.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('govUser');
      window.location.reload();
    });
  }

});
