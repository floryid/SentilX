"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function AttackDistributionChart() {
  const data = {
    labels: ['SQL Injection', 'XSS', 'DDoS', 'Malware', 'Phishing'],
    datasets: [
      {
        label: '# of Votes',
        data: [12, 19, 3, 5, 2],
        backgroundColor: [
          'rgba(239, 68, 68, 0.6)', // Red
          'rgba(234, 179, 8, 0.6)', // Yellow
          'rgba(59, 130, 246, 0.6)', // Blue
          'rgba(168, 85, 247, 0.6)', // Purple
          'rgba(34, 197, 94, 0.6)', // Green
        ],
        borderColor: [
          'rgba(239, 68, 68, 1)',
          'rgba(234, 179, 8, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)',
          'rgba(34, 197, 94, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: '#94a3b8',
          boxWidth: 12,
          padding: 20,
        },
      },
    },
    cutout: '70%',
  };

  return <Doughnut data={data} options={options} />;
}
