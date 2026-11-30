/*
 * Regenera assets/manual/generated/assets.json a partir de los archivos
 * compartidos. Ejecutar después de editar CSS, JS o componentes:
 *   node assets/manual/scripts/build-bundle.js
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const sources = {
    css: "css/style.css",
    js: "js/manual.js",
    header: "components/header.html",
    menu: "components/menu.html",
    footer: "components/footer.html"
};

const bundle = {};
for (const [key, relativePath] of Object.entries(sources)) {
    bundle[key] = fs.readFileSync(path.join(root, relativePath), "utf8");
}

const output = path.join(root, "generated", "assets.json");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(bundle), "utf8");
console.log("Generado:", output);
