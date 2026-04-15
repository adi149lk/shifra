import React, { createContext, useState } from "react";
import run from "../gemini";
export const dataContext = createContext();
function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
const sites = {
  youtube: "https://www.youtube.com/",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
};

const UserContext = ({ children }) => {
  const [speaking, setSpeaking] = useState(false);
  const [text, setText] = useState("listening...");
  const [ai, setAi] = useState(false);
  function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.volume = 1;
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.lang = "hi-GB";
    window.speechSynthesis.speak(text_speak);
  }
  async function aiResponse(prompt) {
    let b = await run(prompt);
    const a = b.replace(/\*/g, "").replace(/google/gi, "Aditya Panda");
    console.log(a);
    speak(a);
    setText(a);
    setAi(true);
    await wait(6000);
    setSpeaking(false);
    setAi(false);
  }
  let SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = new SpeechRecognition();
  recognition.onresult = (e) => {
    let tex = e.results[0][0].transcript;
    console.log(tex);
    setText(tex);
    takeCommand(tex.toLowerCase());
  };
  function takeCommand(command) {
    let opened = false;

    for (let site in sites) {
      if (command.includes("open") && command.includes(site)) {
        window.open(sites[site], "_blank");
        speak(`opening ${site}`);
        setText(`opening ${site}..`);
        setTimeout(() => setSpeaking(false), 2000);
        opened = true;
        break;
      }
    }

    if (!opened) {
      aiResponse(command);
    }
  }

  const value = {
    speak,
    recognition,
    speaking,
    setSpeaking,
    text,
    setText,
    ai,
    setAi,
  };
  return <dataContext.Provider value={value}>{children}</dataContext.Provider>;
};

export default UserContext;
