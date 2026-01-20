export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Only handle /cal paths
    if (url.pathname.startsWith('/cal')) {
      // Remove /cal prefix and proxy to Pages
      let newPath = url.pathname.replace(/^\/cal/, '') || '/';
      const pagesUrl = `https://cal-b88.pages.dev${newPath}${url.search}`;

      const response = await fetch(pagesUrl, {
        method: request.method,
        headers: request.headers,
        body: request.body,
      });

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }

    // Pass through other requests
    return fetch(request);
  },
};
