import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const RevenueChart = ({ monthlySales }: { monthlySales: Array<{ _id: string; totalSales: number }> }) => {
  const months = monthlySales.slice(-12);

  const data = {
    labels: months.map(({ _id }) => _id),
    datasets: [
      {
        label: "Revenue (USD)",
        data: months.map(({ totalSales }) => totalSales),
        backgroundColor: "rgba(34, 197, 94, 0.7)",
        borderColor: "rgba(34, 197, 94, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Monthly Revenue",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 bg-white shadow-lg rounded-lg">
      <h2 className="text-center text-2xl font-bold text-gray-800 mb-4">
        Monthly Revenue
      </h2>
      {months.length ? <Bar data={data} options={options} /> : <p className="text-center">No sales recorded yet.</p>}
    </div>
  );
};

export default RevenueChart;
