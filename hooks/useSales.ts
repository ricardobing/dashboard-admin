import { useState, useEffect, useCallback } from 'react';
import { supabase, Sale } from '@/lib/supabase';

export function useSales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSales = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('sales')
        .select('*')
        .order('fecha', { ascending: false });

      if (error) throw error;
      setSales(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar ventas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSales();
  }, [fetchSales]);

  const createSale = async (sale: Omit<Sale, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('sales')
        .insert([sale])
        .select()
        .single();

      if (error) throw error;
      await fetchSales();
      return { data, error: null };
    } catch (err) {
      return { 
        data: null, 
        error: err instanceof Error ? err.message : 'Error al crear venta' 
      };
    }
  };

  const updateSale = async (id: number, sale: Partial<Sale>) => {
    try {
      const { data, error } = await supabase
        .from('sales')
        .update(sale)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      await fetchSales();
      return { data, error: null };
    } catch (err) {
      return { 
        data: null, 
        error: err instanceof Error ? err.message : 'Error al actualizar venta' 
      };
    }
  };

  const deleteSale = async (id: number) => {
    try {
      const { error } = await supabase
        .from('sales')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchSales();
      return { error: null };
    } catch (err) {
      return { 
        error: err instanceof Error ? err.message : 'Error al eliminar venta' 
      };
    }
  };

  return {
    sales,
    loading,
    error,
    refetch: fetchSales,
    createSale,
    updateSale,
    deleteSale,
  };
}
