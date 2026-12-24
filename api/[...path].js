'use strict';
/* global Headers, fetch */
const { Readable } = require('node:stream');
const HOP_BY_HOP = new Set(['connection','keep-alive','proxy-authenticate','proxy-authorization','te','trailer','transfer-encoding','upgrade','host']);
module.exports = async function handler(req, res) {
  const backend = String(process.env.BACKEND_URL || '').trim().replace(/\\/+$/, '');
  if (!backend) { res.statusCode=503; res.setHeader('content-type','application/json; charset=utf-8'); res.end(JSON.stringify({error:'You-Studio backend is not connected yet.',code:'BACKEND_NOT_CONFIGURED',setup:'Set BACKEND_URL in Vercel Project Settings → Environment Variables to the public HTTPS URL of the You-Studio backend.'})); return; }
  let target; try { target = new URL(req.url, backend); if (target.origin !== new URL(backend).origin) throw new Error('Invalid proxy target'); } catch { res.statusCode=400; res.end('Invalid backend URL'); return; }
  const headers = new Headers();
  for (const [name,value] of Object.entries(req.headers)) { if (HOP_BY_HOP.has(name.toLowerCase()) || value == null) continue; headers.set(name, Array.isArray(value) ? value.join(', ') : value); }
  headers.set('x-forwarded-host', req.headers.host || ''); headers.set('x-forwarded-proto','https');
  const method=String(req.method || 'GET').toUpperCase(); const options={method,headers,redirect:'manual'};
  if (!['GET','HEAD'].includes(method)) { options.body=req; options.duplex='half'; }
  try { const upstream=await fetch(target,options); res.statusCode=upstream.status; upstream.headers.forEach((value,name)=>{ if(!HOP_BY_HOP.has(name.toLowerCase()) && name.toLowerCase()!=='content-length') res.setHeader(name,value); }); if(!upstream.body || method==='HEAD'){res.end();return;} Readable.fromWeb(upstream.body).pipe(res); }
  catch(error){ console.error('You-Studio backend proxy failed:',error.message); if(!res.headersSent){res.statusCode=502;res.setHeader('content-type','application/json; charset=utf-8');res.end(JSON.stringify({error:'You-Studio backend is unreachable.',code:'BACKEND_UNREACHABLE'}));}else res.destroy(error); }
}
