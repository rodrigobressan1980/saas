'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';

interface DashboardData {
  clientes: { total: number; ativos: number };
  produtos: { total: number; ativos: number };
  pedidos: { total: number; confirmados: number };
  vendas: string;
  receber: string;
  pagar: string;
  saldoLiquido: string;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await api.post('/api/trpc/dashboard.summary', {
          tenantId: 1, // TODO: obter do contexto
        });
        setData(response.data.result.data);
      } catch (err) {
        setError('Erro ao carregar dashboard');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Dashboard</h1>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total de Clientes</h3>
          <p className="text-3xl font-bold text-blue-600">{data?.clientes.total}</p>
          <p className="text-gray-500 text-sm mt-2">{data?.clientes.ativos} ativos</p>
        </div>

        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total de Produtos</h3>
          <p className="text-3xl font-bold text-green-600">{data?.produtos.total}</p>
          <p className="text-gray-500 text-sm mt-2">{data?.produtos.ativos} ativos</p>
        </div>

        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total de Pedidos</h3>
          <p className="text-3xl font-bold text-purple-600">{data?.pedidos.total}</p>
          <p className="text-gray-500 text-sm mt-2">{data?.pedidos.confirmados} confirmados</p>
        </div>

        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total de Vendas</h3>
          <p className="text-3xl font-bold text-orange-600">R$ {data?.vendas}</p>
        </div>
      </div>

      {/* Financeiro */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">A Receber</h3>
          <p className="text-2xl font-bold text-blue-600">R$ {data?.receber}</p>
        </div>

        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">A Pagar</h3>
          <p className="text-2xl font-bold text-red-600">R$ {data?.pagar}</p>
        </div>

        <div className="card">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Saldo Liquido</h3>
          <p className={`text-2xl font-bold ${parseFloat(data?.saldoLiquido || '0') >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            R$ {data?.saldoLiquido}
          </p>
        </div>
      </div>
    </div>
  );
}
