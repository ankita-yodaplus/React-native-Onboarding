import axios from 'axios';

/**
 * IMPORTANT:
 * - Android emulator uses http://10.0.2.2:<port> to reach your HOST machine.
 * - If you use json-server on port 3000: http://10.0.2.2:3000
 */
export const API_BASE_URL = 'http://10.0.2.2:3000';

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});
