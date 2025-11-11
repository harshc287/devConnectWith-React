// components/Sidebar.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user } = useAuth();

  // Mock suggested users
  const suggestedUsers = [
    {
      id: 2,
      name: 'Sarah Chen',
      avatar: 'https://i.pravatar.cc/150?img=5',
      title: 'Frontend Developer',
      mutualConnections: 12
    },
    {
      id: 3,
      name: 'Mike Johnson',
      avatar: 'https://i.pravatar.cc/150?img=8',
      title: 'Full Stack Engineer',
      mutualConnections: 8
    },
    {
      id: 4,
      name: 'Emily Davis',
      avatar: 'https://i.pravatar.cc/150?img=11',
      title: 'UI/UX Designer',
      mutualConnections: 15
    }
  ];

  const trendingTopics = [
    { name: '#ReactJS', posts: '45.2K' },
    { name: '#TypeScript', posts: '32.1K' },
    { name: '#WebDevelopment', posts: '28.7K' },
    { name: '#JavaScript', posts: '67.8K' }
  ];

  return (
    <div className="w-80 space-y-6">
      {/* User Profile Card */}
      {user && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {user.name}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {user.bio}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-bold text-gray-900 dark:text-white">245</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Posts</div>
            </div>
            <div>
              <div className="font-bold text-gray-900 dark:text-white">1.2K</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Followers</div>
            </div>
            <div>
              <div className="font-bold text-gray-900 dark:text-white">856</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Following</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Who to Follow */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Who to Follow
        </h3>
        
        <div className="space-y-4">
          {suggestedUsers.map(user => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                    {user.name}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {user.mutualConnections} mutual connections
                  </p>
                </div>
              </div>
              <button className="text-blue-500 hover:text-blue-600 text-sm font-medium">
                Follow
              </button>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-4 text-blue-500 hover:text-blue-600 text-sm font-medium text-center">
          See more
        </button>
      </motion.div>

      {/* Trending Topics */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6"
      >
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          Trending Topics
        </h3>
        
        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div key={topic.name} className="flex justify-between items-center">
              <span className="text-blue-500 hover:text-blue-600 cursor-pointer font-medium">
                {topic.name}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {topic.posts} posts
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Sidebar;