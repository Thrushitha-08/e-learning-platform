export const mockCourses = [
  {
    id: 'web-dev-bootcamp',
    title: 'The Complete Web Developer Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, React, Node.js and more from scratch.',
    category: 'Web Dev',
    level: 'Beginner',
    rating: 4.8,
    enrollments: 12500,
    price: 89.99,
    premium: false,
    duration: '42h 30m',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
    videos: [
      { id: 'v1', title: 'Introduction to Web Development', duration: '15:20', isFree: true },
      { id: 'v2', title: 'How the Web Works', duration: '22:15', isFree: true },
      { id: 'v3', title: 'HTML5 Basics', duration: '45:00', isFree: false },
      { id: 'v4', title: 'CSS3 Styling', duration: '50:30', isFree: false },
      { id: 'v5', title: 'JavaScript Fundamentals', duration: '1:15:00', isFree: false }
    ]
  },
  {
    id: 'ai-masterclass',
    title: 'Machine Learning & AI Masterclass',
    description: 'Master Python, TensorFlow, PyTorch, and build real AI models.',
    category: 'AI',
    level: 'Advanced',
    rating: 4.9,
    enrollments: 8400,
    price: 129.99,
    premium: true,
    duration: '55h 00m',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
    videos: [
      { id: 'v1', title: 'What is Machine Learning?', duration: '18:40', isFree: true },
      { id: 'v2', title: 'Setting up Python Environment', duration: '25:10', isFree: true },
      { id: 'v3', title: 'Data Preprocessing', duration: '40:00', isFree: false },
      { id: 'v4', title: 'Linear Regression', duration: '55:30', isFree: false },
    ]
  },
  {
    id: 'python-programming',
    title: 'Python for Beginners',
    description: 'Start your programming journey with the most popular language.',
    category: 'Programming',
    level: 'Beginner',
    rating: 4.7,
    enrollments: 22000,
    price: 49.99,
    premium: false,
    duration: '20h 15m',
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=80',
    videos: [
      { id: 'v1', title: 'Installing Python', duration: '10:00', isFree: true },
      { id: 'v2', title: 'Variables and Data Types', duration: '20:00', isFree: true },
      { id: 'v3', title: 'Control Flow (If/Else)', duration: '35:00', isFree: false },
    ]
  },
  {
    id: 'react-advanced',
    title: 'Advanced React Patterns',
    description: 'Learn Hooks, Context, State Management and Design Patterns.',
    category: 'Web Dev',
    level: 'Intermediate',
    rating: 4.9,
    enrollments: 6500,
    price: 79.99,
    premium: true,
    duration: '15h 45m',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=600&q=80',
    videos: [
      { id: 'v1', title: 'Advanced Hooks Tutorial', duration: '30:00', isFree: true },
      { id: 'v2', title: 'Custom Hooks in depth', duration: '45:00', isFree: true },
      { id: 'v3', title: 'Context API Best Practices', duration: '50:00', isFree: false },
    ]
  }
];

export const userProgress = {
  'web-dev-bootcamp': {
    progress: 45,
    lastWatched: 'v3'
  },
  'python-programming': {
    progress: 10,
    lastWatched: 'v1'
  }
};
