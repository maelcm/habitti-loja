'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { Calculator, TrendingUp, TrendingDown, DollarSign, CreditCard, Receipt, Target, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/utils'

interface CalculationResult {
  custoFornecedor: number
  precoVenda: number
  custoMarketing: number
  custoGateway: number
  custoImposto: number
  custoTotal: number
  lucroLiquido: number
  margemLucro: number
}

export default function CalculadoraPage() {
  // Estados dos inputs
  const [custoFornecedor, setCustoFornecedor] = useState<string>('150')
  const [precoVenda, setPrecoVenda] = useState<string>('299')
  const [cpa, setCpa] = useState<string>('45')
  const [taxaGateway, setTaxaGateway] = useState<string>('3.99')
  const [taxaImposto, setTaxaImposto] = useState<string>('6')

  const parseNumber = (value: string) => {
    if (!value) return 0
    const normalized = value.replace(',', '.')
    const parsed = parseFloat(normalized)
    return Number.isFinite(parsed) ? parsed : 0
  }

  // Margem: até 100 = 33%, acima = 28%
  const getMargemSugerida = (custo: number) => {
    if (custo <= 0) return 0.33
    return custo <= 100 ? 0.33 : 0.28
  }

  // Preço sugerido incluindo CPA, Gateway e Impostos para margem lucrativa
  // Fórmula: Preço = (CustoFornecedor + CPA) / ((1 - margem) - gateway% - imposto%)
  useEffect(() => {
    const custo = parseNumber(custoFornecedor)
    const cpaVal = parseNumber(cpa)
    const gatewayPct = parseNumber(taxaGateway) / 100
    const impostoPct = parseNumber(taxaImposto) / 100

    if (custo <= 0) return

    const margem = getMargemSugerida(custo)
    const divisor = (1 - margem) - gatewayPct - impostoPct

    if (divisor <= 0) return // gateway + imposto muito altos, não há preço viável

    const sugerido = (custo + cpaVal) / divisor
    setPrecoVenda(Math.max(sugerido, custo).toFixed(2))
  }, [custoFornecedor, cpa, taxaGateway, taxaImposto])

  // Cálculos em tempo real
  const resultado = useMemo((): CalculationResult => {
    const fornecedor = parseNumber(custoFornecedor)
    const venda = parseNumber(precoVenda)
    const marketing = parseNumber(cpa)
    const gateway = parseNumber(taxaGateway)
    const imposto = parseNumber(taxaImposto)

    const custoGatewayValor = venda * (gateway / 100)
    const custoImpostoValor = venda * (imposto / 100)
    const custoTotalValor = fornecedor + marketing + custoGatewayValor + custoImpostoValor

    const lucro = venda - custoTotalValor
    const margem = venda > 0 ? (lucro / venda) * 100 : 0

    return {
      custoFornecedor: fornecedor,
      precoVenda: venda,
      custoMarketing: marketing,
      custoGateway: custoGatewayValor,
      custoImposto: custoImpostoValor,
      custoTotal: custoTotalValor,
      lucroLiquido: lucro,
      margemLucro: margem,
    }
  }, [custoFornecedor, precoVenda, cpa, taxaGateway, taxaImposto])

  // Dados para o gráfico de barras
  const chartData = [
    { label: 'Fornecedor', valor: resultado.custoFornecedor, cor: 'bg-blue-500' },
    { label: 'Marketing', valor: resultado.custoMarketing, cor: 'bg-purple-500' },
    { label: 'Gateway', valor: resultado.custoGateway, cor: 'bg-orange-500' },
    { label: 'Impostos', valor: resultado.custoImposto, cor: 'bg-red-500' },
  ]

  const maxValor = Math.max(...chartData.map(d => d.valor), resultado.lucroLiquido)

  const resetarCalculadora = () => {
    setCustoFornecedor('150')
    setPrecoVenda('299')
    setCpa('45')
    setTaxaGateway('3.99')
    setTaxaImposto('6')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-6">
          {/* Botão Voltar */}
          <Link 
            href="/admin" 
            className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para Admin
          </Link>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-terracota/10 p-3 rounded-lg">
                <Calculator className="h-6 w-6 text-terracota" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Calculadora de Precificação
                </h1>
                <p className="text-sm text-gray-600">
                  Análise completa de custos e lucro para dropshipping
                </p>
              </div>
            </div>
            <Button onClick={resetarCalculadora} variant="outline">
              Resetar
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* COLUNA ESQUERDA - INPUTS */}
          <div className="space-y-6">
            {/* Card de Inputs */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Dados do Produto
              </h2>

              <div className="space-y-5">
                {/* Custo Fornecedor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-blue-500" />
                    Custo do Fornecedor
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                      R$
                    </span>
                    <input
                      type="number"
                      value={custoFornecedor}
                      onChange={(e) => setCustoFornecedor(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent transition-all"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                </div>

                {/* Preço de Venda */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Target className="h-4 w-4 text-green-500" />
                    Preço de Venda
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                      R$
                    </span>
                    <input
                      type="number"
                      value={precoVenda}
                      onChange={(e) => setPrecoVenda(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent transition-all"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                </div>

                {/* CPA (Marketing) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-purple-500" />
                    CPA - Custo por Aquisição
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                      R$
                    </span>
                    <input
                      type="number"
                      value={cpa}
                      onChange={(e) => setCpa(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent transition-all"
                      placeholder="0.00"
                      step="0.01"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Custo de marketing por venda (Facebook, TikTok, Google Ads)
                  </p>
                </div>

                {/* Taxa Gateway */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-orange-500" />
                    Taxa do Gateway de Pagamento
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={taxaGateway}
                      onChange={(e) => setTaxaGateway(e.target.value)}
                      className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent transition-all"
                      placeholder="0.00"
                      step="0.01"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Mercado Pago, Stripe, PayPal (geralmente 3-5%)
                  </p>
                </div>

                {/* Taxa Imposto */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Receipt className="h-4 w-4 text-red-500" />
                    Impostos
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      value={taxaImposto}
                      onChange={(e) => setTaxaImposto(e.target.value)}
                      className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-terracota focus:border-transparent transition-all"
                      placeholder="0.00"
                      step="0.01"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                      %
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Simples Nacional, ISS, ICMS (aprox. 6-8%)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUNA DIREITA - DASHBOARD */}
          <div className="space-y-6">
            {/* Lucro Líquido - Destaque */}
            <div className={`rounded-xl shadow-lg p-8 ${
              resultado.lucroLiquido >= 0 
                ? 'bg-gradient-to-br from-green-500 to-green-600' 
                : 'bg-gradient-to-br from-red-500 to-red-600'
            } text-white`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-medium opacity-90">Lucro Líquido</h3>
                {resultado.lucroLiquido >= 0 ? (
                  <TrendingUp className="h-8 w-8" />
                ) : (
                  <TrendingDown className="h-8 w-8" />
                )}
              </div>
              <p className="text-5xl font-bold mb-2">
                {formatPrice(resultado.lucroLiquido)}
              </p>
              <p className="text-sm opacity-90">
                {resultado.lucroLiquido >= 0 ? '✓ Produto lucrativo' : '✗ Produto com prejuízo'}
              </p>
            </div>

            {/* Margem de Lucro */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-sm font-medium text-gray-600 mb-2">
                Margem de Lucro
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gray-900">
                  {resultado.margemLucro.toFixed(2)}%
                </span>
                <span className="text-sm text-gray-500">
                  {resultado.margemLucro >= 30 ? '(Ótima)' : 
                   resultado.margemLucro >= 20 ? '(Boa)' : 
                   resultado.margemLucro >= 10 ? '(Aceitável)' : '(Baixa)'}
                </span>
              </div>
            </div>

            {/* Distribuição de Custos - Gráfico */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Distribuição de Custos
              </h3>

              <div className="space-y-4">
                {chartData.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {item.label}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">
                        {formatPrice(item.valor)}
                      </span>
                    </div>
                    <div className="h-8 bg-gray-100 rounded-lg overflow-hidden relative">
                      <div
                        className={`h-full ${item.cor} transition-all duration-500 flex items-center justify-end pr-2`}
                        style={{
                          width: maxValor > 0 ? `${(item.valor / maxValor) * 100}%` : '0%',
                        }}
                      >
                        {item.valor > 0 && (
                          <span className="text-xs font-medium text-white">
                            {((item.valor / resultado.precoVenda) * 100).toFixed(1)}%
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                {/* Lucro no Gráfico */}
                {resultado.lucroLiquido > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        Lucro
                      </span>
                      <span className="text-sm font-semibold text-green-600">
                        {formatPrice(resultado.lucroLiquido)}
                      </span>
                    </div>
                    <div className="h-8 bg-gray-100 rounded-lg overflow-hidden relative">
                      <div
                        className="h-full bg-green-500 transition-all duration-500 flex items-center justify-end pr-2"
                        style={{
                          width: maxValor > 0 ? `${(resultado.lucroLiquido / maxValor) * 100}%` : '0%',
                        }}
                      >
                        <span className="text-xs font-medium text-white">
                          {resultado.margemLucro.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Resumo Financeiro */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Resumo Financeiro
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-gray-600">Receita Bruta</span>
                  <span className="font-semibold text-gray-900">
                    {formatPrice(resultado.precoVenda)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-gray-600">Custos Totais</span>
                  <span className="font-semibold text-red-600">
                    - {formatPrice(resultado.custoTotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-gray-600">Gateway ({taxaGateway}%)</span>
                  <span className="font-medium text-gray-700">
                    {formatPrice(resultado.custoGateway)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-gray-600">Impostos ({taxaImposto}%)</span>
                  <span className="font-medium text-gray-700">
                    {formatPrice(resultado.custoImposto)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <span className="text-base font-semibold text-gray-900">Lucro Líquido</span>
                  <span className={`text-xl font-bold ${
                    resultado.lucroLiquido >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatPrice(resultado.lucroLiquido)}
                  </span>
                </div>
              </div>
            </div>

            {/* Recomendações */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-3">
                💡 Recomendações
              </h3>
              <ul className="space-y-2 text-sm text-blue-800">
                {resultado.margemLucro < 20 && (
                  <li>• Margem de lucro baixa. Considere aumentar o preço ou reduzir custos.</li>
                )}
                {resultado.custoMarketing > resultado.lucroLiquido && (
                  <li>• CPA muito alto! Otimize suas campanhas de marketing.</li>
                )}
                {resultado.margemLucro >= 30 && (
                  <li>• ✓ Excelente margem de lucro! Produto muito viável.</li>
                )}
                <li>• Margem ideal para dropshipping: 25-40%</li>
                <li>• Mantenha o CPA abaixo de 30% do preço de venda</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
