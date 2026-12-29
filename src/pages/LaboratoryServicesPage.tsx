import ServicePage from '../components/service/ServicePage'
import { servicePages } from '../data/servicePages'

export default function LaboratoryServicesPage() {
  return <ServicePage content={servicePages.laboratoryServices} />
}
