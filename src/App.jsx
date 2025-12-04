import React from "react";
import "./App.css";
import "tailwindcss";
import SignUp from "./Component/SignUp";
import Password from "./Component/Password";
import StaffSetUp from "./Component/StaffSetUp";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Component/Login";
import Sidebar from "./Component/Pages/Sidebar";
import AppLayout from "./Component/Pages/AppLayout";
import Dashboard from "./Component/Pages/Dashboard";
import Teachers from "./Component/Teachers";
import AllTeachers from "./Component/Pages/AllTeachers";
import Students from "./Component/Students";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/password" element={<Password />} />
        <Route path="/staff" element={<StaffSetUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/layout" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="allteachers" element={<AllTeachers />} />
          <Route path="students" element={<Students />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
