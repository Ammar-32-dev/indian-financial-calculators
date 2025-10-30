import React from 'react';
import BaseChart from './BaseChart';

interface LineChartProps {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    borderColor?: string;
    backgroundColor?: string;
    fill?: boolean;
  }>;
  title?: string;
  yAxisLabel?: string;
}

const LineChart: React.FC<LineChartProps> = ({ 
  labels, 
  datasets, 
  title,
  yAxisLabel = 'Amount (₹)' 
}) => {
  const chartData = {
    labels,
    datasets: datasets.map((dataset, index) => ({
      ...dataset,
      borderColor: dataset.borderColor || ['#003366', '#666666', '#006633'][index % 3],
      backgroundColor: dataset.backgroundColor || (dataset.fill ? 'rgba(0, 51, 102, 0.1)' : 'transparent'),
      borderWidth: 2,
      pointRadius: 0,
      tension: 0.1,
      fill: dataset.fill || false,
    })),
  };

  const options = {
    plugins: {
      ...(title && {
        title: {
          display: true,
          text: title,
          color: '#000000',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 16,
            weight: 'bold',
          },
        },
      }),
    },
    scales: {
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
          callback: function(value: any) {
            return '₹' + value.toLocaleString();
          },
        },
        title: {
          display: true,
          text: yAxisLabel,
          color: '#333333',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 12,
            weight: 'bold',
          },
        },
      },
    },
  };

  return <BaseChart type="line" data={chartData} options={options} height={350} />;
};

export default LineChart;