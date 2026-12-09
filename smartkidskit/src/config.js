/*
 * Konfigurasi buku — Smart Kids Kit · Teman Ummi
 * Satu e-course berisi buku utama (Bab 1–12) dan tiga minibook pendamping.
 * - chapters: urutan bab di sidebar. Bab tanpa `file` tampil sebagai "Segera hadir".
 * - Bab minibook diberi `book` (kunci di `books`). Labelnya jadi "Gawai · Bab 2", dan tulisan
 *   "Bab 2" di dalam minibook menaut ke bab minibook itu sendiri ("Bab 3 ebook utama" → buku utama).
 * - Daftar bertanda "- [ ]" di naskah (mis. "Alat untuk Bunda/Ayah") OTOMATIS menjadi checklist.
 * - checklists: tambahan — judul ### (atau judul subbab ##) yang daftar pertamanya dijadikan
 *   checklist interaktif. Tulis `heading` persis sama dengan judul di file markdown.
 *   `kind: "self"` = cek diri (tidak dihitung sebagai progres). `hint` = petunjuk singkat.
 *   `alert` = pesan yang muncul bila ada item yang dicentang; `tone: "danger"` = warna peringatan.
 */
window.BOOK_CONFIG = {
  title: "Smart Kids Kit",
  subtitle: "Teman Ummi",
  tagline: "Menemani Bunda mendampingi ananda usia 4–10 tahun: dunia bermain, sekolah, dan pertemanan.",
  storageKey: "teman-ummi-smartkidskit-v1",
  // Tampilkan "Catatan penulis" (kotak kuning). Ubah ke false sebelum dirilis.
  showEditorNotes: false,
  // Nomor versi yang tampil di footer, sidebar, dan hasil cetak. Naikkan setiap rilis.
  version: "0.1",
  disclaimerLinks: [
    { chapter: "pembuka", after: "Buku ini tidak menggantikan" },
  ],
  books: {
    gawai: { tag: "Gawai", title: "Minibook Ananda dan Gawai" },
    ayah: { tag: "Ayah", title: "Minibook Ayah, Teladan Pertama Ananda" },
    bullying: { tag: "Bullying", title: "Minibook Lindungi Ananda dari Bullying" },
  },
  parts: [
    { title: "Dunia Bermain dan Belajar (4–6 tahun)", chapters: ["bab-1", "bab-2", "bab-3", "bab-4", "bab-5", "bab-6"] },
    { title: "Dunia Sekolah dan Pertemanan (7–10 tahun)", chapters: ["bab-7", "bab-8", "bab-9", "bab-10", "bab-11", "bab-12"] },
    { title: "Penutup & Lampiran", chapters: ["penutup", "lampiran"], unnumbered: true },
    { title: "Ananda dan Gawai", minibook: true, chapters: ["gawai", "gawai-1", "gawai-2", "gawai-3", "gawai-4", "gawai-5"] },
    { title: "Ayah, Teladan Pertama Ananda", minibook: true, chapters: ["ayah", "ayah-1", "ayah-2", "ayah-3", "ayah-4", "ayah-5"] },
    { title: "Lindungi Ananda dari Bullying", minibook: true, chapters: ["bullying", "bullying-1", "bullying-2", "bullying-3", "bullying-4", "bullying-5", "bullying-6"] },
  ],
  chapters: [
    {
      id: "pembuka",
      file: "pembuka.md",
      num: 0,
      label: "Pembuka",
      navTitle: "Surat, cara membaca & peta",
      deck: "Surat dari Ummi, cara memakai buku ini, dan peta perjalanan Bunda sesuai usia ananda.",
    },
    { id: "bab-1", file: "bab-1.md", navTitle: "Tantrum, takut & marah" },
    { id: "bab-2", file: "bab-2.md", navTitle: "Mandiri sedikit demi sedikit" },
    { id: "bab-3", file: "bab-3.md", navTitle: "Iman & menjaga tubuh" },
    { id: "bab-4", file: "bab-4.md", navTitle: "Layar pertama" },
    { id: "bab-5", file: "bab-5.md", navTitle: "Siap masuk SD" },
    { id: "bab-6", file: "bab-6.md", navTitle: "Makan, tidur & bergerak" },
    { id: "bab-7", file: "bab-7.md", navTitle: "Awal SD & kebiasaan belajar" },
    { id: "bab-8", file: "bab-8.md", navTitle: "Teman, konflik & saudara" },
    { id: "bab-9", file: "bab-9.md", navTitle: "Gawai, game & internet" },
    { id: "bab-10", file: "bab-10.md", navTitle: "Menjaga diri di sekolah & luar rumah" },
    { id: "bab-11", file: "bab-11.md", navTitle: "Ibadah yang dicintai" },
    { id: "bab-12", file: "bab-12.md", navTitle: "Menjelang praremaja" },
    {
      id: "penutup",
      file: "penutup.md",
      num: 13,
      label: "Penutup",
      navTitle: "Surat penutup dari Ummi",
      deck: "Menoleh ke belakang, bersyukur, lalu bersiap menemani ananda memasuki masa praremaja.",
    },
    {
      id: "lampiran",
      file: "lampiran.md",
      num: 14,
      label: "Lampiran",
      navTitle: "Rangkuman, tonggak & nomor penting",
      deck: "Ringkasan alat per fase, catatan tonggak perkembangan, imunisasi usia sekolah, nomor penting, dan sumber rujukan.",
    },

    /* ---------- Minibook 1 ---------- */
    {
      id: "gawai", file: "gawai.md", num: 0, label: "Pengantar", book: "gawai",
      navTitle: "Pengantar minibook",
      deck: "Panduan praktis supaya gawai menjadi alat yang membantu, bukan yang menguasai keluarga.",
    },
    { id: "gawai-1", file: "gawai-1.md", book: "gawai", navTitle: "Berapa lama yang wajar?",
      checklists: [{ heading: "1.6 Tanda waktu layar mulai berlebihan", kind: "self", tone: "danger", hint: "Cek diri: centang yang Bunda lihat pada ananda.", alert: "Tidak apa-apa, Bunda. Beberapa tanda ini bisa dikurangi pelan-pelan dengan langkah di Bab 5 minibook ini. Bila Bunda khawatir, bicarakan dengan dokter anak atau psikolog anak." }] },
    { id: "gawai-2", file: "gawai-2.md", book: "gawai", navTitle: "Kesepakatan Gawai Keluarga" },
    { id: "gawai-3", file: "gawai-3.md", book: "gawai", navTitle: "Game, YouTube & media sosial" },
    { id: "gawai-4", file: "gawai-4.md", book: "gawai", navTitle: "Pagar digital" },
    { id: "gawai-5", file: "gawai-5.md", book: "gawai", navTitle: "Mengurangi tanpa perang" },

    /* ---------- Minibook 2 ---------- */
    {
      id: "ayah", file: "ayah.md", num: 0, label: "Pengantar", book: "ayah",
      navTitle: "Pengantar minibook",
      deck: "Untuk Ayah: hadir sepenuh hati di masa emas ananda, walau waktunya terbatas.",
    },
    { id: "ayah-1", file: "ayah-1.md", book: "ayah", navTitle: "Kenapa kehadiran Ayah penting" },
    { id: "ayah-2", file: "ayah-2.md", book: "ayah", navTitle: "Ayah sebagai teladan" },
    { id: "ayah-3", file: "ayah-3.md", book: "ayah", navTitle: "Ayah dan putrinya" },
    { id: "ayah-4", file: "ayah-4.md", book: "ayah", navTitle: "Ayah dan putranya" },
    { id: "ayah-5", file: "ayah-5.md", book: "ayah", navTitle: "Sibuk tapi tetap hadir" },

    /* ---------- Minibook 3 ---------- */
    {
      id: "bullying", file: "bullying.md", num: 0, label: "Pengantar", book: "bullying",
      navTitle: "Pengantar minibook",
      deck: "Mengenali, menangani, dan mencegah bullying di sekolah maupun di rumah.",
    },
    { id: "bullying-1", file: "bullying-1.md", book: "bullying", navTitle: "Mengenal bullying",
      checklists: [{ heading: "1.5 Kenali tanda-tanda ananda dirundung", kind: "self", tone: "danger", hint: "Cek diri: centang tanda yang Bunda lihat, lalu catat tanggalnya.", alert: "Satu tanda belum tentu berarti bullying. Bila beberapa tanda muncul bersamaan lebih dari dua minggu, ajak ananda bicara dengan tenang (Bab 5). Bila ada luka atau ananda tampak sangat tertekan, hubungi psikolog anak, konselor sekolah, atau SAPA 129." }] },
    { id: "bullying-2", file: "bullying-2.md", book: "bullying", navTitle: "Bullying di sekolah" },
    { id: "bullying-3", file: "bullying-3.md", book: "bullying", navTitle: "Bullying di dalam keluarga" },
    { id: "bullying-4", file: "bullying-4.md", book: "bullying", navTitle: "Kisah-kisah untuk direnungkan" },
    { id: "bullying-5", file: "bullying-5.md", book: "bullying", navTitle: "Korban, pelaku, atau penonton" },
    { id: "bullying-6", file: "bullying-6.md", book: "bullying", navTitle: "Rumah, benteng pertama" },
  ],
};
