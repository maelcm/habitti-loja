import { Order } from '@/store/orders'

/**
 * Gera JSON no formato do Bling ERP para importação manual ou via API
 * 
 * Documentação: https://developer.bling.com.br/referencia#/Pedidos
 */
export function generateBlingJSON(order: Order): string {
  const blingOrder = {
    numero: order.orderNumber,
    data: new Date(order.createdAt).toISOString().split('T')[0], // YYYY-MM-DD
    cliente: {
      nome: order.customer.name,
      cpf: order.customer.cpf.replace(/\D/g, ''),
      email: order.customer.email,
      telefone: (order.customer.phone ?? '').replace(/\D/g, ''),
      endereco: {
        geral: order.customer.address,
        numero: order.customer.number,
        complemento: order.customer.complement || '',
        bairro: order.customer.neighborhood,
        cidade: order.customer.city,
        uf: order.customer.state,
        cep: order.customer.zipCode.replace(/\D/g, ''),
      },
    },
    itens: order.items.map((item) => ({
      codigo: item.id,
      descricao: item.name,
      quantidade: item.quantity,
      valorUnidade: item.price,
      peso: item.weight,
      dimensoes: {
        comprimento: item.dimensions.length,
        largura: item.dimensions.width,
        altura: item.dimensions.height,
      },
    })),
    transporte: {
      transportadora: order.shipping.service.company,
      tipoFrete: 'F', // F = FOB (por conta do destinatário)
      servico: order.shipping.service.name,
      valorFrete: order.shipping.service.price,
      prazoEntrega: order.shipping.service.deliveryTime,
    },
    totais: {
      produtos: order.totals.subtotal,
      frete: order.totals.shipping,
      total: order.totals.total,
    },
    observacoes: `Pedido Habitti #${order.orderNumber} | Status: ${order.status}`,
    situacao: mapOrderStatusToBling(order.status),
  }

  return JSON.stringify(blingOrder, null, 2)
}

/**
 * Mapeia status do pedido para formato do Bling
 */
function mapOrderStatusToBling(status: Order['status']): string {
  const statusMap = {
    pending: 'Em aberto',
    processing: 'Em andamento',
    shipped: 'Enviado',
    delivered: 'Entregue',
    cancelled: 'Cancelado',
  }
  return statusMap[status] || 'Em aberto'
}

/**
 * Baixa o JSON como arquivo
 */
export function downloadBlingJSON(order: Order): void {
  const json = generateBlingJSON(order)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `pedido-${order.orderNumber}-bling.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Copia JSON para a área de transferência
 */
export async function copyBlingJSON(order: Order): Promise<boolean> {
  try {
    const json = generateBlingJSON(order)
    await navigator.clipboard.writeText(json)
    return true
  } catch (error) {
    console.error('Erro ao copiar JSON:', error)
    return false
  }
}
