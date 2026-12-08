import * as fs from 'node:fs';
import * as path from 'node:path';

const dir = '/output';
const filePath = path.join(dir, 'entry.txt');
const content = 'Thank you for rejecting me so warmly - I have never felt so valued and so unemployed at once.\n';

fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(filePath, content, 'utf8');

console.log(`Wrote ${filePath}`);
