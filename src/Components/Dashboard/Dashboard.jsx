import React, { useState, useEffect,useRef } from "react";
import "./Dashboard.css";
import Swal from "sweetalert2";
import { fetchCategory } from "../../Api/CategoryApi";
import { addExpense, fetchExpenses } from "../../Api/DashboardApi";
import { fetchBudgets } from "../../Api/BudgetApi";


function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState("2025-11");

  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);

  const [dashboardData, setDashboardData] = useState([]);

  const [expenseForm, setExpenseForm] = useState({
    categoryId: "",
    amount: "",
    date: "",
  });

  const modalReF=useRef(null)

  
  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    computeDashboard();
  }, [categories, expenses, budgets, selectedMonth]);

  const loadInitialData = async () => {
    try {
      const catRes = await fetchCategory();
      setCategories(catRes.data);

      const expRes = await fetchExpenses();
      setExpenses(expRes.data);

      const budRes = await fetchBudgets();
      setBudgets(budRes.data);

    } catch (err) {
      console.log(err);
    }
  };

 
  const handleExpenseChange = (e) => {
    setExpenseForm({
      ...expenseForm,
      [e.target.name]: e.target.value,
    });
  };


  const handleAddExpense = async () => {
    const { categoryId, amount, date } = expenseForm;

    if (!categoryId || !amount || !date) {
      Swal.fire({
        icon: "warning",
        text: "Please fill all fields",
        toast: true,
        timer: 2500,
        position: "top-end",
      });
      return;
    }

    try {
      const res = await addExpense({
        categoryId,
        amount: Number(amount),
        date,
      });

      if(res.status===200){
        modalReF.current.click()
         Swal.fire({
        icon: "success",
        text: "Expense Added Successfully",
        toast: true,
        timer: 2500,
        position: "top-end",
      });
      }
       fetchExpenses();
      setExpenseForm({
        categoryId: "",
        amount: "",
        date: "",
      });
    } catch (err) {
      console.log(err);
      Swal.fire({
        icon: "error",
        text: "Failed to add expense",
        toast: true,
        timer: 2500,
        position: "top-end",
      });
    }
  };

 
  const computeDashboard = () => {
    if (!categories.length) return;

    const getBudget = (catId) => {
      const b = budgets.find(
        (item) => item.categoryId._id === catId && item.month === selectedMonth
      );
      return b ? b.limitAmount : 0;
    };

    const getSpent = (catId) => {
      return expenses
        .filter(
          (e) =>
            e.categoryId._id === catId &&
            e.date.slice(0, 7) === selectedMonth
        )
        .reduce((sum, e) => sum + e.amount, 0);
    };

    const result = categories.map((cat) => {
      const budget = getBudget(cat._id);
      const spent = getSpent(cat._id);

      return {
        name: cat.categoryName,
        color: cat.color,
        budget,
        spent,
        remaining: budget - spent,
      };
    });

    setDashboardData(result);
  };

  return (
    <div className="dashboard-container">

      <div className="header-row">
        <h2 className="dashboard-title">Dashboard</h2>

        <input
          type="month"
          className="month-picker"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>

      {dashboardData.map((item, index) => (
        <div className="budget-card" key={index}>

          <div className="icon-row">
          

            <div className="price-wrapper" >
              <h5 className="category-name">{item.name}</h5>
              <p className="budget-text">{item.budget}.00: budget</p>
            </div>
          </div>

          <div className="spent-price">
            <p className="label-text">Spent</p>
            <p className="value-text">{item.spent}.00</p>
          </div>

           <div className="progress-container">
      <div
        className="progress"
        style={{
          width: `${item.budget > 0 ? (item.spent / item.budget) * 100 : 0}%`,
          backgroundColor: item.color,
        }}
      ></div>
    </div>

          <div className="remaining-wrapper">
            <p className="label-text">Remaining</p>
            <p className="remaining-text">{item.remaining}.00</p>
          </div>

        </div>
      ))}

      {/* Add Expense Button */}
      <button
        className="add-expense-btn"
        data-bs-toggle="modal"
        data-bs-target="#addExpenseModal"
      >
        +
      </button>

      {/* ADD EXPENSE MODAL */}
      <div
        className="modal fade"
        id="addExpenseModal"
        tabIndex="-1"
        aria-labelledby="addExpenseLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            <div className="modal-header">
              <h1 className="modal-title fs-5" id="addExpenseLabel">
                Add Expense
              </h1>
              <button className="btn-close" data-bs-dismiss="modal" ref={modalReF}></button>
            </div>

            <div className="modal-body">
              <form className="expense-form">

                {/* Category */}
                <div className="mb-3">
                  <label className="form-label">Category</label>
                  <select
                    className="form-select"
                    name="categoryId"
                    value={expenseForm.categoryId}
                    onChange={handleExpenseChange}
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.categoryName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amount */}
                <div className="mb-3">
                  <label className="form-label">Amount</label>
                  <input
                    type="number"
                    className="form-control"
                    name="amount"
                    value={expenseForm.amount}
                    onChange={handleExpenseChange}
                    placeholder="0.00"
                  />
                </div>

                {/* Date */}
                <div className="mb-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    name="date"
                    value={expenseForm.date}
                    onChange={handleExpenseChange}
                  />
                </div>

              </form>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-primary w-100"
                onClick={handleAddExpense}
                data-bs-dismiss="modal"
              >
                Add Expense
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
