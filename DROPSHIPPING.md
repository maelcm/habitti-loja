# 📦 Sistema de Dropshipping - Drop de Casa

Documentação completa do sistema de dropshipping integrado à loja Habitti.

## 🎯 Visão Geral

A loja foi adequada para trabalhar com o fornecedor **Drop de Casa** (Mirassol/SP), incluindo:
- Cálculo preciso de frete baseado em dimensões reais
- Integração com Melhor Envio API
- Exportação de pedidos para Bling ERP
- Alertas automáticos de limites de envio

---

## 📍 CEP de Origem (FIXO)

```
CEP: 15135-098
Cidade: Mirassol/SP
Fornecedor: Drop de Casa
```

⚠️ **IMPORTANTE**: Este CEP está HARDCODED no sistema (`lib/shipping.ts`) e não deve ser alterado, pois é a localização física do fornecedor.

---

## 📐 Dimensões dos Produtos

Todos os produtos agora possuem propriedades físicas obrigatórias:

```typescript
dimensions: {
  weight: number  // Peso em kg
  length: number  // Comprimento em cm
  height: number  // Altura em cm
  width: number   // Largura em cm
}
```

### Produtos Cadastrados

| Produto | Peso | Dimensões (CxLxA) | Tipo Frete |
|---------|------|-------------------|------------|
| Kit Potes Herméticos | 2.5kg | 30x30x25cm | Correios |
| Luminária Nórdica | 1.8kg | 25x20x45cm | Correios |
| Tapetes Banheiro | 1.2kg | 40x30x8cm | Correios |
| Organizador Gavetas | 0.8kg | 35x25x15cm | Correios |
| Quadros Decorativos | 3.5kg | 65x45x10cm | Correios |
| Difusor de Aromas | 0.6kg | 15x15x18cm | Correios |

---

## 🚚 Sistema de Frete (Melhor Envio)

### Configuração

1. **Criar conta no Melhor Envio**
   - Acesse: https://melhorenvio.com.br
   - Cadastre-se como lojista

2. **Gerar Token de API**
   - Painel → Gerenciar → Tokens
   - Copie o token gerado

3. **Configurar no .env.local**
   ```env
   NEXT_PUBLIC_MELHOR_ENVIO_TOKEN=seu_token_aqui
   ```

### Funcionamento

#### Com Token Configurado (PRODUÇÃO)
- Faz requisição real para API do Melhor Envio
- Retorna valores reais de PAC, SEDEX e Jadlog
- Prazos de entrega precisos

#### Sem Token (DESENVOLVIMENTO)
- Usa cálculo mockado inteligente
- Simula valores baseados em:
  - Peso do produto
  - Soma das dimensões
  - Distância aproximada (baseada no CEP)
- Retorna 3 opções fictícias (PAC, SEDEX, Jadlog)

### Fluxo no Checkout

1. Cliente digita o CEP
2. Clica em "Calcular Frete"
3. Sistema chama `calculateShipping()`:
   - CEP Origem: `15135-098` (fixo)
   - CEP Destino: informado pelo cliente
   - Dimensões: soma de todos itens do carrinho
4. Retorna 3 opções de entrega
5. Cliente seleciona o frete desejado
6. Valor é somado ao total

---

## 📊 Limites dos Correios

### Regras Automáticas

O sistema verifica automaticamente se o produto excede os limites:

```typescript
// Correios
Soma das dimensões > 200cm OU
Lado máximo > 100cm OU
Peso > 30kg
→ Requer Transportadora
```

### Alerta Visual

Se um produto exceder os limites, aparece um aviso laranja na página:

```
⚠️ Este item requer envio via Transportadora
Devido às dimensões do produto (soma > 200cm ou lado > 100cm), 
o envio será feito por transportadora especializada.
```

---

## 📋 Gestão de Pedidos (`/admin/orders`)

### Funcionalidades

✅ **Listar Pedidos**
- Todos os pedidos realizados
- Status (Pendente, Processando, Enviado, Entregue, Cancelado)
- Dados do cliente, itens e frete

✅ **Exportar para Bling**
- Botão "Exportar Bling" em cada pedido
- Gera JSON no formato da API do Bling
- Opções:
  - **Copiar JSON**: copia para área de transferência
  - **Download**: baixa arquivo `.json`

### Formato do JSON Bling

```json
{
  "numero": "HAB123456789",
  "data": "2024-01-29",
  "cliente": {
    "nome": "João Silva",
    "cpf": "00000000000",
    "email": "joao@email.com",
    "telefone": "11999999999",
    "endereco": {
      "geral": "Rua Exemplo",
      "numero": "123",
      "complemento": "Apto 45",
      "bairro": "Centro",
      "cidade": "São Paulo",
      "uf": "SP",
      "cep": "01234567"
    }
  },
  "itens": [
    {
      "codigo": "1",
      "descricao": "Kit Potes Herméticos",
      "quantidade": 1,
      "valorUnidade": 189.90,
      "peso": 2.5,
      "dimensoes": {
        "comprimento": 30,
        "largura": 30,
        "altura": 25
      }
    }
  ],
  "transporte": {
    "transportadora": "Correios",
    "tipoFrete": "F",
    "servico": "PAC",
    "valorFrete": 25.50,
    "prazoEntrega": 10
  },
  "totais": {
    "produtos": 189.90,
    "frete": 25.50,
    "total": 215.40
  },
  "observacoes": "Pedido Habitti #HAB123456789",
  "situacao": "Em aberto"
}
```

### Como Usar com Bling

1. **Manual** (Atual):
   - Copie o JSON do pedido
   - Acesse o Bling ERP
   - Importe manualmente

2. **API** (Futuro):
   - Configure chave API do Bling
   - Envio automático ao criar pedido
   - Webhook para atualizações de status

---

## 🔄 Fluxo Completo de Pedido

### 1. Cliente Adiciona ao Carrinho
```
Produto → Adicionar → Carrinho
↓
Analytics: trackAddToCart()
```

### 2. Checkout
```
Cliente preenche dados
↓
Digita CEP
↓
Sistema calcula frete (Melhor Envio)
↓
Mostra opções: PAC, SEDEX, Jadlog
↓
Cliente seleciona frete
↓
Finaliza pedido
```

### 3. Pedido Criado
```
Pedido salvo no LocalStorage
↓
Número gerado: HAB + timestamp + random
↓
Status: Pending
↓
Cliente redirecionado para /order-success
```

### 4. Administração
```
Admin acessa /admin/orders
↓
Visualiza pedido
↓
Clica "Exportar Bling"
↓
JSON gerado com:
  - Dados do cliente (com CPF)
  - Itens (com dimensões)
  - Frete escolhido
  - CEP origem: 15135-098
```

### 5. Processamento no Fornecedor
```
Lojista importa JSON no Bling
↓
Bling envia pedido para Drop de Casa
↓
Drop de Casa separa produtos
↓
Lojista gera etiqueta (Melhor Envio)
↓
Envia com etiqueta gerada
```

---

## 📁 Arquivos Criados/Modificados

### Novos Arquivos

```
lib/
├── shipping.ts          # Integração Melhor Envio
└── bling.ts            # Exportação Bling ERP

store/
└── orders.ts           # Store de pedidos (Zustand)

app/
├── checkout/
│   └── page.tsx        # Página de checkout com frete
├── order-success/
│   └── page.tsx        # Confirmação de pedido
└── admin/
    └── orders/
        └── page.tsx    # Gestão de pedidos
```

### Arquivos Modificados

```
data/
└── products.ts         # + dimensions, requiresFreightShipping()

components/
├── product-details.tsx # + Alerta de transportadora
└── cart-drawer.tsx     # + Redirecionamento para checkout

.env.example            # + NEXT_PUBLIC_MELHOR_ENVIO_TOKEN
```

---

## 🔐 Variáveis de Ambiente

```env
# Melhor Envio (OBRIGATÓRIO para produção)
NEXT_PUBLIC_MELHOR_ENVIO_TOKEN=seu_token_aqui

# Analytics (Opcional)
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=
NEXT_PUBLIC_TIKTOK_PIXEL_ID=

# Mercado Pago (Futuro)
NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY=
MERCADOPAGO_ACCESS_TOKEN=
```

---

## ✅ Checklist de Implementação

### Básico (Funcionando)
- [x] Produtos com dimensões e peso
- [x] Cálculo de frete (mockado)
- [x] Página de checkout completa
- [x] Gestão de pedidos
- [x] Exportação Bling (JSON)
- [x] Alertas de limite de envio
- [x] CEP origem fixo (Mirassol/SP)

### Produção (Requer Configuração)
- [ ] Token do Melhor Envio
- [ ] Cálculo real de frete
- [ ] Integração API Bling (automática)
- [ ] Gateway de pagamento (Mercado Pago)
- [ ] E-mails transacionais
- [ ] Rastreamento de pedidos

---

## 🚀 Como Testar

### 1. Testar Cálculo de Frete

```bash
# Acesse
http://localhost:3000/checkout

# Adicione produtos ao carrinho
# Digite um CEP: 01310-100 (São Paulo)
# Clique "Calcular Frete"
# Verá 3 opções mockadas
```

### 2. Testar Limite de Envio

```bash
# Crie um produto com dimensões grandes
dimensions: {
  weight: 5,
  length: 110,  # > 100cm
  height: 50,
  width: 50,
}

# Acesse a página do produto
# Verá o alerta laranja de transportadora
```

### 3. Testar Exportação Bling

```bash
# Finalize um pedido
# Acesse /admin/orders
# Clique "Exportar Bling"
# Baixe o JSON
# Verifique se contém todos os dados
```

---

## 🔧 Troubleshooting

### Frete não calcula

**Problema**: Botão não responde ou erro
**Solução**:
1. Verifique o CEP (8 dígitos)
2. Verifique console do navegador
3. Se não houver token, usará valores mockados

### JSON Bling incompleto

**Problema**: Faltam dados no JSON
**Solução**:
1. Certifique-se que cliente preencheu todos os campos
2. Verifique se o CPF foi informado
3. Confirme que o frete foi calculado

### Produto sem alerta de transportadora

**Problema**: Produto grande não mostra aviso
**Solução**:
1. Verifique as dimensões em `data/products.ts`
2. Confirme que a função `requiresFreightShipping()` está importada
3. Teste com: soma > 200cm ou lado > 100cm

---

## 📚 Referências

- **Melhor Envio API**: https://docs.melhorenvio.com.br/
- **Bling API**: https://developer.bling.com.br/
- **Limites Correios**: https://www.correios.com.br/enviar/encomendas/limites

---

## 💡 Próximas Melhorias

1. **Automação Bling**
   - Envio automático via API
   - Webhook para status

2. **Rastreamento**
   - Integração com Melhor Envio
   - Página de tracking

3. **Notificações**
   - E-mail de confirmação
   - SMS de envio

4. **Dashboard Admin**
   - Métricas de vendas
   - Relatórios de frete

---

**🏡 Desenvolvido para Habitti - Sistema completo de Dropshipping**
