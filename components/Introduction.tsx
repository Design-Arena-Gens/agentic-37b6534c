'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, Globe, Lightbulb } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'Timeless Artifacts',
    description: 'Explore authentic pieces spanning over 5,000 years of human innovation.',
  },
  {
    icon: Globe,
    title: 'Global Collection',
    description: 'Discover technologies from civilizations across every continent.',
  },
  {
    icon: Lightbulb,
    title: 'Interactive Learning',
    description: 'Engage with hands-on exhibits and immersive virtual experiences.',
  },
];

export default function Introduction() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-charcoal" ref={ref} aria-labelledby="intro-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="intro-heading" className="text-4xl sm:text-5xl font-serif font-bold text-bronze mb-6">
            Where History Meets Innovation
          </h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto leading-relaxed">
            The Ancient Technology Museum preserves and celebrates the remarkable achievements of our ancestors.
            From the wheel to aqueducts, from astronomical instruments to metallurgy—discover the foundations
            of modern civilization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-charcoal-dark p-8 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300 hover:shadow-lg hover:shadow-bronze/20"
              >
                <div className="w-16 h-16 bg-bronze/20 rounded-full flex items-center justify-center mb-6">
                  <Icon size={32} className="text-bronze" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-cream mb-4">{feature.title}</h3>
                <p className="text-cream/70 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
