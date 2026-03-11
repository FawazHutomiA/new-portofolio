'use client';

import { useState } from 'react';
import Masonry from 'react-responsive-masonry';
import { X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

export function AdventureGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const adventures = [
    {
      image: 'https://images.unsplash.com/photo-1595368062405-e4d7840cba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzMxMjkwNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Summit Achievement',
    },
    {
      image: 'https://images.unsplash.com/photo-1758272959595-1d4113b1118b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vciUyMGZyaWVuZHN8ZW58MXx8fHwxNzczMjAzMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Camping Adventures',
    },
    {
      image: 'https://images.unsplash.com/photo-1498229336544-f8b7b71c38c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBleHBsb3JhdGlvbiUyMGZvcmVzdHxlbnwxfHx8fDE3NzMyMDMyOTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Forest Exploration',
    },
    {
      image: 'https://images.unsplash.com/photo-1758618131833-70f14f9e869a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjB0ZWFtJTIwaGlraW5nfGVufDF8fHx8MTc3MzIwMzI5OHww&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Team Adventures',
    },
    {
      image: 'https://images.unsplash.com/photo-1623342625781-349707c4332a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1taXQlMjBtb3VudGFpbiUyMHBlYWt8ZW58MXx8fHwxNzczMjAzMjk5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Mountain Peaks',
    },
    {
      image: 'https://images.unsplash.com/photo-1595368062405-e4d7840cba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NzMxMjkwNTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Trail Hiking',
    },
  ];

  return (
    <section id="adventures" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Adventure Gallery
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-6 max-w-2xl mx-auto">
            Life's greatest adventures happen outside the office. Here are some moments from my outdoor explorations.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-16"></div>
        </motion.div>

        <Masonry columnsCount={3} gutter="1rem">
          {adventures.map((adventure, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              onClick={() => setSelectedImage(adventure.image)}
            >
              <ImageWithFallback
                src={adventure.image}
                alt={adventure.title}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
              />
            </motion.div>
          ))}
        </Masonry>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="text-white" size={24} />
              </button>
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="max-w-5xl max-h-[90vh]"
              >
                <img
                  src={selectedImage}
                  alt="Adventure"
                  className="w-full h-full object-contain rounded-lg"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
