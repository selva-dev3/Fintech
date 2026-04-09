'use client';

import React from 'react';
import { Bell, Search, Calendar } from 'lucide-react';

export default function Header() {
  const [date, setDate] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-40">
      <div className="relative flex-1 max-w-md group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-accent transition-colors" size={18} />
        <input 
          type="text" 
          placeholder="Search transactions, invoices..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent/50 focus:bg-white/10 transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-sm text-muted font-medium bg-white/5 py-1.5 px-3 rounded-lg">
          <Calendar size={18} className="text-muted" />
          <span>{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        </div>
        
        <button className="relative p-2 text-muted hover:text-foreground hover:bg-white/5 rounded-lg transition-all">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background" />
        </button>

        <div className="h-6 w-px bg-white/10 mx-2" />

        <div className="flex items-center gap-2 text-[10px] font-bold text-success bg-success/10 py-1.5 px-3 rounded-full uppercase tracking-widest">
          <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
          <span>Live Updates</span>
        </div>
      </div>
    </header>
  );
}
