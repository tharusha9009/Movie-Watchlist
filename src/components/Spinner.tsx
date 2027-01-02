interface SpinnerProps {
  label?: string; // "?" makes it optional
}

// The default value is used when no label is passed.
function Spinner({ label = 'Loading…' }: SpinnerProps) {
  return (
    // role="status" + aria-live: screen readers announce "Loading…"
    <div className="spinner-wrapper" role="status" aria-live="polite">
      {/* aria-hidden: the spinning circle is decoration, so don't read it out */}
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export default Spinner;