interface ErrorMessageProps {
  message: string;
  onRetry?: () => void; // a function prop: the parent decides what "retry" does
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    // role="alert" makes screen readers read the error out immediately
    <div className="error-message" role="alert">
      <p>{message}</p>
      {/* Only show the button if a retry function was passed in */}
      {onRetry && (
        <button type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;