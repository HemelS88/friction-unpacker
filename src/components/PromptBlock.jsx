import { useState } from "react";
import PromptInput from "./PromptInput";
import Button from "./Button";
import ReflectionOutput from "./ReflectionOutput";
import PromptList from "./PromptList";
import ExploreFurther from "./ExploreFurther";
import { fetchReflection } from "../services/openaiService";

function PromptBlock() {
  const [inputText, setInputText] = useState("");
  const [showReflection, setShowReflection] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reflectionText, setReflectionText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const promptFlow = [
    "I'm feeling friction",
    "What kind of friction are you feeling?",
    "How does this friction make you feel?",
    "What would progress look like here?",
    "What's one visible action you could take next?",
  ];

  const [isExploring, setIsExploring] = useState(false);

  function handleInputChange(e) {
    setInputText(e.target.value);
  }

  async function handleSubmit() {
    if (!inputText.trim()) return; // avoid empty submits
    setIsLoading(true);
    setReflectionText("Thinking...");
    setShowReflection(true);
    setHasSubmitted(true);

    try {
      const reflection = await fetchReflection({
        question: promptFlow[currentIndex],
        userInput: inputText,
        stepIndex: currentIndex,
        totalSteps: promptFlow.length,
        isExplore: false,
      });

      setReflectionText(reflection);
    } catch (err) {
      console.error("GPT fetch failed (PromptBlock):", err);
      setReflectionText("I'm having an issue right now — try again later.");
    } finally {
      setIsLoading(false); // always runs, success or failure
    }
  }

  function handleNext() {
    setShowReflection(false);
    setInputText("");
    setCurrentIndex((prev) => prev + 1);
    setHasSubmitted(false);
  }

  function handleExplore() {
    setIsExploring(true);
  }

  function handleReturnFromExplore() {
    setIsExploring(false);
    setShowReflection(false);
    setInputText("");
    setCurrentIndex((prev) => prev + 1);
  }

  async function handleListSubmit({ type, extra }) {
    if (!type && !extra.trim()) return; // prevent empty submits

    setIsLoading(true);
    setReflectionText("Thinking...");
    setShowReflection(true);

    try {
      const reflection = await fetchReflection({
        question: promptFlow[currentIndex],
        userInput: `${type}${extra ? ` – ${extra}` : ""}`,
        stepIndex: currentIndex,
        totalSteps: promptFlow.length,
        isExplore: false,
      });

      setReflectionText(reflection);
      setHasSubmitted(true);
    } catch (err) {
      console.error("GPT fetch failed (handleListSubmit):", err);
      setReflectionText("I'm having an issue right now — try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  if (isExploring) {
    return (
      <ExploreFurther
        currentPromptIndex={currentIndex}
        onReturn={handleReturnFromExplore}
      />
    );
  }

  // Final summary screen
  if (currentIndex === promptFlow.length) {
    return <ReflectionOutput text={reflectionText} />;
  }

  return (
    <>
      <h2>{promptFlow[currentIndex]}</h2>

      {currentIndex === 1 ? (
        <PromptList onSubmit={handleListSubmit} />
      ) : (
        <PromptInput
          value={inputText}
          onChange={handleInputChange}
          onSubmit={handleSubmit}
          disabled={isLoading}
        />
      )}

      {currentIndex === 0 && (
        <Button
          label="Let's go"
          onClick={handleNext}
          variant="primary"
          disabled={isLoading}
        />
      )}

      {!hasSubmitted &&
        !showReflection &&
        currentIndex > 0 &&
        currentIndex !== 1 && (
          <Button
            label="Submit"
            onClick={handleSubmit}
            variant="primary"
            disabled={isLoading}
          />
        )}

      {showReflection && (
        <>
          <ReflectionOutput text={reflectionText} />

          <Button
            label="Next"
            onClick={handleNext}
            variant="primary"
            disabled={isLoading}
          />

          <Button
            label="Explore Further"
            onClick={handleExplore}
            variant="secondary"
            disabled={isLoading}
          />
        </>
      )}
    </>
  );
}

export default PromptBlock;
