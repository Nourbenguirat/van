import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SalesChart = () => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#3B82F6',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#3B82F6',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
        },
      },
      y: {
        grid: {
          color: '#E5E7EB',
        },
        border: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
          callback: function(value) {
            return value + '%';
          },
        },
        min: 0,
        max: 100,
      },
    },
    elements: {
      point: {
        radius: 4,
        hoverRadius: 6,
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6',
        borderWidth: 2,
      },
      line: {
        borderColor: '#3B82F6',
        borderWidth: 2,
        fill: true,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
      },
    },
  };

  const labels = ['10%', '15%', '20%', '25%', '30%', '35%', '40%', '45%', '50%', '55%', '60%'];

  const data = {
    labels,
    datasets: [
      {
        label: 'Sales',
        data: [20, 25, 30, 45, 35, 40, 50, 85, 60, 55, 65, 70, 45, 50, 60, 55, 50, 45, 55, 65, 60],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#3B82F6',
        pointHoverBackgroundColor: '#3B82F6',
        pointHoverBorderColor: '#3B82F6',
        tension: 0.4,
      },
    ],
  };

  // Highlight the peak point
  const highlightData = [...data.datasets[0].data];
  const maxIndex = highlightData.indexOf(Math.max(...highlightData));

  return (
    <div className="sales-chart-container">
      <div className="chart-header">
        <h3>Sales Details</h3>
        <select className="chart-period">
          <option value="october">October</option>
          <option value="november">November</option>
          <option value="december">December</option>
        </select>
      </div>
      
      <div className="chart-wrapper">
        <Line options={options} data={data} height={300} />
        
        {/* Highlight marker for peak */}
        <div className="peak-marker">
          <div className="peak-tooltip">
            $4,3954.77
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesChart;