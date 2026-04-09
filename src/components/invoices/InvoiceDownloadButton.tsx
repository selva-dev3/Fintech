'use client';

import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { Download } from 'lucide-react';
import { InvoicePDF } from './InvoicePDF';

interface InvoiceDownloadButtonProps {
  invoice: any;
}

export default function InvoiceDownloadButton({ invoice }: InvoiceDownloadButtonProps) {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <PDFDownloadLink 
      document={<InvoicePDF invoice={invoice} />} 
      fileName={`${invoice.id}.pdf`}
      style={{
        textDecoration: 'none',
        color: 'inherit',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}
    >
      {(({ loading }: any) => (
        loading ? 'Preparing...' : <Download size={18} />
      )) as any}
    </PDFDownloadLink>
  );
}
