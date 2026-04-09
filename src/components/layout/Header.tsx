'use client';

import React from 'react';
import { Bell, Search, Calendar } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const [date, setDate] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.searchContainer}>
        <Search className={styles.searchIcon} size={18} />
        <input 
          type="text" 
          placeholder="Search transactions, invoices..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <div className={styles.dateDisplay}>
          <Calendar size={18} className={styles.actionIcon} />
          <span>{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        
        <button className={styles.notificationBtn}>
          <Bell size={20} />
          <span className={styles.badge} />
        </button>

        <div className={styles.headerDivider} />

        <div className={styles.status}>
          <div className={styles.statusDot} />
          <span>Live Updates</span>
        </div>
      </div>
    </header>
  );
}
