import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [uploads, setUploads] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUploads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/uploads", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      });
      setUploads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchUploads();
  }, []);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">Admin Dashboard</h2>

        {/* Users Table */}
        <h3 className="text-xl font-semibold mt-6 mb-2">Users</h3>
        <table className="min-w-full border border-gray-300 mb-6">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Blocked</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{user.name}</td>
                <td className="border px-4 py-2">{user.email}</td>
                <td className="border px-4 py-2">{user.isBlocked ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Uploads Table */}
        <h3 className="text-xl font-semibold mt-6 mb-2">Uploads</h3>
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-4 py-2">Filename</th>
              <th className="border px-4 py-2">User</th>
              <th className="border px-4 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {uploads.map((upload) => (
              <tr key={upload._id} className="hover:bg-gray-50">
                <td className="border px-4 py-2">{upload.filename}</td>
                <td className="border px-4 py-2">{upload.userId?.name || "Unknown"}</td>
                <td className="border px-4 py-2">
                  {new Date(upload.uploadDate).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;
