# 🍨 Mister Açaí - MVP Cardápio Digital

## O que está incluso neste MVP

Este é um **MVP (Produto Mínimo Viável)** focado em entregar valor imediato ao cliente e à experiência do usuário final.

### ✅ Funcionalidades Entregues

1. **Navegação por Categorias**
   - Home com "Todos os Produtos"
   - Taças de Açaí, Tapiocas & Omeletes, Bebidas Quentes, Sobremesas
   - Menu horizontal scrollable otimizado para mobile

2. **Busca Geral**
   - Campo de busca no header fixo
   - Busca por nome ou descrição do produto
   - Resultados em tempo real

3. **Cards de Produto Modernos**
   - Imagens (com placeholder para produtos sem foto)
   - Selos "Mais Vendido" e "Novo"
   - Descrição completa
   - **Alergênicos visíveis** em cada produto
   - Preços por tamanho

4. **Carrinho de Compras**
   - Botão "Comprar" em cada produto
   - Modal para escolher tamanho e quantidade
   - Carrinho persistente (salvo no navegador via localStorage)
   - Drawer do carrinho com resumo completo
   - Aumentar/diminuir quantidade ou remover itens
   - Badge de contagem no header

5. **Botão Estático "Enviar Pedido ao Balcão"**
   - MVP: simula o envio do pedido ao tablet do balcão
   - Mostra toast de confirmação e limpa o carrinho
   - No futuro, integrará com o sistema de pedidos em tempo real

6. **UX Mobile-First**
   - Header fixo elegante (sem botão de início atrapalhando)
   - 100% responsivo
   - Touch-friendly
   - Scroll suave
   - Modais com animação
   - Toast de confirmação

7. **Footer Limpo**
   - Sem "desenvolvido por..." com visual de propaganda

---

## 🚀 Como usar

### 1. Testar localmente

Abra o arquivo `index.html` diretamente no navegador ou use uma extensão como **Live Server** no VS Code.

```bash
# Com Python (opcional)
python -m http.server 8000
# Acesse http://localhost:8000
```

### 2. Colocar a Logo Oficial e Favicon

#### Favicon
1. Exporte a logo oficial em formato **PNG** (tamanho recomendado: 64x64 ou 128x128)
2. Salve como `favicon.png` na **raiz do projeto** (mesma pasta do `index.html`)
3. O HTML já está configurado para carregar:
   ```html
   <link rel="icon" type="image/png" href="favicon.png">
   ```

#### Logo no Header
No `index.html`, localize o trecho:
```html
<a href="index.html" class="logo" ...>
  <span class="logo-icon">🍨</span>
  <span>Mister Açaí</span>
</a>
```

**Substitua por uma imagem:**
```html
<a href="index.html" class="logo" onclick="App.setCategory('todos'); return false;">
  <img src="logo.png" alt="Mister Açaí" class="logo-img">
</a>
```

Salve a imagem da logo como `logo.png` na raiz do projeto. A classe `logo-img` já está estilizada no CSS.

### 3. Personalizar Cores
Edite as variáveis CSS no arquivo `css/style.css`:
```css
:root {
  --primary: #6B21A8;      /* Roxo açaí */
  --accent: #F59E0B;       /* Laranja botão finalizar */
}
```

### 4. Hospedar

Faça upload dos arquivos para qualquer hospedagem estática:
- Netlify (grátis)
- Vercel (grátis)
- GitHub Pages (grátis)
- Servidor próprio

---

## 📁 Estrutura do Projeto

```
mister-acai-mvp/
├── index.html          # Página principal
├── favicon.png         # ← Coloque aqui (opcional)
├── logo.png            # ← Coloque aqui (opcional)
├── css/
│   └── style.css       # Estilos mobile-first
├── js/
│   ├── products.js     # Dados de todos os produtos
│   └── app.js          # Lógica do carrinho, busca, modais
└── README.md
```

---

## 🎯 Próximos Passos (pós-MVP)

| Feature | Complexidade | Impacto |
|---------|-------------|---------|
| Sistema de adicionais (sobremesa +R$10) | Média | Alto |
| Tablet de pedidos no balcão (realtime) | Alta | Muito Alto |
| Pagamento online (Pix, cartão) | Alta | Muito Alto |
| Painel admin para editar produtos | Média | Alto |
| Fotos reais de todos os produtos | Baixa | Alto |
| Sistema de avaliações | Baixa | Médio |

---

## 💡 Por que este MVP funciona

- **Remove fricção**: botão fixo de "início" removido, busca adicionada
- **Cria desejo**: botão "Comprar" em cada produto com modal interativo
- **Facilita ação**: carrinho persistente + botão estático de envio ao balcão
- **Gera valor**: alergênicos visíveis, selos de destaque, design profissional
- **É leve**: ~50KB total, carrega instantaneamente
