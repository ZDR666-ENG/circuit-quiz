// 生成单文件版本：把 CSS、题库、逻辑全部内联到一个 HTML 里，方便手机打开和分享
const fs = require('fs');
const path = require('path');
const DIR = __dirname;

const read = (f) => fs.readFileSync(path.join(DIR, f), 'utf8');

let html = read('index.html');
const css = read('style.css');
const app = read('app.js');
const data = ['data01.js','data02.js','data03.js','data04.js','data05.js','data06.js'].map(read).join('\n');

// 内联 CSS
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>');

// 移除各数据脚本标签，内联合并后的脚本（数据在前、逻辑在后）
html = html.replace(/<script src="data\d\d\.js"><\/script>\s*/g, '');
html = html.replace('<script src="app.js"></script>', '<script>\n' + data + '\n' + app + '\n</script>');

const out = path.join(DIR, '电路原理-30天练习.html');
fs.writeFileSync(out, html, 'utf8');
console.log('已生成:', out);
console.log('大小:', (fs.statSync(out).size / 1024).toFixed(1) + ' KB');
