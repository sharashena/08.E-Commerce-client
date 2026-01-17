import { useEffect, useState } from "react";

// router
import { Routes, Route } from "react-router-dom";

// components
import Navbar from "./components/Navbar";

// utils
import { routeLinks } from "./utils/routeLinks";

const App = () => {
  const [theme, setTheme] = useState("light-theme");

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  return (
    <>
      <header>
        <Navbar />
      </header>
      <Routes>
        {routeLinks.map(({ path, element }, index) => {
          return <Route path={path} element={element} key={index} />;
        })}
      </Routes>
    </>
  );
};

export default App;
