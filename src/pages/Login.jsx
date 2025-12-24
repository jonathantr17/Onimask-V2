// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig"; // Ajusta según tu configuración

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Referencia al documento del admin en Firestore
      const adminRef = doc(db, "admins", "admin");
      const adminSnap = await getDoc(adminRef);

      if (!adminSnap.exists()) {
        setError("No se encontró el usuario admin en la base de datos.");
        return;
      }

      const adminData = adminSnap.data();

      if (usuario === adminData.usuario && clave === adminData.clave) {
        localStorage.setItem("logueado", "true");
        navigate("/panel");
      } else {
        setError("Usuario o contraseña incorrectos");
      }
    } catch (error) {
      console.error("Error al conectar con Firestore:", error);
      setError("Error al verificar usuario, intente más tarde");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black px-4">
      <form onSubmit={handleLogin} className="bg-gray-900 p-8 rounded-lg w-full max-w-md">
        <h2 className="text-white text-2xl mb-6 text-center">Iniciar sesión</h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black border border-gray-500 text-white"
          autoComplete="username"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black border border-gray-500 text-white"
          autoComplete="current-password"
          required
        />

        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white p-3 rounded"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}