import { LucideCirclePlus } from "lucide-react";
import React, { useState } from "react";
import ReactDOM from "react-dom";
import Button from "../utilities/Button";

const ModalStudent = ({ addStudent }) => {
  const [newStudent, setNewStudent] = useState({
    name: "",
    emailAddress: "",
    class: "",
    gender: "",
    studentId: "",
    phoneNumber: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(newStudent); // pass to parent or save somewhere
    setNewStudent({
      name: "",
      emailAddress: "",
      class: "",
      gender: "",
      studentId: "",
      phoneNumber: "",
    });
  };
  return (
    <div className="absolute h-lvh overflow-auto top-0 left-30 bg-white w-[80%]">
      <form
        onSubmit={() => handleSubmit}
        className="py-15 px-10 form flex flex-col gap-5"
      >
        <div className="flex justify-between items-center">
          <h1 className="font-semibold text-[#4F4F4F] text-[32px]">
            Add Student
          </h1>
        </div>
        <div className="flex gap-10  my-5 ">
          <p className="text-[#4F4F4F] cursor-pointer font-medium text-[18px]">
            Maually
          </p>
          <p className="text-[#4F4F4F]  cursor-pointer font-medium text-[18px]">
            Import CV
          </p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col w-[40%]">
            <label>Full name</label>
            <input
              type="text"
              name="name"
              value={newStudent.name}
              onChange={handleChange}
              className="py-2  px-2"
            />
          </div>

          <select
            name="class"
            onChange={handleChange}
            value={newStudent.class}
            className="px-3 mt-5 py-3 w-70"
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
            value={newStudent.gender}
            className="px-5 mt-5 py-3 "
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

        <div className="flex gap-10">
          <div className="flex flex-col">
            <label>Student Id</label>
            <input
              type="text"
              name="studentId"
              value={newStudent.studentId}
              onChange={handleChange}
              className="py-2 px-5 w-80"
            />
          </div>
          <div className="flex flex-col">
            <label>Email Address</label>
            <input
              type="text"
              name="emailAddress"
              onChange={handleChange}
              value={newStudent.emailAddress}
              className="py-2 px-5 w-80"
            />
          </div>
        </div>
        <div className="flex flex-col">
          <label>Phone number</label>
          <input
            type="tel"
            onChange={handleChange}
            name="phoneNumber"
            value={newStudent.phoneNumber}
            className="py-2 px-5 w-80"
          />
        </div>

        <div className="flex gap-10 items-center mt-5">
          <div className="flex gap-3 cursor-pointer">
            <LucideCirclePlus className="text-gray-400 w-5" />
            <p className="text-[1rem] text-gray-400">Add another</p>
          </div>
          <Button onClick={handleSubmit}>Add Student</Button>
        </div>
      </form>
    </div>
  );
};

export default ModalStudent;
