import React, { useState } from 'react';

// Компонент для одной цели/задачи
const GoalInput = ({ id, goal, onChange }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange(id, { ...goal, [name]: value });
    };

    return (
        <div className="goal-input-card">
            <h4>Цель/Задача #{id + 1}</h4>
            <input
                type="text"
                name="title"
                placeholder="Название цели/задачи"
                value={goal.title}
                onChange={handleChange}
            />
            <textarea
                name="description"
                placeholder="Описание"
                value={goal.description}
                onChange={handleChange}
            ></textarea>
            <textarea
                name="expectedResult"
                placeholder="Ожидаемый результат и сроки"
                value={goal.expectedResult}
                onChange={handleChange}
            ></textarea>
            <input
                type="text"
                name="taskLink"
                placeholder="Ссылка на задачу (опционально)"
                value={goal.taskLink}
                onChange={handleChange}
            />
        </div>
    );
};


const GoalSettingPage = () => {
    const [goals, setGoals] = useState([{ title: '', description: '', expectedResult: '', taskLink: '' }]);

    const handleGoalChange = (index, updatedGoal) => {
        const newGoals = [...goals];
        newGoals[index] = updatedGoal;
        setGoals(newGoals);
    };

    const addGoal = () => {
        if (goals.length < 5) {
            setGoals([...goals, { title: '', description: '', expectedResult: '', taskLink: '' }]);
        }
    };
    
    const removeGoal = (index) => {
        if (goals.length > 1) {
            const newGoals = goals.filter((_, i) => i !== index);
            setGoals(newGoals);
        }
    };

    const handleSubmit = () => {
        // Здесь будет логика отправки данных на сервер
        console.log('Сохраненные цели:', goals);
        alert('Цели успешно сохранены!');
    };


    return (
        <div>
            <h1>Постановка целей и задач</h1>
            <p>Внесите от 1 до 5 ключевых целей на предстоящий период.</p>
            
            {goals.map((goal, index) => (
                <div key={index}>
                    <GoalInput id={index} goal={goal} onChange={handleGoalChange} />
                     <button onClick={() => removeGoal(index)} className="remove-btn">
                        Удалить цель
                    </button>
                </div>
            ))}
            
            <div className="controls">
                {goals.length < 5 && (
                    <button onClick={addGoal}>Добавить еще одну цель</button>
                )}
                <button onClick={handleSubmit} className="primary-btn">Сохранить цели</button>
            </div>
        </div>
    );
};

export default GoalSettingPage;