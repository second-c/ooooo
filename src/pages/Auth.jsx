import { useState } from 'react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Auth = ({ onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
   const [isLoading, setIsLoading] = useState(false);

  const signIn = async () => {
    setErrorMessage('');
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      console.log("Login realizado com sucesso!");
    } catch (err) {
      // Agora, a lógica é mais simples, pois o erro é genérico por segurança.
      setErrorMessage('Verifique seu e-mail e senha.');
      console.error("Código de erro do Firebase:", err.code);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center  p-6 bg-white shadow-md rounded-lg max-w-sm mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <span className="block sm:inline">{errorMessage}</span>
        </div>
      )}
      <input
        placeholder="E-mail..."
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
        type="email"
      />
      <input
        placeholder="Senha..."
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
      />
      <div className="flex flex-col w-full">
        <button
          onClick={signIn}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors mb-2"
          disabled={isLoading}
        >
          {isLoading ? 'Entrando...' : 'Entrar'}
        </button>
        <p className="text-center text-sm text-gray-600">
          Não tem uma conta? <button onClick={onToggle} className="text-blue-500 hover:underline">Cadastre-se</button>
        </p>
      </div>
    </div>
  );
};

export default Auth;