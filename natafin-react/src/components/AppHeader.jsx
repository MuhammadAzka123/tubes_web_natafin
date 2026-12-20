import { useState } from "react";

const menuItems = [
  { id: "dashboard", label: "Dashboard" },
  { id: "transactions", label: "Daftar Transaksi" },
  { id: "add", label: "Tambah Transaksi" },
  { id: "financial", label: "Detail Keuangan" },
  { id: "mock", label: "Contoh Transaksi" },
];

function HamburgerButton({ onClick, label }) {
  return (
    <button
      type="button"
      className="sidebar-toggle"
      aria-label={label}
      onClick={onClick}
    >
      <span />
      <span />
      <span />
    </button>
  );
}

function AppHeader({ title, activePage, onNavigate }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleNavigate(page) {
    onNavigate(page);
    setSidebarOpen(false);
  }

  return (
    <>
      <header className="app-header">
        <div className="header-inner app-header-inner">
          <div className="header-brand-group">
            <HamburgerButton
              label="Buka menu navigasi"
              onClick={() => setSidebarOpen(true)}
            />

            <span className="brand-name">{title}</span>
          </div>
        </div>
      </header>

      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Tutup menu navigasi"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="natafin-sidebar"
        className={`app-sidebar ${sidebarOpen ? "is-open" : ""}`}
        aria-label="Menu navigasi NataFin"
        aria-hidden={!sidebarOpen}
        inert={!sidebarOpen}
      >
        <div className="sidebar-header">
          <span className="sidebar-brand">NataFin</span>

          <HamburgerButton
            label="Tutup menu navigasi"
            onClick={() => setSidebarOpen(false)}
          />
        </div>

        <nav className="sidebar-navigation">
          <p className="sidebar-menu-heading">MENU UTAMA</p>

          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sidebar-menu-link ${
                activePage === item.id ? "active" : ""
              }`}
              aria-current={activePage === item.id ? "page" : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p className="sidebar-menu-heading">AKUN</p>

          <button
            type="button"
            className={`sidebar-menu-link sidebar-profile-link ${
              activePage === "profile" ? "active" : ""
            }`}
            aria-current={activePage === "profile" ? "page" : undefined}
            onClick={() => handleNavigate("profile")}
          >
            Profile
          </button>
        </div>
      </aside>
    </>
  );
}

export default AppHeader;
