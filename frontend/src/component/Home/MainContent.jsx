import React from 'react';
import '../Homecss/MainContent.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

const MainContent = () => {
  return (
    <div className="main-wrapper">
        <main className="main-content">
        <p className="tagline">We are</p>
        <h1 className="brand">MADE</h1>
        <p className="subtitle">A PROGRESSIVE<br />WEB DEVELOPMENT<br />STUDIO</p>
      </main>

      <aside className="socials">
        <a href="#" className="fab fa-facebook"></a>
        <a href="#" className="fab fa-twitter"></a>
        <a href="#" className="fab fa-telegram"></a>
      </aside>

      <div className="scroll-text">Scroll</div>
    </div>
  );
};

export default MainContent;
