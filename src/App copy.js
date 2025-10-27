import React, { useContext } from 'react';
import './App.css';
import Header from './components/Header/Header';
import TodoList from './components/TodoList/TodoList';
import Header from './components/UserDirectory/UserDirectory';
import ThemeContext from './context/ThemeContext';
import UserDirectory from './components/UserDirectory/UserDirectory';

function App() {
   const { theme } = useContext(ThemeContext); 
  return (
    <div className={`App ${theme}`}>
      <Header /> 
      <main>
        <TodoList />
        <UserDirectory></UserDirectory>
      </main>
    </div>
  );
}

export default App;
