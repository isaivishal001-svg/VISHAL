/**
 * Main Portfolio Application Entry
 * Handles Theme Accents, Scroll Reveal Observers, Hero Typing Animation, & Initialization
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Interactive Particle Canvas
  let particleEngine = null;
  if (window.ParticleEngine) {
    particleEngine = new window.ParticleEngine('particle-canvas');
  }

  // 2. Theme / Accent Color Switcher
  const themeDots = document.querySelectorAll('.theme-selector .color-dot');
  const currentSavedTheme = localStorage.getItem('iv_portfolio_theme') || 'teal';

  function applyTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('iv_portfolio_theme', themeName);

    themeDots.forEach((dot) => {
      dot.classList.toggle('active', dot.getAttribute('data-theme') === themeName);
    });

    if (particleEngine) {
      particleEngine.updateAccentFromTheme();
    }
  }

  applyTheme(currentSavedTheme);

  themeDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const selectedTheme = dot.getAttribute('data-theme');
      if (selectedTheme) {
        applyTheme(selectedTheme);
        if (window.showToast) {
          const names = { teal: 'Teal & Cyan', cyan: 'Electric Cyan', emerald: 'Emerald Green', violet: 'Cyber Violet' };
          window.showToast(`Theme accent changed to ${names[selectedTheme] || selectedTheme}`, 'info');
        }
      }
    });
  });

  // 3. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, optionally unobserve for performance
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is unsupported
    revealElements.forEach((el) => el.classList.add('active'));
  }

  // 4. Hero Subtitle Typing Effect
  const typingTarget = document.getElementById('hero-typing-text');
  if (typingTarget) {
    const phrases = [
      'Full-Stack Web Developer',
      'IoT & Embedded Systems Enthusiast',
      'CS Engineering Student @ LPU',
      'Programming Mentor & Educator'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingTarget.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 40;
      } else {
        typingTarget.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 90;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 1800; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400;
      }

      setTimeout(type, typingSpeed);
    }

    type();
  }

  // 5. Dynamic Year in Footer
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 6. Interactive Bouncy Letter Heading Effect (Spring bounce, color cycle, touch/hover)
  function initInteractiveBouncyText() {
    const bouncyElements = document.querySelectorAll('.interactive-bouncy-text');
    
    bouncyElements.forEach((element) => {
      const originalText = element.getAttribute('data-bouncy-text') || element.textContent.trim();
      element.innerHTML = '';
      element.classList.add('interactive-text-container');

      const words = originalText.split(' ');
      let letterIndex = 0;

      words.forEach((word, wIdx) => {
        const wordWrap = document.createElement('span');
        wordWrap.style.display = 'inline-flex';
        wordWrap.style.whiteSpace = 'nowrap';

        [...word].forEach((char) => {
          const letterSpan = document.createElement('span');
          letterSpan.className = 'bouncy-letter';
          letterSpan.textContent = char;
          letterSpan.setAttribute('data-index', letterIndex);

          // Spring bounce animation on touch/tap
          const triggerBounce = () => {
            letterSpan.classList.add('touched');
            setTimeout(() => {
              letterSpan.classList.remove('touched');
            }, 450);
          };

          letterSpan.addEventListener('mouseenter', triggerBounce);
          letterSpan.addEventListener('touchstart', (e) => {
            triggerBounce();
          }, { passive: true });

          wordWrap.appendChild(letterSpan);
          letterIndex++;
        });

        element.appendChild(wordWrap);

        // Add proper space between words
        if (wIdx < words.length - 1) {
          const spaceSpan = document.createElement('span');
          spaceSpan.className = 'bouncy-space';
          spaceSpan.innerHTML = '&nbsp;';
          element.appendChild(spaceSpan);
        }
      });
    });
  }

  initInteractiveBouncyText();
});
