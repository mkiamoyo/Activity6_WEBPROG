import ToggleList from '../components/ToggleList'
import { adSettings } from '../data/settings'

const AdsPage = () => (
  <ToggleList
    icon="fa-solid fa-bullhorn"
    title="Ads Preferences"
    subtitle="Manage the advertisements you see on CraveFinds."
    items={adSettings}
  />
)

export default AdsPage
