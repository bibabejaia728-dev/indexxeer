const crypto = require('crypto');
require('dotenv').config();

function generateSignedUrl() {
  const baseUrl = process.env.BASE_URL;
  const expires = Math.floor(Date.now() / 1000) + parseInt(process.env.EXPIRES_IN);
  const token = crypto.randomBytes(16).toString('hex');
  const signature = crypto.createHmac('sha256', process.env.SECRET_KEY)
                          .update(`${token}${expires}`)
                          .digest('base64url');

  return `${baseUrl}?t=${token}&s=${signature}&e=${expires}&f=108745&i=0.0&sp=0`;
}

module.exports = generateSignedUrl;
