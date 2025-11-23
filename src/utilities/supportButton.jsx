import {
  LucideChevronDown,
  LucideChevronUp,
  LucideHeadset,
} from "lucide-react";
import { useState } from "react";

const SupportButton = ({ children }) => {
  const [openSupport, setOpenSupport] = useState(false);
  return (
    <div className={`h-[50px] absolute ${children} `}>
      <button
        onClick={() => setOpenSupport(!openSupport)}
        className="flex bg-[#152259] border-0 px-5 py-3 rounded-4xl text-white gap-3 cursor-pointer "
      >
        <LucideHeadset className="w-[15px]" />
        <p className="text-[14px]">Support</p>
        {openSupport ? (
          <LucideChevronUp className="ml-3 w-[15px]" />
        ) : (
          <LucideChevronDown className="ml-3 w-[15px]" />
        )}
      </button>
      {openSupport && (
        <ul className="support bg-[#fffcfc] w-[194px] mt-2 font-semibold text-[12px] text-[#424242]">
          <li className="px-6 py-4">Find answers</li>
          <li className="px-6 py-4">Contact us</li>
          <li className="px-6 py-4">Suggest an improvement</li>
          <li className="px-6 py-4">Support Page</li>
        </ul>
      )}
    </div>
  );
};

export default SupportButton;
