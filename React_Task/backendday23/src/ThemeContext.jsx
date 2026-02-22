// import { createContext, useState, useEffect } from "react";

// export const ThemeContext = createContext();

// const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState("light");

//   const toggleTheme = () => {
//     setTheme(prev => (prev === "light" ? "dark" : "light"));
//   };

//   useEffect(() => {
//     if (theme === "light") {
//       document.body.style.backgroundColor = "#ffffff";
//       document.body.style.color = "#000000";
//     } else {
//       document.body.style.backgroundColor = "#121212";
//       document.body.style.color = "#ffffff";
//     }
//   }, [theme]);

//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// };

// export default ThemeProvider;
