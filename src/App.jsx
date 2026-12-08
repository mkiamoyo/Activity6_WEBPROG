import { useState } from 'react'
import { useLocation } from './components/Router'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'
import DishesPage from './pages/DishesPage'
import SurprisePage from './pages/SurprisePage'
import ProfilePage from './pages/ProfilePage'
import EditProfilePage from './pages/EditProfilePage'
import SettingsPage from './pages/SettingsPage'
import SecurityPage from './pages/SecurityPage'
import CommunicationsPage from './pages/CommunicationsPage'
import AdsPage from './pages/AdsPage'
import NotFoundPage from './pages/NotFoundPage'

const defaultProfile = {
  name: 'Maeve Hana Serene Armstrong',
  username: 'maeve_armstrong',
  bio: 'A college student surviving on a budget & cravings.',
  email: 'maevehanaserenearmstrong@email.com',
  phone: '+63 990 657 2006',
  photo: '/img/profile.png',
}

function App() {
  const { path, search } = useLocation()

  // State shared across pages lives here and is passed down as props.
  const [favoriteIds, setFavoriteIds] = useState([])
  const [profile, setProfile] = useState(defaultProfile)

  const toggleFavorite = (id) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  const favoriteProps = { favoriteIds, onToggleFavorite: toggleFavorite }

  switch (path) {
    case '/':
      return <LandingPage />
    case '/login':
      return <LoginPage />
    case '/signup':
      // a new account replaces the sample profile details
      return <SignupPage onSignup={(account) => setProfile({ ...defaultProfile, ...account, phone: '' })} />
    case '/forgot-password':
      return <ForgotPasswordPage />
    case '/home':
      return <HomePage {...favoriteProps} />
    case '/dishes':
      // key resets the filters when a link changes the query string
      return <DishesPage key={search} {...favoriteProps} />
    case '/surprise':
      return <SurprisePage {...favoriteProps} />
    case '/profile':
      return <ProfilePage profile={profile} {...favoriteProps} />
    case '/profile/edit':
      return <EditProfilePage profile={profile} onSave={setProfile} />
    case '/settings':
      return <SettingsPage />
    case '/settings/security':
      return <SecurityPage profile={profile} />
    case '/settings/communications':
      return <CommunicationsPage />
    case '/settings/ads':
      return <AdsPage />
    default:
      return <NotFoundPage />
  }
}

export default App
