import ContactSection from '../components/home/ContactSection'
import Hero from '../components/home/Hero'
import IntroSection from '../components/home/IntroSection'
import ProductsSection from '../components/home/ProductsSection'
import SequencingSection from '../components/home/SequencingSection'
import ServiceCards from '../components/home/ServiceCards'

// The homepage is a stack of sections, top to bottom.
export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ServiceCards />
      <SequencingSection />
      <ProductsSection />
      <ContactSection />
    </>
  )
}
