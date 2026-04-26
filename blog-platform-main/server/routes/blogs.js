const express = require('express');
const router = express.Router();
const {
  getBlogs, getBlog, createBlog, updateBlog,
  deleteBlog, rateBlog, likeBlog, getMyBlogs
} = require('../controllers/blogController');
const { protect, optionalAuth } = require('../middleware/auth');

router.get('/', getBlogs);
router.get('/user/my', protect, getMyBlogs);
router.get('/:id', optionalAuth, getBlog);
router.post('/', protect, createBlog);
router.put('/:id', protect, updateBlog);
router.delete('/:id', protect, deleteBlog);
router.post('/:id/rate', protect, rateBlog);
router.post('/:id/like', protect, likeBlog);

module.exports = router;
