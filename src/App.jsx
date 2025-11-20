import { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Auth from "./Components/Auth/Auth";
import Navbar from "./Components/Navbar/Navbar";
import Dashboard from "./Components/Dashboard/Dashboard";
import Report from "./Components/Report/Report";
import Settings from "./Components/Settings/Settings";

function App() {
  const location = useLocation();  // 👈 detect route changes

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  useEffect(() => {
    // 👇 this runs every time the user navigates or logs out
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, [location]); // 👈 re-check token whenever route changes

  return (
    <>
      {isLoggedIn && <Navbar setIsLoggedIn={setIsLoggedIn} />}

      <Routes>
        <Route path="/" element={<Auth setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<Report />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}

export default App;
