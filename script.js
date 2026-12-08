/* ===== CONFIGURAÇÕES (edite aqui) ===== */
const CONFIG = {
  dataEvento: "2027-12-15T08:00:00-03:00", // início da colação oficial
  albumUrl: ""                              // cole o link do álbum compartilhado (Google Fotos ou Drive)
};

const MSG_WHATS = "Olá! Sou convidado(a) da formatura da Turma XII de Medicina da FACISB e gostaria de confirmar a tarifa de hospedagem para 15 a 18 de dezembro de 2027.";
const whats = n => "https://wa.me/" + n + "?text=" + encodeURIComponent(MSG_WHATS);
const FOTO = "https://formadoze.com/assets/"; // dica: baixe as fotos e troque por uma pasta local (ex.: "img/")

const HOTEIS = [
  {
    nome: "Golden Tower Express Braz Olaia",
    curto: "Golden Tower", km: "5,4", pos: [-21.2124, -47.8260],
    endereco: "Av. Braz Olaia Acosta, 1920, Jardim Califórnia, Ribeirão Preto/SP",
    foto: FOTO + "fachada.webp",
    selo: "10% de desconto",
    como: "Reserve pelo site do hotel e informe o cupom no campo “Cupom”. Vale para hospedagens de 15 a 18 de dezembro, com pagamento no check-in.",
    cupom: "MEDFACISB",
    link: "https://www.fenixhoteis.com.br/room/golden-tower-express-braz-olaia",
    botao: "Reservar no site do hotel"
  },
  {
    nome: "Hotel Nacional Inn Ribeirão Preto",
    curto: "Nacional Inn", km: "9,7", pos: [-21.1745, -47.8045],
    endereco: "Rua Duque de Caxias, 1313, Centro, Ribeirão Preto/SP",
    foto: FOTO + "nacional-inn-fachada.webp",
    selo: "5% de desconto",
    como: "Use o link abaixo, que já abre com o cupom preenchido, e altere a busca para as suas datas. Reservas até 14 de dezembro de 2027.",
    cupom: "FACISB",
    link: "https://nacionalinn.letsbook.com.br/reserva/link-publico?r=473d31b3ee894f7998d4ba7684ef45da&p=FACISB",
    botao: "Reservar com o cupom"
  },
  {
    nome: "TRYP by Wyndham Ribeirão Preto",
    curto: "TRYP", km: "4,9", pos: [-21.2124, -47.8226],
    endereco: "Av. Dr. José Cesário Monteiro da Silva Filho, 150, Jardim Nova Aliança, Ribeirão Preto/SP",
    foto: FOTO + "tryp-fachada.webp",
    selo: "30% de desconto",
    como: "Use o link abaixo para fazer a reserva com o desconto; o cupom já está identificado no link.",
    cupom: "FORMATURANATHALIAGABRIELE",
    link: "https://nacionalinn.letsbook.com.br/reserva/link-publico?r=a4b526d581e146cd9dcf014fae694a97&p=FORMATURANATHALIAGABRIELE",
    botao: "Reservar com o desconto"
  },
  {
    nome: "Hotel JP Ribeirão Preto Resort & Convenções",
    curto: "Hotel JP", km: "13,3", pos: [-21.2086, -47.7593],
    endereco: "Via Doutor Jeremias de Paula Martins, 101, Jardim Zinato, Ribeirão Preto/SP",
    foto: FOTO + "hotel-jp-fachada.webp",
    selo: "Desconto com cupom",
    como: "Informe o cupom na página de pagamento do site. Também vale pela central de vendas: no WhatsApp (16) 99792-9955, escolha “Falar com atendente” e informe o cupom. Confirme o percentual e a disponibilidade.",
    cupom: "12MEDFACISB",
    link: "https://www.nacionalinn.com.br/hoteis/hotel-jp-ribeirao-preto",
    botao: "Reservar no site do hotel"
  },
  {
    nome: "Mont Blanc Premium",
    curto: "Mont Blanc", km: "8,9", pos: [-21.2015, -47.7926],
    endereco: "Av. Maurílio Biagi, 1577, Ribeirânia, Ribeirão Preto/SP",
    foto: FOTO + "mont-blanc-fachada.webp",
    selo: "Tarifa da turma",
    como: "Sem cupom: fale com a central de reservas, (16) 2180-3390, e informe que é convidado da Turma XII de Medicina da FACISB. Confirme tarifa e disponibilidade.",
    link: whats("551621803390"),
    botao: "Chamar no WhatsApp"
  },
  {
    nome: "Araucária Plaza",
    curto: "Araucária", km: "7,6", pos: [-21.1898, -47.8033],
    endereco: "Rua João Penteado, 2103, Jardim América, Ribeirão Preto/SP",
    foto: FOTO + "araucaria-fachada.webp",
    selo: "Tarifa da turma",
    como: "Sem cupom: fale com a central de reservas, (16) 2180-3390, e informe que é convidado da Turma XII de Medicina da FACISB. Confirme tarifa e disponibilidade.",
    link: whats("551621803390"),
    botao: "Chamar no WhatsApp"
  }
];

/* ===== CÓDIGO ===== */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Cartões de hospedagem
$("#hoteis").innerHTML = HOTEIS.map(h => `
  <article class="hotel">
    <div class="ph">
      <img src="${esc(h.foto)}" alt="Fachada do ${esc(h.nome)}" loading="lazy">
      <span class="badge">${esc(h.selo)}</span>
    </div>
    <div class="hb">
      <h3>${esc(h.nome)}</h3>
      <p class="addr">${esc(h.endereco)}</p>
      <div class="how">
        <b>Como conseguir o desconto</b>${esc(h.como)}
        ${h.cupom ? `<div class="code"><span class="code-label">Cupom</span><code title="${esc(h.cupom)}">${esc(h.cupom)}</code><button type="button" class="btn ghost" data-copy="${esc(h.cupom)}">Copiar</button></div>` : ""}
      </div>
      ${h.link ? `<a class="btn" href="${esc(h.link)}" target="_blank" rel="noopener">${esc(h.botao)}</a>` : ""}
    </div>
  </article>`).join("");

// Se a foto não carregar, mostra só o fundo neutro
document.querySelectorAll(".ph img").forEach(i => i.addEventListener("error", () => i.remove()));

// Copiar cupom
document.addEventListener("click", e => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;

  const copiar = async () => {
    const texto = b.dataset.copy;

    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return;
    }

    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    campo.setSelectionRange(0, campo.value.length);

    if (!document.execCommand("copy")) {
      throw new Error("Não foi possível copiar");
    }
    campo.remove();
  };

  copiar()
    .then(() => {
      const textoOriginal = b.textContent;
      b.textContent = "Copiado";
      setTimeout(() => (b.textContent = textoOriginal), 1500);
    })
    .catch(() => {
      b.textContent = "Erro ao copiar";
      setTimeout(() => (b.textContent = "Copiar"), 1500);
    });
});

// Links de Waze e Google Maps
document.querySelectorAll("[data-q]").forEach(el => {
  const q = encodeURIComponent(el.dataset.q);
  el.innerHTML =
    `<a class="btn line" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Abrir no Google Maps</a>` +
    `<a href="https://waze.com/ul?q=${q}&navigate=yes" target="_blank" rel="noopener">Abrir no Waze</a>`;
});

// Contagem regressiva
const alvo = new Date(CONFIG.dataEvento).getTime();
const nums = document.querySelectorAll("#count b");
function tick() {
  const d = alvo - Date.now();
  if (d <= 0) {
    $("#count").textContent = "Chegou o grande dia!";
    clearInterval(timer);
    return;
  }
  [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60]
    .forEach((v, i) => {
      if (nums[i].textContent != v) {
        nums[i].textContent = v;
        nums[i].classList.remove("tick"); void nums[i].offsetWidth; nums[i].classList.add("tick");
      }
    });
}
const timer = setInterval(tick, 1000);
tick();

// Álbum de fotos
if (CONFIG.albumUrl) {
  $("#album").href = CONFIG.albumUrl;
} else {
  $("#album").setAttribute("aria-disabled", "true");
  $("#album-aviso").hidden = false;
}

// Destaque do menu conforme a seção visível
const links = [...document.querySelectorAll(".nav a")];
const io = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => {
      const on = a.hash === "#" + e.target.id;
      const jaEstava = a.classList.contains("on");
      a.classList.toggle("on", on);
      // rola só o menu (não a página) para mostrar o item ativo
      if (on && !jaEstava) a.parentElement.scrollTo({ left: a.offsetLeft - a.parentElement.offsetLeft - 16, behavior: "smooth" });
    });
  }),
  { rootMargin: "-40% 0px -55% 0px" }
);
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));

/* ===== MAPA ===== 
   As coordenadas são aproximadas. Para ajustar um ponto: no Google Maps, clique com o botão
   direito sobre o local, copie as coordenadas e cole em "pos" (hotéis acima, ou abaixo). */
const TAIWAN = { nome: "Taiwan Centro de Eventos", endereco: "Av. Dr. Francisco Gugliano, 2710, Royal Park, Ribeirão Preto/SP", pos: [-21.2477, -47.8257] };
const IGREJA = { nome: "Catedral Metropolitana de São Sebastião", pos: [-21.1768, -47.8098] };

const gmaps = (o, d) =>
  "https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=" + encodeURIComponent(o) + "&destination=" + encodeURIComponent(d);

$("#dist-lista").innerHTML = HOTEIS.map((h, i) => `
  <li>
    <b>${esc(h.nome)}</b><span>${esc(h.km)} km</span>
    <p class="links">
      <a href="#mapa" data-pin="${i}">Destacar no mapa</a>
      <a href="${gmaps(h.nome + ", " + h.endereco, TAIWAN.nome + ", " + TAIWAN.endereco)}" target="_blank" rel="noopener">Google Maps</a>
    </p>
  </li>`).join("");

function iniciarMapa() {
  if (!window.L) {
    $("#mapa").textContent = "Não foi possível carregar o mapa. Use os links do Google Maps.";
    return;
  }
  const mapa = L.map("mapa", { scrollWheelZoom: false, dragging: !L.Browser.mobile });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mapa);

  const marcadores = {};
  const ponto = (id, nome, pos, cor, fixo) => {
    marcadores[id] = L.marker(pos, {
      icon: L.divIcon({ className: "", html: `<div class="pin ${cor}"></div>`, iconSize: [18, 18], iconAnchor: [9, 9] }),
      title: nome
    }).addTo(mapa).bindTooltip(nome, { permanent: !!fixo, direction: "top", offset: [0, -8] });
  };
  ponto("taiwan", "Taiwan · Formatura", TAIWAN.pos, "wine", true);
  ponto("igreja", "Catedral · Missa", IGREJA.pos, "green", true);
  HOTEIS.forEach((h, i) => ponto(i, h.curto, h.pos, "blue"));
  mapa.fitBounds([TAIWAN.pos, IGREJA.pos, ...HOTEIS.map(h => h.pos)], { padding: [32, 32] });

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-pin]");
    if (!b) return;
    e.preventDefault();
    const m = marcadores[b.dataset.pin];
    $("#mapa").scrollIntoView({ behavior: "smooth", block: "center" });
    mapa.flyTo(m.getLatLng(), 15);
    m.openTooltip();
  });
}
iniciarMapa();

/* ===== ANIMAÇÕES AO ROLAR ===== */
const revelar = new IntersectionObserver((es, o) => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".sec-head,.convite,.day,.event,.hotel,.tip,.sub-h,.mapbox>.legend,.mapbox>.dist,.tile,.actions,.note,.foot>.wrap>*").forEach(el => {
  el.classList.add("rv");
  if (el.matches(".hotel,.tip,.tile")) el.style.transitionDelay = ([...el.parentNode.children].indexOf(el) % 3) * 90 + "ms";
  revelar.observe(el);
});

/* ===== ABERTURA: a foto se aproxima suavemente ao rolar ===== */
const heroEl = $(".hero");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let esperando = false;
  addEventListener("scroll", () => {
    if (esperando) return;
    esperando = true;
    requestAnimationFrame(() => {
      heroEl.style.setProperty("--p", Math.min(scrollY / innerHeight, 1).toFixed(3));
      esperando = false;
    });
  }, { passive: true });
}

/* ===== MENU MOBILE E CABEÇALHO ===== */
const topo = $(".top"), burger = $(".burger");
const menu = abrir => { topo.classList.toggle("open", abrir); burger.setAttribute("aria-expanded", abrir); };
burger.addEventListener("click", () => menu(!topo.classList.contains("open")));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => menu(false)));
addEventListener("scroll", () => topo.classList.toggle("scrolled", scrollY > 24), { passive: true });

/* ===== GALERIA E LIGHTBOX =====
   Para adicionar fotos: salve em uma pasta (ex.: fotos/) e liste aqui. */
const FOTOS = [
  // { src: "fotos/foto-01.jpg", alt: "Descrição da foto" },
];
const gal = $("#galeria");
gal.innerHTML = Array.from({ length: Math.max(6, FOTOS.length) }, (_, i) => {
  const f = FOTOS[i], t = "t" + (i % 6);
  return f
    ? `<button type="button" class="tile ${t}" data-i="${i}" aria-label="Ampliar foto ${i + 1}"><img src="${esc(f.src)}" alt="${esc(f.alt || "Foto da formatura")}" loading="lazy"></button>`
    : `<div class="tile ${t} vazio" aria-hidden="true"><span>N</span></div>`;
}).join("");

const lb = $("#lb"), lbImg = $("#lb img"), lbCap = $("#lb figcaption");
let atual = 0, origem = null;
const mostrar = i => {
  atual = (i + FOTOS.length) % FOTOS.length;
  lbImg.src = FOTOS[atual].src;
  lbImg.alt = FOTOS[atual].alt || "Foto da formatura";
  lbCap.textContent = (atual + 1) + " / " + FOTOS.length;
};
const fechar = () => { lb.hidden = true; document.body.style.overflow = ""; if (origem) origem.focus(); };
gal.addEventListener("click", e => {
  const t = e.target.closest("[data-i]");
  if (!t) return;
  origem = t; mostrar(+t.dataset.i);
  const varias = FOTOS.length > 1;
  $(".lb-p").hidden = $(".lb-n").hidden = !varias;
  lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-x").focus();
});
$(".lb-x").onclick = fechar;
$(".lb-p").onclick = () => mostrar(atual - 1);
$(".lb-n").onclick = () => mostrar(atual + 1);
lb.addEventListener("click", e => { if (e.target === lb) fechar(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") menu(false);
  if (lb.hidden) return;
  if (e.key === "Escape") fechar();
  if (e.key === "ArrowLeft") mostrar(atual - 1);
  if (e.key === "ArrowRight") mostrar(atual + 1);
});
let x0 = 0;
lb.addEventListener("touchstart", e => (x0 = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 50 && FOTOS.length > 1) mostrar(atual + (dx < 0 ? 1 : -1));
});
