import React, { useState } from 'react';
import { teamApi } from '../../services/teamApi';
import './TeamMember.css';

const TeamMember = ({ member, onUpdate, onDelete, onMemberClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: member.name,
    role: member.role
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      name: member.name,
      role: member.role
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditData({
      name: member.name,
      role: member.role
    });
    setError(null);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError(null);
      await teamApi.updateTeamMember(member.id, editData);
      setIsEditing(false);
      if (onUpdate) onUpdate();
    } catch (err) {
      console.error('Ошибка обновления участника:', err);
      setError('Не удалось обновить данные');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Вы уверены, что хотите удалить ${member.name} из команды?`)) {
      try {
        setLoading(true);
        setError(null);
        await teamApi.deleteTeamMember(member.id);
        if (onDelete) onDelete();
      } catch (err) {
        console.error('Ошибка удаления участника:', err);
        setError('Не удалось удалить участника');
        setLoading(false);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCardClick = (e) => {
    // Предотвращаем открытие модального окна при клике на кнопки действий
    if (e.target.closest('.member-actions') || e.target.closest('.edit-form')) {
      return;
    }
    if (onMemberClick) {
      onMemberClick(member.id);
    }
  };

  if (loading) {
    return (
      <div className="team-member loading">
        <div className="loading-spinner"></div>
        <p>Обновление...</p>
      </div>
    );
  }

  return (
    <div className="team-member" onClick={handleCardClick}>
      <div className="avatar">
        <span>👤</span>
      </div>
      
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            name="name"
            value={editData.name}
            onChange={handleInputChange}
            className="edit-input"
            placeholder="Имя"
          />
          <input
            type="text"
            name="role"
            value={editData.role}
            onChange={handleInputChange}
            className="edit-input"
            placeholder="Роль"
          />
          {error && <p className="error-text">{error}</p>}
          <div className="edit-actions">
            <button 
              onClick={handleSave} 
              className="save-btn"
              disabled={!editData.name.trim()}
            >
              ✓
            </button>
            <button onClick={handleCancel} className="cancel-btn">
              ✗
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3>{member.name}</h3>
          <p className="role">{member.role}</p>
          <div className="member-actions">
            <button 
              onClick={handleEdit} 
              className="action-btn edit-btn"
              title="Редактировать"
            >
              ✏️
            </button>
            <button 
              onClick={handleDelete} 
              className="action-btn delete-btn"
              title="Удалить"
            >
              🗑️
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TeamMember;
