// Função auxiliar para as cores, pode ficar fora do componente
const getPriorityColor = (priority) => {
  switch (priority) {
    case 'Alta':
      return 'bg-red-100 text-red-800';
    case 'Média':
      return 'bg-yellow-100 text-yellow-800';
    case 'Baixa':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const WeeklySchedule = ({ schedule }) => {
  // 1. LIDANDO COM O ESTADO VAZIO
  if (!schedule || schedule.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-500">
        <h2 className="text-2xl font-bold mb-4 text-center">Calendário de Estudos Semanal</h2>
        <p className="py-10">Gere o cronograma para vê-lo aqui.</p>
      </div>
    );
  }

  // 2. DIVIDINDO OS DIAS PARA A QUEBRA DE LINHA
  const topRowDays = schedule.slice(0, 4);    // Domingo, Segunda, Terça, Quarta
  const bottomRowDays = schedule.slice(4); // Quinta, Sexta, Sábado

  // Componente interno para evitar repetição de código
  const DayCard = ({ dayData }) => { // <-- MUDANÇA AQUI
  // Agora usamos 'dayData' em vez de 'dayPlan'
  const hoursPlanned = dayData.tasks.reduce((sum, task) => sum + task.hours, 0);
  const dailyLimit = dayData.dailyLimit || 1;
  const progressPercentage = Math.min((hoursPlanned / dailyLimit) * 100, 100);

  return (
    <div className="bg-gray-50 p-3 rounded-lg border min-h-[180px]">
      <h3 className="font-bold text-center text-gray-700 mb-1">{dayData.day}</h3>
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-3">
        <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
      </div>
      
      {dayData.tasks.length > 0 ? (
        <ul className="space-y-2">
          {dayData.tasks.map((task, index) => (
            <li key={index} className={`p-2 rounded-md text-center ${getPriorityColor(task.priority)}`}>
              <p className="font-bold text-sm truncate">{task.subject}</p>
              <p className="text-xs font-medium">{task.hours}h</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-center text-gray-400 mt-4 pt-4">Livre</p>
      )}
    </div>
  );
};

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Calendário de Estudos Semanal</h2>
      
      {/* 3. RENDERIZANDO AS DUAS LINHAS SEPARADAMENTE */}
      <div className="space-y-4">
        {/* Linha de Cima */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topRowDays.map(day => <DayCard key={day.day} dayData={day} />)}
        </div>
        
        {/* Linha de Baixo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {bottomRowDays.map(day => <DayCard key={day.day} dayData={day} />)}
        </div>
      </div>
    </div>
  );
};

export default WeeklySchedule;