const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  createPost,
  getAllPosts,
  toggleLike,
  addComment,
  deletePost
} = require('../controllers/postController');

// Get all posts for feed
router.get('/', protect, getAllPosts);

// Get user's posts
router.get('/user/:username', async (req, res) => {
  try {
    const posts = await Post.find({ 'author.username': req.params.username })
      .populate('author', 'username displayName')
      .sort('-createdAt');
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create post
router.post('/', protect, upload.array('media', 4), createPost);

// Like/Unlike post
router.post('/:id/like', protect, toggleLike);

// Comment on post
router.post('/:id/comment', protect, addComment);

// Delete post
router.delete('/:id', protect, deletePost);

module.exports = router;