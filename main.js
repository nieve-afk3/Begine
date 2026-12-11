const $ = (s, r = document) => r.querySelector(s);
const page = document.body.dataset.page;
const links = [["index.html","Início"],["loja.html","Loja"],["ranking.html","Ranking"],["regras.html","Regras"]];

const logo = `<img src="${BEGINE.logo}" width="34" height="34" alt="">`;

$("#site-header").innerHTML = `
<nav class="nav"><a class="brand" href="index.html">${logo}<span>BEGINE<b>SMP</b></span></a>
<button class="burger" aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button>
<div class="menu">${links.map(([h,t]) => `<a href="${h}" ${h.startsWith(page) ? 'class="on"' : ''}>${t}</a>`).join("")}
<a class="btn sm" href="${BEGINE.discord}" target="_blank" rel="noopener">Discord</a></div></nav>`;

$("#site-footer").innerHTML = `<div class="wrap foot"><span>© ${new Date().getFullYear()} BEGINE SMP. Não afiliado à Mojang ou à Microsoft.</span>
<span><a href="${BEGINE.discord}" target="_blank" rel="noopener">Discord</a> · <a href="regras.html">Regras</a></span></div><div class="toast" id="toast" role="status"></div>`;

document.querySelectorAll("[data-logo]").forEach(i=>i.src=BEGINE.logo);
if(BEGINE.heroImage){const h=$(".hero");if(h)h.style.setProperty("--hero-img",`url("${BEGINE.heroImage}")`)}
const burger = $(".burger"), menu = $(".menu");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

let tt;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); }
  catch { const a = document.createElement("textarea"); a.value = text; document.body.append(a); a.select(); document.execCommand("copy"); a.remove(); }
  toast(msg);
}

document.querySelectorAll("[data-copy-ip]").forEach(b => { b.onclick = () => copy(BEGINE.ip, "IP copiado: " + BEGINE.ip); });
document.querySelectorAll("[data-ip]").forEach(e => e.textContent = BEGINE.ip);
document.querySelectorAll("[data-discord]").forEach(a => { a.href = BEGINE.discord; a.target = "_blank"; a.rel = "noopener"; });

const price = p => p ? p : "Valor no Discord";
function buy(item) {
  copy(`Olá! Quero comprar: ${item}. Meu nick: `, "Pedido copiado. Cole no ticket do Discord.");
  setTimeout(() => window.open(BEGINE.discord, "_blank", "noopener"), 900);
}

if (page === "loja") {
  $("#vips").innerHTML = BEGINE.vips.map(v => `<article class="card vip ${v.featured ? "hot" : ""}">
    ${v.featured ? '<em class="tag">Mais pedido</em>' : ""}<h3>${v.name}</h3><p class="price">${price(v.price)}</p>
    <ul>${v.perks.map(p => `<li>${p}</li>`).join("")}</ul>
    <button class="btn" data-buy="VIP ${v.name}">Comprar no Discord</button></article>`).join("");
  $("#gems").innerHTML = BEGINE.gems.map(g => `<article class="card gem"><div class="gemico" aria-hidden="true"></div>
    <h3>${g.amount.toLocaleString("pt-BR")} Gems</h3><p class="price">${price(g.price)}</p>
    <button class="btn" data-buy="${g.amount} Gems">Comprar no Discord</button></article>`).join("");
  document.querySelectorAll("[data-buy]").forEach(b => b.onclick = () => buy(b.dataset.buy));
}

if (page === "ranking") {
  const box = $("#rank");
  const empty = m => box.innerHTML = `<div class="card empty"><h3>Ranking indisponível</h3><p>${m}</p></div>`;
  if (!BEGINE.rankingApi) empty("O ranking real ainda não foi conectado. Os dados aparecerão aqui quando o servidor publicar a API.");
  else fetch(BEGINE.rankingApi).then(r => r.ok ? r.json() : Promise.reject()).then(d => {
    if (!Array.isArray(d) || !d.length) return empty("A API não retornou jogadores.");
    box.innerHTML = `<ol class="rank">${d.slice(0, 50).map((p, i) => `<li><span class="pos">${i + 1}</span>
      <img alt="" loading="lazy" src="https://mc-heads.net/avatar/${encodeURIComponent(p.name)}/40"><b></b><span class="val">${Number(p.value).toLocaleString("pt-BR")}</span></li>`).join("")}</ol>`;
    box.querySelectorAll("li b").forEach((b, i) => b.textContent = d[i].name);
  }).catch(() => empty("Não foi possível carregar o ranking agora. Tente novamente mais tarde."));
}

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".rv").forEach(e => io.observe(e));
