// ===== Ajustes =====
const WHATSAPP = "584144008417"; // tu número con código de país, sin + ni espacios (ej. "584121234567")
const MENSAJE_WA = "Hola Richard, vi tu portafolio y me gustaría hablar de un proyecto.";
const RECORTE = 0.3; // segundos que se quitan al final del video

// ===== Datos =====
// tipo: "web" (marco de navegador) o "tel" (marco de celular). Sin imagen se muestra un espacio vacío.
// privado: true -> en vez de abrir un enlace, la tarjeta muestra un aviso de "uso privado, requiere permiso".
// video: mp4 de 5 a 8 s con el scroll de la web; se reproduce al pasar el mouse. Si no existe el archivo, se usa la imagen.
//        Para generarlos: node grabar-scroll.js
// Rol y tecnologías que se muestran en cada tarjeta (ajústalos si algún proyecto usó otra cosa; también puedes poner rol/tech dentro de un proyecto)
const WEB = { rol: "Diseño + desarrollo", tech: ["HTML", "CSS", "JavaScript"] };
const APP = { rol: "Diseño + desarrollo", tech: ["PWA", "JavaScript", "Firebase"] };

const proyectos = {
  past: { tipo: "web", ...WEB, titulo: "My Past Art", texto: "Rediseño para un restaurante en Madrid que une arte y gastronomía: portada con ambiente, sección para armar tu propia pasta y reserva de mesa.", imagen: "past.png", url: "https://my-past-my-art.vercel.app/", video: "past.mp4" },
  ktsu: { tipo: "web", ...WEB, titulo: "KTSU", texto: "Rediseño para un restaurante de cocina Nikkei (fusión peruano-japonesa) en Venezuela, con secciones de concepto, chef, galería y ubicación.", imagen: "ktsu.png", url: "https://ktsu.vercel.app/", video: "ktsu.mp4" },
  pig: { tipo: "web", ...WEB, titulo: "The Purple Pig", texto: "Rediseño para un restaurante con sedes en Chicago y Oak Brook: entrada dividida por sede, reservas, cenas privadas y tarjetas de regalo.", imagen: "pig.png", url: "https://the-purple-pig.vercel.app/", video: "pig.mp4" },
  sinapis: { tipo: "web", ...WEB, titulo: "Sinapis", texto: "Landing page para una marca de identidad y marketing digital, con portafolio, paquetes y contacto directo.", imagen: "SINAPIS.png", url: "https://mrrick17.github.io/sinapis-creativo/", video: "sinapis.mp4" },
  nexventas: { tipo: "tel", ...APP, titulo: "NexVentas", texto: "App PWA de gestión y ventas para pequeños negocios: panel general con ingresos y ganancia, y registro rápido de ventas.", imagen: "nexventas.png", video: "nexventas.mp4", url: "https://nexventas.vercel.app/" },
  core: { tipo: "tel", ...APP, titulo: "CORE Fitness", texto: "Plataforma de gimnasio con instructor de IA. App instalable con acceso para miembros.", imagen: "core.png", video: "core.mp4", url: "", privado: true },
  vextor: { tipo: "tel", ...APP, titulo: "Vextor", texto: "Diario de trading con calendario, dashboard y mentor de IA: meta mensual, P&L neto, win rate y profit factor.", imagen: "vextor.png", video: "vextor.mp4", url: "", privado: true }
};

// Cada puerta es una sala: cambia textos y qué proyectos muestra
const salas = [
  { id: "web", titulo: "Mejoras web", ver: "Rediseños de sitios web", color: "#141414", tema: "negro", num: "01",
    frase: "Tomo tu web actual y la convierto en una más rápida, clara y atractiva.",
    puntos: ["Rediseño visual", "Mejor rendimiento", "Adaptada a celular"], proyectos: ["past", "ktsu", "pig"] },
  { id: "pwa", titulo: "Apps web PWA", ver: "Aplicaciones instalables", color: "#6a6a6f", tema: "grafito", num: "02",
    frase: "Aplicaciones que se instalan como una app y se usan desde el celular.",
    puntos: ["Instalables", "Panel de gestión", "Datos en la nube"], proyectos: ["nexventas", "core", "vextor"] },
  { id: "marca", titulo: "Landing y marca", ver: "Landing pages y marcas", color: "#141414", tema: "tinta", num: "03",
    frase: "Una página clara que presenta tu marca y lleva a la acción.",
    puntos: ["Diseño a medida", "Mobile first", "Publicación en línea"], proyectos: ["sinapis"] }
];

const planes = [
  { nombre: "Landing", desde: true, precio: "$80", desc: "Una página para presentar tu marca o servicio.", puntos: ["Diseño a medida", "Responsive", "Publicación en línea"] },
  { nombre: "Mejora web", desde: true, precio: "$275", desc: "Rediseño de tu sitio actual.", puntos: ["Nuevo diseño visual", "Más velocidad", "Adaptado a celular"] },
  { nombre: "App PWA", desde: true, precio: "$400", desc: "Aplicación instalable para tu negocio.", puntos: ["Se instala en el celular", "Panel de gestión", "Base de datos en la nube"], destacado: true },
  { nombre: "Formateo e instalación", precio: "A convenir", desc: "Tu equipo como nuevo, listo para usar.", puntos: ["Windows o Linux", "Todos los drivers y controladores", "Programas y actualizaciones"] },
  { nombre: "A medida", precio: "A convenir", desc: "¿Algo distinto? Lo conversamos.", puntos: ["Alcance a tu medida", "Reunión inicial", "Presupuesto claro"] }
];
// Datos que suben al entrar en pantalla. Salen de tus propios proyectos, así que siempre son verdad.
// Cuando tengas cifras reales (años, clientes, tiempo de entrega...) agrégalas así:
//   { valor: 2, sufijo: "+", etiqueta: "Años creando webs" }
const cuenta = (id) => salas.find((s) => s.id === id).proyectos.length;
const datos = [
  { valor: Object.keys(proyectos).length, etiqueta: "Proyectos" },
  { valor: Object.values(proyectos).filter((p) => p.url).length, etiqueta: "En línea" },
  { valor: cuenta("pwa"), etiqueta: "Apps PWA" },
  { valor: document.querySelectorAll(".cinta-grupo:first-child span").length, etiqueta: "Habilidades" } // salen de la cinta de arriba
];

const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector(".hero");
const finos = matchMedia("(hover:hover) and (pointer:fine)").matches; // mouse de verdad
const sinHover = matchMedia("(hover:none)").matches; // pantallas táctiles

// ===== Modo claro / oscuro =====
const html = document.documentElement;
const botonTema = document.getElementById("tema");
const esOscuro = () => html.dataset.tema === "oscuro";
let tTema;
botonTema.setAttribute("aria-pressed", esOscuro());
botonTema.addEventListener("click", () => {
  html.classList.add("cambiando-tema");
  clearTimeout(tTema);
  tTema = setTimeout(() => html.classList.remove("cambiando-tema"), 700);
  if (esOscuro()) delete html.dataset.tema; else html.dataset.tema = "oscuro";
  botonTema.setAttribute("aria-pressed", esOscuro());
  try { localStorage.setItem("tema", esOscuro() ? "oscuro" : "claro"); } catch (e) {}
});

// ===== Puertas y salas =====
const contenedorPuertas = document.getElementById("puertas");
const sala = document.getElementById("sala");
let puertaAbierta = null, ocupada = false;

contenedorPuertas.innerHTML = salas.map((s) => `
  <button class="puerta" data-id="${s.id}" style="--c:${s.color}" aria-label="Entrar a ${s.titulo}">
    <span class="marco"><i class="hueco"></i><span class="arco"><em class="placa">${s.num}</em><b class="pomo"></b><span class="toca"><i></i>Toca para ver</span></span></span>
    <span class="nombre-puerta">${s.titulo}</span>
    <span class="que-ver">${s.ver}</span>
  </button>`).join("");

const recorte = (boton) => {
  const r = boton.querySelector(".marco").getBoundingClientRect();
  return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 999px 999px 8px 8px)`;
};

function mockup(p) {
  const imagen = p.imagen ? `<img src="${p.imagen}" alt="Captura de ${p.titulo}" loading="lazy">` : `<span class="vacio">Captura pendiente</span>`;
  // Con video: la captura queda como póster y el video corre al pasar el mouse
  const pantalla = p.video ? `<video src="${p.video}" ${p.imagen ? `poster="${p.imagen}"` : ""} muted loop playsinline preload="metadata" aria-label="Vista previa de ${p.titulo}"></video>` : imagen;
  if (p.tipo === "tel") return `<div class="mock-tel">${pantalla}</div>`;
  const dominio = p.url ? new URL(p.url).host : "";
  return `<div class="mock-web"><div class="mock-barra"><i></i><i></i><i></i><span>${dominio}</span></div>${pantalla}</div>`;
}

function tarjeta(p, clave) {
  const etiqueta = p.url ? "<span>Ver en vivo</span>" : p.privado ? "<span class='pronto'>Acceso privado</span>" : "<span class='pronto'>Próximamente</span>";
  const meta = p.rol || p.tech ? `<ul class="sala-meta">${p.rol ? `<li class="rol">${p.rol}</li>` : ""}${(p.tech || []).map((t) => `<li>${t}</li>`).join("")}</ul>` : "";
  const cuerpo = `${mockup(p)}<div class="sala-info"><h4>${p.titulo}</h4><p>${p.texto}</p>${meta}${etiqueta}</div>`;
  return p.url ? `<a class="sala-tarjeta" data-cursor="Ver" href="${p.url}" target="_blank" rel="noopener">${cuerpo}</a>` : (p.privado ? `<div class="sala-tarjeta" data-cursor="Ver" data-privado="${clave}" role="button" tabindex="0">${cuerpo}</div>` : `<div class="sala-tarjeta" data-cursor="Pronto">${cuerpo}</div>`);
}

function abrirSala(id, boton) {
  if (ocupada) return;
  ocupada = true;
  const s = salas.find((x) => x.id === id);
  puertaAbierta = boton;
  const inicio = recorte(boton); // se mide antes de que la puerta gire
  boton.classList.add("abriendo"); // la puerta se abre hacia adentro
  sala.className = `sala tema-${s.tema}`;
  sala.innerHTML = `
    <div class="sala-contenido">
      <button class="sala-volver" type="button">← Volver</button>
      <h2 id="sala-titulo">${s.titulo}</h2>
      <p class="sala-frase">${s.frase}</p>
      <ul class="sala-puntos">${s.puntos.map((t) => `<li>${t}</li>`).join("")}</ul>
      <h3 class="sub">Proyectos</h3>
      <div class="sala-tarjetas">${s.proyectos.map((k, i) => tarjeta(proyectos[k], k).replace("class=\"sala-tarjeta\"", `class="sala-tarjeta" style="--i:${i}"`)).join("")}</div>
      <a class="sala-cta" href="#contacto"><span>Quiero algo así</span></a>
    </div>`;
  if (!reducido) dividir(sala.querySelector("h2"), true); // el título entra letra por letra
  setTimeout(() => {
    sala.hidden = false;
    sala.style.clipPath = inicio;
    document.body.style.overflow = "hidden";
    sala.offsetWidth; // fuerza el inicio de la animación
    sala.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
    sala.classList.add("abierta");
    sala.scrollTop = 0;
    vigilarVideos();
    setTimeout(() => { sala.querySelector(".sala-volver").focus(); ocupada = false; }, reducido ? 0 : 700);
  }, reducido ? 0 : 650);
}

function cerrarSala(irAContacto) {
  if (sala.hidden || ocupada) return;
  ocupada = true;
  sala.classList.remove("abierta");
  pararVideos();
  sala.style.clipPath = recorte(puertaAbierta);
  setTimeout(() => {
    sala.hidden = true;
    document.body.style.overflow = "";
    puertaAbierta.classList.remove("abriendo"); // la puerta se cierra
    if (irAContacto) document.getElementById("contacto").scrollIntoView();
    else puertaAbierta.focus({ preventScroll: true });
    ocupada = false;
  }, reducido ? 0 : 900);
}

contenedorPuertas.addEventListener("click", (e) => {
  const boton = e.target.closest(".puerta");
  if (boton) abrirSala(boton.dataset.id, boton);
});
sala.addEventListener("click", (e) => {
  const privado = e.target.closest("[data-privado]");
  if (privado) abrirModal(privado.dataset.privado, privado);
  if (e.target.closest(".sala-volver")) cerrarSala(false);
  if (e.target.closest(".sala-cta")) { e.preventDefault(); cerrarSala(true); }
});
addEventListener("keydown", (e) => { if (e.key === "Escape" && !cerrarModal()) cerrarSala(false); });

// ===== WhatsApp =====
const wa = document.getElementById("wa");
if (WHATSAPP) {
  wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAJE_WA)}`;
  wa.hidden = false;
}

// ===== Pantalla de carga =====
const avatar = hero.querySelector(".avatar");
const video = document.getElementById("avatar");
const contador = hero.querySelector(".contador");
const finVideo = () => Math.max(video.duration - RECORTE, 0.1);
const terminar = (conIntro) => {
  if (conIntro) try { localStorage.setItem("intro", Date.now()); } catch (e) {}
  // En modo oscuro la carga se ve en claro; el cambio a oscuro ocurre cuando el video se desvanece
  if (conIntro && esOscuro()) {
    document.body.classList.add("claro-intro");
    setTimeout(() => document.body.classList.remove("claro-intro"), 1000);
  }
  document.body.classList.remove("cargando");
};

// La intro completa se ve la primera vez (y una vez por semana). Para verla de nuevo: añade ?intro a la dirección
const introVista = (() => { try { return Date.now() - Number(localStorage.getItem("intro")) < 6048e5; } catch (e) { return false; } })();
const pideIntro = /[?&]intro\b/.test(location.search);
if (pideIntro) history.replaceState(null, "", location.pathname); // limpia la dirección para que al recargar no se repita
if (location.hash || reducido || (introVista && !pideIntro)) {
  document.body.classList.add("intro-saltada");
  video.removeAttribute("src"); video.load(); // no descarga el video si no se va a usar
  terminar();
} else {
  scrollTo(0, 0);
  const pagina = new Promise((r) => document.readyState === "complete" ? r() : addEventListener("load", r));
  let paginaLista = false;
  pagina.then(() => paginaLista = true);

  // Espera a que el video esté listo (máximo 4 s) antes de empezar a contar
  const videoListo = new Promise((r) => {
    if (video.readyState >= 3) return r(true);
    video.addEventListener("canplay", () => r(true), { once: true });
    video.addEventListener("playing", () => r(true), { once: true });
    video.addEventListener("error", () => r(false), { once: true });
    // En celular el video no se descarga hasta que se intenta reproducir (aunque tenga preload)
    video.play().catch(() => {});
    setTimeout(() => r(video.readyState >= 2), 3000);
  });

  let saltado = false; // el botón "Saltar intro" acelera el contador
  document.getElementById("saltar").addEventListener("click", () => { saltado = true; });

  videoListo.then((hayVideo) => {
    if (hayVideo) {
      avatar.classList.add("con-video");
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    const duracion = hayVideo ? finVideo() * 1000 : 3000;
    let valor = 0, anterior;
    const paso = (ahora) => {
      const delta = Math.min(ahora - (anterior ?? ahora), 100);
      anterior = ahora;
      valor = Math.min(valor + delta / duracion * 100 * (saltado ? 6 : 1), paginaLista ? 100 : 99);
      contador.textContent = Math.floor(valor);
      document.body.style.setProperty("--p", valor + "%");
      if (valor < 100) return requestAnimationFrame(paso);
      if (hayVideo) { video.pause(); video.currentTime = finVideo(); }
      setTimeout(() => terminar(true), 250);
    };
    requestAnimationFrame(paso);
  });
}

// ===== Fotos finales que siguen al mouse =====
const fotos = document.createElement("div");
fotos.className = "fotos";
const miradas = {};
const cargas = ["izq", "centro", "der"].map((lado) => {
  const img = miradas[lado] = new Image();
  img.alt = "";
  img.src = `avatar-${lado}.webp`;
  fotos.append(img);
  return img.decode();
});
hero.querySelector("h1").before(fotos);

let actual;
function mirar(lado) {
  if (lado === actual) return;
  if (actual && !reducido) fotos.animate([{ filter: "blur(0)" }, { filter: "blur(4px)" }, { filter: "blur(0)" }], { duration: 300 });
  const primera = !actual;
  actual = lado;
  const cambiar = () => {
    fotos.style.translate = { izq: "-10px", centro: "0px", der: "10px" }[actual];
    for (const clave in miradas) miradas[clave].classList.toggle("visible", clave === actual);
  };
  if (primera) cambiar(); else setTimeout(cambiar, 150);
}
mirar("centro");
Promise.all(cargas).then(() => hero.classList.add("con-fotos")).catch(() => fotos.remove());

hero.addEventListener("pointermove", (e) => {
  const x = e.clientX / innerWidth;
  if (x < 0.36) mirar("izq");
  else if (x > 0.64) mirar("der");
  else if (x > 0.43 && x < 0.57) mirar("centro");
});
hero.addEventListener("pointerleave", () => mirar("centro"));

// ===== El nombre viaja de la carga al hero =====
const titulo = hero.querySelector("h1");
titulo.innerHTML = '<span class="nombre">Richard</span><br><span class="inicial">V.</span>';

function ubicarNombre() {
  if (!document.body.classList.contains("cargando")) return;
  const ancho = titulo.querySelector(".nombre").offsetWidth;
  const letra = parseFloat(getComputedStyle(titulo).fontSize);
  const s = Math.min(innerWidth * 0.18, innerHeight * 0.15) / letra;
  titulo.style.setProperty("--s", s);
  titulo.style.setProperty("--dx", (hero.clientWidth - ancho * s) / 2 - titulo.offsetLeft + "px");
  titulo.style.setProperty("--dy", hero.clientHeight * 0.03 - titulo.offsetTop + "px");
}
ubicarNombre();
document.fonts.ready.then(ubicarNombre);
addEventListener("resize", ubicarNombre);


// ===== Isla de navegación =====
const isla = document.querySelector(".nav");
const progreso = document.getElementById("progreso");
const marcarScroll = () => {
  isla.classList.toggle("scrolled", scrollY > 40);
  const max = html.scrollHeight - innerHeight;
  progreso.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`; // barra de progreso
};
addEventListener("scroll", marcarScroll, { passive: true });
addEventListener("resize", marcarScroll);
marcarScroll();

// ===== Planes colgados de una línea =====
const hilo = document.getElementById("hilo");
const svg = document.getElementById("hilo-svg");
const trazo = document.getElementById("trazo");
const brazos = document.getElementById("brazos"), punto = document.getElementById("punto");
const NS = "http://www.w3.org/2000/svg";

const enlacePlan = (n) => WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola Richard, me interesa el plan ${n}.`)}`
  : `mailto:richardjose.vt@gmail.com?subject=${encodeURIComponent(`Plan ${n}`)}`;

hilo.insertAdjacentHTML("beforeend", planes.map((p, i) => `
  <article class="plan${p.destacado ? " destacado" : ""}">
    <span class="plan-num">0${i + 1}</span>
    <h3>${p.nombre}</h3>
    <p class="plan-desc">${p.desc}</p>
    <p class="plan-precio">${p.desde ? "<small>Desde</small> " : ""}${p.precio}</p>
    <ul>${p.puntos.map((t) => `<li>${t}</li>`).join("")}</ul>
    <a class="plan-cta" href="${enlacePlan(p.nombre)}" ${WHATSAPP ? 'target="_blank" rel="noopener"' : ""}>Cotizar este plan</a>
  </article>`).join(""));
const tarjetasPlan = [...hilo.querySelectorAll(".plan")];

let largo = 0, alto = 0, anclas = [];

function armarHilo() {
  const ancho = hilo.clientWidth; alto = hilo.clientHeight;
  const movil = matchMedia("(max-width:700px)").matches;
  const cx = movil ? 20 : ancho / 2, amp = movil ? 8 : Math.min(34, ancho * 0.035);
  svg.setAttribute("viewBox", `0 0 ${ancho} ${alto}`);
  const pts = [{ x: cx, y: 0 }]; anclas = []; brazos.innerHTML = "";
  tarjetasPlan.forEach((c, i) => {
    const izq = !movil && i % 2 === 0, y = c.offsetTop + 44;
    c.classList.toggle("izq", izq); c.classList.toggle("der", !izq);
    const qx = cx + (movil ? (i % 2 ? 1 : -1) * amp : (izq ? -amp : amp));
    const ax = izq ? c.offsetLeft + c.offsetWidth : c.offsetLeft;
    c.style.setProperty("--ox", (izq ? c.offsetWidth : 0) + "px");
    c.style.setProperty("--oy", "44px");
    c.style.setProperty("--r0", (izq ? 8 : -8) + "deg");
    pts.push({ x: qx, y });
    const brazo = document.createElementNS(NS, "path");
    brazo.setAttribute("d", `M${qx} ${y}L${ax} ${y}`); brazo.setAttribute("class", "brazo");
    const lb = Math.abs(ax - qx); brazo.style.strokeDasharray = lb; brazo.style.setProperty("--lb", lb);
    const anillo = document.createElementNS(NS, "circle");
    anillo.setAttribute("cx", ax); anillo.setAttribute("cy", y); anillo.setAttribute("r", 6); anillo.setAttribute("class", "anillo");
    brazos.append(brazo, anillo);
    anclas.push({ y, brazo, anillo, carta: c });
  });
  pts.push({ x: cx, y: alto });
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) { // curvas en S entre un punto y el siguiente
    const a = pts[i - 1], b = pts[i], m = (a.y + b.y) / 2;
    d += `C${a.x} ${m} ${b.x} ${m} ${b.x} ${b.y}`;
  }
  trazo.setAttribute("d", d);
  largo = trazo.getTotalLength();
  trazo.style.strokeDasharray = largo;
  punto.setAttribute("cx", cx); punto.setAttribute("cy", 0);
  actualizarHilo();
}

const largoHastaY = (y) => { // busca cuánto de la línea llega hasta esa altura
  let lo = 0, hi = largo;
  for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; trazo.getPointAtLength(m).y < y ? lo = m : hi = m; }
  return hi;
};

function actualizarHilo() {
  const arriba = hilo.getBoundingClientRect().top;
  const alcance = reducido ? alto : innerHeight * 0.65 - arriba;
  trazo.style.strokeDashoffset = largo - (alcance > 0 ? largoHastaY(Math.min(alcance, alto)) : 0);
  punto.classList.toggle("on", alcance > -40);
  anclas.forEach((a) => {
    const llego = alcance >= a.y;
    a.brazo.classList.toggle("on", llego); a.anillo.classList.toggle("on", llego);
    if (llego) a.carta.classList.add("colgada");
  });
}

armarHilo();
addEventListener("scroll", actualizarHilo, { passive: true });
let tRedim; addEventListener("resize", () => { clearTimeout(tRedim); tRedim = setTimeout(armarHilo, 150); });
document.fonts.ready.then(armarHilo);
addEventListener("load", armarHilo);

// ===== Cursor personalizado =====
if (finos) {
  const cur = document.createElement("div");
  cur.className = "cursor";
  cur.setAttribute("aria-hidden", "true");
  cur.innerHTML = "<span></span>";
  document.body.append(cur);
  const texto = cur.firstChild;
  html.classList.add("con-cursor");
  let cx = 0, cy = 0, tx = 0, ty = 0, visto = false, raf = 0;
  const seguir = () => {
    const k = reducido ? 1 : .22;
    cx += (tx - cx) * k; cy += (ty - cy) * k;
    cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
    raf = Math.abs(tx - cx) > .1 || Math.abs(ty - cy) > .1 ? requestAnimationFrame(seguir) : 0;
  };
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    if (!visto) { visto = true; cx = tx; cy = ty; cur.classList.add("on"); }
    if (!raf) raf = requestAnimationFrame(seguir);
  }, { passive: true });
  html.addEventListener("mouseleave", () => cur.classList.remove("on"));
  html.addEventListener("mouseenter", () => visto && cur.classList.add("on"));
  addEventListener("pointerdown", () => cur.classList.add("presion"));
  addEventListener("pointerup", () => cur.classList.remove("presion"));
  document.addEventListener("pointerover", (e) => {
    const t = e.target.closest ? e.target : e.target.parentElement;
    const etiqueta = t?.closest("[data-cursor]")?.dataset.cursor || "";
    cur.classList.toggle("sobre", !!t?.closest("[data-cursor], a, button, .plan, .puerta"));
    cur.classList.toggle("ver", !!etiqueta);
    if (etiqueta) texto.textContent = etiqueta;
  });
}

// ===== Botones magnéticos =====
if (finos && !reducido) {
  const MAGNETICOS = ".boton, .plan-cta, .sala-cta, .correo, .cv, .sala-volver, .wa";
  const estados = new WeakMap();
  let mx = -9999, my = -9999, anim = 0;
  const mover = () => {
    let sigue = false;
    document.querySelectorAll(MAGNETICOS).forEach((el) => {
      const s = estados.get(el) || estados.set(el, { x: 0, y: 0 }).get(el);
      const r = el.getBoundingClientRect();
      let objX = 0, objY = 0;
      if (r.width) {
        // centro sin el desplazamiento actual, para que no se retroalimente
        const dx = mx - (r.left + r.width / 2 - s.x), dy = my - (r.top + r.height / 2 - s.y);
        if (Math.hypot(dx, dy) < Math.max(r.width, r.height) / 2 + 60) {
          const lim = el.closest(".nav") ? 5 : 14;
          objX = Math.max(-lim, Math.min(lim, dx * .3));
          objY = Math.max(-lim, Math.min(lim, dy * .3));
        }
      }
      s.x += (objX - s.x) * .18; s.y += (objY - s.y) * .18;
      if (Math.abs(objX - s.x) > .05 || Math.abs(objY - s.y) > .05) sigue = true;
      el.style.translate = Math.abs(s.x) < .01 && Math.abs(s.y) < .01 ? "" : `${s.x.toFixed(2)}px ${s.y.toFixed(2)}px`;
    });
    anim = sigue ? requestAnimationFrame(mover) : 0;
  };
  const despertar = () => { if (!anim) anim = requestAnimationFrame(mover); };
  addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; despertar(); }, { passive: true });
  html.addEventListener("mouseleave", () => { mx = my = -9999; despertar(); });
}

// ===== Tarjetas con inclinación 3D y brillo =====
if (finos && !reducido) {
  const MAX = 9; // grados
  let activa = null;
  const soltar = (m) => ["--rx", "--ry", "--gx", "--gy"].forEach((v) => m?.style.removeProperty(v));
  sala.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".sala-tarjeta");
    const m = card?.querySelector(".mock-web, .mock-tel");
    if (m !== activa) { soltar(activa); activa = m; }
    if (!m) return;
    const c = card.getBoundingClientRect();
    const x = (e.clientX - c.left - m.offsetLeft) / m.offsetWidth;
    const y = (e.clientY - c.top - m.offsetTop) / m.offsetHeight;
    if (x < 0 || x > 1 || y < 0 || y > 1) return soltar(m);
    m.style.setProperty("--rx", ((.5 - y) * 2 * MAX).toFixed(2) + "deg");
    m.style.setProperty("--ry", ((x - .5) * 2 * MAX).toFixed(2) + "deg");
    m.style.setProperty("--gx", (x * 100).toFixed(1) + "%");
    m.style.setProperty("--gy", (y * 100).toFixed(1) + "%");
  });
  sala.addEventListener("pointerleave", () => { soltar(activa); activa = null; });
}

// ===== Video de los mockups =====
let videoActivo = null, ioVideo = null;
function activarVideo(v) {
  if (v === videoActivo) return;
  if (videoActivo) { videoActivo.pause(); videoActivo.currentTime = 0; }
  videoActivo = v;
  if (v) { v.currentTime = 0; v.play().catch(() => {}); }
}
function pararVideos() {
  activarVideo(null);
  ioVideo?.disconnect();
  sala.querySelectorAll("video").forEach((v) => v.pause());
}
function vigilarVideos() { // en pantallas táctiles no hay hover: reproduce el que está a la vista
  if (!sinHover || reducido || !("IntersectionObserver" in window)) return;
  ioVideo = new IntersectionObserver((es) => es.forEach((en) => en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause()), { threshold: .6 });
  sala.querySelectorAll("video").forEach((v) => ioVideo.observe(v));
}
if (!reducido) {
  sala.addEventListener("pointerover", (e) => {
    if (e.pointerType === "mouse") activarVideo(e.target.closest(".sala-tarjeta")?.querySelector("video") || null);
  });
  sala.addEventListener("pointerleave", () => activarVideo(null));
}
// Si el archivo de video no existe, vuelve a la captura
sala.addEventListener("error", (e) => {
  const v = e.target;
  if (v.tagName !== "VIDEO") return;
  const poster = v.getAttribute("poster");
  const img = Object.assign(document.createElement("img"), { src: poster || "", alt: v.getAttribute("aria-label") || "" });
  const vacio = Object.assign(document.createElement("span"), { className: "vacio", textContent: "Captura pendiente" });
  if (v === videoActivo) videoActivo = null;
  v.replaceWith(poster ? img : vacio);
}, true);

// ===== Texto que se revela =====
function dividir(el, letras) {
  const visual = document.createElement("span");
  visual.setAttribute("aria-hidden", "true");
  let n = 0;
  const recorrer = (origen, destino) => origen.childNodes.forEach((nodo) => {
    if (nodo.nodeType === 3) {
      nodo.textContent.split(/(\s+)/).forEach((parte) => {
        if (!parte) return;
        if (/^\s+$/.test(parte)) return destino.append(" ");
        const pal = document.createElement("span");
        pal.className = "pal";
        for (const trozo of letras ? [...parte] : [parte]) {
          const u = document.createElement("span");
          u.className = "u"; u.style.setProperty("--n", n++); u.textContent = trozo;
          pal.append(u);
        }
        destino.append(pal);
      });
    } else if (nodo.nodeName === "BR") destino.append(document.createElement("br"));
    else if (nodo.nodeType === 1) { const copia = nodo.cloneNode(false); destino.append(copia); recorrer(nodo, copia); }
  });
  recorrer(el, visual);
  const lector = document.createElement("span");
  lector.className = "sr-only";
  lector.textContent = el.textContent.replace(/\s+/g, " ").trim();
  el.replaceChildren(lector, visual);
  el.classList.add("rev");
  el.classList.toggle("letras", !!letras);
}

// Observa elementos y les pone una clase la primera vez que entran en pantalla
function alEntrar(lista, clase, umbral = .25) {
  if (!("IntersectionObserver" in window)) return lista.forEach((el) => el.classList.add(clase));
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add(clase); io.unobserve(en.target); }
  }), { threshold: umbral, rootMargin: "0px 0px -6% 0px" });
  lista.forEach((el) => io.observe(el));
}

if (!reducido) {
  const titulos = [...document.querySelectorAll(".seccion h2, .cierre h2, .seccion .grande, .manifiesto blockquote")];
  titulos.forEach((el) => dividir(el, el.matches(".cierre h2")));
  alEntrar(titulos, "visto");
}

// ===== Datos que suben =====
const contenedorDatos = document.getElementById("datos");
contenedorDatos.innerHTML = datos.map((d) => `
  <div class="dato" role="group" aria-label="${d.valor}${d.sufijo || ""} ${d.etiqueta}">
    <span class="dato-n" aria-hidden="true"><b data-valor="${d.valor}">${reducido ? d.valor : 0}</b>${d.sufijo || ""}</span>
    <span class="dato-et" aria-hidden="true">${d.etiqueta}</span>
  </div>`).join("");

function contar(el, valor, ms, retraso) {
  const t0 = performance.now() + retraso;
  const paso = (ahora) => {
    const t = Math.min(Math.max((ahora - t0) / ms, 0), 1);
    el.textContent = Math.round(valor * (1 - Math.pow(1 - t, 4)));
    if (t < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
if (!reducido && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    io.disconnect();
    contenedorDatos.querySelectorAll("b").forEach((b, i) => contar(b, +b.dataset.valor, 1800, i * 150));
  }), { threshold: .5 });
  io.observe(contenedorDatos);
}

// ===== Aparición suave de bloques entre secciones =====
if (!reducido) {
  ["#servicios .pista-puertas", ".puerta", ".dato", ".manifiesto p", ".valores", ".pasos li", ".enlaces", ".cierre small"].forEach((sel) => {
    const lista = [...document.querySelectorAll(sel)];
    lista.forEach((el, i) => { el.classList.add("aparece"); el.style.setProperty("--d", i); });
    alEntrar(lista, "dentro", .2);
  });
}


// ===== Aviso de proyecto privado =====
const modal = document.getElementById("modal");
let origenModal = null;
function abrirModal(clave, origen) {
  const p = proyectos[clave];
  origenModal = origen;
  const msg = `Hola Richard, me gustaría solicitar acceso a ${p.titulo}.`;
  const enlace = WHATSAPP
    ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`
    : `mailto:richardjose.vt@gmail.com?subject=${encodeURIComponent("Acceso a " + p.titulo)}`;
  modal.innerHTML = `
    <div class="modal-caja">
      <span class="modal-sello">Acceso privado</span>
      <h3 id="modal-titulo">${p.titulo}</h3>
      <p>Este proyecto es de uso privado y necesita un permiso para ingresar. Si quieres conocerlo, escríbeme y coordinamos una demostración.</p>
      <div class="modal-acciones">
        <a class="modal-pedir" href="${enlace}" target="_blank" rel="noopener">Solicitar acceso</a>
        <button class="modal-cerrar" type="button">Cerrar</button>
      </div>
    </div>`;
  modal.hidden = false;
  modal.offsetWidth;
  modal.classList.add("abierto");
  modal.querySelector(".modal-cerrar").focus();
}
function cerrarModal() {
  if (!modal.classList.contains("abierto")) return false;
  modal.classList.remove("abierto");
  setTimeout(() => { modal.hidden = true; origenModal?.focus({ preventScroll: true }); }, reducido ? 0 : 250);
  return true;
}
modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-cerrar")) cerrarModal(); });
modal.addEventListener("keydown", (e) => { // el foco se queda dentro del aviso
  if (e.key !== "Tab") return;
  const f = [...modal.querySelectorAll("a, button")];
  const ultimo = f[f.length - 1], primero = f[0];
  if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
  else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
});
sala.addEventListener("keydown", (e) => {
  const t = e.target.closest?.("[data-privado]");
  if (t && t === e.target && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); abrirModal(t.dataset.privado, t); }
});

// =====================================================
// ESCENA DE SCROLL: "Sistemas" se acerca -> pantalla negra -> instalación (Windows/Linux) -> Python + IA
// Todo avanza con el scroll. Si el usuario prefiere menos movimiento, se muestra estática y completa.
// =====================================================
{
  const escena = document.getElementById("sistemas");
  const pin = escena.querySelector(".escena-pin");
  const negro = escena.querySelector(".z-negro");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (p, a, b) => clamp((p - a) / (b - a)); // 0..1 mientras p va de a a b
  const facil = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // --- Editable: sistemas, pasos y controladores que se muestran ---
  const SISTEMAS = {
    win: { titulo: "Instalación de Windows", paso: "Instalando Windows", logo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5.5 10.5 4.5v7H3zM11.5 4.4 21 3v8.5h-9.500zM3 12.500h7.500v7L3 18.500zM11.500 12.500H21V21l-9.500-1.400z"/></svg>' },
    linux: { titulo: "Instalación de Linux", paso: "Instalando Linux", logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7.500 9.500 3 2.500-3 2.500M13 15h4"/></svg>' }
  };
  const PASOS = ["Respaldo de tus archivos", "Formateo y particiones", null, "Controladores de video, audio, red y chipset", "Actualizaciones y programas", "Pruebas finales"];
  const DRIVERS = ["Video", "Audio", "Wi-Fi y red", "Chipset", "Bluetooth", "Cámara", "Touchpad", "Impresora"];
  const CHIPS = ["Python", "FastAPI", "Prompts", "Integración de IA", "Ciencia de datos"];

  // Código de ejemplo: cada token lleva su color (k = palabra clave, s = texto, f = función, c = comentario)
  const CODIGO = [
    [["k", "from"], [" fastapi "], ["k", "import"], [" FastAPI"]],
    [["k", "from"], [" google "], ["k", "import"], [" genai"]],
    [[""]],
    [["app = "], ["f", "FastAPI"], ["()"]],
    [["cliente = genai."], ["f", "Client"], ["()"]],
    [[""]],
    [["f", "@app.post"], ["("], ["s", '"/analizar"'], [")"]],
    [["k", "def"], [" "], ["f", "analizar"], ["(ventas: "], ["f", "list"], ["):"]],
    [["    prompt = "], ["s", 'f"Resume estas ventas: {ventas}"']],
    [["    r = cliente.models."], ["f", "generate_content"], ["("]],
    [["        model=MODELO, contents=prompt)"]],
    [["    "], ["k", "return"], [" {"], ["s", '"resumen"'], [": r.text}"]]
  ];
  const TOTAL_CODIGO = CODIGO.reduce((n, l) => n + l.reduce((m, t) => m + t[t.length - 1].length, 0) + 1, 0);
  const esc = (t) => t.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function codigoHasta(n) {
    let html = "", resto = n;
    for (const linea of CODIGO) {
      for (const tk of linea) {
        const clase = tk.length > 1 ? tk[0] : "", texto = tk[tk.length - 1];
        if (resto <= 0) return html;
        const parte = texto.slice(0, resto);
        html += clase ? `<span class="${clase}">${esc(parte)}</span>` : esc(parte);
        resto -= texto.length;
      }
      if (resto <= 0) return html;
      html += "\n"; resto -= 1;
    }
    return html;
  }

  // --- Armado ---
  const el = (id) => document.getElementById(id);
  const listaPasos = el("pasos-so"), listaDrivers = el("drivers"), listaChips = el("chips");
  let soActual = "win";
  const textoPaso = (i) => PASOS[i] || SISTEMAS[soActual].paso;
  const construirPasos = () => { listaPasos.innerHTML = PASOS.map((_, i) => `<li data-i="${i}">${textoPaso(i)}</li>`).join(""); };
  construirPasos();
  listaDrivers.innerHTML = DRIVERS.map((d) => `<li>${d}</li>`).join("");
  listaChips.innerHTML = CHIPS.map((c) => `<li>${c}</li>`).join("");
  const pasosLi = [...listaPasos.children], driversLi = [...listaDrivers.children], chipsLi = [...listaChips.children];

  function elegirSO(clave) {
    soActual = clave;
    escena.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.so === clave));
    el("vent-titulo").textContent = SISTEMAS[clave].titulo;
    el("so-logo").innerHTML = SISTEMAS[clave].logo;
    pasosLi[2].textContent = textoPaso(2);
    const v = el("vent");
    v.classList.remove("cambia"); v.offsetWidth; v.classList.add("cambia");
    ultimoEstado = "";
    pintar();
  }
  escena.querySelector(".tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) elegirSO(b.dataset.so); });

  // --- Estado según el progreso del scroll ---
  const cod = el("cod");
  let ultimoCod = -1, ultimoEstado = "";
  const maxIris = () => Math.hypot(innerWidth, innerHeight) / 2 * 1.04;
  const mostrar = (nodo, entra, sale) => {
    const o = entra * (1 - sale);
    nodo.style.opacity = o.toFixed(3);
    nodo.style.transform = `translateY(${((1 - entra) * 36 - sale * 36).toFixed(1)}px) scale(${(1 + (1 - entra) * .04 - sale * .04).toFixed(4)})`;
    nodo.style.visibility = o > .01 ? "visible" : "hidden";
  };

  function aplicar(v, escrito, bub1, bub2, chipsN, sello) {
    const pct = Math.round(v * 100);
    const activo = Math.min(Math.floor(v * PASOS.length), PASOS.length - 1);
    const estado = `${pct}|${activo}|${soActual}`;
    if (estado !== ultimoEstado) {
      ultimoEstado = estado;
      el("pct").textContent = String(pct).padStart(2, "0");
      el("barra").style.transform = `scaleX(${v})`;
      pasosLi.forEach((li, i) => {
        li.classList.toggle("hecho", v >= (i + 1) / PASOS.length);
        li.classList.toggle("activo", v < 1 && i === activo);
      });
      el("estado").textContent = v >= 1 ? "Listo: tu equipo, como nuevo." : v <= 0 ? "Preparando…" : `${textoPaso(activo)}…`;
      driversLi.forEach((li, j) => li.classList.toggle("ok", v >= .5 + j * .06));
    }
    const n = Math.round(TOTAL_CODIGO * escrito);
    if (n !== ultimoCod) { ultimoCod = n; cod.innerHTML = codigoHasta(n); cod.classList.toggle("escribiendo", escrito > 0 && escrito < 1); }
    el("b1").classList.toggle("on", bub1);
    el("b2").classList.toggle("on", bub2);
    chipsLi.forEach((c, j) => c.classList.toggle("on", chipsN > j));
    el("sello").classList.toggle("on", sello);
  }

  const estatica = reducido;
  if (estatica) escena.classList.add("estatica");

  function pintar() {
    if (estatica) { aplicar(1, 1, true, true, CHIPS.length, true); return; }
    const r = escena.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return; // fuera de pantalla
    const total = escena.offsetHeight - innerHeight;
    const p = total > 0 ? clamp(-r.top / total) : 0;

    // 1) La palabra se acerca y un círculo negro crece desde el centro
    const z = Math.exp(Math.log(34) * facil(tramo(p, 0, .24)));
    pin.style.setProperty("--z", z.toFixed(3));
    pin.style.setProperty("--wo", (1 - tramo(p, .11, .17)).toFixed(3));
    pin.style.setProperty("--wc", Math.round(255 * (1 - tramo(p, .1, .17)))); // la palabra blanca se funde con el negro
    pin.style.setProperty("--pre", (1 - tramo(p, 0, .05)).toFixed(3));
    pin.style.setProperty("--fin", tramo(p, .965, .995).toFixed(3));
    const abre = facil(tramo(p, .04, .14)), cierra = facil(tramo(p, .93, .985));
    const radio = maxIris() * abre * (1 - cierra);
    negro.style.clipPath = `circle(${radio.toFixed(1)}px at 50% 50%)`;
    negro.style.visibility = radio > .5 ? "visible" : "hidden";

    // 2) Instalación (el scroll mueve el avance) -> 3) Python + IA
    mostrar(el("etapa-so"), tramo(p, .22, .28), tramo(p, .6, .66));
    mostrar(el("etapa-ia"), tramo(p, .66, .72), tramo(p, .895, .93));
    aplicar(
      tramo(p, .28, .585),
      tramo(p, .715, .79),
      p > .79, p > .82,
      p < .85 ? 0 : Math.floor((p - .85) / .01) + 1,
      p > .89
    );
  }

  let esperando = false;
  const alScroll = () => { if (!esperando) { esperando = true; requestAnimationFrame(() => { esperando = false; pintar(); }); } };
  addEventListener("scroll", alScroll, { passive: true });
  addEventListener("resize", pintar);
  elegirSO("win");
}