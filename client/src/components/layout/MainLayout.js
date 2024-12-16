import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  HomeIcon,
  UserIcon,
  BellIcon,
  SearchIcon,
  PlusCircleIcon,
} from '@heroicons/react/outline';

const MainLayout = ({ children }) => {
  const location = useLocation();
  const { user } = useAuth();

  const navigationItems = [
    { path: '/', icon: HomeIcon, label: 'Home' },
    { path: '/explore', icon: SearchIcon, label: 'Explore' },
    { path: '/notifications', icon: BellIcon, label: 'Notifications' },
    { path: `/profile/${user?.username}`, icon: UserIcon, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation Bar - Mobile */}
      <nav className="fixed top-0 w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-50 md:hidden">
        <div className="flex justify-between items-center px-4 py-3">
          <h1 className="text-xl font-bold text-blue-600">HOLO</h1>
          <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <PlusCircleIcon className="w-6 h-6 text-blue-600" />
          </button>
        </div>
      </nav>

      {/* Side Navigation - Desktop */}
      <nav className="hidden md:fixed md:flex md:flex-col md:w-64 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-blue-600">HOLO</h1>
        </div>
        <div className="flex-1 px-2">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-full transition-colors ${
                location.pathname === item.path
                  ? 'bg-blue-50 dark:bg-blue-900 text-blue-600'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
          <button className="w-full mt-4 bg-blue-600 text-white rounded-full py-3 font-medium hover:bg-blue-700 transition-colors">
            Create Post
          </button>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              {user?.displayName?.[0]}
            </div>
            <div className="flex-1">
              <div className="font-medium">{user?.displayName}</div>
              <div className="text-sm text-gray-500">@{user?.username}</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation Bar - Mobile */}
      <nav className="fixed bottom-0 w-full bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 md:hidden">
        <div className="flex justify-around px-4 py-2">
          {navigationItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`p-2 rounded-full ${
                location.pathname === item.path
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <item.icon className="w-6 h-6" />
            </Link>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="md:ml-64 pt-14 md:pt-0 pb-16 md:pb-0">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout; 