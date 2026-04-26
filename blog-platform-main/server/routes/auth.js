const express = require('express');
const router = express.Router();
const { register, login, getMe, toggleBookmark } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/bookmark/:blogId', protect, toggleBookmark);

module.exports = router;
