import assert from 'node:assert/strict';
import { it } from 'node:test';
import { createAppServer } from '../server/index.js';

it('URL mã hóa hỏng trả 400, máy chủ vẫn sống', async () => {
  const { server } = (await createAppServer(':memory:'));
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await fetch(`${base}/%`)).status, 400);
  assert.equal((await fetch(`${base}/api/health`)).status, 200);
  server.close();
});
