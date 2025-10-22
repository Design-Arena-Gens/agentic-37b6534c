'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Ticket, Phone, Mail, Car, Bus } from 'lucide-react';

const ticketPrices = [
  { type: 'Adult', price: '$18', description: 'Ages 18-64' },
  { type: 'Senior', price: '$15', description: 'Ages 65+' },
  { type: 'Student', price: '$12', description: 'With valid ID' },
  { type: 'Child', price: '$10', description: 'Ages 6-17' },
  { type: 'Family', price: '$45', description: '2 adults + 2 children' },
  { type: 'Members', price: 'Free', description: 'Plus guest' },
];

export default function VisitPage() {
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
            Plan Your Visit
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-cream/80 max-w-3xl mx-auto"
          >
            Everything you need to know before visiting the Ancient Technology Museum.
          </motion.p>
        </div>
      </section>

      {/* Essential Information */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Hours & Location */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-charcoal p-8 rounded-lg border border-bronze-dark"
              >
                <div className="flex items-center mb-6">
                  <Clock size={32} className="text-bronze mr-4" aria-hidden="true" />
                  <h2 className="text-3xl font-serif font-bold text-cream">Hours</h2>
                </div>
                <div className="space-y-3 text-cream/80">
                  <div className="flex justify-between">
                    <span>Monday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tuesday</span>
                    <span className="font-medium text-bronze">Closed</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wednesday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday - Sunday</span>
                    <span className="font-medium">10:00 AM - 8:00 PM</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-bronze/10 rounded-lg border border-bronze">
                  <p className="text-sm text-cream/80">
                    <strong className="text-bronze">Note:</strong> Last entry is 1 hour before closing.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-charcoal p-8 rounded-lg border border-bronze-dark"
              >
                <div className="flex items-center mb-6">
                  <MapPin size={32} className="text-bronze mr-4" aria-hidden="true" />
                  <h2 className="text-3xl font-serif font-bold text-cream">Location</h2>
                </div>
                <address className="not-italic text-cream/80 mb-6">
                  Ancient Technology Museum<br />
                  123 Ancient Way<br />
                  History District, HC 12345
                </address>
                <div className="space-y-3 text-cream/80">
                  <div className="flex items-center">
                    <Phone size={16} className="mr-3 text-bronze" aria-hidden="true" />
                    <a href="tel:+15551234567" className="hover:text-bronze-light transition-colors">
                      (555) 123-4567
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Mail size={16} className="mr-3 text-bronze" aria-hidden="true" />
                    <a href="mailto:info@ancienttechmuseum.org" className="hover:text-bronze-light transition-colors">
                      info@ancienttechmuseum.org
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Admission */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-charcoal p-8 rounded-lg border border-bronze-dark"
              >
                <div className="flex items-center mb-6">
                  <Ticket size={32} className="text-bronze mr-4" aria-hidden="true" />
                  <h2 className="text-3xl font-serif font-bold text-cream">Admission</h2>
                </div>
                <div className="space-y-4 mb-8">
                  {ticketPrices.map((ticket) => (
                    <div
                      key={ticket.type}
                      className="flex items-center justify-between p-4 bg-charcoal-dark rounded-lg border border-bronze-dark"
                    >
                      <div>
                        <h3 className="text-cream font-bold">{ticket.type}</h3>
                        <p className="text-cream/60 text-sm">{ticket.description}</p>
                      </div>
                      <span className="text-2xl font-bold text-bronze">{ticket.price}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full px-8 py-4 bg-bronze hover:bg-bronze-light text-charcoal-dark font-bold rounded-lg transition-all duration-300 transform hover:scale-105">
                  Buy Tickets Online
                </button>
                <p className="text-center text-cream/60 text-sm mt-4">
                  Children under 6 are free
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Here */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-bronze mb-12 text-center">Getting Here</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-charcoal-dark p-8 rounded-lg border border-bronze-dark"
            >
              <div className="flex items-center mb-6">
                <Car size={32} className="text-bronze mr-4" aria-hidden="true" />
                <h3 className="text-2xl font-serif font-bold text-cream">By Car</h3>
              </div>
              <ul className="space-y-3 text-cream/80">
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Free parking available in adjacent lot</span>
                </li>
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Accessible parking spots near main entrance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Electric vehicle charging stations available</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-charcoal-dark p-8 rounded-lg border border-bronze-dark"
            >
              <div className="flex items-center mb-6">
                <Bus size={32} className="text-bronze mr-4" aria-hidden="true" />
                <h3 className="text-2xl font-serif font-bold text-cream">Public Transit</h3>
              </div>
              <ul className="space-y-3 text-cream/80">
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Bus routes 15, 23, and 45 stop nearby</span>
                </li>
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Metro station: History Square (5 min walk)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-bronze mr-3">▸</span>
                  <span>Bike racks available at entrance</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visitor Guidelines */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-bronze mb-8 text-center">Visitor Guidelines</h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-charcoal p-8 rounded-lg border border-bronze-dark"
          >
            <ul className="space-y-4 text-cream/80">
              <li className="flex items-start">
                <span className="text-bronze mr-3">✓</span>
                <span>Photography allowed without flash (non-commercial use only)</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">✓</span>
                <span>Fully wheelchair accessible with elevators and ramps</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">✓</span>
                <span>Free coat check and bag storage available</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">✓</span>
                <span>Café and gift shop on premises</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">✓</span>
                <span>Audio guides available in 8 languages ($5 rental)</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">×</span>
                <span>Large bags must be checked (no backpacks in galleries)</span>
              </li>
              <li className="flex items-start">
                <span className="text-bronze mr-3">×</span>
                <span>Food and drinks not permitted in exhibition areas</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
