import React from 'react';
import './TeamMember.css';

const TeamMember = ({ member }) => {
  return (
    <div className="team-member">
      <div className="avatar">
        <span>👤</span>
      </div>
      <h3>{member.name}</h3>
      <p className="role">{member.role}</p>
    </div>
  );
};

export default TeamMember;