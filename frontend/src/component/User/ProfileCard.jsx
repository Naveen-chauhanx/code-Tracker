import React, { useState, useEffect } from "react";
import PlatformCard from "./PlatformCard";
import styles from "../Usercss/ProfileCard.module.css";
import { authApi } from "../../api/api";

const ProfileCard = () => {
  const [userData, setUserData] = useState(null);
  const [platforms, setPlatforms] = useState([]);
  const [activePlatform, setActivePlatform] = useState(null);
  const [activeUsername, setActiveUsername] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        let platformsData = null;
        const response = await authApi.getUserData();
        if (response) {
          platformsData = response.platforms;
          setUserData(response);
        } else {
          const storedUserData = JSON.parse(localStorage.getItem("userData"));
          if (storedUserData) {
            platformsData = storedUserData.platforms;
            setUserData(storedUserData);
          }
        }

        platformsData = platformsData || {
          codeforce: { username: "" },
          leetcode: { username: "" },
          gfg: { username: "" },
          codingninja: { username: "" },
        };

        setPlatforms([
          { id: "codeforce", name: "Codeforce", username: platformsData.codeforce?.username || "Not set" },
          { id: "leetcode", name: "LeetCode", username: platformsData.leetcode?.username || "Not set" },
          { id: "gfg", name: "GeeksforGeeks", username: platformsData.gfg?.username || "Not set" },
          { id: "codingninja", name: "CodingNinjas", username: platformsData.codingninja?.username || "Not set" },
        ]);
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };

    fetchData();
  }, []);

  const handleExploreClick = (name, username) => {
    setActivePlatform(name);
    setActiveUsername(username);
  };

  return (
    <div className={styles.profileContainer}>
      <h2 className={styles.heading}>Platform Stats</h2>
      <div className={styles.profileList}>
        {platforms.map((platform) => (
          <PlatformCard
            key={platform.id}
            name={platform.name}
            username={platform.username}
            rank={platform.rank || 0}
            onExploreClick={handleExploreClick}
            isActive={platform.name === activePlatform} // 👈 new prop
          />
        ))}
      </div>
    </div>
  );
};

export default ProfileCard;
