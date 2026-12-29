import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function NebProductsPage() {
  return <ServicePage content={servicePages.nebProducts} />
}
