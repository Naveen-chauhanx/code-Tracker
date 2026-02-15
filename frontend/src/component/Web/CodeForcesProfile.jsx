import React, { useState } from "react";
import styles from "../Webcss/Api.module.css";
import Header from "../Reuse/Header";
import Codeforces from "./codeforces";

const CodeforcesProfile = () => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      // You may want to directly pass username to the Codeforces component here
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.header}>Codeforces User Stats</h1>
        <p className={styles.subheader}>Enter a Codeforces username to view their profile and statistics</p>

        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Codeforces username"
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>Search</button>
        </form>

        {username && <Codeforces handle={username} />}
        <div className={styles.footer}>
          Codeforces User Stats © {new Date().getFullYear()} | Not affiliated with Codeforces
        </div>
      </div>
    </>
  );
};

export default CodeforcesProfile;
