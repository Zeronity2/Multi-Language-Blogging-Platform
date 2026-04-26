// Auth state
let currentUser = null;

function isLoggedIn() {
  return !!currentUser && !!getToken();
}

// Load user from localStorage on page load
async function initAuth() {
  const token = getToken();
  if (!token) return;
  try {
    currentUser = await AuthAPI.getMe();
    updateAuthUI();
  } catch (err) {
    localStorage.removeItem('token');
    currentUser = null;
  }
}

function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const myBlogsLink = document.getElementById('myBlogsLink');
  const greeting = document.getElementById('userGreeting');

  if (currentUser) {
    authButtons.style.display = 'none';
    userMenu.style.display = 'flex';
    userMenu.style.alignItems = 'center';
    userMenu.style.gap = '12px';
    greeting.textContent = `Hi, ${currentUser.name.split(' ')[0]} 👋`;
    myBlogsLink.style.display = 'inline';
  } else {
    authButtons.style.display = 'flex';
    authButtons.style.gap = '8px';
    userMenu.style.display = 'none';
    myBlogsLink.style.display = 'none';
  }
}

async function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }

  try {
    const data = await AuthAPI.login({ email, password });
    localStorage.setItem('token', data.token);
    currentUser = data;
    updateAuthUI();
    showToast(`Welcome back, ${data.name}!`);
    navigateTo('home');
    loadBlogs();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function signup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;

  if (!name || !email || !password) {
    showToast('Please fill in all fields', 'error');
    return;
  }
  if (password.length < 6) {
    showToast('Password must be at least 6 characters', 'error');
    return;
  }

  try {
    const data = await AuthAPI.register({ name, email, password });
    localStorage.setItem('token', data.token);
    currentUser = data;
    updateAuthUI();
    showToast(`Account created! Welcome, ${data.name}!`);
    navigateTo('home');
    loadBlogs();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function logout() {
  localStorage.removeItem('token');
  currentUser = null;
  updateAuthUI();
  showToast('Logged out successfully');
  navigateTo('home');
  loadBlogs();
}

// Allow pressing Enter in auth forms
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const activePage = document.querySelector('.page.active');
    if (!activePage) return;
    if (activePage.id === 'page-login') login();
    if (activePage.id === 'page-signup') signup();
  }
});
