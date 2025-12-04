import React from "react";

const Button = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`py-2 cursor-pointer text-[14px] rounded-[8px] font-semibold ${"bg-[#509CDB] text-white hover:bg-[#5059db]"} ${
        children === "Add Teachers" ? "text-[14px] font-semibold px-5" : "px-8 "
      }`}
    >
      {children}
    </button>
  );
};

export default Button;
