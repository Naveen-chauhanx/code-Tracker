import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "../Webcss/Api.module.css";

function CodingNinjas({ username, TQ, isMaintenance = true }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isMaintenance) {
      TQ(0); // Ensure TQ(0) is called when under maintenance
    }
  }, [isMaintenance, TQ]);

  useEffect(() => {
    if (username.trim() && !isMaintenance) {
      fetchCodingNinjasData(username);
    }
  }, [username, isMaintenance]);

  const fetchCodingNinjasData = async (handle) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(
        `https://api.codingninjas.com/api/v3/user/${handle}`
      );

      if (response.data && response.data.data) {
        setUserData(response.data.data);
      } else {
        throw new Error("User not found");
      }
    } catch (err) {
      setError(
        "Failed to fetch data. Please check the username and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getSolvedStats = () => {
    if (!userData) return null;

    return {
      totalSolved: userData.problem_solved || 0,
      solvedByDifficulty: {
        easy: userData.easy_solved || 0,
        medium: userData.medium_solved || 0,
        hard: userData.hard_solved || 0,
      },
    };
  };

  const solvedStats = getSolvedStats();

  useEffect(() => {
      TQ(null)
  }, []);

  // 🔧 Maintenance screen inside the CodingNinjas container
  if (isMaintenance) {
    return (
      <div className={styles.maintenanceContainer}>
        <div className={styles.maintenanceMessage}>
          🚧 Under Maintenance 🚧
          <br />
          <small>We'll be back soon!</small>
        </div>
      </div>
    );
  }

  return (
    <>
      {loading && <div className={styles.loading}>Loading...</div>}
      {error && <div className={styles.error}>{error}</div>}

      {userData && (
        <div className={styles.card}>
          <div className={styles.profileHeader}>
            <h2 className={styles.username}>
              {userData.user_details?.name || username}
            </h2>
            <div className={styles.rankReputation}>
              <span>Level: {userData.level || "N/A"}</span>
              <span>Stars: {userData.stars || 0}</span>
            </div>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>
              Solved {solvedStats?.totalSolved || 0}
            </span>
            {userData.badges?.map((badge, index) => (
              <span key={index} className={styles.badge}>
                {badge}
              </span>
            ))}
          </div>

          <div className={styles.divider}></div>

          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <h3>Problems Solved</h3>
              <p className={styles.statValue}>
                {solvedStats?.totalSolved || 0}
              </p>
              <p className={styles.statLabel}>Total submissions</p>
            </div>

            <div className={styles.statItem}>
              <h3>Courses Completed</h3>
              <p className={styles.statValue}>
                {userData.courses?.length || 0}
              </p>
              <p className={styles.statLabel}>Active courses</p>
            </div>

            <div className={styles.statItem}>
              <h3>Contests</h3>
              <p className={styles.statValue}>
                {userData.contests?.length || 0}
              </p>
              <p className={styles.statLabel}>Participated</p>
            </div>
          </div>

          {solvedStats && (
            <div className={styles.difficultyStats}>
              <h3>Problems Solved by Difficulty</h3>
              <div className={styles.difficultyItem}>
                <span>Easy:</span>
                <span>{solvedStats.solvedByDifficulty.easy}</span>
              </div>
              <div className={styles.difficultyItem}>
                <span>Medium:</span>
                <span>{solvedStats.solvedByDifficulty.medium}</span>
              </div>
              <div className={styles.difficultyItem}>
                <span>Hard:</span>
                <span>{solvedStats.solvedByDifficulty.hard}</span>
              </div>
            </div>
          )}

          {userData.courses && userData.courses.length > 0 && (
            <div className={styles.coursesSection}>
              <h3>Enrolled Courses</h3>
              <div className={styles.coursesList}>
                {userData.courses.map((course, index) => (
                  <div key={index} className={styles.courseItem}>
                    <span>{course.name}</span>
                    <span>{course.progress || 0}% completed</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default CodingNinjas;
