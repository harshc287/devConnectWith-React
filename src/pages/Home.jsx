// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PostCard from '../components/PostCard/PostCard'; // Updated import path
import PostForm from '../components/PostForm/PostForm'; // Updated import path
import Sidebar from '../components/Sidebar/Sidebar'; // Updated import path
import useFetch from '../hooks/useFetch';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  useEffect(() => {
    if (data) {
      const transformedPosts = data.slice(0, 10).map(post => ({
        id: post.id,
        userId: post.userId,
        userName: `User ${post.userId}`,
        userAvatar: `https://i.pravatar.cc/150?img=${post.userId}`,
        content: post.body,
        timestamp: new Date().toISOString(),
        likes: Math.floor(Math.random() * 100),
        comments: Math.floor(Math.random() * 20),
        shares: Math.floor(Math.random() * 10)
      }));
      setPosts(transformedPosts);
    }
  }, [data]);

  const handleAddPost = (newPost) => {
    const post = {
      id: posts.length + 1,
      userId: 1,
      userName: 'Current User',
      userAvatar: 'https://i.pravatar.cc/150?img=1',
      content: newPost,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: 0,
      shares: 0
    };
    setPosts(prev => [post, ...prev]);
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>
  );

  if (error) return (
    <div className="text-center py-8">
      <div className="text-red-500 text-lg">Error loading posts</div>
      <button 
        onClick={() => window.location.reload()}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Retry
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      <div className="flex gap-8">
        {/* Main Content */}
        <div className="flex-1 max-w-2xl">
          <PostForm onAddPost={handleAddPost} />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </motion.div>

          {posts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-gray-400 text-lg">
                No posts yet. Be the first to share something!
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>
      </div>
    </div>
  );
};

export default Home;