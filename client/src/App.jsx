import { useState, useEffect } from "react";
import ExpenseChart from "./ExpenseChart";
import MonthlyBarChart from "./MonthlyBarChart";


function App() {
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
const [type, setType] = useState("expense");

const [filterCategory, setFilterCategory] =
  useState("All");

const [searchTerm, setSearchTerm] =
  useState("");

const filteredTransactions =
  transactions.filter((item) => {
    const categoryMatch =
      filterCategory === "All"
        ? true
        : item.category === filterCategory;

    const searchMatch =
      item.category
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        ) ||
      item.type
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        );

    return (
      categoryMatch &&
      searchMatch
    );
  });
  const [budget, setBudget] = useState(
  localStorage.getItem("budget") || ""
);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(saved);
  }, []);

useEffect(() => {
  localStorage.setItem("budget", budget);
}, [budget]);

  const addTransaction = () => {
    if (!amount) return;

    const newTransaction = {
      id: Date.now(),
      amount: Number(amount),
      category,
      type,
      date: new Date().toLocaleString(),
    };

    const updated = [...transactions, newTransaction];

    setTransactions(updated);
    localStorage.setItem(
      "transactions",
      JSON.stringify(updated)
    );

    setAmount("");
  };

  const deleteTransaction = (id) => {
    const updated = transactions.filter(
      (item) => item.id !== id
    );


    setTransactions(updated);

    localStorage.setItem(
      "transactions",
      JSON.stringify(updated)
    );
  };

  const exportCSV = () => {
  const headers =
    "Date,Category,Type,Amount\n";

  const rows = transactions
    .map(
      (t) =>
        `${t.date},${t.category},${t.type},${t.amount}`
    )
    .join("\n");

  const csv = headers + rows;

  const blob = new Blob([csv], {
    type: "text/csv",
  });

  const url =
    window.URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;
  a.download = "expenses.csv";

  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  window.URL.revokeObjectURL(url);
};

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

const totalTransactions =
  transactions.length;

const highestExpense =
  transactions
    .filter(
      (t) => t.type === "expense"
    )
    .reduce(
      (max, t) =>
        t.amount > max
          ? t.amount
          : max,
      0
    );
  const budgetExceeded =
  budget && totalExpense > Number(budget);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#eef2ff,#dbeafe)",
        padding: "30px",
        fontFamily: "Segoe UI",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
            color: "white",
            padding: "25px",
            borderRadius: "20px",
            marginBottom: "25px",
            boxShadow:
              "0px 8px 20px rgba(0,0,0,0.2)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "36px",
            }}
          >
            💰 Smart Expense Tracker
          </h1>

          <p>
            Track Income, Expenses &
            Budgets Easily
          </p>
        </div>

        {/* DASHBOARD CARDS */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              background: "#22c55e",
              color: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0px 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            <h3>Total Income</h3>
            <h1>₹{totalIncome}</h1>
          </div>

          <div
            style={{
              background: "#ef4444",
              color: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0px 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            <h3>Total Expense</h3>
            <h1>₹{totalExpense}</h1>
          </div>

          <div
            style={{
              background: "#3b82f6",
              color: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow:
                "0px 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            <h3>Balance</h3>
            <h1>₹{balance}</h1>
          </div>
          <div
  style={{
    background: "#8b5cf6",
    color: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0px 4px 10px rgba(0,0,0,0.15)",
  }}
>
  <h3>
    Total Transactions
  </h3>

  <h1>
    {totalTransactions}
  </h1>
</div>

<div
  style={{
    background: "#f59e0b",
    color: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0px 4px 10px rgba(0,0,0,0.15)",
  }}
>
  <h3>
    Highest Expense
  </h3>

  <h1>
    ₹{highestExpense}
  </h1>
</div>

        </div>
<div
  style={{
    background: "white",
    padding: "25px",
    borderRadius: "20px",
    marginBottom: "25px",
    boxShadow:
      "0px 4px 15px rgba(0,0,0,0.1)",
  }}
>
  <h2 style={{ color: "#111827" }}>
    🎯 Monthly Budget
  </h2>

  <input
    type="number"
    placeholder="Set Monthly Budget"
    value={budget}
    onChange={(e) =>
      setBudget(e.target.value)
    }
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #ccc",
    }}
  />

  <h3 style={{ color: "#2563eb" }}>
    Budget: ₹{budget || 0}
  </h3>
</div>
{budgetExceeded && (
  <div
    style={{
      background: "#fee2e2",
      color: "#991b1b",
      padding: "15px",
      borderRadius: "12px",
      marginBottom: "20px",
      fontWeight: "bold",
    }}
  >
    ⚠ Budget Exceeded!
    Your expenses are above the monthly limit.
  </div>
)}

{budget && (
  <div
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "15px",
      marginBottom: "25px",
      boxShadow:
        "0px 4px 15px rgba(0,0,0,0.1)",
    }}
  >
    <h2
      style={{
        color: "#111827",
      }}
    >
      📈 Budget Usage
    </h2>

    <div
      style={{
        width: "100%",
        height: "25px",
        background: "#e5e7eb",
        borderRadius: "20px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${Math.min(
            (totalExpense /
              Number(budget)) *
              100,
            100
          )}%`,
          height: "100%",
          background:
            totalExpense >
            Number(budget)
              ? "#ef4444"
              : "#22c55e",
          transition:
            "0.5s ease",
        }}
      />
    </div>

    <p
      style={{
        marginTop: "10px",
        fontWeight: "bold",
      }}
    >
      ₹{totalExpense} of ₹{budget}
      used
    </p>
  </div>
)}

        {/* ADD TRANSACTION */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            marginBottom: "25px",
            boxShadow:
              "0px 4px 15px rgba(0,0,0,0.1)",
          }}
        >
<h2
  style={{
    color: "#111827",
    marginBottom: "15px",
  }}
>
  Add Transaction
</h2>

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "10px",
              border:
                "1px solid lightgray",
            }}
          />

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "10px",
            }}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Rent</option>
            <option>Bills</option>
            <option>Education</option>
          </select>

          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "10px",
            }}
          >
            <option value="expense">
              Expense
            </option>
            <option value="income">
              Income
            </option>
          </select>

          <button
            onClick={addTransaction}
            style={{
              background: "#2563eb",
              color: "white",
              border: "none",
              padding:
                "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Add Transaction
          </button>
        </div>

        {/* CHART */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            marginBottom: "25px",
            boxShadow:
              "0px 4px 15px rgba(0,0,0,0.1)",
          }}
        >
<h2
  style={{
    color: "#111827",
    marginBottom: "15px",
  }}
>
  📊 Expense Analysis
</h2>

          <ExpenseChart
            transactions={transactions}
          />

          <div
  style={{
    marginTop: "30px",
  }}
>
  <h2
    style={{
      color: "#111827",
    }}
  >
    📊 Expense Categories
  </h2>

  <MonthlyBarChart
    transactions={transactions}
  />
</div>

        </div>

        {/* TRANSACTION LIST */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            boxShadow:
              "0px 4px 15px rgba(0,0,0,0.1)",
          }}
        >
<h2
  style={{
    color: "#111827",
    marginBottom: "15px",
  }}
>
  Recent Transactions
</h2>

<button
  onClick={exportCSV}
  style={{
    background: "#10b981",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    marginBottom: "15px",
  }}
>
  📥 Export CSV
</button>

<select
  value={filterCategory}
  onChange={(e) =>
    setFilterCategory(e.target.value)
  }
  style={{
    width: "250px",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
  }}
>
  <option>All</option>
  <option>Food</option>
  <option>Travel</option>
  <option>Shopping</option>
  <option>Rent</option>
  <option>Bills</option>
  <option>Education</option>
</select>

<input
  type="text"
  placeholder="🔍 Search transactions..."
  value={searchTerm}
  onChange={(e) =>
    setSearchTerm(e.target.value)
  }
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  }}
/>

          {filteredTransactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            filteredTransactions.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  padding: "12px",
                  marginBottom: "10px",
                  borderRadius: "10px",
                  background:
                    item.type ===
                    "income"
                      ? "#dcfce7"
                      : "#fee2e2",
                }}
              >
                <div>
  <strong>
    {item.category}
  </strong>

  <p>
    {item.type}
  </p>

  <small
    style={{
      color: "#6b7280",
    }}
  >
    {item.date}
  </small>
</div>

                <div>
                  <strong>
                    ₹{item.amount}
                  </strong>
                </div>

                <button
                  onClick={() =>
                    deleteTransaction(
                      item.id
                    )
                  }
                  style={{
                    background:
                      "#ef4444",
                    color: "white",
                    border:
                      "none",
                    padding:
                      "8px 12px",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;