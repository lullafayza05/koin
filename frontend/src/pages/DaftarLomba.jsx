import { useState, useEffect } from "react";

import {
  FaTrophy,
  FaUser,
  FaLightbulb,
  FaUniversity,
  FaMapMarkerAlt,
  FaPhone,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function DaftarLomba() {
  const [form, setForm] = useState({
    id: null,
    namaInovasi: "",
    peserta: "",
    instansi: "",
    kategori: "",
    daerah: "",
    telepon: "",
    deskripsi: "",
  });

  const [data, setData] = useState([]);

  const isLogin =
    !!localStorage.getItem("token");

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("lomba")
      ) || [];

    setData(saved);
  }, []);

  /* ================= SAVE ================= */

  const saveData = (newData) => {
    setData(newData);

    localStorage.setItem(
      "lomba",
      JSON.stringify(newData)
    );
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = () => {
    if (!isLogin) {
      alert("Harus login dulu!");
      return;
    }

    if (
      !form.namaInovasi ||
      !form.peserta ||
      !form.instansi ||
      !form.kategori ||
      !form.daerah ||
      !form.telepon ||
      !form.deskripsi
    ) {
      alert("Isi semua data!");
      return;
    }

    if (form.id) {
      const updated = data.map(
        (item) =>
          item.id === form.id
            ? form
            : item
      );

      saveData(updated);

      alert(
        "Data berhasil diupdate!"
      );
    } else {
      const newItem = {
        id: Date.now(),
        ...form,
        nilai: 0,
        status: "Terdaftar",
      };

      saveData([
        ...data,
        newItem,
      ]);

      alert(
        "Berhasil mendaftar lomba!"
      );
    }

    setForm({
      id: null,
      namaInovasi: "",
      peserta: "",
      instansi: "",
      kategori: "",
      daerah: "",
      telepon: "",
      deskripsi: "",
    });
  };

  /* ================= EDIT ================= */

  const handleEdit = (item) => {
    if (!isLogin) {
      alert("Login dulu!");
      return;
    }

    setForm(item);
  };

  /* ================= DELETE ================= */

  const handleDelete = (id) => {
    if (!isLogin) {
      alert("Login dulu!");
      return;
    }

    const confirmDelete =
      window.confirm(
        "Yakin ingin menghapus data?"
      );

    if (confirmDelete) {
      const filtered =
        data.filter(
          (item) =>
            item.id !== id
        );

      saveData(filtered);
    }
  };

  return (
    <div style={page}>
      <div style={container}>
        {/* ================= HEADER ================= */}

        <div style={headerCard}>
          <div>
            <h1 style={title}>
              🏆 Pendaftaran Krenova
            </h1>

            <p style={subtitle}>
              Kompetisi inovasi daerah
              Kabupaten Klaten
            </p>
          </div>

          <div style={headerInfo}>
            <h2>{data.length}</h2>

            <p>Total Pendaftar</p>
          </div>
        </div>

        {/* ================= LOGIN ALERT ================= */}

        {!isLogin && (
          <div style={alertBox}>
            ⚠️ Login terlebih
            dahulu untuk melakukan
            pendaftaran
          </div>
        )}

        {/* ================= FORM ================= */}

        <div style={formCard}>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            {form.id
              ? "✏️ Edit Data"
              : "📄 Form Pendaftaran Lomba"}
          </h2>

          <div style={formGrid}>
            {/* Nama Inovasi */}

            <div style={inputWrapper}>
              <FaLightbulb
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Nama Inovasi"
                value={
                  form.namaInovasi
                }
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    namaInovasi:
                      e.target.value,
                  })
                }
              />
            </div>

            {/* Peserta */}

            <div style={inputWrapper}>
              <FaUser
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Nama Peserta"
                value={form.peserta}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    peserta:
                      e.target.value,
                  })
                }
              />
            </div>

            {/* Instansi */}

            <div style={inputWrapper}>
              <FaUniversity
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Instansi / Sekolah / Kampus"
                value={form.instansi}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    instansi:
                      e.target.value,
                  })
                }
              />
            </div>

            {/* Kategori */}

            <select
              style={select}
              value={form.kategori}
              disabled={!isLogin}
              onChange={(e) =>
                setForm({
                  ...form,
                  kategori:
                    e.target.value,
                })
              }
            >
              <option value="">
                Pilih Kategori
              </option>

              <option>
                Teknologi
              </option>

              <option>
                Pendidikan
              </option>

              <option>
                Kesehatan
              </option>

              <option>
                Lingkungan
              </option>

              <option>
                Pelayanan Publik
              </option>
            </select>

            {/* Daerah */}

            <div style={inputWrapper}>
              <FaMapMarkerAlt
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Asal Daerah"
                value={form.daerah}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    daerah:
                      e.target.value,
                  })
                }
              />
            </div>

            {/* Telepon */}

            <div style={inputWrapper}>
              <FaPhone
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Nomor Telepon"
                value={form.telepon}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    telepon:
                      e.target.value,
                  })
                }
              />
            </div>
          </div>

          {/* Deskripsi */}

          <textarea
            style={textarea}
            placeholder="Deskripsi inovasi..."
            value={form.deskripsi}
            disabled={!isLogin}
            onChange={(e) =>
              setForm({
                ...form,
                deskripsi:
                  e.target.value,
              })
            }
          />

          <button
            style={submitBtn}
            onClick={handleSubmit}
            disabled={!isLogin}
          >
            {form.id
              ? "Update Data"
              : "Daftar Sekarang"}
          </button>
        </div>

        {/* ================= LIST ================= */}

        <div style={listSection}>
          <h2
            style={{
              marginBottom: "20px",
            }}
          >
            📋 Data Pendaftaran
          </h2>

          {data.length === 0 ? (
            <div style={emptyBox}>
              Belum ada pendaftar
            </div>
          ) : (
            <div style={listGrid}>
              {data.map((item) => (
                <div
                  key={item.id}
                  style={listCard}
                >
                  <div>
                    <h3
                      style={{
                        marginBottom:
                          "12px",
                      }}
                    >
                      {
                        item.namaInovasi
                      }
                    </h3>

                    <p style={listText}>
                      👤{" "}
                      {item.peserta}
                    </p>

                    <p style={listText}>
                      🏫{" "}
                      {item.instansi}
                    </p>

                    <p style={listText}>
                      📂{" "}
                      {item.kategori}
                    </p>

                    <p style={listText}>
                      📍{" "}
                      {item.daerah}
                    </p>

                    <p style={listText}>
                      📞{" "}
                      {item.telepon}
                    </p>

                    <p style={descText}>
                      {
                        item.deskripsi
                      }
                    </p>

                    <div
                      style={badgeWrapper}
                    >
                      <span
                        style={statusBadge}
                      >
                        {
                          item.status
                        }
                      </span>

                      <span
                        style={nilaiBadge}
                      >
                        Nilai :{" "}
                        {item.nilai}
                      </span>
                    </div>
                  </div>

                  <div
                    style={btnGroup}
                  >
                    <button
                      style={editBtn}
                      onClick={() =>
                        handleEdit(
                          item
                        )
                      }
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      style={deleteBtn}
                      onClick={() =>
                        handleDelete(
                          item.id
                        )
                      }
                    >
                      <FaTrash />
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  background: "#f3f4f6",
  minHeight: "100vh",
  padding: "25px",
};

const container = {
  maxWidth: "1200px",
  margin: "0 auto",
};

const headerCard = {
  background:
    "linear-gradient(135deg,#163B65,#E2AA2F)",
  borderRadius: "24px",
  padding: "30px",
  color: "white",
  display: "flex",
  justifyContent:
    "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "20px",
  marginBottom: "25px",
};

const title = {
  fontSize: "36px",
  marginBottom: "8px",
};

const subtitle = {
  opacity: 0.9,
  fontSize: "15px",
};

const headerInfo = {
  background:
    "rgba(255,255,255,0.2)",
  padding: "20px",
  borderRadius: "20px",
  textAlign: "center",
  minWidth: "150px",
};

const alertBox = {
  background: "#fee2e2",
  color: "#991b1b",
  padding: "15px",
  borderRadius: "14px",
  marginBottom: "20px",
  fontWeight: "600",
};

const formCard = {
  background: "white",
  borderRadius: "22px",
  padding: "25px",
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
  marginBottom: "30px",
};

const formGrid = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(250px,1fr))",
  gap: "18px",
};

const inputWrapper = {
  display: "flex",
  alignItems: "center",
  background: "#f9fafb",
  border:
    "1px solid #d1d5db",
  borderRadius: "14px",
  padding: "0 14px",
};

const inputIcon = {
  color: "#6b7280",
  fontSize: "16px",
};

const input = {
  width: "100%",
  padding: "15px",
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: "14px",
};

const select = {
  padding: "15px",
  borderRadius: "14px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  outline: "none",
  background: "#f9fafb",
};

const textarea = {
  width: "100%",
  marginTop: "20px",
  minHeight: "120px",
  padding: "15px",
  borderRadius: "14px",
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: "14px",
  resize: "none",
};

const submitBtn = {
  marginTop: "20px",
  padding: "14px 24px",
  border: "none",
  borderRadius: "14px",
  background: "#1e3a8a",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "15px",
};

const listSection = {
  marginTop: "20px",
};

const listGrid = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(320px,1fr))",
  gap: "20px",
};

const listCard = {
  background: "white",
  borderRadius: "20px",
  padding: "22px",
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  justifyContent:
    "space-between",
  gap: "18px",
};

const listText = {
  marginBottom: "8px",
  color: "#4b5563",
  fontSize: "14px",
};

const descText = {
  marginTop: "12px",
  color: "#374151",
  fontSize: "14px",
  lineHeight: "22px",
};

const badgeWrapper = {
  display: "flex",
  gap: "10px",
  marginTop: "14px",
  flexWrap: "wrap",
};

const statusBadge = {
  padding: "7px 14px",
  borderRadius: "999px",
  background: "#dbeafe",
  color: "#1e40af",
  fontSize: "13px",
  fontWeight: "600",
};

const nilaiBadge = {
  padding: "7px 14px",
  borderRadius: "999px",
  background: "#fef3c7",
  color: "#92400e",
  fontSize: "13px",
  fontWeight: "600",
};

const btnGroup = {
  display: "flex",
  gap: "10px",
};

const editBtn = {
  flex: 1,
  padding: "10px",
  border: "none",
  borderRadius: "12px",
  background: "#f59e0b",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
};

const deleteBtn = {
  flex: 1,
  padding: "10px",
  border: "none",
  borderRadius: "12px",
  background: "#dc2626",
  color: "white",
  fontWeight: "600",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "8px",
};

const emptyBox = {
  background: "white",
  padding: "40px",
  borderRadius: "20px",
  textAlign: "center",
  color: "#6b7280",
  boxShadow:
    "0 4px 12px rgba(0,0,0,0.08)",
};

export default DaftarLomba;