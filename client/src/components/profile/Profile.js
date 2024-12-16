import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, AlertCircle, Image, Edit2, X } from 'lucide-react';
import axios from 'axios';
import './Profile.css';

const LogoutConfirmation = ({ onConfirm, onCancel }) => {
  return (
    <motion.div
      className="fixed inset-0 backdrop-blur-sm bg-black/50 flex items-center justify-center z-[60]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-gray-800 rounded-lg p-6 w-96 relative shadow-xl"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
      >
        <div className="text-center mb-6">
          <div className="mx-auto w-12 h-12 flex items-center justify-center text-yellow-500 mb-4">
            <AlertCircle size={48} />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-white">
            Confirm Logout
          </h3>
          <p className="text-gray-400">
            Are you sure you want to logout?
          </p>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 rounded-lg transition duration-300 bg-gray-700 text-gray-200 hover:bg-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition duration-300"
          >
            Logout
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Profile = ({ user, onClose, onLogout }) => {
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    displayName: user?.displayName || '',
    bio: user?.bio || '',
    avatar: user?.avatar || null
  });

  useEffect(() => {
    fetchUserPosts();
  }, []);

  const fetchUserPosts = async () => {
    try {
      const response = await axios.get(`/api/posts/user/${user.username}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      setUserPosts(response.data);
    } catch (error) {
      console.error('Error fetching user posts:', error);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('displayName', profileData.displayName);
      formData.append('bio', profileData.bio);
      if (profileData.avatar instanceof File) {
        formData.append('avatar', profileData.avatar);
      }

      const response = await axios.put('/api/users/profile', formData, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      // Update local storage with new user data
      localStorage.setItem('user', JSON.stringify(response.data));
      setEditMode(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileData(prev => ({
        ...prev,
        avatar: file
      }));
    }
  };

  return (
    <motion.div 
      className="fixed inset-0 backdrop-blur-sm bg-black/50 flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="bg-gray-800 rounded-lg w-3/4 h-[85vh] relative flex flex-col shadow-xl"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-200"
        >
          <X size={24} />
        </button>
        
        <div className="p-6 border-b border-gray-700">
          {editMode ? (
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-white text-3xl overflow-hidden">
                    {profileData.avatar instanceof File ? (
                      <img
                        src={URL.createObjectURL(profileData.avatar)}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      profileData.displayName?.charAt(0).toUpperCase()
                    )}
                  </div>
                  <label className="absolute bottom-0 right-0 bg-gray-700 rounded-full p-2 cursor-pointer">
                    <Image size={16} className="text-white" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={profileData.displayName}
                    onChange={(e) => setProfileData(prev => ({ ...prev, displayName: e.target.value }))}
                    placeholder="Display Name"
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2 mb-2"
                  />
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Bio"
                    className="w-full bg-gray-700 text-white rounded-lg px-4 py-2"
                    rows="3"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="flex items-center space-x-4">
              <div className="w-24 h-24 bg-purple-600 rounded-full flex items-center justify-center text-white text-3xl overflow-hidden">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user.displayName?.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <div className="flex items-center space-x-4">
                  <h2 className="text-2xl font-bold text-white">{user.displayName}</h2>
                  <button
                    onClick={() => setEditMode(true)}
                    className="text-gray-400 hover:text-white transition"
                  >
                    <Edit2 size={20} />
                  </button>
                </div>
                <p className="text-gray-400">@{user.username}</p>
                {user.bio && (
                  <p className="text-gray-300 mt-2">{user.bio}</p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <h3 className="text-xl font-semibold text-white mb-4">Your Posts</h3>
          {loading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
            </div>
          ) : error ? (
            <div className="text-center text-red-500">
              {error}
            </div>
          ) : userPosts.length === 0 ? (
            <div className="text-center text-gray-400">
              No posts yet
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {userPosts.map(post => (
                <div
                  key={post._id}
                  className="aspect-square bg-gray-700 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition"
                >
                  {post.media && post.media[0] ? (
                    <img
                      src={post.media[0].url}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 p-4 text-center">
                      {post.content.substring(0, 100)}...
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-700 mt-auto">
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full bg-red-600 text-white rounded-lg py-2 font-semibold hover:bg-red-700 transition duration-300 flex items-center justify-center space-x-2"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showLogoutConfirm && (
          <LogoutConfirmation
            onConfirm={() => {
              onLogout();
              setShowLogoutConfirm(false);
              onClose();
            }}
            onCancel={() => setShowLogoutConfirm(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Profile;
