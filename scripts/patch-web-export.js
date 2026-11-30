const fs = require('node:fs');
const path = require('node:path');

const indexPath = path.join(process.cwd(), 'dist', 'index.html');
if (!fs.existsSync(indexPath)) {
  throw new Error('Expo web export did not create dist/index.html');
}

let html = fs.readFileSync(indexPath, 'utf8');
const additions = [
  '<link rel="manifest" href="/manifest.json">',
  '<link rel="icon" type="image/svg+xml" href="/fx-logo.svg">',
  '<meta name="theme-color" content="#000000">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
  '<style>html,body,#root{background:#000!important;margin:0;padding:0;min-height:100%;}</style>'
].join('');

if (!html.includes('name="viewport"')) {
  html = html.replace('</head>', '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"></head>');
}
html = html.replace('</head>', `${additions}</head>`);
fs.writeFileSync(indexPath, html);
console.log('Patched Expo web metadata.');
