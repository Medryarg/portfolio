let d = Store.load();
const $ = id => document.getElementById(id);
const persist = (msg = "Tersimpan") => {
  Store.save(d);
  const t = $("toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1400);
};
const field = (name, label, v = "", type = "text") => `<label>${label}</label><input name="${name}" type="${type}" value="${esc(v)}">`;
const area = (name, label, v = "") => `<label>${label}</label><textarea name="${name}">${esc(v)}</textarea>`;

// Konfigurasi tiap koleksi: bentuk form + cara menampilkan baris
const CFG = {
  projects: {
    form: x => field("title", "Judul", x.title) + area("description", "Deskripsi", x.description) +
      field("tags", "Tag (pisahkan koma)", (x.tags || []).join(", ")) +
      `<div class="two">${field("url", "URL proyek", x.url)}${field("image", "URL gambar", x.image)}</div>` +
      `<label><input type="checkbox" name="featured" ${x.featured ? "checked" : ""} style="width:auto"> Proyek unggulan</label>`,
    read: f => ({ title: f.title.value.trim(), description: f.description.value.trim(), tags: f.tags.value.split(",").map(s => s.trim()).filter(Boolean), url: f.url.value.trim(), image: f.image.value.trim(), featured: f.featured.checked }),
    row: x => [x.title, (x.tags || []).join(", ")], req: "title", blank: { tags: [] }
  },
  skills: {
    form: x => `<div class="two">${field("name", "Nama keahlian", x.name)}${field("level", "Level (0–100)", x.level ?? 70, "number")}</div>`,
    read: f => ({ name: f.name.value.trim(), level: Math.min(100, Math.max(0, +f.level.value || 0)) }),
    row: x => [x.name, x.level + "%"], req: "name", blank: {}
  },
  experience: {
    form: x => `<div class="two">${field("role", "Posisi", x.role)}${field("company", "Perusahaan", x.company)}</div>` + field("period", "Periode", x.period) + area("description", "Deskripsi", x.description),
    read: f => ({ role: f.role.value.trim(), company: f.company.value.trim(), period: f.period.value.trim(), description: f.description.value.trim() }),
    row: x => [x.role + " · " + x.company, x.period], req: "role", blank: {}
  }
};

function renderProfile() {
  const p = d.profile;
  $("profile").innerHTML = `<form class="box" id="pf">
    <div class="two">${field("name", "Nama", p.name)}${field("title", "Jabatan", p.title)}</div>
    ${area("bio", "Bio", p.bio)}
    <div class="two">${field("email", "Email", p.email)}${field("location", "Lokasi", p.location)}</div>
    <div class="two">${field("github", "URL GitHub", p.github)}${field("linkedin", "URL LinkedIn", p.linkedin)}</div>
    ${field("photo", "URL foto", p.photo)}
    <p><button class="btn">Simpan profil</button></p></form>`;
  $("pf").onsubmit = e => {
    e.preventDefault();
    for (const k of Object.keys(p)) p[k] = e.target[k].value.trim();
    persist();
  };
}

function renderList(key, editId = null) {
  const c = CFG[key], el = $(key);
  const item = editId === "new" ? { ...c.blank } : d[key].find(x => x.id === editId);
  el.innerHTML = `
    <p><button class="btn" data-a="new">+ Tambah</button></p>
    ${item ? `<form class="box" id="${key}F">${c.form(item)}<p><button class="btn">Simpan</button> <button type="button" class="btn alt" data-a="cancel">Batal</button></p></form>` : ""}
    ${d[key].map((x, i) => { const [a, b] = c.row(x); return `<div class="row"><div><b>${esc(a)}</b><small>${esc(b)}</small></div>
      <div class="acts"><button class="btn alt" data-a="up" data-i="${i}" title="Naik" aria-label="Naik">↑</button><button class="btn alt" data-a="down" data-i="${i}" title="Turun" aria-label="Turun">↓</button>
      <button class="btn alt" data-a="edit" data-id="${x.id}">Ubah</button><button class="btn del" data-a="del" data-id="${x.id}">Hapus</button></div></div>`; }).join("") || `<div class="empty">Belum ada data.</div>`}`;

  const form = $(key + "F");
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const v = c.read(form);
    if (!v[c.req]) return form.elements[c.req].focus();
    if (editId === "new") d[key].push({ id: Store.uid(), ...v });
    else Object.assign(item, v);
    persist(); renderList(key);
  };
  el.onclick = e => {
    const b = e.target.closest("[data-a]"); if (!b) return;
    const { a, id } = b.dataset, i = +b.dataset.i;
    if (a === "new") renderList(key, "new");
    else if (a === "cancel") renderList(key);
    else if (a === "edit") renderList(key, id);
    else if (a === "del") { if (confirm("Hapus item ini? Tidak bisa dibatalkan.")) { d[key] = d[key].filter(x => x.id !== id); persist("Dihapus"); renderList(key); } }
    else if (a === "up" || a === "down") {
      const j = a === "up" ? i - 1 : i + 1;
      if (j >= 0 && j < d[key].length) { [d[key][i], d[key][j]] = [d[key][j], d[key][i]]; persist(); renderList(key); }
    }
  };
}

$("tabs").onclick = e => {
  const b = e.target.closest("[data-p]"); if (!b) return;
  document.querySelectorAll("#tabs .chip").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".panel").forEach(x => x.classList.toggle("on", x.id === b.dataset.p));
};
$("exp").onclick = () => {
  $("out").hidden = false; $("json").value = Store.export(d); $("json").select();
};
$("cp").onclick = async () => { try { await navigator.clipboard.writeText($("json").value); persist("Disalin"); } catch { $("json").select(); } };
$("imp").onchange = async e => {
  try {
    const j = JSON.parse(await e.target.files[0].text());
    if (!j.profile || !Array.isArray(j.projects)) throw 0;
    d = { ...Store.load(), ...j }; persist("Diimpor"); init();
  } catch { alert("File JSON tidak valid."); }
  e.target.value = "";
};
$("rst").onclick = () => { if (confirm("Reset semua data ke contoh awal?")) { Store.reset(); d = Store.load(); init(); } };

function init() { renderProfile(); ["projects", "skills", "experience"].forEach(k => renderList(k)); }
init();
