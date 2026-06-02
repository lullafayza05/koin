import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

/* FIX ICON (WAJIB di Vite/React) */
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function Peta() {
  return (
    <div style={{ padding: "30px", background: "#f3f4f6", minHeight: "100vh" }}>
      
      <h1>🗺️ Peta Klaten</h1>

      <div
        style={{
          background: "white",
          padding: "15px",
          borderRadius: "20px",
          height: "650px",   // 🔥 INI PENTING
        }}
      >
        <MapContainer
          center={[-7.7056, 110.606]}
          zoom={11}
          style={{
            height: "100%",   // 🔥 jangan lupa ini
            width: "100%",
            borderRadius: "15px",
          }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap"
          />

          {/* KLATEN */}
          <Marker position={[-7.7056, 110.606]}>
            <Popup>Klaten (Pusat)</Popup>
          </Marker>

          <Marker position={[-7.6746, 110.8398]}>
            <Popup>Ceper</Popup>
          </Marker>

          <Marker position={[-7.7428, 110.595]}>
            <Popup>Delanggu</Popup>
          </Marker>

          <Marker position={[-7.7219, 110.638]}>
            <Popup>Klaten Utara</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

export default Peta;