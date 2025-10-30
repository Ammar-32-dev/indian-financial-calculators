import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  disabled = false,
  type = 'button',
}) => {
  const baseClasses = 'h-12 px-6 font-bold text-sm uppercase tracking-wide transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2';
  
  const variantClasses = {
    primary: disabled
      ? 'bg-gray-light text-gray-medium cursor-not-allowed'
      : 'bg-accent-primary text-white hover:bg-accent-dark cursor-pointer',
    secondary: disabled
      ? 'bg-white text-gray-medium border border-gray-light cursor-not-allowed'
      : 'bg-white text-black border-2 border-black hover:bg-black hover:text-white cursor-pointer',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;