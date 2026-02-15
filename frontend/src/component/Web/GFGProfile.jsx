import React, { useState } from "react";
import styles from "../Webcss/Api.module.css";
import Header from "../Reuse/Header";
import GFG from "./gfg";

const GFGProfile = () => {
  const [username, setUsername] = useState("");
  const [submittedUsername, setSubmittedUsername] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Username:", username);  // Log username before setting it
    if (username.trim()) {
      setSubmittedUsername(username); // Save the submitted username
    }
  };
  

  return (
    <>
      <Header />
      <div className={styles.container}>
        <h1 className={styles.header}>GeeksforGeeks Profile</h1>
        <p className={styles.subheader}>Enter a GFG username to view coding stats</p>
        
        <form onSubmit={handleSubmit} className={styles.searchForm}>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GFG username"
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton}>Search</button>
        </form>

        {submittedUsername && submittedUsername.trim() !== "" && <GFG handle={submittedUsername} />}

        <div className={styles.footer}>
          GeeksforGeeks Profile © {new Date().getFullYear()} | Not affiliated with GFG
        </div>
      </div>
    </>
  );
};

export default GFGProfile;