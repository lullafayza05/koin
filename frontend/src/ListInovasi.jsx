import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ListInovasi({
  data = [],
  setDataInovasi,
  setEditData,

}) {
  
  const navigate = useNavigate();

  const [search, setSearch] =
    useState("");

  const [filterTahapan, setFilterTahapan] =
    useState("Semua");

  /* ================= FILTER ================= */

  const filteredData = data.filter(
    (item) => {
      const keyword =
        search.toLowerCase();

      const cocokSearch =
        String(item.namaInovasi || "")
          .toLowerCase()
          .includes(keyword) ||

        String(item.namaAkun || "")
          .toLowerCase()
          .includes(keyword) ||

        String(item.urusan || "")
          .toLowerCase()
          .includes(keyword);

      const cocokTahapan =
        filterTahapan === "Semua"
          ? true
          : item.tahapan ===
            filterTahapan;

      return (
        cocokSearch &&
        cocokTahapan
      );
    }
  );

  /* ================= DOWNLOAD CSV ================= */

  /* ================= DOWNLOAD CSV ================= */

const handleDownload = () => {
  const csv = [
    [
      "Nama Inovasi",
      "Nama Akun",
      "Tahapan",
      "Koordinat",
      "Urusan",
      "Waktu Uji",
      "Waktu Penerapan",
      "Kematangan",
    ],

    ...filteredData.map((item) => [
      item.namaInovasi,
      item.namaAkun,
      item.tahapan,
      item.koordinat,
      item.urusan,
      item.waktuUji,
      item.waktuPenerapan,
      item.kematangan,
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

/* ================= AKSI ================= */

const handleDelete = (id) => {
  const konfirmasi = window.confirm(
    "Yakin hapus data?"
  );

  if (!konfirmasi) return;

  const hasil = data.filter(
    (item) => item.id !== id
  );

  setDataInovasi(hasil);
};

const handleEdit = (item) => {
  setEditData(item);

  setPage("database");
};

const handleDownloadPDF = (
  item
) => {
  const isi = `
Nama Inovasi :
${item.namaInovasi}

Nama Akun :
${item.namaAkun}

Tahapan :
${item.tahapan}

Koordinat :
${item.koordinat}

Urusan :
${item.urusan}
`;

  const win =
    window.open(
      "",
      "",
      "width=800,height=700"
    );

  win.document.write(
    `<pre>${isi}</pre>`
  );

  win.print();
};

const handleDownloadExcel = (
  item
) => {
  const csv = [
    [
      "Nama Inovasi",
      "Nama Akun",
      "Tahapan",
      "Koordinat",
      "Urusan",
    ],

    [
      item.namaInovasi,
      item.namaAkun,
      item.tahapan,
      item.koordinat,
      item.urusan,
    ],
  ]
    .map((row) =>
      row.join(",")
    )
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
    item.namaInovasi + ".csv";

  a.click();
};

  return (
    <div style={page}>
      {/* ALERT */}
      <div style={alertBox}>
        <b>Harap diperhatikan!</b>

        <p style={{ marginTop: 10 }}>
          Lomba Inovasi Daerah ini
          digunakan hanya untuk
          penyelenggaraan Penilaian
          inovasi di Tingkat Daerah
          masing-masing.
        </p>
      </div>

      {/* DOWNLOAD */}
      <div
        style={{ marginBottom: 30 }}
      >
        <h3 style={title}>
          Unduh Data
        </h3>

        <button
          style={downloadBtn}
          onClick={handleDownload}
        >
          DOWNLOAD
        </button>
      </div>

      {/* FILTER */}
      <div style={filterBox}>
        {[
          "Semua",
          "Inisiatif",
          "Uji Coba",
          "Penerapan",
        ].map((item) => (
          <button
            key={item}
            style={
              filterTahapan === item
                ? activeTab
                : tabBtn
            }
            onClick={() =>
              setFilterTahapan(item)
            }
          >
            {item}
          </button>
        ))}
      </div>

      {/* CARD */}
      <div style={card}>
        {/* TOP */}
        <div style={topBar}>
          <div>
            <h2
              style={judulKabupaten}
            >
              Kabupaten Klaten
            </h2>

            <h3 style={namaUser}>
              bapperidaiga
            </h3>
          </div>

          <div style={rightTop}>
            <input
              type="text"
              placeholder="Pencarian"
              style={searchInput}
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <button
              style={addBtn}
              onClick={() => navigate("/database")}
            >
              Tambah Inovasi
              Pemerintah Daerah
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div style={tableWrapper}>
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>
                  #
                </th>

                <th style={th}>
                  Nama Inovasi
                </th>

                <th style={th}>
                  Nama Akun
                </th>

                <th style={th}>
                  Tahapan Inovasi
                </th>

                <th style={th}>
                  Koordinat
                </th>

                <th style={th}>
                  Urusan Pemerintahan
                  Utama
                </th>

                <th style={th}>
                  Waktu Uji Coba
                  Inovasi Daerah
                </th>

                <th style={th}>
                  Waktu Penerapan
                  Inovasi Daerah
                </th>

                <th style={th}>
                  Kematangan
                </th>

                <th style={th}>
                  Aksi
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredData.length >
              0 ? (
                filteredData.map(
                  (
                    item,
                    index
                  ) => (
                    <tr key={index}>
                      <td style={td}>
                        {index + 1}
                      </td>

                      <td style={td}>
                        {
                          item.namaInovasi
                        }
                      </td>

                      <td style={td}>
                        {
                          item.namaAkun
                        }
                      </td>

                      <td style={td}>
                        {
                          item.tahapan
                        }
                      </td>

                      <td style={td}>
                        {
                          item.koordinat
                        }
                      </td>

                      <td style={td}>
                        {
                          item.urusan
                        }
                      </td>

                      <td style={td}>
                        {
                          item.waktuUji
                        }
                      </td>

                      <td style={td}>
                        {
                          item.waktuPenerapan
                        }
                      </td>

                      <td style={td}>
                        {
                          item.kematangan
                        }
                      </td>

                      <td style={td}>
                        <div style={aksiBox}>
  <span
    onClick={() =>
      handleDownloadPDF(item)
    }
    title="Download PDF"
  >
    📄
  </span>

  <span
    onClick={() =>
      handleDownloadExcel(item)
    }
    title="Download Excel"
  >
    📊
  </span>

  <span
    onClick={() =>
      handleEdit(item)
    }
    title="Edit"
  >
    ✏️
  </span>

  <span
    onClick={() =>
      handleDelete(item.id)
    }
    title="Hapus"
  >
    🗑️
  </span>
</div>
                      </td>
                    </tr>
                  )
                )
              ) : (
                <tr>
                  <td
                    colSpan="10"
                    style={
                      emptyData
                    }
                  >
                    Belum ada data
                    inovasi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div style={pagination}>
          <button style={arrowBtn}>
            ‹
          </button>

          <button style={pageBtn}>
            1
          </button>

          <button style={arrowBtn}>
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  padding: "30px",
  background: "#f3f4f6",
  minHeight: "100vh",
};

const alertBox = {
  background: "#e58a8a",
  padding: "25px",
  borderRadius: "12px",
  marginBottom: "30px",
  color: "black",
  fontSize: "14px",
};

const title = {
  color: "#9ca3af",
  marginBottom: "15px",
};

const downloadBtn = {
  border: "1px solid #1e3a8a",
  color: "#1e3a8a",
  background: "white",
  borderRadius: "30px",
  padding: "12px 24px",
  fontWeight: "600",
  cursor: "pointer",
};

const filterBox = {
  display: "flex",
  gap: "10px",
  marginBottom: "30px",
  flexWrap: "wrap",
};

const activeTab = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#1e3a8a",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
};

const tabBtn = {
  padding: "12px 20px",
  border: "none",
  borderRadius: "8px",
  background: "#e5e7eb",
  cursor: "pointer",
  fontWeight: "500",
};

const card = {
  background: "white",
  borderRadius: "12px",
  padding: "20px",
  boxShadow:
    "0 2px 8px rgba(0,0,0,0.06)",
};

const topBar = {
  display: "flex",
  justifyContent:
    "space-between",
  alignItems: "center",
  marginBottom: "25px",
  flexWrap: "wrap",
  gap: "20px",
};

const judulKabupaten = {
  margin: 0,
  fontSize: "22px",
};

const namaUser = {
  marginTop: "5px",
  color: "#6b7280",
  fontSize: "16px",
};

const rightTop = {
  display: "flex",
  gap: "15px",
  flexWrap: "wrap",
};

const searchInput = {
  padding: "12px",
  borderRadius: "8px",
  border:
    "1px solid #d1d5db",
  width: "240px",
  outline: "none",
};

const addBtn = {
  background: "#163b82",
  color: "white",
  border: "none",
  padding: "12px 24px",
  borderRadius: "30px",
  fontWeight: "600",
  cursor: "pointer",
};

const tableWrapper = {
  overflowX: "auto",
  width: "100%",
};

const table = {
  width: "100%",
  minWidth: "1700px",
  borderCollapse: "collapse",
  border:
    "1px solid #e5e7eb",
  fontSize: "14px",
};

const th = {
  textAlign: "left",
  padding: "14px 12px",
  borderBottom:
    "1px solid #d1d5db",
  background: "#f8fafc",
  whiteSpace: "nowrap",
  fontWeight: "600",
  color: "#111827",
  fontSize: "14px",
};

const td = {
  padding: "14px 12px",
  borderBottom:
    "1px solid #e5e7eb",
  verticalAlign: "middle",
  whiteSpace: "nowrap",
  color: "#374151",
};

const aksiBox = {
  display: "flex",
  gap: "10px",
  cursor: "pointer",
  fontSize: "15px",
};

const emptyData = {
  textAlign: "center",
  padding: "30px",
};

const pagination = {
  marginTop: "20px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const pageBtn = {
  width: "32px",
  height: "32px",
  border:
    "1px solid #1e3a8a",
  background: "#1e3a8a",
  color: "white",
  borderRadius: "4px",
  cursor: "pointer",
  fontWeight: "600",
};

const arrowBtn = {
  width: "32px",
  height: "32px",
  border:
    "1px solid #d1d5db",
  background: "white",
  color: "#374151",
  borderRadius: "4px",
  cursor: "pointer",
};

export default ListInovasi;