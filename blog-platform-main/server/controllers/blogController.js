const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

// GET /api/blogs - get all blogs with search, filter, pagination
exports.getBlogs = async (req, res) => {
  try {
    const { search, language, page = 1, limit = 9, sort = 'newest' } = req.query;
    const query = { isPublished: true };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    if (language && language !== 'all') {
      query.language = language;
    }

    let sortObj = { createdAt: -1 };
    if (sort === 'oldest') sortObj = { createdAt: 1 };
    if (sort === 'popular') sortObj = { views: -1 };
    if (sort === 'top-rated') sortObj = { 'ratings.length': -1 };

    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .populate('author', 'name email')
      .sort(sortObj)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      blogs,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET /api/blogs/:id
exports.getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // Increment views
    blog.views += 1;
    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/blogs
exports.createBlog = async (req, res) => {
  try {
    const { title, content, language, tags, coverImage } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    // Generate excerpt from content (strip HTML tags)
    const plainText = content.replace(/<[^>]+>/g, '');
    const excerpt = plainText.substring(0, 200) + (plainText.length > 200 ? '...' : '');

    const blog = await Blog.create({
      title,
      content,
      excerpt,
      author: req.user._id,
      language: language || 'en',
      tags: tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      coverImage: coverImage || ''
    });

    const populated = await blog.populate('author', 'name email');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// PUT /api/blogs/:id
exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this blog' });
    }

    const { title, content, language, tags, coverImage } = req.body;
    if (title) blog.title = title;
    if (content) {
      blog.content = content;
      const plainText = content.replace(/<[^>]+>/g, '');
      blog.excerpt = plainText.substring(0, 200) + (plainText.length > 200 ? '...' : '');
    }
    if (language) blog.language = language;
    if (tags !== undefined) blog.tags = tags.split(',').map(t => t.trim()).filter(Boolean);
    if (coverImage !== undefined) blog.coverImage = coverImage;

    await blog.save();
    const populated = await blog.populate('author', 'name email');
    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// DELETE /api/blogs/:id
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this blog' });
    }

    await blog.deleteOne();
    await Comment.deleteMany({ blog: req.params.id });
    res.json({ message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/blogs/:id/rate
exports.rateBlog = async (req, res) => {
  try {
    const { value } = req.body;
    if (!value || value < 1 || value > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    // Check if user already rated
    const existingIdx = blog.ratings.findIndex(r => r.user.toString() === req.user._id.toString());
    if (existingIdx !== -1) {
      blog.ratings[existingIdx].value = value; // Update existing rating
    } else {
      blog.ratings.push({ user: req.user._id, value });
    }

    await blog.save();
    res.json({ avgRating: blog.avgRating, ratingCount: blog.ratingCount, message: 'Rating saved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// POST /api/blogs/:id/like
exports.likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });

    const idx = blog.likes.indexOf(req.user._id);
    if (idx === -1) {
      blog.likes.push(req.user._id);
    } else {
      blog.likes.splice(idx, 1);
    }

    await blog.save();
    res.json({ likes: blog.likes.length, liked: idx === -1 });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// GET /api/blogs/user/my - get current user's blogs
exports.getMyBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
