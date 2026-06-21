'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';
import Link from 'next/link';

interface Pedido {
  id: number;
  numero: string;
  clienteId: number;
  data: string;
  total: string;
  status: string;
}

export default function PedidosPage() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPedidos = async () => {
      try {
        const response = await api.post('/api/trpc/pedidos.listByTenant', {
          tenantId: 1, // TODO: obter do contexto
        });
        setPedidos(response.data.result.data);
      } catch (err) {
        setError('Erro ao carregar pedidos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPedidos();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Pedidos</h1>
        <Link href="/pedidos/novo" className="btn-primary">
          Novo Pedido
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
          {error}
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="table-header">Numero</th>
                <th className="table-header">Cliente ID</th>
                <th className="table-header">Data</th>
                <th className="table-header">Total</th>
                <th className="table-header">Status</th>
                <th className="table-header">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {pedidos.map((pedido) => (
                <tr key={pedido.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="table-cell font-medium">{pedido.numero}</td>
                  <td className="table-cell">{pedido.clienteId}</td>
                  <td className="table-cell">{new Date(pedido.data).toLocaleDateString('pt-BR')}</td>
                  <td className="table-cell">R$ {pedido.total}</td>
                  <td className="table-cell">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        pedido.status === 'confirmado'
                          ? 'bg-green-100 text-green-800'
                          : pedido.status === 'pendente'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {pedido.status}
                    </span>
                  </td>
                  <td className="table-cell">
                    <Link href={`/pedidos/${pedido.id}`} className="text-blue-600 hover:text-blue-800">
                      Ver
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
