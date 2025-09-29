import React, { useEffect, useState } from "react";
import axios from "axios";

function UserDashboard() {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/uploads", {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") },
      });
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Upload History</h2>
      {history.length === 0 ? (
        <p>No uploads yet.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Filename</th>
              <th>Date</th>
              <th>X Column</th>
              <th>Y Column</th>
              <th>Chart Type</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item._id}>
                <td>{item.filename}</td>
                <td>{new Date(item.uploadDate).toLocaleString()}</td>
                <td>{item.xColumn || "-"}</td>
                <td>{item.yColumn || "-"}</td>
                <td>{item.chartType || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default UserDashboard;
