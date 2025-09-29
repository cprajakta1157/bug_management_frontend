import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeList from "./component/js/EmployeeList";
import Login from "./component/js/Login";
import Dashboard from "./component/js/Dashboard";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
