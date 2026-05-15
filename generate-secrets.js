// Run this script to generate secure JWT secrets
// Usage: node generate-secrets.js

const crypto = require('crypto');

function generateSecret(length = 64) {
  return crypto.randomBytes(length).toString('hex');
}

console.log('\n🔐 Generated Secure JWT Secrets\n');
console.log('Copy these to your Vercel Environment Variables:\n');
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
console.log('JWT_ACCESS_SECRET=');
console.log(generateSecret());
console.log('\nJWT_REFRESH_SECRET=');
console.log(generateSecret());
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
console.log('⚠️  Keep these secrets secure and never commit them to git!\n');
