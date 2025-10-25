import React, { useState, useEffect } from 'react';
import { teamApi } from '../../services/teamApi';
import './TeamMemberModal.css';

const TeamMemberModal = ({ isOpen, onClose, memberId }) => {
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && memberId) {
      loadMemberDetails();
    }
  }, [isOpen, memberId]);

  const loadMemberDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const memberData = await teamApi.getTeamMember(memberId);
      setMember(memberData);
    } catch (err) {
      console.error('Ошибка загрузки детальной информации:', err);
      setError('Не удалось загрузить информацию об участнике');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setMember(null);
    setError(null);
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={handleClose}>
          ✕
        </button>
        
        {loading && (
          <div className="modal-loading">
            <div className="loading-spinner"></div>
            <p>Загрузка информации...</p>
          </div>
        )}

        {error && (
          <div className="modal-error">
            <p>⚠️ {error}</p>
            <button onClick={loadMemberDetails} className="retry-btn">
              Попробовать снова
            </button>
          </div>
        )}

        {member && !loading && (
          <div className="member-details">
            <div className="member-header">
              <div className="member-avatar-large">
                <span>👤</span>
              </div>
              <h2>{member.name}</h2>
              <p className="member-role">{member.role}</p>
            </div>

            <div className="member-info">
              <div className="info-section">
                <h3>Основная информация</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">ID:</span>
                    <span className="info-value">{member.id}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Имя:</span>
                    <span className="info-value">{member.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Роль:</span>
                    <span className="info-value">{member.role}</span>
                  </div>
                  {member.email && (
                    <div className="info-item">
                      <span className="info-label">Email:</span>
                      <span className="info-value">{member.email}</span>
                    </div>
                  )}
                  {member.phone && (
                    <div className="info-item">
                      <span className="info-label">Телефон:</span>
                      <span className="info-value">{member.phone}</span>
                    </div>
                  )}
                  {member.department && (
                    <div className="info-item">
                      <span className="info-label">Отдел:</span>
                      <span className="info-value">{member.department}</span>
                    </div>
                  )}
                </div>
              </div>

              {member.bio && (
                <div className="info-section">
                  <h3>О себе</h3>
                  <p className="member-bio">{member.bio}</p>
                </div>
              )}

              {member.skills && member.skills.length > 0 && (
                <div className="info-section">
                  <h3>Навыки</h3>
                  <div className="skills-list">
                    {member.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {member.projects && member.projects.length > 0 && (
                <div className="info-section">
                  <h3>Проекты</h3>
                  <div className="projects-list">
                    {member.projects.map((project, index) => (
                      <div key={index} className="project-item">
                        <span className="project-name">{project.name}</span>
                        {project.status && (
                          <span className={`project-status ${project.status.toLowerCase()}`}>
                            {project.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {member.joinDate && (
                <div className="info-section">
                  <h3>Дата присоединения</h3>
                  <p className="join-date">
                    {new Date(member.joinDate).toLocaleDateString('ru-RU', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button onClick={handleClose} className="close-btn">
                Закрыть
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamMemberModal;
