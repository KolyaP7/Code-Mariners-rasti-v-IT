import React, { useState } from 'react';

const EvaluationPage = () => {
    const [step, setStep] = useState(1);
    const [selfAssessment, setSelfAssessment] = useState({});
    const [respondents, setRespondents] = useState(['']);
    const [managerAssessment, setManagerAssessment] = useState({});
    const [managerFeedback, setManagerFeedback] = useState('');
    const [potentialAssessment, setPotentialAssessment] = useState({});

    const addRespondent = () => {
        if (respondents.length < 5) {
            setRespondents([...respondents, '']);
        }
    };
    
    const handleRespondentChange = (index, value) => {
        const newRespondents = [...respondents];
        newRespondents[index] = value;
        setRespondents(newRespondents);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <h3>Этап 1: Самооценка и выбор респондентов</h3>
                        <p>Оцените свои результаты и добавьте коллег для обратной связи.</p>
                        {/* Здесь могут быть вопросы для самооценки */}
                        <textarea placeholder="Мои достижения за период..."></textarea>
                        
                        <h4>Респонденты (до 5 человек)</h4>
                        {respondents.map((respondent, index) => (
                             <input 
                                key={index}
                                type="email"
                                placeholder={`Email респондента #${index + 1}`}
                                value={respondent}
                                onChange={(e) => handleRespondentChange(index, e.target.value)}
                             />
                        ))}
                        {respondents.length < 5 && <button onClick={addRespondent}>+ Добавить респондента</button>}
                        <p>После сохранения респонденты получат опросные листы.</p>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <h3>Этап 2: Оценка руководителя</h3>
                        <p>Оцените работу сотрудника по ключевым компетенциям.</p>
                         {/* Здесь вопросы для руководителя */}
                        <label>Оценка достижения целей (1-5):</label>
                        <input type="number" min="1" max="5" />
                        
                        <h4>Агрегирующая обратная связь</h4>
                        <textarea 
                            rows="8"
                            placeholder="Общий комментарий по работе сотрудника, сильные стороны и зоны роста..."
                            value={managerFeedback}
                            onChange={(e) => setManagerFeedback(e.target.value)}
                        />
                    </div>
                );
            case 3:
                 return (
                    <div>
                        <h3>Этап 3: Оценка потенциала сотрудника</h3>
                        <p>Ответьте на вопросы для оценки потенциала роста.</p>
                        {/* Здесь вопросы для оценки потенциала */}
                        <label>Готовность к новым вызовам (1-5):</label>
                        <input type="number" min="1" max="5" />
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div>
            <h1>Проведение оценки</h1>
            <div className="tabs">
                <button onClick={() => setStep(1)} disabled={step === 1}>Этап 1: Самооценка</button>
                <button onClick={() => setStep(2)} disabled={step === 2}>Этап 2: Оценка руководителя</button>
                <button onClick={() => setStep(3)} disabled={step === 3}>Этап 3: Потенциал</button>
            </div>
            <div className="tab-content">
                {renderStep()}
            </div>
            <button className="primary-btn">Сохранить и перейти далее</button>
        </div>
    );
};

export default EvaluationPage;