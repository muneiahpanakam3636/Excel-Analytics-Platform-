import React, { useState, useRef } from "react";
import axios from "axios";
import { Chart } from "chart.js/auto";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function UploadExcel() {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [xColumn, setXColumn] = useState("");
  const [yColumn, setYColumn] = useState("");
  const [chartType, setChartType] = useState("line");
  const [showPopup, setShowPopup] = useState(false); // ✅ popup state
  const chartRef = useRef(null);
  const [chartInstance, setChartInstance] = useState(null);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  // Upload Excel
  const handleUpload = async () => {
    if (!file) return alert("Select a file first!");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });

      setData(res.data.data || []);
      setShowPopup(true); // ✅ show popup for axis selection
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  // Generate chart
  const handleGenerateChart = () => {
    if (!xColumn || !yColumn) return alert("Select X and Y columns");
    const ctx = chartRef.current.getContext("2d");

    if (chartInstance) chartInstance.destroy();

    const newChart = new Chart(ctx, {
      type: chartType,
      data: {
        labels: data.map(row => row[xColumn]),
        datasets: [{
          label: yColumn,
          data: data.map(row => row[yColumn]),
          borderColor: "rgba(54, 162, 235, 1)",
          backgroundColor: [
            "#4ade80","#facc15","#f87171","#60a5fa",
            "#a78bfa","#f472b6","#34d399","#fbbf24"
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
      }
    });

    setChartInstance(newChart);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Upload Excel File</h2>

      {/* File Upload */}
      <input
        type="file"
        name="file"
        onChange={handleFileChange}
        className="mb-4 border rounded px-3 py-2 w-full"
      />
      <button
        onClick={handleUpload}
        className="bg-purple-500 text-white px-4 py-2 rounded shadow hover:bg-purple-600 mb-6 w-full"
      >
        Upload
      </button>

      {/* Popup Modal for X and Y Axis Selection */}
      {showPopup && data.length > 0 && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">Select X and Y Axis</h2>

            <select
              onChange={e => setXColumn(e.target.value)}
              value={xColumn}
              className="border p-2 w-full mb-3"
            >
              <option value="">Select X-axis</option>
              {Object.keys(data[0]).map(col => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>

            <select
              onChange={e => setYColumn(e.target.value)}
              value={yColumn}
              className="border p-2 w-full mb-3"
            >
              <option value="">Select Y-axis</option>
              {Object.keys(data[0]).map(col => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>

            <select
              onChange={e => setChartType(e.target.value)}
              value={chartType}
              className="border p-2 w-full mb-3"
            >
              <option value="line">Line</option>
              <option value="bar">Bar</option>
              <option value="pie">Pie</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowPopup(false)}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowPopup(false);
                  handleGenerateChart();
                }}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chart + Download Options */}
      <div className="w-full h-96 mt-6">
        <canvas ref={chartRef} className="w-full h-full" />
      </div>

      {chartInstance && (
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = chartInstance.toBase64Image();
              link.download = "chart.png";
              link.click();
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded shadow hover:bg-blue-600"
          >
            Download PNG
          </button>

          <button
            onClick={() => {
              if (!chartRef.current) return alert("Generate chart first!");
              html2canvas(chartRef.current.parentNode).then(canvas => {
                const imgData = canvas.toDataURL("image/png");
                const pdf = new jsPDF();
                const width = pdf.internal.pageSize.getWidth();
                const height = (canvas.height * width) / canvas.width;
                pdf.addImage(imgData, "PNG", 0, 0, width, height);
                pdf.save("chart.pdf");
              });
            }}
            className="bg-indigo-500 text-white px-4 py-2 rounded shadow hover:bg-indigo-600"
          >
            Download PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default UploadExcel;
