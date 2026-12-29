import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function AboutPage() {
  return <ServicePage content={servicePages.about} />
}
