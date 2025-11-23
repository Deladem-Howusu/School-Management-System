import React, { useState } from "react";
import NotificationIcon from "../../utilities/Notification";
import Button from "../../utilities/Button";
import { LucideChevronDown, LucideSearch } from "lucide-react";
import SupportButton from "../../utilities/supportButton";

import ModalStudent from "../ModalStudent";

const NoStudent = ({ addStudent }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative">
        <nav className="flex justify-between px-10 py-5">
          <div></div>
          <div className="flex gap-5">
            <NotificationIcon />
            <p className="cursor-pointer text-[14px] font-semibold">Log out</p>
          </div>
        </nav>
        <div className="flex justify-between px-15 py-3">
          <p className="font-semibold text-[#4F4F4F] text-[16px]">Students</p>
          <div className="flex gap-4 items-center justify-center">
            <p className="font-semibold text-[14px] text-[#2671B1] cursor-pointer ">
              Export CSV
            </p>
            <Button onClick={() => setOpen(!open)}>Add Student</Button>
          </div>
        </div>
        <div className="flex  items-center gap-5 w-full">
          <label className="flex gap-4 items-center text-[14px] font-medium text-[#C4C4C4] pl-15">
            <p>Add filter</p>
            <LucideChevronDown className="w-4 text-gray-400" />
          </label>
          <div className="relative">
            <LucideSearch className="absolute w-4 left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for student by name or email"
              className="pl-10 text-[14px] border-0 bg-[#FCFAFA] rounded py-4 w-222 text-[#8A8A8A] font-semibold"
            />
          </div>
        </div>
        <div className="flex relative  flex-col justify-center  bg-[#FCFAFA] mt-7 items-center w-250 ml-15 h-[380px] text-[#4F4F4F] text-center">
          <img src="/no notification.png" alt="error" className=" py-2" />
          <div>
            <h1 className="text-[28px] font-semibold ">
              No student at this time
            </h1>
            <p className="text-[14px] font-medium">
              Student will appear here after they enroll in your school.{" "}
            </p>
            <SupportButton children={`right-10 top-70  text-left w-50`} />
          </div>
        </div>
        {open && (
          <div
            onClick={() => setOpen(false)}
            className="absolute bg-black opacity-25 h-lvh w-full top-0 -z-0"
          ></div>
        )}
        {open && <ModalStudent addStudent={addStudent} />}
      </div>
    </>
  );
};

export default NoStudent;
