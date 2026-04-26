// Blog state
let currentPage = 1;
let searchDebounceTimer = null;
let currentBlogId = null;

// ── Load & Render Blog Grid ──
async function loadBlogs(page = 1) {
  currentPage = page;
  const grid = document.getElementById('blogGrid');
  const pagination = document.getElementById('blogPagination');

  grid.innerHTML = `<div class="loader"><div class="spinner"></div></div>`;

  const search = document.getElementById('searchInput')?.value || '';
  const language = document.getElementById('langFilter')?.value || 'all';
  const sort = document.getElementById('sortFilter')?.value || 'newest';

  try {
    const data = await BlogAPI.getAll({ search, language, sort, page, limit: 9 });
    renderBlogGrid(data.blogs, grid);
    renderPagination(data.pages, page, pagination);
  } catch (err) {
    grid.innerHTML = `<div class="empty-state"><div class="emoji">⚠️</div><h3>Could not load blogs</h3><p>${err.message}</p></div>`;
  }
}

function renderBlogGrid(blogs, container) {
  if (!blogs || blogs.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="emoji">📭</div>
        <h3>No blogs found</h3>
        <p>Be the first to write something!</p>
        <button class="btn btn-primary" style="margin-top:16px" onclick="navigateTo('write')">Write a Blog</button>
      </div>`;
    return;
  }
  container.innerHTML = blogs.map(blog => renderBlogCard(blog)).join('');
}

function renderBlogCard(blog, showActions = false) {
  const avg = blog.avgRating || 0;
  const stars = renderStarsDisplay(avg);
  const authorInitial = blog.author?.name ? blog.author.name[0].toUpperCase() : '?';
  const date = new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const coverHTML = blog.coverImage
    ? `<img class="card-cover" src="${escapeHtml(blog.coverImage)}" alt="cover" loading="lazy" onerror="this.style.display='none'">`
    : `<div class="card-cover-placeholder">${getLangEmoji(blog.language)}</div>`;

  const tagsHTML = blog.tags && blog.tags.length
    ? `<div class="card-tags">${blog.tags.slice(0, 3).map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}</div>`
    : '';

  const actionsHTML = showActions ? `
    <div class="my-card-actions">
      <button class="btn btn-ghost" onclick="event.stopPropagation(); startEditBlog('${blog._id}')">✏️ Edit</button>
      <button class="btn btn-danger" onclick="event.stopPropagation(); deleteBlog('${blog._id}')">🗑 Delete</button>
    </div>` : '';

  return `
    <div class="blog-card" onclick="openBlog('${blog._id}')">
      ${coverHTML}
      <div class="card-body">
        <div class="card-meta">
          <span class="lang-badge">${getLangName(blog.language)}</span>
          <span class="card-date">${date}</span>
        </div>
        <h3 class="card-title">${escapeHtml(blog.title)}</h3>
        <p class="card-excerpt">${escapeHtml(blog.excerpt || '')}</p>
        ${tagsHTML}
        <div class="card-footer">
          <div class="card-author">
            <div class="avatar">${authorInitial}</div>
            <span class="author-name">${escapeHtml(blog.author?.name || 'Unknown')}</span>
          </div>
          <div class="card-stats">
            <div class="stat">${stars} <span style="margin-left:4px;color:var(--accent)">${avg > 0 ? avg : ''}</span></div>
            <div class="stat">👁 ${blog.views || 0}</div>
            <div class="stat">❤️ ${blog.likes?.length || 0}</div>
          </div>
        </div>
        ${actionsHTML}
      </div>
    </div>`;
}

function renderStarsDisplay(avg) {
  let html = '<div class="stars-display">';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star ${i <= Math.round(avg) ? 'filled' : ''}">★</span>`;
  }
  html += '</div>';
  return html;
}

function renderPagination(totalPages, current, container) {
  if (totalPages <= 1) { container.innerHTML = ''; return; }
  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === current ? 'active' : ''}" onclick="loadBlogs(${i})">${i}</button>`;
  }
  container.innerHTML = html;
}

// ── Open Blog Detail ──
async function openBlog(id) {
  currentBlogId = id;
  navigateTo('blog-detail');

  const wrapper = document.getElementById('blogDetailContent');
  wrapper.innerHTML = `<div class="loader"><div class="spinner"></div></div>`;

  try {
    const blog = await BlogAPI.getOne(id);
    renderBlogDetail(blog, wrapper);
    loadComments(id);
  } catch (err) {
    wrapper.innerHTML = `<div class="empty-state"><div class="emoji">⚠️</div><h3>Could not load blog</h3><p>${err.message}</p></div>`;
  }
}

function renderBlogDetail(blog, container) {
  const avg = blog.avgRating || 0;
  const authorInitial = blog.author?.name ? blog.author.name[0].toUpperCase() : '?';
  const date = new Date(blog.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const userRating = getUserRating(blog);
  const isOwner = currentUser && blog.author?._id === currentUser._id;
  const isLiked = currentUser && blog.likes?.includes(currentUser._id);
  const isBookmarked = currentUser && currentUser.bookmarks?.includes(blog._id);

  const tagsHTML = blog.tags?.length
    ? `<div class="card-tags" style="margin-bottom:12px">${blog.tags.map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}</div>`
    : '';

  const coverHTML = blog.coverImage
    ? `<img class="detail-cover" src="${escapeHtml(blog.coverImage)}" alt="cover" onerror="this.style.display='none'">`
    : '';

  const ownerActions = isOwner ? `
    <button class="btn btn-ghost" onclick="startEditBlog('${blog._id}')">✏️ Edit</button>
    <button class="btn btn-danger" onclick="deleteBlog('${blog._id}')">🗑 Delete</button>` : '';

  container.innerHTML = `
    <button class="btn btn-ghost" onclick="navigateTo('home')" style="margin-bottom:24px">← Back to Blogs</button>
    ${coverHTML}
    <div class="detail-header">
      <div class="detail-meta">
        <span class="lang-badge">${getLangName(blog.language)}</span>
        ${blog.tags?.slice(0,3).map(t => `<span class="tag">#${escapeHtml(t)}</span>`).join('')}
      </div>
      <h1 class="detail-title">${escapeHtml(blog.title)}</h1>
    </div>
    <div class="detail-author-row">
      <div class="detail-author">
        <div class="avatar" style="width:44px;height:44px;font-size:1.1rem">${authorInitial}</div>
        <div class="author-info">
          <strong>${escapeHtml(blog.author?.name || 'Unknown')}</strong>
          <small>${date}</small>
        </div>
      </div>
      <div class="detail-actions">
        <span class="stat" style="margin-right:8px">👁 ${blog.views} views</span>
        <button class="btn btn-ghost" onclick="toggleLike('${blog._id}')" id="likeBtn">
          ${isLiked ? '❤️' : '🤍'} <span id="likeCount">${blog.likes?.length || 0}</span>
        </button>
        <button class="btn btn-ghost" onclick="toggleBookmark('${blog._id}')" id="bookmarkBtn">
          ${isBookmarked ? '🔖' : '📎'} Bookmark
        </button>
        ${ownerActions}
      </div>
    </div>
    <div class="detail-content">${blog.content}</div>

    <!-- Rating Section -->
    <div class="rating-section">
      <h3>⭐ Rate this Blog</h3>
      <div class="rating-summary">
        <span class="avg-score">${avg > 0 ? avg : '—'}</span>
        ${renderStarsDisplay(avg)}
        <span style="color:var(--text3);font-size:0.85rem">(${blog.ratingCount || 0} ratings)</span>
      </div>
      ${currentUser ? `
        <p style="color:var(--text3);font-size:0.85rem;margin:12px 0 4px">${userRating ? `Your rating: ${userRating} ★` : 'Click to rate:'}</p>
        <div class="rating-stars-interactive" id="ratingStars">
          ${[1,2,3,4,5].map(i => `
            <span class="star interactive ${userRating >= i ? 'filled' : ''}"
              data-val="${i}"
              onmouseover="hoverStars(${i})"
              onmouseout="resetStarHover(${userRating || 0})"
              onclick="submitRating('${blog._id}', ${i})">★</span>
          `).join('')}
        </div>` :
        `<p style="color:var(--text3);font-size:0.85rem;margin-top:12px"><a href="#" onclick="navigateTo('login')">Login</a> to rate this blog</p>`
      }
    </div>

    <!-- Comments Section -->
    <div class="comments-section" id="commentsSection"></div>
  `;
}

function getUserRating(blog) {
  if (!currentUser || !blog.ratings) return 0;
  const r = blog.ratings.find(r => r.user === currentUser._id);
  return r ? r.value : 0;
}

// ── Rating ──
function hoverStars(n) {
  document.querySelectorAll('#ratingStars .star').forEach((s, i) => {
    s.classList.toggle('hovered', i < n);
    s.style.color = i < n ? 'var(--accent)' : '';
  });
}

function resetStarHover(userRating) {
  document.querySelectorAll('#ratingStars .star').forEach((s, i) => {
    s.classList.remove('hovered');
    s.style.color = '';
    s.classList.toggle('filled', i < userRating);
  });
}

async function submitRating(blogId, value) {
  if (!isLoggedIn()) { showToast('Please login to rate', 'error'); return; }
  try {
    const res = await BlogAPI.rate(blogId, value);
    showToast(`Rated ${value} ★ — Avg: ${res.avgRating}`);
    // Update display
    resetStarHover(value);
    document.querySelector('.avg-score').textContent = res.avgRating;
    document.querySelector('#ratingStars').previousElementSibling.textContent = `Your rating: ${value} ★`;
    // Update filled stars
    document.querySelectorAll('#ratingStars .star').forEach((s, i) => {
      s.classList.toggle('filled', i < value);
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Like ──
async function toggleLike(blogId) {
  if (!isLoggedIn()) { navigateTo('login'); return; }
  try {
    const res = await BlogAPI.like(blogId);
    const btn = document.getElementById('likeBtn');
    const count = document.getElementById('likeCount');
    btn.innerHTML = `${res.liked ? '❤️' : '🤍'} <span id="likeCount">${res.likes}</span>`;
    showToast(res.liked ? 'Liked!' : 'Unliked');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Bookmark ──
async function toggleBookmark(blogId) {
  if (!isLoggedIn()) { navigateTo('login'); return; }
  try {
    const res = await AuthAPI.toggleBookmark(blogId);
    currentUser.bookmarks = res.bookmarks;
    const isNowBookmarked = res.bookmarks.includes(blogId);
    document.getElementById('bookmarkBtn').innerHTML = `${isNowBookmarked ? '🔖' : '📎'} Bookmark`;
    showToast(isNowBookmarked ? 'Bookmarked!' : 'Bookmark removed');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Comments ──
async function loadComments(blogId) {
  const section = document.getElementById('commentsSection');
  if (!section) return;

  try {
    const comments = await CommentAPI.get(blogId);
    renderComments(comments, blogId, section);
  } catch (err) {
    section.innerHTML = `<p style="color:var(--text3)">Could not load comments</p>`;
  }
}

function renderComments(comments, blogId, container) {
  const commentForm = currentUser ? `
    <div class="comment-form">
      <div class="avatar">${currentUser.name[0].toUpperCase()}</div>
      <textarea id="commentInput" placeholder="Share your thoughts..."></textarea>
      <button class="btn btn-primary" onclick="postComment('${blogId}')">Post</button>
    </div>` :
    `<p style="margin-bottom:24px;color:var(--text3)"><a href="#" onclick="navigateTo('login')">Login</a> to leave a comment</p>`;

  const commentsHTML = comments.length === 0
    ? `<p style="color:var(--text3);padding:20px 0">No comments yet. Be the first!</p>`
    : comments.map(c => `
      <div class="comment-item">
        <div class="avatar">${c.author?.name[0]?.toUpperCase() || '?'}</div>
        <div class="comment-body">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="comment-author-name">${escapeHtml(c.author?.name || 'Unknown')}</span>
            <span class="comment-date">${new Date(c.createdAt).toLocaleDateString()}</span>
          </div>
          <p class="comment-text">${escapeHtml(c.content)}</p>
          ${currentUser && c.author?._id === currentUser._id
            ? `<div class="comment-actions"><button class="btn-tiny" onclick="deleteComment('${c._id}', '${blogId}')">Delete</button></div>`
            : ''}
        </div>
      </div>`).join('');

  container.innerHTML = `
    <h3>💬 Comments (${comments.length})</h3>
    ${commentForm}
    <div id="commentsList">${commentsHTML}</div>`;
}

async function postComment(blogId) {
  const input = document.getElementById('commentInput');
  const content = input?.value?.trim();
  if (!content) { showToast('Comment cannot be empty', 'error'); return; }

  try {
    await CommentAPI.add(blogId, content);
    input.value = '';
    loadComments(blogId);
    showToast('Comment posted!');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteComment(commentId, blogId) {
  if (!confirm('Delete this comment?')) return;
  try {
    await CommentAPI.delete(commentId);
    loadComments(blogId);
    showToast('Comment deleted');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── Write / Edit Blog ──
async function submitBlog() {
  const title = document.getElementById('blogTitle').value.trim();
  const content = document.getElementById('blogContent').innerHTML.trim();
  const language = document.getElementById('blogLanguage').value;
  const tags = document.getElementById('blogTags').value;
  const coverImage = document.getElementById('blogCover').value.trim();
  const editId = document.getElementById('editBlogId').value;

  if (!title) { showToast('Title is required', 'error'); return; }
  if (!content || content === '') { showToast('Content is required', 'error'); return; }
  if (!isLoggedIn()) { showToast('Please login first', 'error'); navigateTo('login'); return; }

  try {
    const payload = { title, content, language, tags, coverImage };
    if (editId) {
      await BlogAPI.update(editId, payload);
      showToast('Blog updated successfully!');
    } else {
      await BlogAPI.create(payload);
      showToast('Blog published successfully!');
    }
    clearWriteForm();
    navigateTo('home');
    loadBlogs();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function startEditBlog(id) {
  try {
    const blog = await BlogAPI.getOne(id);
    document.getElementById('editBlogId').value = blog._id;
    document.getElementById('blogTitle').value = blog.title;
    document.getElementById('blogLanguage').value = blog.language;
    document.getElementById('blogTags').value = blog.tags?.join(', ') || '';
    document.getElementById('blogCover').value = blog.coverImage || '';
    document.getElementById('blogContent').innerHTML = blog.content;
    document.getElementById('writeTitle').textContent = 'Edit Blog Post';
    document.querySelector('[onclick="submitBlog()"]').textContent = 'Update Blog';
    navigateTo('write');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function clearWriteForm() {
  document.getElementById('editBlogId').value = '';
  document.getElementById('blogTitle').value = '';
  document.getElementById('blogLanguage').value = 'en';
  document.getElementById('blogTags').value = '';
  document.getElementById('blogCover').value = '';
  document.getElementById('blogContent').innerHTML = '';
  document.getElementById('writeTitle').textContent = 'New Blog Post';
  const submitBtn = document.querySelector('[onclick="submitBlog()"]');
  if (submitBtn) submitBtn.textContent = 'Publish Blog';
}

async function deleteBlog(id) {
  if (!confirm('Are you sure you want to delete this blog?')) return;
  try {
    await BlogAPI.delete(id);
    showToast('Blog deleted');
    navigateTo('home');
    loadBlogs();
    if (document.getElementById('page-my-blogs').classList.contains('active')) {
      loadMyBlogs();
    }
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ── My Blogs ──
async function loadMyBlogs() {
  if (!isLoggedIn()) { navigateTo('login'); return; }
  const grid = document.getElementById('myBlogGrid');
  grid.innerHTML = `<div class="loader"><div class="spinner"></div></div>`;
  try {
    const blogs = await BlogAPI.getMy();
    if (!blogs.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="emoji">✍️</div>
          <h3>No blogs yet</h3>
          <p>Write your first blog and share your story!</p>
          <button class="btn btn-primary" style="margin-top:16px" onclick="navigateTo('write')">Write Now</button>
        </div>`;
      return;
    }
    grid.innerHTML = blogs.map(blog => renderBlogCard(blog, true)).join('');
  } catch (err) {
    grid.innerHTML = `<div class="empty-state"><div class="emoji">⚠️</div><h3>Error</h3><p>${err.message}</p></div>`;
  }
}

// ── Rich Text Editor Helpers ──
function formatText(command) {
  document.execCommand(command, false, null);
  document.getElementById('blogContent').focus();
}

function formatHeading(tag) {
  document.execCommand('formatBlock', false, tag);
  document.getElementById('blogContent').focus();
}

function insertLink() {
  const url = prompt('Enter URL:');
  if (url) {
    document.execCommand('createLink', false, url);
    document.getElementById('blogContent').focus();
  }
}

// ── Search & Filter ──
function filterBlogs() {
  loadBlogs(1);
}

function debounceSearch(val) {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => loadBlogs(1), 400);
}

// ── Utilities ──
function getLangEmoji(code) {
  const map = { en: '🇬🇧', hi: '🇮🇳', es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪', zh: '🇨🇳', ar: '🇸🇦', pt: '🇧🇷' };
  return map[code] || '🌐';
}

function escapeHtml(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
