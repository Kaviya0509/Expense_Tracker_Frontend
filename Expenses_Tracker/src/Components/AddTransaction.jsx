import React, { useState } from "react";
import axios from "axios";

function AddTransaction({ addTransaction, fetchTransactions }) {

  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first");

      const res = await axios.post(
        "http://localhost:5000/api/transactions/add",
        { title: desc, amount: Number(amount), type },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      addTransaction(res.data.transaction);

      if (fetchTransactions) fetchTransactions();

      setDesc("");
      setAmount("");
      setType("income");

    } catch (err) {

      console.error(err);
      alert(err.response?.data?.message || "Error adding transaction");

    }

  };

  return (

    <div className="add-box">

      <h3>Add Transaction</h3>

      <form className="form" onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">
          Add Transaction
        </button>

      </form>

    </div>

  );
}

export default AddTransaction;