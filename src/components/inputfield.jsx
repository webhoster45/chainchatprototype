import React from "react";

export default function InputField({ label, value, onChange, placeholder, type = "text", className = "" }) {
  return (
    <div className={`flex flex-col ${className}`}>
      {label && <label className="mb-2 text-sm font-medium">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="input-cc"
      />
    </div>
  );
}
