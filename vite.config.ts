import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Dev only: serve api/chat.ts at /api/chat so the chat works under `npm run dev`. */
function devApi(): Plugin {
  return {
    name: 'dev-api-chat',
    configureServer(server) {
      Object.assign(process.env, loadEnv('development', process.cwd(), ''));
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          const chunks: Buffer[] = [];
          for await (const c of req) chunks.push(c as Buffer);
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
          const request = new Request('http://localhost/api/chat', { method: req.method, headers, body: req.method === 'POST' ? Buffer.concat(chunks) : undefined });
          const mod = await server.ssrLoadModule('/api/chat.ts');
          if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
          const r: Response = await mod.POST(request);
          res.statusCode = r.status;
          r.headers.forEach((v, k) => res.setHeader(k, v));
          if (!r.body) return res.end();
          const reader = r.body.getReader();
          for (;;) { const { done, value } = await reader.read(); if (done) break; res.write(value); }
          res.end();
        } catch (e) { console.error(e); res.statusCode = 500; res.end('error'); }
      });
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), devApi()], server: { port: 5180, strictPort: true } });
