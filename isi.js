// ISI DI SINI. Cukup ubah berkas ini, halamannya ikut berubah.
// Yang dikosongkan tidak tampil: harga jadi "Harga menyusul", tombol pesan tidak muncul.
window.NORMAN = {
  // Harga dalam rupiah. null artinya belum ditentukan.
  harga: {
    teguk:   { langsung: 12000, shopeefood: 16000 },
    seruput: { langsung: 12000, shopeefood: 16000 },
    kunyah:  { langsung: 12000, shopeefood: 16000 },
    ketan:   { langsung: null, shopeefood: null },
    // Air tebu Asya. Kalau dikosongkan, tidak bisa dipilih di nota pesanan.
    tebuMurni: { langsung: 10000, shopeefood: null },
    tebuLemon: { langsung: 10000, shopeefood: null },
  },

  // Nomor WhatsApp untuk pesanan. Contoh: '081234567890'
  whatsapp: '081220743606',

  // Tautan toko di ShopeeFood. Contoh: 'https://shopee.co.id/...'
  shopeefood: '',

  // Jam buka, ditulis bebas. Contoh: 'Senin sampai Sabtu, 10.00 sampai 17.00'
  jam: '',
}
