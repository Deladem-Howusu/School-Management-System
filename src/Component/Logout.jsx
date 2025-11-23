import React from "react";

const Logout = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 ">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[400px]">
        <h2 className="text-[20px] font-semibold text-gray-800 text-center">
          Confirm Logout
        </h2>
        <p className="text-gray-600 text-center mt-2">
          Are you sure you want to logout?
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600"
            onClick={onConfirm}
          >
            Logout
          </button>
          <button
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-400"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
      <div className="fixed inset-0 bg-black opacity-95 -z-10 "></div>
    </div>
  );
};

export default Logout;
