import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logobaperda.png";

function Navbar() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");

  const username =
    localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");

    navigate("/login");

    window.location.reload();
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
        position: "relative",
      }}
    >
      {/* ================= LOGO ================= */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div className="coin-logo">
          🪙
        </div>

        <h3
          style={{
            margin: 0,
            whiteSpace: "nowrap",
          }}
        >
          KOIN Klaten
        </h3>
      </div>

      {/* ================= MENU ================= */}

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
          <Link
            to="/"
            className="menu-link"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/pengumuman"
            className="menu-link"
          >
            Pengumuman
          </Link>
        </li>

        <li>
          <Link
            to="/pedoman"
            className="menu-link"
          >
            Pedoman Nilai Indeks
          </Link>
        </li>

        <li>
          <Link
            to="/manual-book"
            className="menu-link"
          >
            Manual Book
          </Link>
        </li>

        <li>
          <Link
            to="/galeri"
            className="menu-link"
          >
            Galeri
          </Link>
        </li>

        <li>
          <Link
            to="/berita"
            className="menu-link"
          >
            Berita
          </Link>
        </li>
      </ul>

      {/* ================= LOGIN / PROFILE ================= */}

      {!token ? (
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
      ) : (
        <div
          style={{
            position: "relative",
          }}
        >
          <button
            onClick={() =>
              setOpen(!open)
            }
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "#f3f4f6",
              border: "none",
              padding: "10px 18px",
              borderRadius: "999px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            👤 {username}
          </button>

          {open && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "55px",
                background: "white",
                borderRadius: "14px",
                boxShadow:
                  "0 5px 20px rgba(0,0,0,0.12)",
                width: "180px",
                overflow: "hidden",
                zIndex: 999,
              }}
            >
              <button
                onClick={() =>
                  navigate(
                    "/dashboard"
                  )
                }
                style={dropdownBtn}
              >
                Dashboard
              </button>

              <button
                onClick={
                  handleLogout
                }
                style={{
                  ...dropdownBtn,
                  color: "red",
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

/* ================= STYLE ================= */

const dropdownBtn = {
  width: "100%",
  padding: "14px",
  border: "none",
  background: "white",
  cursor: "pointer",
  textAlign: "left",
  fontSize: "14px",
  fontWeight: "500",
};

export default Navbar;