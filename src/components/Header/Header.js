import React from 'react';
import './Header.css';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo-nav">
        <h1 className="logo"> 🌸 Mi App</h1>
        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/tareas">Tareas</Link>
          <Link to="/directorio">Directorio</Link>
          <Link to="/error404">404</Link> {/* <-- NUEVO LINK */}
        </nav>
      </div>
      <ThemeSwitcher />
    </header>
  );
};

export default Header;
