import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import AdSense from '../components/AdSense';
import { 
  calculateIncomeTax, 
  OLD_TAX_SLABS, 
  NEW_TAX_SLABS,
  formatCurrency, 
  debounce 
} from '../utils/financialCalculations';

type Regime = 'old' | 'new';
type Age = 'general' | 'senior' | 'superSenior';

const IncomeTax: React.FC = () => {
  const [income, setIncome] = useState<string>('1200000');
  const [deductions, setDeductions] = useState<string>('150000');
  const [regime, setRegime] = useState<Regime>('old');
  const [age, setAge] = useState<Age>('general');
  const [oldResult, setOldResult] = useState<any>(null);
  const [newResult, setNewResult] = useState<any>(null);

  // Debounced calculation
  const calculateDebounced = debounce(() => {
    const incomeAmount = parseFloat(income) || 0;
    const deductionsAmount = parseFloat(deductions) || 0;

    if (incomeAmount > 0) {
      // Calculate both regimes for comparison
      const oldTax = calculateIncomeTax(incomeAmount, 'old', deductionsAmount, age);
      const newTax = calculateIncomeTax(incomeAmount, 'new', deductionsAmount, age);
      
      setOldResult(oldTax);
      setNewResult(newTax);
    }
  }, 300);

  useEffect(() => {
    calculateDebounced();
  }, [income, deductions, age]);

  const TaxRegimeComparison = ({ title, result }: { title: string; result: any }) => (
    <div className="space-y-4">
      <h4 className="text-lg font-bold text-black">{title}</h4>
      
      {result && (
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-light">
            <span className="text-gray-dark">Gross Income</span>
            <span className="font-medium text-charcoal">
              {formatCurrency(result.grossIncome)}
            </span>
          </div>
          
          <div className="flex justify-between py-2 border-b border-gray-light">
            <span className="text-gray-dark">Taxable Income</span>
            <span className="font-medium text-charcoal">
              {formatCurrency(result.taxableIncome)}
            </span>
          </div>
          
          <div className="flex justify-between py-2 border-b border-gray-light">
            <span className="text-gray-dark">Tax Before Rebate</span>
            <span className="font-medium text-charcoal">
              {formatCurrency(result.taxBeforeRebate)}
            </span>
          </div>
          
          {result.rebate > 0 && (
            <div className="flex justify-between py-2 border-b border-gray-light">
              <span className="text-gray-dark">Rebate (Sec 87A)</span>
              <span className="font-medium text-success">
                -{formatCurrency(result.rebate)}
              </span>
            </div>
          )}
          
          <div className="flex justify-between py-2 border-b border-gray-light">
            <span className="text-gray-dark">Surcharge</span>
            <span className="font-medium text-charcoal">
              {formatCurrency(result.surcharge)}
            </span>
          </div>
          
          <div className="flex justify-between py-2 border-b border-gray-light">
            <span className="text-gray-dark">Cess (4%)</span>
            <span className="font-medium text-charcoal">
              {formatCurrency(result.cess)}
            </span>
          </div>
          
          <div className="flex justify-between py-3 bg-surface px-4">
            <span className="font-bold text-black">Total Tax Payable</span>
            <span className="font-bold text-black">
              {formatCurrency(result.totalTax)}
            </span>
          </div>
          
          <div className="flex justify-between py-2">
            <span className="text-gray-dark">Effective Tax Rate</span>
            <span className="font-medium text-charcoal">
              {result.effectiveRate.toFixed(1)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );

  const getTaxBreakdown = (regime: Regime, age: Age) => {
    const slabs = regime === 'old' ? OLD_TAX_SLABS[age] : NEW_TAX_SLABS;
    const taxableIncome = Math.max(0, (parseFloat(income) || 0) - 75000 - (regime === 'old' ? (parseFloat(deductions) || 0) : 0));
    
    return slabs.map((slab, index) => {
      let taxableInSlab = 0;
      if (slab.max) {
        taxableInSlab = Math.min(taxableIncome, slab.max) - slab.min;
      } else {
        taxableInSlab = Math.max(0, taxableIncome - slab.min);
      }
      
      const tax = taxableInSlab * slab.rate;
      
      return {
        ...slab,
        taxableAmount: Math.max(0, taxableInSlab),
        taxAmount: tax,
        isLast: !slab.max,
      };
    }).filter(slab => slab.taxableAmount > 0);
  };

  const oldBreakdown = getTaxBreakdown('old', age);
  const newBreakdown = getTaxBreakdown('new', 'general');

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">Income Tax Calculator (FY 2025-26)</h1>
          <p className="text-lg text-gray-dark leading-relaxed max-w-3xl mx-auto">
            Calculate your income tax under both old and new regimes for Financial Year 2025-26. 
            Compare deductions, rebates, and find the most beneficial regime for your situation.
          </p>
        </div>

        {/* AdSense Mobile Banner */}
        <AdSense slot="mobile-banner" className="max-w-4xl mx-auto mb-8" />

        {/* Calculator Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Input Form */}
          <div className="lg:col-span-7">
            <Card title="Tax Calculation Details" variant="info">
              <div className="space-y-6">
                <Input
                  label="Annual Gross Income"
                  type="number"
                  value={income}
                  onChange={setIncome}
                  placeholder="Enter annual income"
                  prefix="₹"
                  helperText="Total income from all sources before deductions"
                  required
                />
                
                <Input
                  label="Total Deductions (Chapter VI-A)"
                  type="number"
                  value={deductions}
                  onChange={setDeductions}
                  placeholder="Enter deductions"
                  prefix="₹"
                  helperText="Section 80C, 80D, etc. (only available in old regime)"
                />

                <div className="space-y-4">
                  <label className="block text-base text-charcoal">
                    Age Category
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'general', label: 'General (<60)', note: 'Basic exemption: ₹2.5L' },
                      { value: 'senior', label: 'Senior (60-80)', note: 'Basic exemption: ₹3L' },
                      { value: 'superSenior', label: 'Super Senior (80+)', note: 'Basic exemption: ₹5L' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setAge(option.value as Age)}
                        className={`p-3 text-left border transition-colors ${
                          age === option.value
                            ? 'border-accent-primary bg-accent-primary text-white'
                            : 'border-gray-light hover:border-accent-primary'
                        }`}
                      >
                        <div className="font-medium text-sm">{option.label}</div>
                        <div className="text-xs opacity-80">{option.note}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Results Comparison */}
          <div className="lg:col-span-5">
            <Card title="Tax Regime Comparison" variant="result">
              {oldResult && newResult ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-surface">
                      <div className="text-sm text-gray-dark mb-1">Old Regime</div>
                      <div className="text-xl font-bold text-black">
                        {formatCurrency(oldResult.totalTax)}
                      </div>
                    </div>
                    <div className="text-center p-4 bg-surface">
                      <div className="text-sm text-gray-dark mb-1">New Regime</div>
                      <div className="text-xl font-bold text-black">
                        {formatCurrency(newResult.totalTax)}
                      </div>
                    </div>
                  </div>

                  <div className="text-center py-4 border-t border-b border-gray-light">
                    <div className="text-sm text-gray-dark mb-1">Savings with Better Regime</div>
                    <div className="text-2xl font-bold text-success">
                      {formatCurrency(Math.abs(oldResult.totalTax - newResult.totalTax))}
                    </div>
                    <div className="text-xs text-gray-medium">
                      {oldResult.totalTax < newResult.totalTax ? 'Old Regime Better' : 'New Regime Better'}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-dark">Effective Rate (Old)</span>
                      <span className="font-medium">{oldResult.effectiveRate.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-dark">Effective Rate (New)</span>
                      <span className="font-medium">{newResult.effectiveRate.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-dark py-8">
                  Enter income details to compare tax regimes
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* AdSense Rectangle */}
        <div className="mb-12">
          <AdSense slot="rectangle" className="max-w-4xl mx-auto" />
        </div>

        {/* Detailed Tax Breakdowns */}
        {oldResult && newResult && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card title="Old Tax Regime Breakdown" variant="table">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-surface">
                      <th className="text-left p-3 text-sm font-bold text-black uppercase">Income Range</th>
                      <th className="text-right p-3 text-sm font-bold text-black uppercase">Tax Rate</th>
                      <th className="text-right p-3 text-sm font-bold text-black uppercase">Tax Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {oldBreakdown.map((slab, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                        <td className="p-3 text-sm text-charcoal">
                          ₹{slab.min.toLocaleString()} - {slab.max?.toLocaleString() || '∞'}
                        </td>
                        <td className="p-3 text-sm text-charcoal text-right">
                          {(slab.rate * 100).toFixed(0)}%
                        </td>
                        <td className="p-3 text-sm text-charcoal text-right">
                          {formatCurrency(slab.taxAmount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <Card title="New Tax Regime Breakdown" variant="table">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-surface">
                      <th className="text-left p-3 text-sm font-bold text-black uppercase">Income Range</th>
                      <th className="text-right p-3 text-sm font-bold text-black uppercase">Tax Rate</th>
                      <th className="text-right p-3 text-sm font-bold text-black uppercase">Tax Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newBreakdown.map((slab, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                        <td className="p-3 text-sm text-charcoal">
                          ₹{slab.min.toLocaleString()} - {slab.max?.toLocaleString() || '∞'}
                        </td>
                        <td className="p-3 text-sm text-charcoal text-right">
                          {(slab.rate * 100).toFixed(0)}%
                        </td>
                        <td className="p-3 text-sm text-charcoal text-right">
                          {formatCurrency(slab.taxAmount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Regime Features Comparison */}
        <div className="mb-12">
          <Card title="Regime Features Comparison" variant="info">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface">
                    <th className="text-left p-3 text-sm font-bold text-black uppercase">Feature</th>
                    <th className="text-left p-3 text-sm font-bold text-black uppercase">Old Regime</th>
                    <th className="text-left p-3 text-sm font-bold text-black uppercase">New Regime</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: 'Basic Exemption',
                      old: '₹2.5L (₹3L senior, ₹5L super-senior)',
                      new: '₹4L (enhanced rebate up to ₹12L)',
                    },
                    {
                      feature: 'Tax Slabs',
                      old: '5%, 20%, 30%',
                      new: '5%, 10%, 15%, 20%, 25%, 30%',
                    },
                    {
                      feature: 'Standard Deduction',
                      old: '₹75,000',
                      new: '₹75,000',
                    },
                    {
                      feature: 'Section 80C',
                      old: 'Available (₹1.5L limit)',
                      new: 'Not Available',
                    },
                    {
                      feature: 'Section 80D',
                      old: 'Available',
                      new: 'Not Available',
                    },
                    {
                      feature: 'HRA/LTA',
                      old: 'Available if eligible',
                      new: 'Not Available',
                    },
                    {
                      feature: 'Enhanced Rebate',
                      old: 'Up to ₹12,500',
                      new: 'Up to ₹12L income',
                    },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                      <td className="p-3 text-sm font-medium text-charcoal">{row.feature}</td>
                      <td className="p-3 text-sm text-charcoal">{row.old}</td>
                      <td className="p-3 text-sm text-charcoal">{row.new}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Tax Saving Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card title="Old Regime Tax Saving Tips" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                Maximize your savings with these deductions and exemptions:
              </p>
              <div className="text-sm text-gray-dark space-y-2">
                <div><strong>Section 80C (₹1.5 lakh limit):</strong></div>
                <div>• ELSS Mutual Funds</div>
                <div>• Public Provident Fund (PPF)</div>
                <div>• Employee Provident Fund (EPF)</div>
                <div>• National Savings Certificate (NSC)</div>
                <div>• Tax-saving Fixed Deposits</div>
                
                <div className="mt-4"><strong>Section 80D:</strong></div>
                <div>• Health Insurance Premiums</div>
                
                <div className="mt-4"><strong>Other Benefits:</strong></div>
                <div>• House Rent Allowance (HRA)</div>
                <div>• Leave Travel Allowance (LTA)</div>
                <div>• NPS Contributions (80CCD(1B))</div>
              </div>
            </div>
          </Card>

          <Card title="New Regime Benefits" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                Simplified tax structure with enhanced benefits:
              </p>
              <div className="text-sm text-gray-dark space-y-2">
                <div><strong>Higher Tax-Free Income:</strong></div>
                <div>• No tax up to ₹12 lakh income</div>
                <div>• Standard deduction still available</div>
                
                <div className="mt-4"><strong>Simplified Process:</strong></div>
                <div>• No need to track numerous deductions</div>
                <div>• Reduced paperwork and documentation</div>
                <div>• Lower compliance burden</div>
                
                <div className="mt-4"><strong>Better for:</strong></div>
                <div>• Fresh graduates and beginners</div>
                <div>• Those with minimal deductions</div>
                <div>• Investors preferring simplicity</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card title="Important Disclaimers" variant="info">
          <div className="text-sm text-gray-dark space-y-2">
            <p>
              • This calculator provides estimates based on the Finance Act, 2025 for FY 2025-26.
            </p>
            <p>
              • Tax calculations may vary based on specific circumstances and other income sources.
            </p>
            <p>
              • Surcharge and cess calculations are simplified and may differ in actual scenarios.
            </p>
            <p>
              • Always consult a chartered accountant or tax advisor for personalized advice.
            </p>
            <p>
              • Agricultural income integration and other special provisions are not covered in this calculator.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default IncomeTax;