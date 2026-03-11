export interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink: string;
  githubLink: string;
}

export const allProjects: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Built with modern technologies for optimal performance.',
    image: 'https://images.unsplash.com/photo-1658297063569-162817482fb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBzaG9wcGluZyUyMG9ubGluZXxlbnwxfHx8fDE3NzMxNDUxNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Task Management SaaS',
    description: 'Collaborative project management tool with real-time updates, team chat, Kanban boards, and advanced analytics dashboard.',
    image: 'https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NzMxMTkxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Mobile Fitness Tracker',
    description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics with AI-powered recommendations.',
    image: 'https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzczMTM3MDg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React Native', 'GraphQL', 'MongoDB', 'AWS'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'AI Content Generator',
    description: 'SaaS platform leveraging AI to generate high-quality content for blogs, social media, and marketing campaigns.',
    image: 'https://images.unsplash.com/photo-1628017975048-74768e00219e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMG9mZmljZXxlbnwxfHx8fDE3NzMxMjY2NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'NestJS', 'OpenAI', 'Docker'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for managing multiple social media accounts with scheduling, reporting, and engagement tracking.',
    image: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbXxlbnwxfHx8fDE3NzMxNTg3MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Vue.js', 'Express', 'Redis', 'Azure'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Real Estate Platform',
    description: 'Property listing and management platform with virtual tours, mortgage calculators, and agent matching.',
    image: 'https://images.unsplash.com/photo-1666723043169-22e29545675c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc3MzE3MDAxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Stripe'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Portfolio Website Builder',
    description: 'No-code platform for creating beautiful portfolio websites with drag-and-drop interface and customizable templates.',
    image: 'https://images.unsplash.com/photo-1707836868495-3307d371aba4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MzIwMjYyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'Node.js', 'MongoDB', 'AWS S3'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Real-time analytics platform with customizable widgets, data visualization, and automated reporting features.',
    image: 'https://images.unsplash.com/photo-1759752394755-1241472b589d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3MlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzczMDk0NTA0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['TypeScript', 'D3.js', 'PostgreSQL', 'Docker'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Video Streaming Platform',
    description: 'Netflix-like streaming service with video hosting, user subscriptions, and recommendation algorithms.',
    image: 'https://images.unsplash.com/photo-1762340274205-06b6e0147640?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHN0cmVhbWluZyUyMHBsYXRmb3JtfGVufDF8fHx8MTc3MzIwMzg2OHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Next.js', 'Node.js', 'AWS', 'Redis'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Food Delivery App',
    description: 'Mobile-first food delivery platform connecting restaurants with customers, featuring real-time tracking and payments.',
    image: 'https://images.unsplash.com/photo-1601972602288-3be527b4f18a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZGVsaXZlcnklMjBhcHB8ZW58MXx8fHwxNzczMTY2OTM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React Native', 'Express', 'MongoDB', 'Socket.io'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Learning Management System',
    description: 'Educational platform with course creation, video lessons, quizzes, and student progress tracking.',
    image: 'https://images.unsplash.com/photo-1628017975048-74768e00219e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMG9mZmljZXxlbnwxfHx8fDE3NzMxMjY2NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'Vimeo API'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    title: 'Cryptocurrency Tracker',
    description: 'Real-time crypto price tracking with portfolio management, alerts, and market analysis tools.',
    image: 'https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHNjcmVlbnxlbnwxfHx8fDE3NzMxMTkxNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['React', 'TypeScript', 'CoinGecko API', 'Chart.js'],
    liveLink: '#',
    githubLink: '#',
  },
];

export const featuredProjects = allProjects.slice(0, 6);
