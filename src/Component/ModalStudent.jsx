import { LucideCirclePlus } from "lucide-react";
import React, { useState } from "react";
import ReactDOM from "react-dom";
import Button from "../utilities/Button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const addStudentToServer = async (student) => {
  const response = await fetch("http://localhost:5000/api/v1/books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });
  return response.json();
};

const ModalStudent = () => {
  const queryClient = useQueryClient();

  const addStudentMutation = useMutation({
    mutationFn: addStudentToServer,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["students"] });
      toast.success("Student added successfully");
    },
  });
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    level: "",
    gender: "",
    program: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudentMutation.mutate(newStudent);

    setNewStudent({
      name: "",
      email: "",
      level: "",
      gender: "",
      program: "",
    });
  };
  return (
    <div className="absolute h-lvh overflow-auto top-0 left-30 bg-white w-[80%]">
      <form
        onSubmit={(e) => handleSubmit(e)}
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
            name="level"
            onChange={handleChange}
            value={newStudent.level}
            className="px-3 mt-5 py-3 w-70"
          >
            <option value="">Select Class</option>

            <option value="Level 100">Level 100</option>
            <option value="Level 200">Level 200</option>
            <option value="Level 300">Level 300</option>
            <option value="Level 400">Level 400</option>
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
          {/* <div className="flex flex-col">
          08155790598
                <label>Student Id</label>
                <input
                  type="text"
                  name="studentId"
                  value={newStudent.studentId}
                  onChange={handleChange}
                  className="py-2 px-5 w-80"
                />
              </div> */}
          <div className="flex flex-col">
            <label>Email Address</label>
            <input
              type="text"
              name="email"
              onChange={handleChange}
              value={newStudent.email}
              className="py-2 px-5 w-80"
            />
          </div>
        </div>
        <div className="flex flex-col">
          <label>Program</label>
          <input
            type="tel"
            onChange={handleChange}
            name="program"
            value={newStudent.program}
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
