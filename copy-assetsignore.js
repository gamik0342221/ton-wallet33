import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sourceFile = path.join(__dirname, '.assetsignore');
const destFile = path.join(__dirname, 'dist', '.assetsignore');

try {
  fs.copyFileSync(sourceFile, destFile);
  console.log('✅ Copied .assetsignore to dist folder');
} catch (error) {
  console.warn(`⚠️ Could not copy .assetsignore: ${error.message}`);
  // Create empty .assetsignore to suppress the warning
  try {
    fs.writeFileSync(destFile, '');
    console.log('✅ Created empty .assetsignore in dist folder');
  } catch (e) {
    console.error('❌ Failed to create .assetsignore:', e.message);
  }
}
