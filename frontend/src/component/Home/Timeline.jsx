// Timeline.js
import React from 'react';
import TimelineItem from './Timelineitem';
import styles from '../Homecss/Timeline.module.css';

const Timeline = () => {
  const timelineData = [
    {
      id: 1,
      title: "LEETCODE",
      content: "Define project scope, objectives, and stakeholders. Conduct initial research and feasibility analysis.",
      position: "left",
      path: "/leet"
    },
    {
      id: 2,
      title: "CODEFORCE",
      content: "Develop detailed project plan, timeline, and resource allocation. Create wireframes and mockups.",
      position: "right",
      path: "/codeforce"
    },
    {
      id: 3,
      title: "GFG",
      content: "Implement core features and functionality. Conduct regular code reviews and internal testing.",
      position: "left",
      path: "/gfg"
      
    },
    {
      id: 4,
      title: "CODINGNINJAS",
      content: "Perform comprehensive QA testing, fix bugs, and deploy to production environment.",
      position: "right",
      path: "/codingninjas"
    }
  ];

  return (
    <div className={styles.timelineContainer}>
      <div className={styles.madeTitle}>MADE</div>
      <div className={styles.timeline}>
        {timelineData.map((item) => (
          <TimelineItem 
            key={item.id}
            title={item.title}
            content={item.content}
            position={item.position}
            path={item.path}
          />
        ))}
      </div>
    </div>  
  );
};

export default Timeline;
