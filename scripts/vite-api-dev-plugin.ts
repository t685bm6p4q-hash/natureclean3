/**
 * Middleware Vite dev : exécute les handlers `api/*.ts` sur http://localhost:5173/api/*
 * (équivalent partiel à `vercel dev`, sans second terminal).
 */
import type { Plugin, ViteDevServer } from 'vite';
import { loadEnv } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const API_SEGMENT = /^\/api\/([a-z0-9-]+)(?:\?.*)?$/i;

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return {};
  }
}

function createVercelResponse(res: ServerResponse): VercelResponse {
  let statusCode = 200;
  const vercelRes = {
    setHeader(name: string, value: string | number | readonly string[]) {
      res.setHeader(name, value);
      return vercelRes;
    },
    status(code: number) {
      statusCode = code;
      return vercelRes;
    },
    json(body: unknown) {
      res.statusCode = statusCode;
      if (!res.getHeader('Content-Type')) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
      }
      res.end(JSON.stringify(body));
      return vercelRes;
    },
    end(chunk?: unknown) {
      res.statusCode = statusCode;
      res.end(typeof chunk === 'string' || chunk instanceof Buffer ? chunk : undefined);
      return vercelRes;
    },
  } as VercelResponse;
  return vercelRes;
}

function toVercelRequest(req: IncomingMessage, body: unknown): VercelRequest {
  return {
    method: req.method,
    headers: req.headers,
    body,
    query: Object.fromEntries(new URL(req.url ?? '/', 'http://localhost').searchParams),
    cookies: {},
  } as VercelRequest;
}

export function viteApiDevPlugin(): Plugin {
  return {
    name: 'natureclean-api-dev',
    apply: 'serve',
    configureServer(server: ViteDevServer) {
      const env = loadEnv(server.config.mode, server.config.root, '');
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) process.env[key] = value;
      }

      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? '';
        const match = url.match(API_SEGMENT);
        if (!match || !req.method) return next();

        const handlerName = match[1];
        if (!handlerName || handlerName.includes('..')) {
          res.statusCode = 404;
          res.end('Not Found');
          return;
        }

        try {
          const mod = await import(`../api/${handlerName}.ts`);
          const handler = mod.default as ((r: VercelRequest, s: VercelResponse) => Promise<void | VercelResponse>) | undefined;
          if (typeof handler !== 'function') {
            res.statusCode = 500;
            res.end('Handler missing');
            return;
          }

          const body =
            req.method === 'GET' || req.method === 'HEAD' ? {} : await readJsonBody(req);
          const vReq = toVercelRequest(req, body);
          const vRes = createVercelResponse(res);
          await handler(vReq, vRes);
        } catch (err) {
          console.error(`[vite-api-dev] ${handlerName}:`, err);
          if (!res.writableEnded) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Erreur API locale', details: String(err) }));
          }
        }
      });
    },
  };
}