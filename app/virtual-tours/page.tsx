'use client';

import { motion } from 'framer-motion';
import { Video, Headphones, Globe, Monitor } from 'lucide-react';

const tours = [
  {
    title: 'Ancient Astronomy Hall',
    description: 'Explore celestial instruments and navigation tools used by ancient civilizations.',
    duration: '15 minutes',
    featured: true,
    icon: Globe,
  },
  {
    title: 'Metallurgy & Craftsmanship',
    description: 'Discover the secrets of ancient metalworking and forging techniques.',
    duration: '20 minutes',
    featured: true,
    icon: Headphones,
  },
  {
    title: 'Engineering Marvels',
    description: 'Walk through reconstructions of aqueducts, bridges, and mechanical devices.',
    duration: '25 minutes',
    featured: false,
    icon: Monitor,
  },
  {
    title: 'Communication & Writing',
    description: 'Experience the evolution of writing systems and communication technologies.',
    duration: '12 minutes',
    featured: false,
    icon: Video,
  },
];

export default function VirtualToursPage() {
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
            Virtual Tours
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-cream/80 max-w-3xl mx-auto"
          >
            Experience our exhibits from anywhere in the world with immersive 360° virtual tours.
          </motion.p>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-cream mb-8">Featured Tours</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {tours
              .filter((tour) => tour.featured)
              .map((tour, index) => {
                const Icon = tour.icon;
                return (
                  <motion.div
                    key={tour.title}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="group bg-charcoal p-8 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300 hover:shadow-2xl hover:shadow-bronze/20 cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-16 h-16 bg-bronze/20 rounded-full flex items-center justify-center">
                        <Icon size={32} className="text-bronze" aria-hidden="true" />
                      </div>
                      <span className="px-3 py-1 bg-bronze/20 text-bronze text-sm rounded-full">
                        {tour.duration}
                      </span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-cream mb-4 group-hover:text-bronze-light transition-colors">
                      {tour.title}
                    </h3>
                    <p className="text-cream/70 leading-relaxed mb-6">{tour.description}</p>
                    <button className="w-full px-6 py-3 bg-bronze hover:bg-bronze-light text-charcoal-dark font-bold rounded-lg transition-all duration-300">
                      Start Virtual Tour
                    </button>
                  </motion.div>
                );
              })}
          </div>

          <h2 className="text-3xl font-serif font-bold text-cream mb-8">All Tours</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tours.map((tour, index) => {
              const Icon = tour.icon;
              return (
                <motion.div
                  key={tour.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-charcoal p-6 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300 cursor-pointer flex items-start gap-4"
                >
                  <div className="w-12 h-12 bg-bronze/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-bronze" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-serif font-bold text-cream group-hover:text-bronze-light transition-colors">
                        {tour.title}
                      </h3>
                      <span className="text-bronze text-sm ml-2">{tour.duration}</span>
                    </div>
                    <p className="text-cream/70 text-sm">{tour.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Requirements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-bronze mb-8 text-center">
            Technical Requirements
          </h2>
          <div className="bg-charcoal-dark p-8 rounded-lg border border-bronze-dark">
            <ul className="space-y-4 text-cream/80">
              <li className="flex items-start">
                <span className="text-bronze mr-3">▸</span>
                <span>Modern web browser with WebGL support (Chrome, Firefox, Safari, Edge)</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">▸</span>
                <span>Minimum 5 Mbps internet connection for optimal experience</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">▸</span>
                <span>VR headset compatible for immersive 3D experience (optional)</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">▸</span>
                <span>Headphones recommended for audio narration</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
