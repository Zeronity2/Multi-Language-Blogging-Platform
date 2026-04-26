// i18n — Multi-language UI translations
const translations = {
  en: {
    'nav.home': 'Home',
    'nav.write': 'Write',
    'nav.myBlogs': 'My Blogs',
    'nav.login': 'Login',
    'nav.signup': 'Sign Up',
    'nav.logout': 'Logout',
    'hero.eyebrow': 'Stories worth reading',
    'hero.title1': 'Ideas that',
    'hero.title2': 'transcend',
    'hero.title3': 'borders',
    'hero.subtitle': 'Write and discover blogs in multiple languages. Rate, comment, and connect with writers around the world.',
    'hero.cta': 'Start Writing',
    'hero.explore': 'Explore Blogs',
    'home.latestBlogs': 'Latest Blogs',
    'home.search': 'Search blogs...',
    'filter.all': 'All Languages',
    'sort.newest': 'Newest',
    'sort.oldest': 'Oldest',
    'sort.popular': 'Most Viewed',
    'write.title': 'New Blog Post',
    'write.titlePlaceholder': 'Your compelling title...',
    'write.language': 'Language',
    'write.tags': 'Tags (comma separated)',
    'write.coverImage': 'Cover Image URL (optional)',
    'write.content': 'Content',
    'write.cancel': 'Cancel',
    'write.publish': 'Publish Blog',
    'write.update': 'Update Blog',
    'auth.welcomeBack': 'Welcome Back',
    'auth.loginSub': 'Sign in to continue your story',
    'auth.createAccount': 'Create Account',
    'auth.signupSub': 'Join a community of writers',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.loginBtn': 'Sign In',
    'auth.signupBtn': 'Create Account',
    'auth.noAccount': "Don't have an account?",
    'auth.hasAccount': 'Already have an account?',
    'myBlogs.title': 'My Blog Posts',
    'myBlogs.new': '+ New Blog',
    'footer.tagline': 'Write. Share. Connect.',
    'rating.rate': 'Rate this blog',
    'rating.already': 'Your rating has been saved!',
    'comments.title': 'Comments',
    'comments.placeholder': 'Share your thoughts...',
    'comments.post': 'Post',
    'comments.login': 'Login to comment',
    'blog.edit': 'Edit',
    'blog.delete': 'Delete',
    'blog.like': 'Like',
    'blog.bookmark': 'Bookmark',
    'blog.views': 'views',
    'blog.readMore': 'Read More',
  },
  hi: {
    'nav.home': 'होम',
    'nav.write': 'लिखें',
    'nav.myBlogs': 'मेरे ब्लॉग',
    'nav.login': 'लॉगिन',
    'nav.signup': 'साइन अप',
    'nav.logout': 'लॉगआउट',
    'hero.eyebrow': 'पढ़ने लायक कहानियाँ',
    'hero.title1': 'विचार जो',
    'hero.title2': 'सीमाएं',
    'hero.title3': 'पार करें',
    'hero.subtitle': 'कई भाषाओं में ब्लॉग लिखें और खोजें। रेट करें, टिप्पणी करें, और दुनिया भर के लेखकों से जुड़ें।',
    'hero.cta': 'लिखना शुरू करें',
    'hero.explore': 'ब्लॉग एक्सप्लोर करें',
    'home.latestBlogs': 'नवीनतम ब्लॉग',
    'home.search': 'ब्लॉग खोजें...',
    'filter.all': 'सभी भाषाएं',
    'sort.newest': 'नवीनतम',
    'sort.oldest': 'पुराने',
    'sort.popular': 'सबसे लोकप्रिय',
    'write.title': 'नई ब्लॉग पोस्ट',
    'write.titlePlaceholder': 'आकर्षक शीर्षक...',
    'write.language': 'भाषा',
    'write.tags': 'टैग (कॉमा से अलग)',
    'write.coverImage': 'कवर छवि URL (वैकल्पिक)',
    'write.content': 'सामग्री',
    'write.cancel': 'रद्द करें',
    'write.publish': 'प्रकाशित करें',
    'write.update': 'अपडेट करें',
    'auth.welcomeBack': 'वापस स्वागत है',
    'auth.loginSub': 'अपनी कहानी जारी रखने के लिए साइन इन करें',
    'auth.createAccount': 'खाता बनाएं',
    'auth.signupSub': 'लेखकों के समुदाय से जुड़ें',
    'auth.email': 'ईमेल',
    'auth.password': 'पासवर्ड',
    'auth.name': 'पूरा नाम',
    'auth.loginBtn': 'साइन इन',
    'auth.signupBtn': 'खाता बनाएं',
    'auth.noAccount': 'खाता नहीं है?',
    'auth.hasAccount': 'पहले से खाता है?',
    'myBlogs.title': 'मेरी ब्लॉग पोस्ट',
    'myBlogs.new': '+ नया ब्लॉग',
    'footer.tagline': 'लिखें। साझा करें। जुड़ें।',
    'rating.rate': 'इस ब्लॉग को रेट करें',
    'comments.title': 'टिप्पणियाँ',
    'comments.placeholder': 'अपने विचार साझा करें...',
    'comments.post': 'पोस्ट करें',
    'blog.edit': 'संपादित करें',
    'blog.delete': 'हटाएं',
    'blog.like': 'पसंद',
    'blog.bookmark': 'बुकमार्क',
    'blog.views': 'व्यू',
    'blog.readMore': 'और पढ़ें',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.write': 'Escribir',
    'nav.myBlogs': 'Mis Blogs',
    'nav.login': 'Iniciar Sesión',
    'nav.signup': 'Registrarse',
    'nav.logout': 'Cerrar Sesión',
    'hero.eyebrow': 'Historias que valen la pena',
    'hero.title1': 'Ideas que',
    'hero.title2': 'trascienden',
    'hero.title3': 'fronteras',
    'hero.subtitle': 'Escribe y descubre blogs en múltiples idiomas. Califica, comenta y conéctate con escritores de todo el mundo.',
    'hero.cta': 'Empieza a Escribir',
    'hero.explore': 'Explorar Blogs',
    'home.latestBlogs': 'Últimos Blogs',
    'home.search': 'Buscar blogs...',
    'filter.all': 'Todos los Idiomas',
    'sort.newest': 'Más Reciente',
    'sort.oldest': 'Más Antiguo',
    'sort.popular': 'Más Visto',
    'write.title': 'Nueva Entrada de Blog',
    'write.language': 'Idioma',
    'write.tags': 'Etiquetas (separadas por coma)',
    'write.content': 'Contenido',
    'write.cancel': 'Cancelar',
    'write.publish': 'Publicar Blog',
    'auth.welcomeBack': 'Bienvenido de Nuevo',
    'auth.loginSub': 'Inicia sesión para continuar tu historia',
    'auth.createAccount': 'Crear Cuenta',
    'myBlogs.title': 'Mis Entradas de Blog',
    'myBlogs.new': '+ Nuevo Blog',
    'footer.tagline': 'Escribe. Comparte. Conecta.',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.write': 'Écrire',
    'nav.myBlogs': 'Mes Blogs',
    'nav.login': 'Connexion',
    'nav.signup': "S'inscrire",
    'nav.logout': 'Déconnexion',
    'hero.eyebrow': 'Des histoires qui valent la peine',
    'hero.title1': 'Des idées qui',
    'hero.title2': 'transcendent',
    'hero.title3': 'les frontières',
    'hero.subtitle': 'Écrivez et découvrez des blogs en plusieurs langues. Notez, commentez et connectez-vous avec des écrivains du monde entier.',
    'hero.cta': 'Commencer à écrire',
    'hero.explore': 'Explorer les blogs',
    'home.latestBlogs': 'Derniers Blogs',
    'home.search': 'Rechercher des blogs...',
    'filter.all': 'Toutes les langues',
    'write.language': 'Langue',
    'write.content': 'Contenu',
    'write.cancel': 'Annuler',
    'write.publish': 'Publier',
    'auth.welcomeBack': 'Bon Retour',
    'auth.createAccount': 'Créer un Compte',
    'myBlogs.title': 'Mes Articles',
    'myBlogs.new': '+ Nouvel Article',
    'footer.tagline': 'Écrire. Partager. Connecter.',
  }
};

let currentLang = localStorage.getItem('uiLang') || 'en';

function t(key) {
  const langData = translations[currentLang] || translations['en'];
  return langData[key] || translations['en'][key] || key;
}

function changeUILanguage(lang) {
  currentLang = lang;
  localStorage.setItem('uiLang', lang);
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  // Set select value
  const sel = document.getElementById('uiLangSelect');
  if (sel) sel.value = currentLang;
}

// Language display names
const LANG_NAMES = {
  en: 'English', hi: 'हिंदी', es: 'Español',
  fr: 'Français', de: 'Deutsch', zh: '中文',
  ar: 'العربية', pt: 'Português'
};

function getLangName(code) {
  return LANG_NAMES[code] || code;
}
