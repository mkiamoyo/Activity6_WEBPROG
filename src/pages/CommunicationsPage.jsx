import ToggleList from '../components/ToggleList'
import { communicationSettings } from '../data/settings'

const CommunicationsPage = () => (
  <ToggleList
    icon="fa-regular fa-envelope"
    title="Communications"
    subtitle="Manage how CraveFinds keeps you updated."
    items={communicationSettings}
  />
)

export default CommunicationsPage
