import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import "leaflet/dist/leaflet.css";

import {
  useState,
  useEffect,
} from "react";

import "./App.css";

/* ================= COMPONENT ================= */

import Navbar from "./components/Navbar";
import Clock from "./components/Clock";

/* ================= PAGES ================= */

import Home from "./pages/Home";
import Pengumuman from "./pages/Pengumuman";
import Pedoman from "./pages/Pedoman";
import ManualBook from "./pages/ManualBook";
import Galeri from "./pages/Galeri";
import Berita from "./pages/Berita";
import Pengaduan from "./pages/Pengaduan";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DataInovasi from "./pages/DataInovasi";
import DaftarLomba from "./pages/DaftarLomba";
import DaftarMagang from "./pages/DaftarMagang";
import Peta from "./pages/Peta";
import DashboardIGA from "./DashboardIGA"; 
import Lomba from "./Lomba";
/* ================= PROTECTED ================= */

import ProtectedRoute from "./ProtectedRoute";

/* ================= DASHBOARD ================= */

import Dashboard from "./Dashboard";
import Menu from "./Menu";

import ListInovasi from "./ListInovasi";
import Database from "./Database";

function App() {
  /* ================= STATE ================= */

  const [dataInovasi, setDataInovasi] =
    useState([]);

  const [editData, setEditData] =
    useState(null);

  /* ================= AMBIL DATA DARI DJANGO ================= */

  useEffect(() => {
    fetch(
      "http://127.0.0.1:8000/api/inovasi/"
    )
      .then((res) => res.json())
      .then((data) => {
        setDataInovasi(data);
      })
      .catch((err) => {
        console.error(
          "Gagal mengambil data:",
          err
        );
      });
  }, []);

  return (
    <Router>
      {/* ================= NAVBAR ================= */}

      <Navbar />
      <Clock />

      <Routes>
        {/* ================= PUBLIK ================= */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/pengumuman"
          element={<Pengumuman />}
        />

        <Route
          path="/pedoman"
          element={<Pedoman />}
        />

        <Route
          path="/manual-book"
          element={<ManualBook />}
        />

        <Route
          path="/galeri"
          element={<Galeri />}
        />

        <Route
          path="/berita"
          element={<Berita />}
        />

        <Route
          path="/pengaduan"
          element={<Pengaduan />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/data-inovasi"
          element={<DataInovasi />}
        />

        <Route
          path="/daftar-magang"
          element={<DaftarMagang />}
        />

        <Route
          path="/daftar-lomba"
          element={<DaftarLomba />}
        />

        <Route
          path="/peta"
          element={<Peta />}
        />

        {/* ================= DASHBOARD ================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Menu>
                <Dashboard
                  data={dataInovasi}
                />
              </Menu>
            </ProtectedRoute>
          }
        />

        {/* ================= LIST INOVASI ================= */}

        <Route
          path="/listinovasi"
          element={
            <ProtectedRoute>
              <Menu>
                <ListInovasi
                  data={dataInovasi}
                  setDataInovasi={
                    setDataInovasi
                  }
                  setEditData={
                    setEditData
                  }
                />
              </Menu>
            </ProtectedRoute>
          }
        />

        <Route
        path="/dashboardiga"
        element={
          <ProtectedRoute>
            <Menu>
               <DashboardIGA
                  data={dataInovasi}
               />
              </Menu>
            </ProtectedRoute>
           }
        />

        <Route
        path="/lomba"
        element={
          <ProtectedRoute>
            <Menu>
              <Lomba/>
            </Menu>
          </ProtectedRoute>
         }
       />
       

        {/* ================= DATABASE ================= */}

        <Route
          path="/database"
          element={
            <ProtectedRoute>
              <Menu>
                <Database
                  dataInovasi={
                    dataInovasi
                  }
                  setDataInovasi={
                    setDataInovasi
                  }
                  editData={editData}
                  setEditData={
                    setEditData
                  }
                />
              </Menu>
            </ProtectedRoute>
          }
        />

        {/* ================= MENU LAIN ================= */}

        <Route
          path="/data-indeks"
          element={
            <h1>Data Indeks</h1>
          }
        />

        <Route
          path="/pemenang-iga"
          element={
            <h1>
              Pemenang IGA
            </h1>
          }
        />

        <Route
          path="/web-inovasi"
          element={
            <h1>
              Web Inovasi
            </h1>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;