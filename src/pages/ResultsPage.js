import React, { useState, useEffect } from 'react';
import { calculateResults } from './AnalyticsModule'; // Импортируем нашу логику

// Моковые данные, которые в реальности придут с сервера
const mockAssessments = {
    manager: { q1: 5, q2: 4, feedback: "Отлично справляется с задачами, но нужно улучшить коммуникацию с командой." },
    self: { q1: 4, q2: 4, feedback: "Считаю, что выполнил все цели вовремя." },
    peers: [
        { q1: 5, q2: 5 },
        { q1: 4, q2: 3 },
    ]
};

const ResultsPage = () => {
    const [results, setResults] = useState(null);
    const [finalRating, setFinalRating] = useState('');
    const [managerConclusion, setManagerConclusion] = useState('');
    
    useEffect(() => {
        // Запускаем расчет при загрузке страницы
        const calculated = calculateResults(mockAssessments);
        setResults(calculated);
        setFinalRating(calculated.rating); // Предустанавливаем рейтинг
    }, []);
    
    if (!results) {
        return <div>Загрузка результатов...</div>;
    }

    return (
        <div>
            <h1>Итоги оценки</h1>
            
            <div className="results-summary">
                <h2>Сводные результаты</h2>
                <p><strong>Итоговая оценка:</strong> {results.score}</p>
                <p><strong>Автоматический рейтинг:</strong> {results.rating}</p>
            </div>
            
            <div className="recommendations">
                <h3>Рекомендации системы</h3>
                <ul>
                    {results.recommendations.length > 0 
                        ? results.recommendations.map((rec, i) => <li key={i}>{rec}</li>)
                        : <li>Ключевых зон для развития не выявлено.</li>
                    }
                </ul>
            </div>
            
            <div className="manager-final-step">
                <h3>Заключение руководителя</h3>
                <p>На основе полученных данных, напишите итоговый вывод и подтвердите рейтинг сотрудника.</p>
                
                <textarea
                    rows="8"
                    placeholder="Итоговый вывод по результатам оценки..."
                    value={managerConclusion}
                    onChange={(e) => setManagerConclusion(e.target.value)}
                ></textarea>
                
                <label>
                    Итоговый рейтинг:
                    <select value={finalRating} onChange={(e) => setFinalRating(e.target.value)}>
                        <option>Требует развития</option>
                        <option>Эффективный сотрудник</option>
                        <option>Высокоэффективный сотрудник</option>
                    </select>
                </label>
                
                <button className="primary-btn">Завершить оценку и сохранить</button>
            </div>
        </div>
    );
};

export default ResultsPage;