// Navbar.js
import React from "react";
import { setAccessToken } from "../utils/AxioxInstance";

function Navbar() {
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8080/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });
    } catch (err) {
      console.error("Logout error", err);
    } finally {
      setAccessToken(null); // clear access token in memory
      window.location.href = "/login";
    }
  };

  return (
    <nav style={{ height: "60px", backgroundColor: "#1e1e1e", color: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
      <span>My App</span>
      <button onClick={handleLogout} style={{ background: "red", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "5px" }}>
        Logout
      </button>
    </nav>
  );
}

export default Navbar;


// import React from "react";
// import axios from "axios";

// function Navbar() {
//   const handleLogout = async () => {
//     try {
//       // Call backend logout API to clear HttpOnly cookies
//       await axios.post(
//         "http://localhost:8080/api/auth/logout",
//         {},
//         { withCredentials: true } // important to send cookies
//       );

//       // Optional: redirect to login page
//       window.location.href = "/";
//     } catch (error) {
//       console.error("Logout failed:", error);
//       // still redirect to login to clear UI session
//       window.location.href = "/";
//     }
//   };

//   return (
//     <nav style={{
//       height: "60px",
//       backgroundColor: "#1e1e1e",
//       color: "white",
//       display: "flex",
//       justifyContent: "space-between",
//       alignItems: "center",
//       padding: "0 20px"
//     }}>
//       <div className="logo">BugManager</div>
//       <div>
//         <button onClick={handleLogout} style={{ marginRight: "10px" }}>
//           Logout
//         </button>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;