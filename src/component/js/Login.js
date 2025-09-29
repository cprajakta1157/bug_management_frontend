// // Login.js
// import React, { useState } from "react";
// import { api, setAccessToken } from "../utils/AxioxInstance";

// function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     try {
//       const res = await api.post("/auth/login", { username, password });
//       const { jwtToken } = res.data;
//       setAccessToken(jwtToken); // store in memory
//       // redirect based on role
//       const role = res.data.roles[0];
//       window.location.href ="/dashboard";
//     } catch (err) {
//       console.error("Login failed", err);
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div>
//       <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
//       <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import { setAccessToken } from "../utils/AxioxInstance";
import { api } from "../utils/AxioxInstance";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/auth/login", { username, password });

      // Backend should return access token in JSON + refresh in HttpOnly cookie
      const { token } = response.data;
      setAccessToken(token);

      // Redirect after login
      window.location.href = "/dashboard";
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      setError("Invalid username or password");
    }
  };

  return (
    <div style={{ margin: "50px" }}>
      <h1>Login</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <div>
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
