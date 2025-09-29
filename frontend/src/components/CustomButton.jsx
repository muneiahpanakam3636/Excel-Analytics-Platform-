import React from "react";

const CustomButton = ({ label, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded ${className}`}
    >
      {label}
    </button>
  );
};

export default CustomButton;
