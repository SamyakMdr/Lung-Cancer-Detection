import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      <main className="flex-1 p-6 bg-gray-50">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<div>Dashboard Page</div>} />
          <Route path="/reports" element={<div>Reports Page</div>} />
          <Route path="/patients" element={<div>Patients Page</div>} />
          <Route path="/profile" element={<div>Profile Page</div>} />
        </Routes>
      </main>
    </div>
  );
};

export default Layout;
