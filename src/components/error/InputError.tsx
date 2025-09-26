import React from "react";

interface InputErrorProps {
  message?: string[];
  className?: string;
}

const InputError: React.FC<InputErrorProps> = ({ message, className = "" }) => {
  if (!message) return null;
  return (
    <div
      className={`mt-1 text-sm text-destructive flex items-center gap-1 ${className}`}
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
      {message.join(" ")}
    </div>
  );
};

export default InputError;
