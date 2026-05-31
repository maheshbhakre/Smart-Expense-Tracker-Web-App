import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpenseChart({ transactions }) {
  const food = transactions
    .filter((t) => t.category === "Food")
    .reduce((sum, t) => sum + t.amount, 0);

  const travel = transactions
    .filter((t) => t.category === "Travel")
    .reduce((sum, t) => sum + t.amount, 0);

  const shopping = transactions
    .filter((t) => t.category === "Shopping")
    .reduce((sum, t) => sum + t.amount, 0);

const data = {
  labels: ["Food", "Travel", "Shopping"],
  datasets: [
    {
      data: [food, travel, shopping],
      backgroundColor: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
      ],
      borderColor: [
        "#FF6384",
        "#36A2EB",
        "#FFCE56",
      ],
      borderWidth: 1,
    },
  ],
};

  return (
    <div
  style={{
    width: "450px",
    margin: "auto",
  }}
>
      <Pie data={data} />
    </div>
  );
}

export default ExpenseChart;