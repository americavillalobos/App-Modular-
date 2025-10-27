import React,{createContext, useState} from 'react';

//1 Creamos el contexto

const ThemeContext = createContext({
    theme: 'light',
    toggleTheme:() => {},
});

// 2Creamos el componente "Provedor"

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // 'light' o 'dark'

  
  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  //3 Pasamos el estado actual y la función para cambiarlo
   return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
 
export default ThemeContext;