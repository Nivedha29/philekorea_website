import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { getAllLinks } from '../../data/navigation'

// Contact details are placeholders. Real address, phone and email
// should be supplied by Phile Korea before launch.
export default function Footer() {
  return (
    <footer className="bg-navy text-sky-light">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="inline-block rounded-md bg-white p-2">
            <img src={logo} alt="Phile Korea" className="h-10 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Short company description to be added.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-base font-semibold text-white">
            Explore
          </h2>
          <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {getAllLinks().map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-base font-semibold text-white">
            Contact
          </h2>
          <ul className="space-y-2 text-sm">
            <li>Address: to be added</li>
            <li>Phone: to be added</li>
            <li>Email: to be added</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sky/20">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Phile Korea. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
