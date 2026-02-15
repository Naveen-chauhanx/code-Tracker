import React from "react";
import { Link } from "react-router-dom";
import "../Reusecss/Team.css";

const Team = () => {
  return (
    <>
      <hr className="centered-hr" />
      <div className="row-container">
        <div className="column blue-team">
          <h2>Blue Team</h2>
          <p>
            This is the Blue Team’s content, focused on defense and detection.
          </p>
          <Link to="/team/blue">
            <button className="action-btn blue-btn">Explore</button>
          </Link>
        </div>
        <div className="column red-team">
          <h2>Red Team</h2>
          <p>This is the Red Team’s content, focused on offensive security.</p>
          <Link to="/team/red">
            <button className="action-btn red-btn">Explore</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Team;
