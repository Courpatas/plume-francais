// Assemble l'application : src/app.html + src/lecons/*.js
//  → index.html (site GitHub Pages, page complète)
//  → ../remise-a-niveau.html (version publiée sur Claude, sans en-tête)
// Usage : node build.js
const fs = require("fs"), path = require("path");
const dir = __dirname, src = path.join(dir, "src");
const lessons = fs.readdirSync(path.join(src, "lecons")).filter(f => f.endsWith(".js")).sort()
  .map(f => `/* --- ${f} --- */\n{\n` + fs.readFileSync(path.join(src, "lecons", f), "utf8") + `\n}`).join("\n");
const app = fs.readFileSync(path.join(src, "app.html"), "utf8");
if (!app.includes("/*@LESSONS@*/")) throw new Error("Marqueur /*@LESSONS@*/ introuvable dans src/app.html");
const page = app.replace("/*@LESSONS@*/", () => lessons);
fs.writeFileSync(path.join(dir, "..", "remise-a-niveau.html"), page);
const head = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#4B3FD1">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon.svg">
<meta name="apple-mobile-web-app-capable" content="yes">
<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
`;
const tail = `
<script>if("serviceWorker" in navigator){addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(dir, "index.html"), head + page + tail);
console.log("OK :", (page.length / 1024).toFixed(0), "Ko");
