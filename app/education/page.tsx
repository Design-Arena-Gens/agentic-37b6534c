'use client';

import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, FileText, Users } from 'lucide-react';

const resources = [
  {
    title: 'Lesson Plans',
    description: 'Comprehensive curriculum materials for K-12 educators, aligned with educational standards.',
    icon: FileText,
    items: ['Elementary (K-5)', 'Middle School (6-8)', 'High School (9-12)'],
  },
  {
    title: 'Research Materials',
    description: 'Academic papers, historical documents, and primary sources for advanced study.',
    icon: BookOpen,
    items: ['Digital Archives', 'Historical Documents', 'Research Database'],
  },
  {
    title: 'Student Programs',
    description: 'Interactive learning programs designed to engage students of all ages.',
    icon: GraduationCap,
    items: ['Workshops', 'School Tours', 'Summer Camps'],
  },
  {
    title: 'Teacher Resources',
    description: 'Professional development opportunities and educational support materials.',
    icon: Users,
    items: ['Training Sessions', 'Resource Library', 'Educator Community'],
  },
];

const workshops = [
  {
    title: 'Ancient Engineering Workshop',
    age: 'Ages 10-14',
    description: 'Hands-on exploration of ancient construction techniques and simple machines.',
    date: 'Every Saturday',
  },
  {
    title: 'Astronomy Through Ages',
    age: 'Ages 12-16',
    description: 'Learn how ancient civilizations tracked stars and predicted astronomical events.',
    date: 'First Sunday monthly',
  },
  {
    title: 'Metallurgy & Materials',
    age: 'Ages 14-18',
    description: 'Discover ancient metalworking techniques and materials science.',
    date: 'Third Saturday monthly',
  },
];

export default function EducationPage() {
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
            Educational Resources
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-cream/80 max-w-3xl mx-auto"
          >
            Empowering educators and students with comprehensive materials to explore ancient technology.
          </motion.p>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => {
              const Icon = resource.icon;
              return (
                <motion.div
                  key={resource.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-charcoal p-8 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-bronze/20 rounded-full flex items-center justify-center mb-6">
                    <Icon size={32} className="text-bronze" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-cream mb-4">{resource.title}</h3>
                  <p className="text-cream/70 mb-6 leading-relaxed">{resource.description}</p>
                  <ul className="space-y-2">
                    {resource.items.map((item) => (
                      <li key={item} className="flex items-center text-cream/80">
                        <span className="text-bronze mr-3">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Student Workshops */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold text-bronze mb-4">Student Workshops</h2>
            <p className="text-xl text-cream/80 max-w-3xl mx-auto">
              Interactive programs that bring ancient technology to life for young learners.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {workshops.map((workshop, index) => (
              <motion.div
                key={workshop.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-charcoal-dark p-6 rounded-lg border border-bronze-dark hover:border-bronze transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-bronze/20 text-bronze text-sm rounded-full">{workshop.age}</span>
                  <span className="text-cream/60 text-sm">{workshop.date}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-cream mb-3">{workshop.title}</h3>
                <p className="text-cream/70 text-sm leading-relaxed mb-6">{workshop.description}</p>
                <button className="w-full px-6 py-3 bg-transparent border-2 border-bronze hover:bg-bronze hover:text-charcoal-dark text-bronze font-bold rounded-lg transition-all duration-300">
                  Register Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-bronze-dark to-bronze p-12 rounded-lg"
          >
            <h2 className="text-3xl font-serif font-bold text-charcoal-dark mb-4">
              Partner With Us
            </h2>
            <p className="text-charcoal-dark/80 text-lg mb-8 max-w-2xl mx-auto">
              Bring the wonders of ancient technology to your classroom. Contact our education team to arrange group visits, custom programs, and educator training.
            </p>
            <button className="px-8 py-4 bg-charcoal-dark hover:bg-charcoal text-cream font-bold rounded-lg transition-all duration-300 transform hover:scale-105">
              Contact Education Team
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
