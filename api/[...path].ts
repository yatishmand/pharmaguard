import type { IncomingMessage, ServerResponse } from 'node:http';
import { buildApp } from '../backend/src/node/app.js';

let appPromise: ReturnType<typeof buildApp> | undefined;

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  appPromise ??= buildApp();
  const app = await appPromise;
  await app.ready();
  app.server.emit('request', req, res);
}
