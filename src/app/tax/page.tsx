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
import styles from './Tax.module.css';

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
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Tax Center</h1>
          <p className={styles.subtitle}>Automated tax estimation and financial health tracking.</p>
        </div>
        <div className={styles.taxSettings}>
          <span>Tax Rate:</span>
          <select 
            value={taxRate} 
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className={styles.select}
          >
            <option value={15}>15% (Small Business)</option>
            <option value={20}>20% (Standard)</option>
            <option value={25}>25% (High Income)</option>
          </select>
        </div>
      </header>

      <div className={styles.grid}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={clsx(styles.card, 'glass')}
        >
          <div className={styles.cardHeader}>
            <Calculator size={20} className={styles.iconAccent} />
            <h3>Estimated Total Tax</h3>
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.totalValue}>${totalTax.toLocaleString()}</h2>
            <p className={styles.cardDetail}>Based on {taxRate}% corporate rate</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={clsx(styles.card, 'glass')}
        >
          <div className={styles.cardHeader}>
            <TrendingDown size={20} className={styles.iconSuccess} />
            <h3>Deductible Expenses</h3>
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.totalValue}>${totalExpenses.toLocaleString()}</h2>
            <p className={styles.cardDetail}>Potential savings identified</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className={clsx(styles.card, 'glass')}
        >
          <div className={styles.cardHeader}>
            <AlertTriangle size={20} className={styles.iconWarning} />
            <h3>Next Deadline</h3>
          </div>
          <div className={styles.cardBody}>
            <h2 className={styles.deadlineValue}>June 15, 2024</h2>
            <p className={styles.cardDetail}>Q2 Estimated Payment Due</p>
          </div>
        </motion.div>
      </div>

      <div className={clsx(styles.mainCard, 'glass')}>
        <h3>Quarterly Breakdown</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Quarter</th>
              <th>Income</th>
              <th>Expenses</th>
              <th>Estimated Tax</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {taxQuarters.map((q, i) => (
              <tr key={q.name}>
                <td>{q.name}</td>
                <td>${q.income.toLocaleString()}</td>
                <td>${q.expenses.toLocaleString()}</td>
                <td>${q.estimatedTax.toLocaleString()}</td>
                <td>
                  <span className={clsx(styles.badge, q.income > 0 ? styles.active : styles.pending)}>
                    {q.income > 0 ? 'Data Ready' : 'Awaiting Data'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={clsx(styles.infoBox, 'glass')}>
        <Info size={20} />
        <p>
          These figures are estimates based on your current transactions and categorized expenses. 
          Consult with a certified tax professional for official filings.
        </p>
      </div>
    </div>
  );
}
