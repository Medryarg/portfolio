const d = Store.load();
const $ = id => document.getElementById(id);
const p = d.profile;
document.title = `${p.name} — Portofolio`;
$("navName").textContent = p.name;
$("foot").textContent = `© ${new Date().getFullYear()} ${p.name}`;

$("hero").innerHTML = `
  ${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" alt="Foto ${esc(p.name)}">` : ""}
  <div><h1>${esc(p.name)}</h1><div class="t">${esc(p.title)}</div><p>${esc(p.bio)}</p></div>`;

let active = "Semua";
function renderProjects() {
  const tags = ["Semua", ...new Set(d.projects.flatMap(x => x.tags))];
  $("filters").innerHTML = tags.map(t => `<button class="chip ${t === active ? "on" : ""}" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  const list = d.projects
    .filter(x => active === "Semua" || x.tags.includes(active))
    .sort((a, b) => b.featured - a.featured);
  $("projectGrid").innerHTML = list.length ? list.map(x => `
    <div class="card">${safeUrl(x.image) ? `<img class="img" src="${esc(safeUrl(x.image))}" alt="" loading="lazy">` : `<div class="img"></div>`}
      <div class="body"><h3>${esc(x.title)}${x.featured ? '<span class="star">★ Unggulan</span>' : ""}</h3>
      <p>${esc(x.description)}</p>${x.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}
      ${safeUrl(x.url) ? `<div><a href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener">Lihat proyek →</a></div>` : ""}</div></div>`).join("")
    : `<div class="empty">Belum ada proyek.</div>`;
}
$("filters").addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) { active = b.dataset.t; renderProjects(); } });
renderProjects();

$("skillList").innerHTML = d.skills.map(s => `<div class="skill"><div><span>${esc(s.name)}</span><span>${+s.level}%</span></div><div class="bar"><i style="width:${Math.min(100, Math.max(0, +s.level))}%"></i></div></div>`).join("") || `<div class="empty">Belum ada keahlian.</div>`;
$("expList").innerHTML = d.experience.map(e => `<article><b>${esc(e.role)}</b> · ${esc(e.company)}<br><small>${esc(e.period)}</small><p>${esc(e.description)}</p></article>`).join("") || `<div class="empty">Belum ada pengalaman.</div>`;

const links = [
  p.email && `<a href="mailto:${esc(p.email)}">${esc(p.email)}</a>`,
  safeUrl(p.github) && `<a href="${esc(safeUrl(p.github))}" target="_blank" rel="noopener">GitHub</a>`,
  safeUrl(p.linkedin) && `<a href="${esc(safeUrl(p.linkedin))}" target="_blank" rel="noopener">LinkedIn</a>`,
  p.location && esc(p.location)
].filter(Boolean);
$("contactBox").innerHTML = links.join(" &nbsp;·&nbsp; ");
