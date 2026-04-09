'use client';

import React from 'react';
import { Plus, Search, Filter, Download, MoreHorizontal } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import InvoiceDownloadButton from '@/components/invoices/InvoiceDownloadButton';

const invoices = [
  { id: 'INV-001', client: 'Acme Corp', amount: 2500.00, status: 'paid', date: '2024-04-01', due: '2024-04-15' },
  { id: 'INV-002', client: 'Global Tech', amount: 1200.50, status: 'pending', date: '2024-04-05', due: '2024-04-20' },
  { id: 'INV-003', client: 'Stark Ind.', amount: 4500.00, status: 'overdue', date: '2024-03-20', due: '2024-04-03' },
  { id: 'INV-004', client: 'Wayne Ent.', amount: 800.00, status: 'paid', date: '2024-04-08', due: '2024-04-22' },
  { id: 'INV-005', client: 'Oscorp', amount: 3100.00, status: 'draft', date: '2024-04-10', due: '2024-04-24' },
];

export default function InvoicesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl">Invoices</h1>
          <p className="text-muted mt-2">Manage and track your business billing.</p>
        </div>
        <button className="px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 glass">
          <Plus size={18} />
          Create Invoice
        </button>
      </header>

      <div className="flex justify-between items-center p-4 rounded-2xl border border-white/10 bg-white/5 glass">
        <div className="relative flex-1 max-w-md group">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-accent transition-colors" />
          <input 
            type="text" 
            placeholder="Search by client or invoice ID..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-all font-medium"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all">
            <Filter size={18} className="text-muted" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all">
            <Download size={18} className="text-muted" />
            Export
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 glass">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="p-4 font-semibold text-sm">Invoice ID</th>
              <th className="p-4 font-semibold text-sm">Client</th>
              <th className="p-4 font-semibold text-sm">Amount</th>
              <th className="p-4 font-semibold text-sm">Status</th>
              <th className="p-4 font-semibold text-sm">Date</th>
              <th className="p-4 font-semibold text-sm">Due Date</th>
              <th className="p-4 font-semibold text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv, i) => (
              <motion.tr 
                key={inv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors group"
              >
                <td className="p-4 font-bold text-accent">{inv.id}</td>
                <td className="p-4 text-sm font-medium">{inv.client}</td>
                <td className="p-4 font-bold">${inv.amount.toLocaleString()}</td>
                <td className="p-4">
                  <span className={clsx(
                    "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                    inv.status === 'paid' && "bg-success/10 text-success",
                    inv.status === 'pending' && "bg-warning/10 text-warning",
                    inv.status === 'overdue' && "bg-error/10 text-error",
                    inv.status === 'draft' && "bg-white/10 text-muted"
                  )}>
                    {inv.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted">{inv.date}</td>
                <td className="p-4 text-sm text-muted">{inv.due}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <div className="p-1 text-muted hover:text-accent hover:bg-accent/10 rounded-lg transition-all">
                      <InvoiceDownloadButton invoice={inv} />
                    </div>
                    <button className="p-2 text-muted hover:text-foreground hover:bg-white/5 rounded-lg transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
