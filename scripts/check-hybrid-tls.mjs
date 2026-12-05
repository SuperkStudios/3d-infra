import { once } from 'node:events';
import { isIP } from 'node:net';
import { connect } from 'node:tls';

const group = 'X25519MLKEM768';

try {
  const [url, ...extra] = process.argv.slice(2);
  const origin = new URL(url);
  const hostname = origin.hostname.replace(/^\[|\]$/g, '');
  if (extra.length || origin.protocol !== 'https:' || origin.username || origin.password ||
      origin.pathname !== '/' || origin.search || origin.hash || isIP(hostname)) {
    throw new Error('Supply one HTTPS origin with the deployment hostname.');
  }

  const socket = connect({
    host: hostname, port: Number(origin.port || 443), servername: hostname,
    minVersion: 'TLSv1.3', maxVersion: 'TLSv1.3', ecdhCurve: group, rejectUnauthorized: true,
  });
  try {
    await once(socket, 'secureConnect', { signal: AbortSignal.timeout(8000) });
    console.log(`${origin.origin} negotiated TLS 1.3 with ${group} and a verified certificate.`);
  } finally {
    socket.destroy();
  }
} catch (error) {
  console.error(`Hybrid TLS check failed: ${error.message}`);
  process.exitCode = 1;
}
