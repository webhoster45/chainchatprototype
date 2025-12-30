import React from "react";

export default function Button({ children, type = "button", disabled = false, onClick, className = "" }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-lg py-2 px-4 font-semibold transition-all duration-150 focus:outline-none
        ${disabled ? "bg-gray-300 text-gray-600 cursor-not-allowed" : "bg-[var(--cc-blue)] text-white hover:brightness-95"}
        ${className}`}
    >
      {children}
    </button>
  );
}
