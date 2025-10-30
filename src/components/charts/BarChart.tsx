import React from 'react';
import BaseChart from './BaseChart';

interface BarChartProps {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
  }>;
  title?: string;
  yAxisLabel?: string;
  horizontal?: boolean;
}

const BarChart: React.FC<BarChartProps> = ({ 
  labels, 
  datasets, 
  title,
  yAxisLabel = 'Amount (₹)',
  horizontal = false 
}) => {
  const chartData = {
    labels,
    datasets: datasets.map((dataset, index) => ({
      ...dataset,
      backgroundColor: dataset.backgroundColor || ['#003366', '#666666', '#006633'][index % 3],
      borderColor: dataset.borderColor || '#000000',
      borderWidth: 1,
    })),
  };

  const options = {
    ...(horizontal ? {
      indexAxis: 'y' as const,
    } : {}),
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
      legend: {
        position: 'top' as const,
        labels: {
          color: '#333333',
          font: {
            family: 'Helvetica Neue, Helvetica, Arial, sans-serif',
            size: 12,
          },
        },
      },
    },
    scales: {
      x: {
        ...(horizontal ? {} : {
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
        }),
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
            return horizontal ? value.toLocaleString() : '₹' + value.toLocaleString();
          },
        },
      },
      y: {
        ...(horizontal ? {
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
        } : {}),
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
            return horizontal ? '₹' + value.toLocaleString() : value.toLocaleString();
          },
        },
      },
    },
  };

  return <BaseChart type="bar" data={chartData} options={options} height={350} />;
};

export default BarChart;