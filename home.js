import React, { useState } from 'react';
import GoalItem from '../../components/GoalItem/GoalItem';
import AddGoalForm from '../../components/AddGoalForm/AddGoalForm';
import './Home.css';

// Имитация данных
const initialGoals = [
  { id: 1, title: 'Запуск MVP', description: 'Первая версия продукта с минимальным функционалом.', status: 'В работе' },
  { id: 2, title: 'Увеличить трафик', description: 'Достичь 1000 уникальных посетителей в месяц.', status: 'План' },
  { id: 3, title: 'Рефакторинг кода', description: 'Оптимизировать код для улучшения производительности.', status: 'Выполнено' },
];

const Home = () => {
  const [goals, setGoals] = useState(initialGoals);
  
  const addGoal = (newGoal) => {
    // Логика добавления цели, например:
    setGoals([...goals, { ...newGoal, id: Date.now(), status: 'План' }]);
  };

  return (
    <section className="home-page">
      <h2>🚀 Цели и Задачи Компании</h2>
      
      <AddGoalForm onAdd={addGoal} />
      
      <div className="goals-list">
        {goals.map(goal => (
          <GoalItem key={goal.id} goal={goal} />
        ))}
      </div>
    </section>
  );
};

export default Home;