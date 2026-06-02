// ================= DASHBOARDIGA.jsx =================

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Radar,
} from "recharts";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function DashboardIGA({ data = [] }) {
  /* ================= HITUNG DATA ================= */

  const totalInovasi = data.length;

  const totalPenerapan = data.filter(
    (item) => item.tahapan === "Penerapan"
  ).length;

  const totalUjiCoba = data.filter(
    (item) => item.tahapan === "Uji Coba"
  ).length;

  const totalBaru = data.filter(
    (item) => item.tahapan === "Inisiatif"
  ).length;

  const totalKematangan = data.reduce(
    (total, item) =>
      total + Number(item.kematangan || 83.49),
    0
  );

  const skorIndeks =
    totalInovasi > 0
      ? (
          totalKematangan / totalInovasi
        ).toFixed(2)
      : "83.49";

  /* ================= RADAR ================= */

  const radarData = [
    {
      aspek: "Institusi",
      nilai: 80,
    },
    {
      aspek: "SDM",
      nilai: 75,
    },
    {
      aspek: "Infrastruktur",
      nilai: 82,
    },
    {
      aspek: "Produk",
      nilai: 78,
    },
    {
      aspek: "Bisnis",
      nilai: 74,
    },
    {
      aspek: "Pengetahuan",
      nilai: 70,
    },
    {
      aspek: "Inovasi",
      nilai: 90,
    },
    {
      aspek: "Ekosistem",
      nilai: 76,
    },
  ];

  return (
    <div
      style={{
        background: "#f3f4f6",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* ================= HEADER ================= */}

      <div
        style={{
          marginBottom: "18px",
        }}
      >
        <h1
          style={{
            fontSize: "38px",
            marginBottom: "8px",
            color: "#111827",
          }}
        >
          Halo,{" "}
          <span
            style={{
              fontWeight: "bold",
            }}
          >
            Kabupaten Klaten
          </span>
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "15px",
          }}
        >
          Anda bisa melihat seluruh
          inovasi daerah baik itu bidang
          Digital maupun Non Digital
          daerah Anda
        </p>
      </div>

      {/* ================= TOP GRID ================= */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* ================= PENGUMUMAN ================= */}

        <div style={whiteCard}>
          <h2
            style={{
              marginBottom: "18px",
              fontSize: "24px",
            }}
          >
            Pengumuman
          </h2>

          <div style={pengumumanItem}>
            <p style={tanggal}>
              19 August 2025
            </p>

            <h3 style={judulPengumuman}>
              Radiogram Perpanjangan
              Pelaporan IID 2025 Tahap II
            </h3>
          </div>

          <div style={pengumumanItem}>
            <p style={tanggal}>
              26 July 2025
            </p>

            <h3 style={judulPengumuman}>
              Radiogram Perpanjangan
              Pelaporan IID 2025
            </h3>
          </div>

          <div style={pengumumanItem}>
            <p style={tanggal}>
              20 June 2025
            </p>

            <h3 style={judulPengumuman}>
              RDG Penilaian Inovasi
              Daerah dan Pemberian IGA
              2025
            </h3>
          </div>
        </div>

        {/* ================= COUNTDOWN ================= */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#233d7b,#2f4d95)",
            borderRadius: "20px",
            padding: "30px",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            minHeight: "240px",
          }}
        >
          <h2
            style={{
              fontSize: "22px",
              textAlign: "center",
            }}
          >
            Hitung Mundur Pengisian
            Indeks Inovasi Daerah
          </h2>

          <h1
            style={{
              marginTop: "20px",
              fontSize: "38px",
            }}
          >
            Waktu Sudah Habis
          </h1>
        </div>
      </div>

      {/* ================= CONTENT ================= */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "20px",
        }}
      >
        {/* ================= KIRI ================= */}

        <div>
          {/* ================= CARD ================= */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "1fr 1fr",
              gap: "18px",
            }}
          >
            <div
              style={{
                ...card,
                background:
                  "linear-gradient(135deg,#16355c,#d9a637)",
                color: "white",
              }}
            >
              <h3>
                Indeks Rata-Rata
                Kabupaten
              </h3>

              <h1 style={angka}>
                {skorIndeks}
              </h1>
            </div>

            <div style={card}>
              <h3>
                Skor Indeks Inovasi
                Daerah
              </h3>

              <h1 style={angka}>
                {skorIndeks}
              </h1>
            </div>

            <div style={card}>
              <h3>Total Inovasi Pemda</h3>

              <h1 style={angka}>
                {totalInovasi}
              </h1>
            </div>

            <div style={card}>
              <h3>Baru</h3>

              <h1 style={angka}>
                {totalBaru}
              </h1>
            </div>

            <div style={card}>
              <h3>Uji Coba</h3>

              <h1 style={angka}>
                {totalUjiCoba}
              </h1>
            </div>

            <div style={card}>
              <h3>Penerapan</h3>

              <h1 style={angka}>
                {totalPenerapan}
              </h1>
            </div>
          </div>
        </div>

        {/* ================= KANAN ================= */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {/* ================= RADAR ================= */}

          <div
            style={{
              ...whiteCard,
              height: "380px",
            }}
          >
            <h2
              style={{
                marginBottom: "10px",
                fontSize: "22px",
              }}
            >
              Aspek Penilaian
            </h2>

            <ResponsiveContainer
              width="100%"
              height="88%"
            >
              <RadarChart data={radarData}>
                <PolarGrid />

                <PolarAngleAxis
                  dataKey="aspek"
                  tick={{
                    fontSize: 11,
                  }}
                />

                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{
                    fontSize: 10,
                  }}
                />

                <Radar
                  name="Nilai"
                  dataKey="nilai"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* ================= MAP ================= */}

          <div
            style={{
              ...whiteCard,
              height: "360px",
            }}
          >
            <h2
              style={{
                marginBottom: "15px",
                fontSize: "22px",
              }}
            >
              Peta Inovasi
            </h2>

            <MapContainer
              center={[-7.7056, 110.606]}
              zoom={10}
              style={{
                height: "260px",
                width: "100%",
                borderRadius: "18px",
              }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker
                position={[
                  -7.7056,
                  110.606,
                ]}
              >
                <Popup>
                  Kabupaten Klaten
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const whiteCard = {
  background: "white",
  borderRadius: "18px",
  padding: "20px",
  boxShadow:
    "0 2px 10px rgba(0,0,0,0.08)",
};

const card = {
  background: "white",
  borderRadius: "18px",
  padding: "20px",
  boxShadow:
    "0 2px 10px rgba(0,0,0,0.08)",
  minHeight: "130px",
};

const angka = {
  fontSize: "48px",
  marginTop: "15px",
  fontWeight: "bold",
};

const pengumumanItem = {
  borderBottom: "1px solid #e5e7eb",
  paddingBottom: "14px",
  marginBottom: "14px",
};

const tanggal = {
  color: "#9ca3af",
  marginBottom: "6px",
  fontSize: "13px",
};

const judulPengumuman = {
  fontSize: "18px",
  fontWeight: "600",
  color: "#111827",
};

export default DashboardIGA;