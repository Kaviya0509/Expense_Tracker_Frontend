// src/components/ExpenseChart.jsx
import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ transactions }) {

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#bd25ec", "#e73c94"],
        borderWidth: 0
      }
    ]
  };

  return (

    <div className="chart-container">

      <h3>Financial Overview</h3>

      <div className="chart-box">
        <Pie data={data} />
      </div>

    </div>

  );
}

export default ExpenseChart;