import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import PieChart from '../components/charts/PieChart';
import AdSense from '../components/AdSense';
import { 
  calculateEMI, 
  generateAmortizationSchedule, 
  formatCurrency, 
  formatNumber,
  debounce 
} from '../utils/financialCalculations';

const EMI: React.FC = () => {
  const [principal, setPrincipal] = useState<string>('2500000');
  const [interestRate, setInterestRate] = useState<string>('9.0');
  const [tenure, setTenure] = useState<string>('20');
  const [result, setResult] = useState<any>(null);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [showAmortization, setShowAmortization] = useState(false);

  // Debounced calculation
  const calculateDebounced = debounce(() => {
    const p = parseFloat(principal) || 0;
    const r = parseFloat(interestRate) || 0;
    const t = parseFloat(tenure) || 0;

    if (p > 0 && r >= 0 && t > 0) {
      const { result, schedule } = generateAmortizationSchedule(p, r, t);
      setResult(result);
      setSchedule(schedule);
    }
  }, 300);

  useEffect(() => {
    calculateDebounced();
  }, [principal, interestRate, tenure]);

  const formatYearlySchedule = () => {
    const yearlyData: any[] = [];
    for (let i = 0; i < schedule.length; i += 12) {
      const yearData = schedule.slice(i, i + 12);
      const openingBalance = yearData[0]?.openingBalance || 0;
      const totalInterest = yearData.reduce((sum, month) => sum + month.interest, 0);
      const totalPrincipal = yearData.reduce((sum, month) => sum + month.principal, 0);
      const closingBalance = yearData[yearData.length - 1]?.closingBalance || 0;

      yearlyData.push({
        year: Math.floor(i / 12) + 1,
        openingBalance,
        totalInterest,
        totalPrincipal,
        closingBalance,
      });
    }
    return yearlyData;
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">EMI Calculator</h1>
          <p className="text-lg text-gray-dark leading-relaxed max-w-3xl mx-auto">
            Calculate your Equated Monthly Installment (EMI) for home loans, car loans, and personal loans. 
            Get detailed principal and interest breakdown with interactive charts and amortization schedules.
          </p>
        </div>

        {/* AdSense Mobile Banner */}
        <AdSense slot="mobile-banner" className="max-w-4xl mx-auto mb-8" />

        {/* Calculator Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Input Form */}
          <div className="lg:col-span-7">
            <Card title="Loan Details" variant="info">
              <div className="space-y-6">
                <Input
                  label="Loan Amount"
                  type="number"
                  value={principal}
                  onChange={setPrincipal}
                  placeholder="Enter loan amount"
                  prefix="₹"
                  helperText="Principal amount you want to borrow"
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
                  helperText="Annual interest rate offered by the lender"
                  required
                />
                
                <Input
                  label="Loan Tenure"
                  type="number"
                  value={tenure}
                  onChange={setTenure}
                  placeholder="Enter tenure"
                  suffix="years"
                  helperText="Duration of the loan in years"
                  required
                />
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-5">
            <Card title="EMI Calculation Results" variant="result">
              {result ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-sm text-gray-dark mb-1">Monthly EMI</div>
                    <div className="text-3xl font-bold text-black mb-4">
                      {formatCurrency(result.emi)}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Total Interest</span>
                      <span className="font-medium text-charcoal">
                        {formatCurrency(result.totalInterest)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Total Amount</span>
                      <span className="font-medium text-charcoal">
                        {formatCurrency(result.totalAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-dark">Principal Amount</span>
                      <span className="font-medium text-charcoal">
                        {formatCurrency(result.principal)}
                      </span>
                    </div>
                  </div>

                  {result.emi > 0 && (
                    <div className="pt-4">
                      <PieChart
                        labels={['Principal', 'Interest']}
                        data={[result.principal, result.totalInterest]}
                        colors={['#003366', '#666666']}
                        title="Principal vs Interest"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center text-gray-dark py-8">
                  Enter loan details to see EMI calculation
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* AdSense Rectangle */}
        <div className="mb-12">
          <AdSense slot="rectangle" className="max-w-4xl mx-auto" />
        </div>

        {/* Amortization Schedule */}
        {result && schedule.length > 0 && (
          <div className="mb-12">
            <Card title="Amortization Schedule" variant="table">
              <div className="mb-6">
                <Button
                  variant="secondary"
                  onClick={() => setShowAmortization(!showAmortization)}
                >
                  {showAmortization ? 'Hide' : 'Show'} Year-wise Breakdown
                </Button>
              </div>

              {showAmortization && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-surface">
                        <th className="text-left p-3 text-sm font-bold text-black uppercase">Year</th>
                        <th className="text-right p-3 text-sm font-bold text-black uppercase">Opening Balance</th>
                        <th className="text-right p-3 text-sm font-bold text-black uppercase">Interest Paid</th>
                        <th className="text-right p-3 text-sm font-bold text-black uppercase">Principal Paid</th>
                        <th className="text-right p-3 text-sm font-bold text-black uppercase">Closing Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {formatYearlySchedule().map((year, index) => (
                        <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-surface'}>
                          <td className="p-3 text-sm text-charcoal">{year.year}</td>
                          <td className="p-3 text-sm text-charcoal text-right">
                            {formatCurrency(year.openingBalance)}
                          </td>
                          <td className="p-3 text-sm text-charcoal text-right">
                            {formatCurrency(year.totalInterest)}
                          </td>
                          <td className="p-3 text-sm text-charcoal text-right">
                            {formatCurrency(year.totalPrincipal)}
                          </td>
                          <td className="p-3 text-sm text-charcoal text-right">
                            {formatCurrency(year.closingBalance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </div>
        )}

        {/* Methodology */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card title="EMI Formula" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                The EMI calculation uses the reducing-balance method, which is standard for Indian home loans:
              </p>
              <div className="bg-surface p-4 font-mono text-sm">
                <div className="text-center">
                  EMI = P × R × (1 + R)^N / [(1 + R)^N – 1]
                </div>
              </div>
              <div className="text-sm text-gray-dark space-y-1">
                <div><strong>Where:</strong></div>
                <div>• P = Principal loan amount</div>
                <div>• R = Monthly interest rate (annual rate ÷ 12)</div>
                <div>• N = Loan tenure in months</div>
              </div>
            </div>
          </Card>

          <Card title="Understanding EMI" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                <strong>Principal:</strong> The original loan amount you borrow from the lender.
              </p>
              <p className="text-gray-dark">
                <strong>Interest:</strong> The cost of borrowing money, calculated on the outstanding balance.
              </p>
              <p className="text-gray-dark">
                <strong>EMI:</strong> Fixed monthly payment that includes both principal and interest components.
              </p>
              <p className="text-gray-dark text-sm">
                In the early years, the interest component is higher. As you pay down the principal, 
                the interest portion decreases and principal portion increases.
              </p>
            </div>
          </Card>
        </div>

        {/* Disclaimer */}
        <Card title="Important Disclaimers" variant="info">
          <div className="text-sm text-gray-dark space-y-2">
            <p>
              • EMI calculations are based on standard formulas and may vary slightly based on bank-specific practices.
            </p>
            <p>
              • Final EMI amounts may differ due to rounding conventions or specific loan terms.
            </p>
            <p>
              • Always verify calculations with your lender's official calculator before making financial decisions.
            </p>
            <p>
              • This calculator is for educational purposes only and does not constitute financial advice.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default EMI;