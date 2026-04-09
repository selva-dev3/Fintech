import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';

export function useTransactions() {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data;
    },
  });
}

export function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const { data: transactions, error: tError } = await supabase
        .from('transactions')
        .select('amount, date');
      
      const { data: invoices, error: iError } = await supabase
        .from('invoices')
        .select('amount, status, created_at');

      if (tError) throw tError;
      if (iError) throw iError;

      // Simple KPI calculations
      const totalRevenue = invoices
        .filter(i => i.status === 'paid')
        .reduce((acc, i) => acc + Number(i.amount), 0);
      
      const pendingInvoices = invoices
        .filter(i => i.status === 'pending')
        .reduce((acc, i) => acc + Number(i.amount), 0);
      
      const paidToday = invoices
        .filter(i => i.status === 'paid' && new Date(i.created_at).toDateString() === new Date().toDateString())
        .reduce((acc, i) => acc + Number(i.amount), 0);

      return {
        totalRevenue,
        pendingInvoices,
        paidToday,
        estimatedTax: totalRevenue * 0.2, // Mock 20% tax
      };
    },
  });
}
