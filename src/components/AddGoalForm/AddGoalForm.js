import React, { useState } from 'react';
import './AddGoalForm.css';

const AddGoalForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      onAdd({ title: title.trim(), description: description.trim() });
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form className="add-goal-form" onSubmit={handleSubmit}>
      <h3>➕ Добавить новую цель</h3>
      <div className="form-group">
        <label htmlFor="title">Название цели:</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Введите название цели..."
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Описание:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Опишите детали цели..."
          rows="3"
          required
        />
      </div>
      <button type="submit">Добавить цель</button>
    </form>
  );
};

export default AddGoalForm;

