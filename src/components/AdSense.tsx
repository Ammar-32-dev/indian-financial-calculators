import React from 'react';

interface AdSenseProps {
  slot: 'banner' | 'rectangle' | 'mobile-banner';
  className?: string;
}

const AdSense: React.FC<AdSenseProps> = ({ slot, className = '' }) => {
  const adSizes = {
    banner: { width: '728', height: '90', className: 'hidden md:block' },
    rectangle: { width: '300', height: '250', className: 'block' },
    'mobile-banner': { width: '320', height: '100', className: 'block md:hidden' },
  };

  const { width, height, className: sizeClassName } = adSizes[slot];

  return (
    <div className={`text-center ${className} ${sizeClassName}`}>
      <div className="ad-container mx-auto" style={{ width, height }}>
        <div className="bg-surface border border-gray-light p-4 rounded-none h-full flex items-center justify-center">
          <div className="text-center">
            <p className="text-xs text-gray-medium mb-2">Advertisement</p>
            <div className="text-gray-dark text-sm">
              {slot === 'mobile-banner' ? '320×100' : 
               slot === 'rectangle' ? '300×250' : '728×90'}
            </div>
            <p className="text-xs text-gray-medium mt-2">
              AdSense ad space for optimal monetization
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdSense;