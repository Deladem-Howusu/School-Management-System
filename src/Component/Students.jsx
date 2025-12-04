import React, { useState } from "react";
import ListStudent from "./ListStudents";
import NoStudent from "./Pages/NoStudent";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { RiDeleteBinLine } from "react-icons/ri";
import Logout from "./Logout";
import { Pencil } from "lucide-react";
import toast from "react-hot-toast";
import Button from "../utilities/Button";

const fetchStudents = async () => {
  const response = await fetch("http://localhost:5000/api/v1/books");
  const data = await response.json();
  return data.data.books; // clean return
};

const Students = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedID, setSelectedID] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [selectedStudentData, setSelectedStudentData] = useState(null);

  const queryClient = useQueryClient();

  // Fetch students
  const {
    data: students = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["students"],
    queryFn: fetchStudents,
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`http://localhost:5000/api/v1/books/${id}`, {
        method: "DELETE",
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]);
      closeDeleteModal();
      toast.success("Student data deleted successfully");
    },
  });

  //get data mutation
  const getDataMutation = useMutation({
    mutationFn: async (id) => {
      const res = await fetch(`http://localhost:5000/api/v1/books/${id}`);
      const data = await res.json();
      return data;
    },
  });

  //update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, ...updatedFields }) => {
      const res = await fetch(`http://localhost:5000/api/v1/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedFields),
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["students"]); // <-- FIXED
      setOpenEdit(false);
      toast.success("Student data updated successfully");
    },
  });

  // Open delete modal AND load selected id safely
  const openDeleteModal = (id) => {
    setSelectedID(id);
    setShowDeleteModal(true);
  };

  const openEditFn = (student) => {
    setOpenEdit(true);
    setSelectedStudentData({ ...student });
  };

  // Close modal & reset id
  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setSelectedID(null);
  };

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-full w-full">
        <p>Loading...</p>
      </div>
    );

  if (isError)
    return (
      <div className="flex justify-center items-center h-full w-full">
        <p>Error fetching students</p>
      </div>
    );

  return (
    <div>
      {students.length > 0 ? (
        <div>
          <ListStudent
            addStudent={() => setOpen(true)}
            open={open}
            setOpen={setOpen}
          >
            {students.map((student, index) => (
              <tr
                key={student._id}
                className={`${index % 2 === 0 ? "bg-white" : "bg-[#EBF6FF]"}`}
              >
                <td
                  onClick={() => {
                    getDataMutation.mutateAsync(student._id);
                    setSelectedStudent(student);
                  }}
                  className="py-5 px-6 text-sm text-gray-700"
                >
                  {student.name}
                </td>
                <td
                  onClick={() => {
                    getDataMutation.mutateAsync(student._id);
                    setSelectedStudent(student);
                  }}
                  className="py-5 px-6 text-sm text-gray-700"
                >
                  {index + 1}
                </td>
                <td
                  onClick={() => {
                    getDataMutation.mutateAsync(student._id);
                    setSelectedStudent(student);
                  }}
                  className="py-5 px-6 text-sm text-gray-700"
                >
                  {student.email}
                </td>
                <td
                  onClick={() => {
                    getDataMutation.mutateAsync(student._id);
                    setSelectedStudent(student);
                  }}
                  className="py-5 px-6 text-sm text-gray-700"
                >
                  {student.program}
                </td>
                <td
                  onClick={() => {
                    getDataMutation.mutateAsync(student._id);
                    setSelectedStudent(student);
                  }}
                  className="py-5 px-6 text-sm text-gray-700"
                >
                  {student.gender}
                </td>

                <td className="py-5 px-1 text-sm text-gray-700">
                  <RiDeleteBinLine
                    style={{ color: "red", cursor: "pointer" }}
                    onClick={() => {
                      openDeleteModal(student._id);
                      setSelectedStudent(null);
                    }}
                  />
                </td>
                <td className="py-5 px-1 text-sm text-gray-700">
                  <Pencil
                    style={{ color: "green", cursor: "pointer", width: "14px" }}
                    onClick={(e) => {
                      openEditFn(student);
                      e.stopPropagation();
                    }}
                  />
                </td>
              </tr>
            ))}
          </ListStudent>

          {/* Delete Modal */}
          {showDeleteModal && selectedID && (
            <Logout
              onConfirm={() => deleteMutation.mutate(selectedID)}
              onCancel={closeDeleteModal}
              message="Are you sure you want to delete this student?"
              text="Delete"
            />
          )}

          {selectedStudent && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
              <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-lg p-10 animate-fadeIn scale-95">
                <h2 className="text-xl font-semibold text-gray-900 mb-10 text-center">
                  Student Details
                </h2>

                <div className="space-y-4 text-lg">
                  <p className="flex justify-between pb-2">
                    <span className="font-medium text-gray-600">Name:</span>
                    <span className="text-gray-500">
                      {selectedStudent.name}
                    </span>
                  </p>

                  <p className="flex justify-between pb-2">
                    <span className="font-medium text-gray-600">Email:</span>
                    <span className="text-gray-500">
                      {selectedStudent.email}
                    </span>
                  </p>

                  <p className="flex justify-between pb-2">
                    <span className="font-medium text-gray-600">Program:</span>
                    <span className="text-gray-500">
                      {selectedStudent.program}
                    </span>
                  </p>

                  <p className="flex justify-between pb-2">
                    <span className="font-medium text-gray-600">Gender:</span>
                    <span className="text-gray-500">
                      {selectedStudent.gender}
                    </span>
                  </p>
                </div>

                <div className="w-full mt-6 flex justify-end">
                  <button
                    onClick={() => setSelectedStudent(null)}
                    className="w-full px-5 py-3 bg-blue-600 text-white font-semibold  shadow hover:bg-blue-700 transition-all active:scale-95"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {openEdit && selectedStudentData && (
            <div className="fixed bg-blur inset-0 bg-black/50 flex items-center justify-center">
              <div className="form  bg-white w-[650px] p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold mb-4">Edit Student</h2>
                <div className="flex w-full items-center  p-2 rounded mb-3 ">
                  <label className="w-[20%] block mb-2 font-medium">
                    Name:
                  </label>
                  <input
                    type="text"
                    value={selectedStudentData.name}
                    onChange={(e) =>
                      setSelectedStudentData({
                        ...selectedStudentData,
                        name: e.target.value,
                      })
                    }
                    className="w-[80%] p-2 text-gray-600"
                  />
                </div>

                <div className="flex w-full items-center  p-2 rounded mb-3 ">
                  <label className="w-[20%] block mb-2 font-medium">
                    Email:
                  </label>
                  <input
                    type="text"
                    value={selectedStudentData.email}
                    onChange={(e) =>
                      setSelectedStudentData({
                        ...selectedStudentData,
                        email: e.target.value,
                      })
                    }
                    className="w-[80%] p-2 text-gray-600"
                  />
                </div>
                <div className="flex w-full items-center  p-2 rounded mb-3 ">
                  <label className="w-[20%] block mb-2 font-medium">
                    Program:
                  </label>
                  <input
                    type="text"
                    value={selectedStudentData.program}
                    onChange={(e) =>
                      setSelectedStudentData({
                        ...selectedStudentData,
                        program: e.target.value,
                      })
                    }
                    className="w-[80%] p-2 text-gray-600"
                  />
                </div>

                <div className="flex w-full items-center p-2 rounded mb-3 ">
                  <label className="w-[20%] block mb-2 font-medium">
                    Gender:
                  </label>
                  <input
                    type="text"
                    value={selectedStudentData.gender}
                    onChange={(e) =>
                      setSelectedStudentData({
                        ...selectedStudentData,
                        gender: e.target.value,
                      })
                    }
                    className="w-[80%] p-2 text-gray-600"
                  />
                </div>

                <div className="flex justify-end gap-3 mt-4">
                  <button
                    onClick={() => setOpenEdit(false)}
                    className="px-4 py-2 bg-gray-300 rounded"
                  >
                    Cancel
                  </button>

                  <Button
                    onClick={() =>
                      updateMutation.mutate({
                        id: selectedStudentData._id,
                        name: selectedStudentData.name,
                        email: selectedStudentData.email,
                        program: selectedStudentData.program,
                        gender: selectedStudentData.gender,
                      })
                    }
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                  >
                    Save
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <NoStudent addStudent={() => setOpen(true)} />
      )}
    </div>
  );
};

export default Students;
