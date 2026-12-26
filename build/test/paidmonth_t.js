// Someone cancels their Mercado Pago subscription: they keep the club for every month they paid for, and lose it when that ends. Noa, Dec 26 2026.
const fs = require('fs'), os = require('os'), path = require('path');
(async () => {
  let src = fs.readFileSync(__dirname + '/../../pay/worker.js', 'utf8');
  src = src.replace(/const today = \(\) =>[^\n]*/, 'const today = () => globalThis.__day;').replace('async function mp(env,', 'async function mpReal(env,')
    .replace('async function getBill(env, uid)', 'async function getBillReal(env, uid)').replace('async function saveBill(env,', 'async function saveBillReal(env,')
    .replace('async function removeClub(env,', 'async function removeClubReal(env,').replace('async function whoIs(env,', 'async function whoIsReal(env,');
  src += '\nconst mp=(...a)=>globalThis.__mp(...a), saveBill=async(e,u,b)=>{Object.assign(globalThis.__b,b)}, getBill=async()=>globalThis.__b, removeClub=async()=>{globalThis.__gone=true}, whoIs=async()=>({uid:"u"});\nexport {mpNightly, cancel, addMonths};';
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pay-')), 'w.mjs'); fs.writeFileSync(f, src); const W = await import(f);
  const env = {MP_ACCESS_TOKEN: 'live-x'}; let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('paidmonth FAIL ' + n, JSON.stringify(x)); } };
  const pay = (d, s) => ({debit_date: d + 'T19:08:00.000-03:00', date_created: d + 'T19:08:00.000-03:00', payment: {status: s}});
  const run = async (day, pays, o = {}) => { globalThis.__day = day; globalThis.__gone = false;
    globalThis.__b = Object.assign({provider: 'mp', mpId: 'm', mpEnv: 'live', kind: 'm', status: 'canceling', paidThrough: '2026-12-25'}, o.b);
    globalThis.__mp = async (e, m, p) => { if (p.includes('authorized_payments')) { if (!pays) throw new Error('down'); return {results: pays}; } return Object.assign({status: 'cancelled'}, o.sub); };
    if (o.cancel) await W.cancel(env, new Request('https://x.test/', {method: 'POST'})); else await W.mpNightly(env, 'u', {...globalThis.__b});
    return {...globalThis.__b, gone: globalThis.__gone}; };
  const two = [pay('2026-12-25', 'approved'), pay('2026-11-25', 'approved')]; let r;
  r = await run('2026-12-26', two); ok('paid last night, then cancelled: keeps the new month', r.status === 'canceling' && r.paidThrough === '2027-01-25' && !r.gone, r);
  r = await run('2026-12-26', two, {cancel: 1, b: {status: 'active'}}); ok('the cancel button saves the right date at once', r.status === 'canceling' && r.paidThrough === '2027-01-25', r);
  r = await run('2027-01-26', two, {b: {paidThrough: '2027-01-25'}}); ok('that month is over: club ends', r.status === 'ended' && r.gone, r);
  r = await run('2026-12-26', [pay('2026-12-25', 'rejected'), pay('2026-11-25', 'approved')]); ok('last charge rejected: club ends', r.status === 'ended' && r.gone, r);
  r = await run('2026-12-26', [pay('2026-12-25', 'refunded'), pay('2026-11-25', 'approved')]); ok('last charge refunded: club ends', r.status === 'ended' && r.gone, r);
  const sum = {sub: {summarized: {last_charged_date: '2026-12-25T19:08:00.000-03:00'}}};
  r = await run('2026-12-26', null, sum); ok('list of charges down: uses last charged date', r.status === 'canceling' && r.paidThrough === '2027-01-25', r);
  r = await run('2026-12-26', [], sum); ok('list of charges empty: uses last charged date', r.status === 'canceling' && r.paidThrough === '2027-01-25', r);
  r = await run('2026-12-26', [], {b: {paidThrough: '2027-01-03'}}); ok('never shortens what they had', r.status === 'canceling' && r.paidThrough === '2027-01-03', r);
  r = await run('2026-12-26', [pay('2026-12-25', 'approved')], {b: {kind: 'y'}}); ok('yearly', r.paidThrough === '2027-12-25', r);
  r = await run('2026-12-26', [pay('2026-12-25', 'rejected'), pay('2026-11-25', 'approved')], {b: {status: 'active'}, sub: {status: 'authorized'}}); ok('not cancelled, card rejected: 5 days to fix it', r.status === 'grace' && r.graceUntil === '2026-12-30' && !r.gone, r);
  ok('month ends', W.addMonths('2027-01-31', 1) === '2027-02-28' && W.addMonths('2026-12-31', 2) === '2027-02-28', 0);
  console.log(bad ? 'paidmonth: ' + bad + ' FAILED' : 'paidmonth: all good'); process.exit(bad ? 1 : 0);
})();
