'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const upcomingEvents = [
  {
    title: 'Lecture: The Secrets of Roman Concrete',
    date: 'November 15, 2025',
    time: '6:00 PM - 8:00 PM',
    speaker: 'Dr. Maria Santos, Materials Scientist',
    location: 'Main Auditorium',
    capacity: '200 seats',
    description: 'Discover why Roman concrete structures have lasted 2,000 years while modern concrete deteriorates in decades.',
    featured: true,
  },
  {
    title: 'Workshop: Ancient Navigation Techniques',
    date: 'November 22, 2025',
    time: '2:00 PM - 5:00 PM',
    speaker: 'Captain James Morrison',
    location: 'Education Center',
    capacity: '30 participants',
    description: 'Hands-on workshop learning celestial navigation methods used by ancient mariners.',
    featured: true,
  },
  {
    title: 'Special Exhibition Opening: Persian Water Systems',
    date: 'December 1, 2025',
    time: '5:00 PM - 9:00 PM',
    speaker: 'Curator\'s Tour',
    location: 'West Gallery',
    capacity: 'Open to all',
    description: 'Grand opening of our new exhibition showcasing ancient Persian qanat systems and water management.',
    featured: true,
  },
  {
    title: 'Family Day: Ancient Inventions',
    date: 'December 8, 2025',
    time: '10:00 AM - 4:00 PM',
    speaker: 'Museum Staff',
    location: 'Throughout Museum',
    capacity: 'Open to all',
    description: 'Interactive activities for families exploring ancient inventions with hands-on demonstrations.',
    featured: false,
  },
  {
    title: 'Lecture Series: Metallurgy Through Ages',
    date: 'December 15, 2025',
    time: '7:00 PM - 8:30 PM',
    speaker: 'Prof. Robert Chen',
    location: 'Main Auditorium',
    capacity: '200 seats',
    description: 'First in a three-part series exploring the evolution of metalworking from the Bronze Age to medieval times.',
    featured: false,
  },
];

export default function EventsPage() {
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
            Museum Events
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-cream/80 max-w-3xl mx-auto"
          >
            Join us for lectures, workshops, and special exhibitions featuring renowned historians and experts.
          </motion.p>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-cream mb-8">Featured Events</h2>
          <div className="space-y-6">
            {upcomingEvents
              .filter((event) => event.featured)
              .map((event, index) => (
                <motion.article
                  key={event.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-charcoal p-8 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <h3 className="text-2xl font-serif font-bold text-cream mb-4">{event.title}</h3>
                      <p className="text-cream/70 leading-relaxed mb-4">{event.description}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center text-bronze">
                          <Users size={16} className="mr-2" aria-hidden="true" />
                          <span>{event.speaker}</span>
                        </div>
                        <div className="flex items-center text-cream/70">
                          <MapPin size={16} className="mr-2" aria-hidden="true" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-charcoal-dark p-4 rounded-lg border border-bronze-dark">
                        <div className="flex items-center text-bronze mb-2">
                          <Calendar size={16} className="mr-2" aria-hidden="true" />
                          <span className="font-medium">{event.date}</span>
                        </div>
                        <div className="flex items-center text-cream/70 mb-2">
                          <Clock size={16} className="mr-2" aria-hidden="true" />
                          <span className="text-sm">{event.time}</span>
                        </div>
                        <div className="text-cream/70 text-sm">
                          <span className="font-medium">Capacity:</span> {event.capacity}
                        </div>
                      </div>
                      <button className="w-full px-6 py-3 bg-bronze hover:bg-bronze-light text-charcoal-dark font-bold rounded-lg transition-all duration-300">
                        Register Now
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      {/* All Events */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-cream mb-8">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-charcoal-dark p-6 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-serif font-bold text-cream mb-2">{event.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-cream/70">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-2 text-bronze" aria-hidden="true" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={14} className="mr-2 text-bronze" aria-hidden="true" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-2 text-bronze" aria-hidden="true" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
                <button className="px-6 py-2 bg-transparent border-2 border-bronze hover:bg-bronze hover:text-charcoal-dark text-bronze font-bold rounded-lg transition-all duration-300 whitespace-nowrap">
                  Learn More
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-bronze-dark to-bronze p-12 rounded-lg text-center"
          >
            <h2 className="text-3xl font-serif font-bold text-charcoal-dark mb-4">
              Stay Updated
            </h2>
            <p className="text-charcoal-dark/80 text-lg mb-8">
              Subscribe to our newsletter for event announcements, exhibition updates, and exclusive content.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-charcoal-dark text-cream border-2 border-transparent focus:border-charcoal outline-none"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-charcoal-dark hover:bg-charcoal text-cream font-bold rounded-lg transition-all duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
