import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../data/nav'
import { IconMenu, IconClose } from './icons'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [])

  const solid = scrolled || open

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid ? 'bg-navy-900/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <nav className="container-page flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal-500 text-white font-display font-bold text-lg transition-transform duration-300 group-hover:scale-105">
            BJ
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-base sm:text-lg tracking-wide">
              BAITHUL JAMEEAH
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-steel-300">
              Engineering &amp; Contracting
            </span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white group ${
                    isActive ? 'text-white' : ''
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute left-3.5 right-3.5 -bottom-0.5 h-0.5 bg-signal-500 origin-left transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Link to="/contact" className="btn-primary !py-2.5 !px-5">
            Get a Quote
          </Link>
        </div>

        <button
          className="lg:hidden text-white p-2 -mr-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          open ? 'max-h-[36rem]' : 'max-h-0'
        }`}
      >
        <ul className="container-page flex flex-col gap-1 pb-6 pt-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-signal-500 text-white'
                      : 'text-white/90 hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
