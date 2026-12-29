import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

// Wraps every page with the navbar and footer.
// Each page is rendered where <Outlet /> sits.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
