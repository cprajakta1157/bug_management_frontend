
import React, { useEffect, useState } from "react";
// import { setAccessToken } from "../utils/AxioxInstance";
import "../css/Projects.css";
import {api} from "../utils/AxioxInstance";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get("/user/employees");
      setEmployees(response.data.data); // your API returns { message, data: [...] }
    } catch (err) {
      console.error("Failed to fetch employees:", err.response?.data || err.message);
      setError("Failed to fetch employee data");
    }
  };

  return (
    <div className="employee-container">
      <h2>Employee List</h2>
      {error && <p className="error">{error}</p>}
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Mobile</th>
            <th>Country</th>
            <th>Company</th>
            <th>Address</th>
            <th>Gender</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp.pkUserId}>
                <td>{emp.pkUserId}</td>
                <td>{emp.userFullName}</td>
                <td>{emp.mob}</td>
                <td>{emp.country}</td>
                <td>{emp.companyName}</td>
                <td>{emp.resAdd}</td>
                <td>{emp.gender}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
