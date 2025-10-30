import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, TrendingUp, DollarSign, PiggyBank, Target, Zap, Shield, BookOpen } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import AdSense from '../components/AdSense';

const Home: React.FC = () => {
  const calculators = [
    {
      title: 'EMI Calculator',
      description: 'Calculate your Equated Monthly Installment (EMI) for home loans, car loans, and personal loans with detailed amortization schedules.',
      icon: <Calculator className="w-8 h-8 text-accent-primary" />,
      link: '/emi-calculator',
      color: 'border-l-accent-primary',
    },
    {
      title: 'SIP Calculator',
      description: 'Plan your Systematic Investment Plan (SIP) with compound interest calculations and step-up options for long-term wealth creation.',
      icon: <TrendingUp className="w-8 h-8 text-success" />,
      link: '/sip-calculator',
      color: 'border-l-success',
    },
    {
      title: 'Income Tax Calculator',
      description: 'Compare old vs new tax regimes for FY 2025-26, calculate deductions, and optimize your tax savings with detailed breakdowns.',
      icon: <DollarSign className="w-8 h-8 text-accent-primary" />,
      link: '/income-tax-calculator',
      color: 'border-l-accent-primary',
    },
    {
      title: 'FD Calculator',
      description: 'Calculate Fixed Deposit returns with compound interest, TDS implications, and tax-saving FD options under Section 80C.',
      icon: <PiggyBank className="w-8 h-8 text-charcoal" />,
      link: '/fd-calculator',
      color: 'border-l-charcoal',
    },
  ];

  const trustFeatures = [
    {
      icon: <Target className="w-6 h-6 text-accent-primary" />,
      title: 'Accurate Formulas',
      description: 'Mathematically precise calculations following Indian banking standards and RBI guidelines.',
    },
    {
      icon: <Zap className="w-6 h-6 text-accent-primary" />,
      title: 'Instant Results',
      description: 'Real-time calculations with interactive charts and detailed breakdowns.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-accent-primary" />,
      title: 'Educational Content',
      description: 'Learn the methodology behind each calculation with examples and explanations.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 tracking-tight">
            Accurate Financial Calculators
          </h1>
          <p className="text-xl text-charcoal mb-8 max-w-2xl mx-auto leading-relaxed">
            Make smart money decisions with precise calculations for EMI, SIP, Income Tax, and Fixed Deposits. 
            Built for Indian users with professional-grade accuracy.
          </p>
          <Button variant="primary">
            Start Calculating
          </Button>
        </div>
      </section>

      {/* AdSense Banner */}
      <div className="py-8">
        <AdSense slot="banner" className="max-w-4xl mx-auto" />
      </div>

      {/* Calculator Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Financial Calculator Suite
            </h2>
            <p className="text-lg text-gray-dark max-w-2xl mx-auto">
              Comprehensive tools for all your financial planning needs, designed with Swiss precision and clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {calculators.map((calc, index) => (
              <Card key={index} className={`hover:shadow-card transition-shadow duration-200`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {calc.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-3">{calc.title}</h3>
                    <p className="text-gray-dark mb-4 leading-relaxed">{calc.description}</p>
                    <Link to={calc.link}>
                      <Button variant="primary" className="w-full sm:w-auto">
                        Calculate Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
              Why Choose Our Calculators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-white rounded-none flex items-center justify-center border border-gray-light">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                <p className="text-gray-dark leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AdSense Rectangle */}
      <div className="py-8">
        <AdSense slot="rectangle" className="max-w-4xl mx-auto" />
      </div>

      {/* Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Start Calculating Your Financial Future Today
          </h2>
          <p className="text-lg text-gray-dark mb-8 max-w-2xl mx-auto leading-relaxed">
            Take control of your finances with accurate calculations and intelligent insights. 
            Make informed decisions backed by professional-grade financial tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/emi-calculator">
              <Button variant="primary">Calculate EMI</Button>
            </Link>
            <Link to="/sip-calculator">
              <Button variant="secondary">Plan SIP</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-surface border-t border-gray-light">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-gray-dark">
            <strong>Disclaimer:</strong> These calculators provide estimates for educational purposes only. 
            Results are based on assumptions and may not reflect actual outcomes. Please consult with 
            qualified financial advisors for personalized advice.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;