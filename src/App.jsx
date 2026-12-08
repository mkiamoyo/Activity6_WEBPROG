import { useState } from 'react'
import { useLocation } from './components/Router'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import HomePage from './pages/HomePage'

function App() {
  const { path } = useLocation()
  // State shared across pages lives here and is passed down as props.
  const [favoriteIds, setFavoriteIds] = useState([])

  const toggleFavorite = (id) =>
    setFavoriteIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))

  switch (path) {
    case '/login':
      return <LoginPage />
    case '/signup':
      return <SignupPage onSignup={() => {}} />
    case '/forgot-password':
      return <ForgotPasswordPage />
    case '/home':
      return <HomePage favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />
    default:
      return <LandingPage />
  }
}

export default App
