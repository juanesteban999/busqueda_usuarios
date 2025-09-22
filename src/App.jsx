import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchInput from "./components/SearchInput";
import Card from "./components/Card";
import { useAuth } from "./context/Authcontext";

export default function App() {
  const { logout } = useAuth();

  const [usuarios, setUsuarios] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

  const API_URL = "http://localhost:8000";

  const obtenerUsuarios = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/usuarios`);
      setUsuarios(response.data);
      setFiltrados(response.data);
    } catch (error) {
      console.log("Error al obtener los usuarios", error);
      setError("Error al obtener los usuarios");
      toast.error("Error al obtener los usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const filtrarUsuarios = useCallback(
    (query) => {
      setLoading(true);
      const q = query.trim().toLowerCase();
      setTimeout(() => {
        const resultados = usuarios.filter((u) =>
          [u.nombre, u.apellidos, u.perfil, u.intereses, u.correo].some((campo) =>
            String(campo).toLowerCase().includes(q)
          )
        );
        setFiltrados(resultados);
        setLoading(false);
      }, 800);
    },
    [usuarios]
  );

  const cerrarDetalle = () => setUsuarioSeleccionado(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-purple-900 to-indigo-950 text-white p-8 space-y-6 relative overflow-hidden">
      {/* Estrellas de fondo */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse"></div>

      {/* Botón logout */}
      <button
        onClick={logout}
        className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-purple-600 hover:to-pink-500 transition px-4 py-2 rounded-xl shadow-lg text-white font-semibold z-10 relative"
      >
        ✨ 🚪 Logout
      </button>

      {/* Título */}
      <h1 className="text-4xl font-extrabold text-center z-10 relative drop-shadow-lg">
        🔮 Buscador de Usuarios 🌙
      </h1>

      {/* Input de búsqueda */}
      <div className="z-10 relative">
        <SearchInput onSearch={filtrarUsuarios} loading={loading} />
      </div>

      {/* Spinner */}
      {loading && (
        <div className="flex justify-center items-center py-12 z-10 relative">
          <div className="w-12 h-12 border-4 border-pink-400 border-dashed rounded-full animate-spin"></div>
        </div>
      )}

      {error && <p className="text-center text-red-400">{error}</p>}

      {/* Overlay con detalle */}
      {usuarioSeleccionado && !loading && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-40"
          onClick={cerrarDetalle}
        >
          <div
            className="bg-gradient-to-b from-purple-900 to-indigo-950 p-6 rounded-2xl shadow-2xl text-center relative max-w-lg w-full mx-4 border border-pink-400/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-pink-400 hover:text-pink-300 text-lg font-bold"
              onClick={cerrarDetalle}
            >
              ✖
            </button>
            <img
              src={usuarioSeleccionado.foto}
              alt={`${usuarioSeleccionado.nombre} ${usuarioSeleccionado.apellidos}`}
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4 border-4 border-pink-300 shadow-lg"
            />
            <h2 className="text-2xl font-bold text-pink-300">
              {usuarioSeleccionado.nombre} {usuarioSeleccionado.apellidos}
            </h2>
            <p className="text-lg text-purple-200">{usuarioSeleccionado.perfil}</p>
            <p className="text-sm text-pink-200 italic">{usuarioSeleccionado.intereses}</p>
            <p className="text-sm text-blue-300 mt-2">{usuarioSeleccionado.correo}</p>
          </div>
        </div>
      )}

      {/* Lista de usuarios */}
      {!usuarioSeleccionado && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 z-10 relative">
          {filtrados.map((usuario) => (
            <Card
              key={usuario.id}
              usuario={usuario}
              onSelect={setUsuarioSeleccionado}
            />
          ))}
        </div>
      )}

      <ToastContainer />
    </div>
  );
}
