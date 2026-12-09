/* PBL-Komputasi — e-modul statis (tanpa server). Data tersimpan di localStorage peramban. */
const ytId=u=>(String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)||[])[1]||'';
const KEY='pblk_v1',$=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let C={};const DEF=()=>({kelas:[],masalah:{judul:'Jadwal piket kelas VII-A berantakan',isi:'Ada 30 siswa dan 5 hari sekolah. Ada yang piket tiga kali dalam sebulan, ada yang belum pernah sama sekali. Wali kelas meminta kalian menyusun jadwal yang adil dan mudah dicek.'},konsep:KONSEP0,quiz:QUIZ0,fb:{}});
let D=JSON.parse(localStorage.getItem(KEY)||'{"users":{},"me":null}');
const me=()=>D.users[D.me];
const ON=()=>!!(CONFIG.FB&&CONFIG.FB.apiKey&&CONFIG.FB.dbUrl);
const K=id=>btoa(unescape(encodeURIComponent(id))).replace(/[+/=]/g,c=>({'+':'-','/':'_','=':''}[c]));
const ID=u=>(u.name+'|'+u.kelas).toLowerCase();
const deb=(f,t)=>{let h;return(...a)=>{clearTimeout(h);h=setTimeout(()=>f(...a),t)}};
async function api(p,m='GET',b,auth){const t=sessionStorage.gt;const r=await fetch(`${CONFIG.FB.dbUrl.replace(/\/$/,'')}/${p}.json${auth&&t?'?auth='+t:''}`,{method:m,body:b==null?undefined:JSON.stringify(b)});if(r.status==401&&auth){sessionStorage.removeItem('g');sessionStorage.removeItem('gt');toast('Sesi berakhir, silakan masuk lagi');render()}if(!r.ok)throw new Error(r.status);return r.json()}
const pushMe=deb(()=>api('users/'+K(D.me),'PUT',me()).catch(()=>toast('Gagal menyinkronkan ke server')),700);
const save=()=>{localStorage.setItem(KEY,JSON.stringify(D));if(ON()&&me())pushMe()};
let FBM=null,US=null;
const setSt=t=>{const e=$('#st');if(e)e.textContent=t};
const putC=deb(()=>{setSt('Menyimpan…');const{kelas,masalah,konsep,quiz}=C;api('konten','PUT',{kelas,masalah,konsep,quiz},1).then(()=>setSt('Tersimpan ✓')).catch(()=>setSt('Gagal menyimpan'))},800);
const putFb=deb((k,v)=>api('fb/'+k,'PUT',v,1).catch(()=>toast('Gagal menyimpan umpan balik')),800);
const saveC=()=>{if(ON())putC();else localStorage.setItem('pblk_konten',JSON.stringify(C))};

const toast=t=>{const e=$('#toast');e.textContent=t;e.className='show';setTimeout(()=>e.className='',2200)};
const FASE=['Orientasi masalah','Belajar bersama','Penyelidikan','Penyajian hasil','Evaluasi'];
const done=u=>Object.keys(u.done||{}).length;
const fbBox=()=>{const t=ON()?FBM:C.fb?.[K(D.me||'')];return `<div id="fbm">${t?`<div class="fb ok">💬 Umpan balik guru: ${esc(t)}</div>`:''}</div>`};
const loadFb=()=>{if(ON()&&D.me)api('fb/'+K(D.me)).then(t=>{FBM=t;const e=$('#fbm');if(e)e.outerHTML=fbBox()}).catch(()=>{})};
const loadUS=()=>{US=[];Promise.all([api('users','GET',null,1),api('fb','GET',null,1)]).then(([u,f])=>{US=Object.values(u||{});C.fb=f||{};render()}).catch(()=>{})};
const finish=n=>{me().done[n]=1;save();toast('Fase '+n+' selesai ✓')};

/* ---------- Data ---------- */
const VKEY=['dekomposisi','pola','abstraksi','algoritma'];
const vid=i=>{const id=ytId(C.konsep[i][3]||(CONFIG.VIDEOS||{})[VKEY[i]]);return id?`<iframe src="https://www.youtube.com/embed/${id}" title="Video ${C.konsep[i][0]}" loading="lazy" allowfullscreen></iframe>`:'<div class="story">Video belum ditambahkan.</div>'};
const KONSEP0=[['Dekomposisi','Memecah masalah besar menjadi bagian kecil yang lebih mudah dikerjakan.','Menyiapkan acara kelas: pecah jadi dekorasi, konsumsi, dan acara.'],
['Pengenalan pola','Mencari kesamaan atau keteraturan yang berulang.','Jadwal piket tiap minggu berulang, jadi cukup dibuat sekali lalu diulang.'],
['Abstraksi','Fokus pada hal penting dan membuang detail yang tidak perlu.','Peta MRT hanya memuat stasiun dan jalur, bukan bentuk setiap gedung.'],
['Algoritma','Langkah-langkah berurutan dan jelas untuk menyelesaikan masalah.','Resep memasak mi instan: dari merebus air sampai menyajikan.']];
const PIKET=[['Mendata nama semua siswa',1],['Menentukan hari piket (Senin–Jumat)',1],['Membagi siswa ke tiap hari secara adil',1],['Memilih warna seragam piket',0],['Mengecek tidak ada nama yang ganda',1],['Membeli sapu baru',0]];
const MI=['Rebus air hingga mendidih','Masukkan mi ke air mendidih','Tunggu 3 menit','Tiriskan atau angkat mi','Campurkan bumbu','Sajikan di mangkuk'];
const QUIZ0=[['Mengurai masalah “mengatur antrean kantin” menjadi bagian-bagian kecil disebut…',['Dekomposisi','Abstraksi','Simulasi','Debugging'],0,'Memecah masalah besar adalah dekomposisi.'],
['Jadwal piket yang berulang tiap minggu menunjukkan…',['Algoritma acak','Pengenalan pola','Dekomposisi','Abstraksi'],1,'Keteraturan yang berulang disebut pola.'],
['Peta MRT yang hanya menampilkan stasiun dan jalur adalah contoh…',['Pola','Dekomposisi','Abstraksi','Algoritma'],2,'Detail tidak penting dibuang, itulah abstraksi.'],
['Ciri algoritma yang baik adalah…',['Langkahnya jelas dan berurutan','Boleh membingungkan','Tidak punya akhir','Satu langkah saja'],0,'Algoritma harus jelas, berurutan, dan berakhir.'],
['Langkah pertama saat menghadapi masalah baru adalah…',['Langsung mengerjakan','Memahami dan memecah masalah','Menyalin jawaban teman','Menunggu guru'],1,'Pahami masalah dulu, lalu pecah menjadi bagian kecil.']];

/* ---------- Tampilan ---------- */
const stepper=n=>`<nav class="steps" aria-label="Fase PBL">${FASE.map((f,i)=>`<a href="#f${i+1}" class="${n==i+1?'on':me().done[i+1]?'ok':''}">${me().done[i+1]?'✓ ':''}Fase ${i+1}<br>${f}</a>`).join('')}</nav>`;
const pager=n=>`<div class="nav2">${n>1?`<a class="btn ghost" href="#f${n-1}">← Sebelumnya</a>`:'<span></span>'}<button class="btn" id="next">${n<5?'Selesai & lanjut →':'Selesai modul'}</button></div>`;
const wire=n=>$('#next').onclick=()=>{finish(n);location.hash=n<5?'#f'+(n+1):'#hasil'};
const area=(k,lab,ph)=>`<label for="${k}">${lab}</label><textarea id="${k}" placeholder="${ph}">${esc(me().notes?.[k])}</textarea>`;
const bindNotes=()=>document.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{(me().notes=me().notes||{})[t.id]=t.value;save()});

const V={
home(){const u=me();return `<section class="hero"><h1>Belajar berpikir seperti komputer, mulai dari masalah di sekitarmu.</h1>
<p>E-modul Informatika kelas VII dengan 5 fase Problem Based Learning, simulasi seru, dan kuis dengan umpan balik langsung.</p>
<div class="chips"><span>Dekomposisi</span><span>Pola</span><span>Abstraksi</span><span>Algoritma</span></div></section>
${u?`<div class="card"><h2>Halo, ${esc(u.name)}! 👋</h2><div class="bar" aria-label="Progres"><i style="width:${done(u)*20}%"></i></div><p>${done(u)} dari 5 fase selesai.</p>${fbBox()}<a class="btn sun" href="#f${Math.min(done(u)+1,5)}">${done(u)?'Lanjutkan belajar':'Mulai belajar'}</a> <a class="btn ghost" href="Berpikir_Komputasional.pdf" download>⬇ Unduh materi (PDF)</a> <button class="btn ghost" id="out">Ganti pengguna</button></div>`
:`<form class="card" id="login"><h2>Masuk untuk mulai</h2><label for="nm">Nama lengkap</label><input id="nm" required autocomplete="name"><label for="kl">Kelas</label>${C.kelas.length?`<select id="kl" required>${C.kelas.map(k=>`<option>${esc(k)}</option>`).join('')}</select>`:'<input id="kl" required placeholder="contoh: VII-A">'}<p><button class="btn">Masuk sebagai siswa</button></p><p><a href="#guru">Saya guru →</a></p></form>`}`},
f1(){return `${stepper(1)}<h2>Fase 1 · Orientasi masalah</h2><div class="card"><b>Tujuan:</b> kamu bisa menjelaskan masalah dan mengenali bagian-bagiannya. <a href="Berpikir_Komputasional.pdf" download>⬇ Unduh materi (PDF)</a>
<div class="story"><h3>📌 ${esc(C.masalah.judul)}</h3><p>${esc(C.masalah.isi)}</p></div>
${area('n1a','Apa yang membuat masalah ini sulit?','Tulis pendapatmu…')}${area('n1b','Apa saja yang perlu kamu ketahui untuk menyelesaikannya?','Tulis pertanyaanmu…')}</div>${pager(1)}`},
f2(){return `${stepper(2)}<h2>Fase 2 · Belajar bersama</h2><div class="card"><p>Bentuk kelompok, bagi tugas, lalu pelajari empat konsep berikut. Klik untuk membuka.</p>
${C.konsep.map((k,i)=>`<details><summary>${k[0]}</summary><p>${k[1]}</p><p>💡 <i>${k[2]}</i></p><h3>🎬 Video ${k[0]}</h3>${vid(i)}</details>`).join('')}
${area('n2a','Nama anggota dan pembagian tugas kelompok','Contoh: Ani – mencatat, Budi – presentasi…')}</div>${pager(2)}`},
f3(){return `${stepper(3)}<h2>Fase 3 · Penyelidikan (LKPD)</h2>
<div class="card"><h3>Aktivitas A · Dekomposisi</h3><p>Centang bagian yang <b>benar-benar</b> termasuk dalam masalah “menyusun jadwal piket”.</p><div id="decomp">${PIKET.map((p,i)=>`<label class="opt"><input type="checkbox" value="${i}"><span>${p[0]}</span></label>`).join('')}</div><button class="btn sm" id="chkA">Periksa jawaban</button><div id="fbA"></div></div>
<div class="card"><h3>Aktivitas B · Algoritma</h3><p>Urutkan langkah memasak mi instan. Seret baris atau pakai tombol ↑ ↓.</p><ul class="sort" id="sort"></ul><button class="btn sm" id="chkB">Periksa urutan</button><div id="fbB"></div></div>
<div class="card">${area('n3a','Temukan pola: apa yang berulang pada jadwal piket?','Tulis temuanmu…')}</div>${pager(3)}`},
f4(){return `${stepper(4)}<h2>Fase 4 · Penyajian hasil</h2><div class="card">${area('n4a','Tuliskan solusi kelompokmu (abstraksi dan langkah algoritma)','1. Daftar semua nama\n2. …')}
<h3>Cek rubrik sebelum presentasi</h3>${['Masalah dipecah menjadi bagian kecil','Ada pola yang dijelaskan','Detail tidak penting dibuang','Langkah solusi berurutan dan jelas'].map((r,i)=>`<label class="opt"><input type="checkbox" data-r="${i}" ${me().rub?.[i]?'checked':''}><span>${r}</span></label>`).join('')}</div>${pager(4)}`},
f5(){const q=me().quiz;return `${stepper(5)}<h2>Fase 5 · Evaluasi</h2><div class="card" id="quiz">${C.quiz.map((x,i)=>`<fieldset style="border:0;padding:0;margin:0 0 18px"><legend><b>${i+1}. ${x[0]}</b></legend>${x[1].map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"><span>${o}</span></label>`).join('')}<div id="qf${i}"></div></fieldset>`).join('')}
<button class="btn" id="grade">Periksa jawaban</button>${q!=null?` <span>Skor terakhir: <b>${q}</b></span>`:''}
${area('n5a','Refleksi: apa yang kamu pelajari dan apa yang masih sulit?','Tulis refleksimu…')}</div>${pager(5)}`},
hasil(){const u=me();return `<div class="card" style="text-align:center"><h2>🎉 Hebat, ${esc(u.name)}!</h2><div class="big">${u.quiz??'–'}</div><p>skor kuis · ${done(u)}/5 fase selesai</p>${fbBox()}<p>${ON()?'':'<button class="btn" id="dlme">Unduh hasil (kirim ke guru)</button> '}<a class="btn sun" href="#home">Kembali ke beranda</a></p></div>`},
};

/* ---------- Perilaku ---------- */
const H={
home(){const f=$('#login');if(f)f.onsubmit=async e=>{e.preventDefault();const n=$('#nm').value.trim(),k=$('#kl').value.trim(),id=(n+'|'+k).toLowerCase();D.users[id]=D.users[id]||{name:n,kelas:k,done:{},notes:{},quiz:null};if(ON())try{const c=await api('users/'+K(id));if(c)D.users[id]=Object.assign({done:{},notes:{}},c)}catch(x){}D.me=id;FBM=null;save();render()};
 const o=$('#out');if(o)o.onclick=()=>{D.me=null;save();render()}},
f1(){bindNotes();wire(1)},f2(){bindNotes();wire(2)},f4(){bindNotes();document.querySelectorAll('[data-r]').forEach(c=>c.onchange=()=>{(me().rub=me().rub||{})[c.dataset.r]=c.checked;save()});wire(4)},
f3(){bindNotes();wire(3);
 $('#chkA').onclick=()=>{let ok=0;document.querySelectorAll('#decomp .opt').forEach((l,i)=>{const c=l.firstChild.checked,r=PIKET[i][1]==1;l.className='opt '+(c===r?'good':'bad');ok+=c===r});$('#fbA').innerHTML=ok==6?'<div class="fb ok">Tepat! Semua bagian sudah benar.</div>':`<div class="fb no">${ok}/6 benar. Pikirkan: apakah bagian itu membantu menyusun jadwal?</div>`};
 let ord=MI.map((s,i)=>i).sort((a,b)=>((a*7+3)%6)-((b*7+3)%6));const L=$('#sort');let drag=null;
 const draw=()=>{L.innerHTML=ord.map((k,i)=>`<li draggable="true" data-i="${i}"><span>${MI[k]}</span><button class="btn sm ghost" data-m="-1" aria-label="Naik">↑</button><button class="btn sm ghost" data-m="1" aria-label="Turun">↓</button></li>`).join('')};
 const mv=(i,d)=>{const j=i+d;if(j<0||j>5)return;[ord[i],ord[j]]=[ord[j],ord[i]];draw()};
 L.onclick=e=>{const b=e.target.closest('[data-m]');if(b)mv(+b.closest('li').dataset.i,+b.dataset.m)};
 L.ondragstart=e=>{drag=+e.target.dataset.i;e.target.classList.add('drag')};L.ondragover=e=>e.preventDefault();
 L.ondrop=e=>{const t=e.target.closest('li');if(!t||drag==null)return;const [x]=ord.splice(drag,1);ord.splice(+t.dataset.i,0,x);drag=null;draw()};L.ondragend=draw;draw();
 $('#chkB').onclick=()=>{let ok=0;[...L.children].forEach((li,i)=>{const r=ord[i]==i;li.className=r?'good':'bad';ok+=r});$('#fbB').innerHTML=ok==6?'<div class="fb ok">Urutan sempurna! Itulah algoritma. ✓</div>':`<div class="fb no">${ok}/6 langkah sudah di tempat yang benar. Coba lagi.</div>`}},
f5(){bindNotes();$('#grade').onclick=()=>{let s=0;C.quiz.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`),r=c&&+c.value==q[2];s+=r?1:0;$('#qf'+i).innerHTML=`<div class="fb ${r?'ok':'no'}">${c?(r?'Benar! ':'Belum tepat. '):'Belum dijawab. '}${esc(q[3])}</div>`});const sc=Math.round(s*100/C.quiz.length);me().quiz=sc;save();toast('Skor kamu: '+sc)};wire(5)},
};

function render(){let r=(location.hash||'#home').slice(1);
 if(!V[r])r='home';if(/^f\d|hasil/.test(r)&&!me()){r='home'}
 $('#app').innerHTML=V[r]();(H[r]||(()=>{}))();if(r=='home'||r=='hasil'||r=='f4')loadFb();if(r=='guru'&&ON()&&sessionStorage.gt&&US==null)loadUS();$('#app').focus({preventScroll:true});window.scrollTo(0,0);
 $('#nav').innerHTML=(me()?`<span>${esc(me().name)}</span>`:'')+`<a href="Berpikir_Komputasional.pdf" download>⬇ Materi PDF</a><a href="#guru">Guru</a>`}

/* ---------- Panel guru ---------- */
let gtab='rekap';
const setp=(p,v)=>{const a=p.split('.');let o=C;a.slice(0,-1).forEach(k=>o=o[k]);o[a.at(-1)]=v};
const inp=(p,v,l,t)=>`<label>${l}${t?`<textarea data-p="${p}">${esc(v)}</textarea>`:`<input data-p="${p}" value="${esc(v)}">`}</label>`;
const dl=(n,t,m)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m}));a.download=n;a.click()};
V.guru=()=>{if(!sessionStorage.g)return `<form class="card" id="gl"><h2>Masuk guru</h2>${ON()?'<label for="em">Email guru</label><input id="em" type="email" required><label for="pin">Kata sandi</label>':'<label for="pin">PIN</label>'}<input id="pin" type="password" required><p><button class="btn">Masuk</button></p></form>`;
const us=(ON()?(US||[]):Object.values(D.users)).map(u=>[K(ID(u)),u]),T=[['rekap','Rekap & umpan balik'],['kelas','Kelas'],['materi','Materi & masalah'],['soal','Soal evaluasi']];
const B={rekap:`<div class="card tw"><table><tr><th>Nama</th><th>Kelas</th><th>Fase</th><th>Skor</th></tr>${us.map(([i,u])=>`<tr><td>${esc(u.name)}</td><td>${esc(u.kelas)}</td><td>${done(u)}/5</td><td>${u.quiz??'–'}</td></tr>`).join('')||'<tr><td colspan=4>Belum ada data siswa.</td></tr>'}</table></div>
${us.map(([i,u])=>`<details><summary>${esc(u.name)} (${esc(u.kelas)})</summary><p><b>Solusi:</b> ${esc(u.notes?.n4a)||'–'}</p><p><b>Refleksi:</b> ${esc(u.notes?.n5a)||'–'}</p><label>Umpan balik untuk siswa<textarea data-fb="${esc(i)}">${esc(C.fb[i])}</textarea></label></details>`).join('')}
${ON()?'<p><button class="btn sm" id="ref">Muat ulang data</button></p>':'<p><label>Impor hasil siswa (.json)<input type="file" id="imp" accept=".json" multiple></label></p>'}<button class="btn ghost" id="csv">Unduh CSV</button> <button class="btn ghost" id="wipe">Hapus data siswa</button>`,
kelas:`<div class="card"><label>Daftar kelas (satu per baris). Siswa memilih kelas dari daftar ini saat masuk.<textarea data-kls>${esc(C.kelas.join('\n'))}</textarea></label></div>`,
materi:`<div class="card"><h3>Masalah kontekstual</h3>${inp('masalah.judul',C.masalah.judul,'Judul')}${inp('masalah.isi',C.masalah.isi,'Skenario',1)}</div>${C.konsep.map((k,i)=>`<div class="card"><h3>${esc(k[0])}</h3>${inp(`konsep.${i}.1`,k[1],'Penjelasan',1)}${inp(`konsep.${i}.2`,k[2],'Contoh')}${inp(`konsep.${i}.3`,k[3]||'','Link video YouTube (opsional)')}</div>`).join('')}`,
soal:C.quiz.map((q,i)=>`<div class="card"><b>Soal ${i+1}</b>${inp(`quiz.${i}.0`,q[0],'Pertanyaan')}${q[1].map((o,j)=>inp(`quiz.${i}.1.${j}`,o,'Pilihan '+'ABCD'[j])).join('')}<label>Jawaban benar<select data-p="quiz.${i}.2" data-n="1">${q[1].map((o,j)=>`<option value="${j}" ${q[2]==j?'selected':''}>${'ABCD'[j]}</option>`).join('')}</select></label>${inp(`quiz.${i}.3`,q[3],'Penjelasan umpan balik')}<p><button class="btn sm ghost" data-del="${i}">Hapus soal</button></p></div>`).join('')+'<button class="btn sm" id="addq">+ Tambah soal</button>'};
return `<h2>Panel guru</h2><div class="steps">${T.map(t=>`<a href="#guru" data-t="${t[0]}" class="${gtab==t[0]?'on':''}">${t[1]}</a>`).join('')}</div>${B[gtab]}${ON()?'<div class="card"><b>Tersimpan otomatis</b><p>Setiap perubahan langsung terbaca siswa. <b id="st"></b></p><button class="btn ghost sm" id="dl">Unduh cadangan</button> <button class="btn ghost sm" id="out2">Keluar</button></div>':`<div class="card"><b>Menerbitkan perubahan</b><p>Perubahan tersimpan sebagai pratinjau di perangkat ini. Agar terbaca semua siswa, unduh <code>konten.json</code> lalu letakkan di folder yang sama dengan index.html.</p><button class="btn sun" id="dl">Unduh konten.json</button></div>`}`};
H.guru=()=>{const f=$('#gl');if(f){f.onsubmit=async e=>{e.preventDefault();if(ON()){try{const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+CONFIG.FB.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('#em').value,password:$('#pin').value,returnSecureToken:true})});const j=await r.json();if(!r.ok)return toast('Email atau kata sandi salah');sessionStorage.gt=j.idToken;sessionStorage.g=1;US=null;render()}catch(x){toast('Tidak dapat terhubung ke server')}}else if($('#pin').value===CONFIG.PIN_GURU){sessionStorage.g=1;render()}else toast('PIN salah')};return}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=e=>{e.preventDefault();gtab=b.dataset.t;render()});
document.querySelectorAll('[data-p]').forEach(i=>i.oninput=i.onchange=()=>{setp(i.dataset.p,i.dataset.n?+i.value:i.value);saveC()});
document.querySelectorAll('[data-fb]').forEach(i=>i.oninput=()=>{C.fb[i.dataset.fb]=i.value;ON()?putFb(i.dataset.fb,i.value):saveC()});
const k=$('[data-kls]');if(k)k.oninput=()=>{C.kelas=k.value.split('\n').map(x=>x.trim()).filter(Boolean);saveC()};
document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{if(C.quiz.length>1){C.quiz.splice(+b.dataset.del,1);saveC();render()}else toast('Minimal 1 soal')});
const a=$('#addq');if(a)a.onclick=()=>{C.quiz.push(['Pertanyaan baru',['Pilihan A','Pilihan B','Pilihan C','Pilihan D'],0,'Penjelasan jawaban.']);saveC();render()};
const o2=$('#out2');if(o2)o2.onclick=()=>{sessionStorage.removeItem('g');sessionStorage.removeItem('gt');US=null;render()};$('#dl').onclick=()=>{saveC();dl('konten.json',JSON.stringify(C,null,1),'application/json')};
const c=$('#csv');if(c){c.onclick=()=>dl('rekap-nilai.csv','\ufeff'+[['Nama','Kelas','Fase selesai','Skor kuis'],...(ON()?(US||[]):Object.values(D.users)).map(u=>[u.name,u.kelas,done(u),u.quiz??''])].map(x=>x.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n'),'text/csv');
$('#wipe').onclick=()=>{if(confirm('Hapus semua data siswa?')){if(ON())api('users','DELETE',null,1).then(()=>api('fb','DELETE',null,1)).then(()=>{US=[];C.fb={};render()});else{D={users:{},me:null};save();render()}}};
const rf=$('#ref');if(rf)rf.onclick=()=>{US=null;render()};const im=$('#imp');if(im)im.onchange=e=>[...e.target.files].forEach(fl=>fl.text().then(t=>{try{const u=JSON.parse(t);D.users[(u.name+'|'+u.kelas).toLowerCase()]=u;save();render();toast('Hasil '+u.name+' diimpor')}catch{toast('File tidak valid')}}))}};
H.hasil=()=>{const b=$('#dlme');if(b)b.onclick=()=>dl('hasil-'+me().name.replace(/\W+/g,'_')+'.json',JSON.stringify(me()),'application/json')};
addEventListener('hashchange',render);
(async()=>{C=DEF();
if(ON()){try{Object.assign(C,await api('konten')||{})}catch(e){}}
else{try{const r=await fetch('konten.json',{cache:'no-store'});if(r.ok)Object.assign(C,await r.json())}catch(e){}
try{const l=sessionStorage.g&&localStorage.getItem('pblk_konten');if(l)Object.assign(C,JSON.parse(l))}catch(e){}}
C.fb=C.fb||{};C.kelas=C.kelas||[];render()})();
