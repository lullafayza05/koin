import { useState } from "react";
import { Link } from "react-router-dom";

function Menu({ children }) {
  const [openSidebar, setOpenSidebar] =
    useState(true);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      {/* SIDEBAR */}
      {openSidebar && (
        <div style={sidebar}>
          <h3 style={{ padding: "20px" }}>
            Bar Menu
          </h3>

          <Link
            to="/dashboard"
            style={menuLink}
          >
            Dashboard
          </Link>

           <Link
            to="/dashboardiga"
            style={menuLink}
          >
             Dashboard IGA
          </Link>

          <Link
            to="/listinovasi"
            style={menuLink}
          >
            List Inovasi
          </Link>

          <Link 
            to="/lomba" 
            style={menuLink}
          >
            Lomba Inovasi
          </Link>
        </div>
      )}

      {/* MAIN */}
      <div
        style={{
          flex: 1,
          background: "#f4f6f9",
        }}
      >
        {/* NAVBAR */}
        <div style={navbar}>
          <span
            onClick={() =>
              setOpenSidebar(
                !openSidebar
              )
            }
            style={{
              cursor: "pointer",
              fontSize: "22px",
            }}
          >
            ☰
          </span>

          <h3>
            Dashboard Indeks Inovasi
            Daerah
          </h3>
        </div>

        {/* CONTENT */}
        <div
          style={{
            padding: "20px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const sidebar = {
  width: "230px",
  background: "#1e3a5f",
  color: "white",
  minHeight: "100vh",
};

const menuLink = {
  display: "block",
  padding: "15px 20px",
  color: "white",
  textDecoration: "none",
  borderBottom:
    "1px solid rgba(255,255,255,0.1)",
};

const navbar = {
  height: "60px",
  background: "#0b2c5f",
  color: "white",
  display: "flex",
  alignItems: "center",
  gap: "20px",
  padding: "0 20px",
};

export default Menu;