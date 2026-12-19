import express from 'express';

// Load a local .env file when there is one (Node 20.12+). On a host such as
// Render, set the variables in the dashboard instead.
try {
  process.loadEnvFile();
} catch {
  // No .env file: use the real environment.
}

const app = express();
const port = process.env.PORT || 8080;
const htbUserId = (process.env.HTB_USER_ID || '').trim();
const htbApiToken = (process.env.HTB_API_TOKEN || '').trim();

if (!/^\d+$/.test(htbUserId)) {
  console.error('HTB_USER_ID is not set to a numeric Hack The Box user ID. See .env.example.');
}

app.disable('x-powered-by');
app.use(express.static('public'));

app.get('/HTB', async (request, response) => {
  if (!/^\d+$/.test(htbUserId)) {
    return response.status(500).json({ error: 'Server is missing HTB_USER_ID.' });
  }

  try {
    const headers = {
      accept: 'application/json, text/plain, */*',
      'accept-language': 'en-US,en;q=0.9',
      origin: 'https://app.hackthebox.com',
      referer: 'https://app.hackthebox.com/',
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36 Edg/110.0.1587.63'
    };
    if (htbApiToken) {
      headers.authorization = `Bearer ${htbApiToken}`;
    }

    const htbResponse = await fetch(
      `https://www.hackthebox.com/api/v4/profile/${encodeURIComponent(htbUserId)}`,
      { method: 'GET', headers, signal: AbortSignal.timeout(10000) }
    );

    if (!htbResponse.ok) {
      console.error(`Hack The Box API answered ${htbResponse.status}`);
      return response.status(502).json({ error: 'Hack The Box API request failed.' });
    }

    const data = await htbResponse.json();
    return response.json(data);
  } catch (err) {
    console.error('Hack The Box API request failed:', err.message);
    return response.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(port, () => {
  console.log(`HTB status web listening at http://localhost:${port}`);
});
