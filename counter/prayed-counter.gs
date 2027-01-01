// "I prayed today" counter for thefostersupdates.org
// It only remembers one number. No names, no emails, nothing else.
function doGet() {
  return reply(total());
}

function doPost() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const n = total() + 1;
    PropertiesService.getScriptProperties().setProperty('prayers', String(n));
    return reply(n);
  } finally {
    lock.releaseLock();
  }
}

function total() {
  return Number(PropertiesService.getScriptProperties().getProperty('prayers')) || 0;
}

function reply(n) {
  return ContentService.createTextOutput(JSON.stringify({ count: n }))
    .setMimeType(ContentService.MimeType.JSON);
}
