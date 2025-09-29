import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function ChartDisplay({ data, xColumn, yColumn }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data || !xColumn || !yColumn) return;

    const ctx = chartRef.current.getContext("2d");

    const labels = data.map((row) => row[xColumn]);
    const values = data.map((row) => row[yColumn]);

    const chart = new Chart(ctx, {
      type: "bar", // change to 'line', 'pie', etc. if needed
      data: {
        labels: labels,
        datasets: [
          {
            label: yColumn,
            data: values,
            backgroundColor: "rgba(75, 192, 192, 0.5)",
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "top",
          },
          title: {
            display: true,
            text: `${yColumn} vs ${xColumn}`,
          },
        },
      },
    });

    return () => {
      chart.destroy(); // clean up on unmount
    };
  }, [data, xColumn, yColumn]);

  return <canvas ref={chartRef}></canvas>;
}

export default ChartDisplay;
