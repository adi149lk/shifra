import React, { useContext } from "react";
import { FaMicrophone } from "react-icons/fa";
import "./App.css";
import { dataContext } from "./context/UserContext";
import Pic from "./context/components/Pic";

const App = () => {
  const {
    speak,
    recognition,
    speaking,
    setSpeaking,
    text,
    setText,
    ai,
    setAi,
  } = useContext(dataContext);
  //  speak("hello aditya");

  return (
    <div className="main">
      <img src="ai.png" id="shifra" />
      <span>Hey I'm shifra how can i help you..</span>
      {!speaking ? (
        <button
          onClick={() => {
            recognition.start();
            setSpeaking(true);
            setText("listening...");
          }}
        >
          click me <FaMicrophone />
        </button>
      ) : (
        <div className="response">
          <Pic ai={ai} text={text} />
        </div>
      )}
    </div>
  );
};

export default App;
