import Link from 'next/link'
import {
  Activity,
  ArrowRight,
  BarChart3,
  Calculator,
  ClipboardList,
  Package,
  Settings,
  Shield,
  ShoppingBag,
  TrendingUp,
  Truck,
  Wrench,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const stats = [
  {
    label: 'Pedidos hoje',
    value: '—',
    sublabel: 'Acompanhe em tempo real no dashboard',
    icon: Activity,
    color: 'bg-emerald-100 text-emerald-700',
  },
  {
    label: 'Faturamento do dia',
    value: 'R$ 0,00',
    sublabel: 'Atualize ao importar os pedidos',
    icon: TrendingUp,
    color: 'bg-terracota/15 text-terracota',
  },
  {
    label: 'Status da logística',
    value: 'Operação estável',
    sublabel: 'Respeitando SLAs combinados com Drop de Casa',
    icon: Truck,
    color: 'bg-blue-100 text-blue-700',
  },
]

const adminTools = [
  {
    title: 'Calculadora de Precificação',
    description: 'Simule custos, margens e preços sugeridos antes de lançar um produto.',
    icon: Calculator,
    href: '/admin/calculadora',
    badge: 'Financeiro',
    features: ['ROI instantâneo', 'Margem líquida', 'Distribuição de custos'],
  },
  {
    title: 'Gestão de Pedidos',
    description: 'Centralize pedidos, exporte para o Bling e faça a roteirização de fretes.',
    icon: ShoppingBag,
    href: '/admin/orders',
    badge: 'Operacional',
    features: ['Exportação Bling JSON', 'Status logísticos', 'Histórico completo'],
  },
  {
    title: 'Dashboard de Vendas',
    description: 'Monitoramento de KPIs, funil de conversão e performance de campanhas.',
    icon: BarChart3,
    href: '/admin/dashboard',
    badge: 'Inteligência',
    features: ['Faturamento acumulado', 'CAC x LTV', 'Performance por canal'],
  },
  {
    title: 'Gestão de Produtos',
    description: 'Organize o catálogo, controle estoque mínimo e valide dimensões com o fornecedor.',
    icon: Package,
    href: '/admin/produtos',
    badge: 'Catálogo',
    features: ['Ficha técnica completa', 'Análise de cubagem', 'Status por categoria'],
  },
  {
    title: 'Configurações',
    description: 'Credenciais, integrações e políticas comerciais da operação Habitti.',
    icon: Settings,
    href: '/admin/configuracoes',
    badge: 'Governança',
    features: ['Pixels & Analytics', 'Tokens de frete', 'Políticas LGPD'],
  },
]

const operations = [
  {
    title: 'Logística & SAC',
    icon: Truck,
    color: 'bg-blue-50 border-blue-100',
    bullets: [
      'Prazo drop: 72h para despacho (Drop de Casa)',
      'Origem fixa Mirassol/SP — CEP 15135-098',
      'Transportadora automática para itens especiais',
    ],
  },
  {
    title: 'Performance & Marketing',
    icon: Shield,
    color: 'bg-terracota/10 border-terracota/30',
    bullets: [
      'Pixels ativos (Facebook e TikTok)',
      'Registre campanhas e metas no Dashboard',
      'Use a calculadora para validar CAC máximo',
    ],
  },
  {
    title: 'Backoffice & Financeiro',
    icon: ClipboardList,
    color: 'bg-sage/15 border-sage/40',
    bullets: [
      'Exportação Bling JSON para faturamento',
      'Acompanhe margens e impostos pelo painel',
      'Revise custos com o fornecedor semanalmente',
    ],
  },
]

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-slate-950/5">
      <div className="border-b bg-gradient-to-r from-white via-white to-sage/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-5xl rounded-3xl bg-white/90 shadow-xl shadow-sage/20 ring-1 ring-white/60 backdrop-blur-sm p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <span className="inline-flex items-center rounded-full bg-terracota text-white px-3 py-1 text-xs font-semibold tracking-wide uppercase">
                  Painel Habitti
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900">
                  Operação em tempo real da sua loja de Casa & Decoração
                </h1>
                <p className="text-base text-gray-600 leading-relaxed max-w-2xl">
                  Acompanhe pedidos, performance e logística em um único lugar. Garanta o cumprimento dos acordos com o fornecedor Drop de Casa e mantenha a experiência de compra impecável.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/admin/orders">
                    <Button size="lg" className="gap-2">
                      Visualizar pedidos
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/admin/dashboard">
                    <Button size="lg" variant="outline" className="border-terracota text-terracota">
                      Abrir dashboard
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="w-full max-w-sm rounded-2xl bg-slate-900 text-white p-6 shadow-lg shadow-slate-900/30">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-white/70 mb-3">
                  Checklist diário
                </h2>
                <ul className="space-y-3 text-sm text-white/90">
                  <li className="flex items-start gap-2">
                    <Shield className="mt-0.5 h-4 w-4 text-emerald-400" />
                    Confirmar pedidos aprovados no Bling (JSON → API)
                  </li>
                  <li className="flex items-start gap-2">
                    <Truck className="mt-0.5 h-4 w-4 text-sky-300" />
                    Verificar SLAs do fornecedor Drop de Casa (48-72h)
                  </li>
                  <li className="flex items-start gap-2">
                    <Wrench className="mt-0.5 h-4 w-4 text-amber-300" />
                    Atualizar campanhas no dashboard de vendas
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Estatísticas iniciais */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-2 mb-3">
            <Activity className="h-4 w-4 text-terracota" />
            Visão operacional
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <span className={`${stat.color} inline-flex h-9 w-9 items-center justify-center rounded-xl`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className="mt-2 text-xs text-gray-500 leading-relaxed">{stat.sublabel}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Ferramentas */}
        <section className="space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900">Centrais da operação Habitti</h2>
            <p className="text-sm text-gray-600 max-w-3xl">
              Cada módulo foi desenhado para garantir controle total da operação de dropshipping, desde a precificação até a expedição via Drop de Casa.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {adminTools.map((tool) => {
              const Icon = tool.icon
              return (
                <div
                  key={tool.title}
                  className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-terracota via-sage to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-terracota group-hover:bg-terracota group-hover:text-white transition-all">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                          {tool.badge}
                        </p>
                        <h3 className="text-lg font-semibold text-gray-900">{tool.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {tool.description}
                    </p>
                    <ul className="space-y-2 text-xs text-gray-500">
                      {tool.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-terracota" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={tool.href}>
                      <Button className="w-full justify-center gap-2">
                        Acessar ferramenta
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Central de operações */}
        <section className="space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-gray-900">Central de operações</h2>
            <p className="text-sm text-gray-600 max-w-3xl">
              Checklist estratégico para manter a loja saudável, alinhado com os prazos do fornecedor e com a experiência premium Habitti.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {operations.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl border ${card.color} p-6 space-y-4`}
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow text-terracota">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-semibold text-gray-900">{card.title}</h3>
                  </div>
                  <ul className="space-y-3 text-sm text-gray-600">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gray-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <ClipboardList className="h-8 w-8 text-gray-400" />
            <p className="text-sm text-gray-600">
              Precisa voltar à vitrine Habitti? Acesse a loja com visão de cliente.
            </p>
            <Link href="/">
              <Button variant="outline" className="gap-2">
                ← Voltar para a Loja
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
