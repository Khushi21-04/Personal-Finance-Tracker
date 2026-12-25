
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/EditTransaction.css";

function EditTransaction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "income",
    category: "",
    date: "",
  });

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchTransaction();
  }, [id]);

  const fetchTransaction = async () => {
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

      const transaction = response.data.find((item) => item._id === id);

      if (!transaction) {
        setErrorMessage("Transaction not found.");
        return;
      }

      setFormData({
        title: transaction.title,
        amount: transaction.amount,
        type: transaction.type,
        category: transaction.category,
        date: transaction.date.substring(0, 10),
      });
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to load transaction details.");
    } finally {
      setLoading(false);
    }
  };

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

      await axios.put(
        `https://personal-finance-tracker-ah3k.onrender.com/api/transactions/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Transaction Updated Successfully");
      navigate("/transactions");
    } catch (error) {
      console.log(error);
      alert("Error updating transaction");
    }
  };

  return (
    <div className="edit-transaction-page">
      <Navbar />

      <main className="edit-transaction-container">
        <div className="edit-transaction-heading">
          <p className="edit-transaction-eyebrow">
            PERSONAL FINANCE MANAGER
          </p>
          <h1>Edit Transaction</h1>
          <p>Update your transaction details below.</p>
        </div>

        <div className="edit-transaction-card">
          {loading ? (
            <p className="edit-message">Loading transaction details...</p>
          ) : errorMessage ? (
            <div className="edit-message">
              <p>{errorMessage}</p>
              <button
                className="edit-submit-button"
                onClick={() => navigate("/transactions")}
              >
                Back to Transactions
              </button>
            </div>
          ) : (
            <>
              <div className="edit-form-heading">
                <h2>Transaction Details</h2>
                <p>Make the necessary changes and save your updates.</p>
              </div>

              <form onSubmit={handleSubmit} className="edit-transaction-form">
                <div className="edit-form-group">
                  <label htmlFor="edit-title">Transaction Title</label>
                  <input
                    id="edit-title"
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter transaction title"
                    required
                  />
                </div>

                <div className="edit-form-row">
                  <div className="edit-form-group">
                    <label htmlFor="edit-amount">Amount (₹)</label>
                    <input
                      id="edit-amount"
                      type="number"
                      name="amount"
                      min="0.01"
                      step="0.01"
                      value={formData.amount}
                      onChange={handleChange}
                      placeholder="Enter amount"
                      required
                    />
                  </div>

                  <div className="edit-form-group">
                    <label htmlFor="edit-type">Transaction Type</label>
                    <select
                      id="edit-type"
                      name="type"
                      value={formData.type}
                      onChange={handleChange}
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  </div>
                </div>

                <div className="edit-form-row">
                  <div className="edit-form-group">
                    <label htmlFor="edit-category">Category</label>
                    <input
                      id="edit-category"
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="Enter category"
                      required
                    />
                  </div>

                  <div className="edit-form-group">
                    <label htmlFor="edit-date">Transaction Date</label>
                    <input
                      id="edit-date"
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="edit-form-actions">
                  <button
                    type="button"
                    className="edit-cancel-button"
                    onClick={() => navigate("/transactions")}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="edit-submit-button">
                    Update Transaction
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default EditTransaction;
