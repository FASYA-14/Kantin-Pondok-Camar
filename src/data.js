// Kontak WhatsApp dan informasi lokasi Pondok Camar 1
export const WHATSAPP_ADMIN_NUMBER = '6281395404866';
export const WHATSAPP_DISPLAY_NUMBER = '0813-9540-4866';

export const KOST_INFO = {
  name: 'Pondok Camar 1',
  address: 'Gg. Bp Hari, Ledeng, Kec. Cidadap, Kota Bandung, Jawa Barat 40143',
  mapsUrl: 'https://maps.app.goo.gl/tBzY25RsFEpVSzMX6',
  embedUrl:
    'https://www.google.com/maps?q=Pondok+Camar+1,+Gg.+Bp+Hari,+Ledeng,+Kec.+Cidadap,+Kota+Bandung,+Jawa+Barat+40143&t=&z=16&ie=UTF8&iwloc=&output=embed',
};

// Daftar kamar kos per lantai (Lt. 1 - Lt. 3)
export const PONDOK_CAMAR_ROOMS = [
  { room: 'Kamar 01', floor: 'Lantai 1' },
  { room: 'Kamar 02', floor: 'Lantai 1' },
  { room: 'Kamar 03', floor: 'Lantai 1' },
  { room: 'Kamar 04', floor: 'Lantai 1' },
  { room: 'Kamar 05', floor: 'Lantai 1' },
  { room: 'Kamar 06', floor: 'Lantai 1' },
  { room: 'Kamar 07', floor: 'Lantai 1' },
  { room: 'Kamar 08', floor: 'Lantai 1' },
  { room: 'Kamar 09', floor: 'Lantai 2' },
  { room: 'Kamar 10', floor: 'Lantai 2' },
  { room: 'Kamar 11', floor: 'Lantai 2' },
  { room: 'Kamar 12', floor: 'Lantai 2' },
  { room: 'Kamar 13', floor: 'Lantai 2' },
  { room: 'Kamar 14', floor: 'Lantai 2' },
  { room: 'Kamar 15', floor: 'Lantai 2' },
  { room: 'Kamar 16', floor: 'Lantai 2' },
  { room: 'Kamar 17', floor: 'Lantai 3' },
  { room: 'Kamar 18', floor: 'Lantai 3' },
  { room: 'Kamar 19', floor: 'Lantai 3' },
  { room: 'Kamar 20', floor: 'Lantai 3' },
];

// Katalog menu kantin dan snack warung Pondok Camar
export const MENU_ITEMS = [
  {
    id: 'ayam-geprek-matah',
    name: 'Nasi Ayam Geprek Sambal Matah',
    category: 'Makanan Berat',
    price: 18000,
    prepMinutes: 12,
    description:
      'Ayam crispy digeprek anget pake sambal matah seger, nasi pulen, plus lalapan timun.',
    image: '/src/assets/images/food_ayam_geprek_matah_1796908364384.jpg',
    tag: 'Favorit Anak Kos',
    isFavorite: true,
  },
  {
    id: 'nasi-goreng-kampung',
    name: 'Nasi Goreng Kampung Telur Ceplok',
    category: 'Makanan Berat',
    price: 17000,
    prepMinutes: 10,
    description:
      'Nasgor bumbu rumahan gurih pake telur ceplok, acar timun, dan kerupuk udang.',
    image: '/src/assets/images/food_nasi_goreng_kampung_1796908363480.jpg',
    tag: 'Porsi Kenyang',
    isFavorite: true,
  },
  {
    id: 'mie-tektek-kuah',
    name: 'Mie Tek-Tek Kuah Spesial',
    category: 'Makanan Berat',
    price: 16000,
    prepMinutes: 10,
    description:
      'Mie kuning kuah anget gurih isi suwiran ayam, telur rebus, sawi, dan taburan bawang goreng.',
    image: '/src/assets/images/food_mie_tektek_kuah_1796908362946.jpg',
    tag: 'Pas Buat Malam',
    isFavorite: false,
  },
  {
    id: 'soto-ayam-lamongan',
    name: 'Soto Ayam Lamongan Koya',
    category: 'Makanan Berat',
    price: 19000,
    prepMinutes: 10,
    description:
      'Soto kuah kuning seger pake ayam suwir, soun, telur, bubuk koya gurih, jeruk nipis, dan sambel.',
    image: '/src/assets/images/food_soto_ayam_lamongan_1796908364425.jpg',
    tag: 'Anget & Seger',
    isFavorite: false,
  },
  {
    id: 'gorengan-hangat-4',
    name: 'Gorengan Hangat (4 Buah)',
    category: 'Camilan',
    price: 5000,
    prepMinutes: 5,
    description:
      'Dapet 4 gorengan campur yang baru diangkat (bakwan, tahu isi, tempe, pisang goreng) plus cabai rawit.',
    image: '/src/assets/images/food_gorengan_campur_1796913595292.jpg',
    tag: '5rb Dapat 4',
    isFavorite: true,
  },
  {
    id: 'pisang-bakar-keju',
    name: 'Pisang Bakar Keju Cokelat',
    category: 'Camilan',
    price: 12000,
    prepMinutes: 8,
    description:
      'Pisang kepok bakar mentega yang manis, dikasih parutan keju cheddar dan meses cokelat di atasnya.',
    image: '/src/assets/images/food_pisang_bakar_keju_1796908364437.jpg',
    tag: 'Temen Nugas',
    isFavorite: false,
  },
  {
    id: 'es-teh-tarik-aren',
    name: 'Es Teh Tarik Susu Gula Aren',
    category: 'Minuman',
    price: 10000,
    prepMinutes: 5,
    description:
      'Teh tarik dingin yang creamy campur susu evaporasi dan gula aren asli, seger buat siang-siang.',
    image: '/src/assets/images/drink_es_teh_tarik_aren_1796908365892.jpg',
    tag: 'Dingin Seger',
    isFavorite: true,
  },
  {
    id: 'keripik-singkong-balado',
    name: 'Keripik Singkong Balado Pedas',
    category: 'Snack Warung',
    price: 6000,
    prepMinutes: 3,
    description:
      'Keripik singkong renyah bumbu balado merah manis pedas ala warung, enak buat nyemil di kamar.',
    image: '/src/assets/images/snack_keripik_singkong_balado_1796911535313.jpg',
    tag: 'Manis Pedas',
    isFavorite: false,
  },
  {
    id: 'makaroni-bantet-pedas',
    name: 'Makaroni Bantet Daun Jeruk',
    category: 'Snack Warung',
    price: 5000,
    prepMinutes: 3,
    description:
      'Makaroni goreng renyah gurih pake bubuk cabai dan wangi daun jeruk, temen wajib pas begadang.',
    image: '/src/assets/images/snack_makaroni_bantet_pedas_1796911535792.jpg',
    tag: 'Laris di Warung',
    isFavorite: true,
  },
  {
    id: 'kacang-pilus-sukro',
    name: 'Kacang Atom & Pilus Sukro',
    category: 'Snack Warung',
    price: 5000,
    prepMinutes: 3,
    description:
      'Paket jajan warung isi kacang atom gurih sama pilus renyah, cocok buat temen nonton atau ngobrol.',
    image: '/src/assets/images/snack_kacang_pilus_sukro_1796911535704.jpg',
    tag: 'Gurih Renyah',
    isFavorite: false,
  },
  {
    id: 'wafer-cokelat-biskuit',
    name: 'Wafer Cokelat & Biskuit Krim',
    category: 'Snack Warung',
    price: 7000,
    prepMinutes: 3,
    description:
      'Isi wafer cokelat sama biskuit susu kemasan warung, lumayan banget buat ganjal laper malem-malem.',
    image: '/src/assets/images/snack_wafer_cokelat_biskuit_1796911536519.jpg',
    tag: 'Jajan Warung',
    isFavorite: false,
  },
  {
    id: 'kerupuk-seblak-kering',
    name: 'Kerupuk Seblak Kering Kencur',
    category: 'Snack Warung',
    price: 6000,
    prepMinutes: 3,
    description:
      'Kerupuk seblak bantat pedes gurih wangi kencur khas warung kos, sekali makan susah berenti.',
    image: '/src/assets/images/snack_seblak_kering_kencur_1796911536879.jpg',
    tag: 'Pedas Nagih',
    isFavorite: false,
  },
  {
    id: 'air-galon-isi-ulang',
    name: 'Air Galon Isi Ulang (19 Liter)',
    category: 'Air Galon',
    price: 7000,
    prepMinutes: 10,
    description:
      'Air minum galon isi ulang bersih 19 liter tutup segel baru, gratis dianter sekaligus dipasang ke dispenser.',
    image: '/src/assets/images/drink_air_galon_isi_ulang_1796911535874.jpg',
    tag: 'Tukar Galon',
    isFavorite: true,
  },
];

export const PAYMENT_OPTIONS = [
  {
    id: 'qris',
    label: 'QRIS Instan',
    shortDesc: 'Tinggal scan pake m-banking atau e-wallet',
    subOptions: ['QRIS Dapur Pondok Camar (NMID: ID10202604866)'],
    instruction: 'Scan QRIS pas checkout, nanti tinggal tunjukin bukti bayarnya waktu diantar ke kamar.',
  },
  {
    id: 'ewallet',
    label: 'E-Wallet',
    shortDesc: 'GoPay, OVO, DANA, atau ShopeePay',
    subOptions: [
      'GoPay — 081395404866',
      'DANA — 081395404866',
      'OVO — 081395404866',
      'ShopeePay — 081395404866',
    ],
    instruction: 'Transfer sesuai totalnya ke nomor di atas (a.n. Ibu Kos Pondok Camar).',
  },
  {
    id: 'bank_transfer',
    label: 'Transfer Bank',
    shortDesc: 'BCA, Mandiri, atau BRI',
    subOptions: [
      'BCA — 4866 0192 83 (a.n. Dapur Pondok Camar)',
      'Mandiri — 1370 0048 6612 9 (a.n. Dapur Pondok Camar)',
      'BRI — 0029 0104 8665 301 (a.n. Dapur Pondok Camar)',
    ],
    instruction: 'Transfer ke rekening di atas terus simpen buktinya buat ditunjukin pas pesanan datang.',
  },
  {
    id: 'cod',
    label: 'COD Kamar (Bayar di Tempat)',
    shortDesc: 'Bayar cash pas makanan nyampe kamar',
    subOptions: ['Siapin uang pas ya pas makanan diantar'],
    instruction: 'Pesanan langsung dibikinin, bayarnya nanti tunai aja pas sampai depan kamar.',
  },
];

export const QUICK_MENU_REQUESTS = [
  'Nasi Padang Rendang + Daun Singkong',
  'Indomie Nyemek Telur Kornet',
  'Seblak Ceker Pedas Level 2',
  'Es Kopi Susu Gula Aren',
  'Paket Hemat Ayam Bakar Madu',
];
