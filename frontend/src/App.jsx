import React, { useState } from "react";
import SignupForm from "./components/SignupForm";
import LoginForm from "./components/LoginForm";
import UploadExcel from "./components/UploadExcel";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [user, setUser] = useState(null);
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  return (
    <div className="min-h-screen bg-green-100 p-4">
      <h1 className="text-2xl font-bold mb-6 text-center text-red-800">EXCEL ANALYTICS</h1>

      {!user ? (
        <>
          <SignupForm />
          <LoginForm onLogin={(u) => setUser(u)} />
        </>
      ) : isAdmin ? (
        <AdminDashboard />
      ) : (
        <>
          <UploadExcel />
          <hr className="my-6" />
          <UserDashboard />
        </>
      )}
    </div>
  );
}

export default App;
