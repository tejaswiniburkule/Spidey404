const fs = require('fs');
let content = fs.readFileSync('public/dashboard.html', 'utf8');
content = content.replace(/\\\`/g, '`');
fs.writeFileSync('public/dashboard.html', content);
