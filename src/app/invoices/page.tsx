'use client';

import React from 'react';
import { Plus, Search, Filter, Download, MoreHorizontal } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import styles from './Invoices.module.css';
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
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Invoices</h1>
          <p className={styles.subtitle}>Manage and track your business billing.</p>
        </div>
        <button className={clsx(styles.btnPrimary, 'glass')}>
          <Plus size={18} />
          Create Invoice
        </button>
      </header>

      <div className={clsx(styles.filters, 'glass')}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search by client or invoice ID..." />
        </div>
        <div className={styles.filterActions}>
          <button className={styles.filterBtn}>
            <Filter size={18} />
            Filter
          </button>
          <button className={styles.filterBtn}>
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      <div className={clsx(styles.tableContainer, 'glass')}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv, i) => (
              <motion.tr 
                key={inv.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <td className={styles.invId}>{inv.id}</td>
                <td>{inv.client}</td>
                <td className={styles.amount}>${inv.amount.toLocaleString()}</td>
                <td>
                  <span className={clsx(styles.status, styles[inv.status])}>
                    {inv.status}
                  </span>
                </td>
                <td>{inv.date}</td>
                <td>{inv.due}</td>
                <td className={styles.actionsCell}>
                  <div className={styles.actionGroup}>
                    <button className={styles.actionBtn} title="Download PDF">
                      <InvoiceDownloadButton invoice={inv} />
                    </button>
                    <button className={styles.actionBtn}>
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
