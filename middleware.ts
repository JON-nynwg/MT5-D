// Password gate for MT5 Desk (Vercel Routing Middleware).
// Set SITE_PASSWORD in Vercel > Settings > Environment Variables, then redeploy.

// Needed to install the app to a home screen; they contain nothing private.
const PUBLIC = ['/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];
const COOKIE = 'desk_auth';

async function hash(text: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('desk:' + text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

function loginPage(message: string) {
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sign in</title>
<style>body{font:16px system-ui;display:grid;place-items:center;min-height:90vh;margin:0;background:#111;color:#eee}
form{display:grid;gap:12px;width:260px}input,button{font:inherit;padding:12px;border-radius:8px;border:1px solid #444}
button{background:#2979ff;color:#fff;border:0}</style>
<form method="post" action="/__login">
<label for="p">Enter password</label>
<input id="p" name="password" type="password" autocomplete="current-password" required autofocus>
<button>Unlock</button>
<div>${message}</div>
</form>`,
    { status: 401, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );
}

export default async function middleware(request: Request) {
  const { pathname } = new URL(request.url);
  if (PUBLIC.includes(pathname)) return;

  // No password configured: stay locked rather than open to everyone.
  const password = process.env.SITE_PASSWORD;
  if (!password) return loginPage('SITE_PASSWORD is not set.');
  const token = await hash(password);

  if (pathname === '/__login' && request.method === 'POST') {
    const form = await request.formData();
    if ((await hash(String(form.get('password')))) !== token) {
      await new Promise((done) => setTimeout(done, 1000)); // slows down guessing
      return loginPage('Wrong password.');
    }
    return new Response(null, {
      status: 303,
      headers: {
        location: '/',
        'set-cookie': `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
      },
    });
  }

  const cookies = (request.headers.get('cookie') || '').split(/;\s*/);
  if (cookies.includes(`${COOKIE}=${token}`)) return; // continue to the site

  return loginPage('');
}
