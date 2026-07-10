/* =====================================================================
   CASE 02 — GALERI SENYAP
   Plot twist: pencurian yang tak pernah benar-benar terjadi.
   ===================================================================== */
window.CASES = window.CASES || {};
window.CASES['galeri'] = {
  id:'galeri',
  title:'Galeri Senyap',
  tagline:'Sebuah lukisan berharga miliaran raib, pemilik galeri tewas. Perampokan yang gagal — atau panggung sandiwara?',
  difficulty:'Sulit', duration:'35–50 mnt', twist:'Pencurian yang tak pernah terjadi',
  cover:'assets/img/cover-galeri.png',
  victim:{ name:'Bram Wibisono', age:45, icon:'🧑‍🎨',
    role:'Pemilik — Galeri Cahya',
    found:'Ditemukan tewas di aula galeri pada Minggu dini hari. Sebuah lukisan mahakarya, “Senja Terakhir”, hilang dari pedestalnya. Sekilas: perampokan yang berujung maut.',
    brief:'Pukul 05:20, kurator menemukan Bram tewas di lantai marmer aula, dekat pedestal kosong tempat “Senja Terakhir” (taksiran Rp8 miliar) biasa dipajang. Jendela belakang pecah, alarm mati. Semua mengira perampok masuk, mencuri lukisan, dan membunuh Bram yang memergoki. Tapi ada yang ganjil: tidak ada jejak kaki di pecahan kaca, dan kamera utama “kebetulan” mati tepat malam itu. Atasanmu ingin kamu memastikan — benarkah ini perampokan?' },

  scenes:[
    { name:'Aula Galeri', img:'assets/img/cover-galeri.png', hotspots:[
      {id:'body',icon:'🪑',name:'Posisi korban',x:'48%',y:'70%',desc:'Bram tergeletak dekat pedestal. Luka di kepala. Awalnya diduga jatuh terbentur — tapi bentuk luka perlu diperiksa autopsi.'},
      {id:'pedestal',icon:'🖼️',name:'Pedestal kosong',x:'50%',y:'58%',desc:'Tempat “Senja Terakhir”. Tidak ada goresan seret atau debu yang terganggu — seolah lukisan diangkat rapi, bukan dirampas terburu-buru.'},
      {id:'glass',icon:'🪟',name:'Kaca jendela pecah',x:'82%',y:'50%',desc:'Jendela belakang pecah. Anehnya pecahan kaca jatuh ke LUAR, bukan ke dalam — artinya dipecah dari dalam untuk menyamarkan “jalan masuk perampok”.',note:'Kaca yang dipecah dari luar akan berserakan ke dalam. Ini sebaliknya.'},
      {id:'trophy',icon:'🏆',name:'Trofi penghargaan',x:'34%',y:'66%',desc:'Trofi seni berat di dekat korban, alasnya bernoda. Kemungkinan alat pemukul. Perlu UV & DNA.'},
      {id:'coffee',icon:'☕',name:'Dua cangkir kopi',x:'62%',y:'72%',desc:'Dua cangkir kopi di meja resepsionis. Berarti Bram menemani seseorang yang ia kenal larut malam. Perlu uji toksikologi.'},
      {id:'phone',icon:'📱',name:'Ponsel korban',x:'40%',y:'74%',desc:'Ponsel Bram. Terkunci PIN 4 digit.',note:'Petunjuk PIN ada di catatan/kalender pribadinya.'},
      {id:'blooduv',icon:'✨',name:'Noda pada trofi (UV)',tool:'uv',uvonly:true,x:'34%',y:'62%',desc:'Di bawah UV, muncul noda darah samar pada alas trofi yang sudah dilap — pelaku mencoba membersihkannya. Bisa untuk uji DNA.'},
      {id:'shipdoc',icon:'📄',name:'Sobekan dokumen pengiriman',tool:'mag',magonly:true,x:'66%',y:'54%',desc:'Dengan kaca pembesar: sobekan dokumen jasa kirim seni internasional bertanggal 3 MINGGU LALU, tujuan Singapura, deskripsi “N.1 painting, 90x120”. Lukisan itu sudah dikirim jauh sebelum “perampokan”.'},
    ]},
    { name:'Kantor Belakang', img:'assets/img/cover-galeri.png', hotspots:[
      {id:'ledger',icon:'📒',name:'Buku besar galeri',x:'40%',y:'60%',desc:'Catatan keuangan. Ada halaman audit yang Bram tandai: “Senja Terakhir — status? dana penjualan tidak masuk rekening galeri.”'},
      {id:'safe',icon:'🔐',name:'Brankas terbuka',x:'66%',y:'56%',desc:'Brankas terbuka TANPA dirusak — dibuka dengan kombinasi, bukan dibobol. Hanya 2 orang tahu kombinasinya: Bram & kuratornya.'},
      {id:'accesslog',icon:'🖥️',name:'Layar log akses pintu',x:'30%',y:'48%',desc:'Panel kontrol akses. Menyimpan catatan kartu siapa yang membuka pintu servis & jam berapa. Belum dibuka — lihat di Log Pergerakan.'},
      {id:'fiber',icon:'🧶',name:'Serat sarung tangan (kaca pembesar)',tool:'mag',magonly:true,x:'70%',y:'66%',desc:'Serat lateks dari sarung tangan bedah tersangkut di engsel brankas — pelaku memakai sarung tangan, tahu persis apa yang dilakukannya.'},
    ]},
  ],

  phone:{ requires:'phone', pin:'1109', clock:'22:41',
    pinHint:'4 digit — tanggal pembukaan galeri (lihat Kalender: 11 September / 11-09).',
    unlocksLab:'digital',
    messages:[
      {who:'Sekar (Kurator)',key:true,thread:[
        {t:'me',x:'Sekar, dana penjualan “Senja Terakhir” ke mana? Buku besar nggak nyambung. Kita bicara malam ini di galeri.',time:'20:02'},
        {t:'them',x:'Aduh itu ada penjelasannya kok Pak. Saya ke galeri nanti malam ya, bawa dokumennya.',time:'20:15'},
        {t:'me',x:'Saya sudah minta auditor independen Senin. Kalau ada yang kamu sembunyikan, sekarang saatnya jujur.',time:'20:29'},
      ]},
      {who:'Gunawan Rey (Seniman)',thread:[
        {t:'them',x:'Kamu curang, Bram. Galeri kamu bakal aku hancurkan reputasinya di pembukaan pameranku malam ini!',time:'18:10'},
      ]},
      {who:'Tania (Eks-partner)',thread:[
        {t:'them',x:'Aku udah move on dari galeri itu. Lagi di Melbourne, damai. Semoga sukses.',time:'12:03'},
      ]},
    ],
    calls:[
      {av:'👩‍🎨',n:'Sekar (Kurator)',key:true,d:'Keluar · 3 mnt',time:'20:29'},
      {av:'🛡️',n:'Pak Yusuf (Satpam)',d:'Masuk · 1 mnt',time:'21:50'},
    ],
    bank:{ name:'Bank Bram', balance:'Rp 512.300.000',
      tx:[
        {n:'Auditor Independen — DP',d:'“audit galeri, mulai Senin”',amt:'-Rp15.000.000',key:true},
        {n:'Operasional galeri',d:'listrik & gaji',amt:'-Rp60.000.000'},
      ]},
    photos:[
      {e:'🖼️',cap:'“Senja Terakhir” masih terpajang — foto 4 minggu lalu',key:false},
      {e:'📦',cap:'Foto samar: peti kayu ukuran lukisan di ruang belakang, 3 minggu lalu',key:true},
      {e:'🎨',cap:'Pameran pembukaan galeri'},
      {e:'🥂',cap:'Perayaan ulang tahun galeri'},
    ],
    health:{ note:'Tidak ada resep obat penting. Namun catatan langkah berhenti mendadak pukul <b>22:41</b> — konsisten dengan perkiraan waktu kematian.' },
    calendar:[
      {title:'HUT Galeri Cahya',sub:'11 September · tiap tahun',dot:'🎂',key:true},
      {title:'Audit independen mulai',sub:'Senin 09:00',dot:'🔴',key:true},
      {title:'Pertemuan Sekar — soal penjualan',sub:'Sabtu malam · galeri',dot:'🟠'},
    ],
    notes:[
      {title:'Kecurigaan (draft)',key:true,body:'“Senja Terakhir seperti sudah tidak ada di gudang sejak bulan lalu, tapi katalog bilang masih dipajang. Dana penjualan tak pernah masuk rekening galeri. Apakah Sekar menjualnya diam-diam & memalsukan katalog? Tanyakan malam ini.”'},
    ] },

  media:{
    videos:[
      {title:'CCTV Servis Belakang (kamera cadangan)', sub:'Kamera utama mati, tapi kamera cadangan lorong servis masih menyala. Geser frame.', img:'assets/img/cover-galeri.png', cam:'CAM-07 SERVIS',
        frames:[
          {ts:'18:00',cap:'Lorong servis sepi. Galeri tutup normal.'},
          {ts:'21:58',cap:'Seorang wanita bermantel masuk lewat pintu servis memakai KARTU AKSES — bukan mendobrak.',key:true},
          {ts:'22:41',cap:'Kamera utama aula mati (dimatikan manual dari panel). Cadangan tetap merekam lorong.',key:true},
          {ts:'23:20',cap:'Wanita sama keluar membawa tabung kanvas panjang & menjatuhkan sesuatu dari saku.',key:true},
        ]},
    ],
    calls:[
      {title:'Rekaman panggilan 20:29 (tersimpan)', sub:'Percakapan Bram — Sekar sebelum kejadian.', icon:'👩‍🎨',
        unlock:['sekar_motive'],
        lines:[
          {who:'Bram',x:'Sekar, dana Rp8 miliar dari “Senja Terakhir” itu ke mana? Aku tahu lukisannya sudah dikirim ke Singapura bulan lalu.'},
          {who:'Sekar',x:'Pak, tolong jangan libatkan auditor. Aku bisa kembalikan pelan-pelan.'},
          {who:'Bram',x:'Kamu menjualnya diam-diam dan memalsukan katalog?! Senin auditor masuk. Ini penggelapan, Sekar.',key:true},
          {who:'Sekar',x:'Aku ke galeri malam ini. Kita selesaikan berdua saja. Jangan sampai orang lain tahu dulu.',key:true},
        ]},
    ] },

  cctv:[
    {time:'18:10',desc:'Gunawan Rey mengirim ancaman — tapi malam itu ia jadi tuan rumah pembukaan pamerannya sendiri (ratusan saksi & liputan pers).',key:false},
    {time:'20:29',desc:'Bram menelepon Sekar (3 menit), membahas dana penjualan yang hilang.'},
    {time:'21:50',desc:'Satpam Pak Yusuf minum kopi yang “dibawakan” untuknya, lalu tidak ada catatan patroli setelahnya.',key:true},
    {time:'21:58',desc:'Log akses: KARTU KURATOR (Sekar) membuka pintu servis. Bukan pembobolan.',key:true},
    {time:'22:41',desc:'Kamera utama aula dimatikan manual. Perkiraan waktu kematian Bram (autopsi).',key:true},
    {time:'23:20',desc:'CCTV cadangan: Sekar keluar membawa tabung kanvas & menjatuhkan sarung tangan lateks.',key:true},
  ],

  lab:{
    autopsy:{icon:'🩺',name:'Autopsi / Patologi',sub:'Sebab & waktu kematian',need:['body'],needLabel:'Butuh: pemeriksaan jenazah',
      result:'Sebab kematian: <b>pukulan benda tumpul</b> ke belakang kepala — bentuk luka cocok alas trofi, BUKAN jatuh terbentur (sudut & kedalaman tak konsisten dengan terjatuh). <b>Waktu kematian ≈ 22:41.</b>'},
    tox:{icon:'🧪',name:'Toksikologi',sub:'Analisis dua cangkir kopi',need:['coffee'],needLabel:'Butuh: cangkir kopi',
      unlock:['guard_clear'],
      result:'Kedua kopi mengandung <b>diazepam (obat penenang)</b>. Satu untuk satpam Pak Yusuf (agar tertidur & tak berpatroli), satu ditaruh untuk Bram — tapi Bram tak sempat meminumnya banyak. Pelaku merencanakan ini dengan tenang.'},
    dna:{icon:'🧬',name:'DNA & Darah (trofi)',sub:'Noda pada alas trofi',need:['blooduv'],needLabel:'Butuh: noda UV pada trofi',
      result:'Darah pada trofi = korban (Bram). Alas trofi sudah dilap, tapi di celah ditemukan <b>sel kulit epitel milik Sekar</b> — ia menggenggam trofi itu.'},
    provenance:{icon:'🖼️',name:'Forensik Dokumen (Provenansi)',sub:'Sobekan dokumen pengiriman + buku besar',need:['shipdoc'],needLabel:'Butuh: sobekan dokumen pengiriman (kaca pembesar)',
      unlock:['staged_theft'],
      result:'PLOT TWIST: “Senja Terakhir” <b>sudah dijual & dikirim ke kolektor Singapura 3 minggu lalu</b> lewat penjualan gelap. Katalog dipalsukan seolah masih dipajang. <b>Tidak ada perampokan malam itu</b> — pedestal memang sudah lama kosong; jendela dipecah dari dalam untuk menyamarkan.'},
    fiber:{icon:'🧵',name:'Analisis Serat',sub:'Serat di engsel brankas',need:['fiber'],needLabel:'Butuh: serat sarung tangan (kaca pembesar)',
      result:'Serat lateks = sarung tangan bedah, cocok dengan yang dijatuhkan pelaku di CCTV 23:20. Menjelaskan minimnya sidik jari.'},
    digital:{icon:'💾',name:'Forensik Digital',sub:'Isi ponsel korban',need:['phone'],needLabel:'Butuh: buka kunci ponsel korban',
      result:'Ponsel terbuka. Pesan ke Sekar, catatan kecurigaan penjualan gelap, DP auditor independen, dan foto peti lukisan 3 minggu lalu — semua tersimpan sebagai bukti.'},
  },

  suspects:{
    sekar:{name:'Sekar Palupi',icon:'👩‍🎨',role:'Kurator & mitra kepercayaan',profile:'Tangan kanan Bram belasan tahun. Tahu kombinasi brankas & kode alarm. Tenang, terorganisir.'},
    gunawan:{name:'Gunawan Rey',icon:'🧑‍🎨',role:'Seniman rival',profile:'Berseteru publik dengan Bram. Mengirim ancaman terbuka sore itu.'},
    yusuf:{name:'Pak Yusuf',icon:'🛡️',role:'Satpam malam',profile:'Bertugas malam kejadian. Tidak ada catatan patroli — tertidur di posnya.'},
    tania:{name:'Tania Wijaya',icon:'👰',role:'Eks-mitra bisnis',profile:'Keluar dari galeri setahun lalu dengan pertengkaran soal bagi hasil.'},
  },

  interro:{
    sekar:{intro:'Sangat tenang, jawaban tertata rapi. Hampir terlalu siap.',
      statements:[
        {q:'Pukul berapa Anda meninggalkan galeri Sabtu malam?',a:'Saya pulang sore sekitar jam 6, seperti biasa. Malam itu saya di rumah saja.',lie:true,
          confront:{require:['cctv'],reveal:'Log akses & CCTV cadangan: KARTU KURATOR milik Sekar membuka pintu servis 21:58 dan keluar 23:20 — tepat mengapit waktu kematian 22:41. Ia berbohong soal keberadaannya.',unlock:['sekar_access','sekar_lie']}},
        {q:'Menurut Anda ini perampokan lukisan?',a:'Jelas. Perampok masuk lewat jendela, mencuri “Senja Terakhir”, dan Bram malang memergokinya.',lie:true,
          confront:{require:['lab:provenance'],reveal:'Tidak ada perampokan. “Senja Terakhir” sudah Anda jual diam-diam ke Singapura 3 minggu lalu & katalog dipalsukan. Jendela dipecah dari DALAM. Anda menciptakan panggung perampokan palsu.',unlock:['staged_theft','sekar_lie']}},
        {q:'Soal dana penjualan yang tak masuk rekening galeri?',a:'Itu... urusan administrasi biasa. Saya tidak mengurus rekening pribadi galeri.',lie:true,
          confront:{require:['phone'],reveal:'Rekaman panggilan 20:29 & catatan Bram membuktikan Anda menjual lukisan gelap dan menggelapkan Rp8 miliar. Bram akan membongkarnya lewat auditor Senin — motif Anda membungkamnya.',unlock:['sekar_motive','sekar_lie']}},
      ]},
    gunawan:{intro:'Berapi-api, tak menyesali ancamannya.',
      statements:[
        {q:'Anda mengancam Bram sore itu.',a:'Iya, saya benci dia. Tapi malam itu saya jadi tuan rumah pembukaan pameran saya sendiri sampai lewat tengah malam. Tanya wartawan yang meliput.',lie:false,
          confront:{require:['cctv'],reveal:'Liputan pers & ratusan tamu mengonfirmasi Gunawan di pamerannya saat 22:41. Ancamannya cuma gertak. Alibi terverifikasi.',unlock:['gunawan_clear']}},
      ]},
    yusuf:{intro:'Bingung, merasa bersalah karena tertidur.',
      statements:[
        {q:'Anda tidak berpatroli — apakah Anda dibayar untuk diam?',a:'Demi Tuhan tidak, Pak. Saya cuma minum kopi yang katanya dibawakan untuk saya... lalu saya sangat mengantuk dan tertidur. Saya menyesal.',lie:false,
          confront:{require:['lab:tox'],reveal:'Toksikologi: kopi satpam mengandung diazepam. Pak Yusuf DIBIUS, bukan bersekongkol — ia korban, agar tak berpatroli. Alibi terverifikasi.',unlock:['guard_clear']}},
      ]},
    tania:{intro:'Santai, menjawab lewat sambungan video dari luar negeri.',
      statements:[
        {q:'Perseteruan lama bisa jadi motif balas dendam.',a:'Saya sudah setahun di Melbourne. Malam itu saya di sana, ada catatan imigrasi & pekerjaan.',lie:false,
          confront:{require:['phone'],reveal:'Chat & catatan perjalanan mengonfirmasi Tania di Australia. Tak mungkin di TKP. Alibi terverifikasi.',unlock:['tania_clear']}},
      ]},
  },

  recon:[
    {t:'3 mgg lalu',d:'Sekar diam-diam menjual “Senja Terakhir” ke kolektor Singapura & memalsukan katalog agar tampak masih dipajang.',need:'staged_theft'},
    {t:'20:29',d:'Bram menelepon Sekar: ia tahu dana Rp8 M hilang & akan memanggil auditor Senin.',need:'phone'},
    {t:'21:50',d:'Satpam Yusuf dibius lewat kopi agar tak berpatroli.',need:'lab:tox'},
    {t:'21:58',d:'Sekar masuk lewat pintu servis dengan kartu aksesnya sendiri — bukan pembobolan.',need:'sekar_access'},
    {t:'22:41',d:'Sekar mematikan kamera utama & memukul kepala Bram dengan trofi saat ia menolak berkompromi.',need:'sekar_motive'},
    {t:'setelahnya',d:'Sekar memecahkan jendela dari dalam & mengosongkan pedestal untuk memalsukan “perampokan”.',need:'staged_theft'},
    {t:'23:20',d:'Sekar keluar membawa tabung kanvas kosong sebagai umpan, menjatuhkan sarung tangan lateks (CCTV cadangan).',need:'cctv'},
  ],

  solution:{ culprit:'sekar', motive:'sekar', means:'sekar', opportunity:'sekar' },
  requiredFindings:['autopsy','provenance','digital'],
  requiredContra:['sekar_access','staged_theft','sekar_motive'],

  endings:{
    winTitle:'Sandiwara itu terbongkar, Detektif.',
    win:'Kamu melihat yang tak dilihat orang lain: tak pernah ada perampok. Kaca dipecah dari dalam, lukisan sudah lama dijual, dan satu-satunya “pencuri” adalah orang yang paling dipercaya korban. Dengan autopsi, forensik provenansi, log akses, dan DNA, Sekar Palupi tak bisa berkelit. Ia mengaku. Keadilan untuk Bram Wibisono tegak.',
    weakTitle:'Orangnya benar, tapi sandiwaranya belum kamu bongkar tuntas.',
    weak:'Kamu menunjuk Sekar — benar. Tapi tanpa membuktikan bahwa perampokan itu palsu (forensik provenansi), waktu kematian, dan log akses, pengacaranya berdalih “perampok tak dikenal”. Kembali lengkapi bukti kunci, lalu ajukan ulang.',
    wrong:'Kamu menuduh {name}. Tapi bukti mengarah ke sandiwara yang cermat, bukan ke orang ini — kasus runtuh & pelaku sebenarnya kabur dengan uang Rp8 miliar. Ingat: tanya siapa yang bisa MASUK tanpa membobol, tahu isi brankas, dan paling rugi bila audit Senin berjalan.',
    recap:'<b>🔍 Kebenaran kasus:</b><br>Pembunuhnya <b>Sekar Palupi</b>, kurator & mitra kepercayaan.<br><br><b>• Plot twist:</b> Tidak pernah ada perampokan. “Senja Terakhir” sudah dijual gelap ke Singapura 3 minggu sebelumnya; katalog dipalsukan & jendela dipecah dari dalam untuk menyamarkan.<br><b>• Motive:</b> Sekar menggelapkan Rp8 M hasil penjualan; Bram menemukannya & akan memanggil auditor Senin.<br><b>• Means:</b> Ia punya kartu akses, tahu kombinasi brankas & kode alarm, membius satpam, dan memukul Bram dengan trofi (DNA-nya di alas).<br><b>• Opportunity:</b> Log akses & CCTV cadangan menempatkannya di galeri 21:58–23:20, mengapit waktu kematian 22:41 — bukan “pulang jam 6”.<br><br>Gunawan (ancaman), Yusuf (satpam tertidur — ternyata dibius), Tania (dendam lama) semua <i>pengecoh</i> dengan alibi terbukti.' },
};
