import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";

// Importando as páginas
import Auth from "./pages/Auth";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";

// Importando o componente de proteção
import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    // O AuthProvider deve envolver o BrowserRouter
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* --- ROTAS PÚBLICAS --- */}
          <Route path="/auth" element={<Auth/>} />
          <Route path="/signup" element={<SignUp/>} />

          {/* --- ROTAS PRIVADAS --- */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard/>
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;