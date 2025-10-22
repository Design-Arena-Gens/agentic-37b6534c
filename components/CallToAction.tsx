'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Calendar, Video, BookOpen } from 'lucide-react';

const ctaCards = [
  {
    icon: Video,
    title: 'Virtual Tours',
    description: 'Experience our exhibits from anywhere in the world with immersive 360° tours.',
    link: '/virtual-tours',
    bgColor: 'bg-bronze/10',
  },
  {
    icon: BookOpen,
    title: 'Educational Resources',
    description: 'Access lesson plans, research materials, and interactive learning tools.',
    link: '/education',
    bgColor: 'bg-bronze-dark/10',
  },
  {
    icon: Calendar,
    title: 'Upcoming Events',
    description: 'Join lectures, workshops, and special exhibitions featuring renowned historians.',
    link: '/events',
    bgColor: 'bg-bronze-light/10',
  },
];

export default function CallToAction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal" ref={ref} aria-labelledby="cta-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="cta-heading" className="text-4xl sm:text-5xl font-serif font-bold text-bronze mb-6">
            Engage with History
          </h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto">
            Dive deeper into ancient technology through our programs and resources.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ctaCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Link
                  href={card.link}
                  className="block h-full bg-charcoal-dark p-8 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20 hover:transform hover:-translate-y-2"
                >
                  <div className={`w-16 h-16 ${card.bgColor} rounded-full flex items-center justify-center mb-6`}>
                    <Icon size={32} className="text-bronze" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-cream mb-4">{card.title}</h3>
                  <p className="text-cream/70 leading-relaxed">{card.description}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
