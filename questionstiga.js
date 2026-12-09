export const questionstiga = [
  {
    "id": "tiga-1",
    "prompt": "Untuk memilih elemen HTML berdasarkan id gunakan ____.",
    "code": "document.____('judul');",
    "answer": "getElementById",
    "explanation": "getElementById() mencari elemen berdasarkan atribut id.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-2",
    "prompt": "Untuk memilih elemen pertama yang cocok dengan selector CSS gunakan ____.",
    "code": "document.____('.kartu');",
    "answer": "querySelector",
    "explanation": "querySelector() mengambil elemen pertama yang cocok.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-3",
    "prompt": "Untuk memilih semua elemen yang cocok dengan selector gunakan ____.",
    "code": "document.____('.item');",
    "answer": "querySelectorAll",
    "explanation": "querySelectorAll() mengembalikan kumpulan elemen yang cocok.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-4",
    "prompt": "Properti untuk mengubah teks biasa sebuah elemen adalah ____.",
    "code": "judul.____ = 'Selamat datang';",
    "answer": "textContent",
    "explanation": "textContent mengatur atau membaca teks elemen.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-5",
    "prompt": "Properti untuk mengubah isi HTML elemen adalah ____.",
    "code": "kotak.____ = '<b>Hai</b>'; ",
    "answer": "innerHTML",
    "explanation": "innerHTML membaca atau mengatur markup HTML di dalam elemen.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-6",
    "prompt": "Method untuk memasang event listener adalah ____.",
    "code": "tombol.____('click', jalankan);",
    "answer": "addEventListener",
    "explanation": "addEventListener() memasang penangan event.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-7",
    "prompt": "Nama event ketika tombol ditekan dengan klik adalah ____.",
    "code": "tombol.addEventListener('____', jalankan);",
    "answer": "click",
    "explanation": "click adalah event untuk klik.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-8",
    "prompt": "Untuk membaca nilai dari input gunakan properti ____.",
    "code": "let nama = input.____;",
    "answer": "value",
    "explanation": "value berisi nilai yang dimasukkan pada input.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-9",
    "prompt": "Untuk menambahkan class CSS pada elemen gunakan ____.",
    "code": "kotak.classList.____('aktif');",
    "answer": "add",
    "explanation": "classList.add() menambahkan class.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-10",
    "prompt": "Untuk menghapus class CSS dari elemen gunakan ____.",
    "code": "kotak.classList.____('aktif');",
    "answer": "remove",
    "explanation": "classList.remove() menghapus class.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-11",
    "prompt": "Untuk membalik status keberadaan class gunakan ____.",
    "code": "kotak.classList.____('aktif');",
    "answer": "toggle",
    "explanation": "classList.toggle() menambah atau menghapus class.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-12",
    "prompt": "Objek browser untuk menyimpan data sederhana secara lokal adalah ____.",
    "code": "____.setItem('nama', 'Ayu');",
    "answer": "localStorage",
    "explanation": "localStorage menyimpan data string di browser.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-13",
    "prompt": "Method localStorage untuk mengambil data berdasarkan key adalah ____.",
    "code": "localStorage.____('nama');",
    "answer": "getItem",
    "explanation": "getItem() membaca data dari localStorage.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-14",
    "prompt": "Method localStorage untuk menghapus satu key adalah ____.",
    "code": "localStorage.____('nama');",
    "answer": "removeItem",
    "explanation": "removeItem() menghapus item tertentu.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-15",
    "prompt": "JSON.stringify digunakan untuk mengubah objek menjadi ____.",
    "code": "let teks = JSON.____(data);",
    "answer": "stringify",
    "explanation": "JSON.stringify() menghasilkan teks JSON.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-16",
    "prompt": "JSON.parse digunakan untuk mengubah teks JSON menjadi ____.",
    "code": "let data = JSON.____(teks);",
    "answer": "parse",
    "explanation": "JSON.parse() membaca teks JSON menjadi nilai JavaScript.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-17",
    "prompt": "Untuk mencegah aksi bawaan form gunakan method ____.",
    "code": "event.____();",
    "answer": "preventDefault",
    "explanation": "preventDefault() mencegah aksi default browser.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-18",
    "prompt": "Parameter event biasanya ditulis sebagai ____.",
    "code": "tombol.addEventListener('click', function(____) {});",
    "answer": "event",
    "explanation": "Objek event memuat informasi tentang kejadian.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-19",
    "prompt": "Untuk membuat elemen HTML baru gunakan ____.",
    "code": "let item = document.____('li');",
    "answer": "createElement",
    "explanation": "createElement() membuat elemen baru.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-20",
    "prompt": "Untuk memasukkan elemen anak ke dalam elemen induk gunakan ____.",
    "code": "daftar.____(item);",
    "answer": "appendChild",
    "explanation": "appendChild() menambahkan node anak.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-21",
    "prompt": "Untuk menghapus elemen dari DOM gunakan method ____.",
    "code": "item.____();",
    "answer": "remove",
    "explanation": "remove() menghapus elemen dari DOM.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-22",
    "prompt": "Properti untuk membaca atau mengubah teks di input adalah ____.",
    "code": "input.____ = 'Belajar';",
    "answer": "value",
    "explanation": "value digunakan pada elemen input dan beberapa kontrol form.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-23",
    "prompt": "Untuk memeriksa apakah nilai adalah array gunakan ____.",
    "code": "Array.____(data);",
    "answer": "isArray",
    "explanation": "Array.isArray() memeriksa apakah nilai merupakan array.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-24",
    "prompt": "Method array untuk membuat array baru dari hasil pemetaan tiap elemen adalah ____.",
    "code": "angka.____(n => n * 2);",
    "answer": "map",
    "explanation": "map() menghasilkan array baru dari hasil callback.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  },
  {
    "id": "tiga-25",
    "prompt": "Method array untuk menyaring elemen berdasarkan kondisi adalah ____.",
    "code": "angka.____(n => n > 5);",
    "answer": "filter",
    "explanation": "filter() menghasilkan array berisi elemen yang lolos kondisi.",
    "hint": "Perhatikan fungsi atau sintaks JavaScript yang sedang digunakan."
  }
];
