// Mister Açaí - MVP App
const App = {
  cart: [],
  currentCategory: 'todos',
  searchQuery: '',

  init() {
    this.loadCart();
    this.renderCategories();
    this.renderProducts();
    this.setupEventListeners();
    this.updateCartUI();
  },

  loadCart() {
    const saved = localStorage.getItem('misterAcaiCart');
    this.cart = saved ? JSON.parse(saved) : [];
  },

  saveCart() {
    localStorage.setItem('misterAcaiCart', JSON.stringify(this.cart));
    this.updateCartUI();
  },

  renderCategories() {
    const nav = document.getElementById('category-nav');
    nav.innerHTML = categories.map(cat => `
      <button 
        class="category-btn ${this.currentCategory === cat.id ? 'active' : ''}" 
        data-category="${cat.id}"
        onclick="App.setCategory('${cat.id}')"
      >
        <span class="cat-icon">${cat.icon}</span>
        <span class="cat-label">${cat.label}</span>
      </button>
    `).join('');
  },

  setCategory(id) {
    this.currentCategory = id;
    this.renderCategories();
    this.renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  renderProducts() {
    const grid = document.getElementById('products-grid');
    const title = document.getElementById('section-title');

    let filtered = products;

    if (this.currentCategory !== 'todos') {
      filtered = filtered.filter(p => p.category === this.currentCategory);
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    const catLabel = categories.find(c => c.id === this.currentCategory)?.label || 'Todos os Produtos';
    title.textContent = this.searchQuery.trim() 
      ? `🔍 Resultados para "${this.searchQuery}"` 
      : catLabel;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">😕</div>
          <p>Nenhum produto encontrado.</p>
          <button class="btn-secondary" onclick="App.clearSearch()">Ver todos</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => this.createProductCard(p)).join('');
  },

  createProductCard(product) {
    const minPrice = Math.min(...product.sizes.map(s => s.price));
    const maxPrice = Math.max(...product.sizes.map(s => s.price));
    const priceDisplay = minPrice === maxPrice 
      ? `R$ ${minPrice.toFixed(2).replace('.', ',')}` 
      : `R$ ${minPrice.toFixed(2).replace('.', ',')} - R$ ${maxPrice.toFixed(2).replace('.', ',')}`;

    const imageHtml = product.image 
      ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
      : `<div class="no-image"><span>🍽️</span><small>Sem imagem</small></div>`;

    const badgeHtml = product.badge 
      ? `<div class="badge badge-${product.badge}">${product.badgeLabel}</div>` 
      : '';

    const allergensHtml = product.allergens.length > 0 
      ? `<div class="allergens" title="Alergênicos: ${product.allergens.join(', ')}">
           <span class="allergen-icon">⚠️</span>
           <span class="allergen-text">${product.allergens.slice(0, 2).join(', ')}${product.allergens.length > 2 ? '...' : ''}</span>
         </div>` 
      : '';

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-image">
          ${imageHtml}
          ${badgeHtml}
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          ${allergensHtml}
          <div class="product-footer">
            <span class="product-price">${priceDisplay}</span>
            <button class="btn-buy" onclick="App.openProductModal('${product.id}')">
              <span>🛒</span> Comprar
            </button>
          </div>
        </div>
      </article>
    `;
  },

  openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('product-modal');
    const content = document.getElementById('modal-content');

    const imageHtml = product.image 
      ? `<img src="${product.image}" alt="${product.name}" class="modal-img">`
      : `<div class="modal-no-image"><span>🍽️</span><p>Sem imagem</p></div>`;

    const sizesHtml = product.sizes.map((size, idx) => `
      <label class="size-option">
        <input type="radio" name="size" value="${idx}" ${idx === 0 ? 'checked' : ''}>
        <span class="size-label">${size.label}</span>
        <span class="size-price">R$ ${size.price.toFixed(2).replace('.', ',')}</span>
      </label>
    `).join('');

    const allergensHtml = product.allergens.length > 0
      ? `<div class="modal-allergens">
           <strong>⚠️ Alergênicos:</strong> ${product.allergens.join(', ')}
         </div>`
      : '';

    content.innerHTML = `
      <div class="modal-product">
        ${imageHtml}
        <div class="modal-details">
          <h2>${product.name}</h2>
          <p class="modal-desc">${product.description}</p>
          ${allergensHtml}
          <div class="size-selector">
            <h4>Escolha o tamanho:</h4>
            ${sizesHtml}
          </div>
          <div class="modal-actions">
            <div class="qty-selector">
              <button onclick="App.changeQty(-1)">−</button>
              <span id="modal-qty">1</span>
              <button onclick="App.changeQty(1)">+</button>
            </div>
            <button class="btn-add-cart" onclick="App.addToCart('${product.id}')">
              Adicionar ao Carrinho
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  changeQty(delta) {
    const qtyEl = document.getElementById('modal-qty');
    let qty = parseInt(qtyEl.textContent) + delta;
    if (qty < 1) qty = 1;
    if (qty > 20) qty = 20;
    qtyEl.textContent = qty;
  },

  addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const sizeIdx = document.querySelector('input[name="size"]:checked')?.value || 0;
    const size = product.sizes[sizeIdx];
    const qty = parseInt(document.getElementById('modal-qty').textContent);

    const existing = this.cart.find(item => 
      item.id === productId && item.sizeLabel === size.label
    );

    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        id: productId,
        name: product.name,
        sizeLabel: size.label,
        price: size.price,
        qty: qty,
        image: product.image
      });
    }

    this.saveCart();
    this.closeModal();
    this.showToast(`${qty}x ${product.name} (${size.label}) adicionado!`);
  },

  removeFromCart(index) {
    this.cart.splice(index, 1);
    this.saveCart();
    this.renderCartItems();
  },

  updateCartItemQty(index, delta) {
    this.cart[index].qty += delta;
    if (this.cart[index].qty < 1) {
      this.cart.splice(index, 1);
    }
    this.saveCart();
    this.renderCartItems();
  },

  openCart() {
    const modal = document.getElementById('cart-modal');
    this.renderCartItems();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  renderCartItems() {
    const list = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const countEl = document.getElementById('cart-count');

    const total = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const count = this.cart.reduce((sum, item) => sum + item.qty, 0);

    totalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    countEl.textContent = count;

    if (this.cart.length === 0) {
      list.innerHTML = `
        <div class="cart-empty">
          <span>🛒</span>
          <p>Seu carrinho está vazio</p>
          <button class="btn-secondary" onclick="App.closeModal()">Continuar comprando</button>
        </div>
      `;
      return;
    }

    list.innerHTML = this.cart.map((item, idx) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${item.sizeLabel}</span>
          <span class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')} un</span>
        </div>
        <div class="cart-item-actions">
          <div class="qty-selector small">
            <button onclick="App.updateCartItemQty(${idx}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="App.updateCartItemQty(${idx}, 1)">+</button>
          </div>
          <button class="btn-remove" onclick="App.removeFromCart(${idx})">🗑️</button>
        </div>
      </div>
    `).join('');
  },

  updateCartUI() {
    const count = this.cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-badge');
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  },

  closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  },

  showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  },

  handleSearch(e) {
    this.searchQuery = e.target.value;
    this.renderProducts();
  },

  clearSearch() {
    this.searchQuery = '';
    document.getElementById('search-input').value = '';
    this.renderProducts();
  },

  // MVP: Botão estático - simula envio ao balcão/tablet
  finalizeOrder() {
    if (this.cart.length === 0) return;

    const total = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const count = this.cart.reduce((sum, item) => sum + item.qty, 0);

    // Simulação: mostra toast de confirmação e limpa carrinho
    this.showToast(`📋 Pedido de ${count} item(s) enviado ao balcão! Total: R$ ${total.toFixed(2).replace('.', ',')}`);

    // Limpa carrinho após "envio"
    this.cart = [];
    this.saveCart();

    // Fecha modal do carrinho após 1.5s
    setTimeout(() => {
      this.closeModal();
    }, 1500);
  },

  setupEventListeners() {
    document.getElementById('search-input').addEventListener('input', (e) => this.handleSearch(e));
    document.getElementById('cart-btn').addEventListener('click', () => this.openCart());
    document.getElementById('close-cart').addEventListener('click', () => this.closeModal());
    document.getElementById('close-product').addEventListener('click', () => this.closeModal());
    document.getElementById('finalize-btn').addEventListener('click', () => this.finalizeOrder());

    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeModal();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeModal();
    });
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
