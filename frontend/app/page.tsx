import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      {/* Header */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600">EmpresaPro</h1>
            </div>
            <div className="flex gap-4">
              <Link href="/auth/login" className="px-4 py-2 text-blue-600 hover:text-blue-800 font-medium">
                Entrar
              </Link>
              <Link href="/auth/signup" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Cadastrar
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center text-white">
          <h2 className="text-5xl font-bold mb-6">Gestao Empresarial Completa</h2>
          <p className="text-xl mb-8 text-blue-100">
            Sistema SaaS integrado para CRM, Vendas, Financeiro e muito mais
          </p>
          <Link
            href="/auth/signup"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
          >
            Comece Agora - Teste Gratis
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Recursos Principais</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">CRM</h4>
              <p className="text-gray-600">Gestao completa de clientes e relacionamento</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">Vendas</h4>
              <p className="text-gray-600">Pedidos, orcamentos e cotacoes integrados</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">Financeiro</h4>
              <p className="text-gray-600">Contas a receber e pagar com fluxo de caixa</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">Catalogo</h4>
              <p className="text-gray-600">Gestao de produtos e servicos</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">Relatorios</h4>
              <p className="text-gray-600">Dashboard com KPIs e graficos</p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <h4 className="text-xl font-bold text-blue-600 mb-2">Multi-tenant</h4>
              <p className="text-gray-600">Suporte para multiplas empresas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
