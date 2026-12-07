// Set VITE_API_URL (Apps Script /exec URL) in Render env vars or in .env.local.
export const API_URL = import.meta.env.VITE_API_URL || '';
export const MAX_LEN = 500;
export const POLL_MS = 8000;
export const NAME = 'annonx';
