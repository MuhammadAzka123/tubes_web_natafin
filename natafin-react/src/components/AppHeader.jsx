import { useState } from 'react'

function AppHeader({ title, userEmail, onLogout }) {
  const [profileOpen, setProfileOpen] = useState(false)

  function handleLogout() {
    setProfileOpen(false)
    onLogout()
  }

  return (
    <header className="app-header">
      <div className="header-inner">
        <p className="brand-name">{title}</p>

        <nav className="app-nav" aria-label="Navigasi utama">
          <a href="#dashboard">Dashboard</a>
          <a href="#transaksi">Transaksi</a>

          <div className="profile-menu">
            <button
              type="button"
              className="profile-trigger"
              aria-expanded={profileOpen}
              aria-controls="profile-dropdown"
              onClick={() => setProfileOpen((current) => !current)}
            >
              Profile
              <span className="profile-chevron">▾</span>
            </button>

            {profileOpen && (
              <div
                className="profile-dropdown"
                id="profile-dropdown"
              >
                <p className="profile-email">{userEmail}</p>

                <button
                  type="button"
                  className="profile-logout"
                  onClick={handleLogout}
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default AppHeader
