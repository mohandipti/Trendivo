import LandingPage from './pages/LandingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import SignInPage from './pages/SignInPage.jsx'

function App() {
  const pathname = window.location.pathname

  if (pathname === '/signin' || pathname === '/signin.html') {
    return <SignInPage />
  }

  if (pathname === '/dashboard') {
    return <DashboardPage />
  }

  return <LandingPage />
}

export default App
