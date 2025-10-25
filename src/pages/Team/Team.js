import React, { useState, useEffect } from 'react';
import TeamMember from '../../components/TeamMember/TeamMember';
import TeamMemberModal from '../../components/TeamMemberModal/TeamMemberModal';
import { teamApi } from '../../services/teamApi';
import './Team.css';

const Team = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMemberId, setSelectedMemberId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Загрузка данных команды при монтировании компонента
  useEffect(() => {
    loadTeamMembers();
  }, []);

  const loadTeamMembers = async () => {
    try {
      setLoading(true);
      setError(null);
      const members = await teamApi.getTeamMembers();
      setTeamMembers(members);
    } catch (err) {
      console.error('Ошибка загрузки команды:', err);
      setError('Не удалось загрузить данные команды');
      // Fallback данные в случае ошибки API
      setTeamMembers([

      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    loadTeamMembers();
  };

  const handleMemberClick = (memberId) => {
    setSelectedMemberId(memberId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMemberId(null);
  };

  if (loading) {
    return (
      <section className="team-page">
        <h2>👥 Наш Коллектив</h2>
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Загрузка команды...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="team-page">
      <div className="team-header">
        <h2>👥 Наш Коллектив</h2>
        <button 
          className="refresh-btn" 
          onClick={handleRefresh}
          title="Обновить данные"
        >
          🔄
        </button>
      </div>
      
      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
          <button onClick={handleRefresh} className="retry-btn">
            Попробовать снова
          </button>
        </div>
      )}
      
      <div className="team-grid">
        {teamMembers.map(member => (
          <TeamMember 
            key={member.id} 
            member={member}
            onUpdate={loadTeamMembers}
            onDelete={loadTeamMembers}
            onMemberClick={handleMemberClick}
          />
        ))}
      </div>
      
      {teamMembers.length === 0 && !loading && (
        <div className="empty-state">
          <p>Команда пуста</p>
        </div>
      )}

      <TeamMemberModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        memberId={selectedMemberId}
      />
    </section>
  );
};

export default Team;