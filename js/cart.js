/**
 * VELO COMMUTER - CART & MULTI-PAYMENT CHECKOUT ENGINE
 * Slide-over drawer, LocalStorage persistence, custom bike itemization,
 * Multi-Payment Modes (Online Card, Cash on Delivery COD, 0% EMI Installments, UPI/Bank Wire),
 * and Store Owner Admin Order Synchronization.
 */

function formatINR(amount) {
  const num = Math.round(Number(amount) || 0);
  return '₹' + num.toLocaleString('en-IN');
}

const CART_PROMO_CODES = {
  'COMMUTE10': { discountPercent: 10, description: '10% Off Entire Commute Order' },
  'VELO2000': { discountAmount: 2000, minSpend: 30000, description: '₹2,000 Off Handbuilt Builds over ₹30,000' },
  'FREESHIP': { freeShipping: true, description: 'Free Insured Courier Shipping' }
};

class CartManager {
  constructor() {
    this.storageKey = 'velo_commuter_cart_items_in';
    this.promoStorageKey = 'velo_commuter_promo_applied_in';

    this.items = this.loadCart();
    this.appliedPromo = this.loadPromo();

    this.drawer = document.getElementById('cart-drawer');
    this.backdrop = document.getElementById('cart-backdrop');
    this.itemsContainer = document.getElementById('cart-items-list');
    this.cartCountBadges = document.querySelectorAll('.cart-count-badge');

    this.subtotalEl = document.getElementById('cart-subtotal-val');
    this.discountRow = document.getElementById('cart-discount-row');
    this.discountEl = document.getElementById('cart-discount-val');
    this.shippingEl = document.getElementById('cart-shipping-val');
    this.totalEl = document.getElementById('cart-total-val');
    this.shippingProgress = document.getElementById('shipping-progress-bar');
    this.shippingProgressText = document.getElementById('shipping-progress-text');

    this.promoInput = document.getElementById('promo-code-input');
    this.promoApplyBtn = document.getElementById('btn-apply-promo');
    this.promoFeedback = document.getElementById('promo-feedback-msg');

    this.checkoutModal = document.getElementById('checkout-modal');
    this.checkoutForm = document.getElementById('checkout-form');

    // Selected payment mode: 'online', 'cod', 'emi', 'upi'
    this.selectedPaymode = 'online';
    this.selectedEmiMonths = 6;

    this.init();
  }

  init() {
    this.renderCart();
    this.attachEventListeners();
    this.setupPaymentModeTabs();
  }

  loadCart() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not load cart from storage', e);
    }
    // Default starting starter item (INR)
    return [
      {
        id: 'acc-pannier',
        name: 'AeroShield 20L Rolltop Commuter Pannier',
        price: 6999,
        quantity: 1,
        image: 'images/acc-pannier.jpg',
        category: 'bags'
      }
    ];
  }

  saveCart() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (e) {
      console.warn('Could not save cart to storage', e);
    }
  }

  loadPromo() {
    try {
      const data = localStorage.getItem(this.promoStorageKey);
      return data ? JSON.parse(data) : { code: 'COMMUTE10', discountPercent: 10, description: '10% Off Entire Commute Order' };
    } catch (e) {
      return null;
    }
  }

  savePromo(promo) {
    try {
      if (promo) {
        localStorage.setItem(this.promoStorageKey, JSON.stringify(promo));
      } else {
        localStorage.removeItem(this.promoStorageKey);
      }
    } catch (e) {}
  }

  addItem(item) {
    const existingIndex = this.items.findIndex(i => i.id === item.id);
    if (existingIndex > -1) {
      this.items[existingIndex].quantity += (item.quantity || 1);
    } else {
      this.items.push({
        id: item.id || 'item-' + Date.now(),
        name: item.name || 'Commuter Gear',
        price: Number(item.price) || 0,
        quantity: item.quantity || 1,
        image: item.image || 'images/bike-urban.jpg',
        category: item.category || 'general',
        customConfig: item.customConfig || null
      });
    }

    this.saveCart();
    this.renderCart();

    if (window.showToast) {
      window.showToast(`Added "${item.name}" to cart!`, 'success');
    }
    this.openDrawer();
  }

  removeItem(itemId) {
    const removedItem = this.items.find(i => i.id === itemId);
    this.items = this.items.filter(i => i.id !== itemId);
    this.saveCart();
    this.renderCart();

    if (window.showToast && removedItem) {
      window.showToast(`Removed "${removedItem.name}"`, 'info');
    }
  }

  updateQuantity(itemId, delta) {
    const item = this.items.find(i => i.id === itemId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      this.removeItem(itemId);
      return;
    }

    this.saveCart();
    this.renderCart();
  }

  clearCart() {
    this.items = [];
    this.saveCart();
    this.renderCart();
  }

  calculateTotals() {
    const subtotal = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Free Shipping threshold ₹5,000
    let shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 299;

    let discount = 0;
    if (this.appliedPromo && subtotal > 0) {
      if (this.appliedPromo.discountPercent) {
        discount = subtotal * (this.appliedPromo.discountPercent / 100);
      } else if (this.appliedPromo.discountAmount) {
        discount = Math.min(this.appliedPromo.discountAmount, subtotal);
      } else if (this.appliedPromo.freeShipping) {
        shipping = 0;
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);

    return {
      subtotal,
      discount,
      shipping,
      total,
      freeShippingThreshold: 5000,
      freeShippingRemaining: Math.max(0, 5000 - subtotal)
    };
  }

  renderCart() {
    const totals = this.calculateTotals();
    const count = this.items.reduce((s, i) => s + i.quantity, 0);

    // Update count badges
    this.cartCountBadges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });

    // Update Shipping Progress
    if (this.shippingProgress && this.shippingProgressText) {
      if (totals.subtotal >= 5000) {
        this.shippingProgress.style.width = '100%';
        this.shippingProgressText.innerHTML = '<i class="ri-checkbox-circle-fill text-accent"></i> <strong>You qualify for FREE Insured Express Shipping!</strong>';
      } else {
        const pct = Math.min(100, Math.round((totals.subtotal / 5000) * 100));
        this.shippingProgress.style.width = `${pct}%`;
        this.shippingProgressText.innerHTML = `Add <strong>${formatINR(totals.freeShippingRemaining)}</strong> more to unlock <strong>FREE Express Shipping</strong>`;
      }
    }

    // Render Items
    if (this.itemsContainer) {
      if (this.items.length === 0) {
        this.itemsContainer.innerHTML = `
          <div class="cart-empty-state">
            <div class="empty-icon"><i class="ri-shopping-bag-line"></i></div>
            <h3>Your Commuter Bag is Empty</h3>
            <p>Customize your handbuilt commuter bicycle or select field-tested waterproof accessories.</p>
            <a href="#storefront-section" class="btn-primary" id="btn-empty-shop"><i class="ri-compass-3-line"></i> Explore Commuter Gear</a>
          </div>
        `;
        const shopBtn = document.getElementById('btn-empty-shop');
        if (shopBtn) shopBtn.addEventListener('click', () => this.closeDrawer());
      } else {
        this.itemsContainer.innerHTML = this.items.map(item => {
          if (item.customConfig) {
            return `
              <div class="cart-item-card custom-bike-card" data-id="${item.id}">
                <div class="cart-item-header">
                  <div>
                    <span class="custom-bike-badge"><i class="ri-sparkling-fill"></i> Handbuilt Studio Build</span>
                    <h4 class="cart-item-title">${item.name}</h4>
                  </div>
                  <button type="button" class="cart-item-remove" data-remove-id="${item.id}" title="Remove custom bike">
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
                <div class="custom-bike-specs-summary">
                  <span><strong>Frame:</strong> ${item.customConfig.frame}</span>
                  <span><strong>Finish:</strong> ${item.customConfig.color}</span>
                  <span><strong>Drivetrain:</strong> ${item.customConfig.drivetrain}</span>
                  <span><strong>Cockpit:</strong> ${item.customConfig.handlebars}</span>
                </div>
                <div class="cart-item-bottom">
                  <div class="cart-item-unit-price">${formatINR(item.price)}</div>
                  <div class="cart-item-total">${formatINR(item.price * item.quantity)}</div>
                </div>
              </div>
            `;
          }

          return `
            <div class="cart-item-card" data-id="${item.id}">
              <div class="cart-item-img-wrap">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='images/bike-urban.jpg'">
              </div>
              <div class="cart-item-content">
                <div class="cart-item-header">
                  <h4 class="cart-item-title">${item.name}</h4>
                  <button type="button" class="cart-item-remove" data-remove-id="${item.id}" title="Remove item">
                    <i class="ri-delete-bin-line"></i>
                  </button>
                </div>
                <div class="cart-item-unit-price">${formatINR(item.price)} each</div>
                <div class="cart-item-bottom">
                  <div class="cart-item-qty">
                    <button class="cart-qty-btn" data-qty-id="${item.id}" data-delta="-1"><i class="ri-subtract-line"></i></button>
                    <span class="cart-qty-val">${item.quantity}</span>
                    <button class="cart-qty-btn" data-qty-id="${item.id}" data-delta="1"><i class="ri-add-line"></i></button>
                  </div>
                  <div class="cart-item-total">${formatINR(item.price * item.quantity)}</div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // Update Totals Summary
    if (this.subtotalEl) this.subtotalEl.textContent = formatINR(totals.subtotal);
    
    if (this.discountRow && this.discountEl) {
      if (totals.discount > 0) {
        this.discountRow.style.display = 'flex';
        this.discountEl.textContent = `-${formatINR(totals.discount)}`;
      } else {
        this.discountRow.style.display = 'none';
      }
    }

    if (this.shippingEl) {
      this.shippingEl.innerHTML = totals.shipping === 0 ? '<span class="text-success">FREE</span>' : formatINR(totals.shipping);
    }

    if (this.totalEl) this.totalEl.textContent = formatINR(totals.total);

    // Update checkout modal summary if currently active
    this.updateCheckoutSummary(totals);
  }

  setupPaymentModeTabs() {
    const paymodeCards = document.querySelectorAll('.payment-mode-tab-card');
    const payDetailsContainers = {
      online: document.getElementById('pay-details-online'),
      cod: document.getElementById('pay-details-cod'),
      emi: document.getElementById('pay-details-emi'),
      upi: document.getElementById('pay-details-upi')
    };

    paymodeCards.forEach(card => {
      card.addEventListener('click', () => {
        const mode = card.getAttribute('data-paymode');
        this.selectedPaymode = mode;

        // Active class on tabs
        paymodeCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        // Toggle corresponding details container
        Object.keys(payDetailsContainers).forEach(k => {
          if (payDetailsContainers[k]) {
            payDetailsContainers[k].style.display = (k === mode) ? 'block' : 'none';
          }
        });

        // Update submit button text based on paymode
        this.updateSubmitButtonLabel();
      });
    });

    // EMI term buttons
    const emiButtons = document.querySelectorAll('.btn-emi-term');
    emiButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        emiButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedEmiMonths = parseInt(btn.getAttribute('data-months') || '6');
        this.updateEmiBreakdown();
        this.updateSubmitButtonLabel();
      });
    });
  }

  updateEmiBreakdown() {
    const totals = this.calculateTotals();
    const monthly = totals.total / this.selectedEmiMonths;
    const emiMonthlyVal = document.getElementById('emi-monthly-val');
    const emiMonthsLabel = document.getElementById('emi-months-label');
    if (emiMonthlyVal) emiMonthlyVal.textContent = `${formatINR(monthly)}/mo`;
    if (emiMonthsLabel) emiMonthsLabel.textContent = `${this.selectedEmiMonths} Months`;
  }

  updateSubmitButtonLabel() {
    const submitBtn = document.getElementById('btn-complete-checkout');
    if (!submitBtn) return;
    const totals = this.calculateTotals();

    if (this.selectedPaymode === 'cod') {
      submitBtn.innerHTML = `<i class="ri-hand-coin-line"></i> Confirm Order (Pay ${formatINR(totals.total)} on Delivery)`;
    } else if (this.selectedPaymode === 'emi') {
      const monthly = totals.total / this.selectedEmiMonths;
      submitBtn.innerHTML = `<i class="ri-percent-line"></i> Start 0% EMI (${formatINR(monthly)}/mo × ${this.selectedEmiMonths} Mos)`;
    } else if (this.selectedPaymode === 'upi') {
      submitBtn.innerHTML = `<i class="ri-qr-code-line"></i> Confirm & Pay via UPI (${formatINR(totals.total)})`;
    } else {
      submitBtn.innerHTML = `<i class="ri-lock-line"></i> Complete Order (${formatINR(totals.total)})`;
    }
  }

  updateCheckoutSummary(totals) {
    const checkoutSummaryEl = document.getElementById('checkout-order-summary');
    if (!checkoutSummaryEl) return;

    checkoutSummaryEl.innerHTML = `
      <div class="checkout-summary-box">
        <div class="summary-line"><span>Items (${this.items.reduce((s, i) => s + i.quantity, 0)})</span><span>${formatINR(totals.subtotal)}</span></div>
        ${totals.discount > 0 ? `<div class="summary-line text-success"><span>Discount (${this.appliedPromo?.code || 'PROMO'})</span><span>-${formatINR(totals.discount)}</span></div>` : ''}
        <div class="summary-line"><span>Express Shipping</span><span>${totals.shipping === 0 ? 'FREE' : formatINR(totals.shipping)}</span></div>
        <div class="summary-divider"></div>
        <div class="summary-total"><span>Total to Pay</span><span>${formatINR(totals.total)}</span></div>
      </div>
    `;

    this.updateEmiBreakdown();
    this.updateSubmitButtonLabel();
  }

  openDrawer() {
    const toggle = document.getElementById('cart-drawer-toggle');
    if (toggle) toggle.checked = true;
    if (this.drawer && this.backdrop) {
      this.drawer.classList.add('open');
      this.backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  closeDrawer() {
    const toggle = document.getElementById('cart-drawer-toggle');
    if (toggle) toggle.checked = false;
    if (this.drawer && this.backdrop) {
      this.drawer.classList.remove('open');
      this.backdrop.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  openCheckoutModal() {
    if (this.items.length === 0) {
      if (window.showToast) window.showToast('Your cart is empty!', 'warning');
      return;
    }

    this.closeDrawer();

    if (!this.checkoutModal) return;
    const totals = this.calculateTotals();
    this.updateCheckoutSummary(totals);

    this.checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeCheckoutModal() {
    if (!this.checkoutModal) return;
    this.checkoutModal.classList.remove('active');
    if (window.location.hash === '#checkout-modal') {
      history.replaceState(null, '', '#storefront-section');
    }
    document.body.style.overflow = '';
  }

  processOrder(formData) {
    const totals = this.calculateTotals();
    const orderNumber = 'VELO-' + Math.floor(100000 + Math.random() * 900000);
    const paymode = this.selectedPaymode || 'online';

    let paymodeLabel = 'Online Card';
    let paymentStatus = 'paid';
    let notes = '';

    if (paymode === 'cod') {
      paymodeLabel = 'Cash on Delivery (Doorstep)';
      paymentStatus = 'pending';
      notes = `Collect exact cash ${formatINR(totals.total)} upon doorstep delivery.`;
    } else if (paymode === 'emi') {
      const monthly = totals.total / this.selectedEmiMonths;
      paymodeLabel = `0% EMI (${this.selectedEmiMonths} Mos @ ${formatINR(monthly)}/mo)`;
      paymentStatus = 'paid';
      notes = `Approved installment plan: ${this.selectedEmiMonths} months @ ${formatINR(monthly)}/mo.`;
    } else if (paymode === 'upi') {
      paymodeLabel = `UPI / Bank Wire (${formData.get('upiVpa') || 'Direct Wire'})`;
      paymentStatus = 'paid';
      notes = 'UPI payment token verified.';
    } else {
      const cardLast4 = (formData.get('cardNumber') || '4242').slice(-4);
      paymodeLabel = `Online Card (•••• ${cardLast4})`;
      paymentStatus = 'paid';
      notes = '256-Bit SSL payment authorized.';
    }

    const orderRecord = {
      id: orderNumber,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      customer: {
        name: formData.get('fullName') || 'Commuter Rider',
        email: formData.get('email') || 'rider@velocommuter.in',
        phone: formData.get('phone') || '+91 98204 51290',
        address: `${formData.get('address') || '14 Marine Drive'}, ${formData.get('city') || 'Mumbai'}, Pincode ${formData.get('postal') || '400021'}`
      },
      items: this.items.map(it => ({
        type: it.customConfig ? 'bike' : 'accessory',
        name: it.name,
        specs: it.customConfig ? `${it.customConfig.frame} • ${it.customConfig.color} • ${it.customConfig.handlebars} • ${it.customConfig.drivetrain}` : '',
        price: it.price * it.quantity
      })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      paymode: paymode,
      paymodeLabel: paymodeLabel,
      paymentStatus: paymentStatus,
      fulfillmentStatus: 'assembly',
      notes: notes
    };

    // Save directly to Store Owner Admin Database
    if (typeof window.registerNewOrderToAdmin === 'function') {
      window.registerNewOrderToAdmin(orderRecord);
    } else {
      try {
        const raw = localStorage.getItem('velo_orders_database_in');
        const currentOrders = raw ? JSON.parse(raw) : [];
        currentOrders.unshift(orderRecord);
        localStorage.setItem('velo_orders_database_in', JSON.stringify(currentOrders));
      } catch (e) {
        console.warn('Error saving to orders db', e);
      }
    }

    // Show celebration screen inside modal
    const modalContent = document.getElementById('checkout-modal-content');
    if (modalContent) {
      modalContent.innerHTML = `
        <div class="order-confirmation-screen">
          <div class="confetti-burst-icon"><i class="ri-checkbox-circle-fill"></i></div>
          <h2 class="confirmation-title">Thank You, ${orderRecord.customer.name}!</h2>
          <p class="confirmation-subtitle">Your commuter order <strong>#${orderNumber}</strong> has been registered with our assembly technicians.</p>
          
          <div class="order-details-card">
            <div class="order-num-row">
              <span class="order-num-label">Order Number</span>
              <span class="order-num-value">${orderNumber}</span>
            </div>
            <div class="order-num-row">
              <span class="order-num-label">Payment Mode</span>
              <span class="order-num-value" style="color:#10b981; font-weight:700;">${paymodeLabel}</span>
            </div>
            <div class="order-num-row">
              <span class="order-num-label">Payment Status</span>
              <span class="order-num-value" style="text-transform:uppercase; font-weight:700; color:${paymentStatus === 'paid' ? '#10b981' : '#f59e0b'};">
                ${paymentStatus === 'paid' ? '✓ Paid & Authorized' : '⏳ Pending (Cash Due on Delivery)'}
              </span>
            </div>
            <div class="order-num-row">
              <span class="order-num-label">Estimated Delivery</span>
              <span class="order-num-value text-accent"><i class="ri-calendar-check-line"></i> 5–7 Business Days Handbuilt</span>
            </div>
            <div class="order-num-row">
              <span class="order-num-label">Shipping Address</span>
              <span class="order-num-value">${orderRecord.customer.address}</span>
            </div>
            <div class="order-num-row">
              <span class="order-num-label">Total Amount</span>
              <span class="order-num-value text-bold">${formatINR(totals.total)}</span>
            </div>
          </div>

          <p class="confirmation-note">A confirmation email with real-time GPS tracking has been sent to <strong>${orderRecord.customer.email}</strong>.</p>

          <div style="display:flex; gap:12px; justify-content:center; margin-top:20px;">
            <button type="button" class="btn-primary btn-done-shopping" id="btn-confirmation-close">
              <i class="ri-riding-line"></i> Continue Exploring Gear
            </button>
            <a href="admin.html" class="btn-primary" style="background:#161e2b; border:1px solid rgba(255,255,255,0.15); color:#fff;" target="_blank">
              <i class="ri-shield-user-line"></i> View in Admin Portal
            </a>
          </div>
        </div>
      `;

      const doneBtn = document.getElementById('btn-confirmation-close');
      if (doneBtn) {
        doneBtn.addEventListener('click', () => {
          this.clearCart();
          this.closeCheckoutModal();
          location.reload();
        });
      }
    }

    if (window.showToast) {
      window.showToast(`Order ${orderNumber} placed via ${paymode.toUpperCase()}!`, 'success');
    }
  }

  attachEventListeners() {
    // Header cart trigger
    document.querySelectorAll('.btn-cart-trigger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openDrawer();
      });
    });

    // Close drawer buttons
    const closeDrawerBtn = document.getElementById('btn-close-cart');
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeDrawer();
      });
    }
    if (this.backdrop) {
      this.backdrop.addEventListener('click', (e) => {
        e.preventDefault();
        this.closeDrawer();
      });
    }

    // Cart items interactions (quantity + remove)
    if (this.itemsContainer) {
      this.itemsContainer.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.cart-item-remove');
        if (removeBtn) {
          const id = removeBtn.getAttribute('data-remove-id');
          this.removeItem(id);
          return;
        }

        const qtyBtn = e.target.closest('.cart-qty-btn');
        if (qtyBtn) {
          const id = qtyBtn.getAttribute('data-qty-id');
          const delta = parseInt(qtyBtn.getAttribute('data-delta') || '0', 10);
          this.updateQuantity(id, delta);
          return;
        }
      });
    }

    // Promo code apply
    if (this.promoApplyBtn && this.promoInput) {
      this.promoApplyBtn.addEventListener('click', () => {
        this.applyPromoCode(this.promoInput.value);
      });
      this.promoInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.applyPromoCode(this.promoInput.value);
        }
      });
    }

    // Checkout button in drawer
    const proceedCheckoutBtn = document.getElementById('btn-proceed-checkout');
    if (proceedCheckoutBtn) {
      proceedCheckoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.openCheckoutModal();
      });
    }

    // Checkout modal close
    if (this.checkoutModal) {
      this.checkoutModal.addEventListener('click', (e) => {
        if (e.target === this.checkoutModal || e.target.closest('.modal-close-btn') || e.target.closest('.checkout-close-btn')) {
          e.preventDefault();
          this.closeCheckoutModal();
        }
      });
    }

    // Checkout Form Submit
    const checkoutFormEl = document.getElementById('checkout-form');
    if (checkoutFormEl) {
      checkoutFormEl.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(checkoutFormEl);
        const submitBtn = document.getElementById('btn-complete-checkout');
        if (submitBtn) {
          submitBtn.innerHTML = '<i class="ri-loader-4-line spin-icon"></i> Authorizing Order...';
          submitBtn.disabled = true;
        }

        setTimeout(() => {
          this.processOrder(formData);
        }, 800);
      });
    }

    // Storefront accessory cards "Add" button hooks
    document.querySelectorAll('.btn-add-cart-pill').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.product-card');
        if (!card) return;

        const title = card.querySelector('.product-title')?.innerText || 'Commuter Accessory';
        const priceText = card.querySelector('.product-price')?.innerText || '$50.00';
        const price = parseFloat(priceText.replace(/[^0-9.]/g, '')) || 50;
        const img = card.querySelector('.product-img')?.src || 'images/acc-pannier.jpg';
        const cat = card.getAttribute('data-cat') || 'general';

        this.addItem({
          id: 'acc-' + title.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20),
          name: title,
          price: price,
          image: img,
          category: cat,
          quantity: 1
        });
      });
    });

    // Custom Bike Builder "Add Custom Build to Cart" button
    const btnAddCustomBike = document.getElementById('btn-add-custom-bike');
    if (btnAddCustomBike) {
      btnAddCustomBike.addEventListener('click', (e) => {
        e.preventDefault();
        const config = window.currentBikeConfig || {
          frame: 'Urban Diamond Geometry',
          color: 'British Racing Green',
          handlebars: 'Commuter Swept Riser',
          drivetrain: 'Gates Carbon Belt Drive CDX',
          price: 95900
        };

        this.addItem({
          id: 'custom-bike-' + Date.now(),
          name: `VELO Bespoke Commuter (${config.color || 'Custom Color'})`,
          price: config.price || 95900,
          quantity: 1,
          image: 'images/bike-urban.jpg',
          category: 'bike',
          customConfig: config
        });
      });
    }
  }

  applyPromoCode(code) {
    const cleanCode = (code || '').trim().toUpperCase();
    if (!cleanCode) return;

    const promo = CART_PROMO_CODES[cleanCode];
    if (!promo) {
      this.showPromoFeedback('Invalid promo code. Try "COMMUTE10" for 10% off.', false);
      return;
    }

    const totals = this.calculateTotals();
    if (promo.minSpend && totals.subtotal < promo.minSpend) {
      this.showPromoFeedback(`Requires minimum order of ${formatINR(promo.minSpend)}`, false);
      return;
    }

    this.appliedPromo = { code: cleanCode, ...promo };
    this.savePromo(this.appliedPromo);
    this.renderCart();
    this.showPromoFeedback(`Applied ${cleanCode} (${promo.description})`, true);

    if (window.showToast) {
      window.showToast(`Promo "${cleanCode}" applied successfully!`, 'success');
    }
  }

  showPromoFeedback(msg, isSuccess) {
    if (!this.promoFeedback) return;
    this.promoFeedback.textContent = msg;
    this.promoFeedback.className = `promo-msg ${isSuccess ? 'success' : 'error'}`;
    this.promoFeedback.style.display = 'block';
  }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
  window.cartManager = new CartManager();
});
