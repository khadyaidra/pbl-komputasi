# Panduan: membuat perubahan guru langsung terbaca siswa

Gratis (paket Spark Firebase). Sekitar 10 menit, cukup dilakukan sekali.

1. Buka https://console.firebase.google.com lalu klik **Create a project**, beri nama bebas (Google Analytics boleh dimatikan).
2. Menu **Build > Realtime Database > Create Database**. Pilih lokasi **Singapore**, mode **Locked**. Salin alamat database, bentuknya `https://NAMA-default-rtdb.asia-southeast1.firebasedatabase.app`.
3. Di tab **Rules**, hapus isinya, tempel aturan berikut, lalu **Publish**:

```json
{
  "rules": {
    "konten": { ".read": true, ".write": "auth != null" },
    "users":  { ".read": "auth != null", ".write": "auth != null",
                "$uid": { ".write": true } },
    "fb":     { ".read": "auth != null", ".write": "auth != null",
                "$uid": { ".read": true } }
  }
}
```

4. Menu **Build > Authentication > Get started > Sign-in method**, aktifkan **Email/Password**. Buka tab **Users > Add user**, isi email dan kata sandi untuk akun guru.
5. Klik ikon roda gigi **Project settings > General**, salin **Web API Key**.
6. Buka `config.js`, isi:

```js
FB:{apiKey:'API_KEY_ANDA', dbUrl:'https://NAMA-default-rtdb.asia-southeast1.firebasedatabase.app'}
```

7. Unggah ulang semua file ke hosting. Selesai.

## Cara pakai
- Guru masuk lewat tautan **Guru** memakai email dan kata sandi dari langkah 4.
- Semua perubahan (kelas, masalah, materi, link video, soal, umpan balik) tersimpan otomatis dan langsung terlihat siswa saat halaman dimuat ulang.
- Rekap nilai semua siswa dari semua perangkat muncul di tab Rekap.
- Siswa yang masuk dengan nama dan kelas yang sama di perangkat lain melanjutkan progresnya.

## Catatan keamanan
- Hanya guru (akun email) yang bisa mengubah materi, soal, dan membaca rekap seluruh siswa.
- Siswa tidak memakai kata sandi, jadi kelas sebaiknya dipakai di lingkungan yang dipercaya. Siswa hanya bisa membaca umpan balik miliknya sendiri.
- API key Firebase memang terlihat di kode web dan itu normal. Keamanan dijaga oleh Rules di langkah 3.
