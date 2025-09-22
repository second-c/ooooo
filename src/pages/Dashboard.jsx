import { useState } from "react";
import { useAuth } from '../contexts/AuthContext';
import { useSubjects } from "../hooks/useSubjects"; // <- Nosso novo hook
import { generateSchedule } from "../utils/scheduleGenerator"; // <- Nosso algoritmo

// REMOVEMOS AS IMPORTAÇÕES DO FIREBASE DAQUI

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import WeeklySchedule from "../components/WeeklySchedule";

export default function DashboardPage() { // Renomeado para DashboardPage para clareza
  // ✅ 1. PEGANDO TUDO O QUE PRECISAMOS DO HOOK
  const { subjects, loading, addSubject, updateSubject, deleteSubject } = useSubjects();
  
  const { currentUser, logout } = useAuth();
  
  // O estado que pertence APENAS ao Dashboard (estado da UI)
  const [schedule, setSchedule] = useState([]);
  const [editingSubject, setEditingSubject] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [dailyHours, setDailyHours] = useState({
    Segunda: 0, Terça: 0, Quarta: 0, Quinta: 0, Sexta: 0, Sábado: 0, Domingo: 0,
  });

  // ✅ 2. FUNÇÕES DE MANIPULAÇÃO SIMPLIFICADAS
  // Elas apenas "delegam" o trabalho para as funções do hook
  const handleAddOrUpdate = async (subjectData) => {
    const action = editingSubject 
      ? updateSubject(editingSubject.id, subjectData)
      : addSubject(subjectData);
    
    const message = editingSubject ? "Matéria atualizada!" : "Matéria adicionada!";
    
    await action;
    setSuccessMessage(message);
    setEditingSubject(null);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleDelete = async (id) => {
    await deleteSubject(id);
    setSuccessMessage("Matéria excluída!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };
  
  const handleGenerateSchedule = () => {
    try {
      const newSchedule = generateSchedule(subjects, dailyHours);
      setSchedule(newSchedule);
    } catch (error) {
      alert(error.message);
    }
  };
  
  // ✅ 3. USANDO O ESTADO DE 'loading' DO HOOK
  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><p>Carregando seu planner...</p></div>;
  }

  return (
    <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
      <div className="container mx-auto p-4 md:p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">Planner de Estudos Inteligente</h1>
          <p className="text-lg text-gray-600 mt-2">
            Bem-vindo(a), {currentUser?.displayName || currentUser?.email}!
            <button onClick={logout} className="ml-4 text-sm font-semibold text-indigo-600 hover:underline">Sair</button>
          </p>
        </div>

        {successMessage && (
          <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-md shadow-sm mb-8 max-w-2xl mx-auto">
            <p>{successMessage}</p>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 lg:w-2/5 space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Adicionar/Editar Matéria</h2>
              {/* ✅ 4. PASSANDO AS FUNÇÕES CORRETAS PARA OS COMPONENTES FILHOS */}
              <TaskForm onAddSubject={handleAddOrUpdate} editingSubject={editingSubject} />
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-4">Matérias Adicionadas</h2>
              <TaskList subjects={subjects} onDelete={handleDelete} onEdit={setEditingSubject} />
            </div>
            {subjects.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4 text-center">Horas Disponíveis</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                  {Object.keys(dailyHours).map((day) => (
                    <div key={day} className="flex flex-col items-center">
                      <label className="text-sm font-bold mb-1">{day}</label>
                      <input
                        type="number"
                        value={dailyHours[day]}
                        onChange={(e) => setDailyHours({ ...dailyHours, [day]: parseInt(e.target.value) || 0 })}
                        className="shadow-sm border rounded w-16 text-center py-1 px-2"
                        min="0"
                      />
                    </div>
                  ))}
                </div>
                <button onClick={handleGenerateSchedule} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200">
                  Gerar Cronograma
                </button>
              </div>
            )}
          </div>
          <div className="md:w-2/3 lg:w-3/5">
            <div className="bg-white p-6 rounded-lg shadow-md min-h-full">
              <WeeklySchedule schedule={schedule} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}