import { useEffect, useState } from "react";
import { fetchPosts } from "../api/post.api";

const LIMIT = 10;

const useInfinitePosts = () => {
  const [posts, setPosts] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);

  const loadMore = async () => {
    setLoading(true);
    const data = await fetchPosts(LIMIT, skip);
const transformed = data.posts.map(p => ({
  id: `${p.id}-${skip}`,
  userId: p.userId,
  userName: `User ${p.userId}`,
  userAvatar: `https://i.pravatar.cc/150?img=${(userId % 70) + 1}`,
  content: p.body,
  timestamp: new Date().toISOString(),
  likes: Math.floor(Math.random() * 200),
  comments: Math.floor(Math.random() * 40),
  shares: Math.floor(Math.random() * 20),
}));

    setPosts(prev => [...prev, ...transformed]);
    setSkip(prev => prev + LIMIT);
    setLoading(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  return { posts, loadMore, loading };
};

export default useInfinitePosts;