'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Receipt, 
  ArrowLeftRight, 
  MapPin, 
  Settings, 
  CircleDollarSign,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';
import styles from './Layout.module.css';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Invoices', href: '/invoices', icon: Receipt },
  { name: 'Transactions', href: '/transactions', icon: ArrowLeftRight },
  { name: 'Vendors', href: '/vendors', icon: MapPin },
  { name: 'Tax Center', href: '/tax', icon: CircleDollarSign },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <aside className={clsx(styles.sidebar, isCollapsed && styles.collapsed, 'glass')}>
      <div className={styles.logoContainer}>
        <div className={styles.logo}>
          <div className={styles.logoIcon} />
          {!isCollapsed && <span className={styles.logoText}>FinEdge</span>}
        </div>
        <button 
          className={styles.collapseButton}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={clsx(styles.navItem, isActive && styles.navItemActive)}
            >
              <Icon size={20} className={styles.icon} />
              {!isCollapsed && <span>{item.name}</span>}
              {isActive && !isCollapsed && <div className={styles.activeIndicator} />}
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <div className={styles.userProfile}>
          <div className={styles.avatar}>JS</div>
          {!isCollapsed && (
            <div className={styles.userInfo}>
              <p className={styles.userName}>John Smith</p>
              <p className={styles.userPlan}>Pro Plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
