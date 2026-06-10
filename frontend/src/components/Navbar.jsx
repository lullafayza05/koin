import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");

    window.location.href = "/";
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "#fff",
        borderBottom: "1px solid #ddd",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* LOGO */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div className="coin-logo">🪙</div>

        <h3
          style={{
            margin: 0,
            whiteSpace: "nowrap",
          }}
        >
          KOIN Klaten
        </h3>
      </div>

      {/* MENU */}
      <ul
        style={{
          display: "flex",
          alignItems: "center",
          gap: "35px",
          listStyle: "none",
          margin: 0,
          padding: 0,
          flex: 1,
          justifyContent: "center",
        }}
      >
        <li>
          <Link to="/" className="menu-link">
            Home
          </Link>
        </li>

        <li>
          <Link to="/pengumuman" className="menu-link">
            Pengumuman
          </Link>
        </li>

        <li>
          <Link to="/pedoman" className="menu-link">
            Pedoman Nilai Indeks
          </Link>
        </li>

        <li>
          <Link to="/manual-book" className="menu-link">
            Manual Book
          </Link>
        </li>

        <li>
          <Link to="/galeri" className="menu-link">
            Galeri
          </Link>
        </li>

        <li>
          <Link to="/berita" className="menu-link">
            Berita
          </Link>
        </li>
      </ul>

      {/* LOGIN / LOGOUT */}
      {token ? (
        <button
          onClick={handleLogout}
          style={{
            background: "#dc2626",
            color: "white",
            border: "none",
            padding: "10px 22px",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      ) : (
        <Link to="/login">
          <button
            style={{
              background: "#1c3d6e",
              color: "white",
              border: "none",
              padding: "10px 22px",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Login
          </button>
        </Link>
      )}
    </nav>
  );
}

export default Navbar;