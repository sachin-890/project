import { useState } from "react";
import "./App.css";

export default function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="container">
      <h1>Congratulations for becoming my friend</h1>
      <h2>Dear My Dihana</h2>

      {!accepted ? (
        <>
          <p>Agar aapko pasand nahi tho NO dabaye</p>
          <div className="buttons">
            <button className="yes" onClick={() => setAccepted(true)}>
              Yes ❤️
            </button>
            <button
              className="no"
              onMouseOver={(e) => {
                const x = Math.random() * 300 - 150;
                const y = Math.random() * 300 - 150;
                e.target.style.transform = `translate(${x}px, ${y}px)`;
              }}
            >
              No 😜
            </button>
          </div>
        </>
      ) : (
        <div className="message">
          <h2>I Love You So Much ❤️</h2>
          <p>You are the best thing in my life 💕</p>
        </div>
      )}
    </div>
  );
}