import React, { useEffect, useState } from 'react';
import { fetchTeamMembers } from '../../api/userApi';
import MemberCard from './MemberCard';
import styles from './Page.module.css';

const TeamMembersPage = ({ team }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const getMembers = async () => {
      try {
        const data = await fetchTeamMembers(team);
        setMembers(data);
      } catch (err) {
        setError(err.error || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    getMembers();
  }, [team]);

  if (loading) return <div className={styles.loading}>Loading team members...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.pageContainer}>
      <h1 className={`${styles.pageTitle} ${team === 'red' ? styles.redTitle : styles.blueTitle} ${styles.animatedGradient}`}>
        {team} Team Members
      </h1>
      <div className={styles.membersWrapper}>
        {members.length === 0 ? (
          <p>No members found.</p>
        ) : (
          members.map((member) => (
            <MemberCard
              key={member._id}
              username={member.username}
              rank={member.rank}
              totalQ={member.totalQ}
              team={team}
              bio={member.bio}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TeamMembersPage;