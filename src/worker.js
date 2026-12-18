export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      try {
        const result = await env.DB.prepare("SELECT 1 AS ready").first();
        return Response.json({ ok: true, app: "SKILLORA", database: result?.ready === 1 ? "connected" : "unknown" });
      } catch (error) {
        return Response.json({ ok: false, app: "SKILLORA", database: "not_migrated", message: "Apply the initial D1 migration before enabling API features." }, { status: 503 });
      }
    }
    return env.ASSETS.fetch(request);
  }
};
