# agendaKelas

Aplikasi web sederhana untuk menampilkan, mencari, dan memfilter jadwal pelajaran kelas.

**Kontributor:** Mochammad Hizba Detsyana, Denisyal Hendra Putra

## Fitur

- **Tabel Jadwal Pelajaran**: Menampilkan daftar jadwal lengkap yang berisi hari, mata pelajaran, dan jam berlaku.
- **Pencarian Real-time**: Mencari jadwal secara langsung berdasarkan kata kunci hari atau nama pelajaran.
- **Filter Hari**: Menyaring jadwal berdasarkan hari tertentu (dropdown diisi otomatis dari data).
- **Filter Pelajaran**: Menyaring jadwal berdasarkan mata pelajaran tertentu (dropdown diisi otomatis dari data).
- **Pesan Kosong**: Menampilkan keterangan `"Tidak ada jadwal yang cocok"` apabila hasil pencarian/filter tidak ditemukan.

## Struktur Project

```text
agendaKelas/
├── javascript/
│   ├── data.js      # Data jadwal pelajaran
│   └── main.js      # Logika tampilan, pencarian, dan filter
├── stylesheets/
│   └── style.css    # Styling halaman
└── views/
    └── index.html   # Halaman utama aplikasi
```

## Cara Menjalankan

Buka file `views/index.html` langsung di browser.
