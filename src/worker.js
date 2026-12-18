export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, app: "SKILLORA", stage: "foundation" });
    }
    return env.ASSETS.fetch(request);
  }
};
