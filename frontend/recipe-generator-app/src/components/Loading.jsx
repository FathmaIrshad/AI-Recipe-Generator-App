import React from 'react'

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-3">
      <div className="w-10 h-10 border-4 border-[#ECE4D8] border-t-[#C85A32] rounded-full animate-spin" />
      <p className="text-sm font-semibold text-[#78716C]">Loading</p>
    </div>
  )
}

export default Loading