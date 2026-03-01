import { useState, useEffect } from "react";
import Login from "./login";
import Signup from "./signup";
import "./Login.css";

function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check localStorage on app load
  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loginStatus);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
  };

  if (isLoggedIn) {
    return (
      <div className="app-background">
        <div className="app-container">
          <h2>Welcome!</h2>
          <p>You are logged in as {localStorage.getItem("userEmail")}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-background">
      <div className="app-container">
        <div className="tab-buttons">
          <button
            className={activeTab === "login" ? "active-tab" : ""}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={activeTab === "signup" ? "active-tab" : ""}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>
        {activeTab === "login" ? <Login onLogin={handleLogin} /> : <Signup />}
      </div>
    </div>
  );
}

export default App;