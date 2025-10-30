// Financial calculation utilities

// EMI Calculator Functions
export interface EMIResult {
  emi: number;
  totalInterest: number;
  totalAmount: number;
  principal: number;
  annualRate: number;
  tenureYears: number;
}

export function calculateEMI(principal: number, annualRate: number, tenureYears: number): EMIResult {
  const monthlyRate = annualRate / (12 * 100);
  const totalMonths = tenureYears * 12;

  if (monthlyRate === 0) {
    const emi = principal / totalMonths;
    return {
      emi,
      totalInterest: 0,
      totalAmount: principal,
      principal,
      annualRate,
      tenureYears,
    };
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
              (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const totalAmount = emi * totalMonths;
  const totalInterest = totalAmount - principal;

  return {
    emi,
    totalInterest,
    totalAmount,
    principal,
    annualRate,
    tenureYears,
  };
}

export function generateAmortizationSchedule(principal: number, annualRate: number, tenureYears: number) {
  const result = calculateEMI(principal, annualRate, tenureYears);
  const monthlyRate = annualRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  
  let balance = principal;
  const schedule = [];

  for (let month = 1; month <= totalMonths; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = result.emi - interestPayment;
    balance -= principalPayment;

    schedule.push({
      month,
      openingBalance: balance + principalPayment,
      interest: interestPayment,
      principal: principalPayment,
      closingBalance: Math.max(0, balance),
    });
  }

  return { result, schedule };
}

// SIP Calculator Functions
export interface SIPResult {
  totalInvestment: number;
  estimatedReturns: number;
  maturityValue: number;
  effectiveAnnualRate: number;
}

export function calculateSIP(
  monthlyAmount: number,
  annualReturn: number,
  years: number,
  stepUpRate: number = 0
): SIPResult {
  const monthlyRate = annualReturn / (12 * 100);
  const totalMonths = years * 12;
  
  let totalInvestment = 0;
  let futureValue = 0;
  let currentSIP = monthlyAmount;

  // If step-up is enabled
  if (stepUpRate > 0) {
    for (let month = 1; month <= totalMonths; month++) {
      // Apply step-up annually (in January, or month 13, 25, etc.)
      if (month > 1 && (month - 1) % 12 === 0) {
        currentSIP *= (1 + stepUpRate / 100);
      }
      
      futureValue = futureValue * (1 + monthlyRate) + currentSIP;
      totalInvestment += currentSIP;
    }
  } else {
    // Flat SIP calculation using formula
    futureValue = monthlyAmount * 
                  ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * 
                  (1 + monthlyRate);
    totalInvestment = monthlyAmount * totalMonths;
  }

  return {
    totalInvestment,
    estimatedReturns: futureValue - totalInvestment,
    maturityValue: futureValue,
    effectiveAnnualRate: annualReturn,
  };
}

export function generateSIPTimeline(
  monthlyAmount: number,
  annualReturn: number,
  years: number,
  stepUpRate: number = 0
) {
  const monthlyRate = annualReturn / (12 * 100);
  const totalMonths = years * 12;
  
  const timeline = [];
  let balance = 0;
  let currentSIP = monthlyAmount;
  let totalContributions = 0;

  for (let month = 1; month <= totalMonths; month++) {
    // Apply step-up annually
    if (month > 1 && (month - 1) % 12 === 0) {
      currentSIP *= (1 + stepUpRate / 100);
    }

    const growth = balance * monthlyRate;
    balance = balance + growth + currentSIP;
    totalContributions += currentSIP;

    // Add to timeline every month for detailed view
    timeline.push({
      month,
      year: Math.ceil(month / 12),
      contribution: currentSIP,
      growth,
      balance,
      totalContributions,
    });
  }

  return timeline;
}

// Income Tax Calculator Functions
export interface TaxSlab {
  min: number;
  max: number | null;
  rate: number;
}

export const OLD_TAX_SLABS: Record<string, TaxSlab[]> = {
  general: [
    { min: 0, max: 250000, rate: 0 },
    { min: 250000, max: 500000, rate: 0.05 },
    { min: 500000, max: 1000000, rate: 0.20 },
    { min: 1000000, max: null, rate: 0.30 },
  ],
  senior: [
    { min: 0, max: 300000, rate: 0 },
    { min: 300000, max: 500000, rate: 0.05 },
    { min: 500000, max: 1000000, rate: 0.20 },
    { min: 1000000, max: null, rate: 0.30 },
  ],
  superSenior: [
    { min: 0, max: 500000, rate: 0 },
    { min: 500000, max: 1000000, rate: 0.20 },
    { min: 1000000, max: null, rate: 0.30 },
  ],
};

export const NEW_TAX_SLABS: TaxSlab[] = [
  { min: 0, max: 400000, rate: 0 },
  { min: 400000, max: 800000, rate: 0.05 },
  { min: 800000, max: 1200000, rate: 0.10 },
  { min: 1200000, max: 1600000, rate: 0.15 },
  { min: 1600000, max: 2000000, rate: 0.20 },
  { min: 2000000, max: 2400000, rate: 0.25 },
  { min: 2400000, max: null, rate: 0.30 },
];

export interface TaxCalculationResult {
  grossIncome: number;
  taxableIncome: number;
  taxBeforeRebate: number;
  rebate: number;
  taxAfterRebate: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

export function calculateIncomeTax(
  grossIncome: number,
  regime: 'old' | 'new',
  deductions: number = 75000,
  age: 'general' | 'senior' | 'superSenior' = 'general'
): TaxCalculationResult {
  // Standard deduction
  const standardDeduction = 75000;
  let taxableIncome = Math.max(0, grossIncome - standardDeduction - (regime === 'old' ? deductions : 0));

  // Get applicable tax slabs
  const taxSlabs = regime === 'old' ? OLD_TAX_SLABS[age] : NEW_TAX_SLABS;
  
  // Calculate tax before rebate
  let taxBeforeRebate = 0;
  for (const slab of taxSlabs) {
    if (taxableIncome <= (slab.max || 0)) {
      if (slab.max) {
        const taxableInThisSlab = Math.min(taxableIncome, slab.max) - slab.min;
        if (taxableInThisSlab > 0) {
          taxBeforeRebate += taxableInThisSlab * slab.rate;
        }
      } else {
        // Last slab (no upper limit)
        if (taxableIncome > slab.min) {
          const taxableInThisSlab = taxableIncome - slab.min;
          taxBeforeRebate += taxableInThisSlab * slab.rate;
        }
      }
      break;
    } else {
      // Full slab is taxable
      if (slab.max) {
        const taxableInThisSlab = (slab.max || 0) - slab.min;
        if (taxableInThisSlab > 0) {
          taxBeforeRebate += taxableInThisSlab * slab.rate;
        }
      } else {
        // Last slab
        const taxableInThisSlab = taxableIncome - slab.min;
        taxBeforeRebate += taxableInThisSlab * slab.rate;
      }
    }
  }

  // Calculate rebate
  let rebate = 0;
  if (regime === 'old') {
    // Old regime rebate up to ₹5 lakh
    rebate = Math.min(taxBeforeRebate, 12500);
  } else {
    // New regime enhanced rebate up to ₹12 lakh total income
    rebate = taxableIncome <= 1200000 ? taxBeforeRebate : 0;
  }

  const taxAfterRebate = Math.max(0, taxBeforeRebate - rebate);

  // Calculate surcharge (simplified)
  let surcharge = 0;
  if (taxableIncome > 5000000) {
    surcharge = taxAfterRebate * 0.37; // 37% for highest bracket
  } else if (taxableIncome > 2000000) {
    surcharge = taxAfterRebate * 0.25; // 25%
  } else if (taxableIncome > 1000000) {
    surcharge = taxAfterRebate * 0.15; // 15%
  } else if (taxableIncome > 500000) {
    surcharge = taxAfterRebate * 0.10; // 10%
  }

  // Calculate cess (4% on tax + surcharge)
  const cess = (taxAfterRebate + surcharge) * 0.04;

  const totalTax = taxAfterRebate + surcharge + cess;
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

  return {
    grossIncome,
    taxableIncome,
    taxBeforeRebate,
    rebate,
    taxAfterRebate,
    surcharge,
    cess,
    totalTax,
    effectiveRate,
  };
}

// FD Calculator Functions
export interface FDResult {
  principal: number;
  maturityAmount: number;
  totalInterest: number;
  effectiveAnnualRate: number;
}

export function calculateFD(
  principal: number,
  annualRate: number,
  years: number,
  compoundingFrequency: 'yearly' | 'half-yearly' | 'quarterly' | 'monthly' = 'quarterly',
  isSimple: boolean = false
): FDResult {
  if (isSimple) {
    // Simple Interest: A = P(1 + rt)
    const totalInterest = principal * (annualRate / 100) * years;
    return {
      principal,
      maturityAmount: principal + totalInterest,
      totalInterest,
      effectiveAnnualRate: annualRate,
    };
  } else {
    // Compound Interest: A = P(1 + r/n)^(nt)
    const n = {
      yearly: 1,
      'half-yearly': 2,
      quarterly: 4,
      monthly: 12,
    }[compoundingFrequency];

    const maturityAmount = principal * Math.pow(1 + (annualRate / 100) / n, n * years);
    const totalInterest = maturityAmount - principal;
    const effectiveAnnualRate = (Math.pow(1 + (annualRate / 100) / n, n) - 1) * 100;

    return {
      principal,
      maturityAmount,
      totalInterest,
      effectiveAnnualRate,
    };
  }
}

// Utility functions
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN').format(num);
}

export function formatPercentage(num: number): string {
  return `${num.toFixed(1)}%`;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}