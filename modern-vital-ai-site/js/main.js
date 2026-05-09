/* ============================================================
   MODERN VITAL AI SITE — Main JavaScript  v2
   ============================================================ */

/* ── PRELOADER — dismiss fast, works for local file:// too ── */
function dismissPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) preloader.classList.add('hidden');
}
// Fire as soon as DOM is ready, with a small min-display time
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => setTimeout(dismissPreloader, 900));
} else {
  setTimeout(dismissPreloader, 900);
}
// Safety net: always dismiss after 2s no matter what
setTimeout(dismissPreloader, 2000);

/* ── CUSTOM CURSOR ────────────────────────────────────────── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursor) cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
});

function animateCursorRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  if (cursorRing) cursorRing.style.transform = `translate(${rx - 16}px, ${ry - 16}px)`;
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

const hoverTargets = 'a, button, .service-card, .case-card, .problem-card, .stack-item, .testimonial-card';
document.querySelectorAll(hoverTargets).forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (!cursorRing) return;
    cursorRing.style.width = '48px';
    cursorRing.style.height = '48px';
    cursorRing.style.borderColor = 'rgba(37,99,235,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    if (!cursorRing) return;
    cursorRing.style.width = '32px';
    cursorRing.style.height = '32px';
    cursorRing.style.borderColor = 'rgba(37,99,235,0.5)';
  });
});

/* ── MOBILE HAMBURGER ─────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  document.querySelectorAll('.mobile-nav-link, .mobile-cta').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── NAV SCROLL SHRINK ────────────────────────────────────── */
const mainNav = document.getElementById('mainNav');
const fab     = document.querySelector('.fab');

window.addEventListener('scroll', () => {
  if (mainNav) mainNav.classList.toggle('scrolled', window.scrollY > 40);
  if (fab)     fab.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

/* ── SCROLL FADE-IN ANIMATIONS ────────────────────────────── */
const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.problem-grid, .services-grid, .cases-grid, .hiw-steps, .stack-grid, .testimonials-grid').forEach(grid => {
  grid.querySelectorAll('.fade-in').forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
  });
});
document.querySelectorAll('.fade-in').forEach(el => scrollObserver.observe(el));

/* ── ACTIVE NAV HIGHLIGHT ─────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}, { passive: true });

/* ── DEMO TERMINAL TYPEWRITER ─────────────────────────────── */
const CHAT_MESSAGES = [
  { role: 'agent', text: "Hey! I'm Scout. Tell me about your sales team — what industry and how many reps are you training?" },
  { role: 'user',  text: "We sell fiber internet door-to-door. 8 reps." },
  { role: 'agent', text: "Perfect. For fiber D2D with 8 reps, I'd recommend starting with the Objection Handling module — most teams leak there. Ready to run a practice call?" },
  { role: 'user',  text: "Yes, let's do it." },
  { role: 'agent', text: 'Connecting you to a simulated prospect: "Maria, 38, homeowner, skeptical about switching providers." Your scorecard will appear after the call. Go ahead — she just answered.' },
];

let terminalAnimated = false;
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function animateTerminal() {
  if (terminalAnimated) return;
  terminalAnimated = true;
  const container = document.getElementById('chatMessages');
  if (!container) return;
  container.innerHTML = '';

  for (let i = 0; i < CHAT_MESSAGES.length; i++) {
    const { role, text } = CHAT_MESSAGES[i];
    if (role === 'agent') {
      const typingEl = document.createElement('div');
      typingEl.className = 'typing-indicator';
      typingEl.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
      container.appendChild(typingEl);
      await sleep(900 + Math.random() * 400);
      typingEl.remove();
    } else {
      await sleep(600);
    }
    const msgEl = document.createElement('div');
    msgEl.className = `msg ${role}`;
    msgEl.textContent = text;
    container.appendChild(msgEl);
    container.scrollTop = container.scrollHeight;
    await sleep(i === CHAT_MESSAGES.length - 1 ? 0 : 400);
  }
}

const demoTerminal = document.getElementById('demoTerminal');
if (demoTerminal) {
  const demoObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { animateTerminal(); demoObserver.disconnect(); }
  }, { threshold: 0.3 });
  demoObserver.observe(demoTerminal);
}

/* ── FORM VALIDATION & SUBMISSION ─────────────────────────── */
const FORMSPREE_URL = 'https://formspree.io/f/mkoobnek';

function validateField(field) {
  const parent = field.closest('.form-field');
  if (!parent) return true;
  let valid = field.value.trim() !== '';
  if (field.type === 'email' && valid) valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
  parent.classList.toggle('has-error', !valid);
  return valid;
}

function validateForm(form) {
  let allValid = true;
  form.querySelectorAll('input[required], textarea[required]').forEach(field => {
    if (!validateField(field)) allValid = false;
  });
  return allValid;
}

document.querySelectorAll('form input, form textarea').forEach(field => {
  field.addEventListener('blur',  () => validateField(field));
  field.addEventListener('input', () => {
    const parent = field.closest('.form-field');
    if (parent && parent.classList.contains('has-error')) validateField(field);
  });
});

async function submitForm(form, btn) {
  const data = Object.fromEntries(new FormData(form));
  btn.disabled = true;
  btn.textContent = 'Sending…';
  btn.style.opacity = '0.7';
  try {
    const res = await fetch(FORMSPREE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name: data.name || '', email: data.email || '', mobile: data.mobile || '', message: data.message || '' })
    });
    if (!res.ok) throw new Error('Server error');
    showFormSuccess(form);
  } catch {
    btn.disabled = false;
    btn.textContent = 'Request a Callback →';
    btn.style.opacity = '1';
    alert('Something went wrong. Please email: surapaneni.sandeep7@gmail.com');
  }
}

function showFormSuccess(form) {
  form.innerHTML = `
    <div style="text-align:center;padding:40px 20px;">
      <div style="width:60px;height:60px;background:linear-gradient(135deg,rgba(37,99,235,0.2),rgba(79,70,229,0.2));border:1px solid rgba(37,99,235,0.4);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:26px;">✓</div>
      <div style="font-weight:800;font-size:20px;margin-bottom:10px;">Got it! I'll be in touch soon.</div>
      <p style="font-size:14px;color:var(--muted);line-height:1.7;max-width:300px;margin:0 auto;">I'll reach out within 24 hours. Talk soon!</p>
    </div>`;
}

document.querySelectorAll('form[id]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm(form)) return;
    submitForm(form, form.querySelector('button[type="submit"]'));
  });
});

window.handleFormSubmit = function(event) {
  event.preventDefault();
  const form = event.target;
  if (!validateForm(form)) return;
  submitForm(form, form.querySelector('button[type="submit"]'));
};

/* ── FLOATING TOOL ICONS ──────────────────────────────────── */
(function spawnFloatingIcons() {
  const container = document.getElementById('floatingIcons');
  if (!container) return;

  const ICONS = [
    { emoji: '🎙', label: 'Retell AI' },
    { emoji: '⚡', label: 'n8n' },
    { emoji: '🗄', label: 'Supabase' },
    { emoji: '📱', label: 'Twilio' },
    { emoji: '🚀', label: 'Lovable' },
    { emoji: '🐍', label: 'Python' },
    { emoji: '🧠', label: 'AssemblyAI' },
    { emoji: '☁️', label: 'Azure' },
  ];

  // Spread icons across the full page width in bands so they cover all sections
  const POSITIONS = [
    { left:  4, top: 12 }, { left: 92, top: 18 },
    { left: 15, top: 35 }, { left: 82, top: 42 },
    { left:  7, top: 58 }, { left: 88, top: 64 },
    { left: 20, top: 78 }, { left: 75, top: 85 },
    { left: 45, top:  8 }, { left: 55, top: 96 },
    { left: 30, top: 50 }, { left: 65, top: 30 },
  ];

  POSITIONS.forEach((pos, i) => {
    const icon = ICONS[i % ICONS.length];
    const el = document.createElement('div');
    el.className = 'float-icon';
    el.textContent = icon.emoji;
    el.setAttribute('aria-label', icon.label);

    const duration  = 18 + Math.random() * 24;          // 18–42 s
    const delay     = -(Math.random() * duration);       // random phase start
    const opacity   = 0.04 + Math.random() * 0.07;      // 4–11% opacity
    const rot       = (Math.random() - 0.5) * 30 + 'deg';
    const size      = 22 + Math.floor(Math.random() * 20); // 22–42px

    el.style.cssText = `
      left: ${pos.left}%;
      top:  ${pos.top}%;
      font-size: ${size}px;
      --icon-opacity: ${opacity};
      --icon-rot: ${rot};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(el);
  });
})();
