// Saves website enquiries in this Google Sheet. Setup steps are in README.md beside this file.
var SHEET_NAME = 'Enquiries';
var HEADINGS = ['Date', 'Name', 'Phone', 'Email', 'Message', 'Page', 'Quote given', 'Result'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var data = JSON.parse(e.postData.contents);
    if (!data.name || !data.message || !/^\+91 \d{10}$/.test(data.phone)) {
      return reply({ ok: false, error: 'missing or invalid fields' });
    }
    getSheet().appendRow([
      new Date(),
      clean(data.name, 100),
      clean(data.phone, 20),
      clean(data.email, 200),
      clean(data.message, 5000),
      clean(data.page, 200)
    ]);
    return reply({ ok: true });
  } catch (error) {
    return reply({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADINGS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Text starting with = + - or @ would run as a formula, so it is marked as plain text.
function clean(value, maxLength) {
  var text = String(value || '').slice(0, maxLength);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
