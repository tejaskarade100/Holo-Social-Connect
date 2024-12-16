import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import PostCard from './PostCard';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const { user } = useAuth();
  const isOwnProfile = user?.username === username;

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const [profileRes, postsRes] = await Promise.all([
        axios.get(`/api/users/${username}`),
        axios.get(`/api/posts/user/${username}`)
      ]);
      setProfile(profileRes.data);
      setPosts(postsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleFollow = async () => {
    try {
      const res = await axios.post(`/api/users/${profile._id}/follow`);
      setProfile(prev => ({
        ...prev,
        followers: res.data.followers
      }));
    } catch (error) {
      console.error('Error following user:', error);
    }
  };

  const handleUpdateProfile = async (data) => {
    try {
      const formData = new FormData();
      Object.keys(data).forEach(key => {
        formData.append(key, data[key]);
      });

      const res = await axios.put('/api/users/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setProfile(res.data);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center space-x-6">
          <div className="relative">
            <img
              src={profile.avatar || `https://ui-avatars.com/api/?name=${profile.displayName}`}
              alt={profile.displayName}
              className="w-24 h-24 rounded-full object-cover"
            />
            {isOwnProfile && (
              <button
                onClick={() => setIsEditing(true)}
                className="absolute bottom-0 right-0 bg-blue-500 text-white p-1 rounded-full"
              >
                Edit
              </button>
            )}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{profile.displayName}</h1>
            <p className="text-gray-600 dark:text-gray-400">@{profile.username}</p>
            <p className="mt-2">{profile.bio}</p>
            <div className="flex space-x-4 mt-4">
              <div>
                <span className="font-bold">{profile.followers.length}</span>{' '}
                <span className="text-gray-600 dark:text-gray-400">Followers</span>
              </div>
              <div>
                <span className="font-bold">{profile.following.length}</span>{' '}
                <span className="text-gray-600 dark:text-gray-400">Following</span>
              </div>
            </div>
            {!isOwnProfile && (
              <button
                onClick={handleFollow}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-full"
              >
                {profile.followers.includes(user?._id) ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map(post => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Profile; 