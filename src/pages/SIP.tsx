import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import LineChart from '../components/charts/LineChart';
import AdSense from '../components/AdSense';
import { 
  calculateSIP, 
  generateSIPTimeline, 
  formatCurrency, 
  debounce 
} from '../utils/financialCalculations';

const SIP: React.FC = () => {
  const [monthlyAmount, setMonthlyAmount] = useState<string>('10000');
  const [annualReturn, setAnnualReturn] = useState<string>('12');
  const [years, setYears] = useState<string>('15');
  const [stepUpRate, setStepUpRate] = useState<string>('0');
  const [result, setResult] = useState<any>(null);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [showStepUp, setShowStepUp] = useState(false);

  // Debounced calculation
  const calculateDebounced = debounce(() => {
    const p = parseFloat(monthlyAmount) || 0;
    const r = parseFloat(annualReturn) || 0;
    const y = parseFloat(years) || 0;
    const stepUp = parseFloat(stepUpRate) || 0;

    if (p > 0 && r >= 0 && y > 0) {
      const calculationResult = calculateSIP(p, r, y, stepUp);
      const timelineData = generateSIPTimeline(p, r, y, stepUp);
      setResult(calculationResult);
      setTimeline(timelineData);
    }
  }, 300);

  useEffect(() => {
    calculateDebounced();
  }, [monthlyAmount, annualReturn, years, stepUpRate]);

  const generateChartData = () => {
    if (!timeline.length) return null;

    // Yearly aggregation
    const yearlyData: { [key: number]: any } = {};
    
    timeline.forEach((month) => {
      if (!yearlyData[month.year]) {
        yearlyData[month.year] = {
          year: month.year,
          totalContributions: 0,
          balance: 0,
        };
      }
      yearlyData[month.year].totalContributions = month.totalContributions;
      yearlyData[month.year].balance = month.balance;
    });

    const years = Object.keys(yearlyData).map(Number).sort((a, b) => a - b);
    const contributions = years.map(year => yearlyData[year].totalContributions);
    const corpus = years.map(year => yearlyData[year].balance);
    const growth = corpus.map((value, index) => Math.max(0, value - contributions[index]));

    return {
      labels: years.map(y => `Year ${y}`),
      datasets: [
        {
          label: 'Total Corpus',
          data: corpus,
          borderColor: '#003366',
          backgroundColor: 'rgba(0, 51, 102, 0.1)',
          fill: true,
        },
        {
          label: 'Your Contributions',
          data: contributions,
          borderColor: '#666666',
          backgroundColor: 'rgba(102, 102, 102, 0.1)',
          fill: true,
        },
        {
          label: 'Investment Growth',
          data: growth,
          borderColor: '#006633',
          backgroundColor: 'rgba(0, 102, 51, 0.1)',
          fill: true,
        },
      ],
    };
  };

  const chartData = generateChartData();

  const getStepUpComparison = () => {
    if (!timeline.length) return null;
    
    // Compare with and without step-up
    const flatResult = calculateSIP(parseFloat(monthlyAmount), parseFloat(annualReturn), parseFloat(years), 0);
    const stepUpResult = result;
    
    return {
      flat: flatResult,
      stepUp: stepUpResult,
      improvement: stepUpResult.maturityValue - flatResult.maturityValue,
    };
  };

  const comparison = getStepUpComparison();

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-black mb-4">SIP Calculator</h1>
          <p className="text-lg text-gray-dark leading-relaxed max-w-3xl mx-auto">
            Plan your Systematic Investment Plan (SIP) with compound interest calculations. 
            See how your investments grow over time with interactive charts and step-up options.
          </p>
        </div>

        {/* AdSense Mobile Banner */}
        <AdSense slot="mobile-banner" className="max-w-4xl mx-auto mb-8" />

        {/* Calculator Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Input Form */}
          <div className="lg:col-span-7">
            <Card title="SIP Investment Details" variant="info">
              <div className="space-y-6">
                <Input
                  label="Monthly SIP Amount"
                  type="number"
                  value={monthlyAmount}
                  onChange={setMonthlyAmount}
                  placeholder="Enter monthly amount"
                  prefix="₹"
                  helperText="Amount you plan to invest every month"
                  required
                />
                
                <Input
                  label="Expected Annual Return"
                  type="number"
                  step="0.1"
                  value={annualReturn}
                  onChange={setAnnualReturn}
                  placeholder="Enter expected return"
                  suffix="%"
                  helperText="Average annual return you expect from the investment"
                  required
                />
                
                <Input
                  label="Investment Period"
                  type="number"
                  value={years}
                  onChange={setYears}
                  placeholder="Enter duration"
                  suffix="years"
                  helperText="How long you plan to invest"
                  required
                />

                <div className="space-y-2">
                  <Button
                    variant="secondary"
                    onClick={() => setShowStepUp(!showStepUp)}
                    className="w-full"
                  >
                    {showStepUp ? 'Disable' : 'Enable'} Step-up SIP
                  </Button>
                  
                  {showStepUp && (
                    <Input
                      label="Annual Step-up Rate"
                      type="number"
                      step="0.1"
                      value={stepUpRate}
                      onChange={setStepUpRate}
                      placeholder="Enter step-up rate"
                      suffix="%"
                      helperText="Percentage increase in SIP amount each year"
                    />
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-5">
            <Card title="SIP Calculation Results" variant="result">
              {result ? (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-sm text-gray-dark mb-1">Maturity Value</div>
                    <div className="text-3xl font-bold text-black mb-2">
                      {formatCurrency(result.maturityValue)}
                    </div>
                    <div className="text-xs text-gray-medium">
                      after {years} years
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Total Investment</span>
                      <span className="font-medium text-charcoal">
                        {formatCurrency(result.totalInvestment)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-light">
                      <span className="text-gray-dark">Estimated Returns</span>
                      <span className="font-medium text-success">
                        {formatCurrency(result.estimatedReturns)}
                      </span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-dark">Return Rate</span>
                      <span className="font-medium text-charcoal">
                        {annualReturn}%
                      </span>
                    </div>
                  </div>

                  <div className="bg-surface p-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-dark mb-1">Wealth Multiplier</div>
                      <div className="text-xl font-bold text-success">
                        {(result.maturityValue / result.totalInvestment).toFixed(1)}x
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-dark py-8">
                  Enter investment details to see SIP projections
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* AdSense Rectangle */}
        <div className="mb-12">
          <AdSense slot="rectangle" className="max-w-4xl mx-auto" />
        </div>

        {/* Investment Growth Chart */}
        {chartData && (
          <div className="mb-12">
            <Card title="Investment Growth Over Time" variant="result">
              <LineChart
                labels={chartData.labels}
                datasets={chartData.datasets}
                title="SIP Corpus vs Contributions vs Growth"
                yAxisLabel="Amount (₹)"
              />
              <div className="mt-4 text-sm text-gray-dark">
                <p>
                  This chart shows how your SIP corpus grows over time, separating your contributions 
                  from the power of compound interest. Notice how growth eventually dominates contributions 
                  in later years.
                </p>
              </div>
            </Card>
          </div>
        )}

        {/* Step-up Comparison */}
        {showStepUp && comparison && (
          <div className="mb-12">
            <Card title="Step-up SIP Impact" variant="info">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-sm text-gray-dark mb-1">Flat SIP</div>
                  <div className="text-xl font-bold text-charcoal mb-2">
                    {formatCurrency(comparison.flat.maturityValue)}
                  </div>
                  <div className="text-xs text-gray-medium">
                    {formatCurrency(comparison.flat.totalInvestment)} invested
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-dark mb-1">With Step-up</div>
                  <div className="text-xl font-bold text-success mb-2">
                    {formatCurrency(comparison.stepUp.maturityValue)}
                  </div>
                  <div className="text-xs text-gray-medium">
                    {formatCurrency(comparison.stepUp.totalInvestment)} invested
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-dark mb-1">Extra Wealth</div>
                  <div className="text-xl font-bold text-accent-primary mb-2">
                    {formatCurrency(comparison.improvement)}
                  </div>
                  <div className="text-xs text-gray-medium">
                    Additional returns
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Methodology */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card title="SIP Formula" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                The SIP calculation uses the future value of annuity formula:
              </p>
              <div className="bg-surface p-4 font-mono text-sm">
                <div className="text-center">
                  FV = P × {`{[(1 + r)^n − 1] / r} × (1 + r)`}
                </div>
              </div>
              <div className="text-sm text-gray-dark space-y-1">
                <div><strong>Where:</strong></div>
                <div>• P = Monthly SIP amount</div>
                <div>• r = Monthly return rate (annual rate ÷ 12)</div>
                <div>• n = Total number of installments</div>
                <div>• FV = Future value (maturity amount)</div>
              </div>
            </div>
          </Card>

          <Card title="Step-up SIP Benefits" variant="info">
            <div className="space-y-4">
              <p className="text-gray-dark">
                <strong>Step-up SIP</strong> increases your monthly investment annually to match income growth and inflation.
              </p>
              <div className="text-sm text-gray-dark space-y-2">
                <div><strong>Key Benefits:</strong></div>
                <div>• Aligns with income growth</div>
                <div>• Combats inflation impact</div>
                <div>• Accelerates wealth creation</div>
                <div>• Maintains lifestyle compatibility</div>
              </div>
              <p className="text-sm text-gray-dark">
                Even a 5-10% annual step-up can significantly boost your final corpus 
                while keeping the increase manageable in your monthly budget.
              </p>
            </div>
          </Card>
        </div>

        {/* Power of Compounding */}
        <Card title="The Power of Compounding" variant="info">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-sm text-gray-dark mb-2">Years 1-5</div>
              <div className="text-lg font-medium text-charcoal">
                Contributions Dominate
              </div>
              <div className="text-sm text-gray-dark mt-2">
                Early years see minimal growth as the base is building up.
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-dark mb-2">Years 6-10</div>
              <div className="text-lg font-medium text-charcoal">
                Growth Accelerates
              </div>
              <div className="text-sm text-gray-dark mt-2">
                Compound interest begins to show its power.
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-dark mb-2">Years 11+</div>
              <div className="text-lg font-medium text-charcoal">
                Wealth Explosion
              </div>
              <div className="text-sm text-gray-dark mt-2">
                Growth significantly exceeds new contributions.
              </div>
            </div>
          </div>
        </Card>

        {/* Disclaimer */}
        <Card title="Important Disclaimers" variant="info">
          <div className="text-sm text-gray-dark space-y-2">
            <p>
              • SIP calculations assume constant returns and are for illustrative purposes only.
            </p>
            <p>
              • Actual returns may vary significantly due to market volatility and economic conditions.
            </p>
            <p>
              • Past performance does not guarantee future results. Please consult a financial advisor.
            </p>
            <p>
              • This calculator does not account for taxes, loads, or expense ratios.
            </p>
            <p>
              • Step-up SIP calculations use simplified assumptions and may differ from actual implementations.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SIP;