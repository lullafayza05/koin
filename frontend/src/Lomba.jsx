import { useState, useEffect } from "react";

function Lomba() {
  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    id: null,
    nama: "",
    peserta: "",
    nilai: "",
  });

  const [search, setSearch] = useState("");

  // ================= LOAD DATA =================
  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/inovasi/")
    .then((res) => res.json())
    .then((data) => {
      setDataInovasi(data);
    })
    .catch((err) => {
      console.error(err);
    });
}, []);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/lomba/")
      .then((res) => res.json())
      .then((result) => {
        setData(result);
      })
      .catch((err) => console.error(err));
  }, []);

  // ================= SEARCH =================
  const filteredData = data.filter((item) =>
    Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // ================= RANKING =================
  const rankedData = [...filteredData]
    .sort((a, b) => b.nilai - a.nilai)
    .map((item, index) => ({
      ...item,
      ranking: index + 1,
    }));

  // ================= SUBMIT =================
  const handleSubmit = async () => {
    if (!form.nama || !form.peserta || !form.nilai) {
      alert("Semua field wajib diisi!");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/lomba/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            nama: form.nama,
            peserta: form.peserta,
            nilai: Number(form.nilai),
          }),
        }
      );

      const newData = await response.json();

      setData([...data, newData]);

      setForm({
        id: null,
        nama: "",
        peserta: "",
        nilai: "",
      });
    } catch (error) {
      console.error(error);
    }
  };
  
  // ================= EDIT =================
  const handleEdit = (item) => {
    setForm(item);
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus data?"
    );

    if (confirmDelete) {
      setData(data.filter((d) => d.id !== id));
    }
  };

  // ================= DOWNLOAD CSV =================
  const handleDownload = () => {
    const csv = [
      ["Ranking", "Nama Inovasi", "Peserta", "Nilai"],
      ...rankedData.map((d) => [
        d.ranking,
        d.nama,
        d.peserta,
        d.nilai,
      ]),
    ]
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "lomba_inovasi.csv";
    a.click();
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f4f7fb",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "linear-gradient(135deg,#2563eb,#1e40af)",
          padding: "25px",
          borderRadius: "20px",
          color: "white",
          marginBottom: "25px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ margin: 0 }}>🏆 Lomba Inovasi</h1>
        <p style={{ marginTop: "8px", opacity: 0.9 }}>
          Kelola data peserta lomba inovasi dengan mudah
        </p>
      </div>

      {/* FORM */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "25px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h3 style={{ marginBottom: "20px" }}>
          {form.id ? "✏️ Edit Data" : "➕ Tambah Data"}
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Nama Inovasi"
            value={form.nama}
            onChange={(e) =>
              setForm({ ...form, nama: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Nama Peserta"
            value={form.peserta}
            onChange={(e) =>
              setForm({ ...form, peserta: e.target.value })
            }
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="Nilai"
            value={form.nilai}
            onChange={(e) =>
              setForm({ ...form, nilai: e.target.value })
            }
            style={inputStyle}
          />
        </div>

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "20px",
            padding: "12px 24px",
            border: "none",
            borderRadius: "12px",
            background: form.id ? "#f59e0b" : "#2563eb",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          {form.id ? "Update Data" : "Tambah Data"}
        </button>
      </div>

      {/* SEARCH + DOWNLOAD */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Cari data..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            ...inputStyle,
            width: "320px",
          }}
        />

        <button
          onClick={handleDownload}
          style={{
            padding: "12px 22px",
            border: "none",
            borderRadius: "12px",
            background: "#16a34a",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ⬇ Download CSV
        </button>
      </div>

      {/* CARD INFO */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "20px",
          marginBottom: "25px",
        }}
      >
        <div style={cardStyle}>
          <h2>{data.length}</h2>
          <p>Total Peserta</p>
        </div>

        <div style={cardStyle}>
          <h2>
            {data.length > 0
              ? Math.max(...data.map((d) => d.nilai))
              : 0}
          </h2>
          <p>Nilai Tertinggi</p>
        </div>

        <div style={cardStyle}>
          <h2>
            {data.length > 0
              ? (
                  data.reduce((a, b) => a + b.nilai, 0) /
                  data.length
                ).toFixed(1)
              : 0}
          </h2>
          <p>Rata-rata Nilai</p>
        </div>
      </div>

      {/* TABLE */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background: "#2563eb",
                color: "white",
              }}
            >
              <th style={thStyle}>Ranking</th>
              <th style={thStyle}>Nama Inovasi</th>
              <th style={thStyle}>Peserta</th>
              <th style={thStyle}>Nilai</th>
              <th style={thStyle}>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {rankedData.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                  }}
                >
                  Data kosong
                </td>
              </tr>
            ) : (
              rankedData.map((item) => (
                <tr
                  key={item.id}
                  style={{
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <td style={tdStyle}>
                    <span
                      style={{
                        background:
                          item.ranking === 1
                            ? "#facc15"
                            : item.ranking === 2
                            ? "#d1d5db"
                            : item.ranking === 3
                            ? "#fb923c"
                            : "#e5e7eb",
                        padding: "8px 14px",
                        borderRadius: "20px",
                        fontWeight: "bold",
                      }}
                    >
                      #{item.ranking}
                    </span>
                  </td>

                  <td style={tdStyle}>{item.nama}</td>

                  <td style={tdStyle}>{item.peserta}</td>

                  <td style={tdStyle}>
                    <strong>{item.nilai}</strong>
                  </td>

                  <td style={tdStyle}>
                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        justifyContent: "center",
                      }}
                    >
                      <button
                        onClick={() => handleEdit(item)}
                        style={editBtn}
                      >
                        ✏ Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(item.id)
                        }
                        style={deleteBtn}
                      >
                        🗑 Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ================= STYLE =================

const inputStyle = {
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #d1d5db",
  fontSize: "14px",
  outline: "none",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "18px",
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const thStyle = {
  padding: "16px",
  textAlign: "center",
};

const tdStyle = {
  padding: "16px",
  textAlign: "center",
};

const editBtn = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "10px",
  background: "#f59e0b",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

const deleteBtn = {
  padding: "8px 14px",
  border: "none",
  borderRadius: "10px",
  background: "#dc2626",
  color: "white",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Lomba;