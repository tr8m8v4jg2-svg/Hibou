'use strict';
const APP_VERSION = '0.26123101';

/* ---------- Catalogue des thèmes ---------- */
const FAMILLES = [
  ['À la une', [['essentiel',"L'essentiel du jour"],['titres','Les grands titres']]],
  ['International', [['europe','Europe'],['ameriques','Amériques'],['afrique','Afrique'],['asie','Asie'],['moyen-orient','Moyen-Orient'],['geopolitique','Géopolitique'],['defense','Défense']]],
  ['France', [['politique','Politique'],['societe','Société'],['justice','Justice'],['education','Éducation'],['sante-publique','Santé publique'],['transports','Transports']]],
  ['Ma région', [['haute-saone','Haute-Saône'],['franche-comte','Franche-Comté'],['doubs','Doubs'],['agenda','Agenda du week-end']]],
  ['Économie', [['economie','Conjoncture'],['entreprises','Entreprises'],['bourse','Bourse et marchés'],['emploi','Emploi'],['consommation','Consommation'],['immobilier','Immobilier'],['energie','Énergie'],['agriculture','Agriculture']]],
  ['Automobile', [['auto-marche','Marché et immatriculations'],['stellantis','Stellantis'],['auto-normes','Normes et réglementation'],['auto-electrique','Électrique'],['auto-chine','Constructeurs chinois'],['auto-essais','Essais et nouveautés'],['moto','Moto'],['f1','Formule 1']]],
  ['Mon argent', [['impots','Impôts'],['retraite','Retraite'],['epargne','Épargne'],['prix','Prix et carburant'],['droits','Droits et démarches']]],
  ['Sciences et techno', [['tech','Technologie'],['ia','Intelligence artificielle'],['espace','Espace'],['sante','Santé et médecine'],['climat','Climat'],['environnement','Environnement']]],
  ['Culture', [['cinema','Cinéma'],['series','Séries'],['musique','Musique'],['livres','Livres'],['expositions','Expositions'],['theatre','Théâtre'],['patrimoine','Patrimoine']]],
  ['Sport', [['football','Football'],['rugby','Rugby'],['tennis','Tennis'],['cyclisme','Cyclisme'],['basket','Basket'],['handball','Handball'],['ski','Ski'],['sports-meca','Sports mécaniques']]],
  ['Loisirs', [['jeux-video','Jeux vidéo'],['cuisine','Cuisine'],['voyage','Voyage'],['jardin','Jardin'],['bricolage','Bricolage'],['animaux','Animaux'],['mode','Mode']]],
  ['Les petits plus', [['histoire',"Ce jour-là dans l'histoire"],['mot-du-jour','Le mot du jour'],['saviez-vous','Le saviez-vous ?'],['insolite','Insolite'],['citation','Une citation du jour']]]
];
// Anciens identifiants de thèmes, remplacés par les nouvelles rubriques.
const ANCIENS = { france: 'politique', industrie: 'entreprises', sciences: 'tech' };
const FACONS = [['bref', 'Bref'], ['detaille', 'Détaillé'], ['analyse', 'Analyse']];
const NOM_THEME = Object.fromEntries(FAMILLES.flatMap(f => f[1]));

/* ---------- Les quatre maisons (inventées pour Hibou) ---------- */
const MAISONS = {
  aube: { nom: "Maison de l'Aube", devise: 'Premiers levés, premiers informés', c1: '#d9735a', c2: '#8c2f39',
    embleme: '<circle cx="37" cy="46" r="11" fill="#fff1c9"/><path d="M14 52 H60" stroke="#fff1c9" stroke-width="2"/><path d="M37 26 v-6 M24 32 l-4 -4 M50 32 l4 -4 M20 44 h-6 M54 44 h6" stroke="#fff1c9" stroke-width="2"/>',
    cris: ["Debout, fier enfant de l'Aube ! Le soleil se lève, et vous avec lui.", "L'Aube vous salue : la journée est à vous avant tout le monde.", "Premier levé du château, le hibou vous a gardé le meilleur."] },
  lune: { nom: 'Maison de la Lune', devise: 'Rêveurs lucides, esprits curieux', c1: '#3a3f8f', c2: '#16123a',
    embleme: '<path d="M44 26 a18 18 0 1 0 6 32 a14 14 0 1 1 -6 -32z" fill="#e9ecff"/><circle cx="24" cy="30" r="1.8" fill="#e9ecff"/><circle cx="52" cy="62" r="1.4" fill="#e9ecff"/>',
    cris: ["La nuit s'achève, gardien de la Lune. Vos rêves laissent place aux nouvelles.", "La Lune veille encore un peu : voici ce qu'elle a vu cette nuit.", "Esprit curieux de la Lune, vos parchemins vous attendent."] },
  chene: { nom: 'Maison du Chêne', devise: 'Patience, racines et bon sens', c1: '#6f5a2e', c2: '#2f4a2a',
    embleme: '<path d="M37 22 C24 28 22 42 30 48 C26 54 30 62 37 64 C44 62 48 54 44 48 C52 42 50 28 37 22z" fill="#d9e8b0"/><path d="M37 30 V70" stroke="#5a3a1a" stroke-width="2"/><ellipse cx="37" cy="72" rx="5" ry="6" fill="#b07a3a"/>',
    cris: ["Bien enraciné, ami du Chêne ? Voici de quoi bien commencer.", "Le vieux Chêne a tout écouté cette nuit, et il vous raconte.", "Solide comme le Chêne : un café, et place aux nouvelles."] },
  comete: { nom: 'Maison de la Comète', devise: "Toujours un temps d'avance", c1: '#6b3fa0', c2: '#2a1650',
    embleme: '<circle cx="46" cy="36" r="7" fill="#fff4d6"/><path d="M41 40 L16 64 M44 42 L24 68 M39 38 L14 58" stroke="#fff4d6" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>',
    cris: ["Toujours en avance, voyageur de la Comète : vos missives sont arrivées.", "La Comète file, et vous avec : voici l'essentiel du jour.", "Un temps d'avance, comme toujours. Le hibou a fait vite pour vous."] }
};
const blasonSVG = (m, taille = 74) => `<svg width="${taille}" height="${taille * 86 / 74}" viewBox="0 0 74 86" aria-hidden="true"><path d="M4 4 H70 V44 C70 66 52 78 37 84 C22 78 4 66 4 44z" fill="${m.c1}" stroke="#f6c96b" stroke-width="2"/><path d="M4 4 H37 V84 C22 78 4 66 4 44z" fill="${m.c2}" opacity=".55"/>${m.embleme}</svg>`;

/* ---------- Réglages (sur ce téléphone pour l'instant) ---------- */
const CLE = 'hibou.reglages';
function lire() { try { return JSON.parse(localStorage.getItem(CLE)) || null; } catch (e) { return null; } }
function ecrire(r) { try { localStorage.setItem(CLE, JSON.stringify(r)); } catch (e) {} envoyerPlusTard(); }
let R = lire();
function migrer(r) {
  if (!r || !Array.isArray(r.themes)) return r;
  const ok = new Set(FAMILLES.flatMap(f => f[1].map(x => x[0])));
  r.themes = [...new Set(r.themes.map(t => ANCIENS[t] || t))].filter(t => ok.has(t));
  if (!r.facon) r.facon = 'detaille';
  return r;
}
R = migrer(R);

/* ---------- Outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cleVille = n => String(n || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
async function json(url, ms = 8000) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms);
  try { const r = await fetch(url, { signal: c.signal, cache: 'no-store' }); if (!r.ok) throw new Error(r.status); return await r.json(); }
  finally { clearTimeout(t); }
}
const aujourdhui = () => new Date().toISOString().slice(0, 10);
const nuit = () => { const h = new Date().getHours(); return h < 6 || h >= 19; };
const HIBOU_SVG = '<svg width="86" height="86" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="58" rx="30" ry="34" fill="#8b6a3e"/><ellipse cx="50" cy="66" rx="19" ry="22" fill="#d9b98a"/><path d="M22 34 L30 18 L38 30 Z M78 34 L70 18 L62 30 Z" fill="#8b6a3e"/><circle cx="38" cy="44" r="12" fill="#f6ead0"/><circle cx="62" cy="44" r="12" fill="#f6ead0"/><circle cx="38" cy="44" r="6.5" fill="#26215c"/><circle cx="62" cy="44" r="6.5" fill="#26215c"/><circle cx="40" cy="42" r="2" fill="#fff"/><circle cx="64" cy="42" r="2" fill="#fff"/><path d="M46 52 L50 60 L54 52 Z" fill="#ef9f27"/><rect x="56" y="80" width="30" height="16" rx="2" fill="#f6ead0" transform="rotate(-12 70 88)"/><circle cx="72" cy="86" r="3.5" fill="#a32d2d"/></svg>';
const marque = (droite = '') => `<div class="marque"><span>✦ Hibou</span>${droite}</div>`;
const ORNEMENT = '<svg class="ornement" viewBox="0 0 220 26" aria-hidden="true"><path d="M10 13 H92 M128 13 H210" stroke="#a3741b" stroke-width="1.2"/><path d="M110 2 l5 11 l-5 11 l-5 -11z" fill="#a3741b"/><circle cx="100" cy="13" r="2.5" fill="#a3741b"/><circle cx="120" cy="13" r="2.5" fill="#a3741b"/></svg>';

/* ---------- Décors dessinés ---------- */
function ciel(id, aube) {
  return aube
    ? `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120e34"/><stop offset=".45" stop-color="#2c2468"/><stop offset=".75" stop-color="#8a4f7a"/><stop offset=".9" stop-color="#e48a55"/><stop offset="1" stop-color="#f7c46b"/></linearGradient>`
    : `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070520"/><stop offset=".6" stop-color="#1a1546"/><stop offset="1" stop-color="#2c2468"/></linearGradient>`;
}
const ETOILES = '<g fill="#fff"><circle cx="30" cy="40" r="1.2"/><circle cx="90" cy="90" r=".9"/><circle cx="150" cy="30" r="1.3"/><circle cx="215" cy="70" r="1"/><circle cx="330" cy="120" r=".8"/><circle cx="60" cy="150" r="1"/><circle cx="250" cy="150" r=".9"/><circle cx="175" cy="120" r="1.1"/><path d="M118 52 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z" fill="#fac775" opacity=".9"/></g>';
const LUNE = '<circle cx="320" cy="60" r="46" fill="url(#halo)"/><path d="M326 40 a22 22 0 1 0 11 41 a17 17 0 1 1 -11 -41z" fill="#fff6d8"/>';
const HALO = '<radialGradient id="halo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>';
const COLLINES = (y, h) => `<path d="M0 ${y + 60} C70 ${y + 32} 130 ${y + 44} 190 ${y + 28} C260 ${y + 12} 320 ${y + 36} 390 ${y + 24} L390 ${h} L0 ${h}z" fill="#3a2550"/>`;
function chateau(y, couleur) {
  // Château original : donjon, tours, fenêtres éclairées, bannières aux couleurs de la maison.
  const f = '#ffcf73', b = 'var(--deep)';
  return `<g transform="translate(0 ${y})">
  <g fill="#120c26">
    <rect x="70" y="40" width="36" height="90"/><path d="M64 40 L88 4 L112 40z"/>
    <rect x="112" y="64" width="120" height="66"/>
    <rect x="150" y="10" width="44" height="120"/><path d="M144 10 L172 -34 L200 10z"/>
    <rect x="238" y="50" width="32" height="80"/><path d="M232 50 L254 18 L276 50z"/>
    <path d="M112 64 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8"/>
  </g>
  <path d="M88 4 v-14 M172 -34 v-14 M254 18 v-12" stroke="#120c26" stroke-width="2"/>
  <path d="M88 -10 l14 4 l-14 4z M172 -48 l16 5 l-16 5z M254 6 l12 4 l-12 4z" fill="${b}"/>
  <g fill="${f}"><rect x="83" y="60" width="8" height="12" rx="4"/><rect x="83" y="88" width="8" height="12" rx="4"/>
  <rect x="166" y="30" width="12" height="18" rx="6"/><rect x="166" y="66" width="12" height="16" rx="6"/>
  <rect x="128" y="84" width="7" height="11" rx="3.5"/><rect x="200" y="84" width="7" height="11" rx="3.5"/><rect x="250" y="70" width="8" height="12" rx="4"/></g>
  <path d="M160 130 v-22 a12 12 0 0 1 24 0 v22z" fill="#2a1a10"/>
  <rect x="152" y="86" width="40" height="20" fill="${b}" opacity=".9"/><path d="M152 106 l10 8 l10 -8 l10 8 l10 -8" fill="${b}" opacity=".9"/>
  </g>`;
}
function sceneMatin(hauteur = 300) {
  const aube = !nuit();
  return `<svg class="decor" viewBox="0 0 390 ${hauteur}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${ciel('cm', aube)}${HALO}</defs>
  <rect width="390" height="${hauteur}" fill="url(#cm)"/>${ETOILES}${aube ? '' : LUNE}${COLLINES(hauteur - 110, hauteur)}<g transform="translate(70 ${hauteur - 150}) scale(.72)">${chateau(0)}</g><path d="M0 ${hauteur - 40} C90 ${hauteur - 60} 200 ${hauteur - 35} 390 ${hauteur - 58} L390 ${hauteur} L0 ${hauteur}z" fill="#1c1236"/></svg>`;
}
function sceneArrivee() {
  const aube = !nuit();
  return `<svg class="decor" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${ciel('ca', aube)}${HALO}</defs>
  <rect width="390" height="844" fill="url(#ca)"/>${ETOILES}<g transform="translate(0 110)">${ETOILES}</g>${LUNE}${COLLINES(700, 844)}${chateau(660)}<path d="M0 800 C90 780 200 805 390 782 L390 844 L0 844z" fill="#1c1236"/></svg>`;
}
const HIBOU_VOL = `<svg class="vol" viewBox="0 0 300 180" aria-hidden="true"><defs><linearGradient id="aile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a8804c"/><stop offset="1" stop-color="#5e4123"/></linearGradient></defs>
<g class="ailes"><path d="M142 54 C90 -10 20 0 -10 20 C30 18 55 30 70 42 C40 38 22 50 10 62 C50 54 80 60 110 70z" fill="url(#aile)"/>
<path d="M158 54 C210 -10 280 0 310 20 C270 18 245 30 230 42 C260 38 278 50 290 62 C250 54 220 60 190 70z" fill="url(#aile)"/></g>
<g transform="translate(150 60)"><ellipse cx="0" cy="8" rx="34" ry="42" fill="#8b6a3e"/><ellipse cx="0" cy="20" rx="22" ry="28" fill="#dcc196"/>
<path d="M-8 10 q4 3 8 0 M2 20 q4 3 8 0 M-12 26 q4 3 8 0 M-4 34 q4 3 8 0" stroke="#a8804c" stroke-width="2" fill="none"/>
<path d="M-30 -24 L-22 -46 L-12 -30z M30 -24 L22 -46 L12 -30z" fill="#7a5a32"/>
<circle cx="-13" cy="-14" r="13" fill="#f6ead0"/><circle cx="13" cy="-14" r="13" fill="#f6ead0"/><circle cx="-13" cy="-14" r="7" fill="#1a1236"/><circle cx="13" cy="-14" r="7" fill="#1a1236"/>
<circle cx="-10" cy="-17" r="2.4" fill="#fff"/><circle cx="16" cy="-17" r="2.4" fill="#fff"/><path d="M-4 -4 L0 6 L4 -4z" fill="#ef9f27"/>
<g transform="translate(-26 46) rotate(-8)"><rect width="52" height="34" rx="2" fill="#f6ead0" stroke="#c9a76a"/><path d="M0 0 L26 18 L52 0" fill="none" stroke="#c9a76a"/><circle cx="26" cy="20" r="7" fill="var(--deep)"/></g></g></svg>`;

/* ---------- Compte (Firebase, sans bibliothèque) ---------- */
const FB = { apiKey: 'AIzaSyDG8t0WFwI6PZ7nxK7rGV3n8rLJIhxsrcc', projectId: 'hibou-83edf' };
const CLE_S = 'hibou.session';
let S = (() => { try { return JSON.parse(localStorage.getItem(CLE_S)) || null; } catch (e) { return null; } })();
const garderS = s => { S = s; try { s ? localStorage.setItem(CLE_S, JSON.stringify(s)) : localStorage.removeItem(CLE_S); } catch (e) {} };
const FB_ERR = { EMAIL_EXISTS: "Cette adresse a déjà un compte : touchez « J'ai déjà un compte ».", INVALID_LOGIN_CREDENTIALS: 'E-mail ou mot de passe incorrect.', INVALID_PASSWORD: 'E-mail ou mot de passe incorrect.', EMAIL_NOT_FOUND: 'E-mail ou mot de passe incorrect.', WEAK_PASSWORD: 'Mot de passe trop court (6 caractères minimum).', INVALID_EMAIL: 'Adresse e-mail invalide.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Trop d\'essais : réessayez dans quelques minutes.', MISSING_PASSWORD: 'Saisissez le mot de passe.', USER_DISABLED: 'Ce compte est désactivé.' };
async function fbPost(url, body) {
  let r; try { r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); } catch (e) { throw new Error('Pas de connexion internet.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const code = ((j.error && j.error.message) || '').split(' ')[0]; throw new Error(FB_ERR[code] || 'Erreur de connexion (' + (code || r.status) + ').'); }
  return j;
}
const idt = (chemin, corps) => fbPost('https://identitytoolkit.googleapis.com/v1/accounts:' + chemin + '?key=' + FB.apiKey, corps);
const jeton = (j, s = {}) => ({ ...s, uid: j.localId || j.user_id || s.uid, email: j.email || s.email, idToken: j.idToken || j.id_token, refresh: j.refreshToken || j.refresh_token || s.refresh, exp: Date.now() + (+(j.expiresIn || j.expires_in) || 3600) * 1000 });
async function jetonValide() {
  if (!S) throw new Error('Non connecté');
  if (S.idToken && Date.now() < S.exp - 60000) return S;
  const j = await fbPost('https://securetoken.googleapis.com/v1/token?key=' + FB.apiKey, { grant_type: 'refresh_token', refresh_token: S.refresh });
  garderS(jeton(j, S)); return S;
}
const docUrl = uid => `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/utilisateurs/${uid}`;
async function lireCompte() {
  const s = await jetonValide();
  const r = await fetch(docUrl(s.uid), { headers: { Authorization: 'Bearer ' + s.idToken } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Lecture impossible (' + r.status + ').');
  const d = await r.json();
  try { return JSON.parse(d.fields.reglages.stringValue); } catch (e) { return null; }
}
let envoiT = null;
function envoyerPlusTard() { if (!S) return; clearTimeout(envoiT); envoiT = setTimeout(() => envoyerCompte().catch(() => {}), 800); }
async function envoyerCompte() {
  if (!S || !R) return;
  const s = await jetonValide();
  await fetch(docUrl(s.uid), { method: 'PATCH', headers: { Authorization: 'Bearer ' + s.idToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { reglages: { stringValue: JSON.stringify(R) }, maj: { timestampValue: new Date().toISOString() } } }) });
  // Ce que le hibou doit préparer chaque matin : villes, rubriques et façon de lire (aucun nom ni adresse).
  const villes = [R.ville, ...(R.autres || [])].filter(Boolean).map(v => ({ mapValue: { fields: { nom: { stringValue: v.nom }, cp: { stringValue: v.cp || '' }, lat: { doubleValue: +v.lat || 0 }, lon: { doubleValue: +v.lon || 0 } } } }));
  await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/villes/${s.uid}?${['villes', 'themes', 'facon', 'enfants', 'maj'].map(c => 'updateMask.fieldPaths=' + c).join('&')}`, { method: 'PATCH', headers: { Authorization: 'Bearer ' + s.idToken, 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { villes: { arrayValue: { values: villes } }, themes: { arrayValue: { values: (R.themes || []).map(t => ({ stringValue: t })) } }, facon: { stringValue: R.facon || 'detaille' }, enfants: { booleanValue: !!R.enfants }, maj: { timestampValue: new Date().toISOString() } } }) }).catch(() => {});
}
/* ---------- Notification de 6 h 30 ---------- */
// L'adresse d'envoi de l'appareil est chiffrée ici : seul le programme du matin peut l'ouvrir.
const AVIS = { vapid: 'BBrybb_gZUu6s4xVelojv8ONb9ecJyXYLlcXvmBmTgkuB8IfotAMhhP4AE5xe-dxSHFJKLnJJy28FB4abfEAcn8', boite: 'BJHUxndtATq4BPUAokclYyzojhemziycEEYAN-w_L5MAIJ_ChGww-__6J8SQVzFRX4tCcEkdmigEPjrLoTOu2mI' };
const CLE_A = 'hibou.avis';
const avisLocal = () => { try { return JSON.parse(localStorage.getItem(CLE_A)) || {}; } catch (e) { return {}; } };
const garderAvis = a => { try { localStorage.setItem(CLE_A, JSON.stringify(a)); } catch (e) {} };
const avisPossible = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const octets = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const enB64 = o => btoa(String.fromCharCode(...o)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function chiffrerAvis(objet) {
  const C = crypto.subtle, courbe = { name: 'ECDH', namedCurve: 'P-256' };
  const e = await C.generateKey(courbe, true, ['deriveBits']), eph = new Uint8Array(await C.exportKey('raw', e.publicKey));
  const z = await C.deriveBits({ name: 'ECDH', public: await C.importKey('raw', octets(AVIS.boite), courbe, false, []) }, e.privateKey, 256);
  const k = await C.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: eph, info: new TextEncoder().encode('hibou-avis') }, await C.importKey('raw', z, 'HKDF', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await C.encrypt({ name: 'AES-GCM', iv }, k, new TextEncoder().encode(JSON.stringify(objet))));
  return enB64(new Uint8Array([...eph, ...iv, ...c]));
}
// Un compte peut avoir plusieurs appareils : chacun garde sa propre inscription.
async function inscrireAvis(colis) {
  const s = await jetonValide(), a = avisLocal();
  const url = `https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/villes/${s.uid}`;
  const l = await fetch(url, { headers: { Authorization: 'Bearer ' + s.idToken }, cache: 'no-store' });
  if (!l.ok && l.status !== 404) throw new Error('réseau');
  const d = l.ok ? await l.json() : {};
  const autres = (((d.fields || {}).avis || {}).arrayValue || {}).values || [];
  const values = autres.filter(v => v.stringValue !== a.colis).concat(colis ? [{ stringValue: colis }] : []).slice(-6);
  const r = await fetch(url + '?updateMask.fieldPaths=avis', { method: 'PATCH', headers: { Authorization: 'Bearer ' + s.idToken, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { avis: { arrayValue: { values } } } }) });
  if (!r.ok) throw new Error('réseau');
}
async function activerAvis() {
  if (!avisPossible()) throw new Error("Ouvrez Hibou depuis son icône sur l'écran d'accueil, puis réessayez.");
  // La demande doit partir du toucher lui-même : rien avant cette ligne.
  if (await Notification.requestPermission() !== 'granted') throw new Error("Les notifications sont bloquées. Sur iPhone : Réglages, Notifications, Hibou, puis « Autoriser ».");
  try {
    const reg = await navigator.serviceWorker.ready;
    const abo = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: octets(AVIS.vapid) });
    const colis = await chiffrerAvis(abo.toJSON());
    await inscrireAvis(colis);
    garderAvis({ actif: true, colis, adresse: abo.endpoint });
  } catch (e) { throw new Error("Le hibou n'a pas pu noter votre demande. Vérifiez la connexion, puis réessayez."); }
}
async function couperAvis() {
  try { await inscrireAvis(null); } catch (e) { throw new Error("Le hibou n'a pas pu noter votre demande. Vérifiez la connexion, puis réessayez."); }
  garderAvis({ vu: true });
  try { const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (abo) await abo.unsubscribe(); } catch (e) {}
}
// Au démarrage : si le téléphone a changé d'adresse d'envoi, on la remplace sans rien demander.
async function verifierAvis() {
  const a = avisLocal(); if (!S || !a.actif || !avisPossible()) return;
  try {
    if (Notification.permission !== 'granted') { await inscrireAvis(null); garderAvis({}); return; }
    const abo = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (!abo || abo.endpoint !== a.adresse) await activerAvis();
  } catch (e) {}
}
function inviterAvis() {
  const a = avisLocal(), z = $('#avis'); if (!z || a.actif || a.vu || !avisPossible()) return;
  z.innerHTML = `<div class="invite"><p class="titre-invite">Être prévenu à 6 h 30 ?</p><p>Chaque matin, une notification vous dit que vos missives sont prêtes. Un toucher ouvre la lettre.</p>
  <div class="choix-invite"><button class="btn btn-maison" id="avisOui">Me prévenir</button><button class="btn-lien" id="avisNon">Non merci</button></div><p class="erreur" id="avisErr" hidden></p></div>`;
  $('#avisNon').onclick = () => { garderAvis({ vu: true }); z.innerHTML = ''; };
  $('#avisOui').onclick = async () => {
    const b = $('#avisOui'), err = $('#avisErr'); b.disabled = true; err.hidden = true;
    try { await activerAvis(); z.innerHTML = '<p class="bandeau">C\'est noté : le hibou vous préviendra à 6 h 30.</p>'; }
    catch (e) { err.textContent = e.message; err.hidden = false; b.disabled = false; }
  };
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'matin') { if (location.hash === '#matin') afficher(); else aller('matin'); } });
function pageConnexion() {
  let creer = false;
  const rendre = () => {
    $('#app').innerHTML = `${marque()}
    <div class="centre" style="margin-top:22px">${HIBOU_SVG}<h2 style="margin-top:8px">${creer ? 'Entrez au château' : 'Bon retour au château'}</h2>
    <p class="muted petit" style="margin-top:6px;line-height:1.5">${creer ? 'Créez votre compte : vos réglages vous suivront sur tous vos appareils.' : 'Connectez-vous pour retrouver votre maison et votre grimoire.'}</p></div>
    <label for="mail">Adresse e-mail</label><input type="text" id="mail" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false">
    <label for="mdp">Mot de passe${creer ? ' (6 caractères minimum)' : ''}</label><input type="password" id="mdp" autocomplete="${creer ? 'new-password' : 'current-password'}">
    <p class="erreur" id="err" hidden></p>
    <button class="btn btn-or" id="go" style="margin-top:22px">${creer ? 'Créer mon compte' : 'Se connecter'}</button>
    <button class="btn btn-lien" id="bascule" style="margin-top:8px">${creer ? "J'ai déjà un compte" : 'Créer un compte'}</button>
    ${creer ? '' : '<button class="btn btn-lien" id="oubli">Mot de passe oublié</button>'}
    <p class="note centre">Votre adresse sert uniquement à vous reconnecter. Hibou n'envoie aucune publicité.</p>
    <p class="signature">Joris by Claude</p>`;
    const err = m => { const e = $('#err'); e.textContent = m; e.hidden = false; };
    $('#bascule').onclick = () => { creer = !creer; rendre(); };
    const o = $('#oubli'); if (o) o.onclick = async () => {
      const mail = $('#mail').value.trim(); if (!mail) return err('Indiquez votre adresse e-mail, puis touchez à nouveau « Mot de passe oublié ».');
      try { await idt('sendOobCode', { requestType: 'PASSWORD_RESET', email: mail }); err('Un e-mail vous a été envoyé pour choisir un nouveau mot de passe.'); } catch (e) { err(e.message); }
    };
    $('#go').onclick = async () => {
      const email = $('#mail').value.trim(), password = $('#mdp').value, b = $('#go');
      if (!email || !password) return err('Indiquez votre adresse e-mail et votre mot de passe.');
      b.disabled = true; b.textContent = 'Le pont-levis s\'abaisse…';
      try {
        garderS(jeton(await idt(creer ? 'signUp' : 'signInWithPassword', { email, password, returnSecureToken: true })));
        const distant = await lireCompte().catch(() => null);
        if (distant) { R = migrer(distant); try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {} }
        else if (R) await envoyerCompte().catch(() => {});
        location.hash = ''; afficher();
      } catch (e) { err(e.message); b.disabled = false; b.textContent = creer ? 'Créer mon compte' : 'Se connecter'; }
    };
  };
  rendre();
}
async function deconnexion() {
  if (avisLocal().actif) await couperAvis().catch(() => {});
  garderS(null); R = null; try { localStorage.removeItem(CLE); } catch (e) {} location.hash = ''; afficher(); }
// Au démarrage : on récupère les réglages du compte s'ils sont plus récents (autre appareil).
async function synchroDepart() {
  if (!S) return;
  try { const d = await lireCompte(); if (d && JSON.stringify(d) !== JSON.stringify(R)) { const vu = R && R.vuLe; R = migrer({ ...d, vuLe: vu || d.vuLe }); try { localStorage.setItem(CLE, JSON.stringify(R)); } catch (e) {} } } catch (e) {}
}

/* ---------- Navigation ---------- */
function aller(page) { location.hash = page; }
window.addEventListener('hashchange', afficher);
function appliquerMaison() { document.body.dataset.maison = (R && R.maison) || ''; }
function afficher() {
  arreterVoix(); appliquerMaison();
  const main = $('#app'); main.className = '';
  const p = location.hash.slice(1);
  if (!S) return pageConnexion();
  if (!R) return pageAccueil();
  if (!R.maison || p === 'maison') return pageMaison();
  if (!R.themes || !R.themes.length || p === 'grimoire') return pageGrimoire();
  if (p === 'partage') return pagePartage();
  return pageMatin();
}

/* ---------- Première ouverture ---------- */
function pageAccueil() {
  const d = { prenom: '', ville: null, suivreVille: true, voix: true, enfants: false, themes: [], precisions: '' };
  $('#app').innerHTML = `${marque()}
  <div class="centre" style="margin-top:18px">${HIBOU_SVG}<h2 style="margin-top:8px">Bienvenue au château</h2>
  <p class="muted petit" style="margin-top:6px">Le hibou doit d'abord faire votre connaissance.</p></div>
  <label for="prenom">Comment votre hibou doit-il vous appeler ?</label>
  <input type="text" id="prenom" autocomplete="given-name" maxlength="30">
  <label for="ville">Votre ville</label>
  <input type="text" id="ville" autocomplete="off" placeholder="Chariez">
  <div class="suggestions" id="sugg"></div>
  ${inter('suivre', 'Suivre ma ville automatiquement', "À chaque ouverture, Hibou note seulement le nom de la ville où vous êtes, pour la météo et les infos locales. Jamais la position exacte.", true)}
  ${inter('voix', 'Lecture à voix haute', 'Le hibou lit ses missives quand vous décachetez sa lettre.', true)}
  ${inter('enfants', "J'ai des enfants à préparer pour l'école", "Le hibou ajoute un conseil d'habillement pour eux, selon la météo du matin et de la sortie d'école.", false)}
  <p class="erreur" id="err" hidden></p>
  <button class="btn btn-or" id="go" style="margin-top:24px">Choisir ma maison</button>`;
  brancherInter();
  champVille(v => { d.ville = v; });
  $('#go').onclick = () => {
    d.prenom = $('#prenom').value.trim();
    d.suivreVille = coche('suivre'); d.voix = coche('voix'); d.enfants = coche('enfants');
    const err = $('#err');
    if (!d.prenom) { err.textContent = 'Indiquez un prénom.'; err.hidden = false; return; }
    if (!d.ville && $('#ville').value.trim().length > 1) d.ville = { nom: $('#ville').value.trim().replace(/\s*\(.*$/, ''), cp: '' };
    if (!d.ville) { err.textContent = 'Indiquez votre ville.'; err.hidden = false; return; }
    R = d; ecrire(R); aller('maison');
  };
}
const coche = id => $('#' + id).getAttribute('aria-checked') === 'true';
function inter(id, titre, desc, on) {
  return `<div class="inter"><div><p>${titre}</p><p>${desc}</p></div><button class="switch" role="switch" id="${id}" aria-checked="${on}" aria-label="${esc(titre)}"></button></div>`;
}
function brancherInter() {
  document.querySelectorAll('.switch').forEach(b => b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'));
}
function champVille(choisir, idChamp = 'ville', idSugg = 'sugg') {
  const champ = $('#' + idChamp), sugg = $('#' + idSugg); let t;
  champ.oninput = () => {
    choisir(null); clearTimeout(t);
    const q = champ.value.trim(); if (q.length < 2) { sugg.innerHTML = ''; return; }
    t = setTimeout(async () => {
      try {
        const l = await json(`https://geo.api.gouv.fr/communes?nom=${encodeURIComponent(q)}&fields=nom,codesPostaux,centre&boost=population&limit=6`);
        sugg.innerHTML = l.map((c, i) => `<button type="button" data-i="${i}">${esc(c.nom)} (${esc((c.codesPostaux || [])[0] || '')})</button>`).join('');
        sugg.querySelectorAll('button').forEach(b => b.onclick = () => {
          const c = l[b.dataset.i];
          const v = { nom: c.nom, cp: (c.codesPostaux || [])[0] || '', lat: c.centre.coordinates[1], lon: c.centre.coordinates[0] };
          champ.value = `${v.nom} (${v.cp})`; sugg.innerHTML = ''; choisir(v);
        });
      } catch (e) { sugg.innerHTML = '<p class="erreur">Recherche impossible pour le moment. Vérifiez la connexion.</p>'; }
    }, 300);
  };
}

/* ---------- Choix de la maison ---------- */
function pageMaison() {
  let choix = R.maison || 'aube';
  const rendre = () => {
    document.body.dataset.maison = choix;
    $('#app').innerHTML = `${marque(R.themes && R.themes.length ? '<button class="btn-lien" id="retour">Retour</button>' : '')}
    <h2 style="margin-top:16px">Choisissez votre maison</h2>
    <p class="muted petit" style="margin-top:6px;line-height:1.5">Elle donne ses couleurs à votre château, et votre hibou vous salue à sa façon.</p>
    <div class="maisons">${Object.entries(MAISONS).map(([id, m]) => `<button class="blason" data-id="${id}" aria-pressed="${id === choix}">${blasonSVG(m)}<p class="nom">${m.nom}</p><p class="dev">${m.devise}</p></button>`).join('')}</div>
    <p class="cri">« ${esc(MAISONS[choix].cris[0])} »</p>
    <button class="btn btn-maison" id="rejoindre" style="margin-top:18px">Rejoindre la ${esc(MAISONS[choix].nom)}</button>`;
    document.querySelectorAll('.blason').forEach(b => b.onclick = () => { choix = b.dataset.id; rendre(); });
    const r = $('#retour'); if (r) r.onclick = () => aller('grimoire');
    $('#rejoindre').onclick = () => { R.maison = choix; ecrire(R); aller(R.themes && R.themes.length ? 'matin' : 'grimoire'); };
  };
  rendre();
}

/* ---------- Grimoire (vieux livre) ---------- */
function pageGrimoire() {
  const choix = new Set(R.themes);
  const main = $('#app'); main.className = 'plein';
  main.innerHTML = `<div class="livre"><div class="couv"><div class="page">
  ${ORNEMENT}<h2 style="margin-top:6px">Mon grimoire</h2>
  <p class="sous">Mes rubriques · <span id="nb"></span></p>
  <p class="famille">⚜ Ma façon de lire</p>
  <div class="facons" role="radiogroup" aria-label="Ma façon de lire">${FACONS.map(([id, nom]) => `<button class="facon" role="radio" data-id="${id}" aria-checked="${(R.facon || 'detaille') === id}">${nom}</button>`).join('')}</div>
  <p class="note-livre" id="noteFacon"></p>
  ${FAMILLES.map(([f, l]) => `<p class="famille">⚜ ${f}</p><div class="chips">${l.map(([id, nom]) => `<button class="chip" data-id="${id}" aria-pressed="${choix.has(id)}">${nom}</button>`).join('')}</div>`).join('')}
  <p class="famille">⚜ Mes précisions</p>
  <textarea id="prec" maxlength="400" aria-label="Mes précisions pour le hibou" placeholder="Je travaille dans l'automobile, je veux les chiffres par canal de vente.">${esc(R.precisions)}</textarea>
  <p class="famille">⚜ Mon logis</p>
  <label for="ville">Ma ville habituelle</label>
  <input type="text" id="ville" autocomplete="off" value="${esc(R.ville.nom + (R.ville.cp ? ' (' + R.ville.cp + ')' : ''))}">
  <div class="suggestions" id="sugg"></div>
  ${inter('suivre', 'Suivre ma ville automatiquement', 'Seul le nom de la ville est noté, pour la météo et les infos locales.', R.suivreVille)}
  <p class="famille">⚜ Autres villes à suivre</p>
  <p class="sous" style="text-align:left">Le hibou vous apporte aussi les nouvelles de ces villes, chaque matin.</p>
  <div id="autres"></div>
  <div id="ajoutVille">
    <input type="text" id="autre" autocomplete="off" placeholder="Ajouter une ville…" aria-label="Ajouter une ville">
    <div class="suggestions" id="suggAutre"></div>
    <input type="text" id="etiquette" maxlength="20" placeholder="Petit mot (facultatif) : le travail, la famille…" aria-label="Petit mot pour cette ville">
    <button class="ajouter" id="ajouter">Ajouter</button>
  </div>
  <p class="note-livre" id="noteAutres">Jusqu'à 3 villes en plus de la vôtre.</p>
  ${inter('voix', 'Lecture à voix haute', 'Le hibou lit ses missives quand vous décachetez sa lettre.', R.voix)}
  ${inter('enfants', "J'ai des enfants à préparer pour l'école", "Un conseil d'habillement pour eux, selon la météo du matin et de la sortie d'école.", !!R.enfants)}
  ${inter('avis6h30', 'Me prévenir à 6 h 30', 'Une notification quand les missives sont prêtes, sur cet appareil.', !!avisLocal().actif)}
  <p class="erreur" id="errAvis" hidden></p>
  <p class="erreur" id="err" hidden></p>
  <button class="sceller" id="sceller">Sceller ✦</button>
  <button class="lien-livre" id="maison">Changer de maison (${esc(MAISONS[R.maison].nom)})</button>
  <button class="lien-livre" id="partager">Partager le sortilège</button>
  <button class="lien-livre" id="sortir">Se déconnecter${S && S.email ? ' (' + esc(S.email) + ')' : ''}</button>
  <p class="signature">Joris by Claude · version ${APP_VERSION}</p>
  </div></div></div>`;
  const nb = () => { $('#nb').textContent = `${choix.size} thème${choix.size > 1 ? 's' : ''}`; };
  nb();
  document.querySelectorAll('.chip').forEach(b => b.onclick = () => {
    const id = b.dataset.id; choix.has(id) ? choix.delete(id) : choix.add(id);
    b.setAttribute('aria-pressed', choix.has(id)); nb();
  });
  brancherInter();
  // Ce réglage agit tout de suite : le téléphone exige que la demande suive le toucher.
  $('#avis6h30').onclick = async () => {
    const b = $('#avis6h30'), err = $('#errAvis'), on = !coche('avis6h30');
    b.setAttribute('aria-checked', on); b.disabled = true; err.hidden = true;
    try { await (on ? activerAvis() : couperAvis()); } catch (e) { b.setAttribute('aria-checked', !on); err.textContent = e.message; err.hidden = false; }
    b.disabled = false;
  };
  let facon = R.facon || 'detaille';
  const NOTES_FACON = { bref: "L'essentiel en quelques lignes par rubrique.", detaille: 'Chaque nouvelle racontée en détail.', analyse: 'Les chiffres décortiqués et le contexte, en plus du détail.' };
  const dessinerFacon = () => { document.querySelectorAll('.facon').forEach(b => b.setAttribute('aria-checked', b.dataset.id === facon)); $('#noteFacon').textContent = NOTES_FACON[facon]; };
  document.querySelectorAll('.facon').forEach(b => b.onclick = () => { facon = b.dataset.id; dessinerFacon(); });
  dessinerFacon();
  let ville = R.ville; champVille(v => { ville = v; });
  // Autres villes à suivre (3 au plus)
  let autres = [...(R.autres || [])], aAjouter = null;
  const dessinerAutres = () => {
    $('#autres').innerHTML = autres.map((v, i) => `<div class="ville-suivie"><span>${esc(v.nom)} <small>${v.cp ? '(' + esc(v.cp) + ')' : ''}${v.etiquette ? ' · ' + esc(v.etiquette) : ''}</small></span><button data-i="${i}" aria-label="Retirer ${esc(v.nom)}">×</button></div>`).join('');
    $('#autres').querySelectorAll('button').forEach(b => b.onclick = () => { autres.splice(+b.dataset.i, 1); dessinerAutres(); });
    $('#ajoutVille').hidden = autres.length >= 3;
    $('#noteAutres').textContent = autres.length >= 3 ? 'Trois villes suivies : retirez-en une pour en ajouter une autre.' : "Jusqu'à 3 villes en plus de la vôtre.";
  };
  dessinerAutres();
  champVille(v => { aAjouter = v; }, 'autre', 'suggAutre');
  $('#ajouter').onclick = () => {
    const e = $('#err');
    if (!aAjouter && $('#autre').value.trim().length > 1) aAjouter = { nom: $('#autre').value.trim().replace(/\s*\(.*$/, ''), cp: '' };
    if (!aAjouter) { e.textContent = 'Tapez une ville, puis choisissez-la dans la liste.'; e.hidden = false; return; }
    if (cleVille(aAjouter.nom) === cleVille((ville || R.ville).nom) || autres.some(v => cleVille(v.nom) === cleVille(aAjouter.nom))) { e.textContent = 'Cette ville est déjà suivie.'; e.hidden = false; return; }
    autres.push({ ...aAjouter, etiquette: $('#etiquette').value.trim() });
    aAjouter = null; $('#autre').value = ''; $('#etiquette').value = ''; dessinerAutres();
  };
  $('#maison').onclick = () => aller('maison');
  $('#partager').onclick = () => aller('partage');
  $('#sortir').onclick = deconnexion;
  $('#sceller').onclick = () => {
    const e = $('#err');
    if (!choix.size) { e.textContent = 'Choisissez au moins un thème.'; e.hidden = false; return; }
    if (!ville && $('#ville').value.trim().length > 1) ville = { nom: $('#ville').value.trim().replace(/\s*\(.*$/, ''), cp: '' };
    if (!ville) { e.textContent = 'Indiquez votre ville.'; e.hidden = false; return; }
    R = { ...R, themes: FAMILLES.flatMap(f => f[1].map(x => x[0])).filter(id => choix.has(id)), precisions: $('#prec').value.trim(), ville,
      suivreVille: coche('suivre'), voix: coche('voix'), enfants: coche('enfants'), autres, facon };
    ecrire(R); aller('matin');
  };
}

/* ---------- Météo ---------- */
const CIEL = c => c === 0 ? 'Ciel dégagé' : c <= 2 ? 'Éclaircies' : c === 3 ? 'Ciel couvert' : c <= 48 ? (c === 48 ? 'Brouillard givrant' : 'Brouillard')
  : c <= 57 ? 'Bruine' : c <= 67 ? 'Pluie' : c <= 77 ? 'Neige' : c <= 82 ? 'Averses' : c <= 86 ? 'Averses de neige' : 'Orages';
function position() {
  return new Promise(ok => {
    if (!navigator.geolocation) return ok(null);
    navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lon: p.coords.longitude }), () => ok(null), { timeout: 8000, maximumAge: 600000, enableHighAccuracy: false });
  });
}
async function ouSuisJe() {
  if (!R.suivreVille) return { ...R.ville, ici: false };
  const p = await position(); if (!p) return { ...R.ville, ici: false };
  try {
    const l = await json(`https://geo.api.gouv.fr/communes?lat=${p.lat.toFixed(3)}&lon=${p.lon.toFixed(3)}&fields=nom,codesPostaux`);
    if (l[0]) return { nom: l[0].nom, cp: (l[0].codesPostaux || [])[0] || '', lat: p.lat, lon: p.lon, ici: true };
  } catch (e) {}
  return { nom: 'votre position', lat: p.lat, lon: p.lon, ici: true };
}
async function meteo(v) {
  if (v.lat == null) throw new Error('sans coordonnées');
  const m = await json(`https://api.open-meteo.com/v1/forecast?latitude=${v.lat}&longitude=${v.lon}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&hourly=precipitation_probability,temperature_2m&forecast_days=1&timezone=auto`);
  const t = Math.round(m.current.temperature_2m), max = Math.round(m.daily.temperature_2m_max[0]), min = Math.round(m.daily.temperature_2m_min[0]);
  const pluie = m.daily.precipitation_probability_max[0] ?? 0, vent = Math.round(m.current.wind_speed_10m);
  const h = new Date().getHours();
  const heurePluie = (m.hourly.precipitation_probability || []).findIndex((x, i) => i >= h && x >= 50);
  let jour = `${CIEL(m.daily.weather_code[0])} aujourd'hui, de ${min}° à ${max}°.`;
  if (heurePluie >= 0) jour += ` Pluie probable vers ${heurePluie} h.`;
  const c = [];
  if (min <= 2 || t <= 3) c.push('manteau chaud', 'gants'); else if (t <= 10) c.push('une bonne veste'); else if (max >= 25) c.push('une tenue légère'); else c.push('une petite veste');
  if (pluie >= 50) c.push('parapluie');
  if (min <= 0) c.push('et gare au givre sur le pare-brise');
  if (vent >= 40) c.push('et attention au vent');
  const conseil = c.join(', ').replace(', et', ' et');
  return { t, ciel: `${CIEL(m.current.weather_code)}, vent ${vent} km/h.`, jour, conseil: conseil.charAt(0).toUpperCase() + conseil.slice(1) + '.', enfants: conseilEnfants(m) };
}

function conseilEnfants(m) {
  const T = m.hourly.temperature_2m || [], P = m.hourly.precipitation_probability || [];
  if (T.length < 18) return '';
  const matin = Math.round(T[8]), sortie = Math.round(Math.max(T[16], T[17]));
  const pluieSortie = Math.max(P[16] ?? 0, P[17] ?? 0) >= 50, pluieMatin = (P[8] ?? 0) >= 50;
  const habits = matin <= 2 ? 'bonnet, gants, écharpe et manteau chaud' : matin <= 8 ? 'manteau et écharpe' : matin <= 14 ? 'un pull et une veste' : 'une tenue légère';
  let s = `Pour les enfants : ${habits}, il fera ${matin}° à 8 h.`;
  if (pluieMatin) s += ' Prévoyez un vêtement de pluie dès le matin.';
  if (pluieSortie) s += ` Pluie probable à la sortie de l'école, prévoyez de quoi se couvrir.`;
  else if (sortie - matin >= 8) s += ` Il fera ${sortie}° à la sortie : une couche à enlever dans la journée.`;
  return s;
}


/* ---------- Écran du matin ---------- */
let missives = null;
async function chargerMissives() {
  try { missives = await json('data/missives.json?v=' + Date.now()); } catch (e) { missives = null; }
}
function salut() { const h = new Date().getHours(); return h < 5 || h >= 18 ? 'Bonsoir' : 'Bonjour'; }
const DATE_LONGUE = () => new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const cri = () => { const c = MAISONS[R.maison].cris; return c[new Date().getDate() % c.length]; };

function pageMatin() {
  if (!lettre || lettre.date !== aujourdhui()) chargerLettre();
  // Une fois par jour, le hibou arrive en volant avec sa lettre.
  if (R.vuLe !== aujourdhui()) return arrivee();
  return tableau(false);
}
function arrivee() {
  const h = new Date();
  $('#app').innerHTML = `<div class="arrivee">${sceneArrivee()}
  <div class="titre"><p>${h.getHours()} H ${String(h.getMinutes()).padStart(2, '0')}</p><h1>Le hibou arrive…</h1><em>Il apporte vos missives du jour</em></div>
  ${HIBOU_VOL}
  <div class="bas"><button class="btn btn-or" id="decacheter">Décacheter la lettre</button>${R.voix ? '<p>Le hibou lira à voix haute</p>' : ''}</div></div>`;
  $('#decacheter').onclick = () => { R.vuLe = aujourdhui(); ecrire(R); tableau(R.voix); };
}
async function tableau(lireAussitot) {
  const main = $('#app'); main.className = 'plein';
  main.innerHTML = `<div class="scene">${sceneMatin()}
    <div class="haut">${marque('<button class="btn-lien" id="grim">Mon grimoire</button>')}</div>
    <div class="salut"><p class="date" id="lieu">${esc(DATE_LONGUE())}</p><h2>${salut()},<br>${esc(R.prenom)}</h2></div>
    <div class="boule"><div class="verre chargement" id="boule"><span class="t">…</span></div><div class="socle"></div></div>
  </div>
  <div class="ciel-txt" id="ciel"><p class="muted">Le hibou consulte la boule de cristal…</p></div>
  <div class="contenu"><div id="avis"></div><div id="missives"></div>
  ${R.voix ? '<div class="barre"><button class="btn btn-maison" id="lire">✧ Écouter le hibou</button><button class="rond" id="grim2" aria-label="Mon grimoire">📖</button></div>' : ''}
  </div>`;
  $('#grim').onclick = () => aller('grimoire');
  inviterAvis();
  const g2 = $('#grim2'); if (g2) g2.onclick = () => aller('grimoire');
  // Si la lecture est demandée, on la démarre tout de suite (le toucher sur « Décacheter » l'autorise).
  let texte = null, bouton = $('#lire');
  if (lireAussitot && bouton) { voixEnAttente = true; basculerVoix(`${salut()} ${R.prenom}. Votre hibou vient d'arriver.`, bouton, true); }
  const [ici] = await Promise.all([ouSuisJe(), chargerMissives()]);
  const ailleurs = ici.ici && cleVille(ici.nom) !== cleVille(R.ville.nom);
  $('#lieu').textContent = `${DATE_LONGUE()} · ${ailleurs ? 'en visite à ' : ''}${ici.nom}`;
  if (ici.ici) { R.derniereVille = { nom: ici.nom, cp: ici.cp || '', le: aujourdhui() }; ecrire(R); }
  let m = null;
  try {
    m = await meteo(ici);
    $('#boule').classList.remove('chargement');
    $('#boule').innerHTML = `<span class="t">${m.t}°</span><span class="ic">${esc(m.ciel.split(',')[0])}</span>`;
    $('#ciel').innerHTML = `<p>${esc(m.jour)} Vent ${esc(m.ciel.split('vent ')[1] || '')}</p><p class="conseil">${esc(m.conseil)}</p>${R.enfants && m.enfants ? `<p class="conseil">${esc(m.enfants)}</p>` : ''}`;
  } catch (e) {
    $('#boule').innerHTML = '<span class="t">?</span>';
    $('#ciel').innerHTML = '<p class="muted">La boule de cristal reste voilée : météo indisponible pour le moment.</p>';
  }
  afficherMissives(ici, ailleurs);
  texte = texteParle(m, ici);
  if (bouton) {
    bouton.onclick = () => basculerVoix(texte, bouton);
    if (voixEnAttente) { voixEnAttente = false; basculerVoix(texte, bouton, true, true); }
  }
}
function texteSelonFacon(mv) {
  const f = (R && R.facon) || 'detaille';
  if (f === 'bref') return mv.bref || String(mv.texte || '').split(/\n+/)[0];
  if (f === 'analyse' && mv.analyse) return `${mv.texte}\n${mv.analyse}`;
  return mv.texte || '';
}
function blocMissive(titre, mv, sceau) {
  const paras = String(texteSelonFacon(mv)).split(/\n+/).map(p => `<p>${esc(p)}</p>`).join('');
  const src = (mv.sources || []).map(s => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nom)}</a>` : esc(s.nom)).join(' · ');
  const n = (mv.sources || []).length;
  return `<article class="parch court">${sceau ? '<div class="sceau" aria-hidden="true">✦</div>' : ''}<h3>Missive · ${esc(titre)}</h3><div class="texte">${paras}</div>
  ${n ? `<div class="sources" hidden>Sources : ${src}</div>` : ''}
  <div class="actions"><button class="suite">Lire la suite</button><span>${n ? `${n} source${n > 1 ? 's' : ''}` : ''}</span></div></article>`;
}
function missivesAffichees(ici, ailleurs) {
  const l = [];
  if (!missives) return l;
  const loc = missives.local || {};
  const kIci = cleVille(ici.nom), kMaison = cleVille(R.ville.nom);
  const zone = k => loc[k] || Object.values(loc).find(z => (z.communes || []).includes(k));
  if (ailleurs && ici.nom !== 'votre position') {
    const z = zone(kIci);
    l.push([`${ici.nom} et environs`, z || { texte: `Votre hibou découvre ${ici.nom}. Les nouvelles détaillées d'ici arriveront demain matin.`, sources: [] }]);
  }
  const zm = zone(kMaison); if (zm) l.push([zm.titre || `${R.ville.nom} et environs`, zm]);
  for (const v of R.autres || []) {
    const k = cleVille(v.nom); if (k === kIci && ailleurs) continue;
    const z = zone(k), zt = z && (z.titre || `${v.nom} et environs`);
    if (z && !l.some(x => x[1] === z)) l.push([zt, z]);
    else if (!z) l.push([`${v.nom} et environs`, { texte: `Les nouvelles de ${v.nom} arriveront dès demain matin.`, sources: [] }]);
  }
  for (const id of R.themes) { const mv = (missives.themes || {})[id]; if (mv) l.push([NOM_THEME[id] || id, mv]); }
  return l;
}
function motDeFin() {
  if (!missives) return '';
  return `${missives.bonneNouvelle || ''} ${missives.formule || ''} ${cri()} Le hibou repart, à demain, ${R.prenom} !`.trim();
}
function afficherMissives(ici, ailleurs) {
  const zone = $('#missives');
  if (!missives) { zone.innerHTML = '<p class="bandeau">Le hibou n\'a pas pu apporter ses missives. Vérifiez la connexion, puis rouvrez l\'appli.</p>'; return; }
  const l = missivesAffichees(ici, ailleurs);
  const ex = missives.exemple ? '<p class="bandeau">Version de découverte : ces missives sont des exemples. Les vraies arriveront chaque matin.</p>' : '';
  const vides = R.themes.filter(id => !(missives.themes || {})[id]).map(id => NOM_THEME[id]);
  zone.innerHTML = ex + l.map(([t, mv], i) => blocMissive(t, mv, i === 0)).join('')
    + (vides.length ? `<p class="note">Rien de neuf aujourd'hui pour : ${esc(vides.join(', '))}.</p>` : '')
    + `<div class="final">${esc(motDeFin())}</div>`;
  zone.querySelectorAll('.parch').forEach(a => a.querySelector('.suite').onclick = e => {
    const ferme = a.classList.toggle('court'); e.target.textContent = ferme ? 'Lire la suite' : 'Replier';
    const so = a.querySelector('.sources'); if (so) so.hidden = ferme;
  });
}

/* ---------- Voix ---------- */
let voixEnAttente = false;
function texteParle(m, ici) {
  const morceaux = [`${salut()} ${R.prenom}. Votre hibou vient d'arriver.`];
  if (m) morceaux.push(`Le ciel de ${ici.nom}. Il fait ${m.t} degrés. ${m.ciel} ${m.jour} ${m.conseil} ${R.enfants ? m.enfants : ''}`.replace(/km\/h/g, 'kilomètres heure').replace(/°/g, ' degrés'));
  const l = missivesAffichees(ici, ici.ici && cleVille(ici.nom) !== cleVille(R.ville.nom));
  for (const [t, mv] of l) morceaux.push(`${t}. ${texteSelonFacon(mv)}`);
  morceaux.push(motDeFin());
  return morceaux.join('\n');
}
// Voix préférée : Rador si l'appareil la propose, sinon une voix française.
const VOIX_PREFEREE = 'rador';
function choisirVoix() {
  let toutes = []; try { toutes = speechSynthesis.getVoices(); } catch (e) {}
  const nom = v => String(v.name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const rador = toutes.filter(v => nom(v).includes(VOIX_PREFEREE));
  if (rador.length) return rador.find(v => v.lang && v.lang.startsWith('fr')) || rador[0];
  const fr = toutes.filter(v => v.lang && v.lang.startsWith('fr'));
  return fr.find(v => v.lang === 'fr-FR') || fr[0] || null;
}
/* Voix du coach : la lettre du jour, enregistrée chaque matin sur la branche « voix » du dépôt.
   <fichier>.json : { date, morceaux: [{ texte, son, duree }] }. Un morceau sans « son » est lu par le téléphone. */
const VOIX_COACH = 'https://raw.githubusercontent.com/tr8m8v4jg2-svg/hibou/voix/';
const SILENCE = 'data:audio/wav;base64,UklGRiUAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQEAAACA';
const lecteurSon = new Audio(); // un seul lecteur : l'iPhone n'autorise le son que sur un lecteur lancé par un geste
let lettre = null, tour = 0;
const sonsPrets = new Map();
async function chargerLettre() {
  if (!R || !R.voix || !S) return;
  try {
    const { lecteurs } = await json('config/lecteurs.json');
    const moi = lecteurs.find(l => l.uid === S.uid); if (!moi) return;
    const adresse = `${VOIX_COACH}${moi.fichier.replace('.txt', '')}.json`;
    const l = await json(`${adresse}?v=${Date.now()}`);
    if (l.date !== aujourdhui() || !l.morceaux.some(x => x.son)) return;
    lettre = { ...l, adresse };
    for (const x of l.morceaux) if (x.son) await sonDe(x).catch(() => {}); // un par un, dans l'ordre de lecture
  } catch (e) {}
}
async function completerLettre() {
  try {
    const l = await json(`${lettre.adresse}?v=${Date.now()}`, 3000);
    if (l.date === lettre.date) l.morceaux.forEach((n, i) => { const x = lettre.morceaux[i]; if (n.son && x && x.texte === n.texte) x.son = n.son; });
  } catch (e) {}
}
function sonDe(x) {
  if (!sonsPrets.has(x.son)) {
    const p = fetch(VOIX_COACH + x.son).then(r => { if (!r.ok) throw new Error('son'); return r.arrayBuffer(); })
      .then(b => URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })));
    p.catch(() => sonsPrets.delete(x.son));
    sonsPrets.set(x.son, p);
  }
  return sonsPrets.get(x.son);
}
const jouerSon = url => new Promise((ok, ko) => {
  const moi = tour;
  lecteurSon.onended = () => { if (lecteurSon.ended) ok(); }; // ignore la fin tardive du son précédent
  lecteurSon.onpause = () => { if (moi !== tour) ok(); }; lecteurSon.onerror = ko;
  lecteurSon.src = url; lecteurSon.play().catch(ko);
});
const direTelephone = texte => new Promise(ok => {
  if (!('speechSynthesis' in window)) return ok();
  const phrases = texte.replace(/%/g, ' pour cent').match(/[^.!?\n]+[.!?]?/g) || [];
  if (!phrases.length) return ok();
  phrases.forEach((p, i) => { const u = enonce(p); if (i === phrases.length - 1) u.onend = u.onerror = ok; speechSynthesis.speak(u); });
});
async function lireLettre(bouton) {
  const moi = ++tour, morceaux = lettre.morceaux;
  voixActive = true; bouton.textContent = '■ Arrêter la lecture'; garderEcran();
  lecteurSon.src = SILENCE; lecteurSon.play().catch(() => {}); // dans le geste, pour autoriser la suite
  if ('speechSynthesis' in window) speechSynthesis.speak(new SpeechSynthesisUtterance(''));
  for (const x of morceaux) {
    let fait = false;
    if (!x.son) await completerLettre(); // l'enregistrement a pu avancer depuis l'ouverture
    if (moi !== tour) return;
    if (x.son) try { const url = await sonDe(x); if (moi !== tour) return; await jouerSon(url); fait = true; } catch (e) {}
    if (moi !== tour) return;
    if (!fait) await direTelephone(x.texte);
    if (moi !== tour) return;
  }
  voixActive = false; libererEcran(); bouton.textContent = '✧ Écouter le hibou';
}
function enonce(p) {
  const u = new SpeechSynthesisUtterance(p.trim()); u.lang = 'fr-FR'; u.rate = 1;
  const choisie = choisirVoix(); if (choisie) { u.voice = choisie; u.lang = choisie.lang || 'fr-FR'; }
  return u;
}
let voixActive = false;
// Garde l'écran allumé pendant la lecture : sinon le téléphone se met en veille et la voix s'arrête.
let verrouEcran = null;
async function garderEcran() { try { if ('wakeLock' in navigator && !verrouEcran) { verrouEcran = await navigator.wakeLock.request('screen'); verrouEcran.addEventListener('release', () => { verrouEcran = null; }); } } catch (e) {} }
function libererEcran() { try { if (verrouEcran) verrouEcran.release(); } catch (e) {} verrouEcran = null; }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && voixActive) garderEcran(); });
function arreterVoix() { tour++; lecteurSon.pause(); try { speechSynthesis.cancel(); } catch (e) {} voixActive = false; libererEcran(); }
function basculerVoix(texte, bouton, forcer = false, suite = false) {
  if (voixActive && !forcer) { arreterVoix(); bouton.textContent = '✧ Écouter le hibou'; return; }
  if (lettre && lettre.date === aujourdhui() && !suite) { voixEnAttente = false; lireLettre(bouton); return; }
  if (!('speechSynthesis' in window)) { bouton.textContent = 'Lecture indisponible sur cet appareil'; return; }
  if (suite) texte = texte.split('\n').slice(1).join('\n'); // la salutation a déjà été dite
  // On découpe par phrases : certains téléphones coupent les textes longs.
  const phrases = texte.replace(/%/g, ' pour cent').match(/[^.!?\n]+[.!?]?/g) || [];
  voixActive = true; bouton.textContent = '■ Arrêter la lecture'; garderEcran();
  phrases.forEach((p, i) => {
    const u = enonce(p);
    if (i === phrases.length - 1) u.onend = () => { if (!voixEnAttente) { voixActive = false; libererEcran(); bouton.textContent = '✧ Écouter le hibou'; } };
    speechSynthesis.speak(u);
  });
}

/* ---------- Partage ---------- */
function pagePartage() {
  const lien = location.origin + location.pathname;
  let qr = '';
  try { const q = qrcode(0, 'M'); q.addData(lien); q.make(); qr = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); } catch (e) {}
  $('#app').innerHTML = `${marque('<button class="btn-lien" id="retour">Retour</button>')}
  <div class="centre"><h2 style="margin-top:22px">Partager le sortilège</h2>
  <p class="muted" style="margin-top:8px;line-height:1.5">Faites scanner ce code<br>avec l'appareil photo d'un ami.</p>
  <div class="qr" role="img" aria-label="Code QR vers Hibou">${qr}</div></div>
  <button class="btn btn-ligne" id="envoyer" style="margin-top:24px">✧ Envoyer le lien par message</button>
  <p class="note centre">Votre ami choisit sa maison et crée son propre grimoire.<br>Il ne voit jamais le vôtre.</p>
  <p class="signature">Joris by Claude</p>`;
  $('#retour').onclick = () => aller('grimoire');
  $('#envoyer').onclick = async () => {
    const d = { title: 'Hibou', text: 'Chaque matin, un hibou t\'apporte les nouvelles qui t\'intéressent. Choisis ta maison :', url: lien };
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(lien); $('#envoyer').textContent = 'Lien copié'; } } catch (e) {}
  };
}

/* ---------- Démarrage ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if ('speechSynthesis' in window) { try { speechSynthesis.getVoices(); } catch (e) {} }
document.addEventListener('input', () => { const e = $('#err'); if (e) e.hidden = true; });
afficher();
synchroDepart();
verifierAvis();
