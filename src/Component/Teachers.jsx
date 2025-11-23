import React, { useState } from "react";
import ListTeachers from "./ListTeachers";
import NoTeachers from "./Pages/NoTeachers";
const teacherss = [];

const Teachers = () => {
  const [teachers, setTeachers] = useState(teacherss);
  const [open, setOpen] = useState(false);
  const addTeacher = (newTeacher) => {
    setTeachers((prev) => [...prev, newTeacher]);
    setOpen(false); // Close the modal after adding a teacher
  };

  return (
    <div>
      {teachers && teachers.length > 0 ? (
        <ListTeachers
          teachers={teacherss}
          addTeacher={addTeacher}
          open={open}
          setOpen={setOpen}
        >
          {teachers.map((teacher, index) => (
            <tr
              key={index}
              className={`${index % 2 === 0 ? "bg-white" : "bg-[#EBF6FF]"}`}
            >
              <td className="py-5 px-6 text-sm text-gray-700">
                {teacher.name}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {teacher.subject}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {teacher.class}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {teacher.emailAddress}
              </td>
              <td className="py-5 px-6 text-sm text-gray-700">
                {teacher.gender}
              </td>
            </tr>
          ))}
        </ListTeachers>
      ) : (
        <NoTeachers addTeacher={addTeacher} />
      )}
    </div>
  );
};

export default Teachers;
