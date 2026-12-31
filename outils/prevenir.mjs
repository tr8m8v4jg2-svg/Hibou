// Prévient chaque appareil inscrit que les missives du jour sont prêtes, à l'heure du réveil.
// Lancé par .github/workflows/prevenir.yml dès que les missives du matin sont publiées.
// Aucune dépendance : seulement ce que Node fournit.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const HEURE = { h: 6, m: 30 };
const SITE = 'https://tr8m8v4jg2-svg.github.io/Hibou/';
const LISTE = 'https://firestore.googleapis.com/v1/projects/hibou-83edf/databases/(default)/documents/villes?key=AIzaSyDG8t0WFwI6PZ7nxK7rGV3n8rLJIhxsrcc&pageSize=100&mask.fieldPaths=avis';
const { subtle } = globalThis.crypto;
const b64 = x => Buffer.from(x).toString('base64url');
const oct = s => Buffer.from(s, 'base64url');
const brute = j => Buffer.concat([Buffer.from([4]), oct(j.x), oct(j.y)]);
const publique = r => subtle.importKey('raw', r, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
async function hkdf(secret, salt, info, taille) {
  const k = await subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits']);
  return Buffer.from(await subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info: Buffer.from(info) }, k, taille * 8));
}

/* ---------- Heure de Paris (été comme hiver) ---------- */
export function paris(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { jour: `${p.year}-${p.month}-${p.day}`, secondes: +p.hour * 3600 + +p.minute * 60 + +p.second };
}
// Que faire à cet instant ? { attendre: secondes } ou { sauter: raison }
export function decider(maintenant, dateMissives, dejaPubliees) {
  const p = paris(maintenant), cible = HEURE.h * 3600 + HEURE.m * 60;
  if (dateMissives !== p.jour) return { sauter: `missives du ${dateMissives}, pas du jour` };
  if (p.secondes <= cible) return { attendre: cible - p.secondes };
  if (p.secondes > cible + 300 && dejaPubliees) return { sauter: 'simple correction dans la journée' };
  if (p.secondes > 12 * 3600) return { sauter: 'trop tard dans la journée' };
  return { attendre: 0 };
}
export function message(jour) {
  const date = new Date(jour + 'T12:00:00Z').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  return { titre: 'Le hibou est arrivé', texte: `Vos missives du ${date} vous attendent. Touchez pour les lire.` };
}

/* ---------- Adresse d'envoi de l'appareil, chiffrée par l'appli ---------- */
export async function ouvrir(boite, colis) {
  const o = oct(colis), eph = o.subarray(0, 65), iv = o.subarray(65, 77);
  const priv = await subtle.importKey('jwk', boite, { name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
  const z = await subtle.deriveBits({ name: 'ECDH', public: await publique(eph) }, priv, 256);
  const k = await subtle.importKey('raw', await hkdf(z, eph, 'hibou-avis', 32), 'AES-GCM', false, ['decrypt']);
  return JSON.parse(Buffer.from(await subtle.decrypt({ name: 'AES-GCM', iv }, k, o.subarray(77))).toString());
}

/* ---------- Envoi « web push » (RFC 8291 et 8292) ---------- */
export async function chiffrer(abo, texte) {
  const ua = oct(abo.keys.p256dh), salt = crypto.getRandomValues(new Uint8Array(16));
  const e = await subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const as = Buffer.from(await subtle.exportKey('raw', e.publicKey));
  const z = await subtle.deriveBits({ name: 'ECDH', public: await publique(ua) }, e.privateKey, 256);
  const ikm = await hkdf(z, oct(abo.keys.auth), Buffer.concat([Buffer.from('WebPush: info\0'), ua, as]), 32);
  const cle = await subtle.importKey('raw', await hkdf(ikm, salt, 'Content-Encoding: aes128gcm\0', 16), 'AES-GCM', false, ['encrypt']);
  const iv = await hkdf(ikm, salt, 'Content-Encoding: nonce\0', 12);
  const corps = await subtle.encrypt({ name: 'AES-GCM', iv }, cle, Buffer.concat([Buffer.from(texte), Buffer.from([2])]));
  const taille = Buffer.alloc(4); taille.writeUInt32BE(4096);
  return Buffer.concat([salt, taille, Buffer.from([65]), as, Buffer.from(corps)]);
}
export async function autorisation(vapid, endpoint) {
  const cle = await subtle.importKey('jwk', vapid, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const t = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: SITE }));
  return `vapid t=${t}.${b64(await subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, cle, Buffer.from(t)))}, k=${b64(brute(vapid))}`;
}
// Seulement les services de notification connus : la liste publique ne peut pas nous envoyer ailleurs.
export const serviceConnu = u => { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(x.hostname); } catch (e) { return false; } };
async function envoyer(vapid, abo, msg) {
  for (let essai = 1; ; essai++) {
    let statut = 0;
    try {
      const r = await fetch(abo.endpoint, { method: 'POST', body: await chiffrer(abo, JSON.stringify(msg)), signal: AbortSignal.timeout(15000),
        headers: { Authorization: await autorisation(vapid, abo.endpoint), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '14400', Urgency: 'high' } });
      statut = r.status;
      if (!r.ok) console.log('Réponse', statut, (await r.text()).slice(0, 200));
    } catch (e) { console.log('Envoi impossible :', e.name); }
    if ((statut && statut !== 429 && statut < 500) || essai === 3) return statut;
    await new Promise(ok => setTimeout(ok, essai * 5000));
  }
}
async function appareils(boite) {
  const r = await fetch(LISTE, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('Liste des appareils illisible (' + r.status + ').');
  const l = [];
  for (const d of (await r.json()).documents || []) for (const v of (d.fields?.avis?.arrayValue?.values || []).slice(0, 6)) {
    try { const a = await ouvrir(boite, v.stringValue); if (serviceConnu(a.endpoint)) l.push(a); } catch (e) { console.log('Une inscription illisible, ignorée.'); }
  }
  return [...new Map(l.map(a => [a.endpoint, a])).values()];
}

async function principal() {
  if (!process.env.HIBOU_NOTIF) throw new Error("La clé HIBOU_NOTIF n'est pas encore enregistrée dans les réglages du dépôt.");
  const { vapid, boite } = JSON.parse(process.env.HIBOU_NOTIF);
  const essai = process.env.ESSAI === 'true';
  const jour = JSON.parse(readFileSync('data/missives.json', 'utf8')).date;
  if (!essai) {
    let avant = null; try { avant = JSON.parse(execFileSync('git', ['show', 'HEAD~1:data/missives.json'], { encoding: 'utf8' })).date; } catch (e) {}
    const d = decider(new Date(), jour, avant === jour);
    if (d.sauter) return console.log('Pas de notification :', d.sauter);
    console.log(`Missives prêtes. Envoi dans ${Math.round(d.attendre / 60)} min.`);
    await new Promise(ok => setTimeout(ok, d.attendre * 1000));
  }
  const l = await appareils(boite), msg = message(paris().jour);
  const s = await Promise.all(l.map(a => envoyer(vapid, a, msg)));
  const ok = s.filter(x => x >= 200 && x < 300).length, partis = s.filter(x => x === 404 || x === 410).length;
  console.log(`${ok} appareil(s) prévenu(s) sur ${l.length}, à ${new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris' })}.`);
  if (ok + partis < l.length) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await principal();
