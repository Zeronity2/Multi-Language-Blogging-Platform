// ── App Initialization ──
document.addEventListener('DOMContentLoaded', async () => {
  applyTranslations();
  applyStoredTheme();
  await initAuth();
  updateAuthUI();
  loadBlogs();
});

// ── Page Router ──
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Highlight active nav link
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  const pageEl = document.getElementById(`page-${page}`);
  if (!pageEl) return;
  pageEl.classList.add('active');

  // Highlight nav
  if (page === 'home') document.querySelector('[onclick="navigateTo(\'home\')"]')?.classList.add('active');
  if (page === 'write') document.querySelector('[onclick="navigateTo(\'write\')"]')?.classList.add('active');
  if (page === 'my-blogs') document.querySelector('[onclick="navigateTo(\'my-blogs\')"]')?.classList.add('active');

  // Page-specific logic
  if (page === 'write') {
    if (!isLoggedIn()) { navigateTo('login'); showToast('Please login to write a blog', 'error'); return; }
  }
  if (page === 'my-blogs') {
    loadMyBlogs();
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── Theme Toggle ──
function applyStoredTheme() {
  const stored = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', stored);
  document.getElementById('themeIcon').textContent = stored === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  document.getElementById('themeIcon').textContent = next === 'dark' ? '☀️' : '🌙';
}

// ── Toast Notifications ──
let toastTimer = null;

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast ${type === 'error' ? 'error' : ''} show`;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// ── Mobile Menu ──
function toggleMobileMenu() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close mobile menu on link click
document.getElementById('navLinks')?.addEventListener('click', () => {
  document.getElementById('navLinks').classList.remove('open');
});

// ── Keyboard Shortcuts ──
document.addEventListener('keydown', (e) => {
  // Ctrl+K or Cmd+K -> focus search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const search = document.getElementById('searchInput');
    if (search) {
      navigateTo('home');
      search.focus();
    }
  }
  // Escape -> go home from detail view
  if (e.key === 'Escape') {
    const detailPage = document.getElementById('page-blog-detail');
    if (detailPage?.classList.contains('active')) {
      navigateTo('home');
    }
  }
});
