import { useState } from "react";

import {
  FaLightbulb,
  FaPaperPlane,
  FaCalculator,
  FaFistRaised,
  FaHandsHelping,
  FaCheckSquare,
} from "react-icons/fa";

function Dashboard({ data }) {
  const [search, setSearch] =
    useState("");

  const [filterStatus, setFilterStatus] =
    useState("Semua");

  /* ================= FILTER ================= */

  const filteredData = data.filter(
    (item) => {
      const keyword =
        search.toLowerCase();
const matchSearch =
  String(item.namaPemda || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.namaAkun || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.namaInovasi || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.tahapan || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.inisiator || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.koordinat || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.urusan || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.waktuUji| "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.waktuPenerapan || "")
    .toLowerCase()
    .includes(keyword) ||

  String(item.kematangan || "")
    .toLowerCase()
    .includes(keyword);

  String(item.aksi || "") 
  .toLowerCase() 
  .includes(keyword);

      const matchStatus =
        filterStatus === "Semua" ||
        item.tahapan ===
          filterStatus;

      return (
        matchSearch &&
        matchStatus
      );
    }
  );

  /* ================= DOWNLOAD CSV ================= */

  const handleDownload = () => {
    const csv = [
      [
        "Pemda",
        "Akun",
        "Nama",
        "Tahapan",
        "Inisiator",
        "Koordinat",
        "Urusan",
        "WaktuUji",
        "WaktuPenerapan",
        "SkorKematangan",
      ],

     ...filteredData.map((d) => [
  "Kabupaten Klaten",
  d.namaAkun,
  d.namaInovasi,
  d.tahapan,
  d.inisiator,
  d.koordinat,
  d.urusan,
  d.waktuUji,
  d.waktuPenerapan,
  d.kematangan,
]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    const url =
      window.URL.createObjectURL(
        blob
      );

    const a =
      document.createElement("a");

    a.href = url;

    a.download =
      "data_inovasi.csv";

    a.click();
  };

  /* ================= STATS ================= */

  const totalInovasi =
    data.length;

  const totalInisiatif =
    data.filter(
      (item) =>
        item.tahapan ===
        "Inisiatif"
    ).length;

  const totalUjiCoba =
    data.filter(
      (item) =>
        item.tahapan ===
        "Uji Coba"
    ).length;

  const totalPenerapan =
    data.filter(
      (item) =>
        item.tahapan ===
        "Penerapan"
    ).length;

  const stats = [
    {
      title:
        "Inovasi Yang Dilaporkan",

      value: totalInovasi,

      icon: <FaLightbulb />,

      gradient: true,
    },

    {
      title:
        "Inovasi Yang Dikirim",

      value: totalInovasi,

      icon: <FaPaperPlane />,
    },

    {
      title:
        "Skor Jumlah Inovasi",

      value:
        totalInovasi > 0
          ? (
              (totalPenerapan /
                totalInovasi) *
              100
            ).toFixed(2)
          : "0.00",

      icon: <FaCalculator />,
    },

    {
      title: "Inisiatif",

      value: totalInisiatif,

      icon: <FaFistRaised />,
    },

    {
      title: "Uji Coba",

      value: totalUjiCoba,

      icon: <FaHandsHelping />,
    },

    {
      title: "Penerapan",

      value: totalPenerapan,

      icon: <FaCheckSquare />,
    },
  ];

  return (
    <div style={page}>
      <div style={container}>
        {/* HEADER */}
        <div>
          <h1
            style={{
              marginBottom: "5px",
            }}
          >
            Inovasi Daerah
          </h1>

          <p style={subtitle}>
            Update :{" "}
            {new Date().toLocaleString()}
          </p>
        </div>

        {/* CARD */}
        <div style={grid}>
          {stats.map((item, i) => (
            <div
              key={i}
              style={{
                ...card,

                background:
                  item.gradient
                    ? "linear-gradient(135deg, #163B65, #E2AA2F)"
                    : "white",

                color:
                  item.gradient
                    ? "white"
                    : "#111827",
              }}
            >
              <div
                style={{
                  display: "flex",

                  justifyContent:
                    "space-between",

                  alignItems:
                    "flex-start",
                }}
              >
                <div>
                  <p
                    style={{
                      fontSize: "13px",

                      fontWeight:
                        "600",

                      marginBottom:
                        "10px",
                    }}
                  >
                    {item.title}
                  </p>

                  <h1
                    style={{
                      fontSize: "34px",

                      margin: 0,

                      fontWeight:
                        "bold",
                    }}
                  >
                    {item.value}
                  </h1>
                </div>

                <div
                  style={{
                    fontSize: "32px",

                    color: "#1e3a8a",

                    filter:
                      "drop-shadow(0 10px 10px rgba(0,0,0,0.25))",
                  }}
                >
                  {item.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DOWNLOAD */}
        <div
          style={{
            marginTop: "30px",
          }}
        >
          <button
            style={downloadBtn}
            onClick={
              handleDownload
            }
          >
            DOWNLOAD DATA
          </button>
        </div>

        {/* TAB */}
        <div style={tabContainer}>
          {[
            "Semua",
            "Inisiatif",
            "Uji Coba",
            "Penerapan",
          ].map((item) => (
            <button
              key={item}
              onClick={() =>
                setFilterStatus(
                  item
                )
              }
              style={
                filterStatus ===
                item
                  ? activeTab
                  : tab
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* MAIN CARD */}
        <div style={mainCard}>
          {/* HEADER */}
          <div style={filterHeader}>
            <div>
              <h3
                style={{
                  marginBottom:
                    "5px",
                }}
              >
                Kabupaten Klaten
              </h3>

              <p
                style={{
                  color: "#777",
                }}
              >
                bapperida IGA
              </p>
            </div>

            {/* SEARCH */}
            <div
              style={
                searchWrapper
              }
            >
              <span style={icon}>
                🔍
              </span>

              <input
                placeholder="Pencarian"
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                style={
                  searchInput
                }
              />
            </div>
          </div>

          {/* FILTER */}
          <div style={filterRow}>
            <select style={input}>
                           <option>Bentuk Inovasi</option>
              <option>Inovasi daerah lainnya sesuai dengan urusan pemerintahan yang menjadi kewenangan daerah</option>
              <option>Inovasi pelayanan publik</option>
              <option>inovasi tata kelola pemerintahan daerah</option>
              </select> 


            <select style={input}>
                             <option>Jenis Urusan</option>
                <option>pendidikan</option>
                <option>kesehatan</option>
                <option>pekerjaan umum dan penataan ruang</option>
                <option>perumahan rakyat dan kawasan permukiman</option>
                <option>Ketentraman, ketertiban umum, dan perlindungan masyarakat</option>
                <option>sosial</option>
                <option>tenaga kerja</option>
                <option>pemberdayaan perempuan dan perlindungan anak</option>
                <option>pangan</option>
                <option>pertanahan</option>
                <option>lingkungan hidup</option>
                <option>adminitrasi kependududkan dan pencatatan sipil</option>
                <option>pemberdayaan masyarakat dan desa</option>
                <option>pengendalian penduduk dan keluarga berencana</option>
                <option>perhubungan</option>
                <option>komunikasi dan informatika</option>
                <option>koperasi, usaha kecil, dan menengah</option>
                <option>penenaman modal</option>
                <option>kepemudaan dan olahraga</option>
                <option>statistik</option>
                <option>persandian</option>
                <option>kebudayaan</option>
                <option>perpustakaan</option>
                <option>kearsiapan</option>
                <option>kelautan dan perikanan</option>  
                <option>pariwisata</option>
                <option>pertanian</option>
                <option>kehutsnsn</option>
                <option>energi dan sumber daya mineral</option>
                <option>perdagangan</option>
                <option>perindustrian</option>
                <option>transmigrasi</option>
                <option>perencanaan</option>
                <option>keuangan</option>
                <option>kepegawaian</option>
                <option>penddidikan dan pelatihan</option>
                <option>penelitian dan pengembangan</option>
                <option>penunjang lainnya sesuai dengan ketentuan peraturan perundang-undangan</option>
              </select>


            <select style={input}>
                <option>Inisiator</option>
                <option>Kepala Daerah</option>
                <option>Anggota DPRD</option>
                <option>OPD</option>
                <option>ASN</option>
                <option>Masyarakat</option>
              </select>


          </div>

        {/* ================= TABLE ================= */}

<div
  style={{
    overflowX: "auto",
    marginTop: "25px",
  }}
>
  <table style={table}>
    <thead>
      <tr>
        <th style={thStyle}>#</th>

        <th style={thStyle}>
          Nama Pemda
        </th>

        <th style={thStyle}>
          Nama Akun
        </th>

        <th style={thStyle}>
          Nama Inovasi*
        </th>

        <th style={thStyle}>
          Tahapan Inovasi*
        </th>

        <th style={thStyle}>
          Nama Inisiator*
        </th>

        <th style={thStyle}>
          Koordinat*
        </th>

        <th style={thStyle}>
          Urusan Pemerintahan Utama
        </th>

        <th style={thStyle}>
          Waktu Penerapan Inovasi Daerah*
        </th>

        <th style={thStyle}>
        Waktu Pengembangan Inovasi Daerah
        </th>

        <th style={thStyle}>
          Estimasi Skor Kematangan
        </th>

        <th style={thStyle}>Aksi</th>
      </tr>
    </thead>

    <tbody>
      {filteredData.length === 0 ? (
        <tr>
          <td
            colSpan="12"
            style={emptyStyle}
          >
            Data kosong
          </td>
        </tr>
      ) : (
        filteredData.map((item, i) => (
          <tr key={i}>
            <td style={tdStyle}>
              {i + 1}
            </td>
<td style={tdStyle}>
  {"Kabupaten Klaten"}
</td>

<td style={tdStyle}>
  {item.namaAkun}
</td>

<td style={tdStyle}>
  {item.namaInovasi}
</td>

<td style={tdStyle}>
  {item.tahapan}
</td>

<td style={tdStyle}>
  {item.inisiator}
</td>

<td style={tdStyle}>
  {item.koordinat}
</td>

<td style={tdStyle}>
  {item.urusan}
</td>

<td style={tdStyle}>
  {item.waktuUji}
</td>

<td style={tdStyle}>
  {item.waktuPenerapan}
</td>

<td style={tdStyle}>
  {item.kematangan}
</td>

            <td style={tdStyle}>
              <button
                style={aksiBtn}
              >
                Detail
              </button>
            </td>
          </tr>
        ))
      )}
</tbody>
  </table>
</div>

        </div>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  background: "#f3f4f6",
  minHeight: "100vh",
  padding: "14px", // sebelumnya 25px
};

const container = {
  width: "100%",
};

const subtitle = {
  color: "#777",
  fontSize: "12px", // sebelumnya 14px
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "12px", // sebelumnya 20px
  marginTop: "20px", // sebelumnya 25px
};

const card = {
  padding: "18px", // sebelumnya 24px
  borderRadius: "18px", // sebelumnya 24px
  minHeight: "110px", // sebelumnya 180px
  boxShadow:
    "0 4px 15px rgba(0,0,0,0.08)",
  transition: "0.3s",
  position: "relative",
  overflow: "hidden",
};

const downloadBtn = {
  padding: "10px 20px", // sebelumnya 12px 25px
  borderRadius: "999px",
  border: "none",
  background: "#1e3a8a",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "13px", // sebelumnya 14px
};

const tabContainer = {
  display: "flex",
  gap: "8px", // sebelumnya 10px
  marginTop: "22px", // sebelumnya 30px
  flexWrap: "wrap",
};

const tab = {
  padding: "10px 16px", // sebelumnya 12px 20px
  borderRadius: "999px",
  border: "none",
  background: "#d1d5db",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "13px", // sebelumnya 14px
};

const activeTab = {
  ...tab,
  background: "#1e3a8a",
  color: "white",
};

const mainCard = {
  background: "white",
  marginTop: "20px", // sebelumnya 25px
  padding: "20px", // sebelumnya 25px
  borderRadius: "18px", // sebelumnya 20px
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
};

const filterHeader = {
  display: "flex",
  justifyContent:
    "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "16px",
};

const filterRow = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "14px", // sebelumnya 20px
  marginTop: "20px", // sebelumnya 25px
};

const input = {
  padding: "12px", // sebelumnya 14px
  borderRadius: "10px", // sebelumnya 12px
  border: "1px solid #d1d5db",
  fontSize: "13px", // sebelumnya 14px
  outline: "none",
  background: "white",
};

const searchWrapper = {
  display: "flex",
  alignItems: "center",
  background: "#f3f4f6",
  borderRadius: "999px",
  padding: "8px 14px", // sebelumnya 10px 16px
  border:
    "1px solid #d1d5db",
  width: "220px", // sebelumnya 260px
};

const icon = {
  marginRight: "6px",
  fontSize: "13px",
};

const searchInput = {
  border: "none",
  outline: "none",
  background: "transparent",
  width: "100%",
  fontSize: "13px", // sebelumnya 14px
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "15px", // sebelumnya 20px
  minWidth: "1600px", // sebelumnya 1900px
};

const thStyle = {
  background: "#ffffff",
  padding: "12px", // sebelumnya 16px
  textAlign: "left",
  fontSize: "13px", // sebelumnya 15px
  fontWeight: "700",
  color: "#111827",
  borderBottom:
    "4px solid #99f6e4",
  whiteSpace: "nowrap",
  position: "relative",
  lineHeight: "20px", // sebelumnya 26px
};

const tdStyle = {
  padding: "14px 12px", // sebelumnya 18px 16px
  borderBottom:
    "1px solid #e5e7eb",
  fontSize: "13px", // sebelumnya 14px
  color: "#374151",
  verticalAlign: "top",
  lineHeight: "20px", // sebelumnya 24px
};

const emptyStyle = {
  textAlign: "center",
  padding: "30px", // sebelumnya 40px
  color: "#777",
};

const sortIcon = {
  float: "right",
  fontSize: "10px", // sebelumnya 12px
  marginLeft: "8px",
  color: "#111827",
};

const aksiBtn = {
  padding: "7px 14px", // sebelumnya 8px 16px
  border: "none",
  borderRadius: "8px", // sebelumnya 10px
  background: "#1e3a8a",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
  fontSize: "12px",
};
export default Dashboard;