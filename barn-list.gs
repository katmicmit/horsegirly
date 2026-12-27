/**
 * HorseGirly fantasy barns. Keeps the public barn list in this Google Sheet.
 * To take a barn off the website, type x in its Hide column, or delete its row.
 * @OnlyCurrentDoc
 */
const COLUMNS = ['Nickname', 'State', 'Picks', 'Hide', 'Added', 'Changed', 'Code check'];
const STATES = 'Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,District of Columbia,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming,Outside the US'.split(',');
const RUDE = /fuck|shit|cunt|nigg|fagg|bitch|whore|slut|(?<!g)rape|nazi|penis|vagina|porn|dildo|retard|asshole/;
const MOST_PICKS = 5;
const MOST_NEW_PER_HOUR = 200;
const MOST_BARNS = 5000;

// The website reads the list here.
function doGet() {
  const cache = CacheService.getScriptCache();
  let list = cache.get('list');
  if (!list) {
    const rows = barnRows(barnSheet()).filter((r) => r.name && !r.hide);
    rows.sort((a, b) => b.changed - a.changed);
    list = JSON.stringify({ barns: rows.slice(0, 500).map((r) => ({ name: r.name, state: r.state, ids: r.ids })) });
    try { cache.put('list', list, 60); } catch (e) { /* Too long to keep, so read the sheet each time. */ }
  }
  return ContentService.createTextOutput(list).setMimeType(ContentService.MimeType.JSON);
}

// The website saves a barn, or opens one with its nickname and secret code, here.
function doPost(e) {
  let answer;
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const ask = JSON.parse(e.postData.contents);
    answer = ask.act === 'open' ? openBarn(ask) : saveBarn(ask);
  } catch (err) {
    answer = { error: 'busy' };
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON);
}

function saveBarn(ask) {
  const name = String(ask.name || '').trim();
  const state = String(ask.state || '');
  const ids = [...new Set([].concat(ask.ids || []).map(String))];
  if (!goodName(name)) return { error: 'name' };
  if (!STATES.includes(state)) return { error: 'state' };
  if (!ids.length || ids.length > MOST_PICKS || !ids.every((id) => /^[a-z][a-z0-9]{1,19}$/.test(id))) return { error: 'picks' };
  const sheet = barnSheet();
  const rows = barnRows(sheet);
  const now = new Date();
  let mine = null;
  if (ask.code) {
    if (tooManyTries()) return { error: 'wait' };
    const check = codeCheck(ask.code);
    mine = rows.find((r) => r.check === check);
    if (!mine) { countTry(); return { error: 'gone' }; }
  }
  if (rows.some((r) => r !== mine && nameKey(r.name) === nameKey(name))) return { error: 'taken' };
  if (mine) {
    sheet.getRange(mine.row, 1, 1, 3).setValues([[name, state, ids.join(' ')]]);
    sheet.getRange(mine.row, 6).setValue(now);
    CacheService.getScriptCache().remove('list');
    return { ok: true };
  }
  if (rows.length >= MOST_BARNS || !roomThisHour()) return { error: 'busy' };
  const code = newCode();
  sheet.appendRow([name, state, ids.join(' '), '', now, now, codeCheck(code)]);
  CacheService.getScriptCache().remove('list');
  return { ok: true, code: code };
}

function openBarn(ask) {
  if (tooManyTries()) return { error: 'wait' };
  const check = codeCheck(ask.code);
  const r = barnRows(barnSheet()).find((x) => x.check === check && nameKey(x.name) === nameKey(String(ask.name || '')));
  if (!r) { countTry(); return { error: 'nomatch' }; }
  return { ok: true, name: r.name, state: r.state, ids: r.ids };
}

// Slows down anyone guessing codes: after 60 wrong ones in ten minutes, everyone waits.
function tooManyTries() { return Number(CacheService.getScriptCache().get('tries') || 0) >= 60; }
function countTry() {
  const cache = CacheService.getScriptCache();
  cache.put('tries', String(Number(cache.get('tries') || 0) + 1), 600);
}
function roomThisHour() {
  const cache = CacheService.getScriptCache();
  const key = 'new-' + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(key) || 0);
  if (n >= MOST_NEW_PER_HOUR) return false;
  cache.put(key, String(n + 1), 3600);
  return true;
}

function goodName(t) { return /^[\p{L}\p{N}][\p{L}\p{N} '_-]{0,18}[\p{L}\p{N}]$/u.test(t) && !RUDE.test(t.toLowerCase().replace(/[^a-z]/g, '')); }
// "Barn Queen" and "barn_queen" count as the same nickname.
function nameKey(t) { return String(t).toLowerCase().replace(/[ '_-]/g, ''); }

// A code looks like OPAL-7K4M9. The sheet keeps only a fingerprint of it, so nobody can read codes from the sheet.
function newCode() {
  const words = ['OPAL', 'HOLLY', 'ANGEL', 'LADY', 'COLT', 'FILLY', 'BUTTON', 'CLOVER', 'MAPLE', 'STAR'];
  const letters = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid()).map((b) => b & 255);
  return words[bytes[0] % words.length] + '-' + bytes.slice(1, 6).map((b) => letters[b % 32]).join('');
}
function codeCheck(code) {
  const clean = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'horsegirly ' + clean));
}

function barnSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName('Barns');
  if (!sheet) {
    sheet = book.insertSheet('Barns');
    sheet.getRange('A:D').setNumberFormat('@');
    sheet.getRange('G:G').setNumberFormat('@');
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}
function barnRows(sheet) {
  return sheet.getDataRange().getValues().slice(1).map((c, i) => ({
    row: i + 2, name: String(c[0]), state: String(c[1]), ids: String(c[2]).split(' ').filter(Boolean), hide: !!String(c[3]).trim(), changed: Number(new Date(c[5])) || 0, check: String(c[6])
  }));
}
