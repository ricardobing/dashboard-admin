'use client';

import React, { useState, useMemo } from 'react';
import { useSales } from '@/hooks/useSales';
import StatsCard from '@/components/StatsCard';
import SalesChart from '@/components/SalesChart';
import SalesTable from '@/components/SalesTable';
import SaleModal from '@/components/SaleModal';
import Filters from '@/components/Filters';
import { Sale } from '@/lib/supabase';
import { formatCurrency } from '@/lib/utils';

export default function Home() {
  const { sales, loading, error, createSale, updateSale, deleteSale } = useSales();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const categoryMatch = selectedCategory === 'Todas' || sale.categoria === selectedCategory;
      const startDateMatch = !startDate || new Date(sale.fecha) >= new Date(startDate);
      const endDateMatch = !endDate || new Date(sale.fecha) <= new Date(endDate);
      return categoryMatch && startDateMatch && endDateMatch;
    });
  }, [sales, selectedCategory, startDate, endDate]);

  const stats = useMemo(() => {
    const totalSales = filteredSales.reduce((sum, sale) => sum + sale.monto, 0);
    const totalProducts = filteredSales.reduce((sum, sale) => sum + sale.cantidad, 0);
    const averageSale = filteredSales.length > 0 ? totalSales / filteredSales.length : 0;
    
    return {
      totalSales,
      totalProducts,
      totalOrders: filteredSales.length,
      averageSale,
    };
  }, [filteredSales]);

  const handleSave = async (sale: Omit<Sale, 'id'> | Sale) => {
    if ('id' in sale) {
      await updateSale(sale.id, sale);
    } else {
      await createSale(sale);
    }
    setSelectedSale(null);
  };

  const handleEdit = (sale: Sale) => {
    setSelectedSale(sale);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('¿Estás seguro de eliminar esta venta?')) {
      await deleteSale(id);
    }
  };

  const handleNewSale = () => {
    setSelectedSale(null);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-semibold mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
          <p className="text-sm text-red-500 mt-2">
            Asegúrate de configurar las variables de entorno de Supabase en .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrativo</h1>
              <p className="text-gray-600 mt-1">E-commerce de Productos de Limpieza</p>
            </div>
            <button
              onClick={handleNewSale}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md"
            >
              + Nueva Venta
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Ventas Totales"
            value={formatCurrency(stats.totalSales)}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatsCard
            title="Productos Vendidos"
            value={stats.totalProducts}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            }
          />
          <StatsCard
            title="Órdenes"
            value={stats.totalOrders}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            }
          />
          <StatsCard
            title="Venta Promedio"
            value={formatCurrency(stats.averageSale)}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          />
        </div>

        <Filters
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          startDate={startDate}
          onStartDateChange={setStartDate}
          endDate={endDate}
          onEndDateChange={setEndDate}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SalesChart sales={filteredSales} type="line" />
          <SalesChart sales={filteredSales} type="bar" />
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Historial de Ventas</h2>
          <SalesTable
            sales={filteredSales}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>

      <SaleModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSale(null);
        }}
        onSave={handleSave}
        sale={selectedSale}
      />
    </div>
  );
}
