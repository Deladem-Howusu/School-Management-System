import React from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  const handleNext = () => {
    //e.preventDefault();
    navigate("/password");
  };

  return (
    <div className="flex flex-col justify-center items-center bg-[#FCFAFA] h-lvh gap-10">
      <h1 className="text-[36px] font-semibold text-[#4F4F4F]">
        Welcome, create your school account
      </h1>

      <form className=" bg-white w-[480px] p-10 shadow">
        <div className="flex justify-center">
          <p className="text-[#667085] text-[16px] font-medium w-[230px] text-center">
            It is our great pleasure to have you on board!{" "}
          </p>
        </div>
        <div className="flex flex-col gap-4 mt-8">
          <input
            type="text"
            placeholder="Enter Name of Admin"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4"
          />
          <input
            type="text"
            placeholder="Enter Name of School"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4"
          />
          <input
            type="email"
            placeholder="Enter School Email Address"
            className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4"
          />
        </div>
        <button
          onClick={() => handleNext()}
          className="btn bg-[#2F80ED]  text-white font-semibold text-[16px] rounded-[8px] w-full h-[50px] mt-6"
        >
          Next
        </button>

        <p className="text-[#667085] mt-3 text-center">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-[#2F80ED] font-medium hover:underline"
          >
            Login
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
