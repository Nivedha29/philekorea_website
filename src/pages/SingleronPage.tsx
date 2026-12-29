import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function SingleronPage() {
  return <ServicePage content={servicePages.singleron} />
}
