import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import BarChart from '../components/charts/BarChart';
import AdSense from '../components/AdSense';
import { 
  calculateFD, 
  formatCurrency, 
  formatPercentage,
  debounce 
} from '../utils/financialCalculations';

type Frequency = 'yearly' | 'half-yearly' | 'quarterly' | 'monthly';

const FD: React.FC = () => {
  const [principal, setPrincipal] = useState<string>('100000');
  const [interestRate, setInterestRate] = useState<string>('7.0');
  const [tenure, setTenure] = useState<string>('5');
  const [frequency, setFrequency] = useState<Frequency>('quarterly');
  const [isSimple, setIsSimple] = useState<boolean>(false);
  const [isTaxSaving, setIsTaxSaving] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);

  // Debounced calculation
  const calculateDebounced = debounce(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(interestRate) || 0;
    const t = parseFloat(tenure) || 0;

    if (p > 0 && r >= 0 && t > 0) {
      const calculationResult = calculateFD(p, r, t, frequency, isSimple);
      setResult(calculationResult);
    }
  }, 300);

  useEffect(() => {
    calculateDebounced();
  }, [principal, interestRate, tenure, frequency, isSimple]);

  const generateComparisonData = () => {
    if (!result) return null;

    const frequencies: Frequency[] = ['monthly', 'quarterly', 'half-yearly', 'yearly'];
    const labels = frequencies.map(f => {
      switch (f) {
        case 'monthly': return 'Monthly';
        case 'quarterly': return 'Quarterly';
        case 'half-yearly': return 'Half-yearly';
        case 'yearly': return 'Yearly';
        default: return f;
      }
    });

    const datasets = frequencies.map(freq => {
      const calcResult = calculateFD(
        parseFloat(principal) || 0,
        parseFloat(interestRate) || 0,
        parseFloat(tenure) || 0,
        freq,
        false
      );
      return {
        label: `Compounded ${freq}`,
        data: [calcResult.maturityAmount],
        backgroundColor: freq === frequency ? '#003366' : '#666666',
      };
    });

    return {
      labels: ['Maturity Amount'],
      datasets: datasets,
    };
  };

  const getTDSInfo = () => {
    const maturityAmount = result?.maturityAmount || 0;
    const annualInterest = maturityAmount - (parseFloat(principal) || 0);
    
    const isSeniorCitizen = true; // Assume for TDS calculation
    
    if (annualInterest > 50000) {
      const tdsRate = 0.10; // 10% with PAN
      const tdsAmount = annualInterest * tdsRate;
      return {
        applicable: true,
        threshold: 50000,
        rate: tdsRate,
        amount: tdsAmount,
        netAmount: maturityAmount - tdsAmount,
      };
    }
    
    return {
      applicable: false,
      threshold: 50000,
      rate: 0,
      amount: 0,
      netAmount: maturityAmount,
    };
  };

  const comparisonData = generateComparisonData();
  const tdsInfo = getTDSInfo();

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">FD Returns Calculator</h1>
          <p className="text-lg text-gray-dark leading-relaxed max-w-3xl mx-auto">
            Calculate Fixed Deposit returns with compound interest, compare different compounding frequencies, 
            and understand TDS implications. Plan your savings with accurate projections.
          </p>
        </div>

        {/* AdSense Mobile Banner */}
        <AdSense slot="mobile-banner" className="max-w-4xl mx-auto mb-8" />

        {/* Calculator Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Input Form */}
          <div className="lg:col-span-7">
            <Card title="FD Investment Details" variant="info">
              <div className="space-y-6">
                <Input
                  label="Principal Amount"
                  type="number"
                  value={principal}
                  onChange={setPrincipal}
                  placeholder="Enter principal amount"
                  prefix="₹"
                  helperText="Initial deposit amount"
                  required
                />
                
                <Input
                  label="Interest Rate (per annum)"
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={setInterestRate}
                  placeholder="Enter interest rate"
                  suffix="%"
                  helperText="Annual interest rate offered by the bank"
                  required
                />
                
                <Input
                  label="Tenure"
                  type="number"
                  value={tenure}
                  onChange={setTenure}
                  placeholder="Enter tenure"
                  suffix="years"
                  helperText="Investment duration in years"
                  required
                />

                <div className="space-y-4">
                  <label className="block text-base text-charcoal">
                    Compounding Frequency
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: 'monthly', label: 'Monthly' },
                      { value: 'quarterly', label: 'Quarterly' },
                      { value: 'half-yearly', label: 'Half-yearly' },
                      { value: 'yearly', label: 'Yearly' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFrequency(option.value as Frequency)}
                        className={`p-3 text-center border transition-colors ${
                          frequency === option.value
                            ? 'border-accent-primary bg-accent-primary text-white'
                            : 'border-gray-light hover:border-accent-primary'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="simpleInterest"
                      checked={isSimple}
                      onChange={(e) => setIsSimple(e.target.checked)}
                      className="w-4 h-4 text-accent-primary border-gray-light focus:ring-accent-primary"
                    />
                    <label htmlFor="simpleInterest" className="text-base text-charcoal">
                      Use Simple Interest (for payout FDs)
                    </label>
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="taxSaving"
                      checked={isTaxSaving}
                      onChange={(e) => setIsTaxSaving(e.target.checked)}
                      className="w-4 h-4 text-accent-primary border-gray-light focus:ring-accent-primary"
                    />
                    <label htmlFor="taxSaving" className="text-base text-charcoal">
                      Tax-saving FD (5-year lock-in, Section 80C)
                    </label>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-5">
            <Card title="FD Calculation Results" variant="result">
              {result ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-sm text-gray-dark mb-1">Maturity Amount</div>
                    <div className="text-3xl font-bold text-black mb-2">
                      {formatCurrency(result.maturityAmount)}
                    </div>
                    <div className="text-xs text-gray-medium">
                      after {tenure} years
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Principal Amount</span>
                      <span className="font-medium text-charcoal">
                        {formatCurrency(result.principal)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Interest Earned</span>
                      <span className="font-medium text-success">
                        {formatCurrency(result.totalInterest)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-dark">
                        {isSimple ? 'Nominal Rate' : 'Effective Rate'}
                      </span>
                      <span className="font-medium text-charcoal">
                        {formatPercentage(result.effectiveAnnualRate)}
                      </span>
                    </div>
                  </div>

                  {isTaxSaving && (
                    <div className="bg-surface p-4">
                      <div className="text-sm font-bold text-black mb-2">Tax-saving FD Benefits</div>
                      <div className="text-xs text-gray-dark space-y-1">
                        <div>• Section 80C deduction up to ₹1.5 lakh</div>
                        <div>• 5-year mandatory lock-in period</div>
                        <div>• Interest remains taxable</div>
                        <div>• No premature withdrawal allowed</div>
                      </div>
                    </div>
                  )}

                  {tdsInfo.applicable && (
                    <div className="bg-surface p-4">
                      <div className="text-sm font-bold text-black mb-2">TDS Information</div>
                      <div className="text-xs text-gray-dark space-y-1">
                        <div>• Annual interest: {formatCurrency(result.totalInterest)}</div>
                        <div>• TDS @ {formatPercentage(tdsInfo.rate * 100)}: {formatCurrency(tdsInfo.amount)}</div>
                        <div>• Net amount after TDS: {formatCurrency(tdsInfo.netAmount)}</div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-gray-dark py-8">
                  Enter FD details to see maturity projections
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* AdSense Rectangle */}
        <div className="mb-12">
          <AdSense slot="rectangle" className="max-w-4xl mx-auto" />
        </div>

        {/* Compounding Frequency Comparison */}
        {comparisonData && (
          <div className="mb-12">
            <Card title="Compounding Frequency Impact" variant="info">
              <p className="text-gray-dark mb-6">
                See how different compounding frequencies affect your maturity amount:
              </p>
              <BarChart
                labels={['Maturity Amount']}
                datasets={[
                  {
                    label: 'Monthly Compounding',
                    data: [calculateFD(
                      parseFloat(principal) || 0,
                      parseFloat(interestRate) || 0,
                      parseFloat(tenure) || 0,
                      'monthly',
                      false
                    ).maturityAmount],
                    backgroundColor: '#003366',
                  },
                  {
                    label: 'Quarterly Compounding',
                    data: [calculateFD(
                      parseFloat(principal) || 0,
                      parseFloat(interestRate) || 0,
                      parseFloat(tenure) || 0,
                      'quarterly',
                      false
                    ).maturityAmount],
                    backgroundColor: '#666666',
                  },
                  {
                    label: 'Half-yearly Compounding',
                    data: [calculateFD(
                      parseFloat(principal) || 0,
                      parseFloat(interestRate) || 0,
                      parseFloat(tenure) || 0,
                      'half-yearly',
                      false
                    ).maturityAmount],
                    backgroundColor: '#999999',
                  },
                  {
                    label: 'Yearly Compounding',
                    data: [calculateFD(
                      parseFloat(principal) || 0,
                      parseFloat(interestRate) || 0,
                      parseFloat(tenure) || 0,
                      'yearly',
                      false
                    ).maturityAmount],
                    backgroundColor: '#CCCCCC',
                  },
                ]}
                title="Maturity Amount by Compounding Frequency"
                yAxisLabel="Amount (₹)"
              />
            </Card>
          </div>
        )}

        {/* TDS Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card title="TDS on FD Interest" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                Fixed Deposit interest is subject to Tax Deducted at Source (TDS):
              </p>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-gray-light">
                  <span className="text-gray-dark">Threshold (General)</span>
                  <span className="font-medium text-charcoal">₹50,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-light">
                  <span className="text-gray-dark">Threshold (Senior Citizens)</span>
                  <span className="font-medium text-charcoal">₹1,00,000</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-light">
                  <span className="text-gray-dark">TDS Rate (with PAN)</span>
                  <span className="font-medium text-charcoal">10%</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-light">
                  <span className="text-gray-dark">TDS Rate (without PAN)</span>
                  <span className="font-medium text-charcoal">20%</span>
                </div>
              </div>
              <div className="text-sm text-gray-dark">
                <strong>Form 15G/15H:</strong> Senior citizens and others below taxable limit 
                can submit these forms to avoid TDS deduction.
              </div>
            </div>
          </Card>

          <Card title="Tax-saving FD vs Regular FD" variant="info">
            <div className="space-y-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface">
                    <th className="text-left p-2 text-xs font-bold text-black">Feature</th>
                    <th className="text-left p-2 text-xs font-bold text-black">Tax-saving FD</th>
                    <th className="text-left p-2 text-xs font-bold text-black">Regular FD</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      feature: 'Lock-in Period',
                      taxSaving: '5 years',
                      regular: 'No lock-in',
                    },
                    {
                      feature: 'Section 80C Benefit',
                      taxSaving: 'Up to ₹1.5 lakh',
                      regular: 'Not available',
                    },
                    {
                      feature: 'Interest Taxability',
                      taxSaving: 'Taxable',
                      regular: 'Taxable',
                    },
                    {
                      feature: 'Premature Withdrawal',
                      taxSaving: 'Not allowed',
                      regular: 'Allowed with penalty',
                    },
                    {
                      feature: 'Loan Against FD',
                      taxSaving: 'Not allowed',
                      regular: 'Allowed',
                    },
                  ].map((row, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                      <td className="p-2 text-xs text-charcoal">{row.feature}</td>
                      <td className="p-2 text-xs text-charcoal">{row.taxSaving}</td>
                      <td className="p-2 text-xs text-charcoal">{row.regular}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* FD Types Comparison */}
        <Card title="Fixed Deposit Types" variant="table">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface">
                  <th className="text-left p-3 text-sm font-bold text-black uppercase">FD Type</th>
                  <th className="text-left p-3 text-sm font-bold text-black uppercase">Features</th>
                  <th className="text-left p-3 text-sm font-bold text-black uppercase">Best For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    type: 'Regular FD',
                    features: 'Flexible tenure, loan facility, premature withdrawal',
                    bestFor: 'Emergency funds and liquid savings',
                  },
                  {
                    type: 'Tax-saving FD',
                    features: 'Section 80C deduction, 5-year lock-in',
                    bestFor: 'Tax planning and long-term savings',
                  },
                  {
                    type: 'Senior Citizen FD',
                    features: 'Higher interest rates, special benefits',
                    bestFor: 'Retired individuals seeking stable income',
                  },
                  {
                    type: 'Cumulative FD',
                    features: 'Interest compounded, paid at maturity',
                    bestFor: 'Long-term wealth creation',
                  },
                  {
                    type: 'Non-cumulative FD',
                    features: 'Interest paid periodically (monthly/quarterly)',
                    bestFor: 'Regular income requirements',
                  },
                ].map((fd, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                    <td className="p-3 text-sm font-medium text-charcoal">{fd.type}</td>
                    <td className="p-3 text-sm text-charcoal">{fd.features}</td>
                    <td className="p-3 text-sm text-charcoal">{fd.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Disclaimer */}
        <Card title="Important Disclaimers" variant="info">
          <div className="text-sm text-gray-dark space-y-2">
            <p>
              • FD interest rates and terms vary by bank and are subject to change.
            </p>
            <p>
              • TDS calculations are simplified and actual deductions may vary based on total income.
            </p>
            <p>
              • Tax-saving FDs cannot be withdrawn prematurely or used as loan collateral.
            </p>
            <p>
              • Always verify current rates and terms with your bank before investing.
            </p>
            <p>
              • This calculator is for estimation purposes only and does not constitute investment advice.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FD;