const fs = require("fs");
const path = require("path");

// Funcție recursivă pentru a parcurge folderele
function getPages(dir, baseRoute = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      routes.push(...getPages(fullPath, baseRoute + "/" + entry.name));
    } else if (entry.name === "page.tsx" || entry.name === "page.js") {
      const route = baseRoute === "" ? "/" : baseRoute;
      routes.push(route);
    }
  }
  return routes;
}

// Schimbat calea către "src/app"
const pagesDir = path.join(__dirname, "src", "app");

try {
  const routes = getPages(pagesDir);
  console.log("Rutele proiectului tău Next.js:");
  console.log(routes);
} catch (err) {
  console.error("Eroare la citirea folderului:", err.message);
}
