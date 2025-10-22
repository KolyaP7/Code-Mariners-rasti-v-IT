import React from 'react';
import './GoalItem.css';

const GoalItem = ({ goal }) => {
  return (
    <div className="goal-item">
      <h3>{goal.title}</h3>
      <p>{goal.description}</p>
      <div className={`status status-${goal.status.toLowerCase()}`}>
        Статус: **{goal.status}**
      </div>
      {/* Здесь можно отобразить список задач TaskItem, связанных с этой целью */}
    </div>
  );
};

export default GoalItem;