
import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "../styles/Transactions.css";

function Transactions() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "income",
    category: "",
    date: "",
  });

  const [transactions, setTransactions] = useState([]);
  const [editId, setEditId] = useState(null);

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

  useEffect(() => {
    fetchTransactions();
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      amount: "",
      type: "income",
      category: "",
      date: "",
    });
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (editId) {
        await axios.put(
          `https://personal-finance-tracker-ah3k.onrender.com/api/transactions/${editId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Transaction Updated Successfully!");
      } else {
        await axios.post(
          "https://personal-finance-tracker-ah3k.onrender.com/api/transactions",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Transaction Added Successfully!");
      }

      resetForm();
      await fetchTransactions();
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Unable to save transaction");
    }
  };

  const editTransaction = (transaction) => {
    setEditId(transaction._id);

    setFormData({
      title: transaction.title,
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: String(transaction.date).substring(0, 10),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteTransaction = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) {
      return;
    }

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

      alert("Transaction Deleted Successfully!");
      await fetchTransactions();
    } catch (error) {
      console.log(error);
      alert("Unable to delete transaction");
    }
  };

  return (
    <div className="transactions-page">
      <Navbar />

      <main className="transactions-container">

        <section className="transactions-hero">
          <div>
            <span className="hero-label">YOUR FINANCIAL SPACE</span>
            <h1>Transaction Overview</h1>
            <p>Track your money. Understand your habits. Stay in control.</p>
          </div>

          <div className="hero-decoration">✦</div>
        </section>

        <section className="summary-grid">

          <div className="summary-card balance-card">
            <div className="summary-top">
              <span>Available Balance</span>
              <span className="summary-icon"><div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div></span>
            </div>
            <h2>{formatCurrency(balance)}</h2>
            <p>Your current financial balance</p>
          </div>

          <div className="summary-card income-card">
            <div className="summary-top">
              <span>Total Income</span>
              <span className="summary-icon">↗</span>
            </div>
            <h2>{formatCurrency(totalIncome)}</h2>
            <p>Money coming in</p>
          </div>

          <div className="summary-card expense-card">
            <div className="summary-top">
              <span>Total Expenses</span>
              <span className="summary-icon">↘</span>
            </div>
            <h2>{formatCurrency(totalExpenses)}</h2>
            <p>Money going out</p>
          </div>

        </section>

        <section className="form-card">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">MANAGE YOUR MONEY</span>
              <h2>{editId ? "Update Transaction" : "Add New Transaction"}</h2>
              <p>Enter the details of your income or expense.</p>
            </div>
            <div className="form-heading-icon">✧</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <label>
                Transaction Title
                <input
                  type="text"
                  name="title"
                  placeholder="e.g. Monthly Salary"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Amount (<div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div>)
                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  min="0.01"
                  step="0.01"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Transaction Type
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </label>

              <label>
                Category
                <input
                  type="text"
                  name="category"
                  placeholder="e.g. Food, Salary, Travel"
                  value={formData.category}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="date-field">
                Date
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </label>

            </div>

            <div className="form-actions">
              {editId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

              <button type="submit" className="submit-btn">
                {editId ? "Save Changes" : "+ Add Transaction"}
              </button>
            </div>
          </form>
        </section>

        <section className="table-card">
          <div className="section-heading table-heading">
            <div>
              <span className="section-eyebrow">YOUR ACTIVITY</span>
              <h2>Recent Transactions</h2>
              <p>A look at where your money is going.</p>
            </div>

            <span className="transaction-count">
              {transactions.length} Records
            </span>
          </div>

          {transactions.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon"><div className="brand-icon">
  <Wallet size={23} strokeWidth={2} />
</div></div>
              <h3>No transactions yet</h3>
              <p>Your transactions will appear here once you add them.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Transaction</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction._id}>
                      <td className="transaction-title">
                        {transaction.title}
                      </td>

                      <td>{transaction.category}</td>

                      <td>
                        {new Date(transaction.date).toLocaleDateString("en-IN")}
                      </td>

                      <td>
                        <span className={`type-badge ${transaction.type}`}>
                          {transaction.type}
                        </span>
                      </td>

                      <td className={`amount-cell ${transaction.type}`}>
                        {transaction.type === "income" ? "+" : "-"}
                        {formatCurrency(Number(transaction.amount))}
                      </td>

                      <td>
                        <div className="action-buttons">
                          <button
                            className="edit-btn"
                            onClick={() => editTransaction(transaction)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => deleteTransaction(transaction._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </main>
    </div>
  );
}

export default Transactions;
