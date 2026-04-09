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
    <aside className={clsx(
      "h-screen sticky top-0 bg-background/50 border-r border-white/5 transition-all duration-300 z-50 flex flex-col glass",
      isCollapsed ? "w-[80px]" : "w-[260px]"
    )}>
      <div className="h-20 px-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-accent shrink-0" />
          {!isCollapsed && <span className="text-xl font-bold tracking-tight whitespace-nowrap">FinEdge</span>}
        </div>
        <button 
          className="p-1.5 hover:bg-white/5 rounded-lg text-muted transition-all"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <nav className="flex-1 py-6 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={clsx(
                "flex items-center gap-3 p-3 text-muted hover:text-foreground hover:bg-white/5 rounded-xl transition-all relative group",
                isActive && "text-accent bg-accent/10 hover:bg-accent/15"
              )}
            >
              <Icon size={20} className="shrink-0" />
              {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">{item.name}</span>}
              {isActive && !isCollapsed && <div className="absolute left-0 w-1 h-6 bg-accent rounded-full" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className={clsx(
          "flex items-center p-2 bg-white/5 rounded-xl",
          isCollapsed ? "justify-center" : "gap-3"
        )}>
          <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-sm font-bold shrink-0">JS</div>
          {!isCollapsed && (
            <div className="flex flex-col overflow-hidden">
              <p className="text-sm font-semibold whitespace-nowrap">John Smith</p>
              <p className="text-[10px] text-muted uppercase tracking-wider font-bold">Pro Plan</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
