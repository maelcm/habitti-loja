# Habitti - Loja Virtual de Casa e Decoração

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

Loja virtual moderna e elegante especializada em produtos de casa e decoração, construída com as melhores tecnologias do mercado.

## 🎨 Design

- **Estilo**: Minimalista e sofisticado
- **Paleta de Cores**: 
  - Base: Branco/Cinza
  - Destaque: Terracota (#E07A5F)
  - Alternativo: Verde Sálvia
- **Abordagem**: Mobile-First
- **UI/UX**: Interface limpa com foco na experiência do usuário

## 🚀 Tecnologias

- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Componentes UI**: Shadcn/UI + Radix UI
- **Gerenciamento de Estado**: Zustand (carrinho de compras)
- **Ícones**: Lucide React
- **Imagens**: Next Image + Unsplash (placeholders)

## 📦 Funcionalidades

### Implementadas

✅ **Homepage**
- Hero section com imagem de fundo e CTA
- Grid de produtos mais vendidos
- Seção de benefícios (compra segura, envio rápido, etc.)

✅ **Header**
- Logo estilizado com CSS
- Ícone de carrinho com badge de quantidade
- Top bar promocional (frete grátis)

✅ **Página de Produto**
- Layout responsivo com imagem em destaque
- Informações detalhadas (preço, parcelamento, descrição)
- Accordion com características e políticas
- Botão sticky no mobile

✅ **Carrinho de Compras (Drawer)**
- Slide-over da direita
- Lista de produtos com controle de quantidade
- Barra de progresso para frete grátis
- Persistência no LocalStorage
- Cálculo de total em tempo real

✅ **Sistema de Design**
- Componentes reutilizáveis
- Utilitários para formatação (preço, parcelamento)
- Animações suaves

✅ **Analytics e LGPD**
- Facebook Pixel + TikTok Pixel
- Sistema de consentimento de cookies (LGPD)
- Rastreamento automático de eventos
- Banner de cookies elegante

✅ **Painel Administrativo**
- Calculadora de precificação para dropshipping
- Análise de margem de lucro em tempo real
- Distribuição visual de custos
- Recomendações inteligentes

✅ **Sistema de Dropshipping (Drop de Casa)**
- Produtos com dimensões e peso para cálculo preciso
- Integração Melhor Envio (CEP origem: Mirassol/SP)
- Checkout completo com seleção de frete
- Gestão de pedidos com exportação Bling ERP
- Alertas automáticos de limite de envio

## 📁 Estrutura do Projeto

```
LOJA DROP/
├── app/
│   ├── admin/
│   │   ├── calculadora/
│   │   │   └── page.tsx       # Calculadora de precificação
│   │   ├── layout.tsx         # Layout admin
│   │   └── page.tsx           # Dashboard admin
│   ├── product/[slug]/
│   │   └── page.tsx           # Página dinâmica de produto
│   ├── globals.css            # Estilos globais
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Homepage
├── components/
│   ├── analytics/             # Sistema de Analytics
│   │   ├── AnalyticsWrapper.tsx
│   │   ├── FacebookPixel.tsx
│   │   ├── TikTokPixel.tsx
│   │   ├── PixelEvents.tsx
│   │   └── CookieBanner.tsx
│   ├── ui/                    # Componentes base (Shadcn)
│   │   ├── button.tsx
│   │   ├── badge.tsx
│   │   ├── accordion.tsx
│   │   └── dialog.tsx
│   ├── benefits-section.tsx   # Seção de benefícios
│   ├── cart-drawer.tsx        # Drawer do carrinho
│   ├── header.tsx             # Header global
│   ├── hero-section.tsx       # Hero da homepage
│   ├── product-card.tsx       # Card de produto
│   └── product-details.tsx    # Detalhes do produto
├── data/
│   └── products.ts            # Dados dos produtos
├── lib/
│   ├── analytics.ts           # Funções de tracking
│   ├── shipping.ts            # Integração Melhor Envio
│   ├── bling.ts               # Exportação Bling ERP
│   └── utils.ts               # Utilitários (cn, formatPrice, etc.)
├── store/
│   ├── cart.ts                # Store Zustand do carrinho
│   └── orders.ts              # Store de pedidos
└── (arquivos de configuração)
```

## 🛍️ Produtos

O catálogo inicial conta com 6 produtos do nicho de Casa e Decoração:

1. Kit Potes Herméticos de Vidro
2. Luminária Nórdica Minimalista
3. Jogo de Tapetes para Banheiro Premium
4. Kit Organizador de Gavetas Modular
5. Trio de Quadros Decorativos Abstratos
6. Difusor de Aromas Ultrassônico

Todos os produtos incluem:
- Imagens de alta qualidade (Unsplash)
- Descrições detalhadas
- Preços originais e com desconto
- Lista de características
- Sistema de categorias

## 🎯 Recursos do Carrinho

- Adicionar/remover produtos
- Controle de quantidade (+/-)
- Cálculo automático do total
- Barra de progresso para frete grátis (limite: R$ 149)
- Persistência dos dados (LocalStorage)
- Badge com quantidade no header
- Animações de entrada/saída

## 🚀 Como Executar

1. **Instalar dependências**:
```bash
npm install
```

2. **Executar em desenvolvimento**:
```bash
npm run dev
```

3. **Acessar**: http://localhost:3000

4. **Build para produção**:
```bash
npm run build
npm start
```

## 📱 Responsividade

O projeto foi desenvolvido com abordagem Mobile-First:

- **Mobile** (< 768px): Layout de coluna única, menu simplificado, botão sticky
- **Tablet** (768px - 1024px): Grid de 2 colunas para produtos
- **Desktop** (> 1024px): Grid de 4 colunas, navegação expandida

## 🎨 Personalização

### Cores

Edite o arquivo `tailwind.config.ts` para alterar a paleta de cores:

```typescript
terracota: {
  DEFAULT: '#E07A5F',
  light: '#E89685',
  dark: '#C25F49',
}
```

### Produtos

Adicione ou edite produtos no arquivo `data/products.ts`:

```typescript
{
  id: '7',
  slug: 'novo-produto',
  name: 'Nome do Produto',
  description: 'Descrição...',
  price: 99.90,
  originalPrice: 149.90,
  image: 'url-da-imagem',
  category: 'Categoria',
  features: ['Feature 1', 'Feature 2']
}
```

## 🛠️ Ferramentas Administrativas

### 🧮 Calculadora de Precificação

**URL**: `/admin/calculadora`

Ferramenta completa para análise de viabilidade de produtos:
- **Inputs**: Custo fornecedor, preço venda, CPA, taxas
- **Outputs**: Lucro líquido, margem, distribuição de custos
- **Gráficos**: Visualização em barras dos custos
- **Recomendações**: Alertas inteligentes sobre viabilidade

**Como usar**:
1. Acesse `/admin/calculadora`
2. Insira os dados do produto
3. Veja análise em tempo real
4. Use para validar produtos antes de adicionar à loja

Documentação completa: `CALCULADORA.md`

### 📊 Analytics

**Configuração**: `ANALYTICS.md`

Sistema completo de rastreamento:
- Facebook Pixel e TikTok Pixel
- Eventos: PageView, ViewContent, AddToCart, InitiateCheckout
- Conformidade LGPD com banner de cookies
- Configurável via variáveis de ambiente

### 📦 Sistema de Dropshipping

**Configuração**: `DROPSHIPPING.md`

**Fornecedor**: Drop de Casa (Mirassol/SP - CEP 15135-098)

Funcionalidades:
- **Produtos**: Todos com dimensões físicas (peso, comprimento, altura, largura)
- **Frete**: Integração com Melhor Envio (PAC, SEDEX, Jadlog)
- **Checkout**: Cálculo automático de frete baseado no CEP
- **Pedidos**: Sistema completo de gestão
- **Bling ERP**: Exportação JSON para importação manual/API
- **Alertas**: Avisos automáticos quando produto excede limites dos Correios

**URLs**:
- Checkout: `/checkout`
- Pedidos Admin: `/admin/orders`

## 🔧 Próximos Passos (Sugestões)

- [ ] Integração com API de pagamento (Mercado Pago já instalado)
- [ ] Dashboard de vendas (métricas e relatórios)
- [ ] Sistema de busca e filtros
- [ ] Página de listagem completa de produtos
- [ ] Sistema de avaliações
- [ ] Wishlist (lista de desejos)
- [ ] Login e área do cliente
- [ ] Integração com gateway de frete
- [ ] Newsletter
- [ ] Blog de decoração
- [ ] Google Analytics 4

## 📄 Licença

Projeto desenvolvido para fins educacionais e demonstração.

---

**Desenvolvido com ❤️ usando Next.js e Tailwind CSS**
