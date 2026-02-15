import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "../Dashboardcss/Dash.module.css";

const UserDetails = ({ email }) => {
  const [platformHandles, setPlatformHandles] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlatformHandles = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No token found in localStorage");
          return;
        }

        const response = await axios.get("http://localhost:5000/api/platforms", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setPlatformHandles(response.data || {});
      } catch (error) {
        console.error("Failed to fetch platform handles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlatformHandles();
  }, [platformHandles]);

  const getHandleDisplay = (platform) => {
    if (!platformHandles || !platformHandles[platform]) return "N/A";
    const handle = typeof platformHandles[platform] === 'string'
      ? platformHandles[platform]
      : platformHandles[platform]?.username;

    return handle ? `@${handle}` : "N/A";
  };

  if (loading) {
    return <div>Loading user details...</div>;
  }

  return (
    <div className={styles.profileDetails}>
      <div className={styles.divider} />
      <div className={styles.detailItem}>
        <strong>Email:</strong>
        <span>{email || "N/A"}</span>
      </div>
      <div className={styles.detailItem}>
        <strong>Codeforces:</strong>
        <span className={styles.handleText}>
          {getHandleDisplay('codeforce')}
        </span>
      </div>
      <div className={styles.detailItem}>
        <strong>LeetCode:</strong>
        <span className={styles.handleText}>
          {getHandleDisplay('leetcode')}
        </span>
      </div>
      <div className={styles.detailItem}>
        <strong>GFG:</strong>
        <span className={styles.handleText}>
          {getHandleDisplay('gfg')}
        </span>
      </div>
      <div className={styles.detailItem}>
        <strong>Coding Ninjas:</strong>
        <span className={styles.handleText}>
          {getHandleDisplay('codingninja')}
        </span>
      </div>
      <div className={styles.divider} />
    </div>
  );
};

export default UserDetails;
