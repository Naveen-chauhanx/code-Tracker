import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import styles from "../Reusecss/Footer.module.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <hr className={styles.centeredHr} />
      <div className={styles.footerLogo}>MADE</div>
      <ul className={styles.footerNav}>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/support">About</a>
        </li>
        <li>
          <Link to="/support#services">Services</Link>
        </li>
        <li>
          <Link to="/support#blog">Blog</Link>
        </li>
        <li>
          <Link to="/support#contact">Contact</Link>
        </li>
      </ul>
      <div className={styles.footerSocial}>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-twitter"></i>
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-linkedin-in"></i>
        </a>
      </div>
      <p className={styles.footerCopy}>
        © 2019 All rights reserved.{" "}
        <span className={styles.highlight}>
          MADE Computative Programming Tracker
        </span>
      </p>
    </footer>
  );
};

export default Footer;
