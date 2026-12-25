
import React, { useEffect, useState } from "react";
import axios from "axios";

import PieChart from "../components/charts/PieChart";
import BarChart from "../components/charts/BarChart";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://personal-finance-tracker-ah3k.onrender.com/api/transactions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTransactions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `https://personal-finance-tracker-ah3k.onrender.com/api/transactions/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTransactions((previous) =>
        previous.filter((item) => item._id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-container">
        <section className="dashboard-welcome">
          <div>
            <p className="dashboard-eyebrow">PERSONAL FINANCE OVERVIEW</p>
            <h1>Welcome, {user?.name || "User"}!</h1>
            <p className="welcome-description">
              Here's a summary of your income and expenses.
            </p>
          </div>

          <button
            className="dashboard-add-button"
            onClick={() => (window.location.href = "/add-transaction")}
          >
            + Add Transaction
          </button>
        </section>

        <section className="dashboard-summary">
          <div className="summary-card balance-card">
            <div className="summary-card-top">
              <span className="summary-label">Total Balance</span>
              <span className="summary-icon"><div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div></span>
            </div>
            <h2>{formatAmount(balance)}</h2>
            <p>Your available balance</p>
          </div>

          <div className="summary-card income-card">
            <div className="summary-card-top">
              <span className="summary-label">Total Income</span>
              <span className="summary-icon">↗</span>
            </div>
            <h2>{formatAmount(totalIncome)}</h2>
            <p>Money received</p>
          </div>

          <div className="summary-card expense-card">
            <div className="summary-card-top">
              <span className="summary-label">Total Expenses</span>
              <span className="summary-icon">↘</span>
            </div>
            <h2>{formatAmount(totalExpense)}</h2>
            <p>Money spent</p>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-heading">
            <div>
              <h2>Recent Transactions</h2>
              <p>Keep track of your latest financial activity.</p>
            </div>

            <button
              className="view-all-button"
              onClick={() => (window.location.href = "/transactions")}
            >
              View All
            </button>
          </div>

          <div className="dashboard-table-wrapper">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {transactions.length > 0 ? (
                  transactions.map((item) => (
                    <tr key={item._id}>
                      <td className="transaction-title">{item.title}</td>
                      <td>{item.category}</td>
                      <td>
                        <span
                          className={`type-badge ${
                            item.type === "income"
                              ? "income-badge"
                              : "expense-badge"
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td>
                        {new Date(item.date).toLocaleDateString("en-IN")}
                      </td>
                      <td
                        className={
                          item.type === "income"
                            ? "income-amount"
                            : "expense-amount"
                        }
                      >
                        {formatAmount(Number(item.amount))}
                      </td>
                      <td>
                        <div className="transaction-actions">
                          <button
                            className="edit-button"
                            onClick={() =>
                              (window.location.href = `/edit-transaction/${item._id}`)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            onClick={() => deleteTransaction(item._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-transactions">
                      <div className="empty-icon"><div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div></div>
                      <strong>No transactions yet</strong>
                      <p>Add your first transaction to see it here.</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="dashboard-charts">
          <div className="chart-card">
            <h2>Expense Breakdown</h2>
            <p>Understand how your money is distributed.</p>
            <div className="chart-content">
              <PieChart transactions={transactions} />
            </div>
          </div>

          <div className="chart-card">
            <h2>Income & Expense Overview</h2>
            <p>Compare your income and spending.</p>
            <div className="chart-content">
              <BarChart transactions={transactions} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
