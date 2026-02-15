import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import Header from "./component/Reuse/Header";
import MainContent from "./component/Home/MainContent";
import Timeline from "./component/Home/Timeline";
import Team from "./component/Reuse/Team";
import Footer from "./component/Reuse/Footer";
import LogSig from "./component/LogSig/LogSig";
import ResetPassword from "./component/LogSig/ResetPassword";
import Head from "./component/User/Head";
import Force from "./component/Web/CodeForcesProfile";
import Dash from "./component/Dashboard/Dash";
import GFG from "./component/Web/GFGProfile";
import Leet from "./component/Web/LeetCodeProfile";
import Ninja from "./component/Web/CodingNinjasProfile";
import Support from "./component/Home/SupportPage";
import TeamPage from "./component/Team/TeamPage";
import "./App.css";



const App = () => {
  return (
    <Router>
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/logsig" element={<LogSig/>} />
          <Route path="/user" element={<Head/>} />
          <Route path="/codeforce" element={<Force/>} />
          <Route path="/leet" element={<Leet/>} />
          <Route path="/gfg" element={<GFG/>} />
          <Route path="/codingninjas" element={<Ninja/>} />
          <Route path="/dash" element={<Dash/>} />
          <Route path="/support" element={<Support/>} />
          <Route path="/reset_password/:id/:token" element={<ResetPassword />} />
          <Route path="/team/:team" element={<TeamPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;


const HomePage = () => (
  <>
    <div className="line"></div>
    <div className="head">
      <Header />
      <MainContent />
    </div>
    <hr className="centered-hr" />
    <div className="section">
      <Timeline />
      <Team />
    </div>
    <div className="footer">
      <Footer />
    </div>
    
  </>
);