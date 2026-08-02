import React, { useRef, useEffect } from "react";

type Props = {
  autoFocus?: boolean;
};

const Input: React.FC<Props> = ({ autoFocus = false }) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  return (
    <div
      className="flex justify-center items-center min-h-screen"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="relative w-64">
        <input
          ref={inputRef}
          type="text"
          placeholder="Search..."
          className="w-full h-12 px-4 pl-10 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <svg
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    </div>
  );
};

export default Input;
