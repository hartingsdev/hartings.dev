const HOST = 'hartings.dev';

const MOVED = {
  // Pages of the old site, now sections of the home page.
  '/about': '/#career',
  '/projects': '/#projects',
  '/contact': '/#contact',
  // Addresses from before English became the default language.
  '/en': '/',
  '/en/imprint': '/imprint',
  '/en/privacy': '/privacy',
  '/impressum': '/de/impressum',
  '/datenschutz': '/de/datenschutz',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Local runs and the workers.dev address serve the site as a preview, kept out of search engines.
    const isPreview = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname.endsWith('.workers.dev');
    const origin = isPreview ? url.origin : `https://${HOST}`;
    const path = url.pathname.replace(/(?<=.)\/+$/, '');

    if (Object.hasOwn(MOVED, path)) return Response.redirect(origin + MOVED[path], 301);
    if (url.origin !== origin) return Response.redirect(origin + url.pathname + url.search, 301);

    const response = await env.ASSETS.fetch(request);
    // Unknown pages lead straight to the home page. Missing files stay a 404 so broken assets remain visible.
    const isPage = !/\.[a-z0-9]+$/i.test(path);
    if (response.status === 404 && isPage && (request.method === 'GET' || request.method === 'HEAD')) {
      const home = path.startsWith('/de/') ? '/de' : '/';
      return Response.redirect(origin + home, 302);
    }
    if (!isPreview) return response;
    const preview = new Response(response.body, response);
    preview.headers.set('X-Robots-Tag', 'noindex');
    return preview;
  },
};
