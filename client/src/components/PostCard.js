import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { HeartIcon, ChatIcon, ShareIcon } from '@heroicons/react/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/solid';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post, socket }) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();
  const isLiked = post.likes.includes(user?._id);

  const handleLike = () => {
    socket.emit('likePost', { postId: post._id, userId: user._id });
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    socket.emit('createComment', {
      postId: post._id,
      comment: {
        content: newComment,
        author: user._id,
        authorName: user.displayName,
      },
    });
    setNewComment('');
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden"
    >
      {/* Post Header */}
      <div className="p-4 flex items-center space-x-3">
        <Link to={`/profile/${post.author.username}`}>
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
            {post.author.displayName[0]}
          </div>
        </Link>
        <div className="flex-1">
          <Link to={`/profile/${post.author.username}`}>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {post.author.displayName}
            </h3>
            <p className="text-sm text-gray-500">
              @{post.author.username} · {format(new Date(post.createdAt), 'MMM d')}
            </p>
          </Link>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 py-2 text-gray-800 dark:text-gray-200">
        {post.content}
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="relative">
          <img
            src={post.image}
            alt="Post content"
            className="w-full object-cover max-h-96"
          />
        </div>
      )}

      {/* Post Actions */}
      <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <button
            onClick={handleLike}
            className={`flex items-center space-x-2 ${
              isLiked ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {isLiked ? (
              <HeartSolid className="w-5 h-5" />
            ) : (
              <HeartIcon className="w-5 h-5" />
            )}
            <span>{post.likes.length}</span>
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-gray-500 dark:text-gray-400"
          >
            <ChatIcon className="w-5 h-5" />
            <span>{post.comments.length}</span>
          </button>

          <button className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
            <ShareIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="p-4 space-y-4">
            {post.comments.map((comment, index) => (
              <div key={index} className="flex space-x-3">
                <div className="w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center text-white text-sm">
                  {comment.author.displayName[0]}
                </div>
                <div className="flex-1">
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                    <p className="font-medium text-sm text-gray-900 dark:text-white">
                      {comment.author.displayName}
                    </p>
                    <p className="text-gray-800 dark:text-gray-200">
                      {comment.content}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {format(new Date(comment.createdAt), 'MMM d, h:mm a')}
                  </p>
                </div>
              </div>
            ))}

            {/* Comment Input */}
            <form onSubmit={handleComment} className="flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PostCard; 