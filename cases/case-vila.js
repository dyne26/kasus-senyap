/* =====================================================================
   CASE 01 — KASUS SENYAP DI VILA DAGO
   Sebuah file data murni. Tidak ada logika di sini — mesin (engine.js)
   yang membaca objek ini. Untuk bikin case baru: salin pola ini.
   ===================================================================== */
window.CASES = window.CASES || {};
window.CASES['vila'] = {
  id:'vila',
  title:'Kasus Senyap di Vila Dago',
  tagline:'Seorang CEO tewas seperti serangan jantung. Tapi ada dua gelas anggur — dan satu menghilang.',
  difficulty:'Sedang', duration:'25–40 mnt', twist:'Racun yang menyamar jadi kematian alami',
  cover:'assets/img/cover-vila.png',
  victim:{ name:'Renata Ardyanti', age:32, icon:'👩‍💼',
    role:'CEO & Co-founder — Lumina Pay (fintech)',
    found:'Ditemukan tewas di ruang kerja vila pribadinya di Dago, Bandung, Senin pagi. Awalnya diduga serangan jantung.',
    brief:'Renata ditemukan tak bernyawa di kursi kerjanya oleh petugas kebersihan pukul 07:10. Tidak ada tanda perlawanan, pintu terkunci dari dalam. Dokter keluarga menyebut “riwayat jantung”. Tapi ada dua gelas anggur di ruangan — dan hanya satu yang tersisa saat tim forensik tiba. Atasanmu ragu ini kematian alami. Tugasmu: buktikan apa yang sebenarnya terjadi.' },

  scenes:[
    { name:'Ruang Kerja', img:'assets/img/cover-vila.png', hotspots:[
      {id:'glass1',icon:'🍷',name:'Gelas anggur (korban)',x:'54%',y:'70%',desc:'Gelas berisi sisa anggur merah di meja korban. Ada endapan tak wajar di dasar. Perlu uji toksikologi.'},
      {id:'body',icon:'🪑',name:'Posisi korban',x:'50%',y:'62%',desc:'Korban duduk tenang, tidak ada luka luar. Bibir agak kebiruan. Butuh autopsi untuk sebab & waktu kematian.'},
      {id:'phone',icon:'📱',name:'Ponsel korban',x:'62%',y:'72%',desc:'iPhone korban tergeletak di meja. Layar terkunci PIN 4 digit.',note:'Petunjuk PIN mungkin ada di dokumen atau kalender pribadinya.'},
      {id:'docs',icon:'📄',name:'Dokumen berserakan',x:'40%',y:'74%',desc:'Laporan audit keuangan Lumina Pay. Ada baris ditandai stabilo: “selisih Rp250 jt — vendor PT Sinar Kirana”. Tanggal lahir Renata tertulis di kop: 19 Juli.'},
      {id:'lamp',icon:'💡',name:'Lampu meja',x:'70%',y:'46%',desc:'Lampu menyala. Menandakan korban masih bekerja larut malam saat kejadian.'},
      {id:'prints',icon:'🖐️',name:'Sidik jari di gagang pintu',tool:'uv',uvonly:true,x:'14%',y:'55%',desc:'Di bawah UV, muncul sidik jari jelas di gagang pintu dalam. Bisa dicocokkan di lab (AFIS).'},
      {id:'wipe',icon:'✨',name:'Bekas lap di meja',tool:'uv',uvonly:true,x:'44%',y:'68%',desc:'Pola usapan melingkar — seseorang mengelap area meja, seolah membersihkan sesuatu (gelas kedua?). Ada di sebelah gelas korban.'},
      {id:'ring',icon:'⭕',name:'Bekas cincin gelas kedua',tool:'mag',magonly:true,x:'47%',y:'71%',desc:'Dengan kaca pembesar: cincin basah samar di meja — jejak alas gelas KEDUA yang kini hilang. Membuktikan ada orang lain minum bersama korban.'},
      {id:'fiber',icon:'🧶',name:'Serat kain di kursi tamu',tool:'mag',magonly:true,x:'30%',y:'80%',desc:'Serat wol biru menempel di kursi tamu. Bisa dicocokkan dengan pakaian tersangka.'},
    ]},
  ],

  phone:{ requires:'phone', pin:'0719', clock:'22:47',
    pinHint:'4 digit — sering pakai tanggal lahir (lihat dokumen di TKP: 19 Juli).',
    unlocksLab:'digital',
    messages:[
      {who:'Vinca (Asisten)',key:true,thread:[
        {t:'them',x:'Mbak, dokumen vendor sudah aku rapikan ya. Jangan khawatir soal audit.',time:'20:14'},
        {t:'me',x:'Vinca, aku sudah lihat SEMUA log transfer. Kita bicara Senin. Ini serius.',time:'21:05'},
        {t:'them',x:'Mbak jangan gegabah🙏 aku jelasin ya. Aku ke vila sekarang, bawa berkasnya.',time:'21:22'},
        {t:'me',x:'Jam segini? Yaudah, tapi sebentar aja.',time:'21:26'} ]},
      {who:'Adit (Mantan)',thread:[
        {t:'them',x:'Kamu bakal nyesel udah ninggalin aku. Liat aja nanti.',time:'18:40'},
        {t:'me',x:'Berhenti kirim pesan. Aku blokir ya.',time:'18:44'} ]},
      {who:'Laras (Adik)',thread:[
        {t:'them',x:'Kak, aku lagi di gala amal, live di IG ya sampai tengah malam. Doain lancar!',time:'19:30'} ]},
    ],
    calls:[
      {av:'👩',n:'Vinca (Asisten)',key:true,d:'Masuk · 4 mnt 12 dtk',time:'21:05'},
      {av:'💼',n:'Damar (CTO)',d:'Keluar · 2 mnt',time:'17:58'},
      {av:'👨',n:'Adit (Mantan)',d:'Tak terjawab',time:'18:39'},
    ],
    bank:{ name:'Lumina Wallet', balance:'Rp 1.204.880.000',
      tx:[
        {n:'PT Sinar Kirana',key:true,d:'“vendor fee” · diotorisasi akun asisten',amt:'-Rp250.000.000'},
        {n:'Gaji karyawan',d:'payroll bulanan',amt:'-Rp420.000.000'},
        {n:'Investor top-up',d:'Seri A',amt:'+Rp2.000.000.000'} ]},
    photos:[
      {e:'🍷',cap:'Dua gelas anggur di meja vila — diambil 21:52',key:true},
      {e:'📄',cap:'Foto layar log transfer PT Sinar Kirana',key:true},
      {e:'🏖️',cap:'Liburan tim, tahun lalu'},
      {e:'🐱',cap:'Kucing peliharaan'},
      {e:'🍰',cap:'Ulang tahun ke-32'},
      {e:'📈',cap:'Grafik pertumbuhan Lumina'},
    ],
    health:{ note:'Aplikasi Kesehatan mencatat resep aktif: <b>Propranolol (beta-blocker) 40mg</b> untuk aritmia ringan. Catatan: “pil diatur & disiapkan oleh Vinca tiap minggu.” Dosis normal 1x/hari.' },
    calendar:[
      {title:'Konfrontasi audit — Vinca',sub:'Senin 09:00 · “bawa bukti transfer”',dot:'🔴',key:true},
      {title:'Rapat investor',sub:'Selasa 14:00',dot:'🔵'},
      {title:'Kontrol jantung',sub:'Kamis · dr. Sulaiman',dot:'🟢'},
    ],
    notes:[
      {title:'Untuk pengacara (draft)',key:true,body:'“Vinca terbukti mengalihkan Rp250jt lewat vendor fiktif & membocorkan data investor. Akan kuberhentikan & laporkan Senin. Simpan semua bukti.”'},
    ] },

  media:{
    videos:[
      {title:'CCTV Gerbang Vila', sub:'Kamera depan — malam kejadian. Geser untuk melihat frame.', img:'assets/img/cover-vila.png', cam:'CAM-01 GERBANG',
        frames:[
          {ts:'20:30',cap:'Gerbang sepi. Tidak ada tamu.'},
          {ts:'21:45',cap:'Sebuah mobil masuk. Turun seorang wanita berkardigan biru membawa tas laptop.',key:true},
          {ts:'22:47',cap:'Tidak ada pergerakan. Lampu ruang kerja masih menyala.'},
          {ts:'23:12',cap:'Wanita berkardigan biru keluar tergesa membawa sebuah tas & kantong kecil.',key:true} ]},
    ],
    calls:[
      {title:'Rekaman panggilan 21:05 (voicemail tersimpan)', sub:'Percakapan terakhir Renata — terekam otomatis.', icon:'👩',
        unlock:['motive'],
        lines:[
          {who:'Renata',x:'Vinca, aku sudah lihat semua log transfer ke Sinar Kirana. Itu vendor fiktif, kan?'},
          {who:'Vinca',x:'Mbak... aku bisa jelasin. Jangan lapor dulu, please.'},
          {who:'Renata',x:'Senin aku hentikan kamu dan laporkan. Ini penipuan, Vinca.',key:true},
          {who:'Vinca',x:'Aku ke vila sekarang ya. Kita selesaikan baik-baik. Aku bawakan anggur kesukaan Mbak.',key:true} ]},
    ] },

  cctv:[
    {time:'17:55–18:33',desc:'Damar (CTO) datang, terdengar berdebat soal audit, lalu pergi. Meninggalkan sidik jari di pintu.'},
    {time:'20:30',desc:'Adit (mantan) tercatat check-in penerbangan CGK–SIN pukul 20:30 (boarding pass digital).',key:true},
    {time:'21:05',desc:'Renata menelepon Vinca (4 menit). Nada tinggi terdengar dari rekaman.'},
    {time:'21:45',desc:'CCTV gerbang: Vinca tiba membawa tas laptop & kardigan biru.',key:true},
    {time:'≈21:50',desc:'Foto ponsel: dua gelas anggur di meja. Mereka minum bersama.',key:true},
    {time:'22:47',desc:'Perkiraan waktu kematian (autopsi). Ruang kerja masih terang.',key:true},
    {time:'23:12',desc:'CCTV gerbang: Vinca keluar tergesa membawa tas + kantong kecil (gelas kedua?).',key:true},
  ],

  lab:{
    tox:{icon:'🧪',name:'Toksikologi',sub:'Analisis darah korban + sisa gelas',need:['glass1'],needLabel:'Butuh: gelas anggur korban',
      unlock:['vinca_means'],
      result:'Ditemukan kadar <b>propranolol (beta-blocker) letal</b> di darah & endapan gelas — ≈8× dosis normal. Ini obat jantung Renata sendiri, dilarutkan ke anggur. Overdosis memicu henti jantung yang MIRIP kematian alami.'},
    autopsy:{icon:'🩺',name:'Autopsi / Patologi',sub:'Sebab & waktu kematian',need:['body'],needLabel:'Butuh: pemeriksaan jenazah',
      result:'Sebab kematian: henti jantung akibat keracunan obat. <b>Waktu kematian ≈ 22:47</b> (suhu tubuh + lividitas + isi lambung: anggur & makan malam tercerna ~2 jam). Tidak ada luka pertahanan — korban minum bersama seseorang yang ia percaya.'},
    prints:{icon:'🔍',name:'Sidik Jari (AFIS)',sub:'Cocokkan dengan basis data',need:['prints'],needLabel:'Butuh: sidik jari (pakai UV di TKP)',
      result:'Sidik di gagang pintu = <b>Damar</b> (cocok kunjungan sore, 17:55). Bukan pada gelas. Gelas korban hanya bersidik korban. Yang janggal: <b>gelas kedua dilap bersih</b> — pelaku sengaja menghapus jejaknya.'},
    fiber:{icon:'🧵',name:'Analisis Serat',sub:'Bandingkan serat kain',need:['fiber'],needLabel:'Butuh: serat (pakai kaca pembesar di TKP)',
      unlock:['vinca_place'],
      result:'Serat wol biru dari kursi tamu = <b>kardigan biru yang dipakai Vinca</b> di rekaman CCTV pukul 21:45. Menempatkan Vinca duduk dekat korban malam itu.'},
    digital:{icon:'💾',name:'Forensik Digital',sub:'Isi ponsel korban',need:['phone'],needLabel:'Butuh: buka kunci ponsel korban',
      result:'Ponsel terbuka. Pesan, panggilan 21:05, catatan untuk pengacara, transfer Rp250jt, dan resep obat jantung yang “disiapkan Vinca” — semua tersimpan sebagai bukti.'},
  },

  suspects:{
    vinca:{name:'Vinca Maheswari',icon:'👩',role:'Asisten pribadi korban',profile:'Orang kepercayaan Renata. Mengurus jadwal, keuangan harian, & obat. Ramah berlebihan.'},
    damar:{name:'Damar Sasongko',icon:'👨‍💼',role:'CTO & co-founder',profile:'Berdebat sengit soal audit sore itu. Sidik jarinya ada di pintu.'},
    adit:{name:'Adit Nugraha',icon:'👨',role:'Mantan kekasih',profile:'Mengirim SMS ancaman beberapa jam sebelum kejadian.'},
    laras:{name:'Laras Ardyanti',icon:'👰',role:'Adik korban',profile:'Ahli waris tunggal. Hubungan dengan kakak sedang tegang soal warisan.'},
  },

  interro:{
    vinca:{intro:'Ramah berlebihan, banyak tersenyum. Tangannya gemetar halus.',
      statements:[
        {q:'Pukul berapa terakhir Anda di vila?',a:'Saya cuma antar dokumen sebentar sekitar jam 8 malam, lalu langsung pulang. Nggak lama kok.',lie:true,
          confront:{require:['cctv'],reveal:'CCTV gerbang: Vinca masuk 21:45 dan baru keluar 23:12 — bukan “jam 8 sebentar”. Ia berada di vila tepat saat waktu kematian 22:47.',unlock:['vinca_time','vinca_lie']}},
        {q:'Soal transfer Rp250 juta ke PT Sinar Kirana?',a:'Itu pembayaran vendor biasa. Saya nggak tahu detailnya, itu urusan keuangan.',lie:true,
          confront:{require:['phone'],reveal:'Transfer diotorisasi lewat akun asisten miliknya. Catatan pengacara Renata & log transfer membuktikan penggelapan — motif untuk membungkam korban.',unlock:['motive','vinca_lie']}},
        {q:'Anda yang mengurus obat jantung Renata?',a:'Iya, saya siapkan pill organizer-nya tiap minggu. Tapi itu kan tugas saya dari dulu...',lie:false,
          confront:{require:['lab:tox'],reveal:'Justru ini kuncinya: karena ia mengelola obat, ia tahu persis dosis letal propranolol yang bisa dilarutkan ke anggur agar tampak serangan jantung.',unlock:['vinca_means']}},
      ]},
    damar:{intro:'Tegas, sedikit defensif. Menatap langsung.',
      statements:[
        {q:'Sidik jari Anda ada di gagang pintu. Jelaskan.',a:'Saya memang datang sore jam 6-an, kami berdebat soal audit, lalu saya pulang. Silakan cek CCTV.',lie:false,
          confront:{require:['cctv'],reveal:'CCTV membenarkan: Damar pergi 18:33, jauh sebelum kematian 22:47. Sidik jarinya di pintu wajar dari kunjungan sore. Alibi terverifikasi.',unlock:['damar_clear']}},
        {q:'Anda tidak kembali malamnya?',a:'Tidak. Saya sedang siaran langsung rapat tim engineering jam 9–11 malam, banyak saksi.',lie:false,
          confront:{require:['cctv'],reveal:'Log rapat daring & CCTV kantor mengonfirmasi Damar ada di tempat lain saat kematian.',unlock:['damar_clear']}},
      ]},
    adit:{intro:'Gelisah, marah saat disinggung soal SMS.',
      statements:[
        {q:'Anda mengirim SMS ancaman ke Renata sore itu.',a:'Iya saya emosi, saya akui. Tapi saya nggak nyakitin dia. Saya bahkan nggak di Bandung.',lie:false,
          confront:{require:['cctv'],reveal:'Boarding pass & manifes penerbangan CGK–SIN 20:30 membuktikan Adit sudah lepas landas ke Singapura sebelum kematian. Ancaman kosong. Alibi terverifikasi.',unlock:['adit_clear']}},
      ]},
    laras:{intro:'Sedih, kooperatif.',
      statements:[
        {q:'Anda ahli waris tunggal — itu motif kuat.',a:'Saya tahu itu terlihat buruk. Tapi malam itu saya jadi MC gala amal, disiarkan langsung sampai tengah malam.',lie:false,
          confront:{require:['phone'],reveal:'Chat Renata & rekaman live gala mengonfirmasi Laras tampil di panggung Jakarta pukul 22:47. Tidak mungkin di Bandung. Alibi terverifikasi.',unlock:['laras_clear']}},
      ]},
  },

  recon:[
    {t:'17:55',d:'Damar datang, berdebat soal audit, lalu pergi (meninggalkan sidik jari di pintu).',need:'lab:prints'},
    {t:'20:30',d:'Adit lepas landas ke Singapura — tersingkir dari daftar.',need:'cctv'},
    {t:'21:05',d:'Renata menelepon Vinca: “aku sudah lihat semua log transfer.”',need:'phone'},
    {t:'21:45',d:'Vinca tiba (CCTV) membawa tas laptop & anggur — bukan “jam 8 sebentar”.',need:'vinca_time'},
    {t:'≈21:50',d:'Mereka minum anggur berdua (2 gelas di foto & bekas cincin gelas). Vinca melarutkan overdosis beta-blocker ke gelas Renata.',need:'vinca_means'},
    {t:'22:47',d:'Jantung Renata berhenti. Kematian tampak seperti serangan jantung alami.',need:'lab:autopsy'},
    {t:'23:12',d:'Vinca mencuci & membawa gelas kedua, mengelap meja, mengambil dokumen bukti, lalu keluar (CCTV).',need:'vinca_place'},
  ],

  solution:{ culprit:'vinca', motive:'vinca', means:'vinca', opportunity:'vinca' },
  requiredFindings:['tox','autopsy','digital'],
  requiredContra:['vinca_time','vinca_means','motive'],

  endings:{
    winTitle:'Tebakanmu tepat, Detektif.',
    win:'Dengan berkas yang rapi — toksikologi, waktu kematian, jejak digital, dan kontradiksi CCTV — jaksa punya bukti tak terbantahkan. Vinca Maheswari mengakui perbuatannya. Keadilan untuk Renata Ardyanti tegak karena kesabaranmu membaca bukti, bukan sekadar menebak.',
    weakTitle:'Orangnya benar, tapi buktimu belum cukup.',
    weak:'Kamu menunjuk Vinca — dan itu benar. Tapi tanpa toksikologi, waktu kematian, dan kontradiksi yang terbukti, pengacaranya mematahkan tuduhan di praperadilan. Vinca melenggang. Kembali lengkapi lab & konfrontasi, lalu ajukan ulang.',
    wrong:'Kamu menuduh {name}. Bukti tak mendukung, kasus runtuh di pengadilan, dan pelaku sebenarnya menghapus sisa jejaknya. Kematian Renata dicatat “wajar”. Periksa lagi: siapa yang ADA saat 22:47, punya AKSES ke obat, dan MOTIF untuk membungkam?',
    recap:'<b>🔍 Kebenaran kasus:</b><br>Pembunuhnya <b>Vinca Maheswari</b>, asisten pribadi.<br><br><b>• Motive:</b> Renata menemukan Vinca menggelapkan Rp250jt & membocorkan data investor, dan akan memecat + melaporkannya Senin pagi.<br><b>• Means:</b> Vinca mengurus obat jantung Renata, jadi tahu persis cara melarutkan overdosis beta-blocker ke anggur agar tampak serangan jantung.<br><b>• Opportunity:</b> CCTV membuktikan Vinca di vila 21:45–23:12 — tepat saat kematian 22:47 — bukan “sebentar jam 8”. Ia mencuci gelas kedua & menghapus sidik jari.<br><br>Damar (sidik jari), Adit (SMS ancaman), Laras (motif waris) semua <i>pengecoh</i> dengan alibi yang terbukti.' },
};
