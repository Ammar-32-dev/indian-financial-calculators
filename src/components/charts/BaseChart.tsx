import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  LineController,
  BarController,
  PieController,
  DoughnutController,
} from 'chart.js';
import { Chart } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  LineController,
  BarController,
  PieController,
  DoughnutController,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface BaseChartProps {
  type: 'line' | 'bar' | 'pie' | 'doughnut';
  data: any;
  options?: any;
  height?: number;
}

const BaseChart: React.FC<BaseChartProps> = ({ 
  type, 
  data, 
  options = {}, 
  height = 300 
}) => {
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#333333',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 12,
          },
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#000000',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        borderColor: '#CCCCCC',
        borderWidth: 1,
        titleFont: {
          family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
          size: 12,
        },
      },
    },
    scales: type !== 'pie' && type !== 'doughnut' ? {
      x: {
        grid: {
          color: '#E5E5E5',
          lineWidth: 1,
        },
        ticks: {
          color: '#666666',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 11,
          },
        },
      },
      y: {
        grid: {
          color: '#E5E5E5',
          lineWidth: 1,
        },
        ticks: {
          color: '#666666',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 11,
          },
        },
      },
    } : undefined,
    ...options,
  };

  return (
    <div style={{ height }}>
      <Chart type={type} data={data} options={defaultOptions} />
    </div>
  );
};

export default BaseChart;