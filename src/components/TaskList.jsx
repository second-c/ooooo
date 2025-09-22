const getPriorityColor = (priority) => {
  switch (priority) {
    case 'Alta':
      return 'bg-red-400';
    case 'Média':
      return 'bg-yellow-400';
    case 'Baixa':
      return 'bg-green-400';
    default:
      return 'bg-gray-400';
  }
};

const consolidateTasks = (tasks) => {
  const consolidated = {};
  
  tasks.forEach(task => {
    if (consolidated[task.subject]) {
      consolidated[task.subject].hours += task.hours;
    } else {
      consolidated[task.subject] = { ...task };
    }
  });

  return Object.values(consolidated);
};

const TaskList = ({ subjects, onDelete, onEdit }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">Matérias Adicionadas</h2>
      {subjects.length === 0 ? (
        <p className="text-center text-gray-500">Nenhuma matéria adicionada ainda.</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {subjects.map((subject) => (
            <li key={subject.id} className="py-4 flex justify-between items-center">
              <div>
                <p className="text-lg font-semibold text-gray-800">{subject.subject}</p>
                <p className="text-sm text-gray-500">Prioridade: {subject.priority}</p>
              </div>
              
              <div className="flex space-x-2">
                {/* O QUE MUDOU: Botão de Edição */}
                <button
                  onClick={() => onEdit(subject)}
                  className="text-blue-500 hover:text-blue-700 transition duration-150 ease-in-out"
                  aria-label="Editar matéria"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                
                <button
                  onClick={() => onDelete(subject.id)}
                  className="text-red-500 hover:text-red-700 transition duration-150 ease-in-out"
                  aria-label="Deletar matéria"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;