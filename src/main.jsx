import ReactDOM from 'react-dom/client' 
import App from './App.jsx' 
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/Authcontext.jsx' 
import PrivateRoute from './components/privateroute.jsx'
import Login from './pages/login.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        {/* Ruta pública */}
        <Route path="/login" element={<Login />} />

        {/* Ruta protegida */}
        <Route 
          path="/*" 
          element={
            <PrivateRoute>
              <App />
            </PrivateRoute>
          } 
        />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
)
