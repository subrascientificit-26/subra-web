'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

export default function ChartsSection() {
  const lineChartData = {
    labels: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    datasets: [
      {
        label: 'Sales',
        data: [
          5000, 10000, 13000, 11000,
          11000, 15000, 16000, 21000,
          15000, 17000, 18000, 23000,
        ],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.15)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const pieChartData = {
    labels: [
      'Confirmed',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled',
    ],
    datasets: [
      {
        data: [320, 450, 280, 150, 48],
        backgroundColor: [
          '#22c55e',
          '#2563eb',
          '#f59e0b',
          '#9333ea',
          '#ef4444',
        ],
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
      <div
        className="xl:col-span-2 bg-[#041427]
        border border-[#17345f]
        rounded-xl p-4"
      >
        <h2 className="mb-4 font-semibold">
          Sales Overview
        </h2>

        <div className="h-[300px]">
          <Line
            data={lineChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>
      </div>

      <div
        className="bg-[#041427]
        border border-[#17345f]
        rounded-xl p-4"
      >
        <h2 className="mb-4 font-semibold">
          Order Status
        </h2>

        <div className="h-[300px]">
          <Doughnut
            data={pieChartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
            }}
          />
        </div>
      </div>
    </div>
  );
}