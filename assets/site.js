// JCBTech — Direction A: shared scripts

// Sticky nav scrolled state
(function() {
  const nav = document.querySelector('.topnav');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Mobile nav toggle
(function() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.topnav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
})();

// Reveal on scroll
(function() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || !els.length) {
    els.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

// Email + WhatsApp handlers
function sendEmail(e) {
  if (e) e.preventDefault();
  const f = document.getElementById('contact-form');
  if (!f) return false;
  const name = f.querySelector('#name').value.trim();
  const company = f.querySelector('#company').value.trim();
  const subject = f.querySelector('#subject').value.trim();
  const message = f.querySelector('#message').value.trim();

  if (!name.match(/^[a-zA-Z .'-]+$/)) { alert('Please enter a valid name.'); return false; }
  if (!subject) { alert('Please enter a subject.'); return false; }
  if (!message) { alert('Please enter a message.'); return false; }

  const body = `${name} (${company || 'No company'}):\n\n${message}`;
  window.location.href = `mailto:joseph.breen@jcbtech.co.uk?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return false;
}

function sendWhatsApp() {
  const msgEl = document.getElementById('message');
  const message = msgEl ? msgEl.value.trim() : '';
  const text = message || "Hi, I'd like to discuss a project with JCBTech.";
  window.open(`https://wa.me/447398604818?text=${encodeURIComponent(text)}`, '_blank');
}

window.sendEmail = sendEmail;
window.sendWhatsApp = sendWhatsApp;

// Animated counter
(function() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const animate = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const dur = 1200;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toString();
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => io.observe(c));
})();
