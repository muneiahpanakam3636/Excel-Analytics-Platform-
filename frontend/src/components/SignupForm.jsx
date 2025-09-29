import React, { useState } from "react";
import axios from "axios";

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // ✅ Role state

  const handleSignup = async (e) => {
    e.preventDefault();
    if (!role) return alert("Please select a role!");
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", { name, email, password, role });
      alert("Signup successful! Please login.");
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    }
  };

  return (
    <form onSubmit={handleSignup} className="max-w-md mx-auto bg-white p-6 rounded shadow-md">
      
      <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>
      
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
        className="w-full mb-2 p-2 border rounded"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        className="w-full mb-2 p-2 border rounded"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        className="w-full mb-2 p-2 border rounded"
      />

      {/* Role dropdown */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
        className="w-full mb-4 p-2 border rounded"
      >
        <option value="">Select Role</option>
        <option value="user">User</option>
        <option value="admin">Admin</option>
      </select>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Signup
      </button>
    </form>
  );
}

export default SignupForm;
