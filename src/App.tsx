import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { getAllLinks } from './data/navigation'
import ComingSoonPage from './pages/ComingSoonPage'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import LaboratoryServicesPage from './pages/LaboratoryServicesPage'
import NCounterPage from './pages/NCounterPage'
import SingleronPage from './pages/SingleronPage'
import GeoMxPage from './pages/GeoMxPage'
import NovogenePage from './pages/NovogenePage'
import NebProductsPage from './pages/NebProductsPage'
import ContactPage from './pages/ContactPage'
import SampleSubmissionPage from './pages/SampleSubmissionPage'
import type { ReactNode } from 'react'

// Pages that are built so far, keyed by their route path.
// Any route not listed here still shows the "not built yet" placeholder.
const builtPages: Record<string, ReactNode> = {
  '/about': <AboutPage />,
  '/laboratory-services': <LaboratoryServicesPage />,
  '/ncounter': <NCounterPage />,
  '/singleron': <SingleronPage />,
  '/geomx': <GeoMxPage />,
  '/novogene': <NovogenePage />,
  '/neb-products': <NebProductsPage />,
  '/sample-submission': <SampleSubmissionPage />,
  '/contact': <ContactPage />,
}

// Every route sits inside Layout, so the navbar and footer appear on each page.
// Links without a real page yet fall back to a placeholder titled from navLinks.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          {getAllLinks()
            .filter((link) => link.to !== '/')
            .map((link) => (
              <Route
                key={link.to}
                path={link.to.slice(1)}
                element={builtPages[link.to] ?? <ComingSoonPage title={link.label} />}
              />
            ))}
          <Route path="*" element={<ComingSoonPage title="Page not found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
