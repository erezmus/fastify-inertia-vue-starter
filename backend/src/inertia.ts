import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';

declare module 'fastify' {
  interface FastifyReply {
    inertia(
      component: string,
      props?: Record<string, unknown>,
    ): Promise<FastifyReply>;
  }
}

const ASSET_VERSION = process.env.ASSET_VERSION ?? '1';

function devShell(component: string, page: object): string {
  const dataPage = JSON.stringify(page).replace(/"/g, '&quot;');
  const viteHost = process.env.VITE_DEV_SERVER ?? 'http://localhost:5173';
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${component}</title>
    <script type="module" src="${viteHost}/@vite/client"></script>
    <script type="module" src="${viteHost}/src/main.ts"></script>
  </head>
  <body>
    <div id="app" data-page="${dataPage}"></div>
  </body>
</html>`;
}

export async function registerInertia(app: FastifyInstance): Promise<void> {
  app.decorateReply(
    'inertia',
    async function (
      this: FastifyReply,
      component: string,
      props: Record<string, unknown> = {},
    ) {
      const req = this.request as FastifyRequest;
      const page = {
        component,
        props,
        url: req.url,
        version: ASSET_VERSION,
      };

      if (req.headers['x-inertia']) {
        this.header('X-Inertia', 'true');
        this.header('Vary', 'X-Inertia');
        return this.type('application/json').send(page);
      }

      const html = devShell(component, page);

      return this.type('text/html').send(html);
    },
  );
}
