'use client';

import { useEffect, useState } from 'react';
import api from '@/app/lib/api';

interface Configuracoes {
  id: number;
  nomeFantasia: string;
  email: string;
  telefone: string;
  plano: string;
}

export default function ConfiguracoesPage() {
  const [config, setConfig] = useState<Configuracoes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const response = await api.post('/api/trpc/configuracoes.get', {
          tenantId: 1, // TODO: obter do contexto
        });
        setConfig(response.data.result.data);
      } catch (err) {
        setError('Erro ao carregar configuracoes');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(false);

    try {
      await api.post('/api/trpc/configuracoes.update', {
        tenantId: 1, // TODO: obter do contexto
        data: config,
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError('Erro ao atualizar configuracoes');
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Carregando...</div>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900">Configuracoes</h1>

      <div className="card max-w-2xl">
        {error && (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg mb-6">
            {error}
          </div>
        )}

        {success && (
          <div className="p-4 bg-green-100 text-green-700 rounded-lg mb-6">
            Configuracoes atualizadas com sucesso!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Nome da Empresa</label>
            <input
              type="text"
              value={config?.nomeFantasia || ''}
              onChange={(e) => setConfig({ ...config!, nomeFantasia: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              value={config?.email || ''}
              onChange={(e) => setConfig({ ...config!, email: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Telefone</label>
            <input
              type="text"
              value={config?.telefone || ''}
              onChange={(e) => setConfig({ ...config!, telefone: e.target.value })}
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Plano</label>
            <select
              value={config?.plano || 'free'}
              onChange={(e) => setConfig({ ...config!, plano: e.target.value })}
              className="input-field"
            >
              <option value="free">Free</option>
              <option value="starter">Starter</option>
              <option value="pro">Pro</option>
              <option value="enterprise">Enterprise</option>
            </select>
          </div>

          <button type="submit" className="btn-primary">
            Salvar Configuracoes
          </button>
        </form>
      </div>
    </div>
  );
}
