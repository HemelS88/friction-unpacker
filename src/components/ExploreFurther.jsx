import { useState } from "react";
import Button from "./Button";
import ReflectionOutput from "./ReflectionOutput";
import PromptInput from "./PromptInput";
import { fetchReflection } from "../services/openaiService";

const exploreMap = {
  0: ["When do you most feel this friction?", "What usually triggers it?"],
  1: [
    "What pattern are you seeing in this type of friction?",
    "Have you felt this before in a different context?",
  ],
  2: [
    "What’s beneath that feeling?",
    "Does this feeling affect your motivation or focus?",
  ],
  3: [
    "How would that progress impact your mood or energy?",
    "What would be the first sign of progress?",
  ],
  4: [
    "What’s blocking you from doing that now?",
    "What would make that action easier?",
  ],
};

function ExploreFurther({ currentPromptIndex, onReturn }) {
  const [exploreIndex, setExploreIndex] = useState(0);
  const [inputText, setInputText] = useState("");
  const [showReflection, setShowReflection] = useState(false);
  const [reflectionText, setReflectionText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const questions = exploreMap[currentPromptIndex] || [];

  function handleInputChange(e) {
    setInputText(e.target.value);
  }

  async function handleSubmit() {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setReflectionText("Thinking...");
    setShowReflection(true);

    try {
      const reflection = await fetchReflection({
        question: questions[exploreIndex],
        userInput: inputText,
        stepIndex: exploreIndex,
        totalSteps: questions.length,
        isExplore: true, // exploring flow
      });

      setReflectionText(reflection);
    } catch (err) {
      console.error("GPT fetch failed (ExploreFurther):", err);
      setReflectionText("I'm having an issue right now — try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  function handleNextExplore() {
    setInputText("");
    setShowReflection(false);
    setExploreIndex((prev) => (prev + 1) % questions.length);
  }

  return (
    <>
      <h3>{questions[exploreIndex]}</h3>

      {!showReflection && (
        <>
          <PromptInput
            value={inputText}
            onChange={handleInputChange}
            onSubmit={handleSubmit}
            disabled={isLoading}
          />
          <Button
            label="Submit"
            onClick={handleSubmit}
            variant="primary"
            disabled={isLoading}
          />
        </>
      )}

      {showReflection && (
        <>
          <ReflectionOutput text={reflectionText} />

          <Button
            label="Next"
            onClick={onReturn}
            variant="primary"
            disabled={isLoading}
          />
          {exploreIndex < questions.length - 1 && (
            <Button
              label="Explore Further"
              onClick={handleNextExplore}
              variant="secondary"
              disabled={isLoading}
            />
          )}
        </>
      )}
    </>
  );
}

export default ExploreFurther;
