const os = require("os");

const VERSION = process.env.APP_VERSION || "dev";
const BUILT_BY = process.env.BUILT_BY || "local";

function health() {
  return { status: "ok", version: VERSION, host: os.hostname() };
}

function page() {
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>CI/CD Demo</title>
<style>
  body { margin: 0; background: #ececea; color: #555553; font-family: Arial, sans-serif; }
  main { max-width: 820px; margin: 0 auto; padding: 48px 24px; }
  h1 { color: #111; font-size: 2.6rem; margin: 0 0 8px; }
  .lead { font-size: 1.1rem; margin: 0 0 28px; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .card { background: #f5f5f2; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 18px; }
  .card h3 { color: #111; margin: 0 0 6px; font-size: 1rem; }
  .card p { margin: 0; font-family: Menlo, monospace; font-size: 0.9rem; }
</style>
</head>
<body>
  <main>
    <h1>CI/CD Demo App</h1>
    <p class="lead">Version 2: this change was deployed automatically after a git push.</p>
    <div class="grid">
      <div class="card"><h3>Version</h3><p>${VERSION}</p></div>
      <div class="card"><h3>Deployed by</h3><p>${BUILT_BY}</p></div>
      <div class="card"><h3>Container</h3><p>${os.hostname()}</p></div>
    </div>
  </main>
</body>
</html>`;
}

function handler(req, res) {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(health()));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(page());
}

module.exports = { handler, health, page };
