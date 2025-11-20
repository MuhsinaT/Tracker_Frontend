import React, { useState, useEffect } from "react";
import "./Report.css";

import { fetchCategory } from "../../Api/CategoryApi";
import { fetchBudgets } from "../../Api/BudgetApi";
import { fetchExpenses } from "../../Api/DashboardApi";

function Report() {
  const [selectedMonth, setSelectedMonth] = useState("2025-11");

  const [categories, setCategories] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const [reportData, setReportData] = useState([]);


  useEffect(() => {
    loadAll();
  }, []);

  useEffect(() => {
    computeReport();
  }, [categories, budgets, expenses, selectedMonth]);

  const loadAll = async () => {
    try {
      const catRes = await fetchCategory();
      setCategories(catRes.data);

      const budRes = await fetchBudgets();
      setBudgets(budRes.data);

      const expRes = await fetchExpenses();
      setExpenses(expRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  
  const computeReport = () => {
    if (!categories.length) return;

    const result = categories.map((cat) => {
      const b = budgets.find(
        (x) => x.categoryId._id === cat._id && x.month === selectedMonth
      );
      const budget = b ? b.limitAmount : 0;

      const spent = expenses
        .filter(
          (e) =>
            e.categoryId._id === cat._id &&
            e.date.slice(0, 7) === selectedMonth
        )
        .reduce((sum, e) => sum + e.amount, 0);

      return {
        name: cat.categoryName,
        color: cat.color,
        budget,
        spent,
        remaining: budget - spent,
      };
    });

    setReportData(result);
  };

  return (
    <div className="report-container">

      <div className="header-row">
        <h2 className="report-title">Reports</h2>

        <input
          type="month"
          className="month-picker"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>

      <div className="report-card">
        <table className="report-table">

          <thead>
            <tr>
              <th>Category</th>
              <th>Budget</th>
              <th>Spent</th>
              <th>Remaining</th>
            </tr>
          </thead>

          <tbody>
            {reportData.map((item, index) => (
              <tr key={index}>
                <td className="category-cell">
                  <span
                    className="dot"
                    style={{ backgroundColor: item.color }}
                  ></span>
                  {item.name}
                </td>

                <td className="money">{item.budget.toFixed(2)}</td>
                <td className="money">{item.spent.toFixed(2)}</td>

                <td
                  className={
                    item.remaining < 0 ? "money negative" : "money positive"
                  }
                >
                  {item.remaining.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Report;
