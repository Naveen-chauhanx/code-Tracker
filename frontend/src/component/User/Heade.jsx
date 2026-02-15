import React, { useEffect, useState } from "react";
import styles from "../Usercss/Heade.module.css";
import { Link } from "react-router-dom";
import { authApi } from "../../api/api";

const Heade = () => {
  const [userData, setUserData] = useState({
    username: "",
    team: "",
    rank: 0,
    totalQ: 0,
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await authApi.getUserData();
        if (data) {
          setUserData({
            username: data.username,
            team: data.team,
            rank: data.rank,
            totalQ: data.totalQ,
          });
        }
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUserData();
  }, []);

  

  return (
    <Link to="/dash" className={styles.link}>
      <div className={styles.header}>
        <span className={styles.username}>{userData.username}</span>
        <div className={styles.avatar}>X</div>
        <span className={styles.team}>Team: {userData.team}</span>
      </div>
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <span className={styles.label}>Rank</span>
          <span className={styles.value}>{userData.rank}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.label}>Total Questions</span>
          <span className={styles.value}>{userData.totalQ}</span>
        </div>
      </div>
    </Link>
  );
};

export default Heade;