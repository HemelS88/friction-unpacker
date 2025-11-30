//Handles the users input to a given prompt
//Will be added to PromptBlock
//May form part of the Summary later

function PromptInput({ value, onChange, onSubmit, disabled = false }) {
  return (
    <textarea
      className="prompt-input"
      placeholder="Type your response..."
      value={value}
      onChange={onChange}
      onKeyDown={(e) => e.key === "Enter" && onSubmit()}
      disabled={disabled}
    />
  );
}

export default PromptInput;
