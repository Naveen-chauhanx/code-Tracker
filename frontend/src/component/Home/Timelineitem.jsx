// Timelineitem.js
import React from "react";
import styles from "../Homecss/Timeline.module.css";
import { Link } from "react-router-dom";

const TimelineItem = ({ title, content, position, path }) => {
  return (
    <div className={`${styles.container} ${styles[position]}`}>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{content}</p>
        <Link to={path}>
          <button className={styles.exploreBtn}>Explore →</button>
        </Link>
      </div>
    </div>
  );
};

export default TimelineItem;
