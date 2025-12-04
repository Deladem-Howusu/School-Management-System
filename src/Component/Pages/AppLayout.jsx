import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const AppLayout = () => {
  return (
    <div className="styledLayout">
      {/* Sidebar */}
      <Sidebar />
      <main className="overflow-auto h-lvh">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
