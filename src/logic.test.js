import assert from 'node:assert/strict';
import test from 'node:test';
import { KOST_INFO, MENU_ITEMS } from './data.js';
import {
  addItemToCart,
  buildWhatsAppOrderConfirmUrl,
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

test('every menu item has a strictly unique image path', () => {
  const images = MENU_ITEMS.map((item) => item.image);
  const uniqueImages = new Set(images);
  assert.equal(uniqueImages.size, MENU_ITEMS.length);
});

test('formatRupiah formats Indonesian currency without decimals', () => {
  assert.equal(formatRupiah(18000), 'Rp 18.000');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('cart operations add, increment, decrement, remove, and summarize totals', () => {
  const firstItem = MENU_ITEMS[0];
  const secondItem = MENU_ITEMS[5];

  let cart = addItemToCart([], firstItem);
  cart = addItemToCart(cart, firstItem);
  cart = addItemToCart(cart, secondItem);

  let summary = calculateCartSummary(cart);
  assert.equal(summary.itemCount, 3);
  assert.equal(summary.subtotal, firstItem.price * 2 + secondItem.price);
  assert.equal(summary.deliveryFee, 0);
  assert.equal(summary.total, summary.subtotal);

  cart = updateCartItemQty(cart, firstItem.id, -1);
  summary = calculateCartSummary(cart);
  assert.equal(summary.itemCount, 2);

  cart = updateCartItemQty(cart, firstItem.id, -1);
  assert.equal(cart.length, 1);

  cart = removeItemFromCart(cart, secondItem.id);
  assert.equal(cart.length, 0);
});

test('validateResidentLogin checks required Pondok Camar resident fields', () => {
  const invalid = validateResidentLogin({
    name: 'A',
    roomNumber: '',
    floor: 'Lantai 1',
    phone: '123',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.roomNumber);
  assert.ok(invalid.errors.phone);

  const valid = validateResidentLogin({
    name: 'Raka Pratama',
    roomNumber: 'Kamar 12',
    floor: 'Lantai 2',
    phone: '081234567890',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppRequestUrl targets 6281395404866 with resident room template', () => {
  const url = buildWhatsAppRequestUrl({
    resident: {
      name: 'Dinda',
      roomNumber: 'Kamar 07',
      floor: 'Lantai 1',
      phone: '081299887766',
      loggedInAt: '2026-12-10T05:00:00.000Z',
    },
    requestedMenu: 'Seblak Ceker',
    notes: 'Pedas sedang',
  });

  assert.ok(url.startsWith('https://wa.me/6281395404866?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Dinda/);
  assert.match(decoded, /Kamar 07 \(Lantai 1\)/);
  assert.match(decoded, /Seblak Ceker/);
  assert.match(decoded, /Pedas sedang/);
});

test('createOrderRecord and buildWhatsAppOrderConfirmUrl generate consistent order details', () => {
  const resident = {
    name: 'Budi Santoso',
    roomNumber: 'Kamar 14',
    floor: 'Lantai 2',
    phone: '081234567890',
    loggedInAt: '2026-12-10T05:00:00.000Z',
  };
  const cart = addItemToCart([], MENU_ITEMS[0]);
  const order = createOrderRecord({
    cart,
    resident,
    paymentMethod: 'qris',
    paymentLabel: 'QRIS Instan',
    note: 'Jangan terlalu pedas',
    now: new Date('2026-12-10T12:30:00.000Z'),
  });

  assert.ok(order.id.startsWith('PC-'));
  assert.equal(order.total, MENU_ITEMS[0].price);
  assert.equal(order.status, 'Diproses Dapur');

  const waUrl = buildWhatsAppOrderConfirmUrl(order);
  const decoded = decodeURIComponent(waUrl.split('?text=')[1]);
  assert.match(decoded, /Kamar 14/);
  assert.match(decoded, /QRIS Instan/);
  assert.match(decoded, /Jangan terlalu pedas/);
});

test('filterMenuItems filters by category and search query', () => {
  assert.equal(filterMenuItems(MENU_ITEMS, 'Semua', '').length, 13);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Makanan Berat', '').length, 4);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Camilan', '').length, 2);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Snack Warung', '').length, 5);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Minuman', '').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Air Galon', '').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Semua', 'soto').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Semua', 'galon').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Camilan', 'gorengan').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Camilan', 'gorengan')[0].price, 5000);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Snack Warung', 'balado').length, 1);
  assert.equal(filterMenuItems(MENU_ITEMS, 'Camilan', 'soto').length, 0);

  // Favorite / Paling Sering Dipesan filter
  const favDefault = filterMenuItems(MENU_ITEMS, 'Semua', '', { onlyFavorites: true });
  assert.equal(favDefault.length, 6);
  assert.equal(
    filterMenuItems(MENU_ITEMS, 'Camilan', '', { onlyFavorites: true }).length,
    1,
  );

  // Boosts user's most-ordered items to the front
  const soto = MENU_ITEMS.find((m) => m.id === 'soto-ayam-lamongan');
  const mockOrders = [{ items: [{ item: soto, quantity: 3 }] }];
  assert.deepEqual(getMenuOrderCounts(mockOrders), { 'soto-ayam-lamongan': 3 });
  const favWithHistory = filterMenuItems(MENU_ITEMS, 'Semua', '', {
    onlyFavorites: true,
    orders: mockOrders,
  });
  assert.equal(favWithHistory[0].id, 'soto-ayam-lamongan');
  assert.equal(favWithHistory.length, 7);
});

test('safeLoadStorage and safeSaveStorage roundtrip JSON safely', () => {
  const backing = new Map();
  const mockStorage = {
    getItem: (k) => backing.get(k) ?? null,
    setItem: (k, v) => {
      backing.set(k, v);
    },
  };

  safeSaveStorage(mockStorage, 'test_key', { room: 'Kamar 05' });
  const loaded = safeLoadStorage(mockStorage, 'test_key', { room: '' });
  assert.deepEqual(loaded, { room: 'Kamar 05' });

  backing.set('corrupt', '{not-json');
  assert.deepEqual(safeLoadStorage(mockStorage, 'corrupt', { ok: true }), { ok: true });
});

test('KOST_INFO includes Pondok Camar 1 Bandung address and Google Maps URL', () => {
  assert.equal(KOST_INFO.name, 'Pondok Camar 1');
  assert.match(KOST_INFO.address, /Gg\. Bp Hari/i);
  assert.match(KOST_INFO.address, /Bandung/i);
  assert.equal(KOST_INFO.mapsUrl, 'https://maps.app.goo.gl/tBzY25RsFEpVSzMX6');
  assert.match(KOST_INFO.embedUrl, /output=embed/);
});
