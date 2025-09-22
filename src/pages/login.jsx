import { useState } from "react"
import { useAuth } from "../context/Authcontext"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    const success = login(username, password)
    if (success) {
      navigate("/")
    } else {
      alert("Credenciales incorrectas")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-purple-900 via-indigo-900 to-black">
      {/* 🌙 Luna mágica */}
      <div className="absolute top-12 right-16 w-20 h-20 bg-yellow-200 rounded-full shadow-lg shadow-yellow-400/50 border-2 border-yellow-300"></div>

      {/* ✨ Estrellitas tiernas */}
      <div className="absolute top-24 left-20 text-yellow-200 animate-pulse">✦</div>
      <div className="absolute top-40 right-24 text-purple-300 animate-ping">✧</div>
      <div className="absolute bottom-32 left-1/3 text-pink-300 animate-bounce">✦</div>

      {/* 🎩 Sombrero de maga decorativo */}
      <div className="absolute top-6 left-10 text-purple-400 text-5xl rotate-[-20deg]">
        🎩
      </div>

      {/* 🔮 Card mágica */}
      <div className="bg-indigo-950 bg-opacity-80 backdrop-blur-lg shadow-2xl rounded-2xl w-96 p-8 border border-purple-600">
        <h2 className="text-2xl font-bold text-center text-purple-200 mb-6">
          🔮 Iniciar Sesión
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Correo"
            onChange={(e) => setUsername(e.target.value)}
            value={username}
            className="w-full px-4 py-2 bg-purple-950 border border-purple-600 text-purple-100 placeholder-purple-400 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Contraseña"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="w-full px-4 py-2 bg-purple-950 border border-purple-600 text-purple-100 placeholder-purple-400 rounded-lg focus:ring-2 focus:ring-pink-400 focus:outline-none"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 hover:from-purple-700 hover:via-pink-600 hover:to-indigo-700 text-white font-semibold py-2 rounded-lg shadow-lg transition duration-300"
          >
            ✨ Entrar ✨
          </button>
        </form>
        <p className="text-center text-purple-300 text-sm mt-4">
          ¿No tienes cuenta?{" "}
          <a href="#" className="text-pink-400 hover:underline">
            Regístrate
          </a>
        </p>
      </div>
    </div>
  )
}
