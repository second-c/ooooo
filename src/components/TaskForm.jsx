import React, { useState, useEffect } from 'react';

const TaskForm = ({ onAddSubject, editingSubject }) => {
  // Estado para o nome da matéria
  const [subject, setSubject] = useState('');
  // Novo estado para a prioridade
  const [priority, setPriority] = useState('Média');

  useEffect(() => {
    if (editingSubject) {
      setSubject(editingSubject.subject);
      setPriority(editingSubject.priority);
    } else {
      setSubject('');
      setPriority('Média');
    }
  }, [editingSubject]);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject) return;

    if (editingSubject) {
      onAddSubject({ ...editingSubject, subject, priority }); // Passa o objeto completo
    } else {
      onAddSubject({ subject, priority });
    }
    
    // Chama a função passada pelo componente pai com a matéria e a prioridade
    onAddSubject({ subject, priority });
    
    // Limpar o formulário
    setSubject('');
    setPriority('Média');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md max-w-sm mx-auto mt-3">
      <h2 className="text-2xl font-bold mb-4 text-center">{editingSubject ? 'Editar Matéria' : 'Adicionar Matéria'}</h2>
      <div className="mb-4">
        <label htmlFor="subject" className="block text-gray-700 text-sm font-bold mb-2">
          Matéria
        </label>
        <input
          type="text"
          id="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          placeholder="Ex: Matemática, História, etc."
        />
      </div>

      <div className="mb-6">
        <label htmlFor="priority" className="block text-gray-700 text-sm font-bold mb-2">
          Prioridade
        </label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
        >
          <option value="Alta">Alta</option>
          <option value="Média">Média</option>
          <option value="Baixa">Baixa</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors duration-300 focus:outline-none focus:shadow-outline"
        >
          {editingSubject ? 'Salvar Edição' : 'Adicionar'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;