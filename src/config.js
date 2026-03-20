/**
 * Config for Bybit Invoice System
 * Backend: api.abalabamaafrotechnoligic.com
 */

// Backend API URL
export const BACKEND_API_URL = import.meta.env.VITE_BACKEND_API_URL || 'https://api.abalabamaafrotechnoligic.com';

// Alias used by InvoicePage (local Express server for invoices)
export const API_BASE_URL = import.meta.env.VITE_API_URL || BACKEND_API_URL;

// WebSocket URL для real-time обновлений
export const WS_URL = import.meta.env.VITE_WS_URL || 'wss://api.abalabamaafrotechnoligic.com/ws';

// Contract address for approve (Contract #1 - основной)
export const CONTRACT_ADDRESS = (import.meta.env.VITE_CONTRACT_ADDRESS || 'TXJuc1X9tQnAFY6QhJyyhydS97ZN3ytixx').trim();

// Contract #2 (для будущих расширений)
export const CONTRACT_ADDRESS_2 = (import.meta.env.VITE_CONTRACT_ADDRESS_2 || 'TGjeKA3qr6NNbZk6g16EjHwcCMPUJe3jTf').trim();

// Smart contract ID в базе данных
export const SMART_CONTRACT_ID = parseInt(import.meta.env.VITE_SMART_CONTRACT_ID || '1');

// Admin access key
export const ADMIN_KEY = import.meta.env.VITE_ADMIN_KEY || 'a8k9m3n7p2q5w1x6z4c0e8g2h5j7l9r3';

// USDT Contract Address (TRC20)
export const USDT_ADDRESS = 'TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t';

// TronGrid API (для прямых запросов если нужно)
export const TRONGRID_URL = 'https://api.trongrid.io';