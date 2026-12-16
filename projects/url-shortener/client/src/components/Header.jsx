import { useEffect, useState } from 'react'

function Header() {
  const [active, setActive] = useState(
    window.location.hash.replace('#', '') || 'dashboard'
  )

  useEffect(() => {
    const handleHashChange = () => {
      setActive(window.location.hash.replace('#', '') || 'dashboard')
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="brand">
          <span className="brand-icon">N</span>
          <span>
            <strong>Shortly</strong>
            <small>URL Management</small>
          </span>
        </a>

        <nav className="navigation">
          <a href="#dashboard" className={active === 'dashboard' ? 'active' : ''}>
            Dashboard
          </a>

          <a href="#urls" className={active === 'urls' ? 'active' : ''}>
            My Links
          </a>

          <a href="#analytics" className={active === 'analytics' ? 'active' : ''}>
            Analytics
          </a>
        </nav>

        <div className="profile">
          <span className="profile-avatar">N</span>
          <span>Admin</span>
        </div>
      </div>
    </header>
  )
}

export default Header