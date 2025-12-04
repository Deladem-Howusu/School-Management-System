import React, { useState } from "react";
import SupportButton from "../../utilities/supportButton";
import NotificationIcon from "../../utilities/Notification";
import Button from "../../utilities/Button";
import {
  LucideGraduationCap,
  LucideLandmark,
  LucideUserRoundPlus,
} from "lucide-react";
import Logout from "../Logout";
import { useNavigate } from "react-router-dom";
const Dashboard = () => {
  const [logout, setlogout] = useState(false);

  const navigate = useNavigate();

  const onConfirm = () => {
    navigate("/login");
  };
  oncancel = () => {
    setlogout(false);
  };
  return (
    <>
      <nav className="bg-[#FCFAFA] flex justify-between px-10 py-6 shadow">
        <div className="text-[16px]">
          <p className="text-[#424242] font-semibold">
            Learn how to launch faster
          </p>
          <span className="text-[#424242]">
            watch our webinar for tips from our expert and get limited time
            offer
          </span>
        </div>
        <div className="flex items-center justify-center gap-5">
          <NotificationIcon />
          <Button onClick={() => setlogout(!logout)}>Log out</Button>
        </div>
      </nav>
      <div className="pl-20 relative">
        <h1 className="text-[28px] font-semibold text-[#4F4F4F] p-8 pb-2">
          Welcome to your dashboard, Deladem School
        </h1>
        <p className="text-[16px] font-semibold text-[#4F4F4F] p-3 pl-30">
          Uyo/school/@teachable.com
        </p>
        <div>
          <div className="flex pl-30 p-5 gap-8">
            <LucideUserRoundPlus className="bg-[#EFF3FA] rounded-2xl w-[40px] h-[40px] text-[#13296A] font-light p-2" />
            <div>
              <h1 className="text-[24px] text-[#4F4F4F] font-medium">
                Add other admins
              </h1>
              <p className="text-[14px] text-[#4F4F4F] w-120">
                Create rich course content and coaching products for your
                students. When you give them a pricing plan, they’ll appear on
                your site!
              </p>
            </div>
          </div>
          <div className="flex pl-30 p-5 gap-8">
            <LucideLandmark className="bg-[#EFF3FA] rounded-2xl w-[40px] h-[40px] text-[#13296A] font-light p-2" />
            <div>
              <h1 className="text-[24px] text-[#4F4F4F] font-medium">
                Add classes
              </h1>
              <p className="text-[14px] text-[#4F4F4F] w-120">
                Create rich course content and coaching products for your
                students. When you give them a pricing plan, they’ll appear on
                your site!
              </p>
            </div>
          </div>
          <div className="flex pl-30 p-5 gap-8">
            <LucideGraduationCap className="bg-[#EFF3FA] rounded-2xl w-[40px] h-[40px] text-[#13296A] font-light p-2" />
            <div>
              <h1 className="text-[24px] text-[#4F4F4F] font-medium">
                Add students
              </h1>
              <p className="text-[14px] text-[#4F4F4F] w-120">
                Create rich course content and coaching products for your
                students. When you give them a pricing plan, they’ll appear on
                your site!
              </p>
            </div>
          </div>
        </div>
        <SupportButton children={"top-80 w-[50px] right-50"} />
      </div>
      {logout && (
        <Logout
          onConfirm={onConfirm}
          onCancel={oncancel}
          message={"Are you sure you want to logout?"}
          text={"Logout"}
        />
      )}
    </>
  );
};

export default Dashboard;
