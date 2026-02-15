import React, { useState } from "react";
import Header from "../Reuse/Header";
import styles from "./LogSig.module.css";
import LoginCard from "./LoginCard";
import SignupCard from "./SignupCard";
import CodeCard from "./CodeCard";

const LogSig = () => {
  const [activeCard, setActiveCard] = useState("signup");
  const [emailForVerification, setEmailForVerification] = useState('');

  const switchCard = (type, email = '') => {
    setActiveCard(type);
    if (email) setEmailForVerification(email);
  };

  // Determine positions for each card based on active card
  const getCardPosition = (cardType) => {
    if (cardType === activeCard) return "active";
    if (activeCard === "login") {
      return cardType === "signup" ? "right" : "left";
    }
    if (activeCard === "signup") {
      return cardType === "login" ? "left" : "right";
    }
    if (activeCard === "code") {
      return cardType === "login" ? "right" : "left";
    }
    return "hidden";
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.bgOverlay}></div>
        <div className={styles.authContainer}>
          <div className={styles.authTabs}>
            <button
              className={`${styles.authTab} ${activeCard === "login" ? styles.active : ""}`}
              onClick={() => switchCard("login")}
              disabled={activeCard === "code"}
            >
              Login
            </button>
            <button
              className={`${styles.authTab} ${activeCard === "signup" ? styles.active : ""}`}
              onClick={() => switchCard("signup")}
              disabled={activeCard === "code"}
            >
              Sign Up
            </button>
          </div>

          <div className={styles.cardsContainer}>
            <LoginCard
              active={activeCard === "login"}
              position={getCardPosition("login")}
              onContinue={({ email }) => switchCard("code", email)}
            />
            <SignupCard
              active={activeCard === "signup"}
              position={getCardPosition("signup")}
              onContinue={(email) => switchCard("code", email)}
            />
            <CodeCard
              active={activeCard === "code"}
              position={getCardPosition("code")}
              email={emailForVerification}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default LogSig;
