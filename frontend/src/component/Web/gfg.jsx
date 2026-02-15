import React, { useState, useEffect } from "react";
import axios from "axios"; // Import axios here
import styles from "../Webcss/Api.module.css";

function GFG({ handle, TQ }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGFGData = async (handle) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`http://127.0.0.1:5000/gfg-profile`, {
        params: { handle: handle },
      });

      if (response.data && response.data.profile) {
        setUserData(response.data.profile);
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

  useEffect(() => {
    if (handle) {
      fetchGFGData(handle);
    }
  }, [handle]);
  

  const getSolvedStats = () => {
    if (!userData) return null;

    return {
      totalSolved: userData.total_problems_solved || 0,
      solvedByDifficulty: {
        easy: userData.easy_problems_solved || 0,
        medium: userData.medium_problems_solved || 0,
        hard: userData.hard_problems_solved || 0,
      },
      codingScore: userData.coding_score || 0,
    };
  };

  const solvedStats = getSolvedStats();

  useEffect(() => {
    if (solvedStats) {
      TQ(solvedStats.totalSolved || 0);
    }
  }, [solvedStats, TQ]);

  
  return (
    <>
      {loading && <div className={styles.loading}>Loading...</div>}
      {error && <div className={styles.error}>{error}</div>}

      {userData && (
        <div className={styles.card}>
          <div className={styles.profileHeader}>
            <h2 className={styles.username}>{userData.name || username}</h2>
            <div className={styles.rankReputation}>
              <span>Institute: {userData.institute || "N/A"}</span>
              <span>Score: {solvedStats?.codingScore || 0}</span>
            </div>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>
              Solved {solvedStats?.totalSolved || 0}
            </span>
            <span className={styles.badge}>
              Streak: {userData.current_streak || 0}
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
              <h3>Coding Score</h3>
              <p className={styles.statValue}>
                {solvedStats?.codingScore || 0}
              </p>
              <p className={styles.statLabel}>Overall performance</p>
            </div>

            <div className={styles.statItem}>
              <h3>Articles</h3>
              <p className={styles.statValue}>
                {userData.articles_published || 0}
              </p>
              <p className={styles.statLabel}>Published</p>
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

export default GFG;
