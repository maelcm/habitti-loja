import { Shield, Truck, CreditCard, Headphones } from 'lucide-react'

const benefits = [
  {
    icon: Shield,
    title: 'Compra Segura',
    description: 'Seus dados protegidos',
  },
  {
    icon: Truck,
    title: 'Envio Rápido',
    description: 'Frete grátis acima de R$ 149',
  },
  {
    icon: CreditCard,
    title: 'Parcelamento',
    description: 'Em até 12x sem juros',
  },
  {
    icon: Headphones,
    title: 'Suporte',
    description: 'Atendimento especializado',
  },
]

export function BenefitsSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="mb-3 rounded-full bg-terracota/10 p-3">
                  <Icon className="h-6 w-6 text-terracota" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
