import React, { useState } from "react";
import styles from "../Dashboardcss/Dash.module.css";
import { platformApi } from "../../api/api"; // ✅ import the right API

const ConnectionButtons = ({ platformHandles, setPlatformHandles }) => {
  const [connectingPlatform, setConnectingPlatform] = useState(null);
  const [tempHandle, setTempHandle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePlatformConnect = (platform) => {
    setConnectingPlatform(platform);
    setTempHandle("");
    setError("");
  };

  const savePlatformConnection = async () => {
    if (!tempHandle.trim()) {
      setError("Handle cannot be empty");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const updatedHandles = {
        ...platformHandles,
        [connectingPlatform]: { username: tempHandle.trim() },
      };

      // ✅ Update backend using platformApi
      await platformApi.updatePlatformHandles(updatedHandles);

      // ✅ Update local state and storage
      setPlatformHandles(updatedHandles);
      localStorage.setItem("platformHandles", JSON.stringify(updatedHandles));

      setConnectingPlatform(null);
    } catch (err) {
      console.error("Failed to update platform handles:", err);
      setError("Failed to save. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h3 className={styles.connectTitle}>Connect Your Accounts</h3>
      {error && <p className={styles.errorMessage}>{error}</p>}
      <div className={styles.connectButtons}>
        {["codeforce", "leetcode", "gfg", "codingninja"].map((platform) =>
          connectingPlatform === platform ? (
            <div key={platform} className={styles.platformInputGroup}>
              <input
                type="text"
                value={tempHandle}
                onChange={(e) => setTempHandle(e.target.value)}
                className={styles.platformInput}
                placeholder={`${platform.charAt(0).toUpperCase() + platform.slice(1)} username`}
              />
              <div className={styles.platformActionButtons}>
                <button
                  onClick={savePlatformConnection}
                  className={styles.platformSaveButton}
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : "Save"}
                </button>
                <button
                  onClick={() => setConnectingPlatform(null)}
                  className={styles.platformCancelButton}
                  disabled={isLoading}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              key={platform}
              onClick={() => handlePlatformConnect(platform)}
              className={`${styles.connectButton} ${styles[platform]}`}
            >
              <i className={`fab fa-${platform === "leetcode" ? "code" : platform}`}></i>{" "}
              {platform
                .replace("codeforce", "Codeforces")
                .replace("leetcode", "LeetCode")
                .replace("gfg", "GFG")
                .replace("codingninja", "Coding Ninjas")}
            </button>
          )
        )}
      </div>
    </>
  );
};

export default ConnectionButtons;
