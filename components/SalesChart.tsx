'use client';

import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Sale } from '@/lib/supabase';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface SalesChartProps {
  sales: Sale[];
  type: 'line' | 'bar';
}

export default function SalesChart({ sales, type }: SalesChartProps) {
  const chartData = React.useMemo(() => {
    const grouped = sales.reduce((acc, sale) => {
      const date = format(new Date(sale.fecha), 'dd/MM', { locale: es });
      if (!acc[date]) {
        acc[date] = { fecha: date, monto: 0, cantidad: 0 };
      }
      acc[date].monto += sale.monto;
      acc[date].cantidad += sale.cantidad;
      return acc;
    }, {} as Record<string, { fecha: string; monto: number; cantidad: number }>);

    return Object.values(grouped).slice(0, 10).reverse();
  }, [sales]);

  const chartProps = {
    data: chartData,
    margin: { top: 5, right: 30, left: 20, bottom: 5 },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">
        {type === 'line' ? 'Tendencia de Ventas' : 'Ventas por Día'}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        {type === 'line' ? (
          <LineChart {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="monto" stroke="#3b82f6" name="Monto ($)" />
            <Line type="monotone" dataKey="cantidad" stroke="#10b981" name="Cantidad" />
          </LineChart>
        ) : (
          <BarChart {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="monto" fill="#3b82f6" name="Monto ($)" />
            <Bar dataKey="cantidad" fill="#10b981" name="Cantidad" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
