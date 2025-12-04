import React from "react";
import { LucideBell } from "lucide-react";

const NotificationIcon = () => {
  return (
    <button className="relative bg-transparent border-0 cursor-pointer">
      <LucideBell className="w-[22px] h-[25px] text-[#494949] font-light" />
      <div className="absolute top-0 right-0 bg-[#2D88D4] text-white text-[10px] font-bold rounded-full w-[12px] h-[12px] flex items-center justify-center"></div>
    </button>
  );
};

export default NotificationIcon;
