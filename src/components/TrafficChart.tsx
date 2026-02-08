"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TrafficChart() {
  const [data, setData] = useState({
    labels: Array.from({ length: 20 }, (_, i) => i.toString()),
    datasets: [
      {
        label: 'Allowed Traffic',
        data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 50) + 50),
        borderColor: 'rgb(34, 197, 94)', // Green
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Blocked Attacks',
        data: Array.from({ length: 20 }, () => Math.floor(Math.random() * 10)),
        borderColor: 'rgb(239, 68, 68)', // Red
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  });

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1',
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        grid: {
          color: '#1e293b',
        },
        ticks: {
          color: '#94a3b8',
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          display: false,
        },
      },
    },
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        const newLabels = [...prev.labels.slice(1), String(Date.now())];
        const newAllowed = [...prev.datasets[0].data.slice(1), Math.floor(Math.random() * 50) + 50];
        const newBlocked = [...prev.datasets[1].data.slice(1), Math.floor(Math.random() * 10) + (Math.random() > 0.8 ? 20 : 0)]; // Occasional spike

        return {
          labels: newLabels,
          datasets: [
            { ...prev.datasets[0], data: newAllowed },
            { ...prev.datasets[1], data: newBlocked },
          ],
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <Line options={options} data={data} />;
}
