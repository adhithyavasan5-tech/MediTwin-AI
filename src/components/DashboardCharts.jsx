import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie, Line } from "react-chartjs-2";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);
function Dashboard({ patients }) {

  const male = patients.filter(p => p.gender === "Male").length;
  const female = patients.filter(p => p.gender === "Female").length;

  const barData = {
    labels: ["Male", "Female"],
    datasets: [
      {
        label: "Patients",
        data: [male, female],
        backgroundColor: [
          "#3B82F6",
          "#EC4899"
        ]
      }
    ]
  };

  const pieData = {
    labels: ["Male", "Female"],
    datasets: [
      {
        data: [male, female],
        backgroundColor: [
          "#3B82F6",
          "#EC4899"
        ]
      }
    ]
  };
const lineData = {
  labels: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
  datasets: [
    {
      label: "Patients",
      data: [5, 8, 10, 15, 18, 22, 25, 30, 34, 38, 42, patients.length],
      borderColor: "#0EA5E9",
      backgroundColor: "#0EA5E9",
      tension: 0.4,
    },
  ],
};
return (
  <div className="grid lg:grid-cols-2 gap-6 mt-8">

    {/* Bar Chart */}
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="font-bold text-xl mb-5">
        Patient Statistics
      </h2>

      <Bar data={barData} />
    </div>

    {/* Pie Chart */}
    <div className="bg-white rounded-3xl shadow-lg p-6">
      <h2 className="font-bold text-xl mb-5">
        Gender Ratio
      </h2>

      <Pie data={pieData} />
    </div>

    {/* Line Chart */}
    <div className="bg-white rounded-3xl shadow-lg p-6 lg:col-span-2">
      <h2 className="font-bold text-xl mb-5">
        📈 Monthly Patient Growth
      </h2>

      <Line data={lineData} />
    </div>

  </div>
);
}


export default Dashboard;