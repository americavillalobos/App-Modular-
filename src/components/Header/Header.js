import React from 'react';
import './Header.css'; // Crearemos este archivo a continuación
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher'; // Importar
import { Link } from 'react-router-dom'; // <-- Importar Link

const Header = () => {
  return (
    <header className="app-header">
      <div className="logo-nav">
        <h1 className="logo">Mi App</h1>
        <nav>
          {/* Usamos <Link> en lugar de <a href=""> */}
          <Link to="/">Inicio</Link>
          <Link to="/tareas">Tareas</Link>
          <Link to="/directorio">Directorio</Link>
        </nav>
      </div>
      <ThemeSwitcher /> {/* <-- Añadir aquí */}
    </header>
  );
};

export default Header;