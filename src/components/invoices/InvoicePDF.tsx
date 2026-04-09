'use client';

import React from 'react';
import { 
  Document, 
  Page, 
  Text, 
  View, 
  StyleSheet, 
  Font 
} from '@react-pdf/renderer';

// Define styles for PDF
const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
    fontFamily: 'Helvetica',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  companyName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  invoiceTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 10,
    color: '#64748b',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  value: {
    fontSize: 12,
    color: '#1e293b',
    fontWeight: 'bold',
  },
  table: {
    marginTop: 30,
    borderTop: 1,
    borderTopColor: '#e2e8f0',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f8fafc',
    padding: 10,
    borderBottom: 1,
    borderBottomColor: '#e2e8f0',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 10,
    borderBottom: 1,
    borderBottomColor: '#f1f5f9',
  },
  col1: { flex: 3 },
  col2: { flex: 1, textAlign: 'right' },
  col3: { flex: 1, textAlign: 'right' },
  col4: { flex: 1, textAlign: 'right' },
  footer: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 10,
    color: '#94a3b8',
    borderTop: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 20,
  },
  totalSection: {
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  totalLabel: {
    fontSize: 14,
    color: '#64748b',
    marginRight: 20,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  }
});

interface InvoicePDFProps {
  invoice: {
    id: string;
    client: string;
    amount: number;
    date: string;
    due: string;
    items?: Array<{ desc: string; qty: number; price: number }>;
  };
}

export const InvoicePDF = ({ invoice }: InvoicePDFProps) => {
  const items = invoice.items || [
    { desc: 'Financial Consulting', qty: 1, price: invoice.amount }
  ];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>FinEdge</Text>
            <Text style={{ fontSize: 10, color: '#64748b' }}>Modern Financial Solutions</Text>
          </View>
          <View style={{ textAlign: 'right' }}>
            <Text style={styles.invoiceTitle}>INVOICE</Text>
            <Text style={styles.value}>#{invoice.id}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={styles.section}>
            <Text style={styles.label}>Bill To:</Text>
            <Text style={styles.value}>{invoice.client}</Text>
          </View>
          <View style={styles.section}>
            <Text style={styles.label}>Date Issued:</Text>
            <Text style={styles.value}>{invoice.date}</Text>
            <Text style={[styles.label, { marginTop: 10 }]}>Due Date:</Text>
            <Text style={styles.value}>{invoice.due}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <View style={styles.col1}><Text style={styles.label}>Description</Text></View>
            <View style={styles.col2}><Text style={styles.label}>Qty</Text></View>
            <View style={styles.col3}><Text style={styles.label}>Price</Text></View>
            <View style={styles.col4}><Text style={styles.label}>Total</Text></View>
          </View>

          {items.map((item, i) => (
            <View key={i} style={styles.tableRow}>
              <View style={styles.col1}><Text style={styles.value}>{item.desc}</Text></View>
              <View style={styles.col2}><Text style={styles.value}>{item.qty}</Text></View>
              <View style={styles.col3}><Text style={styles.value}>${item.price.toFixed(2)}</Text></View>
              <View style={styles.col4}><Text style={styles.value}>${(item.qty * item.price).toFixed(2)}</Text></View>
            </View>
          ))}
        </View>

        <View style={styles.totalSection}>
          <View>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalValue}>${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text>Thank you for your business!</Text>
          <Text style={{ marginTop: 5 }}>Payment is due within 15 days of issuance.</Text>
        </View>
      </Page>
    </Document>
  );
};
