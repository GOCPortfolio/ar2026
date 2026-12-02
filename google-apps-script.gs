/**
 * Wedding RSVP + QR check-in  (Google Apps Script)
 * ------------------------------------------------
 * 1. Saves every RSVP as a new row in a sheet called "RSVPs".
 * 2. Gives every accepting guest's unique code a row, so the QR code on their phone
 *    can be verified at the door with checkin.html.
 *
 * SET UP: see README.md ("Google Sheet RSVP + QR check-in").
 * Before deploying, CHANGE the two lines marked  <-- CHANGE THIS.
 */

var SHEET_NAME = 'RSVPs';
var CHECKIN_PIN = '2026';            // <-- CHANGE THIS: the PIN your door staff type on checkin.html
var EXPECTED_PREFIX = 'AR26';        // must match CONFIG.rsvp.ticketPrefix in script.js

var HEADERS = ['Timestamp', 'Code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Checked in', 'Checked in at', 'Notes'];
var COL = { TS: 1, CODE: 2, NAME: 3, PHONE: 4, ATT: 5, GUESTS: 6, MSG: 7, IN: 8, INAT: 9, NOTES: 10 };

/* ---------- helpers ---------- */
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#6B1D2A').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
    sh.getRange('B:B').setNumberFormat('@');   // codes as text
    sh.getRange('D:D').setNumberFormat('@');   // phone numbers as text (keeps leading zeros)
  }
  return sh;
}
// stops spreadsheet formulas from being injected through a guest's text
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max || 200);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function findRow_(sh, code) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var codes = sh.getRange(2, COL.CODE, last - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) {
    if (String(codes[i][0]).toUpperCase() === code) return i + 2;
  }
  return -1;
}
function validCode_(c) {
  return new RegExp('^' + EXPECTED_PREFIX + '-[A-Z0-9]{4}-[A-Z0-9]{4}$').test(c);
}

/* ---------- guest submits the RSVP form (POST) ---------- */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true });                       // honeypot: silently ignore bots
    var name = clean_(d.name, 80), phone = clean_(d.phone, 25);
    if (name.length < 2 || phone.length < 7) return json_({ ok: false, error: 'missing' });
    var accept = String(d.attending) === 'Joyfully accept';
    var code = accept ? String(d.code || '').toUpperCase() : '';
    if (accept && !validCode_(code)) return json_({ ok: false, error: 'bad code' });

    var sh = getSheet_();
    if (code && findRow_(sh, code) > 0) return json_({ ok: true, duplicate: true });   // same submit twice

    // flag repeat RSVPs from the same phone number
    var notes = '';
    var last = sh.getLastRow();
    if (last >= 2) {
      var phones = sh.getRange(2, COL.PHONE, last - 1, 1).getValues();
      var norm = function (p) { return String(p).replace(/\D/g, '').slice(-9); };
      for (var i = 0; i < phones.length; i++) { if (norm(phones[i][0]) === norm(phone)) { notes = 'Repeat RSVP from this phone number'; break; } }
    }
    var row = sh.getLastRow() + 1;
    sh.getRange(row, COL.CODE).setNumberFormat('@');
    sh.getRange(row, COL.PHONE).setNumberFormat('@');
    sh.getRange(row, 1, 1, HEADERS.length).setValues([[
      new Date(), code, name, phone, clean_(d.attending, 30),
      accept ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0,
      clean_(d.message, 400), '', '', notes
    ]]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------- lookups and door check-in (GET) ----------
   ?action=lookup&code=XXXX              public: is this code on the list? (used by the ticket screen)
   ?action=verify&code=XXXX&pin=PIN      staff: guest details and status
   ?action=checkin&code=XXXX&pin=PIN     staff: mark as arrived
   ?action=stats&pin=PIN                 staff: totals                                           */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var action = p.action || '';
  var code = String(p.code || '').trim().toUpperCase();
  try {
    if (action === 'lookup') {
      if (!validCode_(code)) return json_({ ok: true, found: false });
      return json_({ ok: true, found: findRow_(getSheet_(), code) > 0 });
    }
    if (action === 'verify' || action === 'checkin' || action === 'stats') {
      if (String(p.pin || '') !== String(CHECKIN_PIN)) return json_({ ok: false, error: 'pin' });
      var sh = getSheet_();
      if (action === 'stats') return json_(stats_(sh));
      if (!validCode_(code)) return json_({ ok: true, found: false });
      var lock = LockService.getScriptLock();
      lock.waitLock(15000);
      try {
        var r = findRow_(sh, code);
        if (r < 0) return json_({ ok: true, found: false });
        var v = sh.getRange(r, 1, 1, HEADERS.length).getValues()[0];
        var info = {
          ok: true, found: true, name: v[COL.NAME - 1], guests: v[COL.GUESTS - 1], attending: v[COL.ATT - 1],
          checkedIn: !!v[COL.IN - 1], checkedInAt: v[COL.INAT - 1] ? String(v[COL.INAT - 1]) : ''
        };
        if (action === 'checkin' && !info.checkedIn) {
          var now = new Date();
          sh.getRange(r, COL.IN).setValue('YES');
          sh.getRange(r, COL.INAT).setValue(now);
          info.checkedIn = true; info.justNow = true; info.checkedInAt = String(now);
        }
        return json_(info);
      } finally { try { lock.releaseLock(); } catch (x) {} }
    }
    return ContentService.createTextOutput('Wedding RSVP service is running.');
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function stats_(sh) {
  var last = sh.getLastRow();
  if (last < 2) return { ok: true, expected: 0, arrived: 0, rsvps: 0 };
  var v = sh.getRange(2, 1, last - 1, HEADERS.length).getValues();
  var expected = 0, arrived = 0;
  v.forEach(function (r) {
    if (String(r[COL.ATT - 1]) === 'Joyfully accept') {
      var g = Number(r[COL.GUESTS - 1]) || 0; expected += g;
      if (r[COL.IN - 1]) arrived += g;
    }
  });
  return { ok: true, expected: expected, arrived: arrived, rsvps: v.length };
}
