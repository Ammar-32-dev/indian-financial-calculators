import React from 'react';
import BaseChart from './BaseChart';

interface PieChartProps {
  labels: string[];
  data: number[];
  colors?: string[];
  title?: string;
}

const PieChart: React.FC<PieChartProps> = ({ 
  labels, 
  data, 
  colors = ['#003366', '#666666'], 
  title 
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
        borderColor: '#FFFFFF',
        borderWidth: 2,
      },
    ],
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
  };

  return <BaseChart type="pie" data={chartData} options={options} height={300} />;
};

export default PieChart;