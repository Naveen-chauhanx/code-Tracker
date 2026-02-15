import React, { useState, useEffect } from "react";
import styles from "../Dashboardcss/Dash.module.css";
import ProfileHeader from "./ProfileHeader";
import UserDetails from "./UserDetails";
import ConnectionButtons from "./ConnectionButtons";
import Header from "../Reuse/Header";
import { authApi, platformApi } from "../../api/api";

const Dash = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [platformHandles, setPlatformHandles] = useState({
    codeforce: { username: "" },
    leetcode: { username: "" },
    gfg: { username: "" },
    codingninja: { username: "" },
  });
  const [profileImage, setProfileImage] = useState(null);

  const safeJSONParse = (key, fallback) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch (err) {
      return fallback;
    }
  };

  const userData = safeJSONParse("userData", {
    username: "",
    name: "",
    email: "",
    bio: "Full-stack developer | Competitive programmer",
    profileImage: null,
  });

  const [userInfo, setUserInfo] = useState({
    ...userData,
    profileImage: userData.profileImage || null,
  });

  useEffect(() => {
    // In Dash.jsx, modify the fetchUserData function to:
    const fetchUserData = async () => {
      try {
        const response = await authApi.getUserData();
        const platforms = await platformApi.getPlatformHandles();

        if (response) {
          const updatedUserInfo = {
            ...response, // Keep all fields from the API response
            name: response.name || userInfo.name,
            username: response.username || userInfo.username,
            email: response.email || userInfo.email,
            bio: response.bio || userInfo.bio,
            profileImage: response.profileImage || userInfo.profileImage,
          };

          setUserInfo(updatedUserInfo);
          localStorage.setItem("userData", JSON.stringify(updatedUserInfo));
        }

        if (platforms) {
          setPlatformHandles(platforms);
          localStorage.setItem("platformHandles", JSON.stringify(platforms));
        }
      } catch (err) {
        console.error("Failed to fetch user data:", err);
      }
    };

    fetchUserData();
  }, []);

  const handleProfileUpdate = (updatedInfo) => {
    setUserInfo(updatedInfo);
    localStorage.setItem("userData", JSON.stringify(updatedInfo));
  };

  const handlePlatformUpdate = (updatedHandles) => {
    setPlatformHandles(updatedHandles);
    localStorage.setItem("platformHandles", JSON.stringify(updatedHandles));
  };

  return (
    <div className={styles.profilePage}>
      <Header />
      <ProfileHeader
        userInfo={userInfo}
        setUserInfo={handleProfileUpdate}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        profileImage={profileImage}
        setProfileImage={setProfileImage}
      />
      <UserDetails platformHandles={platformHandles} email={userInfo.email} />
      <ConnectionButtons
        platformHandles={platformHandles}
        setPlatformHandles={handlePlatformUpdate}
      />
    </div>
  );
};

export default Dash;
