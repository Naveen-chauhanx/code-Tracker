import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "../Reusecss/Header.css";

const Header = () => {
  const [login, setLogin] = useState(false);

  useEffect(() => {
    const isUserLoggedIn = localStorage.getItem("Islogin") === "true";
    setLogin(isUserLoggedIn);
    console.log("Login status:", isUserLoggedIn);
  }, []);

  const handleLogout = () => {
    localStorage.setItem("Islogin", "false");
    setLogin(false);
  };

  return (
    <header className="header">
      <div className="logo">made</div>
      <nav>
        <a href="/">Home</a>
        <a href="/support">About</a>
        {localStorage.getItem("Islogin") == "true" ? (
          <Link to="/user">
            User
          </Link>
        ) : ( "" )}
        {localStorage.getItem("Islogin") == "true" ? (
          <Link to="/" onClick={handleLogout} style={{color: "red"}}>
            Disconnect
          </Link>
        ) : (
          <Link to="/logsig">Connect</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
