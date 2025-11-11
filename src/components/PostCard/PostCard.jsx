// src/components/PostCard/PostCard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-4 transition-colors"
    >
      {/* Post Header */}
      <div className="flex items-center space-x-3 mb-4">
        <img
          src={post.userAvatar}
          alt={post.userName}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <h3 className="font-semibold text-gray-800 dark:text-white">
            {post.userName}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(post.timestamp).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        {post.content}
      </p>

      {/* Post Actions */}
      <div className="flex space-x-4 text-gray-500 dark:text-gray-400">
        <button
          onClick={handleLike}
          className={`flex items-center space-x-1 transition-colors ${
            isLiked ? 'text-red-500' : 'hover:text-red-500'
          }`}
        >
          <span>❤️</span>
          <span>{likes}</span>
        </button>
        
        <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
          <span>💬</span>
          <span>{post.comments}</span>
        </button>
        
        <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
          <span>🔄</span>
          <span>{post.shares}</span>
        </button>
      </div>
    </motion.div>
  );
};

export default PostCard;