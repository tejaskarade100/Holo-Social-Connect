const Post = require('../models/Post');
const User = require('../models/User');

// @desc    Create new post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const { content } = req.body;
    const media = req.files ? req.files.map(file => ({
      type: file.mimetype,
      url: file.path
    })) : [];

    const post = await Post.create({
      author: req.user._id,
      content,
      media
    });

    // Populate author details
    await post.populate('author', 'username displayName avatar');

    res.status(201).json(post);
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Error creating post' });
  }
};

// @desc    Get all posts for feed
// @route   GET /api/posts
// @access  Private
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username displayName avatar')
      .populate({
        path: 'comments.author',
        select: 'username displayName avatar'
      })
      .sort('-createdAt');

    res.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Error fetching posts' });
  }
};

// @desc    Like/Unlike post
// @route   POST /api/posts/:id/like
// @access  Private
const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const likeIndex = post.likes.indexOf(req.user._id);
    if (likeIndex === -1) {
      // Like post
      post.likes.push(req.user._id);
    } else {
      // Unlike post
      post.likes.splice(likeIndex, 1);
    }

    await post.save();
    res.json(post);
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ message: 'Error updating like' });
  }
};

// @desc    Add comment to post
// @route   POST /api/posts/:id/comment
// @access  Private
const addComment = async (req, res) => {
  try {
    const { content } = req.body;
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const comment = {
      author: req.user._id,
      content
    };

    post.comments.push(comment);
    await post.save();

    // Populate the new comment's author details
    const populatedPost = await Post.findById(post._id)
      .populate('author', 'username displayName avatar')
      .populate({
        path: 'comments.author',
        select: 'username displayName avatar'
      });

    res.json(populatedPost);
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ message: 'Error adding comment' });
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Check if user owns the post
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await post.remove();
    res.json({ message: 'Post removed' });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Error deleting post' });
  }
};

module.exports = {
  createPost,
  getAllPosts,
  toggleLike,
  addComment,
  deletePost
};
