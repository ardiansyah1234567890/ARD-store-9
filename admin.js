/* admin.js */
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123"; // ubah jika perlu

const loginBtn = document.getElementById('loginBtn');
loginBtn.addEventListener('click', ()=>{
  const u = document.getElementById('adminUser').value.trim();
  const p = document.getElementById('adminPass').value.trim();
  if(u === ADMIN_USER && p === ADMIN_PASS){
    document.getElementById('loginBox').style.display = 'none';
    document.getElementById('panel').style.display = 'block';
    loadAdmin();
  } else {
    document.getElementById('loginMsg').innerText = "Username / password salah";
  }
});

function getAccounts(){ return JSON.parse(localStorage.getItem('ard_accounts')||'[]'); }
function setAccounts(arr){ localStorage.setItem('ard_accounts', JSON.stringify(arr)); }

// handle form submit (add or edit)
const form = document.getElementById('accountForm');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  let accounts = getAccounts();
  const id = document.getElementById('accId').value;
  const obj = {
    id: id ? Number(id) : Date.now(),
    title: document.getElementById('title').value.trim(),
    rank: document.getElementById('rank').value.trim(),
    level: Number(document.getElementById('level').value),
    vault: Number(document.getElementById('vault').value||0),
    diamond: Number(document.getElementById('diamond').value||0),
    price: Number(document.getElementById('price').value),
    desc: document.getElementById('desc').value.trim(),
    images: (document.getElementById('images').value || '').split(',').map(s=>s.trim()).filter(Boolean)
  };
  if(id){
    // edit
    accounts = accounts.map(a=> a.id === Number(id) ? obj : a);
  } else {
    accounts.push(obj);
  }
  setAccounts(accounts);
  loadAdmin();
  alert('Sukses disimpan!');
  form.reset();
  document.getElementById('accId').value = '';
});

// load admin preview list
function loadAdmin(){
  const accounts = getAccounts();
  const div = document.getElementById('adminList');
  div.innerHTML = '';
  if(accounts.length===0){
    div.innerHTML = '<div class="card">Belum ada akun. Tambah melalui form.</div>';
    return;
  }
  accounts.forEach((a,i)=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `<img src="${(a.images && a.images[0]) || 'https://via.placeholder.com/600x400?text=No+Image'}" />
      <h3>${a.title}</h3>
      <p class="muted">${a.rank} • Lv ${a.level}</p>
      <p style="color:#c82333;font-weight:700">Rp ${Number(a.price).toLocaleString()}</p>
      <div style="display:flex;gap:6px;margin-top:8px">
        <button onclick="editAccount(${a.id})" class="btn">Edit</button>
        <button onclick="deleteAccount(${a.id})" class="btn">Hapus</button>
      </div>`;
    div.appendChild(card);
  });
  // notify front page to refresh if open
  if(window.opener && typeof window.opener.refreshAccounts === 'function') window.opener.refreshAccounts();
}

// edit
function editAccount(id){
  const accounts = getAccounts();
  const acc = accounts.find(a=>a.id===id);
  if(!acc) return alert('Data tidak ditemukan');
  document.getElementById('accId').value = acc.id;
  document.getElementById('title').value = acc.title;
  document.getElementById('rank').value = acc.rank;
  document.getElementById('level').value = acc.level;
  document.getElementById('vault').value = acc.vault;
  document.getElementById('diamond').value = acc.diamond;
  document.getElementById('price').value = acc.price;
  document.getElementById('desc').value = acc.desc;
  document.getElementById('images').value = (acc.images||[]).join(', ');
  window.scrollTo({top:0,behavior:'smooth'});
}

// delete
function deleteAccount(id){
  if(!confirm('Hapus akun ini?')) return;
  let accounts = getAccounts();
  accounts = accounts.filter(a=>a.id!==id);
  setAccounts(accounts);
  loadAdmin();
}

// clear form
document.getElementById('clearForm').addEventListener('click', ()=>{ form.reset(); document.getElementById('accId').value=''; });

// logout
document.getElementById('logoutBtn').addEventListener('click', ()=>{
  document.getElementById('panel').style.display='none';
  document.getElementById('loginBox').style.display='block';
});

// export / import json
document.getElementById('exportBtn').addEventListener('click', ()=>{
  const accounts = getAccounts();
  const blob = new Blob([JSON.stringify(accounts,null,2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'ard_accounts_export.json'; a.click();
});

document.getElementById('importBtn').addEventListener('click', ()=> document.getElementById('importFile').click());
document.getElementById('importFile').addEventListener('change', (ev)=>{
  const f = ev.target.files[0]; if(!f) return;
  const reader = new FileReader();
  reader.onload = ()=> {
    try{
      const parsed = JSON.parse(reader.result);
      if(Array.isArray(parsed)) {
        setAccounts(parsed);
        loadAdmin();
        alert('Import sukses!');
      } else alert('Format tidak sesuai (harus array JSON)');
    } catch(e){ alert('File JSON invalid'); }
  };
  reader.readAsText(f);
});

// init admin view if already logged (for refresh)
if(document.getElementById('panel').style.display==='block') loadAdmin();
