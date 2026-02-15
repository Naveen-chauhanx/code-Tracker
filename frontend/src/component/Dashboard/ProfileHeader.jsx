import React, { useRef, useState, useEffect } from "react";
import styles from "../Dashboardcss/Dash.module.css";
import defaultDp from "../../resources/images.jpeg";
import api, { authApi } from "../../api/api";

const ProfileHeader = ({ userInfo, setUserInfo, isEditing, setIsEditing, profileImage, setProfileImage }) => {
  const fileInputRef = useRef(null);
  const [tempUserInfo, setTempUserInfo] = useState(userInfo);
  const [tempProfileImage, setTempProfileImage] = useState(profileImage);
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isEditing) {
      setTempUserInfo(userInfo);
      setTempProfileImage(profileImage);
      setPassword("");
      setError("");
    }
  }, [isEditing]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "password") {
      setPassword(value);
    } else {
      setUserInfo(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleCancel = () => {
    setUserInfo(tempUserInfo);
    setProfileImage(tempProfileImage);
    setIsEditing(false);
  };

  const handleToggleEdit = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    if (!password) {
      setError("Password is required to save changes");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const passwordValid = await verifyPassword(password);
      if (!passwordValid) {
        setError("Incorrect password");
        setIsLoading(false);
        return;
      }

      if (userInfo.username !== tempUserInfo.username) {
        const usernameAvailable = await checkUsername(userInfo.username);
        if (!usernameAvailable) {
          setError("Username already taken");
          setIsLoading(false);
          return;
        }
      }

      const updateData = {};
      if (userInfo.name !== tempUserInfo.name) updateData.name = userInfo.name;
      if (userInfo.username !== tempUserInfo.username) updateData.username = userInfo.username;
      if (userInfo.bio !== tempUserInfo.bio) updateData.bio = userInfo.bio;
      if (profileImage !== tempProfileImage) updateData.profileImage = profileImage;

      if (Object.keys(updateData).length > 0) {
        await updateProfile(updateData);
      }

      localStorage.setItem("userData", JSON.stringify({ ...userInfo, profileImage }));
      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  const verifyPassword = async (password) => {
    try {
      const response = await authApi.login({
        email: userInfo.email,
        password
      });

      authApi.setAuthToken(response.token);
      localStorage.setItem("token", response.token);

      return !!response.token;
    } catch (err) {
      return false;
    }
  };

  const checkUsername = async (username) => {
    try {
      const response = await api.get(`/check-username?username=${username}`);
      return response.available;
    } catch (err) {
      return false;
    }
  };

  const updateProfile = async (updateData) => {
    await api.put("/profile", updateData);
  };

  return (
    <div className={styles.profileHeader}>
      <div className={styles.imageContainer}>
        <img
          src={profileImage || defaultDp}
          alt="User Profile"
          className={styles.profileImage}
        />
        {isEditing && (
          <>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className={styles.fileInput}
            />
            <button
              onClick={() => fileInputRef.current.click()}
              className={styles.changeImageBtn}
            >
              Change Photo
            </button>
          </>
        )}
      </div>

      <div className={styles.profileInfo}>
        {isEditing ? (
          <>
            <input
              type="text"
              name="name"
              value={userInfo.name}
              onChange={handleInputChange}
              className={styles.profileInput}
              placeholder="Full Name"
            />
            <input
              type="text"
              name="username"
              value={userInfo.username}
              onChange={handleInputChange}
              className={styles.profileInput}
              placeholder="Username"
            />
            <input
              type="password"
              name="password"
              value={password}
              onChange={handleInputChange}
              className={styles.profileInput}
              placeholder="Current Password"
              required
            />
            {error && <p className={styles.errorMessage}>{error}</p>}
          </>
        ) : (
          <>
            <h1 className={styles.profileName}>
              {userInfo.name || "N/A"}
            </h1>
            <h2 className={styles.profileUsername}>
              {userInfo.username ? `@${userInfo.username}` : "N/A"}
            </h2>
          </>
        )}
      </div>

      <div className={styles.headerActions}>
        <div className={styles.buttonGroup}>
          <button 
            onClick={handleToggleEdit} 
            className={styles.editButton}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : isEditing ? "Save Profile" : "Edit Profile"}
          </button>
          {isEditing && (
            <button 
              onClick={handleCancel} 
              className={styles.cancelButton}
              disabled={isLoading}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className={styles.bioSection}>
        {isEditing ? (
          <textarea
            name="bio"
            value={userInfo.bio}
            onChange={handleInputChange}
            className={styles.bioInput}
            placeholder="Tell us about yourself..."
          />
        ) : (
          <p className={styles.profileBio}>
            {userInfo.bio || "Tell us about yourself..."}
          </p>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
