const fs = require('fs');
const path = require('path');
const { Resvg } = require('@resvg/resvg-js');

const input = process.argv[2];
const output = process.argv[3] || input.replace(/\.svg$/i, '.png');
const zoom = parseFloat(process.argv[4] || '2'); // 2x for crisp output

const svg = fs.readFileSync(input, 'utf8');
const resvg = new Resvg(svg, {
  fitTo: { mode: 'zoom', value: zoom },
  background: '#ffffff',
  font: { loadSystemFonts: true },
});
const png = resvg.render().asPng();
fs.writeFileSync(output, png);
console.log('OK ->', output, fs.statSync(output).size, 'bytes');
