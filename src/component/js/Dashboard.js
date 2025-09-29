import React, { useState } from "react";
import Navbar from './Navbar';
import Sidebar from './Sidebar';


import EmployeeList from "../js/EmployeeList";
import Bugs from "../js/Bugs";
import Users from "../js/Users";

function Dashboard() {
  const [page, setPage] = useState("Dashboard");

  const renderPage = () => {
    switch (page) {
      case "Employee List":
        return <EmployeeList />;
      case "Bugs":
        return <Bugs />;
      case "Users":
        return <Users />;
      default:
        return <h2>Welcome to Bug Management System</h2>;
    }
  };

  return (
    <div>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar setPage={setPage} />
        <div style={{ flex: 1, padding: "20px" }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
