import React, { useState } from "react";
import styles from "./LogSig.module.css";
import { authApi } from "../../api/api";
import { useNavigate } from "react-router-dom";

const LoginCard = ({ active, position, onContinue }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isForgotMode, setIsForgotMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleLogin = async () => {
    setError("");
  
    if (!email || !password) return setError("Email and Password required");
  
    try {
      const response = await authApi.login({ email, password });
  
      authApi.setAuthToken(response.token);
      localStorage.setItem("token", response.token);
  
      const userData = await authApi.getUserData();
      localStorage.setItem("userData", JSON.stringify(userData));
  
      localStorage.setItem("Islogin", "true");
      alert("Login successful!");
      navigate("/user");
    } catch (err) {
      console.error("Login error:", err);
      if (err.shouldVerify) {
        setError("Please verify your email first");
        onContinue({ email });
      } else {
        setError(err.error || "Login failed. Please try again.");
      }
    }
  };
  

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setIsForgotMode(true);

    if (!email) {
      setError("Email is required");
      return;
    }

    try {
      const response = await authApi.forgotPassword({ email });

      if (response.error) {
        setError(response.error);
      } else {
        alert("Password reset email sent!");
      }
    } catch (err) {
      console.error("Reset error:", err);
      setError(err.error || err.message || "Reset password failed. Please try again.");
    }

    setIsForgotMode(false);
    setEmail("");
    setPassword("");
    setError("");
  };

  return (
    <div className={`${styles.authCard} ${active ? styles.active : ""} ${styles[position]}`}>
      <h2>Login</h2>
      <div className={styles.formGroup}>
        <label htmlFor="login-email">Email</label>
        <input
          type="email"
          id="login-email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="login-password">Password</label>
        <div className={styles.passwordWrapper}>
          <input
            type={showPassword ? "text" : "password"}
            id="login-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className={styles.showPasswordBtn}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

      <button type="button" className={styles.forgotPasswordBtn} onClick={handleForgotPassword}>
        Forgot Password?
      </button>

      <button className={styles.submitBtn} onClick={handleLogin}>
        Login
      </button>
    </div>
  );
};

export default LoginCard;
