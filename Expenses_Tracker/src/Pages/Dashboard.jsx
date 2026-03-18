import React from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Dashboard({ transactions = [] }) {

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") {
      income += Number(t.amount);
    } else {
      expense += Number(t.amount);
    }
  });

  const balance = income - expense;

  // send weekly email report
   const sendWeeklyReport = async () => {
  try {

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/report/weekly",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );
    console.log("res",res);
    

    toast.success(res.data.message || "Weekly report sent to your email");

  } catch (error) {

    console.error("REPORT ERROR:", error);

    const message =
      error.response?.data?.message || "Failed to send report";

    toast.error(message);
  }
};

  return (
    <>
      <div className="cards">

        <div className="card income">
          <h4>Total Income</h4>
          <p>₹{income}</p>
        </div>

        <div className="card expense">
          <h4>Total Expense</h4>
          <p>₹{expense}</p>
        </div>

        <div className="card balance">
          <h4>Total Balance</h4>
          <p>₹{balance}</p>
        </div>

      </div>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          onClick={sendWeeklyReport}
          style={{
            padding: "10px 20px",
            border: "none",
            background: "#4f7cff",
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
            marginBottom: "20px"
          }}
        >
          Send Weekly Report
        </button>
      </div>
    </>
  );
}

export default Dashboard;