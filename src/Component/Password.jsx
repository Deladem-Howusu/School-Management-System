import { useState } from "react";
import { LucideEye, LucideEyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Password = () => {
  const [isPasswordActive, setIsPasswordActive] = useState(false);
  const [isConfirmPasswordActive, setIsConfirmPasswordActive] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleNext = () => {
    //e.preventDefault();
    navigate("/staff");
  };

  return (
    <div className="flex flex-col items-center justify-center  bg-[#FCFAFA] h-lvh gap-10">
      <h1 className="text-[30px] font-semibold text-[#4F4F4F] text-center">
        Deladem School. Choose your password
      </h1>
      <form className="flex flex-col gap-4 bg-white w-[512px] items-center justify-center p-20">
        <div className="flex flex-col">
          <label className="text-[#667085] text-[16px] font-medium w-[230px] ">
            Choose a password
          </label>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4 w-[350px]"
              required
              onFocus={() => setIsPasswordActive(true)}
            />
            {isPasswordActive &&
              (showPassword ? (
                <LucideEyeOff
                  className="text-[#667085] absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ) : (
                <LucideEye
                  className="text-[#667085] absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              ))}
          </div>
        </div>
        <div className="flex flex-col">
          <label className="text-[#667085] text-[16px] font-medium w-[230px] ">
            Confirm password
          </label>
          <div className="relative w-full">
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="border border-[#BDBDBD] rounded-[8px] h-[50px] px-4 w-[350px]"
              required
              onFocus={() => setIsConfirmPasswordActive(true)}
            />
            {isConfirmPasswordActive &&
              (showConfirmPassword ? (
                <LucideEyeOff
                  className="text-[#667085] absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              ) : (
                <LucideEye
                  className="text-[#667085] absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              ))}
          </div>
        </div>
        <p className="text-[#667085] text-[12px]">
          Must be at least 8 characters.
        </p>
        <button
          className="btn bg-[#2F80ED] text-white font-semibold text-[16px] rounded-[8px] w-full h-[50px] mt-6"
          onClick={() => handleNext()}
        >
          Next
        </button>
      </form>
    </div>
  );
};

export default Password;
