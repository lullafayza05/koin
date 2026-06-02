import { useState, useEffect } from "react";
import {
  FaUserGraduate,
  FaUniversity,
  FaEnvelope,
  FaBriefcase,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function DaftarMagang() {
  const [form, setForm] = useState({
    id: null,
    nama: "",
    email: "",
    kampus: "",
    posisi: "",
  });

  const [data, setData] = useState([]);

  const MAX_KUOTA = 5;

  const isLogin = !!localStorage.getItem("token");

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem("magang")
      ) || [];

    setData(saved);
  }, []);

  const saveData = (newData) => {
    setData(newData);

    localStorage.setItem(
      "magang",
      JSON.stringify(newData)
    );
  };

  const handleSubmit = () => {
    if (!isLogin) {
      alert("Harus login dulu!");
      return;
    }

    if (
      !form.nama ||
      !form.email ||
      !form.kampus ||
      !form.posisi
    ) {
      alert("Isi semua data!");
      return;
    }

    if (form.id) {
      const updated = data.map((item) =>
        item.id === form.id
          ? form
          : item
      );

      saveData(updated);

      alert(
        "Data berhasil diupdate!"
      );
    } else {
      if (
        data.length >= MAX_KUOTA
      ) {
        alert("Kuota penuh!");
        return;
      }

      const newItem = {
        id: Date.now(),
        ...form,
        status: "Menunggu",
      };

      saveData([
        ...data,
        newItem,
      ]);

      alert("Berhasil daftar!");
    }

    setForm({
      id: null,
      nama: "",
      email: "",
      kampus: "",
      posisi: "",
    });
  };

  const handleEdit = (item) => {
    if (!isLogin) {
      alert("Login dulu!");
      return;
    }

    setForm(item);
  };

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
      saveData(
        data.filter(
          (item) =>
            item.id !== id
        )
      );
    }
  };

  const isPenuh =
    data.length >= MAX_KUOTA;

  return (
    <div style={page}>
      <div style={container}>
        {/* ================= HEADER ================= */}

        <div style={headerCard}>
          <div>
            <h1 style={title}>
              🎓 Pendaftaran Magang
            </h1>

            <p style={subtitle}>
              Sistem pendaftaran
              magang Kabupaten
              Klaten
            </p>
          </div>

          <div style={kuotaCard}>
            <h2>
              {data.length} /{" "}
              {MAX_KUOTA}
            </h2>

            <p>
              {isPenuh
                ? "Kuota Penuh"
                : "Kuota Tersedia"}
            </p>
          </div>
        </div>

        {/* ================= LOGIN ALERT ================= */}

        {!isLogin && (
          <div style={alertBox}>
            ⚠️ Login terlebih
            dahulu untuk daftar,
            edit, dan hapus data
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
              : "📄 Form Pendaftaran"}
          </h2>

          <div style={formGrid}>
            <div style={inputWrapper}>
              <FaUserGraduate
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Nama Lengkap"
                value={form.nama}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    nama:
                      e.target.value,
                  })
                }
              />
            </div>

            <div style={inputWrapper}>
              <FaEnvelope
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Email"
                value={form.email}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email:
                      e.target.value,
                  })
                }
              />
            </div>

            <div style={inputWrapper}>
              <FaUniversity
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Asal Kampus"
                value={form.kampus}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    kampus:
                      e.target.value,
                  })
                }
              />
            </div>

            <div style={inputWrapper}>
              <FaBriefcase
                style={inputIcon}
              />

              <input
                style={input}
                placeholder="Posisi Magang"
                value={form.posisi}
                disabled={!isLogin}
                onChange={(e) =>
                  setForm({
                    ...form,
                    posisi:
                      e.target.value,
                  })
                }
              />
            </div>
          </div>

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
            📋 Daftar Pendaftar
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
                          "10px",
                      }}
                    >
                      {item.nama}
                    </h3>

                    <p style={listText}>
                      📧{" "}
                      {item.email}
                    </p>

                    <p style={listText}>
                      🏫{" "}
                      {item.kampus}
                    </p>

                    <p style={listText}>
                      💼{" "}
                      {item.posisi}
                    </p>

                    <span
                      style={statusBadge}
                    >
                      {
                        item.status
                      }
                    </span>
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

const kuotaCard = {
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

const submitBtn = {
  marginTop: "25px",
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
    "repeat(auto-fit,minmax(280px,1fr))",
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

const statusBadge = {
  display: "inline-block",
  marginTop: "10px",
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

export default DaftarMagang;