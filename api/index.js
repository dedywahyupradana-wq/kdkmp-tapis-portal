export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      ok: false,
      error: 'Method not allowed'
    });
  }

  const gasUrl = process.env.GAS_WEB_APP_URL;
  const apiSecret = process.env.API_SECRET;

  if (!gasUrl || !apiSecret) {
    return res.status(500).json({
      ok: false,
      error: 'Konfigurasi server belum lengkap.'
    });
  }

  try {
    const upstream = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        ...req.body,
        apiSecret
      })
    });

    const text = await upstream.text();
    const data = JSON.parse(text);

    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err.message || 'Backend tidak dapat dihubungi.'
    });
  }
}
