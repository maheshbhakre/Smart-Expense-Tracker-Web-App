import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function MonthlyBarChart({
  transactions,
}) {
  const expenses =
    transactions.filter(
      (t) => t.type === "expense"
    );

  const categoryTotals = {
    Food: 0,
    Travel: 0,
    Shopping: 0,
    Rent: 0,
    Bills: 0,
    Education: 0,
  };

  expenses.forEach((t) => {
    if (categoryTotals[t.category] !== undefined) {
      categoryTotals[t.category] +=
        t.amount;
    }
  });

  const data = {
    labels:
      Object.keys(categoryTotals),

    datasets: [
      {
        label:
          "Expenses by Category",

        data:
          Object.values(
            categoryTotals
          ),

        backgroundColor: [
          "#3b82f6",
          "#8b5cf6",
          "#ec4899",
          "#f97316",
          "#14b8a6",
          "#22c55e",
        ],
      },
    ],
  };

  return <Bar data={data} />;
}

export default MonthlyBarChart;