import React from 'react';
import TeamMember from '../../components/TeamMember/TeamMember';
import './Team.css';

// Имитация данных
const teamData = [
  { id: 101, name: 'Иван Петров', role: 'Frontend-разработчик' },
  { id: 102, name: 'Мария Сидорова', role: 'Backend-разработчик' },
  { id: 103, name: 'Алексей Иванов', role: 'Менеджер проекта' },
];

const Team = () => {
  return (
    <section className="team-page">
      <h2>👥 Наш Коллектив</h2>
      <div className="team-grid">
        {teamData.map(member => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
};

export default Team;