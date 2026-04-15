import React, { useContext } from "react";
import "./Pic.css";
import { dataContext } from "../UserContext";

const Pic = ({ ai, text }) => {
  return (
    <div className="responsee">
      {!ai ? (
        <img src="speak.gif" id="speaking"></img>
      ) : (
        <img src="aiVoice.gif" id="ai"></img>
      )}
      <p>{text}</p>
    </div>
  );
};

export default Pic;
