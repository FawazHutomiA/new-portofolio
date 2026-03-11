'use client';

import React from 'react';
import { Code2, Palette, Database, Cloud } from 'lucide-react';
import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend',
      skills: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
      color: 'from-purple-600 to-pink-600',
    },
    {
      icon: Database,
      title: 'Backend',
      skills: ['Node.js', 'NestJS', 'Express', 'GraphQL'],
      color: 'from-blue-600 to-cyan-600',
    },
    {
      icon: Palette,
      title: 'Database',
      skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma'],
      color: 'from-green-600 to-emerald-600',
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['Docker', 'Azure', 'AWS', 'GitHub Actions'],
      color: 'from-orange-600 to-red-600',
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Skills & Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {category.title}
                </h3>
                <div className="space-y-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
