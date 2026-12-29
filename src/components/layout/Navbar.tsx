import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { navLinks } from '../../data/navigation'

export default function Navbar() {
  // Controls the mobile menu. Below 900px wide the links collapse behind a button.
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-sky/40 bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <NavLink to="/" onClick={closeMenu} className="flex shrink-0 items-center">
          <img src={logo} alt="Phile Korea" className="h-12 w-auto xl:h-16" />
        </NavLink>

        {/* Desktop links. A parent with children becomes a dropdown. */}
        <ul className="hidden items-center gap-3 whitespace-nowrap min-[900px]:flex xl:gap-5">
          {navLinks.map((item) => (
            <li key={item.to} className="relative">
              {item.children ? (
                // <details> opens on click and works from the keyboard without extra state.
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-ink hover:text-navy">
                    {item.label}
                    <span aria-hidden="true" className="text-xs transition-transform group-open:rotate-180">
                      ▾
                    </span>
                  </summary>
                  <ul className="absolute left-0 top-full z-50 mt-3 w-64 rounded-md border border-sky/40 bg-white py-2 shadow-lg">
                    <li>
                      <NavLink
                        to={item.to}
                        className="block px-4 py-2 text-sm font-medium text-navy hover:bg-sky-light"
                      >
                        {item.label} overview
                      </NavLink>
                    </li>
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <NavLink
                          to={child.to}
                          className="block px-4 py-2 text-sm text-ink hover:bg-sky-light hover:text-navy"
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-navy ${
                      isActive ? 'text-navy' : 'text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile and tablet toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-navy hover:bg-sky-light min-[900px]:hidden"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-sky/40 bg-white min-[900px]:hidden">
          {navLinks.map((item) => (
            <li key={item.to} className="border-b border-sky/20 last:border-b-0">
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block px-4 py-3 text-base font-medium sm:px-6 ${
                    isActive ? 'text-navy' : 'text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
              {/* Sub-pages are indented under their parent on small screens. */}
              {item.children?.map((child) => (
                <NavLink
                  key={child.to}
                  to={child.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block py-2 pl-10 pr-4 text-sm sm:pl-12 sm:pr-6 ${
                      isActive ? 'text-navy' : 'text-ink'
                    }`
                  }
                >
                  {child.label}
                </NavLink>
              ))}
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
