import { createHmac, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';

const ttl = 72 * 60 * 60;
const payloadType = z.tuple([z.number().int().positive(), z.uuid(), z.number().int().positive(), z.enum(['ar', 'fr', 'nl']), z.number().int().positive()]);
type Grant = z.infer<typeof payloadType>;
const mac = (payload: string, key: string) => createHmac('sha256', key).update('driver-settlement-share.v1:' + payload).digest();

export function signSettlementShare(record: [Grant[0], Grant[1], Grant[2], Grant[3]], key: string, now = Date.now()) {
  if (!/^[\da-f]{64}$/i.test(key)) throw Error('Share key unavailable');
  const data = payloadType.parse([record[0], record[1], record[2], record[3], Math.floor(now / 1000) + ttl]);
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url');
  return payload + '.' + mac(payload, key).toString('base64url');
}

export function readSettlementShare(token: string, key: string, now = Date.now()) {
  if (!/^[\da-f]{64}$/i.test(key) || !/^[\w-]{25,180}\.[\w-]{43}$/.test(token)) return null;
  try {
    const [payload, hash] = token.split('.');
    const signature = Buffer.from(hash, 'base64url');
    if (!timingSafeEqual(mac(payload, key), signature)) return null;
    const [company, report, version, locale, expires] = payloadType.parse(JSON.parse(Buffer.from(payload, 'base64url').toString()));
    const current = Math.floor(now / 1000);
    if (expires <= current || expires > current + ttl) return null;
    return { company, report, version, locale };
  } catch { return null; }
}
