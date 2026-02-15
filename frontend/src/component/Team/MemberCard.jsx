import React from "react";
import styles from "./Page.module.css";

const MemberCard = ({ username, rank, totalQ, team, bio }) => {
  const cardClass = team === "red" ? styles.redCard : styles.blueCard;

  return (
    <div className="container">
      <div className={`${styles.memberCard} ${cardClass}`}>
        <div className={styles.cardContent}>
          <h2 className={styles.memberUsername}>{username}</h2>
          <p className={styles.memberInfo}>Rank: {rank}</p>
          <p className={styles.memberInfo}>Total Questions: {totalQ}</p>
        </div>
        <p className={styles.memberBio}>{bio}</p>
      </div>
    </div>
  );
};

export default MemberCard;
