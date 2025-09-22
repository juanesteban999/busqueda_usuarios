import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

// Crear el contexto
const AuthContext = createContext();

// Proveedor del contexto
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Función de login
  const login = (username, password) => {
    if (username === "admin" && password === "admin") {
      setUser({ username });
      navigate("/usuarios"); 
    } else {
      alert("Invalid credentials");
    }
  };

  // Función de logout
  const logout = () => {
    setUser(null);
    navigate("/login");
  };

  // Valor que proveerá el contexto
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para acceder fácilmente al contexto
export function useAuth() {
  return useContext(AuthContext);
}
