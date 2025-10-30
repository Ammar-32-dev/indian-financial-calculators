import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'result' | 'info' | 'table';
  title?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '', variant = 'default', title }) => {
  const baseClasses = 'bg-white border border-gray-light';
  
  const variantClasses = {
    default: 'border-gray-light',
    result: 'border-l-4 border-l-accent-primary',
    info: 'border-gray-light',
    table: 'border-gray-light p-0',
  };

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {title && (
        <div className="px-8 py-6 border-b border-gray-light">
          <h3 className="text-xl font-medium text-charcoal">{title}</h3>
        </div>
      )}
      <div className={title ? 'px-8 py-6' : 'p-8'}>
        {children}
      </div>
    </div>
  );
};

export default Card;