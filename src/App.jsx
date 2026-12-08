import { useEffect, useState } from 'react'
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
import NotebookPage from './pages/NotebookPage'
import NotFoundPage from './pages/NotFoundPage'
import { dishes } from './data/dishes'
import { noteFromDish } from './data/notebook'

const defaultProfile = {
  name: 'Maeve Hana Serene Armstrong',
  username: 'maeve_armstrong',
  bio: 'A college student surviving on a budget & cravings.',
  email: 'maevehanaserenearmstrong@email.com',
  phone: '+63 990 657 2006',
  photo: '/img/profile.png',
}

const STORAGE_KEY = 'cravefinds-notes'

function loadNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

function App() {
  const { path, search } = useLocation()

  // State shared across pages lives here and is passed down as props.
  const [profile, setProfile] = useState(defaultProfile)
  // The Notebook is the single source of truth: hearting a dish adds a note for it,
  // un-hearting (or deleting the note) removes it, and notes can be edited or created by hand.
  const [notes, setNotes] = useState(loadNotes)
  const favoriteIds = notes.filter((n) => n.dishId).map((n) => n.dishId)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
      /* storage unavailable: the notebook just lives in memory */
    }
  }, [notes])

  const toggleFavorite = (dishId) =>
    setNotes((current) =>
      current.some((n) => n.dishId === dishId)
        ? current.filter((n) => n.dishId !== dishId)
        : [...current, noteFromDish(dishes.find((d) => d.id === dishId))],
    )

  const saveNote = (note) =>
    setNotes((current) =>
      note.id
        ? current.map((n) => (n.id === note.id ? note : n))
        : [...current, { ...note, id: `note-${Date.now()}` }],
    )

  const deleteNote = (note) => setNotes((current) => current.filter((n) => n.id !== note.id))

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
      return <ProfilePage profile={profile} noteCount={notes.length} />
    case '/profile/edit':
      return <EditProfilePage profile={profile} onSave={setProfile} />
    case '/notebook':
      return <NotebookPage notes={notes} onSaveNote={saveNote} onDeleteNote={deleteNote} />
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
