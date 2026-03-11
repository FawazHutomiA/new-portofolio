'use client';

import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';

export function Experience() {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Inc.',
      period: '2022 - Present',
      description: 'Leading development of enterprise-scale web applications. Architecting scalable solutions and mentoring junior developers.',
    },
    {
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      period: '2020 - 2022',
      description: 'Built core features for a SaaS platform serving 10K+ users. Implemented CI/CD pipelines and reduced deployment time by 60%.',
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency Co.',
      period: '2019 - 2020',
      description: 'Developed responsive websites and web applications for various clients. Collaborated with designers to create pixel-perfect UIs.',
    },
    {
      title: 'Junior Developer',
      company: 'WebDev Solutions',
      period: '2018 - 2019',
      description: 'Started my professional journey building web applications. Gained expertise in React, Node.js, and modern development practices.',
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Experience Timeline
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-blue-600 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-0 w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center hidden md:flex">
                  <Briefcase className="text-white" size={24} />
                </div>

                {/* Content */}
                <div className="md:ml-24 p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <span className="text-purple-600 dark:text-purple-400 font-medium">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-lg text-gray-700 dark:text-gray-300 mb-3">
                    {exp.company}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
