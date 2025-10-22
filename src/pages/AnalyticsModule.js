// Условные веса для примера
const WEIGHTS = {
  manager_assessment: 0.6,
  self_assessment: 0.1,
  peer_assessment: 0.3,
  potential: 0.5, // Вес для отдельного рейтинга потенциала
};

// Условные баллы за ответы
const SCORES = {
  "полностью согласен": 5,
  "согласен": 4,
  "частично согласен": 3,
  "не согласен": 2,
  "категорически не согласен": 1,
};

// Триггерные слова для рекомендаций
const TRIGGERS = {
    development: ["сроки", "качество", "коммуникация", "инициатива"],
    strength: ["отлично", "превосходно", "вовремя", "лидер"],
};

// Функция расчета итоговой оценки
export const calculateResults = (assessments) => {
    // assessments - это объект с ответами от всех сторон
    
    // Примерная логика. В реальности будет сложнее.
    const managerScore = (assessments.manager.q1 + assessments.manager.q2) / 2;
    const selfScore = (assessments.self.q1 + assessments.self.q2) / 2;
    const peerScore = assessments.peers.reduce((acc, peer) => acc + (peer.q1 + peer.q2) / 2, 0) / assessments.peers.length;
    
    const finalPerformanceScore = 
        managerScore * WEIGHTS.manager_assessment +
        selfScore * WEIGHTS.self_assessment +
        peerScore * WEIGHTS.peer_assessment;
        
    let rating = "Требует развития";
    if (finalPerformanceScore > 3.5) rating = "Эффективный сотрудник";
    if (finalPerformanceScore > 4.5) rating = "Высокоэффективный сотрудник";
    
    // Генерация рекомендаций
    let recommendations = [];
    const allFeedback = assessments.manager.feedback + " " + assessments.self.feedback;
    TRIGGERS.development.forEach(word => {
        if (allFeedback.toLowerCase().includes(word)) {
            recommendations.push(`Рекомендуется обратить внимание на ${word}.`);
        }
    });

    return {
        score: finalPerformanceScore.toFixed(2),
        rating,
        recommendations,
    };
};