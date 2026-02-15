import React, { useState } from "react";
import styles from "../Webcss/Api.module.css";
import Header from "../Reuse/Header";
import LeetCode from "./leetcode";

const LeetCodeProfile = () => {
  const [username, setUsername] = useState("");
  const [submittedUsername, setSubmittedUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setSubmittedUsername(username); // Save the submitted username
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.header}>LeetCode User Stats</h1>
        <p className={styles.subheader}>
          Enter a LeetCode username to view their profile and statistics
        </p>

        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter LeetCode username"
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        </form>

        {/* Render LeetCode profile only after submission */}
        {submittedUsername && <LeetCode username={submittedUsername} />}
        
        <div className={styles.footer}>
          LeetCode User Stats © {new Date().getFullYear()} | Not affiliated with LeetCode
        </div>
      </div>
    </>
  );
};

export default LeetCodeProfile;
