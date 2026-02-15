import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import TeamMembersPage from './TeamMembersPage';
import TeamHeader from './TeamHeader';
import styles from './Page.module.css';
import Header from '../Reuse/Header';
import { fetchTeamMembers, fetchTeamStats } from '../../api/userApi';

const TeamPage = () => {
  const { team } = useParams();
  const [teamStats, setTeamStats] = useState({
    teamRank: 0,
    teamTotalQ: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all team stats first
        const allTeams = await fetchTeamStats();
        
        // Find our team's data
        const currentTeam = allTeams.find(t => t._id === team);
        
        if (currentTeam) {
          // Then fetch team members to calculate total questions
          const members = await fetchTeamMembers(team);
          const totalQ = members.reduce((sum, member) => sum + (member.totalQ || 0), 0);
          
          setTeamStats({
            teamRank: currentTeam.rank,
            teamTotalQ: totalQ
          });
        }
      } catch (error) {
        console.error('Error fetching team data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [team]);

  if (loading) return <div className={styles.loading}>Loading team stats...</div>;

  return (
    <div className={styles.pageContainer}>
      <Header />
      <TeamHeader 
        team={team} 
        teamRank={teamStats.teamRank} 
        teamTotalQ={teamStats.teamTotalQ} 
      />
      <TeamMembersPage team={team} />
    </div>
  );
};

export default TeamPage;