import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../Webcss/Api.module.css";

function LeetCode({ username, TQ }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLeetCodeData = async (handle) => {
    setLoading(true);
    setError(null);

    try {
      const userRes = await axios.get(
        `https://leetcode-stats-api.herokuapp.com/${handle}`
      );
      setUserData(userRes.data);
      setLoading(false);
    } catch (err) {
      setError(
        "Failed to fetch data. Please check the username and try again."  + err
      );
      setLoading(false);
    }
  };

  useEffect(() => {
    if (username) {
      fetchLeetCodeData(username);
    }
  }, [username]);

  const getSolvedStats = () => {
    if (!userData) return null;

    return {
      totalSolved: userData.totalSolved,
      solvedByDifficulty: {
        easy: userData.easySolved,
        medium: userData.mediumSolved,
        hard: userData.hardSolved,
      },
    };
  };

  const solvedStats = getSolvedStats();
  // Add this useEffect AFTER defining solvedStats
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
            <h2 className={styles.username}>{username}</h2>
            <div className={styles.rankReputation}>
              <span>Rank: #{userData.ranking || "N/A"}</span>
              <span>Score: {userData.totalSolved || 0}</span>
            </div>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>
              Solved {solvedStats?.totalSolved || 0}
            </span>
            <span className={styles.badge}>Active User</span>
            <span className={styles.badge}>Contest Participant</span>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <h3>Solved Problems</h3>
              <p className={styles.statValue}>
                {solvedStats?.totalSolved || 0}
              </p>
              <p className={styles.statLabel}>
                out of {userData.totalQuestions}
              </p>
            </div>

            <div className={styles.statItem}>
              <h3>Contest Rating</h3>
              <p className={styles.statValue}>
                {userData.contestRating || "N/A"}
              </p>
              <p className={styles.statLabel}>
                Max: {userData.contestRating || "N/A"}
              </p>
            </div>

            <div className={styles.statItem}>
              <h3>Contribution</h3>
              <p className={styles.statValue}>N/A</p>
              <p className={styles.statLabel}>Community contributions</p>
            </div>
          </div>

          {solvedStats && (
            <div className={styles.difficultyStats}>
              <h3>Problems Solved by Difficulty</h3>
              <div className={styles.difficultyItem}>
                <span>Easy (Rating {"<"} 1600):</span>
                <span>{solvedStats.solvedByDifficulty.easy}</span>
              </div>
              <div className={styles.difficultyItem}>
                <span>Medium (1600-2199):</span>
                <span>{solvedStats.solvedByDifficulty.medium}</span>
              </div>
              <div className={styles.difficultyItem}>
                <span>Hard (2200+):</span>
                <span>{solvedStats.solvedByDifficulty.hard}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

export default LeetCode;
