import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "../Webcss/Api.module.css";

const Codeforces = ({ handle, TQ}) => {
  const [userData, setUserData] = useState(null);
  const [userStatus, setUserStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchCodeforcesData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch user info
      const userRes = await axios.get(
        `https://codeforces.com/api/user.info?handles=${handle}`
      );
      setUserData(userRes.data.result[0]);

      // Fetch user submissions
      const statusRes = await axios.get(
        `https://codeforces.com/api/user.status?handle=${handle}`
      );
      setUserStatus(statusRes.data.result);

      setLoading(false);
    } catch (err) {
      setError("Failed to fetch data. Please check the username and try again.");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (handle) fetchCodeforcesData();
  }, [handle]);

  const getSolvedStats = () => {
    if (!userStatus) return null;

    const solvedProblems = new Set();
    const solvedByDifficulty = { easy: 0, medium: 0, hard: 0 };

    userStatus.forEach((submission) => {
      if (submission.verdict === "OK") {
        const problemId = `${submission.problem.contestId}${submission.problem.index}`;
        solvedProblems.add(problemId);

        // Categorize by difficulty (Codeforces uses rating for difficulty)
        if (submission.problem.rating) {
          if (submission.problem.rating < 1600) solvedByDifficulty.easy++;
          else if (submission.problem.rating < 2200) solvedByDifficulty.medium++;
          else solvedByDifficulty.hard++;
        }
      }
    });

    return {
      totalSolved: solvedProblems.size,
      solvedByDifficulty,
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
            <h2 className={styles.username}>{userData.handle}</h2>
            <div className={styles.rankReputation}>
              <span>Rank: {userData.rank || "N/A"}</span>
              <span>Rating: {userData.rating || 0}</span>
            </div>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>Solved {solvedStats?.totalSolved || 0}</span>
            <span className={styles.badge}>Active User</span>
            <span className={styles.badge}>Contest Participant</span>
          </div>

          <div className={styles.divider}></div>

          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <h3>Solved Problems</h3>
              <p className={styles.statValue}>{solvedStats?.totalSolved || 0}</p>
              <p className={styles.statLabel}>out of thousands</p>
            </div>

            <div className={styles.statItem}>
              <h3>Contest Rating</h3>
              <p className={styles.statValue}>{userData.rating || "N/A"}</p>
              <p className={styles.statLabel}>
                Max: {userData.maxRating || "N/A"}
              </p>
            </div>

            <div className={styles.statItem}>
              <h3>Contribution</h3>
              <p className={styles.statValue}>{userData.contribution || 0}</p>
              <p className={styles.statLabel}>Community contributions</p>
            </div>
          </div>

          {solvedStats && (
            <div className={styles.difficultyStats}>
              <h3>Problems Solved by Difficulty</h3>
              <div className={styles.difficultyItem}>
                <span>Easy (Rating {'<'} 1600):</span>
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
};

export default Codeforces;
