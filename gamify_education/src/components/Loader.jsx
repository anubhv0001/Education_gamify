import React from "react";

export default function Loader({ small }) {
  return (
    <div className={`flex items-center justify-center ${small ? "h-8" : "h-32"}`}>
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );
}
