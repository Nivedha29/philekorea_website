import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function NovogenePage() {
  return <ServicePage content={servicePages.novogene} />
}
