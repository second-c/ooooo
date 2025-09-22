import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../services/firebase"; // Importe sua configuração do firebase

// Cria o Contexto
const AuthContext = createContext();

// Cria um hook customizado para facilitar o uso do contexto
export function useAuth() {
  return useContext(AuthContext);
}

// Cria o Provedor (o componente que vai "abraçar" a aplicação)
export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // Estado para saber se a autenticação já foi verificada

  // Função de logout
  const logout = () => {
    return signOut(auth);
  };

  // Efeito que executa apenas uma vez para verificar o status do usuário
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false); // Marca que a verificação inicial terminou
    });

    return unsubscribe; // Limpa o efeito quando o componente desmonta
  }, []);

  // Valor que será compartilhado com todos os componentes filhos
  const value = {
    currentUser,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Só renderiza a aplicação depois que a verificação inicial terminar */}
      {!loading && children}
    </AuthContext.Provider>
  );
}