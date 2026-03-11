'use client';

import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { motion } from 'motion/react';

export function Blog() {
  const posts = [
    {
      title: 'Building Scalable React Applications',
      excerpt: 'Learn best practices for structuring large-scale React applications with modern tools and patterns.',
      date: 'March 8, 2026',
      readTime: '8 min read',
      category: 'React',
    },
    {
      title: 'Mastering TypeScript in 2026',
      excerpt: 'Advanced TypeScript techniques to write safer, more maintainable code in your projects.',
      date: 'March 5, 2026',
      readTime: '10 min read',
      category: 'TypeScript',
    },
    {
      title: 'The Future of Web Development',
      excerpt: 'Exploring emerging trends and technologies shaping the future of web development.',
      date: 'March 1, 2026',
      readTime: '6 min read',
      category: 'Web Dev',
    },
  ];

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Latest Articles
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-6 max-w-2xl mx-auto">
            Thoughts on software development, technology, and everything in between.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white dark:bg-gray-800 border-none shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Button variant="link" className="p-0 h-auto text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300">
                    Read More
                    <ArrowRight size={16} className="ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
