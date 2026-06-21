'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';
import Link from 'next/link';

interface Cliente {
  id: number;
  nome: string;
  email: string;
  cpfCnpj: string;
  telefone: string;
  status: string;
}

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        const response = await api.post('/api/trpc/clientes.listByTenant', {
          tenantId: 1, // TODO: obter do contexto
        });
        setClientes(response.data.result.data);
      } catch (err) {
        setError('Erro ao carregar clientes');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchClientes();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Clientes</h1>
        <Link href="/clientes/novo" className="btn-primary">
          Novo Cliente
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
                <th className="table-header">Nome</th>
                <th className="table-header">Email</th>
                <th className="table-header">CPF/CNPJ</th>
                <th className="table-header">Telefone</th>
                <th className="table-header">Status</th>
                <th className="table-header">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="table-cell font-medium">{cliente.nome}</td>
                  <td className="table-cell">{cliente.email}</td>
                  <td className="table-cell">{cliente.cpfCnpj}</td>
                  <td className="table-cell">{cliente.telefone}</td>
                  <td className="table-cell">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        cliente.status === 'ativo'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {cliente.status}
                    </span>
                  </td>
                  <td className="table-cell">
                    <Link href={`/clientes/${cliente.id}`} className="text-blue-600 hover:text-blue-800">
                      Editar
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
