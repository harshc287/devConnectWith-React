// src/pages/Profile.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import PostCard from '../components/PostCard/PostCard'; // Updated import path

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    website: user?.website || '',
    location: user?.location || ''
  });

  // Mock user posts
  const [userPosts] = useState([
    {
      id: 1,
      userId: 1,
      userName: user?.name,
      userAvatar: user?.avatar,
      content: "Just deployed my new React project! 🚀 So excited to share it with the community.",
      timestamp: new Date().toISOString(),
      likes: 42,
      comments: 8,
      shares: 3
    },
    {
      id: 2,
      userId: 1,
      userName: user?.name,
      userAvatar: user?.avatar,
      content: "TypeScript has completely changed how I write JavaScript. The type safety is incredible!",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      likes: 28,
      comments: 12,
      shares: 5
    }
  ]);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Please log in to view your profile
          </h2>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    // In a real app, you'd update the user profile via API
    setIsEditing(false);
    // updateProfile(editForm); // This would call the context function
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-6"
      >
        {/* Cover Photo */}
        <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>
        
        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center -mt-16 sm:-mt-12">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-lg"
            />
            
            <div className="sm:ml-6 mt-4 sm:mt-0 flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                    className="text-2xl font-bold bg-transparent border-b border-gray-300 dark:border-gray-600 focus:outline-none focus:border-blue-500 text-gray-900 dark:text-white"
                  />
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                    className="w-full bg-transparent border border-gray-300 dark:border-gray-600 rounded-lg p-2 focus:outline-none focus:border-blue-500 text-gray-700 dark:text-gray-300"
                    rows="3"
                  />
                  <div className="flex space-x-4">
                    <button
                      onClick={handleSave}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {user.name}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    {user.bio}
                  </p>
                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>📧 {user.email}</span>
                    {user.location && <span>📍 {user.location}</span>}
                    {user.website && <span>🌐 {user.website}</span>}
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Edit Profile
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* User Posts */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {userPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;