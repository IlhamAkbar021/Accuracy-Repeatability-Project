import { getStore } from '@netlify/blobs';

const headers = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-calibration-endpoint': 'netlify'
};

export default async function handler(request) {
  const store = getStore('laser-calibration');

  if (request.method === 'GET') {
    const value = await store.get('calibration.json', { type: 'json' });
    return new Response(JSON.stringify(value || null), { status: 200, headers });
  }

  if (request.method === 'PUT') {
    const expected = process.env.CALIBRATION_WRITE_TOKEN;
    const supplied = request.headers.get('x-calibration-token');
    if (!expected || supplied !== expected) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers });
    }

    let payload;
    try {
      payload = await request.json();
      if (!payload || !payload.origin || !payload.axis_vectors) throw new Error('Invalid calibration payload');
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 400, headers });
    }

    await store.setJSON('calibration.json', payload);
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  }

  return new Response(JSON.stringify({ error: 'Method not allowed' }), {
    status: 405,
    headers: { ...headers, allow: 'GET, PUT' }
  });
}
