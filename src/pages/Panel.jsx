// src/pages/Panel.jsx
import { useNavigate } from "react-router-dom";
import PanelControl from "./AdminPanel"; // Ajusta ruta si es necesario
import React, { useState, useRef, useEffect } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebaseConfig"; // Ajusta esta ruta según tu estructura

export default function Panel() {
  const navigate = useNavigate();

  const [showChangePassword, setShowChangePassword] = useState(false);
  const [claveActual, setClaveActual] = useState("");
  const [claveNueva, setClaveNueva] = useState("");
  const [claveNuevaConf, setClaveNuevaConf] = useState("");
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  // Ref para el contenedor del botón y el form para posicionar el form abajo del botón
  const containerRef = useRef(null);

  const logout = () => {
    localStorage.removeItem("logueado");
    navigate("/login");
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (!claveActual || !claveNueva || !claveNuevaConf) {
      setError("Completa todos los campos");
      return;
    }

    if (claveNueva !== claveNuevaConf) {
      setError("La nueva contraseña no coincide");
      return;
    }

    try {
      const adminDocRef = doc(db, "admins", "admin");
      const adminDocSnap = await getDoc(adminDocRef);

      if (!adminDocSnap.exists()) {
        setError("No se encontró el usuario administrador");
        return;
      }

      const adminData = adminDocSnap.data();

      if (claveActual !== adminData.clave) {
        setError("La contraseña actual es incorrecta");
        return;
      }

      await updateDoc(adminDocRef, { clave: claveNueva });

      setExito("Contraseña actualizada correctamente");
      setClaveActual("");
      setClaveNueva("");
      setClaveNuevaConf("");

      setTimeout(() => {
        setShowChangePassword(false);
        setExito("");
      }, 2000);
    } catch (error) {
      console.error(error);
      setError("Error al actualizar la contraseña");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Header del panel: título + botones */}
      <div className="flex items-center justify-between p-6 bg-gray-900 relative" ref={containerRef}>
        <h1 className="text-2xl font-bold text-red-600">Panel de Administración</h1>

        <div className="flex items-center gap-4 relative">
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded"
          >
            Ir a la página web
          </button>

          <div className="relative">
            <button
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 py-2 px-4 rounded"
            >
              Cambiar Contraseña
            </button>

            {showChangePassword && (
              <div
                className="absolute top-full mt-2 right-0 z-50 w-80 bg-gray-900 p-6 rounded-lg shadow-lg"
                style={{ minWidth: "320px" }}
              >
                <form onSubmit={handleChangePassword}>
                  <h2 className="text-xl font-bold mb-4 text-yellow-500 text-center">
                    Cambiar Contraseña
                  </h2>

                  {error && <p className="text-red-500 mb-3">{error}</p>}
                  {exito && <p className="text-green-500 mb-3">{exito}</p>}

                  <input
                    type="password"
                    placeholder="Contraseña actual"
                    value={claveActual}
                    onChange={(e) => setClaveActual(e.target.value)}
                    className="w-full p-3 mb-4 rounded bg-black border border-gray-500 text-white"
                    autoComplete="current-password"
                  />
                  <input
                    type="password"
                    placeholder="Nueva contraseña"
                    value={claveNueva}
                    onChange={(e) => setClaveNueva(e.target.value)}
                    className="w-full p-3 mb-4 rounded bg-black border border-gray-500 text-white"
                    autoComplete="new-password"
                  />
                  <input
                    type="password"
                    placeholder="Confirmar nueva contraseña"
                    value={claveNuevaConf}
                    onChange={(e) => setClaveNuevaConf(e.target.value)}
                    className="w-full p-3 mb-6 rounded bg-black border border-gray-500 text-white"
                    autoComplete="new-password"
                  />

                  <button
                    type="submit"
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 p-3 rounded font-bold"
                  >
                    Cambiar Contraseña
                  </button>
                </form>
              </div>
            )}
          </div>

          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Aquí va tu PanelControl */}
      <div className="p-6">
        <PanelControl />
      </div>
    </div>
  );
}