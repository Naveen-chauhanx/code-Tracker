import React, { useEffect } from 'react';
import styles from '../Usercss/PlatformCard.module.css';
import LeetCode from "../Web/leetcode";
import GFG from "../Web/gfg";
import Codeforces from "../Web/codeforces";
import CodingNinjas from "../Web/codingninjas";
import { useState } from 'react';
import { platformApi } from '../../api/api';

const PlatformCard = ({ name, username, rank, onExploreClick, isActive, }) => {
  const [totalQuestion, setTotalQuestion] = useState(0);

  const handleClick = () => {
    onExploreClick(name, username);
  };

  const updatePlatformQuestions = async (platformName, count) => {
    try {
      const updateData = {
        [`${platformName.toLowerCase()}.totalQuestions`]: count
      };
      await platformApi.updatePlatformHandles(updateData);
    } catch (error) {
      console.error('Failed to update platform questions:', error);
    }
  };

  const renderPlatformComponent = () => {
    switch (name) {
      case "LeetCode":
        return <LeetCode 
                 username={username} 
                 TQ={(count) => {
                   setTotalQuestion(count);
                   updatePlatformQuestions('leetcode', count);
                 }}
               />;
      case "GeeksforGeeks":
        return <GFG 
                 handle={username} 
                 TQ={(count) => {
                   setTotalQuestion(count);
                   updatePlatformQuestions('gfg', count);
                 }}
               />;
      case "Codeforce":
        return <Codeforces 
                 handle={username} 
                 TQ={(count) => {
                   setTotalQuestion(count);
                   updatePlatformQuestions('codeforce', count);
                 }}
               />;
      case "CodingNinjas":
        return <CodingNinjas 
                 username={username} 
                 TQ={(count) => {
                   setTotalQuestion(count);
                   updatePlatformQuestions('codingninja', count);
                 }}
               />;
      default:
        return null;
    }
  };

  useEffect(() => {
    console.log("Total Questions:", totalQuestion);
  }, [totalQuestion]);
  
  return (
    <div className={styles.platform}>
      <label>{name}</label>
      <div 
        className={styles['input-box']} 
        onClick={handleClick} 
        role="button" 
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      >
        <div className={styles.name}>{username}</div>
        <div className={styles.rank}>Rank {rank}</div>
      </div>

      {isActive && (
        <div className={styles.activePlatformContainer}>
          {renderPlatformComponent()}
        </div>
      )}
    </div>
  );
};

export default PlatformCard;