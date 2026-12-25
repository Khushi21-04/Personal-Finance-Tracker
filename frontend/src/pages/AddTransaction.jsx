
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/AddTransaction.css";

function AddTransaction() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "income",
    category: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "https://personal-finance-tracker-ah3k.onrender.com/api/transactions",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Transaction Added Successfully");
      navigate("/transactions");
    } catch (error) {
      console.log(error);
      alert("Error adding transaction");
    }
  };

  return (
    <div className="add-transaction-page">
      <Navbar />

      <main className="add-transaction-container">
        <div className="add-transaction-heading">
          <p className="add-transaction-eyebrow">PERSONAL FINANCE MANAGER</p>
          <h1>Add New Transaction</h1>
          <p>Record your income or expenses and keep your finances organised.</p>
        </div>

        <div className="add-transaction-card">
          <div className="form-card-heading">
            <h2>Transaction Details</h2>
            <p>Enter the details of your transaction below.</p>
          </div>

          <form onSubmit={handleSubmit} className="add-transaction-form">
            <div className="add-form-group">
              <label htmlFor="title">Transaction Title</label>
              <input
                id="title"
                type="text"
                name="title"
                placeholder="e.g. Monthly Salary, Grocery Shopping"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="add-form-row">
              <div className="add-form-group">
                <label htmlFor="amount">Amount (₹)</label>
                <input
                  id="amount"
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  min="0.01"
                  step="0.01"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="add-form-group">
                <label htmlFor="type">Transaction Type</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
            </div>

            <div className="add-form-row">
              <div className="add-form-group">
                <label htmlFor="category">Category</label>
                <input
                  id="category"
                  type="text"
                  name="category"
                  placeholder="e.g. Food, Travel, Salary"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="add-form-group">
                <label htmlFor="date">Transaction Date</label>
                <input
                  id="date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="add-form-actions">
              <button
                type="button"
                className="add-cancel-button"
                onClick={() => navigate("/transactions")}
              >
                Cancel
              </button>

              <button type="submit" className="add-submit-button">
                Add Transaction
              </button>
            </div>
          </form>
        </div>

        <p className="add-transaction-note">
          Keep your financial records updated to understand your spending habits.
        </p>
      </main>
    </div>
  );
}

export default AddTransaction;
