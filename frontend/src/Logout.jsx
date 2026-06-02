import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

  const navigate =
    useNavigate();

  useEffect(() => {

    // hapus token
    sessionStorage.removeItem(
      "token"
    );

    sessionStorage.removeItem(
      "username"
    );

    // kembali login
    navigate("/login");

    // refresh navbar
    window.location.reload();

  }, [navigate]);

  return (
    <h2
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      Logout...
    </h2>
  );
}

export default Logout;