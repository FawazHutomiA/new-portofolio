'use client';

import { Code2, Mountain, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mb-4">
              <Code2 className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Developer</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Passionate about creating elegant solutions to complex problems with modern web technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mb-4">
              <Mountain className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Adventurer</h3>
            <p className="text-gray-600 dark:text-gray-400">
              When I'm not coding, you'll find me hiking mountains and exploring the great outdoors.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center mb-4">
              <Heart className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Innovator</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Driven by curiosity and a love for learning, always exploring new technologies and ideas.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I'm a full-stack developer with a passion for building beautiful, functional web applications. 
            With over 5 years of experience in the industry, I've worked with startups and established companies 
            to bring their visions to life.
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
            Beyond the screen, I'm an adventure enthusiast who believes the best code is written by those who 
            live fully. My love for hiking and outdoor exploration teaches me resilience, problem-solving, 
            and the value of taking calculated risks—skills that translate perfectly into software development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
