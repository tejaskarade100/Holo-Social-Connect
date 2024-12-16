import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to HOLO
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Connect with friends and share your thoughts with the world.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Share Your Story
              </h2>
              <p className="text-blue-700 dark:text-blue-200">
                Create posts, share photos, and connect with others.
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900 p-6 rounded-lg">
              <h2 className="text-xl font-semibold text-purple-900 dark:text-purple-100 mb-2">
                Join the Community
              </h2>
              <p className="text-purple-700 dark:text-purple-200">
                Follow friends and discover new connections.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home; 