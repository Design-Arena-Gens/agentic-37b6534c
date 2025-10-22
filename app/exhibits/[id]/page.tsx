'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, Info } from 'lucide-react';
import { use } from 'react';

const exhibitData: Record<string, any> = {
  '1': {
    id: 1,
    title: 'Antikythera Mechanism',
    period: 'Ancient Greece, 100 BCE',
    location: 'Discovered off Antikythera island, Greece',
    category: 'Astronomy',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1200&q=80',
    description: 'The Antikythera Mechanism is considered the world\'s first analog computer. This extraordinary device was used to predict astronomical positions and eclipses decades in advance for calendrical and astrological purposes.',
    details: [
      'Contains at least 30 meshing bronze gears',
      'Could predict solar and lunar eclipses',
      'Tracked the Olympic Games cycle',
      'Demonstrated advanced knowledge of differential gearing',
    ],
    historicalContext: 'Discovered in 1901 among the wreckage of an ancient Greek ship, this mechanism represents a level of technological sophistication not seen again until the 14th century astronomical clocks. Its existence challenges our understanding of ancient Greek technology.',
    dimensions: '34 cm × 18 cm × 9 cm',
    materials: 'Bronze gears and plates',
  },
  '2': {
    id: 2,
    title: 'Damascus Steel Sword',
    period: 'Medieval Syria, 1100 CE',
    location: 'Damascus, Syria',
    category: 'Metallurgy',
    image: 'https://images.unsplash.com/photo-1599619351208-3e6906b5e137?w=1200&q=80',
    description: 'Damascus steel swords are legendary for their strength, flexibility, and distinctive watery or wavy light and dark pattern. Modern analysis revealed they contain carbon nanotubes, centuries before modern science discovered them.',
    details: [
      'Contains microscopic carbon nanotubes',
      'Superior strength and flexibility',
      'Distinctive watery pattern on blade',
      'Manufacturing technique lost in 18th century',
    ],
    historicalContext: 'The secret of creating true Damascus steel was lost around 1750 CE. Recent research suggests the unique properties came from trace elements in the ore and the forging process. The steel\'s nanoscale structure gave it properties that modern metallurgy struggles to replicate.',
    dimensions: 'Blade length: 76 cm, Total length: 96 cm',
    materials: 'High-carbon steel with trace elements',
  },
};

export default function ExhibitDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const exhibit = exhibitData[id] || exhibitData['1'];

  return (
    <div className="min-h-screen pt-20 bg-charcoal-dark">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href="/exhibits"
          className="inline-flex items-center text-bronze hover:text-bronze-light transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" aria-hidden="true" />
          Back to Exhibits
        </Link>
      </div>

      {/* Hero Image */}
      <section className="relative h-96 overflow-hidden">
        <Image
          src={exhibit.image}
          alt={exhibit.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark via-charcoal-dark/70 to-transparent" />
      </section>

      {/* Content */}
      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap gap-4 mb-6">
            <span className="px-4 py-2 bg-bronze/20 border border-bronze text-bronze rounded-full text-sm font-medium">
              {exhibit.category}
            </span>
            <div className="flex items-center text-cream/70">
              <Clock size={16} className="mr-2" aria-hidden="true" />
              <span className="text-sm">{exhibit.period}</span>
            </div>
            <div className="flex items-center text-cream/70">
              <MapPin size={16} className="mr-2" aria-hidden="true" />
              <span className="text-sm">{exhibit.location}</span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl font-serif font-bold text-bronze mb-8">
            {exhibit.title}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-serif font-bold text-cream mb-4">Overview</h2>
                <p className="text-cream/80 leading-relaxed text-lg">{exhibit.description}</p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-cream mb-4">Key Features</h2>
                <ul className="space-y-3">
                  {exhibit.details.map((detail: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <span className="text-bronze mr-3 mt-1">▸</span>
                      <span className="text-cream/80 leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold text-cream mb-4">Historical Context</h2>
                <p className="text-cream/80 leading-relaxed">{exhibit.historicalContext}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-charcoal p-6 rounded-lg border border-bronze-dark">
                <div className="flex items-center mb-4">
                  <Info size={20} className="text-bronze mr-2" aria-hidden="true" />
                  <h3 className="text-xl font-serif font-bold text-cream">Specifications</h3>
                </div>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-bronze text-sm font-medium mb-1">Dimensions</dt>
                    <dd className="text-cream/80">{exhibit.dimensions}</dd>
                  </div>
                  <div>
                    <dt className="text-bronze text-sm font-medium mb-1">Materials</dt>
                    <dd className="text-cream/80">{exhibit.materials}</dd>
                  </div>
                  <div>
                    <dt className="text-bronze text-sm font-medium mb-1">Period</dt>
                    <dd className="text-cream/80">{exhibit.period}</dd>
                  </div>
                  <div>
                    <dt className="text-bronze text-sm font-medium mb-1">Origin</dt>
                    <dd className="text-cream/80">{exhibit.location}</dd>
                  </div>
                </dl>
              </div>

              <div className="bg-bronze/10 p-6 rounded-lg border border-bronze">
                <h3 className="text-xl font-serif font-bold text-cream mb-4">Visit This Exhibit</h3>
                <p className="text-cream/80 text-sm mb-4">
                  See this remarkable artifact in person at the Ancient Technology Museum.
                </p>
                <Link
                  href="/visit"
                  className="block w-full px-6 py-3 bg-bronze hover:bg-bronze-light text-charcoal-dark font-bold rounded-lg transition-all duration-300 text-center"
                >
                  Plan Your Visit
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
