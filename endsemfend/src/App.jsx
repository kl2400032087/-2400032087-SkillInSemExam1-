// App.jsx
import React, { createContext, useContext, useState } from "react";
import "./App.css";

// ---------------- THEME CONTEXT ----------------
export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={`app-container ${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};

// ---------------- THEME TOGGLE BUTTON ----------------
const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <button className="toggle-btn" onClick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  );
};

// ---------------- SAMPLE CHILD COMPONENT ----------------
const Dashboard = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="card">
      <h2>Dashboard Component</h2>
      <p>Current Theme: {theme.toUpperCase()}</p>
    </div>
  );
};

// ---------------- MAIN APP ----------------
export default function App() {
  return (
    <ThemeProvider>
      <ThemeToggle />
      <Dashboard />
      <Dashboard /> {/* demonstrates theme applied across multiple components */}
    </ThemeProvider>
  );
}
