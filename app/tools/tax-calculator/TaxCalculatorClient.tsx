
'use client';

import { useState } from 'react';

type Country = 'us' | 'uk' | 'ca';

interface TaxBracket {
  max: number | null;
  rate: number;
}

const TAX_BRACKETS: Record<Country, TaxBracket[]> = {
  us: [
    { max: 11000, rate: 0.10 },
    { max: 44725, rate: 0.12 },
    { max: 95375, rate: 0.22 },
    { max: 182100, rate: 0.24 },
    { max: 231250, rate: 0.32 },
    { max: 578125, rate: 0.35 },
    { max: null, rate: 0.37 }
  ],
  uk: [
    { max: 12570, rate: 0 },
    { max: 50270, rate: 0.20 },
    { max: 125140, rate: 0.40 },
    { max: null, rate: 0.45 }
  ],
  ca: [
    { max: 55867, rate: 0.15 },
    { max: 111733, rate: 0.205 },
    { max: 173205, rate: 0.26 },
    { max: 246752, rate: 0.29 },
    { max: null, rate: 0.33 }
  ]
};

const COUNTRY_NAMES: Record<Country, string> = {
  us: 'United States',
  uk: 'United Kingdom',
  ca: 'Canada'
};

const CURRENCIES: Record<Country, string> = {
  us: '$',
  uk: '£',
  ca: 'C$'
};

export default function TaxCalculatorClient() {
  const [country, setCountry] = useState<Country>('us');
  const [income, setIncome] = useState('');
  const [result, setResult] = useState<{
    tax: number;
    effectiveRate: number;
    netIncome: number;
  } | null>(null);

  const calculateTax = () => {
    const incomeNum = parseFloat(income);
    if (!incomeNum || incomeNum <= 0) {
      alert('Please enter a valid income');
      return;
    }

    const brackets = TAX_BRACKETS[country];
    let totalTax = 0;
    let previousMax = 0;

    for (const bracket of brackets) {
      const max = bracket.max;
      const rate = bracket.rate;

      if (incomeNum <= previousMax) {
        break;
      }

      const taxableInBracket = max && incomeNum > max
        ? max - previousMax
        : incomeNum - previousMax;

      totalTax += taxableInBracket * rate;
      previousMax = max || incomeNum;
    }

    const effectiveRate = totalTax / incomeNum;
    const netIncome = incomeNum - totalTax;

    setResult({
      tax: totalTax,
      effectiveRate,
      netIncome
    });
  };

  const currency = CURRENCIES[country];

  const formatCurrency = (amount: number): string => {
    return `${currency}${amount.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  const formatPercent = (num: number): string => {
    return `${(num * 100).toFixed(2)}%`;
  };

  return (
    <div className="resume-builder-container">
      <style>{`
        .resume-builder-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          padding: 40px 20px;
        }

        .rb-card {
          max-width: 700px;
          margin: 0 auto;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.2);
          padding: 40px;
          animation: slideUp 0.5s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rb-input-group {
          margin-bottom: 24px;
        }

        .rb-input-group label {
          display: block;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 6px;
        }

        .rb-input-group input,
        .rb-input-group select {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          font-size: 16px;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .rb-input-group input:focus,
        .rb-input-group select:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }

        .rb-button-primary {
          width: 100%;
          padding: 14px 24px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .rb-button-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
        }

        .rb-result-card {
          background: linear-gradient(135deg, #dbf2ff 0%, #dbeafe 100%);
          border: 2px solid #3b82f6;
          border-radius: 16px;
          padding: 30px;
          margin-top: 30px;
          animation: slideUp 0.5s ease-out;
        }

        .rb-result-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .rb-result-row:last-child {
          border-bottom: none;
        }

        .rb-result-label {
          color: #374151;
          font-weight: 500;
        }

        .rb-result-value {
          font-weight: 700;
          font-size: 18px;
          color: #1f2937;
        }

        .rb-highlight {
          color: #3b82f6;
        }
      `}</style>

      <div className="rb-card">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">2026 Tax Estimator</h2>
          <p className="text-slate-600">Select your country and enter your income</p>
        </div>

        <div className="rb-input-group">
          <label>Country</label>
          <select
            value={country}
            onChange={(e) => setCountry(e.target.value as Country)}
          >
            <option value="us">United States</option>
            <option value="uk">United Kingdom</option>
            <option value="ca">Canada</option>
          </select>
        </div>

        <div className="rb-input-group">
          <label>Gross Annual Income</label>
          <input
            type="number"
            placeholder={`e.g., 50000`}
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && calculateTax()}
          />
        </div>

        <button className="rb-button-primary" onClick={calculateTax}>
          📊 Calculate Tax Estimate
        </button>

        {result && (
          <div className="rb-result-card">
            <h3 className="text-xl font-bold text-slate-800 mb-6">
              Estimated Taxes for {COUNTRY_NAMES[country]}
            </h3>
            <div className="rb-result-row">
              <span className="rb-result-label">Gross Income</span>
              <span className="rb-result-value">{formatCurrency(parseFloat(income))}</span>
            </div>
            <div className="rb-result-row">
              <span className="rb-result-label">Estimated Tax</span>
              <span className="rb-result-value rb-highlight">{formatCurrency(result.tax)}</span>
            </div>
            <div className="rb-result-row">
              <span className="rb-result-label">Net Income After Tax</span>
              <span className="rb-result-value">{formatCurrency(result.netIncome)}</span>
            </div>
            <div className="rb-result-row">
              <span className="rb-result-label">Effective Tax Rate</span>
              <span className="rb-result-value rb-highlight">{formatPercent(result.effectiveRate)}</span>
            </div>

            <p className="text-sm text-slate-600 mt-6 text-center">
              ⚠️ This is an estimate and should not be used as financial advice. Always consult a tax professional for accurate calculations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
