// utils/dummyData.js
export const generateDummyPosts = (count = 20) => {
  const posts = [];
  
  for (let i = 1; i <= count; i++) {
    posts.push({
      id: i,
      userId: Math.floor(Math.random() * 10) + 1,
      userName: `User ${i}`,
      userAvatar: `https://i.pravatar.cc/150?img=${i}`,
      content: `This is post content #${i}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      likes: Math.floor(Math.random() * 100),
      comments: Math.floor(Math.random() * 20),
      shares: Math.floor(Math.random() * 10),
      isLiked: false,
      tags: ['react', 'javascript', 'webdev'].slice(0, Math.floor(Math.random() * 3) + 1)
    });
  }
  
  return posts;
};

export const dummyUsers = [
  {
    id: 1,
    name: 'Harsh Chouhan',
    email: 'Hari@example.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    bio: 'Full Stack Developer | React Enthusiast',
    location: 'Pune (MH), India',
    website: 'harsh.dev',
    joinDate: '2023-01-15'
  },
  // Add more dummy users as needed
];