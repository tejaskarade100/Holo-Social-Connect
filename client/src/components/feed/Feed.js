import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle, Share2, Image, Send, X } from 'lucide-react';
import axios from 'axios';
import './Feed.css';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [media, setMedia] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState([]);

  const handleMediaChange = (e) => {
    const files = Array.from(e.target.files);
    setMedia(files);
    
    // Create preview URLs
    const previewUrls = files.map(file => URL.createObjectURL(file));
    setPreview(previewUrls);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !media.length) return;
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append('content', content);
      media.forEach(file => formData.append('media', file));

      const response = await axios.post('/api/posts', formData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      onPostCreated(response.data);
      setContent('');
      setMedia([]);
      setPreview([]);
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white">
              {localStorage.getItem('user') && JSON.parse(localStorage.getItem('user')).displayName?.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="flex-grow">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full bg-gray-700 text-white rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              rows="3"
            />
            
            {preview.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mt-2">
                {preview.map((url, index) => (
                  <div key={index} className="relative">
                    <img src={url} alt="Preview" className="rounded-lg w-full h-32 object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setMedia(media.filter((_, i) => i !== index));
                        setPreview(preview.filter((_, i) => i !== index));
                      }}
                      className="absolute top-1 right-1 bg-gray-900/70 rounded-full p-1"
                    >
                      <X size={16} className="text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between mt-3">
              <label className="cursor-pointer text-purple-400 hover:text-purple-300 transition">
                <Image size={20} />
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleMediaChange}
                  className="hidden"
                />
              </label>
              <button
                type="submit"
                disabled={isLoading || (!content.trim() && !media.length)}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

const Post = ({ post, onLike, onComment }) => {
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));
  const isLiked = post.likes.includes(user?._id);

  const handleLike = async () => {
    try {
      await axios.post(`/api/posts/${post._id}/like`, {}, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      onLike(post._id);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    try {
      const response = await axios.post(
        `/api/posts/${post._id}/comment`,
        { content: comment },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );
      setComment('');
      onComment(response.data);
    } catch (error) {
      console.error('Error commenting:', error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gray-800 rounded-xl p-4 mb-4"
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white">
            {post.author.displayName?.charAt(0).toUpperCase()}
          </div>
        </div>
        <div className="flex-grow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">{post.author.displayName}</h3>
              <p className="text-gray-400 text-sm">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
          
          <p className="mt-2 text-white">{post.content}</p>
          
          {post.media && post.media.length > 0 && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {post.media.map((media, index) => (
                <img
                  key={index}
                  src={media.url}
                  alt=""
                  className="rounded-lg w-full h-48 object-cover"
                />
              ))}
            </div>
          )}

          <div className="mt-4 flex items-center space-x-4">
            <button
              onClick={handleLike}
              className={`flex items-center space-x-1 ${
                isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              } transition`}
            >
              <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              <span>{post.likes.length}</span>
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-1 text-gray-400 hover:text-white transition"
            >
              <MessageCircle size={20} />
              <span>{post.comments.length}</span>
            </button>
            <button className="flex items-center space-x-1 text-gray-400 hover:text-white transition">
              <Share2 size={20} />
            </button>
          </div>

          <AnimatePresence>
            {showComments && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="mt-4"
              >
                <div className="space-y-4">
                  {post.comments.map((comment, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-sm">
                        {comment.author.displayName?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-grow bg-gray-700 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-white">{comment.author.displayName}</h4>
                          <span className="text-gray-400 text-xs">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-200 mt-1">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleComment} className="mt-4 flex items-center space-x-2">
                  <input
                    type="text"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Write a comment..."
                    className="flex-grow bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <button
                    type="submit"
                    disabled={!comment.trim()}
                    className="text-purple-500 hover:text-purple-400 transition disabled:opacity-50"
                  >
                    <Send size={20} />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('/api/posts', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handlePostLiked = (postId) => {
    setPosts(posts.map(post => {
      if (post._id === postId) {
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        const likes = post.likes.includes(userId)
          ? post.likes.filter(id => id !== userId)
          : [...post.likes, userId];
        return { ...post, likes };
      }
      return post;
    }));
  };

  const handlePostCommented = (updatedPost) => {
    setPosts(posts.map(post =>
      post._id === updatedPost._id ? updatedPost : post
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 p-4">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <CreatePost onPostCreated={handlePostCreated} />
      <div className="space-y-6">
        {posts.map(post => (
          <Post
            key={post._id}
            post={post}
            onLike={handlePostLiked}
            onComment={handlePostCommented}
          />
        ))}
      </div>
    </div>
  );
};

export default Feed;
