import React from "react";
import { useNavigate } from "react-router-dom";

const StaffSetUp = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    //e.preventDefault();
    navigate("/layout");
  };
  return (
    <div className="flex flex-col items-center justify-center bg-[#FCFAFA] h-lvh gap-10">
      <h1 className="text-[36px] font-semibold text-[#4F4F4F]">
        Deladem school. Choose your staffs
      </h1>
      <form className="bg-white w-[480px] p-10 shadow">
        <div className="flex flex-col gap-4">
          <input
            type="number"
            placeholder="Number of Staff"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4"
          />
          <input
            type="number"
            placeholder="School address"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4"
          />
        </div>
        <button
          onClick={() => handleNext()}
          className="btn bg-[#2F80ED] text-white font-semibold text-[16px] rounded-[8px] w-full h-[50px] mt-6"
        >
          Submit
        </button>
        <p className="text-[#667085] text-[12px] text-center pt-4">
          Must be at least 8 characters.
        </p>
      </form>
    </div>
  );
};

export default StaffSetUp;
