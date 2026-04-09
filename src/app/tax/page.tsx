'use client';

import React from 'react';
import { 
  Calculator, 
  TrendingDown, 
  FileText, 
  AlertTriangle,
  Info
} from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

const taxQuarters = [
  { name: 'Q1 (Jan - Mar)', income: 45000, expenses: 12000, estimatedTax: 6600 },
  { name: 'Q2 (Apr - Jun)', income: 38000, expenses: 8000, estimatedTax: 6000 },
  { name: 'Q3 (Jul - Sep)', income: 0, expenses: 0, estimatedTax: 0 },
  { name: 'Q4 (Oct - Dec)', income: 0, expenses: 0, estimatedTax: 0 },
];

export default function TaxPage() {
  const [taxRate, setTaxRate] = React.useState(20);
  const totalIncome = taxQuarters.reduce((acc, q) => acc + q.income, 0);
  const totalExpenses = taxQuarters.reduce((acc, q) => acc + q.expenses, 0);
  const taxableProfit = totalIncome - totalExpenses;
  const totalTax = (taxableProfit * taxRate) / 100;

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl">Tax Center</h1>
          <p className="text-muted mt-2">Automated tax estimation and financial health tracking.</p>
        </div>
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="text-muted">Tax Rate:</span>
          <select 
            value={taxRate} 
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="bg-white/5 border border-white/10 rounded-lg py-1.5 px-3 outline-none focus:border-accent/50 transition-all text-sm font-bold"
          >
            <option value={15}>15% (Small Business)</option>
            <option value={20}>20% (Standard)</option>
            <option value={25}>25% (High Income)</option>
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 flex flex-col gap-4 glass card-hover"
        >
          <div className="flex items-center gap-2 text-muted font-bold text-sm uppercase tracking-wider">
            <Calculator size={18} className="text-accent" />
            <h3>Estimated Total Tax</h3>
          </div>
          <div className="flex flex-col">
            <h2 className="text-4xl font-black tracking-tight">${totalTax.toLocaleString()}</h2>
            <p className="text-xs text-muted mt-1 font-medium italic">Based on {taxRate}% corporate rate</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 flex flex-col gap-4 glass card-hover"
        >
          <div className="flex items-center gap-2 text-muted font-bold text-sm uppercase tracking-wider">
            <TrendingDown size={18} className="text-success" />
            <h3>Deductible Expenses</h3>
          </div>
          <div className="flex flex-col">
            <h2 className="text-4xl font-black tracking-tight">${totalExpenses.toLocaleString()}</h2>
            <p className="text-xs text-muted mt-1 font-medium italic">Potential savings identified</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 flex flex-col gap-4 glass card-hover border-accent/20"
        >
          <div className="flex items-center gap-2 text-muted font-bold text-sm uppercase tracking-wider">
            <AlertTriangle size={18} className="text-warning" />
            <h3>Next Deadline</h3>
          </div>
          <div className="flex flex-col">
            <h2 className="text-4xl font-black tracking-tight text-accent italic">June 15, 2024</h2>
            <p className="text-xs text-muted mt-1 font-medium italic">Q2 Estimated Payment Due</p>
          </div>
        </motion.div>
      </div>

      <div className="p-6 glass rounded-2xl border border-white/10">
        <h3 className="text-xl font-bold mb-6">Quarterly Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-4 font-semibold text-sm">Quarter</th>
                <th className="p-4 font-semibold text-sm">Income</th>
                <th className="p-4 font-semibold text-sm">Expenses</th>
                <th className="p-4 font-semibold text-sm">Estimated Tax</th>
                <th className="p-4 font-semibold text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {taxQuarters.map((q, i) => (
                <tr key={q.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 font-bold">{q.name}</td>
                  <td className="p-4 font-medium">${q.income.toLocaleString()}</td>
                  <td className="p-4 font-medium">${q.expenses.toLocaleString()}</td>
                  <td className="p-4 font-medium text-accent">${q.estimatedTax.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={clsx(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", 
                      q.income > 0 ? "bg-success/10 text-success" : "bg-white/5 text-muted"
                    )}>
                      {q.income > 0 ? 'Data Ready' : 'Awaiting Data'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-4 flex gap-4 bg-accent/5 border border-accent/10 rounded-2xl text-xs font-semibold text-accent/80 italic glass">
        <Info size={18} className="shrink-0" />
        <p>
          These figures are estimates based on your current transactions and categorized expenses. 
          Consult with a certified tax professional for official filings.
        </p>
      </div>
    </div>
  );
}
