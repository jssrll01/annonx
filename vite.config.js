import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'"
].join('; ');

const csp = {
  name: 'ax-csp',
  apply: 'build',
  transformIndexHtml: (html) => html.replace('</title>', '</title>\n<meta http-equiv="Content-Security-Policy" content="' + CSP + '" />')
};

export default defineConfig({
  plugins: [react(), csp],
  esbuild: { drop: ['console', 'debugger'] },
  build: { target: 'es2019', cssCodeSplit: false, sourcemap: false }
});
