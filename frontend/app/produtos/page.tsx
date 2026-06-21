'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';
import Link from 'next/link';

interface Produto {
  id: number;
  nome: string;
  codigo: string;
  preco: string;
  estoque: number;
  status: string;
}

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProdutos = async () => {
      try {
        const response = await api.post('/api/trpc/produtos.listByTenant', {
          tenantId: 1, // TODO: obter do contexto
        });
        setProdutos(response.data.result.data);
      } catch (err) {
        setError('Erro ao carregar produtos');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProdutos();
  }, []);

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Produtos</h1>
        <Link href="/produtos/novo" className="btn-primary">
          Novo Produto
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
                <th className="table-header">Codigo</th>
                <th className="table-header">Preco</th>
                <th className="table-header">Estoque</th>
                <th className="table-header">Status</th>
                <th className="table-header">Acoes</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => (
                <tr key={produto.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="table-cell font-medium">{produto.nome}</td>
                  <td className="table-cell">{produto.codigo}</td>
                  <td className="table-cell">R$ {produto.preco}</td>
                  <td className="table-cell">{produto.estoque}</td>
                  <td className="table-cell">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        produto.status === 'ativo'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {produto.status}
                    </span>
                  </td>
                  <td className="table-cell">
                    <Link href={`/produtos/${produto.id}`} className="text-blue-600 hover:text-blue-800">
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
