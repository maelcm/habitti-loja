'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Settings,
  ArrowLeft,
  Key,
  BarChart3,
  Truck,
  CreditCard,
  Bell,
} from 'lucide-react'

export default function ConfiguracoesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          <Link
            href="/admin"
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Admin
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-gray-500 p-3 rounded-lg text-white">
              <Settings className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Configurações
              </h1>
              <p className="text-sm text-gray-600">
                Pixels, integrações, impostos e definições da loja
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="space-y-6">
          {/* Analytics */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-terracota" />
              Analytics e Pixels
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Configure os IDs no arquivo <code className="bg-gray-100 px-1 rounded">.env.local</code>.
              Veja <code className="bg-gray-100 px-1 rounded">ANALYTICS.md</code> para detalhes.
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• <strong>Facebook Pixel</strong>: NEXT_PUBLIC_FACEBOOK_PIXEL_ID</li>
              <li>• <strong>TikTok Pixel</strong>: NEXT_PUBLIC_TIKTOK_PIXEL_ID</li>
            </ul>
          </div>

          {/* Frete */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Truck className="h-5 w-5 text-terracota" />
              Frete (Melhor Envio)
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              CEP de origem fixo: <strong>15135-098</strong> (Mirassol/SP - Drop de Casa).
              Token em <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_MELHOR_ENVIO_TOKEN</code>.
            </p>
            <p className="text-xs text-gray-500">
              Sem token, o sistema usa valores mockados. Veja DROPSHIPPING.md.
            </p>
          </div>

          {/* Pagamento */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-terracota" />
              Pagamento
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Mercado Pago, Stripe etc. Configure as variáveis de ambiente conforme
              a documentação de cada gateway.
            </p>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY</li>
              <li>• MERCADOPAGO_ACCESS_TOKEN</li>
            </ul>
          </div>

          {/* Notificações */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5 text-terracota" />
              Notificações
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              E-mails transacionais (confirmação, envio) e integração com Bling
              serão configurados em versões futuras.
            </p>
          </div>

          {/* Variáveis de ambiente */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Key className="h-5 w-5 text-terracota" />
              Variáveis de Ambiente
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Todas as chaves e tokens devem ser definidos em <code className="bg-gray-100 px-1 rounded">.env.local</code>.
              Use <code className="bg-gray-100 px-1 rounded">.env.example</code> como referência.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
