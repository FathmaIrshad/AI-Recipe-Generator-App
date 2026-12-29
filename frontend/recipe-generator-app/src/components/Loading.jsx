import React from 'react'

const Loading = ({ text = "Cooking up recipe ideas... (First request may take ~30s)" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-3 text-center px-4">
      <div className="w-10 h-10 border-4 border-[#ECE4D8] border-t-[#C85A32] rounded-full animate-spin" />
      <p className="text-sm font-semibold text-[#78716C]">{text}</p>
    </div>
  );
};

export default Loading