'use client';

import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import styles from './Dashboard.module.css';

const data = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
];

const kpis = [
  { 
    title: 'Total Revenue', 
    value: '$45,231.89', 
    change: '+20.1%', 
    trend: 'up', 
    icon: DollarSign,
    color: 'indigo'
  },
  { 
    title: 'Pending Invoices', 
    value: '$12,302.00', 
    change: '-5.2%', 
    trend: 'down', 
    icon: Clock,
    color: 'warning'
  },
  { 
    title: 'Paid Today', 
    value: '$2,400.00', 
    change: '+12%', 
    trend: 'up', 
    icon: CheckCircle2,
    color: 'success'
  },
  { 
    title: 'Estimated Tax', 
    value: '$8,230.45', 
    change: '+2.5%', 
    trend: 'up', 
    icon: AlertCircle,
    color: 'error'
  },
];

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Financial Overview</h1>
          <p className={styles.subtitle}>Welcome back, here's what's happening today.</p>
        </div>
        <button className={clsx(styles.btnPrimary, 'glass')}>Download Report</button>
      </header>

      <section className={styles.grid}>
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div 
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={clsx(styles.kpiCard, 'glass', 'card-hover')}
            >
              <div className={clsx(styles.kpiIcon, styles[`icon-${kpi.color}`])}>
                <Icon size={24} />
              </div>
              <div className={styles.kpiInfo}>
                <p className={styles.kpiTitle}>{kpi.title}</p>
                <h3>{kpi.value}</h3>
                <span className={clsx(styles.kpiChange, kpi.trend === 'up' ? styles.up : styles.down)}>
                  {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </section>

      <div className={styles.chartSection}>
        <div className={clsx(styles.chartCard, 'glass')}>
          <div className={styles.chartHeader}>
            <h3>Cash Flow Trend</h3>
            <select className={styles.chartSelect}>
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="var(--muted)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="var(--muted)" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    border: '1px solid var(--card-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="var(--accent)" 
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={clsx(styles.recentActivity, 'glass')}>
          <h3>Recent Transactions</h3>
          <div className={styles.activityList}>
            {[1, 2, 3, 4, 5].map((_, i) => (
              <div key={i} className={styles.activityItem}>
                <div className={styles.activityIcon}>
                  <DollarSign size={16} />
                </div>
                <div className={styles.activityDetails}>
                  <p className={styles.activityTitle}>AWS Cloud Services</p>
                  <p className={styles.activityDate}>April 12, 2024</p>
                </div>
                <div className={styles.activityAmount}>
                  -$120.50
                </div>
              </div>
            ))}
          </div>
          <button className={styles.viewAllBtn}>View All Activity</button>
        </div>
      </div>
    </div>
  );
}
