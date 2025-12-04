import { LucideCirclePlus } from "lucide-react";
import React, { useState } from "react";
import ReactDOM from "react-dom";
import Button from "../utilities/Button";

const Modal = ({ addTeacher }) => {
  const [newTeacher, setNewTeacher] = useState({
    name: "",
    emailAddress: "",
    class: "",
    gender: "",
    password: "",
    phoneNumber: "",
    subject: "",
    designation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTeacher((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTeacher(newTeacher); // pass to parent or save somewhere
    setNewTeacher({
      // reset form
      name: "",
      emailAddress: "",
      class: "",
      gender: "",
      password: "",
      phoneNumber: "",
      subject: "",
      designation: "",
    });
  };
  return (
    <div className="absolute h-lvh overflow-auto top-0 left-30 bg-white w-[80%]">
      <form
        onSubmit={handleSubmit}
        className="py-15 px-10 form flex flex-col gap-5"
      >
        <div className="flex justify-between items-center">
          <h1 className="font-semibold text-[#4F4F4F] text-[32px]">
            Add Teacher
          </h1>
          <div className="flex flex-col">
            <label>Designation</label>
            <input
              name="designation"
              value={newTeacher.designation}
              onChange={handleChange}
              type="text"
              className="w-80 py-2 px-2"
            />
          </div>
        </div>
        <div className="flex gap-20  my-8 ">
          <p className="text-[#4F4F4F] cursor-pointer font-medium text-[18px]">
            Maually
          </p>
          <p className="text-[#4F4F4F]  cursor-pointer font-medium text-[18px]">
            Import CV
          </p>
        </div>
        <div>
          <label>Full name</label>
          <input
            type="text"
            name="name"
            value={newTeacher.name}
            onChange={handleChange}
            className="w-full py-2 px-2"
          />
        </div>
        <div className="flex py-5 justify-between">
          <div className="flex flex-col">
            <label>Email Address</label>
            <input
              type="text"
              name="emailAddress"
              onChange={handleChange}
              value={newTeacher.emailAddress}
              className="py-2 px-5 w-80"
            />
          </div>

          <select
            name="class"
            onChange={handleChange}
            value={newTeacher.class}
            className="px-3 mt-5 py-2 w-70"
          >
            <option value="">Select Class</option>
            <option value="Nursery">Nursery</option>
            <option value="KG 1">KG 1</option>
            <option value="KG 2">KG 2</option>
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i + 1} value={`Class ${i + 1}`}>
                Class {i + 1}
              </option>
            ))}
            <option value="JHS 1">JHS 1</option>
            <option value="JHS 2">JHS 2</option>
            <option value="JHS 3">JHS 3</option>
          </select>
          <select
            name="gender"
            onChange={handleChange}
            value={newTeacher.gender}
            className="px-5 mt-5 py-2 "
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div className="flex gap-10">
          <div className="flex flex-col">
            <label>Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              className="py-2 px-5 w-80"
            />
          </div>
          <div className="flex flex-col">
            <label>Phone number</label>
            <input
              type="tel"
              onChange={handleChange}
              name="phoneNumber"
              value={newTeacher.phoneNumber}
              className="py-2 px-5 w-80"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label>Subject</label>
          <input
            name="subject"
            value={newTeacher.subject}
            onChange={handleChange}
            type="text"
            className="py-2 px-5 w-80"
          />
        </div>
        <div className="flex gap-10 items-center mt-5">
          <div className="flex gap-3 cursor-pointer">
            <LucideCirclePlus className="text-gray-400 w-5" />
            <p className="text-[1rem] text-gray-400">Add another</p>
          </div>
          <Button onClick={handleSubmit}>Add Teacher</Button>
        </div>
      </form>
    </div>
  );
};

export default Modal;
