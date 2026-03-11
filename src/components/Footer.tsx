'use client';

import { Heart, Github, Linkedin, Mail, Instagram } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

export function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = (id: string) => {
    // If we're not on the home page, navigate there first
    if (pathname !== '/') {
      router.push('/');
      // Wait for navigation to complete, then scroll
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Alex Chen
            </h3>
            <p className="text-gray-400">
              Full Stack Developer & Adventure Enthusiast
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('about')} className="block text-gray-400 hover:text-white transition-colors">
                About
              </button>
              <button onClick={() => scrollToSection('projects')} className="block text-gray-400 hover:text-white transition-colors">
                Projects
              </button>
              <button onClick={() => scrollToSection('blog')} className="block text-gray-400 hover:text-white transition-colors">
                Blog
              </button>
            </div>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('skills')} className="block text-gray-400 hover:text-white transition-colors">
                Skills
              </button>
              <button onClick={() => scrollToSection('experience')} className="block text-gray-400 hover:text-white transition-colors">
                Experience
              </button>
              <button onClick={() => scrollToSection('contact')} className="block text-gray-400 hover:text-white transition-colors">
                Contact
              </button>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-purple-600 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-purple-600 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:alex@example.com"
                className="p-2 rounded-full bg-gray-800 hover:bg-purple-600 transition-colors"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-800 hover:bg-purple-600 transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 Alex Chen. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-2">
            Made with <Heart size={16} className="text-red-500" /> and lots of coffee
          </p>
        </div>
      </div>
    </footer>
  );
}