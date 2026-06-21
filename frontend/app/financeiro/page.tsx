'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';

interface FinanceiroStats {
  contasReceber: {
    total: number;
    pendente: number;
    pago: number;
    atrasado: number;
    totalReceber: string;
    totalRecebido: string;
    saldoPendente: string;
  };
  contasPagar: {
    total: number;
    pendente: number;
    pago: number;
    atrasado: number;
    totalPagar: string;
    totalPago: string;
    saldoPendente: string;
  };
}

export default function FinanceiroPage() {
  const [stats, setStats] = useState<FinanceiroStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFinanceiro = async () => {
      try {
        const [receberRes, pagarRes] = await Promise.all([
          api.post('/api/trpc/contasReceber.stats', { tenantId: 1 }),
          api.post('/api/trpc/contasPagar.stats', { tenantId: 1 }),
        ]);

        setStats({
          contasReceber: receberRes.data.result.data,
          contasPagar: pagarRes.data.result.data,
        });
      } catch (err) {
        setError('Erro ao carregar dados financeiros');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchFinanceiro();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-600">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Financeiro</h1>

      {/* Contas a Receber */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Contas a Receber</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Total</h3>
            <p className="text-3xl font-bold text-blue-600">{stats?.contasReceber.total}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Pendentes</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats?.contasReceber.pendente}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Atrasadas</h3>
            <p className="text-3xl font-bold text-red-600">{stats?.contasReceber.atrasado}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Saldo Pendente</h3>
            <p className="text-2xl font-bold text-blue-600">R$ {stats?.contasReceber.saldoPendente}</p>
          </div>
        </div>
      </div>

      {/* Contas a Pagar */}
      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Contas a Pagar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Total</h3>
            <p className="text-3xl font-bold text-red-600">{stats?.contasPagar.total}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Pendentes</h3>
            <p className="text-3xl font-bold text-yellow-600">{stats?.contasPagar.pendente}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Atrasadas</h3>
            <p className="text-3xl font-bold text-red-600">{stats?.contasPagar.atrasado}</p>
          </div>

          <div className="card">
            <h3 className="text-gray-600 text-sm font-medium mb-2">Saldo Pendente</h3>
            <p className="text-2xl font-bold text-red-600">R$ {stats?.contasPagar.saldoPendente}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
