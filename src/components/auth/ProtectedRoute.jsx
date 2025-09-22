import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext"; // Importa o hook do nosso contexto

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth(); // Pega o usuário atual do contexto

  // Se não houver um usuário logado, redireciona para a página de login
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Se houver um usuário, permite o acesso à página (renderiza os filhos)
  return children;
}

export default ProtectedRoute;