import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ResponseChart({ logs }) {
  const reversed = [...logs].reverse();

  const data = {
    labels: reversed.map((l) => new Date(l.checkedAt).toLocaleTimeString()),
    datasets: [
      {
        label: "Response Time (ms)",
        data: reversed.map((l) => l.responseTime),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: reversed.map((l) =>
          l.status === "UP" ? "#22c55e" : "#ef4444"
        ),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: "#64748b", maxTicksLimit: 8 }, grid: { color: "#1e293b" } },
      y: {
        ticks: { color: "#64748b" },
        grid: { color: "#334155" },
        title: { display: true, text: "ms", color: "#64748b" },
      },
    },
  };

  return (
    <div style={{ background: "#0f172a", borderRadius: 10, padding: 16 }}>
      <Line data={data} options={options} />
    </div>
  );
}
