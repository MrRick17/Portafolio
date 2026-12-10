// Graba un video de scroll (5 a 8 s) de cada web para usarlo en los mockups del portafolio.
//
// Requisitos (una sola vez):   npm i -D playwright   y   npx playwright install chromium
// Para convertir a mp4 necesitas ffmpeg instalado (sin él se guarda en .webm).
//
// Uso:   node grabar-scroll.js            -> todos
//        node grabar-scroll.js ktsu pig   -> solo esos
//        SEGUNDOS=7 node grabar-scroll.js -> duración del scroll (5 a 8)
const { chromium } = require("playwright");
const { spawnSync } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path");

const SEGUNDOS = Math.min(8, Math.max(5, Number(process.env.SEGUNDOS) || 6));
const ANCHO = 1280, ALTO = 800;
const sitios = {
  past: "https://my-past-my-art.vercel.app/",
  ktsu: "https://ktsu.vercel.app/",
  pig: "https://the-purple-pig.vercel.app/",
  sinapis: "https://mrrick17.github.io/sinapis-creativo/"
};

(async () => {
  const pedidos = process.argv.slice(2);
  const claves = Object.keys(sitios).filter((k) => !pedidos.length || pedidos.includes(k));
  const hayFfmpeg = spawnSync("ffmpeg", ["-version"]).status === 0;
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "scroll-"));
  const navegador = await chromium.launch();

  for (const clave of claves) {
    console.log(`→ ${clave}: ${sitios[clave]}`);
    const ctx = await navegador.newContext({ viewport: { width: ANCHO, height: ALTO }, recordVideo: { dir: tmp, size: { width: ANCHO, height: ALTO } } });
    const t0 = Date.now();
    const page = await ctx.newPage();
    await page.goto(sitios[clave], { waitUntil: "networkidle" });
    await page.waitForTimeout(1500); // deja terminar las animaciones de entrada
    const inicio = (Date.now() - t0) / 1000;
    await page.evaluate((ms) => new Promise((fin) => {
      document.documentElement.style.scrollBehavior = "auto";
      const el = document.scrollingElement;
      const max = Math.min(el.scrollHeight - innerHeight, innerHeight * 6);
      const ini = performance.now();
      const suave = (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      const paso = (ahora) => {
        const t = Math.min((ahora - ini) / ms, 1);
        el.scrollTo(0, max * suave(t));
        t < 1 ? requestAnimationFrame(paso) : fin();
      };
      requestAnimationFrame(paso);
    }), SEGUNDOS * 1000);
    await page.waitForTimeout(500);
    const video = page.video();
    await ctx.close();
    const crudo = await video.path();
    const salida = path.join(process.cwd(), `${clave}.${hayFfmpeg ? "mp4" : "webm"}`);
    if (hayFfmpeg) {
      spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(Math.max(inicio - 0.1, 0)), "-i", crudo, "-t", String(SEGUNDOS + 0.5),
        "-vf", "fps=30", "-c:v", "libx264", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", salida], { stdio: "inherit" });
    } else fs.copyFileSync(crudo, salida);
    console.log(`   listo: ${path.basename(salida)}`);
  }
  await navegador.close();
  if (!hayFfmpeg) console.log("\nSin ffmpeg se guardó en .webm: cambia la extensión del campo video en script.js, o instala ffmpeg y repite.");
})();
