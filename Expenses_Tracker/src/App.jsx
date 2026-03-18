import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Dashboard from "./Pages/Dashboard";
import AddTransaction from "./Components/AddTransaction";
import TransactionList from "./Components/TransactionList";
import ExpenseChart from "./Components/ExpenseChart";

import Login from "./Pages/Login";
import Register from "./Pages/Register";

function App() {

  const [transactions, setTransactions] = useState([]);
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  // Fetch transactions
  const fetchTransactions = async () => {
    try {

      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.get(
        "http://localhost:5000/api/transactions/list",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setTransactions(res.data);
      setUserLoggedIn(true);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      fetchTransactions();
    }
  }, []);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setTransactions([]);
    setUserLoggedIn(false);
  };

  return (

    <Router>

      {/* Toast Messages */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="light"
      />

      <Routes>

        {/* Register */}
        <Route
          path="/"
          element={
            userLoggedIn ? <Navigate to="/dashboard" /> : <Register />
          }
        />

        {/* Login */}
        <Route
          path="/login"
          element={
            userLoggedIn ? (
              <Navigate to="/dashboard" />
            ) : (
              <Login
                setUserLoggedIn={setUserLoggedIn}
                fetchTransactions={fetchTransactions}
              />
            )
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            !userLoggedIn ? (

              <Navigate to="/login" />

            ) : (

              <div className="main">

                <h1 className="title">Expense Tracker</h1>

                <div className="dashboard-box">

                  <div className="top-bar">
                    <button onClick={handleLogout}>Logout</button>
                  </div>

                  {/* Summary Cards */}
                  <Dashboard transactions={transactions} />

                  {/* Dashboard Grid */}
                  <div className="grid">

                    {/* LEFT SIDE */}
                    <div className="left">

                      <AddTransaction
                        addTransaction={addTransaction}
                        fetchTransactions={fetchTransactions}
                      />

                      <TransactionList
                        fetchTransactions={fetchTransactions}
                        transactions={transactions}
                      />

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="right">

                      <ExpenseChart transactions={transactions} />

                    </div>

                  </div>

                </div>

              </div>

            )
          }
        />

      </Routes>

    </Router>

  );
}

export default App;