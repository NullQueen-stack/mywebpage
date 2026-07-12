import { Link } from 'react-router-dom'
import { navLinks } from '../data/nav'
import { IconMapPin, IconPhone, IconMail } from './icons'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-steel-300">
      <div className="container-page py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal-500 text-white font-display font-bold text-lg">
              BJ
            </span>
            <span className="font-display font-bold text-white text-base tracking-wide">
              BAITHUL JAMEEAH
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-steel-400">
            Engineering, electrical, IT, and generator maintenance services
            built on precision, safety, and reliability since 2005.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.slice(0, 6).map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="hover:text-signal-400 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
            Company
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/careers" className="hover:text-signal-400 transition-colors duration-200">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-signal-400 transition-colors duration-200">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-signal-400 transition-colors duration-200">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-signal-400 transition-colors duration-200">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <IconMapPin className="w-5 h-5 mt-0.5 text-signal-500 shrink-0" />
              <span>Industrial Area, Al Farwaniyah, Kuwait</span>
            </li>
            <li className="flex items-center gap-2.5">
              <IconPhone className="w-5 h-5 text-signal-500 shrink-0" />
              <a href="tel:+96512345678" className="hover:text-signal-400 transition-colors duration-200">
                +965 1234 5678
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <IconMail className="w-5 h-5 text-signal-500 shrink-0" />
              <a
                href="mailto:info@baithuljameeah.com"
                className="hover:text-signal-400 transition-colors duration-200"
              >
                info@baithuljameeah.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-steel-500">
          <p>&copy; {year} Baithul Jameeah. All rights reserved.</p>
          <p>Designed for a professional engineering &amp; contracting brand.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
