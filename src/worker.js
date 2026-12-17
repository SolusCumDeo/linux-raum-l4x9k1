const PLACEHOLDERS = {
  "@@IMPRINT_NAME@@": "IMPRINT_NAME",
  "@@IMPRINT_STREET@@": "IMPRINT_STREET",
  "@@IMPRINT_POSTAL_CITY@@": "IMPRINT_POSTAL_CITY",
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response("ok", {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    if (url.pathname === "/warum" || url.pathname.startsWith("/warum/")) {
      const rest = url.pathname.slice("/warum".length);
      const destination = new URL("https://warum.nexus-genesis-it.workers.dev");
      destination.pathname = rest || "/";
      destination.search = url.search;
      return Response.redirect(destination.toString(), 308);
    }

    if (url.pathname === "/") {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }

    if (url.pathname === "/impressum" || url.pathname === "/impressum/") {
      url.pathname = "/impressum.html";
    }

    if (url.pathname !== "/impressum.html") {
      return env.ASSETS.fetch(request);
    }

    const assetResponse = await env.ASSETS.fetch(new Request(new URL("/impressum", url), request));
    if (!assetResponse.ok) return assetResponse;

    const required = ["IMPRINT_NAME", "IMPRINT_STREET", "IMPRINT_POSTAL_CITY"];
    if (required.some((key) => !env[key])) {
      return new Response("Impressum derzeit nicht vollständig konfiguriert.", {
        status: 503,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    let html = await assetResponse.text();
    for (const [placeholder, binding] of Object.entries(PLACEHOLDERS)) {
      html = html.replaceAll(placeholder, escapeHtml(env[binding]));
    }

    const headers = new Headers(assetResponse.headers);
    headers.set("content-type", "text/html; charset=utf-8");
    headers.set("cache-control", "no-store");
    return new Response(html, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
