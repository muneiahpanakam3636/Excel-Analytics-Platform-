import React, { useState } from "react";
import axios from "axios";

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });

      // JWT save
      localStorage.setItem("token", res.data.token);

      // Save role
      localStorage.setItem("isAdmin", res.data.user?.role === "admin");

      onLogin(res.data.user);
      alert("Login successful!");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-8 rounded-lg shadow-lg">

      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="bg-purple-500 text-white px-4 py-2 rounded shadow hover:bg-purple-600 transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
