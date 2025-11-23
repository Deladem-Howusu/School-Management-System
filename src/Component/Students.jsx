import React, { useState } from "react";

import ListStudent from "./ListStudents";
import NoStudent from "./Pages/NoStudent";
const students = [];

const Students = () => {
  const [student, setStudent] = useState(students);
  const [open, setOpen] = useState(false);

  const addStudent = (newStudent) => {
    setStudent((prev) => [...prev, newStudent]);
    setOpen(false); // Close the modal after adding a teacher
    console.log(students);
  };

  return (
    <div>
      {student && student.length > 0 ? (
        <ListStudent addStudent={addStudent} open={open} setOpen={setOpen}>
          {student.map((Student, index) => (
            <tr
              key={index}
              className={`${index % 2 === 0 ? "bg-white" : "bg-[#EBF6FF]"}`}
            >
              <td className="py-5 px-6 text-sm text-gray-700">
                {Student.name}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {Student.studentId}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {Student.emailAddress}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {Student.class}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {Student.gender}
              </td>
            </tr>
          ))}
        </ListStudent>
      ) : (
        <NoStudent addStudent={addStudent} />
      )}
    </div>
  );
};

export default Students;
