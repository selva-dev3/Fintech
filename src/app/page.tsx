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

import { useTransactions, useDashboardStats } from '@/hooks/useDashboard';

export default function Dashboard() {
  const { data: transactions, isLoading: isTLoading } = useTransactions();
  const { data: stats, isLoading: isSLoading } = useDashboardStats();

  const activeKpis = [
    { 
      title: 'Total Revenue', 
      value: stats ? `$${stats.totalRevenue.toLocaleString()}` : '$0.00', 
      change: '+20.1%', 
      trend: 'up', 
      icon: DollarSign,
      color: 'indigo'
    },
    { 
      title: 'Pending Invoices', 
      value: stats ? `$${stats.pendingInvoices.toLocaleString()}` : '$0.00', 
      change: '-5.2%', 
      trend: 'down', 
      icon: Clock,
      color: 'warning'
    },
    { 
      title: 'Paid Today', 
      value: stats ? `$${stats.paidToday.toLocaleString()}` : '$0.00', 
      change: '+12%', 
      trend: 'up', 
      icon: CheckCircle2,
      color: 'success'
    },
    { 
      title: 'Estimated Tax', 
      value: stats ? `$${stats.estimatedTax.toLocaleString()}` : '$0.00', 
      change: '+2.5%', 
      trend: 'up', 
      icon: AlertCircle,
      color: 'error'
    },
  ];

  if (isSLoading || isTLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl">Financial Overview</h1>
          <p className="text-muted mt-2">Welcome back, here's what's happening today.</p>
        </div>
        <button className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200 glass">
          Download Report
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activeKpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div 
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 flex items-center gap-5 glass card-hover"
            >
              <div className={clsx(
                "w-[50px] h-[50px] rounded-xl flex items-center justify-center",
                kpi.color === 'indigo' && "bg-indigo-500/10 text-indigo-400",
                kpi.color === 'warning' && "bg-warning/10 text-warning",
                kpi.color === 'success' && "bg-success/10 text-success",
                kpi.color === 'error' && "bg-error/10 text-error"
              )}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-sm text-muted font-medium">{kpi.title}</p>
                <h3 className="text-2xl my-1">{kpi.value}</h3>
                <span className={clsx(
                  "text-xs flex items-center gap-1 font-semibold", 
                  kpi.trend === 'up' ? "text-success" : "text-error"
                )}>
                  {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  {kpi.change}
                </span>
              </div>
            </motion.div>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 flex flex-col glass lg:col-span-2">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl">Cash Flow Trend</h3>
            <select className="bg-white/5 border border-white/10 text-white px-3 py-1.5 rounded-lg text-sm outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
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

        <div className="p-6 flex flex-col glass">
          <h3 className="text-xl">Recent Transactions</h3>
          <div className="mt-6 flex flex-col gap-4">
            {transactions?.map((transaction, i) => (
              <div key={transaction.id} className="flex items-center gap-4 p-3 rounded-xl transition-colors hover:bg-white/5 group">
                <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center text-muted group-hover:text-accent transition-colors">
                  <DollarSign size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{transaction.description}</p>
                  <p className="text-xs text-muted">{new Date(transaction.date).toLocaleDateString()}</p>
                </div>
                <div className={clsx(
                  "text-sm font-bold",
                  transaction.amount < 0 ? "text-error" : "text-success"
                )}>
                  {transaction.amount < 0 ? '-' : ''}${Math.abs(transaction.amount).toLocaleString()}
                </div>
              </div>
            ))}
            {(!transactions || transactions.length === 0) && (
              <p className="text-center text-muted py-8 text-sm">No recent transactions found.</p>
            )}
          </div>
          <button className="mt-8 bg-transparent text-accent font-semibold text-sm p-2 rounded-lg hover:bg-accent/10 transition-all duration-200">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
}
