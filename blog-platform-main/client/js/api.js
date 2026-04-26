// API utility functions
const BASE_URL = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function apiCall(endpoint, method = 'GET', body = null) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  try {
    const res = await fetch(BASE_URL + endpoint, options);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || 'Request failed');
    }
    return data;
  } catch (err) {
    throw err;
  }
}

// Auth API
const AuthAPI = {
  register: (body) => apiCall('/auth/register', 'POST', body),
  login: (body) => apiCall('/auth/login', 'POST', body),
  getMe: () => apiCall('/auth/me'),
  toggleBookmark: (blogId) => apiCall(`/auth/bookmark/${blogId}`, 'PUT'),
};

// Blogs API
const BlogAPI = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiCall(`/blogs?${qs}`);
  },
  getOne: (id) => apiCall(`/blogs/${id}`),
  create: (body) => apiCall('/blogs', 'POST', body),
  update: (id, body) => apiCall(`/blogs/${id}`, 'PUT', body),
  delete: (id) => apiCall(`/blogs/${id}`, 'DELETE'),
  rate: (id, value) => apiCall(`/blogs/${id}/rate`, 'POST', { value }),
  like: (id) => apiCall(`/blogs/${id}/like`, 'POST'),
  getMy: () => apiCall('/blogs/user/my'),
};

// Comments API
const CommentAPI = {
  get: (blogId) => apiCall(`/comments/${blogId}`),
  add: (blogId, content) => apiCall(`/comments/${blogId}`, 'POST', { content }),
  delete: (id) => apiCall(`/comments/${id}`, 'DELETE'),
};
