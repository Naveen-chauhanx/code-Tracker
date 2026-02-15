import React from 'react';
import styles from './Page.module.css';

const TeamHeader = ({ team, teamRank, teamTotalQ }) => {
  return (
    <div className={`${styles.teamHeader} ${team === 'red' ? styles.redHeader : styles.blueHeader}`}>
      <h2 className={styles.teamName}>{team.toUpperCase()} TEAM</h2>
      <div className={styles.teamStats}>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Team Rank</span>
          <span className={styles.statValue}>{teamRank}</span>
        </div>
        <div className={styles.statItem}>
          <span className={styles.statLabel}>Total Questions Solved</span>
          <span className={styles.statValue}>{teamTotalQ}</span>
        </div>
      </div>
    </div>
  );
};

export default TeamHeader;