// TLS handshake only. No HTTP body, authorization, provider inference or retry.
import assert from 'node:assert/strict';
import tls from 'node:tls';

for (const host of ['api.openai.com', 'router.huggingface.co']) {
  const result = await new Promise((resolve, reject) => {
    const socket = tls.connect({ host, port: 443, servername: host, rejectUnauthorized: true });

    socket.setTimeout(10000, () => socket.destroy(new Error('TLS timeout')));
    socket.once('error', reject);

    socket.once('secureConnect', () => {
      const value = { host, authorized: socket.authorized, protocol: socket.getProtocol() };

      socket.destroy();

      resolve(value);
    });
  });

  assert.equal(result.authorized, true);

  process.stdout.write(JSON.stringify(result) + '\n');
}
