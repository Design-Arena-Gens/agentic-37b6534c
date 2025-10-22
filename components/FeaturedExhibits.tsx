'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const exhibits = [
  {
    id: 1,
    title: 'Antikythera Mechanism',
    period: 'Ancient Greece, 100 BCE',
    description: 'The world\'s first analog computer, used to predict astronomical positions and eclipses.',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80',
  },
  {
    id: 2,
    title: 'Damascus Steel Sword',
    period: 'Medieval Syria, 1100 CE',
    description: 'Legendary steel with microscopic carbon nanotubes, centuries ahead of its time.',
    image: 'https://images.unsplash.com/photo-1599619351208-3e6906b5e137?w=800&q=80',
  },
  {
    id: 3,
    title: 'Roman Aqueduct Model',
    period: 'Roman Empire, 312 BCE',
    description: 'Engineering marvel that transported water across vast distances with precise gradients.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
  },
  {
    id: 4,
    title: 'Ancient Compass',
    period: 'Han Dynasty China, 200 BCE',
    description: 'Early magnetic navigation device that revolutionized sea travel and exploration.',
    image: 'https://images.unsplash.com/photo-1495195134817-aeb325a55b65?w=800&q=80',
  },
];

export default function FeaturedExhibits() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal-dark" ref={ref} aria-labelledby="exhibits-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="exhibits-heading" className="text-4xl sm:text-5xl font-serif font-bold text-bronze mb-6">
            Featured Exhibits
          </h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto">
            Explore our most captivating artifacts and uncover the stories behind ancient innovations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {exhibits.map((exhibit, index) => (
            <motion.article
              key={exhibit.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-charcoal rounded-lg overflow-hidden border border-bronze-dark hover:border-bronze transition-all duration-300 hover:shadow-2xl hover:shadow-bronze/20"
            >
              <Link href={`/exhibits/${exhibit.id}`} className="block">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={exhibit.image}
                    alt={`${exhibit.title} - ${exhibit.period}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal-dark/50 to-transparent" />
                </div>

                <div className="p-6">
                  <p className="text-bronze text-sm font-medium mb-2">{exhibit.period}</p>
                  <h3 className="text-2xl font-serif font-bold text-cream mb-3 group-hover:text-bronze-light transition-colors">
                    {exhibit.title}
                  </h3>
                  <p className="text-cream/70 leading-relaxed mb-4">{exhibit.description}</p>

                  <div className="flex items-center text-bronze group-hover:text-bronze-light transition-colors">
                    <span className="font-medium">Explore Details</span>
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link
            href="/exhibits"
            className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-bronze hover:bg-bronze hover:text-charcoal-dark text-bronze font-bold rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            View All Exhibits
            <ArrowRight size={20} className="ml-2" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
