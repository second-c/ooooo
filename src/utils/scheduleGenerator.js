  export const generateSchedule = (subjects, dailyHours) => {

    if (subjects.length === 0) {
      alert("Adicione pelo menos uma matéria para gerar o cronograma!");
      return;
    }

    const priorityWeightMap = { Alta: 3, Média: 2, Baixa: 1 };
    const subjectsWithWeights = subjects.map((s) => ({
      ...s,
      weight: priorityWeightMap[s.priority] || 0,
    }));

    const totalAvailableHours = Object.values(dailyHours).reduce(
      (sum, h) => sum + h,
      0
    );
    const totalWeight = subjectsWithWeights.reduce((sum, s) => sum + s.weight, 0);

    if (totalAvailableHours === 0) {
      alert("Defina pelo menos 1 hora disponível para a semana.");
      return;
    }
    if (totalWeight === 0) {
      alert("Adicione matérias com uma prioridade válida.");
      return;
    }

    const subjectsToDistribute = subjectsWithWeights.map((s) => {
      const proportion = s.weight / totalWeight;
      const calculatedHours = Math.round(proportion * totalAvailableHours);
      return { ...s, hours: Math.max(calculatedHours, 0) };
    });

    const daysOfWeek = Object.keys(dailyHours);
    const weeklySchedule = daysOfWeek.map((day) => ({
      day,
      tasks: [],
      hoursAssigned: 0,
      dailyLimit: dailyHours[day],
    }));

    const sortedSubjects = subjectsToDistribute.sort(
      (a, b) => b.weight - a.weight
    );

    let currentDayIndex = 0;
    let totalStudyHours = subjectsToDistribute.reduce(
      (sum, s) => sum + s.hours,
      0
    );

    for (let i = 0; i < totalStudyHours; i++) {
      let assigned = false;

      for (let j = 0; j < daysOfWeek.length; j++) {
        const day = weeklySchedule[currentDayIndex];

        if (day.hoursAssigned < day.dailyLimit) {
          const nextSubject = sortedSubjects.find((s) => s.hours > 0);

          if (nextSubject) {
            day.tasks.push({
              subject: nextSubject.subject,
              hours: 1,
              priority: nextSubject.priority,
            });
            day.hoursAssigned++;
            nextSubject.hours--;
            assigned = true;
          }
        }

        currentDayIndex = (currentDayIndex + 1) % daysOfWeek.length;
        if (assigned) break;
      }
    }

    return weeklySchedule;
  };