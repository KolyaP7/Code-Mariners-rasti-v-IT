import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">🎯 Цели Команды</div>
      <nav>
        <ul>
          <li><Link to="/">Цели и Задачи</Link></li>
          <li><Link to="/team">Коллектив</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;