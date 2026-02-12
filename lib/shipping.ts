import type { CartItem } from '@/store/cart'

/** CEP DE ORIGEM FIXO - Fornecedor Drop de Casa, Mirassol/SP */
export const ORIGIN_CEP = '15135-098'

export interface ShippingService {
  id: string
  name: string
  company: string
  price: number
  deliveryTime: number
  description: string
}

export interface ShippingCalculationRequest {
  destinationZipCode: string
  items: CartItem[]
}

export interface ShippingCalculationResponse {
  success: boolean
  services: ShippingService[]
  error?: string
}

export function cleanZipCode(zipCode: string): string {
  return zipCode.replace(/\D/g, '')
}

export function validateZipCode(zipCode: string): boolean {
  return cleanZipCode(zipCode).length === 8
}

export function formatZipCode(zipCode: string): string {
  const c = cleanZipCode(zipCode)
  return c.length === 8 ? `${c.slice(0, 5)}-${c.slice(5)}` : zipCode
}

/**
 * Chama a API de cálculo de frete.
 * Origem sempre 15135-098 (Mirassol/SP). Fallback: PAC e SEDEX mockados se sem token.
 */
export async function calculateShipping(
  req: ShippingCalculationRequest
): Promise<ShippingCalculationResponse> {
  if (!validateZipCode(req.destinationZipCode)) {
    return { success: false, services: [], error: 'CEP inválido. Digite um CEP com 8 dígitos.' }
  }

  const payload = {
    destinationZipCode: req.destinationZipCode,
    items: req.items.map((i) => ({
      id: i.id,
      quantity: i.quantity,
      weight: i.weight,
      dimensions: i.dimensions,
    })),
  }

  try {
    const res = await fetch('/api/shipping/calculate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json()

    if (!res.ok) {
      return {
        success: false,
        services: [],
        error: data?.error ?? 'Erro ao calcular frete. Tente novamente.',
      }
    }

    return {
      success: data.success ?? true,
      services: data.services ?? [],
      error: data.error,
    }
  } catch (e) {
    console.error('[shipping]', e)
    return {
      success: false,
      services: [],
      error: 'Erro ao calcular frete. Tente novamente.',
    }
  }
}
