import page from "./index.html";
import third from "./round-3.html";
import second from "./round-2.html";

export default {
  fetch(request) {
    if (!["GET", "HEAD"].includes(request.method)) {
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }
    const path = new URL(request.url).pathname;
    const html =
      path === "/"
        ? page
        : /^\/round-2\/?$/.test(path)
          ? second
          : /^\/round-3\/?$/.test(path)
            ? third
            : null;
    if (!html) {
      return new Response(null, { status: 404 });
    }
    return new Response(request.method === "HEAD" ? null : html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  },
};
