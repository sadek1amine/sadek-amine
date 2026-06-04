/**
 * Sadek Amine — Portfolio JavaScript
 * Premium Interactive Capabilities & Animations (2026 Standards)
 */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  initLoadingScreen();
  initCustomCursor();
  initNavbar();
  initMobileDrawer();
  initTypewriter();
  initParticles();
  initScrollAnimations();
  initSkills();
  initProjectFilters();
  initCounters();
  initContactForm();
  initBackToTop();
  initTerminalSimulation();
}

/* ==========================================
   1. LOADING SCREEN & LOADER PARTICLES
   ========================================== */
function initLoadingScreen() {
  const loadingScreen = document.getElementById('loading-screen');
  const loaderBar = document.getElementById('loader-bar');
  const loaderText = document.getElementById('loader-text');
  const canvas = document.getElementById('loader-particles');
  
  if (!loadingScreen) return;

  // Tiny canvas particles inside loader
  let ctx = null;
  let particles = [];
  let animationFrameId = null;

  if (canvas) {
    ctx = canvas.getContext('2d');
    resizeLoaderCanvas();
    window.addEventListener('resize', resizeLoaderCanvas);
    createLoaderParticles();
    animateLoaderParticles();
  }

  function resizeLoaderCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createLoaderParticles() {
    particles = [];
    const count = 30;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        alpha: Math.random() * 0.5 + 0.1
      });
    }
  }

  function animateLoaderParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(79, 142, 247, 0.4)';

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    animationFrameId = requestAnimationFrame(animateLoaderParticles);
  }

  // Progress Simulation
  let progress = 0;
  const statusTexts = [
    'Establishing secure connection...',
    'Loading styling engines...',
    'Rendering WebGL particles...',
    'Compiling visual assets...',
    'Decrypting personal metrics...',
    'Starting UI/UX components...',
    'Ready.'
  ];

  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 2;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      loaderBar.style.width = '100%';
      loaderText.textContent = statusTexts[statusTexts.length - 1];

      setTimeout(() => {
        // Stop loader particles
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        window.removeEventListener('resize', resizeLoaderCanvas);

        // Hide screen
        loadingScreen.classList.add('fade-out');
        document.body.classList.remove('no-scroll');
        
        // Trigger reveal of hero section elements immediately after load
        setTimeout(() => {
          loadingScreen.style.display = 'none';
          triggerScrollReveal();
        }, 600);
      }, 400);
    } else {
      loaderBar.style.width = `${progress}%`;
      // Pick a text based on progress
      const textIdx = Math.min(
        Math.floor((progress / 100) * statusTexts.length),
        statusTexts.length - 2
      );
      loaderText.textContent = `${statusTexts[textIdx]} (${progress}%)`;
    }
  }, 60);

  // Disable scroll during loading
  document.body.classList.add('no-scroll');
}

/* ==========================================
   2. CUSTOM CURSOR
   ========================================== */
function initCustomCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  if (!cursor || !follower) return;

  // Hide default cursor on desktop device pointer check
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouchDevice) {
    cursor.style.display = 'none';
    follower.style.display = 'none';
    document.body.style.cursor = 'default';
    return;
  }

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follower delay
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Add hover state listeners to interactive elements
  const hoverables = document.querySelectorAll('a, button, input, textarea, .skill-tab, .filter-btn, .project-card, .timeline-card, .social-pill, .contact-channel');
  
  hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}

/* ==========================================
   3. NAVBAR (SCROLL EFFECTS & ACTIVE LINKS)
   ========================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Add background class on scroll
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Section Link Highlighting
    let current = '';
    const scrollPosition = window.scrollY + window.innerHeight / 3;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================
   4. MOBILE NAVIGATION DRAWER
   ========================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('nav-toggle');
  const closeBtn = document.getElementById('drawer-close');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    toggleBtn.classList.add('open');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    toggleBtn.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  toggleBtn.addEventListener('click', () => {
    if (drawer.classList.contains('open')) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });
}

/* ==========================================
   5. HERO TYPEWRITER EFFECT
   ========================================== */
function initTypewriter() {
  const element = document.getElementById('typewriter-text');
  if (!element) return;

  const words = [
    'scalable web systems.',
    'intelligent AI projects.',
    'fintech solutions.',
    'modern user interfaces.',
    'the future of tech.'
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      element.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Delay starting typewriter slightly for entrance animations
  setTimeout(type, 1200);
}

/* ==========================================
   6. INTERACTIVE BACKGROUND PARTICLES
   ========================================== */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse interactivity configuration
  let mouse = { x: null, y: null, radius: 120 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 1.5 + 0.5;
      // Sluggish movement
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.baseX = this.x;
      this.baseY = this.y;
      this.density = (Math.random() * 30) + 10;
    }

    update() {
      // Repel from mouse
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.hypot(dx, dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        
        if (distance < mouse.radius) {
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = forceDirectionX * force * this.density * 0.6;
          let directionY = forceDirectionY * force * this.density * 0.6;
          
          this.x -= directionX;
          this.y -= directionY;
        } else {
          // Return to original flow
          if (this.x !== this.baseX) {
            let dxOrig = this.x - this.baseX;
            this.x -= dxOrig * 0.05;
          }
          if (this.y !== this.baseY) {
            let dyOrig = this.y - this.baseY;
            this.y -= dyOrig * 0.05;
          }
        }
      } else {
        // Slow float
        this.x += this.vx;
        this.y += this.vy;
        
        // Boundary wrap
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
    }

    draw() {
      ctx.fillStyle = 'rgba(79, 142, 247, 0.25)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }
  }

  function init() {
    particles = [];
    const count = Math.min(70, Math.floor((width * height) / 18000));
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }
  init();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      init();
    }, 200);
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   7. SCROLL REVEAL ENGINE
   ========================================== */
function initScrollAnimations() {
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.08
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  reveals.forEach(el => {
    revealObserver.observe(el);
  });
}

// Global trigger in case elements are above fold or immediately load
function triggerScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      const delay = el.getAttribute('data-delay') || 0;
      setTimeout(() => {
        el.classList.add('revealed');
      }, delay);
    }
  });
}

/* ==========================================
   8. SKILLS SECTION CATEGORY TABS & BARS
   ========================================== */
function initSkills() {
  const tabs = document.querySelectorAll('.skill-tab');
  const categories = document.querySelectorAll('.skill-category');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.getAttribute('data-category');

      // Update Tab state
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Update Category visibility
      categories.forEach(cat => {
        cat.classList.remove('active');
        if (cat.getAttribute('id') === `skill-cat-${targetCategory}`) {
          cat.classList.add('active');
          animateBars(cat);
        }
      });
    });
  });

  // Skill bar animation function
  function animateBars(parent) {
    const bars = parent.querySelectorAll('.skill-bar');
    bars.forEach(bar => {
      const targetLevel = bar.getAttribute('data-level');
      bar.style.width = '0%';
      // Force repaint to allow transition
      bar.offsetHeight;
      bar.style.width = `${targetLevel}%`;
    });
  }

  // Set up initial active category animation on scroll
  const skillSection = document.getElementById('skills');
  if (skillSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeCategory = document.querySelector('.skill-category.active');
          if (activeCategory) animateBars(activeCategory);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(skillSection);
  }
}

/* ==========================================
   9. PROJECT FILTERING ENGINE
   ========================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const grid = document.getElementById('projects-grid');

  if (!grid || projectCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Active Button indicator
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          // Show Card
          card.classList.remove('filtered-out');
          // Trigger slight reflow & visual re-entrance
          card.offsetHeight;
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          // Hide Card
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.classList.add('filtered-out');
            }
          }, 250);
        }
      });
    });
  });
}

/* ==========================================
   10. COUNTERS ANIMATION (STATS)
   ========================================== */
function initCounters() {
  const statsSection = document.getElementById('hero');
  const statNumbers = document.querySelectorAll('.stat-number');

  if (!statsSection || statNumbers.length === 0) return;

  const countOptions = { threshold: 0.2, rootMargin: '0px' };

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-count'), 10);
          animateCount(stat, target);
        });
        countObserver.unobserve(entry.target);
      }
    });
  }, countOptions);

  countObserver.observe(statsSection);

  function animateCount(element, target) {
    let current = 0;
    const duration = 1500; // ms
    const stepTime = Math.max(Math.floor(duration / target), 15);
    
    const timer = setInterval(() => {
      current += 1;
      element.textContent = current;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      }
    }, stepTime);
  }
}

/* ==========================================
   11. PREMIUM CONTACT FORM VALIDATION & FLOW
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const successMsg = document.getElementById('form-success');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (!form) return;

  const inputs = form.querySelectorAll('.form-input');

  inputs.forEach(input => {
    input.addEventListener('input', () => {
      clearError(input);
    });
    input.addEventListener('blur', () => {
      validateInput(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    inputs.forEach(input => {
      if (!validateInput(input)) {
        isValid = false;
      }
    });

    if (isValid) {
      sendFormData();
    }
  });

  function validateInput(input) {
    const errorEl = document.getElementById(`error-${input.name || input.id.split('-').pop()}`);
    let errorMessage = '';

    if (input.required && !input.value.trim()) {
      errorMessage = 'This field is required.';
    } else if (input.type === 'email') {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(input.value.trim())) {
        errorMessage = 'Please enter a valid email address.';
      }
    }

    if (errorMessage) {
      input.classList.add('error');
      if (errorEl) errorEl.textContent = errorMessage;
      return false;
    } else {
      clearError(input);
      return true;
    }
  }

  function clearError(input) {
    input.classList.remove('error');
    const errorEl = document.getElementById(`error-${input.name || input.id.split('-').pop()}`);
    if (errorEl) errorEl.textContent = '';
  }

  function sendFormData() {
    // Show Loading state on button
    const btnText = submitBtn.querySelector('.btn-text');
    const btnIcon = submitBtn.querySelector('.btn-icon');
    const originalText = btnText.textContent;
    
    submitBtn.disabled = true;
    btnText.textContent = 'Sending...';
    if (btnIcon) btnIcon.className = 'fas fa-spinner fa-spin btn-icon';

    // Simulate Server Request
    setTimeout(() => {
      // Revert Button State
      submitBtn.disabled = false;
      btnText.textContent = originalText;
      if (btnIcon) btnIcon.className = 'fas fa-paper-plane btn-icon';

      // Show Success Msg & reset
      successMsg.classList.add('show');
      form.reset();

      // Clear success message after 5 seconds
      setTimeout(() => {
        successMsg.classList.remove('show');
      }, 5000);
    }, 1800);
  }
}

/* ==========================================
   12. BACK TO TOP BUTTON
   ========================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  const footerYear = document.getElementById('footer-year');

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================
   13. AI TERMINAL LINE SIMULATOR
   ========================================== */
function initTerminalSimulation() {
  const body = document.getElementById('terminal-body');
  if (!body) return;

  // We already have some static terminal lines. Let's add dynamic behavior.
  const additionalLogs = [
    'Evaluating risk factors... OK',
    'Applying markovian optimizations... OK',
    'Executing portfolio model simulation...',
    'Result code: 0x00A (Process completed)',
    'Status: Optimal allocation array found.',
    'System standby. Mode active.'
  ];

  let logIndex = 0;

  function appendLine() {
    if (logIndex >= additionalLogs.length) return;

    // Find blink cursor line and insert before it
    const cursorLine = body.querySelector('.t-blink')?.parentElement;
    
    const newLine = document.createElement('div');
    newLine.className = 'terminal-line t-output';
    newLine.innerHTML = `<span class="t-success">✓</span> ${additionalLogs[logIndex]}`;
    
    if (cursorLine) {
      body.insertBefore(newLine, cursorLine);
    } else {
      body.appendChild(newLine);
    }

    logIndex++;
    setTimeout(appendLine, Math.random() * 2000 + 1500);
  }

  // Start appending after section is visible
  const aiSection = document.getElementById('ai-innovation');
  if (aiSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(appendLine, 2000);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    observer.observe(aiSection);
  }
}
