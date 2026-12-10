/**
 * Lee variables REACT_APP_* con la misma prioridad que Create React App:
 * variables del proceso (Netlify) > .env.production.local > .env.local > .env.production > .env
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const DEFAULT_SITE_URL = 'https://portfolio.dannydevec.me';

function parseEnvFile(file) {
  const result = {};
  const fullPath = path.join(ROOT, file);
  if (!fs.existsSync(fullPath)) return result;
  for (const line of fs.readFileSync(fullPath, 'utf8').split(/\r?\n/)) {
    if (line.trim().startsWith('#')) continue;
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*?)\s*$/);
    if (match) result[match[1]] = match[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return result;
}

const fileEnv = ['.env', '.env.production', '.env.local', '.env.production.local'].reduce(
  (acc, file) => ({ ...acc, ...parseEnvFile(file) }),
  {}
);

const get = (key, fallback = '') => (process.env[key] || fileEnv[key] || fallback).trim();

module.exports = {
  ROOT,
  siteUrl: get('REACT_APP_SITE_URL', DEFAULT_SITE_URL).replace(/\/+$/, ''),
  googleSiteVerification: get('REACT_APP_GOOGLE_SITE_VERIFICATION'),
};
