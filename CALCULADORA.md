# 🧮 Calculadora de Precificação para Dropshipping

Ferramenta administrativa para análise de custos e margem de lucro de produtos.

## 📍 Acesso

**URL**: `/admin/calculadora`

Acesse: http://localhost:3000/admin/calculadora

## 🎯 Funcionalidades

### 1. Inputs (Coluna Esquerda)

#### 💰 Custo do Fornecedor
- Valor que você paga ao fornecedor/atacado
- Inclui custo do produto + frete interno

**Exemplo**: R$ 150,00

#### 🎯 Preço de Venda
- Valor que você cobra do cliente final
- Este é o preço na loja

**Exemplo**: R$ 299,00

#### 📢 CPA - Custo por Aquisição
- Quanto você gasta em marketing para vender 1 unidade
- Incluir: Facebook Ads, TikTok Ads, Google Ads
- Calcular: Gasto total em ads ÷ Número de vendas

**Exemplo**: R$ 45,00

#### 💳 Taxa do Gateway
- Percentual cobrado pelo meio de pagamento
- **Mercado Pago**: ~3.99%
- **Stripe**: ~4.99%
- **PagSeguro**: ~4.99%

**Exemplo**: 3.99%

#### 🧾 Impostos
- Tributação sobre o faturamento
- **Simples Nacional**: ~6% a 8%
- **MEI**: ~0% (até certo limite)
- **Lucro Presumido**: ~11% a 16%

**Exemplo**: 6%

---

### 2. Dashboard (Coluna Direita)

#### 🎯 Lucro Líquido (Destaque Principal)

**Cálculo**:
```
Lucro Líquido = Preço Venda - (Fornecedor + CPA + Gateway + Impostos)
```

**Cores**:
- 🟢 **Verde**: Lucro positivo (produto viável)
- 🔴 **Vermelho**: Prejuízo (revisar precificação)

**Exemplo**:
- Venda: R$ 299,00
- Custos: R$ 226,84
- **Lucro**: R$ 72,16 ✓

---

#### 📊 Margem de Lucro

**Cálculo**:
```
Margem = (Lucro Líquido ÷ Preço Venda) × 100
```

**Interpretação**:
- **> 30%**: 🟢 Ótima margem
- **20-30%**: 🟡 Boa margem
- **10-20%**: 🟠 Aceitável
- **< 10%**: 🔴 Baixa margem

**Exemplo**: 24,13% (Boa)

---

#### 📈 Distribuição de Custos (Gráfico)

Visualização gráfica mostrando:
- 🔵 **Fornecedor**: Custo do produto
- 🟣 **Marketing**: CPA
- 🟠 **Gateway**: Taxa de pagamento
- 🔴 **Impostos**: Tributação
- 🟢 **Lucro**: Margem líquida

Cada barra mostra:
- Valor em R$
- Percentual sobre o preço de venda

---

#### 💼 Resumo Financeiro

Tabela completa com:
- Receita Bruta
- Custos Totais
- Detalhamento de taxas
- Lucro Líquido final

---

#### 💡 Recomendações Inteligentes

Sistema automático que alerta quando:
- Margem de lucro está baixa (< 20%)
- CPA está muito alto (> lucro líquido)
- Produto está viável (margem > 30%)

**Exemplo**:
```
✓ Excelente margem de lucro! Produto muito viável.
• Margem ideal para dropshipping: 25-40%
• Mantenha o CPA abaixo de 30% do preço de venda
```

---

## 📐 Fórmulas Utilizadas

### 1. Custo do Gateway
```
Custo Gateway = Preço Venda × (Taxa Gateway ÷ 100)
```

### 2. Custo de Impostos
```
Custo Impostos = Preço Venda × (Taxa Imposto ÷ 100)
```

### 3. Custo Total
```
Custo Total = Fornecedor + CPA + Gateway + Impostos
```

### 4. Lucro Líquido
```
Lucro = Preço Venda - Custo Total
```

### 5. Margem de Lucro
```
Margem = (Lucro ÷ Preço Venda) × 100
```

---

## 💡 Casos de Uso

### Caso 1: Produto Lucrativo

**Inputs**:
- Fornecedor: R$ 150,00
- Venda: R$ 299,00
- CPA: R$ 45,00
- Gateway: 3.99%
- Imposto: 6%

**Resultado**:
- Gateway: R$ 11,93
- Impostos: R$ 17,94
- Custo Total: R$ 224,87
- **Lucro**: R$ 74,13 (24,8%) ✓ Viável!

---

### Caso 2: Produto com Prejuízo

**Inputs**:
- Fornecedor: R$ 200,00
- Venda: R$ 250,00
- CPA: R$ 80,00
- Gateway: 4.99%
- Imposto: 8%

**Resultado**:
- Gateway: R$ 12,48
- Impostos: R$ 20,00
- Custo Total: R$ 312,48
- **Lucro**: -R$ 62,48 (PREJUÍZO) ✗

**Ação**: Aumentar preço ou reduzir CPA

---

### Caso 3: CPA Alto

**Inputs**:
- Fornecedor: R$ 100,00
- Venda: R$ 199,00
- CPA: R$ 90,00 ⚠️
- Gateway: 3.99%
- Imposto: 6%

**Resultado**:
- Lucro: R$ 1,07 (0,54%) ⚠️

**Ação**: Otimizar campanhas! CPA deve ser < R$ 60

---

## 🎯 Boas Práticas de Precificação

### 1. Margem Ideal

| Categoria | Margem Mínima | Margem Ideal |
|-----------|---------------|--------------|
| Produtos de Baixo Ticket | 25% | 35-45% |
| Produtos de Médio Ticket | 20% | 25-35% |
| Produtos de Alto Ticket | 15% | 20-30% |

### 2. CPA Aceitável

```
CPA Máximo = Preço Venda × 0.30 (30%)
```

Se vende por R$ 300:
- CPA Máximo: R$ 90,00
- CPA Ideal: R$ 60,00 (20%)

### 3. Breakeven (Ponto de Equilíbrio)

```
Breakeven = Fornecedor + CPA + Gateway + Impostos
```

**Preço mínimo para não ter prejuízo**

---

## 🚀 Dicas para Aumentar a Margem

### 1. Reduzir Custo de Aquisição
- ✅ Melhorar criativos dos anúncios
- ✅ Segmentar público-alvo melhor
- ✅ Testar diferentes canais (FB, TikTok, Google)
- ✅ Aumentar taxa de conversão do site

### 2. Negociar com Fornecedor
- ✅ Comprar em maior volume
- ✅ Procurar fornecedores alternativos
- ✅ Negociar frete

### 3. Otimizar Taxa de Conversão
- ✅ Melhorar fotos do produto
- ✅ Adicionar reviews/avaliações
- ✅ Criar senso de urgência
- ✅ Oferecer garantia

### 4. Aumentar Ticket Médio
- ✅ Criar combos/kits
- ✅ Upsell no checkout
- ✅ Cross-sell de produtos relacionados

---

## 📊 Exemplos de Produtos Viáveis

### 1. Kit Potes Herméticos
- **Fornecedor**: R$ 120,00
- **Venda**: R$ 249,00
- **CPA**: R$ 50,00
- **Margem**: 26,9% ✓

### 2. Luminária Nórdica
- **Fornecedor**: R$ 180,00
- **Venda**: R$ 349,00
- **CPA**: R$ 60,00
- **Margem**: 24,4% ✓

### 3. Difusor de Aromas
- **Fornecedor**: R$ 90,00
- **Venda**: R$ 219,00
- **CPA**: R$ 45,00
- **Margem**: 30,1% ✓

---

## 🛠️ Funcionalidades Técnicas

### Cálculos em Tempo Real
- ⚡ **Reatividade**: Cálculos instantâneos ao digitar
- 📊 **Gráficos Dinâmicos**: Atualização automática das barras
- 🎨 **Feedback Visual**: Cores verde/vermelho para lucro/prejuízo

### Botão Resetar
- Volta aos valores padrão de exemplo
- Útil para começar nova análise

### Design Responsivo
- 📱 Mobile-friendly
- 💻 Layout de 2 colunas no desktop
- 📊 Gráficos adaptativos

---

## 🎓 Glossário

**CPA** - Custo por Aquisição (Cost Per Acquisition)
- Quanto você gasta para adquirir 1 cliente

**Gateway** - Meio de pagamento (Mercado Pago, Stripe, etc.)
- Taxa cobrada por processar pagamentos

**Margem de Lucro** - Percentual de lucro sobre o preço
- Indica a lucratividade do produto

**Simples Nacional** - Regime tributário simplificado
- Unifica vários impostos em uma alíquota

**Breakeven** - Ponto de equilíbrio
- Preço mínimo para não ter prejuízo

---

## 📞 Quando Usar

✅ **Antes de lançar um produto novo**
✅ **Ao revisar preços**
✅ **Quando as campanhas não convertem**
✅ **Para comparar produtos diferentes**
✅ **Ao negociar com fornecedores**

---

**💡 Dica Final**: Sempre teste diferentes cenários! Mude o CPA, preço de venda e custos para encontrar o ponto ótimo de lucratividade.

---

**Desenvolvido para Habitti - Loja de Casa e Decoração** 🏡
