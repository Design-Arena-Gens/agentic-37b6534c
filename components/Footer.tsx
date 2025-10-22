import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-charcoal-dark border-t border-bronze-dark mt-20" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-serif font-bold text-bronze mb-4">About the Museum</h3>
            <p className="text-cream/80 text-sm leading-relaxed">
              Discover the ingenious innovations of ancient civilizations and explore how they shaped our modern world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold text-bronze mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Exhibits', 'Virtual Tours', 'Education', 'Events', 'Visit'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-cream/80 hover:text-bronze-light transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-serif font-bold text-bronze mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-cream/80">
                <MapPin size={16} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <span>123 Ancient Way, History District, HC 12345</span>
              </li>
              <li className="flex items-center gap-2 text-cream/80">
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+15551234567" className="hover:text-bronze-light transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2 text-cream/80">
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:info@ancienttechmuseum.org" className="hover:text-bronze-light transition-colors">
                  info@ancienttechmuseum.org
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xl font-serif font-bold text-bronze mb-4">Hours</h3>
            <div className="space-y-2 text-sm text-cream/80">
              <div className="flex items-start gap-2">
                <Clock size={16} className="mt-1 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
                  <p>Sat-Sun: 10:00 AM - 8:00 PM</p>
                  <p className="text-bronze-light mt-1">Closed Tuesdays</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-bronze-dark/30 mt-8 pt-8 text-center text-sm text-cream/60">
          <p>&copy; {new Date().getFullYear()} Ancient Technology Museum. All rights reserved.</p>
          <div className="mt-2 space-x-4">
            <Link href="/privacy" className="hover:text-bronze-light transition-colors">
              Privacy Policy
            </Link>
            <span>|</span>
            <Link href="/accessibility" className="hover:text-bronze-light transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
