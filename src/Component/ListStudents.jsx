import Teachers from "./Pages/NoTeachers";
import { LucideChevronDown, LucideSearch } from "lucide-react";
import Button from "../utilities/Button";
import NotificationIcon from "../utilities/Notification";
import Modal from "./Modal";
import ModalStudent from "./ModalStudent";

const ListStudent = ({ children, open, setOpen }) => {
  return (
    <div className="w-full relative">
      <nav className="flex justify-between px-10 py-5 mx-5 mb-10">
        <div>
          <div className="flex gap-4 items-center justify-center">
            <p className="font-semibold text-[14px] text-[#2671B1] cursor-pointer ">
              Export CSV
            </p>
            <Button onClick={() => setOpen(!open)}>Add Student</Button>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <NotificationIcon />
          <p className="cursor-pointer text-[14px] font-semibold">Log out</p>
        </div>
      </nav>
      <div className="flex  items-center gap-5 w-full my-10">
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
      <table className="w-[90%] ml-12 bg-white border-0 ">
        <thead>
          <tr className="bg-white">
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
              Name
            </th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
              Student id
            </th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
              Email Address
            </th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
              Class
            </th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600">
              Gender
            </th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600"></th>
            <th className="py-3 px-6 text-left text-sm font-semibold text-gray-600"></th>
          </tr>
        </thead>
        <tbody className="overflow-y-scroll">{children}</tbody>
      </table>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="absolute bg-black opacity-25 h-lvh w-full top-0 -z-0"
        ></div>
      )}
      {open && <ModalStudent closeModal={() => setOpen(false)} />}
    </div>
  );
};

export default ListStudent;
// This component is a simple table that displays a list of teachers.
