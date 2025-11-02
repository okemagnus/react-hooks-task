// import React, { useContext } from "react";
// import { ThemeContext } from "./ThemeContext";

// function ThemeToggleButton() {
//   const { theme, toggleTheme } = useContext(ThemeContext);

//   return (
//     <button onClick={toggleTheme} className="theme-toggle-btn">
//       {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
//     </button>
//   );
// }

// export default ThemeToggleButton;

import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      className={`theme-toggle-btn ${theme}`}
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"} Mode
    </button>
  );
}

export default ThemeToggleButton;
