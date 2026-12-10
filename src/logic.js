import { WHATSAPP_ADMIN_NUMBER } from './data.js';

// Kunci penyimpanan data di localStorage browser
export const STORAGE_KEYS = {
  RESIDENT: 'pondok_camar_resident_v1',
  CART: 'pondok_camar_cart_v1',
  ORDERS: 'pondok_camar_orders_v1',
};

// Format angka ke format mata uang Rupiah
export function formatRupiah(amount) {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp ${safeAmount.toLocaleString('id-ID')}`;
}

// Fungsi pengelolaan keranjang belanja (tambah, ubah jumlah, hapus, dan hitung total)

export function addItemToCart(cart, item) {
  const existing = cart.find((entry) => entry.item.id === item.id);
  if (existing) {
    return cart.map((entry) =>
      entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
    );
  }
  return [...cart, { item, quantity: 1 }];
}

export function updateCartItemQty(cart, itemId, delta) {
  return cart
    .map((entry) =>
      entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry,
    )
    .filter((entry) => entry.quantity > 0);
}

export function removeItemFromCart(cart, itemId) {
  return cart.filter((entry) => entry.item.id !== itemId);
}

export function calculateCartSummary(cart) {
  const itemCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;
  return { itemCount, subtotal, deliveryFee, total };
}

// Hitung berapa kali tiap menu pernah dipesan dari riwayat transaksi
export function getMenuOrderCounts(orders = []) {
  const counts = {};
  for (const order of orders) {
    if (!Array.isArray(order?.items)) continue;
    for (const entry of order.items) {
      const id = entry?.item?.id;
      const qty = Number(entry?.quantity) || 0;
      if (id && qty > 0) {
        counts[id] = (counts[id] || 0) + qty;
      }
    }
  }
  return counts;
}

// Filter daftar menu berdasarkan kategori, kata kunci pencarian, dan tombol favorit
export function filterMenuItems(items, category, query, options = {}) {
  const normalizedQuery = (query || '').trim().toLowerCase();
  const { onlyFavorites = false, orders = [] } = options;
  const orderCounts = getMenuOrderCounts(orders);

  const filtered = items.filter((item) => {
    const matchesCategory = category === 'Semua' || item.category === category;
    if (!matchesCategory) return false;

    if (onlyFavorites) {
      const isPopular = Boolean(item.isFavorite) || (orderCounts[item.id] || 0) > 0;
      if (!isPopular) return false;
    }

    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      (item.tag || '').toLowerCase().includes(normalizedQuery)
    );
  });

  if (!onlyFavorites) {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const diff = (orderCounts[b.id] || 0) - (orderCounts[a.id] || 0);
    if (diff !== 0) return diff;
    return Number(Boolean(b.isFavorite)) - Number(Boolean(a.isFavorite));
  });
}

// Validasi form data penghuni kos (nama, kamar, lantai, nomor WA)
export function validateResidentLogin(input) {
  const errors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Isi nama kamu dulu ya (minimal 2 huruf).';
  }
  if (!input.roomNumber || !input.roomNumber.trim()) {
    errors.roomNumber = 'Pilih atau tulis nomor kamar kos kamu.';
  }
  if (!input.floor || !input.floor.trim()) {
    errors.floor = 'Pilih lantai kamar kamu dulu.';
  }
  const cleanPhone = String(input.phone || '').replace(/\D/g, '');
  if (!cleanPhone || cleanPhone.length < 9) {
    errors.phone = 'Isi nomor WA yang aktif ya (minimal 9 digit).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createOrderRecord(params) {
  const now = params.now ?? new Date();
  const summary = calculateCartSummary(params.cart);
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const pad = (n) => String(n).padStart(2, '0');
  const orderId = `PC-${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(
    now.getMinutes(),
  )}-${randomSuffix}`;

  return {
    id: orderId,
    createdAt: now.toISOString(),
    resident: params.resident,
    items: params.cart.map((entry) => ({ ...entry })),
    subtotal: summary.subtotal,
    deliveryFee: summary.deliveryFee,
    total: summary.total,
    paymentMethod: params.paymentMethod,
    paymentLabel: params.paymentLabel,
    paymentSubOption: params.paymentSubOption,
    note: (params.note || '').trim(),
    status: 'Diproses Dapur',
  };
}

// Buat format pesan dan tautan WhatsApp untuk request menu di luar daftar
export function buildWhatsAppRequestMessage(params = {}) {
  const senderName = params.resident?.name?.trim() || '[Nama Kamu]';
  const senderRoom = params.resident
    ? `${params.resident.roomNumber} (${params.resident.floor})`
    : '[Nomor Kamar Pondok Camar]';
  const menuText = params.requestedMenu?.trim() || '[Menu yang pengen di-request]';
  const noteText = params.notes?.trim() || '-';

  return [
    'Halo Admin Dapur Pondok Camar,',
    'Aku anak kos Pondok Camar mau nitip request menu dong:',
    '',
    `Nama: ${senderName}`,
    `Kamar: ${senderRoom}`,
    `Request Menu: ${menuText}`,
    `Catatan / Porsi: ${noteText}`,
    '',
    'Makasih banyak ya!',
  ].join('\n');
}

export function buildWhatsAppRequestUrl(params = {}) {
  const targetPhone = params.phone ?? WHATSAPP_ADMIN_NUMBER;
  const message = buildWhatsAppRequestMessage(params);
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderConfirmUrl(order) {
  const itemLines = order.items
    .map(
      (entry) =>
        `- ${entry.item.name} (${entry.quantity}x) = ${formatRupiah(entry.item.price * entry.quantity)}`,
    )
    .join('\n');

  const message = [
    `Halo Admin Dapur Pondok Camar, mau konfirmasi pesanan *${order.id}* nih:`,
    '',
    `Pemesan: ${order.resident.name}`,
    `Kamar: ${order.resident.roomNumber} (${order.resident.floor}), Pondok Camar`,
    `Bayar pakai: ${order.paymentLabel}${order.paymentSubOption ? ` (${order.paymentSubOption})` : ''}`,
    '',
    'Detail Pesanan:',
    itemLines,
    `Total: ${formatRupiah(order.total)} (Gratis Ongkir Kos)`,
    order.note ? `Catatan: ${order.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${WHATSAPP_ADMIN_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Simpan dan muat data JSON dengan aman ke localStorage
export function safeLoadStorage(storage, key, fallback) {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeSaveStorage(storage, key, value) {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues
  }
}
