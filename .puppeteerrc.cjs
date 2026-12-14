const { join } = require('path');

// بنخلي puppeteer ينزّل Chrome جوا مجلد المشروع، عشان يضل موجود على السيرفر بعد البناء
module.exports = {
    cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};