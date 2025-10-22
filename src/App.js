import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import GoalSettingPage from './pages/GoalSettingPage';
import EvaluationPage from './pages/EvaluationPage';
import ResultsPage from './pages/ResultsPage';
import './App.css'; // Добавим немного стилей для навигации

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="main-nav">
          <Link to="/">Постановка целей</Link>
          <Link to="/evaluate">Проведение оценки</Link>
          <Link to="/results">Итоги и результаты</Link>
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<GoalSettingPage />} />
            <Route path="/evaluate" element={<EvaluationPage />} />
            <Route path="/results" element={<ResultsPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;