import React from "react";

const Logo = ({ size = "md" }) => {
  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  const textSizes = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Vector Chef Hat + AI Sparkle + Basil Leaf Mark */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://w3.org"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        {/* Rounded Squircle Badge */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="16"
          fill="#FFFFFF"
          stroke="#ECE4D8"
          strokeWidth="2.5"
        />

        {/* Chef Hat Puffy Top */}
        <path
          d="M21 37V34.5C16.5 33.5 13.5 29.5 14 25C14.5 20.8 18.2 17.8 22.4 18.2C24.2 14.4 28.2 12 32.5 12C36.8 12 40.7 14.4 42.5 18.1C46.7 17.7 50.4 20.7 50.9 24.9C51.4 29.4 48.4 33.4 44 34.5V37H21Z"
          fill="#C85A32"
          stroke="#231F20"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Inner Hat Fold Lines */}
        <path
          d="M23 26.5C24.5 28.5 27.5 29 29.5 27.5M33.5 28.5C35.5 29.5 38.5 29 40 27"
          stroke="#231F20"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Chef Hat Band */}
        <rect
          x="20"
          y="37"
          width="25"
          height="9"
          rx="2.5"
          fill="#C85A32"
          stroke="#231F20"
          strokeWidth="2.4"
        />
        <line
          x1="24"
          y1="41.5"
          x2="31"
          y2="41.5"
          stroke="#231F20"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Sage Green Basil Leaf */}
        <path
          d="M36 37C36 32.5 39.5 29.5 43.5 29.5C43.5 33.5 40.5 37 36 37Z"
          fill="#4A8B5C"
          stroke="#231F20"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Warm Gold AI Four-Point Sparkle */}
        <path
          d="M47 11L49.2 16.8L55 19L49.2 21.2L47 27L44.8 21.2L39 19L44.8 16.8L47 11Z"
          fill="#F4C150"
          stroke="#231F20"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      
    </div>
  );
};

export default Logo;
