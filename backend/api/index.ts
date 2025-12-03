import type { INestApplication } from '@nestjs/common';
import type { IncomingMessage, ServerResponse } from 'http';
import { parse } from 'url';

import { createApp } from '../src/app.bootstrap';

let cachedApp: INestApplication | null = null;
let cachedServer: any;

async function getServer() {
  if (!cachedServer) {
    cachedApp = await createApp();
    await cachedApp.init();
    cachedServer = cachedApp.getHttpAdapter().getInstance();
  }

  return cachedServer;
}

function normalizeUrl(req: IncomingMessage) {
  if (!req.url) {
    req.url = '/api';
    return;
  }

  const parsed = parse(req.url, true);
  const query = parsed.query;
  const rawPath = query.path;

  if (rawPath === undefined) {
    return;
  }

  const path = Array.isArray(rawPath) ? rawPath[0] : rawPath;
  delete query.path;

  const normalizedPath = path ? `/api/${path}` : '/api';
  const searchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        searchParams.append(key, item);
      }
    } else {
      searchParams.append(key, value);
    }
  }

  const queryString = searchParams.toString();
  req.url = queryString.length > 0 ? `${normalizedPath}?${queryString}` : normalizedPath;

  if (typeof (req as any).originalUrl === 'string') {
    (req as any).originalUrl = req.url;
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  normalizeUrl(req);
  const server = await getServer();
  return server(req, res);
}
