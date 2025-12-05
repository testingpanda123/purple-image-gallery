export default {
  async fetch(request, env, ctx) {
    // Serve static assets from the Vite build output (dist)
    const url = new URL(request.url)

    // Let the assets binding handle the request (includes index.html fallback)
    return env.ASSETS.fetch(request)
  },
}
