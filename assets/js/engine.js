/* =====================================================================
   DETEKTIF — Engine (data-driven)
   Satu mesin memainkan banyak case. Data case ada di /cases/*.js
   (window.CASES). Halaman play.html memilih case lewat ?case=<id>.
   ===================================================================== */

let C = null;      // case aktif
let S = null;      // state permainan

function freshState(){
  return { evidence:{}, analyzed:{}, phoneUnlocked:false, phoneSeen:{},
    interro:{}, contradictions:{}, deduction:{motive:'',means:'',opportunity:''},
    seenMedia:{}, cctvSeen:false, hints:0, scene:0 };
}

/* ---------- helpers ---------- */
const $ = (s,el=document)=>el.querySelector(s);
const app = ()=>document.getElementById('app');
let toastTimer;
function toast(msg,icon='✅'){
  const t=document.getElementById('toast'); t.innerHTML=`<span>${icon}</span> ${msg}`; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2600);
}
function modal(html){ document.getElementById('modal-root').innerHTML=`<div class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="modal">${html}</div></div>`; }
function closeModal(){ document.getElementById('modal-root').innerHTML=''; }

/* all evidence ids across scenes */
function allEvidence(){ const o={}; C.scenes.forEach(sc=>sc.hotspots.forEach(h=>o[h.id]=h)); return o; }
function evById(id){ return allEvidence()[id]; }
function countEvidence(){ return Object.keys(S.evidence).length; }
function countAllEvidence(){ return Object.keys(allEvidence()).length; }
function progress(){
  let p=0,total=8;
  p+=Math.min(countEvidence()/countAllEvidence(),1)*3;
  p+=Object.keys(S.analyzed).length/Object.keys(C.lab).length*2;
  p+=Math.min(Object.keys(S.contradictions).length/C.requiredContra.length,1)*3;
  return Math.min(Math.round(p/total*100),100);
}
/* generic flag check: ev:<id>, lab:<id>, cctv, phone, or contradiction key */
function have(flag){
  if(!flag) return true;
  if(flag==='cctv') return S.cctvSeen;
  if(flag==='phone') return S.phoneUnlocked;
  if(flag.startsWith('ev:')) return !!S.evidence[flag.slice(3)];
  if(flag.startsWith('lab:')) return !!S.analyzed[flag.slice(4)];
  if(S.contradictions[flag]) return true;
  if(S.analyzed[flag]) return true;
  if(S.evidence[flag]) return true;
  return false;
}
function flagLabel(flag){
  if(flag==='cctv') return 'tinjau rekaman CCTV';
  if(flag==='phone') return 'buka ponsel korban';
  if(flag.startsWith('lab:')){ const l=C.lab[flag.slice(4)]; return 'jalankan '+(l?l.name:'analisis lab'); }
  if(flag.startsWith('ev:')){ const e=evById(flag.slice(3)); return 'temukan '+(e?e.name:'bukti'); }
  return 'lengkapi bukti terkait';
}

/* ---------- router ---------- */
let current='hub';
function go(screen){ current=screen; render(); window.scrollTo(0,0); }
function render(){
  if(current==='hub') return renderHub();
  if(current==='brief') return renderBrief();
  if(current==='scene') return renderScene();
  if(current==='evidence') return renderEvidenceLocker();
  if(current==='phone') return renderPhone();
  if(current==='media') return renderMedia();
  if(current==='cctv') return renderCCTV();
  if(current==='lab') return renderLab();
  if(current==='suspects') return renderSuspects();
  if(current.startsWith('interro:')) return renderInterro(current.split(':')[1]);
  if(current==='board') return renderBoard();
  if(current==='accuse') return renderAccuse();
  if(current.startsWith('ending:')) return renderEnding(current.split(':')[1]);
}
function topbar(){
  return `<div class="topbar">
    <a class="logo" href="index.html"><span class="dot"></span> KASUS SENYAP</a>
    <div class="spacer"></div>
    <span style="font-size:12px;color:var(--text3)">Bukti ${countEvidence()}/${countAllEvidence()}</span>
    <div class="progressbar"><i style="width:${progress()}%"></i></div>
    <button class="btn sm ghost" onclick="showHint()">💡 Petunjuk</button>
    <button class="btn sm ghost" onclick="go('hub')">🏠 Meja Kasus</button>
  </div>`;
}

/* ---------- BRIEF ---------- */
function renderBrief(){
  const v=C.victim;
  app().innerHTML=topbar()+`<div class="wrap" style="max-width:760px;padding:40px 24px 80px">
    <span class="chip red">🔴 LAPORAN MASUK · ${C.difficulty.toUpperCase()}</span>
    <h1 style="font-size:32px;margin:18px 0 6px;letter-spacing:-.02em">${C.title}</h1>
    <p style="color:var(--text2)">${v.found}</p>
    <div class="card" style="padding:22px;margin:24px 0">
      <div style="display:flex;gap:16px;align-items:center">
        <div style="width:60px;height:60px;border-radius:16px;background:var(--raised);display:grid;place-items:center;font-size:28px;border:1px solid var(--border2)">${v.icon}</div>
        <div><h3 style="font-size:18px">${v.name}, ${v.age}</h3><p style="font-size:13px;color:var(--text2)">${v.role}</p></div>
      </div>
      <p style="font-size:14.5px;color:var(--text2);margin-top:16px;line-height:1.65">${v.brief}</p>
    </div>
    <button class="btn" onclick="go('hub')">Mulai Investigasi →</button>
  </div>`;
}

/* ---------- HUB ---------- */
function renderHub(){
  const v=C.victim;
  const cards=[
    {id:'scene',ic:'🔦',t:'TKP & Lokasi',d:'Selidiki dengan senter, UV & kaca pembesar',c:countEvidence(),cm:countAllEvidence()},
    {id:'evidence',ic:'📁',t:'Loker Bukti',d:'Semua barang bukti terkumpul',c:countEvidence()},
    {id:'phone',ic:'📱',t:'Ponsel Korban',d:'Pesan, panggilan, bank, foto',c:S.phoneUnlocked?'✓':'🔒',locked:!S.evidence[C.phone.requires]},
    {id:'media',ic:'🎬',t:'Rekaman & Panggilan',d:'Video CCTV & rekaman telepon',c:''},
    {id:'cctv',ic:'🕒',t:'Log Pergerakan',d:'Kronologi siapa di mana & kapan',c:''},
    {id:'lab',ic:'⚗️',t:'Lab Forensik',d:'Toksikologi, autopsi, sidik jari, DNA',c:Object.keys(S.analyzed).length,cm:Object.keys(C.lab).length},
    {id:'suspects',ic:'👥',t:'Tersangka & Interogasi',d:'Wawancara & deteksi kebohongan',c:Object.values(S.interro).filter(i=>i.done).length,cm:Object.keys(C.suspects).length},
    {id:'board',ic:'🧩',t:'Papan Deduksi',d:'Timeline & Motive·Means·Opportunity',c:''},
    {id:'accuse',ic:'⚖️',t:'Ajukan Tuduhan',d:'Keputusan final — tangkap pelakunya',c:''},
  ];
  app().innerHTML=topbar()+`<div class="wrap hub">
    <div class="hub-hero">
      <div class="bg"><img src="${C.cover}" alt=""></div>
      <div class="inner">
        <div class="vic">${v.icon}</div>
        <div style="flex:1"><span class="chip red" style="margin-bottom:6px">KORBAN</span>
          <h3>${v.name}, ${v.age}</h3><p>${v.role}</p></div>
        <div style="text-align:right"><div style="font-size:28px;font-weight:700">${progress()}%</div><div style="font-size:11px;color:var(--text3)">progres</div></div>
      </div>
    </div>
    <h2>${C.title} — pilih langkah investigasimu</h2>
    <div class="hub-grid">
      ${cards.map(c=>`<button class="hub-card ${c.locked?'locked':''}" onclick="${c.locked?`toast('Ambil ponsel korban di TKP dulu','🔒')`:`go('${c.id}')`}">
        ${c.c!==''?`<span class="count ${c.c===0?'zero':''}">${c.cm?c.c+'/'+c.cm:c.c}</span>`:''}
        <div class="ic">${c.ic}</div><h3>${c.t}</h3><p>${c.d}</p></button>`).join('')}
    </div>
  </div>`;
}

/* ---------- TKP ---------- */
let activeTool=null, detVis=false;
function setTool(t){ activeTool=activeTool===t?null:t; renderScene(); }
function toggleDetVis(){ detVis=!detVis; renderScene(); }
function setScene(i){ S.scene=i; activeTool=null; renderScene(); }
function renderScene(){
  const sc=C.scenes[S.scene];
  const cls=[activeTool==='uv'?'uv':'',activeTool==='mag'?'mag':'',activeTool==='flash'?'flash':'',detVis?'detvis':''].join(' ');
  const hots=sc.hotspots.map(e=>{
    let c='hot'; if(e.uvonly)c+=' uvonly'; if(e.magonly)c+=' magonly'; if(S.evidence[e.id])c+=' found';
    return `<div class="${c}" style="left:${e.x};top:${e.y}" onclick="clickHot('${e.id}')"><span class="ring"></span><span class="pin"></span></div>`;
  }).join('');
  const locs=C.scenes.length>1?`<div class="scene-toolbar" style="margin-bottom:14px">${C.scenes.map((s,i)=>`<button class="tool ${i===S.scene?'active':''}" onclick="setScene(${i})">📍 ${s.name}</button>`).join('')}</div>`:'';
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>TKP — ${sc.name}</h2><p>Aktifkan alat, lalu klik titik mencurigakan untuk mengumpulkan bukti.</p></div></div>
    ${locs}
    <div class="scene-toolbar">
      <button class="tool ${detVis?'active':''}" onclick="toggleDetVis()">👁️ Detective Vision</button>
      <button class="tool ${activeTool==='flash'?'active':''}" onclick="setTool('flash')">🔦 Senter</button>
      <button class="tool uv ${activeTool==='uv'?'active':''}" onclick="setTool('uv')">🔮 Lampu UV</button>
      <button class="tool ${activeTool==='mag'?'active':''}" onclick="setTool('mag')">🔍 Kaca Pembesar</button>
    </div>
    <div class="scene ${cls}">
      <div class="bg"><img src="${sc.img}" alt="${sc.name}"></div>
      ${hots}
    </div>
    <p class="scene-hint">${sceneHint()}</p>
  </div>`;
}
function sceneHint(){
  if(detVis) return 'Detective Vision menyorot titik bukti yang bisa didekati dengan alat saat ini.';
  if(activeTool==='uv') return '🔮 Mode UV: memperlihatkan sidik jari, noda, & bekas lap yang tak kasat mata.';
  if(activeTool==='mag') return '🔍 Kaca pembesar: memperlihatkan jejak halus (serat, goresan, bekas cincin gelas).';
  if(activeTool==='flash') return '🔦 Senter menerangi ruangan gelap.';
  return 'Tip: coba tiap alat. Bukti tertentu hanya muncul di bawah UV (🔮) atau kaca pembesar (🔍).';
}
function clickHot(id){
  const e=evById(id);
  if(e.uvonly && activeTool!=='uv'){ toast('Ada sesuatu... butuh lampu UV 🔮','🔮'); return; }
  if(e.magonly && activeTool!=='mag'){ toast('Terlalu kecil — pakai kaca pembesar 🔍','🔍'); return; }
  if(S.evidence[id]){ inspectEvidence(id); return; }
  S.evidence[id]=true; toast('Bukti dikumpulkan: '+e.name,'📥'); inspectEvidence(id,true);
}
function inspectEvidence(id,justFound){
  const e=evById(id);
  let extra='';
  if(id===C.phone.requires) extra=`<p style="color:var(--orange);font-size:13.5px;margin-top:8px">🔒 Terkunci PIN. Buka lewat menu <b>Ponsel Korban</b>.</p>`;
  if(e.note) extra=`<p style="color:var(--text3);font-size:12.5px;margin-top:8px">${e.note}</p>`;
  modal(`<div class="ic-lg">${e.icon}</div><h3>${e.name}</h3><p>${e.desc}</p>${extra}
    <div class="actions">${justFound?'<span class="chip green">✓ Masuk loker bukti</span>':''}<div style="flex:1"></div>
      <button class="btn ghost sm" onclick="closeModal()">Tutup</button>
      <button class="btn sm" onclick="closeModal();go('lab')">Bawa ke Lab →</button></div>`);
  if(justFound) renderScene();
}

/* ---------- LOKER ---------- */
function labForEvidence(id){ for(const[k,l]of Object.entries(C.lab)){ if(l.need.includes(id)) return k; } return ''; }
function renderEvidenceLocker(){
  const items=Object.entries(allEvidence()).filter(([id])=>S.evidence[id]);
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Loker Bukti</h2><p>${items.length}/${countAllEvidence()} bukti · klik untuk detail</p></div></div>
    ${items.length===0?'<div class="card" style="padding:40px;text-align:center;color:var(--text2)">Belum ada bukti. Mulai dari <b>TKP</b>. 🔍</div>':
    `<div class="ev-grid">${items.map(([id,e])=>`<button class="ev-item" onclick="inspectEvidence('${id}')">
      <div class="ic">${e.icon}</div><h4>${e.name}</h4><p>${e.desc.slice(0,64)}...</p>
      <div class="tag">${S.analyzed[labForEvidence(id)]?'<span class="chip green">✓ Dianalisis</span>':'<span class="chip blue">Belum dianalisis</span>'}</div></button>`).join('')}</div>`}
  </div>`;
}

/* ---------- PONSEL ---------- */
let phoneView='home', pinBuffer='';
function renderPhone(){ if(!S.phoneUnlocked) return renderPhoneLock(); renderPhoneMain(); }
function renderPhoneLock(){
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Ponsel Korban — Terkunci</h2><p>Masukkan PIN 4 digit. Petunjuknya ada di sekitar korban...</p></div></div>
    <div class="phone-frame"><div class="phone-screen">
      <div class="notch"></div><div class="status-bar"><span>${C.phone.clock||'22:47'}</span><span>📶 🔋 12%</span></div>
      <div class="phone-body" style="display:flex;flex-direction:column;justify-content:center">
        <div style="text-align:center;font-size:34px">🔒</div>
        <p style="text-align:center;color:var(--text2);font-size:14px;margin-top:10px">Masukkan Kode Sandi</p>
        <div class="pin-dots">${[0,1,2,3].map(i=>`<i class="${i<pinBuffer.length?'on':''}"></i>`).join('')}</div>
        <div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button onclick="pinPress('${n}')">${n}</button>`).join('')}
          <span></span><button onclick="pinPress('0')">0</button><button onclick="pinDel()" style="font-size:16px">⌫</button></div>
        <p style="text-align:center;color:var(--text3);font-size:12px;margin-top:18px">${C.phone.pinHint}</p>
      </div></div></div></div>`;
}
function pinPress(n){ if(pinBuffer.length>=4)return; pinBuffer+=n; renderPhoneLock();
  if(pinBuffer.length===4){ setTimeout(()=>{
    if(pinBuffer===C.phone.pin){ S.phoneUnlocked=true; S.analyzed[C.phone.unlocksLab]=true; toast('Ponsel terbuka! Forensik digital aktif.','🔓'); phoneView='home'; renderPhoneMain(); }
    else { toast('PIN salah. Coba lagi.','❌'); pinBuffer=''; renderPhoneLock(); }
  },250); }
}
function pinDel(){ pinBuffer=pinBuffer.slice(0,-1); renderPhoneLock(); }
function openApp(a){ phoneView=a; S.phoneSeen[a]=true; $('#pbody').innerHTML=phoneBody(); }
function phoneHome(){ phoneView='home'; $('#pbody').innerHTML=phoneBody(); }
function renderPhoneMain(){
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Ponsel Korban</h2><p>Telusuri jejak digital. Lencana merah = belum dibuka.</p></div></div>
    <div class="phone-frame"><div class="phone-screen">
      <div class="notch"></div><div class="status-bar"><span>${C.phone.clock||'22:47'}</span><span>📶 🔋 12%</span></div>
      <div class="phone-body" id="pbody">${phoneBody()}</div></div></div></div>`;
}
function phoneBody(){
  const P=C.phone;
  if(phoneView==='home'){
    const apps=[
      P.messages&&{id:'messages',ic:'💬',n:'Pesan',bg:'linear-gradient(160deg,#34da53,#1a9e33)',badge:P.messages.length},
      P.calls&&{id:'calls',ic:'📞',n:'Telepon',bg:'linear-gradient(160deg,#34da53,#1a9e33)'},
      P.bank&&{id:'bank',ic:'🏦',n:'Bank',bg:'linear-gradient(160deg,#0a84ff,#0356b6)',badge:1},
      P.photos&&{id:'photos',ic:'🌺',n:'Foto',bg:'linear-gradient(160deg,#ff2d55,#ff9500)'},
      P.health&&{id:'health',ic:'❤️',n:'Kesehatan',bg:'linear-gradient(160deg,#fff,#eee)'},
      P.calendar&&{id:'calendar',ic:'📅',n:'Kalender',bg:'#fff'},
      P.notes&&{id:'notes',ic:'📝',n:'Catatan',bg:'linear-gradient(160deg,#ffd60a,#ff9f0a)'},
    ].filter(Boolean);
    return `<div class="phone-home-title">Ponsel ${C.victim.name.split(' ')[0]}</div>
      <div class="app-grid">${apps.map(a=>`<button class="app" onclick="openApp('${a.id}')">
        <div class="icon" style="background:${a.bg}">${a.ic}${a.badge&&!S.phoneSeen[a.id]?`<span class="badge">${a.badge}</span>`:''}</div>
        <span>${a.n}</span></button>`).join('')}</div>`;
  }
  const bar=t=>`<div class="phone-appbar"><button onclick="phoneHome()">‹</button><h4>${t}</h4></div>`;
  if(phoneView==='messages') return bar('Pesan')+P.messages.map(m=>`<div class="msg-name">${m.who} ${m.key?'🔑':''}</div>
    <div class="msg-thread">${m.thread.map(b=>`<div class="bubble ${b.t}">${b.x}<span class="t">${b.time}</span></div>`).join('')}</div>`).join('');
  if(phoneView==='calls') return bar('Telepon')+P.calls.map(c=>`<div class="list-row"><div class="av">${c.av}</div><div class="main"><b>${c.n} ${c.key?'🔑':''}</b><small>${c.d}</small></div><div class="meta">${c.time}</div></div>`).join('');
  if(phoneView==='bank') return bar(P.bank.name||'Bank')+`<div class="bank-hero"><div class="lbl">Saldo</div><div class="amt">${P.bank.balance}</div></div>`+
    P.bank.tx.map(t=>`<div class="list-row"><div class="av">${t.key?'⚠️':'💳'}</div><div class="main"><b>${t.n} ${t.key?'🔑':''}</b><small>${t.d}</small></div><div class="meta" style="color:${t.amt.startsWith('+')?'var(--green)':'var(--text)'}">${t.amt}</div></div>`).join('');
  if(phoneView==='photos') return bar('Foto')+`<div class="photo-grid">${P.photos.map(p=>`<div class="photo-cell ${p.key?'key':''}" onclick="toast('${p.cap}','${p.key?'🔑':'📷'}')">${p.e}</div>`).join('')}</div><p style="font-size:12px;color:var(--text3);margin-top:12px;padding:0 4px">Klik foto untuk keterangan. 🔑 = petunjuk kunci.</p>`;
  if(phoneView==='health') return bar('Kesehatan')+`<div style="padding:20px 8px"><div style="font-size:40px;text-align:center">💔</div><p style="font-size:14px;color:var(--text2);margin-top:14px;line-height:1.6">${P.health.note}</p></div>`;
  if(phoneView==='calendar') return bar('Kalender')+`<div style="padding:14px 6px">${P.calendar.map(e=>`<div class="list-row"><div class="av">${e.dot||'🔵'}</div><div class="main"><b>${e.title} ${e.key?'🔑':''}</b><small>${e.sub||''}</small></div></div>`).join('')}</div>`;
  if(phoneView==='notes') return bar('Catatan')+`<div style="padding:14px 8px">${P.notes.map(n=>`<div class="card" style="padding:14px;margin-bottom:10px;font-size:13.5px"><b>${n.title} ${n.key?'🔑':''}</b><p style="color:var(--text2);margin-top:6px">${n.body}</p></div>`).join('')}</div>`;
}

/* ---------- MEDIA (calls + video) ---------- */
function renderMedia(){
  const calls=C.media&&C.media.calls||[];
  const videos=C.media&&C.media.videos||[];
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Rekaman & Panggilan</h2><p>Putar video CCTV dan dengarkan rekaman telepon. Perhatikan detailnya.</p></div></div>
    <div class="media-list">
      ${videos.map((v,i)=>videoPlayer(v,i)).join('')}
      ${calls.map((c,i)=>callPlayer(c,i)).join('')}
    </div>
  </div>`;
}
function videoPlayer(v,i){
  const seen=S.seenMedia['v'+i]||{};
  const shownFrame=seen.frame!=null?seen.frame:0;
  const f=v.frames[shownFrame];
  return `<div class="player"><h4>📹 ${v.title}</h4><div class="sub">${v.sub}</div>
    <div class="video-frame"><img src="${v.img}" alt=""><div class="scan"></div>
      <span class="rec"><i></i>REC · ${v.cam}</span><span class="ts">${f.ts}</span>
      <div class="cap">${f.cap}</div></div>
    <div class="scrubber"><div class="scrub-track" onclick="scrubVideo(${i},event)"><i style="width:${(shownFrame/(v.frames.length-1))*100}%"></i></div></div>
    <div class="scrub-marks">${v.frames.map((fr,j)=>`<button onclick="seekVideo(${i},${j})">${fr.ts}${fr.key?' 🔑':''}</button>`).join('')}</div></div>`;
}
function seekVideo(i,j){ S.seenMedia['v'+i]={frame:j}; S.cctvSeen=true; const v=C.media.videos[i]; if(v.frames[j].key)toast('Frame penting ditandai','🔑'); renderMedia(); }
function scrubVideo(i,e){ const v=C.media.videos[i]; const r=e.currentTarget.getBoundingClientRect(); const p=(e.clientX-r.left)/r.width; const j=Math.round(p*(v.frames.length-1)); seekVideo(i,Math.max(0,Math.min(j,v.frames.length-1))); }
function callPlayer(c,i){
  const playing=S.seenMedia['c'+i];
  return `<div class="player"><h4>📞 ${c.title}</h4><div class="sub">${c.sub}</div>
    <div class="call-ui"><div class="cav">${c.icon}</div>
      <button class="play-btn" onclick="playCall(${i})">${playing?'■':'▶'}</button>
      <div class="waveform ${playing?'playing':''}">${Array.from({length:22}).map(()=>'<i></i>').join('')}</div></div>
    <div class="transcript" id="tr${i}">${playing?c.lines.map(l=>`<div class="tline show ${l.key?'key':''}"><b>${l.who}:</b> ${l.x}</div>`).join(''):'<div style="font-size:12.5px;color:var(--text3);padding:6px">Tekan ▶ untuk memutar rekaman & menampilkan transkrip.</div>'}</div></div>`;
}
function playCall(i){
  const c=C.media.calls[i];
  if(S.seenMedia['c'+i]){ S.seenMedia['c'+i]=false; renderMedia(); return; }
  S.seenMedia['c'+i]=true; S.cctvSeen=S.cctvSeen; renderMedia();
  // animasi transkrip baris demi baris
  setTimeout(()=>{
    const box=document.getElementById('tr'+i); if(!box)return;
    box.innerHTML=''; c.lines.forEach((l,idx)=>{
      const d=document.createElement('div'); d.className='tline '+(l.key?'key':''); d.innerHTML=`<b>${l.who}:</b> ${l.x}`; box.appendChild(d);
      setTimeout(()=>d.classList.add('show'), idx*650);
    });
  },50);
  if(c.unlock) c.unlock.forEach(k=>S.contradictions[k]=true);
}

/* ---------- CCTV LOG ---------- */
function renderCCTV(){
  S.cctvSeen=true;
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Log Pergerakan</h2><p>Kronologi terverifikasi dari CCTV, akses pintu, & saksi.</p></div></div>
    <div class="card cctv-screen" style="padding:20px">
      <div class="timeline">${C.cctv.map(c=>`<div class="tl-row ${c.key?'key':''}"><div class="time">${c.time}</div><div class="desc">${c.desc}</div></div>`).join('')}</div>
    </div>
    <div class="card" style="padding:16px;margin-top:16px;font-size:13.5px;color:var(--text2)">💡 Bandingkan log ini dengan keterangan tiap tersangka. Ada klaim yang tak cocok?</div>
  </div>`;
}

/* ---------- LAB ---------- */
function renderLab(){
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Lab Forensik</h2><p>Jalankan analisis pada bukti yang sudah terkumpul.</p></div></div>
    <div class="lab-layout">${Object.entries(C.lab).map(([id,l])=>{
      const ready=l.need.every(n=>S.evidence[n]); const done=S.analyzed[id];
      return `<div class="lab-station"><h4>${l.icon} ${l.name} ${done?'<span class="chip green" style="margin-left:6px">Selesai</span>':''}</h4>
        <div class="sub">${l.sub}</div>
        ${done?`<div class="lab-result"><b>HASIL:</b> ${l.result}</div>`
          :ready?`<button class="btn sm" onclick="runLab('${id}')">▶ Jalankan analisis</button>`
          :`<span class="chip orange">🔒 ${l.needLabel}</span>`}</div>`;
    }).join('')}</div></div>`;
}
function runLab(id){
  const l=C.lab[id];
  if(id===C.phone.unlocksLab && !S.phoneUnlocked){ toast('Buka kunci ponsel dulu','🔒'); go('phone'); return; }
  S.analyzed[id]=true; if(l.unlock)l.unlock.forEach(k=>S.contradictions[k]=true);
  toast('Analisis '+l.name+' selesai','⚗️'); renderLab();
  setTimeout(()=>modal(`<div class="ic-lg">${l.icon}</div><h3>${l.name}</h3><div class="lab-result" style="margin-top:0"><b>HASIL:</b> ${l.result}</div>
    <div class="actions"><div style="flex:1"></div><button class="btn sm" onclick="closeModal()">Catat →</button></div>`),300);
}

/* ---------- TERSANGKA ---------- */
function renderSuspects(){
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Tersangka</h2><p>Interogasi tiap orang & bandingkan dengan bukti.</p></div></div>
    <div class="susp-grid">${Object.entries(C.suspects).map(([id,s])=>{
      const st=S.interro[id]||{}; 
      return `<button class="susp-card" onclick="go('interro:${id}')"><div class="av">${s.icon}</div>
        <h4>${s.name}</h4><div class="role">${s.role}</div>
        <p style="font-size:12.5px;color:var(--text3);margin-top:8px">${s.profile}</p>
        <div class="status">${st.done?'<span class="chip blue">✓ Diinterogasi</span>':'<span class="chip">Belum</span>'}
          ${have(id+'_clear')?'<span class="chip green">Alibi terverifikasi</span>':''}
          ${have(id+'_lie')?'<span class="chip red">Kebohongan!</span>':''}</div></button>`;
    }).join('')}</div></div>`;
}

/* ---------- INTEROGASI ---------- */
function renderInterro(sid){
  const s=C.suspects[sid], data=C.interro[sid];
  if(!S.interro[sid]) S.interro[sid]={verdicts:{},confronted:{}};
  const st=S.interro[sid];
  app().innerHTML=topbar()+`<div class="wrap view"><div class="interro">
    <div class="view-head"><button class="back" onclick="go('suspects')">←</button>
      <div><h2>Interogasi</h2><p>Nilai tiap jawaban, lalu tekan dengan bukti.</p></div></div>
    <div class="interro-head"><div class="av">${s.icon}</div><div><h3 style="font-size:18px">${s.name}</h3>
      <div style="font-size:13px;color:var(--text2)">${s.role}</div>
      <div style="font-size:12.5px;color:var(--text3);margin-top:4px;font-style:italic">👁️ ${data.intro}</div></div></div>
    ${data.statements.map((stm,i)=>renderStatement(sid,stm,i,st)).join('')}
    <div style="text-align:center;margin-top:20px"><button class="btn ghost" onclick="finishInterro('${sid}')">Selesai interogasi →</button></div>
  </div></div>`;
}
function renderStatement(sid,stm,i,st){
  const v=st.verdicts[i], confronted=st.confronted[i];
  let confrontUI='';
  if(v && stm.confront && !confronted){
    const missing=(stm.confront.require||[]).filter(f=>!have(f)).map(flagLabel);
    confrontUI=`<div class="confront-box"><div style="font-size:13px;font-weight:600;color:#ffc57a">⚡ Tekan dengan bukti?</div>
      ${missing.length?`<p style="font-size:12.5px;color:var(--text2);margin-top:6px">Belum ada bukti. Perlu: ${missing.join(', ')}.</p>`
        :`<button class="btn sm" style="margin-top:10px;background:var(--orange)" onclick="confront('${sid}',${i})">Konfrontasi 🔥</button>`}</div>`;
  }
  let revealUI = confronted?`<div class="reveal ${stm.lie?'bad':'good'}">${stm.lie?'🔴':'🟢'} ${stm.confront.reveal}</div>`:'';
  return `<div class="statement ${confronted?'resolved':''}"><div class="q">TANYA: ${stm.q}</div>
    <div class="a">“${stm.a}”</div>
    <div class="verdict-row">
      <button class="vbtn truth ${v==='truth'?'sel':''}" onclick="verdict('${sid}',${i},'truth')">🟢 Terdengar Jujur</button>
      <button class="vbtn lie ${v==='lie'?'sel':''}" onclick="verdict('${sid}',${i},'lie')">🔴 Mencurigakan / Bohong</button></div>
    ${confrontUI}${revealUI}</div>`;
}
function verdict(sid,i,val){ S.interro[sid].verdicts[i]=val; renderInterro(sid); }
function confront(sid,i){
  const stm=C.interro[sid].statements[i];
  S.interro[sid].confronted[i]=true;
  if(stm.confront.unlock) stm.confront.unlock.forEach(k=>S.contradictions[k]=true);
  toast(stm.lie?'Kebohongan terbongkar!':'Alibi terkonfirmasi','🔍'); renderInterro(sid);
}
function finishInterro(sid){ S.interro[sid].done=true; go('suspects'); }

/* ---------- PAPAN DEDUKSI ---------- */
function renderBoard(){
  const opts=Object.entries(C.suspects).map(([id,s])=>`<option value="${id}">${s.name}</option>`).join('');
  const sel=f=>`<select onchange="S.deduction.${f}=this.value"><option value="">— pilih tersangka —</option>${opts.replace(new RegExp(`value="${S.deduction[f]}"`),`value="${S.deduction[f]}" selected`)}</select>`;
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Papan Deduksi</h2><p>Hubungkan bukti jadi kesimpulan.</p></div></div>
    <div class="board-intro">Kasus pembunuhan berdiri di atas 3 pilar. Tetapkan siapa yang memenuhi ketiganya — kombinasi ini kamu butuhkan di ruang tuduhan.</div>
    <div class="mmo-builder">
      <div class="mmo-col"><h4>🎯 Motive</h4><div class="hint">Siapa paling diuntungkan/terancam?</div>${sel('motive')}</div>
      <div class="mmo-col"><h4>🛠️ Means</h4><div class="hint">Siapa punya akses ke cara membunuh?</div>${sel('means')}</div>
      <div class="mmo-col"><h4>🕑 Opportunity</h4><div class="hint">Siapa ADA di TKP saat kematian?</div>${sel('opportunity')}</div>
    </div>
    <div class="recon"><h4>🎬 Rekonstruksi Kejadian</h4>
      <p style="font-size:12.5px;color:var(--text3);margin-bottom:10px">Baris terbuka begitu bukti pendukungnya kamu temukan.</p>
      ${C.recon.map(r=>{const u=have(r.need);return `<div class="step ${u?'':'locked'}"><b>${r.t}</b><span>${u?r.d:'██████ bukti belum lengkap ██████'}</span></div>`;}).join('')}</div>
    <div style="text-align:center;margin-top:24px"><button class="btn" onclick="go('accuse')">Siap Menuduh →</button></div>
  </div>`;
}

/* ---------- TUDUHAN ---------- */
let accused='';
function renderAccuse(){
  const readiness=[
    {ok:C.requiredFindings.every(f=>S.analyzed[f]),t:'Bukti forensik kunci lengkap'},
    {ok:S.cctvSeen,t:'Rekaman/CCTV ditinjau'},
    {ok:C.requiredContra.every(c=>S.contradictions[c]),t:'Kebohongan kunci terbongkar'},
    {ok:S.deduction.motive&&S.deduction.means&&S.deduction.opportunity,t:'Papan deduksi (M/M/O) terisi'},
  ];
  const strong=readiness.filter(r=>r.ok).length;
  app().innerHTML=topbar()+`<div class="wrap view">
    <div class="view-head"><button class="back" onclick="go('hub')">←</button>
      <div><h2>Ruang Tuduhan</h2><p>Keputusan final. Pilih pelakunya — pastikan buktimu kuat.</p></div></div>
    <div class="readiness"><div style="font-weight:600;margin-bottom:8px">Kesiapan berkas: ${strong}/4</div>
      ${readiness.map(r=>`<div class="r ${r.ok?'ok':''}"><span class="dot"></span> ${r.ok?'✓':'○'} ${r.t}</div>`).join('')}</div>
    <div class="accuse-grid">${Object.entries(C.suspects).map(([id,s])=>`<button class="acc-card ${accused===id?'sel':''}" onclick="accused='${id}';renderAccuse()">
      <div class="av">${s.icon}</div><h4>${s.name}</h4><div style="font-size:12px;color:var(--text2);margin-top:4px">${s.role}</div></button>`).join('')}</div>
    <div style="text-align:center"><button class="btn" style="background:var(--red)" ${accused?'':'disabled'} onclick="submitAccusation()">⚖️ Ajukan Surat Penangkapan</button>
      <p style="font-size:12px;color:var(--text3);margin-top:10px">Tuduhan tak bisa ditarik.</p></div>
  </div>`;
}
function submitAccusation(){
  const sol=C.solution;
  const evidenceStrong=C.requiredFindings.every(f=>S.analyzed[f]) && C.requiredContra.every(c=>S.contradictions[c]);
  const deductionRight=S.deduction.motive===sol.culprit&&S.deduction.means===sol.culprit&&S.deduction.opportunity===sol.culprit;
  if(accused===sol.culprit){ (evidenceStrong&&deductionRight)?go('ending:win'):go('ending:weak'); }
  else go('ending:wrong');
}

/* ---------- ENDING ---------- */
function renderEnding(type){
  const e=C.endings, recap=`<div class="recap">${C.endings.recap}</div>`;
  let html='';
  if(type==='win') html=`<div class="ending win"><div class="seal">⚖️</div><div class="verdict" style="color:var(--green)">KASUS DITUTUP · VONIS BERSALAH</div>
    <h2>${e.winTitle}</h2><p>${e.win}</p>${recap}</div>`;
  else if(type==='weak') html=`<div class="ending lose"><div class="seal">⚖️</div><div class="verdict" style="color:var(--orange)">KASUS DITOLAK · BUKTI LEMAH</div>
    <h2>${e.weakTitle}</h2><p>${e.weak}</p>${recap}</div>`;
  else { const s=C.suspects[accused]; html=`<div class="ending lose"><div class="seal">⛓️</div><div class="verdict" style="color:var(--red)">SALAH TUDUH · PELAKU LOLOS</div>
    <h2>Kamu menangkap orang yang salah.</h2><p>${(e.wrong||'').replace('{name}',s?s.name:'')}</p>${recap}</div>`; }
  app().innerHTML=topbar()+`<div class="wrap">${html}
    <div style="text-align:center;margin:30px 0 80px">
      <button class="btn ghost" onclick="restart()">↻ Ulangi Kasus</button>
      <a class="btn" href="index.html">Pilih Case Lain →</a></div></div>`;
}
function restart(){ S=freshState(); accused='';pinBuffer='';phoneView='home';activeTool=null;detVis=false; go('brief'); }

/* ---------- HINTS ---------- */
function showHint(){
  let h;
  if(countEvidence()<3) h='Di TKP, coba SEMUA alat. Lampu UV 🔮 & kaca pembesar 🔍 memunculkan bukti tersembunyi. Kalau ada beberapa lokasi, jelajahi semuanya.';
  else if(!S.phoneUnlocked) h='Buka ponsel korban — PIN-nya bisa ditebak dari petunjuk di layar kunci & bukti di TKP.';
  else if(Object.keys(S.analyzed).length<C.requiredFindings.length) h='Bawa bukti ke Lab Forensik. Analisis kunci membuktikan ini pembunuhan & memberi waktu kematian.';
  else if(!S.cctvSeen) h='Tonton Rekaman & Log Pergerakan. Perhatikan siapa yang ada saat jam kematian.';
  else if(!C.requiredContra.every(c=>S.contradictions[c])) h='Saat interogasi, tandai jawaban mencurigakan lalu tekan “Konfrontasi” untuk membongkar kebohongan.';
  else if(!(S.deduction.motive&&S.deduction.means&&S.deduction.opportunity)) h='Isi Papan Deduksi — ketiga pilar mengarah ke orang yang sama.';
  else h='Bukti sudah kuat. Buka Ruang Tuduhan dan tangkap pelakunya.';
  S.hints++;
  modal(`<div class="ic-lg">💡</div><h3>Petunjuk</h3><p>${h}</p><div class="actions"><div style="flex:1"></div><button class="btn sm" onclick="closeModal()">Paham</button></div>`);
}

/* ---------- BOOT ---------- */
function boot(){
  const id=new URLSearchParams(location.search).get('case');
  C=(window.CASES||{})[id];
  const root=app();
  if(!C){ root.innerHTML=`<div class="wrap" style="padding:80px 24px;text-align:center">
    <h1 style="font-size:28px">Case tidak ditemukan 🤔</h1>
    <p style="color:var(--text2);margin:12px 0 24px">Buka dari halaman pemilihan case.</p>
    <a class="btn" href="index.html">← Kembali ke daftar case</a></div>`; return; }
  document.title=C.title+' — Kasus Senyap';
  S=freshState();
  go('brief');
}
boot();
