import React from 'react';
import styles from '../Usercss/Head.module.css';
import Heade from './Heade';
import Header from '../Reuse/Header'
import Footer from '../Reuse/Footer';
import Team from '../Reuse/Team'
import ProfileCard from './ProfileCard';

function Head() {
  return (
    <div className={styles.app}>
      <Header/>
      <Heade />
      <ProfileCard />
      <Team/>
      <Footer/>
    </div>
  );
}

export default Head;
