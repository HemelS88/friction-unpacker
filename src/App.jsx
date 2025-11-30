import { useState } from "react";
import "./styles/styles.css";
import PromptBlock from "./components/PromptBlock";

function App() {
  const [formVisible, setFormVisible] = useState(false);

  return (
    <>
      <h1>Friction Unpacking App</h1>
      <PromptBlock />

      {formVisible && <p>Form would show here...</p>}
    </>
  );
}

export default App;
