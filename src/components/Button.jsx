function Button({ label, onClick, variant, disabled }) {
  return (
    <button
      className={`button ${variant}`}
      onClick={onClick}
      disabled={disabled} // ← ADD THIS
    >
      {label}
    </button>
  );
}

export default Button;
