import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, User, Bell, X } from 'lucide-react';
import Profile from './profile/Profile';

const Header = ({ user, onLogout }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'John liked your post', time: '2 min ago' },
    { id: 2, text: 'Sarah commented on your photo', time: '1 hour ago' },
  ]);

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-white">
            HOLO
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                {/* Notifications */}
                <div className="relative">
                  <button className="text-gray-400 hover:text-white transition">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      2
                    </span>
                  </button>
                </div>

                {/* Profile Button */}
                <button
                  onClick={() => setShowProfile(true)}
                  className="flex items-center space-x-2 text-gray-400 hover:text-white transition"
                >
                  <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white">
                    {user.displayName?.charAt(0).toUpperCase()}
                  </div>
                  <span>{user.displayName}</span>
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden text-gray-400 hover:text-white transition"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-800 border-t border-gray-700"
          >
            <div className="px-4 py-2 space-y-2">
              {user ? (
                <>
                  <button
                    onClick={() => {
                      setShowProfile(true);
                      setShowMobileMenu(false);
                    }}
                    className="w-full flex items-center space-x-2 text-gray-400 hover:text-white transition py-2"
                  >
                    <User size={20} />
                    <span>Profile</span>
                  </button>
                  <button
                    className="w-full flex items-center space-x-2 text-gray-400 hover:text-white transition py-2"
                  >
                    <Bell size={20} />
                    <span>Notifications</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/auth"
                  className="block text-center bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                  onClick={() => setShowMobileMenu(false)}
                >
                  Login / Sign Up
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <Profile
            user={user}
            onClose={() => setShowProfile(false)}
            onLogout={onLogout}
          />
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
