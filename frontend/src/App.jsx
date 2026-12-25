
import React from "react";
import { Routes, Route } from "react-router-dom";

import { ThemeProvider } from "./ThemeContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";
import Transactions from "./pages/Transactions";

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/add-transaction" element={<AddTransaction />} />

        <Route path="/transactions" element={<Transactions />} />

        <Route
          path="/edit-transaction/:id"
          element={<EditTransaction />}
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
