'use client';

import React from 'react';
import { MapPin, Navigation, List, Filter } from 'lucide-react';
import { clsx } from 'clsx';
import styles from './Vendors.module.css';

const vendors = [
  { id: 1, name: 'Main Office Supply', type: 'Supplies', location: 'New York, NY', lat: 40.7128, lng: -74.0060 },
  { id: 2, name: 'Digital Ocean', type: 'Hosting', location: 'San Francisco, CA', lat: 37.7749, lng: -122.4194 },
  { id: 3, name: 'Starbucks coffee', type: 'Food', location: 'Seattle, WA', lat: 47.6062, lng: -122.3321 },
];

export default function VendorsPage() {
  const [view, setView] = React.useState('list');

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Vendor Management</h1>
          <p className={styles.subtitle}>Track vendor locations and spending using PostGIS.</p>
        </div>
        <div className={styles.viewToggle}>
          <button 
            className={clsx(styles.toggleBtn, view === 'list' && styles.active)}
            onClick={() => setView('list')}
          >
            <List size={18} />
          </button>
          <button 
            className={clsx(styles.toggleBtn, view === 'map' && styles.active)}
            onClick={() => setView('map')}
          >
            <MapPin size={18} />
          </button>
        </div>
      </header>

      {view === 'list' ? (
        <div className={clsx(styles.tableContainer, 'glass')}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Vendor Name</th>
                <th>Category</th>
                <th>Location</th>
                <th>Distance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((v) => (
                <tr key={v.id}>
                  <td className={styles.fontBold}>{v.name}</td>
                  <td>
                    <span className={styles.typeBadge}>{v.type}</span>
                  </td>
                  <td className={styles.locationCell}>
                    <MapPin size={14} />
                    {v.location}
                  </td>
                  <td>2.4 mi</td>
                  <td>
                    <button className={styles.actionBtn}>
                      <Navigation size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className={clsx(styles.mapPlaceholder, 'glass')}>
          <div className={styles.mapInner}>
            <MapPin size={48} className={styles.pulsingPin} />
            <h2>Interactive Map (PostGIS)</h2>
            <p>Visualizing vendor coordinates from Supabase geography type.</p>
            <div className={styles.mockPins}>
              {vendors.map(v => (
                <div key={v.id} className={styles.mockPin} style={{
                  top: `${Math.random() * 60 + 20}%`,
                  left: `${Math.random() * 60 + 20}%`
                }}>
                  <div className={styles.pinTooltip}>{v.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={clsx(styles.postgisInfo, 'glass')}>
        <h3>PostgreSQL Geography Tech</h3>
        <p>
          Locations are stored using the <code>geography(point, 4326)</code> type in Supabase, 
          allowing for high-precision distance calculations and spatial queries.
        </p>
      </div>
    </div>
  );
}
