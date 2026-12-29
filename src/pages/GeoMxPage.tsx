import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function GeoMxPage() {
  return <ServicePage content={servicePages.geomx} />
}
