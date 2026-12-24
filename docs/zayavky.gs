/* Заявки з сайту → Google-таблиця + лист Кшисі.
   1. Таблиця → Розширення → Apps Script, вставити цей код.
   2. Налаштування проєкту → Властивості скрипту: SECRET (будь-яке довге слово) і EMAIL (куди слати лист).
   3. Розгорнути → Веб-застосунок: виконувати від мого імені, доступ «Усі».
   4. Адресу вписати у Vercel як LEADS_WEBHOOK_URL, те саме слово як LEADS_SECRET. */
function doPost(e) {
  const p = PropertiesService.getScriptProperties();
  const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  let d; try { d = JSON.parse(e.postData.contents); } catch (_) { return out({ ok: false }); }
  if (!p.getProperty('SECRET') || d.secret !== p.getProperty('SECRET')) return out({ ok: false });
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActive();
    const sheet = book.getSheetByName('Заявки') || book.insertSheet('Заявки');
    if (!sheet.getLastRow()) sheet.appendRow(['Коли', 'Імʼя', 'Пошта', 'Телефон', 'Месенджер', 'Дати', 'Проживання', 'Сторінка']);
    const row = sheet.getLastRow() + 1;
    const values = [Utilities.formatDate(new Date(), 'Europe/Kyiv', 'dd.MM.yyyy HH:mm'), d.name, d.email, d.phone, d.messenger, d.date, d.room, d.page].map((v) => String(v || ''));
    sheet.getRange(row, 1, 1, 8).setNumberFormat('@').setValues([values]); // текст, не формули
  } finally { lock.releaseLock(); }
  const to = p.getProperty('EMAIL');
  if (to) try { MailApp.sendEmail(to, 'Нова заявка: ' + String(d.name).replace(/\s+/g, ' '), [d.name, d.email, [d.phone, d.messenger].filter(Boolean).join(' · '), d.date, d.room, d.page].filter(Boolean).join('\n')); } catch (err) { console.error(err); } // заявка вже в таблиці
  return out({ ok: true });
}
