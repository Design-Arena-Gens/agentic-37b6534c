'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const allExhibits = [
  {
    id: 1,
    title: 'Antikythera Mechanism',
    period: 'Ancient Greece, 100 BCE',
    category: 'Astronomy',
    description: 'The world\'s first analog computer, used to predict astronomical positions and eclipses decades in advance.',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80',
  },
  {
    id: 2,
    title: 'Damascus Steel Sword',
    period: 'Medieval Syria, 1100 CE',
    category: 'Metallurgy',
    description: 'Legendary steel with microscopic carbon nanotubes and superior strength, a secret lost for centuries.',
    image: 'https://images.unsplash.com/photo-1599619351208-3e6906b5e137?w=800&q=80',
  },
  {
    id: 3,
    title: 'Roman Aqueduct Model',
    period: 'Roman Empire, 312 BCE',
    category: 'Engineering',
    description: 'Revolutionary water distribution system using gravity and precise gradients across hundreds of miles.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
  },
  {
    id: 4,
    title: 'Ancient Compass',
    period: 'Han Dynasty China, 200 BCE',
    category: 'Navigation',
    description: 'Magnetite lodestone device that enabled accurate navigation and maritime exploration.',
    image: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=800&q=80',
  },
  {
    id: 5,
    title: 'Egyptian Papyrus',
    period: 'Ancient Egypt, 3000 BCE',
    category: 'Communication',
    description: 'Revolutionary writing material made from papyrus plant, preserving knowledge for millennia.',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80',
  },
  {
    id: 6,
    title: 'Archimedes Screw',
    period: 'Ancient Greece, 250 BCE',
    category: 'Engineering',
    description: 'Ingenious water lifting device still used in modern applications worldwide.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800&q=80',
  },
  {
    id: 7,
    title: 'Viking Sunstone',
    period: 'Norse Civilization, 1000 CE',
    category: 'Navigation',
    description: 'Crystal-based navigation tool used to locate the sun on cloudy days at sea.',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
  },
  {
    id: 8,
    title: 'Babylonian Astrolabe',
    period: 'Ancient Babylon, 150 BCE',
    category: 'Astronomy',
    description: 'Sophisticated instrument for solving astronomical problems and measuring celestial positions.',
    image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&q=80',
  },
  {
    id: 9,
    title: 'Greek Fire',
    period: 'Byzantine Empire, 672 CE',
    category: 'Military',
    description: 'Incendiary weapon with a secret formula, burning even on water surface.',
    image: 'https://images.unsplash.com/photo-1525268323446-0505b6fe7778?w=800&q=80',
  },
];

export default function ExhibitsPage() {
  return (
    <div className="min-h-screen pt-20 bg-charcoal-dark">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-charcoal to-charcoal-dark">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl sm:text-6xl font-serif font-bold text-bronze mb-6"
          >
            Exhibit Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-cream/80 max-w-3xl mx-auto"
          >
            Discover ancient innovations that transformed civilizations and laid the foundation for modern technology.
          </motion.p>
        </div>
      </section>

      {/* Exhibits Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allExhibits.map((exhibit, index) => (
              <motion.article
                key={exhibit.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-charcoal rounded-lg overflow-hidden border border-bronze-dark hover:border-bronze transition-all duration-300 hover:shadow-2xl hover:shadow-bronze/20"
              >
                <Link href={`/exhibits/${exhibit.id}`}>
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={exhibit.image}
                      alt={`${exhibit.title} - ${exhibit.period}`}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-bronze text-charcoal-dark text-xs font-bold rounded-full">
                        {exhibit.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-bronze text-sm font-medium mb-2">{exhibit.period}</p>
                    <h3 className="text-xl font-serif font-bold text-cream mb-3 group-hover:text-bronze-light transition-colors">
                      {exhibit.title}
                    </h3>
                    <p className="text-cream/70 text-sm leading-relaxed mb-4">{exhibit.description}</p>

                    <div className="flex items-center text-bronze group-hover:text-bronze-light transition-colors">
                      <span className="font-medium text-sm">View Details</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
