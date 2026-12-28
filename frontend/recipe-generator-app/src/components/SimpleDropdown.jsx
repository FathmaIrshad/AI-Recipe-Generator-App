import React, { useState } from "react";

const SimpleDropdown = ({ value, onChange, items }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex-1 min-w-0">
      {/* Selected Box */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-white border border-[#E7E2DA] rounded-xl px-2.5 py-2 text-xs sm:text-sm font-medium overflow-hidden"
      >
        {value} ▾
      </button>

      {/* Dropdown List (Exact same text-xs sm:text-sm font size) */}
      {open && (
        <div className="absolute left-0 right-0 mt-1 z-30 bg-white border border-[#E7E2DA] rounded-xl shadow-md overflow-hidden">
          {items.map((item) => (
            <div
              key={item}
              onClick={() => {
                onChange(item);
                setOpen(false);
              }}
              className="px-3 py-2 text-xs sm:text-sm hover:bg-[#FAF6F0] cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SimpleDropdown;
