import React, { useState } from "react";
import styles from "../Webcss/Api.module.css";
import Header from "../Reuse/Header";
import CodingNinjas from "./codingninjas";

const CodingNinjasProfile = () => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      // Your submit logic
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.header}>Coding Ninjas Profile</h1>
        <p className={styles.subheader}>
          Enter a Coding Ninjas username to view their profile
        </p>

        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter Coding Ninjas username"
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>
            Search
          </button>
        </form>

        {/* Just pass username - maintenance is handled internally */}
        <CodingNinjas username={username} />

        <div className={styles.footer}>
          Coding Ninjas Profile © {new Date().getFullYear()} | Not affiliated
          with Coding Ninjas
        </div>
      </div>
    </>
  );
};

export default CodingNinjasProfile;