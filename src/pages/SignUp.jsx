import { useState } from 'react';
import { auth } from '../services/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

const SignUp = ({ onToggle, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // Novo estado para a mensagem de erro
  const [isLoading, setIsLoading] = useState(false);

  const signUp = async () => {
    setErrorMessage(''); // Limpa a mensagem de erro anterior
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await updateProfile(userCredential.user, { displayName: name });
      
      await userCredential.user.reload(); onSuccess();

      console.log("Usuário cadastrado com sucesso!");
      onToggle(); 
    } catch (err) {
      console.error(err);
      switch (err.code) {
        case 'auth/email-already-in-use':
          setErrorMessage('Este e-mail já está em uso.');
          break;
        case 'auth/invalid-email':
          setErrorMessage('O endereço de e-mail não é válido.');
          break;
        case 'auth/weak-password':
          setErrorMessage('A senha deve ter pelo menos 6 caracteres.');
          break;
        default:
          setErrorMessage('Ocorreu um erro. Tente novamente.');
      }
    } finally {
      setIsLoading(false); // Desativa o carregamento no final
    }
    };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white shadow-md rounded-lg max-w-sm mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Cadastro</h2>
      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
          <span className="block sm:inline">{errorMessage}</span>
        </div>
      )}
      <input
        placeholder="Nome completo..."
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 mb-4 border rounded"
        type="text"
      />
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
          onClick={signUp}
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors mb-2"
          disabled={isLoading} // Desabilita o botão
        >
          {isLoading ? 'Cadastrando...' : 'Cadastrar'}
        </button>
        <p className="text-center text-sm text-gray-600">
          Já tem uma conta? <button onClick={onToggle} className="text-blue-500 hover:underline">Faça login</button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;