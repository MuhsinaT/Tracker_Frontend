import React, { useState, useEffect } from "react";
import "./Settings.css";
import {
  createCategory,
  fetchCategory,
  deleteCategory,
  updateCategoryApi,
} from "../../Api/CategoryApi";
import { fetchBudgets, setBudget } from "../../Api/BudgetApi";
import Swal from "sweetalert2";

function Settings() {
  const [category, setCategory] = useState({
    categoryName: "",
    color: "",
  });

  const [data, setData] = useState([]);
  const [editCategory, seteditCategory] = useState(null);

  const [selectedMonth, setSelectedMonth] = useState("2025-11");
  const [budgetInputs, setBudgetInputs] = useState({});
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    handleFetchCategory();
    loadBudgets();
  }, []);

  useEffect(() => {
    loadBudgets();
  }, [selectedMonth]);

  const handleFetchCategory = async () => {
    try {
      const res = await fetchCategory();
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddCategory = async () => {
    if (!category.categoryName) {
      return Swal.fire({
        icon: "warning",
        text: "Enter Every Fields",
        position: "top-end",
        toast: true,
        timer: 3000,
      });
    }

    try {
      const res = await createCategory(category);

      if (res.status === 200) {
        Swal.fire({
          icon: "success",
          text: "Category Added Successfully",
          position: "top-end",
          toast: true,
          timer: 3000,
        });

        handleFetchCategory();

        setCategory({
          categoryName: "",
          color: "",
        });
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDeleteCategory = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await deleteCategory(id);

          if (res.status === 200) {
            Swal.fire({
              icon: "success",
              text: "Category Deleted Successfully",
              timer: 3000,
              toast: true,
              position: "top-end",
            });

            handleFetchCategory();
          }
        } catch (err) {
          console.log(err);
        }
      }
    });
  };

  const handleUpdateCategory = async () => {
    try {
      const res = await updateCategoryApi(editCategory._id, editCategory);

      if (res.status === 200) {
        Swal.fire({
          icon: "success",
          text: "Category Updated Successfully",
          timer: 2000,
          toast: true,
          position: "top-end",
        });

        handleFetchCategory();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditChange = (e) => {
    seteditCategory({
      ...editCategory,
      [e.target.name]: e.target.value,
    });
  };

  //BUDGET FUNCTIONS

  const loadBudgets = async () => {
    try {
      const res = await fetchBudgets();
      setBudgets(res.data);

      const mapped = {};
      res.data.forEach((b) => {
        if (b.month === selectedMonth) {
          mapped[b.categoryId._id] = b.limitAmount;
        }
      });

      setBudgetInputs(mapped);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSaveBudgets = async () => {
    try {
      for (const cat of data) {
        const limit = budgetInputs[cat._id] || 0;

        await setBudget({
          categoryId: cat._id,
          month: selectedMonth,
          limitAmount: Number(limit),
        });
      }

      Swal.fire({
        icon: "success",
        text: "Budgets Saved Successfully",
        timer: 2000,
        toast: true,
        position: "top-end",
      });

      loadBudgets();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="settings-container">
      {/* Tabs */}
      <ul
        className="nav nav-tabs settings-tabs"
        id="settingsTab"
        role="tablist"
      >
        <li className="nav-item" role="presentation">
          <button
            className="nav-link active"
            id="categories-tab"
            data-bs-toggle="tab"
            data-bs-target="#categories-pane"
            type="button"
            role="tab"
          >
            Categories
          </button>
        </li>

        <li className="nav-item" role="presentation">
          <button
            className="nav-link"
            id="budgets-tab"
            data-bs-toggle="tab"
            data-bs-target="#budgets-pane"
            type="button"
            role="tab"
          >
            Budgets
          </button>
        </li>
      </ul>

      <div className="tab-content" id="settingsTabContent">
        {/* Categories TAB */}
        <div
          className="tab-pane fade show active"
          id="categories-pane"
          role="tabpanel"
        >
          <div className="section-header">
            <h2>Categories</h2>
            <button
              className="add-btn"
              data-bs-toggle="modal"
              data-bs-target="#addCategoryModal"
            >
              <span>+</span> Add Category
            </button>
          </div>

          <div className="settings-card">
            <table className="settings-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th className="actions-col">Actions</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item, index) => (
                  <tr key={index}>
                    <td className="category-cell">
                      <span
                        className="dot"
                        style={{ backgroundColor: item.color }}
                      ></span>
                      {item.categoryName}
                    </td>

                    <td className="actions-col">
                      <i
                        className="fa-solid fa-pen-to-square"
                        data-bs-toggle="modal"
                        data-bs-target="#editCategory"
                        onClick={() => seteditCategory(item)}
                      ></i>
                      <i
                        className="fa-solid fa-trash"
                        onClick={() => handleDeleteCategory(item._id)}
                      ></i>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

{/* budget tab */}
        <div className="tab-pane fade" id="budgets-pane" role="tabpanel">
          <div className="section-header">
            <h2>Monthly Budgets</h2>

            <div className="month-selector">
              <label>Month:</label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="form-control"
              />
            </div>
          </div>

          <div className="settings-card">
            <table className="settings-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Budget Limit </th>
                </tr>
              </thead>

              <tbody>
                {data.map((cat) => (
                  <tr key={cat._id}>
                    <td className="category-cell">
                      <span
                        className="dot"
                        style={{ backgroundColor: cat.color }}
                      ></span>
                      {cat.categoryName}
                    </td>

                    <td>
                      <input
                        type="number"
                        className="limit-input"
                        value={budgetInputs[cat._id] || ""}
                        onChange={(e) =>
                          setBudgetInputs({
                            ...budgetInputs,
                            [cat._id]: e.target.value,
                          })
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="save-btn-wrapper">
            <button className="save-btn" onClick={handleSaveBudgets}>
              Save Budgets
            </button>
          </div>
        </div>
      </div>


      {/* Add Category Modal */}
      <div
        className="modal fade"
        id="addCategoryModal"
        tabIndex="-1"
        aria-labelledby="addCategoryLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="addCategoryLabel">
                Add Category
              </h1>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              <form className="category-form">
                <div className="mb-3">
                  <label className="form-label">Category Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="categoryName"
                    value={category.categoryName}
                    onChange={handleChange}
                    placeholder="Enter category name"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Pick Color</label>
                  <input
                    type="color"
                    className="form-control form-control-color"
                    name="color"
                    value={category.color}
                    onChange={handleChange}
                  />
                </div>
              </form>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button className="btn btn-primary" onClick={handleAddCategory}>
                Save Category
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Category Modal */}
      <div
        className="modal fade"
        id="editCategory"
        tabIndex="-1"
        aria-labelledby="editCategoryLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="editCategoryLabel">
                Edit Category
              </h1>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              {editCategory && (
                <form className="category-form">
                  <div className="mb-3">
                    <label className="form-label">Category Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="categoryName"
                      value={editCategory.categoryName}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Pick Color</label>
                    <input
                      type="color"
                      className="form-control form-control-color"
                      name="color"
                      value={editCategory.color}
                      onChange={handleEditChange}
                    />
                  </div>
                </form>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>
              <button
                className="btn btn-primary"
                onClick={handleUpdateCategory}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
