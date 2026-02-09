import fs from 'fs';
import path from 'path';

const svgContent = (color) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${color}" rx="100" ry="100"/>
  <text x="50%" y="50%" font-family="Arial" font-weight="bold" font-size="256" fill="white" text-anchor="middle" dy=".35em">M</text>
</svg>`;

const publicDir = path.resolve('public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

fs.writeFileSync(path.join(publicDir, 'pwa-icon.svg'), svgContent('#4A5568'));
console.log('Created pwa-icon.svg');
