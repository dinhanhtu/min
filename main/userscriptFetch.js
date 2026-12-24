/*
Userscripts run as the page, so the page's CSP (github.com's connect-src, for one) blocks them from reaching a
helper on this machine. This relays their requests from the main process, but only to origins the user listed in
the userscriptFetchOrigins setting: any site can fire the same event, so an open relay would let it read localhost.
*/

const USERSCRIPT_FETCH_TIMEOUT_MS = 120000

ipc.handle('userscriptFetch', async function (e, req) {
  var url = new URL(req.url)
  var allowed = settings.get('userscriptFetchOrigins') || []
  if (settings.get('userscriptsEnabled') !== true || !allowed.includes(url.origin)) {
    throw new Error('Origin not allowed for userscript requests: ' + url.origin)
  }

  var method = req.method === 'POST' ? 'POST' : 'GET'
  var res = await fetch(url.href, {
    method: method,
    headers: req.headers,
    body: method === 'POST' ? req.body : undefined,
    signal: AbortSignal.timeout(USERSCRIPT_FETCH_TIMEOUT_MS)
  })
  return { status: res.status, body: await res.text() }
})
