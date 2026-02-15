import React, { useRef, useEffect, useState } from "react";
import styles from "./LogSig.module.css";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/api"; // Updated import

const CodeCard = ({ active, position, email }) => {
  const inputs = useRef([]);
  const [inputCode, setInputCode] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (active) {
      inputs.current[0]?.focus();
    }
  }, [active]);

  const handleInput = (e, index) => {
    const newCode = [...inputCode];
    newCode[index] = e.target.value;
    setInputCode(newCode);

    if (e.target.value.length === 1 && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !inputCode[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = inputCode.join("");
    setError("");
  
    if (code.length !== 6) {
      setError("Please enter the full 6-digit code.");
      return;
    }
  
    try {
      const response = await authApi.verifyCode({ email, code });
      
      // Store the token from verification response
      authApi.setAuthToken(response.token);
      localStorage.setItem("token", response.token);
      
      // Fetch user data
      const userData = await authApi.getUserData();
      localStorage.setItem("userData", JSON.stringify(userData));
      
      localStorage.setItem("Islogin", "true");
      alert("Account verified successfully!");
      navigate("/user");
    } catch (err) {
      setError(err.error || "Verification failed. Try again.");
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      await authApi.resendCode({ email }); // Updated to use authApi
      alert("Verification code resent!");
    } catch (err) {
      setError(err.error || "Could not resend code."); // Updated error handling
    }
  };

  return (
    <div
      className={`${styles.authCard} ${active ? styles.active : ""} ${
        styles[position]
      }`}
    >
      <h2>Verify Your Account</h2>
      <p className={styles.codeInstructions}>
        Enter the 6-digit code sent to your email
      </p>
      <div className={styles.codeInputs}>
        {[...Array(6)].map((_, i) => (
          <input
            key={i}
            ref={(el) => (inputs.current[i] = el)}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength="1"
            className={styles.codeInput}
            value={inputCode[i]}
            onChange={(e) => handleInput(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          />
        ))}
      </div>
      {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}
      <button className={styles.submitBtn} onClick={handleVerify}>
        Verify
      </button>
      <p className={styles.resendCode}>
        Didn't receive code?{" "}
        <a href="#" onClick={handleResend}>
          Resend
        </a>
      </p>
    </div>
  );
};

export default CodeCard;
