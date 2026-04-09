'use client';

import React from 'react';
import { MapPin, Navigation, List, Filter } from 'lucide-react';
import { clsx } from 'clsx';

const vendors = [
  { id: 1, name: 'Main Office Supply', type: 'Supplies', location: 'New York, NY', lat: 40.7128, lng: -74.0060 },
  { id: 2, name: 'Digital Ocean', type: 'Hosting', location: 'San Francisco, CA', lat: 37.7749, lng: -122.4194 },
  { id: 3, name: 'Starbucks coffee', type: 'Food', location: 'Seattle, WA', lat: 47.6062, lng: -122.3321 },
];

export default function VendorsPage() {
  const [view, setView] = React.useState('list');

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl">Vendor Management</h1>
          <p className="text-muted mt-2">Track vendor locations and spending using PostGIS.</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          <button 
            className={clsx(
              "p-2 rounded-lg transition-all", 
              view === 'list' ? "bg-accent text-white shadow-lg" : "text-muted hover:text-foreground"
            )}
            onClick={() => setView('list')}
          >
            <List size={18} />
          </button>
          <button 
            className={clsx(
              "p-2 rounded-lg transition-all", 
              view === 'map' ? "bg-accent text-white shadow-lg" : "text-muted hover:text-foreground"
            )}
            onClick={() => setView('map')}
          >
            <MapPin size={18} />
          </button>
        </div>
      </header>

      {view === 'list' ? (
        <div className="overflow-hidden rounded-xl border border-white/10 glass">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="p-4 font-semibold text-sm">Vendor Name</th>
                <th className="p-4 font-semibold text-sm">Category</th>
                <th className="p-4 font-semibold text-sm">Location</th>
                <th className="p-4 font-semibold text-sm">Distance</th>
                <th className="p-4 font-semibold text-sm text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <td className="p-4 font-bold">{v.name}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent">{v.type}</span>
                  </td>
                  <td className="p-4 text-muted flex items-center gap-2">
                    <MapPin size={14} />
                    {v.location}
                  </td>
                  <td className="p-4 text-sm">2.4 mi</td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-muted hover:text-accent hover:bg-accent/10 rounded-lg transition-all">
                      <Navigation size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="h-[500px] w-full relative overflow-hidden flex flex-col items-center justify-center glass rounded-3xl">
          <div className="text-center bg-background/50 backdrop-blur-md p-8 rounded-3xl z-10 border border-white/10 max-w-md">
            <MapPin size={48} className="text-accent animate-bounce mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Interactive Map (PostGIS)</h2>
            <p className="text-muted text-sm mb-6">Visualizing vendor coordinates from Supabase geography type.</p>
            <div className="relative h-20 w-full">
              {vendors.map(v => (
                <div key={v.id} className="absolute group" style={{
                  top: `${Math.random() * 60 + 20}%`,
                  left: `${Math.random() * 60 + 20}%`
                }}>
                  <div className="w-3 h-3 bg-accent rounded-full border-2 border-white/20 animate-pulse cursor-pointer" />
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
                    {v.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Mock Map Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'radial-gradient(var(--accent) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
      )}

      <div className="p-6 flex flex-col gap-2 bg-indigo-500/5 border border-indigo-500/20 rounded-xl glass">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full" />
          PostgreSQL Geography Tech
        </h3>
        <p className="text-muted text-sm">
          Locations are stored using the <code className="bg-indigo-500/10 px-1 rounded text-indigo-400">geography(point, 4326)</code> type in Supabase, 
          allowing for high-precision distance calculations and spatial queries.
        </p>
      </div>
    </div>
  );
}
