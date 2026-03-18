import React, { useEffect, useState } from "react";
import axios from "axios";

function TransactionList({ transactions, fetchTransactions }) {

  const [list, setList] = useState([]);

  useEffect(() => {

    if (transactions && transactions.length > 0) {
      setList(transactions);
    } else {
      fetchTransactionsData();
    }

  }, [transactions]);

  const fetchTransactionsData = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/transactions/list",
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setList(res.data);

    } catch (err) {
      console.error(err);
    }

  };

  return (

<div className="transactions">

  <h3 className="transactions-header">Recent Transactions</h3>

  {list.length > 0 ? (

    list.map((t) => (

      <div className="transaction-item" key={t._id}>

        <div className="transaction-info">
          <p className="title">{t.title}</p>
          <p className="type">{t.type}</p>
        </div>

        <div className={t.type === "expense" ? "amount expense" : "amount income"}>
          {t.type === "expense" ? "-" : "+"}₹{t.amount}
        </div>

      </div>

    ))

  ) : (

    <p className="no-data">No transactions found</p>

  )}

</div>

  );

}

export default TransactionList;