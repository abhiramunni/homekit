/* HomeKit QA — headless jsdom, no external resources. */
/* Seed expectations (hand-verified, Sun 6 Dec 2026):
   Price 85,00,000 new flat, ready: duty 5% = 4,25,000; cess 42,500;
   surcharge 8,500; duty total 4,76,000; registration 2% = 1,70,000;
   GST 0; legal 50,000; interiors 3,00,000; ALL-IN = 94,96,000.
   Duty slabs: new <=20L 2%, 20-45L 3%, >45L 5%; resale always 5%.
   Down payment 20% = 17,00,000; saved 6,00,000 -> 35%; left 11,00,000;
   at 25,000/mo -> 44 months.
   Loan 68,00,000 @ 8.75% 20y -> EMI 60,092; total interest 76,22,080.
   Balance after 60 payments 60,12,572; principal built 7,87,428.
   Rent 22,000/mo +5%/yr x 5y = 14,58,767.
   Prepay +5,000/mo -> payoff 198 months (saves 42 months, interest saved 15,33,864).
   Journey: 17 tasks (3,2,3,3,3,3), seed 4 done (Dream 3 + Budget 1).
   Areas: 8; Whitefield 7,700/sqft -> 2BHK 1,100sqft = 84,70,000.
   Papers 12; guides 6; EMI share 60,092/1,60,000 = 37.6% -> Comfortable.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
function ok(cond, label) {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL: ' + label); }
}
function eq(a, b, label) { ok(a === b, label + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')'); }
function near(a, b, tol, label) { ok(Math.abs(a - b) <= tol, label + ' (got ' + a + ', want ~' + b + ' ±' + tol + ')'); }
function has(str, label) { ok(html.indexOf(str) !== -1, label); }

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/homekit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc
});
const w = dom.window, d = w.document;
const txt = sel => { const el = d.querySelector(sel); return el ? el.textContent.trim() : null; };

/* ---- static content ---- */
has('HomeKit — Your First Home, Planned Like a Pro', 'title present');
ok(html.indexOf('__HERO__') === -1 && html.indexOf('__FLATLAY__') === -1, 'photo placeholders replaced by inject');
ok((html.match(/data:image\/webp;base64/g) || []).length === 2, 'exactly 2 embedded photos');
has('Karnataka rates, Dec 2026', 'rates note present');
has('Kaveri 2.0', 'Kaveri portal mentioned');
has('RERA', 'RERA mentioned');
has('id="intro"', 'intro overlay present');
has('Skip the intro', 'intro skip button present');
has('id="coach"', 'coach overlay present');
/* no pictographic emoji */
ok(!/[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u.test(html.replace(/&#10003;/g, '')), 'no pictographic emoji');
ok(html.indexOf('lorem') === -1 && html.indexOf('Lorem') === -1, 'no lorem ipsum');

/* ---- DOM-rendered numbers (seed state) */
eq(txt('#allInTotal'), '₹94,96,000', 'all-in total = 94,96,000');
eq(txt('#heroAllIn'), '₹95 L', 'hero all-in short');
eq(txt('#fundPct'), '35%', 'keys fund 35%');
ok(txt('#fundLine').indexOf('₹11,00,000 to go') !== -1 && txt('#fundLine').indexOf('44 months') !== -1, 'fund line: 11L to go, 44 months (got ' + txt('#fundLine') + ')');
eq(txt('#emiOut'), '₹60,092', 'EMI 60,092 (got ' + txt('#emiOut') + ')');
eq(txt('#loanAmt'), '₹68,00,000', 'loan amount 68L');
eq(txt('#intOut'), '₹76,22,080', 'total interest (got ' + txt('#intOut') + ')');
eq(txt('#totOut'), '₹1,44,22,080', 'total paid (got ' + txt('#totOut') + ')');
eq(txt('#emiShare'), '38% of income', 'EMI share 38%');
eq(txt('#eligPill'), 'Comfortable', 'eligibility Comfortable');
eq(txt('#heroEmi'), '₹60.1k/mo', 'hero EMI short');
eq(txt('#dutySlab'), 'Duty slab: 5% (first sale) · +2% registration', 'duty slab label');
eq(txt('#perSqft'), '₹7,727 / sq ft', 'per sqft 7,727');
eq(txt('#extraOver'), '+₹9,96,000 over the price', 'extra over price');
eq(txt('#journeyPill'), '4 of 17 done', 'journey 4 of 17');
eq(txt('#papersPill'), '0 of 12 verified', 'papers 0 of 12');
eq(txt('#rentTotal'), '₹14,58,767', '5y rent total (got ' + txt('#rentTotal') + ')');
eq(txt('#buyPrincipal'), '₹7,87,428', '5y principal built (got ' + txt('#buyPrincipal') + ')');
eq(txt('#buyInterest'), '₹28,18,092', '5y interest paid (got ' + txt('#buyInterest') + ')');
eq(txt('#preMonths'), '16y 6m (198 months)', 'prepay payoff 198 months (got ' + txt('#preMonths') + ')');
eq(txt('#preSaved'), '42 months', 'prepay months saved');
eq(txt('#preIntSaved'), '₹15,33,864', 'prepay interest saved (got ' + txt('#preIntSaved') + ')');
ok(txt('#rvbVerdict').indexOf('₹7,87,428') !== -1, 'rent-vs-buy verdict mentions principal');

/* ---- structure counts ---- */
eq(d.querySelectorAll('.step').length, 6, '6 journey steps');
eq(d.querySelectorAll('.task').length, 17, '17 journey tasks');
eq(d.querySelectorAll('.area').length, 8, '8 area cards');
eq(d.querySelectorAll('.paperitem').length, 12, '12 paper items');
eq(d.querySelectorAll('.acc').length, 6, '6 guides');
eq(d.querySelectorAll('.costrow').length, 6, '6 cost rows');
ok(d.querySelector('#fundRing') !== null, 'ring element exists');
eq(d.querySelectorAll('#areaGrid .area')[0].querySelector('h3').textContent, 'Whitefield', 'first area Whitefield');
ok(d.querySelector('#areaGrid').textContent.indexOf('₹84.7 L') !== -1, 'Whitefield 2BHK 84.7L');

/* ---- interactions ---- */
/* area card loads price */
d.querySelector('[data-area="Electronic City"]').click();
eq(txt('#allInTotal'), '₹76,88,320', 'Electronic City price loads: all-in 76,88,320 (got ' + txt('#allInTotal') + ')');
eq(d.querySelector('#inPrice').value, '6820000', 'price input updated to 68,20,000');
/* back to Whitefield seed (2BHK = 7,700 x 1,100 = 84,70,000) */
d.querySelector('[data-area="Whitefield"]').click();
eq(txt('#allInTotal'), '₹94,63,720', 'Whitefield loads 84.7L: all-in 94,63,720 (got ' + txt('#allInTotal') + ')');
eq(d.querySelector('#inPrice').value, '8470000', 'price input updated to 84,70,000');
/* resale flips duty slab (price 84.7L -> same 5% but label changes) */
d.querySelector('#segResale').click();
eq(txt('#dutySlab'), 'Duty slab: 5% (resale) · +2% registration', 'resale slab label');
d.querySelector('#segNew').click();
/* under-construction adds 5% GST (on the 84.7L Whitefield price) */
d.querySelector('#inUnder').click();
eq(txt('#allInTotal'), '₹98,87,220', 'under-construction GST: all-in 98,87,220 (got ' + txt('#allInTotal') + ')');
d.querySelector('#inUnder').click();
eq(txt('#allInTotal'), '₹94,63,720', 'GST toggle off restores all-in');
/* price change recomputes duty slab: 30L new -> 3% */
const priceEl = d.querySelector('#inPrice');
priceEl.value = '3000000';
priceEl.dispatchEvent(new w.Event('input', { bubbles: true }));
eq(txt('#dutySlab'), 'Duty slab: 3% (first sale) · +2% registration', '30L new flat -> 3% slab');
eq(txt('#allInTotal'), '₹35,10,800', '30L all-in = 35,10,800 (got ' + txt('#allInTotal') + ')');
priceEl.value = '8500000';
priceEl.dispatchEvent(new w.Event('input', { bubbles: true }));
eq(txt('#allInTotal'), '₹94,96,000', 'price restore');
/* paper checkbox updates count (re-query after each render: the node is replaced) */
d.querySelector('[data-paper="0"]').click();
eq(txt('#papersPill'), '1 of 12 verified', 'paper tick -> 1 of 12');
d.querySelector('[data-paper="0"]').click();
eq(txt('#papersPill'), '0 of 12 verified', 'paper untick -> 0 of 12');
/* journey task checkbox updates pill */
d.querySelector('[data-task="4"]').click(); /* Budget step, 2nd task (seed unchecked) */
eq(txt('#journeyPill'), '5 of 17 done', 'journey task tick -> 5 of 17');
d.querySelector('[data-task="4"]').click();
eq(txt('#journeyPill'), '4 of 17 done', 'journey task untick -> 4 of 17');
/* guide accordion opens */
d.querySelector('.acc .q').click();
ok(d.querySelector('.acc').classList.contains('open'), 'guide accordion opens');
/* quick-add saves */
d.querySelector('[data-add="10000"]').click();
eq(txt('#fundPct'), '36%', 'quick-add 10k -> 36% (got ' + txt('#fundPct') + ')');
/* coach opens and steps */
d.querySelector('#tourBtn').click();
ok(d.querySelector('#coach').classList.contains('show'), 'coach shows on tour button');
eq(txt('#coachEyebrow'), 'Quick tour · 1 of 3', 'coach step 1');
d.querySelector('#coachNext').click();
eq(txt('#coachEyebrow'), 'Quick tour · 2 of 3', 'coach step 2');
d.querySelector('#coachSkip').click();
ok(!d.querySelector('#coach').classList.contains('show'), 'coach hides on skip');
/* intro skip */
d.querySelector('#introSkip').click();
ok(d.querySelector('#intro').classList.contains('hide'), 'intro hides on skip');
/* localStorage persisted */
const stored = JSON.parse(w.localStorage.getItem('homekit-v1'));
ok(stored && stored.saved === 610000, 'localStorage saved=610000 after quick-add (got ' + (stored && stored.saved) + ')');

/* ---- errors ---- */
eq(errors.length, 0, 'zero uncaught JS errors' + (errors.length ? ' — ' + errors.join(' | ') : ''));

console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
