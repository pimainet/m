import { createAppServer } from '../server/index.js';

const { server } = createAppServer();

export default function handler(req, res) {
  // vercel.json chuyển /api/<đường dẫn> vào đây qua tham số __path.
  const url = new URL(req.url, 'http://local');
  const path = url.searchParams.get('__path');
  if (path !== null) {
    url.searchParams.delete('__path');
    req.url = `/api/${path}${url.search}`;
  }
  server.emit('request', req, res);
}
