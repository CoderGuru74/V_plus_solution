document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Menu Toggle (All Pages)
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
  
    if (navToggle && navLinks) {
      navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
      });
  
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
        });
      });
    }
  
    // 2. Live Hero Camera Mode Switcher (index.html)
    const camBtns = document.querySelectorAll('[data-cam-mode]');
    const shutter = document.getElementById('privacyShutter');
    const statusLed = document.getElementById('statusLed');
    const irLeft = document.getElementById('irDotLeft');
    const irRight = document.getElementById('irDotRight');
  
    camBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        camBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.camMode;
  
        // Toggle dark studio background in IR Night mode
        document.body.classList.toggle('night-mode', mode === 'night');
  
        // Slide privacy shutter down over the entire lens
        if (shutter) {
          shutter.setAttribute('height', mode === 'privacy' ? '104' : '0');
        }
  
        // Change top status dot color: Green (Day) / Red (IR Night) / Amber (Privacy)
        if (statusLed) {
          const ledColor =
            mode === 'privacy' ? '#f59e0b' :
            mode === 'night'   ? '#ef4444' :
                                 '#22c55e';
          statusLed.setAttribute('fill', ledColor);
        }
  
        // Light up left & right IR LEDs in IR Night mode
        if (irLeft && irRight) {
          const irColor = mode === 'night' ? '#ff2a2a' : '#2a2d30';
          irLeft.setAttribute('fill', irColor);
          irRight.setAttribute('fill', irColor);
        }
      });
    });
  
    // 3. FAQ Accordion (contact.html)
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        q.parentElement.classList.toggle('open');
      });
    });
  });