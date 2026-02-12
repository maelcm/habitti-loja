import { NextRequest, NextResponse } from 'next/server'

/** CEP DE ORIGEM FIXO - Fornecedor Drop de Casa, Mirassol/SP */
const ORIGIN_CEP = '15135-098'

const cleanZip = (cep: string) => cep.replace(/\D/g, '')

function validateCep(cep: string): boolean {
  return cleanZip(cep).length === 8
}

interface ShippingItem {
  id: string
  quantity: number
  weight: number
  dimensions: { width: number; height: number; length: number }
}

interface ShippingOption {
  id: string
  name: string
  company: string
  price: number
  deliveryTime: number
  description: string
}

function mockPacSedex(totalWeightKg: number): ShippingOption[] {
  const base = 20
  const perKgExtra = 5
  const extraKg = Math.max(0, totalWeightKg - 1)
  const pacPrice = base + perKgExtra * extraKg
  const sedexPrice = base + perKgExtra * totalWeightKg

  return [
    {
      id: 'pac',
      name: 'PAC',
      company: 'Correios',
      price: Math.round(pacPrice * 100) / 100,
      deliveryTime: 10,
      description: 'Entrega econômica - PAC Correios',
    },
    {
      id: 'sedex',
      name: 'SEDEX',
      company: 'Correios',
      price: Math.round(sedexPrice * 100) / 100,
      deliveryTime: 5,
      description: 'Entrega rápida - SEDEX Correios',
    },
  ].sort((a, b) => a.price - b.price)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { destinationZipCode, items } = body as {
      destinationZipCode?: string
      items?: ShippingItem[]
    }

    if (!destinationZipCode || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, services: [], error: 'CEP de destino e itens são obrigatórios.' },
        { status: 400 }
      )
    }

    if (!validateCep(destinationZipCode)) {
      return NextResponse.json(
        { success: false, services: [], error: 'CEP inválido. Use 8 dígitos.' },
        { status: 400 }
      )
    }

    const totalWeight = items.reduce(
      (sum, i) => sum + (Number(i.weight) || 0) * (Number(i.quantity) || 1),
      0
    )
    let maxW = 0,
      maxH = 0,
      maxL = 0
    for (const i of items) {
      const d = i.dimensions || { width: 0, height: 0, length: 0 }
      maxW = Math.max(maxW, Number(d.width) || 0)
      maxH = Math.max(maxH, Number(d.height) || 0)
      maxL = Math.max(maxL, Number(d.length) || 0)
    }

    const token = process.env.NEXT_PUBLIC_MELHOR_ENVIO_TOKEN

    if (!token) {
      const services = mockPacSedex(totalWeight)
      return NextResponse.json({ success: true, services })
    }

    const fromCep = cleanZip(ORIGIN_CEP)
    const toCep = cleanZip(destinationZipCode)

    const res = await fetch('https://melhorenvio.com.br/api/v2/me/shipment/calculate', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'User-Agent': 'Habitti (contato@habitti.com.br)',
      },
      body: JSON.stringify({
        from: { postal_code: fromCep },
        to: { postal_code: toCep },
        package: {
          weight: totalWeight,
          width: maxW || 16,
          height: maxH || 5,
          length: maxL || 20,
        },
        options: {
          insurance_value: 0,
          receipt: false,
          own_hand: false,
        },
        services: '1,2',
      }),
    })

    if (!res.ok) {
      const services = mockPacSedex(totalWeight)
      return NextResponse.json({ success: true, services })
    }

    const data = await res.json()
    const list = Array.isArray(data) ? data : []

    const services: ShippingOption[] = list.map((s: { id?: string; name?: string; company?: { name?: string }; price?: number; delivery_time?: number }) => ({
      id: String(s.id ?? ''),
      name: String(s.name ?? ''),
      company: typeof s.company === 'object' && s.company?.name ? String(s.company.name) : 'Correios',
      price: Number(s.price) || 0,
      deliveryTime: Number(s.delivery_time) ?? 7,
      description: `${s.name ?? ''} - ${typeof s.company === 'object' && s.company?.name ? s.company.name : 'Correios'}`,
    }))

    const sorted = services.length ? services.sort((a, b) => a.price - b.price) : mockPacSedex(totalWeight)
    return NextResponse.json({ success: true, services: sorted })
  } catch (e) {
    console.error('[shipping/calculate]', e)
    return NextResponse.json(
      { success: false, services: [], error: 'Erro ao calcular frete. Tente novamente.' },
      { status: 500 }
    )
  }
}
