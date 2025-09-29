import React from "react";

function Sidebar({ setPage }) {
  const modules = ["Dashboard", "Employee List", "Bugs", "Users"];

  return (
    <div style={{
      width: "200px",
      backgroundColor: "#f4f4f4",
      height: "100vh",
      padding: "20px"
    }}>
      {modules.map((module) => (
        <div
          key={module}
          style={{ padding: "10px 0", cursor: "pointer" }}
          onClick={() => setPage(module)}
        >
          {module}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;
