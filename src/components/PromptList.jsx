import { useState } from "react";
import Button from "./Button";

// Full list of friction types
const fullFrictionList = [
  "Overwhelm",
  "Perfectionism",
  "Lack of clarity",
  "Fear of failure",
  "Distraction",
  "Low energy",
  "Too many options",
  "Unclear priorities",
  "Doubt",
  "Procrastination",
];

// Shuffle utility
function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function PromptList({ onSubmit }) {
  // Generate 5 random items + "Other"
  const [randomList] = useState(() => {
    const shuffled = shuffleArray(fullFrictionList);
    return [...shuffled.slice(0, 5), "Other"];
  });

  const [inputText, setInputText] = useState("");

  function handleSubmit() {
    if (!inputText.trim()) return; // prevent empty submit
    onSubmit({ type: inputText, extra: "" });
  }

  return (
    <div>
      <ol>
        {randomList.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ol>

      <textarea
        className="prompt-input"
        placeholder="You can enter a number, a friction type, or describe it in your own words..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{
          display: "block",
          width: "100%",
          marginTop: "1rem",
          marginBottom: "1rem",
        }}
      />

      <Button label="Submit" onClick={handleSubmit} variant="primary" />
    </div>
  );
}

export default PromptList;
