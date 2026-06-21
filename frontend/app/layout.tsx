import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EmpresaPro - Gestao Empresarial',
  description: 'Sistema SaaS completo para gestao de empresas',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
