import {
  MENU_ITEMS,
  PAYMENT_OPTIONS,
  PONDOK_CAMAR_ROOMS,
  QUICK_MENU_REQUESTS,
} from './data.js';
import {
  STORAGE_KEYS,
  addItemToCart,
  buildWhatsAppOrderConfirmUrl,
  buildWhatsAppRequestMessage,
  buildWhatsAppRequestUrl,
  calculateCartSummary,
  createOrderRecord,
  filterMenuItems,
  formatRupiah,
  getMenuOrderCounts,
  removeItemFromCart,
  safeLoadStorage,
  safeSaveStorage,
  updateCartItemQty,
  validateResidentLogin,
} from './logic.js';

// State utama aplikasi (diambil dari localStorage saat halaman dibuka)
const state = {
  resident: safeLoadStorage(window.localStorage, STORAGE_KEYS.RESIDENT, null),
  cart: safeLoadStorage(window.localStorage, STORAGE_KEYS.CART, []),
  orders: safeLoadStorage(window.localStorage, STORAGE_KEYS.ORDERS, []),
  categoryFilter: 'Semua',
  onlyFavorites: false,
  searchQuery: '',
  orderNote: '',
  requestedMenu: '',
  requestNotes: '',
  selectedPayment: 'qris',
  selectedSubOption: PAYMENT_OPTIONS[0].subOptions[0],
  copiedAccount: false,
  confirmedOrder: null,
  activeDetailItemId: null,
  historyScope: 'all',
  toastTimer: null,
  cartBumpTimer: null,
};

// DOM References
const els = {
  navHistoryBtn: document.getElementById('nav-history-btn'),
  navLoginBtn: document.getElementById('nav-login-btn'),
  navLoginLabel: document.getElementById('nav-login-label'),
  mobileLoginBtn: document.getElementById('mobile-login-btn'),
  mobileLoginLabel: document.getElementById('mobile-login-label'),
  openCartBtn: document.getElementById('open-cart-btn'),
  navCartCount: document.getElementById('nav-cart-count'),
  heroLoginBtn: document.getElementById('hero-login-btn'),
  heroLoginLabel: document.getElementById('hero-login-label'),
  cardLoginBtn: document.getElementById('card-login-btn'),
  heroRoomHeading: document.getElementById('hero-room-heading'),
  heroResidentName: document.getElementById('hero-resident-name'),
  heroOrderCount: document.getElementById('hero-order-count'),
  heroHistoryBtn: document.getElementById('hero-history-btn'),
  heroWaLink: document.getElementById('hero-wa-link'),
  menuSearchInput: document.getElementById('menu-search-input'),
  categoryTabs: document.getElementById('category-tabs'),
  favoriteFilterBtn: document.getElementById('favorite-filter-btn'),
  menuResultCount: document.getElementById('menu-result-count'),
  menuGrid: document.getElementById('menu-grid'),
  menuEmptyState: document.getElementById('menu-empty-state'),
  resetFilterBtn: document.getElementById('reset-filter-btn'),
  quickRequestChips: document.getElementById('quick-request-chips'),
  waRequestMenu: document.getElementById('wa-request-menu'),
  waRequestNotes: document.getElementById('wa-request-notes'),
  waPreviewText: document.getElementById('wa-preview-text'),
  waRequestLink: document.getElementById('wa-request-link'),
  footerLoginBtn: document.getElementById('footer-login-btn'),
  footerHistoryBtn: document.getElementById('footer-history-btn'),
  footerWaLink: document.getElementById('footer-wa-link'),
  toastNotice: document.getElementById('toast-notice'),
  toastMessage: document.getElementById('toast-message'),
  toastOpenCartBtn: document.getElementById('toast-open-cart-btn'),
  // Login Modal
  loginModal: document.getElementById('login-modal'),
  loginTitle: document.getElementById('resident-login-title'),
  closeLoginBtn: document.getElementById('close-login-btn'),
  loginForm: document.getElementById('login-form'),
  residentName: document.getElementById('resident-name'),
  residentRoom: document.getElementById('resident-room'),
  residentFloor: document.getElementById('resident-floor'),
  customRoomWrap: document.getElementById('custom-room-wrap'),
  residentCustomRoom: document.getElementById('resident-custom-room'),
  residentPhone: document.getElementById('resident-phone'),
  errResidentName: document.getElementById('err-resident-name'),
  errResidentRoom: document.getElementById('err-resident-room'),
  errResidentPhone: document.getElementById('err-resident-phone'),
  logoutBtn: document.getElementById('logout-btn'),
  loginSubmitBtn: document.getElementById('login-submit-btn'),
  // Cart Drawer
  cartDrawer: document.getElementById('cart-drawer'),
  closeCartBtn: document.getElementById('close-cart-btn'),
  clearCartBtn: document.getElementById('clear-cart-btn'),
  cartSubtitle: document.getElementById('cart-subtitle'),
  cartRoomTitle: document.getElementById('cart-room-title'),
  cartRoomDesc: document.getElementById('cart-room-desc'),
  cartChangeRoomBtn: document.getElementById('cart-change-room-btn'),
  cartEmpty: document.getElementById('cart-empty'),
  cartBrowseBtn: document.getElementById('cart-browse-btn'),
  cartContent: document.getElementById('cart-content'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartOrderNote: document.getElementById('cart-order-note'),
  cartFooter: document.getElementById('cart-footer'),
  cartSubtotalLabel: document.getElementById('cart-subtotal-label'),
  cartSubtotalValue: document.getElementById('cart-subtotal-value'),
  cartTotalValue: document.getElementById('cart-total-value'),
  proceedCheckoutBtn: document.getElementById('proceed-checkout-btn'),
  // Checkout Modal
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutModalTitle: document.getElementById('checkout-modal-title'),
  closeCheckoutBtn: document.getElementById('close-checkout-btn'),
  checkoutForm: document.getElementById('checkout-form'),
  checkoutResidentSummary: document.getElementById('checkout-resident-summary'),
  checkoutResidentText: document.getElementById('checkout-resident-text'),
  checkoutResidentPhone: document.getElementById('checkout-resident-phone'),
  checkoutGuestFields: document.getElementById('checkout-guest-fields'),
  checkoutGuestName: document.getElementById('checkout-guest-name'),
  checkoutGuestPhone: document.getElementById('checkout-guest-phone'),
  checkoutGuestRoom: document.getElementById('checkout-guest-room'),
  checkoutGuestFloor: document.getElementById('checkout-guest-floor'),
  errCheckoutName: document.getElementById('err-checkout-name'),
  errCheckoutPhone: document.getElementById('err-checkout-phone'),
  paymentRadiogroup: document.getElementById('payment-radiogroup'),
  paymentDetailBox: document.getElementById('payment-detail-box'),
  checkoutNote: document.getElementById('checkout-note'),
  checkoutSummaryMeta: document.getElementById('checkout-summary-meta'),
  checkoutSummaryTotal: document.getElementById('checkout-summary-total'),
  checkoutReceipt: document.getElementById('checkout-receipt'),
  receiptOrderMeta: document.getElementById('receipt-order-meta'),
  receiptHeading: document.getElementById('receipt-heading'),
  receiptResident: document.getElementById('receipt-resident'),
  receiptItemsList: document.getElementById('receipt-items-list'),
  receiptPaymentMethod: document.getElementById('receipt-payment-method'),
  receiptTotalAmount: document.getElementById('receipt-total-amount'),
  receiptNote: document.getElementById('receipt-note'),
  receiptWaLink: document.getElementById('receipt-wa-link'),
  receiptHistoryBtn: document.getElementById('receipt-history-btn'),
  // History Drawer
  historyDrawer: document.getElementById('history-drawer'),
  closeHistoryBtn: document.getElementById('close-history-btn'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  historySubtitle: document.getElementById('history-subtitle'),
  historyScopeBar: document.getElementById('history-scope-bar'),
  scopeAllBtn: document.getElementById('scope-all-btn'),
  scopeRoomBtn: document.getElementById('scope-room-btn'),
  historyEmpty: document.getElementById('history-empty'),
  historyList: document.getElementById('history-list'),
  // Menu Detail Modal
  menuDetailModal: document.getElementById('menu-detail-modal'),
  closeDetailBtn: document.getElementById('close-detail-btn'),
  detailImg: document.getElementById('detail-img'),
  detailMeta: document.getElementById('detail-meta'),
  detailTitle: document.getElementById('detail-modal-title'),
  detailDesc: document.getElementById('detail-desc'),
  detailPrice: document.getElementById('detail-price'),
  detailActionWrap: document.getElementById('detail-action-wrap'),
};

function persistAll() {
  safeSaveStorage(window.localStorage, STORAGE_KEYS.RESIDENT, state.resident);
  safeSaveStorage(window.localStorage, STORAGE_KEYS.CART, state.cart);
  safeSaveStorage(window.localStorage, STORAGE_KEYS.ORDERS, state.orders);
}

function bumpCartButton() {
  if (state.cartBumpTimer) {
    window.clearTimeout(state.cartBumpTimer);
  }
  els.openCartBtn.classList.remove('is-bumped');
  // Force reflow so rapid consecutive clicks still re-trigger the animation
  void els.openCartBtn.offsetWidth;
  els.openCartBtn.classList.add('is-bumped');
  state.cartBumpTimer = window.setTimeout(() => {
    els.openCartBtn.classList.remove('is-bumped');
  }, 240);
}

function showToast(message) {
  if (!els.toastNotice.hidden && state.toastTimer) {
    window.clearTimeout(state.toastTimer);
  }
  els.toastMessage.textContent = message;
  els.toastNotice.hidden = false;
  state.toastTimer = window.setTimeout(() => {
    els.toastNotice.hidden = true;
  }, 2600);
}

function hideToast() {
  if (state.toastTimer) {
    window.clearTimeout(state.toastTimer);
    state.toastTimer = null;
  }
  els.toastNotice.hidden = true;
}

function formatDateTimeId(isoString) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

function populateRoomSelects() {
  els.residentRoom.textContent = '';
  els.checkoutGuestRoom.textContent = '';

  for (const r of PONDOK_CAMAR_ROOMS) {
    const opt1 = document.createElement('option');
    opt1.value = r.room;
    opt1.textContent = `${r.room} (${r.floor})`;
    els.residentRoom.appendChild(opt1);

    const opt2 = document.createElement('option');
    opt2.value = r.room;
    opt2.textContent = `${r.room} (${r.floor})`;
    els.checkoutGuestRoom.appendChild(opt2);
  }

  const customOpt = document.createElement('option');
  customOpt.value = '__custom__';
  customOpt.textContent = 'Kamar Lainnya...';
  els.residentRoom.appendChild(customOpt);
}

function renderHeaderAndHero() {
  const summary = calculateCartSummary(state.cart);
  const orderCount = state.orders.length;

  els.navHistoryBtn.textContent = orderCount > 0 ? `Riwayat (${orderCount})` : 'Riwayat';
  els.navCartCount.textContent = `(${summary.itemCount})`;
  els.openCartBtn.setAttribute('aria-label', `Buka troli pesanan, ${summary.itemCount} item`);

  if (state.resident) {
    const firstName = state.resident.name.split(' ')[0];
    els.navLoginLabel.textContent = `${state.resident.roomNumber} · ${firstName}`;
    els.mobileLoginLabel.textContent = state.resident.roomNumber;
    els.mobileLoginBtn.setAttribute('aria-label', `Profil kamar ${state.resident.roomNumber}`);
    els.heroLoginLabel.textContent = `${state.resident.roomNumber} · Ganti Kamar`;
    els.heroRoomHeading.textContent = `${state.resident.roomNumber} · ${state.resident.floor}`;
    els.cardLoginBtn.textContent = 'Ganti Kamar';
    els.heroResidentName.textContent = state.resident.name;
  } else {
    els.navLoginLabel.textContent = 'Masuk Kamar';
    els.mobileLoginLabel.textContent = 'Masuk';
    els.mobileLoginBtn.setAttribute('aria-label', 'Masuk kamar kos');
    els.heroLoginLabel.textContent = 'Masuk Kamar Kos';
    els.heroRoomHeading.textContent = 'Belum Pilih Kamar';
    els.cardLoginBtn.textContent = 'Masuk';
    els.heroResidentName.textContent = 'Tamu Kos';
  }

  els.heroOrderCount.textContent = `${orderCount} pesanan`;

  const defaultWaUrl = buildWhatsAppRequestUrl({ resident: state.resident });
  els.heroWaLink.href = defaultWaUrl;
  els.footerWaLink.href = defaultWaUrl;
}

function populateMetaRow(container, item, orderCount) {
  container.textContent = '';

  const catSpan = document.createElement('span');
  catSpan.className = 'menu-meta-cat';
  catSpan.textContent = item.category;

  const dot1 = document.createElement('span');
  dot1.setAttribute('aria-hidden', 'true');
  dot1.textContent = '·';

  const prepSpan = document.createElement('span');
  prepSpan.className = 'tabular-nums';
  prepSpan.textContent = `${item.prepMinutes} mnt`;

  container.append(catSpan, dot1, prepSpan);

  if (orderCount > 0) {
    const dotOrder = document.createElement('span');
    dotOrder.setAttribute('aria-hidden', 'true');
    dotOrder.textContent = '·';
    const orderSpan = document.createElement('span');
    orderSpan.className = 'menu-meta-popular tabular-nums';
    orderSpan.textContent = `${orderCount}x dipesan`;
    container.append(dotOrder, orderSpan);
  } else if (item.tag) {
    const dot2 = document.createElement('span');
    dot2.setAttribute('aria-hidden', 'true');
    dot2.textContent = '·';
    const tagSpan = document.createElement('span');
    tagSpan.className = item.isFavorite ? 'menu-meta-popular' : '';
    tagSpan.textContent = item.tag;
    container.append(dot2, tagSpan);
  }
}

function createCartControl(item, qty, { large = false } = {}) {
  if (qty === 0) {
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = large ? 'btn btn-primary btn-lg' : 'btn btn-primary';
    addBtn.setAttribute('aria-label', `Tambah ${item.name} ke troli`);
    addBtn.textContent = '+ Tambah';
    addBtn.addEventListener('click', () => {
      state.cart = addItemToCart(state.cart, item);
      persistAll();
      renderAll();
      bumpCartButton();
      showToast(`${item.name} masuk ke troli`);
    });
    return addBtn;
  }

  const stepper = document.createElement('div');
  stepper.className = 'qty-stepper';

  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'qty-btn';
  minusBtn.setAttribute('aria-label', `Kurangi jumlah ${item.name}`);
  minusBtn.textContent = '−';
  minusBtn.addEventListener('click', () => {
    state.cart = updateCartItemQty(state.cart, item.id, -1);
    persistAll();
    renderAll();
  });

  const countSpan = document.createElement('span');
  countSpan.className = 'qty-count tabular-nums';
  countSpan.setAttribute('aria-label', `Jumlah ${item.name} di troli: ${qty}`);
  countSpan.textContent = String(qty);

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'qty-btn';
  plusBtn.setAttribute('aria-label', `Tambah jumlah ${item.name}`);
  plusBtn.textContent = '+';
  plusBtn.addEventListener('click', () => {
    state.cart = updateCartItemQty(state.cart, item.id, 1);
    persistAll();
    renderAll();
    bumpCartButton();
  });

  stepper.append(minusBtn, countSpan, plusBtn);
  return stepper;
}

function renderMenu() {
  const orderCounts = getMenuOrderCounts(state.orders);
  const filtered = filterMenuItems(MENU_ITEMS, state.categoryFilter, state.searchQuery, {
    onlyFavorites: state.onlyFavorites,
    orders: state.orders,
  });

  const tabButtons = els.categoryTabs.querySelectorAll('[role="tab"]');
  tabButtons.forEach((btn) => {
    const isActive = btn.dataset.category === state.categoryFilter;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  els.favoriteFilterBtn.classList.toggle('active', state.onlyFavorites);
  els.favoriteFilterBtn.setAttribute('aria-pressed', String(state.onlyFavorites));
  els.menuResultCount.textContent = state.onlyFavorites
    ? `Menampilkan ${filtered.length} menu favorit`
    : `Menampilkan ${filtered.length} menu`;

  els.menuGrid.textContent = '';

  if (filtered.length === 0) {
    els.menuEmptyState.hidden = false;
    return;
  }
  els.menuEmptyState.hidden = true;

  for (const item of filtered) {
    const inCart = state.cart.find((entry) => entry.item.id === item.id);
    const qty = inCart ? inCart.quantity : 0;
    const orderCount = orderCounts[item.id] || 0;

    const card = document.createElement('article');
    card.className = qty > 0 ? 'menu-card in-cart' : 'menu-card';

    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'menu-card-media';
    mediaBtn.setAttribute('aria-label', `Lihat detail ${item.name}`);
    mediaBtn.addEventListener('click', () => openDetailModal(item.id));

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.name;
    img.referrerPolicy = 'no-referrer';
    img.loading = 'lazy';
    img.className = 'menu-card-img';
    img.addEventListener('error', () => {
      mediaBtn.textContent = '';
      const fallback = document.createElement('div');
      fallback.className = 'menu-card-fallback';
      const titleSpan = document.createElement('span');
      titleSpan.className = 'fw-semibold';
      titleSpan.textContent = item.name;
      fallback.appendChild(titleSpan);
      mediaBtn.appendChild(fallback);
    });

    const zoomHint = document.createElement('span');
    zoomHint.className = 'menu-card-zoom-hint';
    zoomHint.setAttribute('aria-hidden', 'true');
    zoomHint.textContent = 'Detail Menu';

    mediaBtn.append(img, zoomHint);

    const body = document.createElement('div');
    body.className = 'menu-card-body';

    const meta = document.createElement('div');
    meta.className = 'menu-meta';
    populateMetaRow(meta, item, orderCount);

    const title = document.createElement('h3');
    title.className = 'menu-card-title';

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'menu-card-title-btn';
    titleBtn.textContent = item.name;
    titleBtn.addEventListener('click', () => openDetailModal(item.id));
    title.appendChild(titleBtn);

    const desc = document.createElement('p');
    desc.className = 'menu-card-desc';
    desc.textContent = item.description;

    const footer = document.createElement('div');
    footer.className = 'menu-card-footer';

    const price = document.createElement('span');
    price.className = 'menu-price tabular-nums';
    price.textContent = formatRupiah(item.price);

    footer.append(price, createCartControl(item, qty));

    body.append(meta, title, desc, footer);
    card.append(mediaBtn, body);
    els.menuGrid.appendChild(card);
  }
}

function renderRequestSection() {
  els.quickRequestChips.textContent = '';
  for (const suggestion of QUICK_MENU_REQUESTS) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `chip-btn${state.requestedMenu === suggestion ? ' active' : ''}`;
    chip.textContent = suggestion;
    chip.addEventListener('click', () => {
      state.requestedMenu = suggestion;
      els.waRequestMenu.value = suggestion;
      renderRequestSection();
    });
    els.quickRequestChips.appendChild(chip);
  }

  const previewMsg = buildWhatsAppRequestMessage({
    resident: state.resident,
    requestedMenu: state.requestedMenu,
    notes: state.requestNotes,
  });
  els.waPreviewText.textContent = previewMsg;
  els.waRequestLink.href = buildWhatsAppRequestUrl({
    resident: state.resident,
    requestedMenu: state.requestedMenu,
    notes: state.requestNotes,
  });
}

function renderCartDrawer() {
  const summary = calculateCartSummary(state.cart);
  els.cartSubtitle.textContent = `${summary.itemCount} item dipilih`;
  els.clearCartBtn.hidden = state.cart.length === 0;

  if (state.resident) {
    els.cartRoomTitle.textContent = `${state.resident.roomNumber} · ${state.resident.floor}`;
    els.cartRoomDesc.textContent = `Atas nama ${state.resident.name} · Pondok Camar`;
    els.cartChangeRoomBtn.textContent = 'Ganti';
  } else {
    els.cartRoomTitle.textContent = 'Belum pilih kamar';
    els.cartRoomDesc.textContent = 'Masuk dulu biar pengantarannya nggak nyasar';
    els.cartChangeRoomBtn.textContent = 'Masuk';
  }

  if (state.cart.length === 0) {
    els.cartEmpty.hidden = false;
    els.cartContent.hidden = true;
    els.cartFooter.hidden = true;
    return;
  }

  els.cartEmpty.hidden = true;
  els.cartContent.hidden = false;
  els.cartFooter.hidden = false;

  els.cartItemsList.textContent = '';
  for (const entry of state.cart) {
    const li = document.createElement('li');
    li.className = 'cart-item';

    const img = document.createElement('img');
    img.src = entry.item.image;
    img.alt = entry.item.name;
    img.referrerPolicy = 'no-referrer';
    img.className = 'cart-item-img';

    const info = document.createElement('div');
    info.className = 'cart-item-info';

    const top = document.createElement('div');
    top.className = 'cart-item-top';

    const name = document.createElement('h3');
    name.className = 'cart-item-name';
    name.textContent = entry.item.name;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'cart-remove-btn';
    removeBtn.setAttribute('aria-label', `Hapus ${entry.item.name} dari troli`);
    removeBtn.textContent = 'Hapus';
    removeBtn.addEventListener('click', () => {
      state.cart = removeItemFromCart(state.cart, entry.item.id);
      persistAll();
      renderAll();
    });

    top.append(name, removeBtn);

    const bottom = document.createElement('div');
    bottom.className = 'cart-item-bottom';

    const linePrice = document.createElement('span');
    linePrice.className = 'mono-sm fw-semibold tabular-nums';
    linePrice.textContent = formatRupiah(entry.item.price * entry.quantity);

    const stepper = document.createElement('div');
    stepper.className = 'qty-stepper qty-stepper-sm';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'qty-btn';
    minusBtn.setAttribute('aria-label', `Kurangi ${entry.item.name}`);
    minusBtn.textContent = '−';
    minusBtn.addEventListener('click', () => {
      state.cart = updateCartItemQty(state.cart, entry.item.id, -1);
      persistAll();
      renderAll();
    });

    const countSpan = document.createElement('span');
    countSpan.className = 'qty-count tabular-nums';
    countSpan.textContent = String(entry.quantity);

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'qty-btn';
    plusBtn.setAttribute('aria-label', `Tambah ${entry.item.name}`);
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', () => {
      state.cart = updateCartItemQty(state.cart, entry.item.id, 1);
      persistAll();
      renderAll();
    });

    stepper.append(minusBtn, countSpan, plusBtn);
    bottom.append(linePrice, stepper);
    info.append(top, bottom);
    li.append(img, info);
    els.cartItemsList.appendChild(li);
  }

  els.cartSubtotalLabel.textContent = `Subtotal (${summary.itemCount} menu)`;
  els.cartSubtotalValue.textContent = formatRupiah(summary.subtotal);
  els.cartTotalValue.textContent = formatRupiah(summary.total);
}

function renderCheckoutModal() {
  if (state.confirmedOrder) {
    const order = state.confirmedOrder;
    els.checkoutModalTitle.textContent = 'Sip, Pesanan Udah Masuk!';
    els.checkoutForm.hidden = true;
    els.checkoutReceipt.hidden = false;

    els.receiptOrderMeta.textContent = `${order.id} · ${order.status}`;
    els.receiptHeading.textContent = `Pesanan lagi disiapin buat ${order.resident.roomNumber}`;
    els.receiptResident.textContent = `Atas nama ${order.resident.name} (${order.resident.floor}, Pondok Camar).`;

    els.receiptItemsList.textContent = '';
    for (const entry of order.items) {
      const li = document.createElement('li');
      li.className = 'receipt-item-row';
      const left = document.createElement('span');
      left.textContent = `${entry.item.name} (${entry.quantity}x)`;
      const right = document.createElement('span');
      right.className = 'mono-sm tabular-nums';
      right.textContent = formatRupiah(entry.item.price * entry.quantity);
      li.append(left, right);
      els.receiptItemsList.appendChild(li);
    }

    els.receiptPaymentMethod.textContent = `Metode: ${order.paymentLabel}${
      order.paymentSubOption ? ` (${order.paymentSubOption})` : ''
    }`;
    els.receiptTotalAmount.textContent = `Total ${formatRupiah(order.total)}`;

    if (order.note) {
      els.receiptNote.hidden = false;
      els.receiptNote.textContent = `Catatan: ${order.note}`;
    } else {
      els.receiptNote.hidden = true;
    }

    els.receiptWaLink.href = buildWhatsAppOrderConfirmUrl(order);
    return;
  }

  els.checkoutModalTitle.textContent = 'Checkout & Pembayaran';
  els.checkoutForm.hidden = false;
  els.checkoutReceipt.hidden = true;

  if (state.resident) {
    els.checkoutResidentSummary.hidden = false;
    els.checkoutGuestFields.hidden = true;
    els.checkoutResidentText.textContent = `${state.resident.name} — ${state.resident.roomNumber} (${state.resident.floor})`;
    els.checkoutResidentPhone.textContent = `WA: ${state.resident.phone}`;
  } else {
    els.checkoutResidentSummary.hidden = true;
    els.checkoutGuestFields.hidden = false;
  }

  const summary = calculateCartSummary(state.cart);
  els.checkoutSummaryMeta.textContent = `${summary.itemCount} item · Gratis Ongkir Kos`;
  els.checkoutSummaryTotal.textContent = formatRupiah(summary.total);

  els.paymentRadiogroup.textContent = '';
  for (const option of PAYMENT_OPTIONS) {
    const active = state.selectedPayment === option.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(active));
    btn.className = `payment-option${active ? ' active' : ''}`;

    const title = document.createElement('p');
    title.className = 'payment-option-title';
    title.textContent = option.label;

    const desc = document.createElement('p');
    desc.className = 'payment-option-desc';
    desc.textContent = option.shortDesc;

    btn.append(title, desc);
    btn.addEventListener('click', () => {
      state.selectedPayment = option.id;
      state.selectedSubOption = option.subOptions?.[0] ?? '';
      state.copiedAccount = false;
      renderCheckoutModal();
    });
    els.paymentRadiogroup.appendChild(btn);
  }

  const currentOpt =
    PAYMENT_OPTIONS.find((opt) => opt.id === state.selectedPayment) ?? PAYMENT_OPTIONS[0];
  els.paymentDetailBox.textContent = '';

  if (currentOpt.id === 'qris') {
    const wrap = document.createElement('div');
    wrap.className = 'qris-wrap';

    const frame = document.createElement('div');
    frame.className = 'qris-frame';
    frame.innerHTML =
      '<svg viewBox="0 0 64 64" width="100%" height="100%" aria-label="Kode QRIS Dapur Pondok Camar">' +
      '<rect x="4" y="4" width="18" height="18" fill="none" stroke="currentColor" stroke-width="4" />' +
      '<rect x="10" y="10" width="6" height="6" fill="currentColor" />' +
      '<rect x="42" y="4" width="18" height="18" fill="none" stroke="currentColor" stroke-width="4" />' +
      '<rect x="48" y="10" width="6" height="6" fill="currentColor" />' +
      '<rect x="4" y="42" width="18" height="18" fill="none" stroke="currentColor" stroke-width="4" />' +
      '<rect x="10" y="48" width="6" height="6" fill="currentColor" />' +
      '<path d="M28 6h6v6h-6zm0 12h6v6h-6zm-6 10h18v6H22zm6 12h6v18h-6zm12-6h6v12h-6zm10 6h10v6H50zm-10 12h12v8H40z" fill="currentColor" />' +
      '</svg>';

    const info = document.createElement('div');
    const qTitle = document.createElement('p');
    qTitle.className = 'text-sm fw-semibold m-0';
    qTitle.textContent = 'QRIS Dapur Pondok Camar';

    const qNominal = document.createElement('p');
    qNominal.className = 'mono-xs text-muted mt-1 mb-0';
    qNominal.textContent = `Nominal: ${formatRupiah(summary.total)}`;

    const qInst = document.createElement('p');
    qInst.className = 'text-xs text-muted mt-1 mb-0';
    qInst.textContent = currentOpt.instruction;

    info.append(qTitle, qNominal, qInst);
    wrap.append(frame, info);
    els.paymentDetailBox.appendChild(wrap);
  } else {
    if (currentOpt.subOptions && currentOpt.subOptions.length > 1) {
      const label = document.createElement('label');
      label.setAttribute('for', 'payment-sub-option');
      label.className = 'field-label-sm';
      label.textContent = 'Pilih Rekening / Dompet Digital';

      const select = document.createElement('select');
      select.id = 'payment-sub-option';
      select.className = 'input-field input-sm mono-input payment-sub-select';

      for (const sub of currentOpt.subOptions) {
        const optionEl = document.createElement('option');
        optionEl.value = sub;
        optionEl.textContent = sub;
        if (sub === state.selectedSubOption) optionEl.selected = true;
        select.appendChild(optionEl);
      }

      select.addEventListener('change', (e) => {
        state.selectedSubOption = e.target.value;
        state.copiedAccount = false;
        renderCheckoutModal();
      });

      els.paymentDetailBox.append(label, select);
    }

    const row = document.createElement('div');
    row.className = 'mt-2 payment-copy-row';

    const inst = document.createElement('p');
    inst.className = 'text-xs text-muted m-0';
    inst.textContent = currentOpt.instruction;
    row.appendChild(inst);

    if (currentOpt.id !== 'cod' && state.selectedSubOption) {
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-surface btn-xs';
      copyBtn.textContent = state.copiedAccount ? 'Tersalin' : 'Salin Info';
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(state.selectedSubOption);
          state.copiedAccount = true;
          renderCheckoutModal();
        } catch {
          // Akses clipboard tidak tersedia di browser
        }
      });
      row.appendChild(copyBtn);
    }

    els.paymentDetailBox.appendChild(row);
  }
}

function renderHistoryDrawer() {
  els.historySubtitle.textContent = `Disimpen di perangkat kamu (${state.orders.length} pesanan)`;
  els.clearHistoryBtn.hidden = state.orders.length === 0;

  if (state.resident && state.orders.length > 0) {
    els.historyScopeBar.hidden = false;
    els.scopeRoomBtn.textContent = `Khusus ${state.resident.roomNumber}`;
    els.scopeAllBtn.classList.toggle('active', state.historyScope === 'all');
    els.scopeRoomBtn.classList.toggle('active', state.historyScope === 'room');
  } else {
    els.historyScopeBar.hidden = true;
    state.historyScope = 'all';
  }

  const visibleOrders =
    state.historyScope === 'room' && state.resident
      ? state.orders.filter(
          (o) => o.resident.roomNumber.toLowerCase() === state.resident.roomNumber.toLowerCase(),
        )
      : state.orders;

  if (visibleOrders.length === 0) {
    els.historyEmpty.hidden = false;
    els.historyList.hidden = true;
    return;
  }

  els.historyEmpty.hidden = true;
  els.historyList.hidden = false;
  els.historyList.textContent = '';

  for (const order of visibleOrders) {
    const li = document.createElement('li');
    li.className = 'history-card';

    const top = document.createElement('div');
    top.className = 'history-card-top';

    const metaDiv = document.createElement('div');
    const idP = document.createElement('p');
    idP.className = 'mono-xs fw-semibold';
    idP.textContent = order.id;

    const subP = document.createElement('p');
    subP.className = 'text-xs text-muted mt-1';
    subP.textContent = `${formatDateTimeId(order.createdAt)} · ${order.resident.roomNumber} (${order.resident.name})`;
    metaDiv.append(idP, subP);

    const statusSpan = document.createElement('span');
    statusSpan.className = order.status === 'Selesai' ? 'status-done' : 'status-pending';
    statusSpan.textContent = order.status;

    top.append(metaDiv, statusSpan);

    const itemsUl = document.createElement('ul');
    itemsUl.className = 'history-items';
    for (const entry of order.items) {
      const itemLi = document.createElement('li');
      itemLi.className = 'history-item-row';

      const left = document.createElement('span');
      left.textContent = `${entry.item.name} x${entry.quantity}`;

      const right = document.createElement('span');
      right.className = 'mono-xs text-muted tabular-nums';
      right.textContent = formatRupiah(entry.item.price * entry.quantity);

      itemLi.append(left, right);
      itemsUl.appendChild(itemLi);
    }

    const totalRow = document.createElement('div');
    totalRow.className = 'history-total-row';
    const paySpan = document.createElement('span');
    paySpan.className = 'text-xs text-muted';
    paySpan.textContent = order.paymentLabel;
    const totalSpan = document.createElement('span');
    totalSpan.className = 'mono-sm fw-bold tabular-nums';
    totalSpan.textContent = formatRupiah(order.total);
    totalRow.append(paySpan, totalSpan);

    li.append(top, itemsUl, totalRow);

    if (order.note) {
      const noteP = document.createElement('p');
      noteP.className = 'text-xs text-muted mt-2 mb-0';
      noteP.textContent = `Catatan: ${order.note}`;
      li.appendChild(noteP);
    }

    const actions = document.createElement('div');
    actions.className = 'history-actions';

    const reorderBtn = document.createElement('button');
    reorderBtn.type = 'button';
    reorderBtn.className = 'btn btn-primary btn-sm';
    reorderBtn.textContent = 'Pesan Lagi';
    reorderBtn.addEventListener('click', () => {
      let updated = [...state.cart];
      for (const entry of order.items) {
        const freshItem = MENU_ITEMS.find((m) => m.id === entry.item.id) ?? entry.item;
        for (let i = 0; i < entry.quantity; i += 1) {
          updated = addItemToCart(updated, freshItem);
        }
      }
      state.cart = updated;
      persistAll();
      closeHistoryDrawer();
      openCartDrawer();
      showToast(`Menu dari pesanan ${order.id} ditambahkan ke troli`);
    });
    actions.appendChild(reorderBtn);

    if (order.status !== 'Selesai') {
      const completeBtn = document.createElement('button');
      completeBtn.type = 'button';
      completeBtn.className = 'btn btn-surface btn-sm';
      completeBtn.textContent = 'Tandai Diterima';
      completeBtn.addEventListener('click', () => {
        state.orders = state.orders.map((o) =>
          o.id === order.id ? { ...o, status: 'Selesai' } : o,
        );
        persistAll();
        renderAll();
      });
      actions.appendChild(completeBtn);
    }

    const waLink = document.createElement('a');
    waLink.href = buildWhatsAppOrderConfirmUrl(order);
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'btn btn-surface btn-sm';
    waLink.textContent = 'Chat WA';
    actions.appendChild(waLink);

    li.appendChild(actions);
    els.historyList.appendChild(li);
  }
}

function openLoginModal() {
  els.errResidentName.hidden = true;
  els.errResidentRoom.hidden = true;
  els.errResidentPhone.hidden = true;

  if (state.resident) {
    els.loginTitle.textContent = 'Ganti Info Kamar Kos';
    els.loginSubmitBtn.textContent = 'Simpan';
    els.logoutBtn.hidden = false;
    els.residentName.value = state.resident.name;
    els.residentFloor.value = state.resident.floor;
    els.residentPhone.value = state.resident.phone;

    const known = PONDOK_CAMAR_ROOMS.some((r) => r.room === state.resident.roomNumber);
    if (known) {
      els.residentRoom.value = state.resident.roomNumber;
      els.customRoomWrap.hidden = true;
      els.residentCustomRoom.value = '';
    } else {
      els.residentRoom.value = '__custom__';
      els.customRoomWrap.hidden = false;
      els.residentCustomRoom.value = state.resident.roomNumber;
    }
  } else {
    els.loginTitle.textContent = 'Masuk sebagai Anak Kos';
    els.loginSubmitBtn.textContent = 'Simpan & Masuk';
    els.logoutBtn.hidden = true;
    els.residentName.value = '';
    els.residentRoom.value = 'Kamar 01';
    els.residentFloor.value = 'Lantai 1';
    els.customRoomWrap.hidden = true;
    els.residentCustomRoom.value = '';
    els.residentPhone.value = '';
  }

  els.loginModal.hidden = false;
  els.residentName.focus();
}

function closeLoginModal() {
  els.loginModal.hidden = true;
}

function openCartDrawer() {
  hideToast();
  renderCartDrawer();
  els.cartDrawer.hidden = false;
}

function closeCartDrawer() {
  els.cartDrawer.hidden = true;
}

function openCheckoutModal() {
  state.confirmedOrder = null;
  state.copiedAccount = false;
  els.errCheckoutName.hidden = true;
  els.errCheckoutPhone.hidden = true;
  els.checkoutNote.value = state.orderNote;
  renderCheckoutModal();
  els.checkoutModal.hidden = false;
}

function closeCheckoutModal() {
  els.checkoutModal.hidden = true;
}

function renderDetailModal() {
  if (!state.activeDetailItemId) return;
  const item = MENU_ITEMS.find((entry) => entry.id === state.activeDetailItemId);
  if (!item) {
    closeDetailModal();
    return;
  }

  const orderCounts = getMenuOrderCounts(state.orders);
  const inCart = state.cart.find((entry) => entry.item.id === item.id);
  const qty = inCart ? inCart.quantity : 0;

  els.detailImg.src = item.image;
  els.detailImg.alt = item.name;
  populateMetaRow(els.detailMeta, item, orderCounts[item.id] || 0);
  els.detailTitle.textContent = item.name;
  els.detailDesc.textContent = item.description;
  els.detailPrice.textContent = formatRupiah(item.price);

  els.detailActionWrap.textContent = '';
  els.detailActionWrap.appendChild(createCartControl(item, qty, { large: true }));
}

function openDetailModal(itemId) {
  state.activeDetailItemId = itemId;
  renderDetailModal();
  els.menuDetailModal.hidden = false;
  els.closeDetailBtn.focus();
}

function closeDetailModal() {
  state.activeDetailItemId = null;
  els.menuDetailModal.hidden = true;
}

function openHistoryDrawer() {
  renderHistoryDrawer();
  els.historyDrawer.hidden = false;
}

function closeHistoryDrawer() {
  els.historyDrawer.hidden = true;
}

function renderAll() {
  renderHeaderAndHero();
  renderMenu();
  renderRequestSection();
  if (!els.menuDetailModal.hidden) renderDetailModal();
  if (!els.cartDrawer.hidden) renderCartDrawer();
  if (!els.checkoutModal.hidden) renderCheckoutModal();
  if (!els.historyDrawer.hidden) renderHistoryDrawer();
}

function bindEvents() {
  // Login triggers
  [els.navLoginBtn, els.mobileLoginBtn, els.heroLoginBtn, els.cardLoginBtn, els.footerLoginBtn].forEach(
    (btn) => btn.addEventListener('click', openLoginModal),
  );
  els.cartChangeRoomBtn.addEventListener('click', openLoginModal);
  els.closeLoginBtn.addEventListener('click', closeLoginModal);

  els.residentRoom.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === '__custom__') {
      els.customRoomWrap.hidden = false;
      els.residentCustomRoom.focus();
    } else {
      els.customRoomWrap.hidden = true;
      const match = PONDOK_CAMAR_ROOMS.find((r) => r.room === val);
      if (match) els.residentFloor.value = match.floor;
    }
    els.errResidentRoom.hidden = true;
  });

  els.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const roomVal =
      els.residentRoom.value === '__custom__'
        ? els.residentCustomRoom.value.trim()
        : els.residentRoom.value;

    const validation = validateResidentLogin({
      name: els.residentName.value,
      roomNumber: roomVal,
      floor: els.residentFloor.value,
      phone: els.residentPhone.value,
    });

    els.errResidentName.hidden = !validation.errors.name;
    els.errResidentName.textContent = validation.errors.name || '';
    els.errResidentRoom.hidden = !validation.errors.roomNumber;
    els.errResidentRoom.textContent = validation.errors.roomNumber || '';
    els.errResidentPhone.hidden = !validation.errors.phone;
    els.errResidentPhone.textContent = validation.errors.phone || '';

    if (!validation.valid) return;

    state.resident = {
      name: els.residentName.value.trim(),
      roomNumber: roomVal,
      floor: els.residentFloor.value,
      phone: els.residentPhone.value.trim(),
      loggedInAt: new Date().toISOString(),
    };
    persistAll();
    closeLoginModal();
    renderAll();
    showToast(`Masuk sebagai ${state.resident.roomNumber} (${state.resident.name})`);
  });

  els.logoutBtn.addEventListener('click', () => {
    state.resident = null;
    persistAll();
    closeLoginModal();
    renderAll();
    showToast('Berhasil keluar dari profil kamar');
  });

  // Search, category & favorite filter
  els.menuSearchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  els.categoryTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (!tab) return;
    state.categoryFilter = tab.dataset.category;
    renderMenu();
  });

  els.favoriteFilterBtn.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    renderMenu();
  });

  els.resetFilterBtn.addEventListener('click', () => {
    state.categoryFilter = 'Semua';
    state.onlyFavorites = false;
    state.searchQuery = '';
    els.menuSearchInput.value = '';
    renderMenu();
  });

  // Menu quick-view modal
  els.closeDetailBtn.addEventListener('click', closeDetailModal);
  els.menuDetailModal.addEventListener('click', (e) => {
    if (e.target === els.menuDetailModal) closeDetailModal();
  });

  // Request menu WA
  els.waRequestMenu.addEventListener('input', (e) => {
    state.requestedMenu = e.target.value;
    renderRequestSection();
  });

  els.waRequestNotes.addEventListener('input', (e) => {
    state.requestNotes = e.target.value;
    renderRequestSection();
  });

  // Cart drawer
  els.openCartBtn.addEventListener('click', openCartDrawer);
  els.toastOpenCartBtn.addEventListener('click', openCartDrawer);
  els.closeCartBtn.addEventListener('click', closeCartDrawer);
  els.cartBrowseBtn.addEventListener('click', closeCartDrawer);
  document.querySelector('[data-close-cart="true"]').addEventListener('click', closeCartDrawer);

  els.clearCartBtn.addEventListener('click', () => {
    state.cart = [];
    state.orderNote = '';
    els.cartOrderNote.value = '';
    persistAll();
    renderAll();
  });

  els.cartOrderNote.addEventListener('input', (e) => {
    state.orderNote = e.target.value;
  });

  els.proceedCheckoutBtn.addEventListener('click', () => {
    closeCartDrawer();
    openCheckoutModal();
  });

  // Checkout modal
  els.closeCheckoutBtn.addEventListener('click', closeCheckoutModal);

  els.checkoutGuestRoom.addEventListener('change', (e) => {
    const match = PONDOK_CAMAR_ROOMS.find((r) => r.room === e.target.value);
    if (match) els.checkoutGuestFloor.value = match.floor;
  });

  els.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let activeResident = state.resident;

    if (!activeResident) {
      const validation = validateResidentLogin({
        name: els.checkoutGuestName.value,
        roomNumber: els.checkoutGuestRoom.value,
        floor: els.checkoutGuestFloor.value,
        phone: els.checkoutGuestPhone.value,
      });

      els.errCheckoutName.hidden = !validation.errors.name;
      els.errCheckoutName.textContent = validation.errors.name || '';
      els.errCheckoutPhone.hidden = !validation.errors.phone;
      els.errCheckoutPhone.textContent = validation.errors.phone || '';

      if (!validation.valid) return;

      activeResident = {
        name: els.checkoutGuestName.value.trim(),
        roomNumber: els.checkoutGuestRoom.value.trim(),
        floor: els.checkoutGuestFloor.value,
        phone: els.checkoutGuestPhone.value.trim(),
        loggedInAt: new Date().toISOString(),
      };
      state.resident = activeResident;
    }

    const paymentObj =
      PAYMENT_OPTIONS.find((opt) => opt.id === state.selectedPayment) ?? PAYMENT_OPTIONS[0];
    const newOrder = createOrderRecord({
      cart: state.cart,
      resident: activeResident,
      paymentMethod: paymentObj.id,
      paymentLabel: paymentObj.label,
      paymentSubOption: state.selectedSubOption || undefined,
      note: els.checkoutNote.value,
    });

    state.orders = [newOrder, ...state.orders];
    state.cart = [];
    state.orderNote = '';
    els.cartOrderNote.value = '';
    state.confirmedOrder = newOrder;
    persistAll();
    renderAll();
  });

  els.receiptHistoryBtn.addEventListener('click', () => {
    closeCheckoutModal();
    openHistoryDrawer();
  });

  // History drawer
  [els.navHistoryBtn, els.heroHistoryBtn, els.footerHistoryBtn].forEach((btn) =>
    btn.addEventListener('click', openHistoryDrawer),
  );
  els.closeHistoryBtn.addEventListener('click', closeHistoryDrawer);
  document.querySelector('[data-close-history="true"]').addEventListener('click', closeHistoryDrawer);

  els.scopeAllBtn.addEventListener('click', () => {
    state.historyScope = 'all';
    renderHistoryDrawer();
  });

  els.scopeRoomBtn.addEventListener('click', () => {
    state.historyScope = 'room';
    renderHistoryDrawer();
  });

  els.clearHistoryBtn.addEventListener('click', () => {
    state.orders = [];
    persistAll();
    renderAll();
  });

  // Close overlays with Escape
  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!els.checkoutModal.hidden) closeCheckoutModal();
    else if (!els.menuDetailModal.hidden) closeDetailModal();
    else if (!els.cartDrawer.hidden) closeCartDrawer();
    else if (!els.historyDrawer.hidden) closeHistoryDrawer();
    else if (!els.loginModal.hidden) closeLoginModal();
  });
}

populateRoomSelects();
bindEvents();
renderAll();
