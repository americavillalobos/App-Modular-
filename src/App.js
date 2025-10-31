import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import ThemeContext from './context/ThemeContext';

// Importar Layout y Páginas
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import TodoList from './components/TodoList/TodoList';
import TaskHistory from './components/TaskHistory/TaskHistory';
import UserDirectory from './components/UserDirectory/UserDirectory';
import Error404 from './components/Error404/Error404'; 

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`App ${theme}`}>
      <Routes>
        {/* Ruta principal con Layout */}
        <Route path="/" element={<Layout />}>

          {/* Rutas Hijas */}
          <Route index element={<Home />} />
          <Route path="tareas" element={<TodoList />} />
          <Route path="directorio" element={<UserDirectory />} />
          <Route path="historial" element={<TaskHistory />} />

        </Route>

        {/* Ruta Catch-all para 404 */}
        <Route path="*" element={<Error404 />} />
      </Routes>
    </div>
  );
}

export default App;
