import type {
  CurriculumDatabase,
  DeepLearningItem,
  ProfilLulusanItem,
} from "../types/module";

export const CURRICULUM_DB: CurriculumDatabase = {
  "PAUD": {
    label: "PAUD (TK / RA / KB)",
    lampiran: "Lampiran I • PAUD",
    fases: {
      "Fondasi": {
        label: "Fase Fondasi (Usia 3–6 Tahun)",
        mapel: {
          "Nilai Agama dan Budi Pekerti": {
            elemen: [
              {
                nama: "Nilai Agama dan Budi Pekerti",
                cp: "Murid percaya kepada Tuhan Yang Maha Esa sebagai pencipta dirinya, makhluk lain dan alam, serta mulai mengenal dan mempraktikkan ajaran pokok sesuai dengan agama dan kepercayaannya; berpartisipasi aktif dalam menjaga kebersihan, kesehatan, dan keselamatan diri sebagai bentuk rasa sayang terhadap dirinya dan rasa syukur kepada Tuhan Yang Maha Esa; menghargai sesama manusia dengan berbagai perbedaannya sehingga mempraktikkan perilaku baik dan berakhlak mulia; serta menghargai alam dengan cara merawatnya dan menunjukkan rasa sayang terhadap makhluk hidup yang merupakan ciptaan Tuhan Yang Maha Esa.",
              },
            ],
            materi: [
              "Mengenal Tuhan Yang Maha Esa melalui ciptaan-Nya",
              "Praktik ibadah sederhana & doa harian",
              "Kebersihan, kesehatan, dan keselamatan diri",
              "Perilaku baik, santun, dan menghargai perbedaan teman",
              "Menyayangi dan merawat tanaman serta hewan peliharaan",
            ],
          },
          "Jati Diri": {
            elemen: [
              {
                nama: "Jati Diri",
                cp: "Murid mengenali, mengekspresikan, dan mengelola emosi diri serta membangun hubungan sosial secara sehat; mengenal dan memiliki perilaku positif terhadap diri dan lingkungan (keluarga, sekolah, masyarakat, negara, dan dunia) serta rasa bangga sebagai anak Indonesia yang berlandaskan Pancasila; menyesuaikan diri dengan lingkungan, aturan, dan norma yang berlaku; serta menggunakan fungsi gerak (motorik kasar, halus, dan taktil) untuk mengeksplorasi dan memanipulasi berbagai objek dan lingkungan sekitar sebagai bentuk pengembangan diri.",
              },
            ],
            materi: [
              "Mengenal dan mengelola ragam emosi diri",
              "Identitas diri, keluarga, dan budaya lokal Indonesia",
              "Interaksi sosial positif dan berbagi dengan teman",
              "Kepatuhan terhadap kesepakatan dan aturan bermain",
              "Koordinasi motorik kasar, motorik halus, dan taktil",
            ],
          },
          "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni": {
            elemen: [
              {
                nama: "Dasar-dasar Literasi dan STEAM",
                cp: "Murid mengenali dan memahami berbagai informasi, mengomunikasikan perasaan dan pikiran secara lisan, tulisan, atau menggunakan berbagai media serta membangun percakapan; menunjukkan minat, kegemaran, dan berpartisipasi dalam kegiatan pramembaca dan pramenulis; mengenali dan menggunakan konsep pramatematika untuk memecahkan masalah di dalam kehidupan sehari-hari; menunjukkan kemampuan dasar berpikir kritis, kreatif, dan kolaboratif; menunjukkan rasa ingin tahu melalui observasi, eksplorasi, dan eksperimen dengan menggunakan lingkungan sekitar dan media sebagai sumber belajar; menunjukkan kemampuan awal menggunakan dan merekayasa teknologi serta mencari informasi, gagasan, dan keterampilan secara aman dan bertanggung jawab; serta mengeksplorasi berbagai proses seni, mengekspresikannya serta mengapresiasi karya seni.",
              },
            ],
            materi: [
              "Komunikasi lisan, menyimak cerita, dan membangun percakapan",
              "Kegiatan pramembaca, keaksaraan awal, dan pramenulis",
              "Konsep pramatematika (membilang, pola, bentuk, ukuran)",
              "Eksplorasi sains sederhana dan fenomena alam sekitar",
              "Rekayasa konstruksi balok, teknologi sederhana, dan ekspresi seni",
            ],
          },
        },
      },
    },
  },

  "SD/MI": {
    label: "SD / MI (Pendidikan Dasar)",
    lampiran: "Lampiran II • SD/MI",
    fases: {
      "Fase A": {
        label: "Fase A (Kelas I – II SD/MI)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid mengenal huruf hijaiah dan harakatnya, huruf hijaiah bersambung, dan kemampuan membaca surah-surah pendek Al-Qur'an dengan baik." },
              { nama: "Akidah", cp: "Murid mengenal rukun iman kepada Allah melalui nama-nama-Nya yang agung (asmaulhusna) dan mengenal para malaikat dan tugas yang diembannya." },
              { nama: "Akhlak", cp: "Murid terbiasa mempraktikkan nilai-nilai baik dalam kehidupan sehari-hari dalam ungkapan-ungkapan positif baik untuk dirinya maupun sesama manusia, terutama orang tua dan guru." },
              { nama: "Fikih", cp: "Murid mengenal rukun Islam dan kalimah syahadatain, menerapkan tata cara bersuci, salat fardu, azan, ikamah, zikir dan berdoa setelah salat." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid mampu menceritakan secara sederhana kisah beberapa nabi yang wajib diimani." },
            ],
            materi: [
              "Huruf hijaiah & harakat",
              "Surah Al-Fatihah & surah pendek",
              "Rukun Iman & Asmaulhusna",
              "Akhlak terpuji kepada orang tua & guru",
              "Rukun Islam, bersuci (wudu), & salat fardu",
              "Kisah keteladanan Nabi",
            ],
          },
          "Pendidikan Agama Kristen dan Budi Pekerti": {
            elemen: [
              { nama: "Allah Berkarya", cp: "Murid memahami kasih Allah melalui keberadaan dirinya, keluarga, teman, dan guru, serta mensyukuri ciptaan Allah." },
              { nama: "Manusia dan Nilai-nilai Kristiani", cp: "Murid mengenal diri sebagai ciptaan Allah yang istimewa dan mempraktikkan sikap mengasihi keluarga serta sesama." },
              { nama: "Gereja dan Masyarakat Majemuk", cp: "Murid mengenal keragaman di lingkungan rumah dan sekolah serta hidup rukun dengan sesama." },
              { nama: "Alam dan Lingkungan Hidup", cp: "Murid menunjukkan rasa syukur atas alam ciptaan Allah dengan cara memelihara lingkungan sekitar." },
            ],
            materi: [
              "Diriku ciptaan Tuhan yang istimewa",
              "Keluarga pemberian Tuhan",
              "Mengasihi teman dan guru",
              "Hidup rukun dalam perbedaan",
              "Merawat alam ciptaan Tuhan",
            ],
          },
          "Pendidikan Agama Katolik dan Budi Pekerti": {
            elemen: [
              { nama: "Pribadi Murid", cp: "Murid mengenal dirinya yang khas sebagai citra Allah yang dicintai Tuhan dan mampu mensyukuri anggota tubuhnya." },
              { nama: "Yesus Kristus", cp: "Murid mengenal kisah kelahiran, masa kecil, dan karya Yesus yang mewartakan kasih Allah kepada semua orang." },
              { nama: "Gereja", cp: "Murid mengenal ungkapan iman melalui doa harian, tanda salib, dan keterlibatan dalam kehidupan menggereja sederhana." },
              { nama: "Masyarakat", cp: "Murid mewujudkan imannya di tengah keluarga dan lingkungan sekolah melalui perbuatan kasih dan kerukunan." },
            ],
            materi: [
              "Aku dicintai Tuhan",
              "Keluarga dan lingkungan tempat tinggal",
              "Kisah kelahiran dan masa kecil Yesus",
              "Doa-doa harian umat Katolik",
              "Hidup rukun dengan tetangga",
            ],
          },
          "Pendidikan Agama Hindu dan Budi Pekerti": {
            elemen: [
              { nama: "Kitab Suci Weda", cp: "Murid mengenal nilai-nilai ajaran kitab suci Weda melalui cerita-cerita suci Hindu (Itihasa dan Purana)." },
              { nama: "Sraddha dan Bhakti", cp: "Murid mengenal Hyang Widhi Wasa sebagai pencipta alam semesta dan mempraktikkan sikap bhakti melalui Tri Sandhya." },
              { nama: "Susila", cp: "Murid memahami ajaran Tri Kaya Parisudha dalam perilaku sehari-hari di rumah dan sekolah." },
              { nama: "Acara", cp: "Murid mengenal sarana persembahyangan sederhana dan hari-hari suci keagamaan Hindu." },
              { nama: "Sejarah Agama Hindu", cp: "Murid mengenal tokoh-tokoh suci dalam cerita Ramayana dan Mahabharata sebagai teladan." },
            ],
            materi: [
              "Ciptaan Hyang Widhi Wasa",
              "Puja Tri Sandhya dan Dainika Upasana",
              "Ajaran Tri Kaya Parisudha",
              "Sarana persembahyangan Hindu",
              "Teladan tokoh Ramayana & Mahabharata",
            ],
          },
          "Pendidikan Agama Buddha dan Budi Pekerti": {
            elemen: [
              { nama: "Sejarah", cp: "Murid mengenal kisah kehidupan Pangeran Siddhartha hingga menjadi Buddha sebagai teladan kasih sayang." },
              { nama: "Ritual", cp: "Murid mengenal simbol-simbol Buddhis, altar, dan tata cara puja bakti sederhana di rumah dan vihara." },
              { nama: "Etika", cp: "Murid membiasakan ucapan, perbuatan, dan pikiran baik terhadap orang tua, guru, teman, dan makhluk hidup." },
            ],
            materi: [
              "Kisah Pangeran Siddhartha",
              "Tata cara puja bakti & altar",
              "Kasih sayang (Metta) kepada semua makhluk",
              "Sopan santun kepada orang tua dan guru",
            ],
          },
          "Pendidikan Agama Khonghucu dan Budi Pekerti": {
            elemen: [
              { nama: "Keimanan", cp: "Murid mengenal Tian (Tuhan Yang Maha Esa) sebagai pencipta dan pemelihara kehidupan serta meneladani Nabi Kongzi." },
              { nama: "Kitab Suci", cp: "Murid mengenal ajaran kebajikan dalam kitab suci melalui ungkapan-ungkapan bijak sederhana." },
              { nama: "Tata Laksana Ibadah", cp: "Murid mempraktikkan sikap hormat (Bai) dan sembahyang syukur kepada Tian serta penghormatan kepada leluhur." },
              { nama: "Perilaku Junzi", cp: "Murid membiasakan sikap bakti kepada orang tua (Xiao) dan hormat kepada saudara (Ti)." },
              { nama: "Sejarah Suci", cp: "Murid mengenal kisah masa kecil Nabi Kongzi yang gemar belajar dan hormat." },
            ],
            materi: [
              "Syukur kepada Tian",
              "Keteladanan masa kecil Nabi Kongzi",
              "Sikap hormat (Bai) dan ibadah harian",
              "Bakti kepada orang tua (Xiao)",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid mengenal bendera negara, lagu kebangsaan, simbol dan sila-sila Pancasila dalam lambang negara Garuda Pancasila, serta menerapkan nilai-nilai Pancasila di lingkungan keluarga." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid mengenal aturan di lingkungan keluarga; menceritakan contoh sikap mematuhi aturan di lingkungan keluarga; dan menunjukkan perilaku mematuhi aturan di lingkungan keluarga." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid mengidentifikasi dan menghargai identitas dirinya sesuai dengan jenis kelamin, hobi, bahasa, serta agama dan kepercayaan di lingkungan rumah dan sekolah." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid mengenal karakteristik lingkungan tempat tinggal dan sekolah, sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; mempraktikkan sikap dan perilaku menjaga lingkungan tempat tinggal dan sekolah; menceritakan bentuk kerja sama dalam keberagaman di lingkungan tempat tinggal dan sekolah." },
            ],
            materi: [
              "Simbol dan sila-sila Pancasila",
              "Penerapan nilai Pancasila di rumah",
              "Aturan di lingkungan keluarga",
              "Identitas diri dan keberagaman di rumah/sekolah",
              "Karakteristik lingkungan tempat tinggal & kerja sama",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak", cp: "Murid mampu bersikap menjadi pendengar yang penuh perhatian. Murid menunjukkan minat pada tuturan yang didengar serta mampu memahami informasi dari media audio, teks aural (teks yang dibacakan dan/atau didengar), instruksi lisan, dan percakapan yang berkaitan dengan diri, keluarga, dan/atau lingkungan." },
              { nama: "Membaca dan Memirsa", cp: "Murid mampu bersikap menjadi pembaca dan pemirsa yang menunjukkan minat terhadap teks yang dibaca atau dipirsa. Murid mampu membaca kata-kata yang dikenali sehari-hari dengan fasih serta memahami informasi dari bacaan dan tayangan yang dipirsa tentang diri dan lingkungan, narasi imajinatif, dan puisi anak." },
              { nama: "Berbicara dan Mempresentasikan", cp: "Murid mampu berbicara dengan santun tentang beragam topik yang dikenali menggunakan volume dan intonasi yang tepat sesuai konteks, merespons dengan bertanya tentang sesuatu, menjawab, dan menanggapi komentar orang lain." },
              { nama: "Menulis", cp: "Murid mampu menunjukkan keterampilan menulis permulaan dengan benar di atas kertas dan/atau melalui media digital, mengembangkan tulisan tangan yang semakin baik, serta menulis berbagai teks tentang diri, keluarga, dan/atau lingkungan dengan beberapa kalimat sederhana." },
            ],
            materi: [
              "Menyimak instruksi lisan & cerita anak",
              "Membaca permulaan & kosakata sehari-hari",
              "Teks narasi imajinatif & puisi anak",
              "Berbicara santun & menceritakan pengalaman",
              "Menulis permulaan & kalimat sederhana",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid menunjukkan pemahaman dan memiliki intuisi bilangan (number sense) pada bilangan cacah sampai 100. Murid dapat membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, serta melakukan komposisi dan dekomposisi bilangan; melakukan operasi penjumlahan dan pengurangan menggunakan benda-benda konkret yang banyaknya sampai 20; serta menunjukkan pemahaman pecahan sebagai bagian dari keseluruhan melalui konteks membagi sebuah benda atau kumpulan benda sama banyak (setengah dan seperempat)." },
              { nama: "Aljabar", cp: "Murid dapat menunjukkan pemahaman makna simbol matematika '=' dalam suatu kalimat matematika yang terkait dengan penjumlahan dan pengurangan bilangan cacah sampai 20 menggunakan gambar, serta dapat mengenali, meniru, dan melanjutkan pola bukan bilangan (misalnya, gambar, warna, bunyi/suara)." },
              { nama: "Pengukuran", cp: "Murid dapat membandingkan panjang dan berat benda secara langsung, dan membandingkan durasi waktu, serta mengukur dan mengestimasi panjang benda menggunakan satuan tidak baku." },
              { nama: "Geometri", cp: "Murid dapat mengenal berbagai bangun datar (segitiga, segiempat, segibanyak, lingkaran) dan bangun ruang (balok, kubus, kerucut, dan bola), melakukan komposisi (penyusunan) dan dekomposisi (penguraian) suatu bangun datar, serta menentukan posisi benda terhadap benda lain (kanan, kiri, depan belakang, bawah, atas)." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat mengurutkan, menyortir, mengelompokkan, membandingkan, dan menyajikan data dari banyak benda dengan menggunakan turus dan piktogram paling banyak 4 kategori." },
            ],
            materi: [
              "Bilangan cacah sampai 100 & nilai tempat",
              "Penjumlahan dan pengurangan sampai 20",
              "Pecahan setengah dan seperempat",
              "Pola gambar, warna, dan bunyi",
              "Pengukuran panjang, berat, & durasi waktu (satuan tidak baku)",
              "Bangun datar, bangun ruang, & posisi benda",
              "Penyajian data turus dan piktogram",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Mengalami (Experiencing)", cp: "Murid mengidentifikasi dan merespons unsur-unsur bunyi musik nada dan irama baik yang menggunakan anggota tubuh maupun yang menggunakan alat musik ritmis dan melodis." },
              { nama: "Merefleksikan (Reflecting)", cp: "Murid memberikan tanggapan atau umpan balik mengenai praktik bermusik dirinya atau orang lain dengan menggunakan bahasa sehari-hari." },
              { nama: "Berpikir dan Bekerja Artistik", cp: "Murid mengimitasi pola irama dan bunyi dasar ragam alat musik ritmis atau melodis serta mengidentifikasi ragam alat musik dan bunyi yang dihasilkannya." },
              { nama: "Menciptakan (Creating)", cp: "Murid membuat pola irama sederhana menggunakan anggota tubuh atau alat musik ritmis yang tersedia di lingkungan sekitar." },
              { nama: "Berdampak (Impacting)", cp: "Murid menjalankan praktik bermusik yang memberikan dampak positif bagi dirinya." },
            ],
            materi: [
              "Unsur bunyi, nada, dan irama",
              "Alat musik ritmis dan melodis sederhana",
              "Pola irama dengan anggota tubuh (tepuk/hentak)",
              "Bernyanyi lagu anak dan lagu daerah",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Mengalami (Experiencing)", cp: "Murid memahami unsur rupa di lingkungan sekitar dan menyimpulkan hasil pemahaman atas dua unsur rupa." },
              { nama: "Merefleksikan (Reflecting)", cp: "Murid menilai karya dan penciptaan karya seni rupa dengan menggunakan kosa kata sehari-hari." },
              { nama: "Berpikir dan Bekerja Artistik", cp: "Murid menggunakan pengalaman visualnya sebagai sumber gagasan dalam berkarya serta mengeksplorasi alat dan bahan dasar yang tersedia di lingkungan sekitar." },
              { nama: "Menciptakan (Creating)", cp: "Murid membuat karya seni rupa menggunakan hasil pengamatannya terhadap lingkungan sekitar, menggunakan unsur garis, bentuk, dan/atau warna." },
              { nama: "Berdampak (Impacting)", cp: "Murid memberikan respons terhadap kejadian sehari-hari dan keadaan lingkungan sekitar melalui karya seni rupa yang memberi dampak positif bagi dirinya." },
            ],
            materi: [
              "Unsur rupa: garis, bentuk, dan warna",
              "Eksplorasi alat dan bahan gambar di sekitar",
              "Menggambar ekspresi dan membentuk karya 2D/3D sederhana",
              "Apresiasi karya seni rupa sederhana",
            ],
          },
        },
      },

      "Fase B": {
        label: "Fase B (Kelas III – IV SD/MI)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid mampu membaca surah-surah pendek atau ayat Al-Qur'an dan menjelaskan pesan pokoknya dengan baik. Murid mengenal hadis tentang kewajiban salat dan menjaga hubungan baik dengan sesama serta mampu menerapkan dalam kehidupan sehari-hari." },
              { nama: "Akidah", cp: "Murid memahami sifat-sifat bagi Allah, beberapa asmaulhusna, mengenal kitab-kitab Allah, para nabi dan rasul Allah yang wajib diimani." },
              { nama: "Akhlak", cp: "Murid menghormati dan berbakti kepada orang tua dan guru, dan menyampaikan ungkapan-ungkapan positif dalam keseharian. Murid memahami arti keragaman sebagai sebuah ketentuan dari Allah Swt. (sunnatullah)." },
              { nama: "Fikih", cp: "Murid dapat melaksanakan puasa, salat jumat dan salat sunah dengan baik, memahami konsep balig dan tanggung jawab yang menyertainya (taklif)." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid mampu menceritakan kondisi Arab pra-Islam, masa kanak-kanak dan remaja Nabi Muhammad saw. hingga diutus menjadi rasul, berdakwah, hijrah dan membangun Kota Madinah." },
            ],
            materi: [
              "Surah Al-Hujurat ayat 13 & pesan pokoknya",
              "Hadis kewajiban salat & persaudaraan",
              "Sifat wajib Allah, Asmaulhusna, & Iman kepada Kitab/Rasul",
              "Keragaman sebagai sunnatullah",
              "Puasa, salat Jumat, salat sunah, & tanda usia balig",
              "Kisah hijrah Nabi Muhammad saw. ke Madinah",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid menunjukkan makna sila-sila Pancasila, dan penerapannya dalam kehidupan sehari-hari; mengenal karakter para perumus Pancasila; menunjukkan sikap bangga menjadi anak Indonesia yang memiliki bahasa Indonesia sebagai bahasa persatuan di lingkungan keluarga, sekolah, dan masyarakat." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid mengidentifikasi dan melaksanakan aturan di sekolah dan lingkungan tempat tinggal; mengidentifikasi dan melaksanakan hak dan kewajiban sebagai anggota keluarga dan sebagai warga sekolah." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid membedakan dan menghargai identitas diri, keluarga, dan teman-temannya sesuai budaya, suku bangsa, bahasa, agama dan kepercayaannya di lingkungan rumah, sekolah, dan masyarakat." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid mengidentifikasi lingkungan tempat tinggal (RT, RW, desa atau kelurahan, dan kecamatan) sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan sikap kerja sama dalam berbagai bentuk keberagaman suku bangsa, sosial, dan budaya di Indonesia yang terikat persatuan dan kesatuan." },
            ],
            materi: [
              "Makna sila Pancasila & karakter perumus Pancasila",
              "Aturan, hak, dan kewajiban di rumah & sekolah",
              "Keberagaman budaya, suku, dan bahasa daerah",
              "Struktur wilayah RT, RW, desa/kelurahan, dan kecamatan",
              "Gotong royong dalam keberagaman",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak", cp: "Murid mampu memahami ide pokok (gagasan) suatu pesan lisan, informasi dari media audio, teks aural (teks yang dibacakan dan/atau didengar), dan instruksi lisan yang berkaitan dengan hal-hal menarik di lingkungan sekitar." },
              { nama: "Membaca dan Memirsa", cp: "Murid mampu membaca kata-kata baru dengan pola kombinasi huruf yang telah dikenali dengan fasih, memaknai kosakata baru dan/atau kosakata Bahasa Indonesia serapan dari bahasa daerah, serta memahami pesan dan informasi tentang kehidupan sehari-hari, teks narasi, dan puisi anak." },
              { nama: "Berbicara dan Mempresentasikan", cp: "Murid mampu berbicara dengan pilihan kata dan sikap tubuh/gestur yang santun, menggunakan volume dan intonasi yang tepat sesuai konteks, serta menceritakan kembali suatu informasi yang dibaca atau didengar dari teks narasi." },
              { nama: "Menulis", cp: "Murid mampu menulis berbagai teks sederhana dengan rangkaian kalimat yang beragam dan informasi mengenai hal-hal menarik di lingkungan sekitar, serta menggunakan kaidah sederhana kebahasaan dan kosakata baru yang memiliki makna denotatif." },
            ],
            materi: [
              "Ide pokok dan ide pendukung teks",
              "Kosakata baru dan kata serapan bahasa daerah",
              "Teks narasi, teks prosedur, dan puisi anak",
              "Kalimat efektif dan kaidah EYD dasar",
              "Menulis laporan pengamatan dan cerita sederhana",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid menunjukkan pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 10.000. Murid dapat membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, menggunakan nilai tempat, melakukan komposisi dan dekomposisi bilangan tersebut; melakukan operasi penjumlahan dan pengurangan sampai 1.000; perkalian dan pembagian bilangan cacah sampai 100; serta membandingkan dan mengurutkan antar-pecahan dengan pembilang satu dan antar-pecahan dengan penyebut yang sama, mengenali pecahan senilai, serta menyatakan pecahan desimal persepuluhan dan perseratusan serta menghubungkan pecahan desimal perseratusan dengan konsep persen." },
              { nama: "Aljabar", cp: "Murid dapat mengisi nilai yang belum diketahui dalam sebuah kalimat matematika yang berkaitan dengan penjumlahan dan pengurangan pada bilangan cacah sampai 100, serta mengidentifikasi, meniru, dan mengembangkan pola gambar atau objek sederhana dan pola bilangan membesar dan mengecil yang melibatkan penjumlahan dan pengurangan." },
              { nama: "Pengukuran", cp: "Murid dapat mengukur panjang dan berat benda menggunakan satuan baku, menentukan hubungan antar-satuan baku panjang (cm, m), serta mengukur dan mengestimasi luas dan volume menggunakan satuan tidak baku dan satuan baku berupa bilangan cacah." },
              { nama: "Geometri", cp: "Murid dapat mendeskripsikan ciri berbagai bentuk bangun datar (segiempat, segitiga, segibanyak) dan menyusun (komposisi) serta mengurai (dekomposisi) berbagai bangun datar dengan lebih dari satu cara jika memungkinkan." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat mengurutkan, membandingkan, menyajikan, menganalisis dan menginterpretasi data dalam bentuk tabel, diagram gambar, piktogram, dan diagram batang (skala satu satuan)." },
            ],
            materi: [
              "Bilangan cacah sampai 10.000",
              "Operasi hitung penjumlahan, pengurangan, perkalian, & pembagian",
              "Pecahan senilai, desimal, dan persen",
              "Pola bilangan membesar dan mengecil",
              "Pengukuran panjang (cm, m), berat, luas, dan volume",
              "Ciri-ciri bangun datar (segitiga, segiempat, segibanyak)",
              "Tabel, piktogram, dan diagram batang",
            ],
          },
          "Ilmu Pengetahuan Alam dan Sosial (IPAS)": {
            elemen: [
              { nama: "Pemahaman IPAS", cp: "Murid memahami bentuk dan fungsi pancaindra; siklus hidup makhluk hidup dan upaya pelestariannya; masalah yang berkaitan dengan pelestarian sumber daya alam sebagai upaya mitigasi perubahan iklim; proses perubahan wujud zat dan perubahan bentuk energi; sumber dan bentuk energi serta proses perubahan bentuk energi dalam kehidupan sehari-hari; gejala kemagnetan dalam kehidupan sehari-hari, jenis gaya dan pengaruhnya terhadap arah, gerak, dan bentuk benda; peran, tugas, dan tanggung jawab serta interaksi sosial yang terjadi di sekitar tempat tinggal dan sekolah; mengenal letak kota/kabupaten dan provinsi tempat tinggalnya melalui peta konvensional/digital; ragam bentang alam serta keterkaitannya dengan profesi masyarakat; keanekaragaman hayati, keragaman budaya, kearifan lokal, sejarah keluarga dan masyarakat tempat tinggalnya, dan upaya pelestariannya; serta perbedaan kebutuhan dan keinginan, nilai mata uang dan fungsinya." },
              { nama: "Keterampilan Proses", cp: "Murid mengamati fenomena dan peristiwa secara sederhana, mempertanyakan dan memprediksi, merencanakan dan melakukan penyelidikan, memproses serta menganalisis data dan informasi, mengevaluasi dan refleksi, serta mengomunikasikan hasil penyelidikan secara lisan dan tertulis." },
            ],
            materi: [
              "Bentuk dan fungsi pancaindra",
              "Siklus hidup makhluk hidup & pelestarian SDA",
              "Perubahan wujud zat",
              "Sumber dan perubahan bentuk energi",
              "Gaya dan gejala kemagnetan",
              "Peta wilayah, bentang alam, dan profesi masyarakat",
              "Keragaman budaya, kearifan lokal, & sejarah daerah",
              "Kebutuhan vs keinginan serta nilai mata uang",
            ],
          },
          "Bahasa Inggris": {
            elemen: [
              { nama: "Menyimak - Berbicara (Listening - Speaking)", cp: "Murid menggunakan bahasa Inggris untuk berinteraksi dalam lingkup situasi sosial dan kelas yang makin luas, namun masih dapat diprediksi (rutin) menggunakan kalimat dengan pola yang sesuai dengan konteks yang dibicarakan. Murid mengubah/mengganti sebagian elemen kalimat untuk dapat berpartisipasi dalam rutinitas kelas dan aktivitas belajar." },
              { nama: "Membaca - Memirsa (Reading - Viewing)", cp: "Murid memahami kata-kata yang sering digunakan sehari-hari dengan bantuan gambar/ilustrasi. Murid membaca dan memberikan respons terhadap teks pendek sederhana dan familiar dalam bentuk tulisan atau digital, termasuk teks visual, multimodal atau interaktif." },
              { nama: "Menulis - Mempresentasikan (Writing - Presenting)", cp: "Murid mengomunikasikan ide dan pengalamannya melalui gambar dan salinan tulisan. Dengan bantuan guru, murid menghasilkan teks deskripsi dan prosedur sederhana menggunakan kata/frasa sederhana dan gambar." },
            ],
            materi: [
              "Greetings, introductions, & classroom instructions",
              "Numbers, days, months, and daily routines",
              "My family, house, and school objects",
              "Food, drinks, and hobbies (likes & dislikes)",
              "Simple descriptive & procedural sentences with visuals",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Mengalami & Merefleksikan", cp: "Murid mengimitasi dan menata bunyi-musik sederhana menjadi pola baru dengan mempertimbangkan unsur-unsur bunyi-musik intrinsik maupun ekstrinsik serta mengenali diri sendiri, sesama, dan lingkungan yang beragam." },
              { nama: "Berpikir Artistik & Menciptakan", cp: "Murid mengembangkan imitasi bunyi-musik menjadi pola baru yang sederhana dengan mengenal unsur-unsur bunyi-musik dan menyajikannya dalam ansambel sederhana." },
            ],
            materi: [
              "Pola irama dan birama sederhana",
              "Tangga nada dan melodi lagu anak/daerah",
              "Permainan alat musik ritmis dan melodis bersama",
              "Ekspresi dinamika dan tempo dalam bernyanyi",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Mengalami & Berpikir Artistik", cp: "Murid memahami unsur rupa dan prinsip desain di lingkungan sekitarnya serta mampu menyimpulkan hasil pemahaman atas dua atau lebih unsur rupa dan satu prinsip desain." },
              { nama: "Menciptakan & Merefleksikan", cp: "Murid mampu membuat karya rupa berdasarkan gagasannya sendiri atau mengambil inspirasi dari luar dirinya dengan menggunakan unsur garis, warna, bentuk dan bangun." },
            ],
            materi: [
              "Prinsip keseimbangan dan pola dekoratif",
              "Komposisi warna primer, sekunder, dan tekstur",
              "Karya seni rupa 2D (menggambar/melukis) & 3D (konstruksi/kerajinan)",
              "Apresiasi karya seni rupa daerah",
            ],
          },
        },
      },

      "Fase C": {
        label: "Fase C (Kelas V – VI SD/MI)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid mampu membaca, menghafal, menulis, dan memahami pesan pokok surah-surah pendek dan ayat Al-Qur'an tentang keragaman dengan baik dan benar." },
              { nama: "Akidah", cp: "Murid dapat mengenal Allah melalui asmaulhusna, memahami keniscayaan peristiwa hari akhir, qada dan qadar." },
              { nama: "Akhlak", cp: "Murid mengenal dialog antar agama dan kepercayaan dan menyadari peluang dan tantangan yang bisa muncul dari keragaman di Indonesia. Murid memahami arti ideologi secara sederhana dan pandangan hidup dan memahami pentingnya menjaga kesatuan atas keberagaman." },
              { nama: "Fikih", cp: "Murid mampu memahami zakat, infak, sedekah dan hadiah, memahami ketentuan haji, halal dan haram serta mempraktikkan puasa sunah." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid menghayati ibrah dari kisah Nabi Muhammad saw. di masa separuh akhir kerasulannya serta kisah al-khulafa al-rasyidin." },
            ],
            materi: [
              "Surah Al-Ma'un, Ad-Duha, Al-A'la & hukum tajwid",
              "Asmaulhusna (Al-Qawiyyu, Al-Qayyum, Al-Muhyi, Al-Mumit, Al-Ba'its)",
              "Iman kepada Hari Akhir, Qada dan Qadar",
              "Toleransi antarumat beragama & menjaga lingkungan",
              "Zakat, infak, sedekah, haji, dan makanan halal-haram",
              "Kisah Fathu Makkah & Khulafaurasyidin",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid memahami kronologi sejarah kelahiran Pancasila; meneladani sikap para perumus Pancasila dan menerapkan di lingkungan masyarakat; menghubungkan sila-sila dalam Pancasila sebagai suatu kesatuan yang utuh, menguraikan makna nilai-nilai Pancasila sebagai dasar negara, pandangan hidup, dan ideologi bangsa dan negara." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid menyajikan hasil identifikasi bentuk-bentuk norma, hak, dan kewajiban dalam kedudukannya sebagai anggota keluarga, warga sekolah, dan warga negara; mempraktikkan dalam kehidupan sehari-hari; melaksanakan praktik musyawarah untuk membuat kesepakatan dan aturan bersama." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid menyajikan hasil identifikasi sikap menghormati, menjaga, dan melestarikan keberagaman budaya dalam bingkai Bhinneka Tunggal Ika di lingkungan rumah, sekolah, dan masyarakat." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid mengenal wilayahnya dalam konteks kabupaten/kota, provinsi sebagai bagian dari wilayah Negara Kesatuan Republik Indonesia; menunjukkan perilaku gotong royong untuk menjaga persatuan di lingkungan sekolah dan sekitar sebagai wujud bela negara." },
            ],
            materi: [
              "Sejarah kelahiran Pancasila & hubungan antarsila",
              "Norma, hak, dan kewajiban warga negara",
              "Praktik musyawarah mufakat",
              "Pelestarian keberagaman budaya Indonesia",
              "Provinsi di Indonesia & bela negara melalui gotong royong",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak", cp: "Murid mampu menganalisis informasi dengan mengidentifikasikan ciri objek dan urutan proses kejadian dan nilai-nilai dari berbagai tipe teks nonfiksi dan fiksi yang disajikan dalam bentuk lisan, teks aural (teks yang dibacakan dan/atau didengar), dan audio." },
              { nama: "Membaca dan Memirsa", cp: "Murid mampu membaca kata-kata dengan berbagai pola kombinasi huruf dalam kata dengan fasih dan indah, memahami informasi dan kosakata baru yang memiliki makna denotatif, konotatif, dan kiasan untuk mengidentifikasi objek, fenomena, dan karakter, serta menganalisis informasi dari berbagai tipe teks serta nilai-nilai yang terkandung dalam teks sastra." },
              { nama: "Berbicara dan Mempresentasikan", cp: "Murid mampu menyampaikan informasi secara lisan untuk tujuan menghibur dan meyakinkan mitra tutur sesuai kaidah dan konteks, menggunakan kosakata baru, dan mempresentasikan gagasan dari berbagai tipe teks dengan efektif dan santun." },
              { nama: "Menulis", cp: "Murid mampu menulis berbagai teks sederhana berdasarkan gagasan, hasil pengamatan, pengalaman, dan imajinasi, menuliskan hasil pengamatan yang menjelaskan hubungan kausalitas (sebab akibat), serta menggunakan kaidah kebahasaan dan kesastraan." },
            ],
            materi: [
              "Teks nonfiksi (eksplanasi, laporan hasil pengamatan, biografi)",
              "Teks fiksi (cerita pendek, pantun, puisi)",
              "Makna denotatif, konotatif, dan majas/kiasan",
              "Hubungan sebab-akibat (kausalitas) dalam paragraf",
              "Menulis surat, formulir, dan teks pidato sederhana",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid dapat menunjukkan pemahaman dan intuisi bilangan (number sense) pada bilangan cacah sampai 1.000.000. Murid dapat membaca, menulis, menentukan nilai tempat, membandingkan, mengurutkan, melakukan komposisi dan dekomposisi bilangan tersebut; menyelesaikan masalah yang berkaitan dengan uang; melakukan operasi hitung campuran; menyelesaikan masalah yang berkaitan dengan KPK dan FPB; membandingkan dan mengurutkan berbagai pecahan termasuk pecahan campuran, melakukan operasi penjumlahan dan pengurangan pecahan, serta melakukan operasi perkalian dan pembagian pecahan dengan bilangan asli; serta mengubah pecahan menjadi desimal dan membandingkan serta mengurutkan bilangan desimal (satu angka di belakang koma)." },
              { nama: "Aljabar", cp: "Murid dapat mengisi nilai yang belum diketahui dalam sebuah kalimat matematika yang berkaitan dengan penjumlahan, pengurangan, perkalian, dan pembagian pada bilangan cacah sampai 1000, mengidentifikasi, meniru, dan mengembangkan pola bilangan membesar dan mengecil yang melibatkan perkalian dan pembagian, serta bernalar secara proporsional untuk menyelesaikan masalah sehari-hari dengan rasio satuan." },
              { nama: "Pengukuran", cp: "Murid dapat menentukan keliling dan luas berbagai bentuk bangun datar (segitiga, segiempat, dan segibanyak) serta gabungannya, menghitung durasi waktu dan mengukur besar sudut." },
              { nama: "Geometri", cp: "Murid dapat mengonstruksi dan mengurai bangun ruang (kubus, balok, dan gabungannya) dan mengenali visualisasi spasial (bagian depan, atas, dan samping), membandingkan karakteristik antarbangun datar dan antarbangun ruang, serta menentukan lokasi pada peta yang menggunakan sistem berpetak." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat mengurutkan, membandingkan, menyajikan, dan menganalisis data banyak benda dan data hasil pengukuran dalam bentuk gambar, piktogram, diagram batang, dan tabel frekuensi untuk mendapatkan informasi, serta menentukan kejadian dengan kemungkinan yang lebih besar dalam suatu percobaan acak." },
            ],
            materi: [
              "Bilangan cacah sampai 1.000.000",
              "KPK dan FPB dalam pemecahan masalah",
              "Operasi hitung pecahan dan desimal",
              "Rasio dan proporsi sederhana",
              "Keliling dan luas gabungan bangun datar",
              "Pengukuran besar sudut",
              "Konstruksi bangun ruang (kubus & balok) dan sistem koordinat berpetak",
              "Diagram batang, tabel frekuensi, & peluang sederhana",
            ],
          },
          "Ilmu Pengetahuan Alam dan Sosial (IPAS)": {
            elemen: [
              { nama: "Pemahaman IPAS", cp: "Murid memahami sistem organ tubuh manusia yang dikaitkan dengan cara menjaga kesehatan tubuhnya; hubungan antar komponen biotik dan abiotik serta pengaruhnya terhadap ekosistem; siklus air dan kaitannya dengan upaya menjaga ketersediaan air; fenomena gelombang bunyi dan cahaya dalam kehidupan sehari-hari; upaya penghematan energi serta pemanfaatan sumber energi alternatif dari sumber daya yang ada di sekitarnya sebagai upaya mitigasi perubahan iklim; sistem tata surya dan kaitannya dengan rotasi dan revolusi bumi; letak dan kondisi geografis negara Indonesia melalui peta konvensional/digital; sejarah perjuangan para pahlawan di lingkungan sekitar tempat tinggalnya; keragaman budaya nasional yang dikaitkan dengan konteks kebinekaan berdasarkan pemahamannya terhadap nilai-nilai kearifan lokal yang berlaku di wilayahnya; serta kegiatan ekonomi masyarakat dan ekonomi kreatif di lingkungan sekitar." },
              { nama: "Keterampilan Proses", cp: "Murid mengamati fenomena dan peristiwa secara sederhana, mencatat hasil pengamatannya, mencari persamaan dan perbedaannya, mengajukan pertanyaan yang dapat diselidiki secara ilmiah, merencanakan dan melakukan penyelidikan, mengolah data, menyimpulkan, dan mengomunikasikan hasil penyelidikan." },
            ],
            materi: [
              "Sistem organ tubuh manusia (pernapasan, pencernaan, peredaran darah, gerak)",
              "Ekosistem, jaring-jaring makanan, dan siklus air",
              "Gelombang bunyi dan cahaya",
              "Energi alternatif dan mitigasi perubahan iklim",
              "Sistem tata surya, rotasi, dan revolusi Bumi",
              "Kondisi geografis Indonesia (negara maritim & agraris)",
              "Sejarah perjuangan pahlawan & keragaman budaya nasional",
              "Kegiatan ekonomi masyarakat & ekonomi kreatif",
            ],
          },
          "Bahasa Inggris": {
            elemen: [
              { nama: "Menyimak - Berbicara (Listening - Speaking)", cp: "Murid menggunakan kalimat dengan pola tertentu dalam bahasa Inggris untuk berinteraksi pada lingkup situasi sosial dan kelas yang makin luas, serta masih dapat diprediksi atau bersifat rutin. Murid mengubah/mengganti sebagian elemen kalimat untuk dapat berpartisipasi dalam aktivitas belajar." },
              { nama: "Membaca - Memirsa (Reading - Viewing)", cp: "Murid memahami kata-kata yang sering digunakan sehari-hari dan memahami kata-kata baru dengan bantuan gambar/ilustrasi serta kalimat dalam konteks yang dipahami murid." },
              { nama: "Menulis - Mempresentasikan (Writing - Presenting)", cp: "Murid mengomunikasikan ide dan pengalamannya melalui salinan tulisan dan tulisan sederhana mereka sendiri, serta menunjukkan perkembangan pemahaman terhadap proses menulis." },
            ],
            materi: [
              "Describing people, places, and public facilities",
              "Expressing feelings, health conditions, and needs",
              "Past activities and holiday experiences",
              "Future plans and aspirations",
              "Writing short descriptive, recount, and procedural texts",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Mengalami & Berpikir Artistik", cp: "Murid mengolah pola/tata bunyi-musik dan semakin menunjukkan tingkat kepekaan akan unsur-unsur bunyi-musik baik intrinsik maupun ekstrinsik baik secara terencana maupun situasional." },
              { nama: "Menciptakan & Berdampak", cp: "Murid menghasilkan gagasan dan karya musik sederhana yang otentik dengan menyanyikan lagu wajib nasional, lagu daerah, serta memainkan ansambel musik sederhana." },
            ],
            materi: [
              "Notasi angka dan notasi balok dasar",
              "Bernyanyi lagu wajib nasional dan daerah dengan teknik vokal",
              "Ansambel musik campuran (ritmis dan melodis)",
              "Apresiasi ragam musik tradisional Nusantara",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Mengalami & Berpikir Artistik", cp: "Murid memahami unsur rupa dan prinsip desain di lingkungan sekitarnya serta menyimpulkan hasil pemahaman atas dua atau lebih unsur rupa dan dua atau lebih prinsip desain." },
              { nama: "Menciptakan & Merefleksikan", cp: "Murid membuat karya rupa berdasarkan gagasannya sendiri atau mengambil inspirasi dari luar dirinya dengan menggunakan dan menggabungkan unsur garis, warna, tekstur, bentuk dan bangun." },
            ],
            materi: [
              "Prinsip ritme, proporsi, dan perspektif sederhana",
              "Ragam hias Nusantara dan seni kriya anyaman/makrame",
              "Ilustrasi cerita dan poster kampanye lingkungan",
              "Pameran mini dan apresiasi karya seni rupa",
            ],
          },
        },
      },
    },
  },

  "SMP/MTs": {
    label: "SMP / MTs (Pendidikan Menengah Pertama)",
    lampiran: "Lampiran II • SMP/MTs",
    fases: {
      "Fase D": {
        label: "Fase D (Kelas VII – IX SMP/MTs)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid memahami ayat Al-Qur'an dan hadis tentang pentingnya iman, takwa, toleransi, cinta tanah air, semangat keilmuan dan sabar dalam menghadapi musibah dan ujian." },
              { nama: "Akidah", cp: "Murid memahami rukun iman dan hal-hal yang dapat meneguhkan iman." },
              { nama: "Akhlak", cp: "Murid memahami ikhlas, bersyukur kepada Allah Swt., cinta rasul, husnuzan, kasih sayang kepada sesama dan lingkungan alam." },
              { nama: "Fikih", cp: "Murid memahami ketentuan sujud, salat, kewajiban terhadap jenazah, haji dan umrah, penyembelihan hewan, kurban, akikah, dan rukhsah dalam perspektif mazhab fikih yang moderat." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid memahami peradaban Bani Umayyah, Abbasiyyah, Fatimiyah, Turki Usmani, Syafawi, dan Mughal." },
            ],
            materi: [
              "Hukum bacaan Nun Sukun/Tanwin, Mim Sukun, Mad, & Qalqalah",
              "Ayat Al-Qur'an tentang ilmu pengetahuan, toleransi, & kelestarian alam",
              "Penguatan Rukun Iman (Malaikat, Kitab, Rasul, Hari Akhir, Qada & Qadar)",
              "Akhlak terpuji (amanah, jujur, husnuzan, menghindari gibah/fitnah)",
              "Sujud syukur/sahwi/tilawah, salat gerhana/istisqa, jenazah, kurban & akikah",
              "Sejarah peradaban Bani Umayyah, Abbasiyah, hingga Turki Usmani",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid memahami sejarah kelahiran Pancasila; memahami kedudukan Pancasila sebagai dasar negara, pandangan hidup bangsa, dan ideologi negara; menerapkan nilai-nilai Pancasila dalam kehidupan sehari-hari; mengidentifikasi hubungan Pancasila dengan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945, Bhinneka Tunggal Ika, dan Negara Kesatuan Republik Indonesia." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid menerapkan norma dan aturan; menerapkan hak dan kewajiban sebagai warga negara; memahami sejarah, fungsi, dan kedudukan Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 sebagai norma dan aturan bernegara; memahami tata urutan peraturan perundang-undangan yang berlaku di Indonesia." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid mengidentifikasi keberagaman suku, agama, ras dan antargolongan dalam bingkai Bhinneka Tunggal Ika, dan mampu menerima keragaman dan perubahan budaya sebagai suatu kenyataan yang ada di dalam kehidupan bermasyarakat, dan menanggapi secara proporsional terhadap kondisi yang ada di lingkungan sesuai dengan peran dan kebutuhan yang ada di masyarakat." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid memahami wilayah Negara Kesatuan Republik Indonesia sebagai satu kesatuan yang utuh dan wawasan nusantara; berpartisipasi aktif untuk menjaga keutuhan wilayah Negara Kesatuan Republik Indonesia." },
            ],
            materi: [
              "Sejarah perumusan & pengesahan Pancasila dan UUD NRI 1945",
              "Kedudukan dan fungsi Pancasila sebagai dasar negara & ideologi",
              "Norma, keadilan, dan tata urutan peraturan perundang-undangan",
              "Keberagaman SARA dalam bingkai Bhinneka Tunggal Ika",
              "Wilayah NKRI, otonomi daerah, dan Wawasan Nusantara",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak", cp: "Murid mampu menganalisis dan memaknai informasi berupa gagasan, pikiran, perasaan, pandangan, arahan atau pesan yang tepat dari berbagai tipe teks (nonfiksi dan fiksi) audiovisual dan aural dalam bentuk monolog, dialog, dan gelar wicara." },
              { nama: "Membaca dan Memirsa", cp: "Murid memahami informasi berupa gagasan, pikiran, pandangan, arahan atau pesan dari berbagai tipe teks misalnya teks deskripsi, narasi, puisi, eksplanasi dan eksposisi dari teks visual dan audiovisual untuk menemukan makna yang tersurat dan tersirat." },
              { nama: "Berbicara dan Mempresentasikan", cp: "Murid mampu menyampaikan gagasan, pikiran, pandangan, arahan atau pesan untuk tujuan pengajuan usul, pemecahan masalah, dan pemberian solusi secara lisan dalam bentuk monolog dan dialog logis, kritis, dan kreatif." },
              { nama: "Menulis", cp: "Murid mampu menulis gagasan, pikiran, pandangan, arahan atau pesan tertulis untuk berbagai tujuan secara logis, kritis, dan kreatif. Murid juga menuliskan hasil penelitian menggunakan metodologi sederhana dengan mengutip sumber rujukan secara etis." },
            ],
            materi: [
              "Teks deskripsi & cerita fantasi",
              "Teks prosedur & teks laporan hasil observasi",
              "Teks berita, iklan, slogan, dan poster",
              "Teks eksposisi, eksplanasi, dan teks persuasi",
              "Teks tanggapan, teks diskusi, dan cerita inspiratif",
              "Puisi rakyat, puisi modern, dan drama",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid dapat membaca, menulis, dan membandingkan bilangan bulat, bilangan rasional dan irasional, bilangan desimal, bilangan berpangkat bulat dan akar, bilangan dalam notasi ilmiah. Mereka dapat menerapkan operasi aritmetika pada bilangan real, dan memberikan estimasi/perkiraan dalam menyelesaikan masalah (termasuk berkaitan dengan literasi finansial)." },
              { nama: "Aljabar", cp: "Murid dapat mengenali, memprediksi dan menggeneralisasi pola dalam bentuk susunan benda dan bilangan; menyatakan suatu situasi ke dalam bentuk aljabar; menggunakan sifat-sifat operasi untuk menghasilkan bentuk aljabar yang ekuivalen; memahami relasi dan fungsi (domain, kodomain, range) serta menyajikannya dalam bentuk diagram panah, tabel, himpunan pasangan berurutan, dan grafik; menyelesaikan persamaan dan pertidaksamaan linear satu variabel; serta menyelesaikan sistem persaman linear dua variabel melalui beberapa cara." },
              { nama: "Pengukuran", cp: "Murid dapat menjelaskan cara untuk menentukan luas lingkaran dan menyelesaikan masalah yang terkait. Mereka dapat menjelaskan cara untuk menentukan luas permukaan dan volume bangun ruang (prisma, tabung, bola, limas dan kerucut) dan menyelesaikan masalah yang terkait." },
              { nama: "Geometri", cp: "Murid dapat membuat jaring-jaring bangun ruang dan membuat bangun ruang tersebut dari jaring-jaringnya; menggunakan hubungan antar-sudut yang terbentuk oleh dua garis yang berpotongan dan sejajar; menunjukkan kebenaran teorema Pythagoras dan menggunakannya; melakukan transformasi tunggal (refleksi, translasi, rotasi, dan dilatasi) titik, garis, dan bangun datar pada bidang koordinat Kartesius." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat merumuskan pertanyaan, mengumpulkan, menyajikan, dan menganalisis data untuk menjawab pertanyaan; menggunakan diagram batang dan diagram lingkaran; mengambil sampel yang mewakili suatu populasi; menentukan dan menafsirkan rerata (mean), median, modus, dan jangkauan (range); serta menjelaskan dan menggunakan pengertian peluang dan frekuensi relatif untuk menentukan frekuensi harapan satu kejadian pada suatu percobaan sederhana." },
            ],
            materi: [
              "Bilangan bulat, rasional, irasional, berpangkat, & notasi ilmiah",
              "Aritmetika sosial (literasi finansial)",
              "Bentuk aljabar, persamaan & pertidaksamaan linear satu variabel (PLSV)",
              "Relasi, fungsi, persamaan garis lurus, & SPLDV",
              "Kesebangunan, kekongruenan, & Teorema Pythagoras",
              "Lingkaran & bangun ruang sisi datar maupun sisi lengkung",
              "Transformasi geometri pada koordinat Kartesius",
              "Statistika (mean, median, modus, range) & peluang empirik/teoretik",
            ],
          },
          "Bahasa Inggris": {
            elemen: [
              { nama: "Menyimak - Berbicara (Listening - Speaking)", cp: "Murid menggunakan bahasa Inggris untuk berinteraksi dan saling bertukar ide, pengalaman, minat, pendapat dan pandangan dengan guru, teman sebaya dan orang lain dalam berbagai macam konteks familiar yang formal dan informal." },
              { nama: "Membaca - Memirsa (Reading - Viewing)", cp: "Murid membaca dan merespons teks familiar dan tidak familiar yang mengandung struktur yang telah dipelajari dan kosakata yang familiar secara mandiri. Mereka mencari dan mengevaluasi ide utama dan informasi spesifik dalam berbagai jenis teks." },
              { nama: "Menulis - Mempresentasikan (Writing - Presenting)", cp: "Murid mengomunikasikan ide dan pengalaman mereka melalui paragraf sederhana dan terstruktur, menunjukkan perkembangan dalam penggunaan kosakata spesifik dan struktur kalimat sederhana." },
            ],
            materi: [
              "Descriptive text (people, animals, places, things)",
              "Recount text (personal experiences & historical events)",
              "Narrative text (fables, legends, fairy tales)",
              "Procedure text (recipes & manuals)",
              "Report text (natural & social phenomena)",
              "Functional texts (announcements, invitations, short messages)",
            ],
          },
          "Ilmu Pengetahuan Alam (IPA)": {
            elemen: [
              { nama: "Pemahaman IPA", cp: "Murid mampu melakukan pengukuran terhadap aspek fisis yang mereka temui dan memanfaatkan ragam gerak dan gaya (force), memahami hubungan konsep usaha dan energi, mengukur besaran suhu yang diakibatkan oleh energi kalor yang diberikan, sekaligus dapat membedakan isolator dan konduktor kalor; memahami gerak, gaya dan tekanan, termasuk pesawat sederhana; memahami getaran dan gelombang, pemantulan dan pembiasan cahaya termasuk alat-alat optik sederhana; memahami proses identifikasi makhluk hidup sesuai dengan karakteristiknya; sifat dan karakteristik zat, perubahan fisika dan kimia, serta pemisahan campuran sederhana; sistem organisasi kehidupan, fungsi, serta kelainan atau gangguan yang muncul pada sistem organ; interaksi antar makhluk hidup dan lingkungannya dalam merancang upaya-upaya untuk mencegah dan mengatasi pencemaran dan perubahan iklim; pewarisan sifat dan penerapan bioteknologi di lingkungan sekitarnya; membuat rangkaian listrik sederhana, memahami gejala kemagnetan dan kelistrikan untuk menyelesaikan tantangan atau masalah yang dihadapi dalam kehidupan sehari-hari; mengelaborasikan pemahamannya tentang posisi relatif bumi-bulan-matahari dalam sistem tata surya dan memahami struktur lapisan bumi untuk menjelaskan fenomena alam yang terjadi dalam rangka mitigasi bencana." },
              { nama: "Keterampilan Proses", cp: "Murid mengamati, mempertanyakan dan memprediksi, merencanakan dan melakukan penyelidikan, memproses dan menganalisis data dan informasi, mengevaluasi dan refleksi, serta mengomunikasikan hasil penyelidikan secara kolaboratif." },
            ],
            materi: [
              "Hakikat ilmu sains dan pengukuran",
              "Zat, wujud zat, perubahan fisika-kimia, & pemisahan campuran",
              "Suhu, kalor, dan pemuaian",
              "Gerak, gaya, hukum Newton, usaha, energi, & pesawat sederhana",
              "Tekanan zat padat, cair, dan gas",
              "Getaran, gelombang, bunyi, cahaya, & alat optik",
              "Listrik statis, listrik dinamis, kemagnetan, & induksi elektromagnetik",
              "Klasifikasi makhluk hidup, ekologi, & keanekaragaman hayati",
              "Sistem organ manusia (pencernaan, peredaran darah, pernapasan, ekskresi, koordinasi, reproduksi)",
              "Pewarisan sifat (genetika) dan bioteknologi",
              "Struktur lapisan Bumi, mitigasi bencana, dan Tata Surya",
            ],
          },
          "Ilmu Pengetahuan Sosial (IPS)": {
            elemen: [
              { nama: "Pemahaman Konsep", cp: "Murid memahami keberadaan diri dan keluarga di tengah lingkungan sosial terdekatnya. Ia menganalisis hubungan antara kondisi geografis daerah dengan karakteristik masyarakat dan cara mereka beraktivitas. Murid juga memahami bagaimana masyarakat saling berupaya memenuhi kebutuhan hidupnya. Ia menganalisis isu pemberdayaan masyarakat untuk ikut memberikan kontribusi yang positif terhadap lingkungan sekitarnya. Murid mengeksplorasi kondisi sosial lingkungan sekitar. Ia mengurutkan peristiwa sejarah dalam kerangka kronologis dan menghubungkannya dengan kondisi saat ini untuk mengambil makna guna mengembangkan kehidupan yang lebih baik. Ia mengenali karakteristik dan potensi yang dimiliki lingkungannya untuk menjadi bagian dari masyarakat dunia." },
              { nama: "Keterampilan Proses", cp: "Murid menerapkan pemahaman konsep melalui pendekatan keterampilan proses dengan cara mengamati, menanya, mengumpulkan informasi, menganalisis, menyimpulkan, dan mengomunikasikan hasil analisis terkait fenomena sosial, ekonomi, geografis, dan sejarah." },
            ],
            materi: [
              "Kondisi geografis Indonesia dan pelestarian sumber daya alam",
              "Interaksi sosial, sosialisasi, dan dinamika kelompok sosial",
              "Aktivitas pemenuhan kebutuhan, kelangkaan, pasar, dan uang",
              "Perubahan sosial budaya dan globalisasi",
              "Pemberdayaan masyarakat dan literasi finansial",
              "Sejarah masa praaksara, Hindu-Buddha, Islam, kolonialisme, hingga kemerdekaan",
              "Kerja sama internasional dan pembangunan berkelanjutan",
            ],
          },
          "Informatika": {
            elemen: [
              { nama: "Berpikir Komputasional (BK)", cp: "Murid mampu menerapkan berpikir komputasional untuk menghasilkan beberapa solusi dalam menyelesaikan persoalan dengan data diskrit bervolume kecil dan mendisposisikan berpikir komputasional dalam bidang lain terutama dalam literasi, numerasi, dan literasi sains (computationally literate)." },
              { nama: "Literasi Digital (LD)", cp: "Murid mampu memahami cara kerja dan penggunaan mesin pencari di internet; mengetahui kredibilitas sumber informasi digital dan mengenal ekosistem media pers digital; membedakan fakta dan opini; memahami pemanfaatan perkakas teknologi digital untuk membuat laporan, presentasi, serta analisis dan interpretasi data; memahami konsep dan penerapan keamanan data dan informasi dalam dunia digital." },
              { nama: "Analisis Data (AD)", cp: "Murid mampu mengakses, mengolah, mengelola, dan menganalisis data secara efisien, terstruktur, dan sistematis untuk menginterpretasi dan memprediksi sekumpulan data dari situasi konkret sehari-hari dengan menggunakan perkakas TIK atau manual." },
              { nama: "Algoritma dan Pemrograman (AP)", cp: "Murid mampu memahami objek-objek dan instruksi dalam sebuah lingkungan pemrograman blok (visual) untuk mengembangkan program visual sederhana berdasarkan contoh-contoh yang diberikan, mengembangkan karya digital kreatif (game, animasi, atau presentasi), menerapkan aturan translasi konsep dari satu bahasa visual ke bahasa visual lainnya, serta mengenal pemrograman tekstual sederhana." },
            ],
            materi: [
              "Berpikir komputasional (dekomposisi, pengenalan pola, abstraksi, algoritma)",
              "Teknologi informasi dan komunikasi (perkakas pengolah kata, angka, presentasi)",
              "Sistem komputer & jaringan komputer/internet dasar",
              "Analisis data menggunakan lembar kerja (spreadsheet)",
              "Algoritma dan pemrograman visual (Scratch/Blockly) & pengenalan tekstual",
              "Dampak sosial informatika, etika digital, dan keamanan siber dasar",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Mengalami, Merefleksikan & Berpikir Artistik", cp: "Murid menggunakan dan mengembangkan unsur-unsur bunyi musik berupa nada, irama, dan melodi dengan menggunakan instrumen atau teknologi yang tersedia serta menunjukkan kepekaan terhadap konteks budaya." },
              { nama: "Menciptakan & Berdampak", cp: "Murid menghasilkan gagasan hingga menjadi karya musik yang otentik dalam sebuah sajian dengan kepekaan akan unsur-unsur bunyi musik baik intrinsik maupun ekstrinsik serta keragaman konteks." },
            ],
            materi: [
              "Teknik vokal solo dan vokal grup",
              "Bernyanyi lagu daerah dan lagu populer Nusantara",
              "Permainan ansambel musik tradisional dan modern",
              "Aransemen lagu sederhana dan apresiasi pertunjukan musik",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Mengalami, Merefleksikan & Berpikir Artistik", cp: "Murid mampu mengamati, mengenal, merekam dan menuangkan pengalaman dan pengamatannya terhadap lingkungan, perasaan, empati atau penilaiannya secara visual dengan menggunakan proporsi, gestur, ruang yang rinci." },
              { nama: "Menciptakan & Berdampak", cp: "Murid mampu menciptakan karya seni dengan menggunakan dan menggabungkan pengetahuan elemen seni rupa atau prinsip desain dan keterampilan yang telah dipelajari sebelumnya, dalam konteks ekspresi pribadi atau sesuai topik tertentu." },
            ],
            materi: [
              "Menggambar flora, fauna, alam benda, dan perspektif",
              "Desain poster, tipografi, dan ragam hias Nusantara",
              "Seni lukis, seni patung, dan seni grafis sederhana",
              "Perencanaan dan penyelenggaraan pameran karya seni rupa",
            ],
          },
        },
      },
    },
  },

  "SMA/MA": {
    label: "SMA / MA (Pendidikan Menengah Atas)",
    lampiran: "Lampiran II • SMA/MA",
    fases: {
      "Fase E": {
        label: "Fase E (Kelas X SMA/MA)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid menganalisis ayat Al-Qur'an dan hadis tentang perintah untuk berkompetisi dalam kebaikan dan etos kerja serta larangan pergaulan bebas dan zina; dapat membaca Al-Qur'an dengan tartil, menghafal dengan fasih dan lancar ayat Al-Qur'an serta hadis tentang perintah untuk berkompetisi dalam kebaikan dan etos kerja serta bahaya dari pergaulan bebas dan zina." },
              { nama: "Akidah", cp: "Murid menganalisis makna syu'abul iman (cabang-cabang iman), pengertian, dalil, macam dan manfaatnya." },
              { nama: "Akhlak", cp: "Murid menganalisis manfaat menghindari akhlak mazmumah; membuat karya yang mengandung konten manfaat menghindari sikap mazmumah; membiasakan diri untuk menghindari akhlak mazmumah dan menampilkan akhlak mahmudah dalam kehidupan sehari-hari." },
              { nama: "Fikih", cp: "Murid menganalisis implementasi fikih muamalah dan al-kulliyat al-khamsah (lima prinsip dasar hukum Islam)." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid menganalisis sejarah dan peran tokoh ulama penyebar ajaran Islam di Indonesia." },
            ],
            materi: [
              "Kompetisi dalam kebaikan & etos kerja (Q.S. Al-Ma'idah: 48 & At-Taubah: 105)",
              "Larangan pergaulan bebas dan zina (Q.S. Al-Isra': 32 & An-Nur: 2)",
              "Hakikat mencintai Allah, khauf, raja', tawakal, dan syu'abul iman",
              "Menghindari sifat berfoya-foya, riya', sum'ah, takabur, dan hasad",
              "Fikih muamalah (asuransi, bank, koperasi syariah) & Al-Kulliyat Al-Khamsah",
              "Sejarah masuknya Islam di Indonesia dan peran Wali Songo",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid menganalisis cara pandang para pendiri negara tentang rumusan Pancasila sebagai dasar negara; menganalisis fungsi dan kedudukan Pancasila sebagai dasar negara, ideologi negara, dan identitas nasional; mengenali dan menggunakan produk dalam negeri sekaligus mempromosikan budaya lokal dan nasional." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid menganalisis hak dan kewajiban warga negara yang diatur dalam Undang-Undang Dasar Negara Republik Indonesia Tahun 1945; mendemonstrasikan praktik kemerdekaan berpendapat warga negara dalam era keterbukaan informasi sesuai dengan nilai-nilai Pancasila; menganalisis kasus pelanggaran hak dan pengingkaran kewajiban serta merumuskan solusi secara kreatif, kritis, dan inovatif untuk memecahkan kasus pelanggaran hak dan pengingkaran kewajiban." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid menginisiasi kegiatan bersama atau gotong royong dalam praktik hidup sehari-hari untuk membangun masyarakat sekitar dan masyarakat Indonesia berdasarkan nilai-nilai Pancasila." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid memberi contoh dan memiliki kesadaran akan hak dan kewajibannya sebagai warga sekolah, warga masyarakat dan warga negara; memahami peran dan kedudukannya sebagai warga negara Indonesia." },
            ],
            materi: [
              "Cara pandang pendiri bangsa tentang rumusan & isi Pancasila",
              "Pancasila sebagai ideologi terbuka dan identitas nasional",
              "Hak dan kewajiban warga negara menurut UUD NRI 1945",
              "Kemerdekaan berpendapat di era keterbukaan informasi",
              "Bhineka Tunggal Ika dan harmoni dalam keberagaman",
              "Sistem pertahanan dan keamanan negara serta kesadaran bela negara",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak", cp: "Murid mampu mengevaluasi dan mengkreasi informasi berupa gagasan, pikiran, perasaan, pandangan, arahan atau pesan yang akurat dari menyimak berbagai tipe teks (nonfiksi dan fiksi) dalam bentuk monolog, dialog, dan gelar wicara." },
              { nama: "Membaca dan Memirsa", cp: "Murid mampu mengevaluasi informasi berupa gagasan, pikiran, pandangan, arahan atau pesan dari berbagai tipe teks, misalnya deskripsi, laporan, narasi, rekon, eksplanasi, eksposisi dan diskusi, dari teks visual dan audiovisual untuk menemukan makna yang tersurat dan tersirat." },
              { nama: "Berbicara dan Mempresentasikan", cp: "Murid mampu mengolah dan menyajikan gagasan, pikiran, pandangan, arahan atau pesan untuk tujuan pengajuan usul, perumusan masalah, dan solusi dalam bentuk monolog, dialog, dan gelar wicara secara logis, runtut, kritis, dan kreatif." },
              { nama: "Menulis", cp: "Murid mampu menulis gagasan, pikiran, pandangan, arahan atau pesan tertulis untuk berbagai tujuan secara logis, kritis, dan kreatif dalam bentuk teks informasional dan/atau fiksi." },
            ],
            materi: [
              "Teks laporan hasil observasi (LHO) yang objektif",
              "Teks anekdot dan kritik sosial",
              "Hikayat (cerita rakyat klasik) dan nilai-nilainya",
              "Teks negosiasi dan kesepakatan bisnis/sosial",
              "Teks biografi tokoh inspiratif",
              "Puisi dan musikalisasi puisi",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid dapat menggeneralisasi sifat-sifat bilangan berpangkat (termasuk bilangan pangkat pecahan). Mereka dapat menerapkan barisan dan deret aritmetika dan geometri, termasuk masalah yang terkait bunga tunggal dan bunga majemuk." },
              { nama: "Aljabar dan Fungsi", cp: "Murid dapat menyelesaikan masalah yang berkaitan dengan sistem persamaan linear tiga variabel dan sistem pertidaksamaan linear dua variabel. Mereka dapat menyelesaikan masalah yang berkaitan dengan persamaan dan fungsi kuadrat (termasuk akar imajiner), serta persamaan eksponensial (berbasis/bilangan pokok sama) dan fungsi eksponensial." },
              { nama: "Geometri", cp: "Murid dapat menyelesaikan permasalahan segitiga siku-siku yang melibatkan perbandingan trigonometri dan aplikasinya." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat merepresentasikan dan menginterpretasi data dengan cara menentukan jangkauan kuartil dan interkuartil. Mereka dapat membuat dan menginterpretasi diagram box plot (box-and-whisker plot) dan menggunakannya untuk membandingkan himpunan data. Mereka dapat menggunakan dari box plot, histogram dan dot plot sesuai dengan natur data dan kebutuhan. Mereka dapat menggunakan diagram pencar untuk menyelidiki dan menjelaskan hubungan antara dua variabel numerik (termasuk salah satunya variabel bebas berupa waktu). Mereka dapat mengevaluasi laporan statistika di media berdasarkan tampilan, statistika dan representasi data. Murid dapat menjelaskan peluang dan menentukan frekuensi harapan dari kejadian majemuk. Mereka menyelidiki konsep dari kejadian saling bebas dan saling lepas, dan menentukan peluangnya." },
            ],
            materi: [
              "Eksponen (bilangan berpangkat pecahan) dan logaritma",
              "Barisan dan deret aritmetika serta geometri (bunga tunggal & majemuk)",
              "Sistem persamaan linear tiga variabel (SPLTV) & SPtLDV",
              "Persamaan dan fungsi kuadrat (termasuk akar imajiner)",
              "Fungsi eksponensial dan aplikasinya",
              "Perbandingan trigonometri pada segitiga siku-siku",
              "Statistika: kuartil, box plot, histogram, dot plot, dan diagram pencar (scatter plot)",
              "Peluang kejadian majemuk (saling lepas dan saling bebas)",
            ],
          },
          "Bahasa Inggris": {
            elemen: [
              { nama: "Menyimak - Berbicara (Listening - Speaking)", cp: "Murid menggunakan bahasa Inggris untuk berkomunikasi dengan guru, teman sebaya dan orang lain dalam berbagai macam situasi dan tujuan. Mereka menggunakan dan merespons pertanyaan dan menggunakan strategi untuk memulai dan mempertahankan percakapan dan diskusi." },
              { nama: "Membaca - Memirsa (Reading - Viewing)", cp: "Murid membaca dan merespons berbagai macam teks seperti narasi, deskripsi, prosedur, eksposisi, recount, dan report. Mereka membaca untuk mempelajari sesuatu atau untuk mendapatkan informasi. Mereka mencari dan mengevaluasi detil spesifik dan inti dari berbagai macam jenis teks." },
              { nama: "Menulis - Mempresentasikan (Writing - Presenting)", cp: "Murid menulis berbagai jenis teks fiksi dan non-fiksi, melalui aktivitas yang dipandu, menunjukkan kesadaran murid terhadap tujuan dan target pembaca." },
            ],
            materi: [
              "Recount text (great athletes & historical events)",
              "Narrative text (fractured stories & legends)",
              "Procedure text (healthy lifestyle & digital tips)",
              "Analytical exposition text (current social issues)",
              "Descriptive text (tourism destinations & cultural heritage)",
            ],
          },
          "Ilmu Pengetahuan Alam (IPA) - Fisika, Kimia, Biologi": {
            elemen: [
              { nama: "Pemahaman IPA (Fisika, Kimia, Biologi)", cp: "Murid memiliki kemampuan untuk responsif terhadap isu-isu global dan berperan aktif dalam memberikan penyelesaian masalah. Kemampuan tersebut antara lain mengamati, mempertanyakan dan memprediksi, merencanakan dan melakukan penelitian, memproses dan menganalisis data dan informasi, mengevaluasi dan merefleksi, serta mengomunikasikan dalam bentuk projek sederhana atau simulasi visual menggunakan aplikasi teknologi yang tersedia terkait dengan energi alternatif, pemanasan global, pencemaran lingkungan, nano teknologi, bioteknologi, kimia dalam kehidupan sehari-hari, pemanfaatan limbah dan bahan alam, pandemi akibat infeksi virus. Semua upaya tersebut diarahkan pada pencapaian tujuan pembangunan yang berkelanjutan (SDGs)." },
              { nama: "Keterampilan Proses", cp: "Murid melakukan pengukuran dalam kerja ilmiah, merancang penyelidikan eksperimental, mengolah data ketidakpastian pengukuran, menganalisis hubungan antarvariabel, dan mengomunikasikan hasil penelitian berbasis proyek." },
            ],
            materi: [
              "Pengukuran dalam kerja ilmiah & angka penting",
              "Energi terbarukan dan pemanasan global (perubahan iklim)",
              "Kimia hijau, struktur atom, sistem periodik unsur, & hukum dasar kimia",
              "Nanoteknologi dan kimia dalam kehidupan sehari-hari",
              "Virus dan peranannya dalam kesehatan & pandemi",
              "Keanekaragaman hayati, ekosistem, dan bioteknologi",
              "Pemanfaatan limbah dan bahan alam untuk tujuan pembangunan berkelanjutan (SDGs)",
            ],
          },
          "Ilmu Pengetahuan Sosial (IPS) - Sejarah, Geografi, Ekonomi, Sosiologi": {
            elemen: [
              { nama: "Pemahaman Konsep IPS", cp: "Murid mampu memahami fungsi sosiologi sebagai ilmu yang secara kritis mengkaji masyarakat. Di samping itu murid mampu mengenal identitas diri, menjelaskan tindakan sosial, menjelaskan hubungan sosial, menjelaskan peran lembaga sosial dalam mewujudkan tertib sosial, dan memahami berbagai ragam gejala sosial yang ada di masyarakat multikultural melalui konsep-konsep dasar sosiologi. Murid juga mampu memahami konsep dasar ilmu sejarah serta mengenali penelitian sejarah untuk menganalisis keterhubungan antara masa lampau, masa kini, dan masa yang akan datang ketika mempelajari berbagai peristiwa atau kejadian penting dalam lingkup lokal, nasional dan global mulai dari masa kerajaan Hindu-Buddha hingga masa kerajaan Islam. Selain itu, murid mampu memahami konsep dasar ilmu geografi, peta, pengindraan jauh, Sistem Informasi Geografis (SIG), penelitian geografi, dan fenomena geosfer fisik yaitu litosfer, atmosfer, dan hidrosfer sebagai ruang kehidupan. Murid juga mampu memahami konsep dasar ilmu ekonomi seperti kelangkaan, biaya peluang, kegiatan ekonomi, permintaan, penawaran, keseimbangan pasar, serta lembaga keuangan dan literasi keuangan." },
              { nama: "Keterampilan Proses", cp: "Murid melakukan penelitian sosial sederhana, membaca dan menginterpretasi peta/grafik ekonomi, menganalisis sumber sejarah secara kritis, dan menyajikan solusi atas permasalahan sosial-ekonomi di lingkungan sekitar." },
            ],
            materi: [
              "Pengantar ilmu sejarah, penelitian sejarah, serta kerajaan Hindu-Buddha & Islam di Nusantara",
              "Konsep dasar geografi, peta, pengindraan jauh, SIG, dan fenomena geosfer (litosfer, atmosfer, hidrosfer)",
              "Kelangkaan, biaya peluang, permintaan-penawaran, keseimbangan pasar, dan lembaga keuangan",
              "Fungsi sosiologi, tindakan sosial, interaksi sosial, lembaga sosial, dan gejala sosial di masyarakat",
            ],
          },
          "Informatika": {
            elemen: [
              { nama: "Berpikir Komputasional (BK)", cp: "Murid mampu memahami validitas sumber data; memahami konsep struktur data dan algoritma standar; menerapkan proses komputasi yang dilakukan manusia secara mandiri atau berkelompok untuk mendapatkan data yang bersih, benar, dan terpercaya; menerapkan struktur data dan algoritma standar untuk menghasilkan berbagai solusi dalam menyelesaikan persoalan yang mengandung himpunan data berstruktur kompleks dengan volume tidak kecil; serta menuliskan solusi rancangan program sederhana dalam format pseudocode yang dekat dengan bahasa komputer." },
              { nama: "Literasi Digital (LD)", cp: "Murid mampu memahami penggunaan mesin pencari dengan variabel yang lebih banyak; mengetahui ekosistem periksa fakta untuk memilah fakta dan bukan; menggunakan cara membaca lateral untuk mengevaluasi berbagai informasi digital; memahami pemanfaatan lebih beragam perkakas teknologi digital untuk membuat laporan, presentasi, serta analisis dan interpretasi data; memahami konsep dan penerapan serta konfigurasi keamanan dasar untuk konektivitas jaringan data lokal dan internet baik kabel maupun nirkabel; serta memahami pemanfaatan media digital untuk produksi dan diseminasi konten, partisipasi dan kolaborasi." },
              { nama: "Analisis Data (AD)", cp: "Murid mampu memahami aspek privasi dan keamanan data; mengumpulkan data secara otomatis dari berbagai sumber data; memodelkan data berbagai bidang; menerapkan siklus pengolahan data (pengumpulan, pengolahan, visualisasi, analisis, interpretasi, dan publikasi) dengan menggunakan perkakas TIK yang sesuai, serta menerapkan strategi pengelolaan data yang tepat guna dengan mempertimbangkan volume dan kompleksitasnya." },
              { nama: "Algoritma dan Pemrograman (AP)", cp: "Murid mampu memahami penerapan praktik baik konsep pemrograman prosedural dalam salah satu bahasa pemrograman prosedural dan mampu mengembangkan program yang terstruktur dalam notasi algoritma atau notasi lain, berdasarkan strategi algoritmik yang tepat." },
            ],
            materi: [
              "Struktur data (stack, queue) dan algoritma pencarian/pengurutan standar",
              "Integrasi aplikasi perkantoran & literasi informasi digital (lateral reading)",
              "Sistem komputer dan jaringan komputer/internet",
              "Siklus pengolahan, pemodelan, dan visualisasi data",
              "Algoritma dan pemrograman prosedural tekstual (bahasa C / Python)",
              "Dampak sosial informatika dan keamanan siber",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Mengalami, Merefleksikan & Menciptakan", cp: "Murid menyimak, melibatkan diri secara aktif dalam praktik bermusik, mengeksplorasi unsur-unsur bunyi-musik berupa nada, irama, melodi, harmoni, timbre, tempo, dan dinamika menggunakan teknologi yang tersedia, serta menghasilkan karya musik yang otentik." },
            ],
            materi: [
              "Eksplorasi unsur musik (harmoni, timbre, dinamika)",
              "Apresiasi dan analisis karya musik tradisional & modern",
              "Komposisi dan aransemen musik digital/akustik",
              "Pertunjukan musik kolaboratif",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Mengalami, Berpikir Artistik & Menciptakan", cp: "Murid mampu mengamati, mengenal, merekam dan menuangkan pengalaman dan pengamatannya terhadap lingkungan, perasaan, empati atau penilaiannya secara visual dengan menggunakan proporsi, gestur, ruang yang rinci serta menciptakan karya seni rupa yang berdampak." },
            ],
            materi: [
              "Eksplorasi medium, teknik, dan gaya seni rupa 2D/3D",
              "Desain komunikasi visual dan karya kriya inovatif",
              "Dokumentasi proses kreatif (jurnal visual)",
              "Kurasi dan pameran seni rupa sekolah",
            ],
          },
        },
      },

      "Fase F": {
        label: "Fase F (Kelas XI – XII SMA/MA)",
        mapel: {
          "Pendidikan Agama Islam dan Budi Pekerti": {
            elemen: [
              { nama: "Al-Qur'an dan Hadis", cp: "Murid mampu membaca dengan tartil, menghafal, memahami, dan menganalisis ayat Al-Qur'an dan hadis tentang berpikir kritis, ilmu pengetahuan dan teknologi, toleransi, memelihara kehidupan manusia, musibah, ujian, cinta tanah air dan moderasi beragama." },
              { nama: "Akidah", cp: "Murid menganalisis cabang-cabang iman, keterkaitan antara iman, Islam dan ihsan, serta dasar-dasar, tujuan dan manfaat ilmu kalam." },
              { nama: "Akhlak", cp: "Murid dapat memecahkan masalah perkelahian antarpelajar, minuman keras (miras), dan narkoba dalam Islam; menganalisis adab menggunakan media sosial dalam Islam; menganalisis dampak negatif sikap munafik, keras hati, dan keras kepala." },
              { nama: "Fikih", cp: "Murid mampu menganalisis ketentuan pelaksanaan khotbah, tablig dan dakwah, ketentuan pernikahan dalam Islam, mawaris, dan konsep ijtihad." },
              { nama: "Sejarah Peradaban Islam", cp: "Murid mampu menganalisis peran dan keteladanan tokoh ulama penyebar ajaran Islam di Indonesia, perkembangan peradaban Islam di dunia, dan peran organisasi-organisasi Islam di Indonesia." },
            ],
            materi: [
              "Berpikir kritis & IPTEK (Q.S. Ali 'Imran: 190-191)",
              "Moderasi beragama, toleransi, & memelihara kehidupan manusia",
              "Keterkaitan Iman, Islam, dan Ihsan serta Ilmu Kalam",
              "Adab bermedia sosial & menjauhi miras, narkoba, dan tawuran",
              "Khotbah, tablig, dakwah, fikih munakahat (pernikahan), mawaris (waris), & ijtihad",
              "Peradaban Islam modern & peran organisasi Islam di Indonesia",
            ],
          },
          "Pendidikan Pancasila": {
            elemen: [
              { nama: "Pancasila", cp: "Murid mendeskripsikan rumusan dan keterkaitan sila-sila dalam Pancasila; menganalisis kedudukan Pancasila sebagai ideologi terbuka; menganalisis peluang dan tantangan penerapan nilai-nilai Pancasila dalam kehidupan global; membiasakan perilaku yang sesuai dengan nilai-nilai Pancasila sebagai identitas nasional dalam kehidupan sehari-hari." },
              { nama: "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945", cp: "Murid menganalisis produk perundang-undangan dan mengevaluasi ketidaksesuaian antarproduk perundang-undangan; mempraktikkan sikap dan perilaku dalam menjaga keutuhan Negara Kesatuan Republik Indonesia." },
              { nama: "Bhinneka Tunggal Ika", cp: "Murid menganalisis potensi konflik dan bersama-sama memberi solusi yang berkeadilan terhadap permasalahan keberagaman di masyarakat; menginisiasi kegiatan bersama dengan prinsip gotong royong dalam praktik hidup sehari-hari." },
              { nama: "Negara Kesatuan Republik Indonesia", cp: "Murid mendemonstrasikan praktik demokrasi dalam kehidupan berbangsa dan bernegara; menganalisis dan merumuskan solusi terkait ancaman, tantangan, hambatan, dan gangguan (ATHG) yang dihadapi Indonesia; menganalisis bentuk negara, bentuk pemerintahan, sistem pemerintahan Indonesia, dan peran lembaga-lembaga negara dalam bidang politik, ekonomi, sosial, budaya, pertahanan dan keamanan." },
            ],
            materi: [
              "Pancasila sebagai ideologi terbuka di era globalisasi",
              "Evaluasi produk perundang-undangan & sistem hukum nasional",
              "Resolusi konflik dan harmoni dalam masyarakat multikultural",
              "Praktik demokrasi Pancasila & sistem pemerintahan Indonesia",
              "Strategi menghadapi ATHG terhadap keutuhan NKRI",
            ],
          },
          "Bahasa Indonesia": {
            elemen: [
              { nama: "Menyimak & Membaca-Memirsa", cp: "Murid mampu mengevaluasi dan mengkreasi informasi berupa gagasan, pikiran, perasaan, pandangan, arahan atau pesan yang akurat dari berbagai tipe teks (nonfiksi dan fiksi) serta mengapresiasi karya sastra Indonesia." },
              { nama: "Berbicara-Mempresentasikan & Menulis", cp: "Murid mampu menyajikan gagasan secara logis, runtut, kritis, dan kreatif dalam bentuk diskusi, debat, karya ilmiah, resensi, dan teks sastra dengan memperhatikan kaidah kebahasaan serta etika pengutipan." },
            ],
            materi: [
              "Teks argumentasi dan ketahanan pangan/isu aktual",
              "Teks berita dan vlog informasi faktual",
              "Cerpen bertema sejarah dan drama pertunjukan",
              "Proposal kegiatan/penelitian dan karya tulis ilmiah",
              "Resensi buku fiksi/nonfiksi dan esai kritik sastra",
            ],
          },
          "Bahasa Indonesia Tingkat Lanjut": {
            elemen: [
              { nama: "Menyimak, Membaca, Berbicara & Menulis Lanjut", cp: "Murid mampu menganalisis, mengevaluasi, dan mengkreasi berbagai teks akademik, teks sastra klasik dan modern Nusantara, melakukan telaah kritis terhadap wacana publik, serta menyusun artikel ilmiah dan karya kreatif sastra secara mendalam dan estetis." },
            ],
            materi: [
              "Telaah kritis wacana media dan teks akademik",
              "Kajian sastra klasik, sastra modern, dan sastra dunia terjemahan",
              "Penulisan artikel ilmiah populer dan jurnalistik",
              "Debat kompetitif dan orasi ilmiah",
            ],
          },
          "Matematika": {
            elemen: [
              { nama: "Bilangan", cp: "Murid dapat memodelkan pinjaman dan investasi dengan bunga majemuk dan anuitas, serta menyelidiki (secara numerik atau grafis) pengaruh masing-masing parameter (suku bunga, periode pembayaran) dalam model tersebut." },
              { nama: "Aljabar dan Fungsi", cp: "Murid dapat menyatakan data dalam bentuk matriks; menentukan fungsi invers, komposisi fungsi, dan transformasi fungsi untuk memodelkan situasi dunia nyata menggunakan fungsi yang sesuai (linear, kuadrat, eksponensial)." },
              { nama: "Geometri", cp: "Murid dapat menerapkan teorema tentang lingkaran, dan menentukan panjang busur dan luas juring lingkaran untuk menyelesaikan masalah (termasuk menentukan lokasi posisi pada permukaan Bumi dan jarak antara dua tempat di Bumi)." },
              { nama: "Analisis Data dan Peluang", cp: "Murid dapat melakukan proses penyelidikan statistika untuk data bivariat; mengidentifikasi dan menjelaskan asosiasi antara dua variabel kategorikal dan antara dua variabel numerikal; memperkirakan model linear terbaik (best fit) pada data numerikal; membedakan hubungan asosiasi dan sebab-akibat; serta memahami konsep peluang bersyarat dan kejadian yang saling bebas menggunakan konsep permutasi dan kombinasi." },
            ],
            materi: [
              "Matematika keuangan: bunga majemuk dan anuitas",
              "Matriks (operasi, determinan, invers) dan aplikasinya",
              "Komposisi fungsi, fungsi invers, dan transformasi fungsi",
              "Lingkaran, garis singgung, panjang busur, dan luas juring",
              "Statistika bivariat, regresi linear (best fit), dan korelasi",
              "Kaidah pencacahan (permutasi, kombinasi) dan peluang bersyarat",
            ],
          },
          "Matematika Tingkat Lanjut": {
            elemen: [
              { nama: "Bilangan Kompleks & Polinomial", cp: "Murid dapat melakukan operasi aritmetika pada polinomial (suku banyak), menentukan faktor polinomial, dan menggunakan identitas polinomial untuk menyelesaikan masalah; serta memahami bilangan kompleks dan operasinya." },
              { nama: "Aljabar, Geometri & Kalkulus", cp: "Murid dapat melakukan operasi matriks dan transformasi geometri menggunakan matriks; memahami vektor pada bidang dan ruang; menganalisis irisan kerucut (lingkaran, elips, parabola, hiperbola); memahami fungsi trigonometri, limit fungsi, turunan fungsi, dan integral tak tentu serta tentu untuk menyelesaikan masalah laju perubahan dan luas daerah." },
            ],
            materi: [
              "Bilangan kompleks dan representasi geometrisnya",
              "Polinomial (suku banyak), teorema sisa, dan teorema faktor",
              "Matriks transformasi geometri dan vektor di R2 & R3",
              "Irisan kerucut (lingkaran, elips, parabola, hiperbola)",
              "Fungsi trigonometri dan identitas trigonometri",
              "Limit fungsi, turunan fungsi (diferensial), dan integral",
            ],
          },
          "Bahasa Inggris": {
            elemen: [
              { nama: "Menyimak, Membaca, Berbicara & Menulis", cp: "Murid menggunakan bahasa Inggris untuk berkomunikasi dan berdiskusi secara kritis tentang berbagai topik kompleks, mengevaluasi teks eksposisi hortatori, diskusi, dan narasi, serta memproduksi teks tertulis multimodal yang terstruktur untuk tujuan akademik maupun sosial." },
            ],
            materi: [
              "Hortatory exposition text (persuasive arguments)",
              "Discussion text (pros and cons of contemporary issues)",
              "Narrative text (complex stories & character analysis)",
              "Cause and effect & conditional sentences in context",
              "Academic & professional communication (application letters & presentations)",
            ],
          },
          "Bahasa Inggris Tingkat Lanjut": {
            elemen: [
              { nama: "Apresiasi Sastra & Wacana Kritis", cp: "Murid mampu menganalisis secara mendalam karya sastra berbahasa Inggris (puisi, cerpen, drama), mengevaluasi wacana akademik dan global secara kritis, serta menyusun esai argumentatif dan presentasi ilmiah dalam bahasa Inggris." },
            ],
            materi: [
              "Critical reading of academic & global discourse",
              "Literary analysis (English poetry, short stories, and drama)",
              "Argumentative essay writing & academic referencing",
              "Structured debate and public speaking",
            ],
          },
          "Fisika": {
            elemen: [
              { nama: "Pemahaman Fisika", cp: "Murid mampu menerapkan konsep dan prinsip vektor ke dalam kinematika dan dinamika gerak partikel, usaha dan energi fluida dinamis dalam kehidupan sehari-hari; memahami konsep kalor dan termodinamika serta penerapannya untuk menganalisis dampak perubahan iklim; menerapkan konsep dan prinsip gejala gelombang bunyi dan cahaya dalam menyelesaikan masalah; menerapkan konsep dan prinsip kelistrikan (baik statis maupun dinamis) dan kemagnetan dalam berbagai penyelesaian masalah dan berbagai produk teknologi; serta menerapkan konsep dan prinsip fenomena kuantum, relativitas, dan fisika inti serta teori dasar digital dalam kehidupan sehari-hari." },
              { nama: "Keterampilan Proses", cp: "Murid merancang dan melaksanakan eksperimen fisika secara mandiri/kolaboratif, mengolah data ketidakpastian dan grafik, mengevaluasi model fisis, serta mengomunikasikan hasil penyelidikan." },
            ],
            materi: [
              "Vektor, kinematika gerak lurus/parabola/melingkar, dan dinamika partikel",
              "Usaha, energi, momentum, impuls, dan dinamika rotasi",
              "Fluida statis dan fluida dinamis",
              "Kalor, teori kinetik gas, dan hukum termodinamika (terkait perubahan iklim)",
              "Gelombang mekanik, gelombang bunyi, gelombang cahaya, dan alat optik",
              "Listrik statis, rangkaian listrik arus searah (DC), kemagnetan, induksi elektromagnetik, dan arus bolak-balik (AC)",
              "Teori dasar fisika modern (relativitas, kuantum, radioaktivitas) dan teori dasar digital",
            ],
          },
          "Kimia": {
            elemen: [
              { nama: "Pemahaman Kimia", cp: "Murid mampu mengamati, menyelidiki dan menjelaskan fenomena sehari-hari sesuai kaidah kerja ilmiah dalam menjelaskan konsep kimia dalam keseharian; menerapkan operasi matematika dalam perhitungan kimia; mempelajari sifat, struktur dan interaksi partikel dalam membentuk berbagai senyawa termasuk pengolahan dan penerapannya dalam keseharian; memahami dan menjelaskan aspek energi, laju dan kesetimbangan reaksi kimia; menggunakan konsep asam-basa dalam keseharian; menggunakan transformasi energi kimia dalam keseharian termasuk termokimia dan elektrokimia; serta memahami kimia organik termasuk penerapannya dalam keseharian." },
              { nama: "Keterampilan Proses", cp: "Murid merancang percobaan kimia dengan memperhatikan keselamatan kerja laboratorium, menganalisis data stoikiometri dan kurva reaksi, serta mengomunikasikan solusi kimia berkelanjutan." },
            ],
            materi: [
              "Struktur atom, ikatan kimia, bentuk molekul, dan gaya antarmolekul",
              "Stoikiometri dan perhitungan kimia",
              "Termokimia (entalpi dan kalorimetri)",
              "Laju reaksi dan kesetimbangan kimia",
              "Larutan asam-basa, hidrolisis garam, larutan penyangga (buffer), dan titrasi",
              "Sifat koligatif larutan",
              "Reaksi redoks dan elektrokimia (sel volta & elektrolisis)",
              "Kimia organik (hidrokarbon, gugus fungsi, benzena, makromolekul/polimer)",
            ],
          },
          "Biologi": {
            elemen: [
              { nama: "Pemahaman Biologi", cp: "Murid memiliki kemampuan mendeskripsikan struktur sel serta bioproses yang terjadi seperti transpor membran dan pembelahan sel; menganalisis keterkaitan struktur organ pada sistem organ dengan fungsinya serta kelainan atau gangguan yang muncul pada sistem organ tersebut; memahami fungsi enzim dan mengenal proses metabolisme yang terjadi dalam tubuh; serta memiliki kemampuan menerapkan konsep pewarisan sifat, pertumbuhan dan perkembangan, mengevaluasi gagasan baru mengenai evolusi, dan inovasi teknologi biologi." },
              { nama: "Keterampilan Proses", cp: "Murid melakukan pengamatan mikroskopis dan eksperimen biologi, menganalisis data fisiologis/genetika, dan mengomunikasikan gagasan inovasi bioteknologi." },
            ],
            materi: [
              "Struktur sel, transpor membran, dan pembelahan sel (mitosis & meiosis)",
              "Struktur dan fungsi jaringan tumbuhan serta hewan",
              "Sistem organ manusia (gerak, sirkulasi, pencernaan, respirasi, ekskresi, koordinasi, imun, reproduksi)",
              "Pertumbuhan dan perkembangan makhluk hidup",
              "Enzim dan metabolisme sel (katabolisme & anabolisme)",
              "Substansi genetika, sintesis protein, hukum Mendel, dan mutasi",
              "Evolusi dan inovasi bioteknologi modern",
            ],
          },
          "Informatika": {
            elemen: [
              { nama: "Berpikir Komputasional & Algoritma Pemrograman", cp: "Murid mampu memahami strategi algoritmik standar (greedy, dynamic programming dasar, rekursi) untuk menyelesaikan persoalan kompleks dan mengembangkan program terstruktur dalam bahasa pemrograman tekstual." },
              { nama: "Jaringan Komputer, Internet & Analisis Data", cp: "Murid mampu memahami arsitektur jaringan komputer, keamanan informasi dan enkripsi dasar, serta melakukan analisis data kompleks dan kecerdasan artifisial (AI) dasar." },
            ],
            materi: [
              "Strategi algoritmik standar dan pemrograman tekstual lanjutan",
              "Jaringan komputer, topologi, protokol internet, dan keamanan siber",
              "Analisis data besar (big data) dan visualisasi interaktif",
              "Pengantar kecerdasan artifisial (AI) dan dampak sosial informatika",
            ],
          },
          "Sejarah": {
            elemen: [
              { nama: "Pemahaman Konsep & Keterampilan Berpikir Sejarah", cp: "Murid mampu menggunakan sumber sejarah primer dan sekunder untuk menganalisis peristiwa sejarah Indonesia secara diakronis dan sinkronis mulai dari masa kolonialisme dan perlawanan bangsa Indonesia, pergerakan kebangsaan Indonesia, pendudukan Jepang, proklamasi kemerdekaan Indonesia, perjuangan mempertahankan kemerdekaan, masa Demokrasi Liberal dan Demokrasi Terpimpin, masa Orde Baru, hingga masa Reformasi." },
            ],
            materi: [
              "Kolonialisme bangsa Barat dan perlawanan rakyat Nusantara",
              "Pergerakan kebangsaan Indonesia dan Sumpah Pemuda",
              "Pendudukan Jepang dan Proklamasi Kemerdekaan 17 Agustus 1945",
              "Perjuangan mempertahankan kemerdekaan (revolusi fisik & diplomasi)",
              "Indonesia masa Demokrasi Liberal dan Demokrasi Terpimpin",
              "Indonesia masa Orde Baru dan era Reformasi",
            ],
          },
          "Sejarah Tingkat Lanjut": {
            elemen: [
              { nama: "Sejarah Dunia & Historiografi", cp: "Murid mampu menganalisis keterkaitan peristiwa sejarah dunia (peradaban kuno, revolusi-revolusi besar dunia, Perang Dunia I & II, Perang Dingin, dan dinamika geopolitik kontemporer) dengan perkembangan sejarah Indonesia secara kritis." },
            ],
            materi: [
              "Peradaban besar dunia dan jalur rempah Nusantara",
              "Revolusi besar dunia (Amerika, Prancis, Industri, Rusia) dan pengaruhnya",
              "Perang Dunia I, Perang Dunia II, dan lahirnya PBB",
              "Perang Dingin, Gerakan Non-Blok, dan dekolonisasi Asia-Afrika",
              "Konflik kontemporer dunia dan historiografi kritis",
            ],
          },
          "Geografi": {
            elemen: [
              { nama: "Pemahaman Konsep & Keterampilan Geografis", cp: "Murid mampu menganalisis posisi strategis Indonesia dan potensi sumber daya alam; menganalisis keanekaragaman hayati Indonesia dan dunia; menganalisis dinamika kependudukan dan keragaman budaya; menganalisis mitigasi dan adaptasi kebencanaan; menganalisis wilayah, tata ruang, dan interaksi desa-kota; serta mengevaluasi kerja sama negara maju dan berkembang dengan memanfaatkan peta, pengindraan jauh, dan SIG." },
            ],
            materi: [
              "Posisi strategis Indonesia sebagai poros maritim dunia & potensi SDA",
              "Flora dan fauna di Indonesia dan dunia (bioma)",
              "Dinamika kependudukan (antropofer) dan keragaman budaya",
              "Mitigasi bencana alam dan adaptasi perubahan iklim",
              "Pengembangan wilayah, tata ruang, dan interaksi desa-kota",
              "Pemanfaatan pengindraan jauh dan Sistem Informasi Geografis (SIG)",
              "Karakteristik negara maju dan negara berkembang",
            ],
          },
          "Ekonomi": {
            elemen: [
              { nama: "Pemahaman Konsep & Keterampilan Ekonomi", cp: "Murid mampu menganalisis badan usaha dalam perekonomian; menganalisis pendapatan nasional dan kesenjangan ekonomi; menganalisis ketenagakerjaan; menganalisis indeks harga dan inflasi; menganalisis kebijakan moneter dan kebijakan fiskal; menganalisis APBN dan APBD; menganalisis kerja sama ekonomi internasional dan perdagangan internasional; serta menerapkan siklus akuntansi perusahaan jasa dan dagang." },
            ],
            materi: [
              "Badan usaha (BUMN, BUMD, BUMS, Koperasi) dan manajemen",
              "Pendapatan nasional, pertumbuhan ekonomi, dan pembangunan ekonomi",
              "Ketenagakerjaan dan pengangguran",
              "Teori uang, indeks harga, dan inflasi",
              "Kebijakan moneter dan kebijakan fiskal",
              "APBN, APBD, dan perpajakan",
              "Perdagangan internasional dan neraca pembayaran",
              "Persamaan dasar akuntansi & siklus akuntansi perusahaan jasa/dagang",
            ],
          },
          "Sosiologi": {
            elemen: [
              { nama: "Pemahaman Konsep & Penelitian Sosial", cp: "Murid mampu menganalisis kelompok sosial dan dinamikanya; menganalisis permasalahan sosial akibat pengelompokan sosial dan ketidakadilan; menganalisis konflik sosial dan upaya pemecahannya; membangun harmoni sosial dalam masyarakat multikultural; menganalisis perubahan sosial dan dampak globalisasi; mengevaluasi ketimpangan sosial; serta memahami pemberdayaan komunitas berbasis kearifan lokal." },
            ],
            materi: [
              "Kelompok sosial dan dinamika hubungan antarkelompok",
              "Permasalahan sosial, eksklusi sosial, dan ketidakadilan",
              "Konflik sosial, kekerasan, dan resolusi konflik (perdamaian)",
              "Prinsip kesetaraan dan harmoni sosial dalam masyarakat multikultural",
              "Perubahan sosial dan arus globalisasi",
              "Ketimpangan sosial di era digital",
              "Pemberdayaan komunitas berbasis kearifan lokal dan evaluasi pemberdayaan",
            ],
          },
          "Antropologi": {
            elemen: [
              { nama: "Pemahaman Antropologi & Etnografi", cp: "Murid mampu memahami konsep dasar antropologi (kebudayaan, enkulturasi, akulturasi, asimilasi, relativisme budaya); melakukan kajian etnografi sederhana terhadap keragaman budaya, bahasa, religi, dan sistem kekerabatan masyarakat Indonesia; serta menganalisis perubahan kebudayaan di era digital dan multikulturalisme." },
            ],
            materi: [
              "Ruang lingkup antropologi dan konsep kebudayaan",
              "Metode penelitian etnografi",
              "Sistem kekerabatan, bahasa, sistem religi, dan kesenian Nusantara",
              "Perubahan budaya (akulturasi, asimilasi, difusi) di era global",
              "Multikulturalisme dan pelestarian warisan budaya takbenda",
            ],
          },
          "Seni Musik": {
            elemen: [
              { nama: "Kreasi, Produksi & Kritik Musik", cp: "Murid mampu mengeksplorasi dan menciptakan komposisi maupun aransemen musik dengan memadukan unsur tradisi dan modern menggunakan teknologi audio/musik, serta menulis ulasan kritik musik yang argumentatif." },
            ],
            materi: [
              "Komposisi dan aransemen musik lintas genre",
              "Teknologi produksi musik digital (DAW)",
              "Manajemen pergelaran musik",
              "Kritik musik dan estetika pertunjukan",
            ],
          },
          "Seni Rupa": {
            elemen: [
              { nama: "Penciptaan, Kurasi & Kritik Seni Rupa", cp: "Murid mampu merancang dan menciptakan karya seni rupa murni maupun terapan berbasis riset isu sosial/budaya, menyusun portofolio karya, serta menyelenggarakan pameran dan kritik seni rupa." },
            ],
            materi: [
              "Riset visual dan konsep penciptaan karya seni rupa",
              "Eksplorasi media campuran (mixed media) dan seni rupa kontemporer",
              "Kuratorial pameran dan manajemen seni",
              "Kritik seni rupa dan penyusunan portofolio artistik",
            ],
          },
        },
      },
    },
  },
};

export const PROFIL_LULUSAN_LIST: ProfilLulusanItem[] = [
  { id: "Keimanan & Ketakwaan", icon: "🕌", desc: "Berakhlak mulia & bersyukur" },
  { id: "Kewargaan", icon: "🇮🇩", desc: "Cinta tanah air & peduli sesama" },
  { id: "Penalaran Kritis", icon: "🧠", desc: "Analisis logis & berbasis bukti" },
  { id: "Kreativitas", icon: "🎨", desc: "Gagasan orisinal & inovatif" },
  { id: "Kolaborasi", icon: "🤝", desc: "Gotong royong & kerja tim" },
  { id: "Kemandirian", icon: "🧭", desc: "Inisiatif & tanggung jawab" },
  { id: "Kesehatan", icon: "🌿", desc: "Sehat fisik, mental & lingkungan" },
  { id: "Komunikasi", icon: "💬", desc: "Menyimak & menyampaikan ide" },
];

export const DEEP_LEARNING_LIST: DeepLearningItem[] = [
  { id: "Berkesadaran (Mindful)", desc: "Fokus, hadir utuh, dan sadar tujuan belajar" },
  { id: "Bermakna (Meaningful)", desc: "Terhubung dengan kehidupan nyata murid" },
  { id: "Menggembirakan (Joyful)", desc: "Antusias, aman, dan menumbuhkan rasa ingin tahu" },
];

export const MODEL_BELAJAR_OPTIONS = [
  "Inkuiri & Eksplorasi",
  "Problem Based Learning (PBL)",
  "Project Based Learning (PjBL)",
  "Discovery Learning",
  "Pedagogi Genre (Literasi)",
] as const;
