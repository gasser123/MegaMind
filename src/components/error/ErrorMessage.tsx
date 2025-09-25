interface ErrorMessageProps {
  message?: string;
  className?: string;
}

export default function ErrorMessage({
  message = "Something went wrong.",
  className = "",
}: ErrorMessageProps) {
  if (!message) return null;
  return (
    <div
      className={`rounded-md border border-destructive bg-destructive/10 text-destructive px-4 py-2 text-sm font-medium flex items-center gap-2 ${className}`}
      role="alert"
    >
      <svg
        className="w-4 h-4 text-destructive"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      {message}
    </div>
  );
}
