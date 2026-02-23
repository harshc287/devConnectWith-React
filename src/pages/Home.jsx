import React from "react";
import PostForm from "../components/PostForm/PostForm";
import PostCard from "../components/PostCard/PostCard";
import Sidebar from "../components/Sidebar/Sidebar";
import useInfinitePosts from "../hooks/useInfinitePosts";

const Home = () => {
  const { posts, loadMore, loading } = useInfinitePosts();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 flex gap-8">
      <div className="flex-1 max-w-2xl">
        <PostForm />

        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}

        <button
          onClick={loadMore}
          disabled={loading}
          className="w-full mt-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      </div>

      <div className="hidden lg:block">
        <Sidebar />
      </div>
    </div>
  );
};

export default Home;